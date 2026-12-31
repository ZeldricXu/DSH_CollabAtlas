/** Build the same center for the existing Creator identity without changing any profile. */
import fs from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import './build-client.mjs'

const root=fileURLToPath(new URL('..',import.meta.url))
const output=path.join(root,'dist','creator')
const read=relative=>fs.readFile(path.join(root,relative),'utf8')
const ref='references/creator-plugin-5d5da720/'
const legacy=JSON.parse(await read(ref+'package.json'))
const pkg=JSON.parse(await read('package.json'))
const kind=legacy.name+'/atlas'
const client=(await read('client.js'))
  .replace('load({ id: "dsh-collab-atlas"', 'load({ id: '+JSON.stringify(legacy.name))
  .replace('const TAB_ID = "dsh-collab-atlas"', 'const TAB_ID = '+JSON.stringify(kind))
  .replace('const TAB_KIND = "collab-atlas"', 'const TAB_KIND = '+JSON.stringify(kind))
if(client.split(kind).length!==3 || !client.includes('load({ id: '+JSON.stringify(legacy.name)))
  throw Error('Check the Creator module/slot identity before packaging')
await fs.mkdir(path.join(output,'locale'),{recursive:true})
const docs = pkg.files.filter(file => file.startsWith('docs/') || file.startsWith('README'))
for(const file of ['index.js','src/host','icon.svg','LICENSE','CHANGELOG.md',...docs]) {
  await fs.cp(path.join(root,file),path.join(output,file),{recursive:true})
}
await fs.writeFile(path.join(output,'client.js'),client)
await fs.writeFile(path.join(output,'cordis.patch.yml'),await read(ref+'cordis.patch.yml'))
for(const lang of ['zh','en']){
  const meta=JSON.parse(await read('locale/'+lang+'.json'))
  await fs.writeFile(path.join(output,'locale',lang+'.json'),JSON.stringify({meta},null,2)+'\n')
}
legacy.description=pkg.description
legacy.version='1.1.0'
legacy.engines.dsh='^0.4.0-rc.1'
legacy.files=pkg.files
legacy.dsh.client={...pkg.dsh.client,immediately:true}
await fs.writeFile(path.join(output,'package.json'),JSON.stringify(legacy,null,2)+'\n')
