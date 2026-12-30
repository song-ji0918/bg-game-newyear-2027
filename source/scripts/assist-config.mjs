import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.resolve(process.argv[2]||'');if(!fs.existsSync(path.join(output,'server.mjs'))||!fs.existsSync(path.join(output,'web/index.html')))throw Error('Specify existing global-light deployment directory');
const read=(name)=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,name),'utf8'),c);return c.window};
const cfg=read('event.js').eventSettings,targets=cfg.lights.targets,start=Date.parse(cfg.start+'T00:00:00Z'),end=Date.parse(cfg.end+'T00:00:00Z')+86400000,clock=read('lantern-clock.js').lanternClock;
const token=randomBytes(24).toString('hex');
const current=()=>{const p=read('light-plan.js').lightPlan;return p.checkpoints||p.days.map(d=>new Date(start+(d-1)*86400000+p.hour*3600000).toISOString())};
const packageName='新年集五福-全局点亮部署包.zip',packagePath=path.join(output,packageName);
const atomic=(file,data)=>{const temp=file+'.new';fs.writeFileSync(temp,data);fs.renameSync(temp,file)};
function packageNow(){
 const tmp=path.join(output,'.new-deploy-'+Date.now()+'.zip');
 execFileSync('zip',['-q','-r',tmp,'web','server.mjs','启动说明.txt'],{cwd:output});
 fs.renameSync(tmp,packagePath);
}
// Keep legacy default plan behavior unchanged; install only optional per-stage-time support.
atomic(path.join(output,'web/lantern-clock.js'),fs.readFileSync(path.join(root,'lantern-clock.js')));
packageNow();
const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BG.GAME · 官方助力设置</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#201014;color:#f8ead5;font:15px/1.6 system-ui,-apple-system,"PingFang SC",sans-serif}main{max-width:760px;margin:50px auto;padding:24px}h1{font-size:30px;margin:0 0 8px;color:#ffe0a5}.sub{color:#ceae97;margin:0 0 24px}.panel{background:#3c141b;border:1px solid #c78a4e66;border-radius:18px;padding:22px}header,.row{display:grid;grid-template-columns:1fr 1fr 2fr;gap:12px;align-items:center}header{color:#c9ad96;font-size:12px;padding:0 0 10px}.row{padding:13px 0;border-top:1px solid #bc87623b}.row b{color:#ffdf90;font-size:22px}.row span{color:#dcc4ab}input{background:#23090e;color:#ffe9c2;border:1px solid #b980526e;padding:10px;border-radius:8px;width:100%;font:14px system-ui}input::-webkit-calendar-picker-indicator{filter:invert(1)}.hint{padding:12px 0 0;color:#cbb29d;font-size:13px}.actions{display:flex;gap:12px;margin-top:18px;flex-wrap:wrap}button,a{border-radius:9px;padding:11px 17px;color:#2e1709;font-weight:750;background:#ffd886;border:0;text-decoration:none;cursor:pointer;font-size:15px}a{color:#ffd886;background:#542026;border:1px solid #d7a46455}button:disabled{opacity:.5;cursor:default}#status{min-height:26px;color:#ffe0a5;margin:12px 0 0}#status.bad{color:#ffb3ac}@media(max-width:560px){main{margin:12px auto;padding:18px}.panel{padding:14px}header,.row{grid-template-columns:70px 65px minmax(0,1fr);gap:7px}.row b{font-size:19px}input{padding:8px 5px;font-size:12px}}
</style><main><h1>官方助力 · 保底设置</h1><p class="sub">只设置五场最迟解锁时间（北京时间）。玩家真实点亮仍独立累计，提前达标直接解锁。</p><div class="panel"><header><span>场次</span><span>点亮目标</span><span>最迟解锁时间（UTC+8）</span></header><div id="rows"></div><p class="hint">官方助力将按时间分批推进。每场红包总价值 50 U，发放仍由客服处理。正式活动上线后不要将已执行的保底时间往后移。</p><div class="actions"><button id="save">保存设置并更新本机预览</button><a href="/package">下载当前部署包</a></div><p id="status" role="status"></p></div></main>
<script>
const T=${JSON.stringify(targets)},token=${JSON.stringify(token)},$=id=>document.getElementById(id),rows=$('rows'),status=$('status');
const bj=iso=>new Date(Date.parse(iso)+8*3600000).toISOString().slice(0,16);
const utc=v=>new Date(Date.parse(v+':00+08:00')).toISOString();
function show(checkpoints){rows.innerHTML=T.map((x,i)=>'<div class="row"><span>第 '+(i+1)+' 场</span><b>'+x+'</b><input type="datetime-local" aria-label="第 '+(i+1)+' 场保底时间" value="'+bj(checkpoints[i])+'"></div>').join('')}
async function init(){let r=await fetch('/api/plan',{cache:'no-store'});show((await r.json()).checkpoints)}
$('save').onclick=async()=>{const values=[...rows.querySelectorAll('input')].map(x=>x.value);if(values.some(x=>!x)){status.textContent='请填写所有时间';status.className='bad';return}
 const b=$('save');b.disabled=true;status.textContent='正在校验并保存…';status.className='';
 try{const r=await fetch('/api/plan',{method:'POST',headers:{'Content-Type':'application/json','X-Local-Token':token},body:JSON.stringify({checkpoints:values.map(utc)})});const d=await r.json();if(!r.ok)throw Error(d.error);status.textContent='保存成功，已更新本机预览及部署包。';show(d.checkpoints)}
 catch(e){status.textContent=e.message||'保存失败';status.className='bad'}finally{b.disabled=false}};
