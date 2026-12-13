/* ===== SCENE: blueprint stage, formation, mechanics timeline, rotation ===== */
const GEO={O:[960,236],R0:272,S:52,ZONE:100,ARR:114,ANG:[-55,-20,20,55],FS:1.12,W:60};
function lanePt(l,r,off){
  off=off||0; const a=GEO.ANG[l]*Math.PI/180,sg=l<2?-1:1;
  return [GEO.O[0]+Math.sin(a)*r+Math.cos(a)*off*sg, GEO.O[1]+Math.cos(a)*r-Math.sin(a)*off*sg];
}
function arcPt(r,deg){const a=deg*Math.PI/180;return [GEO.O[0]+r*Math.sin(a),GEO.O[1]+r*Math.cos(a)];}
function arcPath(r,a0,a1){const p=arcPt(r,a0),q=arcPt(r,a1);return `M${p[0].toFixed(1)},${p[1].toFixed(1)} A${r},${r} 0 0 0 ${q[0].toFixed(1)},${q[1].toFixed(1)}`;}
const slotR=k=>GEO.R0+GEO.S*k;
/* position of player id (0..9) while the rotation is at progress u (0..1); stepP = new front's final step */
function rotPos(l,id,u,stepP){
  const W=GEO.W,R0=GEO.R0,S=GEO.S;
  if(id===0){
    if(u<=0) return lanePt(l,R0,0);
    if(u<.18){const k=easeIO(u/.18);return lanePt(l,R0,W*k);}
    if(u<.84){const k=easeIO((u-.18)/.66);return lanePt(l,R0+9*S*k,W);}
    const k=easeIO((u-.84)/.16);return lanePt(l,R0+9*S,W*(1-k));
  }
  const d0=.2+.012*id,d1=d0+.46,k=easeIO(clamp((u-d0)/(d1-d0)));
  let r=R0+S*(id-k);
  if(id===1){ r=R0+S*(1-.55*k); r=R0+(r-R0)*(1-(stepP||0)); }
  return lanePt(l,r,0);
}
const slotPt=(l,id)=>lanePt(l,slotR(id),0);

