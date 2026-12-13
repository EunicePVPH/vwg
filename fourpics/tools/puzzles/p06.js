module.exports = (L) => {
  const {C, wrap, rect} = L;
  // ---------- 1: leather sling with stone ----------
  const p1 = wrap(
    L.bgDawn() + L.sun(720,170,45) +
    `<path d="M0 470 Q200 380 420 450 T900 430 V600 H0Z" fill="#c9a574"/><path d="M0 520 Q300 460 600 520 T900 500 V600 H0Z" fill="#b08a58"/>` +
    // cords
    `<g filter="url(#soft)" transform="translate(450 310) scale(1.15) translate(-450 -270)">
      <path d="M340 345 C 330 240 400 120 450 60" stroke="#7a4b2a" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M560 345 C 570 240 500 120 450 60" stroke="#8a5a3b" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="450" cy="60" r="26" fill="none" stroke="#7a4b2a" stroke-width="12"/>
      <circle cx="450" cy="92" r="12" fill="#5e3b24"/>
      <!-- pouch -->
      <path d="M310 350 Q450 290 590 350 Q560 450 450 460 Q340 450 310 350Z" fill="#a8703d"/>
      <path d="M322 352 Q450 300 578 352 Q548 440 450 450 Q352 440 322 352Z" fill="none" stroke="#6e4429" stroke-width="4" stroke-dasharray="10 8"/>
      <path d="M330 358 Q450 320 570 358 Q540 330 450 322 Q360 330 330 358Z" fill="#8a5a3b"/>
      <!-- stone -->
      <path d="M380 355 Q385 285 450 280 Q520 282 522 350 Q500 388 450 392 Q400 390 380 355Z" fill="#9aa3ad"/>
      <path d="M395 340 Q400 300 440 296" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".5"/>
      <path d="M470 380 Q510 370 518 340" stroke="#6f7a85" stroke-width="10" stroke-linecap="round" fill="none" opacity=".6"/>
      <path d="M310 350 q-22 12 -14 32 M590 350 q22 12 14 32" stroke="#7a4b2a" stroke-width="10" stroke-linecap="round" fill="none"/>
    </g>`, {bg:''});

  // ---------- 2: small ancient harp ----------
  // geometry
  const neck = (t) => { const p0=[270,115], p1=[520,95], p2=[665,430]; const u=1-t; return [u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0], u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]; };
  const sbTop = (x) => 462 + (x-300)*( (410-462)/(650-300) );
  let strings='';
  for(let i=0;i<9;i++){ const t=0.16+i*0.085; const [x,y]=neck(t); const yb=sbTop(x)+6; strings+=`<line x1="${x.toFixed(1)}" y1="${(y+4).toFixed(1)}" x2="${x.toFixed(1)}" y2="${yb.toFixed(1)}" stroke="#fff3c4" stroke-width="5" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${(y+6).toFixed(1)}" r="7" fill="#c98a14"/>`; }
  const harp = `<g filter="url(#shadow)" transform="rotate(-3 450 300)">
    <!-- soundbox -->
    <path d="M265 470 L665 395 L680 440 Q678 468 650 475 L285 545 Q260 540 262 515Z" fill="#a8703d"/>
    <path d="M265 470 L665 395 L672 418 L268 498Z" fill="#d9a066"/>
    <ellipse cx="420" cy="486" rx="26" ry="9" fill="#5e3b24" transform="rotate(-10 420 486)"/>
    <!-- strings -->
    ${strings}
    <!-- neck -->
    <path d="M270 115 Q520 95 665 430" stroke="#8a5a3b" stroke-width="34" fill="none" stroke-linecap="round"/>
    <path d="M270 112 Q518 90 662 426" stroke="#d9a066" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>
    <!-- pillar -->
    <rect x="248" y="100" width="44" height="440" rx="14" fill="#8a5a3b"/>
    <rect x="256" y="112" width="12" height="410" rx="6" fill="#d9a066" opacity=".6"/>
    <circle cx="270" cy="108" r="30" fill="#f2b632"/><circle cx="270" cy="108" r="14" fill="#c98a14"/>
    <rect x="236" y="520" width="68" height="34" rx="12" fill="#c98a14"/>
    <circle cx="270" cy="300" r="13" fill="#f2b632"/><circle cx="270" cy="400" r="13" fill="#f2b632"/>
  </g>`;
  const p2 = wrap(
    `<circle cx="450" cy="300" r="300" fill="url(#gGlow)"/>` + harp, {bg: L.bgPlain('#e6f0ff','#b7c9f0')});

  // ---------- 3: sheep in a pasture ----------
  const flowers = [[120,560,'#ffd95a'],[260,585,'#f08fa7'],[700,575,'#fff'],[820,555,'#ffd95a'],[580,590,'#f08fa7'],[60,520,'#fff']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><circle r="8" fill="${c}"/><circle r="3.5" fill="#f0883e"/></g>`).join('');
  const fence = `<g fill="#c58b52">${[560,650,740,830].map(x=>`<rect x="${x}" y="300" width="14" height="80" rx="4"/>`).join('')}<rect x="552" y="318" width="300" height="10" rx="4"/><rect x="552" y="346" width="300" height="10" rx="4"/></g>`;
  const p3 = wrap(
    L.bgSky() + L.sun(130,100,42) + L.cloud(560,90,1) + L.cloud(800,150,0.8) +
    L.hills(360,'#80cc6d','#5db05c') + fence + L.tree(820,300,.6,'#3f9450') +
    `<ellipse cx="350" cy="560" rx="260" ry="28" fill="#000" opacity=".16"/>` +
    L.sheep(360,555,3.4) + L.sheep(700,430,1.5,true) + L.sheep(790,470,1.2) + flowers, {bg:''});

  // ---------- 4: royal golden crown ----------
  const jewel = (x,y,r,c) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*0.3}" cy="${y-r*0.3}" r="${r*0.32}" fill="#fff" opacity=".6"/></g>`;
  const crown = `<g filter="url(#shadow)">
    <path d="M200 430 L170 190 L300 300 L380 130 L450 290 L520 130 L600 300 L730 190 L700 430Z" fill="url(#gGold)"/>
    <path d="M200 430 L170 190 L215 232 L240 430Z" fill="#c98a14" opacity=".4"/>
    <path d="M300 300 L380 130 L450 290" stroke="#c98a14" stroke-width="0" fill="none"/>
    <rect x="195" y="415" width="510" height="70" rx="18" fill="url(#gGold)"/>
    <rect x="195" y="415" width="510" height="22" rx="11" fill="#fff3a8" opacity=".55"/>
    <rect x="215" y="478" width="470" height="22" rx="11" fill="#7a2f3a"/>
    <circle cx="170" cy="190" r="26" fill="#ffe27a"/><circle cx="380" cy="130" r="26" fill="#ffe27a"/><circle cx="520" cy="130" r="26" fill="#ffe27a"/><circle cx="730" cy="190" r="26" fill="#ffe27a"/><circle cx="450" cy="272" r="22" fill="#ffe27a"/>
    ${jewel(450,380,30,'#d6453d')}${jewel(310,390,22,'#3d7fd6')}${jewel(590,390,22,'#3d7fd6')}${jewel(232,380,15,'#4caf6a')}${jewel(668,380,15,'#4caf6a')}
    <path d="M300 300 Q 340 340 380 330 M600 300 Q 560 340 520 330" stroke="#c98a14" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
  </g>`;
  const p4 = wrap(
    L.rays(450,330,18,800,'#fff7c2',.25) + `<circle cx="450" cy="320" r="300" fill="url(#gGlow)"/>` +
    // cushion
    `<g filter="url(#shadow)"><ellipse cx="450" cy="520" rx="320" ry="60" fill="#9d2f3c"/><path d="M130 510 Q450 570 770 510 V560 Q450 620 130 560Z" fill="#7a2330"/></g>` +
    `<g transform="translate(450 330) scale(.95) translate(-450 -330)">${crown}</g>`, {bg: L.bgDusk()});
  return [p1,p2,p3,p4];
};
