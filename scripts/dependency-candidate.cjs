'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {validateAudit}=require('./dependency-audit.cjs');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]||'audit-candidate');
const names=['source-map-js','cross-spawn'],allowed=new Set(names.map(n=>'node_modules/'+n));
const lock=path.join(root,'package-lock.json'),manifest=path.join(root,'package.json');
const original=fs.readFileSync(lock,'utf8'),originalManifest=fs.readFileSync(manifest,'utf8');
const before=JSON.parse(original),report={schema:1,revision:process.env.GITHUB_SHA||null,scope:'candidate only; no commit or release',changes:[]};
fs.mkdirSync(out,{recursive:true});
function npm(args){const r=spawnSync('npm',args,{cwd:root,encoding:'utf8',timeout:120000,maxBuffer:16*1024*1024});if(r.error)throw r.error;return r;}
try{
 const update=npm(['update',...names,'--package-lock-only','--ignore-scripts','--no-audit','--no-fund']);
 if(update.status!==0)throw Error('targeted npm update failed: '+String(update.stderr).slice(0,300));
 const after=JSON.parse(fs.readFileSync(lock,'utf8'));
 if(fs.readFileSync(manifest,'utf8')!==originalManifest)throw Error('unexpected manifest mutation');
 for(const k of new Set([...Object.keys(before.packages),...Object.keys(after.packages)])){
  if(JSON.stringify(before.packages[k])===JSON.stringify(after.packages[k]))continue;
  report.changes.push({path:k,before:before.packages[k]?.version,after:after.packages[k]});
  if(!allowed.has(k)||!after.packages[k]||!before.packages[k])throw Error('unexpected lock change: '+k);
 }
 const outside=x=>Object.fromEntries(Object.entries(x).filter(([k])=>k!=='packages'));
 if(JSON.stringify(outside(before))!==JSON.stringify(outside(after)))throw Error('unexpected lock metadata change');
 if(!names.every(n=>report.changes.some(c=>c.path==='node_modules/'+n)))throw Error('both targeted packages must change');
 const patched=(version,major,minor,patch)=>{const m=/^(\d+)\.(\d+)\.(\d+)$/.exec(version||'');return !!m&&Number(m[1])===major&&(Number(m[2])>minor||Number(m[2])===minor&&Number(m[3])>=patch)};
 if(!patched(after.packages['node_modules/source-map-js'].version,1,2,2)||!patched(after.packages['node_modules/cross-spawn'].version,7,1,1))throw Error('patched versions not resolved');
 for(const scope of ['all','production']){
  const args=['audit','--package-lock-only','--ignore-scripts','--json','--audit-level=low'];if(scope==='production')args.push('--omit=dev');
  const r=npm(args),audit=validateAudit(r.stdout,r.status);
  fs.writeFileSync(path.join(out,scope+'.json'),JSON.stringify(audit,null,2)+'\n');
  if(names.some(n=>Object.hasOwn(audit.vulnerabilities,n)))throw Error('target advisory remains in '+scope);
 }
 fs.copyFileSync(lock,path.join(out,'package-lock.json'));report.status='candidate_ready';
}catch(e){report.status='rejected';report.error=String(e.message).slice(0,500);process.exitCode=1}
finally{fs.writeFileSync(lock,original);fs.writeFileSync(manifest,originalManifest);fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2))}
