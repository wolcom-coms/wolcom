import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),'developer');
export const guides=['AGENTS.md','ARCHITECTURE.md','CONTRIBUTING.md','SECURITY.md','TESTING.md','ROADMAP.md','DATABASE.md','INTEGRATIONS.md','DECISIONS.md','API.md'];
export async function developerCatalog(){const catalog=JSON.parse(await fs.readFile(path.join(dir,'catalog.json'),'utf8'));return {...catalog,guides:await Promise.all(guides.map(async name=>({name,body:await fs.readFile(path.join(dir,name),'utf8')})))};}
export function parseHistory(txt){return txt.split(/\r?\n/).flatMap(line=>{try{const x=JSON.parse(line);return x&&typeof x==='object'&&typeof x.version==='string'?[{version:x.version,status:String(x.status||'unknown'),time:x.time||null,previous_version:x.previous_version||null}]:[]}catch{return []}}).reverse();}
export async function localHistory(file='/data/update-history.jsonl'){try{return parseHistory(await fs.readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return [];throw e}}
