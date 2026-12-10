import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { rules } from './rules.js';
const excluded = new Set(['node_modules','.git','.next','dist','build','coverage','.turbo','.vercel','.cache','out']);
export function scan(root) {
  root = fs.realpathSync(root);
  const files = new Map(); const warnings = [];
  let count = 0, bytes = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))) {
      if (entry.isSymbolicLink() || excluded.has(entry.name)) continue;
      const full = path.join(dir,entry.name), rel = path.relative(root,full).split(path.sep).join('/');
      if (entry.isDirectory()) { walk(full); continue; }
      if (!entry.isFile()) continue;
      if (!/\.(?:[cm]?[jt]sx?|jsonc?|ya?ml|toml|md|xml|txt)$/i.test(entry.name) && !/^\.env(?:\.|$)|^\.gitignore$/.test(entry.name)) continue;
      if (/^(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$/.test(entry.name)) continue;
      const size=fs.statSync(full).size;
      if (++count>10000 || size>512000 || bytes+size>30000000) { if(!warnings.length) warnings.push('Some files exceeded scan limits; results may be incomplete.'); continue; }
      bytes+=size; files.set(rel,fs.readFileSync(full,'utf8'));
    }
  }
  walk(root);
  let pkg; try { pkg=JSON.parse(files.get('package.json')??''); } catch { throw new Error('Select a directory containing a valid package.json.'); }
  const deps={...pkg.devDependencies,...pkg.dependencies};
  const sdk=deps['@sitecore-content-sdk/nextjs'];
  if(typeof sdk!=='string'||!/(?:^|^[~^])2\.\d+/.test(sdk)||!deps.next) throw new Error('Unsupported project: select a Next.js app with a declared Content SDK 2.x version (exact, caret or tilde).');
  const git=spawnSync('git',['-C',root,'ls-files','-z','--','.'],{encoding:'utf8',maxBuffer:8*1024*1024});
  const tracked=git.status===0?git.stdout.split('\0').filter(Boolean):null;
  const ctx={files,pkg,deps,sdk,tracked,has:(p)=>files.has(p),matching:(re)=>[...files.keys()].filter(p=>re.test(p)),source:[...files].filter(([p])=>/\.[cm]?[jt]sx?$/.test(p))};
  const results=rules.map(r=>{const {check,...meta}=r; return {...meta,...check(ctx)};});
  const weights={critical:5,high:3,medium:1};
  const scored=results.filter(r=>['passed','failed'].includes(r.status));
  const total=scored.reduce((n,r)=>n+weights[r.severity],0);
  const earned=scored.filter(r=>r.status==='passed').reduce((n,r)=>n+weights[r.severity],0);
  return {schemaVersion:1,platform:'Sitecore Content SDK 2.x / Next.js',sdkVersion:sdk,score:total&&!warnings.length?Math.round(100*earned/total):null,coverage:{scored:scored.length,total:results.length},warnings,results};
}
