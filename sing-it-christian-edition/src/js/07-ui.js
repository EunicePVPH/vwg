/* ===== UI: screens, scoreboard, dock, host panel, dialogs, keyboard ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const UI={view:'',intro:false,counting:false,cn:0,cnTimers:[],hold:0,roundId:null,rotStart:0,t0:0,panel:false,modal:null,
  lastDock:'',dockIdle:0,flash:null,tm:{on:false,acc:0,startAt:0,done:false,id:null},lastSig:'',confetti:null,toastT:0,gestured:false};

/* ---------- small helpers ---------- */
function symSVG(i,col){
  const c=col||TEAM_COL[i],s=TEAM_SYM[i];
  const sh={circle:'<circle cx="12" cy="12" r="10"/>',triangle:'<path d="M12 2 L22.5 21 H1.5 Z"/>',square:'<rect x="2.5" y="2.5" width="19" height="19" rx="2"/>',diamond:'<path d="M12 .8 L23.2 12 L12 23.2 L.8 12 Z"/>'}[s];
  return `<svg class="sym" viewBox="0 0 24 24" fill="${c}">${sh}</svg>`;
}
function toast(msg,err){
  const t=$('#toast');t.textContent=msg;t.className='on'+(err?' err':'');clearTimeout(UI.toastT);UI.toastT=setTimeout(()=>{t.className='';},err?5200:3200);
}
function fit(){
  const s=Math.min(innerWidth/1920,innerHeight/1080),st=$('#stage');
  st.style.transform=`translate(-50%,-50%) scale(${s})`;
  const c=$('#conf');c.width=innerWidth;c.height=innerHeight;
}
function applyRM(){
  const st=Game.S.st,val=st.rm===null||st.rm===undefined?matchMedia('(prefers-reduced-motion: reduce)').matches:!!st.rm;
  setRM(val);document.body.classList.toggle('rm',val);
}
const teamName=i=>Game.S.names[i];

/* ---------- modal ---------- */
function modal(opts){
  return new Promise(res=>{
    const back=$('#modalBack'),m=$('#modal');
    const btns=(opts.buttons||[{label:'OK',cls:'pri',val:true}]).map((b,i)=>`<button class="btn ${b.cls||''}" data-mv="${i}">${esc(b.label)}</button>`).join('');
    m.innerHTML=`<h3>${esc(opts.title||'')}</h3>${opts.html||''}<div class="mb">${btns}</div>`;
    back.hidden=false;
    const done=v=>{back.hidden=true;m.innerHTML='';UI.modal=null;document.removeEventListener('click',onClick,true);res(v);};
    const onClick=e=>{const b=e.target.closest('[data-mv]');if(b&&m.contains(b)){e.stopPropagation();const bt=(opts.buttons||[{val:true}])[+b.dataset.mv];
      if(bt.collect){const v=bt.collect(m);if(v===false)return;done(v);}else done(bt.val);}
      else if(e.target===back){done(null);}};
    document.addEventListener('click',onClick,true);
    UI.modal={cancel:()=>done(null),enter:()=>{const p=m.querySelector('.btn.pri,.btn.bad')||m.querySelector('.btn');if(p)p.click();}};
    if(opts.onopen)opts.onopen(m);
    const first=m.querySelector('input:not([type=radio])')||(m.querySelector('.btn.bad')?m.querySelector('[data-mv="0"]'):m.querySelector('.btn.pri'))||m.querySelector('.btn');setTimeout(()=>first&&first.focus&&first.focus(),30);
  });
}
async function confirmBox(title,text,okLabel,danger){
  const v=await modal({title,html:`<p>${text}</p>`,buttons:[{label:'Cancel',val:false},{label:okLabel||'OK',cls:danger?'bad':'pri',val:true}]});
  return v===true;
}
async function namesModal(){
  const S=Game.S;
  const html=`<p>Type the name of each group. These show on the scoreboard.</p>`+[0,1,2,3].map(i=>`<label>${symSVG(i).replace('class="sym"','width="18" height="18" style="vertical-align:-3px"')} Group ${i+1}</label><input class="fld" id="nm${i}" maxlength="16" value="${esc(S.names[i])}" autocomplete="off">`).join('');
  const v=await modal({title:'Group names',html,buttons:[{label:'Cancel',val:null},{label:'Save',cls:'pri',collect:m=>[0,1,2,3].map(i=>m.querySelector('#nm'+i).value)}]});
  if(v){Game.setNames(v);Scene.setNames(Game.S.names);return true;}
  return false;
}
async function ensureNames(cb){
  if(Game.S.namesSet){cb();return;}
  const ok=await namesModal();if(ok)cb();
}

