/**
 * Deterministic multi-agent fixture: lead + reviewer (+ nested checker) +
 * builder + one external leaf, with messages, settlements, tasks and
 * write-scope overlap. Lens views are produced by the real Host fold so the
 * client tests exercise the actual wire contract.
 */
import { initialLensState, applyLensEvent, lensView } from '../../src/host/projection.js'

function ev(seq, type, data, time) {
  return { type, seq, time, data }
}

function userMsg(seq, time, source, blocks) {
  return ev(seq, 'user/message', { role: 'user', id: `m-${seq}`, content: blocks, source }, time)
}

function lensFrom(events, inherited = 0) {
  let state = initialLensState({}, inherited)
  for (const event of events) state = applyLensEvent(state, event)
  return lensView(state)
}

function taskEvent(seq, time, task) {
  return ev(seq, 'team/task', { version: 2, teamId: 'root', task }, time)
}

const task = (id, revision, subject, status, extra = {}) => ({
  id, revision, subject, description: `${subject} — details`, status,
  blockedBy: [], writeScopes: [], ...extra,
})

// ---------------- lead / root ----------------
const rootEvents = [
  ev(0, 'turn/start', { turn: 1 }, 900),
  ev(1, 'tool/call', { turn: 1, step: 1, callId: 'root-c1', name: 'subagent', arguments: '{"prompt":"Review the error handling"}' }, 1000),
  ev(2, 'tool/result', { turn: 1, step: 1, message: { role: 'tool', toolCallId: 'root-c1', content: [], isError: false } }, 1300),
  ev(3, 'assistant/message', { turn: 1, step: 1, message: { role: 'assistant', content: [{ type: 'reasoning', text: 'ROOT_REASONING' }, { type: 'text', text: 'Delegated work to the team.' }] } }, 1400),
  taskEvent(4, 1500, task('task-1', 1, 'Set up the instrumentation', 'pending')),
  taskEvent(5, 1700, task('task-1', 2, 'Set up the instrumentation', 'in_progress', { ownerId: 'root', ownerName: 'lead' })),
  taskEvent(6, 2600, task('task-1', 3, 'Set up the instrumentation', 'completed', { ownerId: 'root', ownerName: 'lead' })),
  taskEvent(7, 2700, task('task-2', 1, 'Document shared tasks', 'pending', { blockedBy: ['task-1'] })),
  taskEvent(8, 2800, task('task-3', 1, 'Check edge cases', 'pending')),
  taskEvent(9, 3000, task('task-3', 2, 'Check edge cases', 'in_progress', { ownerId: 'checker', ownerName: 'reviewer/checker', writeScopes: ['src/a'] })),
  taskEvent(10, 3050, task('task-4', 1, 'Build the graph stage', 'pending')),
  taskEvent(11, 3100, task('task-4', 2, 'Build the graph stage', 'in_progress', { ownerId: 'builder', ownerName: 'builder', writeScopes: ['src/a/sub'] })),
  taskEvent(12, 3200, task('task-5', 1, 'Review the error handling', 'pending')),
  taskEvent(13, 3300, task('task-5', 2, 'Review the error handling', 'in_progress', { ownerId: 'reviewer', ownerName: 'reviewer' })),
  taskEvent(14, 4000, task('task-5', 3, 'Review the error handling', 'completed', { ownerId: 'reviewer', ownerName: 'reviewer' })),
  userMsg(15, 4100, { kind: 'agent-message', form: 'relay', senderSessionId: 'reviewer' }, [
    { type: 'text', text: 'Agent reviewer sent a message: Found 2 issues in error handling.' },
  ]),
  userMsg(16, 5000, { kind: 'subagent-settled', form: 'notice', senderSessionId: 'reviewer', summary: 'Background subagent reviewer finished.', stopReason: 'completed' }, [
    { type: 'text', text: 'Background subagent reviewer finished. Full closing text stays out of the lens.' },
  ]),
  userMsg(17, 5200, { kind: 'subagent-settled', form: 'notice', senderSessionId: 'ext-1', summary: 'External check finished.', stopReason: 'completed' }, []),
  ev(18, 'turn/end', { turn: 1, reason: { kind: 'completed' } }, 5300),
]

// ---------------- reviewer ----------------
const reviewerEvents = [
  userMsg(0, 1350, { kind: 'agent-message', form: 'relay', senderSessionId: 'root' }, [
    { type: 'text', text: 'Agent lead sent a message: Review the error handling' },
  ]),
  ev(1, 'turn/start', { turn: 1 }, 1500),
  ev(2, 'step/start', { turn: 1, step: 1 }, 1510),
  ev(3, 'tool/call', { turn: 1, step: 1, callId: 'rev-c1', name: 'send_message', arguments: '{}' }, 1600),
  ev(4, 'tool/result', { turn: 1, step: 1, message: { role: 'tool', toolCallId: 'rev-c1', content: [], isError: false } }, 1700),
  ev(5, 'assistant/message', { turn: 1, step: 1, message: { role: 'assistant', content: [{ type: 'text', text: 'Reviewed and reported issues.' }] } }, 1800),
  userMsg(6, 2300, { kind: 'agent-message', form: 'relay', senderSessionId: 'checker' }, [
    { type: 'text', text: 'Agent reviewer/checker sent a message: Found 2 issues.' },
  ]),
  ev(7, 'turn/end', { turn: 1, reason: { kind: 'completed' } }, 2500),
]

