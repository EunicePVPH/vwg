// Shared SVG helper library for the 4 Pics 1 Word illustrations.
// Every picture is 900x600 (3:2). Flat, friendly vector style: soft gradients, no outlines, gentle shadows.
const W = 900, H = 600;
const C = { // palette
  navy:'#14213d', ink:'#243045', cream:'#fff4dc', paper:'#fbf6ea', gold:'#f2b632', goldD:'#c98a14', red:'#d6453d', redD:'#a82f2a',
  orange:'#f0883e', yellow:'#ffd95a', green:'#4caf6a', greenD:'#2f8a4d', leaf:'#7fc66b', teal:'#2aa6a0', blue:'#3d7fd6', blueD:'#2a5ca8', sky:'#9fd3f5',
  purple:'#7e5bc0', pink:'#f08fa7', brown:'#8a5a3b', brownD:'#5e3b24', wood:'#c58b52', woodL:'#e0aa6f', stone:'#b9b2a5', stoneD:'#8d867a',
  sand:'#efd9a8', white:'#ffffff', gray:'#9aa3ad', grayL:'#dfe4e8', black:'#1d1d22',
  skin:['#f6d2b0','#e8b88c','#c98f63','#9a6540','#6b4228'],
};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
// wrap inner markup into a full svg document with shared defs
function wrap(inner, o = {}) {
  const bg = o.bg === undefined ? bgSky() : o.bg;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb7ee"/><stop offset="1" stop-color="#d8efff"/></linearGradient>
<linearGradient id="gDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d2a6b"/><stop offset=".55" stop-color="#9a4f8f"/><stop offset="1" stop-color="#f6a35c"/></linearGradient>
<linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1233"/><stop offset="1" stop-color="#2b3a7a"/></linearGradient>
<linearGradient id="gDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa7e0"/><stop offset=".6" stop-color="#f7c486"/><stop offset="1" stop-color="#ffe7b8"/></linearGradient>
<linearGradient id="gGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd16f"/><stop offset="1" stop-color="#4fa456"/></linearGradient>
<linearGradient id="gSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfae"/><stop offset="1" stop-color="#d9b877"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb0e8"/><stop offset="1" stop-color="#1f6fb5"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#a8703d"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#f2b632"/><stop offset="1" stop-color="#c98a14"/></linearGradient>
<linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f4f7"/><stop offset=".5" stop-color="#b9c2cc"/><stop offset="1" stop-color="#8a95a1"/></linearGradient>
<linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc8ba"/><stop offset="1" stop-color="#9c9486"/></linearGradient>
<linearGradient id="gRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1d6"/><stop offset="1" stop-color="#f1d6a8"/></linearGradient>
<radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity="1"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
<radialGradient id="gSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3a8"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffb21e"/></radialGradient>
<filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#000" flood-opacity=".28"/></filter>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".25"/></filter>
</defs>
${bg}
${inner}
</svg>`;
}
// ---------- backgrounds ----------
const rect = (x,y,w,h,fill,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const bgSky = () => rect(0,0,W,H,'url(#gSky)');
const bgDusk = () => rect(0,0,W,H,'url(#gDusk)');
const bgNight = (stars=40) => { let s = rect(0,0,W,H,'url(#gNight)'); let seed=7; const r=()=> (seed=(seed*9301+49297)%233280)/233280; for(let i=0;i<stars;i++){ s+=`<circle cx="${(r()*W).toFixed(0)}" cy="${(r()*H*0.6).toFixed(0)}" r="${(1+r()*2.2).toFixed(1)}" fill="#fff" opacity="${(0.5+r()*0.5).toFixed(2)}"/>`;} return s; };
const bgDawn = () => rect(0,0,W,H,'url(#gDawn)');
const bgRoom = (wall='url(#gRoom)', floor='#c58b52') => rect(0,0,W,H,wall) + rect(0,470,W,130,floor) + rect(0,462,W,10,'#00000018');
const bgPlain = (c1='#fbf6ea', c2) => c2 ? `<defs><linearGradient id="gPlain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`+rect(0,0,W,H,'url(#gPlain)') : rect(0,0,W,H,c1);
const bgSpot = (c1='#ffffff', c2='#cfd8e3') => `<defs><radialGradient id="gSpot" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>`+rect(0,0,W,H,'url(#gSpot)');
// ---------- scenery pieces ----------
const sun = (x,y,r=50) => `<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="url(#gGlow)" opacity=".8"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gSun)"/>`;
const cloud = (x,y,s=1,c='#fff',o=0.95) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><ellipse cx="0" cy="0" rx="70" ry="28"/><circle cx="-30" cy="-18" r="30"/><circle cx="18" cy="-28" r="38"/><circle cx="52" cy="-6" r="24"/></g>`;
const hills = (y=430, c1='#74c267', c2='#4fa456') => `<path d="M0 ${y} Q 160 ${y-90} 330 ${y-20} T 640 ${y-40} T ${W} ${y-10} V ${H} H0Z" fill="${c1}"/><path d="M0 ${y+50} Q 220 ${y-30} 450 ${y+30} T ${W} ${y+20} V ${H} H0Z" fill="${c2}"/>`;
const ground = (y=480, fill='url(#gGrass)') => rect(0,y,W,H-y,fill);
const mountains = (y=400, c1='#8b9bb8', c2='#6f7fa0', snow=true) => `<path d="M-20 ${y} L190 ${y-210} L330 ${y-70} L480 ${y-250} L690 ${y-60} L800 ${y-140} L920 ${y} Z" fill="${c1}"/>` + (snow?`<path d="M190 ${y-210} l-40 50 l25 -14 l22 26 l20 -30 l25 18z M480 ${y-250} l-48 62 l30 -16 l26 28 l24 -34 l30 22z" fill="#fff" opacity=".9"/>`:'') + `<path d="M-20 ${y+10} L110 ${y-90} L250 ${y} L400 ${y-110} L560 ${y} L700 ${y-90} L920 ${y+10} V${y+40} H-20Z" fill="${c2}" opacity=".85"/>`;
const tree = (x,y,s=1,leaf='#4fa456',trunk='#7a4b2a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-60" width="20" height="62" rx="5" fill="${trunk}"/><circle cx="0" cy="-95" r="48" fill="${leaf}"/><circle cx="-34" cy="-70" r="32" fill="${leaf}"/><circle cx="34" cy="-70" r="32" fill="${leaf}"/></g>`;
const palm = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q 10 -80 -6 -170" stroke="#8a5a3b" stroke-width="16" fill="none" stroke-linecap="round"/>${[-70,-40,-10,20,50].map(a=>`<path d="M-6 -170 q ${Math.cos((a-90)*Math.PI/180)*60} ${Math.sin((a-90)*Math.PI/180)*60-10} ${Math.cos((a-90)*Math.PI/180)*100} ${Math.sin((a-90)*Math.PI/180)*80+30}" stroke="#3d9a5a" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const star5 = (x,y,r=20,fill='#ffd95a',rot=0) => { let p=[]; for(let i=0;i<10;i++){ const a=(i*36-90+rot)*Math.PI/180, rr=i%2?r*0.42:r; p.push((x+Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${fill}"/>`; };
const cross = (x,y,s=1,fill='url(#gWood)') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="-130" width="36" height="260" rx="4" fill="${fill}"/><rect x="-80" y="-80" width="160" height="34" rx="4" fill="${fill}"/></g>`;
const rays = (x,y,n=14,len=700,c='#fff7c2',o=.35) => { let s=''; for(let i=0;i<n;i++){ const a=(i/n)*Math.PI*2, a2=a+Math.PI/n*0.9; s+=`<path d="M${x} ${y} L${(x+Math.cos(a)*len).toFixed(0)} ${(y+Math.sin(a)*len).toFixed(0)} L${(x+Math.cos(a2)*len).toFixed(0)} ${(y+Math.sin(a2)*len).toFixed(0)}Z" fill="${c}" opacity="${o}"/>`; } return s; };
const shadowEllipse = (x,y,rx,ry=14,o=.22) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}"/>`;
// ---------- letters ----------
// large letter on a wooden alphabet block, or a flash card
const letterBlock = (ch,x,y,s=1,color='#e8505b',rot=0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#shadow)"><rect x="-110" y="-110" width="220" height="220" rx="22" fill="#e9c58c"/><rect x="-110" y="-110" width="220" height="220" rx="22" fill="none" stroke="#c7a165" stroke-width="3"/><rect x="-92" y="-92" width="184" height="184" rx="14" fill="${color}"/><text x="0" y="52" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="150" fill="#fff">${ch}</text></g>`;
const letterCard = (ch,x,y,s=1,color='#2a5ca8',rot=0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#shadow)"><rect x="-130" y="-170" width="260" height="340" rx="20" fill="#fffdf6"/><rect x="-130" y="-170" width="260" height="340" rx="20" fill="none" stroke="#e2d6bb" stroke-width="4"/><text x="0" y="60" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="230" fill="${color}">${ch}</text></g>`;
// ---------- people ----------
// head: round head, simple face
function head(cx,cy,r,o={}) {
  const skin=o.skin||C.skin[1], hair=o.hair||'#3b2a20', style=o.style||'short'; // short,long,bald,beard,baby,veil,turban,curly,bun
  let s='';
  if(style==='long') s+=`<path d="M${cx-r*1.12} ${cy+r*1.9} Q ${cx-r*1.3} ${cy-r*0.2} ${cx} ${cy-r*1.15} Q ${cx+r*1.3} ${cy-r*0.2} ${cx+r*1.12} ${cy+r*1.9} Z" fill="${hair}"/>`;
  if(style==='bun') s+=`<circle cx="${cx}" cy="${cy-r*1.1}" r="${r*0.38}" fill="${hair}"/>`;
  if(style==='veil') s+=`<path d="M${cx-r*1.25} ${cy+r*1.7} Q ${cx-r*1.35} ${cy-r*0.4} ${cx} ${cy-r*1.2} Q ${cx+r*1.35} ${cy-r*0.4} ${cx+r*1.25} ${cy+r*1.7} Z" fill="${o.veil||'#e8e0d0'}"/>`;
  if(style==='turban') s+=``;
  s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${skin}"/>`;
  const hy=cy-r*0.15;
  if(style==='short'||style==='beard') s+=`<path d="M${cx-r} ${hy} Q ${cx-r*1.02} ${cy-r*1.15} ${cx} ${cy-r*1.08} Q ${cx+r*1.02} ${cy-r*1.15} ${cx+r} ${hy} Q ${cx+r*0.5} ${cy-r*0.45} ${cx} ${cy-r*0.5} Q ${cx-r*0.5} ${cy-r*0.45} ${cx-r} ${hy}Z" fill="${hair}"/>`;
  if(style==='long'||style==='bun'||style==='veil') s+=`<path d="M${cx-r} ${hy} Q ${cx-r*1.05} ${cy-r*1.2} ${cx} ${cy-r*1.1} Q ${cx+r*1.05} ${cy-r*1.2} ${cx+r} ${hy} Q ${cx} ${cy-r*0.35} ${cx-r} ${hy}Z" fill="${style==='veil'?(o.veil||'#e8e0d0'):hair}"/>`;
  if(style==='curly') s+=[-0.8,-0.4,0,0.4,0.8].map(k=>`<circle cx="${cx+k*r}" cy="${cy-r*0.8+Math.abs(k)*r*0.4}" r="${r*0.34}" fill="${hair}"/>`).join('');
  if(style==='turban') s+=`<path d="M${cx-r*1.05} ${cy-r*0.1} Q ${cx-r*1.1} ${cy-r*1.45} ${cx} ${cy-r*1.35} Q ${cx+r*1.1} ${cy-r*1.45} ${cx+r*1.05} ${cy-r*0.1} Q ${cx} ${cy-r*0.55} ${cx-r*1.05} ${cy-r*0.1}Z" fill="${o.turban||'#c0392b'}"/>`;
  if(style==='baby') s+=`<path d="M${cx-r*0.2} ${cy-r*0.98} q ${r*0.2} ${-r*0.3} ${r*0.4} 0" stroke="${hair}" stroke-width="${r*0.1}" fill="none" stroke-linecap="round"/>`;
  if(style==='beard') s+=`<path d="M${cx-r*0.95} ${cy+r*0.1} Q ${cx-r*0.9} ${cy+r*1.55} ${cx} ${cy+r*1.6} Q ${cx+r*0.9} ${cy+r*1.55} ${cx+r*0.95} ${cy+r*0.1} Q ${cx+r*0.5} ${cy+r*0.55} ${cx} ${cy+r*0.48} Q ${cx-r*0.5} ${cy+r*0.55} ${cx-r*0.95} ${cy+r*0.1}Z" fill="${hair}"/>`;
  const ey=cy+r*0.05, ex=r*0.36;
  const eyes = o.eyes==='closed' ? `<path d="M${cx-ex-r*0.14} ${ey} q ${r*0.14} ${r*0.12} ${r*0.28} 0 M${cx+ex-r*0.14} ${ey} q ${r*0.14} ${r*0.12} ${r*0.28} 0" stroke="#3b2a20" stroke-width="${Math.max(2,r*0.07)}" fill="none" stroke-linecap="round"/>` : `<circle cx="${cx-ex}" cy="${ey}" r="${r*0.085}" fill="#2b2118"/><circle cx="${cx+ex}" cy="${ey}" r="${r*0.085}" fill="#2b2118"/>`;
  s+=eyes;
  const mouth = o.mouth||'smile';
  if(mouth==='smile') s+=`<path d="M${cx-r*0.3} ${cy+r*0.42} Q ${cx} ${cy+r*0.68} ${cx+r*0.3} ${cy+r*0.42}" stroke="#7a3b2a" stroke-width="${Math.max(2,r*0.07)}" fill="none" stroke-linecap="round"/>`;
  if(mouth==='open') s+=`<ellipse cx="${cx}" cy="${cy+r*0.52}" rx="${r*0.22}" ry="${r*0.2}" fill="#7a2f2a"/>`;
  if(mouth==='flat') s+=`<path d="M${cx-r*0.22} ${cy+r*0.5} H${cx+r*0.22}" stroke="#7a3b2a" stroke-width="${Math.max(2,r*0.07)}" stroke-linecap="round"/>`;
  return s;
}
// arm: two-segment limb with round joints; angles in degrees (0 = right, 90 = down)
function arm(sx,sy,a1,l1,a2,l2,color,w=26,hand='#e8b88c') {
  const r=a=>a*Math.PI/180; const ex=sx+Math.cos(r(a1))*l1, ey=sy+Math.sin(r(a1))*l1; const hx=ex+Math.cos(r(a2))*l2, hy=ey+Math.sin(r(a2))*l2;
  return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(w*0.62).toFixed(1)}" fill="${hand}"/>`;
}
// person: front-facing figure. (x,y) = feet position, s = scale (1 => ~330px tall).
// o: skin, hair, style, shirt, pants, armL:[a1,l1,a2,l2], armR:[...], legs:true, robe:true, eyes, mouth
function person(x,y,s=1,o={}) {
  const skin=o.skin||C.skin[1], shirt=o.shirt||C.blue, pants=o.pants||'#3a4a6a';
  let g=`<g transform="translate(${x} ${y}) scale(${s})">`;
  if(o.shadow!==false) g+=shadowEllipse(0,4,70,12,.2);
  const robe=o.robe;
  if(robe) g+=`<path d="M-62 -205 Q -78 -100 -84 0 H84 Q78 -100 62 -205 Q0 -230 -62 -205Z" fill="${shirt}"/>`; 
  else if(o.legs!==false) g+=`<rect x="-34" y="-110" width="30" height="108" rx="12" fill="${pants}"/><rect x="4" y="-110" width="30" height="108" rx="12" fill="${pants}"/><ellipse cx="-22" cy="0" rx="24" ry="9" fill="#2a2a30"/><ellipse cx="22" cy="0" rx="24" ry="9" fill="#2a2a30"/>`;
  if(!robe) g+=`<path d="M-52 -210 Q-56 -230 -28 -236 H28 Q56 -230 52 -210 L46 -104 H-46Z" fill="${shirt}"/>`;
  g+=`<rect x="-12" y="-250" width="24" height="24" fill="${skin}"/>`;
  const aL=o.armL||[100,70,90,66], aR=o.armR||[80,70,90,66];
  g+=arm(-48,-214,aL[0],aL[1],aL[2],aL[3],o.sleeve||shirt,26,skin)+arm(48,-214,aR[0],aR[1],aR[2],aR[3],o.sleeve||shirt,26,skin);
  g+=head(0,-286,44,{skin,hair:o.hair,style:o.style,veil:o.veil,turban:o.turban,eyes:o.eyes,mouth:o.mouth});
  return g+'</g>';
}
// portrait bust (head & shoulders) filling the frame; for "portrait of a man/boy" style pictures
function bust(cx,cy,s=1,o={}) {
  const skin=o.skin||C.skin[1], shirt=o.shirt||C.blue;
  return `<g transform="translate(${cx} ${cy}) scale(${s})" filter="url(#soft)"><path d="M-170 260 Q-170 120 -80 90 L80 90 Q170 120 170 260Z" fill="${shirt}"/><rect x="-26" y="40" width="52" height="64" rx="12" fill="${skin}"/>${head(0,-30,100,{skin,hair:o.hair,style:o.style,eyes:o.eyes,mouth:o.mouth})}</g>`;
}
// a simple sheep
const sheep = (x,y,s=1,flip=false) => `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><rect x="-34" y="-30" width="9" height="34" rx="4" fill="#3b3b44"/><rect x="18" y="-30" width="9" height="34" rx="4" fill="#3b3b44"/><circle cx="-26" cy="-58" r="26" fill="#fafafa"/><circle cx="0" cy="-70" r="30" fill="#fff"/><circle cx="28" cy="-56" r="26" fill="#fafafa"/><ellipse cx="0" cy="-48" rx="48" ry="30" fill="#fff"/><ellipse cx="58" cy="-62" rx="20" ry="22" fill="#3b3b44"/><ellipse cx="50" cy="-82" rx="9" ry="6" fill="#3b3b44" transform="rotate(-30 50 -82)"/><circle cx="62" cy="-66" r="3" fill="#fff"/></g>`;
// simple hand shape (open palm / fist-less): use arm() hand circles for most things; this draws a mitten-style hand pointing up
const mitten = (x,y,s=1,rot=0,skin='#e8b88c') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-26" y="-70" width="52" height="86" rx="24" fill="${skin}"/><rect x="-44" y="-20" width="26" height="54" rx="13" fill="${skin}" transform="rotate(-28 -31 14)"/></g>`;
// text helper (only for explicitly specified clue text/letters)
const text = (t,x,y,size=80,fill='#14213d',extra='') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
module.exports = { W,H,C,wrap,rect,bgSky,bgDusk,bgNight,bgDawn,bgRoom,bgPlain,bgSpot,sun,cloud,hills,ground,mountains,tree,palm,star5,cross,rays,shadowEllipse,letterBlock,letterCard,head,arm,person,bust,sheep,mitten,text,esc };
