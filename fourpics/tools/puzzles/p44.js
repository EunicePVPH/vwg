module.exports = (L) => {
  const C = L.C;
  const robeFig = (x,y,s,col,hair,skin,o={}) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="50" ry="10" fill="#000" opacity=".18"/><path d="M-46 -150 Q -60 -60 -64 0 H64 Q60 -60 46 -150 Q0 -180 -46 -150Z" fill="${col}"/>${o.bundle?`<ellipse cx="38" cy="-170" rx="42" ry="34" fill="${o.bundle}"/>`:''}${L.head(0,-206,40,{skin,hair,style:'short'})}${o.staff?`<rect x="52" y="-250" width="9" height="255" rx="4" fill="#7a4b2a"/>`:''}</g>`;
  const backFig = (x,y,s,col,hair,staff) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="50" ry="10" fill="#000" opacity=".2"/><path d="M-46 -150 Q -60 -60 -64 0 H64 Q60 -60 46 -150 Q0 -180 -46 -150Z" fill="${col}"/><circle cx="0" cy="-205" r="40" fill="${hair}"/><rect x="-16" y="-172" width="32" height="14" fill="${hair}" opacity=".0"/>${staff?`<rect x="56" y="-260" width="9" height="265" rx="4" fill="#7a4b2a"/>`:''}</g>`;
  const dune=(y,c,a=60)=>`<path d="M0 ${y} Q 200 ${y-a} 420 ${y-10} T 900 ${y-a/2} V600 H0Z" fill="${c}"/>`;
  // ---- 1: pyramids ----
  const p1 = () => {
    let s = L.bgSky() + L.sun(730,120,52) + L.cloud(160,100,.9);
    s += `<path d="M0 360 H900 V600 H0Z" fill="#f1dca6"/>`;
    const pyr=(x,y,w,h)=>`<path d="M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y}Z" fill="#e6b868"/><path d="M${x} ${y-h} L${x+w/2} ${y} H${x+w*0.08}Z" fill="#c78d44"/>`;
    s += pyr(250,380,260,170) + pyr(640,382,220,142) + pyr(470,392,420,300);
    s += `<path d="M470 92 l-12 40 h24Z" fill="#fff4dc" opacity=".35"/>`;
    s += dune(420,'#efd28f',50) + dune(490,'#e8c378',40) + dune(560,'#dcb061',30);
    s += `<g transform="translate(110 470)"><path d="M0 0 Q 8 -80 -6 -140" stroke="#8a5a3b" stroke-width="14" fill="none" stroke-linecap="round"/>${[-70,-35,0,35,70].map(a=>{const r=(a-90)*Math.PI/180;return `<path d="M-6 -140 q ${Math.cos(r)*55} ${Math.sin(r)*55-10} ${Math.cos(r)*95} ${Math.sin(r)*70+30}" stroke="#3d9a5a" stroke-width="11" fill="none" stroke-linecap="round"/>`}).join('')}</g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 2: crowd leaving ----
  const p2 = () => {
    let s = L.bgDawn() + L.sun(180,250,44);
    // pillar of cloud
    s += `<path d="M700 330 Q 690 150 720 30 H770 Q 770 150 790 330Z" fill="#fff" opacity=".55"/><ellipse cx="745" cy="26" rx="70" ry="30" fill="#fff" opacity=".7"/>`;
    s += dune(380,'#e9cf95',50) + `<path d="M0 420 Q 300 380 900 430 V600 H0Z" fill="#e2bf7d"/>`;
    s += `<path d="M-20 600 Q 300 470 920 380 L920 430 Q 380 520 220 600Z" fill="#cfa766" opacity=".55"/>`;
    const cols=[C.blue,C.red,C.teal,C.purple,C.orange,C.green,'#c9a05a','#d98ab0'];
    const hairs=['#2b2118','#5a3a22','#8a5a3b','#1d1d22'];
    const rows=[[385,.3,12,70],[455,.4,10,90],[560,.54,6,150]];
    let k=0;
    rows.forEach(([y,sc,n,x0],ri)=>{ const step=(840-x0)/n; for(let i=0;i<n;i++){ const x=x0+i*step+(ri%2?step*.4:0); const b=(k%4===0)?['#c58b52','#e8505b','#4f8fe0'][k%3]:null; s += robeFig(x,y+((k*7)%12),sc,cols[k%8],hairs[k%4],C.skin[(k*3)%5],{bundle:b,staff:k%3===0}); k++; } });
    s += L.sheep(260,420,.5) + L.sheep(520,495,.65) + L.sheep(120,520,.75,true);
    return L.wrap(s,{bg:''});
  };
  // ---- 3: parted sea ----
  const p3 = () => {
    let s = L.bgSky() + L.sun(450,120,46) + L.cloud(130,90,.8) + L.cloud(780,110,.9);
    s += `<rect x="0" y="215" width="900" height="30" fill="#dcc48f"/>`;
    // sand path
    s += `<path d="M420 235 H480 L640 600 H260Z" fill="#f0d79a"/><path d="M450 235 L450 600" stroke="#dcbd7c" stroke-width="3" opacity=".0"/><path d="M430 240 L330 600 H260 L420 235Z" fill="#d9b877" opacity=".6"/>`;
    const wall=(m)=>{ const X=v=>m?900-v:v; return `<path d="M${X(0)} 110 Q ${X(60)} 70 ${X(130)} 115 Q ${X(200)} 80 ${X(280)} 140 Q ${X(350)} 160 ${X(425)} 232 L ${X(262)} 600 H${X(0)}Z" fill="url(#pic44w)"/>`+
      `<path d="M${X(0)} 110 Q ${X(60)} 70 ${X(130)} 115 Q ${X(200)} 80 ${X(280)} 140 Q ${X(350)} 160 ${X(425)} 232" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`+
      [[40,300],[150,380],[90,480],[200,230],[210,500]].map(([a,b])=>`<path d="M${X(a)} ${b} q ${m?-50:50} -20 ${m?-110:110} 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".35"/>`).join('')+
      `<path d="M${X(300)} 190 L${X(262)} 600" stroke="#bfe6ff" stroke-width="6" opacity=".4"/>`; };
    s = s.replace('<rect x="0" y="215"','<defs><linearGradient id="pic44w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc0f0"/><stop offset="1" stop-color="#16569a"/></linearGradient></defs><rect x="0" y="215"');
    s += wall(0)+wall(1);
    // walkers
    const cols=[C.red,C.blue,C.orange,C.teal,C.purple,C.green];
    [[470,262,.2],[430,300,.26],[480,350,.32],[420,420,.42],[470,500,.54],[405,590,.7]].forEach(([x,y,sc],i)=>{ s += backFig(x,y,sc,cols[i],['#3b2a20','#1d1d22','#8a5a3b'][i%3],i===5); });
    return L.wrap(s,{bg:''});
  };
  // ---- 4: caravan ----
  const camel = (x,y,s,flip,blanket,load) => `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><ellipse cx="0" cy="3" rx="95" ry="12" fill="#000" opacity=".22"/>
  <rect x="-60" y="-100" width="15" height="100" rx="7" fill="#9a6a3a"/><rect x="38" y="-100" width="15" height="100" rx="7" fill="#9a6a3a"/>
  <path d="M-96 -112 q -20 30 -8 60" stroke="#9a6a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
  <ellipse cx="0" cy="-118" rx="84" ry="42" fill="#c48a52"/><ellipse cx="-4" cy="-170" rx="30" ry="34" fill="#c48a52"/>
  <path d="M-52 -148 Q -4 -178 46 -148 L40 -120 H-48Z" fill="${blanket}"/>${load?`<ellipse cx="-6" cy="-200" rx="40" ry="26" fill="${load}"/>`:''}
  <path d="M52 -130 Q 88 -150 96 -205" stroke="#c48a52" stroke-width="30" fill="none" stroke-linecap="round"/><ellipse cx="112" cy="-212" rx="30" ry="17" fill="#c48a52" transform="rotate(12 112 -212)"/><circle cx="116" cy="-218" r="4" fill="#2b2118"/>
  <rect x="-44" y="-100" width="16" height="100" rx="7" fill="#b27a46"/><rect x="22" y="-100" width="16" height="100" rx="7" fill="#b27a46"/></g>`;
  const p4 = () => {
    let s = L.bgDusk() + L.sun(620,320,70);
    s += `<path d="M0 400 Q 200 340 420 390 T 900 360 V600 H0Z" fill="#b5654f"/>`;
    s += `<path d="M0 440 Q 250 380 520 440 T 900 420 V600 H0Z" fill="#8f4c4a"/>`;
    s += `<path d="M0 520 Q 300 450 560 510 T 900 480 V600 H0Z" fill="#6e3b46"/>`;
    s += camel(560,420,.5,false,C.teal,C.sand) + camel(430,480,.72,false,C.orange,'#e8505b') + camel(250,560,1.0,false,C.red,C.gold);
    s += robeFig(700,520,.6,'#efe3c9','#2b2118',C.skin[2],{staff:true});
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
