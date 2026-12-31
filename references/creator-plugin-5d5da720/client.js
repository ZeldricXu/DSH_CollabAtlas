window.__ModuleLoader__.load({
  id: '@dsh-local/view-5d5da720-5a5d-46ba-9214-16915b5ce7f6',
  factory(require) {
    'use strict'

    const React = require('react')
    const { useCallback, useEffect, useId, useMemo, useRef, useState } = React
    const h = React.createElement

    const PACKAGE = '@dsh-local/view-5d5da720-5a5d-46ba-9214-16915b5ce7f6'
    const ID = PACKAGE + '/atlas'
    const KIND = ID
    const NS = 'collab-atlas-5d5da720'
    const CHANNEL = '/collab-atlas-5d5da720'
    const POLL_MS = 900
    const SVG_W = 640
    // Flow-pulse timing: a light packet leaves the sender, travels along the
    // arc and lands on the receiver, where a ripple blooms shortly after.
    const PULSE_MS = 3200
    const COMET_TRAVEL_MS = 1350
    const COMET_ARRIVAL_MS = 960

    // ── Procedural 16×16 pixel work-tool icons per agent class (no portraits, no emoji) ──
const AVATAR_ROLES = ['lead', 'explorer', 'reviewer', 'builder', 'checker', 'designer', 'writer', 'external', 'generic']

const COMMON = {
  K: '#0e1220', W: '#ffffff', R: '#fb7185', G: '#fcd34d', g: '#d97706',
  M: '#94a3b8', m: '#475569', S: '#0b1220', O: '#fb923c',
}

const ROLE_STYLE = {
  lead: { P: '#8b5cf6', p: '#c4b5fd', D: '#4c1d95', A: '#fbbf24', a: '#fef08a', G: '#fcd34d', g: '#b45309' },
  explorer: { P: '#10b981', p: '#6ee7b7', D: '#065f46', A: '#f59e0b', a: '#fde68a', G: '#fcd34d', g: '#b45309', C: '#67e8f9' },
  reviewer: { P: '#0ea5e9', p: '#7dd3fc', D: '#075985', A: '#38bdf8', a: '#e0f2fe', C: '#bae6fd' },
  builder: { P: '#f59e0b', p: '#fde68a', D: '#92400e', A: '#38bdf8', a: '#e0f2fe', M: '#cbd5e1', m: '#64748b' },
  checker: { P: '#14b8a6', p: '#5eead4', D: '#115e59', A: '#fde047', a: '#fef9c3' },
  designer: { P: '#ec4899', p: '#f9a8d4', D: '#831843', A: '#a855f7', a: '#e9d5ff', G: '#fbbf24', C: '#22d3ee', L: '#a3e635', O: '#fb923c', R: '#fb7185', W: '#ffffff' },
  writer: { P: '#a855f7', p: '#d8b4fe', D: '#581c87', A: '#fbbf24', a: '#fef3c7', G: '#fcd34d', g: '#b45309', R: '#fb7185', O: '#fdba74' },
  external: { P: '#22d3ee', p: '#a5f3fc', D: '#0e7490', A: '#fb7185', a: '#fecdd3', G: '#fbbf24', g: '#f97316', O: '#fb923c', M: '#94a3b8', m: '#475569', W: '#ffffff', S: '#0b1220', R: '#fb7185' },
  generic: { P: '#6366f1', p: '#c7d2fe', D: '#312e81', A: '#fbbf24', a: '#fde68a', G: '#fcd34d', g: '#d97706', M: '#cbd5e1', m: '#64748b' },
}
const GENERIC_HUES = [
  { P: '#6366f1', p: '#c7d2fe', D: '#3730a3' },
  { P: '#0ea5e9', p: '#bae6fd', D: '#075985' },
  { P: '#14b8a6', p: '#99f6e4', D: '#115e59' },
  { P: '#f59e0b', p: '#fde68a', D: '#92400e' },
  { P: '#f43f5e', p: '#fecdd3', D: '#9f1239' },
]

function hashString(text) {
  let hash = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function avatarRoleFor(node) {
  if (!node || typeof node !== 'object') return 'generic'
  if (node.role === 'lead') return 'lead'
  if (node.mode === 'external') return 'external'
  // Prefer the leaf name/segment: a nested name like "explorer/checker" must
  // classify as the checker, not inherit its parent's class.
  const leaf = node.segment || String(node.name || '').split('/').pop() || ''
  const hay = `${leaf} ${node.label || ''} ${node.sessionTitle || ''}`.toLowerCase()
  const rules = [
    ['designer', /design|visual|style|\bui\b|\bux\b|art\b|视觉|设计|美术|样式|配色|动效/],
    ['explorer', /explor|research|search|investigat|survey|调研|探索|搜索|检索|梳理|资料|收集/],
    ['reviewer', /review|audit|critique|inspect|审阅|审查|评审|复核|点评|校对/],
    ['checker', /check|verif|\btest|qa\b|validat|核对|校验|检查|测试|验收|质检/],
    ['builder', /build|implement|develop|coder|engineer|program|frontend|backend|开发|实现|构建|编写|修复|编码/],
    ['writer', /docs?\b|readme|write|content|copy|文档|写作|说明|记录|整理/],
  ]
  for (const [key, pattern] of rules) if (pattern.test(hay)) return key
  return 'generic'
}

function avatarPalette(roleKey, seed = '') {
  const hash = hashString(`${roleKey}:${seed}`)
  const style = roleKey === 'generic'
    ? { ...ROLE_STYLE.generic, ...GENERIC_HUES[hash % GENERIC_HUES.length] }
    : { ...ROLE_STYLE[roleKey] || ROLE_STYLE.generic }
  const palette = { ...COMMON, ...style, K: COMMON.K }
  return { palette, primary: palette.P, accent: palette.A }
}

function makeGrid() {
  return Array.from({ length: 16 }, () => Array(16).fill(null))
}
function put(g, x, y, c) {
  if (x >= 0 && x < 16 && y >= 0 && y < 16) g[y][x] = c
}
function rect(g, x, y, w, h, c) {
  for (let yy = y; yy < y + h; yy += 1) for (let xx = x; xx < x + w; xx += 1) put(g, xx, yy, c)
}
function drawAscii(g, rows, p) {
  rows.forEach((row, y) => {
    for (let x = 0; x < Math.min(16, row.length); x += 1) {
      const ch = row[x]
      if (ch === '.' || ch === ' ') continue
      const color = p[ch] || COMMON[ch]
      if (color) put(g, x, y, color)
    }
  })
}
function roundRect(g, x, y, w, h, c, cut = 1) {
  for (let yy = 0; yy < h; yy += 1) {
    for (let xx = 0; xx < w; xx += 1) {
      const edgeX = Math.min(xx, w - 1 - xx)
      const edgeY = Math.min(yy, h - 1 - yy)
      if (edgeX + edgeY < cut) continue
      put(g, x + xx, y + yy, c)
    }
  }
}

function drawLead(g, p) {
  // Pixel crown: three peaks, jewel band and a bright center gem.
  drawAscii(g, [
    '................',
    '................',
    '................',
    '..G....GG....G..',
    '..G...GGGG...G..',
    '..GG..GGGG..GG..',
    '..GGGGGGGGGGGG..',
    '..GGgGaaGGgGG...'.slice(0, 16),
    '..GGGGGGGGGGGG..',
    '..gggggggggggg..',
    '..GGGGGGGGGGGG..',
    '...gggggggggg...',
    '....GGGGGGGG....',
    '................',
    '................',
    '................',
  ], p)
  // crown jewels (overwrite band row 7)
  put(g, 5, 7, p.A)
  put(g, 7, 7, p.a); put(g, 8, 7, p.a)
  put(g, 10, 7, p.A)
  // sparkles
  put(g, 1, 4, p.a); put(g, 14, 5, p.a)
}

function drawExplorer(g, p) {
  // Pixel magnifying glass: emerald ring, glints, amber handle.
  drawAscii(g, [
    '................',
    '.....pppp.......',
    '...ppPPPPpp.....',
    '..pPP....PPp....',
    '..pP..W...Pp....',
    '..pP.W....Pp....',
    '..pP......Pp....',
    '..pPP....PPp....',
    '...ppPPPPpp.....',
    '.....ppppAAA....',
    '........pAAAA...',
    '.........pAAA...',
    '..........pAAA..',
    '...........pAA..',
    '............pp..',
    '................',
  ], p)
  put(g, 9, 9, p.A); put(g, 10, 9, p.A); put(g, 11, 9, p.A)
  put(g, 10, 10, p.A); put(g, 11, 10, p.A); put(g, 12, 10, p.A)
  put(g, 11, 11, p.A); put(g, 12, 11, p.A); put(g, 13, 11, p.A)
  put(g, 12, 12, p.A); put(g, 13, 12, p.A)
  put(g, 13, 13, p.A); put(g, 14, 13, p.A)
  // lens glints
  put(g, 6, 5, p.W); put(g, 5, 6, p.W); put(g, 7, 4, p.C)
}

function drawReviewer(g, p) {
  // Pixel spectacles: two cyan framed lenses, bridge and glass glints.
  for (const [x0, glintX] of [[1, 2], [9, 10]]) {
    roundRect(g, x0, 3, 6, 6, p.P, 1)
    rect(g, x0 + 1, 4, 4, 4, p.p)
    put(g, x0, 3, null); put(g, x0 + 5, 3, p.D); put(g, x0, 8, p.D); put(g, x0 + 5, 8, null)
    // restore rounded frame corners cleanly
    put(g, x0 + 1, 3, p.P); put(g, x0 + 4, 3, p.P)
    put(g, x0 + 1, 8, p.P); put(g, x0 + 4, 8, p.P)
    put(g, glintX, 4, p.W); put(g, glintX + 1, 5, p.W)
    put(g, glintX + 2, 6, p.C)
  }
  rect(g, 7, 4, 2, 1, p.P)
  rect(g, 7, 5, 2, 1, p.A)
  put(g, 7, 4, p.p); put(g, 8, 4, p.p)
  put(g, 0, 4, p.P); put(g, 15, 4, p.P)
}

function drawBuilder(g, p) {
  // Open-jaw pixel wrench: amber head and handle with a bright highlight edge.
  drawAscii(g, [
    '................',
    '....PPP..PPP....',
    '...PPPP..PPPP...',
    '...PPPP..PPPP...',
    '...PPP....PPP...',
    '...PPPPPPPPPP...',
    '....pPPPPPPp....',
    '.....pPPPPp.....',
    '......pPPp......',
    '......pWPp......',
    '......pPPp......',
    '......pPPp......',
    '......pPPp......',
    '......pPPp......',
    '.......pp.......',
    '................',
  ], p)
}

function drawChecker(g, p) {
  // Verified shield: teal shield with bright pixel check mark.
  drawAscii(g, [
    '................',
    '..pPPPPPPPPPPp..',
    '..pPPPPPPPPPPp..',
    '..pPPPPPPPPPPp..',
    '..pPPPPPPPPPPp..',
    '..pPPPPPPPPPPp..',
    '..pPPPPPPPPPPp..',
    '...pPPPPPPPPp...',
    '...pPPPPPPPPp...',
    '....pPPPPPPp....',
    '.....pPPPPp.....',
    '......pPPp......',
    '.......pp.......',
    '................',
    '................',
    '................',
  ], p)
  // 2px-thick tick
  for (const [x, y] of [
    [4, 6], [4, 7], [5, 7], [5, 8], [6, 8], [6, 9], [7, 9], [7, 10],
    [8, 10], [8, 9], [9, 9], [9, 8], [10, 8], [10, 7], [11, 7], [11, 6], [12, 6], [12, 5], [13, 5],
  ]) put(g, x, y, p.a)
  for (const [x, y] of [[8, 10], [8, 11], [9, 9]]) put(g, x, y, p.A)
}

function drawDesigner(g, p) {
  // Artist palette: pink blob, rainbow paint blobs, thumb hole.
  for (let y = 1; y <= 14; y += 1) {
    for (let x = 1; x <= 14; x += 1) {
      const dx = (x - 7.5) / 6.1
      const dy = (y - 7.6) / 5.6
      const d = dx * dx + dy * dy
      if (d > 1) continue
      let c = p.P
      if (d > 0.76 && (x + y < 15)) c = p.p
      else if (d > 0.78 && x > 9 && y > 9) c = p.D
      put(g, x, y, c)
    }
  }
  // paint blobs
  const blobs = [
    [p.G, [[4, 4], [5, 4], [4, 5], [5, 5]]],
    [p.C, [[8, 3], [9, 3], [8, 4], [9, 4]]],
    [p.W, [[11, 5], [12, 5], [11, 6]]],
    [p.A, [[10, 7], [11, 7], [10, 8]]],
    [p.L, [[5, 8], [6, 8], [5, 9], [6, 9]]],
    [p.O, [[4, 11], [5, 11], [4, 12]]],
  ]
  for (const [color, cells] of blobs) for (const [x, y] of cells) put(g, x, y, color)
  // glint on rim
  put(g, 6, 2, p.W); put(g, 4, 3, p.W)
  // thumb hole cut-out (lower right)
  for (const [x, y] of [[9, 9], [10, 9], [11, 9], [9, 10], [10, 10], [11, 10], [10, 11]]) put(g, x, y, null)
  // keep a little shadow rim under the hole
  put(g, 10, 12, p.D); put(g, 11, 11, p.D)
}

function drawWriter(g, p) {
  // Pixel pencil: coral eraser, steel ferrule, violet body, wood tip and graphite.
  rect(g, 6, 1, 4, 1, p.R); rect(g, 5, 2, 6, 1, p.R)
  put(g, 6, 1, p.p)
  rect(g, 5, 3, 6, 1, p.M); put(g, 5, 3, p.m); put(g, 10, 3, p.m)
  for (let y = 4; y <= 11; y += 1) {
    put(g, 5, y, p.P); put(g, 6, y, p.p); put(g, 7, y, p.P); put(g, 8, y, p.P); put(g, 9, y, p.P); put(g, 10, y, p.D)
  }
  rect(g, 6, 12, 4, 1, p.a); put(g, 9, 12, p.g || p.D)
  rect(g, 6, 13, 4, 1, p.O); put(g, 9, 13, p.g || p.D); put(g, 6, 13, p.a)
  put(g, 7, 14, p.m); put(g, 8, 14, p.m)
  put(g, 7, 15, p.K); put(g, 8, 15, p.D)
}

function drawExternal(g, p) {
  // Pixel rocket: cyan hull, coral fins and nose, steel nozzle, golden flame.
  rect(g, 7, 1, 2, 1, p.A)
  rect(g, 6, 2, 4, 1, p.A)
  rect(g, 6, 3, 4, 1, p.P)
  for (let y = 4; y <= 10; y += 1) {
    put(g, 5, y, p.p); put(g, 6, y, p.P); put(g, 7, y, p.P); put(g, 8, y, p.P); put(g, 9, y, p.P); put(g, 10, y, p.D)
  }
  // porthole
  rect(g, 7, 5, 2, 2, p.W)
  put(g, 7, 7, p.C); put(g, 8, 7, p.D)
  // fins
  rect(g, 4, 7, 1, 3, p.A); rect(g, 11, 7, 1, 3, p.A)
  rect(g, 3, 8, 2, 2, p.A); rect(g, 11, 8, 2, 2, p.A)
  put(g, 3, 8, p.R); put(g, 12, 8, p.R)
  put(g, 4, 10, p.D); put(g, 11, 10, p.D)
  // lower hull and nozzle
  rect(g, 6, 11, 4, 1, p.D); put(g, 6, 11, p.P)
  rect(g, 6, 12, 4, 1, p.M); put(g, 6, 12, p.m); put(g, 9, 12, p.m)
  // exhaust flame
  put(g, 6, 13, p.O); put(g, 7, 13, p.G); put(g, 8, 13, p.G); put(g, 9, 13, p.O)
  put(g, 7, 14, p.g); put(g, 8, 14, p.g)
  put(g, 7, 15, p.O); put(g, 8, 15, p.O)
}

function drawGeneric(g, p) {
  // Pixel processor/chip: pins around a tinted die with glowing core.
  for (const x of [4, 7, 10]) {
    rect(g, x, 1, 2, 2, p.M); put(g, x, 1, p.m)
    rect(g, x, 13, 2, 2, p.M); put(g, x + 1, 14, p.m)
  }
  for (const y of [4, 7, 10]) {
    rect(g, 1, y, 2, 2, p.M); put(g, 1, y, p.m)
    rect(g, 13, y, 2, 2, p.M); put(g, 14, y + 1, p.m)
  }
  roundRect(g, 3, 3, 10, 10, p.P, 2)
  roundRect(g, 4, 4, 8, 8, p.D, 1)
  rect(g, 5, 5, 6, 6, p.P)
  rect(g, 6, 6, 4, 4, p.D)
  rect(g, 7, 7, 2, 2, p.A)
  put(g, 7, 7, p.a); put(g, 8, 8, p.p)
  // corner glints
  put(g, 4, 4, p.p); put(g, 11, 4, p.p); put(g, 4, 11, p.D); put(g, 11, 11, p.D)
  // tiny circuit nodes in the die corners
  put(g, 6, 6, p.A); put(g, 9, 6, p.A); put(g, 6, 9, p.A); put(g, 9, 9, p.A)
}

function drawIcon(g, roleKey, p) {
  switch (roleKey) {
    case 'lead': drawLead(g, p); break
    case 'explorer': drawExplorer(g, p); break
    case 'reviewer': drawReviewer(g, p); break
    case 'builder': drawBuilder(g, p); break
    case 'checker': drawChecker(g, p); break
    case 'designer': drawDesigner(g, p); break
    case 'writer': drawWriter(g, p); break
    case 'external': drawExternal(g, p); break
    default: drawGeneric(g, p); break
  }
}

function outline(g, ink) {
  const marks = []
  for (let y = 0; y < 16; y += 1) {
    for (let x = 0; x < 16; x += 1) {
      if (g[y][x] !== null) continue
      const near = (x > 0 && g[y][x - 1] !== null) || (x < 15 && g[y][x + 1] !== null)
        || (y > 0 && g[y - 1][x] !== null) || (y < 15 && g[y + 1][x] !== null)
      if (near) marks.push([x, y])
    }
  }
  for (const [x, y] of marks) g[y][x] = ink
}

/**
 * Build a pixel work-tool icon grid and merged rect runs.
 * @param {string} roleKey one of AVATAR_ROLES.
 * @param {string} seed stable node identity (generic hue varies by seed).
 */
function makeAvatar(roleKey, seed = '') {
  const key = AVATAR_ROLES.includes(roleKey) ? roleKey : 'generic'
  const { palette: p, primary, accent } = avatarPalette(key, seed)
  const g = makeGrid()
  if (key === 'generic' && p.K) {
    // generic palette merges a hue; keep ink constant
    p.K = COMMON.K
  }
  drawIcon(g, key, p)
  outline(g, COMMON.K)
  const rects = []
  for (let y = 0; y < 16; y += 1) {
    let x = 0
    while (x < 16) {
      const c = g[y][x]
      if (c === null || typeof c !== 'string') { x += 1; continue }
      let end = x + 1
      while (end < 16 && g[y][end] === c) end += 1
      rects.push({ x, y, w: end - x, h: 1, fill: c })
      x = end
    }
  }
  return { roleKey: key, primary, accent, rects, grid: g }
}

function pixelAvatarForNode(node) {
  const roleKey = avatarRoleFor(node)
  return makeAvatar(roleKey, `${node?.id || node?.name || ''}`)
}
    const pixelAvatarCache = new Map()
    function pixelAvatarForNodeCached(node) {
      const role = avatarRoleFor(node)
      const key = `${node?.id || node?.name || ''}|${role}|${node?.label || ''}`
      let avatar = pixelAvatarCache.get(key)
      if (!avatar) { avatar = makeAvatar(role, `${node?.id || node?.name || ''}`); pixelAvatarCache.set(key, avatar) }
      return avatar
    }

    const zh = {
      title: '协作视图',
      guideDesc: '实时查看主控、子代理、消息往来、结算通知与共享任务',
      subtitle: '多智能体协作 · 只读实时视图',
      live: '实时',
      idle: '待命',
      readonly: '只读 · 不写入会话',
      readonlyShort: '只读',
      loading: '正在读取协作数据…',
      'error.title': '暂时无法读取协作视图',
      retry: '重试',
      stale: '连接中断，正在显示上次的协作快照。',
      'stats.members': '成员',
      'map.membersRunning': '{n} 成员 · {running} 运行中',
      'stats.messages': '消息',
      'stats.settlements': '结算',
      'stats.tasks': '任务',
      'map.title': '协作关系',
      'map.aria': '协作视图，{n} 个可见成员',
      'map.panHint': '窄屏可左右滑动查看视图',
      'legend.message': '消息',
      'legend.settlement': '结算',
      'legend.task': '任务',
      'legend.delegation': '委派',
      'map.tasks': '共享任务',
      'map.tasksCount': '{n} 项',
      'filters.label': '过滤事件',
      'filter.all': '全部',
      'filter.message': '消息',
      'filter.settlement': '结算',
      'filter.task': '任务',
      'replay.label': '回放',
      'replay.play': '播放回放',
      'replay.pause': '暂停回放',
      'replay.back': '上一步',
      'replay.forward': '下一步',
      'replay.live': '回到实时',
      'replay.speed': '回放速度 {n} 倍',
      'replay.following': '正在跟随实时事件',
      'replay.position': '回放 {index} / {total}',
      'events.title': '事件流',
      'events.count': '显示 {shown} / {total}',
      'events.empty': '当前会话还没有协作事件',
      'events.emptyHint': '委派子代理、互发消息或创建共享任务后，这里会显示协作关系。',
      'events.emptyFilter': '该类别暂无事件',
      'events.atStart': '回放位于起点，点击播放或下一步开始。',
      'events.clipped': '仅载入最近 {n} 条协作活动，较早记录未进入回放。',
      'event.member': '委派',
      'event.message': '消息',
      'event.settlement': '结算',
      'event.task': '任务',
      'event.memberDefault': '新成员加入协作',
      'task.action.created': '创建了任务',
      'task.action.claimed': '认领了任务',
      'task.action.started': '开始处理',
      'task.action.completed': '完成了任务',
      'task.action.reopened': '重新打开任务',
      'task.action.released': '释放了任务',
      'task.action.reassigned': '重新分配任务',
      'task.action.edited': '编辑了任务',
      'task.action.dependencies': '调整了依赖',
      'task.action.status': '更新了状态',
      'task.action.updated': '更新了任务',
      'task.action.deleted': '删除了任务',
      'task.status.pending': '待处理',
      'task.status.in_progress': '进行中',
      'task.status.completed': '已完成',
      'task.status.deleted': '已删除',
      'role.lead': '主控',
      'role.agent': '子代理',
      'mode.lead': '主控',
      'mode.continuable': '可持续',
      'mode.one-shot': '一次性',
      'mode.external': '外部',
      'mode.unknown': '未知',
      'status.running': '运行中',
      'status.idle': '待命',
      'status.settled': '已结算',
      'status.error': '失败',
      'status.aborted': '已中止',
      'status.unavailable': '不可用',
      'stop.completed': '正常完成',
      'stop.error': '执行失败',
      'stop.aborted': '已中止',
      'stop.max-tokens': '达到输出上限',
      'stop.refusal': '拒绝执行',
      'detail.close': '关闭详情',
      'detail.node': '成员档案',
      'detail.thread': '往来记录',
      'detail.task': '共享任务',
      'detail.hint': '点击视图中的节点、连线或事件查看详情。',
      'detail.role': '角色',
      'detail.status': '状态',
      'detail.mode': '类型',
      'detail.label': '创建说明',
      'detail.parent': '上级',
      'detail.children': '直接下级',
      'detail.session': '会话 ID',
      'detail.created': '出现时间',
      'detail.ended': '结算原因',
      'detail.sent': '发出消息',
      'detail.received': '收到消息',
      'detail.settlements': '结算通知',
      'detail.owned': '负责的任务',
      'detail.readError': '读取提示',
      'detail.none': '无',
      'detail.taskId': '任务标识',
      'detail.revision': '版本',
      'detail.owner': '负责人',
      'detail.unowned': '未分配',
      'detail.blockedBy': '前置依赖',
      'detail.writeScopes': '写入范围',
      'detail.description': '任务说明',
      'detail.noDescription': '没有详细说明。',
      'detail.history': '变更记录',
      'detail.messagesCount': '共 {n} 条消息',
      'detail.settlementCount': '共 {n} 条结算通知',
      'detail.truncated': '内容较长，已截断显示。',
      'detail.messageEmpty': '（空消息）',
      'detail.time': '时间',
      'detail.from': '发送方',
      'detail.to': '接收方',
      'detail.result': '结算结果',
      'detail.workClass': '工种',
      'detail.action': '本次动作',
      'detail.messageBody': '消息正文',
      'detail.summary': '摘要',
      'detail.noticeBody': '通知正文',
      'detail.relatedMessages': '同往来其它消息',
      'detail.relatedSettlements': '同往来其它结算',
      'detail.contextCount': '共 {n} 条',
      'detail.current': '当前',
      'detail.noEntries': '无',
      'avatarRole.lead': '主控指挥',
      'avatarRole.explorer': '探索调研',
      'avatarRole.reviewer': '审查评审',
      'avatarRole.builder': '构建开发',
      'avatarRole.checker': '校验测试',
      'avatarRole.designer': '设计视觉',
      'avatarRole.writer': '文档写作',
      'avatarRole.external': '外部执行',
      'avatarRole.generic': '通用执行',
      'node.aria': '{name}，{status}',
      'edge.messageAria': '消息往来：{from} 到 {to}，{n} 条',
      'edge.settlementAria': '结算通知：{from} 到 {to}，{n} 条',
      'task.aria': '任务 {id}：{subject}，{status}',
      'warning.nodeReadFailed': '这个成员的会话日志暂时无法读取，视图保留了目录中已知的信息。',
      'warning.readFailed': '{name} 的会话日志暂时无法读取。',
      'error.forbidden': '只有当前会话所有者可以查看协作视图。',
      'error.session-not-found': '找不到当前会话，它可能已被删除或归档。',
      'error.session-unavailable': '当前会话的协作日志暂时无法读取。',
      'error.unavailable': '当前配置没有提供可用的会话历史读取服务。',
      'error.invalid-request': '会话标识无效，无法读取协作数据。',
      'error.read-failed': '读取协作数据时发生错误，请稍后重试。',
      'error.network': '无法连接到本地 DSH 服务，请稍后重试。',
    }

    const en = {
      title: 'Collaboration view',
      guideDesc: 'See the lead, subagents, messages, settlements, and shared tasks as they happen',
      subtitle: 'Multi-agent collaboration · read-only live view',
      live: 'Live',
      idle: 'Idle',
      readonly: 'Read-only · writes nothing to the session',
      readonlyShort: 'Read-only',
      loading: 'Reading collaboration data…',
      'error.title': 'Collaboration view is unavailable right now',
      retry: 'Retry',
      stale: 'Connection interrupted. Showing the last collaboration snapshot.',
      'stats.members': 'Members',
      'map.membersRunning': '{n} members · {running} running',
      'stats.messages': 'Messages',
      'stats.settlements': 'Settled',
      'stats.tasks': 'Tasks',
      'map.title': 'Collaboration map',
      'map.aria': 'Collaboration view, {n} visible members',
      'map.panHint': 'Scroll sideways to explore the view',
      'legend.message': 'Message',
      'legend.settlement': 'Settlement',
      'legend.task': 'Task',
      'legend.delegation': 'Delegation',
      'map.tasks': 'Shared tasks',
      'map.tasksCount': '{n} items',
      'filters.label': 'Filter events',
      'filter.all': 'All',
      'filter.message': 'Messages',
      'filter.settlement': 'Settlements',
      'filter.task': 'Tasks',
      'replay.label': 'Replay',
      'replay.play': 'Play replay',
      'replay.pause': 'Pause replay',
      'replay.back': 'Previous step',
      'replay.forward': 'Next step',
      'replay.live': 'Back to live',
      'replay.speed': 'Replay speed {n}×',
      'replay.following': 'Following live events',
      'replay.position': 'Replay {index} / {total}',
      'events.title': 'Event stream',
      'events.count': 'Showing {shown} / {total}',
      'events.empty': 'No collaboration events in this session yet',
      'events.emptyHint': 'Delegate a subagent, exchange messages, or create a shared task and the collaboration will appear here.',
      'events.emptyFilter': 'No events in this category',
      'events.atStart': 'Replay is at the beginning. Press play or next to start.',
      'events.clipped': 'Only the most recent {n} activity records were loaded; older records are outside playback.',
      'event.member': 'Delegated',
      'event.message': 'Message',
      'event.settlement': 'Settlement',
      'event.task': 'Task',
      'event.memberDefault': 'A new member joined the collaboration',
      'task.action.created': 'created a task',
      'task.action.claimed': 'claimed a task',
      'task.action.started': 'started work',
      'task.action.completed': 'completed a task',
      'task.action.reopened': 'reopened a task',
      'task.action.released': 'released a task',
      'task.action.reassigned': 'reassigned a task',
      'task.action.edited': 'edited a task',
      'task.action.dependencies': 'changed dependencies',
      'task.action.status': 'changed status',
      'task.action.updated': 'updated a task',
      'task.action.deleted': 'deleted a task',
      'task.status.pending': 'Pending',
      'task.status.in_progress': 'In progress',
      'task.status.completed': 'Completed',
      'task.status.deleted': 'Deleted',
      'role.lead': 'Lead',
      'role.agent': 'Subagent',
      'mode.lead': 'Lead',
      'mode.continuable': 'Continuable',
      'mode.one-shot': 'One-shot',
      'mode.external': 'External',
      'mode.unknown': 'Unknown',
      'status.running': 'Running',
      'status.idle': 'Idle',
      'status.settled': 'Settled',
      'status.error': 'Failed',
      'status.aborted': 'Aborted',
      'status.unavailable': 'Unavailable',
      'stop.completed': 'Completed normally',
      'stop.error': 'Execution failed',
      'stop.aborted': 'Aborted',
      'stop.max-tokens': 'Reached output limit',
      'stop.refusal': 'Declined the task',
      'detail.close': 'Close details',
      'detail.node': 'Member profile',
      'detail.thread': 'Conversation history',
      'detail.task': 'Shared task',
      'detail.hint': 'Click a node, line, or event in the view to inspect it.',
      'detail.role': 'Role',
      'detail.status': 'Status',
      'detail.mode': 'Mode',
      'detail.label': 'Creation label',
      'detail.parent': 'Reports to',
      'detail.children': 'Direct reports',
      'detail.session': 'Session ID',
      'detail.created': 'First seen',
      'detail.ended': 'Settlement reason',
      'detail.sent': 'Messages sent',
      'detail.received': 'Messages received',
      'detail.settlements': 'Settlement notices',
      'detail.owned': 'Tasks owned',
      'detail.readError': 'Read note',
      'detail.none': 'None',
      'detail.taskId': 'Task ID',
      'detail.revision': 'Revision',
      'detail.owner': 'Owner',
      'detail.unowned': 'Unassigned',
      'detail.blockedBy': 'Blocked by',
      'detail.writeScopes': 'Write scopes',
      'detail.description': 'Description',
      'detail.noDescription': 'No further description.',
      'detail.history': 'History',
      'detail.messagesCount': '{n} messages',
      'detail.settlementCount': '{n} settlement notices',
      'detail.truncated': 'The content is long and has been clipped.',
      'detail.messageEmpty': '(empty message)',
      'detail.time': 'Time',
      'detail.from': 'From',
      'detail.to': 'To',
      'detail.result': 'Result',
      'detail.workClass': 'Work class',
      'detail.action': 'Action',
      'detail.messageBody': 'Message',
      'detail.summary': 'Summary',
      'detail.noticeBody': 'Notice',
      'detail.relatedMessages': 'Other messages in this thread',
      'detail.relatedSettlements': 'Other settlements in this thread',
      'detail.contextCount': '{n} total',
      'detail.current': 'Current',
      'detail.noEntries': 'None',
      'avatarRole.lead': 'Orchestrator',
      'avatarRole.explorer': 'Research & exploration',
      'avatarRole.reviewer': 'Review & audit',
      'avatarRole.builder': 'Build & implementation',
      'avatarRole.checker': 'Verification & QA',
      'avatarRole.designer': 'Design & visual',
      'avatarRole.writer': 'Docs & writing',
      'avatarRole.external': 'External execution',
      'avatarRole.generic': 'General execution',
      'node.aria': '{name}, {status}',
      'edge.messageAria': 'Messages from {from} to {to}, {n} total',
      'edge.settlementAria': 'Settlement notices from {from} to {to}, {n} total',
      'task.aria': 'Task {id}: {subject}, {status}',
      'warning.nodeReadFailed': 'This member’s session log could not be read; the view is showing what its catalog already knows.',
      'warning.readFailed': 'The session log for {name} could not be read.',
      'error.forbidden': 'Only the session owner can open this collaboration view.',
      'error.session-not-found': 'This session could not be found. It may have been removed or archived.',
      'error.session-unavailable': 'The collaboration log for this session is not readable right now.',
      'error.unavailable': 'Session history is not available in this profile.',
      'error.invalid-request': 'The session identifier is invalid, so collaboration data cannot be read.',
      'error.read-failed': 'Collaboration data could not be read. Try again shortly.',
      'error.network': 'The local DSH service could not be reached. Try again shortly.',
    }

    const STYLES = `
.dsh-atlas{container-type:inline-size;container-name:dsh-atlas;box-sizing:border-box;height:100%;overflow:auto;color:var(--dsw-alias-label-primary);font:inherit;line-height:1.5}
.dsh-atlas *{box-sizing:border-box}
.dsh-atlas button,.dsh-atlas input{font:inherit;color:inherit}
.dsh-atlas button{cursor:pointer}
.dsh-atlas button:disabled{cursor:default;opacity:.45}
.dsh-atlas :is(button,input,[role=button]):focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-atlas-stack{display:flex;flex-direction:column;gap:10px;min-width:0;max-width:720px;margin:0 auto;padding:14px}
.dsh-atlas-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 2px 4px;min-width:0}
.dsh-atlas-heading{display:flex;align-items:center;gap:10px;min-width:0}
.dsh-atlas-emblem{display:grid;place-items:center;flex:none;width:34px;height:34px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary)}
.dsh-atlas-headcopy{min-width:0}
.dsh-atlas-titleline{display:flex;align-items:center;gap:8px;min-width:0}
.dsh-atlas-titleline h2{margin:0;font-size:1.08em;font-weight:650;letter-spacing:.01em;white-space:nowrap}
.dsh-atlas-subtitle{margin:1px 0 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:.82em}
.dsh-atlas-live{display:inline-flex;align-items:center;gap:5px;flex:none;padding:2px 7px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,transparent);border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,var(--dsw-alias-label-primary));font-size:.72em;font-weight:600;line-height:1.5}
.dsh-atlas-live[data-running=false]{border-color:var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
.dsh-atlas-live-dot{width:6px;height:6px;border-radius:50%;background:currentColor}
.dsh-atlas-live[data-running=true] .dsh-atlas-live-dot{animation:dsh-atlas-ping 2.2s ease-out infinite}
.dsh-atlas-readonly{flex:none;color:var(--dsw-alias-label-secondary);font-size:.72em;white-space:nowrap}
.dsh-atlas-message{padding:10px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:.88em}
.dsh-atlas-message[data-tone=error]{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 38%,var(--dsw-alias-border-l1));color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-message[data-tone=warn]{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 40%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 8%,var(--dsw-alias-bg-layer-1));color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-message strong{display:block;margin-bottom:6px;color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-atlas-retry{margin-top:8px;padding:5px 11px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-atlas-retry:hover{background:var(--dsw-alias-bg-overlay)}
.dsh-atlas-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.dsh-atlas-stat{position:relative;min-width:0;padding:8px 9px 7px 11px;overflow:hidden;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1)}
.dsh-atlas-stat:before{content:'';position:absolute;top:9px;bottom:9px;inset-inline-start:0;width:2px;border-radius:0 2px 2px 0;background:var(--stat-accent,var(--dsw-alias-brand-primary));opacity:.85}
.dsh-atlas-stat[data-kind=members]{--stat-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-stat[data-kind=messages]{--stat-accent:var(--dsw-alias-state-success-primary)}
.dsh-atlas-stat[data-kind=settlements]{--stat-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-stat[data-kind=tasks]{--stat-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-stat-value{display:block;font-size:1.42em;font-weight:650;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.dsh-atlas-stat-label{display:block;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:.76em}
.dsh-atlas-card{border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.dsh-atlas-controls{padding:9px 10px 8px;display:flex;flex-direction:column;gap:8px}
.dsh-atlas-filters{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dsh-atlas-section-label{flex:none;margin-inline-end:1px;color:var(--dsw-alias-label-secondary);font-size:.76em;font-weight:600;letter-spacing:.02em}
.dsh-atlas-filter{display:inline-flex;align-items:center;gap:5px;min-height:26px;padding:2px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:.8em;line-height:1.3;transition:background-color 120ms ease,border-color 120ms ease,color 120ms ease}
.dsh-atlas-filter:hover{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-atlas-filter[aria-pressed=true]{border-color:color-mix(in srgb,var(--filter-accent,var(--dsw-alias-brand-primary)) 50%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--filter-accent,var(--dsw-alias-brand-primary)) 13%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-atlas-filter[data-filter=message]{--filter-accent:var(--dsw-alias-state-success-primary)}
.dsh-atlas-filter[data-filter=settlement]{--filter-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-filter[data-filter=task]{--filter-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-filter-count{min-width:15px;padding:0 4px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:.82em;font-weight:500;line-height:1.45;text-align:center;font-variant-numeric:tabular-nums}
.dsh-atlas-filter[aria-pressed=true] .dsh-atlas-filter-count{background:color-mix(in srgb,var(--filter-accent,var(--dsw-alias-brand-primary)) 16%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary)}
.dsh-atlas-replay{display:flex;flex-direction:column;gap:6px}
.dsh-atlas-replay-row{display:flex;align-items:center;gap:5px;min-width:0}
.dsh-atlas-replay-buttons{display:flex;align-items:center;gap:4px;flex:none}
.dsh-atlas-iconbtn{display:inline-grid;place-items:center;width:27px;height:27px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);transition:background-color 120ms ease,border-color 120ms ease}
.dsh-atlas-iconbtn:hover:not(:disabled){border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2)}
.dsh-atlas-iconbtn[data-primary=true]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,var(--dsw-alias-bg-base));color:color-mix(in srgb,var(--dsw-alias-brand-primary) 82%,var(--dsw-alias-label-primary))}
.dsh-atlas-iconbtn[data-primary=true]:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,var(--dsw-alias-bg-base))}
.dsh-atlas-slider{grid-area:slider;flex:1;min-width:42px;height:24px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
.dsh-atlas-slider:disabled{cursor:default;opacity:.45}
.dsh-atlas-livebtn{grid-area:live;display:inline-flex;align-items:center;gap:4px;flex:none;height:27px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:.75em;white-space:nowrap}
.dsh-atlas-livebtn:hover:not(:disabled){border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.dsh-atlas-livebtn[data-live=true]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 32%,var(--dsw-alias-border-l1));color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,var(--dsw-alias-label-primary));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,var(--dsw-alias-bg-base))}
.dsh-atlas-speed{grid-area:speed;flex:none;min-width:35px;height:27px;padding:0 6px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:.75em;font-variant-numeric:tabular-nums}
.dsh-atlas-speed:hover{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-atlas-replay-status{display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary);font-size:.75em;font-variant-numeric:tabular-nums}
.dsh-atlas-replay-status span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-atlas-replay-status[data-replaying=true] span:first-child{color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary));font-weight:600}
.dsh-atlas-map{padding:0 0 7px;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent),transparent 64%),var(--dsw-alias-bg-layer-1)}
.dsh-atlas-map-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px 0}
.dsh-atlas-map-title{font-size:.78em;font-weight:650;letter-spacing:.035em;text-transform:uppercase;color:var(--dsw-alias-label-secondary)}
.dsh-atlas-pan-hint{display:none;align-items:center;gap:4px;color:var(--dsw-alias-label-secondary);font-size:.72em;white-space:nowrap}
.dsh-atlas-legend{display:flex;align-items:center;gap:9px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary);font-size:.72em}
.dsh-atlas-legend>span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.dsh-atlas-legend-swatch{display:inline-block;width:13px;height:2px;border-radius:2px;background:var(--swatch,var(--dsw-alias-border-l2))}
.dsh-atlas-legend-swatch.is-dashed{background:repeating-linear-gradient(90deg,var(--swatch) 0 4px,transparent 4px 6px)}
.dsh-atlas-legend-swatch.is-delegate{background:var(--dsw-alias-border-l2)}
.dsh-atlas-legend-swatch.is-message{--swatch:var(--dsw-alias-state-success-primary)}
.dsh-atlas-legend-swatch.is-settlement{--swatch:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-legend-swatch.is-task{--swatch:var(--dsw-alias-brand-primary)}
.dsh-atlas-mapwrap{position:relative;padding:0 4px;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
.dsh-atlas-svg{display:block;width:100%;min-width:500px;height:auto;max-width:720px;margin:0 auto;overflow:visible;user-select:none;-webkit-user-select:none}
.dsh-atlas-orbit{fill:none;stroke:var(--dsw-alias-border-l1);stroke-width:1;stroke-dasharray:2 9;opacity:.62}
.dsh-atlas-edge{fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:stroke;cursor:pointer;transition:opacity 120ms ease,stroke-width 120ms ease}
.dsh-atlas-edge-hit{fill:none;stroke:transparent;stroke-width:32;stroke-linecap:round;stroke-linejoin:round;pointer-events:stroke;cursor:pointer}
.dsh-atlas-edge.is-delegation{stroke:var(--dsw-alias-border-l2);stroke-width:1.35;opacity:.72;pointer-events:none}
.dsh-atlas-edge.is-message{stroke:var(--dsw-alias-state-success-primary);stroke-width:2.2;opacity:.76}
.dsh-atlas-edge.is-settlement{stroke:var(--dsw-alias-state-warn-primary);stroke-width:2.2;stroke-dasharray:7 5;opacity:.88}
.dsh-atlas-edge.is-message:hover,.dsh-atlas-edge.is-settlement:hover,.dsh-atlas-edge.is-selected{opacity:1;stroke-width:3.4}
.dsh-atlas-edge.is-task-owner{stroke:var(--dsw-alias-brand-primary);stroke-width:1.45;stroke-dasharray:3 5;opacity:.48;pointer-events:none}
.dsh-atlas-edge.is-task-owner.is-unassigned{stroke:var(--dsw-alias-label-secondary);opacity:.3}
.dsh-atlas-edge.is-task-dep{stroke:var(--dsw-alias-state-warn-primary);stroke-width:1.5;stroke-dasharray:2 5;opacity:.58;pointer-events:none}
.dsh-atlas-edge.is-focus{opacity:1;stroke-width:3}
.dsh-atlas-arrow-message{fill:var(--dsw-alias-state-success-primary)}
.dsh-atlas-arrow-settlement{fill:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-arrow-task{fill:var(--dsw-alias-brand-primary)}
.dsh-atlas-arrow-dep{fill:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-edge-count{pointer-events:none}
.dsh-atlas-edge-count rect{fill:var(--dsw-alias-bg-layer-1);stroke-width:1.3}
.dsh-atlas-edge-count text{font-size:13px;font-weight:650;text-anchor:middle;dominant-baseline:central;font-variant-numeric:tabular-nums}
.dsh-atlas-edge-count.is-message rect{stroke:var(--dsw-alias-state-success-primary)}
.dsh-atlas-edge-count.is-message text{fill:color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-edge-count.is-settlement rect{stroke:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-edge-count.is-settlement text{fill:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-node{cursor:pointer;outline:none}
.dsh-atlas-node .node-core{fill:var(--dsw-alias-bg-layer-1);stroke:var(--dsw-alias-label-secondary);stroke-width:2.2;transition:stroke 140ms ease,fill 140ms ease}
.dsh-atlas-node .node-glyph{color:var(--dsw-alias-label-secondary);pointer-events:none}
.dsh-atlas-node .node-halo{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:2.2;opacity:0;transition:opacity 140ms ease}
.dsh-atlas-node .node-pulse{fill:none;stroke:var(--dsw-alias-state-success-primary);stroke-width:1.7;opacity:0;transform-box:fill-box;transform-origin:center}
.dsh-atlas-node .node-dot{fill:var(--dsw-alias-state-idle-primary);stroke:var(--dsw-alias-bg-layer-1);stroke-width:2}
.dsh-atlas-node .node-label{font-size:20.5px;font-weight:550;text-anchor:middle;fill:var(--dsw-alias-label-secondary);paint-order:stroke;stroke:var(--dsw-alias-bg-layer-1);stroke-width:4.5px;stroke-linejoin:round;pointer-events:none;user-select:none}
.dsh-atlas-node[data-role=lead] .node-core{stroke:var(--dsw-alias-brand-primary);stroke-width:2.8;fill:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,var(--dsw-alias-bg-layer-1))}
.dsh-atlas-node[data-role=lead] .node-glyph{color:color-mix(in srgb,var(--dsw-alias-brand-primary) 62%,var(--dsw-alias-label-primary))}
.dsh-atlas-node[data-role=lead] .node-label{fill:var(--dsw-alias-label-primary);font-weight:650;font-size:21.5px}
.dsh-atlas-node[data-status=running] .node-core{stroke:var(--dsw-alias-state-success-primary)}
.dsh-atlas-node[data-status=running] .node-glyph{color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-node[data-status=running] .node-dot{fill:var(--dsw-alias-state-success-primary)}
.dsh-atlas-node[data-status=running] .node-pulse{animation:dsh-atlas-node-pulse 2.2s ease-out infinite}
.dsh-atlas-node[data-status=settled] .node-core{stroke:var(--dsw-alias-brand-primary)}
.dsh-atlas-node[data-status=settled] .node-glyph{color:color-mix(in srgb,var(--dsw-alias-brand-primary) 62%,var(--dsw-alias-label-primary))}
.dsh-atlas-node[data-status=settled] .node-dot{fill:var(--dsw-alias-brand-primary)}
.dsh-atlas-node[data-status=error] .node-core{stroke:var(--dsw-alias-state-error-primary)}
.dsh-atlas-node[data-status=error] .node-glyph{color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-node[data-status=error] .node-dot{fill:var(--dsw-alias-state-error-primary)}
.dsh-atlas-node[data-status=aborted] .node-core{stroke:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-node[data-status=aborted] .node-glyph{color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-node[data-status=aborted] .node-dot{fill:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-node[data-status=unavailable] .node-core{stroke:var(--dsw-alias-label-secondary);stroke-dasharray:4 3}
.dsh-atlas-node[data-status=unavailable] .node-glyph{color:var(--dsw-alias-label-secondary)}
.dsh-atlas-node[data-mode=external]:not([data-role=lead]) .node-core{fill:var(--dsw-alias-bg-layer-2);stroke-dasharray:6 3}
.dsh-atlas-node:hover .node-core{fill:var(--dsw-alias-bg-layer-2)}
.dsh-atlas-node:hover .node-halo,.dsh-atlas-node.is-selected .node-halo,.dsh-atlas-node:focus-visible .node-halo{opacity:.55}
.dsh-atlas-node.is-selected .node-halo{opacity:1;stroke-width:2.6}
.dsh-atlas-task{cursor:pointer;outline:none}
.dsh-atlas-task .task-pill{fill:var(--dsw-alias-bg-layer-1);stroke:var(--dsw-alias-border-l2);stroke-width:1.35;transition:stroke 140ms ease,fill 140ms ease}
.dsh-atlas-task .task-halo{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:2;opacity:0}
.dsh-atlas-task .task-dot{fill:var(--dsw-alias-state-idle-primary)}
.dsh-atlas-task .task-id{fill:var(--dsw-alias-label-secondary);font-size:15.5px;font-weight:600;letter-spacing:.02em}
.dsh-atlas-task .task-status{fill:var(--dsw-alias-label-secondary);font-size:15px;text-anchor:end}
.dsh-atlas-task .task-title{fill:var(--dsw-alias-label-primary);font-size:19.5px;font-weight:550}
.dsh-atlas-task[data-status=in_progress] .task-pill{stroke:var(--dsw-alias-brand-primary);stroke-width:1.8;fill:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-layer-1))}
.dsh-atlas-task[data-status=in_progress] .task-dot{fill:var(--dsw-alias-brand-primary)}
.dsh-atlas-task[data-status=completed] .task-pill{stroke:color-mix(in srgb,var(--dsw-alias-state-success-primary) 66%,var(--dsw-alias-border-l1))}
.dsh-atlas-task[data-status=completed] .task-dot{fill:var(--dsw-alias-state-success-primary)}
.dsh-atlas-task[data-blocked=true] .task-dot{fill:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-task[data-blocked=true] .task-pill{stroke-dasharray:5 3}
.dsh-atlas-task:hover .task-pill{fill:var(--dsw-alias-bg-layer-2)}
.dsh-atlas-task:hover .task-halo,.dsh-atlas-task.is-selected .task-halo,.dsh-atlas-task:focus-visible .task-halo{opacity:.5}
.dsh-atlas-task.is-selected .task-halo{opacity:1;stroke-width:2.5}
.dsh-atlas-task-heading{fill:var(--dsw-alias-label-secondary);font-size:16px;font-weight:650;letter-spacing:.09em}
.dsh-atlas-detail{overflow:hidden;animation:dsh-atlas-enter 150ms ease-out}
.dsh-atlas-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:10px 12px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,var(--dsw-alias-bg-layer-1))}
.dsh-atlas-detail-headcopy{min-width:0}
.dsh-atlas-detail-kicker{display:block;margin-bottom:1px;color:var(--dsw-alias-label-secondary);font-size:.72em;font-weight:600;letter-spacing:.045em;text-transform:uppercase}
.dsh-atlas-detail-title{margin:0;overflow-wrap:anywhere;font-size:.98em;font-weight:650;line-height:1.4}
.dsh-atlas-detail-title:focus{outline:none}
.dsh-atlas-close{display:grid;place-items:center;flex:none;width:25px;height:25px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary)}
.dsh-atlas-close:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-atlas-detail-body{padding:10px 12px 11px;display:flex;flex-direction:column;gap:9px;min-width:0}
.dsh-atlas-detail-direction{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:.9em;font-weight:600}
.dsh-atlas-direction-arrow{color:var(--dsw-alias-state-success-primary);font-weight:700}
.dsh-atlas-detail-direction[data-kind=settlement] .dsh-atlas-direction-arrow{color:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-facts{display:grid;grid-template-columns:minmax(72px,auto) minmax(0,1fr);gap:0;margin:0;font-size:.82em}
.dsh-atlas-facts dt,.dsh-atlas-facts dd{margin:0;padding:5px 0;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0}
.dsh-atlas-facts dt{padding-inline-end:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dsh-atlas-facts dd{overflow-wrap:anywhere}
.dsh-atlas-facts dt:nth-last-of-type(1),.dsh-atlas-facts dd:last-of-type{border-bottom:0}
.dsh-atlas-code{display:inline-block;max-width:100%;padding:1px 5px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.9em;overflow-wrap:anywhere}
.dsh-atlas-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:.88em;line-height:1.55;white-space:nowrap}
.dsh-atlas-chip:before{content:'';width:5px;height:5px;border-radius:50%;background:var(--chip-accent,var(--dsw-alias-label-secondary))}
.dsh-atlas-chip[data-tone=brand]{--chip-accent:var(--dsw-alias-brand-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 32%,var(--dsw-alias-border-l1));color:var(--dsw-alias-label-primary)}
.dsh-atlas-chip[data-tone=success]{--chip-accent:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,var(--dsw-alias-border-l1));color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-chip[data-tone=warn]{--chip-accent:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 35%,var(--dsw-alias-border-l1));color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-chip[data-tone=error]{--chip-accent:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 35%,var(--dsw-alias-border-l1));color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-tags{display:flex;flex-wrap:wrap;gap:5px}
.dsh-atlas-prose{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:.84em;line-height:1.58;color:var(--dsw-alias-label-primary)}
.dsh-atlas-readerror{padding:6px 8px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 9%,transparent);color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary));font-size:.78em;overflow-wrap:anywhere}
.dsh-atlas-thread{display:flex;flex-direction:column;gap:7px;max-height:290px;overflow:auto;padding-inline-end:2px}
.dsh-atlas-thread-item{padding:7px 9px;border-inline-start:2px solid var(--thread-accent,var(--dsw-alias-state-success-primary));border-radius:0 8px 8px 0;background:var(--dsw-alias-bg-layer-2);min-width:0}
.dsh-atlas-thread-item[data-kind=settlement]{--thread-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-thread-item.is-source-event{background:color-mix(in srgb,var(--thread-accent,var(--dsw-alias-state-success-primary)) 10%,var(--dsw-alias-bg-layer-2));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--thread-accent,var(--dsw-alias-state-success-primary)) 36%,transparent)}
.dsh-atlas-thread-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:3px;color:var(--dsw-alias-label-secondary);font-size:.72em;font-variant-numeric:tabular-nums}
.dsh-atlas-thread-summary{font-size:.82em;font-weight:600;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dsh-atlas-thread-text{margin:4px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:.82em;line-height:1.55;color:var(--dsw-alias-label-primary)}
.dsh-atlas-history{list-style:none;display:flex;flex-direction:column;gap:0;margin:0;padding:0}
.dsh-atlas-history li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:baseline;padding:5px 0;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:.8em}
.dsh-atlas-history li:last-child{border-bottom:0}
.dsh-atlas-history time{color:var(--dsw-alias-label-secondary);font-size:.9em;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas-empty-detail{display:flex;align-items:center;gap:8px;padding:9px 11px;border:1px dashed var(--dsw-alias-border-l2);border-radius:11px;color:var(--dsw-alias-label-secondary);font-size:.8em}
.dsh-atlas-events{display:flex;flex-direction:column;min-height:0}
.dsh-atlas-events-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px 8px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-atlas-events-title{display:flex;align-items:center;gap:6px;font-size:.84em;font-weight:650}
.dsh-atlas-events-count{color:var(--dsw-alias-label-secondary);font-size:.74em;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas-eventlist{display:flex;flex-direction:column;max-height:370px;overflow:auto}
.dsh-atlas-event{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:7px;align-items:start;width:100%;padding:8px 10px 8px 9px;border:0;border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:0;background:transparent;color:var(--dsw-alias-label-primary);text-align:start;transition:background-color 120ms ease}
.dsh-atlas-event:last-child{border-bottom:0}
.dsh-atlas-event:hover{background:var(--dsw-alias-bg-layer-2)}
.dsh-atlas-event[aria-pressed=true]{background:color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 9%,var(--dsw-alias-bg-layer-1))}
.dsh-atlas-event[data-kind=member]{--event-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-event[data-kind=message]{--event-accent:var(--dsw-alias-state-success-primary)}
.dsh-atlas-event[data-kind=settlement]{--event-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-event[data-kind=task]{--event-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-event-icon{display:grid;place-items:center;width:24px;height:24px;margin-top:1px;border-radius:8px;background:color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 12%,transparent);color:color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-event-copy{min-width:0}
.dsh-atlas-event-line{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap}
.dsh-atlas-event-kind{flex:none;color:color-mix(in srgb,var(--event-accent,var(--dsw-alias-label-secondary)) 58%,var(--dsw-alias-label-primary));font-size:.72em;font-weight:650;letter-spacing:.02em}
.dsh-atlas-event-title{min-width:0;font-size:.82em;font-weight:600;overflow-wrap:anywhere}
.dsh-atlas-event-preview{margin-top:2px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;color:var(--dsw-alias-label-secondary);font-size:.78em;line-height:1.48;overflow-wrap:anywhere}
.dsh-atlas-event time{padding-top:2px;color:var(--dsw-alias-label-secondary);font-size:.7em;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas-event-empty{padding:18px 16px 20px;text-align:center}
.dsh-atlas-event-empty strong{display:block;margin-bottom:4px;font-size:.86em;font-weight:600}
.dsh-atlas-event-empty span{display:block;max-width:360px;margin:0 auto;color:var(--dsw-alias-label-secondary);font-size:.78em;line-height:1.55}
.dsh-atlas-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:0 3px 2px;color:var(--dsw-alias-label-secondary);font-size:.72em}
.dsh-atlas-footer-warning{color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-title-icon{flex:none}
/* ───── Luminous flow upgrade: glass surfaces, lit nodes, traveling pulses ───── */
.dsh-atlas{background:radial-gradient(900px 420px at 8% -10%,color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,transparent),transparent 64%),radial-gradient(760px 380px at 104% 0%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,transparent),transparent 66%),var(--dsw-alias-bg-base)}
.dsh-atlas-stack{gap:12px;padding:16px}
.dsh-atlas-header{padding:2px 2px 6px}
.dsh-atlas-emblem{position:relative;width:38px;height:38px;border-radius:13px;overflow:hidden;border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,var(--dsw-alias-border-l1));background:radial-gradient(circle at 30% 24%,color-mix(in srgb,var(--dsw-alias-brand-primary) 32%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 72%);box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 18%,transparent),0 10px 24px -12px color-mix(in srgb,var(--dsw-alias-brand-primary) 70%,transparent)}
.dsh-atlas-emblem::before{content:'';position:absolute;inset:-45%;background:conic-gradient(from 0deg,transparent 0deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 68%,transparent) 74deg,transparent 152deg);animation:dsh-atlas-emblem-spin 7s linear infinite;opacity:.6;pointer-events:none}
.dsh-atlas-emblem svg{position:relative;z-index:1;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--dsw-alias-brand-primary) 78%,transparent))}
.dsh-atlas-titleline h2{font-size:1.16em;font-weight:700;letter-spacing:.01em}
.dsh-atlas-live[data-running=true]{background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-state-success-primary) 19%,transparent),color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,transparent));box-shadow:0 0 14px -4px color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,transparent);animation:dsh-atlas-live-glow 2.4s ease-in-out infinite}
.dsh-atlas-stats{gap:8px}
.dsh-atlas-stat{border-radius:13px;border-color:color-mix(in srgb,var(--stat-accent) 18%,var(--dsw-alias-border-l1));background:linear-gradient(152deg,color-mix(in srgb,var(--stat-accent) 10%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 68%);box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 10%,transparent),0 10px 22px -20px color-mix(in srgb,var(--stat-accent) 60%,transparent);transition:transform 180ms ease,box-shadow 180ms ease,border-color 180ms ease}
.dsh-atlas-stat:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--stat-accent) 38%,var(--dsw-alias-border-l1));box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 12%,transparent),0 12px 24px -16px color-mix(in srgb,var(--stat-accent) 45%,transparent)}
.dsh-atlas-stat::after{content:'';position:absolute;top:8px;right:8px;width:5px;height:5px;border-radius:50%;background:var(--stat-accent);box-shadow:0 0 8px 1px color-mix(in srgb,var(--stat-accent) 70%,transparent);opacity:.8}
.dsh-atlas-stat-value{letter-spacing:-.03em}
.dsh-atlas-card{border-radius:16px;border-color:color-mix(in srgb,var(--dsw-alias-border-l1) 82%,var(--dsw-alias-brand-primary) 5%);background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-bg-layer-1) 94%,var(--dsw-alias-brand-primary) 6%),var(--dsw-alias-bg-layer-1) 150px);box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 7%,transparent),0 18px 36px -30px rgba(0,0,0,.5)}
.dsh-atlas-controls{gap:9px;padding:10px 11px}
.dsh-atlas-filter{transition:background-color 140ms ease,border-color 140ms ease,color 140ms ease,box-shadow 140ms ease,transform 140ms ease}
.dsh-atlas-filter:hover{transform:translateY(-1px)}
.dsh-atlas-filter[aria-pressed=true]{box-shadow:0 0 14px -6px color-mix(in srgb,var(--filter-accent,var(--dsw-alias-brand-primary)) 70%,transparent)}
.dsh-atlas-iconbtn[data-primary=true]{background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,var(--dsw-alias-bg-base)),color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-base)));box-shadow:0 6px 16px -10px color-mix(in srgb,var(--dsw-alias-brand-primary) 78%,transparent)}
.dsh-atlas-map{position:relative;background:radial-gradient(ellipse 85% 65% at 50% 20%,color-mix(in srgb,var(--dsw-alias-brand-primary) 17%,transparent),transparent 62%),radial-gradient(ellipse 70% 50% at 50% 92%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent),transparent 65%),linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-bg-layer-1) 96%,var(--dsw-alias-brand-primary) 4%),var(--dsw-alias-bg-layer-1))}
.dsh-atlas-map::before{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.5;background-repeat:no-repeat;background-image:radial-gradient(circle at 9% 17%,color-mix(in srgb,var(--dsw-alias-label-primary) 55%,transparent) 0 1px,transparent 1.7px),radial-gradient(circle at 21% 34%,color-mix(in srgb,var(--dsw-alias-brand-primary) 75%,transparent) 0 1.1px,transparent 2px),radial-gradient(circle at 78% 12%,color-mix(in srgb,var(--dsw-alias-label-primary) 48%,transparent) 0 1px,transparent 1.6px),radial-gradient(circle at 91% 31%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 68%,transparent) 0 1px,transparent 1.8px),radial-gradient(circle at 13% 72%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,transparent) 0 1px,transparent 1.7px),radial-gradient(circle at 86% 76%,color-mix(in srgb,var(--dsw-alias-brand-primary) 68%,transparent) 0 1px,transparent 1.8px),radial-gradient(circle at 46% 9%,color-mix(in srgb,var(--dsw-alias-label-primary) 42%,transparent) 0 1px,transparent 1.5px);animation:dsh-atlas-twinkle 5.5s ease-in-out infinite alternate}
.dsh-atlas-map>*{position:relative;z-index:1}
.dsh-atlas-map-head{padding:12px 14px 0}
.dsh-atlas-map-title{display:inline-flex;align-items:center;gap:7px;letter-spacing:.09em;color:color-mix(in srgb,var(--dsw-alias-label-secondary) 82%,var(--dsw-alias-brand-primary))}
.dsh-atlas-map-title::before{content:'';width:6px;height:6px;border-radius:1.5px;background:var(--dsw-alias-brand-primary);box-shadow:0 0 8px 1px color-mix(in srgb,var(--dsw-alias-brand-primary) 70%,transparent)}
.dsh-atlas-legend-swatch{border-radius:1.5px}
.dsh-atlas-legend-swatch.is-message{box-shadow:0 0 6px color-mix(in srgb,var(--dsw-alias-state-success-primary) 65%,transparent)}
.dsh-atlas-legend-swatch.is-settlement{box-shadow:0 0 6px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 65%,transparent)}
.dsh-atlas-legend-swatch.is-task{box-shadow:0 0 6px color-mix(in srgb,var(--dsw-alias-brand-primary) 65%,transparent)}
.dsh-atlas-orbit{stroke-dasharray:2 10;opacity:.5}
.dsh-atlas-edge.is-delegation{stroke:color-mix(in srgb,var(--dsw-alias-border-l2) 72%,transparent);stroke-width:1.25;stroke-dasharray:2 6;opacity:.6}
.dsh-atlas-edge.is-message{stroke-width:2.1;opacity:.66}
.dsh-atlas-edge.is-settlement{stroke-width:2;stroke-dasharray:8 6;opacity:.72}
.dsh-atlas-edge.is-message.is-selected,.dsh-atlas-edge.is-settlement.is-selected{filter:drop-shadow(0 0 6px color-mix(in srgb,currentColor 40%,transparent));opacity:1}
/* Traveling sheen along live flow arcs (two stacked dashes give a bright head and a fading tail). */
.dsh-atlas-edge-flow{fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;opacity:0;stroke-dashoffset:0}
.dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow{opacity:1;animation:dsh-atlas-flow-dash 2.6s linear infinite}
.dsh-atlas-edge-flow.is-message{stroke:var(--dsw-alias-state-success-primary);stroke-width:2.7;stroke-dasharray:10 150;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 85%,transparent)) drop-shadow(0 0 8px color-mix(in srgb,var(--dsw-alias-state-success-primary) 48%,transparent))}
.dsh-atlas-edge-flow.is-settlement{stroke:var(--dsw-alias-state-warn-primary);stroke-width:2.5;stroke-dasharray:8 152;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 85%,transparent)) drop-shadow(0 0 8px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 48%,transparent))}
.dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow.is-settlement{animation-duration:3.3s}
.dsh-atlas-edge-flow.is-task{stroke:var(--dsw-alias-brand-primary);stroke-width:2.1;stroke-dasharray:6 154;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 85%,transparent)) drop-shadow(0 0 8px color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,transparent))}
.dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow.is-task{animation-duration:3.7s}
/* Comets: light packets that travel once per new event. */
.dsh-atlas-comet{pointer-events:none;opacity:0;animation:dsh-atlas-comet-fade 1900ms cubic-bezier(.2,.65,.3,1) both}
.dsh-atlas-comet.is-message{color:var(--dsw-alias-state-success-primary)}
.dsh-atlas-comet.is-settlement{color:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-comet.is-task,.dsh-atlas-comet.is-member{color:var(--dsw-alias-brand-primary)}
.dsh-atlas-comet .comet-aura{fill:currentColor;opacity:.62;filter:blur(2.5px)}
.dsh-atlas-comet .comet-core{fill:color-mix(in srgb,currentColor 45%,#fff);filter:drop-shadow(0 0 3px currentColor) drop-shadow(0 0 7px currentColor)}
/* Ripples: source bloom, then the receiver blooms when the packet arrives. */
.dsh-atlas-ripple{fill:none;stroke-width:2.4;opacity:0;pointer-events:none;transform-box:fill-box;transform-origin:center;animation:dsh-atlas-ripple 1450ms cubic-bezier(.18,.62,.32,1) both}
.dsh-atlas-ripple.is-message{stroke:var(--dsw-alias-state-success-primary);filter:drop-shadow(0 0 5px color-mix(in srgb,var(--dsw-alias-state-success-primary) 72%,transparent))}
.dsh-atlas-ripple.is-settlement{stroke:var(--dsw-alias-state-warn-primary);filter:drop-shadow(0 0 5px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 72%,transparent))}
.dsh-atlas-ripple.is-task,.dsh-atlas-ripple.is-member{stroke:var(--dsw-alias-brand-primary);filter:drop-shadow(0 0 5px color-mix(in srgb,var(--dsw-alias-brand-primary) 72%,transparent))}
.dsh-atlas-task-ripple{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:2.2;opacity:0;pointer-events:none;transform-box:fill-box;transform-origin:center;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--dsw-alias-brand-primary) 72%,transparent));animation:dsh-atlas-task-ripple 1350ms cubic-bezier(.18,.62,.32,1) both}
.dsh-atlas-task.is-pulsing .task-pill{animation:dsh-atlas-task-burst 1400ms ease-out backwards;animation-delay:var(--pulse-delay,0ms)}
/* Lit nodes: soft aura, brighter core, orbiting dashed ring and twin breathing pulses. */
.dsh-atlas-node{--node-accent:var(--dsw-alias-label-secondary)}
.dsh-atlas-node[data-status=running]{--node-accent:var(--dsw-alias-state-success-primary)}
.dsh-atlas-node[data-status=settled]{--node-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-node[data-status=error]{--node-accent:var(--dsw-alias-state-error-primary)}
.dsh-atlas-node[data-status=aborted]{--node-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas-node[data-role=lead]{--node-accent:var(--dsw-alias-brand-primary)}
.dsh-atlas-node[data-status] .node-core{stroke:var(--node-accent);stroke-width:2.3;fill:color-mix(in srgb,var(--node-accent) 11%,var(--dsw-alias-bg-layer-1));filter:drop-shadow(0 0 6px color-mix(in srgb,var(--node-accent) 42%,transparent));transition:stroke 180ms ease,fill 180ms ease,filter 180ms ease}
.dsh-atlas-node[data-role=lead] .node-core{stroke-width:2.8;fill:color-mix(in srgb,var(--node-accent) 17%,var(--dsw-alias-bg-layer-1));filter:drop-shadow(0 0 10px color-mix(in srgb,var(--node-accent) 58%,transparent))}
.dsh-atlas-node[data-status] .node-glyph{color:color-mix(in srgb,var(--node-accent) 62%,var(--dsw-alias-label-primary))}
.dsh-atlas-node[data-status=unavailable] .node-core{stroke-dasharray:4 3;filter:none;fill:var(--dsw-alias-bg-layer-1)}
.dsh-atlas-node[data-mode=external]:not([data-role=lead]) .node-core{fill:var(--dsw-alias-bg-layer-2);stroke-dasharray:6 3}
.dsh-atlas-node .node-aura{fill:var(--node-accent);opacity:.18;pointer-events:none;filter:blur(7px);transition:opacity 180ms ease}
.dsh-atlas-node[data-status=running] .node-aura{opacity:.3}
.dsh-atlas-node:hover .node-aura,.dsh-atlas-node.is-selected .node-aura{opacity:.36}
.dsh-atlas-node .node-orbit{fill:none;stroke:var(--node-accent);stroke-width:1.4;stroke-dasharray:4 8;opacity:.72;transform-box:fill-box;transform-origin:center;animation:dsh-atlas-orbit-spin 8s linear infinite;pointer-events:none}
.dsh-atlas-node .node-pulse{stroke:var(--node-accent);stroke-width:1.6}
.dsh-atlas-node .node-pulse.is-delayed{animation-delay:1.1s}
.dsh-atlas-node .node-halo{stroke:var(--node-accent)}
.dsh-atlas-node .node-label{fill:color-mix(in srgb,var(--dsw-alias-label-primary) 72%,var(--dsw-alias-label-secondary));font-weight:600}
.dsh-atlas-node[data-role=lead] .node-label{fill:var(--dsw-alias-label-primary);font-weight:700}
.dsh-atlas-node .node-dot{fill:var(--node-accent);stroke:var(--dsw-alias-bg-layer-1);stroke-width:2}
.dsh-atlas-task[data-status] .task-pill{stroke-width:1.45;filter:drop-shadow(0 4px 10px rgba(0,0,0,.16));transition:filter 180ms ease,stroke 180ms ease,fill 180ms ease}
.dsh-atlas-task[data-status=in_progress] .task-pill{stroke:var(--dsw-alias-brand-primary);fill:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1));filter:drop-shadow(0 0 6px color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,transparent))}
.dsh-atlas-task[data-status=completed] .task-pill{fill:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,var(--dsw-alias-bg-layer-1));stroke:color-mix(in srgb,var(--dsw-alias-state-success-primary) 62%,var(--dsw-alias-border-l1))}
.dsh-atlas-task[data-status=in_progress] .task-id{fill:color-mix(in srgb,var(--dsw-alias-brand-primary) 72%,var(--dsw-alias-label-primary))}
.dsh-atlas-task[data-status=completed] .task-id{fill:color-mix(in srgb,var(--dsw-alias-state-success-primary) 58%,var(--dsw-alias-label-primary))}
.dsh-atlas-task .task-title{font-weight:600}
.dsh-atlas-task-heading{fill:color-mix(in srgb,var(--dsw-alias-label-secondary) 82%,var(--dsw-alias-brand-primary));letter-spacing:.12em}
/* Fresh event rows flash once in their accent colour. */
.dsh-atlas-event{position:relative;transition:background-color 150ms ease}
.dsh-atlas-event:hover{background:color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 7%,var(--dsw-alias-bg-layer-2))}
.dsh-atlas-event-icon{transition:transform 150ms ease,box-shadow 150ms ease}
.dsh-atlas-event:hover .dsh-atlas-event-icon{transform:scale(1.06)}
.dsh-atlas-event.is-fresh{animation:dsh-atlas-event-fresh 3000ms cubic-bezier(.2,.7,.3,1) both;z-index:1}
.dsh-atlas-event.is-fresh .dsh-atlas-event-icon{animation:dsh-atlas-icon-pop 900ms ease-out both}
.dsh-atlas-detail{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,var(--dsw-alias-border-l1));box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 7%,transparent),0 16px 34px -26px color-mix(in srgb,var(--dsw-alias-brand-primary) 50%,transparent)}
@keyframes dsh-atlas-emblem-spin{to{transform:rotate(360deg)}}
@keyframes dsh-atlas-live-glow{0%,100%{box-shadow:0 0 10px -4px color-mix(in srgb,var(--dsw-alias-state-success-primary) 48%,transparent)}50%{box-shadow:0 0 18px -2px color-mix(in srgb,var(--dsw-alias-state-success-primary) 66%,transparent)}}
@keyframes dsh-atlas-twinkle{from{opacity:.32}to{opacity:.68}}
@keyframes dsh-atlas-flow-dash{from{stroke-dashoffset:0}to{stroke-dashoffset:-160}}
@keyframes dsh-atlas-comet-fade{0%{opacity:0}10%{opacity:1}72%{opacity:.95}100%{opacity:0}}
@keyframes dsh-atlas-ripple{0%{opacity:.95;transform:scale(.55);stroke-width:3}55%{opacity:.55}100%{opacity:0;transform:scale(1.85);stroke-width:1}}
@keyframes dsh-atlas-orbit-spin{to{transform:rotate(360deg)}}
@keyframes dsh-atlas-task-ripple{0%{opacity:.9;transform:scale(.96)}100%{opacity:0;transform:scale(1.12)}}
@keyframes dsh-atlas-task-burst{0%{filter:drop-shadow(0 0 0 transparent)}28%{filter:drop-shadow(0 0 8px color-mix(in srgb,var(--dsw-alias-brand-primary) 85%,transparent)) drop-shadow(0 0 16px color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,transparent))}100%{filter:drop-shadow(0 0 0 transparent)}}
@keyframes dsh-atlas-event-fresh{0%{background:color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 24%,var(--dsw-alias-bg-layer-1));box-shadow:inset 2px 0 0 var(--event-accent,var(--dsw-alias-brand-primary)),inset 0 0 24px color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 18%,transparent)}60%{background:color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 9%,transparent);box-shadow:inset 2px 0 0 color-mix(in srgb,var(--event-accent,var(--dsw-alias-brand-primary)) 70%,transparent)}100%{background:transparent;box-shadow:inset 2px 0 0 transparent}}
@keyframes dsh-atlas-icon-pop{0%{transform:scale(.72);opacity:.5}48%{transform:scale(1.16);opacity:1}100%{transform:scale(1);opacity:1}}
/* ── Neural-network pixel avatars: replace circular dots with character tiles ── */
.dsh-atlas-node.pixel-node{--node-color:var(--dsw-alias-brand-primary);outline:none}
.pixel-node .node-aura{fill:var(--node-color);opacity:.18;filter:blur(10px);transition:opacity 240ms ease}
.pixel-node[data-status=running] .node-aura{opacity:.32;animation:dsh-atlas-aura-breathe 2.8s ease-in-out infinite}
.pixel-node:hover .node-aura,.pixel-node.is-selected .node-aura{opacity:.46}
.pixel-node .node-frame-bg{fill:color-mix(in srgb,var(--node-color) 12%,var(--dsw-alias-bg-layer-1));stroke:none}
.pixel-node .node-frame{fill:none;stroke:color-mix(in srgb,var(--node-color) 60%,var(--dsw-alias-bg-layer-2));stroke-width:1.6;filter:drop-shadow(0 7px 11px rgba(0,0,0,.24));transition:stroke 200ms ease,stroke-width 200ms ease,filter 200ms ease}
.pixel-node[data-role=lead] .node-frame{stroke:color-mix(in srgb,var(--node-color) 76%,var(--dsw-alias-label-primary) 10%);stroke-width:2}
.pixel-node:hover .node-frame{stroke:var(--node-color);stroke-width:2;filter:drop-shadow(0 0 9px color-mix(in srgb,var(--node-color) 58%,transparent)) drop-shadow(0 8px 12px rgba(0,0,0,.24))}
.pixel-node.is-selected .node-frame{stroke:var(--node-color);stroke-width:2.6;filter:drop-shadow(0 0 13px color-mix(in srgb,var(--node-color) 74%,transparent)) drop-shadow(0 8px 12px rgba(0,0,0,.24))}
.pixel-node .node-portrait{pointer-events:none}
.pixel-node .node-led-bg{fill:var(--dsw-alias-bg-layer-1);stroke:color-mix(in srgb,var(--dsw-alias-label-secondary) 42%,var(--dsw-alias-bg-layer-1));stroke-width:1}
.pixel-node .node-led-core{fill:var(--dsw-alias-label-secondary)}
.pixel-node[data-status=running] .node-led-core{fill:var(--dsw-alias-state-success-primary);filter:drop-shadow(0 0 3px var(--dsw-alias-state-success-primary));animation:dsh-atlas-led-blink 1.25s ease-in-out infinite}
.pixel-node[data-status=settled] .node-led-core{fill:var(--dsw-alias-brand-primary)}
.pixel-node[data-status=error] .node-led-core{fill:var(--dsw-alias-state-error-primary)}
.pixel-node[data-status=aborted] .node-led-core{fill:var(--dsw-alias-state-warn-primary)}
.pixel-node[data-status=unavailable] .node-led-core{fill:var(--dsw-alias-label-secondary);opacity:.5}
.pixel-node .node-label{fill:var(--dsw-alias-label-primary);font-size:19.5px;font-weight:650;letter-spacing:.01em;text-anchor:middle;paint-order:stroke;stroke:var(--dsw-alias-bg-layer-1);stroke-width:5px;stroke-linejoin:round;pointer-events:none;user-select:none}
.pixel-node[data-role=lead] .node-label{font-size:20.5px;font-weight:750;fill:var(--dsw-alias-label-primary)}
.pixel-node .node-scan{fill:color-mix(in srgb,var(--node-color) 30%,#fff);opacity:.22;animation:dsh-atlas-scan 2.4s linear infinite;pointer-events:none}
/* Synaptic lineage edges + soft travelling signals along every pathway. */
.dsh-atlas-edge.is-delegation{stroke:color-mix(in srgb,var(--dsw-alias-label-secondary) 44%,transparent);stroke-width:1.55;stroke-dasharray:none;opacity:.64}
.dsh-atlas-edge-flow.is-delegation{stroke:color-mix(in srgb,var(--dsw-alias-brand-primary) 58%,var(--dsw-alias-label-secondary));stroke-width:1.6;stroke-dasharray:4 156;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent))}
.dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow.is-delegation{opacity:.68;animation-duration:5.4s}
/* Compact command bar instead of tall dashboard cards. */
.dsh-atlas-stack{gap:9px;padding:13px 14px 14px}
.dsh-atlas-header{padding:0 1px 2px}
.dsh-atlas-emblem{width:34px;height:34px;border-radius:11px}
.dsh-atlas-titleline h2{font-size:1.1em}
.dsh-atlas-subtitle{margin-top:0;font-size:.77em}
.dsh-atlas-stats{display:flex;flex-wrap:wrap;gap:6px;margin-top:-1px}
.dsh-atlas-stat{display:inline-flex;align-items:center;gap:5px;width:auto;min-width:0;padding:3px 9px 3px 7px;border-radius:999px;border:1px solid color-mix(in srgb,var(--stat-accent) 24%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--stat-accent) 7%,var(--dsw-alias-bg-layer-1));box-shadow:none;overflow:visible}
.dsh-atlas-stat:hover{transform:none;box-shadow:0 0 12px -6px color-mix(in srgb,var(--stat-accent) 65%,transparent)}
.dsh-atlas-stat::before{position:static;width:6px;height:6px;border-radius:2px;inset:auto;top:auto;bottom:auto;inset-inline-start:auto;opacity:1;box-shadow:0 0 6px color-mix(in srgb,var(--stat-accent) 80%,transparent)}
.dsh-atlas-stat::after{display:none}
.dsh-atlas-stat-value{display:inline;font-size:.95em;font-weight:700;line-height:1.25;letter-spacing:-.01em}
.dsh-atlas-stat-label{display:inline;margin:0;font-size:.74em;color:var(--dsw-alias-label-secondary)}
.dsh-atlas-controls{padding:0;border:0;border-radius:0;background:none;box-shadow:none;gap:6px}
.dsh-atlas-card.dsh-atlas-controls{background:none;border:0;box-shadow:none}
.dsh-atlas-filters{gap:5px}
.dsh-atlas-section-label{font-size:.72em;letter-spacing:.01em}
.dsh-atlas-filter{min-height:23px;padding:1px 8px;border-radius:8px;font-size:.76em;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 86%,transparent)}
.dsh-atlas-replay{gap:0;padding:6px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 76%,transparent)}
.dsh-atlas-replay-row{gap:6px}
.dsh-atlas-replay-status{display:none}
.dsh-atlas-replay-buttons{gap:3px}
.dsh-atlas-iconbtn{width:24px;height:24px;border-radius:7px}
.dsh-atlas-livebtn{height:24px;padding:0 7px;border-radius:7px}
.dsh-atlas-speed{height:24px;min-width:32px;border-radius:7px}
.dsh-atlas-map{padding-bottom:3px}
.dsh-atlas-map-head{padding:9px 12px 0}
.dsh-atlas-map-title{font-size:.7em;letter-spacing:.08em}
.dsh-atlas-legend{gap:8px;font-size:.68em}
.dsh-atlas-empty-detail{display:none}
.dsh-atlas-events-head{padding:8px 11px 6px}
.dsh-atlas-eventlist{max-height:300px}
.dsh-atlas-event{padding:7px 9px 7px 8px;grid-template-columns:22px minmax(0,1fr) auto;gap:6px}
.dsh-atlas-event-icon{width:22px;height:22px;border-radius:7px}
.dsh-atlas-footer{font-size:.68em;opacity:.85}
.dsh-atlas-detail-head{padding:8px 11px 7px}
.dsh-atlas-detail-body{padding:9px 11px 10px;gap:8px}
@keyframes dsh-atlas-aura-breathe{0%,100%{opacity:.2}50%{opacity:.42}}
@keyframes dsh-atlas-led-blink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes dsh-atlas-scan{0%{transform:translateY(0)}100%{transform:translateY(var(--scan-distance,54px))}}
@keyframes dsh-atlas-ping{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--dsw-alias-state-success-primary) 48%,transparent)}70%,100%{box-shadow:0 0 0 5px transparent}}
@keyframes dsh-atlas-node-pulse{0%{opacity:.58;transform:scale(.94)}75%,100%{opacity:0;transform:scale(1.22)}}
@keyframes dsh-atlas-enter{from{opacity:.55;transform:translateY(2px)}to{opacity:1;transform:none}}
@container dsh-atlas (max-width:390px){
  .dsh-atlas-stack{gap:8px;padding:11px}
  .dsh-atlas-readonly{display:none}
  .dsh-atlas-stats{gap:5px}
  .dsh-atlas-stat{padding:7px 6px 6px 9px}
  .dsh-atlas-stat-value{font-size:1.28em}
  .dsh-atlas-stat-label{font-size:.7em}
  .dsh-atlas-controls{padding:8px}
  .dsh-atlas-filters>.dsh-atlas-section-label{width:100%;margin-bottom:-1px}
  .dsh-atlas-livebtn{padding:0 6px}
  .dsh-atlas-replay-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"label buttons speed" "slider slider live";gap:6px;align-items:center}
  .dsh-atlas-replay-row>.dsh-atlas-section-label{grid-area:label}
  .dsh-atlas-replay-buttons{grid-area:buttons;justify-self:start}
  .dsh-atlas-livebtn{grid-area:live;justify-self:end}
  .dsh-atlas-speed{grid-area:speed;justify-self:end}
  .dsh-atlas-slider{grid-area:slider;width:100%;min-width:0}
  .dsh-atlas-eventlist{max-height:330px}
  .dsh-atlas-events-head{padding-inline:10px}
  .dsh-atlas-event{padding-inline:8px}
}
@container dsh-atlas (max-width:540px){
  .dsh-atlas-pan-hint{display:inline-flex}
}
@container dsh-atlas (max-width:300px){
  .dsh-atlas-stack{padding:9px}
  .dsh-atlas-titleline h2{font-size:1em}
  .dsh-atlas-emblem{width:30px;height:30px;border-radius:9px}
  .dsh-atlas-legend{gap:6px}
  .dsh-atlas-iconbtn{width:25px;height:25px}
  .dsh-atlas-speed{min-width:31px;padding-inline:4px}
  .dsh-atlas-livebtn span{display:none}
  .dsh-atlas-facts{grid-template-columns:minmax(0,1fr)}
  .dsh-atlas-facts dt{padding-bottom:0;border-bottom:0}
  .dsh-atlas-facts dd{padding-top:1px}
}
@media (prefers-reduced-motion:reduce){
  .dsh-atlas *,.dsh-atlas *:before,.dsh-atlas *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
/* ──────────────────────────────────────────────────────────────────────────
   DSH native skin (final): neutral surfaces, hairline borders, token colours.
   M0 native shell + restrained data flow · M1 slim header · M2 native toolbar
   M3 neutral stage + DSH semantic paths · M4 native task list
   M5 flat events with inline expansion / compact inspector · M6 natural scroll
   ────────────────────────────────────────────────────────────────────────── */
.dsh-atlas{background:transparent;color:var(--dsw-alias-label-primary);font-family:inherit;font-size:13px;line-height:1.5;letter-spacing:normal}
.dsh-atlas .dsh-atlas-stack{gap:10px;padding:10px 12px 14px;max-width:720px}

/* M1 · slim single-line title bar (no emblem, no gradients, no glow) */
.dsh-atlas .dsh-atlas-header{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:30px;padding:0 2px 8px;border-bottom:1px solid var(--dsw-alias-border-l2)}
.dsh-atlas .dsh-atlas-heading{display:flex;align-items:baseline;gap:6px;flex:1 1 auto;min-width:0}
.dsh-atlas .dsh-atlas-title{margin:0;font-size:13px;line-height:18px;font-weight:600;letter-spacing:normal;color:var(--dsw-alias-label-primary);white-space:nowrap}
.dsh-atlas .dsh-atlas-subtitle{margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
.dsh-atlas .dsh-atlas-subtitle::before{content:'·';margin-inline-end:6px;color:var(--dsw-alias-label-caption)}
.dsh-atlas .dsh-atlas-header-status{display:flex;align-items:center;gap:8px;flex:none}
.dsh-atlas .dsh-atlas-live{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;line-height:1;letter-spacing:normal;box-shadow:none;animation:none!important}
.dsh-atlas .dsh-atlas-live[data-running=true]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 30%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-live-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-caption);animation:none}
.dsh-atlas .dsh-atlas-live[data-running=true] .dsh-atlas-live-dot{background:var(--dsw-alias-state-success-primary);animation:dsh-atlas-led-blink 2.2s ease-in-out infinite}
.dsh-atlas .dsh-atlas-readonly{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);white-space:nowrap}

/* M2 · two-row native toolbar: segmented filters + replay; no stats cards */
.dsh-atlas .dsh-atlas-controls{display:flex;flex-direction:column;gap:8px;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}
.dsh-atlas .dsh-atlas-filters{display:inline-flex;align-items:center;align-self:flex-start;gap:2px;max-width:100%;padding:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-bg-module-platform) 60%,transparent);flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
.dsh-atlas .dsh-atlas-filters::-webkit-scrollbar{display:none}
.dsh-atlas .dsh-atlas-filter{display:inline-flex;align-items:center;gap:5px;min-height:24px;padding:2px 8px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500;letter-spacing:normal;white-space:nowrap;box-shadow:none;transition:background-color 140ms ease,color 140ms ease}
.dsh-atlas .dsh-atlas-filter:hover{border:0;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-filter[aria-pressed=true]{border:0;background:var(--dsw-alias-button-ghost-active-fill);color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:0 0 0 .5px var(--dsw-alias-border-l2)}
.dsh-atlas .dsh-atlas-filter-count{min-width:auto;padding:0;border-radius:0;background:none!important;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px;font-weight:400;font-variant-numeric:tabular-nums}
.dsh-atlas .dsh-atlas-replay{display:flex;flex-direction:column;gap:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none}
.dsh-atlas .dsh-atlas-replay-row{display:flex;align-items:center;gap:6px;min-width:0;min-height:28px}
.dsh-atlas .dsh-atlas-replay-row>.dsh-atlas-section-label{margin-inline-end:2px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500;letter-spacing:normal}
.dsh-atlas .dsh-atlas-replay-buttons{gap:2px}
.dsh-atlas .dsh-atlas-iconbtn{display:inline-grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);transition:background-color 140ms ease,color 140ms ease}
.dsh-atlas .dsh-atlas-iconbtn:hover:not(:disabled){border:0;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-iconbtn[data-primary=true]{border:0;background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground)}
.dsh-atlas .dsh-atlas-iconbtn[data-primary=true]:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);color:var(--dsw-alias-label-primary-foreground)}
.dsh-atlas .dsh-atlas-slider{flex:1;min-width:60px;height:28px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
.dsh-atlas .dsh-atlas-livebtn{display:inline-flex;align-items:center;gap:4px;flex:none;height:28px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;line-height:18px;white-space:nowrap}
.dsh-atlas .dsh-atlas-livebtn:hover:not(:disabled){border:0;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-livebtn[data-live=true]{border:0;background:transparent;color:var(--dsw-alias-label-caption);opacity:.62}
.dsh-atlas .dsh-atlas-livebtn[data-live=true] svg{color:var(--dsw-alias-state-success-primary)}
.dsh-atlas .dsh-atlas-speed{flex:none;min-width:34px;height:28px;padding:0 6px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;line-height:18px;font-variant-numeric:tabular-nums}
.dsh-atlas .dsh-atlas-speed:hover{border:0;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-replay-status{display:none}

/* M3 · neutral stage: flat layer-1 surface, hairline border, radius 12, no stars/gradients */
.dsh-atlas .dsh-atlas-map{padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);box-shadow:none;overflow:hidden}
.dsh-atlas .dsh-atlas-map-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 12px 0}
.dsh-atlas .dsh-atlas-map-heading{display:flex;align-items:baseline;gap:6px;min-width:0}
.dsh-atlas .dsh-atlas-map-title{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500;letter-spacing:normal;text-transform:none}
.dsh-atlas .dsh-atlas-map-title::before{display:none;content:none}
.dsh-atlas .dsh-atlas-map-meta{color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas .dsh-atlas-map-meta::before{content:'·';margin-inline-end:6px}
.dsh-atlas .dsh-atlas-legend{display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px}
.dsh-atlas .dsh-atlas-legend>span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.dsh-atlas .dsh-atlas-legend-swatch{display:inline-block;width:12px;height:2px;border-radius:1px;background:var(--dsw-alias-label-caption)}
.dsh-atlas .dsh-atlas-legend-swatch.is-delegate{background:var(--dsw-alias-label-caption);opacity:.62}
.dsh-atlas .dsh-atlas-legend-swatch.is-message{--swatch:var(--dsw-alias-chart-messages);background:var(--dsw-alias-chart-messages)}
.dsh-atlas .dsh-atlas-legend-swatch.is-settlement{--swatch:var(--dsw-alias-state-warn-primary);background:repeating-linear-gradient(90deg,var(--dsw-alias-state-warn-primary) 0 3px,transparent 3px 5px)}
.dsh-atlas .dsh-atlas-mapwrap{position:relative;padding:2px 4px 4px;background:transparent;overflow-x:auto;overflow-y:hidden}
.dsh-atlas .dsh-atlas-mapwrap::before,.dsh-atlas .dsh-atlas-mapwrap::after,.dsh-atlas .dsh-atlas-map::before,.dsh-atlas .dsh-atlas-map::after{display:none!important;content:none!important;background:none!important}
.dsh-atlas .dsh-atlas-svg{display:block;width:100%;min-width:500px;height:auto;max-width:720px;margin:0 auto;overflow:visible}
.dsh-atlas .dsh-atlas-orbit{display:none}

/* Synaptic paths: neutral lineage; DSH chart semantic colours for data. */
.dsh-atlas .dsh-atlas-edge{fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:stroke;cursor:pointer;transition:opacity 140ms ease,stroke-width 140ms ease}
.dsh-atlas .dsh-atlas-edge.is-delegation{stroke:var(--dsw-alias-label-caption);stroke-width:1.1;opacity:.4;stroke-dasharray:none;pointer-events:none}
.dsh-atlas .dsh-atlas-edge.is-message{stroke:var(--dsw-alias-chart-messages);stroke-width:1.35;opacity:.48}
.dsh-atlas .dsh-atlas-edge.is-settlement{stroke:var(--dsw-alias-state-warn-primary);stroke-width:1.35;stroke-dasharray:4 4;opacity:.55}
.dsh-atlas .dsh-atlas-edge.is-message:hover,.dsh-atlas .dsh-atlas-edge.is-settlement:hover,.dsh-atlas .dsh-atlas-edge.is-selected{opacity:.95;stroke-width:1.8}
.dsh-atlas .dsh-atlas-arrow-message{fill:var(--dsw-alias-chart-messages)}
.dsh-atlas .dsh-atlas-arrow-settlement{fill:var(--dsw-alias-state-warn-primary)}
.dsh-atlas .dsh-atlas-arrow-task{fill:var(--dsw-alias-chart-tools)}
.dsh-atlas .dsh-atlas-arrow-dep{fill:var(--dsw-alias-label-caption)}
.dsh-atlas .dsh-atlas-edge-count{pointer-events:none}
.dsh-atlas .dsh-atlas-edge-count rect{fill:var(--dsw-alias-bg-layer-1);stroke:var(--dsw-alias-border-l3);stroke-width:1}
.dsh-atlas .dsh-atlas-edge-count text{fill:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;text-anchor:middle;dominant-baseline:central;font-variant-numeric:tabular-nums}
.dsh-atlas .dsh-atlas-edge-count.is-message text,.dsh-atlas .dsh-atlas-edge-count.is-settlement text{fill:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-edge-flow{fill:none;pointer-events:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.5;opacity:0;filter:none!important}
.dsh-atlas .dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow.is-delegation{stroke:var(--dsw-alias-label-secondary);stroke-dasharray:3 157;opacity:.32;animation:dsh-atlas-flow-dash 5.4s linear infinite}
.dsh-atlas .dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow.is-message{stroke:var(--dsw-alias-chart-messages);stroke-width:1.8;stroke-dasharray:12 148;opacity:.94;filter:none!important;animation:dsh-atlas-flow-dash 2.6s linear infinite}
.dsh-atlas .dsh-atlas-svg[data-flowing=true] .dsh-atlas-edge-flow.is-settlement{stroke:var(--dsw-alias-state-warn-primary);stroke-width:1.8;stroke-dasharray:12 18 4 126;opacity:.96;filter:none!important;animation:dsh-atlas-flow-dash 3s linear infinite}
.dsh-atlas .dsh-atlas-edge-flow.is-task{display:none}
.dsh-atlas .dsh-atlas-comet{color:var(--dsw-alias-label-secondary);filter:none!important;animation:dsh-atlas-packet-fade 1900ms ease-out both}
.dsh-atlas .dsh-atlas-comet.is-message{color:var(--dsw-alias-chart-messages)}
.dsh-atlas .dsh-atlas-comet.is-settlement{color:var(--dsw-alias-state-warn-primary)}
.dsh-atlas .dsh-atlas-comet.is-member{color:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-comet.is-task{display:none}
.dsh-atlas .dsh-atlas-comet .comet-trail{fill:currentColor;opacity:.38}
.dsh-atlas .dsh-atlas-comet .comet-core{fill:currentColor;filter:none!important}
.dsh-atlas .dsh-atlas-comet .comet-aura{display:none}
.dsh-atlas .dsh-atlas-ripple,.dsh-atlas .dsh-atlas-task-ripple{display:none}
@keyframes dsh-atlas-packet-fade{0%{opacity:0}8%{opacity:1}72%{opacity:1}100%{opacity:0}}

/* Pixel work-tool icons remain coloured; the cartridge is neutral with one status LED. */
.dsh-atlas .pixel-node{cursor:pointer;outline:none}
.dsh-atlas .pixel-node .node-aura{display:none}
.dsh-atlas .pixel-node .node-portrait{pointer-events:none}
.dsh-atlas .pixel-node .node-frame-bg{fill:var(--dsw-alias-card-fill);stroke:none;transition:fill 140ms ease}
.dsh-atlas .pixel-node .node-frame{fill:none;stroke:var(--dsw-alias-border-l2);stroke-width:1.25;filter:none!important;transition:stroke 140ms ease,stroke-width 140ms ease}
.dsh-atlas .pixel-node[data-role=lead] .node-frame{stroke:var(--dsw-alias-border-l3);stroke-width:1.35}
.dsh-atlas .pixel-node:hover .node-frame{stroke:var(--dsw-alias-border-l4);stroke-width:1.5;filter:none!important}
.dsh-atlas .pixel-node.is-selected .node-frame{stroke:var(--dsw-alias-border-selected);stroke-width:1.8;filter:none!important}
.dsh-atlas .pixel-node.is-selected .node-frame-bg{fill:var(--dsw-alias-button-ghost-active-fill)}
.dsh-atlas .pixel-node.is-flash .node-frame{animation:dsh-atlas-frame-flash 900ms ease-out both;animation-delay:var(--flash-delay,0ms)}
.dsh-atlas .pixel-node .node-label{fill:var(--dsw-alias-label-primary);font-size:18px;font-weight:500;letter-spacing:normal;text-anchor:middle;paint-order:stroke;stroke:var(--dsw-alias-bg-layer-1);stroke-width:4px;stroke-linejoin:round;pointer-events:none;user-select:none}
.dsh-atlas .pixel-node[data-role=lead] .node-label{fill:var(--dsw-alias-label-primary);font-size:18.5px;font-weight:600}
.dsh-atlas .pixel-node .node-led-bg{fill:var(--dsw-alias-bg-layer-1);stroke:var(--dsw-alias-border-l2);stroke-width:1}
.dsh-atlas .pixel-node .node-led-core{fill:var(--dsw-alias-label-caption);filter:none!important;animation:none}
.dsh-atlas .pixel-node[data-status=running] .node-led-core{fill:var(--dsw-alias-state-success-primary);filter:none!important;animation:dsh-atlas-led-blink 2.2s ease-in-out infinite}
.dsh-atlas .pixel-node[data-status=settled] .node-led-core{fill:var(--dsw-alias-label-secondary);filter:none!important}
.dsh-atlas .pixel-node[data-status=error] .node-led-core{fill:var(--dsw-alias-state-error-primary);filter:none!important}
.dsh-atlas .pixel-node[data-status=aborted] .node-led-core{fill:var(--dsw-alias-state-warn-primary);filter:none!important}
.dsh-atlas .pixel-node[data-status=unavailable] .node-led-core{fill:var(--dsw-alias-label-caption);opacity:.6;filter:none!important}
.dsh-atlas .pixel-node .node-scan{display:none}
@keyframes dsh-atlas-frame-flash{0%{stroke:var(--flash-color,var(--dsw-alias-label-secondary));stroke-width:2.4}65%{stroke:var(--flash-color,var(--dsw-alias-label-secondary));stroke-width:2.1}100%{stroke:var(--dsw-alias-border-l2);stroke-width:1.25}}

/* M4 · shared tasks as a native collapsible list below the canvas */
.dsh-atlas .dsh-atlas-tasks{display:flex;flex-direction:column;padding-top:2px;border-top:1px solid var(--dsw-alias-border-l2)}
.dsh-atlas .dsh-atlas-tasks-toggle{display:flex;align-items:center;gap:6px;width:100%;height:28px;padding:0 2px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);text-align:left}
.dsh-atlas .dsh-atlas-tasks-toggle:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-tasks-toggle .dsh-atlas-section-title{font-size:12px;line-height:18px;font-weight:500;letter-spacing:normal;color:inherit}
.dsh-atlas .dsh-atlas-section-count{color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums}
.dsh-atlas .dsh-atlas-chevron{margin-inline-start:auto;color:var(--dsw-alias-label-caption);transition:transform 140ms ease}
.dsh-atlas .dsh-atlas-chevron[data-open=true]{transform:rotate(180deg)}
.dsh-atlas .dsh-atlas-task-list{display:flex;flex-direction:column;margin-top:2px}
.dsh-atlas .dsh-atlas-task-row{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:6px 8px;border:0;border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:0;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;transition:background-color 140ms ease}
.dsh-atlas .dsh-atlas-task-row:last-child{border-bottom:0}
.dsh-atlas .dsh-atlas-task-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-atlas .dsh-atlas-task-row.is-selected{background:var(--dsw-alias-button-ghost-active-fill)}
.dsh-atlas .dsh-atlas-task-row-dot{flex:none;width:7px;height:7px;border-radius:1.5px;background:var(--dsw-alias-label-caption)}
.dsh-atlas .dsh-atlas-task-row[data-status=in_progress] .dsh-atlas-task-row-dot{background:var(--dsw-alias-button-info-fill)}
.dsh-atlas .dsh-atlas-task-row[data-status=completed] .dsh-atlas-task-row-dot{background:var(--dsw-alias-state-success-primary)}
.dsh-atlas .dsh-atlas-task-row[data-status=deleted] .dsh-atlas-task-row-dot{background:var(--dsw-alias-border-l4)}
.dsh-atlas .dsh-atlas-task-row[data-blocked=true] .dsh-atlas-task-row-dot{background:var(--dsw-alias-state-warn-primary)}
.dsh-atlas .dsh-atlas-task-row-id{flex:none;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;line-height:18px}
.dsh-atlas .dsh-atlas-task-row-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary);font-size:13px;line-height:18px;font-weight:500}
.dsh-atlas .dsh-atlas-task-row-status{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px;white-space:nowrap}
.dsh-atlas .dsh-atlas-task-row.is-fresh{animation:dsh-atlas-task-fresh 1700ms ease-out both;animation-delay:var(--row-delay,0ms)}
@keyframes dsh-atlas-task-fresh{0%{background-color:color-mix(in srgb,var(--dsw-alias-chart-tools) 12%,transparent)}70%{background-color:color-mix(in srgb,var(--dsw-alias-chart-tools) 7%,transparent)}100%{background-color:transparent}}

/* M5 · compact native inspector (only rendered after selecting a node/edge/task) */
.dsh-atlas .dsh-atlas-inspector{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;animation:none}
.dsh-atlas .dsh-atlas-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:transparent}
.dsh-atlas .dsh-atlas-detail-headcopy{min-width:0}
.dsh-atlas .dsh-atlas-detail-kicker{display:block;margin-bottom:1px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;font-weight:500;letter-spacing:normal;text-transform:none}
.dsh-atlas .dsh-atlas-detail-title{margin:0;overflow-wrap:anywhere;color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;line-height:1.4}
.dsh-atlas .dsh-atlas-close{display:grid;place-items:center;flex:none;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-close:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-detail-body{padding:9px 10px 10px;display:flex;flex-direction:column;gap:8px;min-width:0}
.dsh-atlas .dsh-atlas-detail-direction{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:500}
.dsh-atlas .dsh-atlas-direction-arrow{color:var(--dsw-alias-label-caption);font-weight:400}
.dsh-atlas .dsh-atlas-chip{display:inline-flex;align-items:center;gap:4px;padding:0 6px;border:1px solid var(--dsw-alias-border-l2);border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px;white-space:nowrap}
.dsh-atlas .dsh-atlas-chip:before{content:'';width:5px;height:5px;border-radius:1px;background:var(--chip-accent,var(--dsw-alias-label-secondary))}
.dsh-atlas .dsh-atlas-chip[data-tone=brand]{--chip-accent:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-chip[data-tone=success]{--chip-accent:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-chip[data-tone=warn]{--chip-accent:var(--dsw-alias-state-warn-primary);border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-chip[data-tone=error]{--chip-accent:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-facts{display:grid;grid-template-columns:minmax(64px,auto) minmax(0,1fr);gap:0;margin:0;font-size:12px}
.dsh-atlas .dsh-atlas-facts dt,.dsh-atlas .dsh-atlas-facts dd{margin:0;padding:4px 0;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0}
.dsh-atlas .dsh-atlas-facts dt{padding-inline-end:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dsh-atlas .dsh-atlas-facts dd{overflow-wrap:anywhere;color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-facts dt:nth-last-of-type(1),.dsh-atlas .dsh-atlas-facts dd:last-of-type{border-bottom:0}
.dsh-atlas .dsh-atlas-code{display:inline-block;max-width:100%;padding:0 4px;border:1px solid var(--dsw-alias-border-l2);border-radius:4px;background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-tags{display:flex;flex-wrap:wrap;gap:4px}
.dsh-atlas .dsh-atlas-prose{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-readerror{padding:5px 7px;border-radius:6px;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 8%,transparent);color:var(--dsw-alias-label-primary);font-size:11.5px;overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-thread{display:flex;flex-direction:column;gap:6px;max-height:240px;overflow:auto;padding-inline-end:2px}
.dsh-atlas .dsh-atlas-thread-item{padding:6px 8px;border-inline-start:2px solid var(--thread-accent,var(--dsw-alias-chart-messages));border-radius:0 6px 6px 0;background:var(--thread-bg,var(--dsw-alias-bg-module-platform));min-width:0}
.dsh-atlas .dsh-atlas-thread-item[data-kind=settlement]{--thread-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas .dsh-atlas-thread-item.is-source-event{background:color-mix(in srgb,var(--thread-accent,var(--dsw-alias-chart-messages)) 6%,var(--thread-bg,var(--dsw-alias-bg-module-platform)));box-shadow:none}
.dsh-atlas .dsh-atlas-thread-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:2px;color:var(--dsw-alias-label-caption);font-size:11px;line-height:16px;font-variant-numeric:tabular-nums}
.dsh-atlas .dsh-atlas-thread-summary{font-size:12px;font-weight:500;line-height:18px;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-thread-text{margin:3px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-history{list-style:none;display:flex;flex-direction:column;gap:0;margin:0;padding:0}
.dsh-atlas .dsh-atlas-history li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:baseline;padding:4px 0;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:11.5px}
.dsh-atlas .dsh-atlas-history li:last-child{border-bottom:0}
.dsh-atlas .dsh-atlas-history time{color:var(--dsw-alias-label-caption);font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap}

/* M5 · flat native event list, single scroll by the panel itself */
.dsh-atlas .dsh-atlas-events{display:flex;flex-direction:column;min-height:0;padding-top:2px;border-top:1px solid var(--dsw-alias-border-l2)}
.dsh-atlas .dsh-atlas-events-head{display:flex;align-items:center;justify-content:space-between;gap:8px;height:28px;padding:0 2px;border-bottom:0}
.dsh-atlas .dsh-atlas-events-title{display:inline-flex;align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500;letter-spacing:normal}
.dsh-atlas .dsh-atlas-events-title svg{display:none}
.dsh-atlas .dsh-atlas-events-count{color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas .dsh-atlas-eventlist{display:flex;flex-direction:column;max-height:none;overflow:visible}
.dsh-atlas .dsh-atlas-event-item{border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-atlas .dsh-atlas-event-item:last-child{border-bottom:0}
.dsh-atlas .dsh-atlas-event{display:grid;grid-template-columns:16px minmax(0,1fr) auto;align-items:start;gap:8px;width:100%;padding:7px 6px 7px 4px;border:0;border-radius:0;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;transition:background-color 140ms ease}
.dsh-atlas .dsh-atlas-event:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-atlas .dsh-atlas-event.is-expanded,.dsh-atlas .dsh-atlas-event[aria-pressed=true]{background:var(--dsw-alias-button-ghost-active-fill)}
.dsh-atlas .dsh-atlas-event[data-kind=member]{--event-accent:var(--dsw-alias-label-secondary)}
.dsh-atlas .dsh-atlas-event[data-kind=message]{--event-accent:var(--dsw-alias-chart-messages)}
.dsh-atlas .dsh-atlas-event[data-kind=settlement]{--event-accent:var(--dsw-alias-state-warn-primary)}
.dsh-atlas .dsh-atlas-event[data-kind=task]{--event-accent:var(--dsw-alias-chart-tools)}
.dsh-atlas .dsh-atlas-event-icon{display:grid;place-items:center;width:16px;height:18px;margin-top:0;border-radius:0;background:none!important;color:var(--dsw-alias-label-caption);transition:color 140ms ease;animation:none!important}
.dsh-atlas .dsh-atlas-event-icon svg{width:14px;height:14px}
.dsh-atlas .dsh-atlas-event:hover .dsh-atlas-event-icon,.dsh-atlas .dsh-atlas-event.is-expanded .dsh-atlas-event-icon,.dsh-atlas .dsh-atlas-event.is-fresh .dsh-atlas-event-icon{color:var(--event-accent)}
.dsh-atlas .dsh-atlas-event-copy{min-width:0}
.dsh-atlas .dsh-atlas-event-line{display:flex;align-items:baseline;gap:6px;min-width:0;flex-wrap:nowrap;overflow:hidden}
.dsh-atlas .dsh-atlas-event-kind{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px;font-weight:500;letter-spacing:normal}
.dsh-atlas .dsh-atlas-event-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary);font-size:13px;line-height:18px;font-weight:500;overflow-wrap:normal}
.dsh-atlas .dsh-atlas-event-preview{display:block;margin-top:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:400;overflow-wrap:normal;-webkit-line-clamp:unset}
.dsh-atlas .dsh-atlas-event time{padding-top:0;color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas .dsh-atlas-event.is-fresh{animation:dsh-atlas-event-native-fresh 1400ms ease-out both}
@keyframes dsh-atlas-event-native-fresh{0%{background-color:color-mix(in srgb,var(--event-accent,var(--dsw-alias-label-secondary)) 9%,transparent);box-shadow:inset 2px 0 0 var(--event-accent,var(--dsw-alias-label-secondary))}60%{background-color:color-mix(in srgb,var(--event-accent,var(--dsw-alias-label-secondary)) 5%,transparent);box-shadow:inset 2px 0 0 var(--event-accent,var(--dsw-alias-label-secondary))}100%{background-color:transparent;box-shadow:inset 2px 0 0 transparent}}
.dsh-atlas .dsh-atlas-event-expand{padding:8px 10px 12px 28px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-module-platform);min-width:0;--thread-bg:var(--dsw-alias-bg-layer-1)}
.dsh-atlas .dsh-atlas-event-expand .dsh-atlas-section-label{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;font-weight:500;letter-spacing:normal}
.dsh-atlas .dsh-atlas-event-expand .dsh-atlas-thread{max-height:220px;gap:5px}
.dsh-atlas .dsh-atlas-event-expand .dsh-atlas-prose{font-size:12px}
.dsh-atlas .dsh-atlas-event-empty{padding:16px 8px 18px;text-align:center}
.dsh-atlas .dsh-atlas-event-empty strong{display:block;margin-bottom:3px;color:var(--dsw-alias-label-primary);font-size:12.5px;font-weight:500}
.dsh-atlas .dsh-atlas-event-empty span{display:block;max-width:360px;margin:0 auto;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.55}

/* M6 · compact native density; single outer scroll; reduced motion keeps static lines */
.dsh-atlas .dsh-atlas-footer{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;min-height:20px;padding:5px 2px 0;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-caption);font-size:11px;line-height:16px;font-variant-numeric:tabular-nums}
.dsh-atlas .dsh-atlas-message{padding:8px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-atlas .dsh-atlas-message[data-tone=error]{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-message[data-tone=warn]{border-color:var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary)}
.dsh-atlas .dsh-atlas-message strong{display:block;margin-bottom:4px;color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-atlas .dsh-atlas-retry{margin-top:8px;padding:4px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font-size:12px}
.dsh-atlas .dsh-atlas-retry:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-atlas .dsh-atlas-filter:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:-2px}
.dsh-atlas .dsh-atlas-task-row:focus-visible,.dsh-atlas .dsh-atlas-event:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:-2px;border-radius:6px}

/* Structured inline event details: facts grid + titled sections + context/history */
.dsh-atlas .dsh-atlas-event-detail{display:flex;flex-direction:column;gap:10px;min-width:0}
.dsh-atlas .dsh-atlas-event-facts{grid-template-columns:minmax(58px,auto) minmax(0,1fr);font-size:12px}
.dsh-atlas .dsh-atlas-event-facts dt,.dsh-atlas .dsh-atlas-event-facts dd{padding:3.5px 0;border-bottom:1px solid var(--dsw-alias-border-l1);line-height:18px}
.dsh-atlas .dsh-atlas-event-facts dt{padding-inline-end:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dsh-atlas .dsh-atlas-event-facts> :nth-last-child(-n+2){border-bottom:0}
.dsh-atlas .dsh-atlas-event-party{display:inline-flex;align-items:center;gap:5px;min-width:0;color:var(--dsw-alias-label-primary);font-weight:500}
.dsh-atlas .dsh-atlas-mini-avatar{flex:none;display:inline-block;vertical-align:middle}
.dsh-atlas .dsh-atlas-event-muted{color:var(--dsw-alias-label-caption);font-size:11px}
.dsh-atlas .dsh-atlas-event-section{display:flex;flex-direction:column;gap:5px;min-width:0}
.dsh-atlas .dsh-atlas-event-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
.dsh-atlas .dsh-atlas-event-section-title{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;font-weight:500}
.dsh-atlas .dsh-atlas-event-section-meta{color:var(--dsw-alias-label-caption);font-size:11px;line-height:16px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas .dsh-atlas-event-body{padding:7px 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-event-body.is-empty{color:var(--dsw-alias-label-secondary);font-weight:400}
.dsh-atlas .dsh-atlas-event-context{display:flex;flex-direction:column;max-height:168px;overflow:auto;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1)}
.dsh-atlas .dsh-atlas-event-context-row{display:grid;grid-template-columns:54px minmax(0,1fr);gap:8px;align-items:start;padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0}
.dsh-atlas .dsh-atlas-event-context-row:last-child{border-bottom:0}
.dsh-atlas .dsh-atlas-event-context-row time{color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas .dsh-atlas-event-context-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.dsh-atlas .dsh-atlas-event-context-route{color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-atlas .dsh-atlas-event-context-text{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-event-profile{display:flex;align-items:center;gap:9px;min-width:0}
.dsh-atlas .dsh-atlas-event-avatar{display:grid;place-items:center;flex:none;width:36px;height:36px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-card-fill)}
.dsh-atlas .dsh-atlas-event-profile-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.dsh-atlas .dsh-atlas-event-profile-name{color:var(--dsw-alias-label-primary);font-size:13px;line-height:18px;font-weight:600;overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-event-profile-meta{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px}
.dsh-atlas .dsh-atlas-event-task-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;min-width:0}
.dsh-atlas .dsh-atlas-event-task-title{color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.45;font-weight:600;overflow-wrap:anywhere}
.dsh-atlas .dsh-atlas-event-history{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.dsh-atlas .dsh-atlas-event-history li{display:grid;grid-template-columns:54px minmax(0,1fr);gap:8px;align-items:start;padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:12px}
.dsh-atlas .dsh-atlas-event-history li:last-child{border-bottom:0}
.dsh-atlas .dsh-atlas-event-history li time{color:var(--dsw-alias-label-caption);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-atlas .dsh-atlas-event-history-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.dsh-atlas .dsh-atlas-event-history-action{display:flex;align-items:center;gap:6px;flex-wrap:wrap;color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;font-weight:500}
.dsh-atlas .dsh-atlas-event-history-meta{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px}
.dsh-atlas .dsh-atlas-event-history li.is-current{background:color-mix(in srgb,var(--dsw-alias-chart-tools) 6%,transparent)}
.dsh-atlas .dsh-atlas-event-current{display:inline-flex;align-items:center;height:16px;padding:0 5px;border:1px solid color-mix(in srgb,var(--dsw-alias-chart-tools) 35%,var(--dsw-alias-border-l2));border-radius:4px;background:color-mix(in srgb,var(--dsw-alias-chart-tools) 10%,transparent);color:var(--dsw-alias-label-primary);font-size:10.5px;line-height:1;font-weight:500}


/* Restrained message / settlement pulses + one-shot settlement receipt */
.dsh-atlas .dsh-atlas-comet .comet-echo{fill:currentColor;opacity:.42}
.dsh-atlas .dsh-atlas-comet.is-settlement .comet-trail{opacity:.46}
.dsh-atlas .pixel-node.is-flash.is-receipt .node-frame{animation:dsh-atlas-frame-flash-receipt 1500ms ease-out both;animation-delay:var(--flash-delay,0ms)}
.dsh-atlas .node-receipt{--receipt-color:var(--dsw-alias-state-warn-primary);pointer-events:none}
.dsh-atlas .node-receipt[data-outcome=completed]{--receipt-color:var(--dsw-alias-state-success-primary)}
.dsh-atlas .node-receipt[data-outcome=error]{--receipt-color:var(--dsw-alias-state-error-primary)}
.dsh-atlas .node-receipt-pop{transform-box:fill-box;transform-origin:center;animation:dsh-atlas-receipt-pop 1800ms cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--receipt-delay,0ms)}
.dsh-atlas .node-receipt-badge{fill:var(--dsw-alias-bg-layer-1);stroke:var(--receipt-color);stroke-width:1.25}
.dsh-atlas .node-receipt-glyph{fill:none;stroke:var(--receipt-color);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
@keyframes dsh-atlas-frame-flash-receipt{0%{stroke:var(--flash-color,var(--dsw-alias-state-warn-primary));stroke-width:2.4}12%{stroke:var(--flash-color,var(--dsw-alias-state-warn-primary));stroke-width:2.2}24%{stroke:var(--dsw-alias-border-l2);stroke-width:1.4}38%{stroke:var(--flash-color,var(--dsw-alias-state-warn-primary));stroke-width:2.2}64%{stroke:var(--flash-color,var(--dsw-alias-state-warn-primary));stroke-width:1.8}100%{stroke:var(--dsw-alias-border-l2);stroke-width:1.25}}
@keyframes dsh-atlas-receipt-pop{0%{opacity:0;transform:translateY(3px) scale(.6)}14%{opacity:1;transform:translateY(0) scale(1)}72%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-3px) scale(.94)}}

`

    function Glyph({ size = 16, className }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        className, 'aria-hidden': true,
      },
      h('path', { d: 'M8 8 12.7 3.7M8 8 12.7 12.3M8 8 3.4 11.4', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', opacity: .72 }),
      h('circle', { cx: 12.7, cy: 3.7, r: 1.25, fill: 'currentColor' }),
      h('circle', { cx: 12.7, cy: 12.3, r: 1.25, fill: 'currentColor' }),
      h('circle', { cx: 3.4, cy: 11.4, r: 1.15, fill: 'currentColor' }),
      h('path', { d: 'M8 3.2 9.15 6.85 12.8 8 9.15 9.15 8 12.8 6.85 9.15 3.2 8 6.85 6.85Z', fill: 'currentColor' }))
    }

    function AtlasTitle({ t }) {
      return h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 } },
        h(Glyph, { size: 16, className: 'dsh-atlas-title-icon' }),
        h('span', null, t('title')))
    }

    function IconPlay() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'currentColor' }, h('path', { d: 'M5 3.2v9.6L12.8 8 5 3.2Z' }))
    }
    function IconPause() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'currentColor' }, h('rect', { x: 4, y: 3, width: 3, height: 10, rx: 1 }), h('rect', { x: 9, y: 3, width: 3, height: 10, rx: 1 }))
    }
    function IconBack() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'currentColor' }, h('rect', { x: 3, y: 3.3, width: 1.8, height: 9.4, rx: .8 }), h('path', { d: 'M12.7 3.4v9.2L6 8l6.7-4.6Z' }))
    }
    function IconForward() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'currentColor' }, h('rect', { x: 11.2, y: 3.3, width: 1.8, height: 9.4, rx: .8 }), h('path', { d: 'M3.3 3.4v9.2L10 8 3.3 3.4Z' }))
    }
    function IconLive() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'none' }, h('circle', { cx: 8, cy: 8, r: 5.4, stroke: 'currentColor', strokeWidth: 1.4 }), h('circle', { cx: 8, cy: 8, r: 2.2, fill: 'currentColor' }))
    }
    function IconClose() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }, h('path', { d: 'm3.8 3.8 8.4 8.4M12.2 3.8l-8.4 8.4' }))
    }
    function IconChevron({ open = false }) {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'dsh-atlas-chevron', 'data-open': open ? 'true' : 'false' }, h('path', { d: 'm4 6 4 4 4-4' }))
    }

    function EventTypeGlyph({ type }) {
      const common = { width: 14, height: 14, viewBox: '0 0 16 16', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.45, strokeLinecap: 'round', strokeLinejoin: 'round' }
      if (type === 'member') return h('svg', common, h('circle', { cx: 8, cy: 5.1, r: 2.3 }), h('path', { d: 'M3.7 13c.4-2.5 1.9-3.8 4.3-3.8s3.9 1.3 4.3 3.8' }), h('path', { d: 'M12.8 4.2h1.8M13.7 3.3v1.8' }))
      if (type === 'message') return h('svg', common, h('path', { d: 'M2.5 3.5h8.2a1 1 0 0 1 1 1v5.2a1 1 0 0 1-1 1H6l-3 2v-2h-.5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z' }), h('path', { d: 'M5 6.2h4.5M5 8.4h3' }))
      if (type === 'settlement') return h('svg', common, h('circle', { cx: 8, cy: 8, r: 5.5 }), h('path', { d: 'm5.4 8.1 1.8 1.8 3.5-3.8' }))
      return h('svg', common, h('rect', { x: 2.7, y: 2.7, width: 10.6, height: 10.6, rx: 2.3 }), h('path', { d: 'm5.1 8.1 1.9 1.9 3.9-4' }))
    }

    function shorten(value, max) {
      const chars = Array.from(String(value ?? ''))
      return chars.length > max ? chars.slice(0, Math.max(1, max - 1)).join('') + '…' : chars.join('')
    }

    function glyphAdvance(char) {
      if (/\s/u.test(char)) return 0.32
      if (/[ilI1.,:;'|!]/u.test(char)) return 0.31
      if (/[MW@#%&]/u.test(char)) return 0.86
      return char.codePointAt(0) > 0x2e7f ? 1 : 0.57
    }

    // Fit mixed CJK / Latin text by estimated em width in SVG user units.
    // The task title has about 258 units at 19.5px, i.e. a 13.2em budget.
    function fitText(value, budgetEm) {
      const chars = Array.from(String(value ?? ''))
      let used = 0
      let out = ''
      for (const char of chars) {
        const width = glyphAdvance(char)
        if (used + width > budgetEm - 1) return out.trimEnd() + '…'
        out += char
        used += width
      }
      return out
    }

    function formatClock(ms) {
      try {
        return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(ms))
      } catch (_) {
        return ''
      }
    }

    function formatDateTime(ms) {
      try {
        return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(ms))
      } catch (_) {
        return formatClock(ms)
      }
    }

    function namedStatus(t, status) {
      const key = 'status.' + status
      const label = t(key)
      return label === key ? status : label
    }

    function namedStop(t, reason) {
      if (!reason) return ''
      const key = 'stop.' + reason
      const label = t(key)
      return label === key ? reason : label
    }

    function statusTone(status) {
      if (status === 'error') return 'error'
      if (status === 'aborted' || status === 'settled') return 'warn'
      if (status === 'running') return 'success'
      return 'idle'
    }

    function taskTone(status) {
      if (status === 'completed') return 'success'
      if (status === 'in_progress') return 'brand'
      if (status === 'pending') return 'idle'
      return 'error'
    }

    function statusAt(node, live, cutoff) {
      if (live) return { status: node.status, stopReason: node.stopReason ?? null }
      let found = null
      for (const item of node.statusHistory ?? []) {
        if (item.time <= cutoff) found = item
        else break
      }
      return found ? { status: found.status, stopReason: found.stopReason ?? null } : { status: node.mode === 'lead' ? 'idle' : node.mode === 'unknown' ? 'unavailable' : 'idle', stopReason: null }
    }

    function nodeRadius(node) {
      return node.role === 'lead' ? 37 : 27
    }

    function numberTaskIds(tasks) {
      return tasks.slice().sort((a, b) => {
        const an = Number(/(\d+)$/.exec(a.id)?.[1] ?? NaN)
        const bn = Number(/(\d+)$/.exec(b.id)?.[1] ?? NaN)
        if (Number.isFinite(an) && Number.isFinite(bn) && an !== bn) return an - bn
        return a.id.localeCompare(b.id)
      })
    }

    // Neural-pathway layout: a left-to-right layered signal flow (lead → agents →
    // deeper agents), with vertical positions derived from leaf slots so every
    // parent sits level with the centre of its children. Deterministic for a
    // given topology; independent of status ticks.
    function layoutGraph(nodes, tasks) {
      const W = SVG_W
      const root = nodes.find(node => node.role === 'lead') ?? nodes[0]
      const taskSize = { width: 288, height: 58 }
      if (!root) return { width: W, height: 160, centerX: W / 2, centerY: 80, maxDepth: 0, scaleX: 1, scaleY: 1, tasksTop: 160, taskPositions: new Map(), taskSize, orbits: [], positions: new Map() }
      const ids = new Set(nodes.map(node => node.id))
      const children = new Map()
      for (const node of nodes) {
        if (node.id === root.id) continue
        const parentId = ids.has(node.parentId) ? node.parentId : root.id
        if (!children.has(parentId)) children.set(parentId, [])
        children.get(parentId).push(node)
      }
      const depthOf = new Map([[root.id, 0]])
      const markDepth = (id, depth) => {
        for (const child of children.get(id) ?? []) {
          if (depthOf.has(child.id)) continue
          depthOf.set(child.id, depth)
          markDepth(child.id, depth + 1)
        }
      }
      markDepth(root.id, 1)
      // Any node whose parent record is missing still belongs to the picture.
      for (const node of nodes) {
        if (depthOf.has(node.id)) continue
        if (!children.has(root.id)) children.set(root.id, [])
        children.get(root.id).push(node)
        depthOf.set(node.id, 1)
        markDepth(node.id, 2)
      }
      const maxDepth = Math.max(0, ...depthOf.values())
      const depthX = new Map()
      if (maxDepth === 0) depthX.set(0, W / 2)
      else if (maxDepth === 1) { depthX.set(0, 112); depthX.set(1, W - 122) }
      else {
        const left = 76
        const right = W - 76
        for (let d = 0; d <= maxDepth; d += 1) depthX.set(d, left + ((right - left) * d) / maxDepth)
      }
      // Horizontal chain layout: leaves occupy consecutive rows, parents take
      // the midpoint of their outermost children.
      let leafCount = 0
      const slot = new Map()
      const assign = node => {
        const kids = children.get(node.id) ?? []
        if (kids.length === 0) {
          const index = leafCount
          leafCount += 1
          slot.set(node.id, index)
          return index
        }
        const slots = kids.map(assign)
        const mid = (Math.min(...slots) + Math.max(...slots)) / 2
        slot.set(node.id, mid)
        return mid
      }
      assign(root)
      const topMargin = 66
      const rowHeight = 104
      const positions = new Map()
      for (const node of nodes) {
        const depth = depthOf.get(node.id) ?? 0
        const index = slot.get(node.id) ?? 0
        positions.set(node.id, { x: depthX.get(depth) ?? W / 2, y: topMargin + index * rowHeight, r: nodeRadius(node), depth })
      }
      const agentsBottom = Math.max(topMargin + 80, ...[...positions.values()].map(pos => pos.y + pos.r + 38))
      const taskPositions = new Map()
      let tasksTop = agentsBottom + 26
      let height = agentsBottom + 34
      if (tasks.length > 0) {
        tasksTop = agentsBottom + 34
        const colGap = 16
        const rowGap = 17
        const rows = Math.ceil(tasks.length / 2)
        tasks.forEach((task, index) => {
          const row = Math.floor(index / 2)
          const col = index % 2
          const onlyCentered = tasks.length % 2 === 1 && index === tasks.length - 1
          const centerTaskX = onlyCentered ? W / 2 : 24 + col * (taskSize.width + colGap) + taskSize.width / 2
          const centerTaskY = tasksTop + row * (taskSize.height + rowGap) + taskSize.height / 2
          taskPositions.set(task.id, { x: centerTaskX, y: centerTaskY, ...taskSize })
        })
        height = tasksTop + rows * (taskSize.height + rowGap) - rowGap + 20
      }
      return { width: W, height, centerX: W / 2, centerY: topMargin + ((Math.max(1, leafCount) - 1) * rowHeight) / 2, maxDepth, scaleX: 1, scaleY: 1, tasksTop, taskPositions, taskSize, orbits: [], positions }
    }

    function arcBetween(from, to, startPad, endPad, curve) {
      let dx = to.x - from.x
      let dy = to.y - from.y
      let length = Math.hypot(dx, dy)
      if (length < 0.5) return null
      const ux = dx / length
      const uy = dy / length
      const startX = from.x + ux * (from.r + startPad)
      const startY = from.y + uy * (from.r + startPad)
      const endX = to.x - ux * (to.r + endPad)
      const endY = to.y - uy * (to.r + endPad)
      const controlX = (startX + endX) / 2 - uy * curve
      const controlY = (startY + endY) / 2 + ux * curve
      return {
        d: 'M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) + ' Q ' + controlX.toFixed(1) + ' ' + controlY.toFixed(1) + ' ' + endX.toFixed(1) + ' ' + endY.toFixed(1),
        midX: (startX + 2 * controlX + endX) / 4,
        midY: (startY + 2 * controlY + endY) / 4,
      }
    }

    // Synaptic S-curve between two pixel-portrait frames. Connections leave the
    // right edge of the upstream layer and enter the left edge of the next one.
    function delegationCurve(from, to) {
      if (!from || !to) return null
      const rightward = to.x >= from.x
      const sx = from.x + (rightward ? from.r * 0.9 : -from.r * 0.9)
      const tx = to.x + (rightward ? -to.r * 0.9 : to.r * 0.9)
      const sy = from.y
      const ty = to.y
      const dx = tx - sx
      const c1 = sx + dx * 0.46
      const c2 = tx - dx * 0.46
      return {
        d: 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' C ' + c1.toFixed(1) + ' ' + sy.toFixed(1) + ' ' + c2.toFixed(1) + ' ' + ty.toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1),
        midX: (sx + 3 * c1 + 3 * c2 + tx) / 8,
        midY: (sy + 3 * sy + 3 * ty + ty) / 8,
      }
    }

    function aggregateThreads(events, type) {
      const threads = new Map()
      for (const event of events) {
        if (event.type !== type) continue
        const key = event.from + '\u0000' + event.to
        const current = threads.get(key)
        if (current) {
          current.count += 1
          current.latest = event
        } else {
          threads.set(key, { type, from: event.from, to: event.to, count: 1, latest: event })
        }
      }
      return [...threads.values()]
    }

    function taskHistory(events, taskId) {
      return events.filter(event => event.type === 'task' && event.taskId === taskId)
    }

    function ThreadDetail({ selection, events, nameFor, t }) {
      const items = events.filter(event => event.type === selection.type && event.from === selection.from && event.to === selection.to)
      const fromName = nameFor(selection.from)
      const toName = nameFor(selection.to)
      const listRef = useRef(null)
      useEffect(() => {
        if (!selection.sourceEventId) return
        const list = listRef.current
        if (!list || typeof list.querySelector !== 'function') return
        const item = list.querySelector('[data-source-event="true"]')
        if (item && typeof item.scrollIntoView === 'function') {
          try { item.scrollIntoView({ block: 'nearest', behavior: 'auto' }) } catch (_) { /* optional focus ergonomic */ }
        }
      }, [selection.sourceEventId, selection.type, selection.from, selection.to])
      return h(React.Fragment, null,
        h('div', { className: 'dsh-atlas-detail-direction', 'data-kind': selection.type },
          h('span', null, fromName),
          h('span', { className: 'dsh-atlas-direction-arrow', 'aria-hidden': true }, '→'),
          h('span', null, toName),
          h('span', { className: 'dsh-atlas-chip', 'data-tone': selection.type === 'message' ? 'success' : 'warn' },
            t(selection.type === 'message' ? 'detail.messagesCount' : 'detail.settlementCount', { n: items.length }))),
        items.length === 0
          ? h('p', { className: 'dsh-atlas-prose' }, t('events.atStart'))
          : h('div', { className: 'dsh-atlas-thread', ref: listRef },
            items.map(item => h('div', {
              key: item.id,
              className: 'dsh-atlas-thread-item' + (item.id === selection.sourceEventId ? ' is-source-event' : ''),
              'data-kind': item.type,
              'data-source-event': item.id === selection.sourceEventId ? 'true' : undefined,
            },
              h('div', { className: 'dsh-atlas-thread-meta' },
                h('time', { dateTime: new Date(item.time).toISOString() }, formatDateTime(item.time)),
                item.type === 'settlement' && item.stopReason
                  ? h('span', { className: 'dsh-atlas-chip', 'data-tone': statusTone(item.stopReason === 'completed' ? 'settled' : item.stopReason === 'error' ? 'error' : 'aborted') }, namedStop(t, item.stopReason))
                  : null),
              item.type === 'settlement' && item.summary
                ? h('div', { className: 'dsh-atlas-thread-summary' }, item.summary)
                : null,
              h('p', { className: 'dsh-atlas-thread-text' }, item.text || t('detail.messageEmpty')),
              item.clipped ? h('p', { className: 'dsh-atlas-readerror', style: { marginTop: '5px' } }, t('detail.truncated')) : null))))
    }

    function TaskDetail({ selection, tasks, events, nodesById, t }) {
      const task = tasks.find(item => item.id === selection.id)
      if (!task) return null
      const history = taskHistory(events, task.id)
      const owner = task.ownerId ? (task.ownerName || nodesById.get(task.ownerId)?.name || task.ownerId) : null
      return h(React.Fragment, null,
        h('dl', { className: 'dsh-atlas-facts' },
          h('dt', null, t('detail.status')),
          h('dd', null, h('span', { className: 'dsh-atlas-chip', 'data-tone': taskTone(task.status) }, t('task.status.' + task.status))),
          h('dt', null, t('detail.taskId')),
          h('dd', null, h('span', { className: 'dsh-atlas-code' }, task.id), ' ', h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, 'r' + task.revision)),
          h('dt', null, t('detail.owner')),
          h('dd', null, owner || t('detail.unowned')),
          task.blockedBy.length > 0 ? h(React.Fragment, null, h('dt', null, t('detail.blockedBy')), h('dd', null, h('div', { className: 'dsh-atlas-tags' }, task.blockedBy.map(id => h('span', { key: id, className: 'dsh-atlas-code' }, id))))) : null,
          task.writeScopes.length > 0 ? h(React.Fragment, null, h('dt', null, t('detail.writeScopes')), h('dd', null, h('div', { className: 'dsh-atlas-tags' }, task.writeScopes.map(scope => h('span', { key: scope, className: 'dsh-atlas-code' }, scope))))) : null),
        h('div', null,
          h('div', { className: 'dsh-atlas-section-label', style: { marginBottom: '3px' } }, t('detail.description')),
          h('p', { className: 'dsh-atlas-prose' }, task.description || t('detail.noDescription'))),
        history.length > 0 ? h('div', null,
          h('div', { className: 'dsh-atlas-section-label', style: { marginBottom: '2px' } }, t('detail.history')),
          h('ol', { className: 'dsh-atlas-history' }, history.map(event => h('li', { key: event.id },
            h('time', { dateTime: new Date(event.time).toISOString() }, formatClock(event.time)),
            h('span', null, t('task.action.' + event.action), ' · ', h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t('task.status.' + event.task.status) + ' · r' + event.task.revision)))))) : null)
    }

    function NodeDetail({ selection, nodes, nodesById, messages, settlements, tasks, visibleNodes, cutoff, live, t, nameFor }) {
      const node = nodesById.get(selection.id)
      if (!node) return null
      const status = statusAt(node, live, cutoff)
      const sent = messages.filter(event => event.from === node.id).length
      const received = messages.filter(event => event.to === node.id).length
      const settledCount = node.role === 'lead'
        ? settlements.filter(event => event.to === node.id).length
        : settlements.filter(event => event.from === node.id).length
      const owned = tasks.filter(task => task.ownerId === node.id).length
      const childNames = visibleNodes.filter(candidate => candidate.parentId === node.id).map(candidate => candidate.name)
      const parentName = node.parentId ? nameFor(node.parentId) : null
      const stopReason = status.stopReason
      return h(React.Fragment, null,
        h('dl', { className: 'dsh-atlas-facts' },
          h('dt', null, t('detail.role')), h('dd', null, node.role === 'lead' ? t('role.lead') : t('role.agent')),
          h('dt', null, t('detail.status')), h('dd', null,
            h('span', { className: 'dsh-atlas-chip', 'data-tone': statusTone(status.status) }, namedStatus(t, status.status)),
            stopReason ? h('span', { style: { marginInlineStart: '6px', color: 'var(--dsw-alias-label-secondary)' } }, namedStop(t, stopReason)) : null),
          node.role !== 'lead' ? h(React.Fragment, null,
            h('dt', null, t('detail.mode')), h('dd', null, t('mode.' + node.mode))) : null,
          node.label ? h(React.Fragment, null, h('dt', null, t('detail.label')), h('dd', null, node.label)) : null,
          parentName ? h(React.Fragment, null, h('dt', null, t('detail.parent')), h('dd', null, parentName)) : null,
          childNames.length > 0 ? h(React.Fragment, null, h('dt', null, t('detail.children')), h('dd', null, childNames.join('、'))) : null,
          h('dt', null, t('detail.session')), h('dd', null, h('span', { className: 'dsh-atlas-code' }, node.id)),
          h('dt', null, t('detail.created')), h('dd', null, formatDateTime(node.createdAt)),
          h('dt', null, t('detail.sent')), h('dd', null, String(sent)),
          h('dt', null, t('detail.received')), h('dd', null, String(received)),
          h('dt', null, t('detail.settlements')), h('dd', null, String(settledCount)),
          h('dt', null, t('detail.owned')), h('dd', null, String(owned))),
        node.readError ? h('div', { className: 'dsh-atlas-readerror', role: 'note' }, t('warning.nodeReadFailed')) : null)
    }

    function DetailCard({ selection, detailRef, headingRef, events, nodes, nodesById, messages, settlements, tasks, visibleNodes, cutoff, live, t, nameFor, onClose }) {
      if (!selection) {
        return null
      }
      let kicker = ''
      let title = ''
      if (selection.kind === 'node') {
        const node = nodesById.get(selection.id)
        kicker = t('detail.node')
        title = node ? node.name + (node.role === 'lead' ? ' · ' + t('role.lead') : '') : selection.id
      } else if (selection.kind === 'thread') {
        kicker = t('detail.thread')
        title = nameFor(selection.from) + ' → ' + nameFor(selection.to)
      } else if (selection.kind === 'task') {
        const task = tasks.find(item => item.id === selection.id)
        kicker = t('detail.task')
        title = task ? task.subject || task.id : selection.id
      }
      return h('section', { className: 'dsh-atlas-inspector dsh-atlas-detail', ref: detailRef, 'aria-label': kicker, 'aria-live': 'polite', role: 'region' },
        h('div', { className: 'dsh-atlas-detail-head' },
          h('div', { className: 'dsh-atlas-detail-headcopy' },
            h('span', { className: 'dsh-atlas-detail-kicker' }, kicker),
            h('h3', { className: 'dsh-atlas-detail-title', ref: headingRef, tabIndex: -1 }, title)),
          h('button', { type: 'button', className: 'dsh-atlas-close', 'aria-label': t('detail.close'), onClick: onClose }, h(IconClose))),
        h('div', { className: 'dsh-atlas-detail-body' },
          selection.kind === 'node' ? h(NodeDetail, { selection, nodes, nodesById, messages, settlements, tasks, visibleNodes, cutoff, live, t, nameFor }) : null,
          selection.kind === 'thread' ? h(ThreadDetail, { selection, events, nameFor, t }) : null,
          selection.kind === 'task' ? h(TaskDetail, { selection, tasks, events, nodesById, t }) : null))
    }

    function PixelMiniIcon({ node, size = 24 }) {
      if (!node) return null
      const avatar = pixelAvatarForNodeCached(node)
      return h('svg', { className: 'dsh-atlas-mini-avatar', width: size, height: size, viewBox: '0 0 16 16', shapeRendering: 'crispEdges', 'aria-hidden': true },
        avatar.rects.map((pixel, index) => h('rect', { key: index, x: pixel.x, y: pixel.y, width: pixel.w, height: 1, fill: pixel.fill })))
    }

    function EventStructuredDetail({ event, events, nodesById, visibleNodes, tasks, cutoff, live, t, nameFor }) {
      const fact = (key, label, value) => h(React.Fragment, { key }, h('dt', null, label), h('dd', null, value))
      const section = (key, title, meta, body) => h('section', { key, className: 'dsh-atlas-event-section' },
        h('div', { className: 'dsh-atlas-event-section-head' },
          h('span', { className: 'dsh-atlas-event-section-title' }, title),
          meta ? h('span', { className: 'dsh-atlas-event-section-meta' }, meta) : null),
        body)
      const party = id => {
        const node = nodesById.get(id)
        return h('span', { className: 'dsh-atlas-event-party' },
          node ? h(PixelMiniIcon, { node, size: 18 }) : null,
          h('span', null, nameFor(id)))
      }
      const bodyBlock = (text, className) => h('div', { className: 'dsh-atlas-event-body' + (className ? ' ' + className : '') }, text)

      if (event.type === 'message' || event.type === 'settlement') {
        const isMessage = event.type === 'message'
        const sameThread = events.filter(item => item.type === event.type && item.from === event.from && item.to === event.to)
        const others = sameThread.filter(item => item.id !== event.id)
        const facts = [
          fact('from', t('detail.from'), party(event.from)),
          fact('to', t('detail.to'), party(event.to)),
          fact('time', t('detail.time'), formatDateTime(event.time)),
        ]
        if (!isMessage) facts.splice(2, 0, fact('result', t('detail.result'),
          h('span', { className: 'dsh-atlas-chip', 'data-tone': statusTone(event.stopReason === 'completed' ? 'settled' : event.stopReason === 'error' ? 'error' : event.stopReason === 'aborted' ? 'aborted' : 'idle') }, event.stopReason ? namedStop(t, event.stopReason) : t('detail.none'))))
        const children = [
          h('dl', { key: 'facts', className: 'dsh-atlas-facts dsh-atlas-event-facts' }, facts),
        ]
        if (!isMessage) {
          children.push(section('summary', t('detail.summary'), null, bodyBlock(event.summary || namedStop(t, event.stopReason) || t('detail.none'))))
          children.push(section('notice', t('detail.noticeBody'), event.clipped ? t('detail.truncated') : null, bodyBlock(event.text || t('detail.messageEmpty'))))
        } else {
          children.push(section('body', t('detail.messageBody'), event.clipped ? t('detail.truncated') : null, bodyBlock(event.text || t('detail.messageEmpty'), event.text ? '' : 'is-empty')))
        }
        if (others.length > 0) {
          children.push(section('others', isMessage ? t('detail.relatedMessages') : t('detail.relatedSettlements'), t('detail.contextCount', { n: others.length }),
            h('div', { className: 'dsh-atlas-event-context' }, others.map(item => h('div', { key: item.id, className: 'dsh-atlas-event-context-row' },
              h('time', { dateTime: new Date(item.time).toISOString(), title: formatDateTime(item.time) }, formatClock(item.time)),
              h('span', { className: 'dsh-atlas-event-context-copy' },
                h('span', { className: 'dsh-atlas-event-context-route' }, nameFor(item.from) + ' → ' + nameFor(item.to)),
                h('span', { className: 'dsh-atlas-event-context-text' }, isMessage ? (item.text || t('detail.messageEmpty')) : (item.summary || (item.stopReason ? namedStop(t, item.stopReason) : '') || item.text || t('detail.none')))))))))
        }
        return h('div', { className: 'dsh-atlas-event-detail is-' + event.type }, children)
      }

      if (event.type === 'member') {
        const node = nodesById.get(event.childId)
        const roleKey = node ? avatarRoleFor(node) : (event.mode === 'external' ? 'external' : 'generic')
        const status = node ? statusAt(node, live, cutoff) : null
        const label = node?.label || event.label || t('detail.none')
        return h('div', { className: 'dsh-atlas-event-detail is-member' },
          h('div', { className: 'dsh-atlas-event-profile' },
            h('span', { className: 'dsh-atlas-event-avatar' }, h(PixelMiniIcon, { node: node || { id: event.childId, name: event.name, mode: event.mode, role: 'agent' }, size: 28 })),
            h('div', { className: 'dsh-atlas-event-profile-copy' },
              h('span', { className: 'dsh-atlas-event-profile-name' }, event.name),
              h('span', { className: 'dsh-atlas-event-profile-meta' }, t('avatarRole.' + roleKey) + ' · ' + t('mode.' + (node?.mode || event.mode || 'unknown'))))),
          h('dl', { className: 'dsh-atlas-facts dsh-atlas-event-facts' },
            fact('work', t('detail.workClass'), t('avatarRole.' + roleKey)),
            node ? fact('role', t('detail.role'), node.role === 'lead' ? t('role.lead') : t('role.agent')) : null,
            node && status ? fact('status', t('detail.status'), h('span', { className: 'dsh-atlas-chip', 'data-tone': statusTone(status.status) }, namedStatus(t, status.status))) : null,
            fact('mode', t('detail.mode'), t('mode.' + (node?.mode || event.mode || 'unknown'))),
            fact('label', t('detail.label'), label),
            fact('parent', t('detail.parent'), party(node?.parentId || event.parentId)),
            fact('session', t('detail.session'), h('span', { className: 'dsh-atlas-code' }, event.childId)),
            fact('created', t('detail.created'), formatDateTime(event.time))),
          node?.readError ? h('div', { className: 'dsh-atlas-readerror', role: 'note' }, t('warning.nodeReadFailed')) : null)
      }

      if (event.type === 'task') {
        const task = event.task || tasks.find(item => item.id === event.taskId) || null
        if (!task) return h('div', { className: 'dsh-atlas-event-detail is-task' }, h('p', { className: 'dsh-atlas-prose' }, t('detail.none')))
        const history = taskHistory(events, event.taskId)
        const owner = task.ownerId ? (task.ownerName || nodesById.get(task.ownerId)?.name || task.ownerId) : null
        const facts = [
          fact('id', t('detail.taskId'), h(React.Fragment, null, h('span', { className: 'dsh-atlas-code' }, task.id), ' ', h('span', { className: 'dsh-atlas-event-muted' }, 'r' + task.revision))),
          fact('action', t('detail.action'), t('task.action.' + event.action)),
          fact('owner', t('detail.owner'), owner ? (nodesById.get(task.ownerId) ? party(task.ownerId) : owner) : t('detail.unowned')),
          fact('time', t('detail.time'), formatDateTime(event.time)),
        ]
        if (task.blockedBy.length > 0) facts.push(fact('blocked', t('detail.blockedBy'), h('div', { className: 'dsh-atlas-tags' }, task.blockedBy.map(id => h('span', { key: id, className: 'dsh-atlas-code' }, id)))))
        if (task.writeScopes.length > 0) facts.push(fact('scopes', t('detail.writeScopes'), h('div', { className: 'dsh-atlas-tags' }, task.writeScopes.map(scope => h('span', { key: scope, className: 'dsh-atlas-code' }, scope)))))
        return h('div', { className: 'dsh-atlas-event-detail is-task' },
          h('div', { className: 'dsh-atlas-event-task-head' },
            h('span', { className: 'dsh-atlas-event-task-title' }, task.subject || task.id),
            h('span', { className: 'dsh-atlas-chip', 'data-tone': taskTone(task.status) }, t('task.status.' + task.status))),
          h('dl', { className: 'dsh-atlas-facts dsh-atlas-event-facts' }, facts),
          section('description', t('detail.description'), null, bodyBlock(task.description || t('detail.noDescription'), task.description ? '' : 'is-empty')),
          history.length > 0 ? section('history', t('detail.history'), t('detail.contextCount', { n: history.length }),
            h('ol', { className: 'dsh-atlas-history dsh-atlas-event-history' }, history.map(item => h('li', { key: item.id, className: item.id === event.id ? 'is-current' : '' },
              h('time', { dateTime: new Date(item.time).toISOString(), title: formatDateTime(item.time) }, formatClock(item.time)),
              h('span', { className: 'dsh-atlas-event-history-copy' },
                h('span', { className: 'dsh-atlas-event-history-action' }, t('task.action.' + item.action), item.id === event.id ? h('span', { className: 'dsh-atlas-event-current' }, t('detail.current')) : null),
                h('span', { className: 'dsh-atlas-event-history-meta' }, t('task.status.' + item.task.status) + ' · r' + item.task.revision)))))) : null)
      }
      return null
    }

    function Splash({ children, tone = 'status' }) {
      return h('div', { className: 'dsh-atlas' }, h('style', null, STYLES), h('div', { className: 'dsh-atlas-stack', role: tone === 'alert' ? 'alert' : 'status', 'aria-live': tone === 'alert' ? 'assertive' : 'polite' },
        h('div', { className: 'dsh-atlas-message' }, children)))
    }

    function useReducedMotion() {
      const [reduced, setReduced] = useState(() => {
        try {
          return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches === true
        } catch (_) { return false }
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

    function Panel({ sessionId, t, fetchAtlas, useTabInfo }) {
      const uid = useId().replace(/[^a-zA-Z0-9_-]/gu, '')
      const tabInfo = typeof useTabInfo === 'function' ? useTabInfo() : null
      const visible = tabInfo?.tab?.visible !== false
      const [data, setData] = useState(null)
      const [loadState, setLoadState] = useState('loading')
      const [errorText, setErrorText] = useState('')
      const [retryTick, setRetryTick] = useState(0)
      const [filter, setFilter] = useState('all')
      const [replayIndex, setReplayIndex] = useState(null)
      const [playing, setPlaying] = useState(false)
      const [speed, setSpeed] = useState(1)
      const [selection, setSelection] = useState(null)
      const [expandedEventId, setExpandedEventId] = useState(null)
      const [tasksOpen, setTasksOpen] = useState(true)
      const revisionRef = useRef(null)
      const dataRef = useRef(null)
      const detailRef = useRef(null)
      const detailHeadingRef = useRef(null)
      const triggerRef = useRef(null)
      const keyboardIntentRef = useRef(false)
      const reducedMotion = useReducedMotion()
      const [pulses, setPulses] = useState([])
      const liveSeenRef = useRef(null)
      const replaySeenRef = useRef(null)
      const pulseSeqRef = useRef(0)
      const pulseTimersRef = useRef(new Set())

      const clearPulseTimers = useCallback(() => {
        for (const timer of pulseTimersRef.current) clearTimeout(timer)
        pulseTimersRef.current.clear()
      }, [])

      // A new event becomes a short-lived light packet: its sender and receiver
      // bloom, the matching arc carries a comet, and the newest event row glows.
      const spawnPulses = useCallback(batch => {
        if (reducedMotion || !Array.isArray(batch) || batch.length === 0) return
        const created = batch.slice(-4).map((event, index) => ({
          key: 'pulse-' + (++pulseSeqRef.current),
          eventId: event.id,
          type: event.type,
          from: typeof event.from === 'string' ? event.from : null,
          to: typeof event.to === 'string' ? event.to : null,
          taskId: event.type === 'task' ? event.taskId : null,
          ownerId: event.type === 'task' ? (event.task?.ownerId ?? null) : null,
          nodeId: event.type === 'member' ? event.childId : null,
          outcome: event.type === 'settlement' ? (event.stopReason ?? null) : null,
          delay: index * 110,
        }))
        setPulses(current => [...current.slice(-12), ...created])
        const timer = setTimeout(() => {
          pulseTimersRef.current.delete(timer)
          const keys = new Set(created.map(pulse => pulse.key))
          setPulses(current => current.filter(pulse => !keys.has(pulse.key)))
        }, PULSE_MS + 500 + created.length * 110)
        pulseTimersRef.current.add(timer)
      }, [reducedMotion])

      useEffect(() => clearPulseTimers, [clearPulseTimers])

      const friendlyError = useCallback(error => {
        const keys = {
          'collab-atlas/forbidden': 'error.forbidden',
          'collab-atlas/session-not-found': 'error.session-not-found',
          'collab-atlas/session-unavailable': 'error.session-unavailable',
          'collab-atlas/unavailable': 'error.unavailable',
          'collab-atlas/invalid-request': 'error.invalid-request',
          'collab-atlas/read-failed': 'error.read-failed',
        }
        if (error?.code) return t(keys[error.code] ?? 'error.read-failed')
        return t('error.network')
      }, [t])

      // A new Session starts from a fresh live snapshot and clears view-only state.
      useEffect(() => {
        revisionRef.current = null
        dataRef.current = null
        setData(null)
        setLoadState('loading')
        setErrorText('')
        setFilter('all')
        setReplayIndex(null)
        setPlaying(false)
        setSelection(null)
        setExpandedEventId(null)
        setTasksOpen(true)
        clearPulseTimers()
        liveSeenRef.current = null
        replaySeenRef.current = null
        setPulses([])
      }, [sessionId, clearPulseTimers])

      useEffect(() => {
        if (!visible) return undefined
        let disposed = false
        let timer = null
        let controller = null
        const tick = async () => {
          if (disposed) return
          controller = new AbortController()
          try {
            const value = await fetchAtlas(sessionId, revisionRef.current, controller.signal)
            if (disposed) return
            if (value && value.unchanged === true) {
              if (!dataRef.current) {
                revisionRef.current = null
              } else {
                setLoadState(previous => previous === 'ready' ? previous : 'ready')
                setErrorText('')
              }
            } else if (value && typeof value.revision === 'string' && Array.isArray(value.nodes) && Array.isArray(value.events)) {
              revisionRef.current = value.revision
              dataRef.current = value
              setData(value)
              setLoadState('ready')
              setErrorText('')
            } else {
              const unexpected = new Error('Unexpected collaboration snapshot')
              unexpected.code = 'collab-atlas/read-failed'
              throw unexpected
            }
          } catch (error) {
            if (disposed || error?.name === 'AbortError') return
            setErrorText(friendlyError(error))
            setLoadState(previous => previous === 'ready' ? 'stale' : 'error')
          } finally {
            if (!disposed) timer = setTimeout(tick, POLL_MS)
          }
        }
        void tick()
        return () => {
          disposed = true
          if (timer) clearTimeout(timer)
          controller?.abort()
        }
      }, [sessionId, visible, retryTick, fetchAtlas, friendlyError])

      const events = data?.events ?? []
      const nodes = data?.nodes ?? []
      const nodeById = useMemo(() => new Map(nodes.map(node => [node.id, node])), [nodes])
      const nameFor = useCallback(id => {
        const node = nodeById.get(id)
        return node ? node.name : shorten(id, 14)
      }, [nodeById])

      const totals = data?.totals ?? { members: 1, messages: 0, settlements: 0, tasks: 0 }
      const kindForFilter = useMemo(() => ({
        all: () => true,
        message: event => event.type === 'message',
        settlement: event => event.type === 'settlement',
        task: event => event.type === 'task',
      }), [])
      const filtered = useMemo(() => events.filter(kindForFilter[filter] ?? kindForFilter.all), [events, filter, kindForFilter])
      const total = filtered.length
      const live = replayIndex === null
      const includedCount = live ? total : Math.max(0, Math.min(replayIndex, total))
      const included = useMemo(() => live ? filtered : filtered.slice(0, includedCount), [filtered, live, includedCount])

      // Live: every poll that brings newly committed events launches a pulse
      // for each new event (capped per poll so a burst stays readable).
      useEffect(() => {
        const previous = liveSeenRef.current
        const next = new Set(events.map(event => event.id))
        liveSeenRef.current = next
        if (previous === null || !live) return
        const fresh = events.filter(event => !previous.has(event.id) && (filter === 'all' || event.type === filter))
        if (fresh.length > 0) spawnPulses(fresh)
      }, [events, live, filter, spawnPulses])

      // Replay: stepping or playing a newly included event pulses it too, so
      // scrubbing the timeline shows the same message/transfer motion.
      useEffect(() => {
        if (live) {
          replaySeenRef.current = null
          return
        }
        const last = included.length > 0 ? included[included.length - 1] : null
        if (!last) {
          replaySeenRef.current = null
          return
        }
        const previousId = replaySeenRef.current
        replaySeenRef.current = last.id
        if (previousId === last.id) return
        spawnPulses([last])
      }, [included, live, spawnPulses])

      useEffect(() => {
        if (!playing) return undefined
        if (replayIndex === null || replayIndex >= total) {
          setPlaying(false)
          return undefined
        }
        const delay = Math.max(110, Math.round(900 / speed))
        const timer = setTimeout(() => {
          setReplayIndex(current => Math.min(total, (current ?? 0) + 1))
        }, delay)
        return () => clearTimeout(timer)
      }, [playing, replayIndex, total, speed])

      const atEnd = !live && includedCount >= total
      const cutoff = live || (atEnd && total > 0) ? Infinity : (included.length > 0 ? included[included.length - 1].time : -Infinity)
      const visibleNodes = useMemo(() => nodes.filter(node => node.role === 'lead' || cutoff === Infinity || node.createdAt <= cutoff), [nodes, cutoff])
      const visibleNodeIds = useMemo(() => new Set(visibleNodes.map(node => node.id)), [visibleNodes])
      const visibleById = useMemo(() => new Map(visibleNodes.map(node => [node.id, node])), [visibleNodes])

      const messages = useMemo(() => included.filter(event => event.type === 'message'), [included])
      const settlements = useMemo(() => included.filter(event => event.type === 'settlement'), [included])
      const tasks = useMemo(() => {
        if (live) {
          if (filter !== 'all' && filter !== 'task') return []
          return numberTaskIds(data?.tasks ?? [])
        }
        const current = new Map()
        for (const event of included) {
          if (event.type !== 'task') continue
          if (event.task.status === 'deleted') current.delete(event.taskId)
          else current.set(event.taskId, event.task)
        }
        return numberTaskIds([...current.values()])
      }, [data, live, filter, included])

      // Tasks now live in a native list below the canvas; the graph maps only the agent network.
      const layout = useMemo(() => layoutGraph(visibleNodes, []), [visibleNodes])
      const nodeStates = useMemo(() => {
        const map = new Map()
        for (const node of visibleNodes) map.set(node.id, statusAt(node, live, cutoff))
        return map
      }, [visibleNodes, live, cutoff])
      const nodeStatus = useCallback(node => nodeStates.get(node.id) ?? { status: node.status, stopReason: node.stopReason ?? null }, [nodeStates])

      const messagesByPair = useMemo(() => aggregateThreads(included, 'message'), [included])
      const settlementsByPair = useMemo(() => aggregateThreads(included, 'settlement'), [included])
      const hasRunning = visibleNodes.some(node => nodeStatus(node).status === 'running')

      const stats = {
        members: visibleNodes.length,
        messages: (filter === 'all' || filter === 'message') ? (live ? totals.messages : messages.length) : 0,
        settlements: (filter === 'all' || filter === 'settlement') ? (live ? totals.settlements : settlements.length) : 0,
        tasks: (filter === 'all' || filter === 'task') ? (live ? totals.tasks : tasks.length) : 0,
      }

      const filterCounts = useMemo(() => {
        const counts = { all: events.length, message: 0, settlement: 0, task: 0 }
        for (const event of events) {
          if (event.type === 'message' || event.type === 'settlement' || event.type === 'task') counts[event.type] += 1
        }
        return counts
      }, [events])
      const countForFilter = key => filterCounts[key] ?? 0

      const changeFilter = next => {
        setFilter(next)
        setReplayIndex(null)
        setPlaying(false)
        setSelection(null)
        setExpandedEventId(null)
      }
      const pause = () => setPlaying(false)
      const play = () => {
        if (total === 0) return
        if (playing) {
          setPlaying(false)
          return
        }
        if (replayIndex === null || replayIndex >= total) setReplayIndex(0)
        setPlaying(true)
      }
      const stepBack = () => {
        setPlaying(false)
        setReplayIndex(current => Math.max(0, (current === null ? total : current) - 1))
      }
      const stepForward = () => {
        setPlaying(false)
        const current = replayIndex === null ? total : replayIndex
        const next = Math.min(total, current + 1)
        setReplayIndex(next >= total ? null : next)
      }
      const backToLive = () => { setPlaying(false); setReplayIndex(null) }
      const onSlider = event => {
        const value = Number(event.target.value)
        setPlaying(false)
        setReplayIndex(!Number.isFinite(value) || value >= total ? null : Math.max(0, value))
      }

      // Selections are view-only; stepping into the past must not leave a future edge selected.
      useEffect(() => {
        if (!selection || !data) return
        if (selection.kind === 'node' && !visibleNodeIds.has(selection.id)) setSelection(null)
        if (selection.kind === 'task' && !tasks.some(task => task.id === selection.id)) setSelection(null)
        if (selection.kind === 'thread' && !included.some(event => event.type === selection.type && event.from === selection.from && event.to === selection.to)) setSelection(null)
      }, [selection, data, visibleNodeIds, tasks, included])

      useEffect(() => {
        if (expandedEventId && !included.some(event => event.id === expandedEventId)) setExpandedEventId(null)
      }, [expandedEventId, included])

      useEffect(() => {
        if (!selection) return
        const node = detailRef.current
        if (node && typeof node.scrollIntoView === 'function') {
          try { node.scrollIntoView({ block: 'nearest', behavior: 'auto' }) } catch (_) { /* unsupported optional UI ergonomic */ }
        }
        if (keyboardIntentRef.current) {
          keyboardIntentRef.current = false
          const heading = detailHeadingRef.current
          try { heading?.focus?.({ preventScroll: true }) } catch (_) { /* focus remains on the trigger */ }
        }
      }, [selection])

      const selectFromPointer = (next, event) => {
        triggerRef.current = event?.currentTarget ?? null
        keyboardIntentRef.current = event?.detail === 0
        setSelection(next)
      }

      const selectEvent = (item, event) => {
        if (item.type === 'member') {
          selectFromPointer({ kind: 'node', id: item.childId, sourceEventId: item.id }, event)
        } else if (item.type === 'task') {
          selectFromPointer({ kind: 'task', id: item.taskId, sourceEventId: item.id }, event)
        } else {
          selectFromPointer({ kind: 'thread', type: item.type, from: item.from, to: item.to, sourceEventId: item.id }, event)
        }
      }

      const onActivateKey = action => event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          triggerRef.current = event.currentTarget
          keyboardIntentRef.current = true
          action()
        }
      }

      const closeSelection = () => {
        const trigger = triggerRef.current
        triggerRef.current = null
        setSelection(null)
        const restore = () => {
          try { trigger?.focus?.({ preventScroll: true }) } catch (_) { /* trigger may have been replayed away */ }
        }
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(restore)
        else setTimeout(restore, 0)
      }

      const isThreadSelected = (type, from, to) => selection?.kind === 'thread' && selection.type === type && selection.from === from && selection.to === to
      const isEventSelected = event => {
        if (!selection) return false
        if (selection.kind === 'node') return (event.type === 'member' && event.childId === selection.id)
        if (selection.kind === 'task') return event.type === 'task' && event.taskId === selection.id
        if (selection.kind === 'thread') {
          if (selection.sourceEventId) return event.id === selection.sourceEventId
          return false
        }
        return false
      }

      const renderDefs = () => h('defs', null,
        h('marker', { id: uid + '-arrow-message', viewBox: '0 0 18 18', markerWidth: 16, markerHeight: 16, refX: 15, refY: 9, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' },
          h('path', { d: 'M1.5 2.2 16.2 9 1.5 15.8 5 9Z', className: 'dsh-atlas-arrow-message' })),
        h('marker', { id: uid + '-arrow-settlement', viewBox: '0 0 18 18', markerWidth: 16, markerHeight: 16, refX: 15, refY: 9, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' },
          h('path', { d: 'M1.5 2.2 16.2 9 1.5 15.8 5 9Z', className: 'dsh-atlas-arrow-settlement' })),
        h('marker', { id: uid + '-arrow-task', viewBox: '0 0 18 18', markerWidth: 14, markerHeight: 14, refX: 15, refY: 9, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' },
          h('path', { d: 'M1.5 3.2 15.2 9 1.5 14.8 4.4 9Z', className: 'dsh-atlas-arrow-task' })),
        h('marker', { id: uid + '-arrow-dep', viewBox: '0 0 18 18', markerWidth: 13, markerHeight: 13, refX: 15, refY: 9, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' },
          h('path', { d: 'M1.5 3.4 15.5 9 1.5 14.6 4.5 9Z', className: 'dsh-atlas-arrow-dep' })))

      const renderGraph = () => {
        const W = layout.width
        const H = layout.height
        const edgeEls = []
        const hitEls = []
        const countEls = []
        const taskEls = []
        const nodeEls = []
        const flowEls = []
        const rippleEls = []
        const taskRippleEls = []
        const cometEls = []
        const taskIds = new Set(tasks.map(task => task.id))
        // Active task pulses keyed by task id so the matching pill can bloom in sync.
        const taskPulseById = new Map()
        for (const pulse of pulses) {
          if (pulse.type === 'task' && pulse.taskId) taskPulseById.set(pulse.taskId, pulse)
        }

        // Orbit rings are not used by the layered view.
        const orbitEls = layout.orbits.map((orbit, index) => h('ellipse', {
          key: 'orbit-' + index, cx: layout.centerX, cy: layout.centerY, rx: orbit.rx, ry: orbit.ry, className: 'dsh-atlas-orbit',
        }))

        // Tree edges express the durable parent → child relationship.
        for (const node of visibleNodes) {
          if (node.role === 'lead' || !node.parentId) continue
          const from = layout.positions.get(node.parentId)
          const to = layout.positions.get(node.id)
          if (!from || !to) continue
          const curve = delegationCurve(from, to)
          if (!curve) continue
          edgeEls.push(h('path', {
            key: 'delegate-' + node.id, d: curve.d,
            className: 'dsh-atlas-edge is-delegation',
          }))
          flowEls.push(h('path', {
            key: 'flow-d-' + node.id, d: curve.d,
            className: 'dsh-atlas-edge-flow is-delegation', 'aria-hidden': true,
            style: { animationDelay: '-' + ((to.y * 0.013 + to.x * 0.007) % 5.2).toFixed(2) + 's' },
          }))
        }

        let messageFlowIndex = 0
        for (const thread of messagesByPair) {
          const from = layout.positions.get(thread.from)
          const to = layout.positions.get(thread.to)
          if (!from || !to || thread.from === thread.to) continue
          const arc = arcBetween(from, to, 6, 12, 27)
          if (!arc) continue
          const selected = isThreadSelected('message', thread.from, thread.to)
          const label = t('edge.messageAria', { from: nameFor(thread.from), to: nameFor(thread.to), n: thread.count })
          hitEls.push(h('path', {
            key: 'hit-m-' + thread.from + '-' + thread.to, d: arc.d, className: 'dsh-atlas-edge-hit',
            onClick: event => selectFromPointer({ kind: 'thread', type: 'message', from: thread.from, to: thread.to }, event),
          }))
          edgeEls.push(h('path', {
            key: 'm-' + thread.from + '-' + thread.to, d: arc.d, className: 'dsh-atlas-edge is-message' + (selected ? ' is-selected' : ''),
            markerEnd: 'url(#' + uid + '-arrow-message)', role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': selected,
            onClick: event => selectFromPointer({ kind: 'thread', type: 'message', from: thread.from, to: thread.to }, event),
            onKeyDown: onActivateKey(() => setSelection({ kind: 'thread', type: 'message', from: thread.from, to: thread.to })),
          }))
          flowEls.push(h('path', {
            key: 'flow-m-' + thread.from + '-' + thread.to, d: arc.d,
            className: 'dsh-atlas-edge-flow is-message', 'aria-hidden': true,
            style: { animationDelay: '-' + ((messageFlowIndex * 0.57) % 2.6).toFixed(2) + 's' },
          }))
          messageFlowIndex += 1
          if (thread.count > 1) {
            countEls.push(h('g', { key: 'mc-' + thread.from + '-' + thread.to, className: 'dsh-atlas-edge-count is-message', transform: 'translate(' + arc.midX + ' ' + arc.midY + ')' },
              h('rect', { x: -10, y: -9, width: 20, height: 18, rx: 5 }), h('text', null, String(thread.count))))
          }
        }

        let settlementFlowIndex = 0
        for (const thread of settlementsByPair) {
          const from = layout.positions.get(thread.from)
          const to = layout.positions.get(thread.to)
          if (!from || !to || thread.from === thread.to) continue
          const arc = arcBetween(from, to, 6, 12, 43)
          if (!arc) continue
          const selected = isThreadSelected('settlement', thread.from, thread.to)
          const label = t('edge.settlementAria', { from: nameFor(thread.from), to: nameFor(thread.to), n: thread.count })
          hitEls.push(h('path', {
            key: 'hit-s-' + thread.from + '-' + thread.to, d: arc.d, className: 'dsh-atlas-edge-hit',
            onClick: event => selectFromPointer({ kind: 'thread', type: 'settlement', from: thread.from, to: thread.to }, event),
          }))
          edgeEls.push(h('path', {
            key: 's-' + thread.from + '-' + thread.to, d: arc.d, className: 'dsh-atlas-edge is-settlement' + (selected ? ' is-selected' : ''),
            markerEnd: 'url(#' + uid + '-arrow-settlement)', role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': selected,
            onClick: event => selectFromPointer({ kind: 'thread', type: 'settlement', from: thread.from, to: thread.to }, event),
            onKeyDown: onActivateKey(() => setSelection({ kind: 'thread', type: 'settlement', from: thread.from, to: thread.to })),
          }))
          flowEls.push(h('path', {
            key: 'flow-s-' + thread.from + '-' + thread.to, d: arc.d,
            className: 'dsh-atlas-edge-flow is-settlement', 'aria-hidden': true,
            style: { animationDelay: '-' + ((settlementFlowIndex * 0.83) % 3.4).toFixed(2) + 's' },
          }))
          settlementFlowIndex += 1
          if (thread.count > 1) {
            countEls.push(h('g', { key: 'sc-' + thread.from + '-' + thread.to, className: 'dsh-atlas-edge-count is-settlement', transform: 'translate(' + arc.midX + ' ' + arc.midY + ')' },
              h('rect', { x: -10, y: -9, width: 20, height: 18, rx: 5 }), h('text', null, String(thread.count))))
          }
        }

        const receiptByNode = new Map()
        for (const pulse of pulses) {
          if (pulse.type === 'settlement' && pulse.to) receiptByNode.set(pulse.to, pulse)
        }
        const nodeFlashFor = nodeId => {
          let hit = null
          for (const pulse of pulses) {
            const delay = Math.max(0, pulse.delay || 0)
            if (pulse.type === 'task') {
              if ((pulse.ownerId || data?.rootId) === nodeId) return { delay, color: '--dsw-alias-chart-tools' }
              continue
            }
            let targetId = null
            let sourceId = null
            let color = '--dsw-alias-label-secondary'
            if (pulse.type === 'message' || pulse.type === 'settlement') {
              targetId = pulse.to
              sourceId = pulse.from
              color = pulse.type === 'message' ? '--dsw-alias-chart-messages' : '--dsw-alias-state-warn-primary'
            } else if (pulse.type === 'member') {
              targetId = pulse.nodeId
              sourceId = pulse.from
            }
            if (targetId === nodeId) hit = { delay: delay + COMET_ARRIVAL_MS, color }
            else if (!hit && sourceId === nodeId) hit = { delay, color }
          }
          return hit
        }

        for (const node of visibleNodes) {
          const pos = layout.positions.get(node.id)
          if (!pos) continue
          const state = nodeStatus(node)
          const selected = selection?.kind === 'node' && selection.id === node.id
          const label = t('node.aria', { name: node.name, status: namedStatus(t, state.status) })
          const avatar = pixelAvatarForNodeCached(node)
          const flash = nodeFlashFor(node.id)
          const receipt = receiptByNode.get(node.id) ?? null
          const r = pos.r
          const isLead = node.role === 'lead'
          const art = isLead ? 48 : 40
          const frame = r * 2
          nodeEls.push(h('g', {
            key: 'node-' + node.id,
            className: 'dsh-atlas-node pixel-node' + (selected ? ' is-selected' : '') + (flash ? ' is-flash' : '') + (receipt ? ' is-receipt' : ''),
            transform: 'translate(' + pos.x.toFixed(1) + ' ' + pos.y.toFixed(1) + ')',
            'data-role': node.role, 'data-status': state.status, 'data-mode': node.mode, 'data-class': avatar.roleKey,
            role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': selected,
            style: Object.assign({ '--flash-delay': ((flash?.delay) || 0) + 'ms' }, flash ? { '--flash-color': 'var(' + flash.color + ')' } : {}),
            onClick: event => selectFromPointer({ kind: 'node', id: node.id }, event),
            onKeyDown: onActivateKey(() => setSelection({ kind: 'node', id: node.id })),
          },
          h('title', null, label + (node.label ? ' — ' + node.label : '')),
          h('rect', { className: 'node-frame-bg', x: -r, y: -r, width: frame, height: frame, rx: 10 }),
          h('g', { className: 'node-portrait', transform: 'translate(' + (-art / 2) + ' ' + (-art / 2) + ') scale(' + (art / 16) + ')', shapeRendering: 'crispEdges', 'aria-hidden': true },
            avatar.rects.map((pixel, index) => h('rect', { key: index, x: pixel.x, y: pixel.y, width: pixel.w, height: 1, fill: pixel.fill }))),
          h('rect', { className: 'node-frame', x: -r, y: -r, width: frame, height: frame, rx: 10 }),
          h('g', { className: 'node-led', 'aria-hidden': true },
            h('rect', { className: 'node-led-bg', x: r - 12.5, y: r - 12.5, width: 13, height: 13, rx: 3.5 }),
            h('rect', { className: 'node-led-core', x: r - 9.5, y: r - 9.5, width: 7, height: 7, rx: 1.75 })),
          receipt ? h('g', { className: 'node-receipt', 'aria-hidden': true, 'data-outcome': receipt.outcome === 'completed' ? 'completed' : receipt.outcome === 'error' ? 'error' : 'other', transform: 'translate(' + (r - 1) + ' ' + (-r + 1) + ')', style: { '--receipt-delay': (((receipt.delay) || 0) + COMET_ARRIVAL_MS) + 'ms' } },
            h('g', { className: 'node-receipt-pop' },
              h('rect', { className: 'node-receipt-badge', x: -7.5, y: -7.5, width: 15, height: 15, rx: 4.5 }),
              receipt.outcome === 'completed'
                ? h('path', { className: 'node-receipt-glyph', d: 'M -3.2 0.1 L -1 2.3 L 3.3 -2.1' })
                : h('path', { className: 'node-receipt-glyph', d: 'M 0 -3.4 V 0.8 M 0 2.6 V 2.8' }))) : null,
          h('text', { className: 'node-label', x: 0, y: r + 22 }, shorten(node.name, 16))))
        }

        const pushPacket = (key, type, d, delay) => {
          if (reducedMotion) return
          const settlement = type === 'settlement'
          const size = settlement ? 7 : 6
          const trail = settlement ? 10 : 7.5
          cometEls.push(h('g', {
            key: 'comet-' + key, className: 'dsh-atlas-comet is-' + type,
            style: { animationDelay: delay + 'ms' },
          },
          h('rect', { className: 'comet-trail', x: -(size / 2 + trail + 0.75), y: -1.25, width: trail, height: 2.5, rx: 1.25 }),
          settlement ? h('rect', { className: 'comet-echo', x: -(size / 2 + trail + 5.5), y: -1.25, width: 3.5, height: 2.5, rx: 1.25 }) : null,
          h('rect', { className: 'comet-core', x: -size / 2, y: -size / 2, width: size, height: size, rx: 1.25 }),
          h('animateMotion', { path: d, dur: COMET_TRAVEL_MS + 'ms', begin: delay + 'ms', fill: 'freeze', calcMode: 'linear', rotate: 'auto' })))
        }

        // Restrained data flow: a small pixel signal with a thin trail moves
        // along the pathway; the source/target tiles flash their borders once.
        for (const pulse of pulses) {
          const delay = Math.max(0, pulse.delay || 0)
          if (pulse.type === 'message' || pulse.type === 'settlement') {
            const from = layout.positions.get(pulse.from)
            const to = layout.positions.get(pulse.to)
            if (!from || !to || pulse.from === pulse.to) continue
            const arc = arcBetween(from, to, 6, 12, pulse.type === 'message' ? 27 : 43)
            if (!arc) continue
            pushPacket(pulse.key, pulse.type, arc.d, delay)
          } else if (pulse.type === 'member') {
            const parent = pulse.from ? layout.positions.get(pulse.from) : null
            const child = pulse.nodeId ? layout.positions.get(pulse.nodeId) : null
            if (!parent || !child) continue
            const d = 'M ' + parent.x.toFixed(1) + ' ' + parent.y.toFixed(1) + ' L ' + child.x.toFixed(1) + ' ' + child.y.toFixed(1)
            pushPacket(pulse.key, 'member', d, delay)
          }
        }

        return h('div', { className: 'dsh-atlas-mapwrap' },
          h('svg', { className: 'dsh-atlas-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': t('map.aria', { n: visibleNodes.length }), 'data-flowing': live && !reducedMotion ? 'true' : 'false' },
            renderDefs(),
            orbitEls,
            h('g', { 'aria-hidden': true }, edgeEls.filter(el => el.props.className?.includes('is-delegation') || el.props.className?.includes('is-task-owner') || el.props.className?.includes('is-task-dep'))),
            h('g', { 'aria-hidden': true }, hitEls),
            edgeEls.filter(el => el.props.className?.includes('is-message') || el.props.className?.includes('is-settlement')),
            h('g', { className: 'dsh-atlas-flow-layer', 'aria-hidden': true }, flowEls),
            countEls,
            h('g', { 'aria-hidden': true }, nodeEls.filter(el => el.type === 'text')),
            nodeEls.filter(el => el.type !== 'text'),
            h('g', { className: 'dsh-atlas-fx', 'aria-hidden': true }, cometEls)))
      }

      if (!data && (loadState === 'loading' || loadState === 'ready')) {
        return h(Splash, null, h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          h(Glyph, { size: 17 }),
          h('span', null, t('loading'))))
      }
      if (!data && loadState === 'error') {
        return h(Splash, { tone: 'alert' },
          h('div', { 'data-tone': 'error' }, h('strong', null, t('error.title')), errorText ? h('div', null, errorText) : null,
            h('button', { type: 'button', className: 'dsh-atlas-retry', onClick: () => { setLoadState('loading'); setRetryTick(value => value + 1) } }, t('retry'))))
      }
      if (!data) return h(Splash, null, t('loading'))

      const filters = ['all', 'message', 'settlement', 'task']
      const eventTitle = event => {
        if (event.type === 'member') return nameFor(event.parentId) + ' → ' + event.name
        if (event.type === 'message' || event.type === 'settlement') return nameFor(event.from) + ' → ' + nameFor(event.to)
        return event.taskId + ' · ' + t('task.action.' + event.action)
      }
      const eventPreview = event => {
        if (event.type === 'member') return event.label || t('event.memberDefault')
        if (event.type === 'message') return event.preview || t('detail.messageEmpty')
        if (event.type === 'settlement') return event.summary || namedStop(t, event.stopReason) || t('event.settlement')
        return event.task.subject || event.taskId
      }
      const eventKind = event => t('event.' + event.type)
      const displayedEvents = included.slice().reverse()
      const threadEvents = included
      const selectedVisible = selection && (
        (selection.kind === 'node' && visibleById.has(selection.id))
        || (selection.kind === 'task' && tasks.some(task => task.id === selection.id))
        || (selection.kind === 'thread' && included.some(event => event.type === selection.type && event.from === selection.from && event.to === selection.to))
      )

      const headerSubtitle = data.nodes?.find(node => node.id === data.rootId)?.sessionTitle || t('subtitle')
      const rootIsRunning = visibleById.has(data.rootId) && nodeStatus(visibleById.get(data.rootId) ?? { status: 'idle' }).status === 'running'
      const hasActiveWorker = hasRunning || rootIsRunning
      const liveIndicator = live && hasActiveWorker
      const badgeLabel = live ? (liveIndicator ? t('live') : t('idle')) : t('replay.label')
      const freshEventIds = new Set(pulses.map(pulse => pulse.eventId).filter(Boolean))

      const taskPulseById = new Map()
      for (const pulse of pulses) {
        if (pulse.type === 'task' && pulse.taskId) taskPulseById.set(pulse.taskId, pulse)
      }
      const runningCount = visibleNodes.filter(node => nodeStatus(node).status === 'running').length
      const toggleEvent = (event, domEvent) => {
        triggerRef.current = domEvent?.currentTarget ?? null
        keyboardIntentRef.current = domEvent?.detail === 0
        setExpandedEventId(current => current === event.id ? null : event.id)
      }
      const renderEventDetail = event => h(EventStructuredDetail, {
        event, events: threadEvents, nodesById: visibleById, visibleNodes, tasks, cutoff, live, t, nameFor,
      })
      return h('div', { className: 'dsh-atlas' },
        h('style', null, STYLES),
        h('div', { className: 'dsh-atlas-stack' },
          h('header', { className: 'dsh-atlas-header' },
            h('div', { className: 'dsh-atlas-heading' },
              h('h2', { className: 'dsh-atlas-title' }, t('title')),
              h('span', { className: 'dsh-atlas-subtitle', title: headerSubtitle }, headerSubtitle)),
            h('div', { className: 'dsh-atlas-header-status' },
              h('span', { className: 'dsh-atlas-live', 'data-running': liveIndicator },
                h('span', { className: 'dsh-atlas-live-dot', 'aria-hidden': true }),
                badgeLabel),
              h('span', { className: 'dsh-atlas-readonly', title: t('readonly') }, t('readonlyShort')))),

          loadState === 'stale' ? h('div', { className: 'dsh-atlas-message', 'data-tone': 'warn', role: 'status' }, t('stale')) : null,
          data.truncated?.activity
            ? h('div', { className: 'dsh-atlas-message', 'data-tone': 'warn', role: 'status' }, t('events.clipped', { n: data.truncated?.omittedActivityCount ?? data.truncated?.omitted ?? 0 }))
            : null,

          h('section', { className: 'dsh-atlas-controls', 'aria-label': t('filters.label') },
            h('div', { className: 'dsh-atlas-filters', role: 'group', 'aria-label': t('filters.label') },
              filters.map(key => h('button', {
                key, type: 'button', className: 'dsh-atlas-filter', 'data-filter': key, 'aria-pressed': filter === key,
                onClick: () => changeFilter(key),
              }, t('filter.' + key), h('span', { className: 'dsh-atlas-filter-count' }, String(countForFilter(key)))))),
            h('div', { className: 'dsh-atlas-replay' },
              h('div', { className: 'dsh-atlas-replay-row' },
                h('span', { className: 'dsh-atlas-section-label' }, t('replay.label')),
                h('div', { className: 'dsh-atlas-replay-buttons' },
                  h('button', { type: 'button', className: 'dsh-atlas-iconbtn', 'aria-label': t('replay.back'), title: t('replay.back'), disabled: total === 0 || live && total === 0 || includedCount === 0, onClick: stepBack }, h(IconBack)),
                  h('button', { type: 'button', className: 'dsh-atlas-iconbtn', 'data-primary': true, 'aria-label': playing ? t('replay.pause') : t('replay.play'), title: playing ? t('replay.pause') : t('replay.play'), disabled: total === 0, onClick: play }, playing ? h(IconPause) : h(IconPlay)),
                  h('button', { type: 'button', className: 'dsh-atlas-iconbtn', 'aria-label': t('replay.forward'), title: t('replay.forward'), disabled: total === 0 || live || includedCount >= total, onClick: stepForward }, h(IconForward))),
                h('input', {
                  className: 'dsh-atlas-slider', type: 'range', min: 0, max: Math.max(0, total), step: 1, value: includedCount,
                  disabled: total === 0, 'aria-label': t('replay.label'), 'aria-valuetext': live ? t('replay.following') : t('replay.position', { index: includedCount, total }),
                  onChange: onSlider,
                }),
                h('button', {
                  type: 'button', className: 'dsh-atlas-livebtn', 'data-live': live, 'aria-label': t('replay.live'), title: t('replay.live'),
                  disabled: live, onClick: backToLive,
                }, h(IconLive), h('span', null, t('replay.live'))),
                h('button', {
                  type: 'button', className: 'dsh-atlas-speed', 'aria-label': t('replay.speed', { n: speed }), title: t('replay.speed', { n: speed }),
                  onClick: () => setSpeed(value => value === 1 ? 2 : value === 2 ? 4 : 1),
                }, speed + '×')))),

          h('section', { className: 'dsh-atlas-map', 'aria-label': t('map.title') },
            h('div', { className: 'dsh-atlas-map-head' },
              h('div', { className: 'dsh-atlas-map-heading' },
                h('span', { className: 'dsh-atlas-map-title' }, t('map.title')),
                h('span', { className: 'dsh-atlas-map-meta' }, t('map.membersRunning', { n: visibleNodes.length, running: runningCount }))),
              h('div', { className: 'dsh-atlas-legend', 'aria-hidden': true },
                h('span', null, h('i', { className: 'dsh-atlas-legend-swatch is-delegate' }), t('legend.delegation')),
                (filter === 'all' || filter === 'message') ? h('span', null, h('i', { className: 'dsh-atlas-legend-swatch is-message' }), t('legend.message')) : null,
                (filter === 'all' || filter === 'settlement') ? h('span', null, h('i', { className: 'dsh-atlas-legend-swatch is-settlement is-dashed' }), t('legend.settlement')) : null)),
            renderGraph()),

          tasks.length > 0 ? h('section', { className: 'dsh-atlas-tasks', 'aria-label': t('map.tasks') },
            h('button', { type: 'button', className: 'dsh-atlas-tasks-toggle', 'aria-expanded': tasksOpen, onClick: () => setTasksOpen(value => !value) },
              h('span', { className: 'dsh-atlas-section-title' }, t('map.tasks')),
              h('span', { className: 'dsh-atlas-section-count' }, t('map.tasksCount', { n: tasks.length })),
              h(IconChevron, { open: tasksOpen })),
            tasksOpen ? h('div', { className: 'dsh-atlas-task-list' }, tasks.map(task => {
              const selected = selection?.kind === 'task' && selection.id === task.id
              const pulse = taskPulseById.get(task.id) ?? null
              const blocked = task.status === 'pending' && task.blockedBy.length > 0
              return h('button', {
                key: task.id, type: 'button', className: 'dsh-atlas-task-row' + (selected ? ' is-selected' : '') + (pulse ? ' is-fresh' : ''),
                'data-status': task.status, 'data-blocked': blocked, 'aria-pressed': selected,
                ...(pulse ? { style: { '--row-delay': ((pulse.delay || 0) + COMET_ARRIVAL_MS) + 'ms' } } : {}),
                onClick: domEvent => selectFromPointer({ kind: 'task', id: task.id }, domEvent),
              },
              h('span', { className: 'dsh-atlas-task-row-dot', 'aria-hidden': true }),
              h('span', { className: 'dsh-atlas-task-row-id' }, task.id),
              h('span', { className: 'dsh-atlas-task-row-title' }, task.subject || task.id),
              h('span', { className: 'dsh-atlas-task-row-status' }, t('task.status.' + task.status)))
            })) : null) : null,

          selectedVisible ? h(DetailCard, {
            selection, detailRef, headingRef: detailHeadingRef, events: threadEvents, nodes, nodesById: visibleById,
            messages, settlements, tasks, visibleNodes, cutoff, live, t, nameFor, onClose: closeSelection,
          }) : null,

          h('section', { className: 'dsh-atlas-events', 'aria-label': t('events.title') },
            h('div', { className: 'dsh-atlas-events-head' },
              h('span', { className: 'dsh-atlas-events-title' }, t('events.title')),
              h('span', { className: 'dsh-atlas-events-count' }, t('events.count', { shown: includedCount, total }))),
            displayedEvents.length === 0
              ? h('div', { className: 'dsh-atlas-event-empty' },
                h('strong', null, total === 0 ? (filter === 'all' ? t('events.empty') : t('events.emptyFilter')) : t('events.atStart')),
                total === 0 && filter === 'all' ? h('span', null, t('events.emptyHint')) : null)
              : h('div', { className: 'dsh-atlas-eventlist' },
                displayedEvents.map(event => {
                  const expanded = expandedEventId === event.id
                  const detailId = uid + '-event-' + String(event.id).replace(/[^a-zA-Z0-9_-]/gu, '')
                  return h('div', { key: event.id, className: 'dsh-atlas-event-item' + (expanded ? ' is-expanded' : '') },
                    h('button', {
                      type: 'button', className: 'dsh-atlas-event' + (freshEventIds.has(event.id) ? ' is-fresh' : '') + (expanded ? ' is-expanded' : ''),
                      'data-kind': event.type,
                      'data-fresh': freshEventIds.has(event.id) ? 'true' : undefined,
                      'aria-expanded': expanded, 'aria-controls': expanded ? detailId : undefined,
                      onClick: domEvent => toggleEvent(event, domEvent),
                    },
                    h('span', { className: 'dsh-atlas-event-icon' }, h(EventTypeGlyph, { type: event.type })),
                    h('span', { className: 'dsh-atlas-event-copy' },
                      h('span', { className: 'dsh-atlas-event-line' },
                        h('span', { className: 'dsh-atlas-event-kind' }, eventKind(event)),
                        h('span', { className: 'dsh-atlas-event-title' }, eventTitle(event))),
                      h('span', { className: 'dsh-atlas-event-preview' }, eventPreview(event))),
                    h('time', { dateTime: new Date(event.time).toISOString(), title: formatDateTime(event.time) }, formatClock(event.time))),
                    expanded ? h('div', { className: 'dsh-atlas-event-expand', id: detailId, 'data-kind': event.type }, renderEventDetail(event)) : null)
                }))),

          h('footer', { className: 'dsh-atlas-footer' },
            data.generatedAt ? h('span', null, '↻ ' + formatClock(data.generatedAt)) : h('span', null, t('readonly'))),
          data.warnings?.some(item => item.code === 'session-read-failed')
            ? h('div', { className: 'dsh-atlas-message dsh-atlas-footer-warning', 'data-tone': 'warn', role: 'status' },
              (data.warnings ?? []).filter(item => item.code === 'session-read-failed').map((item, index) =>
                h('div', { key: item.sessionId ?? index }, t('warning.readFailed', { name: nameFor(item.sessionId) }))))
            : null))
    }

    return {
      inject: ['slots', 'locale', 'sidebarRightTabs', 'sidebarRight', 'connection'],
      apply(ctx) {
        const sidebar = ctx.sidebarRight
        const tabs = ctx.sidebarRightTabs
        const connection = ctx.connection
        const t = ctx.locale.bind(NS)

        const fetchAtlas = async (sessionId, revision, signal) => {
          const result = await connection.rpc.call(CHANNEL, 'snapshot', { sessionId, revision: revision ?? null }, signal)
          if (!result || result.ok !== true) {
            const error = new Error(result?.error?.message || 'Unable to read collaboration data.')
            error.code = result?.error?.code || 'collab-atlas/read-failed'
            throw error
          }
          return result.value
        }

        ctx.effect(() => {
          let disposed = false
          let stopMounted = null
          let stopInventory = null
          const observedOpen = new Set()
          const dismissed = new Set()
          const disposers = []
          const disposeAll = () => {
            while (disposers.length > 0) {
              const dispose = disposers.pop()
              try { dispose?.() } catch (_) { /* cleanup continues for independent registrations */ }
            }
          }
          try {
            disposers.push(ctx.locale.register(NS, { zh, en }))
            disposers.push(tabs.register({
              id: ID,
              kind: KIND,
              priority: 'extension',
              title: () => t('title'),
              guide: [{
                id: 'collab-atlas',
                order: 65,
                title: () => t('title'),
                description: () => t('guideDesc'),
                icon: Glyph,
              }],
            }))
            disposers.push(ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
              name: 'sidebar.right.pane.tab.title',
              key: ID,
              locale: NS,
            }, AtlasTitle)))
            disposers.push(ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
              name: 'sidebar.right.pane.tab',
              key: ID,
              locale: NS,
              inject: () => ({ fetchAtlas }),
            }, Panel)))

            // Open once for each on-screen Session. A tab the user closes is
            // remembered for this plugin lifetime and is never reopened by the
            // follower; switching to another Session may open its own tab once.
            const autoOpen = () => {
              if (disposed) return
              const sessionId = sidebar.mounted.getSnapshot()
              if (sessionId === undefined || dismissed.has(sessionId)) return
              const open = sidebar.openTabs.getSnapshot()
              if (open.some(tab => tab.sessionId === sessionId && tab.kind === KIND)) {
                observedOpen.add(sessionId)
                return
              }
              sidebar.openTabIn(sessionId, KIND)
              // A Session whose layout store is still being adopted ignores the
              // first attempt; the inventory callback retries once it exists.
              if (sidebar.openTabs.getSnapshot().some(tab => tab.sessionId === sessionId && tab.kind === KIND)) {
                observedOpen.add(sessionId)
              }
            }
            const followInventory = () => {
              if (disposed) return
              const open = sidebar.openTabs.getSnapshot()
              for (const sessionId of [...observedOpen]) {
                if (!open.some(tab => tab.sessionId === sessionId && tab.kind === KIND)) {
                  dismissed.add(sessionId)
                  observedOpen.delete(sessionId)
                }
              }
              autoOpen()
            }
            stopMounted = sidebar.mounted.subscribe(autoOpen)
            stopInventory = sidebar.openTabs.subscribe(followInventory)
            autoOpen()
          } catch (error) {
            // Partial setup is rolled back before surfacing the wiring error.
            stopInventory?.()
            stopMounted?.()
            disposeAll()
            throw error
          }

          return () => {
            // 1. Stop automatic opening and inventory observation first.
            disposed = true
            stopMounted?.()
            stopInventory?.()
            stopMounted = null
            stopInventory = null
            // 2. Close only occurrences whose kind is exactly this plugin's.
            try {
              for (const tab of sidebar.openTabs.getSnapshot()) {
                if (tab.kind === KIND) sidebar.closeIn(tab.sessionId, tab.tabId)
              }
            } catch (_) { /* slot/type disposers still run below */ }
            // 3. Remove this plugin's slots, locale and tab type.
            disposeAll()
          }
        }, 'collab-atlas: read-only sidebar panel')
      },
    }
  },
})
