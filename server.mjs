import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { DatabaseSync } from 'node:sqlite';

const base=path.dirname(fileURLToPath(import.meta.url));
const ID=/^[A-F0-9]{12}$/;
const COOKIE='bg_lantern_2027';
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.mp4':'video/mp4'};
export function createServer({root=path.join(base,'web'),dbPath=path.join(base,'data','lights.sqlite'),now=Date.now}={}){
 root=path.resolve(root);
 const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'event.js'),'utf8'),ctx);
 const cfg=ctx.window.eventSettings,start=Date.parse(cfg.start+'T00:00:00Z'),end=Date.parse(cfg.end+'T00:00:00Z')+86400000;
 const targets=cfg.lights.targets,goal=targets.at(-1);
 const clockCtx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'lantern-clock.js'),'utf8'),clockCtx);
 let planMtime=-1,schedule=null;
 function currentSchedule(){
  const file=path.join(root,'light-plan.js'),mtime=fs.statSync(file).mtimeMs;
  if(!schedule||mtime!==planMtime){const x={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),x);const next=clockCtx.window.lanternClock(x.window.lightPlan,start,end,goal);schedule=next;planMtime=mtime}
  return schedule;
 }
 currentSchedule();
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)throw Error('Invalid event dates');
 if(dbPath!==':memory:')fs.mkdirSync(path.dirname(path.resolve(dbPath)),{recursive:true});
 const db=new DatabaseSync(dbPath);
 db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS lanterns (receipt TEXT PRIMARY KEY, lit_at TEXT NOT NULL)');
 const find=db.prepare('SELECT receipt FROM lanterns WHERE receipt=?');
 const insert=db.prepare('INSERT OR IGNORE INTO lanterns(receipt, lit_at) VALUES (?, ?)');
 const total=db.prepare('SELECT COUNT(*) AS count FROM lanterns');
 const rate=new Map();
 const cookie=req=>(req.headers.cookie||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(COOKIE+'='))?.slice(COOKIE.length+1)||'';
 const known=id=>ID.test(id)&&!!find.get(id);
 const snapshot=receipt=>{
  const count=Number(total.get().count),serverNow=now();
  const official=serverNow<start?0:Math.min(Math.max(0,goal-count),Math.max(0,currentSchedule().at(Math.min(serverNow,end))));
  const progress=serverNow<start?0:Math.min(goal,count+official);
  return {count,official,total:progress,unlocked:targets.filter(v=>progress>=v).length,receipt:known(receipt)?receipt:null,serverNow};
 };
 const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};
 function setReceiptCookie(req,res,id){
  const secure=req.socket.encrypted||String(req.headers['x-forwarded-proto']).split(',')[0]==='https';
  res.setHeader('Set-Cookie',COOKIE+'='+id+'; Path=/; HttpOnly; SameSite=Lax; Max-Age=5184000'+(secure?'; Secure':''));
 }
 async function api(req,res){
  if(req.method==='GET')return json(res,200,snapshot(cookie(req)));
  if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return json(res,405,{error:'METHOD'})}
  if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return json(res,403,{error:'ORIGIN'})}catch{return json(res,403,{error:'ORIGIN'})}}
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return json(res,415,{error:'CONTENT_TYPE'});
  let body='';for await(const chunk of req){body+=chunk;if(body.length>1024){json(res,413,{error:'TOO_LARGE'});return}}
  let candidate;try{candidate=JSON.parse(body).receipt}catch{return json(res,400,{error:'JSON'})}
  if(typeof candidate!=='string'||!ID.test(candidate))return json(res,400,{error:'RECEIPT'});
  let receipt=known(cookie(req))?cookie(req):candidate;
  if(known(receipt)){setReceiptCookie(req,res,receipt);return json(res,200,snapshot(receipt))}
  const t=now();if(t<start||t>=end)return json(res,409,{error:t<start?'NOT_STARTED':'ENDED',...snapshot('')});
  // Coarse anti-spam limit only. Anonymous browser receipts are not verified user identities.
  const ip=req.socket.remoteAddress||'unknown',minute=Math.floor(t/60000);
  if(rate.size>2000)for(const [k,v] of rate)if(v.minute!==minute)rate.delete(k);
  const old=rate.get(ip);if(old?.minute===minute&&old.n>=120)return json(res,429,{error:'SLOW_DOWN'});
  rate.set(ip,{minute,n:old?.minute===minute?old.n+1:1});
  insert.run(receipt,new Date(t).toISOString());
  setReceiptCookie(req,res,receipt);
  return json(res,200,snapshot(receipt));
 }
 const server=http.createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');
   if(url.pathname==='/api/lights')return await api(req,res);
   if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'METHOD'});
   const p=url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname);
   const file=path.resolve(root,'.'+p);
   if(!file.startsWith(root+path.sep)||!MIME[path.extname(file)]||!fs.existsSync(file)||!fs.statSync(file).isFile())return json(res,404,{error:'NOT_FOUND'});
   const real=fs.realpathSync(file);if(!real.startsWith(fs.realpathSync(root)+path.sep))return json(res,404,{error:'NOT_FOUND'});
   res.writeHead(200,{'Content-Type':MIME[path.extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Content-Length':fs.statSync(file).size});
   if(req.method==='HEAD')return res.end();
   fs.createReadStream(file).pipe(res);
  }catch(err){console.error('Request failed:',err.message);if(!res.headersSent)json(res,503,{error:'TEMPORARY_UNAVAILABLE'});else res.end()}
 });
 server.on('close',()=>db.close());
 return server;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const port=Number(process.env.PORT||8769),host=process.env.HOST||'127.0.0.1';
 const dbPath=process.env.LIGHTS_DB||path.join(base,'data','lights.sqlite');
 const server=createServer({dbPath});
 server.listen(port,host,()=>console.log('New Year event listening on http://'+host+':'+port+'; global lantern storage ready.'));
}