/* ---------- scoreboard ---------- */
function buildSB(el){
  el.innerHTML=[0,1,2,3].map(i=>`<div class="sc" style="--c:${TEAM_COL[i]}" data-t="${i}"><div class="nm">${symSVG(i)}<span></span></div><div class="num">0</div><div class="tag">TRIED</div><div class="pips">${'<i></i>'.repeat(TARGET)}</div></div>`).join('');
}
function updateSB(popTeam){
  const sc=Game.scores(),o=Game.open(),att=o?Game.attempted(o):new Set(),rec=o?o.rec:null;
  ['#sb','#sbMini'].forEach(sel=>{
    const el=$(sel);
    el.querySelectorAll('.sc').forEach((c,i)=>{
      const nm=c.querySelector('.nm span'),n=teamName(i);
      if(nm.textContent!==n){nm.textContent=n;c.querySelector('.nm').style.fontSize=(sel==='#sb'?(n.length<=8?34:n.length<=11?28:n.length<=13?24:21):(n.length<=9?24:20))+'px';nm.style.maxWidth=sel==='#sb'?'235px':'280px';}
      c.querySelector('.num').textContent=sc[i];
      c.querySelectorAll('.pips i').forEach((p,k)=>p.classList.toggle('f',k<sc[i]));
      c.classList.toggle('tried',att.has(i)&&!!o);
      c.classList.toggle('act',rec===i);
      if(popTeam===i){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');}
    });
  });
}

/* ---------- views ---------- */
function viewFor(){
  if(UI.intro) return 'intro';
  if(UI.counting) return 'count';
  const S=Game.S,hold=Date.now()<UI.hold;
  if(Game.winner()) return hold?'result':'win';
  if(S.phase==='welcome') return 'welcome';
  if(S.phase==='ready') return 'ready';
  if(S.phase==='round') return 'round';
  return hold?'result':'rotate';
}
function applyView(v,prev){
  document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));
  ['#sb','#sbMini','#resultCard','#cap','#count'].forEach(s=>$(s).classList.remove('on'));
  const now=performance.now();
  if(v==='welcome'){Scene.setMode('title');$('#s-welcome').classList.add('on');UI.t0=now;}
  else if(v==='intro'){Scene.setMode('intro');}
  else if(v==='ready'||v==='count'){Scene.setMode('intro');}
  else if(v==='round'||v==='result'){Scene.setMode('bg');$('#s-round').classList.add('on');$('#sb').classList.add('on');}
  else if(v==='rotate'){Scene.setMode('rotate');$('#s-rotate').classList.add('on');$('#sbMini').classList.add('on');UI.rotStart=now;Aud.softWhoosh();}
  else if(v==='win'){Scene.setMode('bg');$('#s-win').classList.add('on');$('#sb').classList.add('on');startConfetti();Aud.fanfare();}
  if(v==='count')$('#count').classList.add('on');
  if(v!=='win')stopConfetti();
  if(v==='round'||v==='result'){$('#s-round').classList.add('on');}
  UI.dockIdle=0;wakeDock();
}
function renderRound(){
  const r=Game.last();if(!r)return;
  const v=UI.view;
  $('#rn').textContent='ROUND '+r.n;
  $('#rl').textContent=(r.lang||'').toUpperCase();
  const wEl=$('#word');
  if(wEl.textContent!==r.w){wEl.textContent=r.w;wEl.style.fontSize='300px';let s=300;while(wEl.offsetWidth>1480&&s>60){s-=10;wEl.style.fontSize=s+'px';}}
  if(UI.roundId!==r.id&&r.open){UI.roundId=r.id;const wc=$('#wcard');wc.classList.remove('reveal');void wc.offsetWidth;wc.classList.add('reveal');Aud.whoosh();setTimeout(()=>Aud.ding(),380);timerReset(r);}
  const st=$('#status');
  if(v==='result'){st.textContent='';st.className='';}
  else if(r.open){
    if(r.rec!=null){st.textContent=teamName(r.rec)+' — SING IT!';st.style.color=TEAM_COL[r.rec];st.className='sing';}
    else if(UI.flash&&Date.now()<UI.flash.until){st.textContent=UI.flash.text;st.style.color=UI.flash.color;st.className='';}
    else if(r.attempts.length){st.textContent='ANOTHER ACTIVE PLAYER MAY TRY';st.style.color='#f5b82e';st.className='';}
    else{st.textContent='THINK · RUN · SING!';st.style.color='#8fe3ff';st.className='';}
  }
  $('#fronts').innerHTML='FRONT PLAYERS · NO. <b>'+Game.frontPos()+'</b> IN EVERY LINE';
  const rc=$('#resultCard');
  if(v==='result'){
    const c=r.outcome==='point'?TEAM_COL[r.team]:r.outcome==='skip'?'#8fe3ff':'#f5b82e';
    rc.style.setProperty('--c',c);rc.classList.add('on');
    $('#resT').textContent=r.outcome==='point'?'+1 POINT':r.outcome==='skip'?'WORD SKIPPED':'NO POINT';
    $('#resS').textContent=r.outcome==='point'?teamName(r.team):(r.attempts.length>=4?'ALL FOUR GROUPS TRIED':'NEXT ROUND COMING UP');
  }else rc.classList.remove('on');
  const tm=$('#timer');tm.classList.toggle('on',Game.S.st.timerOn&&r.open&&v==='round');
}
function renderRotate(){
  const p=Game.frontPos();
  $('#rtN').textContent='NEXT FRONT PLAYERS · NO. '+(p%10+1);
}
function renderWin(){
  const w=Game.winner();if(!w)return;
  $('#winN').textContent=teamName(w.team);$('#winN').style.setProperty('--c',TEAM_COL[w.team]);
  const n=teamName(w.team);$('#winN').style.fontSize=(n.length<=8?150:n.length<=11?120:92)+'px';
  $('#winC').textContent='CONGRATULATIONS,';
  $('#winP').textContent=TARGET+' POINTS';
}
function renderWelcome(){
  $('#wlNames').innerHTML=[0,1,2,3].map(i=>`<span style="--c:${TEAM_COL[i]}">${symSVG(i)}${esc(teamName(i))}</span>`).join('');
}

