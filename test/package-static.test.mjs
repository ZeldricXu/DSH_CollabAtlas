import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8')
const pkg = JSON.parse(read('package.json'))

test('package metadata declares a web client and a bundle patch', () => {
  assert.equal(pkg.name, 'dsh-collab-atlas')
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.main, './index.js')
  assert.equal(pkg.exports['.'], './index.js')
  assert.equal(pkg.exports['./client'], './client.js')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-sidebar-right'))
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-session'))
  for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'src/host/projection.js', 'locale/zh.json', 'locale/en.json', 'icon.svg', 'README.md', 'docs/IMPLEMENTATION.md', 'docs/DESIGN.zh.md', 'LICENSE', 'CHANGELOG.md']) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} exists`)
  }
  assert.match(read('cordis.patch.yml'), /id:\s*collab-atlas/)
  assert.match(read('cordis.patch.yml'), /name:\s*'dsh-collab-atlas'/)
})

test('Host entry is a read-only observer: one projection registration and no model-facing registrations', () => {
  const host = read('index.js')
  assert.match(host, /export const name = 'collab-atlas'/)
  assert.match(host, /export const inject = \['sessionProjections'\]/)
  assert.match(host, /ctx\.sessionProjections\.register\(createCollabLensProjection\(\)\)/)
  const projection = read('src/host/projection.js')
  const evidence=read('src/host/evidence.js')
  assert.match(evidence,/principal\?\.kind!==\x27owner\x27/)
  assert.match(host,/rpc\.handle\(CHANNEL, handler\(scope\)\)/)
  const combined = evidence + `${host}\n${projection}`
  for (const banned of ['ctx.tools', 'tools.register', 'systemPrompt', 'system/section', '.append(', 'commands.register', 'ctx.commands', 'fetch(', 'http://', 'https://']) {
    assert.equal(combined.includes(banned), false, `Host entry must not reference ${banned}`)
  }
  assert.equal(/\.append\s*\(/.test(host), false)
})

test('Client entry never calls model-facing or mutating APIs and only requires React', () => {
  const client = read('client.js')
  for (const banned of ['ctx.tools', 'ctx.systemPrompt', 'ctx.commands', 'remote.commands', 'tools.register', 'systemPrompt.', '.append(', 'setEnabled', 'agentTeams.', 'subagents.prompt', 'interruptByUser', 'selectModel', 'deleteTask', 'createTask', 'claimTask', 'completeTask']) {
    assert.equal(client.includes(banned), false, `Client entry must not reference ${banned}`)
  }
  const requires = [...client.matchAll(/require\((['"])([^'"]+)\1\)/g)].map(match => match[2])
  assert.deepEqual(requires, ['react'])
  assert.match(client, /ctx\.sidebarRightTabs\.register\(/)
  assert.match(client, /kind:\s*TAB_KIND/)
  assert.match(client, /ctx\.slots\.inject\("sidebar\.right\.pane\.tab"/)
  assert.match(client, /ctx\.sessions\.refreshProjections\(id\)/)
  assert.match(client, /ctx\.sidebarRight\.openResource\(url,\s*\{\s*kind:\s*"subagentchat",\s*preferNewPane:\s*true\s*\}\)/)
})

test('locale files and SVG icon are valid UTF-8 assets', () => {
  const zh = JSON.parse(read('locale/zh.json'))
  const en = JSON.parse(read('locale/en.json'))
  assert.equal(zh.title, '协作中心')
  assert.equal(en.title, 'Collaboration center')
  assert.match(read('icon.svg'), /<svg[\s>]/)
})
