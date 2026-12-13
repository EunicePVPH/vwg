/* ===== UI: screens, bottom buttons, help box, keyboard. One main action: NEXT. ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* phase: welcome | ready | word | rotate | end   (the intro is shown on top while UI.intro is true) */
const UI={view:'',phase:'welcome',intro:false,roundIdx:-2,rotStart:0,t0:0,modal:null,lastDock:'',dockIdle:0,toastT:0,capText:''};

function toast(msg,err){
  const t=$('#toast');t.textContent=msg;t.className='on'+(err?' err':'');clearTimeout(UI.toastT);UI.toastT=setTimeout(()=>{t.className='';},err?5200:3200);
}
function fit(){
  const s=Math.min(innerWidth/1920,innerHeight/1080);
  $('#stage').style.transform=`translate(-50%,-50%) scale(${s})`;
}
function applyRM(){
  const val=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setRM(val);document.body.classList.toggle('rm',val);
}
function applyAudioSettings(){const S=Game.S;Aud.setVolume(+S.vol);Aud.setMuted(!!S.muted);}

/* ---------- dialog ---------- */
function modal(opts){
  return new Promise(res=>{
    const back=$('#modalBack'),m=$('#modal');
    const btns=(opts.buttons||[{label:'OK',cls:'pri',val:true}]).map((b,i)=>`<button class="btn ${b.cls||''}" data-mv="${i}">${esc(b.label)}</button>`).join('');
    m.innerHTML=`<h3>${esc(opts.title||'')}</h3>${opts.html||''}<div class="mb">${btns}</div>`;
    back.hidden=false;
    const done=v=>{back.hidden=true;m.innerHTML='';UI.modal=null;document.removeEventListener('click',onClick,true);res(v);};
    const onClick=e=>{const b=e.target.closest('[data-mv]');
      if(b&&m.contains(b)){e.stopPropagation();const bt=(opts.buttons||[{val:true}])[+b.dataset.mv];done(bt.collect?bt.collect(m):bt.val);}
      else if(e.target===back){done(opts.onBackdrop===undefined?null:opts.onBackdrop);}};
    document.addEventListener('click',onClick,true);
    UI.modal={cancel:()=>done(null),enter:()=>{const p=m.querySelector('.btn.pri')||m.querySelector('.btn');if(p)p.click();}};
    const f=m.querySelector('.btn.pri')||m.querySelector('.btn');if(f)f.focus();
  });
}

/* ---------- screens ---------- */
function viewFor(){return UI.intro?'intro':UI.phase;}
function applyView(v){
  document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));
  $('#cap').classList.remove('on');
  const now=performance.now();
  if(v==='welcome'){Scene.setMode('title');$('#s-welcome').classList.add('on');UI.t0=now;}
  else if(v==='intro'||v==='ready'){Scene.setMode('intro');}
  else if(v==='word'){Scene.setMode('bg');$('#s-round').classList.add('on');}
  else if(v==='rotate'){Scene.setMode('rotate');$('#s-rotate').classList.add('on');UI.rotStart=now;Aud.softWhoosh();}
  else if(v==='end'){Scene.setMode('bg');$('#s-end').classList.add('on');Aud.fanfare();}
  UI.dockIdle=0;wakeDock();
}
function renderWord(){
  const w=Game.current();if(!w)return;
  $('#rn').textContent='ROUND '+Game.round();
  $('#rl').textContent=w.lang.toUpperCase();
  const wEl=$('#word');
  if(wEl.textContent!==w.text){wEl.textContent=w.text;wEl.style.fontSize='300px';let s=300;while(wEl.offsetWidth>1480&&s>60){s-=10;wEl.style.fontSize=s+'px';}}
  if(UI.roundIdx!==Game.S.idx){UI.roundIdx=Game.S.idx;const wc=$('#wcard');wc.classList.remove('reveal');void wc.offsetWidth;wc.classList.add('reveal');Aud.init();Aud.whoosh();setTimeout(()=>Aud.ding(),380);}
  $('#fronts').innerHTML='FRONT PLAYERS · NO. <b>'+Game.frontPos()+'</b> IN EVERY LINE';
}
function renderRotate(){$('#rtN').textContent='NEXT FRONT PLAYERS · NO. '+(Game.frontPos()%10+1);}

