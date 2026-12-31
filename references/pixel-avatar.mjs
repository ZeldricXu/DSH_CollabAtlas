/**
 * Procedural 16×16 pixel WORK-TOOL icons for Collab Atlas agent classes.
 * No humanoid portraits and no emoji: every node avatar is a crisp pixel-art
 * workbench symbol (crown, magnifier, spectacles, wrench, shield, palette,
 * pencil, rocket, chip), drawn as merged SVG rect runs.
 */

export const AVATAR_ROLES = ['lead', 'explorer', 'reviewer', 'builder', 'checker', 'designer', 'writer', 'external', 'generic']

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

export function avatarRoleFor(node) {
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

export function avatarPalette(roleKey, seed = '') {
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
export function makeAvatar(roleKey, seed = '') {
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

export function pixelAvatarForNode(node) {
  const roleKey = avatarRoleFor(node)
  return makeAvatar(roleKey, `${node?.id || node?.name || ''}`)
}
