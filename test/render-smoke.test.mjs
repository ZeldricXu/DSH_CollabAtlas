import test from 'node:test'
import { CHANNEL } from '../src/host/evidence.js'
import assert from 'node:assert/strict'
import { loadClient, hostRequire } from './helpers/client-harness.mjs'
import { makeFixture, fixtureAddressOf } from './helpers/fixture.mjs'

const { plugin, internals: I, React } = loadClient()
const renderToStaticMarkup = hostRequire('react-dom/server').renderToStaticMarkup
const h = React.createElement
const fx = makeFixture()
const model = I.buildAtlasModel(fx.list, fx.ROOT_ID)
const tr = I.translator('zh')
const noop = () => {}

function withLang(lang, fn) {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'document')
  const previous = globalThis.document
  globalThis.document = { documentElement: { lang } }
  try { return fn() } finally {
    if (had) globalThis.document = previous
    else delete globalThis.document
  }
}

function renderAtlas(props = {}) {
  return withLang('zh-CN', () => renderToStaticMarkup(h(I.AtlasRoot, {
    sessionId: 'checker',
    sessionList:{getSnapshot:()=>fx.list},
    useTabInfo: () => ({ sidebar: { expanded: true, fullscreen: false }, tab: { visible: true } }),
    addressOf: fixtureAddressOf,
    refreshProjections: noop,
    openChild: () => true,
    ...props,
  })))
}

test('client apply registers only the sidebar page type and read-only face', async () => {
  const tabs = []
  const slots = []
  const calls = { refresh: [], opened: [] }
  const ctx = {
    effect(fn) { return fn() },
    sidebarRightTabs: { register(def) { tabs.push(def); return () => {} } },
    slots: {
      inject(name, factory) { assert.equal(name, 'sidebar.right.pane.tab'); return factory() },
      register(options, component) { slots.push({ options, component }); return () => {} },
    },
    sessions: {
      refreshProjections(id) { calls.refresh.push(id); return Promise.resolve() },
      subagentAddress(id) { return fixtureAddressOf(id) },
    },
    sidebarRight: { openResource(url, options) { calls.opened.push({ url, options }) } },
  }
  withLang('en-US', () => plugin.apply(ctx))
  assert.equal(tabs.length, 1)
  assert.equal(tabs[0].id, 'dsh-collab-atlas')
  assert.equal(tabs[0].kind, 'collab-atlas')
  assert.equal(tabs[0].priority, 'extension')
  assert.equal(tabs[0].title(), 'Collaboration center')
  assert.equal(tabs[0].guide.length, 1)
  assert.equal(slots.length, 1)
  assert.equal(slots[0].options.name, 'sidebar.right.pane.tab')
  assert.equal(slots[0].options.key, 'dsh-collab-atlas')
  assert.equal(slots[0].component, I.AtlasRoot)
  const face = slots[0].options.inject()
  assert.equal(face.openChild('checker'), true)
  assert.equal(calls.opened[0].url, 'dsh-resource://subagentchat/session/checker?parent=reviewer&mode=continuable')
  assert.deepEqual(calls.opened[0].options, { kind: 'subagentchat', preferNewPane: true })
  assert.equal(face.openChild('ext-1'), false)
  face.refreshProjections(['reviewer', 'reviewer', '', 'builder'])
  await new Promise(resolve => setTimeout(resolve, 0))
  assert.deepEqual(calls.refresh, ['reviewer', 'builder'])
  assert.equal(plugin.inject.includes('tools'), false)
  assert.equal(plugin.inject.includes('systemPrompt'), false)
})

test('DSH accepts the shared RPC channel and all read-only endpoints', async () => {
  let face
  const controller = new AbortController()
  const payload = {rootId: 'root'}
  const methods = ['getPreviews', 'getEvidence', 'listHistory']
  const calls = []
  withLang('en-US', () => plugin.apply({
    sessions: {},
    effect(fn) { return fn() },
    sidebarRightTabs: {register() { return noop }},
    slots: {
      inject(_, factory) { return factory() },
      register(options) { face = options.inject() },
    },
    connection: {rpc: {async call(channel, method, body, signal) {
      assert.equal(channel, CHANNEL)
      assert.match(channel, /^\/[A-Za-z0-9._~-]+$/)
      assert.match(method, /^[A-Za-z0-9_$.-]+$/)
      assert.equal(body, payload)
      assert.equal(signal, controller.signal)
      calls.push(method)
      return {ok: true, value: 'received'}
    }}},
  }))
  for (const method of methods) {
    assert.equal(await face.rpc(method, payload, controller.signal), 'received')
  }
  assert.deepEqual(calls, methods)
})

