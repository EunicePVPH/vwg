/* ===== AUDIO: Web Audio synthesized SFX + original suspense music, and narration player ===== */
const Aud=(function(){
  let ctx=null,master=null,musicBus=null,sfxBus=null,noiseBuf=null,vol=.85,muted=false;
  const A={};
  let mlvl=.34;const mus={on:false,timer:null,next:0,step:0,intensity:.3,target:.3};
  A.ready=()=>!!ctx;
  A.init=function(){
    if(ctx){ if(ctx.state==='suspended') ctx.resume(); return true; }
    const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return false;
    try{ctx=new AC();}catch(e){return false;}
    master=ctx.createGain(); master.gain.value=muted?0:vol; master.connect(ctx.destination);
    musicBus=ctx.createGain(); musicBus.gain.value=0; musicBus.connect(master);
    sfxBus=ctx.createGain(); sfxBus.gain.value=.9; sfxBus.connect(master);
    noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    return true;
  };
  A.setVolume=v=>{vol=v; if(master) master.gain.value=muted?0:vol; Narr.applyVolume(); A.bedVolume();};
  A.setMuted=m=>{muted=m; if(master) master.gain.value=muted?0:vol; Narr.applyVolume(); A.bedVolume();};
  A.getVolume=()=>vol; A.isMuted=()=>muted;
  A.effVol=()=>muted?0:vol;

  function tone(f,t0,dur,type,g,dest,f2,att){
    if(!ctx) return; const o=ctx.createOscillator(),e=ctx.createGain();
    o.type=type||'sine'; o.frequency.setValueAtTime(f,t0); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
    e.gain.setValueAtTime(0,t0); e.gain.linearRampToValueAtTime(g,t0+(att||.008)); e.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    o.connect(e); e.connect(dest||sfxBus); o.start(t0); o.stop(t0+dur+.05); return o;
  }
  function noise(t0,dur,type,f0,f1,g,dest,q){
    if(!ctx) return; const s=ctx.createBufferSource(); s.buffer=noiseBuf; s.loop=true;
    const f=ctx.createBiquadFilter(); f.type=type; f.frequency.setValueAtTime(f0,t0); if(f1) f.frequency.exponentialRampToValueAtTime(f1,t0+dur); f.Q.value=q||1;
    const e=ctx.createGain(); e.gain.setValueAtTime(0,t0); e.gain.linearRampToValueAtTime(g,t0+Math.min(.05,dur/3)); e.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    s.connect(f); f.connect(e); e.connect(dest||sfxBus); s.start(t0); s.stop(t0+dur+.05);
  }
  const now=()=>ctx?ctx.currentTime:0;
  A.whoosh=()=>{if(!ctx)return; const t=now(); noise(t,.55,'bandpass',300,3000,.22,null,1.2);};
  A.softWhoosh=()=>{if(!ctx)return; const t=now(); noise(t,.4,'bandpass',500,1800,.12,null,.8);};
  A.riser=(d=2)=>{if(!ctx)return; const t=now(); noise(t,d,'highpass',400,6000,.16); tone(220,t,d,'sawtooth',.05,null,880,.4);};
  A.chime=()=>{if(!ctx)return; const t=now(); [[880,.0],[1318.5,.07],[1760,.14],[2637,.2]].forEach(([f,o])=>tone(f,t+o,1.3,'sine',.16,null));};
  A.ding=()=>{if(!ctx)return; const t=now(); tone(1174.7,t,.7,'sine',.16); tone(1760,t+.05,.8,'sine',.1);};
  A.pop=()=>{if(!ctx)return; tone(620,now(),.12,'sine',.12,null,900);};
  A.beep=()=>{if(!ctx)return; const t=now(); tone(660,t,.22,'sine',.28); tone(1320,t,.15,'sine',.05);};
  A.go=()=>{if(!ctx)return; const t=now(); [523.25,659.25,783.99,1046.5].forEach(f=>tone(f,t,.9,'triangle',.16)); tone(1046.5,t,.9,'sine',.18); noise(t,.5,'bandpass',800,4000,.18,null,.8);};
  A.buzz=()=>{if(!ctx)return; const t=now(); tone(180,t,.38,'sawtooth',.12,null,110);};
  A.thud=()=>{if(!ctx)return; const t=now(); tone(130,t,.3,'sine',.35,null,45);};
  A.timeup=()=>{if(!ctx)return; const t=now(); tone(520,t,.35,'sine',.16); tone(392,t+.22,.5,'sine',.14);};
  A.fanfare=()=>{if(!ctx)return; const t=now(); [523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>{tone(f,t+i*.11,1.2,'triangle',.15); tone(f*2,t+i*.11,.9,'sine',.05);});
    [523.25,659.25,783.99,1046.5].forEach(f=>tone(f,t+.62,2.2,'sawtooth',.05));};
  A.swell=()=>{if(!ctx)return; const t=now(); noise(t,1.2,'lowpass',300,2600,.15);};

  /* ---- original suspense music: A-minor loop, intensity 0..1 ---- */
  const CH=[{b:110,n:[220,261.63,329.63,440]},{b:87.31,n:[174.61,220,261.63,349.23]},{b:130.81,n:[261.63,329.63,392,523.25]},{b:98,n:[196,246.94,293.66,392]}];
  const STEP=.3;
  function sched(){
    if(!ctx||!mus.on) return;
    mus.intensity+=(mus.target-mus.intensity)*.12;
    while(mus.next<ctx.currentTime+.35){
      const t=mus.next,s=mus.step,ch=CH[Math.floor(s/8)%4],k=s%8,I=mus.intensity;
      if(k===0){
        tone(ch.b,t,STEP*8+.1,'sawtooth',.11,musicBus); tone(ch.b*2,t,STEP*8,'sine',.07,musicBus);
        ch.n.slice(0,3).forEach((f,i)=>{const o=tone(f*(1+(i-1)*.004),t,STEP*8,'sawtooth',.018+I*.02,musicBus,null,.7);});
      }
      const pat=[0,1,2,3,2,1,2,3][k]; const pl=I<.25?(k%2===0):true;
      if(pl) tone(ch.n[pat]*(I>.6&&k%4===3?2:1),t,.34,'triangle',.05+I*.07,musicBus,null,.004);
      if(I>.3&&k%2===0) tone(135,t,.2,'sine',.16*I+.05,musicBus,48,.003);
      if(I>.5&&k%2===1) noise(t,.04,'highpass',7000,null,.03+I*.04,musicBus);
      if(I>.7&&k===4) noise(t,.14,'bandpass',1800,null,.1,musicBus,.9);
      mus.next+=STEP; mus.step++;
    }
  }
  A.musicStart=function(i0){
    if(!ctx||mus.on) { if(mus.on) mus.target=i0??mus.target; return; }
    mus.on=true; mus.next=ctx.currentTime+.08; mus.step=0; mus.intensity=mus.target=(i0??.3);
    musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setTargetAtTime(mlvl,ctx.currentTime,.5);
    mus.timer=setInterval(sched,90);
  };
  A.musicIntensity=v=>{mus.target=v;};
  A.musicStop=function(fade){
    if(!ctx||!mus.on) return; fade=fade??1;
    musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setTargetAtTime(0,ctx.currentTime,fade/4);
    clearInterval(mus.timer); mus.on=false;
  };
  A.musicPause=function(){ if(!ctx||!mus.on) return; musicBus.gain.setTargetAtTime(0,ctx.currentTime,.08); };
  A.musicResume=function(){ if(!ctx||!mus.on) return; musicBus.gain.setTargetAtTime(mlvl,ctx.currentTime,.2); };
  A.musicLevel=v=>{mlvl=v; if(ctx&&mus.on) musicBus.gain.setTargetAtTime(v,ctx.currentTime,.3);};
  /* ---- background music bed for the intro: a real recorded track, with the built-in synth as a backup ---- */
  const bed={el:null,err:false,want:false,paused:false,raf:0,k:0,lvl:.25};
  A.bedLoad=function(){
    if(bed.el) return;
    const emb=(typeof window!=='undefined'&&window.EMBED_AUDIO)||null;
    const a=new Audio(); a.preload='auto'; a.loop=true; a.src=(emb&&emb.music)||'audio/intro-music.mp3';
    a.addEventListener('error',()=>{bed.err=true; if(bed.want&&ctx&&!mus.on){mlvl=.2;A.musicStart(.3);}});
    bed.el=a; try{a.load();}catch(e){}
  };
  A.bedOK=()=>!!bed.el&&!bed.err;
  A.bedInfo=()=>bed.el?{t:+bed.el.currentTime.toFixed(1),v:+bed.el.volume.toFixed(3),paused:bed.el.paused,err:bed.err,want:bed.want}:null;
  const bedTarget=()=>bed.lvl*(muted?0:vol);
  function bedFade(to,sec,done){
    cancelAnimationFrame(bed.raf); const a=bed.el; if(!a){if(done)done();return;}
    const from=a.volume,t0=performance.now();
    (function step(now){
      const k=Math.min(1,(now-t0)/(sec*1000)); a.volume=Math.max(0,Math.min(1,from+(to-from)*k));
      if(k<1) bed.raf=requestAnimationFrame(step); else if(done) done();
    })(t0);
  }
  A.bedStart=function(){
    A.bedLoad(); bed.want=true; bed.paused=false; const a=bed.el;
    if(bed.err){ if(ctx&&!mus.on){mlvl=.2;A.musicStart(.3);} return; }
    try{a.currentTime=0;}catch(e){}
    a.volume=0; const p=a.play(); if(p&&p.catch) p.catch(()=>{bed.err=true; if(ctx&&!mus.on){mlvl=.2;A.musicStart(.3);}});
    bedFade(bedTarget(),1.8);
  };
  A.bedStop=function(sec){
    bed.want=false; A.musicStop(sec||1);
    if(!bed.el) return; const a=bed.el;
    bedFade(0,sec||1,()=>{ if(!bed.want){try{a.pause();}catch(e){}} });
  };
  A.bedPause=function(){ if(!bed.want) return; bed.paused=true; A.musicPause(); if(bed.el){cancelAnimationFrame(bed.raf); try{bed.el.pause();}catch(e){}} };
  A.bedResume=function(){
    if(!bed.want) return; bed.paused=false; A.musicResume();
    if(bed.el&&!bed.err){ bed.el.volume=0; const p=bed.el.play(); if(p&&p.catch)p.catch(()=>{}); bedFade(bedTarget(),.6); }
  };
  A.bedVolume=function(){ if(bed.el&&bed.want&&!bed.paused){cancelAnimationFrame(bed.raf); bed.el.volume=bedTarget();} };
  return A;
})();


