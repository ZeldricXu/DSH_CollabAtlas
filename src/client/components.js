function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    try {
      return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch (_error) { return false }
  })
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches === true)
    update()
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update)
      return () => media.removeEventListener('change', update)
    }
    return undefined
  }, [])
  return reduced
}

function useTicker(active) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return undefined
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(timer)
  }, [active])
  return now
}

function EmptyState({ loading, failed, tr }) {
  return h('div', { className: 'dsh-atlas-empty', role: 'status' },
    h('div', { className: 'dsh-atlas-empty-title' }, tr(loading ? 'empty.loading' : failed ? 'empty.error' : 'empty.title')),
    !loading && !failed ? h('div', { className: 'dsh-atlas-empty-body' }, tr('empty.body')) : null)
}

function GraphStage({ nodes, edges, signals, selectedNodeId, onSelectNode, tr, mode, now, reducedMotion, rootId, tasks, onThread }) {
  const topoKey = nodes.map(node => `${node.id}:${node.parentId}`).join('|')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const layout = useMemo(() => layoutTree(nodes), [topoKey])
  const map = useMemo(() => new Map(nodes.map(node => [node.id, node])), [nodes])
  const edgeClock = now
  const threads = new Map()
  for (const e of edges) if (e.kind==='message'||e.kind==='settled') {
    const key=JSON.stringify([e.kind,e.from,e.to])
    const prev=threads.get(key)
    if (!prev || prev.at<=e.at)threads.set(key,e)
  }
  const visibleFlow = [...edges.filter(e=>e.kind==='lineage'),...threads.values()].filter(edge => {
    if (edge.kind === 'lineage') return layout.positions[edge.from] && layout.positions[edge.to]
    if (edge.kind === 'message' || edge.kind === 'settled') {
      return layout.positions[edge.from] && layout.positions[edge.to]
        && edge.at <= edgeClock
    }
    return false
  })
  const comets = (!reducedMotion && mode === 'live')
    ? signals.filter(sig => (sig.kind === 'message' || sig.kind === 'settled')
      && sig.at <= now && now - sig.at <= COMET_MS
      && layout.positions[sig.actorId] && layout.positions[sig.targetId])
    : []
  const hasSelection = selectedNodeId !== null && map.has(selectedNodeId)
  return h('div', { className: 'dsh-atlas-stage', 'data-atlas-stage': 'graph' },
    h('div', {
      className: 'dsh-atlas-canvas',
      style: { width: `${layout.width}px`, height: `${layout.height}px` },
      onClick: event => { if (event.target === event.currentTarget) onSelectNode(null) },
    },
    h('svg', {
      className: 'dsh-atlas-svg', width: layout.width, height: layout.height,
      viewBox: `0 0 ${layout.width} ${layout.height}`, 'aria-hidden': onThread ? undefined : 'true', focusable: 'false',
    },
    visibleFlow.map(edge => {
      const from = layout.positions[edge.from]
      const to = layout.positions[edge.to]
      if (edge.kind === 'lineage') {
        const active = hasSelection && (edge.from === selectedNodeId || edge.to === selectedNodeId)
        return h('path', { key: edge.id, d: lineagePath(from, to), className: `dsh-atlas-edge dsh-atlas-edge-lineage${active ? ' is-active' : ''}` })
      }
      const d = messagePath(from, to)
      const active = hasSelection && (edge.from === selectedNodeId || edge.to === selectedNodeId)
      const age = Math.max(0, edgeClock - edge.at)
      const opacity = active ? 1 : Math.max(.34,1-age/MESSAGE_EDGE_MS)
      const selectPair = ()=>onThread?.(edge)
      const title=actorName(edge.from,map,tr)+' → '+actorName(edge.to,map,tr)+' · '+tr('kind.'+edge.kind)
      return h('path', {
        key: edge.id, d,
        className: `dsh-atlas-edge dsh-atlas-edge-${edge.kind}${active ? ' is-active' : ''}`,
        style: { opacity, pointerEvents:'stroke',cursor:'pointer' }, 'data-edge-kind': edge.kind,
        role:onThread?'button':undefined, tabIndex:onThread?0:undefined,'aria-label':title,
        onClick:selectPair,onKeyDown:e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();selectPair()}},
      })
    }),
    comets.map(sig => {
      const d = messagePath(layout.positions[sig.actorId], layout.positions[sig.targetId])
      return h('circle', {
        key: `comet:${sig.id}`, r: 3.6,
        className: `dsh-atlas-comet dsh-atlas-comet-${sig.kind}`,
      }, h('animateMotion', { dur: `${COMET_MS}ms`, fill: 'freeze', path: d }))
    })),
    nodes.map(node => {
      const pos = layout.positions[node.id]
      if (!pos) return null
      const selected = node.id === selectedNodeId
      const elapsed = nodeElapsed(node, now)
      const metaRight = node.mode==='external' || (!node.usage && !node.timing && !node.turns) ? '—' : node.tokenTotal > 0 ? tr('header.tokens', { n: formatTokens(node.tokenTotal) }) : formatDuration(elapsed)
      return h('button', {
        key: node.id, type: 'button',
        className: `dsh-atlas-node dsh-atlas-node-${node.status}${selected ? ' is-selected' : ''}`,
        style: { left: `${pos.x}px`, top: `${pos.y}px`, '--atlas-owner-color': colorFor(node.id) },
        'data-node-id': node.id, 'data-status': node.status,
        'aria-pressed': selected,
        title: `${node.fullName}${node.label ? ` — ${node.label}` : ''}`,
        onClick: event => { event.stopPropagation(); onSelectNode(selected ? null : node.id) },
      },
      h('span', { className: 'dsh-atlas-node-top' },
        h('span', { className: 'dsh-atlas-dot', 'aria-hidden': 'true' }),
        h(Avatar,{node,size:18}), h('span', { className: 'dsh-atlas-node-name' }, node.id === rootId ? 'lead' : node.fullName),
        node.taskIds && node.taskIds.length > 0
          ? h('span', { className: 'dsh-atlas-taskchip', title: node.taskIds.map(formatTaskId).join(', ') }, formatTaskId(node.taskIds[0]))
          : null),
      h('span', { className: 'dsh-atlas-node-activity' }, activityText(node, tr, now)),
      h('span', { className: 'dsh-atlas-node-meta' },
        h('span', { className: 'dsh-atlas-node-status' }, statusLabel(node, tr)),
        h('span', null, metaRight)))
    })))
}

