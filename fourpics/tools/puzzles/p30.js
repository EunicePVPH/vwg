module.exports = (L) => {
  const C = L.C;
  const fish = (x, y, s, col, col2, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M60 0 L112 -34 Q100 0 112 34Z" fill="${col2}"/>
    <path d="M-10 -34 Q 10 -66 40 -34Z" fill="${col2}"/>
    <ellipse cx="0" cy="0" rx="76" ry="40" fill="${col}"/>
    <path d="M-76 0 Q -70 -20 -50 -30 Q -40 0 -50 30 Q -70 20 -76 0Z" fill="#fff" opacity=".18"/>
    <ellipse cx="-4" cy="14" rx="60" ry="20" fill="#fff" opacity=".28"/>
    <path d="M24 -30 q 12 30 0 60" stroke="${col2}" stroke-width="5" fill="none" opacity=".6"/>
    <circle cx="-48" cy="-8" r="9" fill="#fff"/><circle cx="-50" cy="-8" r="5" fill="#14213d"/></g>`;

  // 1: fishing net with fish
  const bag = 'M190 150 Q 170 450 450 545 Q 730 450 710 150Z';
  const p1 = L.wrap(
    `<defs><clipPath id="pic30-bag"><path d="${bag}"/></clipPath>
     <pattern id="pic30-mesh" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 H46 M0 0 V46" stroke="#7a4b2a" stroke-width="5" fill="none"/></pattern></defs>` +
    `<path d="M450 20 L 200 150 M450 20 L 700 150 M450 20 L 450 120" stroke="${C.brownD}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="450" cy="26" r="16" fill="none" stroke="${C.brownD}" stroke-width="8"/>` +
    `<path d="${bag}" fill="#d9ecff" opacity=".35"/>` +
    `<g clip-path="url(#pic30-bag)">` +
      fish(380, 330, 1.0, C.orange, C.red, false) + fish(540, 260, 0.95, C.teal, C.blueD, true) + fish(470, 440, 0.9, C.yellow, C.goldD, false) + fish(330, 220, 0.7, C.pink, C.red, true) +
      `<rect x="150" y="140" width="600" height="420" fill="url(#pic30-mesh)"/>` +
    `</g>` +
    `<path d="${bag}" fill="none" stroke="#7a4b2a" stroke-width="8" stroke-linejoin="round"/>` +
    `<ellipse cx="450" cy="150" rx="262" ry="30" fill="none" stroke="${C.brown}" stroke-width="18"/>` +
    `<ellipse cx="450" cy="150" rx="262" ry="30" fill="none" stroke="${C.woodL}" stroke-width="5" stroke-dasharray="14 10"/>`,
    { bg: L.rect(0,0,900,600,'url(#gWater)') + [[90,480,18],[130,420,10],[800,120,14],[840,200,9],[70,160,12],[820,470,20]].map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#fff" opacity=".3"/>`).join('') });

  // 2: rooster crowing
  const feather = (a, col, len = 190) => `<g transform="rotate(${a})"><path d="M0 0 Q ${len*0.5} -34 ${len} 0 Q ${len*0.5} 34 0 0Z" fill="${col}"/></g>`;
  const rooster = `<g transform="translate(450 290) scale(1.02)">` +
    `<g transform="translate(120 10)">${feather(-70, C.greenD)}${feather(-48, C.teal, 210)}${feather(-26, C.blue, 200)}${feather(-5, C.orange, 190)}${feather(16, C.red, 170)}</g>` +
    `<rect x="-52" y="130" width="14" height="100" rx="6" fill="${C.goldD}"/><rect x="18" y="130" width="14" height="100" rx="6" fill="${C.goldD}"/>` +
    `<path d="M-95 230 h70 M-25 230 h70" stroke="${C.goldD}" stroke-width="14" stroke-linecap="round"/>` +
    `<ellipse cx="0" cy="50" rx="150" ry="108" fill="${C.orange}" filter="url(#soft)"/>` +
    `<path d="M-110 -40 Q -140 -110 -118 -150 L -70 -150 Q -56 -60 20 -30 Z" fill="${C.orange}"/>` +
    `<ellipse cx="-62" cy="30" rx="70" ry="76" fill="${C.red}"/>` +
    `<path d="M-30 20 Q 50 -10 150 20 Q 120 130 20 140 Q -40 110 -30 20Z" fill="${C.redD}" opacity=".9"/>` +
    `<path d="M-10 60 Q 60 40 120 62" stroke="#fff" stroke-width="5" fill="none" opacity=".3" stroke-linecap="round"/>` +
    // head
    `<circle cx="-112" cy="-160" r="54" fill="${C.orange}"/>` +
    `<path d="M-140 -200 q -6 -40 18 -46 q 6 -26 30 -14 q 24 -10 28 20 q 8 24 -6 40Z" fill="${C.red}"/>` +
    `<path d="M-128 -128 q 0 60 -22 60 q -22 -2 -14 -50Z" fill="${C.red}" transform="translate(10 6)"/>` +
    `<path d="M-160 -176 L -222 -196 L -162 -158Z" fill="${C.yellow}"/><path d="M-160 -150 L -214 -128 L -158 -138Z" fill="${C.goldD}"/>` +
    `<circle cx="-118" cy="-172" r="11" fill="#fff"/><circle cx="-121" cy="-172" r="6" fill="#14213d"/>` +
    `</g>`;
  const p2 = L.wrap(
    `<circle cx="450" cy="470" r="230" fill="url(#gGlow)"/>` + L.sun(450, 470, 100) + L.rays(450, 470, 18, 800, '#fff4c8', .25) +
    `<path d="M0 470 Q 300 400 520 450 T 900 430 V600 H0Z" fill="#6aa956"/><path d="M0 540 Q 300 480 600 530 T 900 520 V600 H0Z" fill="#4c8f45"/>` +
    rooster +
    // sound arcs
    `<g stroke="${C.red}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"><path d="M180 76 q -26 20 -22 52"/><path d="M146 54 q -48 40 -42 96"/><path d="M114 32 q -70 60 -62 138"/></g>`,
    { bg: L.bgDawn() });

  // 3: pair of large antique keys
  const key = (col, rot) => `<g transform="translate(450 310) rotate(${rot}) scale(1.55)" filter="url(#shadow)">
    <path d="M-190 0 a 56 56 0 1 0 112 0 a 56 56 0 1 0 -112 0Z M-168 0 a 34 34 0 1 1 68 0 a 34 34 0 1 1 -68 0Z" fill-rule="evenodd" fill="${col}"/>
    <circle cx="-134" cy="-72" r="20" fill="${col}"/><circle cx="-134" cy="72" r="20" fill="${col}"/><circle cx="-206" cy="0" r="20" fill="${col}"/>
    <rect x="-80" y="-12" width="262" height="24" rx="8" fill="${col}"/>
    <rect x="-70" y="-20" width="16" height="40" rx="6" fill="${col}"/><rect x="-36" y="-17" width="12" height="34" rx="5" fill="${col}"/>
    <path d="M120 12 H182 V58 H162 V40 H146 V70 H120Z" fill="${col}"/>
    <rect x="-80" y="-9" width="262" height="6" rx="3" fill="#fff" opacity=".35"/></g>`;
  const p3 = L.wrap(
    `<circle cx="450" cy="310" r="330" fill="url(#gGlow)" opacity=".35"/>` + key('url(#gMetal)', 142) + key('url(#gGold)', 38),
    { bg: L.rect(0,0,900,600,'url(#gNight)') + `<defs><radialGradient id="pic30-vig" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#4d5fa8" stop-opacity=".7"/><stop offset="1" stop-color="#0b1233" stop-opacity="0"/></radialGradient></defs>` + L.rect(0,0,900,600,'url(#pic30-vig)') });

  // 4: small fishing boat by the shore
  const p4 = L.wrap(
    L.sun(750, 110, 46) + L.cloud(190, 100, 1.1) + L.cloud(560, 60, .7) +
    `<path d="M0 290 Q 200 250 400 285 T 900 270 V330 H0Z" fill="#6b9a78" opacity=".7"/>` +
    L.rect(0, 300, 900, 300, 'url(#gWater)') +
    `<path d="M0 560 Q 250 470 560 520 Q 780 548 900 500 V600 H0Z" fill="url(#gSand)"/>` +
    `<path d="M0 560 Q 250 470 560 520 Q 780 548 900 500" fill="none" stroke="#fff" stroke-width="10" opacity=".7"/>` +
    // boat
    `<ellipse cx="450" cy="468" rx="290" ry="22" fill="#0b3a70" opacity=".3"/>` +
    `<g filter="url(#shadow)"><path d="M130 330 H770 Q 740 450 620 462 H 290 Q 170 450 130 330Z" fill="${C.blue}"/>` +
    `<path d="M130 330 H770 L 764 362 H 136Z" fill="${C.red}"/><path d="M140 374 H 760 Q 752 400 738 420 H 162 Q 148 400 140 374Z" fill="#fff" opacity=".9"/></g>` +
    `<rect x="440" y="130" width="14" height="210" fill="${C.brownD}"/><path d="M454 140 L 640 320 H 454Z" fill="#fffdf6" filter="url(#soft)"/><path d="M440 150 L 330 320 H 440Z" fill="#f2e6c8"/>` +
    `<path d="M300 340 L 160 430" stroke="${C.brown}" stroke-width="14" stroke-linecap="round"/><ellipse cx="150" cy="438" rx="12" ry="30" fill="${C.woodL}" transform="rotate(45 150 438)"/>` +
    `<path d="M0 470 Q 120 448 250 472 T 520 470 T 900 470 V520 H0Z" fill="#4fb0e8" opacity=".55"/>` +
    L.palm(810, 560, .9),
    { bg: L.bgSky() });
  return [p1, p2, p3, p4];
};
