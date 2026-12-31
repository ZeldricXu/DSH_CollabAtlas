import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const here = path.dirname(fileURLToPath(import.meta.url))
export const pluginRoot = path.resolve(here, '..', '..')
const reactHost = path.resolve(pluginRoot, 'package.json')
export const hostRequire = createRequire(reactHost)
const React = hostRequire('react')

let cached

/**
 * Evaluate the browser entry in a minimal VM with the real React runtime.
 * The module factory only reads `react` at load time; hooks run in tests.
 */
export function loadClient() {
  if (cached) return cached
  let definition
  const source = fs.readFileSync(path.join(pluginRoot, 'client.js'), 'utf8')
  // Evaluate in this realm (not a new VM context) so arrays and objects keep
  // the host prototypes and strict deep-equality assertions stay meaningful.
  const previousWindow = Object.prototype.hasOwnProperty.call(globalThis, 'window') ? globalThis.window : undefined
  const hadWindow = Object.prototype.hasOwnProperty.call(globalThis, 'window')
  globalThis.window = { __ModuleLoader__: { load(value) { definition = value } } }
  try {
    vm.runInThisContext(source, { filename: 'client.js' })
  } finally {
    if (hadWindow) globalThis.window = previousWindow
    else delete globalThis.window
  }
  if (!definition) throw new Error('client.js did not register with __ModuleLoader__')
  const plugin = definition.factory(id => {
    if (id === 'react') return React
    throw new Error(`unexpected require: ${id}`)
  })
  cached = { plugin, internals: plugin.internals, definition, React }
  return cached
}
