import test from 'node:test'
import assert from 'node:assert/strict'
import { loadClient } from './helpers/client-harness.mjs'
import { makeFixture, fixtureAddressOf, EMPTY_ADDRESS } from './helpers/fixture.mjs'

const { internals: I } = loadClient()
const fx = makeFixture()
const model = I.buildAtlasModel(fx.list, fx.ROOT_ID)

test('root resolution follows durable subagent addresses and keeps forks independent', () => {
  assert.equal(I.resolveRootId('checker', fixtureAddressOf), 'root')
  assert.equal(I.resolveRootId('reviewer', fixtureAddressOf), 'root')
  assert.equal(I.resolveRootId('root', fixtureAddressOf), 'root')
  assert.equal(I.resolveRootId('fork-root', EMPTY_ADDRESS), 'fork-root')
  assert.equal(I.resolveRootId('unknown-session', EMPTY_ADDRESS), 'unknown-session')
  const cyclic = id => ({ parentSessionId: id === 'a' ? 'b' : 'a', childSessionId: id, mode: 'continuable' })
  assert.ok(['a', 'b'].includes(I.resolveRootId('a', cyclic)), 'a cycle must terminate')
})

test('collectRefreshTargets walks loaded catalogs and skips externals and failed reads', () => {
  const missing = { projectRoot: {} }
  assert.deepEqual(I.collectRefreshTargets(missing, 'root'), ['root'])
  const partial = {
    projectionsBySession: {
      root: { state: 'ready', values: { subagentCatalog: [
        { id: 'reviewer', mode: 'continuable' },
        { id: 'ext', mode: 'external' },
        { id: 'error-child', mode: 'one-shot' },
      ] } },
      'error-child': { state: 'error', values: {} },
    },
  }
  assert.deepEqual(I.collectRefreshTargets(partial, 'root'), ['reviewer'])
  partial.projectionsBySession.reviewer = { state: 'ready', values: { subagentCatalog: [{ id: 'checker', mode: 'continuable' }] } }
  partial.projectionsBySession.checker = { state: 'loading', values: {} }
  assert.deepEqual(I.collectRefreshTargets(partial, 'root'), [])
  delete partial.projectionsBySession.checker
  assert.deepEqual(I.collectRefreshTargets(partial, 'root'), ['checker'])
  assert.deepEqual(I.collectRefreshTargets(fx.list, 'root'), [])
})

test('buildAtlasModel derives the full team topology and statuses', () => {
  assert.deepEqual(model.nodes.map(node => node.id), ['root', 'reviewer', 'checker', 'builder', 'ext-1'])
  assert.deepEqual(model.nodes.map(node => node.fullName), ['lead', 'reviewer', 'reviewer/checker', 'builder', 'external-check'])
  assert.deepEqual(model.nodes.map(node => node.depth), [0, 1, 2, 1, 1])
  assert.deepEqual(model.nodes.map(node => node.mode), ['root', 'continuable', 'continuable', 'continuable', 'external'])
  const node = id => model.nodeMap.get(id)
  assert.equal(node('root').status, 'idle')
  assert.equal(node('root').outcome, 'completed')
  assert.equal(node('root').label, 'Build Collab Atlas')
  assert.equal(node('root').preset, 'standard')
  assert.equal(node('reviewer').status, 'idle')
  assert.equal(node('reviewer').settled.stopReason, 'completed')
  assert.equal(node('checker').status, 'running')
  assert.equal(node('checker').phase, 'tool')
  assert.deepEqual(node('checker').tool, { name: 'read_file', since: 2300 })
  assert.equal(node('checker').runningSince, 2100)
  assert.equal(node('builder').status, 'running')
  assert.equal(node('builder').tool.name, 'write_file')
  assert.equal(node('ext-1').status, 'external')
  assert.equal(node('ext-1').outcome, 'completed')
  assert.equal(node('ext-1').projectionState, 'missing')
  assert.deepEqual(node('root').childrenIds, ['reviewer', 'builder', 'ext-1'])
  assert.deepEqual(node('reviewer').childrenIds, ['checker'])
  assert.deepEqual(node('root').taskIds, [])
  assert.deepEqual(node('checker').taskIds, ['task-3'])
  assert.deepEqual(node('builder').taskIds, ['task-4'])
})