function Inspector({ node, tasks, signals, map, onClose, onSelectNode, onSelectTask, openChild, tr, now = Date.now() }) {
  const [openError, setOpenError] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return undefined
    const onKey = event => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  if (!node) return null
  const owned = tasks.filter(task => task.ownerId === node.id)
  const relatedSignals = signals.filter(sig => (sig.kind === 'message' || sig.kind === 'settled') && (sig.actorId === node.id || sig.targetId === node.id)).slice(-14)
  const recent = node.recent.slice(-7)
  const canOpen = ['continuable','one-shot'].includes(node.mode) && node.projectionState==='ready' && !!openChild
  const handleOpen = () => {
    let ok = false
    try { ok = openChild(node.id) === true } catch (_error) { ok = false }
    setOpenError(!ok)
  }
  const row = (label, value) => h('div', { className: 'dsh-atlas-kv' },
    h('span', { className: 'dsh-atlas-k' }, label),
    h('span', { className: 'dsh-atlas-v' }, value))
  return h('aside', { className: 'dsh-atlas-inspector', 'aria-label': tr('insp.title'), 'data-node-id': node.id },
    h('div', { className: 'dsh-atlas-insp-head' },
      h('strong', null, tr('insp.title')),
      h('span', { className: 'dsh-atlas-insp-path' }, node.fullName),
      h('button', { type: 'button', className: 'dsh-atlas-x', onClick: onClose, 'aria-label': tr('insp.close'), title: tr('insp.close') }, '×')),
    h('div', { className: 'dsh-atlas-insp-body' },
      h('div', { className: `dsh-atlas-insp-status dsh-atlas-status-${node.status}` },
        h('span', { className: 'dsh-atlas-dot', 'aria-hidden': 'true' }),
        h('span', null, statusLabel(node, tr)),
        h('span', { className: 'dsh-atlas-insp-activity' }, activityText(node, tr, now))),
      row(tr('insp.name'), node.fullName),
      ...(node.lens?.jobs??[]).filter(j=>j.status==='failed').slice(-3).map(j=>h('div',{key:j.seq},j.label+' · '+j.status+' · '+formatClock(j.at))),
      row(tr('insp.mode'), tr(`mode.${node.mode}`)),
      node.label ? row(tr('insp.label'), node.label) : null,
      node.preset ? row(tr('insp.preset'), node.preset) : null,
      row(tr('insp.elapsed'), node.mode==='external'||(!node.turns&&!node.timing)?'—':formatDuration(nodeElapsed(node, now))),
      row(tr('insp.tokens'), node.usage?formatTokens(node.tokenTotal):'—'),
      node.outcome ? row(tr('insp.state'), outcomeLabel(node.outcome, tr)) : null,
      node.lastText ? h('div', { className: 'dsh-atlas-insp-section' },
        h('div', { className: 'dsh-atlas-insp-title' }, tr('insp.lastOutput')),
        h('div', { className: 'dsh-atlas-insp-quote' }, node.lastText)) : null,
      canOpen ? h('button', {
        type: 'button', className: 'dsh-atlas-open', onClick: handleOpen,
      }, tr('insp.openSession')) : null,
      openError ? h('div', { className: 'dsh-atlas-insp-error', role: 'status' }, tr('insp.openFailed')) : null,
      h('div', { className: 'dsh-atlas-insp-section' },
        h('div', { className: 'dsh-atlas-insp-title' }, tr('insp.tasks')),
        owned.length === 0 ? h('div', { className: 'dsh-atlas-muted' }, tr('insp.noTasks'))
          : owned.map(task => h('button', {
            key: task.id, type: 'button', className: 'dsh-atlas-linkrow',
            onClick: () => { onSelectTask(task.id) },
          }, `${formatTaskId(task.id)} · ${task.subject} · ${tr(`task.${task.status}`)}`))),
      h('div', { className: 'dsh-atlas-insp-section' },
        h('div', { className: 'dsh-atlas-insp-title' }, tr('insp.comm')),
        relatedSignals.length === 0 ? h('div', { className: 'dsh-atlas-muted' }, tr('insp.noComm'))
          : relatedSignals.map(sig => {
            const sent = sig.actorId === node.id
            const peer = actorName(sent ? sig.targetId : sig.actorId, map, tr)
            return h('button', {
              key: sig.id, type: 'button', className: `dsh-atlas-comm dsh-atlas-comm-${sig.kind}`,
              onClick: () => { const peerId = sent ? sig.targetId : sig.actorId; if (map.has(peerId)) onSelectNode(peerId) },
            },
            h('span', { className: 'dsh-atlas-comm-dir' }, tr(sent ? 'insp.sent' : 'insp.received')),
            h('span', { className: 'dsh-atlas-comm-peer' }, peer),
            h('span', { className: 'dsh-atlas-comm-text' }, sig.preview || sig.summary || formatClock(sig.at)))
          })),
      h('div', { className: 'dsh-atlas-insp-section' },
        h('div', { className: 'dsh-atlas-insp-title' }, tr('insp.activity')),
        recent.length === 0 ? h('div', { className: 'dsh-atlas-muted' }, tr('insp.noActivity'))
          : recent.map(entry => {
            let text
            if (entry.kind === 'tool') {
              text = tr('sig.tool', {
                actor: '', tool: entry.label || 'tool',
                ms: Number.isFinite(entry.ms) ? ` · ${formatDuration(entry.ms)}` : '',
                bad: entry.ok === false ? tr('tool.error') : '',
              }).trim()
            } else if (entry.kind === 'turn-start') {
              text = tr('sig.turnStart', { actor: '', label: entry.label || '' }).trim()
            } else if (entry.kind === 'turn-end') {
              text = tr('sig.turnEnd', { actor: '', reason: outcomeLabel(entry.outcome, tr) }).trim()
            } else {
              text = entry.kind==='tool-start'?tr('act.tool',{name:entry.label}):String(entry.kind)
            }
            return h('div', { key: `${entry.seq}:${entry.call??''}:${entry.kind}:${entry.at}`, className: 'dsh-atlas-insp-recent' },
              h('span', { className: 'dsh-atlas-mono' }, formatClock(entry.at)),
              h('span', null, text))
          }))))
}

