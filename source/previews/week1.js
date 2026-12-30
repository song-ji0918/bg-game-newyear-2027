(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const target = [...'2027'];
  const lamps = all('.targets b');
  const start = $('#start'), hint = $('#hint'), board = $('#board'), assist = $('#assist');
  const game = $('#game'), result = $('#result'), request = $('#request'), note = $('textarea');
  const from = Date.parse('2027-01-01T00:00:00Z'), until = Date.parse('2027-01-08T00:00:00Z');
  const claimUntil=until+86400000;
  const inWeek = time => time >= from && time < until;
  const claimOpen = time => time >= from && time < claimUntil;
  const fortunes = [
    ['灯火可亲','愿新的一年，推门有笑声，回家有灯等。'],
    ['春风有信','愿你等的好消息，伴着春风敲门。'],
    ['山海相逢','愿想见的人，隔山隔海也能坐到一桌。'],
    ['万事胜意','愿今年的欢喜，比许下的心愿多一点。'],
    ['花开有时','愿你认真种下的每颗种子，都有花期。'],
    ['岁岁安康','愿你三餐有味，四季好眠。'],
    ['一路生花','愿你走过的路，回头看时都有花开。']
  ];
  let phase = 'idle', matched = 0, moves = 8, streak = 0, assisted = false, deck = [], clue = null;
  let record = null, roundStart = 0, openTimer = 0;
  const motion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && $('#motion')?.getAttribute('aria-pressed') !== 'true';
  const timeText = time => new Date(time).toISOString().slice(0,19).replace('T',' ')+' UTC';
  const sessionKey = 'bg-newyear-2027-week1-last';
  function save() { try { sessionStorage.setItem(sessionKey, JSON.stringify(record)); } catch {} }
  try {
    const old = JSON.parse(sessionStorage.getItem(sessionKey));
    if (old && Number.isFinite(old.time) && Math.abs(old.time) < 1e14 && Number.isInteger(old.turns) && old.turns>=4 && old.turns<=8 &&
        /^[2013678]{8}$/.test(old.board) && Number.isInteger(old.fortune) && fortunes[old.fortune]) record = {...old,valid:old.valid===true&&inWeek(old.time)&&(!Number.isFinite(old.roundStart)||inWeek(old.roundStart))};
  } catch {}
  function animate(node,frames,ms) {
    const anim=node.animate(frames,{duration:ms,easing:'cubic-bezier(.17,.68,.35,1)'});
    anim.onfinish=anim.oncancel=()=>node.remove();
  }
  function burst(el,container=document.body,combo=1) {
    if (!motion()) return;
    const r=el.getBoundingClientRect(), modal=container===result;
    const offset=modal?container.getBoundingClientRect():{left:0,top:0};
    const count=modal?36:12+combo*5;
    for (let i=0;i<count;i++) {
      const dot=document.createElement('i');
      dot.className='burst';
      const a=Math.PI*2*i/count, d=(modal?105:36+combo*10)*(.68+Math.random()*.7);
      dot.style.left=(r.left+r.width/2-offset.left-3)+'px';
      dot.style.top=(r.top+r.height/2-offset.top-3+(modal?result.scrollTop:0))+'px';
      if (i%3===0) dot.style.background='#fffbc9';
      container.append(dot);
      animate(dot,[{transform:'scale(1)',opacity:1},{transform:'translate('+d*Math.cos(a)+'px,'+(d*Math.sin(a)+14)+'px) scale(.15)',opacity:0}],600+Math.random()*340);
    }
  }
  function light(tile,index) {
    if (!motion()) return;
    const a=tile.getBoundingClientRect(), b=lamps[index].getBoundingClientRect();
    const x=a.left+a.width/2, y=a.top+a.height/2;
    const dx=b.left+b.width/2-x, dy=b.top+b.height/2-y;
    const fire=document.createElement('i');fire.className='fly';fire.textContent=target[index];
    fire.style.cssText='left:'+(x-20)+'px;top:'+(y-20)+'px;width:40px;height:40px';document.body.append(fire);
    animate(fire,[{opacity:0},{opacity:1,transform:'translate('+dx*.47+'px,'+(dy*.5-52)+'px) scale(1.34)'},{opacity:.15,transform:'translate('+dx+'px,'+dy+'px) scale(.6)'}],470);
    const currentDeck=deck, combo=streak;
    setTimeout(()=>{if(currentDeck===deck)burst(lamps[index],document.body,combo);},355);
  }
  function clearClue() {
    if(clue) clue.classList.remove('clue');
    clue=null;
  }
  function render() {
    game.dataset.state=phase;
    $('#moves').textContent='剩余 '+moves+' 次';
    $('#found').textContent='已点亮 '+matched+' / 4';
    $('.meter i').style.transform='scaleX('+(moves/8)+')';
    lamps.forEach((lamp,i)=>{
      lamp.classList.toggle('lit',i<matched);
      lamp.classList.toggle('next',i===matched && phase==='play');
    });
    deck.forEach((tile,i)=>{
      tile.disabled=phase!=='play'||tile.classList.contains('good');
      tile.setAttribute('aria-label','第 '+(i+1)+' 张，'+(tile.classList.contains('up')?'数字 '+tile.dataset.value:'未翻开')+(tile===clue?'，龙哥提示':''));
    });
    assist.disabled=phase!=='play'||assisted;
    $('#assist b').textContent=assisted?'已用':'× 1';
    $('#combo').textContent=phase==='peek'?'记住两张 2 的位置':streak>1?('连续翻对 '+streak+' 张'):assisted?'本局提示已用':'每局免费提示一次';
    start.disabled=['peek','wait','settling'].includes(phase);
    start.textContent=({idle:'开始记牌',peek:'正在记牌',play:'重新开局',wait:'重新开局',settling:'已通关',win:'再玩一局',lost:'免费重试'})[phase];
    $('#help').disabled=['peek','wait','settling'].includes(phase);
    $('#history').hidden=!record||!['win','lost','idle'].includes(phase);
  }
  function deal() {
    const values=[...'20271368'];
    for(let i=values.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [values[i],values[j]]=[values[j],values[i]];
    }
    deck=values.map(value=>{
      const btn=document.createElement('button');
      btn.className='tile';btn.dataset.value=value;
      btn.innerHTML='<span class="turn"><span class="back"><span><i>福</i></span></span><span class="face">'+value+'</span></span>';
      btn.onclick=()=>choose(btn);
      return btn;
    });
    board.replaceChildren(...deck);
    render();
  }
  start.onclick=()=>{
    if (start.disabled) return;
    clearTimeout(openTimer);
    phase='peek'; matched=streak=0; moves=8; assisted=false; clearClue();
    roundStart=Date.now();deal();
    const rect=board.getBoundingClientRect();
    if(rect.bottom>innerHeight-30 ||rect.top<0)board.scrollIntoView({block:'center',behavior:'instant'});
    deck.forEach(tile=>tile.classList.add('up'));
    render();
    let seconds=4;
    hint.textContent='记住数字的位置，4 秒后盖牌';
    const timer=setInterval(()=>{
      seconds--;
      if(seconds>0){hint.textContent='记住数字的位置，'+seconds+' 秒后盖牌';return;}
      clearInterval(timer);deck.forEach(tile=>tile.classList.remove('up'));
      phase='play';hint.textContent='先找一张 2，两张都可以。';render();
    },1000);
  };
  assist.onclick=()=>{
    if(assisted || phase!=='play')return;
    clue=deck.find(t=>!t.disabled&&t.dataset.value===target[matched]);
    if(!clue)return;
    assisted=true;clue.classList.add('clue');
    hint.textContent='龙哥指向第 '+(deck.indexOf(clue)+1)+' 张牌，试试发光的那张！';
    render();clue.focus({preventScroll:true});
  };
  function choose(tile){
    if(phase!=='play'||tile.disabled)return;
    moves--;clearClue();tile.classList.add('up');
    if(tile.dataset.value===target[matched]){
      tile.classList.add('good');streak++;light(tile,matched);matched++;
      settle();
    }else{
      streak=0;phase='wait';tile.classList.add('bad');
      hint.textContent='翻到了 '+tile.dataset.value+'，这次要找的是 '+target[matched]+'。';render();
      setTimeout(()=>{tile.classList.remove('bad','up');settle();},760);
    }
  }
  function settle(){
    if(matched===4){
      phase='settling';
      const time=Date.now();
      record={time,roundStart,valid:inWeek(time)&&inWeek(roundStart),turns:8-moves,
        board:deck.map(t=>t.dataset.value).join(''),fortune:Math.floor(Math.random()*fortunes.length),opened:false};
      save();hint.textContent='四盏灯都亮了！龙哥送来一封新年祝福。';
      openTimer=setTimeout(()=>{phase='win';render();if(!document.querySelector('dialog[open]'))showRecord();},motion()?770:40);
    }else if(moves===0){
      phase='lost';hint.textContent='这次点亮了 '+matched+' 盏灯。重新洗牌，再来一局！';
    }else{
      phase='play';
      hint.textContent=(streak>1?streak+' 连对！':streak?'点亮一盏！':'已亮的灯会保留。')+'接下来找 '+target[matched]+'。';
    }
    render();
  }
  function showRecord(){
    if(!record)return;
    $('#score').textContent='四盏全亮 · '+record.turns+' 次翻牌'+(record.turns===4?' · 四连对！':'');
    $('#stamp').textContent=timeText(record.time);
    $('#valid').textContent=record.valid?'请截屏保留本次通关记录。':'本局不在活动期内，请在 1 月 1 日至 7 日重新通关。';
    $('#saveText').textContent='本周还需签到满 5 天。请在申请时附上活动期内的通关截图，由客服核验。';
    $('#finalBoard').replaceChildren(...[...record.board].map(v=>{
      const n=document.createElement('b');
      if(target.includes(v)){n.className='ok';n.textContent=v;}else n.textContent='福';
      return n;
    }));
    $('#openPacket').hidden=record.opened;$('#fortune').hidden=!record.opened;
    const [title,text]=fortunes[record.fortune];
    $('#fortune b').textContent=title;$('#fortune p').textContent=text;
    result.showModal();result.scrollTop=0;
    if(!record.opened)burst($('#resultTitle'),result);
  }
  $('#openPacket').onclick=()=>{
    record.opened=true;save();
    $('#openPacket').hidden=true;$('#fortune').hidden=false;
    burst($('#fortune'),result);
  };
  $('#history').onclick=showRecord;
  $('#help').onclick=()=>$('#how').showModal();
  all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  $('a[href="#eligibility"]').closest('.rewards').addEventListener('click',e=>{
    if(e.target.closest('[href="#eligibility"]')) $('#eligibility').open=true;
  });
  function buildNote(){
    const now=Date.now(),allowed=claimOpen(now),inputs=all('#request input');
    inputs.forEach(box=>box.disabled=!allowed);
    $('#claimWindow').textContent=allowed?'任务截止 1 月 7 日，申请截止 1 月 8 日 23:59（UTC）。':now<from?'第一期尚未开始，1 月 1 日 00:00（UTC）开放申请。当前可免费练习。':'第一期申请已截止（UTC）。当前可免费练习，不能提交本期申请。';
    if(!allowed){note.value='';$('#copy').disabled=true;$('#attachment').hidden=true;$('#copied').textContent='';return}
    const items=inputs.filter(box=>box.checked).map(box=>box.value);
    const challenge=$('#challenge').checked;
    $('#attachment').hidden=!challenge;
    $('#copy').disabled=!items.length;
    $('#copied').textContent='';
    note.value=items.length?['BG.GAME 2027 · 第一期 · 龙哥贺岁','申请项目　'+items.join('、'),items.length>=2?'同时申请万能福（本期两项以上任务达标，待客服核验）':'',
      '游戏钱包地址　（请补充）',challenge?'附件　翻牌通关截图':''].filter(Boolean).join('\n'):'';
  }
  all('.claim').forEach(b=>b.onclick=()=>{
    if(result.open){
      result.close();
      if(record?.valid)$('#challenge').checked=true;
    }
    buildNote();request.showModal();request.scrollTop=0;
  });
  request.onchange=buildNote;
  $('#copy').onclick=async()=>{
    if(!claimOpen(Date.now())){buildNote();return}
    try{
      await navigator.clipboard.writeText(note.value);
      $('#copied').textContent='已复制，请补上钱包地址后私信官方客服。';
    }catch{
      note.focus();note.select();$('#copied').textContent='已选中，请手动复制。';
    }
  };
  setInterval(()=>{if(request.open&&!claimOpen(Date.now()))buildNote()},1000);
  deal();
})();
