const TAB_ID = 'dsh-collab-atlas'
const TAB_KIND = 'collab-atlas'
const COMET_MS = 1100
const MESSAGE_EDGE_MS = 12000
const TICK_MS = 1000
const NODE_W = 176
const NODE_H = 76
const GAP_X = 28
const GAP_Y = 50
const PAD_X = 18
const PAD_Y = 16

// ------------------------------------------------------------------
// Copy (zh / en). The display language follows the page language.
// ------------------------------------------------------------------
const STRINGS = {
  zh: {
    'tab.title': '协作中心',
    'tab.description': '定位阻塞与异常，打开成员会话，查看交付成果。',
    'header.live': 'LIVE',
    'header.replay': 'REPLAY',
    'header.paused': 'PAUSED',
    'header.running': '运行中 {running}/{total}',
    'header.tasks': '任务 {done}/{total}',
    'header.tokens': '{n} tok',
    'tab.graph': '协作图',
    'tab.tasks': '任务',
    'badge.root': 'Lead',
    'empty.title': '暂无协作记录',
    'empty.body': '委派子代理后，可在这里跟踪执行情况和交付结果。启用团队协作后，还能查看共享任务。',
    'empty.loading': '正在读取团队信息…',
    'empty.error': '无法读取该会话的投影数据。',
    'empty.noSignals': '还没有协作事件',
    'empty.noMatch': '没有匹配的事件',
    'status.running': '运行中',
    'status.idle': '已完成',
    'status.idleRoot': '空闲',
    'status.error': '异常结束',
    'status.stopped': '已停止',
    'status.pending': '尚未开始',
    'status.external': '外部代理',
    'status.unknown': '等待数据…',
    'act.thinking': '生成中…',
    'act.tool': '工具 · {name}',
    'act.waiting': '等待中…',
    'act.error': '异常结束 · {reason}',
    'act.stopped': '已停止 · {reason}',
    'act.idle': '轮次已结束',
    'act.pending': '尚未开始',
    'act.external': '已委派 · 等待外部回报',
    'act.externalDone': '外部执行 · {reason}',
    'act.unknown': '等待投影…',
    'mode.root': 'Lead · 团队根',
    'mode.continuable': '可续聊子代理',
    'mode.one-shot': '一次性子代理',
    'mode.external': '外部一次性代理',
    'mode.unknown': '未知类型',
    'outcome.completed': '完成',
    'outcome.error': '异常',
    'outcome.aborted': '中止',
    'outcome.interrupted': '中断',
    'outcome.blocked': '阻塞',
    'outcome.max-tokens': '达到输出上限',
    'outcome.refusal': '拒绝',
    'outcome.forked': '分叉',
    'outcome.unknown': '未知',
    'insp.title': '节点详情',
    'insp.close': '关闭',
    'insp.openSession': '打开会话',
    'insp.openFailed': '无法打开该子会话',
    'insp.identity': '身份',
    'insp.name': '路径',
    'insp.mode': '类型',
    'insp.label': '委派说明',
    'insp.preset': 'Preset',
    'insp.state': '状态',
    'insp.elapsed': '耗时',
    'insp.tokens': 'Tokens',
    'insp.activity': '最近活动',
    'insp.lastOutput': '最近输出',
    'insp.comm': '通讯',
    'insp.noComm': '还没有与其他代理的消息往来',
    'insp.tasks': '相关任务',
    'insp.noTasks': '未负责任务',
    'insp.sent': '发出',
    'insp.received': '收到',
    'insp.noActivity': '暂无活动记录',
    'task.pending': '待办',
    'task.in_progress': '进行中',
    'task.completed': '已完成',
    'tasks.empty': '当前团队还没有共享任务',
    'tasks.emptyHint': '启用 Agent Teams 后，成员可以在共享任务板上认领和完成任务。',
    'tasks.owner': '负责人',
    'tasks.unowned': '未认领',
    'tasks.blocked': '阻塞中',
    'tasks.ready': '就绪',
    'tasks.deps': '依赖',
    'tasks.scopes': '写作用域',
    'tasks.overlap': '写作用域重叠',
    'tasks.failure': '任务投影异常：{message}',
    'taskact.created': '创建了任务',
    'taskact.claimed': '认领了任务',
    'taskact.completed': '完成了任务',
    'taskact.reopened': '重新打开了任务',
    'taskact.released': '释放了任务',
    'taskact.reassigned': '改派了任务',
    'taskact.deleted': '删除了任务',
    'taskact.updated': '更新了任务',
    'tl.title': '事件流',
    'tl.allKinds': '全部类型',
    'tl.allNodes': '全部节点',
    'tl.search': '搜索摘要…',
    'tl.play': '播放',
    'tl.pause': '暂停',
    'tl.speed': '速度',
    'tl.live': '回到实时',
    'tl.replay': '回放进度',
    'tl.cursor': '回放至 {time}',
    'sig.spawn': '{actor} 委派了 {target}',
    'sig.message': '{actor} → {target}：{preview}',
    'sig.messageEmpty': '{actor} → {target} · 消息',
    'sig.settled': '{actor} → {target} 结算 · {reason}',
    'sig.tool': '{actor} 调用 {tool}{ms}{bad}',
    'sig.turnStart': '{actor} 开始回合 {label}',
    'sig.turnEnd': '{actor} 回合结束 · {reason}',
    'sig.task': '{actor} {action} {taskId} {subject}',
    'sig.notOwner': '未认领',
    'sig.teamActor': '团队',
    'kind.message': '消息',
    'kind.settled': '交付',
    'kind.task': '任务',
    'kind.activity': '活动',
    'kind.spawn': '创建',
    'unknownActor': '未知节点',
    'tool.error': ' · 失败',
    'tool.aborted': ' · 被中断',
  },
  en: {
    'tab.title': 'Collaboration center',
    'tab.description': 'Read-only view of multi-agent collaboration, signals and replay for this team.',
    'header.live': 'LIVE',
    'header.replay': 'REPLAY',
    'header.paused': 'PAUSED',
    'header.running': 'Running {running}/{total}',
    'header.tasks': 'Tasks {done}/{total}',
    'header.tokens': '{n} tok',
    'tab.graph': 'Graph',
    'tab.tasks': 'Tasks',
    'badge.root': 'Lead',
    'empty.title': 'No collaboration to show yet',
    'empty.body': 'Once the lead delegates to a subagent, the collaboration graph appears here. Enable Agent Teams to also see shared tasks.',
    'empty.loading': 'Loading team data…',
    'empty.error': 'Unable to read projection data for this session.',
    'empty.noSignals': 'No collaboration signals yet',
    'empty.noMatch': 'No matching signals',
    'status.running': 'Running',
    'status.idle': 'Done',
    'status.idleRoot': 'Idle',
    'status.error': 'Failed',
    'status.stopped': 'Stopped',
    'status.pending': 'Not started',
    'status.external': 'External',
    'status.unknown': 'Waiting for data…',
    'act.thinking': 'Generating…',
    'act.tool': 'tool: {name}',
    'act.waiting': 'Waiting…',
    'act.error': 'Failed · {reason}',
    'act.stopped': 'Stopped · {reason}',
    'act.idle': 'Turn finished',
    'act.pending': 'Not started',
    'act.external': 'External run · no local session',
    'act.externalDone': 'External run · {reason}',
    'act.unknown': 'Waiting for projection…',
    'mode.root': 'Lead · team root',
    'mode.continuable': 'Continuable subagent',
    'mode.one-shot': 'One-shot subagent',
    'mode.external': 'External one-shot',
    'mode.unknown': 'Unknown kind',
    'outcome.completed': 'completed',
    'outcome.error': 'error',
    'outcome.aborted': 'aborted',
    'outcome.interrupted': 'interrupted',
    'outcome.blocked': 'blocked',
    'outcome.max-tokens': 'max tokens',
    'outcome.refusal': 'refused',
    'outcome.forked': 'forked',
    'outcome.unknown': 'unknown',
    'insp.title': 'Node details',
    'insp.close': 'Close',
    'insp.openSession': 'Open session',
    'insp.openFailed': 'Could not open this child session',
    'insp.identity': 'Identity',
    'insp.name': 'Path',
    'insp.mode': 'Kind',
    'insp.label': 'Delegation label',
    'insp.preset': 'Preset',
    'insp.state': 'Status',
    'insp.elapsed': 'Elapsed',
    'insp.tokens': 'Tokens',
    'insp.activity': 'Recent activity',
    'insp.lastOutput': 'Latest output',
    'insp.comm': 'Messages',
    'insp.noComm': 'No messages with other agents yet',
    'insp.tasks': 'Related tasks',
    'insp.noTasks': 'No owned tasks',
    'insp.sent': 'sent',
    'insp.received': 'received',
    'insp.noActivity': 'No activity recorded',
    'task.pending': 'To do',
    'task.in_progress': 'In progress',
    'task.completed': 'Completed',
    'tasks.empty': 'This team has no shared tasks yet',
    'tasks.emptyHint': 'With Agent Teams enabled, members can claim and complete tasks on the shared board.',
    'tasks.owner': 'Owner',
    'tasks.unowned': 'Unowned',
    'tasks.blocked': 'Blocked',
    'tasks.ready': 'Ready',
    'tasks.deps': 'Depends on',
    'tasks.scopes': 'Write scopes',
    'tasks.overlap': 'Write scopes overlap',
    'tasks.failure': 'Task projection failed: {message}',
    'taskact.created': 'created',
    'taskact.claimed': 'claimed',
    'taskact.completed': 'completed',
    'taskact.reopened': 'reopened',
    'taskact.released': 'released',
    'taskact.reassigned': 'reassigned',
    'taskact.deleted': 'deleted',
    'taskact.updated': 'updated',
    'tl.title': 'Signals',
    'tl.allKinds': 'All kinds',
    'tl.allNodes': 'All nodes',
    'tl.search': 'Search previews…',
    'tl.play': 'Play',
    'tl.pause': 'Pause',
    'tl.speed': 'Speed',
    'tl.live': 'Back to live',
    'tl.replay': 'Replay position',
    'tl.cursor': 'Replay at {time}',
    'sig.spawn': '{actor} delegated to {target}',
    'sig.message': '{actor} → {target}: {preview}',
    'sig.messageEmpty': '{actor} → {target} · Message',
    'sig.settled': '{actor} → {target} settled · {reason}',
    'sig.tool': '{actor} called {tool}{ms}{bad}',
    'sig.turnStart': '{actor} started turn {label}',
    'sig.turnEnd': '{actor} turn ended · {reason}',
    'sig.task': '{actor} {action} {taskId} {subject}',
    'sig.notOwner': 'unowned',
    'sig.teamActor': 'team',
    'kind.message': 'Message',
    'kind.settled': 'Settled',
    'kind.task': 'Task',
    'kind.activity': 'Activity',
    'kind.spawn': 'Spawn',
    'unknownActor': 'unknown',
    'tool.error': ' · failed',
    'tool.aborted': ' · aborted',
  },
}