// ---------------- reviewer/checker (still running a tool) ----------------
const checkerEvents = [
  userMsg(0, 2000, { kind: 'agent-message', form: 'relay', senderSessionId: 'reviewer' }, [
    { type: 'text', text: 'Agent reviewer sent a message: Check boundaries' },
  ]),
  ev(1, 'turn/start', { turn: 1 }, 2100),
  ev(2, 'step/start', { turn: 1, step: 1 }, 2110),
  ev(3, 'tool/call', { turn: 1, step: 1, callId: 'chk-c1', name: 'read_file', arguments: '{"path":"src/a/b.js"}' }, 2300),
]

// ---------------- builder (still running a tool) ----------------
const builderEvents = [
  userMsg(0, 1900, { kind: 'agent-message', form: 'relay', senderSessionId: 'root' }, [
    { type: 'text', text: 'Agent lead sent a message: Implement the UI' },
  ]),
  ev(1, 'turn/start', { turn: 1 }, 3000),
  ev(2, 'step/start', { turn: 1, step: 1 }, 3010),
  ev(3, 'tool/call', { turn: 1, step: 1, callId: 'bld-c1', name: 'write_file', arguments: '{}' }, 3100),
]

const ROOT_ID = 'root'

export function makeFixture() {
  const byId = {
    root: { id: 'root', displayTitle: 'Build Collab Atlas', title: 'Build Collab Atlas', running: false, blank: false, updatedAt: 5300 },
    reviewer: { id: 'reviewer', displayTitle: 'Review error handling', running: false, parentId: 'root', updatedAt: 2500 },
    checker: { id: 'checker', displayTitle: 'Verify edge cases', running: true, parentId: 'reviewer', updatedAt: 2300 },
    builder: { id: 'builder', displayTitle: 'Implement UI', running: true, parentId: 'root', updatedAt: 3100 },
  }
  const projectionsBySession = {
    root: {
      state: 'ready',
      values: {
        collabLens: lensFrom(rootEvents),
        agentPreset: 'standard',
        tokenUsage: { uncachedInputTokens: 1000, outputTokens: 500, cacheReadTokens: 200, cacheWriteTokens: 0 },
        subagentCatalog: [
          { id: 'reviewer', mode: 'continuable', label: 'Review the error handling', name: 'reviewer', createdAt: 1000 },
          { id: 'builder', mode: 'continuable', label: 'Implement UI', name: 'builder', createdAt: 1100 },
          { id: 'ext-1', mode: 'external', label: 'External check', name: 'external-check', createdAt: 1200 },
        ],
        agentTeam: {
          enabled: true,
          tasks: [
            task('task-1', 3, 'Set up the instrumentation', 'completed', { ownerId: 'root', ownerName: 'lead', ready: true, writeScopeWarnings: [] }),
            task('task-2', 1, 'Document shared tasks', 'pending', { blockedBy: ['task-1'], ready: true, writeScopeWarnings: [] }),
            task('task-3', 2, 'Check edge cases', 'in_progress', { ownerId: 'checker', ownerName: 'reviewer/checker', writeScopes: ['src/a'], ready: true, writeScopeWarnings: [] }),
            task('task-4', 2, 'Build the graph stage', 'in_progress', { ownerId: 'builder', ownerName: 'builder', writeScopes: ['src/a/sub'], ready: true, writeScopeWarnings: [] }),
            task('task-5', 3, 'Review the error handling', 'completed', { ownerId: 'reviewer', ownerName: 'reviewer', ready: true, writeScopeWarnings: [] }),
          ],
        },
      },
    },
    reviewer: {
      state: 'ready',
      values: {
        collabLens: lensFrom(reviewerEvents),
        subagent: { mode: 'continuable', label: 'Review the error handling', seq: 1 },
        subagentCatalog: [
          { id: 'checker', mode: 'continuable', label: 'Verify edge cases', name: 'checker', createdAt: 2000 },
        ],
        subagentTiming: { settledMs: 2500, lastTurnCompleted: true },
        tokenUsage: { uncachedInputTokens: 300, outputTokens: 100, cacheReadTokens: 20, cacheWriteTokens: 0 },
      },
    },
    checker: {
      state: 'ready',
      values: {
        collabLens: lensFrom(checkerEvents),
        subagent: { mode: 'continuable', label: 'Verify edge cases', seq: 2 },
        subagentCatalog: [],
        subagentTiming: { settledMs: 0 },
        tokenUsage: { uncachedInputTokens: 100, outputTokens: 40, cacheReadTokens: 10, cacheWriteTokens: 0 },
      },
    },
    builder: {
      state: 'ready',
      values: {
        collabLens: lensFrom(builderEvents),
        subagent: { mode: 'continuable', label: 'Implement UI', seq: 3 },
        subagentCatalog: [],
        subagentTiming: { settledMs: 0 },
        tokenUsage: { uncachedInputTokens: 600, outputTokens: 250, cacheReadTokens: 50, cacheWriteTokens: 0 },
      },
    },
  }
  return { ROOT_ID, list: { ids: ['root', 'reviewer', 'checker', 'builder'], byId, projectionsBySession }, rootEvents, reviewerEvents, checkerEvents, builderEvents }
}

export const EMPTY_ADDRESS = () => undefined

export function fixtureAddressOf(id) {
  if (id === 'checker') return { parentSessionId: 'reviewer', childSessionId: 'checker', mode: 'continuable' }
  if (id === 'reviewer' || id === 'builder') return { parentSessionId: 'root', childSessionId: id, mode: 'continuable' }
  return undefined
}
