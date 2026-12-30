import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import vm from 'node:vm';import {createServer} from '../server.mjs';
test('event boundaries, all five checkpoints, deduplication and restart',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bggame-lights-test-')),dbPath=path.join(dir,'test.sqlite');
 const ctx={window:{}};for(const f of ['event.js','light-plan.js'])vm.runInNewContext(fs.readFileSync(new URL('../web/'+f,import.meta.url),'utf8'),ctx);
 const cfg=ctx.window.eventSettings,plan=ctx.window.lightPlan;const start=Date.parse(cfg.start+'T00:00:00Z'),end=Date.parse(cfg.end+'T00:00:00Z')+86400000;
 const checkpoints=plan.checkpoints||plan.days.map(d=>new Date(start+(d-1)*86400000+plan.hour*3600000).toISOString());
 let now=start-1,s,url;
 async function launch(){s=createServer({dbPath,now:()=>now});await new Promise(r=>s.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+s.address().port}
 const get=()=>fetch(url+'/api/lights').then(r=>r.json());
 const post=(receipt,cookie='')=>fetch(url+'/api/lights',{method:'POST',headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:JSON.stringify({receipt})});
 try{await launch();assert.equal((await post('AAAA00000001')).status,409);assert.equal((await get()).count,0);
 for(let i=0;i<checkpoints.length;i++){now=Date.parse(checkpoints[i]);const v=await get();assert.equal(v.total,plan.totals[i]);assert.equal(v.unlocked,i+1);assert.equal(v.official,plan.totals[i])}
 now=start+1000;let r=await post('AAAA00000001');assert.equal(r.status,200);const cookie=r.headers.get('set-cookie').split(';')[0];assert.equal((await r.json()).count,1);
 await Promise.all(Array.from({length:15},()=>post('AAAA00000001')));assert.equal((await get()).count,1);
 assert.equal((await(await post('AAAA00000002')).json()).count,2);assert.equal((await(await post('AAAA00000003',cookie)).json()).count,2);
 assert.equal((await fetch(url+'/data/lights.sqlite')).status,404);assert.equal((await fetch(url+'/week1.html')).status,200);
 await new Promise(r=>s.close(r));s=null;await launch();assert.equal((await get()).count,2);now=end;assert.equal((await post('AAAA00000004')).status,409);
 }finally{if(s)await new Promise(r=>s.close(r));fs.rmSync(dir,{recursive:true,force:true})}
});