/* ---------- actions (dock + panel + keys all go through act) ---------- */
function ctx(){ // what the game master can do right now
  const v=UI.view,S=Game.S;
  if(v==='intro')return 'intro';
  if(v==='count')return 'count';
  if(v==='welcome')return 'welcome';
  if(v==='ready')return 'ready';
  if(v==='round')return 'round';
  if(v==='result')return 'result';
  if(v==='rotate')return 'rotate';
  return 'win';
}
function actionsHTML(full){
  const c=ctx(),S=Game.S,o=Game.open(),B=(a,l,cls,arg,dis,extra)=>`<button class="btn ${cls||''}" data-act="${a}"${arg!==undefined?` data-arg="${arg}"`:''}${dis?' disabled':''}${extra||''}>${l}</button>`;
  let h='';
  const undo=B('undo','Undo (U)','',undefined,!Game.canUndo()),fs=B('fs','Fullscreen (F)'),mu=B('mute',Aud.isMuted()?'Unmute (M)':'Mute (M)');
  if(c==='welcome'){h=B('intro','Watch the intro','pri lg')+B('start','Start without intro')+B('names','Group names');}
  else if(c==='intro'){
    const man=Intro.mode()==='manual';
    h=B('iprev','Back')+B('itoggle',Intro.playing?'Pause':(Intro.ended?'Replay':'Play'),'pri')+B('inext',man?'Next beat (N)':'Next beat')+B('ireplay','Restart')+B('cc',S.st.subs?'Captions: on':'Captions: off')+B('iskip','Skip intro','bad');
  }
  else if(c==='ready'||c==='count'){
    h=c==='count'?B('cancelcount','Cancel countdown','bad'):B('count',S.rounds.length?'Start countdown (N)':'Start 3-2-1-GO (N)','pri lg')+B('intro','Replay intro');
  }
  else if(c==='round'){
    h='<div class="grp">'+[0,1,2,3].map(i=>{const dis=Game.attempted(o).has(i);return `<button class="btn tm${o&&o.rec===i?' on':''}" style="--c:${TEAM_COL[i]}" data-act="rec" data-arg="${i}"${dis?' disabled':''} title="Key ${i+1}">${i+1} · ${esc(teamName(i))}</button>`;}).join('')+'</div>'
      +'<div class="grp">'+B('correct','Correct (C)','ok',undefined,!o||o.rec==null)+B('incorrect','Incorrect (X)','bad',undefined,!o||o.rec==null)+'</div>'
      +'<div class="grp">'+B('nopoint','No point · end round','')+B('skipword','Skip word','')+(S.st.timerOn?B('timer',UI.tm.on?'Pause timer (Space)':'Resume timer (Space)'):'')+'</div>';
  }
  else if(c==='result'){h=B('undo','Undo (U)','',undefined,!Game.canUndo());}
  else if(c==='rotate'){h=B('reveal','All teams ready — reveal next word (N)','pri lg')+undo;}
  else if(c==='win'){h=undo+B('newgame','New game','bad');}
  if(full&&c!=='intro')h+='<div class="grp">'+(S.rounds.length?B('intro','Replay intro'):'')+fs+mu+'</div>';
  else if(full)h+='<div class="grp">'+fs+mu+'</div>';
  return h;
}
function renderDock(){
  const d=$('#dock');
  const h=UI.panel?'':actionsHTML(false);
  if(h!==UI.lastDock){UI.lastDock=h;d.innerHTML=h;}
}
function wakeDock(){
  const d=$('#dock');d.classList.remove('idle');clearTimeout(UI.dockIdle);
  const c=ctx();
  if(c==='welcome'||c==='ready')return;
  UI.dockIdle=setTimeout(()=>{if(!UI.panel&&document.activeElement&&d.contains(document.activeElement)&&false)return;d.classList.add('idle');},c==='intro'?3500:4500);
}
function flashMsg(text,color,ms){UI.flash={text,color,until:Date.now()+(ms||2600)};setTimeout(()=>sync(),(ms||2600)+60);}

function afterRound(res){
  if(res.kind==='point'){Aud.chime();updateSB(res.team);}
  else if(res.kind==='skip'||res.kind==='none'){Aud.pop();}
  UI.hold=Date.now()+2400;setTimeout(sync,2450);
}

function startIntro(){
  Aud.init();Narr.load();
  if(Game.S.st.timerOn&&UI.tm.on)timerPause();
  UI.intro=true;
  Intro.onend=skipped=>{
    UI.intro=false;
    if(Game.S.phase==='welcome')Game.startGame();
    Game.markIntroSeen();sync();
  };
  Intro.start();sync();
}
function startCountdown(){
  if(UI.counting||Game.S.phase!=='ready'||Game.winner())return;
  UI.counting=true;sync();
  const seq=[['3',()=>Aud.beep()],['2',()=>Aud.beep()],['1',()=>Aud.beep()],['GO!',()=>Aud.go()]];
  const el=$('#cnum');
  seq.forEach((s,i)=>{UI.cnTimers.push(setTimeout(()=>{el.textContent=s[0];el.className=i===3?'go':'';el.style.animation='none';void el.offsetWidth;el.style.animation='';s[1]();},i*1000));});
  UI.cnTimers.push(setTimeout(()=>{UI.counting=false;UI.cnTimers=[];const r=Game.startRound();if(!r.ok&&r.exhausted)exhaustedModal();sync();},3900));
}
function cancelCountdown(){UI.cnTimers.forEach(clearTimeout);UI.cnTimers=[];UI.counting=false;sync();}
async function exhaustedModal(){
  const html=`<p>Every word in the list has been played.</p><p>You can restart the word list (played words can appear again), or add your own words in <b>Words</b> in the game master panel.</p>`;
  const v=await modal({title:'No more words',html,buttons:[{label:'Not now',val:false},{label:'Restart word list',cls:'pri',val:true}]});
  if(v){Game.reuseWords();toast('Word list restarted.');sync();}
}