function TaskBoard({ tasks, map, selectedTaskId, onSelectTask, onSelectNode, tr, team, mode }) {
  const columns = ['pending', 'in_progress', 'completed']
  return h('div', { className: 'dsh-atlas-tasks', 'data-atlas-stage': 'tasks' },
    team && team.failure ? h('div', { className: 'dsh-atlas-banner', role: 'status' }, tr('tasks.failure', { message: team.failure })) : null,
    tasks.length === 0
      ? h('div', { className: 'dsh-atlas-empty' },
        h('div', { className: 'dsh-atlas-empty-title' }, tr('tasks.empty')),
        h('div', { className: 'dsh-atlas-empty-body' }, tr('tasks.emptyHint')))
      : h('div', { className: 'dsh-atlas-task-cols' },
        columns.map(status => {
          const list = tasks.filter(task => task.status === status)
          return h('section', { key: status, className: 'dsh-atlas-task-col', 'data-column': status },
            h('div', { className: 'dsh-atlas-task-col-head' }, h('span', null, tr(`task.${status}`)), h('span', { className: 'dsh-atlas-count' }, list.length)),
            list.map(task => {
              const selected = task.id === selectedTaskId
              const ownerNode = task.ownerId ? map.get(task.ownerId) : null
              const ownerLabel = task.ownerName || (ownerNode ? ownerNode.fullName : null) || tr('tasks.unowned')
              const blocked = task.status === 'pending' && task.ready === false
              return h('div', {
                key: task.id, role: 'button', tabIndex: 0,
                className: `dsh-atlas-task${selected ? ' is-selected' : ''}${blocked ? ' is-blocked' : ''}${task.overlap ? ' is-overlap' : ''}`,
                style: { '--atlas-owner-color': colorFor(task.ownerId || task.id) },
                'data-task-id': task.id, 'aria-pressed': selected,
                onClick: () => onSelectTask(selected ? null : task.id),
                onKeyDown: event => {
                  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelectTask(selected ? null : task.id) }
                },
              },
              h('div', { className: 'dsh-atlas-task-top' },
                h('span', { className: 'dsh-atlas-task-id' }, formatTaskId(task.id)),
                blocked ? h('span', { className: 'dsh-atlas-pill dsh-atlas-pill-warn' }, tr('tasks.blocked'))
                  : (task.status === 'pending' && task.ready !== false ? h('span', { className: 'dsh-atlas-pill' }, tr('tasks.ready')) : null),
                task.overlap ? h('span', { className: 'dsh-atlas-pill dsh-atlas-pill-warn', title: task.writeScopeWarnings.join('\n') || tr('tasks.overlap') }, '⚠') : null),
              h('div', { className: 'dsh-atlas-task-subject' }, task.subject),
              h('button', {
                type: 'button', className: 'dsh-atlas-owner',
                'data-owner-id': task.ownerId || '',
                onClick: event => { event.stopPropagation(); if (task.ownerId && map.has(task.ownerId)) onSelectNode(task.ownerId) },
                title: tr('tasks.owner'),
              }, h('span', { className: 'dsh-atlas-owner-dot', 'aria-hidden': 'true' }), ownerLabel),
              task.blockedBy.length > 0 ? h('div', { className: 'dsh-atlas-task-deps' },
                h('span', { className: 'dsh-atlas-muted' }, tr('tasks.deps') + ':'),
                task.blockedBy.map(dep => h('span', { key: dep, className: 'dsh-atlas-depchip' }, formatTaskId(dep)))) : null,
              task.writeScopes.length > 0 ? h('div', { className: 'dsh-atlas-task-scopes', title: task.writeScopes.join('\n') },
                h('span', { className: 'dsh-atlas-muted' }, tr('tasks.scopes') + ': '), task.writeScopes.slice(0, 2).join(' · ') + (task.writeScopes.length > 2 ? ' …' : '')) : null,
              selected && task.description ? h('div', { className: 'dsh-atlas-task-desc' }, task.description) : null)
            }))
        })))
}

