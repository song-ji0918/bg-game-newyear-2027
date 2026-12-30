import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=name=>fs.readFileSync(name,'utf8');
test('Deployment has the same event scripts and styles as the source',()=>{
 const index=read('web/index.html');
 assert.equal(index, read('source/index.html').replace('data-week-one="previews/week1.html"','data-week-one="week1.html"'));
 for(const [,src] of index.matchAll(/(?:href|src|srcset)="([^"?#]+)(?:\?[^"]*)?"/g)){
  if(src.includes(':')) continue;
  assert.ok(fs.existsSync('web/'+src),src);
  if(/\.(js|css)$/.test(src))assert.equal(read('web/'+src),read('source/'+src));
 }
 assert.match(index,/data-week-one="week1.html"/);
 assert.match(read('web/week1.html'),/index\.html#weeks/);
});
test('Customer browser requests aggregate status and only registers on click',async()=>{
 const calls=[],memory=new Map(),ctx={window:{},AbortController,crypto:globalThis.crypto,navigator:{},setTimeout,clearTimeout,
 localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},
 fetch:async(url,options)=>{calls.push([url,JSON.parse(options.body)]);return {ok:true,json:async()=>({progress:1,serverNow:Date.now()})}}};
 for(const f of ['supabase-config','lantern-client'])vm.runInNewContext(read('web/'+f+'.js'),ctx);
 const api=ctx.window.bgLights;assert.ok(api.ready);await api.status();await api.light();await api.light();
 assert.match(calls[0][0],/\/rpc\/bg2027_status$/);assert.equal(calls[0][1].p_device,null);
 assert.match(calls[1][0],/\/rpc\/bg2027_light$/);assert.match(calls[1][1].p_device,/^[a-f0-9]{64}$/);
 assert.equal(calls[2][1].p_device,calls[1][1].p_device);
});
