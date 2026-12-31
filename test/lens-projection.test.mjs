import test from 'node:test'
import assert from 'node:assert/strict'
import {
  COLLAB_LENS_KEY, STATE_VERSION, MAX_INBOX, MAX_RECENT, MAX_TASK_LOG,
  createCollabLensProjection, initialLensState, applyLensEvent, lensView,
  parseLensState, parseLensView, extractVisibleText, stripAgentPrefix, clipText,
} from '../src/host/projection.js'

function ev(seq, type, data, time = 1000 + seq * 100) {
  return { type, seq, time, data }
}

function message(seq, source, blocks, time) {
  return ev(seq, 'user/message', { role: 'user', id: `m${seq}`, content: blocks, source }, time)
}

test('projection definition is a pure wire projection with versioned schemas', () => {
  const def = createCollabLensProjection()
  assert.equal(def.key, COLLAB_LENS_KEY)
  assert.equal(def.stateVersion, STATE_VERSION)
  assert.equal(def.wire.summary, true)
  assert.equal(typeof def.init, 'function')
  assert.equal(typeof def.apply, 'function')
  assert.equal(def.stateSchema.parse(initialLensState({}, 0)).v, 2)
  assert.equal(def.wire.viewSchema.parse(lensView(initialLensState({}, 0))).phase, 'idle')
  assert.throws(() => parseLensState({ v: 2 }), /invalid collabLens state/)
  assert.throws(() => parseLensState(null), /invalid collabLens state/)
  assert.throws(() => parseLensView({ v: 1, phase: 'bogus' }), /invalid collabLens view/)
})

test('lifecycle fold derives phase, tool timing, outcomes and ignores untracked input', () => {
  let state = initialLensState({}, 0)
  state = applyLensEvent(state, ev(0, 'turn/start', { turn: 1 }, 1000))
  assert.equal(state.phase, 'model')
  assert.equal(lensView(state).runningSince, 1000)
  const before = state
  state = applyLensEvent(state, message(1, { kind: 'user' }, [{ type: 'text', text: 'hello' }], 1050))
  assert.equal(state, before, 'direct user messages must not change the lens')
  state = applyLensEvent(state, ev(2, 'step/start', { turn: 1, step: 1 }, 1100))
  assert.equal(state.openStep.n, 1)
  state = applyLensEvent(state, ev(3, 'tool/call', { turn: 1, step: 1, callId: 'c1', name: 'bash', arguments: '{"command":"TOP_SECRET_ARGUMENT"}' }, 1200))
  assert.equal(state.phase, 'tool')
  assert.equal(lensView(state).tool.name, 'bash')
  assert.equal(JSON.stringify(lensView(state)).includes('TOP_SECRET_ARGUMENT'), false, 'tool arguments must never enter the view')
  state = applyLensEvent(state, ev(4, 'tool/result', { turn: 1, step: 1, message: { role: 'tool', toolCallId: 'c1', content: [], isError: false } }, 1800))
  assert.equal(state.phase, 'model')
  assert.equal(state.toolName, null)
  assert.equal(state.recent.at(-1).kind, 'tool')
  assert.equal(state.recent.at(-1).label, 'bash')
  assert.equal(state.recent.at(-1).ms, 600)
  assert.equal(state.recent.at(-1).ok, true)
  state = applyLensEvent(state, ev(5, 'assistant/message', {
    turn: 1, step: 1,
    message: { role: 'assistant', content: [{ type: 'reasoning', text: 'SECRET_REASONING_TEXT' }, { type: 'text', text: 'Visible answer' }] },
  }, 1900))
  assert.equal(state.lastOutput.at,1900)
  assert.ok(!JSON.stringify(lensView(state)).includes('Visible answer'))
  assert.equal(JSON.stringify(lensView(state)).includes('SECRET_REASONING_TEXT'), false, 'reasoning blocks must never enter the view')
  state = applyLensEvent(state, ev(6, 'tool/call', { turn: 1, step: 1, callId: 'c2', name: 'wait_agent', arguments: '{}' }, 2000))
  state = applyLensEvent(state, ev(7, 'tool/result', { turn: 1, step: 1, message: { role: 'tool', toolCallId: 'c2', content: [], isError: true } }, 2300))
  assert.equal(state.recent.at(-1).ok, false)
  assert.equal(state.recent.at(-1).ms, 300)
  state = applyLensEvent(state, ev(8, 'turn/end', { turn: 1, reason: { kind: 'completed' } }, 3000))
  assert.equal(state.phase, 'idle')
  assert.equal(state.outcome, 'completed')
  assert.equal(state.outcomeAt, 3000)
  assert.equal(state.turnCount, 1)
  assert.equal(state.toolCount, 2)
  const view = lensView(state)
  assert.equal(view.runningSince, null)
  assert.equal(view.tool, null)
  assert.equal(parseLensView(view), view)
  assert.deepEqual(parseLensState(JSON.parse(JSON.stringify(state))), state)
})

