module.exports = (L) => {
  const {C, wrap, rect, person} = L;
  const apple = (x,y,s=1,rot=0,col='#d6453d',dark='#a82f2a') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#soft)">
    <path d="M0 -80 C 40 -118 118 -92 112 -10 C 108 70 52 112 0 98 C -52 112 -108 70 -112 -10 C -118 -92 -40 -118 0 -80Z" fill="${col}"/>
    <path d="M0 98 C -52 112 -108 70 -112 -10 C -100 40 -50 80 0 60 C 50 80 100 40 112 -10 C 108 70 52 112 0 98Z" fill="${dark}" opacity=".55"/>
    <path d="M-70 -50 C -88 -30 -92 0 -86 20" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none" opacity=".45"/>
    <path d="M0 -82 Q 4 -112 22 -132" stroke="#6b4423" stroke-width="12" stroke-linecap="round" fill="none"/>
    <path d="M10 -104 Q 50 -150 92 -112 Q 56 -80 10 -104Z" fill="#4caf6a"/>
  </g>`;
  const p1 = wrap(
    L.bgPlain('#fff6df','#f3dcae') +
    `<ellipse cx="450" cy="500" rx="360" ry="46" fill="#000" opacity=".14"/>` +
    apple(260,160,0.98,-6) + apple(640,160,0.98,6) + apple(260,440,0.98,5) + apple(640,440,0.98,-5) +
    // wooden board feel
    '', {bg:''});

  // --- hand with four fingers (palm facing viewer) ---
  const sk='#f2bf96', skD='#d99a6c', skL='#f8d3b2';
  const fing = (x,top,w,h) => `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${w/2}" fill="${sk}"/><path d="M${x+8} ${top+h*0.45} h${w-16} M${x+8} ${top+h*0.72} h${w-16}" stroke="${skD}" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
  const hand = `<g filter="url(#shadow)">
    <path d="M345 600 L355 470 H545 L555 600Z" fill="#2a5ca8"/>
    <rect x="365" y="440" width="170" height="100" fill="${sk}"/>
    ${fing(272,115,64,260)}${fing(354,62,64,310)}${fing(436,40,64,330)}${fing(518,90,64,280)}
    <rect x="272" y="270" width="310" height="220" rx="76" fill="${sk}"/><path d="M336 270 V330 M418 270 V330 M500 270 V330" stroke="#d99a6c" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <path d="M300 345 Q420 395 548 335" stroke="${skD}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".4"/>
    <!-- tucked thumb across the palm -->
    <path d="M290 395 Q320 350 420 392 Q462 415 448 452 Q425 480 372 462 Q310 445 290 395Z" fill="${skL}"/>
    <path d="M300 380 Q330 345 430 395" stroke="${skD}" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>
  </g>`;
  const p2 = wrap(hand, {bg: L.bgPlain('#d6f1ee','#8fd0cb')});

  // --- handing a wrapped gift ---
  const gift = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#soft)">
    <rect x="-62" y="-52" width="124" height="104" rx="8" fill="#e8505b"/>
    <g fill="#fff" opacity=".35">${[[-40,-30],[0,-28],[38,-30],[-20,2],[22,4],[-42,30],[2,32],[40,30]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6"/>`).join('')}</g>
    <rect x="-12" y="-52" width="24" height="104" fill="#ffd95a"/><rect x="-62" y="-12" width="124" height="24" fill="#ffd95a"/>
    <path d="M0 -52 C -50 -100 -70 -60 -8 -54Z M0 -52 C 50 -100 70 -60 8 -54Z" fill="#ffd95a"/><circle cx="0" cy="-52" r="10" fill="#f2b632"/>
  </g>`;
  const handC = (x,y,c) => `<circle cx="${x}" cy="${y}" r="21" fill="${c}"/>`;
  const sc=1.25, fy=570;
  const lx=190, rx=710;
  const hxL = lx + (48+70*Math.cos(-10*Math.PI/180)+60)*sc, hy = fy + (-214 + 70*Math.sin(-10*Math.PI/180))*sc;
  const hxR = rx - (48+70+60)*sc;
  const p3 = wrap(
    L.bgRoom('url(#gRoom)','#c58b52') +
    `<rect x="380" y="70" width="140" height="110" rx="10" fill="#bfe3f7"/><path d="M450 70 V180 M380 125 H520" stroke="#fff" stroke-width="8"/>`+
    person(lx,fy,sc,{skin:C.skin[1],shirt:'#2a8f6a',hair:'#3b2a20',style:'short',armR:[-10,70,0,60],armL:[100,70,90,60]}) +
    person(rx,fy,sc,{skin:C.skin[3],shirt:'#d98a2b',hair:'#1f1510',style:'long',armL:[190,70,180,60],armR:[80,70,90,60]}) +
    gift(450,hy-14,1.1) + handC(hxL+4,hy+8,C.skin[1]) + handC(hxR-4,hy+8,C.skin[3]), {bg:''});

  // --- hand giving money ---
  const bill = (x,y,rot,col='#5fb36f') => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#soft)"><rect x="-90" y="-46" width="180" height="92" rx="10" fill="${col}"/><rect x="-78" y="-34" width="156" height="68" rx="6" fill="none" stroke="#e8f7e8" stroke-width="4"/><circle cx="0" cy="0" r="24" fill="#e8f7e8"/><circle cx="0" cy="0" r="14" fill="${col}"/></g>`;
  const coin = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#soft)"><circle r="30" fill="#f2b632"/><circle r="22" fill="none" stroke="#c98a14" stroke-width="4"/><circle r="9" fill="#ffe27a"/></g>`;
  const p4 = wrap(
    // giver arm from top-left
    `<path d="M-40 90 L190 190 L330 250" stroke="#2a5ca8" stroke-width="86" stroke-linecap="round" fill="none"/>
     <circle cx="300" cy="240" r="62" fill="#e8b88c"/>
     <rect x="262" y="214" width="110" height="52" rx="24" fill="#e8b88c" transform="rotate(14 262 214)"/>
     <path d="M283 260 q18 12 42 4" stroke="#c98f63" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    bill(430,260,-8) + bill(450,300,6,'#4ea060') +
    coin(430,365,1) + coin(520,405,.9) + coin(580,330,.85) +
    // receiving hand palm up, from bottom-right
    `<path d="M960 560 L700 520 L610 505" stroke="#d98a2b" stroke-width="96" stroke-linecap="round" fill="none"/>
     <g transform="rotate(-8 520 495)">
     <rect x="250" y="462" width="400" height="80" rx="38" fill="#9a6540"/>
     <path d="M262 485 H400 M262 508 H400" stroke="#7a4b2f" stroke-width="5" stroke-linecap="round" opacity=".6"/>
     <path d="M470 462 Q 480 420 520 428 Q 548 440 536 470Z" fill="#9a6540"/>
     </g>` +
    coin(400,448,.85) + coin(470,438,.8) + coin(560,440,.8), {bg: L.bgPlain('#e9f1ff','#b9d3f2')});
  return [p1,p2,p3,p4];
};
