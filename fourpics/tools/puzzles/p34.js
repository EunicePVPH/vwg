module.exports = (L) => {
  const C = L.C;
  // 1: queen's royal crown on cushion
  const gem = (x, y, r, col) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .3}" fill="#fff" opacity=".6"/>`;
  const p1 = L.wrap(
    `<ellipse cx="450" cy="470" rx="300" ry="60" fill="#000" opacity=".25"/>` +
    `<path d="M150 440 Q 450 400 750 440 Q 790 480 740 520 Q 450 570 160 520 Q 110 480 150 440Z" fill="#7e5bc0" filter="url(#shadow)"/>` +
    `<path d="M150 440 Q 450 400 750 440" stroke="${C.gold}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M160 520 Q 450 570 740 520" stroke="${C.gold}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>` +
    `<path d="M150 440 Q 450 480 750 440 Q 450 520 150 440Z" fill="#5b3f95" opacity=".6"/>` +
    // crown
    `<g transform="translate(450 440) scale(1.45)" filter="url(#shadow)">` +
    `<path d="M-170 0 L-196 -150 L-104 -80 L-56 -200 L0 -96 L56 -200 L104 -80 L196 -150 L170 0Z" fill="url(#gGold)"/>` +
    `<path d="M-170 0 L-196 -150 L-104 -80 L-56 -200 L0 -96 L56 -200 L104 -80 L196 -150 L170 0Z" fill="none" stroke="${C.goldD}" stroke-width="4" stroke-linejoin="round"/>` +
    `<rect x="-180" y="-12" width="360" height="62" rx="14" fill="url(#gGold)"/><rect x="-180" y="-12" width="360" height="10" rx="5" fill="#fff" opacity=".4"/>` +
    [[-196, -150], [-56, -200], [56, -200], [196, -150]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="#fff" stroke="${C.goldD}" stroke-width="4"/>`).join('') +
    `<circle cx="0" cy="-104" r="15" fill="#fff" stroke="${C.goldD}" stroke-width="4"/>` +
    gem(0, 20, 20, C.red) + gem(-90, 20, 15, C.blue) + gem(90, 20, 15, C.blue) + gem(-150, 20, 11, C.green) + gem(150, 20, 11, C.green) + `</g>`,
    { bg: L.rect(0, 0, 900, 600, '#7d1f2c') + `<defs><radialGradient id="pic34-g1" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ff9a6a" stop-opacity=".5"/><stop offset="1" stop-color="#7d1f2c" stop-opacity="0"/></radialGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#pic34-g1)') });

  // 2: golden scepter extended
  const p2 = L.wrap(
    `<path d="M-30 640 L 150 470 L 240 410" stroke="#7e5bc0" stroke-width="130" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-30 640 L 150 470" stroke="#9a78d8" stroke-width="40" fill="none" opacity=".5" stroke-linecap="round"/>` +
    `<g transform="translate(236 410) rotate(-28)" filter="url(#shadow)">` +
    `<rect x="-130" y="-19" width="670" height="38" rx="14" fill="url(#gGold)"/><rect x="-130" y="-19" width="670" height="9" rx="4" fill="#fff" opacity=".45"/>` +
    `<rect x="190" y="-24" width="26" height="48" rx="8" fill="${C.goldD}"/><rect x="380" y="-22" width="22" height="44" rx="8" fill="${C.goldD}"/>` +
    `<circle cx="590" cy="0" r="64" fill="url(#gGold)"/>` +
    `<path d="M590 -60 L 606 -122 L 590 -106 L 574 -122Z" fill="url(#gGold)"/><path d="M650 0 L 696 -20 L 680 0 L 696 20Z" fill="url(#gGold)"/><path d="M590 60 L 606 122 L 590 106 L 574 122Z" fill="url(#gGold)"/>` +
    `<circle cx="590" cy="0" r="30" fill="${C.red}"/><circle cx="582" cy="-8" r="8" fill="#fff" opacity=".6"/>` +
    `</g>` +
    // cuff and hand
    `<g transform="translate(200 440) rotate(-40)"><rect x="-30" y="-62" width="34" height="124" rx="10" fill="${C.gold}"/></g>` +
    `<circle cx="248" cy="404" r="38" fill="${C.skin[1]}"/><rect x="226" y="372" width="30" height="20" rx="10" fill="${C.skin[1]}" transform="rotate(-28 240 380)"/>`,
    { bg: L.rect(0, 0, 900, 600, 'url(#gNight)') + `<defs><radialGradient id="pic34-g2" cx=".6" cy=".3" r=".7"><stop offset="0" stop-color="#9a6fe0" stop-opacity=".8"/><stop offset="1" stop-color="#2d2a6b" stop-opacity="0"/></radialGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#pic34-g2)') });

  // 3: lavish royal banquet table
  const goblet = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -90 H30 Q 30 -30 0 -22 Q -30 -30 -30 -90Z" fill="url(#gGold)"/><path d="M-27 -80 H27 Q 26 -64 20 -56 H-20 Q -26 -64 -27 -80Z" fill="${C.redD}"/><rect x="-5" y="-24" width="10" height="26" fill="${C.goldD}"/><ellipse cx="0" cy="2" rx="28" ry="8" fill="url(#gGold)"/></g>`;
  const candle = (x) => `<g transform="translate(${x} 336)"><rect x="-8" y="-210" width="16" height="200" fill="url(#gGold)"/><ellipse cx="0" cy="-8" rx="36" ry="10" fill="url(#gGold)"/><rect x="-26" y="-226" width="52" height="14" rx="6" fill="url(#gGold)"/><rect x="-9" y="-266" width="18" height="44" rx="4" fill="#fff4dc"/><path d="M0 -312 Q -16 -290 0 -270 Q 16 -290 0 -312Z" fill="${C.orange}"/><path d="M0 -296 Q -7 -284 0 -274 Q 7 -284 0 -296Z" fill="${C.yellow}"/></g>`;
  const p3 = L.wrap(
    // curtains
    `<path d="M0 0 H150 Q 120 200 160 470 H0Z" fill="#7d1f2c"/><path d="M900 0 H750 Q 780 200 740 470 H900Z" fill="#7d1f2c"/><path d="M0 0 H150 Q 130 100 110 160 Q 60 100 0 120Z" fill="#a82f2a" opacity=".7"/>` +
    `<path d="M0 0 H900 V60 Q 800 100 700 60 Q 600 100 500 60 Q 400 100 300 60 Q 200 100 100 60 Q 50 80 0 60Z" fill="${C.gold}" opacity=".0"/>` +
    candle(110) + candle(790) +
    // table
    `<rect x="40" y="330" width="820" height="26" rx="8" fill="#fff4dc" filter="url(#shadow)"/>` +
    `<path d="M60 356 H840 V536 H60Z" fill="#a82f2a"/><path d="M60 356 H840 V380 H60Z" fill="#7d1f2c" opacity=".6"/>` +
    `<path d="M60 520 H840 V540 H60Z" fill="${C.gold}"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${95 + i * 72} 380 L ${131 + i * 72} 520 L ${59 + i * 72} 520Z" fill="#fff" opacity=".07"/>`).join('') +
    // central roast
    `<ellipse cx="450" cy="326" rx="170" ry="26" fill="url(#gMetal)"/><ellipse cx="450" cy="318" rx="140" ry="18" fill="#e9eef2"/>` +
    `<ellipse cx="450" cy="262" rx="104" ry="62" fill="#b9652c"/><ellipse cx="430" cy="244" rx="64" ry="30" fill="#d98a45" opacity=".7"/>` +
    `<g><rect x="338" y="260" width="34" height="62" rx="16" fill="#b9652c" transform="rotate(30 355 290)"/><circle cx="326" cy="306" r="13" fill="#f6ead2"/><rect x="528" y="260" width="34" height="62" rx="16" fill="#b9652c" transform="rotate(-30 545 290)"/><circle cx="574" cy="306" r="13" fill="#f6ead2"/></g>` +
    `<circle cx="402" cy="296" r="14" fill="${C.green}"/><circle cx="498" cy="300" r="14" fill="${C.red}"/><circle cx="450" cy="304" r="12" fill="${C.leaf}"/>` +
    // fruit bowl
    `<path d="M200 300 H318 Q 310 336 259 336 Q 208 336 200 300Z" fill="url(#gGold)"/><circle cx="232" cy="288" r="22" fill="${C.red}"/><circle cx="276" cy="280" r="22" fill="${C.leaf}"/><circle cx="296" cy="294" r="19" fill="${C.orange}"/><circle cx="252" cy="268" r="18" fill="${C.purple}"/><circle cx="270" cy="260" r="16" fill="${C.purple}"/><circle cx="236" cy="262" r="15" fill="${C.purple}"/>` +
    // goblets + bread
    goblet(612, 336, 1.3) + goblet(676, 336, 1.3) +
    `<ellipse cx="770" cy="312" rx="56" ry="26" fill="#d9a066"/><path d="M730 304 l16 -14 M762 296 l16 -14 M790 306 l16 -14" stroke="#a8703d" stroke-width="5" stroke-linecap="round"/>`,
    { bg: L.rect(0, 0, 900, 600, '#f3d9a4') + `<rect x="0" y="470" width="900" height="130" fill="#8a5a3b"/><path d="M300 0 V300 M600 0 V300" stroke="#e0aa6f" stroke-width="30" opacity=".6"/><path d="M300 100 Q 450 20 600 100" stroke="#e0aa6f" stroke-width="22" fill="none" opacity=".6"/>` });

  // 4: ancient Persian palace
  const col = (x, y, h) => `<g transform="translate(${x} ${y})"><rect x="-22" y="${-h}" width="44" height="${h}" fill="#e6dccb"/><rect x="-22" y="${-h}" width="14" height="${h}" fill="#fff" opacity=".35"/><rect x="2" y="${-h}" width="20" height="${h}" fill="#9c9486" opacity=".35"/><rect x="-30" y="-14" width="60" height="14" rx="3" fill="#cfc8ba"/><rect x="-28" y="${-h - 10}" width="56" height="12" fill="#cfc8ba"/><circle cx="-26" cy="${-h - 28}" r="18" fill="#cfc8ba"/><circle cx="26" cy="${-h - 28}" r="18" fill="#cfc8ba"/><circle cx="-26" cy="${-h - 28}" r="8" fill="#9c9486"/><circle cx="26" cy="${-h - 28}" r="8" fill="#9c9486"/><rect x="-44" y="${-h - 52}" width="88" height="26" rx="3" fill="#e6dccb"/></g>`;
  const p4 = L.wrap(
    L.sun(780, 90, 42) + L.cloud(190, 90, 1) +
    L.mountains(380, '#a9b4c7', '#8d9ab3', true) +
    // platform
    `<path d="M40 540 L80 400 H820 L860 540Z" fill="url(#gStone)"/>` +
    `<rect x="100" y="130" width="700" height="40" rx="4" fill="#cfc8ba" filter="url(#soft)"/><rect x="100" y="110" width="700" height="24" rx="4" fill="${C.blueD}"/><path d="M100 122 H800" stroke="${C.gold}" stroke-width="6"/>` +
    `<rect x="120" y="170" width="660" height="230" fill="#3a2a2a"/>` +
    `<rect x="140" y="200" width="620" height="200" fill="#5c3a2a"/>` +
    [0,1,2,3,4,5,6].map(i => col(170 + i * 93, 400, 150)).join('') +
    // stairs
    [0, 1, 2, 3, 4].map(i => `<path d="M${300 - i * 22} ${400 + i * 28} H${600 + i * 22} V${428 + i * 28} H${300 - i * 22}Z" fill="${i % 2 ? '#cfc8ba' : '#e6dccb'}"/>`).join('') +
    `<rect x="40" y="540" width="820" height="60" fill="#d9b877"/><path d="M0 560 H900 V600 H0Z" fill="#d9b877"/>` +
    L.palm(60, 560, .9) + L.palm(850, 560, .9),
    { bg: L.bgSky() });
  return [p1, p2, p3, p4];
};
