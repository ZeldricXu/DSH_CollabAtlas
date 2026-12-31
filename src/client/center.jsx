const Avatar = React.memo(function Avatar({node,size=30}) {
  const icon=useMemo(()=>pixelAvatarForNode({...node,role:node.mode==='root'?'lead':'agent'}),[node.id,node.label,node.mode,node.name])
  return <svg width={size} height={size} aria-hidden="true" viewBox="0 0 16 16" shapeRendering="crispEdges">
    {icon.rects.map((r,i)=><rect key={i} x={r.x} y={r.y} fill={r.fill} width={r.w} height={r.h}/>)}
  </svg>
})
const noopSubscribe=()=>()=>{}
function useSource(source,enabled=true) {
  const listen=useCallback(cb=>enabled && source?source.subscribe(cb):noopSubscribe(),[source,enabled])
  const read=useCallback(()=>source?.getSnapshot()??null,[source])
  return React.useSyncExternalStore(listen,read,read)
}
function AtlasRoot(props) {
  const {sessionId,sessionList,statusSource,useTabInfo,addressOf}=props
  const info=useTabInfo?.()
  const [hidden,setHidden]=useState(false)
  const [lang,setLang]=useState(languageFromEnvironment)
  useEffect(()=>{
    const visibility=()=>setHidden(document.hidden)
    visibility()
    document.addEventListener('visibilitychange',visibility)
    const observer=new MutationObserver(()=>setLang(languageFromEnvironment()))
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
    return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',visibility)}
  },[])
  const visible=!hidden && info?.tab?.visible!==false && info?.sidebar?.expanded!==false
  const generation=useSource(props.generation)
  const list=useSource(sessionList,visible) ?? {}
  const statuses=useSource(statusSource,visible)
  const rootId=resolveRootId(sessionId,addressOf)
  const model=useMemo(()=>buildAtlasModel(list,rootId,statuses),[list,rootId,statuses])
  const tr=useMemo(()=>translator(lang),[lang])
  const l=useCallback((zh,en)=>lang==='zh'?zh:en,[lang])
  useEffect(()=>{
    if(!visible || !rootId) return
    const targets=collectRefreshTargets(list,rootId)
    if(targets.length) props.refreshProjections(targets)
  },[visible,rootId,list,props.refreshProjections])
  return <Center key={JSON.stringify([sessionId,rootId,generation?.id])} disconnected={!!props.generation&&!generation} {...props} model={model} l={l} tr={tr} visible={visible}
    values={list.projectionsBySession?.[rootId]?.values ?? {}}/>
}

function CopyText({body,l,partial=false}) {
  const [state,set]=useState('')
  useEffect(()=>{set('')},[body])
  return <React.Fragment>
    <button className="ca-btn" disabled={!body} onClick={async()=>{
      try {await navigator.clipboard.writeText(body);set('ok')} catch {set('manual')}
    }}>{state==='ok'?l('已复制','Copied'):partial?l('复制当前片段','Copy excerpt'):l('复制结果','Copy')}</button>
    {state==='manual' && <textarea aria-label={l('手动复制','Copy manually')} readOnly value={body}
      onFocus={e=>e.target.select()} autoFocus/>}
  </React.Fragment>
}

function PreviousMessage({item,rpc,rootId,l,visible}) {
  const [previous,set]=useState(null)
  useEffect(()=>{
    if(!visible)return
    const ctrl=new AbortController()
    rpc('listHistory',{rootId,sessionId:item.targetId,before:item.ref.seq},ctrl.signal).then(p=>{
      if(ctrl.signal.aborted)return
      const last=p.items.filter(e=>e.senderSessionId===item.actorId).at(-1)
      if(last?.kind==='agent-message')set(toSignal(last))
    }).catch(()=>{})
    return ()=>ctrl.abort()
  },[visible,item.id])
  return previous && <details><summary>{l('此前同一成员消息 · 未确认关联','Earlier message · unverified link')}</summary>
    <Evidence item={previous} rpc={rpc} rootId={rootId} l={l} visible={visible}/></details>
}

