/* ===== MAIN ===== */
(function(){
  Game.init();
  const restored=Game.S.rounds.length>0&&Game.S.phase!=='welcome';
  applyAudioSettings();applyRM();
  Scene.init($('#scene'));Scene.setNames(Game.S.names);
  buildSB($('#sb'));buildSB($('#sbMini'));
  bindPanel();fit();
  addEventListener('resize',fit);
  try{matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',applyRM);}catch(e){}
  Narr.onstatus=()=>renderPanel();
  Narr.load();
  if('ontouchstart' in window)document.body.classList.add('touch');
  sync();
  if(restored)toast('Game restored: round '+Game.S.rounds.length+'.');
  if(!Game.storageOk)toast('This browser is blocking auto-save. Use “Save, load & reset” in the game master panel to download a backup.',true);
  let lastSig='';
  function loop(now){
    requestAnimationFrame(loop);
    const v=UI.view;
    Scene.bgFrame(now,!(v==='welcome'||v==='intro'||v==='ready'||v==='count'));
    if(v==='welcome')Scene.titleFrame(now,(now-UI.t0)/1000,false);
    else if(v==='intro'){
      const t=Intro.frame(now);
      if(UI.view==='intro'){
        Scene.introFrame(t,Intro.S0,now);
        const txt=Intro.caption(),c=$('#cap');UI.capText=txt;
        if(c.textContent!==txt)c.textContent=txt;
        c.classList.toggle('on',Game.S.st.subs&&!!txt);
        const sig=[Intro.playing,Intro.ended,Intro.mode(),Game.S.st.subs,Intro.waiting()].join();
        if(sig!==lastSig){lastSig=sig;renderDock();}
        if(Intro.needGesture){Intro.needGesture=false;toast('Sound was blocked by the browser. Tap Pause, then Play to start the narration.',true);}
      }
    }
    else if(v==='ready'||v==='count')Scene.introFrame(Intro.END-.01,Intro.S0,now);
    else if(v==='rotate')Scene.rotateFrame(Math.min(7,(now-UI.rotStart)/1000),Game.frontPos(),now);
    timerTick();confettiTick(now);
  }
  requestAnimationFrame(loop);
  window.__game={Game,UI,Intro,Scene,Aud,Narr,act,sync};
})();
