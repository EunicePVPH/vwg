module.exports = (L) => {
  const {C, wrap, rect, person, head} = L;
  // ---------- 1: praying hands ----------
  const sk='#f2bf96', skD='#d99a6c';
  const hand = (flip) => {
    const fill = flip?'#f2bf96':'#f7cba5';
    return `<g transform="${flip?'translate(900 0) scale(-1 1)':''}">
    <g transform="rotate(7 392 480)">
      <rect x="318" y="110" width="148" height="400" rx="70" fill="${fill}"/>
      <path d="M345 210 Q392 222 440 208 M335 290 Q392 304 450 288" stroke="${skD}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>
      <rect x="408" y="330" width="54" height="150" rx="27" fill="#fbdcbc"/><path d="M415 400 h40" stroke="#d99a6c" stroke-width="5" stroke-linecap="round" opacity=".5"/>
    </g></g>`; };
  const p1 = wrap(
    L.rays(450,330,16,700,'#fff7c2',.30) + `<circle cx="450" cy="300" r="260" fill="url(#gGlow)"/>` +
    `<g transform="translate(0 -10)" filter="url(#shadow)">` +
    `<path d="M340 470 L560 470 L600 640 L300 640Z" fill="#7e5bc0"/><rect x="334" y="452" width="232" height="36" rx="12" fill="#6a49a8"/>` +
    hand(true)+hand(false) +
    `<path d="M448 150 Q452 300 450 450" stroke="#c98f63" stroke-width="5" fill="none" opacity=".6"/>` +
    `<rect x="326" y="452" width="248" height="36" rx="12" fill="#6a49a8"/>` +
    `</g>`, {bg: L.bgDawn()});

  // ---------- 2: kneeling beside a bed ----------
  const bed = `<g filter="url(#shadow)">
    <rect x="470" y="300" width="40" height="230" rx="10" fill="#8a5a3b"/><rect x="852" y="280" width="48" height="250" rx="10" fill="#8a5a3b"/>
    <rect x="480" y="360" width="410" height="150" rx="16" fill="#a8703d"/>
    <rect x="480" y="340" width="410" height="60" rx="28" fill="#f5efe2"/>
    <rect x="480" y="380" width="410" height="90" rx="18" fill="#3d7fd6"/>
    <path d="M480 392 H890" stroke="#2a5ca8" stroke-width="6"/>
    <rect x="800" y="322" width="100" height="42" rx="20" fill="#fff"/>
  </g>`;
  const kneel = `<g>
    <ellipse cx="320" cy="506" rx="170" ry="14" fill="#000" opacity=".2"/>
    <!-- lower leg on floor -->
    <path d="M205 485 L335 485" stroke="#3a4a6a" stroke-width="44" stroke-linecap="round"/>
    <ellipse cx="195" cy="488" rx="30" ry="15" fill="#2a2a30"/>
    <!-- thigh -->
    <path d="M345 470 L330 370" stroke="#3a4a6a" stroke-width="58" stroke-linecap="round"/>
    <!-- torso -->
    <path d="M326 360 L350 215" stroke="#e8a63a" stroke-width="96" stroke-linecap="round"/>
    <!-- neck + head bowed -->
    <circle cx="378" cy="172" r="54" fill="#e8b88c"/>
    <path d="M326 168 Q 330 110 390 116 Q 440 124 430 170 Q 400 140 366 150 Q 340 160 326 168Z" fill="#3b2a20"/>
    <path d="M393 177 q12 8 24 0" stroke="#3b2a20" stroke-width="5" fill="none" stroke-linecap="round"/>
    <!-- arms to the bed, hands clasped -->
    <path d="M360 230 L440 318 L488 346" stroke="#e8a63a" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="496" cy="342" r="22" fill="#e8b88c"/><circle cx="514" cy="346" r="20" fill="#f2c9a0"/>
  </g>`;
  const p2 = wrap(
    L.bgRoom('url(#gRoom)','#b97f4a') +
    `<rect x="70" y="80" width="190" height="170" rx="10" fill="#bfe3f7"/><path d="M165 80 V250 M70 165 H260" stroke="#fff" stroke-width="9"/><rect x="70" y="80" width="190" height="170" rx="10" fill="none" stroke="#a8703d" stroke-width="10"/>` +
    bed + kneel, {bg:''});

  // ---------- 3: eyes closed, hands clasped ----------
  const p3 = wrap(
    L.rays(450,250,14,800,'#ffffff',.18) + `<circle cx="450" cy="250" r="280" fill="url(#gGlow)" opacity=".6"/>` +
    person(450,612,1.45,{skin:C.skin[2],shirt:'#e8505b',hair:'#2a1a12',style:'long',eyes:'closed',mouth:'smile',      armL:[72,62,-32,56], armR:[108,62,212,56]}), {bg: L.bgDusk()});

  // ---------- 4: family bowing heads before a meal ----------
  const bowed = (x,y,r,skin,hair,shirt,o={}) => {
    // y = shoulder line; bowed head sits just above shoulders, showing mostly hair
    const cy=y-r*1.05;
    return `<g>
      <path d="M${x-r*1.9} ${y+120} Q ${x-r*2.0} ${y+10} ${x-r*0.9} ${y} L ${x+r*0.9} ${y} Q ${x+r*2.0} ${y+10} ${x+r*1.9} ${y+120}Z" fill="${shirt}"/>
      <circle cx="${x}" cy="${cy}" r="${r}" fill="${skin}"/>
      <path d="M${x-r*1.04} ${cy+r*0.28} Q ${x-r*1.1} ${cy-r*1.25} ${x} ${cy-r*1.15} Q ${x+r*1.1} ${cy-r*1.25} ${x+r*1.04} ${cy+r*0.28} Q ${x} ${cy+r*0.02} ${x-r*1.04} ${cy+r*0.28}Z" fill="${hair}"/>
      ${o.long?`<path d="M${x-r*1.04} ${cy} Q ${x-r*1.3} ${cy+r*1.5} ${x-r*0.8} ${y+r*0.2} L ${x-r*0.6} ${cy+r*0.2}Z M${x+r*1.04} ${cy} Q ${x+r*1.3} ${cy+r*1.5} ${x+r*0.8} ${y+r*0.2} L ${x+r*0.6} ${cy+r*0.2}Z" fill="${hair}"/>`:''}
      <path d="M${x-r*0.5} ${cy+r*0.5} q ${r*0.18} ${r*0.14} ${r*0.36} 0 M${x+r*0.14} ${cy+r*0.5} q ${r*0.18} ${r*0.14} ${r*0.36} 0" stroke="#3b2a20" stroke-width="${Math.max(2.5,r*0.07)}" fill="none" stroke-linecap="round"/>
      <path d="M${x-r*0.2} ${cy+r*0.78} q ${r*0.2} ${r*0.14} ${r*0.4} 0" stroke="#7a3b2a" stroke-width="${Math.max(2.5,r*0.07)}" fill="none" stroke-linecap="round"/>
      <circle cx="${x-r*0.12}" cy="${y+150}" r="${r*0.42}" fill="${skin}"/><circle cx="${x+r*0.12}" cy="${y+150}" r="${r*0.42}" fill="${skin}"/>
    </g>`;
  };
  const plate = (x,y,w=120) => `<ellipse cx="${x}" cy="${y+8}" rx="${w/2}" ry="${w*0.15}" fill="#000" opacity=".15"/><ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${w*0.17}" fill="#fff"/><ellipse cx="${x}" cy="${y}" rx="${w*0.32}" ry="${w*0.1}" fill="#f1ede2"/>`;
  const p4 = wrap(
    L.bgRoom('url(#gRoom)','#b97f4a') +
    `<rect x="380" y="40" width="140" height="110" rx="10" fill="#bfe3f7"/><path d="M450 40 V150 M380 95 H520" stroke="#fff" stroke-width="7"/>` +
    bowed(130,335,54,C.skin[1],'#3b2a20','#2a5ca8') +
    bowed(320,350,50,C.skin[0],'#c0702a','#d6453d',{long:true}) +
    bowed(540,382,40,C.skin[0],'#d79a3c','#4caf6a',{long:true}) +
    bowed(725,392,38,C.skin[2],'#2a1a12','#f0883e') +
    // table
    `<g filter="url(#shadow)"><rect x="20" y="440" width="860" height="40" rx="14" fill="#a8703d"/><rect x="50" y="478" width="800" height="130" fill="#f6efe0"/><path d="M50 478 H850" stroke="#e2d6bb" stroke-width="6"/>${[110,160,.5].length?'':''}</g>` +
    plate(150,462,110) + plate(330,462,110) + plate(540,462,100) + plate(720,462,100) +
    // central dish and bread
    `<g filter="url(#soft)"><ellipse cx="450" cy="460" rx="70" ry="18" fill="#c98a14"/><path d="M390 456 Q 450 395 510 456Z" fill="#e0a54f"/><path d="M420 440 l14 10 M450 430 l14 10 M478 440 l14 10" stroke="#b9792a" stroke-width="6" stroke-linecap="round"/></g>` +
    `<g filter="url(#soft)"><rect x="626" y="410" width="22" height="56" rx="8" fill="#fff4dc"/><path d="M637 410 q-12 -22 0 -34 q12 12 0 34z" fill="#ffb21e"/></g>` , {bg:''});
  return [p1,p2,p3,p4];
};
