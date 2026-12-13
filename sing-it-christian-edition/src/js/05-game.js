/* ===== GAME: simple word list player. No scores, no teams: the host keeps score on paper. ===== */
const Game=(function(){
  const KEY='singit-simple-v1';
  const G={storageOk:true};
  const ids=()=>WORDS.map(w=>w.id);
  const defaults=()=>({idx:-1,order:ids(),shuffle:false,rotate:true,captions:true,vol:.85,muted:false,started:false});
  G.S=defaults();
  const byId=id=>WORDS.find(w=>w.id===id);
  function shuffleArr(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function valid(o){
    return o&&Array.isArray(o.order)&&o.order.length===WORDS.length&&new Set(o.order).size===WORDS.length&&o.order.every(id=>!!byId(id));
  }
  G.init=function(){
    try{
      const raw=localStorage.getItem(KEY);
      if(raw){
        const o=JSON.parse(raw),S=G.S;
        if(valid(o)){S.order=o.order.slice();S.idx=Math.max(-1,Math.min(WORDS.length-1,+o.idx|0));}
        S.shuffle=!!o.shuffle;S.rotate=o.rotate!==false;S.captions=o.captions!==false;S.muted=!!o.muted;
        if(typeof o.vol==='number'&&o.vol>=0&&o.vol<=1)S.vol=o.vol;
        S.started=S.idx>=0;
      }
    }catch(e){G.storageOk=false;}
  };
  G.save=function(){
    try{localStorage.setItem(KEY,JSON.stringify(G.S));}catch(e){G.storageOk=false;}
  };
  G.total=()=>WORDS.length;
  G.current=()=>G.S.idx>=0?byId(G.S.order[G.S.idx]):null;
  G.round=()=>G.S.idx+1;
  G.hasNext=()=>G.S.idx<WORDS.length-1;
  G.hasBack=()=>G.S.idx>0;
  /* Position of the front players of the current round (1-10). Ten players per line. */
  G.frontPos=()=>(Math.max(0,G.S.idx)%10)+1;
  G.next=function(){if(!G.hasNext())return false;G.S.idx++;G.S.started=true;G.save();return true;};
  G.back=function(){if(!G.hasBack())return false;G.S.idx--;G.save();return true;};
  G.restart=function(shuffle){
    const S=G.S;if(shuffle!==undefined)S.shuffle=!!shuffle;
    S.order=S.shuffle?shuffleArr(ids()):ids();S.idx=-1;S.started=false;G.save();
  };
  G.setShuffle=function(on){ // changes the order of the whole list; only used before the first word
    G.S.shuffle=!!on;G.restart();
  };
  G.set=function(k,v){G.S[k]=v;G.save();};
  return G;
})();
