/**
 * `collabLens` — a pure, per-Session fold of committed Session events that
 * describes an Agent's observable activity for the read-only collaboration view.
 *
 * The fold follows the DSH projection contract:
 *   - synchronous and pure (`apply(state, event)` never mutates `state`);
 *   - plain JSON state only;
 *   - events inherited from a fork seed (`seq < inheritedEventCount`) are
 *     ignored, so a fork child reports its own activity only;
 *   - unrelated events return the exact same state reference.
 *
 * Privacy: only event coordinates are kept for Agent text (`assistant/message` text blocks and
 * relayed `user/message` text). Reasoning blocks
 * are never read, and full tool arguments are never stored.
 */

export const COLLAB_LENS_KEY = 'collabLens'
export const STATE_VERSION = 2
export const MAX_INBOX = 64
export const MAX_RECENT = 64
export const MAX_TASK_LOG = 96
export const PREVIEW_MAX = 180
export const TASK_TEXT_MAX = 280

const PHASES = new Set(['idle', 'model', 'tool'])
const INBOX_KINDS = new Set(['agent-message', 'subagent-settled'])
const RECENT_KINDS = new Set(['turn-start', 'turn-end', 'tool', 'tool-start'])
const TASK_STATUSES = new Set(['pending', 'in_progress', 'completed', 'deleted'])

/**
 * Shorten and normalise a string for bounded display previews.
 * @param {unknown} value candidate text.
 * @param {number} max maximum characters kept.
 * @returns {string} normalised single-line text.
 */
export function clipText(value, max = PREVIEW_MAX) {
  if (typeof value !== 'string') return ''
  const normalised = value.replace(/\s+/gu, ' ').trim()
  if (normalised.length <= max) return normalised
  if (max <= 1) return normalised.slice(0, Math.max(0, max))
  return `${normalised.slice(0, max - 1)}…`
}

/**
 * Extract visible text from model content blocks. Reasoning, image and tool
 * blocks are deliberately ignored.
 * @param {unknown} content ContentBlock array.
 * @returns {string} joined visible text.
 */
export function extractVisibleText(content) {
  if (!Array.isArray(content)) return ''
  const parts = []
  for (const block of content) {
    if (block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string') {
      parts.push(block.text)
    }
  }
  return parts.join(' ').replace(/\s+/gu, ' ').trim()
}

/**
 * Strip the runtime-authored authorship prefix from a relayed Agent message.
 * @param {string} text visible text of an `agent-message` user message.
 * @returns {string} the sender's own words.
 */
export function stripAgentPrefix(text) {
  if (typeof text !== 'string') return ''
  return text.replace(/^Agent\s+[^\u0000-\u001f]{1,400}?\bsent a message:\s*/u, '').trim()
}

/**
 * Append one item to a bounded tail buffer without mutating the input.
 * @param {readonly unknown[]} list previous buffer.
 * @param {unknown} item item to append.
 * @param {number} max retained length.
 * @returns {unknown[]} new buffer.
 */
function pushBounded(list, item, max) {
  if (list.length < max) return [...list, item]
  return [...list.slice(list.length - max + 1), item]
}

/**
 * Initial state for an empty log.
 * @param {unknown} _header Session header (unused by this projection).
 * @param {unknown} inheritedEventCount exact fork-inherited prefix length.
 * @returns {object} initial `collabLens` state.
 */
export function initialLensState(_header, inheritedEventCount = 0) {
  const inherited = Number.isSafeInteger(inheritedEventCount) && inheritedEventCount > 0 ? inheritedEventCount : 0
  return {
    v: STATE_VERSION,
    inherited,
    id: _header?.id ?? null,
    active: [], jobs: [], workflows: [], changes: [],
    lastOutput: null, completedMs: 0, truncated: false,
    failedTools: 0, resolvedTools: 0,
    phase: 'idle',
    toolName: null,
    toolCallId: null,
    toolSince: null,
    openTurn: null,
    openStep: null,
    turnCount: 0,
    toolCount: 0,
    lastEventAt: 0,
    lastText: null,
    lastTextAt: 0,
    outcome: null,
    outcomeAt: 0,
    inbox: [],
    recent: [],
    taskLog: [],
  }
}

function timeOf(event) {
  return typeof event.time === 'number' && Number.isFinite(event.time) ? event.time : 0
}

function seqOf(event) {
  return typeof event.seq === 'number' && Number.isFinite(event.seq) ? event.seq : 0
}