const Scene=(function(){
  const S={mode:'none',names:['GROUP 1','GROUP 2','GROUP 3','GROUP 4'],labels:null};
  const O=GEO.O;
  let svg,gBg,gTitle,gStage,gHud,gFinal,world,gFloor,gBoard,gFigs,gFx,figs=[],gm,fx=[];
  const cache=new WeakMap();
  function A(el,k,v){let c=cache.get(el);if(!c){c={};cache.set(el,c);} if(c[k]!==v){c[k]=v;el.setAttribute(k,v);} }
  function T(el,txt){const c=cache.get(el)||{};cache.set(el,c); if(c._t!==txt){c._t=txt;el.textContent=txt;}}
  function vis(el,on){A(el,'display',on?'inline':'none');}
  const font='"Segoe UI","Helvetica Neue",Arial,"Noto Sans","Liberation Sans",sans-serif';
  function txt(parent,x,y,s,size,fill,extra){return E('text',Object.assign({x,y,'font-size':size,fill:fill||'#fff','font-weight':900,'font-family':font,'text-anchor':'middle'},extra||{}),parent).appendChild(document.createTextNode(s)).parentNode;}
  function note(parent,fill,sc){
    const g=E('g',{},parent); E('ellipse',{cx:0,cy:0,rx:5.4,ry:3.9,transform:'rotate(-22)',fill},g);
    E('path',{d:'M4.6,-1.4 V-19 Q10,-17 11,-11',stroke:fill,'stroke-width':2,fill:'none','stroke-linecap':'round'},g);
    g.setAttribute('data-sc',sc||1); return g;
  }
  function pill(parent,w,h,fill,stroke,text,tc,size){
    const g=E('g',{},parent); E('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:h/2,fill,stroke,'stroke-width':2.5},g);
    g.t=txt(g,0,size*.36,text,size,tc||'#04122a'); return g;
  }
  function bubble(parent,kind){
    const g=E('g',{},parent);
    E('path',{d:'M-24,-14 Q-34,-14 -34,-24 Q-34,-34 -22,-33 Q-20,-44 -6,-42 Q4,-50 16,-42 Q30,-44 31,-32 Q40,-30 38,-20 Q36,-12 26,-14 Z',fill:'#0b1f44',stroke:'#8fe3ff','stroke-width':2.4},g);
    E('circle',{cx:-10,cy:-3,r:4.6,fill:'#0b1f44',stroke:'#8fe3ff','stroke-width':2},g);E('circle',{cx:-18,cy:6,r:2.8,fill:'#0b1f44',stroke:'#8fe3ff','stroke-width':1.8},g);
    if(kind==='think'){ g.note=note(g,'#f5b82e'); g.note.setAttribute('transform','translate(2,-22) scale(.9)'); }
    else if(kind==='wait'){ [-14,0,14].forEach(x=>E('circle',{cx:x+2,cy:-26,r:4,fill:'#8fa9c7'},g)); }
    else if(kind==='silent'){ E('rect',{x:-12,y:-31,width:28,height:11,rx:5,fill:'none',stroke:'#c5d5ea','stroke-width':2.4},g); E('path',{d:'M-17,-17 L22,-38',stroke:'#ff6b6b','stroke-width':3.4,'stroke-linecap':'round'},g); }
    return g;
  }
  function check(parent){const g=E('g',{},parent);E('circle',{cx:0,cy:0,r:26,fill:'#0e5a3a',stroke:'#34d399','stroke-width':4},g);E('path',{d:'M-12,0 L-3,10 L14,-10',stroke:'#fff','stroke-width':6,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},g);return g;}
  function cross(parent){const g=E('g',{},parent);E('circle',{cx:0,cy:0,r:26,fill:'#5a1620',stroke:'#ff6b6b','stroke-width':4},g);E('path',{d:'M-11,-11 L11,11 M11,-11 L-11,11',stroke:'#fff','stroke-width':6,fill:'none','stroke-linecap':'round'},g);return g;}
  function icoMic(parent,sc){const g=E('g',{transform:`scale(${sc||1})`},parent);E('rect',{x:-9,y:-22,width:18,height:30,rx:9,fill:'none',stroke:'#8fe3ff','stroke-width':3},g);E('path',{d:'M-16,-4 Q-16,16 0,16 Q16,16 16,-4 M0,16 V26 M-8,26 H8',fill:'none',stroke:'#8fe3ff','stroke-width':3,'stroke-linecap':'round'},g);return g;}

  S.init=function(el){
    svg=el;
    const defs=E('defs',{},svg);
    defs.innerHTML=`<filter id="glow" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="glowS" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#f5b82e"/><stop offset="1" stop-color="#b9801a"/></linearGradient>
    <radialGradient id="bgG" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="#0c2250"/><stop offset=".6" stop-color="#071634"/><stop offset="1" stop-color="#030a1a"/></radialGradient>
    <radialGradient id="vig" cx="50%" cy="45%" r="78%"><stop offset=".6" stop-color="#02060f" stop-opacity="0"/><stop offset="1" stop-color="#02060f" stop-opacity=".78"/></radialGradient>
    <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#38d6ff" stop-opacity="0"/><stop offset=".5" stop-color="#7fe6ff" stop-opacity=".13"/><stop offset="1" stop-color="#38d6ff" stop-opacity="0"/></linearGradient>
    <pattern id="gridS" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#38d6ff" stroke-opacity=".08" stroke-width="1"/></pattern>
    <pattern id="gridL" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#38d6ff" stroke-opacity=".17" stroke-width="1.6"/></pattern>
    <clipPath id="micClip"><rect x="910" y="232" width="100" height="168" rx="50"/></clipPath>`;
    /* background */
    gBg=E('g',{},svg);
    E('rect',{width:1920,height:1080,fill:'url(#bgG)'},gBg);E('rect',{width:1920,height:1080,fill:'url(#gridS)'},gBg);E('rect',{width:1920,height:1080,fill:'url(#gridL)'},gBg);
    S.sweepR=E('rect',{x:-600,y:0,width:520,height:1080,fill:'url(#sweep)',transform:'skewX(-18)'},gBg);
    E('rect',{width:1920,height:1080,fill:'url(#vig)'},gBg);
    S.snow=[];S.gSnow=E('g',{},gBg);
    for(let i=0;i<34;i++) S.snow.push(E('circle',{r:1.4+(i%3)*.8,fill:'#dff6ff',opacity:0},S.gSnow));
    /* stage */
    gStage=E('g',{},svg); world=E('g',{},gStage);
    gFloor=E('g',{},world);buildFloor();
    gBoard=E('g',{},world);buildBoard();
    gFigs=E('g',{},world);
    for(let l=0;l<4;l++){figs[l]=[];for(let i=0;i<10;i++){const f=makeFigure({color:TEAM_COL[l],skin:SKINS[(i*3+l)%10],hair:HAIRS[(i+l)%5],hairStyle:HSTYLE[(i+l*3)%10]});f.id=i;f.lane=l;figs[l][i]=f;gFigs.appendChild(f.g);fx[l]=fx[l]||[];fx[l][i]={};}}
    gm=makeFigure({color:'#f5b82e',suit:true,skin:SKINS[2],hair:HAIRS[0],hairStyle:'short'});gm.letter('');gFigs.appendChild(gm.g);
    gFx=E('g',{},world);buildFx();
    gHud=E('g',{},svg);buildHud();
    gTitle=E('g',{},svg);buildTitle();
    gFinal=E('g',{},svg);buildFinal();
    S.order='';S.all=[];
    for(let l=0;l<4;l++)for(let i=0;i<10;i++)S.all.push(figs[l][i]);
    S.all.push(gm);
    S.mode='bg';S.setMode('bg');
  };

  /* ---- floor ---- */
  function buildFloor(){
    const g=gFloor,L=S.floor={};
    L.zone=E('path',{d:`M${arcPt(GEO.ZONE,-78)[0]},${arcPt(GEO.ZONE,-78)[1]} A${GEO.ZONE},${GEO.ZONE} 0 0 0 ${arcPt(GEO.ZONE,78)[0]},${arcPt(GEO.ZONE,78)[1]} L${O[0]},${O[1]} Z`,fill:'rgba(245,184,46,.09)'},g);
    L.zoneArc=E('path',{d:arcPath(GEO.ZONE,-78,78),fill:'none',stroke:'#f5b82e','stroke-width':3.5,'stroke-dasharray':'14 9'},g);
    L.zoneLbl=txt(g,O[0],O[1]+GEO.ZONE-14,'ANSWER ZONE',20,'#f5b82e',{'letter-spacing':5});
    L.lanes=[];L.marks=[];L.radial=[];
    for(let l=0;l<4;l++){
      const r0=GEO.R0-30,r1=slotR(9)+34,w=30;
      const p=[lanePt(l,r0,w),lanePt(l,r1,w),lanePt(l,r1,-w),lanePt(l,r0,-w)].map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ');
      L.lanes[l]=E('polygon',{points:p,fill:'rgba(56,214,255,.045)',stroke:'rgba(56,214,255,.3)','stroke-width':1.8,'stroke-dasharray':'8 8'},g);
      const a=lanePt(l,GEO.R0-30,32),b=lanePt(l,GEO.R0-30,-32);
      L.marks[l]=E('path',{d:`M${a[0]},${a[1]} L${b[0]},${b[1]}`,stroke:'#f5b82e','stroke-width':5,'stroke-linecap':'round'},g);
      const s=lanePt(l,GEO.ZONE+14,0),e=lanePt(l,GEO.R0-34,0);
      L.radial[l]=E('path',{d:`M${s[0]},${s[1]} L${e[0]},${e[1]}`,stroke:'#8fe3ff','stroke-width':2,'stroke-dasharray':'3 7',fill:'none'},g);
    }
    L.eq=E('path',{d:arcPath(GEO.R0-26,-64,64),fill:'none',stroke:'#f5b82e','stroke-width':2,'stroke-dasharray':'3 8',opacity:.8},g);
    L.eqT=txt(g,O[0],O[1]+GEO.R0-26-16,'EQUAL DISTANCE',15,'#f5b82e',{'letter-spacing':3,opacity:.9});
    /* team chips beside the starting marks */
    L.chips=[];
    for(let l=0;l<4;l++){
      const c=lanePt(l,slotR(9)+62,0),gg=E('g',{transform:`translate(${c[0].toFixed(1)},${c[1].toFixed(1)})`},g);
      E('rect',{x:-96,y:-20,width:192,height:40,rx:10,fill:'#06142e',stroke:TEAM_COL[l],'stroke-width':3},gg);
      symbol(gg,TEAM_SYM[l],-72,0,11,TEAM_COL[l]);
      gg.t=txt(gg,12,8,'GROUP',22,'#fff',{'letter-spacing':1});
      L.chips[l]=gg;
    }
    /* game master label */
    L.gmL=E('g',{transform:`translate(${O[0]+64},${O[1]-12})`},g);
    E('rect',{x:-4,y:-18,width:182,height:36,rx:8,fill:'#06142e',stroke:'#f5b82e','stroke-width':2.5},L.gmL);txt(L.gmL,87,7,'GAME MASTER',19,'#f5b82e',{'letter-spacing':2});
    /* rotation guide paths */
    L.paths=[];
    for(let l=0;l<4;l++){
      const pts=[lanePt(l,GEO.R0,0),lanePt(l,GEO.R0,GEO.W),lanePt(l,GEO.R0+4*GEO.S,GEO.W),lanePt(l,GEO.R0+9*GEO.S,GEO.W),lanePt(l,GEO.R0+9*GEO.S,0)];
      L.paths[l]=E('path',{d:`M${pts[0]} L${pts[1]} L${pts[3]} L${pts[4]}`,fill:'none',stroke:TEAM_COL[l],'stroke-width':3.5,'stroke-dasharray':'10 9','stroke-linecap':'round',opacity:0,'marker-end':''},g);
      const e=pts[4],pr=pts[3],a=Math.atan2(e[1]-pr[1],e[0]-pr[0]);
      L.paths[l].head=E('path',{d:'M0,0 L-16,-9 L-16,9 Z',fill:TEAM_COL[l],opacity:0,transform:`translate(${e[0]},${e[1]}) rotate(${a*180/Math.PI})`},g);
    }
  }
  function symbol(parent,kind,x,y,r,fill){
    const g=E('g',{transform:`translate(${x},${y})`},parent);
    if(kind==='circle')E('circle',{r,fill},g);
    else if(kind==='triangle')E('path',{d:`M0,${-r*1.1} L${r*1.05},${r*.85} L${-r*1.05},${r*.85} Z`,fill},g);
    else if(kind==='square')E('rect',{x:-r*.9,y:-r*.9,width:r*1.8,height:r*1.8,rx:2,fill},g);
    else E('path',{d:`M0,${-r*1.15} L${r*1.1},0 L0,${r*1.15} L${-r*1.1},0 Z`,fill},g);
    return g;
  }
  S.symbol=symbol;

  function buildBoard(){
    const g=gBoard,B=S.board={};
    B.g=E('g',{transform:'translate(960,84)'},g);
    E('rect',{x:-290,y:-50,width:580,height:100,rx:16,fill:'#04102a',stroke:'#38d6ff','stroke-width':4},B.g);
    E('rect',{x:-280,y:-41,width:560,height:82,rx:10,fill:'none',stroke:'#38d6ff','stroke-opacity':.35,'stroke-width':1.5},B.g);
    B.w=txt(B.g,0,27,EMPTY(),78,'#fff',{'letter-spacing':8});
    B.u=E('rect',{x:-130,y:38,width:260,height:6,rx:3,fill:'#f5b82e',opacity:0},B.g);
    B.tag=E('g',{transform:'translate(960,18)'},g);
    E('rect',{x:-150,y:-13,width:300,height:26,rx:13,fill:'#06142e',stroke:'#8fe3ff','stroke-width':2},B.tag);txt(B.tag,0,5,'SAMPLE WORD · NOT SCORED',14,'#8fe3ff',{'letter-spacing':2});
  }
  function EMPTY(){return DEMO_WORD;}

  function buildFx(){
    const g=gFx,X=S.fx={};
    X.think=[0,1,2,3].map(()=>bubble(g,'think'));
    X.wait=[0,1,2,3,4,5,6,7].map(()=>bubble(g,'wait'));
    X.silent=[0,1,2,3,4,5,6,7].map(()=>bubble(g,'silent'));
    X.ord=[['1ST','#f5b82e'],['2ND','#8fe3ff'],['3RD','#8fe3ff']].map(([t,c])=>pill(g,64,32,'#06142e',c,t,c,20));
    X.check=check(g);X.cross=[cross(g),cross(g)];
    X.wave=E('g',{},g);X.waves=[0,1,2].map(i=>E('path',{d:`M0,${-12-i*7} A${14+i*9},${14+i*9} 0 0 1 0,${12+i*7}`,fill:'none',stroke:'#f5b82e','stroke-width':3.4,'stroke-linecap':'round'},X.wave));
    X.notes=[0,1,2].map(i=>note(g,i%2?'#8fe3ff':'#f5b82e'));
    X.tags=[['SANG · CORRECT','#34d399'],['SANG · WRONG','#ff8a8a'],['RAN · NO TURN','#f5b82e'],['STAYED','#8fe3ff']].map(([t,c])=>pill(g,196,32,'#06142e',c,t,c,16));
    X.nxt=[0,1,2,3].map(()=>pill(g,70,28,'#f5b82e','#fff3c9','NEXT','#04122a',17));
    X.shush=null;
  }

  /* ---- HUD: key text, demo scoreboard, icons, banners ---- */
  function buildHud(){
    const g=gHud,H=S.hud={};
    H.kt=[];for(let i=0;i<9;i++)H.kt[i]=E('text',{x:46,y:0,'font-size':52,'font-weight':900,'font-family':font,fill:'#fff','letter-spacing':1.5,opacity:0},g);
    H.ktBar=E('rect',{x:28,y:56,width:6,height:0,fill:'#f5b82e',rx:3},g);
    H.sb=E('g',{transform:'translate(1486,742)',opacity:0},g);
    E('rect',{x:0,y:0,width:404,height:262,rx:14,fill:'#050f26','fill-opacity':.94,stroke:'#38d6ff','stroke-width':2.5},H.sb);
    txt(H.sb,202,30,'SCOREBOARD · DEMO',17,'#8fe3ff',{'letter-spacing':3});
    H.rows=[];
    for(let l=0;l<4;l++){
      const r=E('g',{transform:`translate(0,${l*51+44})`},H.sb);
      symbol(r,TEAM_SYM[l],24,18,10,TEAM_COL[l]);
      r.n=txt(r,44,26,'GROUP',20,'#fff',{'text-anchor':'start','letter-spacing':1});
      r.c=txt(r,388,28,'0',28,TEAM_COL[l],{'text-anchor':'end'});
      r.segs=[];for(let k=0;k<10;k++)r.segs.push(E('rect',{x:176+k*17.2,y:8,width:14.5,height:20,rx:3,fill:'#0f2447',stroke:'#2a4a7a','stroke-width':1.2},r));
      H.rows[l]=r;
    }
    H.plus=txt(g,0,0,'+1',66,'#f5b82e',{opacity:0,filter:'url(#glowS)'});
    H.icoRep=E('g',{transform:'translate(250,846)',opacity:0},g);
    E('circle',{r:78,fill:'#06142e',stroke:'#8fe3ff','stroke-width':4},H.icoRep);
    note(H.icoRep,'#f5b82e',2).setAttribute('transform','translate(-14,18) scale(2.4)');
    E('path',{d:'M-46,-28 A56,56 0 0 1 40,-40 M40,-40 l-14,-3 m14,3 l4,15',fill:'none',stroke:'#8fe3ff','stroke-width':5,'stroke-linecap':'round'},H.icoRep);
    E('path',{d:'M-62,62 L62,-62',stroke:'#ff6b6b','stroke-width':10,'stroke-linecap':'round'},H.icoRep);
    H.icoRepT=txt(H.icoRep,0,124,'NO REPEATS',30,'#fff',{'letter-spacing':2});
    H.icoPush=E('g',{transform:'translate(1690,846)',opacity:0},g);
    E('circle',{r:78,fill:'#06142e',stroke:'#8fe3ff','stroke-width':4,cy:0},H.icoPush);
    H.pushA=makeFigure({color:TEAM_COL[0],skin:SKINS[1],hair:HAIRS[1]});H.pushB=makeFigure({color:TEAM_COL[2],skin:SKINS[4],hair:HAIRS[2],hairStyle:'long'});
    H.pushA.letter('');H.pushB.letter('');
    H.icoPush.appendChild(H.pushA.g);H.icoPush.appendChild(H.pushB.g);
    E('path',{d:'M-62,62 L62,-62',stroke:'#ff6b6b','stroke-width':10,'stroke-linecap':'round'},H.icoPush);
    H.icoPushT=txt(H.icoPush,0,124,'NO PUSHING',30,'#fff',{'letter-spacing':2});
    H.laneOk=E('g',{opacity:0},g);
    H.rot=E('g',{transform:'translate(960,540)',opacity:0},g);
    E('rect',{x:-560,y:-120,width:1120,height:240,rx:28,fill:'#050f26','fill-opacity':.94,stroke:'#f5b82e','stroke-width':6},H.rot);
    H.rotA=E('path',{d:'M-470,-24 A56,56 0 1 1 -440,44 M-440,44 l4,-26 m-4,26 l-24,-10',fill:'none',stroke:'#8fe3ff','stroke-width':9,'stroke-linecap':'round'},H.rot);
    txt(H.rot,70,34,'ROTATE PLAYERS!',104,'url(#gold)',{'letter-spacing':3});
    H.confetti=[];H.cG=E('g',{},g);for(let i=0;i<44;i++)H.confetti.push(E(i%3?'circle':'rect',i%3?{r:5}:{width:10,height:10,x:-5,y:-5},H.cG));
    H.burst=E('circle',{r:10,fill:'none',stroke:'#f5b82e','stroke-width':6,opacity:0},g);
    H.fadeR=E('rect',{width:1920,height:1080,fill:'#030a1a',opacity:0},g);
  }

  /* ---- title lockup and final tagline ---- */
  function buildTitle(){
    const g=gTitle,T=S.title={};
    T.mic=E('g',{filter:'url(#glowS)'},g);
    const st={fill:'none',stroke:'#8fe3ff','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1};
    T.p=[E('rect',Object.assign({x:910,y:232,width:100,height:168,rx:50},st),T.mic),
      E('path',Object.assign({d:'M872,330 Q872,452 960,452 Q1048,452 1048,330'},st),T.mic),
      E('path',Object.assign({d:'M960,452 V508 M912,508 H1008'},st),T.mic)];
    T.grille=E('g',{'clip-path':'url(#micClip)'},T.mic);[268,296,324,352,380].forEach(y=>E('path',{d:`M900,${y} H1020`,stroke:'#38d6ff','stroke-width':3,opacity:.65},T.grille));
    T.wave=E('path',{fill:'none',stroke:'#f5b82e','stroke-width':4,'stroke-linecap':'round',opacity:0},g);
    T.star=E('path',{d:'M0,-26 Q3,-3 26,0 Q3,3 0,26 Q-3,3 -26,0 Q-3,-3 0,-26Z',fill:'#ffe9a8',transform:'translate(1062,226)',filter:'url(#glowS)',opacity:0},g);
    T.t1=txt(g,960,700,EV.title,212,'url(#gold)',{'letter-spacing':6,stroke:'#6a4300','stroke-width':3,'paint-order':'stroke',filter:'url(#glow)',opacity:0});
    T.t2=txt(g,960,792,EV.sub,82,'#8fe3ff',{'letter-spacing':16,opacity:0});
    T.rule=E('rect',{x:660,y:826,width:600,height:4,rx:2,fill:'#f5b82e',opacity:0},g);
    T.t3=txt(g,960,884,EV.theme,40,'#dff3ff',{'letter-spacing':11,opacity:0});
    T.t4=txt(g,960,934,EV.dateLong,28,'#8fb4d6',{'letter-spacing':5,opacity:0});
  }
  function buildFinal(){
    const g=gFinal,F=S.final={};
    F.top=txt(g,960,96,EV.title+'  '+EV.sub,40,'#8fe3ff',{'letter-spacing':8,opacity:0});
    F.w=['THINK.','RUN.','SING!'].map((w,i)=>txt(g,[580,1004,1384][i],560,w,120,['#8fe3ff','#f5b82e','#ffffff'][i],{opacity:0,'letter-spacing':2,filter:'url(#glowS)'}));
    F.mic=E('g',{transform:'translate(1384,350)',opacity:0},g);icoMic(F.mic,2);
    F.wave=E('path',{fill:'none',stroke:'#f5b82e','stroke-width':5,'stroke-linecap':'round',opacity:0},g);
    F.go=txt(g,960,780,'LET THE CHALLENGE BEGIN!',64,'#fff',{opacity:0,'letter-spacing':6});
    F.theme=txt(g,960,990,EV.theme,28,'#8fb4d6',{'letter-spacing':10,opacity:0});
  }

  /* ---- mode handling ---- */
  S.setMode=function(m){
    S.mode=m;
    vis(gStage,m==='intro'||m==='rotate');vis(gHud,m==='intro'||m==='rotate');
    vis(gTitle,m==='title'||m==='intro');vis(gFinal,m==='intro');
    vis(gBoard,m==='intro');
  };
  S.setNames=function(n){S.names=n.map((s,i)=>String(s||('GROUP '+(i+1))).toUpperCase());
    S.floor.chips.forEach((c,i)=>{const n=S.names[i];T(c.t,fitName(n,15));A(c.t,'font-size',n.length<=8?22:n.length<=10?19:n.length<=12?16:14);});
    S.hud.rows.forEach((r,i)=>{const n=S.names[i];T(r.n,fitName(n,16));A(r.n,'font-size',n.length<=8?20:n.length<=10?17:n.length<=13?14:12);});};
  function fitName(s,n){return s.length>n?s.slice(0,n-1)+'…':s;}

  /* ---- background animation ---- */
  S.bgFrame=function(now,calm){
    const k=(now/1000)%14; if(!RM) A(S.sweepR,'x',-600+k/14*3000); else A(S.sweepR,'x',-900);
    const on=!RM&&(S.mode==='title'||S.mode==='intro'||S.mode==='bg');
    S.snow.forEach((c,i)=>{ if(!on||(calm&&i>12)){A(c,'opacity',0);return;} const sp=14+(i%5)*5,x=((i*197)%1920)+Math.sin(now/2200+i)*24,y=((i*83)+now/1000*sp)%1100-10; c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));A(c,'opacity',(.16+(i%4)*.09).toFixed(2));});
  };

  S.titleFrame=function(now,lt,full){
    const T=S.title; // lt: seconds since title start; full => final state
    const e=(a,b)=>full?1:tw(lt,a,b,easeOut);
    T.p.forEach((p,i)=>A(p,'stroke-dashoffset',(1-e(.05+i*.35,.8+i*.35)).toFixed(3)));
    A(T.grille,'opacity',e(.9,1.3));
    const wv=e(.4,1.2);
    let d='';const N=90;
    for(let i=0;i<=N;i++){const x=300+(1320*i/N),u=(i/N-.5)*2,env=Math.exp(-u*u*3.2),y=350+Math.sin(i*.55+now/260)*58*env*wv*(RM?.25:1);d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}
    A(T.wave,'d',d);A(T.wave,'opacity',(wv*.85).toFixed(2));
    A(T.star,'opacity',(e(1.6,2)*(RM?1:.75+.25*Math.sin(now/300))).toFixed(2));
    const a1=e(1.0,1.5);A(T.t1,'opacity',a1.toFixed(2));A(T.t1,'transform',`translate(0,${((1-a1)*26).toFixed(1)})`);
    const a2=e(1.5,2.0);A(T.t2,'opacity',a2.toFixed(2));A(T.t2,'transform',`translate(0,${((1-a2)*20).toFixed(1)})`);
    A(T.rule,'opacity',e(1.9,2.3).toFixed(2));
    A(T.t3,'opacity',e(2.1,2.6).toFixed(2));A(T.t4,'opacity',e(2.4,2.9).toFixed(2));
  };
  S.hideAllOverlays=function(){};
  S.fig=(l,i)=>figs[l][i];

  /* ---- frame composition ---- */
  function reset(){
    for(let l=0;l<4;l++)for(let i=0;i<10;i++){const f=fx[l][i];const p=slotPt(l,i);f.x=p[0];f.y=p[1];f.op=1;f.pose=null;f.ring=0;f.lab=null;f.sc=1;f.dim=0;}
  }
  function commit(ph,cam){
    let sig='';const arr=[];
    for(let l=0;l<4;l++)for(let i=0;i<10;i++){
      const f=fx[l][i],fg=figs[l][i];
      fg.set(f.x,f.y,GEO.FS*f.sc,clamp(f.op*(1-.5*f.dim),0,1));
      fg.pose(f.pose||Pose.stand());fg.ring(f.ring);fg.letter(f.lab);
      arr.push([f.y,fg]);
    }
    arr.push([GEO.O[1]+14,gm]);
    arr.sort((a,b)=>a[0]-b[0]);
    for(let i=0;i<arr.length;i++)sig+=(arr[i][1].lane==null?'g':arr[i][1].lane+'.'+arr[i][1].id)+',';
    if(sig!==S.order){S.order=sig;arr.forEach(a=>gFigs.appendChild(a[1].g));}
  }
  function placeAbove(g,p,dy,sc,op,xoff){A(g,'transform',`translate(${(p[0]+(xoff||0)).toFixed(1)},${(p[1]-dy).toFixed(1)}) scale(${sc.toFixed(3)})`);A(g,'opacity',clamp(op).toFixed(2));}

  const KT=[
    null,
    [{t:.4,l:['4 GROUPS'],c:'#8fe3ff'},{t:1.2,l:['10 PLAYERS','EACH'],c:'#f5b82e'},{t:3.1,l:['SINGLE FILE'],c:'#fff',s:34}],
    [{t:.9,l:['FRONT','PLAYERS','ONLY'],c:'#f5b82e'}],
    [{t:1.3,l:['ONE WORD'],c:'#8fe3ff'},{t:2.5,l:['THINK OF','A SONG'],c:'#f5b82e'}],
    [{t:1.2,l:['RUN TO THE','GAME','MASTER'],c:'#f5b82e'}],
    [{t:3.3,l:['SING THE','REQUIRED','WORD'],c:'#f5b82e'}],
    [{t:.4,l:['CORRECT','ANSWER'],c:'#34d399'},{t:1.2,l:['= +1 POINT'],c:'#f5b82e'}],
    [{t:1.3,l:['WRONG SONG','= NO POINT'],c:'#ff8a8a'},{t:2.4,l:['ANOTHER','ACTIVE','PLAYER','MAY TRY'],c:'#f5b82e'}],
    [{t:1.5,l:['ALL FOUR','FRONT','PLAYERS'],c:'#f5b82e'},{t:3.0,l:['MOVE TO','THE BACK'],c:'#8fe3ff'}],
    [{t:.5,l:['NEW FRONT','PLAYERS'],c:'#f5b82e'},{t:2.5,l:['NO','COACHING'],c:'#8fe3ff'}],
    [{t:1.7,l:['NO REPEATED','SONGS'],c:'#f5b82e'},{t:5.8,l:['NO','PUSHING'],c:'#f5b82e'}],
    [{t:.4,l:['FIRST TO','10 POINTS','WINS!'],c:'#f5b82e'}],
    null
  ];
  function drawKeyText(t,S0,beat){
    const H=S.hud;let y=100,n=0;const items=KT[beat]||[];let any=false;
    items.forEach(it=>{
      const a=tw(t,S0[BEATS[beat].c]+it.t,S0[BEATS[beat].c]+it.t+.35,easeOut); if(a<=0) return; any=true;
      const sz=it.s||54;
      it.l.forEach(line=>{ if(n>=H.kt.length) return; const el=H.kt[n++]; T(el,line);A(el,'font-size',sz);A(el,'fill',it.c);A(el,'y',y);A(el,'opacity',a.toFixed(2));A(el,'transform',`translate(${((1-a)*-26).toFixed(1)},0)`); y+=sz*1.12; });
      y+=18;
    });
    for(;n<H.kt.length;n++)A(H.kt[n],'opacity',0);
    A(H.ktBar,'opacity',any?1:0);A(H.ktBar,'height',Math.max(0,y-100-18+8).toFixed(0)); A(H.ktBar,'y',100-48);
  }
  function setDemoScore(sc,t,tw0){
    const H=S.hud;
    H.rows.forEach((r,l)=>{ const v=sc[l]; T(r.c,String(Math.floor(v)));
      r.segs.forEach((s,k)=>{const on=k<Math.floor(v+1e-6);A(s,'fill',on?TEAM_COL[l]:'#0f2447');A(s,'stroke',on?'#fff':'#2a4a7a');});});
  }

  /* ===== INTRO FRAME ===== */
  S.introFrame=function(t,S0,now){
    reset();const U=(i,o)=>S0[i]+o;const X=S.fx,H=S.hud,B=S.board,F=S.floor,TT=S.title,FN=S.final;A(X.cross[1],'opacity',0);
    const ph=t*6.2;
    /* title in/out */
    S.titleFrame(now,t-(S0[0]-1.4),false);
    const titleOut=tw(t,U(1,-.8),U(1,.15),easeIO);
    const showTitle=t<U(1,.3);vis(gTitle,showTitle);
    A(gTitle,'opacity',(1-titleOut).toFixed(2));A(gTitle,'transform',`translate(960,540) scale(${(1+titleOut*.12).toFixed(3)}) translate(-960,-540)`);
    const stage=tw(t,U(1,-.3),U(1,.6),easeOut);A(gStage,'opacity',stage.toFixed(2));
    const hudOn=t>=U(1,-.3);vis(gHud,hudOn);
    /* camera (beat F/G zoom) */
    const zin=tw(t,U(5,.1),U(5,1.2),easeIO),zout=tw(t,U(6,1.3),U(6,2.5),easeIO),K=1+1.2*(zin-zout);
    const camOn=K>1.001;
    A(world,'transform',camOn?`translate(960,545) scale(${K.toFixed(3)}) translate(-945,-225)`:'');
    /* floor + gm + board */
    const fl=tw(t,U(1,.1),U(1,1.0),easeOut);
    vis(gFloor,fl>0);A(gFloor,'opacity',fl.toFixed(2));
    F.chips.forEach((c,l)=>{const a=tw(t,U(1,.4+l*.18),U(1,.8+l*.18),easeOut);A(c,'opacity',a.toFixed(2));});
    const mk=tw(t,U(1,3.0),U(1,3.8),easeOut); F.marks.forEach(m=>A(m,'opacity',(.25+.75*mk).toFixed(2)));
    A(F.eq,'opacity',(mk*.8).toFixed(2));A(F.eqT,'opacity',(tw(t,U(1,3.3),U(1,3.9))*(1-tw(t,U(2,0),U(2,.8)))).toFixed(2));
    F.radial.forEach(r=>A(r,'opacity',(tw(t,U(1,3.4),U(1,4.0))*(1-tw(t,U(2,.4),U(2,1.2)))).toFixed(2)));
    A(F.zone,'opacity',fl.toFixed(2));
    A(F.zoneLbl,'opacity',((1-tw(t,U(4,0),U(4,.4)))*(1-zin)).toFixed(2));A(F.gmL,'opacity',(fl*(1-zin)).toFixed(2));
    const bOn=tw(t,U(3,1.0),U(3,1.8),easeBack)*(1-tw(t,U(11,.0),U(11,.6)));
    A(gBoard,'opacity',bOn>0?clamp(bOn).toFixed(2):0);vis(gBoard,bOn>0);
    A(B.g,'transform',`translate(960,84) scale(${Math.max(.01,bOn).toFixed(3)})`);
    T(B.w,DEMO_WORD);A(B.tag,'opacity',tw(t,U(3,1.6),U(3,2.2)).toFixed(2));
    const hl=tw(t,U(5,4.44),U(5,4.9))*(1-tw(t,U(6,0),U(6,.8)));
    A(B.u,'opacity',hl.toFixed(2));A(B.w,'fill',hl>0?'#ffe9a8':'#fff');
    /* rotation values */
    const rotU=tw(t,U(8,3.0),U(8,6.0),easeIO),stepP=tw(t,U(9,.7),U(9,1.6),easeIO);
    /* formation entering (beat B) */
    const dimOthers=tw(t,U(2,.2),U(2,.9))*(1-tw(t,U(11,.0),U(11,.8)));
    /* arrival progress per lane (beats E & H) */
    const zE=[tw(t,U(4,1.45),U(4,2.75),easeIO),tw(t,U(4,1.35),U(4,2.35),easeIO),tw(t,U(4,1.55),U(4,3.0),easeIO),0];
    const hBack=tw(t,U(7,0),U(7,.75),easeIO);
    const zH=[tw(t,U(7,1.25),U(7,2.15),easeIO),tw(t,U(7,1.1),U(7,1.9),easeIO),0,0];
    const lane=[0,1,2,3];
    const inH=t>=U(7,0),preI=t<U(8,-.01);
    const frontId=rotU>0||t>=U(8,3.0)?1:0;
    /* per-lane state */
    for(const l of lane){
      for(let i=0;i<10;i++){
        const f=fx[l][i];let p;
        if(t>=U(8,0)&&t<U(8,3.0)||rotU>0||t>=U(8,3.0)) p=rotPos(l,i,rotU,stepP);
        else p=slotPt(l,i);
        f.x=p[0];f.y=p[1];f.lab=String.fromCharCode(65+i);
        /* entering */
        if(t<U(1,3.4)){
          const e=tw(t,U(1,1.2+i*.07+l*.03),U(1,2.7+i*.07+l*.03),easeOut);
          const q=lanePt(l,slotR(i)+560,0);f.x=lerp(q[0],f.x,e);f.y=lerp(q[1],f.y,e);f.op=clamp(e*1.6);
          f.pose=(e>0&&e<1)?Pose.walk(ph*1.1+i+l):Pose.stand();
        }
        if(t<U(1,1.1)){f.op=0;}
        /* idle */
        f.pose=f.pose||Pose.wait(ph+i*.7+l);
      }
      /* front figure (id 0 before rotation, id 1 after) */
      const fid=frontId,ff=fx[l][fid];const isRotating=t>=U(8,3.0)&&t<U(8,6.0);
      const frontHl=tw(t,U(2,.2),U(2,.8));
      for(let i=0;i<10;i++){const f=fx[l][i];
        const isFront=(i===0&&!(rotU>0))||(i===1&&rotU>0);
        const isLeaver=(i===0&&rotU>0);
        f.dim=(isFront||isLeaver&&isRotating)?0:dimOthers;
        if(isFront) f.ring=frontHl*(.75+.25*Math.sin(ph*.5+l));
      }
      /* thinking (D) */
      const thinkOn=tw(t,U(3,2.4),U(3,2.9))*(1-tw(t,U(4,1.3),U(4,1.5)));
      const f0=fx[l][0];
      if(thinkOn>0&&(t<U(7,0))){f0.pose=Pose.think(ph);}
      /* E: run + F/G arrival + H branch */
      let z=zE[l];
      if(t>=U(4,0)&&t<U(7,0)){
        const p=lanePt(l,lerp(GEO.R0,GEO.ARR,z),0);f0.x=p[0];f0.y=p[1];
        if(z>0&&z<1) f0.pose=Pose.run(ph*1.6+l);
        else if(z>=1) f0.pose=Pose.stand();
        if(z>0) f0.dim=0;
      }
      if(t>=U(7,0)&&t<U(8,0)){
        let zz=zE[l]*(1-hBack)+zH[l]*(hBack>=1?1:0);
        if(hBack>=1) zz=zH[l]; else zz=zE[l]*(1-hBack);
        const p=lanePt(l,lerp(GEO.R0,GEO.ARR,zz),0);f0.x=p[0];f0.y=p[1];
        if(hBack<1&&hBack>0) f0.pose=Pose.walk(ph*1.4);
        else if(zz>0&&zz<1) f0.pose=Pose.run(ph*1.6+l);
        else f0.pose=Pose.stand();
        f0.dim=(zz>0)?0:f0.dim;
        if(hBack>=1&&zz===0) f0.pose=Pose.think(ph);
      }
    }
    /* thought bubbles over the 4 fronts (D) */
    for(let l=0;l<4;l++){
      const a=tw(t,U(3,2.4),U(3,2.9),easeBack)*(1-tw(t,U(4,1.3),U(4,1.6)));
      const p=slotPt(l,0);placeAbove(X.think[l],[fx[l][0].x,fx[l][0].y],90,.9*Math.max(a,.01),a,0);
      const bob=RM?0:Math.sin(ph*.5+l)*3;A(X.think[l].note,'transform',`translate(2,${(-22+bob).toFixed(1)}) scale(.9)`);
      /* lane 3 keeps thinking during E/H */
    }
    if(t>=U(4,1.5)&&t<U(8,0)){ // lane 3 does not run: keep a small bubble
      const a=tw(t,U(4,1.5),U(4,2.0))*(1-tw(t,U(8,-.4),U(8,0)));placeAbove(X.think[3],[fx[3][0].x,fx[3][0].y],90,.9*Math.max(a,.01),a,0);
    }
    /* waiting indicators (C) and silent (J) */
    const wOn=tw(t,U(2,1.3),U(2,2.0),easeBack)*(1-tw(t,U(3,.0),U(3,.5)));
    const sOn=tw(t,U(9,2.9),U(9,3.5),easeBack)*(1-tw(t,U(10,5.2),U(10,5.8)));
    for(let l=0;l<4;l++){
      [0,1].forEach(j=>{
        const id=(rotU>0?2:1)+j,f=fx[l][id];const k=l*2+j;
        placeAbove(X.wait[k],[f.x,f.y],82,.74*Math.max(wOn,.01),wOn*(j?0:1),0);
        placeAbove(X.silent[k],[f.x,f.y],82,.74*Math.max(sOn,.01),sOn,0);
        if(sOn>.5&&j===0&&t>=U(9,3.0)) f.pose=Pose.shh();
      });
    }
    /* mic / GM */
    const gp=GEO.O;A(gm.g,'display','inline');
    const gmA=tw(t,U(1,.2),U(1,1.0),easeOut);gm.set(gp[0],gp[1]+14,1.5,gmA);
    gm.pose(Pose.stand());gm.ring(0);
    /* F: singer = lane 1 */
    const sing=tw(t,U(5,3.3),U(5,3.5));
    const micGive=tw(t,U(5,1.4),U(5,2.2));
    const s1=fx[1][0];
    if(t>=U(5,0)&&t<U(7,0)){
      const singing=t>=U(5,3.3)&&t<U(6,.45);
      const afterWin=t>=U(6,.45);
      if(t>=U(5,1.6)) s1.pose=singing?Pose.sing(t*1.9):afterWin?Pose.cheer(t):Pose.micup();
      if(afterWin) s1.pose=Pose.cheer(t*1.3);
      gm.pose(micGive>0&&micGive<1||t<U(5,1.8)?Pose.micup():Pose.stand());
    }
    /* sound waves + notes */
    const singOn=(t>=U(5,3.3)&&t<U(6,.5))?1:0,sOnH=(t>=U(7,2.55)&&t<U(8,0))?1:0;
    const wv=X.wave,wp=t>=U(7,0)?[fx[0][0].x,fx[0][0].y]:[s1.x,s1.y];
    const showW=singOn||sOnH;A(wv,'opacity',showW?1:0);
    if(showW){A(wv,'transform',`translate(${(wp[0]+16).toFixed(1)},${(wp[1]-52*GEO.FS).toFixed(1)}) scale(${GEO.FS})`);
      X.waves.forEach((w,i)=>A(w,'opacity',(RM?.8:(.25+.75*Math.max(0,Math.sin(now/180-i*.9)))).toFixed(2)));}
    X.notes.forEach((n,i)=>{ if(!showW){A(n,'opacity',0);return;}
      const k=RM?(.3+i*.25):((now/1400+i*.33)%1);
      A(n,'transform',`translate(${(wp[0]+34+i*18+Math.sin(k*6+i)*8).toFixed(1)},${(wp[1]-60-k*80).toFixed(1)}) scale(.9)`);A(n,'opacity',(1-k).toFixed(2));});
    /* arrival ordinals (E) */
    const ordOn=tw(t,U(4,3.0),U(4,3.5),easeBack)*(1-tw(t,U(5,.3),U(5,.9)));
    [[1,0],[0,1],[2,2]].forEach(([l,o])=>placeAbove(X.ord[o],[fx[l][0].x,fx[l][0].y],78,Math.max(ordOn,.01),ordOn,0));
    /* check / cross */
    const ck=tw(t,U(6,.45),U(6,.9),easeBack)*(1-tw(t,U(6,2.8),U(7,0)));
    placeAbove(X.check,[s1.x,s1.y],96,1*Math.max(ck,.01),ck,0);
    const cx1=tw(t,U(7,2.75),U(7,3.1),easeBack)*(1-tw(t,U(8,-.3),U(8,0)));
    placeAbove(X.cross[0],[fx[1][0].x,fx[1][0].y],96,Math.max(cx1,.01),cx1,0);
    /* H: first arrival steps aside, second takes the mic */
    if(t>=U(7,0)&&t<U(8,0)){
      const f1=fx[1][0],f0=fx[0][0];
      const sing1=t>=U(7,2.05)&&t<U(7,2.8);
      if(sing1) f1.pose=Pose.sing(t*1.9);
      const aside=tw(t,U(7,2.95),U(7,3.55),easeIO);
      if(aside>0){const q=lanePt(1,GEO.ARR+34,-30),p=lanePt(1,GEO.ARR,0);f1.x=lerp(p[0],q[0],aside);f1.y=lerp(p[1],q[1],aside);f1.pose=aside<1?Pose.walk(ph*1.3):Pose.sad();}
      const s0=t>=U(7,3.4);
      if(s0) f0.pose=Pose.sing(t*2.1);
      if(t>=U(7,2.9)&&t<U(7,3.4)) f0.pose=Pose.micup();
      gm.pose(t>=U(7,2.9)?Pose.micup():Pose.stand());
      const f2=fx[0][0];
    }
    /* H: question mark / NO POINT chip uses X.cross[1] near scoreboard? keep simple */
    /* I: rotation tags and highlight */
    const tagOn=tw(t,U(8,1.0),U(8,1.5),easeBack)*(1-tw(t,U(9,.0),U(9,.7)));
    for(let l=0;l<4;l++){
      const f=fx[l][0];
      placeAbove(X.tags[l],[f.x,f.y],86,Math.max(tagOn,.01),tagOn,(l<2?-0:0));
      if(t>=U(8,1.0)&&t<U(8,3.0)){fx[l][0].ring=Math.max(fx[l][0].ring,tagOn);fx[l][0].sc=1+.12*tagOn;fx[l][0].dim=0;}
      if(t>=U(8,0)&&t<U(8,1.0)){ /* reset to start marks after demo */ }
    }
    /* rotation path guides */
    const pathOn=Math.max(tw(t,U(8,2.4),U(8,3.0)),RM?tw(t,U(8,3.0),U(8,3.1)):0)*(1-tw(t,U(9,.2),U(9,1.0)));
    F.paths.forEach(p=>{A(p,'opacity',(pathOn*.9).toFixed(2));A(p.head,'opacity',(pathOn*.9).toFixed(2));});
    /* NEXT markers on new fronts (I/J) */
    const nxtOn=tw(t,U(8,6.2),U(8,6.7),easeBack)*(1-tw(t,U(9,3.0),U(9,3.6)));
    for(let l=0;l<4;l++){const f=fx[l][1];if(rotU>=1){placeAbove(X.nxt[l],[f.x,f.y],86,Math.max(nxtOn,.01),nxtOn,0);}else placeAbove(X.nxt[l],[f.x,f.y],86,.01,0,0);
      if(rotU>=1){f.ring=Math.max(f.ring,tw(t,U(8,6.0),U(8,6.5)));f.dim=0;f.sc=1+.1*tw(t,U(8,6.0),U(8,6.5))*(1-tw(t,U(9,3.0),U(9,3.6)));}
      if(rotU>0&&rotU<1){fx[l][1].ring=Math.max(fx[l][1].ring,rotU);fx[l][1].dim=0;}
      if(t>=U(9,.7)&&t<U(9,1.6)) f.pose=Pose.walk(ph*1.4);
    }
    /* "ROTATE PLAYERS!" banner at start of I */
    const bn=tw(t,U(8,.2),U(8,.6),easeBack)*(1-tw(t,U(8,1.5),U(8,1.9)));
    A(H.rot,'opacity',bn.toFixed(2));A(H.rot,'transform',`translate(960,520) scale(${(.75+.25*bn).toFixed(3)})`);
    A(H.rotA,'transform',`rotate(${RM?0:(now/6)%360} -442 6)`);
    /* back-to-marks reset between demos: handled by rotPos / zones */
    /* demo scoreboard (G..L) */
    const sbA=Math.max(tw(t,U(6,.1),U(6,.6)),0)*(1-tw(t,U(10,0),U(10,.6)))+tw(t,U(11,0),U(11,.5))*(t>=U(11,0)?1:0);
    const sbShow=(t>=U(6,.1)&&t<U(10,.6))||t>=U(11,-.2);
    let sc=[0,0,0,0];
    if(t>=U(6,1.9)) sc=[0,1,0,0];
    if(t>=U(7,0)) sc=[0,0,0,0];
    if(t>=U(11,0)){const tg=[6,10,7,8],tt=[1.0,1.9,1.4,1.6];sc=tg.map((g,l)=>Math.min(g,Math.max(0,Math.floor((t-U(11,.1))/(l===1?.17:.2)))));}
    setDemoScore(sc);
    const hasSb=sbShow;vis(H.sb,hasSb);A(H.sb,'opacity',clamp(hasSb?(t>=U(11,-.2)?tw(t,U(11,-.2),U(11,.3)):(t<U(10,0)?tw(t,U(6,.1),U(6,.6)):1-tw(t,U(10,0),U(10,.6)))):0).toFixed(2));
    /* +1 flying */
    const pk=tw(t,U(6,1.35),U(6,2.0),easeIO),pa=t>=U(6,1.35)&&t<U(6,2.3)?1:0;
    const sPos=worldPt(s1.x,s1.y-110*GEO.FS,K);
    const tx=1486+330,ty=742+44+51+18;
    A(H.plus,'x',lerp(sPos[0],tx,pk).toFixed(1));A(H.plus,'y',lerp(sPos[1],ty,pk).toFixed(1));A(H.plus,'opacity',(pa*(1-tw(t,U(6,1.9),U(6,2.3)))*(tw(t,U(6,1.35),U(6,1.55)))).toFixed(2));
    /* L: celebration */
    const celeb=tw(t,U(11,1.95),U(11,2.1));
    const cT=t-U(11,1.95);
    H.confetti.forEach((c,i)=>{
      if(cT<0||RM||cT>3.4){A(c,'opacity',0);return;}
      const a=(i*2.399)%6.283,v=140+((i*53)%190),x=1486+200+Math.cos(a)*v*cT*.9,y=742+44+51+24+Math.sin(a)*v*cT*.8+260*cT*cT*.5;
      A(c,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(i*47+cT*220).toFixed(0)})`);A(c,'fill',['#f5b82e','#8fe3ff','#fff3c9','#34d399'][i%4]);A(c,'opacity',clamp(1-cT/3.4).toFixed(2));});
    const bs=tw(t,U(11,1.95),U(11,2.7),easeOut);A(H.burst,'transform',`translate(${1486+330},${742+44+51+18})`);A(H.burst,'r',(10+bs*110).toFixed(0));A(H.burst,'opacity',(RM?0:(1-bs)*(celeb>0?1:0)*.9).toFixed(2));
    if(t>=U(11,1.95)){H.rows[1].segs.forEach(s=>{A(s,'stroke','#fff');});}
    /* K: icons */
    const icoR=tw(t,U(10,1.7),U(10,2.3),easeBack)*(1-tw(t,U(11,-.3),U(11,.3)));
    const icoP=tw(t,U(10,5.8),U(10,6.4),easeBack)*(1-tw(t,U(11,-.3),U(11,.3)));
    A(H.icoRep,'opacity',clamp(icoR).toFixed(2));A(H.icoPush,'opacity',clamp(icoP).toFixed(2));
    H.pushA.set(-26,36,1.05,1);H.pushB.set(32,36,1.05,1);
    const pu=RM?1:.5+.5*Math.sin(now/260);H.pushA.pose(Pose.push());H.pushB.pose(Pose.stumble());
    /* K: lane corridors glow */
    const laneG=tw(t,U(10,3.9),U(10,4.6))*(1-tw(t,U(11,-.3),U(11,.3)));
    F.lanes.forEach(p=>{A(p,'stroke','rgba(143,227,255,'+(.3+.55*laneG)+')');A(p,'fill','rgba(56,214,255,'+(.045+.07*laneG)+')');});
    /* key text */
    let beat=-1;for(let b=0;b<BEATS.length;b++){if(t>=S0[BEATS[b].c]-0.001) beat=b;}
    if(beat>=0&&beat<12) drawKeyText(t,S0,beat);else drawKeyText(-99,S0,0);
    /* dimming of lanes at M & final tagline */
    const fin=tw(t,U(13,-.9),U(13,-.2));
    A(gStage,'opacity',(stage*(1-fin)).toFixed(2));
    A(gHud,'opacity',(1-fin).toFixed(2));
    const mo=tw(t,U(12,0),U(12,1.2));
    A(H.fadeR,'opacity',0);
    vis(gFinal,t>=U(13,-.9));
    A(FN.top,'opacity',tw(t,U(13,-.5),U(13,.2)).toFixed(2));
    FN.w.forEach((w,i)=>{const a=tw(t,U(13,[.16,1.68,2.88][i]-.05),U(13,[.16,1.68,2.88][i]+.35),easeBack);A(w,'opacity',clamp(a).toFixed(2));A(w,'transform',`translate(${[580,1004,1384][i]},560) scale(${(.8+.2*clamp(a)).toFixed(3)}) translate(${-[580,1004,1384][i]},-560)`);});
    A(FN.mic,'opacity',tw(t,U(13,2.9),U(13,3.4)).toFixed(2));
    A(FN.go,'opacity',tw(t,U(13,4.0),U(13,4.5)).toFixed(2));A(FN.theme,'opacity',tw(t,U(13,2.0),U(13,2.8)).toFixed(2));
    let d='';const N=80,wa=tw(t,U(13,2.88),U(13,3.4));for(let i=0;i<=N;i++){const x=260+1400*i/N,u=(i/N-.5)*2,env=Math.exp(-u*u*2.6),y=700+Math.sin(i*.5+now/220)*36*env*wa*(RM?.3:1);d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}
    A(FN.wave,'d',d);A(FN.wave,'opacity',(.8*wa).toFixed(2));
    /* L/M: GM+figures finalize */
    commit(ph);
  };
  function worldPt(x,y,K){ if(K<=1.001) return [x,y]; return [960+K*(x-945),545+K*(y-225)]; }

  /* ===== ROTATE SCREEN (between rounds) ===== */
  S.rotateFrame=function(tl,pos,now){
    reset();const F=S.floor,X=S.fx,H=S.hud;
    const cyc=tl%17;
    const rotU=RM?1:tw(cyc,1.4,5.4,easeIO),stepP=RM?1:tw(cyc,5.4,6.4,easeIO);
    for(let l=0;l<4;l++){
      for(let i=0;i<10;i++){const f=fx[l][i],p=rotPos(l,i,rotU,stepP);f.x=p[0];f.y=p[1];
        const n=((pos-1+(rotU>=1?i-1:i)+20)%10)+1; f.lab=String(i===0&&rotU>=1?((pos-1+9+1)%10+1)&&((pos-1)%10+1):((pos-1+(rotU>=1?i-1:i))%10)+1);
        f.lab=String(((pos-1+i)%10)+1);
        const moving=(i===0&&rotU>0&&rotU<1)||(i>0&&rotU>.2&&rotU<.95);
        f.pose=moving?Pose.walk(now/150+i*.5+l):Pose.wait(now/160+i);
        const isFront=(i===0&&rotU<=0)||(i===1&&rotU>0);
        f.dim=(isFront||(i===0&&rotU<1))?0:.5;
        if(isFront||(i===0&&rotU<1))f.ring=.85;
      }
    }
    /* labels: use rotation numbers: before = pos at front; letters replaced by numbers */
    for(let l=0;l<4;l++)for(let i=0;i<10;i++){fx[l][i].lab=String(((pos-1+i)%10)+1);}
    F.paths.forEach(p=>{const a=RM?.9:(tw(cyc,1.0,1.6)*(1-tw(cyc,5.6,6.6)))*.9;A(p,'opacity',a.toFixed(2));A(p.head,'opacity',a.toFixed(2));});
    A(gStage,'opacity',1);A(world,'transform','');
    vis(gFloor,true);A(gFloor,'opacity',1);A(F.gmL,'opacity',1);A(F.zoneLbl,'opacity',0);A(F.eq,'opacity',.8);A(F.eqT,'opacity',0);
    F.marks.forEach(m=>A(m,'opacity',1));F.chips.forEach(c=>A(c,'opacity',1));F.radial.forEach(r=>A(r,'opacity',0));
    F.lanes.forEach(p=>{A(p,'stroke','rgba(56,214,255,.3)');A(p,'fill','rgba(56,214,255,.045)');});
    gm.set(GEO.O[0],GEO.O[1]+14,1.5,1);gm.pose(Pose.stand());gm.ring(0);
    [X.think,X.wait,X.silent,X.ord,X.tags,X.nxt].forEach(arr=>arr.forEach(g=>A(g,'opacity',0)));
    A(X.check,'opacity',0);X.cross.forEach(c=>A(c,'opacity',0));A(X.wave,'opacity',0);X.notes.forEach(n=>A(n,'opacity',0));
    commit(now/160);
  };
  S.hideOverlays=function(){
    const X=S.fx;[X.think,X.wait,X.silent,X.ord,X.tags,X.nxt].forEach(arr=>arr.forEach(g=>A(g,'opacity',0)));
    A(X.check,'opacity',0);X.cross.forEach(c=>A(c,'opacity',0));A(X.wave,'opacity',0);X.notes.forEach(n=>A(n,'opacity',0));
    S.floor.paths.forEach(p=>{A(p,'opacity',0);A(p.head,'opacity',0);});
  };
  S.resetCommon=function(){A(world,'transform','');A(gStage,'opacity',1);A(gHud,'opacity',1);A(gTitle,'opacity',1);A(gTitle,'transform','');A(gFinal,'opacity',1);};
  return S;
})();