function languageFromEnvironment() {
  try {
    const docLang = typeof document !== 'undefined' && document.documentElement ? document.documentElement.lang : ''
    const nav = typeof navigator !== 'undefined' && typeof navigator.language === 'string' ? navigator.language : ''
    const tag = (docLang || nav || 'en').toLowerCase()
    return tag.startsWith('zh') ? 'zh' : 'en'
  } catch (_error) {
    return 'en'
  }
}

function translator(lang) {
  const table = STRINGS[lang] || STRINGS.en
  return (key, params) => {
    let text = Object.prototype.hasOwnProperty.call(table, key) ? table[key] : key
    if (params !== undefined) {
      for (const name of Object.keys(params)) {
        text = text.split(`{${name}}`).join(String(params[name]))
      }
    }
    return text
  }
}

// ------------------------------------------------------------------
// Pure formatting helpers.
// ------------------------------------------------------------------
function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '—'
  if (ms < 1000) return `${Math.round(ms)}ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(ms < 10000 ? 1 : 0)}s`
  const minutes = Math.floor(ms / 60000)
  const seconds = Math.floor((ms % 60000) / 1000)
  if (minutes < 60) return `${minutes}m${seconds.toString().padStart(2, '0')}s`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return `${hours}h${rest.toString().padStart(2, '0')}m`
}

