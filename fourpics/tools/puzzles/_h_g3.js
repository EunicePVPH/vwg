// local helpers for puzzles 15-21
const f = n => (+n).toFixed(1);
const heart = (x,y,s=1,fill='#e8505b',rot=0) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 35 C-70 -15 -35 -65 0 -25 C35 -65 70 -15 0 35Z" fill="${fill}"/>`;
function rng(seed=3){ let s=seed; return ()=> (s=(s*9301+49297)%233280)/233280; }
const bez = (P,t) => { const u=1-t; return [u*u*u*P[0][0]+3*u*u*t*P[1][0]+3*u*t*t*P[2][0]+t*t*t*P[3][0], u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1]]; };
const bezD = (P,t) => { const u=1-t; return [3*u*u*(P[1][0]-P[0][0])+6*u*t*(P[2][0]-P[1][0])+3*t*t*(P[3][0]-P[2][0]), 3*u*u*(P[1][1]-P[0][1])+6*u*t*(P[2][1]-P[1][1])+3*t*t*(P[3][1]-P[2][1])]; };
// tapered ribbon along a cubic bezier. returns {d, end:{x,y,ang,w}, start}
function taper(P,w0,w1,o={}) {
  const n=o.n||48, pw=o.pw||1, off=o.off||0, wf=o.wf||1; const L=[],R=[];
  for(let i=0;i<=n;i++){ const t=i/n, p=bez(P,t), d=bezD(P,t), m=Math.hypot(d[0],d[1])||1, nx=-d[1]/m, ny=d[0]/m;
    const w=(w0+(w1-w0)*Math.pow(t,pw))*wf, c=off*(w0+(w1-w0)*Math.pow(t,pw));
    L.push([p[0]+nx*(c+w/2),p[1]+ny*(c+w/2)]); R.push([p[0]+nx*(c-w/2),p[1]+ny*(c-w/2)]); }
  const pts=L.concat(R.reverse()); const d='M'+pts.map(p=>f(p[0])+' '+f(p[1])).join(' L')+'Z';
  const pe=bez(P,1), de=bezD(P,1), ps=bez(P,0), ds=bezD(P,0);
  return {d, end:{x:pe[0],y:pe[1],ang:Math.atan2(de[1],de[0])*180/Math.PI,w:w1}, start:{x:ps[0],y:ps[1],ang:Math.atan2(ds[1],ds[0])*180/Math.PI,w:w0}};
}
// sine wave band filled down to bottom
function wave(y,amp,wl,ph,fill,extra='',W=900,H=600) { let d=`M-10 ${H+10} L-10 ${f(y+Math.sin(ph)*amp)}`; for(let x=-10;x<=W+10;x+=10) d+=` L${x} ${f(y+Math.sin(x/wl*Math.PI*2+ph)*amp)}`; return `<path d="${d} L${W+10} ${H+10}Z" fill="${fill}" ${extra}/>`; }
// crenellated top: merlons across [x0,x1] at y (top of wall), height h
const merlons = (x0,x1,y,w,gap,h,fill) => { let s=''; for(let x=x0;x+w<=x1+0.1;x+=w+gap) s+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h+2}" fill="${fill}"/>`; return s; };
module.exports={heart,rng,bez,bezD,taper,wave,merlons,f};
