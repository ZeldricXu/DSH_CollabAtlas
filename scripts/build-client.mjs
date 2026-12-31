import {readFile,writeFile} from 'node:fs/promises'
import {transform} from 'esbuild'

const path = name => new URL('../'+name,import.meta.url)
const read = async name => (await readFile(path('src/client/'+name),'utf8')).replace(/\r\n/g,'\n')
const css = (await read('base.css'))+'\n'+(await read('center.css'))
const parts = ['model.js','avatars.js','components.js','diagnostics.js','center.jsx','entry.js']
const body = (await Promise.all(parts.map(read))).join('\n')
const pkg = JSON.parse(await readFile(path('package.json'),'utf8'))
const source = "window.__ModuleLoader__.load({id:"+JSON.stringify(pkg.name)+", factory(require){\n"+
  "const React=require('react'), h=React.createElement\n"+
  "const {useCallback,useEffect,useMemo,useRef,useState}=React\n"+
  "const ATLAS_CSS="+JSON.stringify(css)+"\n"+body+"\n}})"
const {code} = await transform(source,{loader:'jsx',jsxFactory:'h',target:'es2022',charset:'utf8',legalComments:'none'})
const built = '// Generated from src/client by npm run build.\n'+code
if (process.argv.includes('--check')) {
  if ((await readFile(path('client.js'),'utf8')).replace(/\r\n/g,'\n')!==built) throw Error('Run npm run build')
} else await writeFile(path('client.js'),built)
