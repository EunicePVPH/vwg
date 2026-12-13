/* ===== MAIN ===== */
(function(){
  Game.init();
  applyAudioSettings();applyRM();
  Scene.init($('#scene'));Scene.setNames(['GROUP 1','GROUP 2','GROUP 3','GROUP 4']);
  fit();addEventListener('resize',fit);
  try{matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',applyRM);}catch(e){}
  Narr.load();Aud.bedLoad();
  sync();
  if(Game.S.idx>=0)toast('Your place was saved. Press Continue to go back to round '+(Game.S.idx+1)+'.');
  let lastSig='';
  function loop(now){
    requestAnimationFrame(loop);
    const v=UI.view;
    Scene.bgFrame(now,!(v==='welcome'||v==='intro'||v==='ready'));
    if(v==='welcome')Scene.titleFrame(now,(now-UI.t0)/1000,false);
    else if(v==='intro'){
      const t=Intro.frame(now);
      if(UI.view==='intro'){
        Scene.introFrame(t,Intro.S0,now);
        const txt=Intro.caption(),c=$('#cap');UI.capText=txt;
        if(c.textContent!==txt)c.textContent=txt;
        c.classList.toggle('on',Game.S.captions&&!!txt);
        const sig=[Intro.playing,Intro.ended,Game.S.captions,Aud.isMuted()].join();
        if(sig!==lastSig){lastSig=sig;UI.lastDock=null;renderDock();}
        if(Intro.needGesture){Intro.needGesture=false;toast('Sound was blocked by the browser. Click Pause, then Play to start the voice.',true);}
      }
    }
    else if(v==='ready')Scene.introFrame(Intro.END-.01,Intro.S0,now);
    else if(v==='rotate')Scene.rotateFrame(Math.min(7,(now-UI.rotStart)/1000),Game.frontPos(),now);
  }
  requestAnimationFrame(loop);
  window.__game={Game,UI,Intro,Scene,Aud,Narr,act,sync};
})();
