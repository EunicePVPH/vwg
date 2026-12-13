module.exports = (L) => {
  const {C, wrap, rect, head, arm} = L;
  const crownShape = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-48 0 L-56 -50 L-26 -26 L0 -62 L26 -26 L56 -50 L48 0Z" fill="url(#gGold)"/><rect x="-50" y="-8" width="100" height="20" rx="6" fill="#f2b632"/><circle cx="-56" cy="-52" r="7" fill="#ffe27a"/><circle cx="0" cy="-64" r="8" fill="#ffe27a"/><circle cx="56" cy="-52" r="7" fill="#ffe27a"/><circle cx="0" cy="2" r="6" fill="#d6453d"/><circle cx="-26" cy="2" r="5" fill="#3d7fd6"/><circle cx="26" cy="2" r="5" fill="#3d7fd6"/></g>`;
  // ---------- 1: king on a throne ----------
  const ermine = (cx,cy,rx,ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>` + [[-0.6,0.1],[-0.2,0.4],[0.25,0.45],[0.65,0.1],[0,-0.3]].map(([a,b])=>`<path d="M${cx+a*rx} ${cy+b*ry-8} v14" stroke="#14213d" stroke-width="5" stroke-linecap="round"/>`).join('');
  const p1 = wrap(
    // curtains + red carpet
    rect(0,0,900,600,'#7a2f3a') + `<path d="M0 0 H190 Q150 200 120 600 H0Z" fill="#5a1f2b"/><path d="M900 0 H710 Q750 200 780 600 H900Z" fill="#5a1f2b"/>` +
    `<rect x="0" y="500" width="900" height="100" fill="#4d1a25"/><path d="M360 500 H540 L640 600 H260Z" fill="#d6453d"/>` +
    // throne
    `<g filter="url(#shadow)"><path d="M285 560 V170 Q285 50 450 38 Q615 50 615 170 V560Z" fill="url(#gGold)"/>
      <path d="M312 540 V180 Q312 80 450 68 Q588 80 588 180 V540Z" fill="#b23a48"/>
      <circle cx="450" cy="30" r="20" fill="#ffe27a"/><circle cx="285" cy="170" r="14" fill="#ffe27a"/><circle cx="615" cy="170" r="14" fill="#ffe27a"/>
      <rect x="270" y="410" width="110" height="34" rx="8" fill="url(#gGold)"/><rect x="520" y="410" width="110" height="34" rx="8" fill="url(#gGold)"/>
      <rect x="320" y="500" width="260" height="60" rx="10" fill="url(#gGold)"/>
    </g>` +
    // king body
    `<path d="M360 285 Q450 250 540 285 L585 520 Q450 560 315 520Z" fill="#c0392b"/><path d="M432 330 H468 V540 H432Z" fill="#a82f2a" opacity=".0"/>` +
    `<path d="M395 470 Q450 500 505 470" stroke="#ffe27a" stroke-width="6" fill="none" opacity=".0"/>` +
    // hem trim
    `<path d="M318 515 Q450 555 582 515 L585 535 Q450 575 315 535Z" fill="#fff"/>` +
    `<ellipse cx="400" cy="552" rx="34" ry="14" fill="#2a2a30"/><ellipse cx="500" cy="552" rx="34" ry="14" fill="#2a2a30"/>` +
    // scepter
    `<rect x="544" y="200" width="12" height="330" rx="6" fill="#f2b632"/><circle cx="550" cy="190" r="26" fill="url(#gGold)"/><circle cx="550" cy="190" r="10" fill="#d6453d"/>` +
    arm(372,300,112,78,82,58,'#a82f2a',40,'#f6d2b0') + arm(528,300,68,78,100,52,'#a82f2a',40,'#f6d2b0') +
    ermine(450,288,92,30) +
    head(450,215,62,{skin:'#f6d2b0',hair:'#d8d4cc',style:'beard',mouth:'smile'}) +
    crownShape(450,160,1.2), {bg:''});

  // ---------- 2: king playing card ----------
  const heart = (x,y,s,c='#d6453d') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 22 C -34 -2 -26 -30 -10 -30 C -2 -30 0 -22 0 -18 C 0 -22 2 -30 10 -30 C 26 -30 34 -2 0 22Z" fill="${c}"/>`;
  const card = `<g transform="translate(450 300) rotate(5) scale(.94)" filter="url(#shadow)">
    <rect x="-180" y="-255" width="360" height="510" rx="26" fill="#fffdf6"/>
    <rect x="-180" y="-255" width="360" height="510" rx="26" fill="none" stroke="#e2d6bb" stroke-width="4"/>
    <text x="-136" y="-182" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="78" fill="#d6453d">K</text>
    ${heart(-136,-130,1.0)}
    <g transform="rotate(180)"><text x="-136" y="-182" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="78" fill="#d6453d">K</text>${heart(-136,-130,1.0)}</g>
    <rect x="-90" y="-170" width="180" height="340" rx="16" fill="#f7e7b8" stroke="#d6453d" stroke-width="6"/>
    <path d="M-90 100 Q0 60 90 100 V154 Q90 170 74 170 H-74 Q-90 170 -90 154Z" fill="#d6453d"/>
    ${ermine(0,86,64,20)}
    ${head(0,0,60,{skin:'#f6d2b0',hair:'#8a5a3b',style:'beard'})}
    ${crownShape(0,-52,1.15)}
  </g>`;
  const p2 = wrap(L.rays(450,300,16,800,'#ffffff',.14) + card, {bg: L.bgPlain('#1f7a52','#0f4d33')});

  // ---------- 3: domed roof ----------
  const ribs = [-1,-.66,-.33,0,.33,.66,1].map(k=>`<path d="M${450+k*230} 330 Q ${450+k*230*0.85} 150 450 70" stroke="#ffe27a" stroke-width="7" fill="none" opacity=".8"/>`).join('');
  const p3 = wrap(
    L.bgSky() + L.cloud(130,120,1.3) + L.cloud(780,100,1.1) +
    `<g filter="url(#shadow)">
      <rect x="445" y="20" width="10" height="60" fill="#f2b632"/><circle cx="450" cy="20" r="14" fill="url(#gGold)"/>
      <path d="M220 340 A230 270 0 0 1 680 340Z" fill="#2aa6a0"/>
      <path d="M220 340 A230 270 0 0 1 450 70 L450 340Z" fill="#fff" opacity=".12"/>
      ${ribs}
      <path d="M215 330 H685 V362 H215Z" fill="#f2b632"/>
      <rect x="240" y="362" width="420" height="110" fill="#f1ece0"/>
      ${[270,350,430,510,590].map(x=>`<rect x="${x}" y="384" width="42" height="68" rx="21" fill="#7aa6d4"/>`).join('')}
      <rect x="150" y="472" width="600" height="40" fill="#d9d2c0"/><rect x="120" y="512" width="660" height="40" fill="#c9c2ae"/>
    </g>`, {bg:''});

  // ---------- 4: glass dome over an object ----------
  const p4 = wrap(
    `<ellipse cx="450" cy="545" rx="300" ry="26" fill="#000" opacity=".2"/>
    <!-- stand -->
    <g filter="url(#soft)"><rect x="190" y="470" width="520" height="40" rx="14" fill="#a8703d"/><rect x="170" y="500" width="560" height="34" rx="14" fill="#8a5a3b"/></g>
    <!-- cake -->
    <g filter="url(#soft)"><rect x="320" y="390" width="260" height="84" rx="12" fill="#6b3a1e"/><rect x="320" y="426" width="260" height="14" fill="#fff4dc"/><path d="M320 392 Q335 372 355 392 Q375 372 395 392 Q415 372 435 392 Q455 372 475 392 Q495 372 515 392 Q535 372 555 392 L580 392 V400 H320Z" fill="#fff4dc"/><rect x="320" y="380" width="260" height="20" rx="10" fill="#8a4a26"/><circle cx="450" cy="370" r="20" fill="#d6453d"/><path d="M452 352 Q462 330 476 322" stroke="#4caf6a" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <!-- glass dome -->
    <path d="M230 480 C 230 150 330 100 450 100 C 570 100 670 150 670 480Z" fill="#cfeaff" opacity=".35"/>
    <path d="M230 480 C 230 150 330 100 450 100 C 570 100 670 150 670 480" fill="none" stroke="#ffffff" stroke-width="9" opacity=".9" stroke-linecap="round"/>
    <path d="M268 420 C 262 250 300 170 372 140" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".7"/>
    <path d="M620 330 C 624 260 612 220 592 188" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>
    <rect x="220" y="470" width="460" height="18" rx="8" fill="#e8eef5" opacity=".95"/>
    <circle cx="450" cy="90" r="22" fill="#e8eef5"/><circle cx="450" cy="90" r="22" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/>`, {bg: L.bgPlain('#ffe9d2','#f3bd94')});
  return [p1,p2,p3,p4];
};
