(()=>{
'use strict';
const locales={
  "zh-CN": {
    "lightTitle": "点亮 2027",
    "globalLights": "点亮总进度",
    "lightHow": "点亮规则",
    "unit": "盏",
    "once": "点亮我的灯",
    "mine": "查看凭证 · 申请进群",
    "full": "灯火已满",
    "next": "再点亮 {n} 盏，开启第 {i} 场红包雨",
    "finish": "五场红包雨已全部解锁",
    "demoRain": "红包雨",
    "rain": "红包雨",
    "stage": "第 {i} 场红包雨",
    "unlock": "已解锁",
    "locked": "待解锁",
    "rainTip": "每人限点亮一次。点亮后私信官网客服，核验后加入红包群。",
    "daily": "活动期间，系统按预设节奏不定时点灯，与网页记录的玩家点灯合并计入进度。每次自动点亮 {step} 盏，累计上限为 2,027 盏。",
    "how": "每人限点亮一次。网页按浏览器凭证去重记录点亮次数，客服另行核验账号和入群资格；每位实际用户限参与一次。",
    "manual": "请复制下方申请，补上游戏钱包地址，在活动结束前私信官网客服。核验通过后，客服会邀请你加入红包群。",
    "sample": "此凭证不计入活动进度。",
    "code": "点亮编号",
    "thanks": "你的灯亮了",
    "pending": "请将点亮凭证和游戏钱包地址私信官网客服，核验后加入红包群。",
    "reopen": "查看凭证",
    "why": "您好，我已完成「点亮 2027」，请核验以下凭证并邀请我加入红包群。",
    "demoLabel": "红包雨 · 不发放奖励",
    "more": "查看场次",
    "ruleRain": "每档红包雨发放一次，红包在活动群内拼手气随机分配。",
    "wait": "本场已解锁，请留意红包群公告。",
    "notYet": "累计点亮 {n} 盏后开启本场。",
    "stat": "本机已点亮，点击可再次查看凭证。",
    "group": "门槛",
    "sync": "登记更新",
    "offline": "当前浏览器无法保存，请先留存凭证。"
  },
  "zh-Hant": {
    "lightTitle": "點亮 2027",
    "globalLights": "點亮總進度",
    "lightHow": "點亮規則",
    "unit": "盞",
    "once": "點亮我的燈",
    "mine": "查看憑證 · 申請進群",
    "full": "燈火已滿",
    "next": "再點亮 {n} 盞，開啟第 {i} 場紅包雨",
    "finish": "五場紅包雨已全部解鎖",
    "demoRain": "紅包雨",
    "rain": "紅包雨",
    "stage": "第 {i} 場紅包雨",
    "unlock": "已解鎖",
    "locked": "待解鎖",
    "rainTip": "每人限點亮一次。點亮後私訊官網客服，核驗後加入紅包群。",
    "daily": "活動期間，系統按預設節奏不定時點燈，與網頁記錄的玩家點燈合併計入進度。每次自動點亮 {step} 盞，累計上限為 2,027 盞。",
    "how": "每人限點亮一次。網頁按瀏覽器憑證去重記錄點亮次數，客服另行核驗帳號及入群資格；每位實際用戶限參與一次。",
    "manual": "請複製下方申請，補上遊戲錢包地址，在活動結束前私訊官網客服。核驗通過後，客服會邀請你加入紅包群。",
    "sample": "此憑證不計入活動進度。",
    "code": "點亮編號",
    "thanks": "你的燈亮了",
    "pending": "請將點亮憑證和遊戲錢包地址私訊官網客服，核驗後加入紅包群。",
    "reopen": "查看憑證",
    "why": "您好，我已完成「點亮 2027」，請核驗以下憑證並邀請我加入紅包群。",
    "demoLabel": "紅包雨 · 不發放獎勵",
    "more": "查看場次",
    "ruleRain": "每檔紅包雨發放一次，紅包在活動群內拼手氣隨機分配。",
    "wait": "本場已解鎖，請留意紅包群公告。",
    "notYet": "累計點亮 {n} 盞後開啟本場。",
    "stat": "本機已點亮，點擊可再次查看憑證。",
    "group": "門檻",
    "sync": "登記更新",
    "offline": "目前的瀏覽器無法儲存，請先保留憑證。"
  },
  "en": {
    "lightTitle": "Light up 2027",
    "globalLights": "Lanterns lit",
    "lightHow": "How it works",
    "unit": "",
    "once": "Light my lantern",
    "mine": "Receipt & group request",
    "full": "Goal reached",
    "next": "{n} more lights to unlock shower #{i}",
    "finish": "All five showers unlocked",
    "demoRain": "Red envelopes",
    "rain": "Red packet shower",
    "stage": "Red packet shower #{i}",
    "unlock": "Open",
    "locked": "Locked",
    "rainTip": "Light up once per person. Message support on the official site for a group invite after verification.",
    "daily": "Progress combines recorded player lights with automatic lighting at irregular intervals on a preset schedule. Each automatic update adds {step}, up to 2,027 in total.",
    "how": "One light per person. The page counts each browser receipt once. Support separately verifies account and group eligibility; one participation per person.",
    "manual": "Copy this request, add your game wallet address and message support on the official site before the event ends. Support will invite you to the red packet group after verification.",
    "sample": "This receipt does not count toward event progress.",
    "code": "Lantern ID",
    "thanks": "Your lantern is lit",
    "pending": "Send your receipt and game wallet address to support on the official site to join the red packet group.",
    "reopen": "View receipt",
    "why": "I completed Light Up 2027. Please verify my receipt and invite me to the red packet group.",
    "demoLabel": "Red envelopes · No rewards",
    "more": "View milestones",
    "ruleRain": "One red packet shower per milestone. Red packets are distributed randomly in the event group.",
    "wait": "Unlocked. Check the group announcement for details.",
    "notYet": "Unlocks at {n} lights.",
    "stat": "Lit on this device. Select to view the receipt again.",
    "group": "Goal",
    "sync": "Updated",
    "offline": "Storage unavailable. Save your receipt now."
  },
  "ko": {
    "lightTitle": "2027 불 밝히기",
    "globalLights": "함께 밝힌 등불",
    "lightHow": "참여 방법",
    "unit": "개",
    "once": "등불 밝히기",
    "mine": "증빙 보기 · 초대 신청",
    "full": "목표 달성",
    "next": "{n}개 더 밝히면 {i}차 홍바오 비가 시작됩니다",
    "finish": "5회 모두 달성했습니다",
    "demoRain": "홍바오 비",
    "rain": "홍바오 비",
    "stage": "{i}차 홍바오 비",
    "unlock": "달성",
    "locked": "미달성",
    "rainTip": "1인 1회 점등 후 공식 사이트 고객센터에 개인 메시지를 보내세요. 확인 후 홍바오 채팅방에 초대됩니다.",
    "daily": "진행 상황에는 승인된 참여와 사전 일정에 따라 불규칙한 간격으로 자동으로 켜진 등불이 포함됩니다. 자동 점등은 한 번에 {step}개이며 최대 2,027개입니다.",
    "how": "1인 1회 점등할 수 있습니다. 페이지는 브라우저 증빙별로 한 번만 집계합니다. 고객센터에서 계정 및 그룹 참여 자격을 별도로 확인합니다.",
    "manual": "아래 신청 내용을 복사하고 게임 지갑 주소를 추가한 뒤 이벤트 종료 전에 공식 사이트 고객센터에 개인 메시지를 보내세요. 확인 후 홍바오 채팅방에 초대됩니다.",
    "sample": "이 내역은 참여에 반영되지 않습니다.",
    "code": "등불 번호",
    "thanks": "등불을 밝혔어요",
    "pending": "점등 증빙과 게임 지갑 주소를 공식 사이트 고객센터에 개인 메시지로 보내 초대를 요청하세요.",
    "reopen": "내역 보기",
    "why": "2027 점등을 완료했습니다. 아래 증빙을 확인하고 홍바오 채팅방에 초대해 주세요.",
    "demoLabel": "홍바오 비 · 보상 없음",
    "more": "단계 보기",
    "ruleRain": "각 단계마다 홍바오 비가 한 번 열리며 이벤트 채팅방에서 무작위로 배분됩니다.",
    "wait": "달성 완료. 채팅방 공지를 확인하세요.",
    "notYet": "{n}개 달성 시 열립니다.",
    "stat": "이 기기에서 점등했습니다. 클릭하면 내역을 다시 볼 수 있습니다.",
    "group": "목표",
    "sync": "갱신",
    "offline": "저장할 수 없습니다. 참여 내역을 따로 보관하세요."
  }
};
for(const [key,fields] of Object.entries(locales))Object.assign(window.words[key],{lightTitle:fields.lightTitle,lightHow:fields.lightHow,globalLights:fields.globalLights});
const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('en-US');
const packet='<img alt="" src="'+$('#packetArt').src+'">';
function starMap(reduced){
 const canvas=$('#constellation'),ctx=canvas.getContext('2d');
 const board=canvas.parentElement,cache=document.createElement('canvas'),base=cache.getContext('2d');
 const count=2027,TAU=2*Math.PI;
 let W,H,ratio,points,web,sites,tethers,level=0,on=false,raf=0,last=0,origin=-1,active=true,hand=null;
 function line(c,a,b){c.moveTo(a.x,a.y);c.lineTo(b.x,b.y)}
 function dot(c,p,r){c.moveTo(p.x+r,p.y);c.arc(p.x,p.y,r,0,TAU)}
 function spark(c,p,size,color){
  c.save();c.translate(p.x,p.y);c.fillStyle=color;c.beginPath();
  for(let i=0;i<8;i++){const r=i%2?size*.18:size;c.lineTo(Math.cos(i*TAU/8)*r,Math.sin(i*TAU/8)*r*1.35)}
  c.fill();c.restore();
 }
 const glow=document.createElement('canvas');glow.width=glow.height=96;
 const g=glow.getContext('2d'),f=g.createRadialGradient(48,48,0,48,48,48);
 f.addColorStop(0,'#fff6bd');f.addColorStop(.075,'#ffd875');f.addColorStop(.22,'#ff931c90');f.addColorStop(1,'#ff6b0000');g.fillStyle=f;g.fillRect(0,0,96,96);
 function bloom(c,p,r){c.drawImage(glow,p.x-r,p.y-r,r*2,r*2)}
 function make(){
  W=board.clientWidth;H=board.clientHeight;if(!W||!H)return;
  ratio=Math.min(2,devicePixelRatio||1);
  for(const c of [canvas,cache]){c.width=Math.round(W*ratio);c.height=Math.round(H*ratio);c.getContext('2d').scale(ratio,ratio)}
  let seed=2027;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const small=matchMedia("(max-width:780px)").matches;
  const anchors=small?[[.10,.256],[.28,.149],[.5,.088],[.72,.149],[.90,.256]]:[[.097,.495],[.256,.225],[.5,.135],[.744,.225],[.903,.495]];
  sites=anchors.map(([x,y],i)=>{
    const btn=$('#rainLevels [data-rain="'+i+'"]');
    if(btn){btn.style.left=x*100+'%';btn.style.top=y*100+'%'}
    return {x:x*W,y:y*H}
  });
  const focus={x:.5*W,y:H*(small?.49:.508)},cols=Math.round(Math.sqrt(count*W/H)),rows=Math.ceil(count/cols);
  const starSize=small?.71:1;
  points=[];web=[];tethers=[];
  for(let j=0;j<count;j++){
    const row=Math.floor(j/cols),col=j%cols;
    const x=(col+.5+(rand()-.5)*.94)*W/cols;
    const y=(row+.5+(rand()-.5)*.96)*H/rows;
    const edge=Math.hypot((x-focus.x)/(W*(small?.495:.24)),(y-focus.y)/(H*(small?.192:.285)));
    const p={x,y,r:starSize*(.46+rand()**4*1.5),phase:rand()*TAU,weight:Math.max(.07,Math.min(1,(edge-.6)*2.6)),order:rand()};
    points.push(p);
    if(col>0)web.push([p,points[j-1]]);
    if(row>0)web.push([p,points[j-cols]]);
    if(col>0&&row>0&&rand()>.24)web.push(rand()>.5?[p,points[j-cols-1]]:[points[j-1],points[j-cols]]);
  }
  // Five distinct connected clusters spread from the packet markers.
  for(const p of points){
    const distances=sites.map(a=>Math.hypot(a.x-p.x,a.y-p.y));const d=Math.min(...distances);
    p.island=distances.indexOf(d);p.priority=p.island*H*3+d+p.order*H*.14;
  }
  points.sort((a,b)=>a.priority-b.priority);
  points.forEach((p,i)=>{p.rank=i;p.delay=Math.hypot((p.x-W*.5)/W,(p.y-H*.61)/H)});
  const roots=small?[[.04,.46],[.15,.51],[.5,.37],[.85,.51],[.96,.46]]:[[.295,.53],[.37,.408],[.5,.356],[.63,.408],[.705,.53]];
  for(let i=0;i<5;i++){
    const [a,b]=roots[i],root={x:a*W,y:b*H};tethers.push([root,sites[i]]);
    if(i)tethers.push([sites[i-1],sites[i]]);
    const near=points.filter(p=>p.island===i).sort((p,q)=>Math.hypot(p.x-sites[i].x,p.y-sites[i].y)-Math.hypot(q.x-sites[i].x,q.y-sites[i].y));
    for(const p of near.slice(9,37).filter((_,j)=>j%5===0))tethers.push([sites[i],p])
  }
  paintBase();paint(performance.now())
 }
 function paintBase(){
  if(!points)return;
  base.clearRect(0,0,W,H);
  for(let lit=0;lit<2;lit++){
    base.beginPath();
    for(const [a,b] of web){
     if((a.rank<level&&b.rank<level)!==!!lit||a.weight<.88||b.weight<.88)continue;
     line(base,a,b)
    }
    base.lineWidth=lit?.9:.65;base.strokeStyle=lit?'#ffbb5159':W<680?'#ef8e3524':'#f8943c38';base.stroke();
  }
  base.beginPath();for(const [a,b] of tethers)line(base,a,b);
  base.lineWidth=1;base.shadowColor='#ff7e14';base.shadowBlur=7;base.strokeStyle='#ffd167a6';base.stroke();base.shadowBlur=0;
  for(const p of points){
    base.globalAlpha=p.weight;
    if(p.rank<level){bloom(base,p,p.r*6);base.fillStyle='#ffeeb1'}
    else base.fillStyle=p.r>1.1?'#e79d5ac4':'#dc82487a';
    base.beginPath();dot(base,p,p.r*(p.rank<level?1.35:1));base.fill()
  }
  base.globalAlpha=1;
  for(let i=0;i<5;i++){
    const a=sites[i],r=W<680?23:W<940?30:38;
    base.strokeStyle='#ffcc7955';base.lineWidth=.8;
    for(const n of [1,1.14]){base.beginPath();dot(base,a,r*n);base.stroke()}
    for(let j=0;j<12;j++){const t=j*TAU/12;const p={x:a.x+Math.cos(t)*r*1.14,y:a.y+Math.sin(t)*r*1.14};bloom(base,p,j%3?5:11)}
  }
  if(on){const p={x:W*.5,y:H*.323};bloom(base,p,28);spark(base,p,9,'#fff6bd')}
 }
 function paint(now){
  if(!points)return;
  ctx.clearRect(0,0,W,H);ctx.drawImage(cache,0,0,W,H);
  const t=now/1000,age=origin<0?10:(now-origin)/1000;
  ctx.globalCompositeOperation='lighter';
  if(!reduced()){
   for(let i=0;i<tethers.length;i++){
    const [a,b]=tethers[i];const k=(t*(.19+i%4*.045)+i*.721)%1;
    const p={x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};
    ctx.globalAlpha=Math.sin(Math.PI*k)*.87;bloom(ctx,p,9)
   }
   for(let i=3;i<count;i+=19){
    const p=points[i];ctx.globalAlpha=p.weight*(.5+.48*Math.sin(p.phase+t*2.4));
    bloom(ctx,p,7+p.r*3);if(i%4===0)spark(ctx,p,p.r*3,'#ffdea0')
   }
   if(age<2.25){
    const wave=age*.48;
    ctx.beginPath();
    for(const [a,b] of web)if(Math.abs(a.delay-wave)<.048)line(ctx,a,b);
    ctx.globalAlpha=.64;ctx.strokeStyle='#ffb236';ctx.lineWidth=1.2;ctx.stroke();
    for(const p of points){
      const gain=Math.max(0,1-Math.abs(p.delay-wave)*9);
      if(gain>0){ctx.globalAlpha=gain*.8;bloom(ctx,p,7+p.r*5)}
    }
    for(let i=0;i<74;i++){
      const a=i*2.39,m=(i%9+3)*age*21;
      const p={x:W*.5+Math.cos(a)*m,y:H*.6+Math.sin(a)*m+age*age*36};
      ctx.globalAlpha=Math.max(0,1-age/1.95);bloom(ctx,p,14);spark(ctx,p,3,'#fff0b5')
    }
   }
   if(hand){
    for(const p of points){const dist=Math.hypot(p.x-hand.x,p.y-hand.y);if(dist<66){ctx.globalAlpha=.58*(1-dist/66);bloom(ctx,p,11)}}
   }
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 }
 function tick(t){raf=0;if(!active||document.hidden||reduced())return;
   if(t-last>(t-origin<2300?23:54)){paint(t);last=t}
   raf=requestAnimationFrame(tick)
 }
 function play(){cancelAnimationFrame(raf);paint(performance.now());raf=requestAnimationFrame(tick)}
 board.addEventListener('pointermove',e=>{const r=board.getBoundingClientRect();hand={x:e.clientX-r.left,y:e.clientY-r.top}});
 board.addEventListener('pointerleave',()=>{hand=null});
 new ResizeObserver(make).observe(board);
 new IntersectionObserver(([v])=>{active=v.isIntersecting;play()}).observe(board);
 document.addEventListener('visibilitychange',play);
 document.addEventListener('click',e=>{if(e.target.closest('#motion'))play()});
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',play);
 return {update(n,lit){level=n;on=lit;make()},pulse(){origin=performance.now();play()}}
}

window.setupLights=({start,end,cfg,dialog,open,message,fill,getWords})=>{
 const {targets}=cfg.lights,goal=targets.at(-1);
 let schedule;
 try{schedule=window.lanternClock(window.lightPlan,start,end,goal)}
 catch(err){console.error(err);schedule={at:()=>0,timeline:[]}}
 const liveApi=!cfg.preview&&cfg.lights.api;
 const key='bg-light-'+cfg.start+(cfg.preview?'-demo':liveApi?'-global':'-live');
 const safeRead=name=>{try{return localStorage.getItem(name)}catch{return null}};
 const save=(name,v)=>{try{localStorage.setItem(name,v);return true}catch{return false}};
 const loadId=()=>{const id=safeRead(key);return /^[A-F0-9]{12}$/.test(id)?id:''};
 let id=liveApi?'':loadId(),stored=true,current=-1,phase='',domLang='',timer,layer,mark=0;
 let online=!liveApi,pending=false,syncing=false,clockOffset=0,officialFromServer=0,apiError=false,requestId=loadId();
 let siteCount=liveApi?0:Math.min(goal,Math.max(0,Math.trunc(Number(window.lightUpdate?.confirmed)||0)));
 const year=$('#yearLights'),button=$('#oneLamp');
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||$('#motion')?.getAttribute('aria-pressed')==='true';
 const map=starMap(reduced);
 function apiText(){
  return ({
   'zh-CN':{loading:'正在连接全站统计…',error:'统计暂不可用，请稍后重试。',sending:'正在点亮…',players:'玩家点亮',times:'次',assist:'官方助力',lights:'盏'},
   'zh-Hant':{loading:'正在連接全站統計…',error:'統計暫不可用，請稍後重試。',sending:'正在點亮…',players:'玩家點亮',times:'次',assist:'官方助力',lights:'盞'},
   en:{loading:'Connecting to global count…',error:'Count temporarily unavailable. Please retry.',sending:'Lighting…',players:'Player lights',times:'',assist:'Official support',lights:''},
   ko:{loading:'전체 점등 통계 연결 중…',error:'통계를 불러올 수 없습니다. 잠시 후 다시 시도하세요.',sending:'점등 중…',players:'참가자 점등',times:'회',assist:'공식 지원',lights:'개'}
  })[document.documentElement.lang];
 }
 function adopt(data){
  if(!Number.isSafeInteger(data.count)||data.count<0||!Number.isSafeInteger(data.official)||data.official<0||!Number.isFinite(data.serverNow))throw Error('Invalid count');
  siteCount=Math.max(siteCount,data.count);officialFromServer=data.official;clockOffset=data.serverNow-Date.now();
  if(/^[A-F0-9]{12}$/.test(data.receipt||'')){id=data.receipt;requestId=id;stored=save(key,id)}
  online=true;apiError=false;
 }
 async function sync(){
  if(!liveApi||syncing||pending)return;
  syncing=true;try{const r=await fetch(liveApi,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('Count unavailable');adopt(await r.json())}
  catch{online=false;apiError=true}
  finally{syncing=false;render()}
 }
 function stats(){
  const now=Date.now()+clockOffset,early=now<start,over=now>=end;
  const confirmed=early?0:siteCount;
  const assisted=Math.min(Math.max(0,goal-confirmed),Math.max(0,liveApi?officialFromServer:schedule.at(now)));
  const total=Math.min(goal,confirmed+assisted+(cfg.preview&&id?1:0));
  return {total,confirmed,assisted,phase:early?'later':over?'past':'live',reached:targets.filter(n=>total>=n).length};
 }
 function closeShow(){clearTimeout(timer);layer?.remove();layer=null}
 function shower(preview,i){
  closeShow();const w={...getWords(),...locales[document.documentElement.lang]};
  layer=document.createElement('div');layer.className='packetRain';
  const text=document.createElement('button');text.textContent=(preview?w.demoLabel:w.stage.replace('{i}',i+1)+' · '+w.unlock)+'  ×';
  text.onclick=closeShow;layer.append(text);
  if(!reduced())for(let j=0;j<(innerWidth<650?26:55);j++){
    const item=document.createElement('i');item.setAttribute('aria-hidden','true');item.innerHTML=packet;
    item.style.cssText='left:'+Math.random()*98+'%;width:'+(22+Math.random()*30)+'px;animation-delay:'+Math.random()*1.9+'s;animation-duration:'+(2.1+Math.random()*1.15)+'s;--dx:'+(Math.random()*180-90)+'px;--spin:'+(Math.random()*260-130)+'deg';
    layer.append(item)
  }
  document.body.append(layer);timer=setTimeout(closeShow,reduced()?2800:5300);
 }
 function details(i){
  const w={...getWords(),...locales[document.documentElement.lang]},reached=stats().reached;
  let rows='';
  if(i==null){
   const max=window.lightPlan?.maxStep;
   const step=domLang==='en'?(max===1?'1 light':'1–'+max+' lights'):max===1?'1':'1'+(domLang==='ko'?'~':' 至 ')+max;
   const daily=schedule.timeline.length?'<p>'+w.daily.replace('{step}',step)+'</p>':'';
   rows='<p>'+w.how+'</p>'+daily+'<p>'+w.ruleRain+'</p>';
   if(window.lightUpdate?.asOf&&Number.isFinite(Date.parse(window.lightUpdate.asOf)))rows+='<p>'+w.sync+' · '+new Date(window.lightUpdate.asOf).toISOString().slice(0,16).replace('T',' ')+' UTC</p>';
  }else{
   rows='<h3>'+w.group+' · '+fmt(targets[i])+'　'+(i<reached?w.unlock:w.locked)+'</h3><p>'+(i<reached?w.wait:w.notYet.replace('{n}',fmt(targets[i])))+'</p><p>'+w.ruleRain+'</p>';
  }
  const action=stats().phase==='live'&&(id||!button.disabled)?'<button id="rainAction" class="btn gold">'+(id?w.mine:w.once)+'</button>':'';
  open('rules lightsInfo','<h2 id="dialogTitle">'+(i==null?w.lightHow:w.stage.replace('{i}',i+1))+'</h2>'+rows+'<p>'+fill(w.rainInfo)+'</p>'+action+(cfg.preview?'<button class="btn gold" id="tryRain">'+w.demoRain+'</button>':''));
  if($('#rainAction'))$('#rainAction').onclick=()=>{
   if(id){receipt();return}
   dialog.close();closeShow();button.scrollIntoView({block:'center',behavior:'instant'});button.click()
  };
  if($('#tryRain'))$('#tryRain').onclick=()=>{dialog.close();shower(true,i||0)}
 }
 function receipt(){
  const w={...getWords(),...locales[document.documentElement.lang]},body=(cfg.preview?w.mark+'\n':'')+w.why+'\n'+w.code+' 2027-'+id;
  message(w.thanks,(stored?'':w.offline+' ')+(cfg.preview?w.sample:w.manual),body,'<div class="litCode">'+w.code+'　2027-'+id+'</div>');
  if(cfg.preview||stats().phase==='past')$('#modal .requestActions a').hidden=true;
  if(stats().phase==='past'&&!cfg.preview)$('#modal>p').textContent=w.closed
 }
 function render(){
  const w={...getWords(),...locales[document.documentElement.lang]},s=stats(),n=s.reached;
  current=s.total;phase=s.phase;domLang=document.documentElement.lang;
  year.classList.toggle('isOn',!!id||current===goal);
  button.disabled=!id&&(pending||(!liveApi&&current===goal)||!cfg.preview&&phase!=='live'||(liveApi&&!online&&!apiError));
  year.disabled=button.disabled;
  year.setAttribute('aria-label',id?({'zh-CN':'重播点亮特效','zh-Hant':'重播點亮特效',en:'Replay glow',ko:'점등 효과 다시 보기'})[domLang]:w.once);
  button.textContent=id?w.mine:pending?apiText().sending:liveApi&&!online?apiText()[apiError?'error':'loading']:(!liveApi&&current===goal)?w.full:button.disabled?w[phase]:w.once;
  const counter=$('#lampCount'),was=counter.textContent;
  counter.textContent=fmt(current);
  if(was&&was!==counter.textContent&&!reduced()){
    counter.animate([{color:'#fffbe0',textShadow:'0 0 18px #ffb728'},{color:'#ffdf79',textShadow:'none'}],{duration:1100});
  }
  $('#lampGoal').textContent='/ '+fmt(goal)+' '+w.unit;
  const labels=apiText();
  $('#lampBreakdown').textContent=liveApi&&!online?labels[apiError?'error':'loading']:labels.players+' '+fmt(s.confirmed)+(labels.times?' '+labels.times:'')+' · '+labels.assist+' '+fmt(s.assisted)+(labels.lights?' '+labels.lights:'');

  $('#lampBar').setAttribute('aria-valuemax',goal);$('#lampBar').setAttribute('aria-valuenow',current);

  $('#nextLamp').textContent=n===targets.length?w.finish:w.next.replace('{n}',fmt(targets[n]-current)).replace('{i}',n+1);
  $('#lampCaption').textContent=(cfg.preview?w.previewOnly+' ':'')+(id&&!cfg.preview?w.pending:w.rainTip);
  $('#rainDemo').textContent=cfg.preview?w.demoRain:w.lightHow;
  $('#rainDemo').hidden=!cfg.preview;
  const old=document.activeElement?.dataset.rain;
  $('#rainLevels').innerHTML=targets.map((target,i)=>'<button data-rain="'+i+'" class="'+(i<n?'unlocked':i===n?'upNext':'')+'" aria-label="'+w.stage.replace('{i}',i+1)+' '+fmt(target)+' '+(i<n?w.unlock:w.locked)+'">'+packet+'<b>'+fmt(target)+'</b><small>'+(i<n?w.unlock:w.locked)+'</small></button>').join('');
  map.update(current,!!id);
  if(old)$('#rainLevels button[data-rain="'+old+'"]').focus({preventScroll:true});
  if(!cfg.preview&&phase==='live'&&n>Math.max(mark,Number(safeRead(key+'-show'))||0)&&!dialog.open){
    mark=n;save(key+'-show',n);shower(false,n-1)
  }
 }
 function refresh(){
  const s=stats();
  if(current!==s.total||phase!==s.phase||domLang!==document.documentElement.lang)render();
 }
 function pulse(){
   if(reduced())return;
   map.pulse();year.classList.remove('shineNow');void year.offsetWidth;year.classList.add('shineNow')
 }
 year.onclick=()=>{if(!id)button.click();else pulse()};
 button.onclick=async()=>{
   if(liveApi){
    if(id){receipt();return}
    if(pending||stats().phase!=='live')return;
    if(!online){await sync();if(!online)return}
    if(!requestId){const bytes=crypto.getRandomValues(new Uint8Array(6));requestId=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();save(key,requestId)}
    pending=true;render();
    try{
     const r=await fetch(liveApi,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({receipt:requestId}),signal:AbortSignal.timeout(7000)});
     if(!r.ok)throw Error('Registration failed');
     adopt(await r.json());
     if(!id)throw Error('Missing persisted receipt');
    }catch{apiError=true;online=false}
    finally{pending=false;render()}
    if(id){pulse();receipt()}
    return;
   }
   id=loadId()||id;
   if(id){render();receipt();return}
   refresh();if(button.disabled)return;
   const bytes=crypto.getRandomValues(new Uint8Array(6));
   id=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
   stored=save(key,id);render();
   if(reduced()){receipt();return}
   pulse();
   setTimeout(()=>{year.classList.remove('shineNow');if(!dialog.open&&!layer&&button.getBoundingClientRect().bottom>0&&button.getBoundingClientRect().top<innerHeight)receipt()},2350)
 };
 $('#rainLevels').onclick=e=>{const el=e.target.closest('[data-rain]');if(el)details(+el.dataset.rain)};
 $('#lightRules').onclick=()=>details();
 $('#rainDemo').onclick=()=>shower(true,0);
 addEventListener('storage',e=>{if(e.key===key&&loadId()){if(liveApi){requestId=loadId();sync()}else{id=loadId();render()}}});
 addEventListener('pageshow',()=>{refresh();sync()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh();sync()}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeShow()});
 dialog.addEventListener('close',()=>{if(!cfg.preview&&stats().reached>mark)render()});

 if(liveApi){queueMicrotask(sync);setInterval(()=>{if(!document.hidden)sync()},10000)}
 return {render,refresh};
};
})();
