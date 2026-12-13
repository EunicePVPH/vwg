/* ===== GAME STATE & RULES =====
   Scores, winner and the front-player position are ALWAYS derived from the round records. */
const Game=(function(){
  const KEY='singit-christian-v1';
  const G={S:null,undoStack:[],storageOk:true,saveErr:'',listeners:[]};
  const PHASES=['welcome','ready','round','rotate'];
  const defaults=()=>({v:1,names:['GROUP 1','GROUP 2','GROUP 3','GROUP 4'],namesSet:false,phase:'welcome',introSeen:false,
    rounds:[],reuseCut:0,order:null,custom:[],songs:{},shuffle:false,
    st:{timerOn:false,timerSecs:20,subs:true,rm:null,vol:.85,muted:false,useImp:false,manual:false},
    cues:null,savedAt:0});
  const clone=o=>JSON.parse(JSON.stringify(o));
  G.on=fn=>G.listeners.push(fn);
  const emit=()=>G.listeners.forEach(f=>{try{f();}catch(e){console.error(e);}});

  /* ---------- storage ---------- */
  function save(){
    const S=G.S;S.savedAt=Date.now();
    try{localStorage.setItem(KEY,JSON.stringify(S));G.storageOk=true;}
    catch(e){G.storageOk=false;G.saveErr=String(e&&e.message||e);}
  }
  function readSaved(){
    try{const raw=localStorage.getItem(KEY);if(!raw)return null;return JSON.parse(raw);}
    catch(e){G.storageOk=false;return null;}
  }
  G.hasSaved=function(){const s=readSaved();return !!(s&&s.rounds&&s.rounds.length);};
  G.savedInfo=function(){const s=readSaved();if(!s||!s.rounds)return null;const sc=[0,0,0,0];s.rounds.forEach(r=>{if(r.outcome==='point'&&r.team>=0&&r.team<4)sc[r.team]++;});return {rounds:s.rounds.length,scores:sc,names:s.names||[]};};

  /* make any loaded/imported object safe */
  function normalize(o){
    const D=defaults(),S=Object.assign(D,{});
    if(!o||typeof o!=='object') return D;
    if(Array.isArray(o.names)) S.names=[0,1,2,3].map(i=>String(o.names[i]||D.names[i]).toUpperCase().slice(0,16));
    S.namesSet=!!o.namesSet;S.introSeen=!!o.introSeen;S.shuffle=!!o.shuffle;
    S.custom=(Array.isArray(o.custom)?o.custom:[]).filter(w=>w&&w.id&&w.text).slice(0,200).map(w=>({id:String(w.id),n:0,text:String(w.text).toUpperCase().slice(0,24),lang:String(w.lang||'Custom')}));
    S.songs=(o.songs&&typeof o.songs==='object')?o.songs:{};
    if(o.st&&typeof o.st==='object') Object.keys(D.st).forEach(k=>{if(o.st[k]!==undefined) S.st[k]=o.st[k];});
    S.cues=Array.isArray(o.cues)&&o.cues.length===NARR.length?o.cues.map(Number):null;
    S.rounds=(Array.isArray(o.rounds)?o.rounds:[]).map((r,i)=>({
      id:'R'+(i+1),n:i+1,wordId:String(r.wordId||''),w:String(r.w||''),lang:String(r.lang||''),
      attempts:(Array.isArray(r.attempts)?r.attempts:[]).filter(a=>a&&a.team>=0&&a.team<4).map(a=>({team:a.team|0,res:a.res==='correct'?'correct':'incorrect'})),
      outcome:['point','none','skip'].includes(r.outcome)?r.outcome:null,
      team:(r.team>=0&&r.team<4&&r.outcome==='point')?r.team|0:null,
      rot:!!r.rot,open:!r.outcome,rec:(r.rec>=0&&r.rec<4&&!r.outcome)?r.rec|0:null}));
    // only the last round may be open
    S.rounds.forEach((r,i)=>{if(i<S.rounds.length-1&&r.open){r.outcome='none';r.open=false;}});
    S.reuseCut=Math.max(0,Math.min(S.rounds.length,o.reuseCut|0));
    S.order=Array.isArray(o.order)?o.order.map(String):null;
    S.phase=PHASES.includes(o.phase)?o.phase:'welcome';
    const open=S.rounds.length&&S.rounds[S.rounds.length-1].open;
    if(S.phase==='round'&&!open) S.phase='ready';
    if(S.phase==='rotate'&&(open||!S.rounds.length)) S.phase=open?'round':'ready';
    S.savedAt=o.savedAt||0;
    return S;
  }

  /* ---------- derived values ---------- */
  G.wordById=id=>WORDS.find(w=>w.id===id)||G.S.custom.find(w=>w.id===id)||null;
  G.allWords=()=>WORDS.concat(G.S.custom);
  G.scores=function(){const sc=[0,0,0,0];G.S.rounds.forEach(r=>{if(r.outcome==='point'&&r.team!=null)sc[r.team]++;});return sc;};
  G.winner=function(){const sc=[0,0,0,0];const R=G.S.rounds;for(let i=0;i<R.length;i++){const r=R[i];if(r.outcome==='point'&&r.team!=null){sc[r.team]++;if(sc[r.team]>=TARGET)return {team:r.team,round:i};}}return null;};
  G.frontPos=function(){return (G.S.rounds.filter(r=>r.rot).length%10)+1;}; // shared position 1..10, wraps
  G.open=function(){const R=G.S.rounds;const r=R[R.length-1];return r&&r.open?r:null;};
  G.last=function(){const R=G.S.rounds;return R[R.length-1]||null;};
  G.usedSet=function(){return new Set(G.S.rounds.slice(G.S.reuseCut).map(r=>r.wordId));};
  G.remaining=function(){const u=G.usedSet();return G.S.order.filter(id=>!u.has(id)&&G.wordById(id));};
  G.attempted=function(r){return new Set(((r||G.open())||{attempts:[]}).attempts.map(a=>a.team));};
  G.letter=function(pos){return String.fromCharCode(64+pos);};

  /* ---------- words ---------- */
  function shuffleArr(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function rebuildOrder(){
    const S=G.S,ids=G.allWords().map(w=>w.id);
    const used=S.rounds.slice(S.reuseCut).map(r=>r.wordId);
    const usedSet=new Set(used);
    let rest=ids.filter(id=>!usedSet.has(id));
    if(S.shuffle) rest=shuffleArr(rest);
    S.order=used.filter(id=>ids.includes(id)).concat(rest);
  }
  function ensureOrder(){
    const S=G.S,ids=new Set(G.allWords().map(w=>w.id));
    if(!S.order||S.order.length!==ids.size||S.order.some(id=>!ids.has(id))) rebuildOrder();
  }

  /* ---------- undo ---------- */
  function flow(){const S=G.S;return {phase:S.phase,rounds:clone(S.rounds),reuseCut:S.reuseCut,order:S.order.slice(),introSeen:S.introSeen};}
  function snap(label){G.undoStack.push({label,f:flow()});if(G.undoStack.length>80)G.undoStack.shift();}
  G.undoLabel=()=>G.undoStack.length?G.undoStack[G.undoStack.length-1].label:'';
  G.canUndo=()=>G.undoStack.length>0;
  G.undo=function(){
    if(!G.undoStack.length) return {ok:false,msg:'Nothing to undo.'};
    const u=G.undoStack.pop(),S=G.S;
    S.phase=u.f.phase;S.rounds=u.f.rounds;S.reuseCut=u.f.reuseCut;S.order=u.f.order;S.introSeen=u.f.introSeen;
    ensureOrder();save();emit();return {ok:true,msg:'Undone: '+u.label};
  };
  const done=(msg,extra)=>{save();emit();return Object.assign({ok:true,msg:msg||''},extra||{});};
  const no=msg=>({ok:false,msg});

  /* ---------- flow actions (all are precondition-checked, so repeated presses do nothing) ---------- */
  G.noWinner=()=>!G.winner();
  G.startGame=function(){ // skip intro / finish intro -> ready screen
    const S=G.S; if(S.phase!=='welcome') return no('Game already started.');
    S.phase='ready';return done('');
  };
  G.markIntroSeen=function(){G.S.introSeen=true;save();};
  G.startRound=function(){ // from "ready" (first reveal) — also used after rotation
    const S=G.S; if(G.winner()) return no('The game is over.'); if(G.open()) return no('A round is already open.');
    if(S.phase!=='ready'&&S.phase!=='rotate') return no('Not ready for the next word.');
    ensureOrder();const rem=G.remaining();
    if(!rem.length) return {ok:false,exhausted:true,msg:'All words have been used.'};
    snap('Reveal word');
    const w=G.wordById(rem[0]),n=S.rounds.length+1;
    S.rounds.push({id:'R'+n,n,wordId:w.id,w:w.text,lang:w.lang,attempts:[],outcome:null,team:null,rot:false,open:true,rec:null});
    S.phase='round';return done('');
  };
  G.confirmReady=function(){ // host: all teams ready -> record rotation, reveal next word
    const S=G.S; if(S.phase!=='rotate') return no('Nothing to confirm.'); if(G.winner()) return no('The game is over.');
    const r=G.last(); if(!r||r.open) return no('No completed round.');
    ensureOrder(); if(!G.remaining().length){ // still record the rotation, then ask for more words
      snap('Rotate players');r.rot=true;S.phase='ready';save();emit();return {ok:false,exhausted:true,msg:'All words have been used.'};}
    snap('Rotate players and reveal next word');
    r.rot=true;
    const w=G.wordById(G.remaining()[0]),n=S.rounds.length+1;
    S.rounds.push({id:'R'+n,n,wordId:w.id,w:w.text,lang:w.lang,attempts:[],outcome:null,team:null,rot:false,open:true,rec:null});
    S.phase='round';return done('');
  };
  G.recognize=function(t){ // "this team arrived first" — NEVER scores
    const r=G.open(); if(!r||G.S.phase!=='round'||G.winner()) return no('No open round.');
    if(!(t>=0&&t<4)) return no('Unknown group.');
    if(G.attempted(r).has(t)) return no(G.S.names[t]+' already tried this round.');
    if(r.rec===t){r.rec=null;return done('Recognition cleared.',{cleared:true});}
    r.rec=t;return done(G.S.names[t]+' recognized — waiting for the answer.',{team:t});
  };
  G.clearRecognition=function(){const r=G.open();if(!r||r.rec==null) return no('');r.rec=null;return done('Recognition cleared.');};
  function finish(r,outcome,team){
    r.open=false;r.outcome=outcome;r.team=outcome==='point'?team:null;r.rec=null;G.S.phase='rotate';
  }
  G.markCorrect=function(){
    const r=G.open(); if(!r||G.S.phase!=='round'||G.winner()) return no('No open round.');
    if(r.rec==null) return no('Recognize the first group to arrive first (keys 1–4).');
    const t=r.rec;snap('Correct — '+G.S.names[t]);
    r.attempts.push({team:t,res:'correct'});finish(r,'point',t);
    return done(G.S.names[t]+' +1',{kind:'point',team:t,win:!!G.winner()});
  };
  G.markIncorrect=function(){
    const r=G.open(); if(!r||G.S.phase!=='round'||G.winner()) return no('No open round.');
    if(r.rec==null) return no('Recognize the first group to arrive first (keys 1–4).');
    const t=r.rec;snap('Incorrect — '+G.S.names[t]);
    r.attempts.push({team:t,res:'incorrect'});r.rec=null;
    if(r.attempts.length>=4){finish(r,'none',null);return done('All four groups tried — no point.',{kind:'none',all:true});}
    return done(G.S.names[t]+' incorrect — next active player may try.',{kind:'incorrect',team:t});
  };
  G.endRound=function(kind){ // 'none' = no point, 'skip' = skip word
    const r=G.open(); if(!r||G.S.phase!=='round'||G.winner()) return no('No open round.');
    if(kind!=='skip') kind='none';
    snap(kind==='skip'?'Skip word':'No point');
    finish(r,kind,null);return done('',{kind});
  };
  G.editRound=function(id,outcome,team){
    const S=G.S,r=S.rounds.find(x=>x.id===id); if(!r||r.open) return no('That round cannot be edited.');
    if(!['point','none','skip'].includes(outcome)) return no('Unknown result.');
    if(outcome==='point'&&!(team>=0&&team<4)) return no('Choose a group.');
    snap('Edit round '+r.n);
    r.attempts=r.attempts.filter(a=>a.res==='incorrect'&&!(outcome==='point'&&a.team===team));
    if(outcome==='point') r.attempts.push({team,res:'correct'});
    r.outcome=outcome;r.team=outcome==='point'?team:null;
    // if no winner remains and the last round is complete, the game is playable again from the rotate screen
    if(!G.winner()&&!G.open()&&S.rounds.length&&S.phase==='ready'&&!G.last().rot) S.phase='rotate';
    if(!G.winner()&&!G.open()&&S.rounds.length&&S.phase==='round') S.phase='rotate';
    return done('Round '+r.n+' updated. Scores recalculated.');
  };
  G.setSong=function(id,title){const t=String(title||'').trim().slice(0,80);if(t)G.S.songs[id]=t;else delete G.S.songs[id];save();emit();};
  G.songDup=function(title,exceptId){
    const k=norm(title);if(!k)return null;
    const R=G.S.rounds;for(let i=0;i<R.length;i++){const r=R[i];if(r.id!==exceptId&&norm(G.S.songs[r.id]||'')===k)return r;}return null;
  };
  G.reset=function(){
    const S=G.S;S.rounds=[];S.reuseCut=0;S.songs={};S.phase='welcome';S.order=null;G.undoStack=[];ensureOrder();return done('Game reset.');
  };

  /* ---------- words / settings ---------- */
  G.addWord=function(text,lang){
    text=String(text||'').trim().toUpperCase().replace(/\s+/g,' ').slice(0,24);
    if(!text) return no('Type a word first.');
    if(G.allWords().some(w=>norm(w.text)===norm(text))) return no('That word is already in the list.');
    const S=G.S,id='C'+String(Date.now()).slice(-7)+Math.floor(Math.random()*90+10);
    S.custom.push({id,n:0,text,lang:lang||'Custom'});
    ensureOrder();const rem=G.remaining();
    if(!S.order.includes(id)) S.order.push(id);
    if(S.shuffle){S.order.splice(S.order.indexOf(id),1);const used=S.rounds.slice(S.reuseCut).length;const pos=used+Math.floor(Math.random()*(S.order.length-used+1));S.order.splice(pos,0,id);}
    return done('Added “'+text+'”.');
  };
  G.removeWord=function(id){
    const S=G.S;if(S.rounds.some(r=>r.wordId===id)) return no('That word was already played, so it stays in the history.');
    S.custom=S.custom.filter(w=>w.id!==id);ensureOrder();return done('Word removed.');
  };
  G.setShuffle=function(on){const S=G.S;S.shuffle=!!on;rebuildOrder();return done(on?'Shuffle on — remaining words are mixed.':'Shuffle off — words follow the list order.');};
  G.reuseWords=function(){const S=G.S;S.reuseCut=S.rounds.length;rebuildOrder();return done('Word list restarted. Played words can appear again.');};
  G.setNames=function(a){const S=G.S;S.names=[0,1,2,3].map(i=>String(a[i]||'').trim().toUpperCase().slice(0,16)||('GROUP '+(i+1)));S.namesSet=true;return done('');};
  G.setSt=function(k,v){G.S.st[k]=v;save();emit();};
  G.setCues=function(c){G.S.cues=c;save();};

  /* ---------- backup ---------- */
  G.exportJSON=function(){const o=clone(G.S);o.app='sing-it-christian-edition';o.exportedAt=new Date().toISOString();return JSON.stringify(o,null,1);};
  G.importJSON=function(str){
    let o;try{o=JSON.parse(str);}catch(e){return no('That text is not a valid backup.');}
    if(!o||typeof o!=='object'||!Array.isArray(o.rounds)) return no('That file does not look like a Sing It! backup.');
    const keepSt=G.S.st;G.S=normalize(o);if(!o.st) G.S.st=keepSt;ensureOrder();G.undoStack=[];return done('Backup loaded: '+G.S.rounds.length+' round(s).');
  };

  /* ---------- init ---------- */
  G.init=function(fresh){
    G.S=normalize(fresh?null:readSaved());ensureOrder();G.undoStack=[];
    return G.S;
  };
  G.save=save;
  return G;
})();