function formatTokens(n) {
  if (!Number.isFinite(n) || n <= 0) return '0'
  if (n < 1000) return String(Math.round(n))
  if (n < 1000000) return `${(n / 1000).toFixed(n < 10000 ? 1 : 0)}k`
  return `${(n / 1000000).toFixed(2)}M`
}

function formatClock(at) {
  if (!Number.isFinite(at) || at <= 0) return '--:--:--'
  try {
    const d = new Date(at)
    const pad = value => String(value).padStart(2, '0')
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  } catch (_error) {
    return '--:--:--'
  }
}

function formatTaskId(id) {
  return typeof id === 'string' && id.startsWith('task-') ? `T-${id.slice(5)}` : String(id ?? '')
}

function tokenTotal(usage) {
  if (usage === null || typeof usage !== 'object') return 0
  const values = [usage.uncachedInputTokens, usage.outputTokens, usage.cacheReadTokens, usage.cacheWriteTokens]
  let sum = 0
  for (const value of values) if (Number.isFinite(value) && value > 0) sum += value
  return sum
}

function hashHue(id) {
  let hash = 0
  const text = String(id ?? '')
  for (let i = 0; i < text.length; i += 1) hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0
  return Math.abs(hash) % 360
}

function colorFor(id) {
  return `hsl(${hashHue(id)} 68% 64%)`
}

function isTerminalOutcome(outcome) {
  return outcome === 'error' || outcome === 'refusal' || outcome === 'aborted'
}

function statusFromStopReason(stopReason, mode) {
  if (mode === 'external') return 'external'
  if (stopReason === 'max-tokens') return 'error'
  if (stopReason === 'completed') return 'idle'
  if (stopReason === 'aborted') return 'stopped'
  if (stopReason === 'error' || stopReason === 'refusal') return 'error'
  return 'idle'
}

function statusFromOutcome(outcome) {
  if (['error','max-tokens','refusal'].includes(outcome)) return 'error'
  if (outcome === 'aborted' || outcome === 'interrupted') return 'stopped'
  if (outcome === 'completed' || outcome === 'blocked' || outcome === 'max-tokens') return 'idle'
  return 'idle'
}

function statusLabel(node, tr) {
  if (node.status === 'idle') return tr(node.mode === 'root' ? 'status.idleRoot' : 'status.idle')
  return tr(`status.${node.status}`)
}

function activityText(node, tr, now, lang) {
  const reason = key => tr(`outcome.${key || 'unknown'}`)
  if (node.status === 'running') {
    if (node.tool && node.tool.name) {
      const name = node.tool.name
      if (typeof name === 'string' && /(^|_)wait/i.test(name)) return tr('act.waiting')
      return tr('act.tool', { name })
    }
    return tr('act.thinking')
  }
  if (node.status === 'error') return tr('act.error', { reason: reason(node.outcome) })
  if (node.status === 'stopped') return tr('act.stopped', { reason: reason(node.outcome) })
  if (node.status === 'external') {
    if (node.outcome) return tr('act.externalDone', { reason: reason(node.outcome) })
    return tr('act.external')
  }
  if (node.status === 'pending') return tr('act.pending')
  if (node.status === 'unknown') return tr('act.unknown')
  if (node.status === 'idle') {
    if (node.outcome && node.outcome !== 'completed') return tr('act.idle') + ' · ' + reason(node.outcome)
    return tr('act.idle')
  }
  return ''
}

function nodeElapsed(node, now) {
  let ms = Number.isFinite(node.settledMs) ? node.settledMs : 0
  if (node.runningSince !== null && Number.isFinite(node.runningSince)) {
    ms += Math.max(0, now - node.runningSince)
  }
  return ms
}

// ------------------------------------------------------------------
// Model assembly from shared Session projections.
// ------------------------------------------------------------------
function resolveRootId(currentId, addressOf) {
  if (typeof currentId !== 'string' || currentId === '') return currentId
  const path = new Set()
  let cursor = currentId
  for (let guard = 0; guard < 64; guard += 1) {
    if (path.has(cursor)) break
    path.add(cursor)
    let address
    try { address = typeof addressOf === 'function' ? addressOf(cursor) : undefined } catch (_error) { address = undefined }
    const parent = address && typeof address.parentSessionId === 'string' ? address.parentSessionId : null
    if (!parent || parent === cursor) break
    cursor = parent
  }
  return cursor
}

