module.exports = (L) => {
  const C = L.C;
  // 1: newborn baby in hospital blanket
  const stripes = (x0, x1, y) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="14" fill="${C.pink}" opacity=".85"/><rect x="${x0}" y="${y + 24}" width="${x1 - x0}" height="14" fill="#6fb7ee" opacity=".85"/>`;
  const p1 = L.wrap(
    `<ellipse cx="450" cy="552" rx="300" ry="26" fill="#000" opacity=".12"/>` +
    `<defs><clipPath id="pic35-sw"><path d="M170 560 Q 150 380 290 330 Q 450 290 610 330 Q 750 380 730 560 Q 450 600 170 560Z"/></clipPath></defs>` +
    `<path d="M170 560 Q 150 380 290 330 Q 450 290 610 330 Q 750 380 730 560 Q 450 600 170 560Z" fill="#fffdf6" filter="url(#shadow)"/>` +
    `<g clip-path="url(#pic35-sw)">${stripes(100, 800, 480)}<path d="M200 340 Q 420 420 760 360 L 800 420 Q 440 500 140 420Z" fill="#fff" stroke="#e2d6bb" stroke-width="4"/>${stripes(100, 800, 396).replace(/y="396"/g, 'y="396"')}</g>` +
    `<path d="M240 350 Q 450 430 700 350" stroke="#e2d6bb" stroke-width="5" fill="none"/>` +
    // head
    `<circle cx="308" cy="250" r="26" fill="${C.skin[0]}"/><circle cx="592" cy="250" r="26" fill="${C.skin[0]}"/><g filter="url(#soft)"><circle cx="450" cy="230" r="150" fill="${C.skin[0]}"/></g>` +
    `<path d="M300 210 Q 300 70 450 66 Q 600 70 600 210 Q 450 160 300 210Z" fill="${C.pink}"/>` +
    `<path d="M310 178 Q 450 130 590 178 L 596 202 Q 450 152 304 202Z" fill="#fff" opacity=".7"/><circle cx="450" cy="62" r="26" fill="#fff"/>` +
    `<circle cx="344" cy="278" r="28" fill="${C.pink}" opacity=".6"/><circle cx="556" cy="278" r="28" fill="${C.pink}" opacity=".6"/>` +
    `<path d="M370 238 q 22 18 44 0 M486 238 q 22 18 44 0" stroke="#3b2a20" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="450" cy="268" rx="10" ry="8" fill="#e5a98a"/><path d="M424 304 Q 450 326 476 304" stroke="#b5564a" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    '',
    { bg: L.bgPlain('#dff3ee', '#b9e0dc') + `<circle cx="450" cy="300" r="300" fill="#fff" opacity=".35"/>` });

  // 2: mother holding her just-born baby
  const sk = C.skin[2];
  const gown = '#6fa8dc';
  const p2 = L.wrap(
    `<path d="M170 600 Q 180 380 300 340 L 500 340 Q 620 380 630 600Z" fill="${gown}" filter="url(#soft)"/>` +
    `<rect x="368" y="270" width="64" height="80" rx="20" fill="${sk}"/>` +
    `<path d="M340 340 Q 400 392 460 340Z" fill="${sk}"/>` +
    L.head(400, 180, 108, { skin: sk, hair: '#2b2118', style: 'long', eyes: 'closed' }) +
    // baby bundle
    `<g transform="translate(400 440) rotate(-8)" filter="url(#shadow)"><rect x="-170" y="-92" width="340" height="184" rx="88" fill="#fffdf6"/><rect x="-170" y="-14" width="340" height="16" fill="${C.pink}" opacity=".85"/><rect x="-170" y="20" width="340" height="16" fill="#6fb7ee" opacity=".85"/></g>` +
    `<g transform="translate(300 408) rotate(-8)"><circle cx="0" cy="0" r="64" fill="${C.skin[0]}" filter="url(#soft)"/><path d="M-64 -6 Q -64 -68 0 -70 Q 64 -68 64 -6 Q 0 -36 -64 -6Z" fill="${C.pink}"/><path d="M-24 12 q 10 10 20 0 M12 12 q 10 10 20 0" stroke="#3b2a20" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-36" cy="30" r="10" fill="${C.pink}" opacity=".6"/><circle cx="40" cy="30" r="10" fill="${C.pink}" opacity=".6"/><path d="M-8 38 Q 4 46 16 38" stroke="#b5564a" stroke-width="4" fill="none" stroke-linecap="round"/></g>` +
    // arms cradling
    `<path d="M236 380 Q 196 520 300 556 L 380 566" stroke="${gown}" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M564 380 Q 604 510 520 552 L 440 566" stroke="${gown}" stroke-width="62" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="394" cy="566" r="30" fill="${sk}"/><circle cx="436" cy="566" r="30" fill="${sk}"/>`,
    { bg: L.rect(0, 0, 900, 600, '#cfeee6') + `<rect x="640" y="70" width="210" height="190" rx="14" fill="#fff" opacity=".85"/><rect x="654" y="84" width="182" height="162" rx="8" fill="#bfe3f7"/><path d="M745 84 V246 M654 165 H836" stroke="#fff" stroke-width="8"/>` + `<circle cx="120" cy="140" r="70" fill="#fff" opacity=".35"/>` });

  // 3: arrow pointing right
  const p3 = L.wrap(
    `<ellipse cx="460" cy="500" rx="360" ry="22" fill="#000" opacity=".15"/>` +
    `<defs><linearGradient id="pic35-ar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0883e"/><stop offset="1" stop-color="#d6453d"/></linearGradient></defs>` +
    `<path d="M70 230 H540 V110 L850 300 L540 490 V370 H70Z" fill="url(#pic35-ar)" stroke="#a82f2a" stroke-width="0" filter="url(#shadow)" stroke-linejoin="round"/>` +
    `<path d="M70 230 H540 V250 H70Z" fill="#fff" opacity=".25"/>` +
    `<path d="M540 110 L850 300 L540 300Z" fill="#fff" opacity=".15"/>`,
    { bg: L.bgSpot('#ffffff', '#cfdceb') });

  // 4: road sign showing a right turn
  const p4 = L.wrap(
    // road
    `<path d="M420 360 L 480 360 L 640 600 H 260Z" fill="#555c66"/><path d="M450 380 V600" stroke="#fff" stroke-width="8" stroke-dasharray="26 26" opacity=".0"/>` +
    // pole
    `<rect x="438" y="380" width="24" height="220" fill="url(#gMetal)"/>` +
    `<g transform="translate(450 235)" filter="url(#shadow)"><rect x="-176" y="-176" width="352" height="352" rx="34" fill="#fff" transform="rotate(45)"/><rect x="-162" y="-162" width="324" height="324" rx="26" fill="${C.yellow}" transform="rotate(45)"/><rect x="-146" y="-146" width="292" height="292" rx="18" fill="none" stroke="${C.black}" stroke-width="9" transform="rotate(45)"/>` +
    `<g transform="scale(1.5)"><path d="M-24 62 V-6 Q -24 -42 12 -42 H 22" stroke="${C.black}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 -74 L20 -10 L72 -42Z" fill="${C.black}" stroke="${C.black}" stroke-width="6" stroke-linejoin="round"/></g></g>`,
    { bg: L.bgSky() + L.hills(430, '#74c267', '#4fa456') + L.cloud(150, 110, 1) + L.cloud(740, 80, .8) });
  return [p1, p2, p3, p4];
};
