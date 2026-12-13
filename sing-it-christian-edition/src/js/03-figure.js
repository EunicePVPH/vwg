/* ===== VECTOR FIGURES: original articulated people (inverse-kinematics limbs) ===== */
const NS='http://www.w3.org/2000/svg';
function E(tag,attrs,parent){const e=document.createElementNS(NS,tag); if(attrs) for(const k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.appendChild(e); return e;}
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeOut=t=>1-Math.pow(1-t,3);
const easeBack=t=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
let RM=false; // reduced-motion flag (motion becomes instant jumps that still show before/after)
function setRM(v){RM=!!v;}
function tw(t,a,b,ease){ if(RM) return t>=a?1:0; const k=clamp((t-a)/Math.max(1e-6,b-a)); return ease?ease(k):k; }

function ik(sx,sy,tx,ty,l1,l2,bend){
  let dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy)||1e-3; const mx=l1+l2-.05;
  if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}
  const mn=Math.abs(l1-l2)+.4; if(d<mn){const k=mn/d;dx*=k;dy*=k;d=mn;}
  const a=Math.atan2(dy,dx),c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),th=Math.acos(c);
  return [sx+l1*Math.cos(a+bend*th),sy+l1*Math.sin(a+bend*th),sx+dx,sy+dy];
}
const SKINS=['#f3d2b3','#e6b88f','#d29c6e','#b97d52','#9a6742','#c88f63','#ecc7a0','#a8744b','#dba67a','#8a5a38'];
const HAIRS=['#17151a','#2a1b12','#111111','#3b2616','#201a1a'];
const HSTYLE=['short','long','short','bun','short','long','short','short','bun','long'];

const REST={hl:[-14,-25],hr:[14,-25],fl:[-5.5,0],fr:[5.5,0],lean:0,bob:0,tilt:0,mouth:0,mic:0};
function P(o){return Object.assign({},REST,o||{});}
const Pose={
  stand:()=>P(),
  wait:(ph)=>P({bob:Math.sin(ph*.6)*.5}),
  think:(ph)=>P({hr:[5,-55],hl:[-4,-36],tilt:7+Math.sin(ph*.8)*2}),
  shh:()=>P({hr:[2.5,-56],hl:[-14,-26],tilt:-2}),
  walk:(ph)=>{const s=Math.sin(ph);return P({fl:[-5.5,-5.5*Math.max(0,s)],fr:[5.5,-5.5*Math.max(0,-s)],hl:[-14,-28+5*s],hr:[14,-28-5*s],bob:-.8*Math.abs(s)});},
  run:(ph)=>{const s=Math.sin(ph);return P({fl:[-5.5,-12*Math.max(0,s)],fr:[5.5,-12*Math.max(0,-s)],hl:[-17,-36-9*s],hr:[17,-36+9*s],lean:5,bob:-2.4*Math.abs(s)});},
  sing:(ph,m)=>P({hr:[4.5,-57],hl:[-22,-46],tilt:-4,mouth:m==null?(.55+.45*Math.sin(ph*5)):m,mic:1,lean:0}),
  micup:()=>P({hr:[16,-52],hl:[-14,-25],mic:1}),
  cheer:(ph)=>P({hl:[-17,-76+Math.sin(ph*3)*2],hr:[17,-76-Math.sin(ph*3)*2],mouth:.8,bob:-Math.abs(Math.sin(ph*3))*1.5}),
  sad:()=>P({hl:[-12,-22],hr:[12,-22],tilt:-5,lean:-2}),
  push:()=>P({hl:[20,-46],hr:[26,-44],lean:9,fl:[-5.5,0],fr:[9,-3]}),
  stumble:()=>P({hl:[-22,-60],hr:[8,-32],lean:-9,fl:[-7,-4]})
};