/**
 * Which Sessions still need an explicit projection read for this tree.
 * Walks only catalogs already present in the shared list snapshot.
 */
function collectRefreshTargets(list, rootId) {
  const out = []
  const seen = new Set()
  const projections = (list && list.projectionsBySession) || {}
  const walk = id => {
    if (typeof id !== 'string' || id === '' || seen.has(id)) return
    seen.add(id)
    if (list.byId?.[id]?.formatStatus === 'migration-required') return
    const snap = projections[id]
    if (snap === undefined || snap.state === 'idle') out.push(id)
    if (snap === undefined || snap.state !== 'ready') return
    const catalog = snap.values && snap.values.subagentCatalog
    if (!Array.isArray(catalog)) return
    for (const entry of catalog) {
      if (entry && typeof entry.id === 'string' && !['unknown','external'].includes(entry.mode)) walk(entry.id)
    }
  }
  walk(rootId)
  return out
}

function normalizeTask(raw) {
  if (raw === null || typeof raw !== 'object' || typeof raw.id !== 'string') return null
  if (raw.status === 'deleted') return null
  const status = raw.status === 'in_progress' || raw.status === 'completed' ? raw.status : 'pending'
  return {
    id: raw.id,
    revision: Number.isFinite(raw.revision) ? raw.revision : 0,
    subject: typeof raw.subject === 'string' ? raw.subject : raw.id,
    description: typeof raw.description === 'string' ? raw.description : '',
    status,
    ownerId: typeof raw.ownerId === 'string' ? raw.ownerId : null,
    ownerName: typeof raw.ownerName === 'string' ? raw.ownerName : null,
    blockedBy: Array.isArray(raw.blockedBy) ? raw.blockedBy.filter(value => typeof value === 'string') : [],
    writeScopes: Array.isArray(raw.writeScopes) ? raw.writeScopes.filter(value => typeof value === 'string') : [],
    ready: raw.ready !== false,
    writeScopeWarnings: Array.isArray(raw.writeScopeWarnings)
      ? raw.writeScopeWarnings.filter(value => typeof value === 'string')
      : [],
    overlap: false,
  }
}

function scopesIntersect(a, b) {
  for (const left of a) {
    for (const right of b) {
      if (left === right) return true
      const l = left.endsWith('/') ? left : `${left}/`
      const r = right.endsWith('/') ? right : `${right}/`
      if (l.startsWith(r) || r.startsWith(l)) return true
    }
  }
  return false
}

function annotateOverlaps(tasks) {
  const active = tasks.filter(task => task.status === 'in_progress')
  for (const task of tasks) {
    task.overlap = (task.writeScopeWarnings && task.writeScopeWarnings.length > 0)
    if (task.overlap) continue
    if (task.status === 'completed') continue
    task.overlap = active.some(other => other !== task && scopesIntersect(task.writeScopes, other.writeScopes))
  }
  return tasks
}

function taskActionOf(prev, next) {
  if (!prev) return 'created'
  if (prev.status !== next.status) {
    if (prev.status === 'pending' && next.status === 'in_progress') return 'claimed'
    if (next.status === 'completed') return 'completed'
    if (prev.status === 'completed' && next.status === 'pending') return 'reopened'
    if (prev.status === 'in_progress' && next.status === 'pending') return 'released'
    if (next.status === 'deleted') return 'deleted'
  }
  if (prev.ownerId !== next.ownerId) return next.ownerId ? 'reassigned' : 'released'
  return 'updated'
}

function emptyStats() {
  return { running: 0, total: 0, tasksDone: 0, tasksTotal: 0, tokens: 0 }
}

/**
 * Assemble the whole team read model from one shared list snapshot.
 * @param {object} list SessionListState snapshot.
 * @param {string} rootId resolved team root Session id.
 */