test('AtlasRoot focuses the current child, and shows the overview from its root', () => {
  const child = renderAtlas()
  assert.match(child,/dsh-atlas-inspector/)
  assert.equal((child.match(/class="dsh-atlas-node /g) || []).length, 5)
  const html = renderAtlas({sessionId:'root'})
  assert.match(html, /class="dsh-atlas-root/)
  assert.match(html, /data-atlas-mode="live"/)
  assert.match(html, /协作中心/)
  assert.match(html, /2 \/ 5/)
  assert.match(html, /reviewer\/checker/)
  assert.match(html, /read_file/)
  assert.match(html, /write_file/)
  assert.match(html, /写入范围重叠/)
  assert.match(html, /最近交付/)
  assert.doesNotMatch(html,/Found 2 issues/)
  assert.equal(html.includes('ROOT_REASONING'), false)
  assert.equal(html.includes('src/a/b.js'), false)
})

test('AtlasRoot shows the empty state for a team without descendants or tasks', () => {
  const emptyList = {
    byId: { root: { id: 'root', displayTitle: 'Just chatting', running: false } },
    projectionsBySession: {
      root: { state: 'ready', values: {
        collabLens: { v: 2, phase: 'idle', tool: null, turns: 0, tools: 0, lastAt: 0, lastText: null, lastTextAt: 0, outcome: null, outcomeAt: 0, runningSince: null, inbox: [], recent: [], taskLog: [] },
        subagentCatalog: [],
        agentTeam: { enabled: false, tasks: [] },
      } },
    },
  }
  const html = withLang('zh-CN', () => renderToStaticMarkup(h(I.AtlasRoot, {
    sessionId: 'root',
    sessionList:{getSnapshot:()=>emptyList},
    useTabInfo: () => ({ sidebar: { expanded: true }, tab: { visible: true } }),
    addressOf: () => undefined,
    refreshProjections: noop,
    openChild: () => false,
  })))
  assert.match(html, /class="dsh-atlas-empty"/)
  assert.equal((html.match(/class="dsh-atlas-node /g) || []).length, 0)
})

test('Inspector renders identity, communications, activity and an open button only for local children', () => {
  const checker = model.nodeMap.get('checker')
  const html = renderToStaticMarkup(h(I.Inspector, {
    node: checker, tasks: model.tasks, signals: model.signals, map: model.nodeMap,
    onClose: noop, onSelectNode: noop, onSelectTask: noop, openChild: () => true, tr,
  }))
  assert.match(html, /reviewer\/checker/)
  assert.match(html, /read_file/)
  assert.match(html, /T-3 · Check edge cases · 进行中/)
  assert.doesNotMatch(html, /Check boundaries/)
  assert.doesNotMatch(html, /Found 2 issues\./)
  assert.match(html, /Open session|打开会话/)
  const external = model.nodeMap.get('ext-1')
  const extHtml = renderToStaticMarkup(h(I.Inspector, {
    node: external, tasks: model.tasks, signals: model.signals, map: model.nodeMap,
    onClose: noop, onSelectNode: noop, onSelectTask: noop, openChild: () => true, tr,
  }))
  assert.match(extHtml, /外部执行/)
  assert.equal(extHtml.includes('打开会话'), false, 'external leaves have no local session to open')
})

test('TaskBoard renders three status columns with owners, dependencies and overlap warnings', () => {
  const html = renderToStaticMarkup(h(I.TaskBoard, {
    tasks: model.tasks, map: model.nodeMap, selectedTaskId: 'task-4',
    onSelectTask: noop, onSelectNode: noop, tr, team: model.team, mode: 'live',
  }))
  assert.match(html, /data-column="pending"/)
  assert.match(html, /data-column="in_progress"/)
  assert.match(html, /data-column="completed"/)
  assert.match(html, /data-task-id="task-3"/)
  assert.match(html, /data-task-id="task-4"/)
  assert.match(html, /is-overlap/)
  assert.match(html, /is-selected/)
  assert.equal(html.includes('Build the graph stage — details'), true, 'selected task expands its description')
  assert.equal(html.includes('Check edge cases — details'), false, 'collapsed tasks hide descriptions')
  assert.match(html, /T-3 ●|● reviewer\/checker|reviewer\/checker/)
  assert.match(html, /T-1/)
})

test('TimelineDock lists real signals, hides replay-only tool-start rows and exposes scrub controls', () => {
  const html = renderToStaticMarkup(h(I.TimelineDock, {
    signals: model.signals, allSignals: model.signals, map: model.nodeMap, tr,
    cursorAt: null, bounds: null, liveEdge: 6000, mode: 'live', playing: false,
    onScrub: noop, onTogglePlay: noop, onLive: noop, speed: 4, onSpeed: noop,
    onSelectSignal: noop, visible: true,
  }))
  assert.match(html, /class="dsh-atlas-timeline"/)
  assert.match(html, /type="range"/)
  assert.match(html, /data-signal-kind="message"/)
  assert.match(html, /data-signal-kind="settled"/)
  assert.match(html, /data-signal-kind="task"/)
  assert.equal((html.match(/data-signal-kind="tool-start"/g) || []).length, 0)
  assert.match(html, /lead → reviewer/)
  assert.match(html, /reviewer\/checker 认领了任务 T-3 Check edge cases/)
  assert.match(html, /reviewer → lead 结算 · 完成/)
  const replayHtml = renderToStaticMarkup(h(I.TimelineDock, {
    signals: I.deriveReplay(model, 3000).signals, allSignals: model.signals, map: I.deriveReplay(model, 3000).nodeMap, tr,
    cursorAt: 3000, bounds: { min: 900, max: 6300 }, liveEdge: 6300, mode: 'paused', playing: false,
    onScrub: noop, onTogglePlay: noop, onLive: noop, speed: 4, onSpeed: noop,
    onSelectSignal: noop, visible: true,
  }))
  assert.match(replayHtml, /回放至/)
  assert.match(replayHtml, /回到实时/)
  assert.equal(replayHtml.includes('Background subagent reviewer finished.'), false, 'future settlements are not shown at t=3000')
})

test('GraphStage draws recent flow edges and one-shot comets for live traffic', () => {
  const html = renderToStaticMarkup(h(I.GraphStage, {
    nodes: model.nodes, edges: model.edges, signals: model.signals, selectedNodeId: 'checker',
    onSelectNode: noop, tr, mode: 'live', now: 6000, reducedMotion: false, rootId: 'root', tasks: model.tasks,
  }))
  assert.match(html, /dsh-atlas-edge dsh-atlas-edge-message/)
  assert.match(html, /dsh-atlas-edge dsh-atlas-edge-settled/)
  assert.equal((html.match(/<animateMotion/g) || []).length, 2, 'two settlements happened within the comet window')
  assert.match(html, /dsh-atlas-node dsh-atlas-node-running is-selected/)
  assert.match(html, /dsh-atlas-edge dsh-atlas-edge-lineage is-active/)
})

test('reduced-motion class disables animation and replay renders historical node states', () => {
  const mid = I.deriveReplay(model, 3000)
  const html = renderToStaticMarkup(h(I.GraphStage, {
    nodes: mid.nodes, edges: mid.edges, signals: mid.signals, selectedNodeId: null,
    onSelectNode: noop, tr, mode: 'live', now: 3000, reducedMotion: true, rootId: 'root', tasks: mid.tasks,
  }))
  assert.equal((html.match(/<animateMotion/g) || []).length, 0)
  assert.equal((html.match(/class="dsh-atlas-node /g) || []).length, 5)
  assert.match(html, /data-status="running"/)
  assert.equal((html.match(/data-node-id="checker"[^>]*data-status="tool"/) || []).length, 0)
})