test('usage, tokens, elapsed and aggregate stats are summed from shared projections', () => {
  const node = id => model.nodeMap.get(id)
  assert.equal(node('root').tokenTotal, 1700)
  assert.equal(node('reviewer').tokenTotal, 420)
  assert.equal(node('checker').tokenTotal, 150)
  assert.equal(node('builder').tokenTotal, 900)
  assert.equal(node('reviewer').settledMs, 2500)
  assert.equal(I.nodeElapsed(node('reviewer'), 999999), 2500)
  assert.equal(I.nodeElapsed(node('checker'), 2600), 500)
  assert.deepEqual(model.stats, { running: 2, total: 5, tasksDone: 2, tasksTotal: 5, tokens: 3170 })
  assert.deepEqual(model.team, { enabled: true, failure: null })
})

test('edges distinguish lineage, relayed messages, settlements and task relations', () => {
  const byKind = kind => model.edges.filter(edge => edge.kind === kind)
  assert.deepEqual(byKind('lineage').map(edge => `${edge.from}>${edge.to}`).sort(), ['reviewer>checker', 'root>builder', 'root>ext-1', 'root>reviewer'])
  const messages = byKind('message').map(e=>e.from+'>'+e.to)
  assert.deepEqual(messages.sort(),['root>reviewer','root>builder','reviewer>checker','checker>reviewer','reviewer>root'].sort())
  assert.ok(byKind('message').every(e=>!e.summary),'message bodies stay off the summary wire')
  const settled = byKind('settled').map(edge => `${edge.from}>${edge.to}:${edge.stopReason}`)
  assert.deepEqual(settled.sort(), ['ext-1>root:completed', 'reviewer>root:completed'])
  assert.deepEqual(byKind('ownership').map(edge => `${edge.from}>${edge.to}`).sort(), ['builder>task-4', 'checker>task-3', 'reviewer>task-5', 'root>task-1'])
  assert.deepEqual(byKind('dependency').map(edge => `${edge.from}>${edge.to}`), ['task-1>task-2'])
  assert.equal(model.edges.some(edge => edge.kind === 'lineage' && edge.mode === 'external'), true)
})

test('signals merge spawns, inbox traffic, tool/turn activity and task revisions in record-time order', () => {
  const at = model.signals.map(sig => sig.at)
  assert.deepEqual(at, [...at].sort((a, b) => a - b))
  const count = kind => model.signals.filter(sig => sig.kind === kind).length
  assert.equal(count('spawn'), 4)
  assert.equal(count('message'), 5)
  assert.equal(count('settled'), 2)
  assert.equal(count('task'), 11)
  assert.equal(count('tool-start'), 4)
  assert.equal(count('tool'), 2)
  assert.equal(count('turn-start'), 4)
  assert.equal(count('turn-end'), 2)
  // tool-start signals exist for replay fidelity but are hidden by the timeline dock.
  assert.equal(I.signalCategory(model.signals.find(sig => sig.kind === 'tool-start')), 'activity')
  const taskActions = model.signals.filter(sig => sig.kind === 'task').map(sig => `${sig.taskId}:${sig.taskAction}`)
  assert.deepEqual(taskActions, [
    'task-1:created', 'task-1:claimed', 'task-1:completed', 'task-2:created', 'task-3:created', 'task-3:claimed',
    'task-4:created', 'task-4:claimed', 'task-5:created', 'task-5:claimed', 'task-5:completed',
  ])
  const previewText = JSON.stringify(model.signals)
  assert.equal(previewText.includes('ROOT_REASONING'), false)
  assert.equal(previewText.includes('Full closing text'), false)
  assert.equal(previewText.includes('src/a/b.js'), false, 'tool arguments stay out of signals')
})