function buildAtlasModel(list, rootId, statuses) {
  const byId = (list && list.byId) || {}
  const projections = (list && list.projectionsBySession) || {}
  const rootSnap = projections[rootId]
  const rootValues = {...byId[rootId]?.projectionValues,...(rootSnap?.state==='ready'?rootSnap.values:{})}
  const nodes = []
  const nodeMap = new Map()
  const lensMap = new Map()
  const edges = []
  const signals = []
  const visited = new Set()

  const visit = (id, parent, entry, depth) => {
    if (typeof id !== 'string' || id === '' || visited.has(id)) return
    visited.add(id)
    const isRoot = parent === null
    const snap = projections[id]
    const state = snap ? snap.state : 'missing'
    const values = {...byId[id]?.projectionValues, ...(snap?.state==='ready' ? snap.values : {})}
    const sess = byId[id] || {}
    const lens = values.collabLens?.v === 2 ? values.collabLens : null
    const timing = values.subagentTiming && typeof values.subagentTiming === 'object' ? values.subagentTiming : null
    const identity = values.subagent && typeof values.subagent === 'object' ? values.subagent : null
    const entryMode = entry && typeof entry.mode === 'string' ? entry.mode : null
    const mode = isRoot ? 'root' : (entryMode || (identity && identity.mode) || 'unknown')
    const segment = isRoot ? 'lead' : ((entry && typeof entry.name === 'string' && entry.name) || id)
    const fullName = isRoot ? 'lead' : (parent.fullName === 'lead' ? segment : `${parent.fullName}/${segment}`)
    const label = isRoot
      ? (sess.displayTitle || sess.title || rootId)
      : ((entry && typeof entry.label === 'string' && entry.label)
        || (identity && typeof identity.label === 'string' && identity.label) || '')

    let status
    let outcome = null
    let outcomeAt = 0
    let phase = null
    let tool = null
    let runningSince = null
    if (mode === 'external') {
      status = 'external'
    } else if (lens !== null) {
      phase = typeof lens.phase === 'string' ? lens.phase : 'idle'
      outcome = typeof lens.outcome === 'string' ? lens.outcome : null
      outcomeAt = Number.isFinite(lens.outcomeAt) ? lens.outcomeAt : 0
      runningSince = lens.runningSince === null || lens.runningSince === undefined ? null : lens.runningSince
      tool = lens.tool && typeof lens.tool === 'object' ? { name: lens.tool.name, since: lens.tool.since } : null
      if (phase !== 'idle') status = 'running'
      else if (outcome === null) status = 'pending'
      else status = statusFromOutcome(outcome)
    } else {
      status = sess.running === true ? 'running' : 'unknown'
    }

    const running = statuses?.get(id)?.running ?? sess.running
    if (mode !== 'external') {
      if (running === true) {
        status = 'running'
        runningSince = timing?.active?.since ?? runningSince
        outcome = null
      } else if (phase && phase !== 'idle') {
        status = running === false ? 'stopped' : 'unknown'
        runningSince = tool = phase = null
      } else if (!lens && timing?.lastTurnCompleted) status = 'idle'
    }
    const usage = values.tokenUsage || null
    const totalTokens = tokenTotal(usage)
    const parsedPreset = typeof values.agentPreset === 'string' ? values.agentPreset : null
    const node = {
      id,
      name: segment,
      fullName,
      parentId: isRoot ? null : parent.id,
      depth,
      mode,
      label,
      title: sess.displayTitle || sess.title || id,
      createdAt: isRoot ? 0 : (entry && Number.isFinite(entry.createdAt) ? entry.createdAt : 0),
      status,
      phase,
      tool,
      runningSince,
      outcome,
      outcomeAt,
      settledOutcome: null,
      settled: null,
      turns: lens && Number.isFinite(lens.turns) ? lens.turns : 0,
      tools: lens && Number.isFinite(lens.tools) ? lens.tools : 0,
      lastAt: lens && Number.isFinite(lens.lastAt) ? lens.lastAt : 0,
      lastText: lens && typeof lens.lastText === 'string' ? lens.lastText : null,
      lastTextAt: lens && Number.isFinite(lens.lastTextAt) ? lens.lastTextAt : 0,
      inbox: lens && Array.isArray(lens.inbox) ? lens.inbox : [],
      recent: lens && Array.isArray(lens.recent) ? lens.recent : [],
      taskLog: lens && Array.isArray(lens.taskLog) ? lens.taskLog : [],
      settledMs: timing && Number.isFinite(timing.settledMs) ? timing.settledMs + (!running && timing.active ? Math.max(0,timing.active.through-timing.active.since) : 0) : lens?.completedMs ?? 0,
      timing,
      tokenTotal: totalTokens, usage, lens, running, identity,
      inherited: lens?.inherited,
      preset: parsedPreset,
      projectionState: state,
      taskIds: [],
      childrenIds: [],
    }
    nodes.push(node)
    nodeMap.set(id, node)
    if (lens !== null) lensMap.set(id, lens)
    if (!isRoot) {
      edges.push({ id: `lineage:${id}`, kind: 'lineage', from: parent.id, to: id, mode, label })
      parent.childrenIds.push(id)
    }
    if (['external','unknown'].includes(mode) || depth >= 64) return
    const catalog = Array.isArray(values.subagentCatalog) ? values.subagentCatalog : []
    for (const childEntry of catalog) {
      if (childEntry && typeof childEntry.id === 'string') visit(childEntry.id, node, childEntry, depth + 1)
    }
  }

  if (typeof rootId === 'string' && rootId !== '') visit(rootId, null, null, 0)

  // Membership creation facts come from each parent-owned catalog entry.
  for (const node of nodes) {
    if (node.id === rootId) continue
    signals.push({
      id: `spawn:${node.id}`,
      at: node.createdAt || 0,
      kind: 'spawn',
      actorId: node.parentId,
      targetId: node.id,
      preview: node.label || '',
    })
  }

  // Parent-owned inbox attribution: durable messages and settlement notices.
  const settledMap = new Map()
  for (const node of nodes) {
    const lens = lensMap.get(node.id)
    if (!lens) continue
    for (const entry of node.inbox) {
      if (entry === null || typeof entry !== 'object') continue
      const sender = typeof entry.senderSessionId === 'string' ? entry.senderSessionId : null
      if (entry.kind === 'agent-message') {
        const sig = {
          id: `msg:${node.id}:${entry.seq}:${entry.index ?? 0}`,
          at: Number.isFinite(entry.at) ? entry.at : 0,
          seq: entry.seq, ref:{sessionId:node.id,seq:entry.seq,index:entry.index,messageId:entry.messageId,sender,kind:entry.kind==="agent-message"?"message":"settled"},
          kind: 'message',
          actorId: sender,
          targetId: node.id,
          preview: entry.preview || '',
        }
        signals.push(sig)
        if (sender && nodeMap.has(sender)) {
          edges.push({ id: `message:${sender}:${node.id}:${entry.seq}:${entry.index ?? 0}`, kind: 'message', from: sender, to: node.id, at: sig.at, summary: sig.preview })
        }
      } else if (entry.kind === 'subagent-settled') {
        const sig = {
          id: `settled:${node.id}:${entry.seq}:${entry.index ?? 0}`,
          at: Number.isFinite(entry.at) ? entry.at : 0,
          seq: entry.seq, ref:{sessionId:node.id,seq:entry.seq,index:entry.index,messageId:entry.messageId,sender,kind:entry.kind==="agent-message"?"message":"settled"},
          kind: 'settled',
          actorId: sender,
          targetId: node.id,
          preview: entry.preview || '',
          summary: entry.summary || '',
          stopReason: entry.stopReason || null,
        }
        signals.push(sig)
        if (sender && nodeMap.has(sender)) {
          edges.push({ id: `settled:${sender}:${node.id}:${entry.seq}:${entry.index ?? 0}`, kind: 'settled', from: sender, to: node.id, at: sig.at, summary: sig.summary || sig.preview, stopReason: sig.stopReason })
          const prev = settledMap.get(sender)
          if (!prev || sig.at >= prev.at) settledMap.set(sender, sig)
        }
      }
    }
    for (const recent of node.recent) {
      if (recent === null || typeof recent !== 'object' || !Number.isFinite(recent.at)) continue
      if (recent.kind === 'tool-start') {
        signals.push({
          id: `tool-start:${node.id}:${recent.seq}:${recent.call ?? 0}`,
          at: recent.at,
          seq: recent.seq,
          kind: 'tool-start',
          actorId: node.id,
          tool: recent.label || 'tool',
        })
      } else if (recent.kind === 'tool') {
        signals.push({
          id: `tool:${node.id}:${recent.seq}:${recent.call ?? 0}`,
          at: recent.at,
          seq: recent.seq,
          kind: 'tool',
          actorId: node.id,
          tool: recent.label || 'tool',
          ms: Number.isFinite(recent.ms) ? recent.ms : null,
          ok: recent.ok !== false,
          aborted: recent.aborted === true, call: recent.call,
        })
      } else if (recent.kind === 'turn-start') {
        signals.push({ id: `turn-start:${node.id}:${recent.seq}:${recent.call ?? 0}`, at: recent.at, seq: recent.seq, kind: 'turn-start', actorId: node.id, preview: recent.label || '' })
      } else if (recent.kind === 'turn-end') {
        signals.push({ id: `turn-end:${node.id}:${recent.seq}:${recent.call ?? 0}`, at: recent.at, seq: recent.seq, kind: 'turn-end', actorId: node.id, outcome: recent.outcome || 'completed', ok: recent.ok !== false })
      }
    }
    const previousTasks = new Map()
    for (const task of node.taskLog) {
      if (!task || typeof task.id !== 'string') continue
      const previous = previousTasks.get(task.id) || null
      const action = taskActionOf(previous, task)
      previousTasks.set(task.id, task)
      signals.push({
        id: `task:${node.id}:${task.seq}:${task.id}`,
        at: Number.isFinite(task.at) ? task.at : 0,
        seq: task.seq,
        kind: 'task',
        actorId: task.ownerId || (previous && previous.ownerId) || null,
        ownerId: task.ownerId || null,
        ownerName: task.ownerName || null,
        targetId: task.id,
        taskId: task.id,
        taskAction: action,
        task: task,
        preview: task.subject || task.id,
      })
    }
  }

  // Apply durable settlement facts to the sender nodes.
  for (const node of nodes) {
    const settled = settledMap.get(node.id)
    if (!settled) continue
    node.settled = { stopReason: settled.stopReason, summary: settled.summary || settled.preview, at: settled.at }
    if (node.mode === 'external') {
      node.outcome = settled.stopReason || node.outcome
      node.settledOutcome = settled.stopReason || null
      node.outcomeAt = Math.max(node.outcomeAt, settled.at)
    } else if (node.status !== 'running' && settled.at >= node.outcomeAt) {
      if (settled.stopReason !== null) {
        node.outcome = settled.stopReason
        node.settledOutcome = settled.stopReason
        node.outcomeAt = settled.at
        node.status = statusFromStopReason(settled.stopReason, node.mode)
      }
    }
  }

  // Current shared task board (root projection).
  const rawTeam = rootValues.agentTeam && typeof rootValues.agentTeam === 'object' ? rootValues.agentTeam : null
  const tasks = annotateOverlaps((rawTeam && Array.isArray(rawTeam.tasks) ? rawTeam.tasks : [])
    .map(normalizeTask).filter(task => task !== null))
  const taskMap = new Map(tasks.map(task => [task.id, task]))
  for (const task of tasks) {
    if (task.ownerId && nodeMap.has(task.ownerId)) {
      edges.push({ id: `ownership:${task.ownerId}:${task.id}`, kind: 'ownership', from: task.ownerId, to: task.id })
      if (task.status !== 'completed' && !nodeMap.get(task.ownerId).taskIds.includes(task.id)) nodeMap.get(task.ownerId).taskIds.push(task.id)
    }
    for (const dep of task.blockedBy) {
      if (taskMap.has(dep)) edges.push({ id: `dependency:${dep}:${task.id}`, kind: 'dependency', from: dep, to: task.id })
    }
  }

  signals.sort(compareSignals)
  const stats = computeStats(nodes, tasks)
  return {
    rootId,
    rootState: rootSnap ? rootSnap.state : 'missing',
    nodes,
    nodeMap,
    edges,
    tasks,
    taskMap,
    signals,
    team: {
      enabled: rawTeam ? rawTeam.enabled === true : false,
      failure: rawTeam && typeof rawTeam.failure === 'string' ? rawTeam.failure : null,
    },
    stats,
  }
}