function Evidence({item,rpc,rootId,l,visible,initial}) {
  const [page,setPage]=useState(null)
  const [error,setError]=useState(false)
  const [offset,setOffset]=useState(0)
  const [attempt,retry]=useState(0)
  useEffect(()=>{
    if(!visible || !rpc) return
    const controller=new AbortController()
    setError(false)
    rpc('getEvidence',{rootId,ref:{...item.ref,offset}},controller.signal).then(data=>{
      if(!controller.signal.aborted) setPage(data)
    }).catch(()=>{if(!controller.signal.aborted)setError(true)})
    return ()=>controller.abort()
  },[visible,rpc,rootId,item.id,offset,attempt])
  if(error || !rpc) return <div className="ca-line">{l('原文暂不可用','Text unavailable')}
    {rpc && <button className="ca-link" onClick={()=>retry(n=>n+1)}>{l('重试','Retry')}</button>}</div>
  const value=page??initial
  if(!value || (offset>0&&!page))return <small>{l('正在读取…','Loading…')}</small>
  if(value.paths) return <div className="ca-body">{value.total} {l('项变更','changes')} · +{value.added} −{value.deleted}
    {value.paths.map(p=><div key={p}>{p}</div>)}</div>
  const move=n=>{setPage(null);setOffset(n)}
  return <div>
    {value.note && <small>{value.note==='omitted'?l('已省略收尾正文，请查看结束前的消息。','Closing output omitted. Check prior messages.'):
      value.note==='interrupted'?l('输出中断','Interrupted output'):l('系统通知 · 未确认交付正文','Notice · no confirmed delivery text')}</small>}
    {value.note==='omitted' && <PreviousMessage item={item} rpc={rpc} rootId={rootId} l={l} visible={visible}/>}
    <div className="ca-body">{value.text||l('没有可用正文','No text available')}</div>
    <div className="ca-actions">
      <CopyText body={value.text} partial={offset>0 || value.next!==null} l={l}/>
      {offset>0 && <button className="ca-link" onClick={()=>move(0)}>{l('回到开头','Start')}</button>}
      {page?.next!=null && <button className="ca-link" onClick={()=>move(page.next)}>{l('下一段','Next part')}</button>}
    </div>
  </div>
}

