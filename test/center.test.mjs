import {test} from 'node:test'
import assert from 'node:assert/strict'
import {applyLensEvent,initialLensState,lensView} from '../src/host/projection.js'
import {handler} from '../src/host/evidence.js'
import {loadClient} from './helpers/client-harness.mjs'
import {makeFixture} from './helpers/fixture.mjs'
const {internals:I}=loadClient()
const ev=(seq,type,data)=>({seq,type,data,time:seq*100+100})
const msg={id:'a',source:{kind:'subagent-settled',senderSessionId:'c',stopReason:'completed'},
  content:[{type:'text',text:'Summary'},{type:'text',text:'Its closing message:'},
    {type:'reasoning',text:'DO NOT COPY'},{type:'text',text:'Hello\n  world'}]}
const events=[ev(0,'subagent/catalog',{childId:'c',mode:'continuable'}),
  ev(1,'agent/inbox/spliced',{inserted:[msg,{...msg,id:'b'}]}),ev(2,'user/message',msg),
  ev(3,'user/message',{id:'secret',source:{kind:'user'},content:[{type:'text',text:'ordinary'}]})]
const fold=(es,header={id:'root'},prefix=0)=>es.reduce(applyLensEvent,initialLensState(header,prefix))
const owner={principal:{kind:'owner'}}
const call=handler({sessionQuery:{async readSession(id){
  if(id==='c')return {session:{id,origin:'subagent',parentSession:'root'},events,inheritedEventCount:1}
  return {session:{id},events,inheritedEventCount:0}
}}})
const ref={sessionId:'root',seq:1,index:0,kind:'settled',sender:'c',messageId:'a'}
const request=(r,peer=owner)=>call('getEvidence',{rootId:'root',ref:r},null,peer)

test('inbox inserts deduplicate consumed messages but retain identical separate deliveries',()=>{
  const v=lensView(fold(events))
  assert.deepEqual(v.inbox.map(e=>e.index),[0,1])
  assert.doesNotMatch(JSON.stringify(v),/Hello|COPY|ordinary/)
  const m=I.buildAtlasModel({projectionsBySession:{root:{state:'ready',values:{collabLens:v}}}},'root')
  assert.equal(new Set(m.signals.map(s=>s.id)).size,2)
})
test('owner detail preserves text layout, checks catalog, source, message and inherited prefix',async()=>{
  for(const id of ['c','root']){
    const r=await request({...ref,sessionId:id})
    assert.equal(r.value.text,'Hello\n  world')
  }
  for(const bad of [{index:5},{messageId:'b'},{sender:'d'},{sessionId:'other'},
      {sessionId:'c',seq:0},{seq:3,kind:'message',messageId:'secret',index:null},{seq:-1}])
    assert.equal((await request({...ref,...bad})).ok,false)
  assert.equal((await request(ref,{principal:{kind:'other'}})).error.code,'forbidden')
  assert.equal((await call('write',{rootId:'root'},null,owner)).ok,false)
  assert.equal((await call('getPreviews',{rootId:'root',refs:Array(9).fill(ref)},null,owner)).ok,false)
})
test('member pages respect cursor bounds and support cancellation',async()=>{
  const result=await call('listHistory',{rootId:'root',sessionId:'c',before:3},null,owner)
  assert.equal(result.value.items.length,2)
  assert.equal(result.value.next,null)
  await assert.rejects(call('getEvidence',{rootId:'root',ref},AbortSignal.abort(),owner))
})
test('parallel tools can end in reverse order; unknown results cannot close other calls',()=>{
  const es=[ev(0,'turn/start',{turn:1})]
  const start=(seq,callId)=>ev(seq,'tool/call',{turn:1,step:1,callId,name:callId,arguments:'SECRET'})
  const finish=(seq,toolCallId)=>ev(seq,'tool/result',{turn:1,step:1,message:{toolCallId,isError:true}})
  es.push(start(1,'one'),start(2,'two'),finish(3,'other'),finish(4,'two'))
  const partial=lensView(fold(es))
  assert.equal(partial.tool.name,'one')
  assert.equal(partial.failedTools,1)
  const end=lensView(fold([...es,ev(5,'turn/end',{reason:{kind:'error'}})]))
  assert.equal(end.recent.at(-2).aborted,true)
  assert.equal(end.resolvedTools,1)
  assert.doesNotMatch(JSON.stringify(end),/SECRET/)
})
test('summary remains bounded under long events and job registration respects ownership',()=>{
  const es=Array.from({length:150},(_,i)=>ev(i,'agent/inbox/spliced',{inserted:[{...msg,id:'号'.repeat(500)+i}]}))
  const s=fold(es)
  assert.ok(Buffer.byteLength(JSON.stringify(lensView(s)))<=8192)
  assert.equal(lensView(s).truncated,true)
  assert.equal(lensView(s),lensView(s))
  assert.equal(applyLensEvent(s,ev(160,'job/registered',{owner:'c',jobId:'j'})),s)
})
test('completed dependencies, diamonds, missing IDs and cycles are distinguished',()=>{
  const t=(id,blockedBy=[],status='pending')=>({id,blockedBy,status,ready:!blockedBy.length})
  const graph=I.dependencies([t('A'),t('B',['A']),t('C',['A']),t('D',['B','C']),t('E',['X']),t('F',['G']),t('G',['F'])])
  assert.equal(graph.get('A').affected.length,3)
  assert.equal(graph.get('E').state,'check')
  assert.equal(graph.get('F').cycle,true)
  assert.equal(I.dependencies(I.buildAtlasModel(makeFixture().list,'root').tasks).get('task-2').state,'ready')
})
test('failure alert retires on reactivation and repeated scope warnings coalesce',()=>{
  const {list}=makeFixture()
  const root=list.projectionsBySession.root.values
  root.collabLens.inbox.find(e=>e.kind==='subagent-settled').stopReason='max-tokens'
  const alerts=I.diagnose(I.buildAtlasModel(list,'root'),5400)
  assert.equal(alerts[0].rule,'failure')
  assert.equal(alerts.filter(a=>a.rule==='overlap').length,1)
  const next=I.buildAtlasModel(list,'root',new Map([['reviewer',{running:true}]]))
  assert.ok(!I.diagnose(next,5500).some(a=>a.rule==='failure'))
  assert.equal(I.diagnose(next,5500,true).length,0)
  assert.equal(I.deriveReplay(next,2100).nodeMap.get('reviewer').tokenTotal,null)
})
test('running time counts concurrency once and external work stays unconfirmed',()=>{
  const nodes=[[0,10],[6,12]].map(([a,b])=>({mode:'continuable',recent:[{kind:'turn-start',at:a},{kind:'turn-end',at:b}]}))
  assert.equal(I.parallelTime(nodes,20),4)
  const {list}=makeFixture()
  list.projectionsBySession.root.values.collabLens.inbox=[]
  assert.equal(I.buildAtlasModel(list,'root').nodeMap.get('ext-1').status,'external')
})
