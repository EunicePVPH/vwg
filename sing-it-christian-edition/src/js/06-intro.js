/* ===== INTRO RUNNER =====
   The picture is a pure function of the timeline time t (Scene.introFrame).
   Recorded narration leads the clock (t follows the audio), so picture and voice stay together.
   Manual mode: no audio, each beat plays then waits for the host.  Imported mode: one audio file + cue times. */
const Intro=(function(){
  const S0=START0.slice(), LAST=NARR.length-1;
  const END=S0[LAST]+NARR[LAST].dur+INTRO_TAIL;
  const I={t:0,playing:false,ended:false,active:false,S0,END,onend:null,needGesture:false,lastNow:0,firedTo:0};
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
  const mode=()=>'recorded';
  I.mode=mode;
  I.caption=function(){
    for(let i=0;i<NARR.length;i++) if(I.t>=S0[i]-.05&&I.t<S0[i]+NARR[i].dur+.35) return NARR[i].text;
    return '';
  };
  function stopSound(){Narr.stopAll();}
  function fire(a,b){CUES.forEach(c=>{if(c[0]>a&&c[0]<=b)c[1]();});}
  function playClipAt(t){
    if(mode()!=='recorded') return;
    for(let i=0;i<NARR.length;i++){
      if(t>=S0[i]&&t<S0[i]+NARR[i].dur-.1){Narr.play(i,t-S0[i]).then(ok=>{if(!ok)I.needGesture=true;});return;}
    }
  }
  I.start=function(){
    Aud.init();Narr.load();stopSound();
    I.active=true;I.ended=false;I.playing=true;I.t=0;I.needGesture=false;I.lastNow=performance.now();
    Aud.bedStart();
  };
  I.seek=function(t,keepPlaying){
    t=Math.max(0,Math.min(END-.05,t));stopSound();I.t=t;I.ended=false;I.active=true;
    if(keepPlaying!==false){I.playing=true;Aud.init();Aud.bedResume();playClipAt(t);}
    I.lastNow=performance.now();
  };
  I.pause=function(){if(!I.active||I.ended)return;I.playing=false;Narr.pause();Aud.bedPause();};
  I.resume=function(){
    if(!I.active||I.ended)return;Aud.init();I.playing=true;I.lastNow=performance.now();Aud.bedResume();Narr.resume();
  };
  I.toggle=function(){I.playing?I.pause():(I.ended?I.replay():I.resume());};
  I.replay=function(){I.seek(0,true);Aud.bedStart();};
  I.next=function(){const k=I.beatOf(I.t);if(k>=BEATS.length-1){return;}I.seek(beatT(k+1),true);};
  I.prev=function(){const k=I.beatOf(I.t);const back=I.t-beatT(k)>1.2?k:Math.max(0,k-1);I.seek(beatT(back),true);};
  I.stop=function(){I.active=false;I.playing=false;I.ended=false;stopSound();Aud.bedStop(.6);};
  I.finish=function(skipped){
    if(!I.active)return;I.playing=false;I.ended=true;I.active=false;stopSound();Aud.bedStop(1.8);
    if(I.onend)I.onend(!!skipped);
  };
  I.skip=function(){I.finish(true);};
  I.waiting=()=>false;
  I.frame=function(now){
    const dt=Math.min(.1,Math.max(0,(now-I.lastNow)/1000));I.lastNow=now;
    if(I.active&&I.playing){
      const m=mode();let nt=I.t+dt;
      if(Narr.playing()&&Narr.cur>=0){nt=Math.max(I.t,S0[Narr.cur]+Narr.time());}
      // start any clip whose start time we just crossed
      for(let i=0;i<NARR.length;i++){if(I.t<S0[i]&&nt>=S0[i]){Narr.play(i,0).then(ok=>{if(!ok)I.needGesture=true;});}}
      fire(I.t,nt);
      I.t=nt;
      if(I.t>=END)I.finish(false);
    }
    return I.t;
  };
  return I;
})();
