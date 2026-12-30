(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],cfg=window.eventSettings,words=window.words;
const start=Date.parse(cfg.start+'T00:00:00Z'),end=Date.parse(cfg.end+'T00:00:00Z')+86400000;
const monthly=cfg.shared+cfg.luckyCount*cfg.luckyValue;
const weekly=cfg.weeklyPrizes.reduce((sum,value)=>sum+(value??0),0);
const rainCount=cfg.lights.targets.length,packetValue=cfg.lights.packetValue,rainTotal=rainCount*packetValue;
const number=n=>n.toLocaleString('en-US'), amount={pool:number(cfg.shared),each:number(cfg.luckyValue),count:cfg.luckyCount,monthly:number(monthly),weekly:number(weekly),first:number(cfg.weeklyPrizes[0]),laterEach:number(cfg.weeklyPrizes[1]),rainTotal:number(rainTotal),packetValue:number(packetValue),rainCount,milestones:cfg.lights.targets.map(number).join(" / "),total:number(monthly+weekly+rainTotal)};
// Mark only reward placeholders. Deposit and turnover requirements stay plain.
const fill=s=>s.replace(/\{(?:pool|each|total|monthly|weekly|first|laterEach|rainTotal|packetValue)\} U/g, '<strong class="rewardValue">$&</strong>').replace(/\{(pool|each|count|total|monthly|weekly|first|laterEach|rainTotal|packetValue|rainCount|milestones)\}/g,(_,k)=>amount[k]);
let lang='zh-CN',w,index=0,selected=new Set(),copyId=0;
const dialog=$('dialog'), modal=$('#modal'),languages=$('#choices'),music=$('#music');
const lighting=window.setupLights({start,end,cfg,dialog,open,message,fill,getWords:()=>w});
const period=()=>[start,end-1].map(dt=>new Intl.DateTimeFormat(lang,{timeZone:'UTC',year:'numeric',month:'short',day:'numeric'}).format(dt)).join(' – ')+' (UTC)';
const weekOneStart = Date.parse(cfg.firstWeekStart+'T00:00:00Z');
const weekOneEnds = weekOneStart + 7 * 86400000;
const claimsEnd = weekOneEnds + 86400000;
const phaseOne = (now=Date.now()) => now < weekOneStart ? 'later' : now < weekOneEnds ? 'live' : now < claimsEnd ? 'claiming' : 'past';
const roundName=i=>w.round.replace('{n}',i+1);
const shortDate=d=>new Intl.DateTimeFormat(lang,{month:'numeric',day:'numeric',timeZone:'UTC'}).format(d);
let lastPhase;
function weeklyBreakdown(){
 const values=cfg.weeklyPrizes;
 return values.slice(1).every(n=>n===values[1])?fill(w.upcomingRewards):
   values.map((n,i)=>roundName(i)+' <strong class="rewardValue">'+number(n)+' U</strong>').join(' · ');
}
function drawRounds(){
 const status=lastPhase=phaseOne();
 const host=$('#rounds');
 const action=status==='live'?w.enter:w.viewEvent;
 $('#weekLink').textContent=w.weeks+(['live','claiming'].includes(status)?' · '+roundName(0):'')+' →';
 const first='<a class="round weekOne '+status+'" href="'+host.dataset.weekOne+'">'+
  '<span class="roundHead"><b>'+roundName(0)+'</b><small>'+w[status]+'</small></span>'+
  '<img class="weekPacket" src="'+$('#packetArt').src+'" alt=""><strong>'+w.weekOneTitle+'</strong>'+
  '<span>'+w.weekOneDesc+'</span><time>'+shortDate(weekOneStart)+' – '+shortDate(weekOneEnds-1)+'</time><em>'+action+'　→</em></a>';
 const lock='<svg aria-hidden="true" viewBox="0 0 48 48"><rect x="10" y="20" width="28" height="22" rx="5"/><path d="M16 20v-6a8 8 0 0 1 16 0v6M24 30v4"/><circle cx="24" cy="29" r="1.5"/></svg>';
 host.innerHTML=first+[1,2,3].map(i=>'<div class="round upcoming"><span class="roundHead"><b>'+roundName(i)+'</b></span><div class="locked">'+lock+'<strong>'+w.soon+'</strong></div></div>').join('');
}
function gotoWeeks(){
 if(dialog.open)dialog.close();
 location.hash='weeks';
 $('#weeks').scrollIntoView();
 $('#rounds .weekOne').focus({preventScroll:true});
}
const weeklyButton=()=>'<button class="btn gold" data-open="weeks">'+w.weeklyCTA+'</button>';
function prizes(){
 const each=cfg.shared/100;
 open('rules','<h2 id="dialogTitle">'+w.calc+'</h2><p>'+fill(w.prizeSummary)+'</p><p>'+weeklyBreakdown()+'</p><p>'+fill(w.rainInfo)+'</p><h3>'+w.split+' · '+w.extra+'</h3><p>'+fill(w.draw)+'</p><div class="math"><b>'+w.example+'</b><p>'+w.normal+'<strong>'+amount.pool+' ÷ 100 = '+each.toFixed(2)+' U</strong></p><p>'+w.winner+'<strong>'+each.toFixed(2)+' + '+amount.each+' = '+(each+cfg.luckyValue).toFixed(2)+' U</strong></p></div><p>'+w.denom+'</p><p>'+fill(w.few)+'</p>')
}
function copyTools(){
 return '<textarea readonly aria-label="'+w.copyProof+'" rows="5"></textarea><div class="requestActions"><button class="btn gold" id="copyMsg">'+w.copyProof+'</button><a class="btn outline" href="'+(cfg.support||cfg.site)+'" target="_blank" rel="noopener noreferrer">'+(cfg.support?w.contact:w.visit)+'</a></div><div id="notice" role="status"></div>'
}
function message(title,info,body,extra=''){
 open('request','<h2 id="dialogTitle">'+title+'</h2>'+extra+'<p>'+info+'</p>'+copyTools()+'<p>'+w.record+'</p>');
 $('textarea').value=body+'\n'+w.addr;
}
function progress(){message(w.check,w.progressNote,w.progress)}
function time(){
 lighting.refresh();
 const now=Date.now(),early=now<start,over=now>=end;
 if(lastPhase!==phaseOne(now))drawRounds();
 if(dialog.open&&!cfg.preview&&dialog.dataset.roundEnd&&now>=Number(dialog.dataset.roundEnd)){
   if(dialog.querySelector('.pick')){request(-1);return}
   open('rules','<h2 id="dialogTitle">'+w.past+'</h2><p>'+w.weeklyNote+'</p>'+weeklyButton());
 }
 $('#phase').textContent=over?w.done:early?w.before:w.during;
 const secs=Math.max(0,Math.ceil(((early?start:end)-now)/1000));
 $('#time').textContent=over?w.closed:Math.floor(secs/86400)+' '+w.day+' '+[Math.floor(secs/3600)%24,Math.floor(secs/60)%60,secs%60].map(x=>String(x).padStart(2,'0')).join(':');
}
function paint(code){
 lang=code;w=words[code];document.documentElement.lang=code;document.title='BG.GAME 2027 '+w.title;
 all('[data-t]').forEach(x=>x.textContent=w[x.dataset.t]);all('[data-site]').forEach(x=>x.href=cfg.site);
 all('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lang===lang));
 all('#community a').forEach(a=>{
   const name=new URL(a.href).hostname;
   if(name==='discord.com'||name==='www.youtube.com'){
     a.title=(name==='discord.com'?'Discord':'YouTube')+' '+w.homePage;
     a.setAttribute('aria-label',a.title);
   }
 });
 $('#season').textContent=w.season+(cfg.preview?' · '+w.draft:'');
 lighting.render();
 drawRounds();
 $('#period').textContent=period();$('#prize').innerHTML=w.prize.replace('{total}',String(monthly+weekly+rainTotal));
 $('#weekPrizes').innerHTML=weeklyBreakdown();
 $('#rainPool').textContent=amount.rainTotal+' U';
 $('#rainIntro').innerHTML=fill(w.rainIntro);
 $('#weeklyPool').textContent=amount.weekly+' U';
 $('#pool').textContent=amount.pool+' U';
 $('#bonus').textContent=amount.each+' U × '+cfg.luckyCount+' '+w.unit;
 $('#brush').hidden=lang!=='zh-CN';$('#otherTitle').hidden=!$('#brush').hidden;$('#otherTitle').textContent=w.title;
 $('.close').setAttribute('aria-label',w.close); music.setAttribute('aria-label',w.sound);
 $('#row').innerHTML=w.names.slice(0,5).map((n,i)=>'<button class="card" data-card="'+i+'" aria-label="'+n+' '+w.detail+'"><img src="media/card'+i+'.webp" alt="'+n+'" width="640" height="960">'+'<b>'+(lang.startsWith('zh')?'':n+'<br>')+w.taskSummary[i]+'</b>'+'</button>').join('');
 $('#special').innerHTML=[5,6].map(i=>'<button data-card="'+i+'" class="special"><img src="media/card'+i+'.webp" alt="" width="640" height="960"><span><b>'+w.names[i]+'</b><span>'+w.tasks[i]+'</span><em>'+w.detail+'　→</em></span></button>').join('');
 $('#steps').innerHTML=w.steps.map(([head,note],i)=>'<li><i>0'+(i+1)+'</i><h3>'+head+'</h3><p>'+note+'</p></li>').join('');
 $('#questions').innerHTML=w.faqList.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+fill(a.replace(w.upcomingRewards,weeklyBreakdown()))+'</p></details>').join('');
 time();try{localStorage.setItem('bg-five-lang',code)}catch{}
}
function open(type,html){
 delete dialog.dataset.roundEnd;copyId++;
 dialog.className=type;modal.innerHTML=html;
 if(!dialog.open){dialog.showModal();document.documentElement.classList.add('showing')}
 dialog.scrollTop=0;modal.scrollTop=0;
}
function wildDetail(){
 const p=w.wildPaths;
 return '<div class="wild-unlock"><h3>'+p.head+'</h3>'+
 '<div class="wild-path"><b><span>01</span>'+p.a+'</b><div class="wild-grid">'+p.metrics.map((label,i)=>'<div><small>'+label+'</small><strong>'+p.values[i]+'</strong></div>').join('')+'</div></div>'+
 '<div class="wild-path"><b><span>02</span>'+p.b+'</b></div>'+
 '<div class="wild-path"><b><span>03</span>'+p.c+'</b></div>'+
 '<p class="wild-foot">'+p.foot+'</p></div>';
}
function card(i){
 index=(i+7)%7; i=index;
 open('detail','<div class="art"><img src="media/card'+i+'.webp" width="640" height="960" alt="'+w.names[i]+'"></div><div class="detailText"><small>'+w.types[Math.max(0,i-4)]+'</small><h2 id="dialogTitle">'+w.names[i]+'</h2><strong>'+w.tasks[i]+'</strong>'+(i===5?wildDetail():'<p>'+w.notes[i]+'</p>')+(i===6?'<button class="btn gold" data-open="progress">'+w.check+'</button>':i===4?weeklyButton():'<button class="btn gold" data-request="'+i+'">'+w.apply+'</button>')+'<div class="paging"><button data-step="-1" aria-label="'+w.prev+'">←</button><span>0'+(i+1)+' / 07</span><button data-step="1" aria-label="'+w.next+'">→</button></div></div>');
}
function rules(){
 const labels={
  "zh-CN":["集五福","奖励发放","四周活动","点亮 2027","领取与核验"],
  "zh-Hant":["集五福","獎勵發放","四週活動","點亮 2027","領取與核驗"],
  "en":["COLLECT FIVE BLESSINGS","REWARD DISTRIBUTION","FOUR WEEKLY EVENTS","LIGHT UP 2027","CLAIMS & VERIFICATION"],
  "ko":["다섯 복 카드 모으기","보상 지급","4주간 이벤트","2027 점등","수령 및 확인"]
 }[lang];
 const p=text=>'<p>'+text+'</p>';
 const section=(i,body)=>'<section class="rulebook-section" id="rule-part-'+(i+1)+'"><h3><span class="rulebook-num">0'+(i+1)+'</span>'+labels[i]+'</h3>'+body+'</section>';
 const cards='<dl class="rulebook-cards">'+w.names.map((n,i)=>'<div><dt>'+n+'</dt><dd>'+w.tasks[i]+'</dd></div>').join('')+'</dl>';
 const steps='<ol class="rulebook-steps">'+w.steps.map(([head,note])=>'<li><b>'+head+'</b><p>'+note+'</p></li>').join('')+'</ol>';
 const nav='<div class="rulebook-nav">'+labels.map((label,i)=>'<button type="button" data-rule-jump="'+(i+1)+'">'+label+'</button>').join('')+'</div>';
 const header='<div class="rulebook-header"><h2 id="dialogTitle">'+w.rules+'</h2><p><span>'+w.period+'</span> '+period()+'</p></div>';
 open('rules','<div class="rulebook">'+header+nav+
  section(0,p(w.guide)+cards+p(w.wildUnlock)+p(w.wildNote))+
  section(1,'<div class="rulebook-summary">'+p(fill(w.prizeSummary))+'</div>'+p(fill(w.draw))+p(fill(w.few))+p(w.denom)+p(w.verified))+
  section(2,p(weeklyBreakdown())+p(w.weeklyIntro)+p(w.weeklyNote)+p(w.dragonNote)+p(w.weeklyWild))+
  section(3,p(fill(w.rainInfo)))+
  section(4,steps+'<h4>'+w.policy+'</h4>'+p(w.policyBody)+p(w.review))+
  '<button class="btn gold" data-open="apply">'+w.generate+'</button></div>');
}
function request(i){
 if(!cfg.preview&&(Date.now()<start||Date.now()>=end)){
  open('rules','<h2 id="dialogTitle">'+(Date.now()<start?w.later:w.closed)+'</h2><p>'+period()+'</p><p>'+w.enroll+'</p><button class="btn gold" data-open="progress">'+w.check+'</button>');return;
 }
 const applicationCards=[0,1,2,3,5];selected.clear();if(applicationCards.includes(i))selected.add(i);
 open('request','<h2 id="dialogTitle">'+w.apply+'</h2><p>'+(cfg.preview?w.previewOnly+" ":"")+w.hint+'</p><div class="pick">'+applicationCards.map(j=>'<button data-pick="'+j+'">'+w.names[j]+'</button>').join('')+'</div>'+copyTools()+'<button class="textlink" data-open="weeks">'+w.weeklyCTA+' →</button>');
 dialog.dataset.roundEnd=end;
 updateMsg();
}
function updateMsg(){
 const chosen=Array.from(selected).sort().map(i=>w.names[i]);copyId++;
 all('[data-pick]').forEach(el=>el.setAttribute('aria-pressed',selected.has(+el.dataset.pick)));
 $('#copyMsg').disabled=!chosen.length;$('#notice').textContent='';
 $('textarea').value=chosen.length?(cfg.preview?w.mark+"\n":"")+w.msg+chosen.join(lang.startsWith('zh')?'、':', ')+'\n'+w.addr+'  ':'';
}
async function copy(){
 let ok=false;const box=$('textarea'),id=++copyId;
 try{await navigator.clipboard.writeText(box.value);ok=true}catch{box.focus();box.select();try{ok=document.execCommand('copy')}catch{}}
 if(id===copyId&&$('#notice'))$('#notice').textContent=ok?w.copied:w.manual
}
function menu(on){languages.hidden=!on;$('#lang').setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(!e.target.closest('.languages'))menu(false);
 if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}
 if(!el)return;
 const d=el.dataset;
 if(d.open==='prizes')prizes();
 if(d.open==='progress')progress();
 if(d.open==='weeks')gotoWeeks();
 if(el.id==='lang')menu(languages.hidden);
 if(d.lang){paint(d.lang);menu(false);$('#lang').focus()}
 if(d.open==='rules')rules();
 if(d.ruleJump){const section=$('#rule-part-'+d.ruleJump);if(section)section.scrollIntoView({block:'start',behavior:'smooth'});}
 if(d.open==='policy')open('rules','<h2 id="dialogTitle">'+w.policy+'</h2><p>'+w.policyBody+'</p><p>'+w.review+'</p>');