async function act(a,arg){
  if(!UI.gestured){UI.gestured=true;Aud.init();Narr.load();}
  let r;
  switch(a){
    case 'host':togglePanel();break;
    case 'names':await namesModal();sync();break;
    case 'intro':ensureNames(()=>{if(Intro.active)Intro.stop();startIntro();});break;
    case 'start':ensureNames(()=>{Game.startGame();sync();});break;
    case 'count':startCountdown();break;
    case 'cancelcount':cancelCountdown();break;
    case 'itoggle':Intro.toggle();renderDock();break;
    case 'iprev':Intro.prev();break;
    case 'inext':Intro.next();break;
    case 'ireplay':Intro.replay();break;
    case 'iskip':Intro.skip();break;
    case 'cc':Game.setSt('subs',!Game.S.st.subs);break;
    case 'reveal':
      if(UI.view!=='rotate')break;
      r=Game.confirmReady();if(r.exhausted)exhaustedModal();sync();break;
    case 'rec':
      if(UI.view!=='round')break;
      r=Game.recognize(+arg);if(!r.ok)toast(r.msg,true);else{if(r.team!=null)timerPause();}sync();break;
    case 'correct':
      if(UI.view!=='round')break;
      r=Game.markCorrect();if(!r.ok){toast(r.msg,true);break;}afterRound(r);sync();break;
    case 'incorrect':
      if(UI.view!=='round')break;
      r=Game.markIncorrect();if(!r.ok){toast(r.msg,true);break;}
      Aud.buzz();
      if(r.all)afterRound(r);else flashMsg('NOT QUITE · ANOTHER ACTIVE PLAYER MAY TRY','#ff8a8a',2600);
      sync();break;
    case 'nopoint':
    case 'skipword':
      if(UI.view!=='round')break;
      r=Game.endRound(a==='skipword'?'skip':'none');if(!r.ok){toast(r.msg,true);break;}afterRound(r);sync();break;
    case 'timer':timerToggle();break;
    case 'undo':{
      if(!Game.canUndo()){toast('Nothing to undo.');break;}
      const ok=await confirmBox('Undo last action?','This will undo: <b>'+esc(Game.undoLabel())+'</b>.','Undo',false);
      if(ok){UI.hold=0;UI.counting=false;r=Game.undo();toast(r.msg);UI.roundId=null;const o=Game.open();if(o)timerReset(o,true);sync();}
      break;}
    case 'newgame':
    case 'reset':{
      const ok=await confirmBox('Start a new game?','This clears all rounds, scores and the song log. Group names, custom words and settings stay.','Yes, reset','bad');
      if(ok){UI.hold=0;Game.reset();UI.roundId=null;toast('Game reset.');sync();}
      break;}
    case 'fs':toggleFS();break;
    case 'mute':{const m=!Aud.isMuted();Aud.setMuted(m);Game.setSt('muted',m);toast(m?'Sound muted.':'Sound on.');break;}
    case 'edit':editRoundModal(arg);break;
    case 'savesong':{const id=arg,inp=$('#songIn');if(inp){Game.setSong(id,inp.value);toast('Song saved.');}break;}
    case 'addword':{const t=$('#cwText').value,l=$('#cwLang').value;r=Game.addWord(t,l);toast(r.msg,!r.ok);if(r.ok)$('#cwText').value='';sync();break;}
    case 'delword':r=Game.removeWord(arg);toast(r.msg,!r.ok);sync();break;
    case 'reuse':{const ok=await confirmBox('Restart the word list?','Words that were already played can appear again. Round history and scores stay.','Restart',false);if(ok){Game.reuseWords();toast('Word list restarted.');sync();}break;}
    case 'savenames':{Game.setNames([0,1,2,3].map(i=>$('#hn'+i).value));Scene.setNames(Game.S.names);toast('Names saved.');sync();break;}
    case 'export':doExport(false);break;
    case 'showbackup':{const t=$('#bkText');t.value=Game.exportJSON();t.style.display='block';t.select();break;}
    case 'loadtext':loadBackup($('#bkText').value);break;
    case 'impclear':Narr.clearImport();Game.setSt('useImp',false);toast('Imported narration removed.');renderPanel();break;
    case 'cuetest':{const a=Narr.imp;if(!a){toast('Import an audio file first.',true);break;}Aud.init();if(a.paused){a.play();toast('Playing imported audio. Tap “Mark” to set cues.');}else a.pause();break;}
    case 'cuemark':{const a=Narr.imp;if(!a){toast('Import an audio file first.',true);break;}const cu=Intro.cues().slice();cu[+arg]=+a.currentTime.toFixed(2);Game.setCues(cu);renderPanel(true);break;}
    case 'cuereset':Game.setCues(null);renderPanel(true);break;
    case 'clip':{Aud.init();Narr.load();Narr.play(+arg,0);break;}
    case 'clipstop':Narr.stopAll();break;
    case 'manual':Game.setSt('manual',!Game.S.st.manual);toast(Game.S.st.manual?'Manual narration: read each beat aloud, then press Next.':'Recorded narration on.');break;
    case 'useimp':Game.setSt('useImp',!Game.S.st.useImp);break;
    default:break;
  }
  sync();
}