test('task ownership, readiness, scopes and overlap warnings are normalized', () => {
  const board = model.taskMap
  assert.equal(board.size, 5)
  assert.equal(board.get('task-2').ready, true)
  assert.equal(board.get('task-2').status, 'pending')
  assert.equal(board.get('task-3').overlap, true)
  assert.equal(board.get('task-4').overlap, true)
  assert.equal(board.get('task-1').overlap, false)
  assert.equal(board.get('task-5').overlap, false)
  assert.equal(I.scopesIntersect(['src/a'], ['src/a/sub']), true)
  assert.equal(I.scopesIntersect(['src/ab'], ['src/a']), false)
  assert.equal(I.scopesIntersect(['src/a/'], ['src/a']), true)
  assert.equal(I.normalizeTask({ id: 'task-9', status: 'deleted' }), null)
  assert.equal(I.normalizeTask({ id: 'task-9', status: 'pending', ready: false }).ready, false)
})

test('external leaves, missing projections and unknown outcomes never invent failure', () => {
  const list = {
    byId: { root: { id: 'root', displayTitle: 'Root' } },
    projectionsBySession: {
      root: { state: 'ready', values: {
        collabLens: { v: 2, phase: 'idle', tool: null, turns: 1, tools: 0, lastAt: 10, lastText: null, lastTextAt: 0, outcome: 'blocked', outcomeAt: 10, runningSince: null, inbox: [], recent: [], taskLog: [] },
        subagentCatalog: [{ id: 'no-lens', mode: 'continuable', name: 'waiter', createdAt: 5 }],
      } },
      'no-lens': { state: 'ready', values: {} },
    },
  }
  const m = I.buildAtlasModel(list, 'root')
  assert.equal(m.nodeMap.get('root').status, 'idle')
  assert.equal(m.nodeMap.get('no-lens').status, 'unknown')
  assert.equal(m.nodeMap.get('no-lens').outcome, null)
  assert.equal(I.statusFromOutcome('error'), 'error')
  assert.equal(I.statusFromOutcome('aborted'), 'stopped')
  assert.equal(I.statusFromOutcome('interrupted'), 'stopped')
  assert.equal(I.statusFromOutcome('completed'), 'idle')
  assert.equal(I.statusFromStopReason('error', 'continuable'), 'error')
  assert.equal(I.statusFromStopReason('refusal', 'continuable'), 'error')
  assert.equal(I.statusFromStopReason('aborted', 'continuable'), 'stopped')
  assert.equal(I.statusFromStopReason('completed', 'external'), 'external')
})

test('stable tidy-tree layout assigns distinct columns and centers parents', () => {
  const layout = I.layoutTree(model.nodes)
  const leaves = ['ext-1', 'builder', 'checker']
  assert.equal(new Set(leaves.map(id => layout.positions[id].xIndex)).size, 3)
  assert.equal(layout.positions.root.xIndex, 1, 'root centers between its leftmost and rightmost child')
  assert.equal(layout.positions.root.x, 18 + 1 * (176 + 28))
  const reviewer = layout.positions.reviewer
  const checker = layout.positions.checker
  assert.equal(reviewer.x, checker.x, 'single-child parent centers over its child')
  assert.equal(layout.positions.root.depth, 0)
  assert.equal(checker.depth, 2)
  assert.ok(layout.width >= 3 * 176)
  assert.ok(layout.height > 2 * 76)
  // Deterministic across calls, independent of status ticks.
  assert.deepEqual(I.layoutTree(model.nodes), layout)
  const paths = I.lineagePath(layout.positions.root, layout.positions.reviewer)
  assert.match(paths, /^M .* C .*/)
  assert.match(I.messagePath(layout.positions.reviewer, layout.positions.checker), /^M .* Q .*/)
})

