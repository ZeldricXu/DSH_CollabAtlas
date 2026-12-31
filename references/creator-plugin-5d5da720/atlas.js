/**
 * Pure collaboration-log folding and the read-only reader used by
 * Collaboration Atlas. This module has no imports: it is portable, and all of
 * its host interactions go through the injected DSH Context.
 */

/** Authenticated, plugin-owned Connection RPC channel. */
export const CHANNEL = '/collab-atlas-5d5da720'

/** Most recent activity records carried by one snapshot, excluding member births. */
export const MAX_ACTIVITY_EVENTS = 3000

/** Per-message text retained for the detail view. */
export const MAX_TEXT_LENGTH = 8000

const PREVIEW_LENGTH = 200
const TASK_STATUSES = new Set(['pending', 'in_progress', 'completed', 'deleted'])

/** Typed, client-safe read failure. */
export class AtlasError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'AtlasError'
    this.code = code
  }
}

function text(value, max = MAX_TEXT_LENGTH) {
  if (typeof value !== 'string') return ''
  return value.length > max ? `${value.slice(0, max)}…` : value
}

function clean(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function preview(value) {
  const normalized = value.replace(/\s+/gu, ' ').trim()
  return normalized.length > PREVIEW_LENGTH ? `${normalized.slice(0, PREVIEW_LENGTH - 1)}…` : normalized
}

function numeric(value, fallback = 0) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function contentText(content) {
  if (!Array.isArray(content)) return { text: '', clipped: false }
  let joined = ''
  let clipped = false
  for (const block of content) {
    if (typeof block === 'string') {
      if (joined.length > 0) joined += '\n'
      joined += block
    } else if (block !== null && typeof block === 'object') {
      if (joined.length > 0) joined += '\n'
      if (block.type === 'text' && typeof block.text === 'string') joined += block.text
      else if (typeof block.type === 'string') joined += `[${block.type}]`
    }
    if (joined.length > MAX_TEXT_LENGTH) {
      clipped = true
      joined = joined.slice(0, MAX_TEXT_LENGTH)
    }
  }
  return { text: joined.trim(), clipped }
}

/** Mutable-in-place compact fold state for one Session's own events. */
export function createSessionState(sessionId, inheritedEventCount = 0) {
  return {
    sessionId,
    inheritedEventCount: Math.max(0, Math.trunc(numeric(inheritedEventCount))),
    nextSeq: Math.max(0, Math.trunc(numeric(inheritedEventCount))),
    catalogs: [],
    messages: [],
    settlements: [],
    taskEvents: [],
    teamEnabled: undefined,
    title: null,
    statusHistory: [],
    lastActivityAt: null,
  }
}

function addStatus(state, time, status, stopReason = null) {
  const previous = state.statusHistory.at(-1)
  if (previous?.status === status && previous?.stopReason === stopReason) return
  state.statusHistory.push({ time, status, stopReason })
}

function normalizeCatalog(data, time) {
  if (data === null || typeof data !== 'object') return null
  if (typeof data.childId !== 'string' || data.childId.length === 0) return null
  const mode = ['continuable', 'one-shot', 'external', 'unknown'].includes(data.mode) ? data.mode : 'unknown'
  const entry = {
    childId: data.childId,
    createdAt: numeric(data.childCreatedAt, time),
    mode,
    label: clean(data.label),
    name: clean(data.name),
  }
  return entry
}

/**
 * Fold one committed own-log event into the compact state.
 * @param {ReturnType<typeof createSessionState>} state Mutable fold state.
 * @param {any} event Raw Session event.
 * @returns {boolean} Whether the event belonged to this Session's own suffix.
 */
export function applyAtlasEvent(state, event) {
  if (event === null || typeof event !== 'object' || typeof event.type !== 'string') return false
  if (typeof event.seq !== 'number' || event.seq < state.inheritedEventCount) return false
  state.nextSeq = Math.max(state.nextSeq, event.seq + 1)
  const time = numeric(event.time, 0)
  state.lastActivityAt = state.lastActivityAt === null ? time : Math.max(state.lastActivityAt, time)
  const data = event.data

  if (event.type === 'session/title') {
    if (data !== null && typeof data === 'object' && typeof data.title === 'string') state.title = clean(data.title) || null
    return true
  }
  if (event.type === 'turn/start' || event.type === 'turn/end') {
    addStatus(state, time, event.type === 'turn/start' ? 'running' : 'idle')
    return true
  }
  if (event.type === 'team/mode') {
    if (data !== null && typeof data === 'object' && typeof data.enabled === 'boolean') state.teamEnabled = data.enabled
    return true
  }
  if (event.type === 'subagent/catalog') {
    const entry = normalizeCatalog(data, time)
    if (entry !== null) state.catalogs.push(entry)
    return true
  }
  if (event.type === 'team/task') {
    if (data !== null && typeof data === 'object' && data.version === 2 && typeof data.teamId === 'string') {
      state.taskEvents.push({ time, seq: event.seq, teamId: data.teamId, task: data.task })
    }
    return true
  }
  if (event.type === 'agent/inbox/spliced' && data !== null && typeof data === 'object' && Array.isArray(data.inserted)) {
    for (let index = 0; index < data.inserted.length; index++) {
      const message = data.inserted[index]
      if (message === null || typeof message !== 'object') continue
      const source = message.source
      if (source === null || typeof source !== 'object') continue
      const kind = source.kind
      if (kind !== 'agent-message' && kind !== 'subagent-settled' && kind !== 'team-message') continue
      const from = kind === 'team-message' ? source.senderId : source.senderSessionId
      if (typeof from !== 'string' || from.length === 0) continue
      const id = typeof message.id === 'string' && message.id.length > 0
        ? message.id : `${state.sessionId}:${event.seq}:${index}`
      const body = contentText(message.content)
      if (kind === 'subagent-settled') {
        const summary = clean(source.summary) || body.text.split('\n', 1)[0] || 'Subagent settled.'
        const stopReason = typeof source.stopReason === 'string' ? source.stopReason : null
        state.settlements.push({
          id: `settle:${id}`,
          time,
          from,
          to: state.sessionId,
          summary: text(summary, 500),
          stopReason,
          text: body.text,
          clipped: body.clipped,
        })
      } else {
        // Inbox inserts may already carry the runtime's model-facing authorship
        // frame. It is routing boilerplate, not content the sender wrote.
        const messageText = kind === 'agent-message'
          ? body.text.replace(/^Agent [^\n]{1,256} sent a message:[ \t]*(?:\r?\n)?/u, '')
          : body.text
        state.messages.push({
          id: `msg:${id}`,
          messageId: id,
          time,
          from,
          to: state.sessionId,
          text: messageText,
          clipped: body.clipped,
          ...(typeof source.senderName === 'string' ? { senderName: clean(source.senderName) } : {}),
        })
      }
    }
  }
  return true
}

function validTask(value) {
  if (value === null || typeof value !== 'object') return null
  if (typeof value.id !== 'string' || value.id.length === 0) return null
  if (typeof value.revision !== 'number' || !Number.isFinite(value.revision) || value.revision < 1) return null
  if (typeof value.subject !== 'string' || typeof value.description !== 'string') return null
  if (!TASK_STATUSES.has(value.status)) return null
  const ownerId = typeof value.ownerId === 'string' && value.ownerId.length > 0 ? value.ownerId : undefined
  const ownerName = typeof value.ownerName === 'string' && value.ownerName.length > 0 ? value.ownerName : undefined
  return {
    id: value.id,
    revision: Math.trunc(value.revision),
    subject: value.subject,
    description: value.description,
    status: value.status,
    ...(ownerId === undefined ? {} : { ownerId }),
    ...(ownerName === undefined || ownerId === undefined ? {} : { ownerName }),
    blockedBy: Array.isArray(value.blockedBy) ? value.blockedBy.filter(item => typeof item === 'string') : [],
    writeScopes: Array.isArray(value.writeScopes) ? value.writeScopes.filter(item => typeof item === 'string') : [],
  }
}

function taskAction(previous, next) {
  if (previous === undefined) return 'created'
  if (next.status === 'deleted') return 'deleted'
  if (previous.status === 'deleted') return 'reopened'
  if (previous.status === 'completed' && next.status !== 'completed') return 'reopened'
  if (next.status === 'completed' && previous.status !== 'completed') return 'completed'
  if (previous.ownerId !== next.ownerId) {
    if (!next.ownerId) return 'released'
    if (!previous.ownerId) return 'claimed'
    return 'reassigned'
  }
  if (previous.subject !== next.subject || previous.description !== next.description
    || JSON.stringify(previous.writeScopes) !== JSON.stringify(next.writeScopes)) return 'edited'
  if (JSON.stringify(previous.blockedBy) !== JSON.stringify(next.blockedBy)) return 'dependencies'
  if (previous.status !== next.status) {
    if (next.status === 'in_progress') return 'started'
    return 'status'
  }
  return 'updated'
}

function initialStatus(mode) {
  if (mode === 'lead') return 'idle'
  if (mode === 'external') return 'running'
  if (mode === 'unknown') return 'unavailable'
  return 'idle'
}

function statusForSettlement(stopReason) {
  if (stopReason === 'error') return 'error'
  if (stopReason === 'aborted') return 'aborted'
  return 'settled'
}

function sortByTimeThenRank(list, rank) {
  return list.sort((a, b) => {
    if (a.time !== b.time) return a.time - b.time
    const byRank = rank(a) - rank(b)
    if (byRank !== 0) return byRank
    return String(a.id ?? '').localeCompare(String(b.id ?? ''))
  })
}

/**
 * Materialize one JSON-serializable snapshot from compact Session folds.
 * @param {{rootId:string,rev:number,createdAt:number,sessions:Map<string,any>}} cache Live reader cache.
 * @param {string} requestedId Session whose panel requested this snapshot.
 * @param {number} now Snapshot creation timestamp.
 */
export function buildSnapshot(cache, requestedId, now) {
  const rootId = cache.rootId
  const rootFold = cache.sessions.get(rootId)
  if (!rootFold || !rootFold.state) throw new AtlasError('collab-atlas/session-unavailable', 'The current Session could not be read.')

  const folds = []
  for (const fold of cache.sessions.values()) {
    if (fold.state) folds.push(fold)
  }
  const allSettlements = folds.flatMap(fold => fold.state.settlements)
  const entriesByParent = new Map()
  for (const fold of folds) {
    if (fold.state.catalogs.length > 0) entriesByParent.set(fold.state.sessionId, fold.state.catalogs)
  }

  const nodes = []
  const byId = new Map()
  const rootHistory = [
    { time: cache.createdAt, status: 'idle', stopReason: null, order: 0 },
    ...rootFold.state.statusHistory.map(item => ({ ...item, order: 1 })),
  ]
  rootHistory.sort((a, b) => a.time - b.time || a.order - b.order)
  const rootFinal = rootHistory.at(-1)
  const rootNode = {
    id: rootId,
    parentId: null,
    name: 'lead',
    segment: 'lead',
    role: 'lead',
    mode: 'lead',
    label: '',
    depth: 0,
    createdAt: cache.createdAt,
    status: rootFinal?.status ?? 'idle',
    stopReason: rootFinal?.stopReason ?? null,
    statusHistory: rootHistory,
    sessionTitle: rootFold.state.title,
    readError: rootFold.error ?? null,
  }
  nodes.push(rootNode)
  byId.set(rootId, rootNode)

  const queue = [rootNode]
  for (let index = 0; index < queue.length; index++) {
    const parent = queue[index]
    const entries = entriesByParent.get(parent.id) ?? []
    for (const entry of entries) {
      if (byId.has(entry.childId)) continue
      const fold = cache.sessions.get(entry.childId)
      const segment = entry.name || entry.childId
      const fullName = parent.name === 'lead' ? segment : `${parent.name}/${segment}`
      const mode = entry.mode
      const history = [{ time: entry.createdAt, status: initialStatus(mode), stopReason: null, order: 0 }]
      if (mode !== 'external' && mode !== 'unknown' && fold?.state) {
        for (const item of fold.state.statusHistory) history.push({ ...item, order: 1 })
      }
      if (mode !== 'unknown') {
        for (const notice of allSettlements) {
          if (notice.from !== entry.childId) continue
          history.push({
            time: notice.time,
            status: statusForSettlement(notice.stopReason),
            stopReason: notice.stopReason,
            order: 2,
          })
        }
      }
      if (fold?.error && !allSettlements.some(notice => notice.from === entry.childId)) {
        history.push({ time: Number.MAX_SAFE_INTEGER, status: 'unavailable', stopReason: null, order: 3 })
      }
      history.sort((a, b) => a.time - b.time || a.order - b.order)
      const final = history.at(-1)
      const node = {
        id: entry.childId,
        parentId: parent.id,
        name: fullName,
        segment,
        role: 'agent',
        mode,
        label: entry.label,
        depth: parent.depth + 1,
        createdAt: entry.createdAt,
        status: final?.status ?? initialStatus(mode),
        stopReason: final?.stopReason ?? null,
        statusHistory: history,
        sessionTitle: fold?.state?.title ?? null,
        readError: fold?.error ?? null,
      }
      nodes.push(node)
      byId.set(node.id, node)
      queue.push(node)
    }
  }

  const members = []
  for (const node of nodes) {
    if (node.role === 'lead') continue
    members.push({
      id: `member:${node.id}`,
      type: 'member',
      time: node.createdAt,
      childId: node.id,
      parentId: node.parentId,
      name: node.name,
      label: node.label,
      mode: node.mode,
      preview: node.label || node.name,
    })
  }

  const messages = []
  for (const fold of folds) {
    for (const item of fold.state.messages) {
      messages.push({
        id: item.id,
        type: 'message',
        time: item.time,
        from: item.from,
        to: item.to,
        text: item.text,
        preview: preview(item.text) || `[${item.messageId}]`,
        clipped: item.clipped,
      })
    }
  }
  const settlements = []
  for (const fold of folds) {
    for (const item of fold.state.settlements) {
      settlements.push({
        id: item.id,
        type: 'settlement',
        time: item.time,
        from: item.from,
        to: item.to,
        summary: item.summary,
        stopReason: item.stopReason,
        text: item.text,
        preview: preview(item.summary || item.text),
        clipped: item.clipped,
      })
    }
  }

  const taskUpdates = []
  const previousTasks = new Map()
  const currentTasks = new Map()
  for (const item of rootFold.state.taskEvents) {
    if (item.teamId !== rootId) continue
    const task = validTask(item.task)
    if (task === null) continue
    const previous = previousTasks.get(task.id)
    const action = taskAction(previous, task)
    taskUpdates.push({
      id: `task:${task.id}:${task.revision}:${item.seq}`,
      type: 'task',
      time: item.time,
      taskId: task.id,
      action,
      task,
      preview: task.subject || task.id,
    })
    previousTasks.set(task.id, task)
    if (task.status === 'deleted') currentTasks.delete(task.id)
    else currentTasks.set(task.id, task)
  }

  const activity = sortByTimeThenRank(
    [...messages, ...settlements, ...taskUpdates],
    item => (item.type === 'message' ? 0 : item.type === 'settlement' ? 1 : 2),
  )
  const omittedActivityCount = Math.max(0, activity.length - MAX_ACTIVITY_EVENTS)
  const kept = omittedActivityCount > 0 ? activity.slice(-MAX_ACTIVITY_EVENTS) : activity
  const events = sortByTimeThenRank(
    [...members, ...kept],
    item => (item.type === 'member' ? 0 : item.type === 'message' ? 1 : item.type === 'settlement' ? 2 : 3),
  )
  const warnings = []
  for (const fold of folds) {
    if (fold.error) warnings.push({ code: 'session-read-failed', sessionId: fold.state.sessionId, message: fold.error })
  }
  if (omittedActivityCount > 0) warnings.push({ code: 'activity-truncated', sessionId: rootId, message: `${omittedActivityCount} older collaboration events are outside the playback window.` })

  const tasks = [...currentTasks.values()].map(task => ({
    ...task,
    ownerName: task.ownerName ?? byId.get(task.ownerId)?.name,
  }))

  return {
    apiVersion: 1,
    revision: String(cache.rev),
    generatedAt: now,
    sessionId: requestedId,
    rootId,
    focusId: byId.has(requestedId) ? requestedId : rootId,
    team: {
      enabled: rootFold.state.teamEnabled === true,
      selected: typeof rootFold.state.teamEnabled === 'boolean',
    },
    nodes,
    events,
    tasks,
    totals: {
      agents: nodes.length - 1,
      members: nodes.length,
      messages: messages.length,
      settlements: settlements.length,
      taskUpdates: taskUpdates.length,
      tasks: tasks.length,
    },
    truncated: { activity: omittedActivityCount > 0, omittedActivityCount },
    warnings,
  }
}

function eventCount(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.trunc(value) : 0
}

/**
 * Incremental, read-only reader. It keeps only compact derived folds, reads
 * live Sessions from their new tail, and caches cold logs once. No method
 * appends, resumes, prompts, or mutates a Session or an Agent.
 */
export class AtlasReader {
  constructor(ctx) {
    this.ctx = ctx
    this.caches = new Map()
    this.locks = new Map()
    this.roots = new Map()
  }

  service(name) {
    return typeof this.ctx.get === 'function' ? this.ctx.get(name) : this.ctx[name]
  }

  async headerOf(sessionId) {
    const sessions = this.service('sessions')
    const live = sessions?.get?.(sessionId)
    if (live?.header) return live.header
    const query = this.service('sessionQuery')
    if (!query?.readSession) {
      throw new AtlasError('collab-atlas/unavailable', 'Session history is unavailable in this profile.')
    }
    try {
      const snapshot = await query.readSession(sessionId)
      if (snapshot?.session) return snapshot.session
    } catch (error) {
      throw new AtlasError('collab-atlas/session-not-found', error instanceof Error ? error.message : 'The Session could not be found.')
    }
    throw new AtlasError('collab-atlas/session-not-found', 'The Session could not be found.')
  }

  async resolveRoot(sessionId) {
    const cached = this.roots.get(sessionId)
    if (cached) return cached
    let currentId = sessionId
    const seen = new Set()
    let header = null
    for (let depth = 0; depth < 64; depth++) {
      if (seen.has(currentId)) break
      seen.add(currentId)
      header = await this.headerOf(currentId)
      if (header?.origin === 'subagent' && typeof header.parentSession === 'string' && header.parentSession.length > 0) {
        currentId = header.parentSession
        continue
      }
      const resolved = { rootId: currentId, rootHeader: header }
      this.roots.set(sessionId, resolved)
      return resolved
    }
    return { rootId: currentId, rootHeader: header ?? {} }
  }

  async exclusive(rootId, operation) {
    const previous = this.locks.get(rootId) ?? Promise.resolve()
    let release
    const gate = new Promise(resolve => { release = resolve })
    const tail = previous.then(() => gate)
    this.locks.set(rootId, tail)
    await previous
    try {
      return await operation()
    } finally {
      release()
      if (this.locks.get(rootId) === tail) this.locks.delete(rootId)
    }
  }

  async refreshFold(fold, isRoot, signal) {
    signal?.throwIfAborted?.()
    const id = fold.state.sessionId
    const sessions = this.service('sessions')
    const live = sessions?.get?.(id)
    let applied = 0
    const previousError = fold.error
    try {
      if (live) {
        const inherited = eventCount(live.inheritedEventCount)
        if (fold.liveRef !== live || fold.nextSeq === null || fold.state.inheritedEventCount !== inherited) {
          fold.state = createSessionState(id, inherited)
          fold.nextSeq = inherited
          fold.liveRef = live
          fold.coldLoaded = false
        }
        const events = await live.readEvents(fold.nextSeq)
        signal?.throwIfAborted?.()
        for (const event of events) {
          if (typeof event.seq === 'number' && event.seq >= fold.nextSeq) {
            applyAtlasEvent(fold.state, event)
            fold.nextSeq = event.seq + 1
            applied++
          }
        }
      } else {
        // A cold Session is loaded once from the unified query service. When a
        // previously live child becomes cold (typically it settled and was
        // disposed between polls), reread its persisted tail once so final
        // outbound messages are not lost with the live object.
        if (fold.liveRef === null && fold.coldLoaded) return { applied: 0, errorChanged: false }
        const query = this.service('sessionQuery')
        if (!query?.readSession) throw new Error('Session history is unavailable in this profile.')
        const snapshot = await query.readSession(id)
        signal?.throwIfAborted?.()
        const inherited = eventCount(snapshot.inheritedEventCount)
        fold.state = createSessionState(id, inherited)
        fold.nextSeq = inherited
        fold.liveRef = null
        fold.coldLoaded = true
        for (const event of snapshot.events ?? []) {
          if (typeof event.seq === 'number' && event.seq >= fold.nextSeq) {
            applyAtlasEvent(fold.state, event)
            fold.nextSeq = event.seq + 1
            applied++
          }
        }
      }
      fold.error = null
    } catch (error) {
      if (signal?.aborted) throw error
      fold.error = error instanceof Error ? error.message : String(error)
      if (isRoot && fold.nextSeq === null) {
        throw new AtlasError('collab-atlas/session-unavailable', fold.error)
      }
    }
    return { applied, errorChanged: fold.error !== previousError }
  }

  async snapshot(sessionId, knownRevision, signal) {
    signal?.throwIfAborted?.()
    const { rootId, rootHeader } = await this.resolveRoot(sessionId)
    signal?.throwIfAborted?.()
    return this.exclusive(rootId, async () => {
      signal?.throwIfAborted?.()
      let cache = this.caches.get(rootId)
      if (!cache) {
        cache = {
          rootId,
          createdAt: numeric(rootHeader?.createdAt, Date.now()),
          rev: 1,
          sessions: new Map(),
          lastSnapshot: null,
        }
        this.caches.set(rootId, cache)
      }
      const before = cache.rev
      const visited = new Set()
      const queue = [rootId]
      while (queue.length > 0) {
        const id = queue.shift()
        if (visited.has(id)) continue
        visited.add(id)
        let fold = cache.sessions.get(id)
        if (!fold) {
          fold = {
            state: createSessionState(id, 0),
            nextSeq: null,
            liveRef: null,
            coldLoaded: false,
            error: null,
          }
          cache.sessions.set(id, fold)
        }
        const delta = await this.refreshFold(fold, id === rootId, signal)
        cache.rev += delta.applied + (delta.errorChanged ? 1 : 0)
        for (const entry of fold.state.catalogs) {
          if (entry.mode === 'external' || entry.mode === 'unknown') continue
          if (!visited.has(entry.childId) && !queue.includes(entry.childId)) queue.push(entry.childId)
        }
      }
      // Drop folds for branches no longer reachable from this root's catalogs.
      for (const id of cache.sessions.keys()) {
        if (!visited.has(id)) cache.sessions.delete(id)
      }
      if (knownRevision !== null && knownRevision === String(cache.rev) && cache.lastSnapshot) {
        return { unchanged: true, revision: String(cache.rev), generatedAt: cache.lastSnapshot.generatedAt }
      }
      if (cache.rev !== before || !cache.lastSnapshot || cache.lastSnapshot.sessionId !== sessionId) {
        cache.lastSnapshot = buildSnapshot(cache, sessionId, Date.now())
      }
      return cache.lastSnapshot
    })
  }
}