function editRoundModal(id){
  const r=Game.S.rounds.find(x=>x.id===id);if(!r||r.open)return;
  const cur=r.outcome==='point'?'p'+r.team:r.outcome;
  const opt=(v,l)=>`<label class="opt"><input type="radio" name="eo" value="${v}"${cur===v?' checked':''}> ${l}</label>`;
  const html=`<p>Round ${r.n} · <b>${esc(r.w)}</b></p><p>What really happened?</p>`+[0,1,2,3].map(i=>opt('p'+i,`<span class="dot" style="--c:${TEAM_COL[i]}"></span> Point for ${esc(teamName(i))}`)).join('')+opt('none','No point')+opt('skip','Word skipped')+`<p class="note">Scores and the winner are recalculated from the round list. If a win is corrected, the game continues from the rotate screen.</p>`;
  modal({title:'Correct a round',html,buttons:[{label:'Cancel',val:null},{label:'Save correction',cls:'pri',collect:m=>{const c=m.querySelector('input[name=eo]:checked');return c?c.value:false;}}]}).then(async v=>{
    if(!v)return;
    const out=v[0]==='p'?'point':v,team=v[0]==='p'?+v[1]:null;
    if(out===r.outcome&&team===r.team){toast('No change.');return;}
    const was=Game.winner();
    const ok=await confirmBox('Apply this correction?','Round '+r.n+' ('+esc(r.w)+') will change. Scores will be recalculated'+(was?' and the winner may change':'')+'.','Apply',false);
    if(!ok)return;
    UI.hold=0;const res=Game.editRound(id,out,team);toast(res.msg,!res.ok);sync();
  });
}

/* ---------- fullscreen ---------- */
function toggleFS(){
  const d=document,el=d.documentElement;
  try{
    if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);}
    else{const f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f){toast('Fullscreen is not available here. Use your browser’s fullscreen (F11).',true);return;}
      const p=f.call(el);if(p&&p.catch)p.catch(()=>toast('Fullscreen was blocked. Use your browser’s fullscreen (F11).',true));}
  }catch(e){toast('Fullscreen is not available here. Use your browser’s fullscreen (F11).',true);}
}

/* ---------- timer (advisory only: never scores or advances) ---------- */
function timerSecs(){return Math.max(5,Math.min(120,+Game.S.st.timerSecs||20));}
function timerElapsed(){const t=UI.tm;return t.acc+(t.on?(Date.now()-t.startAt)/1000:0);}
function timerReset(r,paused){
  const t=UI.tm;t.id=r?r.id:null;t.acc=0;t.done=false;t.on=false;
  if(Game.S.st.timerOn&&r&&r.open&&!paused&&r.rec==null){t.on=true;t.startAt=Date.now();}
}
function timerPause(){const t=UI.tm;if(t.on){t.acc+=(Date.now()-t.startAt)/1000;t.on=false;}}
function timerToggle(){
  const o=Game.open();if(!Game.S.st.timerOn||!o){return;}
  const t=UI.tm;if(t.on)timerPause();else{if(t.done){t.acc=0;t.done=false;}t.on=true;t.startAt=Date.now();}
  renderDock();
}
function timerTick(){
  const tm=$('#timer');if(!tm.classList.contains('on'))return;
  const t=UI.tm,secs=timerSecs(),left=Math.max(0,secs-timerElapsed());
  $('#tnum').textContent=Math.ceil(left);
  $('#tfill').style.strokeDashoffset=(326.7*(1-left/secs)).toFixed(1);
  tm.classList.toggle('low',left<=5);tm.classList.toggle('paused',!t.on&&left>0);
  if(left<=0&&!t.done){t.done=true;t.on=false;t.acc=secs;Aud.timeup();flashMsg('TIME · THE GAME MASTER DECIDES','#f5b82e',2800);}
}