function makeFigure(o){
  o=o||{};
  const col=o.color||'#22d3ee',skin=o.skin||SKINS[0],hair=o.hair||HAIRS[0],hs=o.hairStyle||'short';
  const OUT='#8fe3ff',PANT=o.pants||'#17365c';
  const root=E('g',{class:'fig'}),body=E('g',{},root);
  const shadow=E('ellipse',{cx:0,cy:1.5,rx:15,ry:4.5,fill:'rgba(0,0,0,.38)'},body);
  const ring=E('ellipse',{cx:0,cy:1.5,rx:23,ry:8,fill:'rgba(245,184,46,.16)',stroke:'#f5b82e','stroke-width':2.6,opacity:0},body);
  const ln=(c,w)=>E('polyline',{fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},body);
  const legLo=ln(OUT,8.6),legRo=ln(OUT,8.6),legLi=ln(PANT,5.8),legRi=ln(PANT,5.8);
  const torso=E('path',{d:'M-10,-50 Q-11.5,-50 -11.3,-47 L-8.4,-28.5 Q-8.2,-26 -5.8,-26 L5.8,-26 Q8.2,-26 8.4,-28.5 L11.3,-47 Q11.5,-50 10,-50 Z',fill:col,stroke:OUT,'stroke-width':1.6,'stroke-linejoin':'round'},body);
  if(o.suit){E('path',{d:'M-3.6,-50 L0,-40 L3.6,-50 Z',fill:'#f8fbff'},body);E('path',{d:'M-1.5,-44 L1.5,-44 L2.2,-31 L0,-28.5 L-2.2,-31Z',fill:'#0b1b3a'},body);}
  const aLo=ln(OUT,8.2),aRo=ln(OUT,8.2),aLs=ln(skin,5.4),aRs=ln(skin,5.4);
  const slL=ln(col,7.4),slR=ln(col,7.4);
  const letter=E('text',{x:0,y:-33.2,'text-anchor':'middle','font-size':10.5,'font-weight':900,fill:'#04122a','font-family':'Arial,Helvetica,sans-serif'},body);
  E('rect',{x:-2.6,y:-55,width:5.2,height:6,fill:skin},body);
  const head=E('g',{},body);
  E('circle',{cx:0,cy:-62,r:10,fill:skin,stroke:OUT,'stroke-width':1.5},head);
  E('path',{d:'M-10.4,-63 Q-10.6,-74.6 0,-74.4 Q10.6,-74.6 10.4,-63 Q6,-68.4 0,-67.8 Q-6,-68.4 -10.4,-63Z',fill:hair},head);
  if(hs==='long'){E('path',{d:'M-10.6,-64 Q-12,-52 -8.6,-49.5 L-6.2,-52 L-7.4,-64Z',fill:hair},head);E('path',{d:'M10.6,-64 Q12,-52 8.6,-49.5 L6.2,-52 L7.4,-64Z',fill:hair},head);}
  if(hs==='bun'){E('circle',{cx:0,cy:-76.5,r:4.6,fill:hair},head);}
  E('circle',{cx:-3.7,cy:-63,r:1.2,fill:'#14213a'},head);E('circle',{cx:3.7,cy:-63,r:1.2,fill:'#14213a'},head);
  const mouth=E('ellipse',{cx:0,cy:-57.8,rx:2.6,ry:.8,fill:'#4a1616'},head);
  const mic=E('g',{opacity:0},body);
  E('rect',{x:-1.7,y:-1,width:3.4,height:10,rx:1.5,fill:'#14264a',stroke:'#f5b82e','stroke-width':.9},mic);
  E('circle',{cx:0,cy:-4.6,r:4.7,fill:'#f5b82e',stroke:'#fff3c9','stroke-width':.9},mic);
  E('path',{d:'M-3,-6 H3 M-3.6,-4 H3.6 M-3,-2 H3',stroke:'#8a5a0a','stroke-width':.8,fill:'none'},mic);
  const F={g:root,col,sig:'',px:NaN,py:NaN,ps:NaN,po:NaN,pr:NaN,label:null};
  const pt=(a,b)=>a.map(v=>v.toFixed(1)).join(',')+' '+b.map(v=>v.toFixed(1)).join(',');
  F.letter=function(t){ if(F.label!==t){F.label=t;letter.textContent=t==null?'':t;} };
  F.pose=function(p){
    const key=[p.hl,p.hr,p.fl,p.fr,p.lean,p.bob,p.tilt,p.mouth,p.mic].join('|'); if(key===F.sig) return; F.sig=key;
    const hipL=[-4.6,-27],hipR=[4.6,-27],shL=[-10,-48],shR=[10,-48];
    const kl=ik(hipL[0],hipL[1],p.fl[0],p.fl[1],14,14,1),kr=ik(hipR[0],hipR[1],p.fr[0],p.fr[1],14,14,-1);
    const el=ik(shL[0],shL[1],p.hl[0],p.hl[1],13,12.5,1),er=ik(shR[0],shR[1],p.hr[0],p.hr[1],13,12.5,-1);
    const lp=hipL.join(',')+' '+kl[0].toFixed(1)+','+kl[1].toFixed(1)+' '+kl[2].toFixed(1)+','+kl[3].toFixed(1);
    const rp=hipR.join(',')+' '+kr[0].toFixed(1)+','+kr[1].toFixed(1)+' '+kr[2].toFixed(1)+','+kr[3].toFixed(1);
    legLo.setAttribute('points',lp);legLi.setAttribute('points',lp);legRo.setAttribute('points',rp);legRi.setAttribute('points',rp);
    const la=shL.join(',')+' '+el[0].toFixed(1)+','+el[1].toFixed(1)+' '+el[2].toFixed(1)+','+el[3].toFixed(1);
    const ra=shR.join(',')+' '+er[0].toFixed(1)+','+er[1].toFixed(1)+' '+er[2].toFixed(1)+','+er[3].toFixed(1);
    aLo.setAttribute('points',la);aLs.setAttribute('points',la);aRo.setAttribute('points',ra);aRs.setAttribute('points',ra);
    const sm=(s,e,f)=>[s[0]+(e[0]-s[0])*f,s[1]+(e[1]-s[1])*f];
    const sl=sm(shL,[el[0],el[1]],.62),sr=sm(shR,[er[0],er[1]],.62);
    slL.setAttribute('points',shL.join(',')+' '+sl[0].toFixed(1)+','+sl[1].toFixed(1));slR.setAttribute('points',shR.join(',')+' '+sr[0].toFixed(1)+','+sr[1].toFixed(1));
    body.setAttribute('transform','translate(0,'+(p.bob||0).toFixed(2)+') rotate('+(p.lean||0)+' 0 0)');
    head.setAttribute('transform','rotate('+(p.tilt||0)+' 0 -55)');
    mouth.setAttribute('ry',(.8+(p.mouth||0)*3.4).toFixed(2));
    if(p.mic){mic.setAttribute('opacity',1);mic.setAttribute('transform','translate('+(er[2]+1).toFixed(1)+','+(er[3]-2).toFixed(1)+') rotate(-12)');}
    else mic.setAttribute('opacity',0);
  };
  F.set=function(x,y,s,op){
    if(x===F.px&&y===F.py&&s===F.ps&&op===F.po) return; F.px=x;F.py=y;F.ps=s;F.po=op;
    root.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+') scale('+s.toFixed(3)+')');
    root.setAttribute('opacity',op.toFixed(2));
  };
  F.ring=function(a){ if(a!==F.pr){F.pr=a;ring.setAttribute('opacity',a.toFixed(2));} };
  F.pose(Pose.stand());
  return F;
}