function reportFor(model,rows,previews,include,l,tr,now) {
  const safe=s=>String(s??'').replace(/([\\`*_{}[\]()<>!#|~])/g,'\\$1').replace(/\r?\n/g,'\n> ')
  const lines=['# '+l('协作记录','Collaboration report'),'',
    new Date(now).toLocaleString(), l('共享任务完成 ','Shared tasks completed ')+model.stats.tasksDone+'/'+model.tasks.length,
    l('仅含当前可见记录。成员自述未经独立验证。','Visible records only. Member reports are unverified.'),'']
  for(const t of model.tasks.filter(t=>t.status!=='completed')) lines.push('- '+safe(t.id)+' · '+safe(t.subject))
  for(const r of rows) {
    lines.push('','## '+safe(model.nodeMap.get(r.actorId)?.fullName)+' · '+formatClock(r.at)+' · '+(r.kind==='output'?l('最近输出','Latest output'):safe(outcomeLabel(r.stopReason,tr))))
    const p=previews.get(r.id)
    if(include && p?.text)lines.push('> '+safe(p.text)+(p.next!=null?'…':''))
  }
  return lines.join('\n')
}

function Results({ui,items,brief=false}) {
  const {model,l,tr,rpc,visible,open}=ui
  const [expanded,setExpanded]=useState('')
  const [history,setHistory]=useState(false)
  const [page,setPage]=useState(0)
  const [include,setInclude]=useState(false)
  const [selected,setSelected]=useState([])
  const [report,setReport]=useState('')
  const [previews,setPreviews]=useState(new Map())
  const all=history?items:[...new Map(items.slice().reverse().map(i=>[i.actorId,i])).values()].sort((a,b)=>b.at-a.at)
  const rows=all.slice(page*8,page*8+(brief?3:8))
  const keys=JSON.stringify(rows.map(r=>r.id))
  useEffect(()=>{
    if(!rpc || !visible || !rows.length) return
    const ac=new AbortController()
    rpc('getPreviews',{rootId:model.rootId,refs:rows.map(i=>i.ref)},ac.signal).then(data=>{
      if(!ac.signal.aborted)setPreviews(new Map(rows.map((i,n)=>[i.id,data[n]])))
    }).catch(()=>{})
    return ()=>ac.abort()
  },[keys,rpc,visible,model.rootId])
  const pick=rows.filter(r=>selected.includes(r.id))
  return <section>
    <h3>{brief?l('最近交付','Recent results'):l('成果与回报','Results')} <small>{all.length}</small>
    {!brief && <button className="ca-link" onClick={()=>{setHistory(!history);setPage(0);setSelected([])}}>{history?l('仅最近一次','Latest only'):l('全部轮次','All rounds')}</button>}</h3>
    {!rows.length && <p>{l('尚未收到成员回报。','No results yet.')}</p>}
    {rows.map(r=>{
      const node=model.nodeMap.get(r.actorId)
      const content=previews.get(r.id)
      return <article key={r.id}>
        <div className="ca-line ca-result">
          {!brief && <input type="checkbox" aria-label={l('选入报告','Include in report')+' '+node?.fullName} checked={selected.includes(r.id)}
            onChange={e=>setSelected(e.target.checked?[...selected,r.id]:selected.filter(id=>id!==r.id))}/>}
          {node && <Avatar node={node} size={22}/>}
          <b>{node?.fullName??'—'}</b>
          <small>{r.kind==='output'?l('最近输出 · 未确认交付','Unconfirmed output'):outcomeLabel(r.stopReason,tr)}</small>
          <time>{formatClock(r.at)}</time>
        </div>
        {expanded===r.id?<Evidence key={r.id} {...ui} rootId={model.rootId} item={r} initial={content}/>:
          <p className="ca-preview">{content?.note?l('通知或不完整输出 · 展开核对','Notice or partial result'):content?.text||l('展开查看来源','Open to inspect source')}{content?.next!=null?'…':''}</p>}
        <div className="ca-actions">
          <button className="ca-link" onClick={()=>setExpanded(expanded===r.id?'':r.id)}>{expanded===r.id?l('收起','Close'):l('查看原文','View text')}</button>
          {expanded!==r.id && content?.text && !content.note && content.next===null && <CopyText l={l} body={content.text}/>}
          {open(node)}
        </div>
      </article>
    })}
    {!brief && <div className="ca-actions">
      {page>0 && <button className="ca-btn" onClick={()=>setPage(page-1)}>{l('上一页','Previous')}</button>}
      {all.length>(page+1)*8 && <button className="ca-btn" onClick={()=>setPage(page+1)}>{l('下一页','Next')}</button>}
      <label><input type="checkbox" checked={include} onChange={e=>setInclude(e.target.checked)}/>{l('含正文预览','Include excerpts')}</label>
      <button className="ca-btn" disabled={!pick.length} onClick={()=>setReport(reportFor(model,pick,previews,include,l,tr,Date.now()))}>{l('预览报告','Report')} ({pick.length})</button>
    </div>}
    {report && <div><p>{l('分享前请核对敏感信息。','Review before sharing.')}</p><textarea readOnly rows={8} value={report}/><CopyText body={report} l={l}/>
      <button className="ca-link" onClick={()=>{
        const url=URL.createObjectURL(new Blob([report],{type:'text/markdown;charset=utf-8'}))
        const a=document.createElement('a')
        a.href=url
        a.download='collaboration-'+new Date().toISOString().slice(0,10)+'.md'
        a.click()
        setTimeout(()=>URL.revokeObjectURL(url),1000)
      }}>{l('保存 Markdown','Save Markdown')}</button>
      <button className="ca-link" onClick={()=>setReport('')}>{l('关闭','Close')}</button></div>}
  </section>
}

function Tasks({ui,selected,select}) {
  const {model,l,graph,open,inspect}=ui
  const [diagram,setDiagram]=useState(false)
  const groups={in_progress:l('进行中','In progress'),ready:l('可开始','Ready'),waiting:l('等待前置任务','Waiting'),check:l('依赖待核对','Check dependencies'),completed:l('已完成','Done')}
  if(!model.tasks.length)return <p>{l('暂无共享任务。委派和任务可以独立存在。','No shared tasks. Delegations can exist independently.')}</p>
  const link=id=><button key={id} className="ca-link" onClick={()=>select(id)}>{id} {model.taskMap.get(id)?.subject}</button>
  const levels=[]
  const pool=new Set(model.tasks.map(t=>t.id))
  while(pool.size){
    const level=model.tasks.filter(t=>pool.has(t.id) && t.blockedBy.every(id=>!pool.has(id)))
    if(!level.length){ levels.push([...pool]);break }
    levels.push(level.map(t=>t.id))
    for(const t of level)pool.delete(t.id)
  }
  const task=model.taskMap.get(selected)
  const g=graph.get(selected)
  const owner=model.nodeMap.get(task?.ownerId)
  return <section>
    <h3>{l('共享任务','Shared tasks')} <small>{model.tasks.length}</small>
      <button className="ca-link" onClick={()=>setDiagram(!diagram)}>{diagram?l('列表','List'):l('依赖图','Dependencies')}</button></h3>
    {task && <article className="ca-detail">
      <div className="ca-line"><b>{task.id} · {task.subject}</b><button className="ca-link" onClick={()=>select(null)}>{l('关闭','Close')}</button></div>
      <p>{task.description}</p>
      <div className="ca-actions">{owner?<button className="ca-link" onClick={()=>inspect(owner.id)}>{owner.fullName}</button>:task.ownerName||l('未分配','Unassigned')}{open(owner)}</div>
      {task.blockedBy.length>0 && <p>{l('前置','Requires')} · {task.blockedBy.map(link)}</p>}
      {g.affected.length>0 && <p>{l('影响','Affects')} · {g.affected.map(link)}</p>}
      {task.writeScopes.length>0 && <p>{l('写入范围','Write scopes')} · {task.writeScopes.join(', ')}</p>}
      {task.overlap && <p>{l('声明的写入范围重叠，请核对实际改动。','Declared scopes overlap. Check actual edits.')}</p>}
      {model.signals.filter(s=>s.taskId===selected).map(s=><div key={s.id}><small>{formatClock(s.at)} · {s.taskAction} · v{s.task.revision}</small></div>)}
    </article>}
    {diagram ? levels.map((ids,i)=><div className="ca-level" key={i}>
      {ids.map(id=><button className="ca-btn" key={id} aria-pressed={selected===id} onClick={()=>select(id)}>
        <small>{model.taskMap.get(id).blockedBy.join(' + ') || l('起点','Start')} → </small>{id} · {model.taskMap.get(id).subject}
        <small> · {groups[graph.get(id).state]}</small>
      </button>)}
    </div>) : Object.entries(groups).map(([state,label])=>{
      const rows=model.tasks.filter(t=>graph.get(t.id).state===state)
      if(!rows.length)return null
      return <details key={state} open={state!=='completed'}>
        <summary>{label} · {rows.length}</summary>
        {rows.map(t=><button className="ca-task" key={t.id} aria-pressed={selected===t.id} onClick={()=>select(t.id)}>
          <span><small>{t.id}</small>　{t.subject}</span>
          <small>{t.ownerName||model.nodeMap.get(t.ownerId)?.fullName||l('未分配','Unassigned')}
            {state==='waiting'?' ← '+graph.get(t.id).waiting.join(', '):''}{t.overlap?' · ⚠':''}</small>
        </button>)}
      </details>
    })}
  </section>
}

function Alerts({ui,alerts}) {
  const {l,tr,inspect,open,toTask}=ui
  const [ignored,setIgnored]=useState([])
  const [all,show]=useState(false)
  const rows=alerts.filter(a=>!ignored.includes(a.key))
  if(!rows.length)return null
  return <section>
    <h3>{l('需要关注','Attention')} <small>{rows.length}</small></h3>
    {rows.slice(0,all?undefined:3).map(a=>{
      const title={job:l('后台作业失败 · ','Job failed · ')+a.job,failure:outcomeLabel(a.node?.outcome,tr),overlap:l('写入范围重叠','Overlapping scopes'),
        failures:a.tool+l(' 连续失败 3 次',' failed three times'),unfinished:l('本轮已结束，任务仍在进行','Turn ended with open work'),
        quiet:l('超过 5 分钟没有新记录','No events for over 5 min')}[a.rule]
      return <article key={a.key} className={'ca-alert '+(a.priority===0?'ca-danger':'')}>
        <div className="ca-line"><b>{a.node?a.node.fullName+' · ':''}{title}</b>
          <button className="ca-link" onClick={()=>setIgnored([...ignored,a.key])}>{l('忽略','Dismiss')}</button></div>
        <p>{a.tasks.map(t=>t.id+' '+t.subject).join(' · ')}
          {a.impact>0?' · '+l('影响 '+a.impact+' 个后续任务',a.impact+' downstream'):''}</p>
        <div className="ca-actions">
          {a.node && <button className="ca-link" onClick={()=>inspect(a.node.id)}>{l('查看证据','Inspect')}</button>}
          {a.tasks.length>0 && <button className="ca-link" onClick={()=>toTask(a.tasks[0].id)}>{l('查看依赖','Dependencies')}</button>}
          {open(a.node)}
          {!!a.at && <time>{formatClock(a.at)}</time>}
        </div>
      </article>
    })}
    {rows.length>3 && <button className="ca-link" onClick={()=>show(!all)}>{all?l('收起','Less'):l('全部提醒','All alerts')}</button>}
  </section>
}

function Members({ui,rows,title}) {
  const {l,tr,inspect,open,now}=ui
  if(!rows.length)return null
  return <section><h3>{title} <small>{rows.length}</small></h3>
    {rows.map(n=><article key={n.id}>
      <div className="ca-line">
        <button className="ca-person" data-node-id={n.id} onClick={()=>inspect(n.id)}>
          <Avatar node={n}/><span><b>{n.fullName}</b><small>{n.label}</small></span>
        </button>
        {open(n)}
      </div>
      <div className="ca-meta">
        <span data-state={n.status}>{n.mode==='external' && !n.settled?l('已委派，等待回报','Awaiting report'):
          n.status==='running'?(n.lens?.active?.map(t=>t.name).join(' + ') || l('运行中','Running')):n.outcome?outcomeLabel(n.outcome,tr):statusLabel(n,tr)}</span>
        {(n.timing || n.lens) && <span>{formatDuration(nodeElapsed(n,now))}</span>}
        {n.usage && <span>{formatTokens(n.tokenTotal)} tok</span>}
        {!!n.lens?.resolvedTools && <span>{l('工具失败 ','Failed calls ')}{n.lens.failedTools}/{n.lens.resolvedTools}</span>}
      </div>
    </article>)}
  </section>
}

function Earlier({ui}) {
  const {model,l,rpc,visible}=ui
  const [id,choose]=useState(model.rootId)
  const [page,setPage]=useState(null)
  const [selected,focus]=useState(null)
  const [error,setError]=useState(false)
  const [busy,setBusy]=useState(false)
  const ac=useRef(null)
  useEffect(()=>{setBusy(false);return ()=>ac.current?.abort()},[id,visible])
  const node=model.nodeMap.get(id)
  const before=page?page.next:node?.inbox[0]?.seq
  async function load(){
    ac.current?.abort()
    const controller=ac.current=new AbortController()
    setBusy(true);setError(false);focus(null)
    try {
      const p=await rpc('listHistory',{rootId:model.rootId,sessionId:id,before},controller.signal)
      if(!controller.signal.aborted)setPage(p)
    }catch{if(!controller.signal.aborted)setError(true)}
    finally{if(!controller.signal.aborted)setBusy(false)}
  }
  return <details>
    <summary>{l('更早的收件记录','Earlier inbox')}</summary>
    <div className="ca-actions"><select value={id} onChange={e=>{choose(e.target.value);setPage(null);focus(null)}}>
      {model.nodes.filter(n=>n.mode==='root'||localMember(n)).map(n=><option value={n.id} key={n.id}>{n.fullName}</option>)}
    </select>
    <button className="ca-btn" disabled={!before||busy||!visible} onClick={load}>{l('向前查 50 条日志','Previous 50 entries')}</button></div>
    {error && <p>{l('历史不可用','History unavailable')}</p>}
    {page && !page.items.length && <p>{l('这段日志中没有协作消息','No messages in this range')}</p>}
    {page?.items.map(toSignal).map(s=><button key={s.id} className="ca-task" onClick={()=>focus(s)}>{formatClock(s.at)} · {model.nodeMap.get(s.actorId)?.fullName||'—'}</button>)}
    {selected && <Evidence key={selected.id} {...ui} rootId={model.rootId} item={selected}/>}
  </details>
}

function Center({disconnected,model,values,l,tr,openChild,sessionId,rpc,visible,refreshProjections}) {
  const {rootId,team}=model
  // Last visible cut is process-local and contains no message bodies.
  const seen=useRef(null)
  const [away,setAway]=useState(0)
  useEffect(()=>{
    if (!visible || disconnected) return
    const next=new Set(model.signals.map(s=>s.id))
    if(seen.current?.away) setAway(model.signals.filter(s=>!seen.current.ids.has(s.id) && ['message','settled','task','spawn'].includes(s.kind)).length)
    seen.current={ids:next,away:false}
  },[model,visible,disconnected])
  useEffect(()=>{if(!visible && seen.current) seen.current.away=true},[visible])
  const [view,setView]=useState(sessionId!==rootId?'graph':'overview')
  const [thread,setThread]=useState(null)
  const [member,setMember]=useState(sessionId!==rootId?sessionId:null)
  const [selected,select]=useState(null)
  const [event,setEvent]=useState(null)
  const [error,setError]=useState(false)
  const [cut,setCut]=useState(null)
  const [playing,play]=useState(false)
  const [speed,setSpeed]=useState(4)
  const [snapshot,freeze]=useState(null)
  const [browserOffline,setOffline]=useState(false)
  const offline=disconnected||browserOffline
  const reduced=useReducedMotion()
  const scroller=useRef(null)
  const history=snapshot??model
  const replay=cut!==null
  const stage=useMemo(()=>replay?deriveReplay(history,cut):model,[history,cut,model])
  const mode=replay?(playing?'replay':'paused'):'live'
  const now=useTicker(visible && !offline && !replay && (model.stats.running>0 || view==='graph' || model.tasks.some(t=>t.status==='in_progress')))
  const time=cut??now
  const min=history.signals[0]?.at??0
  const max=history.signals.at(-1)?.at??now
  const graph=useMemo(()=>dependencies(stage.tasks),[stage.tasks])
  const deliveries=useMemo(()=>deliveriesFor(model),[model])
  const alerts=useMemo(()=>replay?[]:diagnose(model,now,offline,graph),[model,now,offline,graph,replay])
  const missing=model.nodes.filter(n=>n.mode!=='external' && (n.projectionState!=='ready'||n.mode==='unknown'))
  const cropped=model.nodes.some(n=>n.lens?.truncated)
  const hasTeam=!!team.failure || model.nodes.length>1 || model.tasks.length>0 || model.signals.some(s=>s.kind==='settled'||s.kind==='message'||s.kind==='task')
  const gap=model.nodes.filter(n=>n.mode!=='external' && n.projectionState==='ready' && !n.lens)
  const partial=!!(team.failure || missing.length || gap.length)
  const pendingRefresh=useRef(new Set())
  useEffect(()=>{
    if (!visible || offline || replay) return
    const quiet=alerts.filter(a=>a.rule==='quiet'&&!pendingRefresh.current.has(a.key))
    if(quiet.length) {
      for(const a of quiet) pendingRefresh.current.add(a.key)
      refreshProjections(quiet.map(a=>a.node.id))
    }
  },[visible,offline,replay,alerts,refreshProjections])
  const retry=()=>refreshProjections(model.nodes.filter(n=>n.mode!=='external'&&n.mode!=='unknown'&&n.projectionState!=='migration-required').map(n=>n.id))
  useEffect(()=>{
    const off=()=>setOffline(true),on=()=>{setOffline(false);if(visible)retry()}
    window.addEventListener('offline',off)
    window.addEventListener('online',on)
    return ()=>{window.removeEventListener('offline',off);window.removeEventListener('online',on)}
  },[model,visible])
  useEffect(()=>{
    if(!visible || !playing || !replay) return
    if(cut>=max){play(false);return}
    const timer=setTimeout(()=>setCut(Math.min(max,cut+200*speed)),200)
    return ()=>clearTimeout(timer)
  },[cut,max,visible,playing,speed,replay])
  useEffect(()=>{scroller.current?.scrollTo(0,0)},[view,selected,member,event])
  const reset=()=>{setCut(null);freeze(null);play(false);setEvent(null);setMember(null);setThread(null)}
  const scrub=t=>{freeze(history);setCut(t);play(false);setEvent(null);setMember(null)}
  const navigate=next=>{setView(next);setThread(null);setEvent(null);setError(false);setMember(null);select(null)
    if(!['graph','tasks','records'].includes(next)) reset()}
  const toTask=id=>{navigate('tasks');select(id)}
  const inspect=id=>{navigate('graph');setMember(id)}
  const open=node=>isReadable(node)&&!replay?<button className="ca-link" onClick={()=>setError(!openChild(node.id,node.parentId))}>{tr('insp.openSession')}</button>:null
  const ui={model:stage,l,tr,inspect,toTask,open,now:time,graph,visible:visible&&!offline,rpc}
  const tabs={overview:l('概览','Overview'),tasks:l('任务','Tasks'),results:l('成果','Results'),graph:l('关系','Map'),records:l('记录','Log')}
  const current=stage.nodeMap.get(member)
  useEffect(()=>{
    if (!current || view!=='graph')return
    const el=[...scroller.current.querySelectorAll('.dsh-atlas-node')].find(el=>el.dataset.nodeId===current.id)
    el?.scrollIntoView({block:'nearest',inline:'center'})
  },[view,member])
  const children=model.nodes.slice(1)
  const running=children.filter(n=>n.status==='running'||(n.mode==='external'&&!n.settled))
  const waiting=model.tasks.filter(t=>graph.get(t.id)?.state==='waiting')
  const available=model.tasks.filter(t=>graph.get(t.id)?.state==='ready'&&!t.ownerId)
  const active=values.persistentMode
  const goal=values.goal
  const duration=parallelTime(model.nodes,now)
  const recentChanges=model.nodes[0]?.lens?.changes?.at(-1)
  const hasRead=model.nodes.some(n=>n.lens?.jobs?.length||n.lens?.workflows?.length)
  const connected=visible&&!offline
  return <div className={'dsh-atlas-root ca'+(reduced||!connected?' dsh-atlas-reduce':'')} data-atlas-mode={mode}>
    <style>{ATLAS_CSS}</style>
    <header className="ca-line ca-header"><b>{tr('tab.title')}</b>
      <span className="ca-health" data-live={connected&&!partial&&!replay}>{replay?l('回放','Replay'):offline?l('离线','Offline'):partial?l('部分数据','Partial'):l('已同步','Synced')}</span>
      <button className="ca-refresh" onClick={retry} title={l('刷新','Refresh')} aria-label={l('刷新','Refresh')}>↻</button>
    </header>
    {hasTeam && <nav>{Object.entries(tabs).map(([id,title])=><button key={id} aria-pressed={id===view} onClick={()=>navigate(id)}>{title}</button>)}</nav>}
    {replay && <div className="ca-line ca-banner">{l('回放','Replay')} · {formatClock(cut)}
      <button className="ca-link" onClick={reset}>{tr('tl.live')}</button></div>}
    {away>0 && <button className="ca-link" onClick={()=>{setAway(0);navigate('records')}}>{l('离开期间新增协作记录','New activity while away')} · {away} →</button>}
    {error && <div className="ca-banner">{tr('insp.openFailed')}</div>}
    {partial && <div className="ca-banner">{team.failure?l('任务数据可能过期','Task data may be stale'):
      gap.length?l('扩展数据未加载，请检查插件版本','Extension data unavailable'):l('未读取的分支 ','Unread branches ')+missing.length}
      <button className="ca-link" onClick={retry}>{l('重试','Retry')}</button></div>}
    {!hasTeam?<EmptyState tr={tr} loading={['idle','missing','loading'].includes(model.rootState)} failed={model.rootState==='error'}/>:
    <div className={'ca-scroll ca-'+view} ref={scroller}>
      {view==='overview' && <React.Fragment>
        <div className="ca-metrics">
          <div className="ca-line">
            <b>{model.tasks.length?l('共享任务','Shared tasks'):l('协作成员','Delegates')}</b>
            <strong>{model.tasks.length?model.stats.tasksDone+' / '+model.tasks.length:children.length}</strong>
            <small>{l('运行中 ','Running ')}{children.filter(n=>n.status==='running').length}</small>
          </div>
          {model.tasks.length>0 && <progress value={model.stats.tasksDone} max={model.tasks.length}/>}
          {(goal?.goal||active?.active) && <div className="ca-meta">
            {goal?.goal&&<span>{l('目标','Goal')} · {goal.goal.phase} · {goal.roundsStarted}/{goal.goal.maxGoalRounds}</span>}
            {active?.active&&<span>∞ {active.paused?l('已暂停','Paused'):active.budgetMs&&active.deadlineAt?l('截止 ','Until ')+formatClock(active.deadlineAt):l('未设时限','Untimed')}</span>}
          </div>}
        </div>
        {goal?.goal?.phase==='blocked' && <div className="ca-banner">{l('目标已阻塞，请在原生目标面板核对原因。','Goal blocked. Check the native goal panel.')}</div>}
        <Alerts ui={ui} alerts={alerts}/>
        <Members ui={ui} rows={running} title={l('执行与等待','In flight')}/>
        {deliveries.length>0 && <Results ui={ui} brief items={deliveries}/>}
        {waiting.length>0 && <section><h3>{l('等待前置任务','Waiting')}</h3>
          {waiting.map(t=><button className="ca-task" key={t.id} onClick={()=>toTask(t.id)}>{t.subject} ← {graph.get(t.id).waiting.join(', ')}</button>)}</section>}
        {available.length>0 && team.enabled && <button className="ca-link" onClick={()=>toTask(available[0].id)}>{l('可认领任务','Unassigned tasks')} · {available.length} →</button>}
        <Members ui={ui} rows={children.filter(n=>!running.includes(n))} title={l('其他成员','Other members')}/>
        <details><summary>{l('用量与并行度','Usage and concurrency')}</summary>
          {model.nodes.map(n=><div className="ca-line" key={n.id}><span>{n.fullName}</span>
            <small>{n.usage?formatTokens(n.tokenTotal)+' tok':'—'}</small>
            <small>{n.timing||n.lens?formatDuration(nodeElapsed(n,now)):'—'}</small></div>)}
          <p>{l('可见窗口内的并行时间','Parallel time in visible window')} · {duration===null?'—':formatDuration(duration)}</p>
        </details>
        {recentChanges && <details onToggle={e=>setEvent(e.currentTarget.open?{id:'changes'+recentChanges.seq,ref:{sessionId:rootId,seq:recentChanges.seq,kind:'changes'}}:null)}>
          <summary>{l('最近一轮工作区变更','Latest workspace changes')}</summary>
          {event && <Evidence {...ui} rootId={rootId} item={event}/>}</details>}
        {hasRead && <details><summary>{l('成员作业及历史阶段','Jobs and prior phases')}</summary>
          {model.nodes.map(n=><Jobs node={n} key={n.id}/>)}</details>}
      </React.Fragment>}
      {view==='tasks' && <Tasks ui={ui} selected={selected} select={select}/>}
      {view==='results' && <Results ui={ui} items={deliveries}/>}
      {view==='graph' && <React.Fragment>
        <GraphStage {...stage} rootId={rootId} tr={tr} now={time} mode={mode} reducedMotion={reduced||!connected} selectedNodeId={member} onSelectNode={id=>{setThread(null);setMember(id)}} onThread={edge=>{setThread(edge);setMember(null)}}/>
        {thread && <div className="ca-evidence">
          <button className="ca-link" onClick={()=>setThread(null)}>{l('关闭往来','Close thread')}</button>
          {stage.signals.filter(s=>s.ref && ((s.actorId===thread.from && s.targetId===thread.to)||(s.actorId===thread.to && s.targetId===thread.from))).reverse().map(s=>
            <button className="ca-task" key={s.id} onClick={()=>{navigate('records');setEvent(s)}}>{describeSignal(s,stage.nodeMap,tr)} · {formatClock(s.at)}</button>)}
        </div>}
        {current && <Inspector key={current.id} node={current} tasks={stage.tasks} signals={stage.signals} map={stage.nodeMap} tr={tr} now={time}
          openChild={replay?null:id=>openChild(id,current.parentId)} onClose={()=>setMember(null)} onSelectNode={setMember} onSelectTask={toTask}/>}
        {current && <div className="ca-evidence">{stage.signals.filter(s=>s.ref&&(s.actorId===member||s.targetId===member)).slice(-6).reverse().map(s=>
          <button className="ca-task" key={s.id} onClick={()=>{navigate('records');setEvent(s)}}>{describeSignal(s,stage.nodeMap,tr)} · {formatClock(s.at)}</button>)}</div>}
      </React.Fragment>}
      {view==='records' && <React.Fragment>
        {event && <article><div className="ca-line"><b>{describeSignal(event,stage.nodeMap,tr)}</b>
          <button className="ca-link" onClick={()=>setEvent(null)}>{l('关闭','Close')}</button></div>
          {event.ref && <Evidence {...ui} rootId={rootId} item={event} key={event.id}/>}
          {event.task && <button className="ca-link" onClick={()=>toTask(event.taskId)}>{event.taskId} →</button>}
          {open(stage.nodeMap.get(event.actorId))}</article>}
        <TimelineDock signals={stage.signals} allSignals={history.signals} map={stage.nodeMap} tr={tr} mode={mode} cursorAt={cut}
          bounds={{min,max}} liveEdge={max} playing={playing} visible={visible} onScrub={scrub} onLive={reset}
          onTogglePlay={()=>{if(playing)play(false);else{scrub(!replay||cut>=max?min:cut);play(true)}}}
          speed={speed} onSpeed={setSpeed} onSelectSignal={setEvent}/>
        {!replay && <Earlier ui={ui}/>}
      </React.Fragment>}
      {cropped && <p>{l('仅展示近期记录，窗口外的状态可能不完整。','Recent history only. Earlier state may be incomplete.')}</p>}
    </div>}
  </div>
}

function Jobs({node}) {
  const jobs=new Map(), phases=new Map()
  for(const j of node.lens?.jobs??[])jobs.set(j.id,j)
  for(const w of node.lens?.workflows??[]){
    const id=JSON.stringify([w.run,w.member])
    phases.set(id,{label:w.label||phases.get(id)?.label||w.run,status:w.outcome||'—'})
  }
  return [...jobs,...phases].map(([id,item])=><p key={id}>{node.fullName} · {item.label} · {item.status}</p>)
}