test('pending tool is closed as aborted when the turn ends abnormally', () => {
  let state = initialLensState({}, 0)
  state = applyLensEvent(state, ev(0, 'turn/start', { turn: 1 }, 1000))
  state = applyLensEvent(state, ev(1, 'tool/call', { turn: 1, step: 1, callId: 'c1', name: 'bash', arguments: '{}' }, 1100))
  state = applyLensEvent(state, ev(2, 'turn/end', { turn: 1, reason: { kind: 'error', error: { code: 'X', message: 'boom' } } }, 1500))
  const tool = state.recent.find(entry => entry.kind === 'tool')
  assert.equal(tool.label, 'bash')
  assert.equal(tool.ok, false)
  assert.equal(tool.aborted, true)
  assert.equal(tool.ms, 400)
  assert.equal(state.outcome, 'error')
  assert.equal(state.toolName, null)
  assert.equal(state.recent.at(-1).kind, 'turn-end')
  assert.equal(state.recent.at(-1).ok, false)
})

test('agent messages and settlement notices are attributed separately', () => {
  let state = initialLensState({}, 0)
  state = applyLensEvent(state, message(10, { kind: 'agent-message', form: 'relay', senderSessionId: 'lead' }, [
    { type: 'text', text: 'Agent lead sent a message: Please review the diff' },
    { type: 'reasoning', text: 'HIDDEN_CHAIN' },
    { type: 'image', attachment: {} },
  ], 5000))
  assert.equal(state.inbox.length, 1)
  assert.deepEqual(state.inbox[0], {
    seq: 10, at: 5000, kind: 'agent-message', senderSessionId: 'lead', form: 'relay',
    index:null, messageId:'m10', stopReason: null,
  })
  state = applyLensEvent(state, message(11, { kind: 'user' }, [{ type: 'text', text: 'human text' }], 5100))
  assert.equal(state.inbox.length, 1)
  state = applyLensEvent(state, message(12, { kind: 'subagent-settled', form: 'notice', senderSessionId: 'reviewer', summary: 'Background subagent reviewer finished.', stopReason: 'completed' }, [
    { type: 'text', text: 'Background subagent reviewer finished. Long closing text is not stored.' },
  ], 5200))
  assert.equal(state.inbox.length, 2)
  assert.equal(state.inbox[1].kind, 'subagent-settled')
  assert.equal(state.inbox[1].senderSessionId, 'reviewer')
  assert.equal(state.inbox[1].stopReason, 'completed')
  assert.equal(state.inbox[1].summary, undefined)
  state = applyLensEvent(state, message(13, { kind: 'subagent-settled', form: 'notice', senderSessionId: 'builder', summary: 'Subagent failure (code: RATE_LIMIT)', stopReason: 'error' }, [], 5300))
  assert.equal(state.inbox.at(-1).stopReason, 'error')
  assert.equal(JSON.stringify(lensView(state)).includes('HIDDEN_CHAIN'), false)
})