function finishTool(state, tool, at, seq, ok, aborted = false) {
  return pushBounded(state.recent, {
    kind: 'tool', seq, at, label: tool.name, call: tool.seq,
    ms: at >= tool.since ? at - tool.since : null, ok, aborted,
  }, MAX_RECENT)
}

function clearTools(state, at, seq) {
  let recent = state.recent
  for (const tool of state.active) recent = finishTool({recent}, tool, at, seq, false, true)
  return { recent, active: [], toolName: null, toolSince: null, toolCallId: null }
}

function receive(state, event, data, index) {
  const source = data?.source
  if (!INBOX_KINDS.has(source?.kind) || typeof source.senderSessionId !== 'string') return state
  const messageId = typeof data.id === 'string' ? data.id : null
  if (messageId && state.inbox.some(item => item.messageId === messageId && item.kind === source.kind)) return state
  const entry = {seq:event.seq, at:event.time, index, messageId, kind:source.kind,
    senderSessionId:source.senderSessionId, form:source.kind === 'agent-message' ? 'relay' : 'notice',
    stopReason: typeof source.stopReason === 'string' ? source.stopReason : null}
  return {...state, inbox:pushBounded(state.inbox, entry, MAX_INBOX), lastEventAt:event.time}
}

function toTaskLogEntry(event, task) {
  if (task === null || typeof task !== 'object') return null
  if (typeof task.id !== 'string' || typeof task.status !== 'string') return null
  return {
    seq: seqOf(event),
    at: timeOf(event),
    id: task.id,
    revision: Number.isFinite(task.revision) ? task.revision : 0,
    subject: clipText(task.subject, 120),
    description: clipText(task.description, TASK_TEXT_MAX),
    status: TASK_STATUSES.has(task.status) ? task.status : 'pending',
    ownerId: typeof task.ownerId === 'string' ? task.ownerId : null,
    ownerName: typeof task.ownerName === 'string' ? task.ownerName : null,
    blockedBy: Array.isArray(task.blockedBy) ? task.blockedBy.filter(value => typeof value === 'string') : [],
    writeScopes: Array.isArray(task.writeScopes) ? task.writeScopes.filter(value => typeof value === 'string') : [],
  }
}

/**
 * Fold one committed Session event into a `collabLens` state.
 * @param {object} state previous state.
 * @param {object} event committed Session event `{type, seq, time, data}`.
 * @returns {object} next state (same reference when the event is unrelated).
 */
export function applyLensEvent(state, event) {
  const next = fold(state, event)
  if (next === state || next.truncated) return next
  const dropped = ['inbox','recent','taskLog','jobs','changes','workflows'].some(k =>
    state[k].length && next[k][0] !== state[k][0])
  return dropped ? {...next, truncated:true} : next
}

