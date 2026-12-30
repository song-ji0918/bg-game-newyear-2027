(()=>{
const cv=document.querySelector('#sparks'),x=cv.getContext('2d'),hero=cv.parentElement;
const sky=document.querySelector('#lantern-sky'),air=sky.getContext('2d');
if(!x||!air)return;
let vw,vh,gutter;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),button=document.createElement('button');
button.id='motion';hero.appendChild(button);
let paused=reduced.matches, visible=true,frame,prev=0,seconds=.25,W,H,phone,sx,sy,ox,oy;
const rnd=Math.random,pi=Math.PI,clamp=t=>Math.max(0,Math.min(1,t));
function label(){
 const captions={'zh-CN':['暂停动画','播放动画'],'zh-Hant':['暫停動畫','播放動畫'],en:['Pause animation','Play animation'],ko:['애니메이션 정지','애니메이션 재생']};
 button.setAttribute('aria-pressed',String(paused));button.title=captions[document.documentElement.lang][+paused];button.setAttribute('aria-label',button.title);
 button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke-width:1">'+(paused?'<path d="M6 3v18l14-9z"/>':'<path d="M6 4h3v16H6zM15 4h3v16h-3z"/>')+'</svg>';
}
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function resize(){
 vw=sky.clientWidth;vh=sky.clientHeight;
 gutter=Math.min(108,document.querySelector('.foot').getBoundingClientRect().left,document.querySelector('.head').getBoundingClientRect().left);
 const density=Math.min(devicePixelRatio||1,1.6,Math.sqrt(2600000/(vw*vh)));
 sky.width=Math.round(vw*density);sky.height=Math.round(vh*density);
 air.setTransform(sky.width/vw,0,0,sky.height/vh,0,0);
 W=hero.clientWidth;H=hero.clientHeight;phone=W<=700;
 const scale=Math.min(devicePixelRatio||1,1.6,2200/W);
 cv.width=Math.round(W*scale);cv.height=Math.round(H*scale);x.setTransform(scale,0,0,scale,0,0);
 const image=hero.querySelector('picture img'),b=image.getBoundingClientRect(),pos=getComputedStyle(image).objectPosition.split(' ').map(n=>parseFloat(n)/100);
 const ratio=phone?1006/1564:2020/778;sx=Math.max(b.width,b.height*ratio);sy=sx/ratio;
 ox=(b.width-sx)*pos[0];oy=b.top-hero.getBoundingClientRect().top+(b.height-sy)*pos[1];
 if(!paused||!reduced.matches){draw(seconds);drawSky(seconds)}
}
function glow(cx,cy,r,c,ctx=x){
 const grad=ctx.createRadialGradient(cx,cy,0,cx,cy,r);grad.addColorStop(0,c);grad.addColorStop(1,'rgba(255,93,6,0)');
 ctx.fillStyle=grad;ctx.fillRect(cx-r,cy-r,r*2,r*2)
}
function lantern(u,v,size,opacity,wave,ctx=x){
 ctx.save();ctx.globalAlpha=opacity;ctx.translate(u,v);ctx.rotate(Math.sin(wave)*.115);ctx.scale(size/64,size/64);
 ctx.globalCompositeOperation='lighter';glow(0,12,95,'#ff671898',ctx);
 ctx.globalCompositeOperation='source-over';
 const skin=ctx.createLinearGradient(0,-43,0,41);
 for(const [t,c] of [[0,'#da3a17'],[.17,'#ff5222'],[.65,'#ff921f'],[.87,'#ffe180'],[1,'#ff9d19']])skin.addColorStop(t,c);
 ctx.fillStyle=skin;ctx.strokeStyle='#ffcd67';ctx.lineWidth=1.3;
 ctx.beginPath();ctx.moveTo(-22,38);ctx.bezierCurveTo(-23,14,-37,-23,-29,-33);ctx.bezierCurveTo(-20,-45,18,-45,29,-33);ctx.bezierCurveTo(37,-23,23,14,22,38);ctx.quadraticCurveTo(0,46,-22,38);ctx.fill();ctx.stroke();
 ctx.save();ctx.clip();ctx.fillStyle='#a922183b';ctx.beginPath();ctx.moveTo(-13,43);ctx.quadraticCurveTo(-12,2,-20,-45);ctx.lineTo(-40,-44);ctx.lineTo(-40,50);ctx.fill();
 glow(1,32,42,'#fffdd5',ctx);ctx.strokeStyle='#fff9a068';ctx.lineWidth=.9;
 for(const j of [-1,1]){ctx.beginPath();ctx.moveTo(j*15,-42);ctx.quadraticCurveTo(j*22,-23,j*12,40);ctx.stroke()}
 for(let i=0;i<13;i++){ctx.fillStyle='#ffeb7728';ctx.fillRect(-30,-31+i*5,60,.75)}
 ctx.restore();
 ctx.beginPath();ctx.ellipse(0,38,22,4,0,0,2*pi);ctx.fillStyle='#ffda72';ctx.fill();ctx.strokeStyle='#ed7125';ctx.lineWidth=2;ctx.stroke();
 ctx.globalCompositeOperation='lighter';glow(0,37,16+2*Math.sin(wave*6),'#fff3a9',ctx);ctx.restore()
}
// The close lanterns rise in the gutters. More distant lights travel across the page.
const embers=Array.from({length:170},()=>[rnd(),rnd(),rnd()*pi*2,rnd()]);
const ember=document.createElement('canvas');
ember.width=ember.height=64;
const ink=ember.getContext('2d');
glow(32,32,32,'#ff7b0099',ink);
glow(32,32,13,'#ffc055cc',ink);
ink.fillStyle='#fff0a7';ink.beginPath();ink.arc(32,32,5,0,2*pi);ink.fill();
function drawSky(t){
 const small=vw<=760;
 air.clearRect(0,0,vw,vh);air.save();
 const count=Math.min(embers.length,Math.max(40,Math.round(vw*vh/7900)));
 for(let i=0;i<count;i++){
   const [u,v,phase,z]=embers[i];
   const y=vh*(1-(v+t*(12+30*z)/vh)%1);
   const px=u*vw+Math.sin(t*.65+phase)*11+Math.sin(t*.17+phase)*18;
   const pulse=.5+.5*Math.cos(phase+t*(1.5+z));
   const r=(small?2.5:3)+z*z*8;
   air.globalAlpha=(.22+.6*pulse)*clamp(Math.min(y,vh-y)/48);
   air.drawImage(ember,px-r,y-r,r*2,r*2);
   if(i%11===0&&pulse>.64){
     const a=(pulse-.64)*r*1.3;
     air.fillStyle='#ffdd88';air.beginPath();
     air.moveTo(px,y-a*1.4);air.lineTo(px+.7,y-.7);air.lineTo(px+a,y);air.lineTo(px+.7,y+.7);
     air.lineTo(px,y+a*1.4);air.lineTo(px-.7,y+.7);air.lineTo(px-a,y);air.lineTo(px-.7,y-.7);air.fill()
   }
 }
 air.restore();
 const far=small?4:8;
 for(let i=0;i<far;i++){
   const phase=i*2.39996;
   const v=(.32+i*.618+t*(16+i%4*3)/(vh+60))%1;
   const px=vw*(.08+.84*((.16+i*.38197)%1))+Math.sin(t*.45+phase)*12;
   const size=(small?7:9)+(i%3)*2;
   lantern(px,vh+30-v*(vh+60),size,.28+.13*Math.sin(t*1.5+phase),t+phase,air);
 }
 for(let side=0;side<2;side++){
   const period=(vh+98)/(small?31+side*3:38+side*4);
   const n=small?2:3;
   for(let i=0;i<n;i++){
     const f=(t/period+i/n+.12+side*.19)%1;
     const wave=t*.67+i*2.31+side*4;
     const inset=gutter*(.49+.08*Math.cos(wave)+.04*Math.sin(t*.25+side));
     const size=Math.min(gutter*.82,(small?11:23)+(i===side?(small?4:11):0));
     const y=vh+49-f*(vh+98);
     lantern(side?vw-inset:inset,y,size,(.86+.06*Math.sin(wave*3))*clamp(Math.min(f,1-f)*11),wave,air);
   }
 }
}
const dust=Array.from({length:55},()=>[rnd(),rnd(),rnd()*2*pi,.3+rnd()**2*1.4]);
const rays=Array.from({length:78},(_,i)=>[pi*2*i/78+rnd()*.03,.62+rnd()*.42,1+rnd()*.48,rnd()>.74]);
function fire(cx,cy,R,t,hue){
 if(t<0||t>3.15)return;
 x.save();x.globalCompositeOperation='lighter';x.translate(cx,cy);
 if(t<.7){const y=(1-t/.7)**1.65*R*1.75;
 const trail=x.createLinearGradient(0,y,0,y+35);trail.addColorStop(0,'#fff8cf');trail.addColorStop(1,'#ff6b1400');x.fillStyle=trail;x.fillRect(-.9,y,1.8,35);glow(0,y,7,'#ffaf3d');x.restore();return}
 let f=(t-.7)/2.45;
 glow(0,0,R*(.38+f),'rgba(255,128,42,'+(.8*Math.exp(-f*9))+')');
 for(const [a,len,speed,red] of rays){
 const k=clamp(f*speed);if(k===1)continue;
 const d=R*len*(1-(1-k)**4),ca=Math.cos(a),sa=Math.sin(a);
 x.lineWidth=red?1.55:1.1;
 x.strokeStyle=red?'#ff8260':hue;
 for(let n=0;n<4;n++){
 let l=Math.max(0,k-n*.018),m=Math.max(0,l-.018);
 const l0=R*len*(1-(1-l)**4),l1=R*len*(1-(1-m)**4);
 x.globalAlpha=clamp((1-k)**1.5*(1-n/4)*1.22);
 x.beginPath();x.moveTo(l0*ca,l0*sa+R*l*l*.42);x.lineTo(l1*ca,l1*sa+R*m*m*.42);x.stroke()
 }
 x.globalAlpha=clamp((1-k)*(.8+.2*Math.cos(k*49+a)));x.fillStyle='#fff6c5';x.fillRect(d*ca-1,d*sa+R*k*k*.42-1,1.8,1.8)
 }
 x.restore()
}
function draw(t){
 x.clearRect(0,0,W,H);x.save();x.globalCompositeOperation='lighter';
 for(const [a,b,c,r] of dust){
 const y=H*((b+1-t*(.018+r*.01)%1)%1),u=W*a+Math.sin(c+t*.7)*11;
 x.globalAlpha=(.5+.3*Math.sin(t*2+c))*clamp(5*Math.min(y/H,1-y/H));x.fillStyle='#ffb442';x.beginPath();x.arc(u,y,r,0,2*pi);x.fill();
 if(r>1.35)glow(u,y,6,'#fa741baa')
 }
 x.restore();
 const stars=phone?[[.15,.378,.114],[.85,.406,.102],[.29,.347,.071]]:[[.594,.19,.074],[.887,.129,.049],[.483,.285,.055],[.094,.38,.052]];
 stars.forEach(([a,b,r],j)=>fire(ox+sx*a,oy+sy*b,r*sx,(t+j*2.27)%(phone?7.1:9.2),'#ffcb65'));
 const edges=phone?[]:[.375,.461,.544];
 edges.forEach((a,i)=>{
 const f=(t/(13+2*(i%3))+i*.371)%1,edge=phone?W*a:ox+sx*a,y=phone?H*(.79-.82*f):oy+sy*(.78-.86*f);
 lantern(edge+Math.sin(i*35+f*7)*13,y,(phone?10:12)+(i%3)*4,clamp(Math.min(f,1-f)*6)*.87,t+i*2)
 });
 if(!phone){
 const p=(t%8)/8,base=ox+sx*.524,hand=oy+sy*.555,air=sy*(p**1.7)*.73;
 x.save();x.globalCompositeOperation='lighter';x.globalAlpha=(1-clamp(p*2))*.8;glow(base,hand,sy*.14,'#ff971990');x.restore();
 lantern(base+Math.sin(p*6+1)*sx*.012,hand-sy*.10-air+Math.cos(p*11)*4,Math.min(79,sy*.115)*(1-.34*p),clamp(Math.min(p*10,(1-p)*7)),t*1.4)
 }
}
function tick(t){frame=0;if(paused||document.hidden)return;
 if(!prev)prev=t;
 if(t-prev>=32){seconds+=Math.min(.08,(t-prev)*.001);prev=t;drawSky(seconds);if(visible)draw(seconds)}
 frame=requestAnimationFrame(tick)}
function run(){cancelAnimationFrame(frame);prev=0;if(!paused&&!document.hidden)frame=requestAnimationFrame(tick);label()}
button.onclick=()=>{paused=!paused;run()};reduced.onchange=()=>{paused=reduced.matches;if(paused){x.clearRect(0,0,W,H);air.clearRect(0,0,vw,vh)}run()};
addEventListener('resize',resize);document.addEventListener('visibilitychange',run);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(hero);
resize();run()
})();