/* ---- narration: recorded local clips, or an imported MP3/WAV ---- */
const Narr=(function(){
  const N={clips:[],status:'idle',cur:-1,imp:null,impName:'',onstatus:null};
  const embed=(typeof window!=='undefined'&&window.EMBED_AUDIO)||null;
  N.load=function(){
    if(N.clips.length) return;
    NARR.forEach((n,i)=>{
      const a=new Audio(); a.preload='auto'; a.src=(embed&&embed[n.id])||('audio/'+n.id+'.mp3');
      n.ok=false; n.err=false;
      a.addEventListener('canplaythrough',()=>{n.ok=true;N.refresh();},{once:true});
      a.addEventListener('loadedmetadata',()=>{n.ok=true;N.refresh();},{once:true});
      a.addEventListener('error',()=>{n.err=true;N.refresh();});
      try{a.load();}catch(e){}
      N.clips[i]=a;
    });
  };
  N.refresh=function(){
    const bad=NARR.some(n=>n.err), good=NARR.every(n=>n.ok);
    N.status=bad?'missing':(good?'ready':'loading'); if(N.onstatus) N.onstatus(N.status);
  };
  N.applyVolume=function(){const v=Aud.effVol(); N.clips.forEach(a=>a.volume=v); if(N.imp) N.imp.volume=v;};
  N.stopAll=function(){N.clips.forEach(a=>{try{a.pause();}catch(e){}}); if(N.imp){try{N.imp.pause();}catch(e){}} N.cur=-1;};
  N.play=function(i,off){
    N.clips.forEach((a,j)=>{if(j!==i){try{a.pause();}catch(e){}}});
    const a=N.clips[i]; if(!a) return Promise.resolve(false);
    try{a.currentTime=off||0;}catch(e){}
    a.volume=Aud.effVol(); N.cur=i;
    const p=a.play(); return p&&p.then?p.then(()=>true,()=>false):Promise.resolve(true);
  };
  N.pause=function(){N.clips.forEach(a=>{try{a.pause();}catch(e){}}); if(N.imp){try{N.imp.pause();}catch(e){}}};
  N.resume=function(){
    if(N.cur>=0){const a=N.clips[N.cur]; if(a&&!a.ended&&a.currentTime<a.duration-.05){a.volume=Aud.effVol(); a.play().catch(()=>{});}}
  };
  N.playing=()=>N.cur>=0&&N.clips[N.cur]&&!N.clips[N.cur].paused&&!N.clips[N.cur].ended;
  N.time=()=>N.cur>=0?N.clips[N.cur].currentTime:0;
  return N;
})();