function fold(state, event) {
  if (event === null || typeof event !== 'object' || typeof event.type !== 'string') return state
  if (!Number.isSafeInteger(event.seq) || event.seq < state.inherited) return state
  const data = event.data !== null && typeof event.data === 'object' ? event.data : {}
  const at = timeOf(event)
  const seq = seqOf(event)

  switch (event.type) {
    case 'turn/start': {
      const turn = Number.isFinite(data.turn) ? data.turn : state.turnCount + 1
      return {
        ...state,
        phase: 'model',
        active: [], outcome: null, outcomeAt: 0,
        openTurn: { turn, since: at },
        openStep: null,
        toolName: null,
        toolCallId: null,
        toolSince: null,
        turnCount: state.turnCount + 1,
        lastEventAt: at,
        recent: pushBounded(state.recent, { kind: 'turn-start', seq, at, label: `#${turn}` }, MAX_RECENT),
      }
    }
    case 'step/start': {
      if (state.openTurn === null) return state
      return {
        ...state,
        phase: state.toolName === null ? 'model' : 'tool',
        openStep: { n: Number.isFinite(data.step) ? data.step : 0, since: at },
      }
    }

    case 'step/end':
      if (!state.openTurn) return state
      return {...state, ...clearTools(state, at, seq), openStep:null, phase:'model', lastEventAt:at}
    case 'tool/call': {
      if (!state.openTurn) return state
      const tool = {name: clipText(data.name,80) || 'tool', id: data.callId ?? null, since:at, seq,
        turn: data.turn ?? null, step:data.step ?? null}
      return {...state, phase:'tool', toolName:tool.name, toolCallId:tool.id, toolSince:at,
        active: pushBounded(state.active, tool, 64), toolCount:state.toolCount+1, lastEventAt:at,
        recent:pushBounded(state.recent,{kind:'tool-start',seq,at,label:tool.name}, MAX_RECENT)}
    }
    case 'tool/result': {
      const id = data.message?.toolCallId
      const tool = state.active.find(t => id && t.id === id && (data.turn == null || t.turn === data.turn)
        && (data.step == null || t.step === data.step))
      if (!tool) return state
      const active = state.active.filter(t => t !== tool)
      const current = active.at(-1)
      const ok = data.message.isError !== true
      return {...state,active,phase:current?'tool':'model',toolName:current?.name ?? null,
        toolCallId:current?.id ?? null,toolSince:current?.since ?? null,lastEventAt:at,
        resolvedTools:state.resolvedTools+1, failedTools:state.failedTools+Number(!ok),
        recent:finishTool(state,tool,at,seq,ok)}
    }
    case 'assistant/message':
      if (!extractVisibleText(data.message?.content)) return state
      return {...state,lastOutput:{seq,at,interrupted:data.interrupted===true},lastTextAt:at,lastEventAt:at}
    case 'user/message': return receive(state,event,data,null)
    case 'agent/inbox/spliced':
      return Array.isArray(data.inserted) ? data.inserted.reduce((s,m,i)=>receive(s,event,m,i),state) : state
    case 'workspace/changes':
      return {...state,changes:pushBounded(state.changes,{seq,at,turn:data.turn},8)}
    case 'job/registered':
    case 'job/settled': {
      if (!state.id || data.owner !== state.id || typeof data.jobId !== 'string') return state
      const job={seq,at,id:data.jobId,label:clipText(data.label,80),callId:data.toolCall?.rootCallId ?? null,
        status:event.type==='job/settled'? data.status : 'registered'}
      return {...state,jobs:pushBounded(state.jobs,job,24)}
    }
    case 'tool-workflow/agent-start':
    case 'tool-workflow/agent-end':
    case 'tool-workflow/run-start':
    case 'tool-workflow/run-end': {
      const item={seq,at,run:data.runId,member:data.seq ?? null,child:data.childId ?? null,
        phase:clipText(data.phase,64),label:clipText(data.label || data.name,80),
        outcome:data.outcome ?? data.stopReason ?? null}
      return {...state,workflows:pushBounded(state.workflows,item,24)}
    }
    case 'turn/end': {
      const reason = data.reason !== null && typeof data.reason === 'object' ? data.reason : {}
      const outcome = typeof reason.kind === 'string' ? reason.kind : 'unknown'
      let {recent} = clearTools(state,at,seq)
      recent = pushBounded(recent, {
        kind: 'turn-end',
        seq,
        at,
        label: outcome,
        outcome,
        ok: outcome === 'completed',
      }, MAX_RECENT)
      return {
        ...state,
        phase: 'idle',
        openTurn: null,
        openStep: null,
        toolName: null,
        toolCallId: null,
        toolSince: null,
        outcome,
        outcomeAt: at, active: [],
        completedMs:state.completedMs + (state.openTurn ? Math.max(0,at-state.openTurn.since) : 0),
        lastEventAt: at,
        recent,
      }
    }
    case 'team/task': {
      if (state.id && (data.teamId !== state.id || data.version !== 2)) return state
      const entry = toTaskLogEntry(event, data.task)
      if (entry === null) return state
      return { ...state, taskLog: pushBounded(state.taskLog, entry, MAX_TASK_LOG) }
    }
    default:
      return state
  }
}

function isStringArray(value) {
  return Array.isArray(value) && value.every(item => typeof item === 'string')
}

/**
 * Runtime validator for persisted `collabLens` state.
 * @param {unknown} value decoded candidate.
 * @returns {object} the validated state.
 */