if(d.open==='apply')request(-1);
 if('close' in d)dialog.close();
 if('card' in d)card(+d.card);
 if(d.step){card(index+Number(d.step));$('[data-step="'+d.step+'"]').focus({preventScroll:true})}
 if('request' in d)request(+d.request);
 if('pick' in d){const i=Number(d.pick);if(selected.has(i))selected.delete(i);else selected.add(i);updateMsg()}
 if(el.id==='copyMsg')copy();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!languages.hidden){menu(false);$('#lang').focus()}
 if(dialog.open&&dialog.className==='detail'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();card(index+(e.key==='ArrowLeft'?-1:1))}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.languages'))menu(false)});
dialog.addEventListener('close',()=>{document.documentElement.classList.remove('showing');copyId++});
try{const p=localStorage.getItem('bg-five-lang');if(Object.hasOwn(words,p))lang=p}catch{}
paint(lang);setInterval(time,1000);
if(cfg.music){
 const player=new Audio();player.loop=true;player.volume=.38;player.preload='none';player.src=cfg.music;music.hidden=false;
 const sync=()=>music.setAttribute('aria-pressed',String(!player.paused));
 player.onplaying=player.onpause=sync;music.onclick=async()=>{if(!player.paused){player.pause();return}try{await player.play()}catch{music.title=w.noMusic;music.setAttribute('aria-label',w.noMusic);music.classList.add('unavailable')}};
}
const navs=all('nav a');function active(){
 const cur=navs.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.42).pop();
 navs.forEach(a=>a.classList.toggle('current',a===cur));
 const how=$('#how'),r=how.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){
 all('#steps h3').forEach((e,i)=>e.classList.toggle('shine',r.top<innerHeight*(.82-i*.12)))}
}
active();addEventListener('scroll',active,{passive:true});
})();
