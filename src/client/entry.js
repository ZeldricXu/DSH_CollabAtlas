const internals = {
  diagnose, dependencies, deliveriesFor, parallelTime, TAB_ID, TAB_KIND, STRINGS, ATLAS_CSS,
  translator, languageFromEnvironment, formatDuration, formatTokens, formatClock, formatTaskId,
  tokenTotal, colorFor, statusFromOutcome, statusFromStopReason, activityText, statusLabel, nodeElapsed,
  resolveRootId, collectRefreshTargets, normalizeTask, annotateOverlaps, scopesIntersect, taskActionOf,
  buildAtlasModel, deriveReplay, compareSignals, computeStats,
  layoutTree, lineagePath, messagePath, describeSignal, signalCategory, signalIcon,
  actorName, outcomeLabel, EmptyState, GraphStage, Inspector, TaskBoard, TimelineDock, AtlasRoot,
}

return {
  name: 'collab-atlas',
  inject: ['slots', 'sessions', 'sidebarRightTabs', 'sidebarRight', 'connection', 'uiSession', 'uiSession:sessionStatus'],
  internals,
  apply(ctx) {
    const t = translator(languageFromEnvironment())
    const inFlight = new Set()

    const queue = []
    let active = 0, disposed = false
    const pump = () => {
      while(!disposed && active<3 && queue.length) {
        const id=queue.shift()
        active++
        Promise.resolve().then(()=>ctx.sessions.refreshProjections(id)).catch(()=>{}).finally(()=>{
          inFlight.delete(id)
          active--
          pump()
        })
      }
    }
    ctx.effect(()=>()=>{disposed=true;queue.length=0})
    const ensureProjections = ids => {
      for (const id of ids) {
        if (typeof id !== 'string' || !id || inFlight.has(id)) continue
        inFlight.add(id)
        queue.push(id)
      }
      pump()
    }
    const addressOf = id => {
      try { return ctx.sessions.subagentAddress(id) } catch (_error) { return undefined }
    }
    const openChild = (id, parentId) => {
      try {
        const address = addressOf(id)
        if (!address || typeof address.parentSessionId !== 'string' || typeof address.childSessionId !== 'string') return false
        if (address.childSessionId!==id || (parentId && parentId!==address.parentSessionId)
            || !['one-shot','continuable'].includes(address.mode)) return false
        const list=ctx.sessions.list?.getSnapshot()
        const child=list?.projectionsBySession?.[id]
        if(list && (child?.state!=='ready' || list.byId[id]?.formatStatus==='migration-required'
          || child.values?.subagent && child.values.subagent.mode!==address.mode)) return false
        const url = `dsh-resource://subagentchat/session/${encodeURIComponent(address.childSessionId)}?parent=${encodeURIComponent(address.parentSessionId)}&mode=${encodeURIComponent(address.mode || 'unknown')}`
        ctx.sidebarRight.openResource(url, { kind: 'subagentchat', preferNewPane: true })
        return true
      } catch (_error) {
        return false
      }
    }
    const statusSource=ctx.uiSession?.sessionStatus
    const face = {
      sessionList:ctx.sessions.list, generation:ctx.connection?.generation,
      statusSource,
      async rpc(method,payload,signal) {
        const result=await ctx.connection.rpc.call('/collab-atlas-v2',method,payload,signal)
        if(!result.ok) throw Error(result.error?.code ?? 'unavailable')
        return result.value
      },
      addressOf,
      refreshProjections: ensureProjections,
      openChild,
    }
    ctx.effect(() => ctx.sidebarRightTabs.register({
      id: TAB_ID,
      kind: TAB_KIND,
      priority: 'extension',
      title: () => t('tab.title'),
      guide: [{
        id: 'open',
        order: 70,
        title: () => t('tab.title'),
        description: () => t('tab.description'),
      }],
    }), 'collab-atlas: sidebar tab type')
    // A passive entry only. It must never open the sidebar on a Session change.
    ctx.inject?.(['sessionPanelActivities'],scope=>{
      scope.effect(()=>scope.sessionPanelActivities.register({
        id:'collab-atlas-alerts',order:260,title:()=>t('tab.title'),
        observe(sessionId) {
          let last, rows=[]
          const onClick=()=>ctx.sidebarRight.openTabIn(sessionId,TAB_KIND)
          return {
            subscribe(listener) {
              const off=ctx.sessions.list.subscribe(listener)
              const stop=statusSource?.subscribe(listener)
              const dispose=ctx.connection?.generation?.subscribe(listener)
              return ()=>{off();stop?.();dispose?.()}
            },
            getSnapshot() {
              const list=ctx.sessions.list.getSnapshot()
              const root=resolveRootId(sessionId,addressOf)
              if(ctx.connection?.generation && !ctx.connection.generation.getSnapshot()){
                if(last!==''){last='';rows=[]}
                return rows
              }
              const alerts=diagnose(buildAtlasModel(list,root,statusSource?.getSnapshot()),Date.now())
                .filter(a=>a.rule==='failure' && a.tasks.length)
              const key=alerts.map(a=>a.key).join('|')
              if(last!==key) {
                last=key
                rows=alerts.length?[{id:'issues',status:'attention',time:alerts[0].at,
                  text:alerts[0].node.fullName+' · '+outcomeLabel(alerts[0].node.outcome,t),
                  action:{kind:'goto',onClick}}]:[]
              }
              return rows
            }
          }
        }
      }))
    })
    ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
      name: 'sidebar.right.pane.tab',
      key: TAB_ID,
      inject: () => face,
    }, AtlasRoot))
  },
}