function compareSignals(a, b) {
  const at = (a.at || 0) - (b.at || 0)
  if (at !== 0) return at
  const seq = (a.seq || 0) - (b.seq || 0)
  if (seq !== 0) return seq
  const ai = String(a.id || '')
  const bi = String(b.id || '')
  return ai < bi ? -1 : ai > bi ? 1 : 0
}

function computeStats(nodes, tasks) {
  let running = 0
  let tokens = 0
  for (const node of nodes) {
    if (node.status === 'running') running += 1
    tokens += Number.isFinite(node.tokenTotal) ? node.tokenTotal : 0
  }
  let tasksDone = 0
  for (const task of tasks) if (task.status === 'completed') tasksDone += 1
  return { running, total: nodes.length, tasksDone, tasksTotal: tasks.length, tokens }
}

// ------------------------------------------------------------------
// Client-side replay: fold recorded signals up to a cursor time.
// Never mutates the live model and never contacts the Host.
// ------------------------------------------------------------------
function deriveReplay(model, cutAt) {
  const t = Number.isFinite(cutAt) ? cutAt : 0
  const byId = new Map()
  for (const node of model.nodes) {
    const visible = node.id === model.rootId || node.createdAt <= t
    if (!visible) continue
    const copy = {
      ...node,
      lens:null, tokenTotal:null, timing:null, usage:null, settledMs:0, lastText:null, lastAt:0,
      tools:0, turns:0, recent:[], taskLog:[], inbox:[], lastTextAt:0, running:null,
      childrenIds:[], status: node.mode === 'external' ? 'external' : 'unknown',
      phase: null,
      tool: null,
      runningSince: null,
      outcome: null,
      outcomeAt: 0,
      settledOutcome: null,
      settled: null,
      taskIds: [],
    }
    byId.set(node.id, copy)
  }
  const tools = new Map()
  const tasks = new Map()
  const signals = []
  for (const sig of model.signals) {
    if (sig.at > t) continue
    signals.push(sig)
    const actor = sig.actorId ? byId.get(sig.actorId) : undefined
    if (sig.kind === 'turn-start') {
      if (actor) {
        actor.status = actor.mode === 'external' ? 'external' : 'running'
        actor.phase = 'model'
        actor.tool = null
        actor.runningSince = sig.at
        actor.turns++
        tools.set(actor.id, new Map())
        actor.outcome = null
      }
    } else if (sig.kind === 'tool-start') {
      if (actor && actor.status === 'running') {
        actor.phase = 'tool'
        actor.tool = { name: sig.tool || 'tool', since: sig.at }
        actor.tools++
        tools.get(actor.id)?.set(sig.seq,actor.tool)
      }
    } else if (sig.kind === 'tool') {
      if (actor && actor.status === 'running') {
        const calls=tools.get(actor.id)
        calls?.delete(sig.call)
        actor.tool = calls ? [...calls.values()].at(-1) ?? null : null
        actor.phase=actor.tool?'tool':'model'
      }
    } else if (sig.kind === 'turn-end') {
      if (actor) {
        actor.phase = 'idle'
        actor.tool = null
        if(actor.runningSince!==null)actor.settledMs+=Math.max(0,sig.at-actor.runningSince)
        actor.runningSince = null
        actor.outcome = sig.outcome || 'completed'
        actor.outcomeAt = sig.at
        actor.status = actor.mode === 'external' ? 'external' : statusFromOutcome(actor.outcome)
      }
    } else if (sig.kind === 'settled') {
      if (actor && actor.status !== 'running') {
        actor.settled = { stopReason: sig.stopReason, summary: sig.summary || sig.preview || '', at: sig.at }
        actor.settledOutcome = sig.stopReason || null
        if (actor.mode !== 'external' && sig.stopReason) {
          actor.outcome = sig.stopReason
          actor.outcomeAt = sig.at
          actor.status = statusFromStopReason(sig.stopReason, actor.mode)
        } else if (sig.stopReason) {
          actor.outcome = sig.stopReason
          actor.outcomeAt = sig.at
        }
      }
    } else if (sig.kind === 'task' && sig.task) {
      tasks.set(sig.task.id, { ...sig.task, blockedBy: [...(sig.task.blockedBy || [])], writeScopes: [...(sig.task.writeScopes || [])] })
    }
  }
  const taskList = []
  for (const task of tasks.values()) {
    if (task.status === 'deleted') continue
    const ready = task.status === 'pending' && task.blockedBy.every(dep => tasks.get(dep) && tasks.get(dep).status === 'completed')
    taskList.push({
      id: task.id,
      revision: task.revision,
      subject: task.subject,
      description: task.description,
      status: task.status,
      ownerId: task.ownerId,
      ownerName: task.ownerName,
      blockedBy: task.blockedBy,
      writeScopes: task.writeScopes,
      ready,
      writeScopeWarnings: [],
      overlap: false,
    })
  }
  annotateOverlaps(taskList)
  const taskMap = new Map(taskList.map(task => [task.id, task]))
  const nodes = [...byId.values()]
  for (const task of taskList) {
    if (task.ownerId && byId.has(task.ownerId) && task.status !== 'completed') byId.get(task.ownerId).taskIds.push(task.id)
  }
  const edges = []
  for (const edge of model.edges) {
    if (edge.kind === 'lineage') {
      if (byId.has(edge.from) && byId.has(edge.to)) edges.push(edge)
    } else if (edge.kind === 'message' || edge.kind === 'settled') {
      if (edge.at <= t && byId.has(edge.from) && byId.has(edge.to)) edges.push(edge)
    }
  }
  for (const task of taskList) {
    if (task.ownerId && byId.has(task.ownerId)) edges.push({ id: `ownership:${task.ownerId}:${task.id}`, kind: 'ownership', from: task.ownerId, to: task.id })
    for (const dep of task.blockedBy) if (taskMap.has(dep)) edges.push({ id: `dependency:${dep}:${task.id}`, kind: 'dependency', from: dep, to: task.id })
  }
  return { nodes, nodeMap: byId, tasks: taskList, taskMap, edges, signals, stats: computeStats(nodes, taskList) }
}