/* ---------- actions ---------- */
function startIntro(){
  Aud.init();Narr.load();Aud.bedLoad();
  UI.intro=true;
  Intro.onend=()=>{UI.intro=false;UI.phase=Game.S.started&&Game.S.idx>=0?'word':'ready';sync();};
  Intro.start();sync();
}
function showWord(){UI.phase='word';sync();}
function goNext(){ // the one main action
  const v=viewFor();
  if(v==='welcome'){ if(Game.S.idx>=0){showWord();} else startIntro(); }
  else if(v==='ready'){Game.next();showWord();}
  else if(v==='word'){
    if(!Game.hasNext()){UI.phase='end';sync();}
    else if(Game.S.rotate){UI.phase='rotate';sync();}
    else{Game.next();sync();}
  }
  else if(v==='rotate'){Game.next();showWord();}
  else if(v==='end'){act('restart');}
}
function goBack(){
  const v=viewFor();
  if(v==='intro')Intro.prev();
  else if(v==='word'){if(Game.hasBack()){Game.back();sync();}}
  else if(v==='rotate'){UI.phase='word';sync();}
  else if(v==='end'){UI.phase='word';sync();}
}
async function restartList(){
  const ok=await modal({title:'Start over?',html:'<p>This goes back to the first word. Words you already played can come up again.</p>',buttons:[{label:'Cancel',val:false},{label:'Start over',cls:'pri',val:true}]});
  if(ok){Game.restart();UI.phase='ready';UI.roundIdx=-2;sync();}
}
async function helpBox(){
  const S=Game.S;
  const html=`<label class="sw"><input type="checkbox" id="oRot"${S.rotate?' checked':''}> Show the “Rotate players” screen between words</label>
   <label class="sw"><input type="checkbox" id="oCap"${S.captions?' checked':''}> Show captions during the intro</label>
   <label class="sw"><input type="checkbox" id="oShuf"${S.shuffle?' checked':''}> Mix up the word order <small>(goes back to word 1)</small></label>
   <table class="keys">
    <tr><td>Space</td><td>Next (also Enter or the right arrow). During the intro: pause or play.</td></tr>
    <tr><td>Left arrow</td><td>Go back one step</td></tr>
    <tr><td>I</td><td>Play the intro again</td></tr>
    <tr><td>F</td><td>Full screen</td></tr>
    <tr><td>M</td><td>Sound on or off</td></tr>
    <tr><td>H</td><td>Open or close this box</td></tr>
   </table>
   <p class="note">Scores are not kept here. Keep them on paper. Your place in the word list is saved on this computer.</p>`;
  const r=await modal({title:'Help',html,buttons:[{label:'Done',cls:'pri',collect:m=>({rot:m.querySelector('#oRot').checked,cap:m.querySelector('#oCap').checked,shuf:m.querySelector('#oShuf').checked})}],onBackdrop:null});
  if(!r)return;
  Game.set('rotate',r.rot);Game.set('captions',r.cap);
  if(r.shuf!==Game.S.shuffle){
    if(Game.S.idx<0||await modal({title:'Change the word order?',html:'<p>This goes back to word 1 and mixes up the order.</p>',buttons:[{label:'Keep it as is',val:false},{label:'Change order',cls:'pri',val:true}]})){
      Game.setShuffle(r.shuf);UI.phase=UI.intro?UI.phase:(Game.S.idx<0&&UI.phase!=='welcome'?'ready':UI.phase);UI.roundIdx=-2;toast(r.shuf?'Word order mixed up.':'Word order set back to the list order.');
    }
  }
  sync();
}
function toggleFS(){
  const d=document,el=d.documentElement;
  try{
    if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);}
    else{const f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f){toast('Fullscreen is not available here. Use your browser’s fullscreen (F11).',true);return;}
      const p=f.call(el);if(p&&p.catch)p.catch(()=>toast('Fullscreen was blocked. Use your browser’s fullscreen (F11).',true));}
  }catch(e){toast('Fullscreen is not available here. Use your browser’s fullscreen (F11).',true);}
}
function act(a){
  switch(a){
    case 'next':goNext();break;
    case 'back':goBack();break;
    case 'intro':if(UI.intro){Intro.replay();}else startIntro();break;
    case 'toggle':Intro.toggle();break;
    case 'skip':Intro.skip();break;
    case 'words':UI.phase=Game.S.idx>=0?'word':'ready';sync();break;
    case 'restart':restartList();return;
    case 'fs':toggleFS();break;
    case 'mute':Game.set('muted',!Aud.isMuted());Aud.setMuted(Game.S.muted);toast(Game.S.muted?'Sound off':'Sound on');break;
    case 'cc':Game.set('captions',!Game.S.captions);break;
    case 'help':helpBox();return;
  }
  sync();
}

