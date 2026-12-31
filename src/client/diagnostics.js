const failedOutcomes = new Set(['max-tokens','refusal','error','blocked'])
const localMember = node => node && ['continuable','one-shot'].includes(node.mode)
const isReadable = node => localMember(node) && node.projectionState==='ready' &&
  (!node.identity || node.identity.mode===node.mode)
const toSignal = item => ({
  id:JSON.stringify([item.sessionId,item.seq,item.index]), at:item.at,
  actorId:item.senderSessionId,targetId:item.sessionId,
  kind:item.kind==='agent-message'?'message':'settled',stopReason:item.stopReason,
  ref:{kind:item.kind==='agent-message'?'message':'settled',sessionId:item.sessionId,
    seq:item.seq,index:item.index,messageId:item.messageId,sender:item.senderSessionId}
})

function dependencies(tasks) {
  const byId = new Map(tasks.map(t=>[t.id,t]))
  const next = new Map(tasks.map(t=>[t.id,[]]))
  for(const t of tasks) for(const dep of t.blockedBy) {
    if(t.status!=='completed') next.get(dep)?.push(t.id)
  }
  return new Map(tasks.map(t=>{
    const missing=t.blockedBy.filter(id=>!byId.has(id))
    const waiting=t.blockedBy.filter(id=>byId.has(id) && byId.get(id).status!=='completed')
    const affected=new Set(), queue=[...next.get(t.id)]
    let cycle=false
    while(queue.length) {
      const id=queue.pop()
      if (id===t.id) {cycle=true;continue}
      if (affected.has(id)) continue
      affected.add(id)
      queue.push(...next.get(id))
    }
    const mismatch=t.status==='pending' && t.ready !== (waiting.length===0)
    const state=t.status!=='pending'?t.status:cycle||missing.length||mismatch?'check':waiting.length?'waiting':'ready'
    return [t.id,{state,missing,waiting,affected:[...affected],cycle}]
  }))
}

// Only the last failure of an inactive member can raise an execution alert.
function diagnose(model, now, stale=false, graph=dependencies(model.tasks)) {
  const alerts=[]
  if(stale) return alerts
  const reliable = !model.team.failure && model.team.enabled
  const pending = reliable ? model.tasks.filter(t=>t.status!=='completed') : []
  for(const node of model.nodes) {
    if(node.mode==='root' || (node.mode!=='external' && !isReadable(node))) continue
    const tasks=pending.filter(t=>t.ownerId===node.id)
    const impact=new Set(tasks.flatMap(t=>graph.get(t.id).affected)).size
    const add=(rule,at,priority,other={})=>alerts.push({rule,priority,at,impact,node,tasks,
      key:JSON.stringify([rule,node.id,at]),...other})
    const latestJobs=new Map()
    for(const job of node.lens?.jobs??[]) latestJobs.set(job.id,job)
    const failedJob=[...latestJobs.values()].reverse().find(job=>job.status==='failed' &&
      job.callId && job.at>=(node.runningSince??0) && tasks.some(t=>t.status==='in_progress' &&
        model.nodeMap.get(model.rootId).taskLog.some(e=>e.id===t.id && e.revision===t.revision && e.at<=job.at)))
    if(node.status!=='running') {
      if (failedOutcomes.has(node.outcome)) {add('failure',node.outcomeAt,0);continue}
      if(node.outcomeAt && now-node.outcomeAt>=30000 && tasks.some(t=>{
        const change=model.nodeMap.get(model.rootId).taskLog.find(e=>e.id===t.id && e.revision===t.revision)
        return t.status==='in_progress' && change && change.at<node.outcomeAt
      })) add('unfinished',node.outcomeAt,1)
      continue
    }
    const counts=new Map()
    for(const e of node.recent.slice().reverse()){
      if(e.kind==='turn-start'||e.kind==='turn-end') break
      if(e.kind!=='tool') continue
      if(e.ok || e.aborted) counts.set(e.label,-Infinity)
      else counts.set(e.label,(counts.get(e.label)||0)+1)
      if(counts.get(e.label)===3){add('failures',e.at,1,{tool:e.label});break}
    }
    if(failedJob && !alerts.some(a=>a.node===node && a.rule==='failures'))
      add('job',failedJob.at,1,{job:failedJob.label})
    if(node.running && node.lastAt && now-node.lastAt>=300000 && !node.lens?.truncated && !/wait|approval|question/i.test(node.tool?.name??''))
      add('quiet',node.lastAt,3)
  }
  const pairs=new Set()
  for(const task of pending) {
    if(!task.overlap) continue
    const others=pending.filter(other=>other!==task && other.status==='in_progress' && scopesIntersect(task.writeScopes,other.writeScopes))
    for (const other of others.length?others:[null]) {
      const tasks=[task,other].filter(Boolean)
      const key=JSON.stringify(tasks.map(t=>t.id+':'+t.revision).sort())
      if(pairs.has(key)) continue
      pairs.add(key)
      alerts.push({key,rule:'overlap',priority:2,impact:0,tasks,at:0})
    }
  }
  return alerts.sort((a,b)=>a.priority-b.priority || b.impact-a.impact || b.at-a.at)
}

function deliveriesFor(model) {
  const items=model.signals.filter(s=>s.kind==='settled').slice()
  for (const node of model.nodes) {
    if(!localMember(node) || node.status==='running') continue
    const output=node.lens?.lastOutput
    if(output && (!node.settled || output.at>node.settled.at)) items.push({
      kind:'output',id:'output:'+node.id+':'+output.seq,actorId:node.id,at:output.at,
      ref:{kind:'output',sessionId:node.id,seq:output.seq}
    })
  }
  return items.sort((a,b)=>b.at-a.at)
}

function parallelTime(nodes, now) {
  const endpoints=[]
  for(const node of nodes.filter(localMember)) {
    let start=null
    for(const e of node.recent){
      if(e.kind==='turn-start') start=e.at
      if(e.kind==='turn-end' && start!==null) {
        if(e.at>start) endpoints.push([start,1],[e.at,-1])
        start=null
      }
    }
    if(start!==null && node.status==='running' && now>start) endpoints.push([start,1],[now,-1])
  }
  let active=0, previous=0, ms=0
  for(const [at,delta] of endpoints.sort((a,b)=>a[0]-b[0])){
    if(active>=2) ms+=at-previous
    previous=at
    active+=delta
  }
  return endpoints.length?ms:null
}