// ------------------------------------------------------------------
// Layout and path helpers (pure).
// ------------------------------------------------------------------
function layoutTree(nodes) {
  const positions = {}
  const byId = new Map(nodes.map(node => [node.id, node]))
  const children = new Map()
  for (const node of nodes) {
    const key = node.parentId && byId.has(node.parentId) ? node.parentId : null
    if (!children.has(key)) children.set(key, [])
    children.get(key).push(node.id)
  }
  const roots = children.get(null) || []
  let nextLeaf = 0
  let maxDepth = 0
  const place = (id, depth) => {
    if (depth > maxDepth) maxDepth = depth
    const kids = children.get(id) || []
    let xIndex
    if (kids.length === 0) {
      xIndex = nextLeaf
      nextLeaf += 1
    } else {
      const xs = kids.map(kid => place(kid, depth + 1))
      xIndex = (Math.min(...xs) + Math.max(...xs)) / 2
    }
    positions[id] = {
      x: PAD_X + xIndex * (NODE_W + GAP_X),
      y: PAD_Y + depth * (NODE_H + GAP_Y),
      depth,
      xIndex,
    }
    return xIndex
  }
  for (const root of roots) place(root, 0)
  const cols = Math.max(1, nextLeaf)
  return {
    positions,
    width: Math.max(280, PAD_X * 2 + cols * NODE_W + (cols - 1) * GAP_X),
    height: Math.max(180, PAD_Y * 2 + (maxDepth + 1) * NODE_H + maxDepth * GAP_Y + 12),
  }
}