/* ---------- bottom buttons (they fade away when nobody is using them) ---------- */
function dockHTML(){
  const v=viewFor(),S=Game.S;
  const B=(a,l,cls,dis)=>`<button class="btn ${cls||''}" data-act="${a}"${dis?' disabled':''}>${l}</button>`;
  const fs=B('fs','Full screen (F)'),mu=B('mute',Aud.isMuted()?'Unmute (M)':'Mute (M)'),hp=B('help','Help (H)');
  let h='';
  if(v==='welcome'){h=(S.idx>=0?B('next','Continue: round '+(S.idx+1),'pri lg')+B('intro','Play the intro'):B('intro','Play the intro','pri lg')+B('words','Go to the words'))+fs+mu+hp;}
  else if(v==='intro'){h=B('toggle',Intro.playing?'Pause (Space)':(Intro.ended?'Replay':'Play (Space)'),'pri')+B('intro','Restart')+B('cc',S.captions?'Captions: on':'Captions: off')+B('skip','Skip intro','bad')+mu;}
  else if(v==='ready'){h=B('next','Show the first word (Space)','pri lg')+B('intro','Play the intro again')+fs+mu+hp;}
  else if(v==='word'){h=B('back','Back',' ',!Game.hasBack())+B('next',Game.hasNext()?(S.rotate?'Rotate players (Space)':'Next word (Space)'):'Finish (Space)','pri lg')+B('intro','Intro')+fs+mu+hp;}
  else if(v==='rotate'){h=B('back','Back')+B('next','Show the next word (Space)','pri lg')+fs+mu+hp;}
  else if(v==='end'){h=B('back','Back')+B('restart','Start over','pri')+B('intro','Intro')+fs+mu;}
  return h;
}
function renderDock(){
  const d=$('#dock'),h=UI.modal?'':dockHTML();
  if(h!==UI.lastDock){UI.lastDock=h;d.innerHTML=h;}
}
function wakeDock(){
  const d=$('#dock');d.classList.remove('idle');document.body.classList.add('wake');clearTimeout(UI.dockIdle);
  const v=viewFor();
  if(v==='welcome'||v==='ready')return;
  UI.dockIdle=setTimeout(()=>{d.classList.add('idle');document.body.classList.remove('wake');},v==='intro'?3500:4500);
}

/* ---------- keyboard + clicks ---------- */
document.addEventListener('keydown',e=>{
  if(UI.modal){
    if(e.key==='Escape'){e.preventDefault();UI.modal.cancel();}
    else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();UI.modal.enter();}
    return;
  }
  wakeDock();
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key,K=k.length===1?k.toLowerCase():k,v=viewFor();
  if(k===' '||k==='Spacebar'||k==='Enter'){
    const t=e.target;if(t&&/^(BUTTON|A|INPUT)$/.test(t.tagName))return; // a focused button handles its own press
    e.preventDefault();
    if(v==='intro'){if(k!=='Enter'){Intro.toggle();sync();}}else goNext();
    return;
  }
  if(k==='ArrowRight'||k==='PageDown'){e.preventDefault();if(v==='intro'){Intro.next();}else goNext();return;}
  if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();goBack();return;}
  if(K==='h'||K==='?'){helpBox();return;}
  if(K==='f'){toggleFS();return;}
  if(K==='m'){act('mute');return;}
  if(K==='i'){act('intro');return;}
  if(k==='Escape'&&v==='intro'){return;}
});
['pointermove','pointerdown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>wakeDock(),{passive:true}));
document.addEventListener('click',e=>{
  if(UI.modal)return;
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  b.blur();act(b.dataset.act);
});

/* ---------- master render ---------- */
function sync(){
  const v=viewFor(),prev=UI.view;UI.view=v;
  if(v!==prev)applyView(v);
  if(v==='word')renderWord();
  if(v==='rotate')renderRotate();
  $('#cap').classList.toggle('on',v==='intro'&&Game.S.captions&&!!UI.capText);
  renderDock();
  if(v==='welcome'||v==='ready')wakeDock();
}