export function parseLensState(value) {
  const fail = () => { throw new Error('invalid collabLens state') }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) fail()
  const state = value
  if (state.v !== STATE_VERSION) fail()
  if (!Number.isSafeInteger(state.inherited) || state.inherited < 0) fail()
  if (!PHASES.has(state.phase)) fail()
  if (state.toolName !== null && typeof state.toolName !== 'string') fail()
  if (state.toolCallId !== null && typeof state.toolCallId !== 'string') fail()
  if (state.toolSince !== null && !Number.isFinite(state.toolSince)) fail()
  if (state.openTurn !== null) {
    if (typeof state.openTurn !== 'object' || !Number.isFinite(state.openTurn.since)) fail()
  }
  if (state.openStep !== null) {
    if (typeof state.openStep !== 'object' || !Number.isFinite(state.openStep.since)) fail()
  }
  if (!Number.isFinite(state.turnCount) || !Number.isFinite(state.toolCount)) fail()
  if (!Number.isFinite(state.lastEventAt) || !Number.isFinite(state.lastTextAt) || !Number.isFinite(state.outcomeAt)) fail()
  if (!['active','jobs','workflows','changes'].every(k => Array.isArray(state[k]))) fail()
  if (state.lastText !== null && typeof state.lastText !== 'string') fail()
  if (state.outcome !== null && typeof state.outcome !== 'string') fail()
  if (!Array.isArray(state.inbox) || !Array.isArray(state.recent) || !Array.isArray(state.taskLog)) fail()
  for (const entry of state.inbox) {
    if (entry === null || typeof entry !== 'object') fail()
    if (!INBOX_KINDS.has(entry.kind)) fail()
    if (!Number.isFinite(entry.at)) fail()
    if (entry.senderSessionId !== null && typeof entry.senderSessionId !== 'string') fail()
  }
  for (const entry of state.recent) {
    if (entry === null || typeof entry !== 'object' || !RECENT_KINDS.has(entry.kind)) fail()
    if (!Number.isFinite(entry.at)) fail()
  }
  for (const entry of state.taskLog) {
    if (entry === null || typeof entry !== 'object' || typeof entry.id !== 'string') fail()
    if (!TASK_STATUSES.has(entry.status)) fail()
    if (!isStringArray(entry.blockedBy) || !isStringArray(entry.writeScopes)) fail()
  }
  return state
}

/**
 * Build the client-visible wire payload from state.
 * @param {object} state `collabLens` state.
 * @returns {object} compact view.
 */
const views = new WeakMap()
export function lensView(state) {
  if (views.has(state)) return views.get(state)
  const view = {
    v: state.v,
    phase: state.phase,
    tool: state.toolName === null ? null : { name: state.toolName, since: state.toolSince },
    turns: state.turnCount,
    tools: state.toolCount,
    lastAt: state.lastEventAt,
    lastOutput:state.lastOutput, completedMs:state.completedMs,
    failedTools:state.failedTools, resolvedTools:state.resolvedTools,
    active:state.active.map(({name,since})=>({name,since})),
    jobs:state.jobs, workflows:state.workflows, changes:state.changes,
    truncated:state.truncated, inherited:state.inherited > 0,
    lastTextAt: state.lastTextAt,
    outcome: state.outcome,
    outcomeAt: state.outcomeAt,
    runningSince: state.openTurn === null ? null : state.openTurn.since,
    inbox: state.inbox,
    recent: state.recent,
    taskLog: state.taskLog.map(({description, ...task})=>task),
  }
  // Bound the published summary even when long scope lists exhaust the byte budget.
  const encoder = new TextEncoder()
  const buffers = ['recent','taskLog','workflows','jobs','changes','inbox','active']
  while (encoder.encode(JSON.stringify(view)).length > 8192) {
    const key = buffers.reduce((a,b)=>view[a].length > view[b].length ? a : b)
    if (!view[key].length) break
    view[key] = view[key].slice(Math.ceil(view[key].length/2))
    view.truncated = true
  }
  views.set(state,view)
  return view
}

/**
 * Runtime validator for the wire payload.
 * @param {unknown} value candidate view.
 * @returns {object} the validated view.
 */
export function parseLensView(value) {
  const fail = () => { throw new Error('invalid collabLens view') }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) fail()
  if (value.v !== STATE_VERSION) fail()
  if (!PHASES.has(value.phase)) fail()
  if (value.tool !== null) {
    if (typeof value.tool !== 'object' || typeof value.tool.name !== 'string') fail()
  }
  if (!Number.isFinite(value.turns) || !Number.isFinite(value.tools) || !Number.isFinite(value.lastAt)) fail()
  if (value.runningSince !== null && !Number.isFinite(value.runningSince)) fail()
  if (!Array.isArray(value.inbox) || !Array.isArray(value.recent) || !Array.isArray(value.taskLog)) fail()
  return value
}

/**
 * Create the DSH projection definition for `collabLens`.
 * @returns {object} ProjectionDefinition accepted by `ctx.sessionProjections.register`.
 */
export function createCollabLensProjection() {
  return {
    key: COLLAB_LENS_KEY,
    stateSchema: { parse: parseLensState },
    init: initialLensState,
    apply: applyLensEvent,
    wire: {
      viewSchema: { parse: parseLensView },
      view: lensView,
      summary: true,
    },
    stateVersion: STATE_VERSION,
  }
}