test('replay folds only recorded signals and never mutates the live model', () => {
  const liveBefore = JSON.stringify(model, (key, value) => (value instanceof Map ? [...value.entries()] : value))
  const early = I.deriveReplay(model, 1200)
  assert.deepEqual(early.nodes.map(node => node.id), ['root', 'reviewer', 'builder', 'ext-1'])
  assert.equal(early.nodeMap.get('root').status, 'running')
  assert.equal(early.nodeMap.get('reviewer').status, 'unknown')
  assert.equal(early.nodeMap.get('ext-1').status, 'external')
  assert.equal(early.tasks.length, 0)
  assert.ok(early.signals.every(sig => sig.at <= 1200))

  const mid = I.deriveReplay(model, 3000)
  assert.deepEqual(mid.nodes.map(node => node.id), ['root', 'reviewer', 'checker', 'builder', 'ext-1'])
  assert.equal(mid.nodeMap.get('root').status, 'running')
  assert.equal(mid.nodeMap.get('root').phase, 'model')
  assert.equal(mid.nodeMap.get('reviewer').status, 'idle')
  assert.equal(mid.nodeMap.get('reviewer').outcome, 'completed')
  assert.equal(mid.nodeMap.get('checker').status, 'running')
  assert.equal(mid.nodeMap.get('checker').phase, 'tool')
  assert.deepEqual(mid.nodeMap.get('checker').tool, { name: 'read_file', since: 2300 })
  assert.equal(mid.nodeMap.get('builder').status, 'running')
  assert.deepEqual(mid.tasks.map(t => `${t.id}:${t.status}`), ['task-1:completed', 'task-2:pending', 'task-3:in_progress'])
  assert.equal(mid.taskMap.get('task-2').ready, true)
  assert.equal(mid.taskMap.get('task-3').ownerId, 'checker')
  assert.equal(mid.taskMap.get('task-3').overlap, false)
  assert.deepEqual(mid.nodeMap.get('checker').taskIds, ['task-3'])
  // root has not yet sent a message to reviewer at this point? The delegation is at 1350, so yes.
  assert.ok(mid.signals.some(sig => sig.kind === 'message' && sig.targetId === 'reviewer'))
  assert.ok(mid.signals.every(sig => sig.at <= 3000))
  assert.equal(mid.edges.some(edge => edge.kind === 'settled'), false, 'settlements happen later')

  const late = I.deriveReplay(model, 6000)
  assert.equal(late.nodeMap.get('root').status, 'idle')
  assert.equal(late.nodeMap.get('root').outcome, 'completed')
  assert.equal(late.nodeMap.get('reviewer').status, 'idle')
  assert.equal(late.nodeMap.get('reviewer').settled.stopReason, 'completed')
  assert.equal(late.nodeMap.get('checker').status, 'running')
  assert.equal(late.nodeMap.get('checker').tool.name, 'read_file')
  assert.equal(late.nodeMap.get('builder').tool.name, 'write_file')
  assert.equal(late.nodeMap.get('ext-1').outcome, 'completed')
  assert.deepEqual(late.tasks.map(t => `${t.id}:${t.status}`).sort(), ['task-1:completed', 'task-2:pending', 'task-3:in_progress', 'task-4:in_progress', 'task-5:completed'])
  assert.equal(late.taskMap.get('task-3').overlap, true)
  assert.equal(late.taskMap.get('task-4').overlap, true)
  assert.deepEqual(late.stats, {...model.stats,tokens:0})
  assert.equal(late.edges.filter(edge => edge.kind === 'settled').length, 2)
  const liveAfter = JSON.stringify(model, (key, value) => (value instanceof Map ? [...value.entries()] : value))
  assert.equal(liveAfter, liveBefore, 'replay must be a pure read of the live model')
})