/* ---------- confetti ---------- */
function startConfetti(){
  if(RM)return;const c=$('#conf'),x=c.getContext('2d');
  const cols=['#22d3ee','#fbbf24','#34d399','#a78bfa','#ffffff'];
  const P=[];for(let i=0;i<220;i++)P.push({x:Math.random()*c.width,y:-Math.random()*c.height,vx:(Math.random()-.5)*2,vy:2+Math.random()*4,s:5+Math.random()*9,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%5]});
  UI.confetti={P,until:performance.now()+9000};
}
function stopConfetti(){if(UI.confetti){UI.confetti=null;const c=$('#conf');c.getContext('2d').clearRect(0,0,c.width,c.height);}}
function confettiTick(now){
  const C=UI.confetti;if(!C)return;const c=$('#conf'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
  const live=now<C.until;
  C.P.forEach(p=>{p.x+=p.vx+Math.sin(p.r)*.8;p.y+=p.vy;p.r+=p.vr;if(p.y>c.height+20){if(live){p.y=-20;p.x=Math.random()*c.width;}else p.dead=true;}
    if(!p.dead){x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore();}});
  if(!live&&C.P.every(p=>p.dead))stopConfetti();
}

/* ---------- host panel ---------- */
function togglePanel(on){
  UI.panel=on===undefined?!UI.panel:on;
  document.body.classList.toggle('hostopen',UI.panel);
  $('#host').setAttribute('aria-hidden',UI.panel?'false':'true');
  if(UI.panel)renderPanel(true);
  UI.lastDock=null;renderDock();
}
function safeSet(el,html,force){
  if(!force&&el.contains(document.activeElement)&&/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))return;
  if(el._h!==html||force){el._h=html;el.innerHTML=html;}
}
const hintFor=()=>{
  const c=ctx(),o=Game.open(),S=Game.S;
  if(c==='welcome')return 'Press <b>Watch the intro</b> to teach the rules, or start right away.';
  if(c==='intro')return 'The intro is playing. Use Pause, Back, Next or Skip.';
  if(c==='ready')return S.rounds.length?'Press <b>Start countdown</b> when every group is ready.':'The intro is done. Press <b>Start 3-2-1-GO</b> when every group is ready.';
  if(c==='count')return 'Countdown is running.';
  if(c==='round'){if(!o)return '';if(o.rec!=null)return '<b>'+esc(teamName(o.rec))+'</b> is singing. Press <b>Correct</b> or <b>Incorrect</b>.';return 'Watch who reaches you <b>first</b>, then press their number (1–4). Pressing a number never gives a point.';}
  if(c==='result')return 'Round finished.';
  if(c==='rotate')return 'Ask all four front players to move to the back. When every group is set, press <b>All teams ready</b>.';
  const w=Game.winner();return w?'<b>'+esc(teamName(w.team))+'</b> reached '+TARGET+' points.':'';
};
function renderPanel(force){
  if(!UI.panel&&!force)return;
  const S=Game.S,sc=Game.scores(),o=Game.open(),r=Game.last();
  $('#hStatus').textContent=Game.storageOk?'Auto-save on':'Auto-save OFF';
  safeSet($('#hNow'),`<div class="row"><b>${S.rounds.length?'Round '+(o?o.n:r.n)+(o?' — '+esc(o.w):''):'No rounds yet'}</b></div>
   <div class="row" style="gap:12px">${[0,1,2,3].map(i=>`<span><span class="dot" style="--c:${TEAM_COL[i]}"></span>${esc(teamName(i))} <b>${sc[i]}</b></span>`).join('')}</div>
   <div class="note">Front players now: No. ${Game.frontPos()} · Words left: ${Game.remaining().length}</div>
   <div class="hint">${hintFor()}</div>${Game.storageOk?'':'<div class="warn">This browser is blocking auto-save. Use “Save, load &amp; reset” to download a backup.</div>'}`,force);
  safeSet($('#hActions'),actionsHTML(true),force);
  /* song log */
  const card=$('#hSongCard');card.style.display=S.rounds.length?'':'none';
  if(S.rounds.length){
    const t=o||r,cur=S.songs[t.id]||'',dup=cur?Game.songDup(cur,t.id):null;
    const list=S.rounds.filter(x=>S.songs[x.id]).slice(-6).reverse().map(x=>`<div class="rl"><span class="tg">R${x.n} · ${esc(x.w)} — ${esc(S.songs[x.id])}</span></div>`).join('');
    safeSet($('#hSong'),`<label class="note" for="songIn">Song sung in round ${t.n} (${esc(t.w)}) — optional</label><div class="row"><input class="fld" id="songIn" value="${esc(cur)}" maxlength="80" placeholder="Song title" autocomplete="off" data-id="${t.id}"><button class="btn sm" data-act="savesong" data-arg="${t.id}">Save</button></div>${dup?`<div class="warn">Already used in round ${dup.n}. This should not be repeated.</div>`:''}<div class="note">Only you see this list.</div>${list}`,force);
  }
  /* rounds */
  const done=S.rounds.slice().reverse().map(x=>{
    const res=x.open?'in progress':x.outcome==='point'?`<b>+1 ${esc(teamName(x.team))}</b>`:x.outcome==='skip'?'skipped':'no point';
    return `<div class="rl"><span class="tg">R${x.n} · ${esc(x.w)} — ${res}${S.songs[x.id]?'<br><span class="note">'+esc(S.songs[x.id])+'</span>':''}</span>${x.open?'':`<button class="btn sm" data-act="edit" data-arg="${x.id}">Edit</button>`}</div>`;}).join('');
  safeSet($('#hRounds'),(done||'<p class="note">No rounds yet.</p>')+'<p class="note">Edit a round to fix a mistake. Totals are always counted from this list.</p>',force);
  /* words */
  const used=Game.usedSet(),rem=Game.remaining().length,total=Game.allWords().length;
  safeSet($('#hWords'),`<div class="note">${rem} of ${total} words left.</div>
   <label class="sw"><input type="checkbox" data-chk="shuffle"${S.shuffle?' checked':''}> Shuffle remaining words (no repeats)</label>
   ${rem===0?'<button class="btn pri" data-act="reuse">Restart word list</button>':''}
   <h4 style="margin-top:12px">Add your own word</h4>
   <div class="row"><input class="fld" id="cwText" maxlength="24" placeholder="Word" autocomplete="off"><select class="fld" id="cwLang" style="width:120px"><option>English</option><option>Tagalog</option><option>Custom</option></select><button class="btn sm" data-act="addword">Add</button></div>
   ${S.custom.length?'<div class="list">'+S.custom.map(w=>`<div>${esc(w.text)} <span class="note">${esc(w.lang)}</span> <button class="btn sm" data-act="delword" data-arg="${w.id}">Remove</button></div>`).join('')+'</div>':''}
   <details><summary>Word bank (60 words)</summary><div class="list">${WORDS.map(w=>`<div class="${used.has(w.id)?'u':''}">${w.n}. ${esc(w.text)} <span class="note">${w.lang}</span></div>`).join('')}</div></details>`,force);
  /* timer */
  safeSet($('#hTimer'),`<label class="sw"><input type="checkbox" data-chk="timerOn"${S.st.timerOn?' checked':''}> Show a thinking timer (off by default)</label>
   <div class="row"><label>Seconds<br><input class="fld n" type="number" min="5" max="120" id="tmSecs" value="${timerSecs()}"></label><button class="btn sm" data-act="tmsave">Set</button></div>
   <p class="note">The timer is only a guide. It never gives points or moves the game on. It pauses when you recognize a group. Space pauses or resumes it.</p>`,force);
  /* narration */
  const ns=Narr.status,stTxt={ready:'Recorded narration is loaded (14 clips).',loading:'Loading recorded narration…',missing:'Some recorded clips could not be loaded. Use manual narration or import your own audio.',idle:'Narration not loaded yet.'}[ns]||'';
  const cu=Intro.cues();
  safeSet($('#hNarr'),`<p class="note">${stTxt}</p>
   <label class="sw"><input type="checkbox" data-chk="manual"${S.st.manual?' checked':''}> Manual narration (no audio — read the script aloud)</label>
   <h4 style="margin-top:10px">Import your own narration (MP3 / WAV)</h4>
   <input type="file" id="impFile" accept="audio/*">
   ${Narr.imp?`<p class="note">Loaded: ${esc(Narr.impName)} (${Narr.imp.duration.toFixed(1)} s)</p>
   <label class="sw"><input type="checkbox" data-chk="useImp"${S.st.useImp?' checked':''}> Use imported narration in the intro</label>
   <div class="row"><button class="btn sm" data-act="cuetest">Play / pause test</button><button class="btn sm" data-act="cuereset">Reset cues</button><button class="btn sm bad" data-act="impclear">Remove file</button></div>
   <p class="note">Each cue is where that line starts in <b>your</b> file (seconds). While the test plays, tap <b>Mark</b> at the start of each line.</p>
   <div class="cuegrid">${NARR.map((n,i)=>`<span>${i+1}. ${esc(n.text.slice(0,34))}${n.text.length>34?'…':''}</span><input class="fld n" type="number" step="0.1" min="0" data-cue="${i}" value="${cu[i]}"><button class="btn sm" data-act="cuemark" data-arg="${i}">Mark</button>`).join('')}</div>`:''}
   <details><summary>Read-aloud script &amp; clip test</summary><div class="list" style="max-height:300px">${NARR.map((n,i)=>`<div>${i+1}. ${esc(n.text)} <button class="btn sm" data-act="clip" data-arg="${i}">Play</button></div>`).join('')}</div><button class="btn sm" data-act="clipstop">Stop</button></details>`,force);
  /* display */
  safeSet($('#hDisp'),`<div class="row"><label>Volume<br><input type="range" id="volR" min="0" max="1" step="0.05" value="${S.st.vol}" style="width:100%"></label></div>
   <label class="sw"><input type="checkbox" data-chk="muted"${Aud.isMuted()?' checked':''}> Mute all sound</label>
   <label class="sw"><input type="checkbox" data-chk="subs"${S.st.subs?' checked':''}> Show captions in the intro</label>
   <div class="row"><label>Motion<br><select class="fld" id="rmSel"><option value="auto"${S.st.rm===null?' selected':''}>Follow my device</option><option value="on"${S.st.rm===true?' selected':''}>Reduced motion</option><option value="off"${S.st.rm===false?' selected':''}>Full motion</option></select></label></div>
   <div class="row"><button class="btn" data-act="fs">Fullscreen</button></div>`,force);
  safeSet($('#hNames'),[0,1,2,3].map(i=>`<div class="row"><span style="width:24px">${symSVG(i).replace('class="sym"','width="18" height="18"')}</span><input class="fld" id="hn${i}" maxlength="16" value="${esc(teamName(i))}" autocomplete="off" style="flex:1"></div>`).join('')+'<button class="btn sm" data-act="savenames">Save names</button>',force);
  safeSet($('#hSess'),`<p class="note">${Game.storageOk?'The game saves itself in this browser after every action. If the page reloads, it comes back where you left it.':'<span class="warn">This browser blocks saving. Download a backup now and then.</span>'}</p>
   <div class="row"><button class="btn" data-act="export">Download backup</button><button class="btn" data-act="showbackup">Show backup text</button></div>
   <textarea class="fld" id="bkText" style="display:none" placeholder="Backup text"></textarea>
   <h4 style="margin-top:10px">Load a backup</h4>
   <input type="file" id="bkFile" accept=".json,application/json">
   <div class="row"><button class="btn sm" data-act="loadtext">Load from the text box above</button></div>
   <h4 style="margin-top:10px">Reset</h4><button class="btn bad" data-act="reset">Reset game…</button>`,force);
  safeSet($('#hAbout'),`<p class="note"><b>SING IT! Christian Edition</b> v${VERSION}<br>${EV.event} · ${EV.dateLong}<br>Theme: ${EV.theme}</p>
   <p class="note">The recorded narration is an <b>AI-generated voice</b> reading the approved script. Characters, music and sounds are original and made inside this file. Nothing is loaded from the internet.</p>`,force);
}