function lineagePath(from, to) {
  if (!from || !to) return ''
  const x1 = from.x + NODE_W / 2
  const y1 = from.y + NODE_H
  const x2 = to.x + NODE_W / 2
  const y2 = to.y
  const dy = Math.max(20, y2 - y1)
  return `M ${x1} ${y1} C ${x1} ${y1 + dy * 0.48}, ${x2} ${y2 - dy * 0.48}, ${x2} ${y2}`
}

function messagePath(from, to) {
  if (!from || !to) return ''
  const ax = from.x + NODE_W / 2
  const ay = from.y + NODE_H / 2
  const bx = to.x + NODE_W / 2
  const by = to.y + NODE_H / 2
  const dx = bx - ax
  const dy = by - ay
  const length = Math.hypot(dx, dy) || 1
  const bow = Math.min(64, Math.max(24, length * 0.16)) * (ax <= bx ? 1 : -1)
  const mx = (ax + bx) / 2 + (-dy / length) * bow
  const my = (ay + by) / 2 + (dx / length) * bow
  return `M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`
}

// ------------------------------------------------------------------
// Signal description helpers.
// ------------------------------------------------------------------
function actorName(id, map, tr) {
  if (!id) return tr('unknownActor')
  const node = map.get(id)
  return node ? node.fullName : id
}

function outcomeLabel(outcome, tr) {
  return tr(`outcome.${outcome || 'unknown'}`)
}

function describeSignal(sig, map, tr) {
  const actor = actorName(sig.actorId, map, tr)
  const target = actorName(sig.targetId, map, tr)
  switch (sig.kind) {
    case 'spawn':
      return tr('sig.spawn', { actor, target })
    case 'message':
      return sig.preview ? tr('sig.message', { actor, target, preview: sig.preview }) : tr('sig.messageEmpty', { actor, target })
    case 'settled':
      return tr('sig.settled', { actor, target, reason: outcomeLabel(sig.stopReason, tr), preview: sig.summary || sig.preview || '' })
    case 'task': {
      const owner = sig.ownerName || (sig.ownerId
        ? actorName(sig.ownerId, map, tr)
        : tr(sig.taskAction === 'created' ? 'sig.teamActor' : 'sig.notOwner'))
      return tr('sig.task', { actor: owner, action: tr(`taskact.${sig.taskAction || 'updated'}`), taskId: formatTaskId(sig.taskId), subject: sig.preview || '' })
    }
    case 'tool': {
      const ms = Number.isFinite(sig.ms) ? ` · ${formatDuration(sig.ms)}` : ''
      const bad = sig.aborted ? tr('tool.aborted') : (sig.ok === false ? tr('tool.error') : '')
      return tr('sig.tool', { actor, tool: sig.tool || 'tool', ms, bad })
    }
    case 'turn-start':
      return tr('sig.turnStart', { actor, label: sig.preview || '' })
    case 'turn-end':
      return tr('sig.turnEnd', { actor, reason: outcomeLabel(sig.outcome, tr) })
    default:
      return sig.preview || sig.kind
  }
}

function signalCategory(sig) {
  if (sig.kind === 'message') return 'message'
  if (sig.kind === 'settled') return 'settled'
  if (sig.kind === 'task') return 'task'
  if (sig.kind === 'spawn') return 'spawn'
  return 'activity'
}

function signalIcon(sig) {
  switch (signalCategory(sig)) {
    case 'message': return '✉'
    case 'settled': return '⚑'
    case 'task': return '☑'
    case 'spawn': return '＋'
    default: return sig.kind === 'turn-end' && sig.outcome && sig.outcome !== 'completed' ? '!' : '·'
  }
}

// ------------------------------------------------------------------
// Hooks and components.
// ------------------------------------------------------------------