function TimelineDock({
  signals, allSignals, map, tr, cursorAt, bounds, liveEdge, mode, playing,
  onScrub, onTogglePlay, onLive, speed, onSpeed, onSelectSignal, visible,
}) {
  const [kindFilter, setKindFilter] = useState('all')
  const [nodeFilter, setNodeFilter] = useState('all')
  const [search, setSearch] = useState('')
  const listRef = useRef(null)
  const follow=useRef(true)
  const nodes = useMemo(() => [...map.values()], [map])
  const visibleSignals = signals.filter(sig => sig.kind !== 'tool-start')
  const visibleAll = allSignals.filter(sig => sig.kind !== 'tool-start')
  const query = search.trim().toLowerCase()
  const filtered = visibleSignals.filter(sig => {
    const category = signalCategory(sig)
    if (kindFilter !== 'all') {
      if (kindFilter === 'activity') { if (category !== 'activity') return false } else if (category !== kindFilter) return false
    }
    if (nodeFilter !== 'all' && sig.actorId !== nodeFilter && sig.targetId !== nodeFilter) return false
    if (query) {
      const hay = `${sig.preview || ''} ${sig.summary || ''} ${sig.tool || ''} ${sig.stopReason || ''} ${actorName(sig.actorId, map, tr)} ${actorName(sig.targetId, map, tr)}`.toLowerCase()
      if (!hay.includes(query)) return false
    }
    return true
  })
  const [offset,setOffset]=useState(0)
  useEffect(()=>setOffset(0),[kindFilter,nodeFilter,search,mode])
  const end=Math.max(0,filtered.length-offset)
  const signature = `${filtered.length}:${kindFilter}:${nodeFilter}:${query}`
  useEffect(() => {
    if (!visible || typeof listRef.current === 'undefined' || listRef.current === null) return
    if (mode === 'live' && follow.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [signature, mode, visible])
  const min = bounds ? bounds.min : (allSignals.length ? allSignals[0].at : 0)
  const max = bounds ? bounds.max : liveEdge
  const value = cursorAt === null ? liveEdge : cursorAt
  const disabled = allSignals.length === 0
  return h('section', { className: 'dsh-atlas-timeline', 'aria-label': tr('tl.title') },
    h('div', { className: 'dsh-atlas-tl-head' },
      h('span', { className: 'dsh-atlas-tl-title' }, tr('tl.title')),
      h('span', { className: 'dsh-atlas-count' }, `${filtered.length}/${visibleSignals.length}`),
      h('select', {
        className: 'dsh-atlas-select', 'aria-label': tr('tl.allKinds'), value: kindFilter,
        onChange: event => setKindFilter(event.target.value),
      },
      h('option', { value: 'all' }, tr('tl.allKinds')),
      ['message', 'settled', 'task', 'activity', 'spawn'].map(kind => h('option', { key: kind, value: kind }, tr(`kind.${kind}`)))),
      h('select', {
        className: 'dsh-atlas-select', 'aria-label': tr('tl.allNodes'), value: nodeFilter,
        onChange: event => setNodeFilter(event.target.value),
      },
      h('option', { value: 'all' }, tr('tl.allNodes')),
      nodes.map(node => h('option', { key: node.id, value: node.id }, node.fullName))),
      h('input', {
        className: 'dsh-atlas-search', type: 'search', value: search, placeholder: tr('tl.search'),
        'aria-label': tr('tl.search'), onChange: event => setSearch(event.target.value),
      })),
    h('div', { className: 'dsh-atlas-tl-replay' },
      h('button', {
        type: 'button', className: 'dsh-atlas-btn', disabled, onClick: onTogglePlay,
        title: playing || mode === 'replay' ? tr('tl.pause') : tr('tl.play'),
      }, playing ? '⏸' : '▶'),
      h('input', {
        className: 'dsh-atlas-range', type: 'range', min, max: Math.max(min, max), step: 100,
        value: Math.max(min, Math.min(Math.max(min, max), value)), disabled,
        'aria-label': tr('tl.replay'), onChange: event => onScrub(Number(event.target.value)),
      }),
      h('select', {
        className: 'dsh-atlas-select dsh-atlas-speed', 'aria-label': tr('tl.speed'), value: String(speed),
        onChange: event => onSpeed(Number(event.target.value)),
      }, [1, 4, 16].map(item => h('option', { key: item, value: String(item) }, `${item}×`))),
      h('span', { className: 'dsh-atlas-tl-time', title: mode }, cursorAt === null ? formatClock(liveEdge) : tr('tl.cursor', { time: formatClock(cursorAt) })),
      cursorAt === null ? null : h('button', { type: 'button', className: 'dsh-atlas-btn dsh-atlas-btn-live', onClick: onLive }, tr('tl.live'))),
    filtered.length>100 && h('div',{className:'ca-actions'},
      h('button',{type:'button',className:'ca-link',disabled:end<=100,onClick:()=>setOffset(offset+100)},'←'),
      h('small',null,Math.max(1,end-99)+'–'+end+' / '+filtered.length),
      h('button',{type:'button',className:'ca-link',disabled:!offset,onClick:()=>setOffset(Math.max(0,offset-100))},'→')),
    h('div', { className: 'dsh-atlas-tl-list', ref: listRef, onScroll:({currentTarget:e})=>{follow.current=e.scrollHeight-e.scrollTop-e.clientHeight<24}, role: 'log', 'aria-live': mode === 'live' ? 'polite' : 'off' },
      filtered.length === 0
        ? h('div', { className: 'dsh-atlas-tl-empty' }, tr(visibleAll.length === 0 ? 'empty.noSignals' : 'empty.noMatch'))
        : filtered.slice(Math.max(0,end-100),end).map(sig => h('button', {
          key: sig.id, type: 'button',
          className: `dsh-atlas-sig dsh-atlas-sig-${signalCategory(sig)} dsh-atlas-sig-k-${sig.kind}`,
          'data-signal-kind': sig.kind,
          title: describeSignal(sig, map, tr),
          onClick: () => onSelectSignal(sig),
        },
        h('span', { className: 'dsh-atlas-sig-time' }, formatClock(sig.at)),
        h('span', { className: 'dsh-atlas-sig-icon', 'aria-hidden': 'true' }, signalIcon(sig)),
        h('span', { className: 'dsh-atlas-sig-text' }, describeSignal(sig, map, tr))))))
}
