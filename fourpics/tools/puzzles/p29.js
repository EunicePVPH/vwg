module.exports = (L) => {
  const C = L.C;
  // 1: E on alphabet block
  const p1 = L.wrap(
    `<ellipse cx="450" cy="508" rx="270" ry="26" fill="#000" opacity=".2"/>` +
    `<g transform="translate(160 470) rotate(-14)"><rect x="-55" y="-55" width="110" height="110" rx="12" fill="#6fb7ee" filter="url(#soft)"/><rect x="-42" y="-42" width="84" height="84" rx="8" fill="#4a97d8"/></g>` +
    `<g transform="translate(745 462) rotate(10)"><rect x="-60" y="-60" width="120" height="120" rx="12" fill="#8fd16f" filter="url(#soft)"/><rect x="-46" y="-46" width="92" height="92" rx="8" fill="#5bb25a"/></g>` +
    L.letterBlock('E', 450, 296, 1.95, C.red, -4),
    { bg: L.bgRoom('url(#gRoom)', '#d9a066') });

  // 2: E on flashcard
  const p2 = L.wrap(
    `<rect x="0" y="492" width="900" height="30" fill="url(#gWood)"/><rect x="0" y="522" width="900" height="78" fill="#8a5a3b"/>` +
    L.letterCard('E', 450, 270, 1.4, C.blueD, 3) +
    `<circle cx="450" cy="102" r="20" fill="${C.red}" filter="url(#soft)"/><circle cx="445" cy="97" r="6" fill="#fff" opacity=".5"/>`,
    { bg: L.rect(0,0,900,600,'#2f6f55') + `<path d="M0 0 H900 V600 H0Z" fill="url(#gGlow)" opacity=".12"/>` });

  // 3: wooden puppet with long nose
  const wood = 'url(#gWood)';
  const p3 = L.wrap(
    L.shadowEllipse(330, 572, 150, 16, .22) +
    // legs
    `<rect x="262" y="440" width="34" height="115" rx="14" fill="${C.wood}"/><rect x="346" y="440" width="34" height="115" rx="14" fill="${C.wood}"/>` +
    `<circle cx="279" cy="500" r="13" fill="${C.goldD}"/><circle cx="363" cy="500" r="13" fill="${C.goldD}"/>` +
    `<ellipse cx="270" cy="558" rx="42" ry="16" fill="#2a2a30"/><ellipse cx="372" cy="558" rx="42" ry="16" fill="#2a2a30"/>` +
    // shorts
    `<path d="M236 380 H404 L410 462 H338 L320 430 L302 462 H230Z" fill="${C.red}"/>` +
    // torso
    `<rect x="250" y="320" width="140" height="80" rx="26" fill="${C.yellow}"/>` +
    `<rect x="262" y="320" width="16" height="90" fill="${C.blue}"/><rect x="362" y="320" width="16" height="90" fill="${C.blue}"/>` +
    // arms
    `<path d="M244 340 L196 410 L200 470" stroke="${C.wood}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="476" r="22" fill="${C.woodL}"/>` +
    `<path d="M396 340 L460 400 L500 380" stroke="${C.wood}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="508" cy="376" r="22" fill="${C.woodL}"/>` +
    // collar bow
    `<path d="M320 320 L286 300 V340Z M320 320 L354 300 V340Z" fill="${C.green}"/><circle cx="320" cy="320" r="11" fill="${C.greenD}"/>` +
    // head
    `<circle cx="320" cy="205" r="118" fill="${wood}" filter="url(#soft)"/>` +
    `<path d="M240 150 q30 -10 60 0 M250 255 q40 14 90 4" stroke="${C.brown}" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>` +
    // hat
    `<path d="M214 150 Q 230 40 330 42 Q 420 48 428 150 Q 320 120 214 150Z" fill="${C.red}"/>` +
    `<path d="M214 150 Q 320 118 428 150 L 432 170 Q 320 140 210 170Z" fill="${C.redD}"/>` +
    `<path d="M386 62 Q 430 26 462 16 Q 446 62 394 88Z" fill="${C.yellow}"/>` +
    // eyes
    `<ellipse cx="282" cy="198" rx="30" ry="34" fill="#fff"/><ellipse cx="364" cy="198" rx="30" ry="34" fill="#fff"/>` +
    `<circle cx="292" cy="204" r="15" fill="${C.blueD}"/><circle cx="374" cy="204" r="15" fill="${C.blueD}"/><circle cx="296" cy="199" r="5" fill="#fff"/><circle cx="378" cy="199" r="5" fill="#fff"/>` +
    `<path d="M250 160 q30 -22 62 -2 M334 158 q32 -20 62 2" stroke="${C.brownD}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    // cheeks & mouth
    `<circle cx="252" cy="262" r="20" fill="${C.pink}" opacity=".6"/><circle cx="396" cy="262" r="20" fill="${C.pink}" opacity=".6"/>` +
    `<path d="M286 300 Q 322 332 358 300" stroke="#7a3b2a" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    // long nose
    `<path d="M322 222 L 840 262 Q 862 266 840 278 L 330 276 Q 316 250 322 222Z" fill="${C.woodL}" filter="url(#soft)"/>` +
    `<path d="M340 238 L 830 264" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>` +
    `<path d="M600 270 Q 640 220 690 214" stroke="${C.greenD}" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    `<path d="M690 214 q 10 -40 50 -44 q 2 40 -50 44Z" fill="${C.leaf}"/><path d="M640 244 q -10 -40 -52 -40 q 0 42 52 40Z" fill="${C.green}"/>`,
    { bg: L.bgPlain('#fff0c8', '#f7cf8a') });

  // 4: person hiding truth, fingers crossed behind back
  const skin = C.skin[1];
  const crossed = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` +
    // fingers (two crossing)
    `<g transform="translate(-14 -20) rotate(16)"><rect x="-15" y="-120" width="30" height="130" rx="15" fill="${skin}" stroke="#c98f63" stroke-width="3"/></g>` +
    `<g transform="translate(14 -20) rotate(-16)"><rect x="-15" y="-120" width="30" height="130" rx="15" fill="${skin}" stroke="#c98f63" stroke-width="3"/></g>` +
    // palm / fist
    `<rect x="-62" y="-30" width="124" height="110" rx="46" fill="${skin}"/>` +
    `<circle cx="-34" cy="-8" r="18" fill="#e0a97e"/><circle cx="34" cy="-8" r="18" fill="#e0a97e"/>` +
    `<rect x="-86" y="10" width="44" height="26" rx="13" fill="${skin}" transform="rotate(30 -64 24)"/>` +
    `</g>`;
  const back =
    L.shadowEllipse(450, 566, 150, 16, .22) +
    `<rect x="388" y="400" width="52" height="160" rx="22" fill="#3a4a6a"/><rect x="460" y="400" width="52" height="160" rx="22" fill="#3a4a6a"/>` +
    `<ellipse cx="410" cy="562" rx="40" ry="14" fill="#2a2a30"/><ellipse cx="490" cy="562" rx="40" ry="14" fill="#2a2a30"/>` +
    `<path d="M330 190 Q 336 150 380 140 H520 Q 564 150 570 190 L 548 420 H352Z" fill="${C.teal}" filter="url(#soft)"/>` +
    `<rect x="430" y="100" width="40" height="50" fill="${skin}"/>` +
    `<circle cx="450" cy="76" r="72" fill="${skin}"/>` +
    `<path d="M378 76 Q 376 -2 450 2 Q 524 -2 522 76 Q 520 118 450 124 Q 380 118 378 76Z" fill="#3b2a20"/>` +
    `<ellipse cx="376" cy="84" rx="12" ry="18" fill="${skin}"/><ellipse cx="524" cy="84" rx="12" ry="18" fill="${skin}"/>` +
    // arms going behind
    `<path d="M346 190 L 322 300 L 410 388" stroke="${C.teal}" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M554 190 L 578 300 L 490 388" stroke="${C.teal}" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<rect x="340" y="396" width="220" height="26" rx="13" fill="${C.brownD}"/>`;
  const p4 = L.wrap(
    `<circle cx="450" cy="300" r="250" fill="#fff" opacity=".35"/>` +
    `<g transform="translate(45 52) scale(.9)">` + back +
    `<circle cx="450" cy="402" r="52" fill="${skin}"/>` +
    crossed(450, 396, 1.4) + `</g>`,
    { bg: L.bgSpot('#e8f1ff', '#9db8e6') });
  return [p1, p2, p3, p4];
};