test('team task snapshots are recorded for history and replay', () => {
  let state = initialLensState({}, 0)
  const task = {
    id: 'task-3', revision: 2, subject: 'Check edge cases',
    description: 'Review the error handling paths in detail.',
    status: 'in_progress', ownerId: 'reviewer', ownerName: 'reviewer',
    blockedBy: ['task-1'], writeScopes: ['src/core'],
  }
  state = applyLensEvent(state, ev(20, 'team/task', { version: 2, teamId: 'root', task }, 7000))
  assert.equal(state.taskLog.length, 1)
  assert.deepEqual(state.taskLog[0], {
    seq: 20, at: 7000, id: 'task-3', revision: 2, subject: 'Check edge cases',
    description: 'Review the error handling paths in detail.', status: 'in_progress',
    ownerId: 'reviewer', ownerName: 'reviewer', blockedBy: ['task-1'], writeScopes: ['src/core'],
  })
  state = applyLensEvent(state, ev(21, 'team/task', { version: 2, teamId: 'root', task: { ...task, revision: 3, status: 'completed' } }, 7500))
  assert.equal(state.taskLog.length, 2)
  assert.equal(state.taskLog[1].status, 'completed')
  assert.equal(state.phase, 'idle', 'task edits do not change agent activity')
  assert.equal(parseLensState(JSON.parse(JSON.stringify(state))).taskLog.length, 2)
})

test('fork-inherited events are ignored', () => {
  const init = initialLensState({ isSeeded: true }, 4)
  assert.equal(init.inherited, 4)
  const inheritedStart = ev(0, 'turn/start', { turn: 9 }, 10)
  assert.equal(applyLensEvent(init, inheritedStart), init)
  assert.equal(applyLensEvent(init, ev(3, 'turn/end', { turn: 9, reason: { kind: 'error' } }, 20)), init)
  const own = applyLensEvent(init, ev(4, 'turn/start', { turn: 1 }, 30))
  assert.notEqual(own, init)
  assert.equal(own.turnCount, 1)
  assert.equal(own.openTurn.turn, 1)
})

test('bounded buffers retain only the newest entries', () => {
  let state = initialLensState({}, 0)
  for (let i = 0; i < MAX_INBOX + 7; i += 1) {
    state = applyLensEvent(state, message(i, { kind: 'agent-message', form: 'relay', senderSessionId: 'lead' }, [{ type: 'text', text: `Agent lead sent a message: m${i}` }], 1000 + i))
  }
  assert.equal(state.inbox.length, MAX_INBOX)
  assert.equal(state.inbox[0].seq, 7)
  assert.equal(state.inbox.at(-1).messageId, `m${MAX_INBOX + 6}`)
  for (let i = 0; i < MAX_RECENT + 10; i += 1) {
    state = applyLensEvent(state, ev(1000 + i, 'turn/end', { turn: i + 1, reason: { kind: 'completed' } }, 5000 + i))
  }
  assert.equal(state.recent.length, MAX_RECENT)
  for (let i = 0; i < MAX_TASK_LOG + 5; i += 1) {
    state = applyLensEvent(state, ev(5000 + i, 'team/task', { task: { id: `task-${i}`, revision: 1, subject: `s${i}`, description: '', status: 'pending', blockedBy: [], writeScopes: [] } }, 9000 + i))
  }
  assert.equal(state.taskLog.length, MAX_TASK_LOG)
  assert.equal(state.taskLog[0].id, `task-5`)
  const view = lensView(state)
  assert.equal(parseLensView(view), view)
})

test('text helpers clip, join and strip only the runtime-authored prefix', () => {
  assert.equal(extractVisibleText([{ type: 'text', text: 'a' }, { type: 'reasoning', text: 'no' }, { type: 'text', text: ' b ' }]), 'a b')
  assert.equal(extractVisibleText(null), '')
  assert.equal(stripAgentPrefix('Agent reviewer/checker sent a message: Looks good'), 'Looks good')
  assert.equal(stripAgentPrefix('Plain human text'), 'Plain human text')
  assert.equal(clipText('  many   spaces\nand lines  ', 100), 'many spaces and lines')
  assert.equal(clipText('abcdefghij', 5), 'abcd…')
  assert.equal(clipText(null, 5), '')
})
