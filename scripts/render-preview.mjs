/**
 * Render docs/preview.svg from the deterministic test fixture using the real
 * client layout + model functions. Run: node scripts/render-preview.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadClient } from '../test/helpers/client-harness.mjs'
import { makeFixture } from '../test/helpers/fixture.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { internals: I } = loadClient()
const fx = makeFixture()
const model = I.buildAtlasModel(fx.list, fx.ROOT_ID)
const layout = I.layoutTree(model.nodes)
const now = 6000

const W = 780
const H = 660
const OX = 80
const OY = 76
const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const out = []
out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="'Segoe UI','Microsoft YaHei',system-ui,sans-serif">`)
out.push('<defs><radialGradient id="grid" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#20283a"/><stop offset="1" stop-color="#12151c"/></radialGradient></defs>')
out.push(`<rect width="${W}" height="${H}" rx="14" fill="url(#grid)"/>`)
out.push(`<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="none" stroke="#2a3345"/>`)
out.push(`<text x="20" y="30" fill="#e6e9f0" font-size="16" font-weight="700">✦ 协作视图 <tspan fill="#3fb950" font-size="10" font-weight="600"> ● LIVE</tspan></text>`)
out.push(`<g font-size="11" fill="#a9b1c1"><rect x="150" y="15" rx="6" width="104" height="21" fill="#1d2027" stroke="#303746"/><text x="160" y="30">运行中 2/5</text><rect x="260" y="15" rx="6" width="84" height="21" fill="#1d2027" stroke="#303746"/><text x="270" y="30">任务 2/5</text><rect x="350" y="15" rx="6" width="88" height="21" fill="#1d2027" stroke="#303746"/><text x="360" y="30">3.2k tok</text></g>`)
out.push(`<text x="20" y="55" fill="#e6e9f0" font-size="12" font-weight="600">协作图</text><text x="78" y="55" fill="#7d8699" font-size="12">任务</text><line x1="14" y1="65" x2="${W - 14}" y2="65" stroke="#2a3345"/>`)

// Edges
out.push(`<g transform="translate(${OX},${OY})">`)
for (const edge of model.edges) {
  if (edge.kind === 'lineage') {
    const d = I.lineagePath(layout.positions[edge.from], layout.positions[edge.to])
    out.push(`<path d="${d}" fill="none" stroke="#3a4357" stroke-width="1.6"/>`)
  }
}
for (const edge of model.edges) {
  if (edge.kind === 'message' || edge.kind === 'settled') {
    if (edge.at > now || now - edge.at > 12000) continue
    const d = I.messagePath(layout.positions[edge.from], layout.positions[edge.to])
    const opacity = Math.max(0.2, 1 - (now - edge.at) / 12000).toFixed(2)
    const stroke = edge.kind === 'settled' ? '#d29922' : '#6ea8fe'
    out.push(`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-dasharray="${edge.kind === 'settled' ? '2 4' : '3 4'}" opacity="${opacity}"/>`)
  }
}
// Comets near the fixture "now": reviewer and ext-1 settlements.
for (const sig of model.signals) {
  if (sig.kind !== 'settled' || sig.at > now || now - sig.at > 1100) continue
  const from = layout.positions[sig.actorId]
  const to = layout.positions[sig.targetId]
  const x = (from.x + to.x) / 2 + 176 / 2
  const y = (from.y + to.y) / 2 + 76 / 2 - 18
  out.push(`<circle cx="${x}" cy="${y}" r="4" fill="#f0b429" opacity=".95"/>`)
}
const palette = { running: '#6ea8fe', idle: '#3fb950', error: '#f85149', stopped: '#d29922', external: '#8b949e', pending: '#8b949e', unknown: '#7d8699' }
for (const node of model.nodes) {
  const pos = layout.positions[node.id]
  const accent = palette[node.status] || '#8b949e'
  const dash = node.mode === 'external' ? ' stroke-dasharray="5 4"' : ''
  const owner = I.colorFor(node.id)
  out.push(`<g transform="translate(${pos.x},${pos.y})">`)
  out.push(`<rect width="176" height="76" rx="10" fill="#1d2027" stroke="#3a4357"${dash}/>`)
  out.push(`<rect width="4" height="76" rx="2" fill="${esc(owner)}"/>`)
  out.push(`<circle cx="18" cy="19" r="4" fill="${accent}"/>`)
  out.push(`<text x="28" y="23" fill="#e6e9f0" font-size="12" font-weight="700">${esc(node.fullName)}</text>`)
  if (node.taskIds.length) out.push(`<rect x="128" y="11" width="38" height="16" rx="8" fill="#7c5cff" fill-opacity=".22" stroke="#7c5cff" stroke-opacity=".6"/><text x="137" y="23" fill="#c4b5fd" font-size="9.5" font-weight="700">${esc(I.formatTaskId(node.taskIds[0]))}</text>`)
  out.push(`<text x="12" y="44" fill="#a9b1c1" font-size="11">${esc(I.activityText(node, I.translator('zh'), now))}</text>`)
  out.push(`<text x="12" y="63" fill="#7d8699" font-size="10.5">${esc(I.statusLabel(node, I.translator('zh')))}</text>`)
  out.push(`<text x="164" y="63" fill="#7d8699" font-size="10.5" text-anchor="end">${esc(node.tokenTotal ? I.formatTokens(node.tokenTotal) + ' tok' : I.formatDuration(I.nodeElapsed(node, now)))}</text>`)
  out.push('</g>')
}
out.push('</g>')

// Timeline strip
const ty = OY + layout.height + 8
out.push(`<line x1="14" y1="${ty}" x2="${W - 14}" y2="${ty}" stroke="#2a3345"/>`)
out.push(`<text x="20" y="${ty + 22}" fill="#a9b1c1" font-size="11" font-weight="700">事件流</text>`)
out.push(`<rect x="${W - 250}" y="${ty + 10}" width="232" height="6" rx="3" fill="#2a3345"/><circle cx="${W - 52}" cy="${ty + 13}" r="6" fill="#6ea8fe"/>`)
out.push(`<text x="${W - 240}" y="${ty + 32}" fill="#3fb950" font-size="10">● LIVE · 可拖动回放</text>`)
const rows = model.signals.filter(sig => sig.kind !== 'tool-start').slice(-6)
let ry = ty + 58
const zh = I.translator('zh')
const colors = { message: '#6ea8fe', settled: '#d29922', task: '#c4b5fd', spawn: '#3fb950', activity: '#7d8699' }
for (const sig of rows) {
  const color = colors[I.signalCategory(sig)] || '#7d8699'
  out.push(`<text x="20" y="${ry}" fill="#7d8699" font-size="10">${esc(I.formatClock(sig.at))}</text>`)
  out.push(`<text x="78" y="${ry}" fill="${color}" font-size="10.5">${esc(I.signalIcon(sig))}</text>`)
  let text = I.describeSignal(sig, model.nodeMap, zh)
  if (text.length > 84) text = text.slice(0, 83) + '…'
  out.push(`<text x="96" y="${ry}" fill="${color === '#7d8699' ? '#a9b1c1' : '#e6e9f0'}" font-size="10.5">${esc(text)}</text>`)
  ry += 20
}
out.push('</svg>')

fs.writeFileSync(path.join(root, 'docs', 'preview.svg'), `${out.join('\n')}\n`, 'utf8')
console.log('wrote docs/preview.svg', fs.statSync(path.join(root, 'docs', 'preview.svg')).size, 'bytes')
