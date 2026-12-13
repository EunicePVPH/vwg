/* ===== INTRO RUNNER =====
   The picture is a pure function of the timeline time t (Scene.introFrame).
   Recorded narration leads the clock (t follows the audio), so picture and voice stay together.
   Manual mode: no audio, each beat plays then waits for the host.  Imported mode: one audio file + cue times. */
const Intro=(function(){
  const S0=START0.slice(), LAST=NARR.length-1;
  const END=S0[LAST]+NARR[LAST].dur+INTRO_TAIL;
  const I={t:0,playing:false,ended:false,active:false,S0,END,onend:null,needGesture:false,lastNow:0,firedTo:0};
  const BEAT_MUSIC=[.2,.24,.28,.34,.46,.52,.5,.5,.56,.6,.6,.72,.95];
  const U=(c,o)=>S0[c]+o;
  const CUES=[ // [time, sound]  — approximate, tuned by timing; not heard by the author
    [U(0,.2),()=>Aud.swell()],[U(0,1.7),()=>Aud.chime()],
    [U(1,.1),()=>Aud.softWhoosh()],[U(1,3.2),()=>Aud.pop()],
    [U(2,.9),()=>Aud.pop()],
    [U(3,1.0),()=>Aud.whoosh()],[U(3,2.5),()=>Aud.pop()],
    [U(4,1.3),()=>Aud.whoosh()],[U(4,2.7),()=>Aud.thud()],
    [U(5,.1),()=>Aud.swell()],[U(5,4.45),()=>Aud.pop()],
    [U(6,.5),()=>Aud.ding()],[U(6,1.3),()=>Aud.chime()],
    [U(7,1.3),()=>Aud.buzz()],[U(7,2.4),()=>Aud.pop()],
    [U(8,.1),()=>Aud.riser(2.6)],[U(8,3.0),()=>Aud.whoosh()],
    [U(9,.7),()=>Aud.softWhoosh()],[U(9,2.5),()=>Aud.pop()],
    [U(10,1.7),()=>Aud.buzz()],[U(10,5.8),()=>Aud.thud()],
    [U(11,.4),()=>Aud.riser(1.6)],[U(11,2.1),()=>Aud.fanfare()],
    [U(13,.16),()=>Aud.beep()],[U(13,1.68),()=>Aud.beep()],[U(13,2.88),()=>Aud.beep()],[U(13,4.0),()=>Aud.go()]
  ];
  const beatT=k=>Math.max(0,S0[BEATS[k].c]-(k===0?1.4:.35));
  I.beatT=beatT;
  I.beatOf=t=>{let k=0;for(let i=0;i<BEATS.length;i++)if(beatT(i)<=t+.01)k=i;return k;};
  I.beatText=k=>{const a=BEATS[k].c,b=k+1<BEATS.length?BEATS[k+1].c:NARR.length;return NARR.slice(a,b).map(n=>n.text).join(' ');};
  const mode=()=>{const st=Game.S.st;return st.manual?'manual':(st.useImp&&Narr.imp?'imported':'recorded');};
  I.mode=mode;
  I.caption=function(){
    const m=mode();
    if(m==='manual') return I.beatText(I.beatOf(I.t));
    for(let i=0;i<NARR.length;i++) if(I.t>=S0[i]-.05&&I.t<S0[i]+NARR[i].dur+.35) return NARR[i].text;
    return '';
  };
  function cuesFor(){const c=Game.S.cues;return (c&&c.length===NARR.length)?c:S0.map(x=>+(x-S0[0]).toFixed(2));}
  I.cues=cuesFor;
  function stopSound(){Narr.stopAll();}
  function fire(a,b){CUES.forEach(c=>{if(c[0]>a&&c[0]<=b)c[1]();});}
  function playClipAt(t){
    if(mode()!=='recorded') return;
    for(let i=0;i<NARR.length;i++){
      if(t>=S0[i]&&t<S0[i]+NARR[i].dur-.1){Narr.play(i,t-S0[i]).then(ok=>{if(!ok)I.needGesture=true;});return;}
    }
  }
  function startImported(fromAudio){
    const a=Narr.imp;if(!a)return;try{a.currentTime=fromAudio||0;}catch(e){}
    a.volume=Aud.effVol();a.play().catch(()=>{I.needGesture=true;});
  }
  function tFromImported(a){
    const cu=cuesFor();let i=0;for(let k=0;k<cu.length;k++) if(a>=cu[k]) i=k;
    if(a<cu[0]) return Math.max(0,S0[0]-(cu[0]-a));
    const span=(i<LAST?S0[i+1]-S0[i]:NARR[LAST].dur+INTRO_TAIL)-.03;
    return S0[i]+Math.min(a-cu[i],span);
  }
  I.start=function(){
    Aud.init();Narr.load();stopSound();
    I.active=true;I.ended=false;I.playing=true;I.t=0;I.needGesture=false;I.lastNow=performance.now();
    Aud.musicLevel(.2);Aud.musicStart(.2);
    if(mode()==='imported') startImported(0);
  };
  I.seek=function(t,keepPlaying){
    t=Math.max(0,Math.min(END-.05,t));stopSound();I.t=t;I.ended=false;I.active=true;
    if(keepPlaying!==false){I.playing=true;Aud.init();Aud.musicLevel(.2);Aud.musicStart(BEAT_MUSIC[I.beatOf(t)]);Aud.musicResume();
      if(mode()==='imported'){const cu=cuesFor();let i=0;for(let k=0;k<S0.length;k++)if(t>=S0[k])i=k;startImported(cu[i]+Math.max(0,t-S0[i]));}
      else playClipAt(t);}
    I.lastNow=performance.now();
  };
  I.pause=function(){if(!I.active||I.ended)return;I.playing=false;Narr.pause();Aud.musicPause();};
  I.resume=function(){
    if(!I.active||I.ended)return;Aud.init();I.playing=true;I.lastNow=performance.now();Aud.musicResume();
    if(mode()==='imported'){if(Narr.imp)Narr.imp.play().catch(()=>{});} else Narr.resume();
  };
  I.toggle=function(){I.playing?I.pause():(I.ended?I.replay():I.resume());};
  I.replay=function(){I.seek(0,true);Aud.musicStart(.2);};
  I.next=function(){const k=I.beatOf(I.t);if(k>=BEATS.length-1){return;}I.seek(beatT(k+1),true);};
  I.prev=function(){const k=I.beatOf(I.t);const back=I.t-beatT(k)>1.2?k:Math.max(0,k-1);I.seek(beatT(back),true);};
  I.stop=function(){I.active=false;I.playing=false;I.ended=false;stopSound();Aud.musicStop(.6);};
  I.finish=function(skipped){
    if(!I.active)return;I.playing=false;I.ended=true;I.active=false;stopSound();Aud.musicStop(1.2);
    if(I.onend)I.onend(!!skipped);
  };
  I.skip=function(){I.finish(true);};
  /* manual mode: each beat plays, then waits */
  function manualLimit(){const k=I.beatOf(I.t);return k+1<BEATS.length?beatT(k+1)-.02:END;}
  I.waiting=()=>mode()==='manual'&&I.active&&I.playing&&I.t>=manualLimit()-.01&&I.beatOf(I.t)<BEATS.length-1;
  I.frame=function(now){
    const dt=Math.min(.1,Math.max(0,(now-I.lastNow)/1000));I.lastNow=now;
    if(I.active&&I.playing){
      const m=mode();let nt=I.t+dt;
      if(m==='recorded'){if(Narr.playing()&&Narr.cur>=0){nt=Math.max(I.t,S0[Narr.cur]+Narr.time());}}
      else if(m==='imported'){const a=Narr.imp;if(a&&!a.paused&&!a.ended){nt=Math.max(I.t,tFromImported(a.currentTime));}}
      else nt=Math.min(nt,manualLimit());
      // start any clip whose start time we just crossed
      if(m==='recorded')for(let i=0;i<NARR.length;i++){if(I.t<S0[i]&&nt>=S0[i]){Narr.play(i,0).then(ok=>{if(!ok)I.needGesture=true;});}}
      fire(I.t,nt);
      if(m!=='manual'||true)Aud.musicIntensity(BEAT_MUSIC[I.beatOf(nt)]);
      I.t=nt;
      if(I.t>=END)I.finish(false);
    }
    return I.t;
  };
  return I;
})();