/* ---------- panel inputs ---------- */
function bindPanel(){
  const host=$('#host');
  host.addEventListener('change',e=>{
    const t=e.target;
    if(t.dataset&&t.dataset.chk){
      const k=t.dataset.chk;
      if(k==='shuffle'){const r=Game.setShuffle(t.checked);toast(r.msg);}
      else if(k==='timerOn'){Game.setSt('timerOn',t.checked);const o=Game.open();if(o)timerReset(o,true);sync();}
      else if(k==='muted'){Aud.setMuted(t.checked);Game.setSt('muted',t.checked);}
      else if(k==='subs'){Game.setSt('subs',t.checked);}
      else if(k==='manual'){Game.setSt('manual',t.checked);}
      else if(k==='useImp'){Game.setSt('useImp',t.checked);}
    }
    else if(t.id==='rmSel'){Game.setSt('rm',t.value==='auto'?null:t.value==='on');applyRM();}
    else if(t.id==='songIn'){Game.setSong(t.dataset.id,t.value);renderPanel(true);}
    else if(t.dataset&&t.dataset.cue!==undefined){const cu=Intro.cues().slice();cu[+t.dataset.cue]=Math.max(0,+t.value||0);Game.setCues(cu);}
    else if(t.id==='impFile'&&t.files[0]){
      Narr.importFile(t.files[0]).then(d=>{Game.setSt('useImp',true);toast('Audio loaded ('+d.toFixed(1)+' s). Set the cues below.');renderPanel(true);}).catch(err=>toast(err.message,true));
    }
    else if(t.id==='bkFile'&&t.files[0]){const fr=new FileReader();fr.onload=()=>loadBackup(String(fr.result));fr.onerror=()=>toast('Could not read that file.',true);fr.readAsText(t.files[0]);}
    sync();
  });
  host.addEventListener('input',e=>{
    if(e.target.id==='volR'){const v=+e.target.value;Aud.setVolume(v);Game.setSt('vol',v);}
  });
  host.addEventListener('click',e=>{
    if(e.target.dataset&&e.target.dataset.act==='tmsave'){const v=Math.max(5,Math.min(120,Math.round(+$('#tmSecs').value||20)));Game.setSt('timerSecs',v);const o=Game.open();if(o)timerReset(o,true);toast('Timer set to '+v+' seconds.');sync();}
  });
  host.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.id==='songIn'){e.preventDefault();Game.setSong(e.target.dataset.id,e.target.value);toast('Song saved.');renderPanel(true);}
    if(e.key==='Enter'&&e.target.id==='cwText'){e.preventDefault();act('addword');}
  });
}
async function loadBackup(text){
  let o;try{o=JSON.parse(text);}catch(e){toast('That is not a valid backup.',true);return;}
  if(!o||!Array.isArray(o.rounds)){toast('That file does not look like a Sing It! backup.',true);return;}
  const ok=await confirmBox('Replace the current game?','This loads the backup ('+o.rounds.length+' round'+(o.rounds.length===1?'':'s')+') and replaces the game on this screen.','Load backup',true);
  if(!ok)return;
  const r=Game.importJSON(text);toast(r.msg,!r.ok);
  if(r.ok){UI.hold=0;UI.roundId=null;Scene.setNames(Game.S.names);applyAudioSettings();applyRM();sync();}
}
function doExport(){
  const txt=Game.exportJSON();
  try{
    const b=new Blob([txt],{type:'application/json'}),a=document.createElement('a');
    a.href=URL.createObjectURL(b);a.download='sing-it-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},800);toast('Backup downloaded.');
  }catch(e){toast('Download is blocked here. Use “Show backup text” and copy it.',true);}
}
function applyAudioSettings(){const st=Game.S.st;Aud.setVolume(+st.vol);Aud.setMuted(!!st.muted);}