init().catch(()=>{status.textContent='无法读取当前设置';status.className='bad'});
</script></html>`;
const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(body))};
http.createServer(async(req,res)=>{
 const host=req.headers.host;
 if(!['127.0.0.1:8770','localhost:8770'].includes(host||'')){return json(res,403,{error:'仅本机可访问'})}
 try{
  if(req.method==='GET'&&req.url==='/'){res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY'});return res.end(html)}
  if(req.method==='GET'&&req.url==='/api/plan')return json(res,200,{checkpoints:current()});
  if(req.method==='GET'&&req.url==='/package'){res.writeHead(200,{'Content-Type':'application/zip','Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(packageName)});return fs.createReadStream(packagePath).pipe(res)}
  if(req.method==='POST'&&req.url==='/api/plan'){
   if(req.headers['x-local-token']!==token||req.headers.origin!=='http://'+host)return json(res,403,{error:'请从本机设置页保存'});
   let body='';for await(const chunk of req){body+=chunk;if(body.length>2048)return json(res,413,{error:'设置无效'})}
   let cp;try{cp=JSON.parse(body).checkpoints}catch{return json(res,400,{error:'设置无效'})}
   if(!Array.isArray(cp)||cp.length!==targets.length||cp.some(x=>typeof x!=='string'||!Number.isFinite(Date.parse(x))))return json(res,400,{error:'请填写五个有效时间'});
   const t=cp.map(Date.parse);if(t.some((x,i)=>x<=(i?t[i-1]:start)||x>=end))return json(res,400,{error:'时间必须按场次递增，且处于活动时段内'});
   const plan={enabled:true,maxStep:3,seed:2027,checkpoints:cp,totals:targets};clock(plan,start,end,targets.at(-1));
   const code='// Official support deadlines (UTC). Player lights are recorded separately.\nwindow.lightPlan = '+JSON.stringify(plan,null,2)+';\n';
   atomic(path.join(root,'light-plan.js'),code);atomic(path.join(output,'web/light-plan.js'),code);packageNow();
   return json(res,200,{checkpoints:cp})
  }
  json(res,404,{error:'未找到'});
 }catch(e){console.error(e);json(res,500,{error:'更新失败，请检查本机文件权限'})}
}).listen(8770,'127.0.0.1',()=>console.log('Local official support editor: http://localhost:8770/'));
