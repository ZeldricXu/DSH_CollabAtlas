import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { AVATAR_ROLES, makeAvatar } from '../references/pixel-avatar.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const cell = 136
const roles = [...AVATAR_ROLES, ...AVATAR_ROLES.slice(1, 5)]
const cols = 7
const rows = Math.ceil(roles.length / cols)
const W = cols * cell
const H = rows * cell + 20
const out = [`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="'Segoe UI','Microsoft YaHei',sans-serif">`]
out.push(`<rect width="${W}" height="${H}" fill="#12151d"/>`)
roles.forEach((role, i) => {
  const col = i % cols
  const row = Math.floor(i / cols)
  const cx = col * cell + cell / 2
  const cy = row * cell + 62
  const seed = i >= AVATAR_ROLES.length ? `seed-${i}` : role
  const avatar = makeAvatar(role, seed)
  const frame = 82
  out.push(`<g transform="translate(${cx},${cy})">`)
  out.push(`<rect x="${-frame / 2 - 4}" y="${-frame / 2 - 4}" width="${frame + 8}" height="${frame + 8}" rx="17" fill="${avatar.primary}" opacity=".22" filter="blur(7px)"/>`)
  out.push(`<rect x="${-frame / 2}" y="${-frame / 2}" width="${frame}" height="${frame}" rx="15" fill="${avatar.primary}" fill-opacity=".12" stroke="${avatar.primary}" stroke-width="1.6"/>`)
  const av = 58
  out.push(`<g transform="translate(${-av / 2},${-av / 2}) scale(${av / 16})" shape-rendering="crispEdges">`)
  for (const r of avatar.rects) out.push(`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`)
  out.push('</g>')
  out.push(`<circle cx="${frame / 2 - 4}" cy="${frame / 2 - 4}" r="12" fill="#12151d"/><rect x="${frame / 2 - 9}" y="${frame / 2 - 9}" width="10" height="10" rx="2.5" fill="#3fb950"/>`)
  out.push(`</g>`)
  out.push(`<text x="${cx}" y="${cy + 62}" text-anchor="middle" fill="#e6e9f0" font-size="13" font-weight="600">${role}${i >= AVATAR_ROLES.length ? ' #' + (i - AVATAR_ROLES.length + 2) : ''}</text>`)
})
out.push('</svg>')
const dest = path.join(root, 'docs', 'pixel-avatars.svg')
fs.writeFileSync(dest, out.join('\n'), 'utf8')
console.log('wrote', dest, fs.statSync(dest).size)