/* ---------- keyboard ---------- */
const isTyping=t=>!!t&&(t.isContentEditable||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||(t.tagName==='INPUT'&&!/^(checkbox|radio|range|button|file|submit)$/.test(t.type)));
document.addEventListener('keydown',e=>{
  if(UI.modal){
    if(e.key==='Escape'){e.preventDefault();UI.modal.cancel();}
    else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();UI.modal.enter();}
    return;
  }
  wakeDock();
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  if(isTyping(e.target))return;
  const k=e.key,K=k.length===1?k.toLowerCase():k;
  if(k===' '||k==='Spacebar'){
    const t=e.target;if(t&&(/^(BUTTON|A|SUMMARY|INPUT)$/.test(t.tagName)||t.getAttribute('role')==='button'))return; // let the focused control handle it
    e.preventDefault();if(UI.view==='intro')Intro.toggle();else act('timer');renderDock();return;
  }
  if(k==='Escape'){if(UI.panel)togglePanel(false);return;}
  if(K==='h'){togglePanel();return;}
  if(K==='f'){toggleFS();return;}
  if(K==='m'){act('mute');return;}
  if(K==='u'){act('undo');return;}
  if(K>='1'&&K<='4'){if(UI.view==='round')act('rec',+K-1);return;}
  if(K==='c'){if(UI.view==='round')act('correct');return;}
  if(K==='x'){if(UI.view==='round')act('incorrect');return;}
  if(K==='n'){
    const v=UI.view;
    if(v==='welcome')act('intro');else if(v==='ready')act('count');else if(v==='rotate')act('reveal');
    else if(v==='intro'){Intro.next();}
  }
});
['pointermove','pointerdown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{if(ev==='touchstart')document.body.classList.add('touch');wakeDock();},{passive:true}));
document.addEventListener('click',e=>{
  if(UI.modal)return;
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  if(b.closest('#host')&&b.dataset.act==='tmsave')return;
  act(b.dataset.act,b.dataset.arg);
});

/* ---------- master render ---------- */
function sync(){
  const v=viewFor(),prev=UI.view;UI.view=v;
  if(v!==prev)applyView(v,prev);
  if(v==='welcome')renderWelcome();
  if(v==='round'||v==='result')renderRound();
  if(v==='rotate')renderRotate();
  if(v==='win')renderWin();
  updateSB();
  $('#cap').classList.toggle('on',v==='intro'&&Game.S.st.subs&&!!UI.capText);
  renderDock();renderPanel();
  if(v==='welcome'||v==='ready')wakeDock();
}
