module.exports = (L) => {
  const C = L.C;
  let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const flake = (x, y, s, rot) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${rot.toFixed(0)}) scale(${s})"><ellipse cx="2" cy="4" rx="16" ry="9" fill="#000" opacity=".15"/><path d="M-16 0 Q -10 -11 2 -9 Q 16 -9 17 2 Q 10 11 -4 9 Q -15 8 -16 0Z" fill="#fffaf0"/><path d="M-8 -2 Q 0 -6 8 -2" stroke="#e9dcc0" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;

  // 1: desert campsite at dawn
  const tent = (x, y, s, col, col2) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#soft)"><path d="M-150 0 L-10 -150 L10 -150 L150 0Z" fill="${col}"/><path d="M-10 -150 L10 -150 L150 0 H30 Z" fill="${col2}" opacity=".55"/><path d="M-46 0 L0 -92 L46 0Z" fill="#3a2418"/><path d="M-4 -92 V-168" stroke="${C.brownD}" stroke-width="7"/><path d="M-150 0 H150" stroke="${C.brownD}" stroke-width="8" stroke-linecap="round"/></g>`;

  const p1 = L.wrap(
    L.rays(450, 330, 16, 800, '#fff2c0', .22) + L.sun(450, 345, 70) +
    `<path d="M0 360 Q 200 300 420 350 T 900 330 V600 H0Z" fill="#e8c48a"/>` +
    `<path d="M0 420 Q 260 360 560 420 T 900 400 V600 H0Z" fill="#dcb072"/>` +
    tent(260, 470, .85, '#a8714a', '#5e3b24') + tent(650, 455, .78, '#b9835a', '#6b4328') +
    `<path d="M0 500 Q 300 450 600 500 T 900 490 V600 H0Z" fill="#cf9d5c"/>` +
    tent(450, 540, 1.05, '#c58b52', '#7a4b2a') +
    // campfire
    `<g transform="translate(715 580)"><ellipse cx="0" cy="6" rx="70" ry="12" fill="#000" opacity=".2"/><rect x="-54" y="-12" width="108" height="16" rx="8" fill="${C.brownD}" transform="rotate(-8)"/><rect x="-54" y="-12" width="108" height="16" rx="8" fill="${C.brown}" transform="rotate(8)"/><path d="M0 -14 Q -36 -46 -10 -90 Q 0 -60 20 -76 Q 44 -44 0 -14Z" fill="${C.orange}"/><path d="M0 -16 Q -18 -38 0 -60 Q 20 -40 0 -16Z" fill="${C.yellow}"/></g>`,
    { bg: L.bgDawn() });

  // 2: small white flakes on dry ground
  let fl = '';
  const pts = [];
  for (let tries = 0; pts.length < 46 && tries < 3000; tries++) {
    const x = 50 + rnd() * 800, y = 50 + rnd() * 500, s = 0.8 + rnd() * 0.9;
    if (pts.every(p => Math.hypot(p[0] - x, p[1] - y) > 62 * Math.max(s, p[2]) * 0.8)) pts.push([x, y, s, rnd() * 180]);
  }
  pts.forEach(p => fl += flake(p[0], p[1], p[2], p[3]));
  const crack = (d) => `<path d="${d}" stroke="#9a6d3a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
  const p2 = L.wrap(
    crack('M-10 120 L 120 170 L 210 140 L 330 220 L 440 200 L 560 270 L 700 250 L 910 330') +
    crack('M330 220 L 300 330 L 360 420 L 330 520 L 380 620') + crack('M560 270 L 600 380 L 700 440 L 760 540 L 740 620') + crack('M120 170 L 90 280 L 20 340') + crack('M-10 420 L 100 450 L 200 430 L 300 470') +
    crack('M440 200 L 470 90 L 430 -10') + fl,
    { bg: L.rect(0, 0, 900, 600, 'url(#gSand)') + `<rect width="900" height="600" fill="#b5803f" opacity=".35"/>` });

  // 3: basket containing small pale flakes
  let heap = '';
  const hp = [];
  for (let tries = 0; hp.length < 34 && tries < 4000; tries++) {
    const x = 270 + rnd() * 360, y = 190 + rnd() * 190, s = 1.0 + rnd() * 0.5;
    const dx = (x - 450) / 190, dy = (y - 380) / 190;
    if (dx * dx + dy * dy > 1) continue;
    if (hp.every(p => Math.hypot(p[0] - x, p[1] - y) > 40)) hp.push([x, y, s, rnd() * 180]);
  }
  hp.sort((a, b) => a[1] - b[1]).forEach(p => heap += flake(p[0], p[1], p[2], p[3]));
  let weave = '';
  for (let i = 0; i < 6; i++) weave += `<path d="M${262 + i * 10} ${400 + i * 24} Q 450 ${430 + i * 24} ${638 - i * 10} ${400 + i * 24}" stroke="#7a4b2a" stroke-width="6" fill="none" opacity=".55"/>`;
  for (let i = 0; i < 11; i++) weave += `<path d="M${290 + i * 32} 390 L ${322 + i * 26} 550" stroke="#a8703d" stroke-width="5" opacity=".6"/>`;
  const p3 = L.wrap(
    L.shadowEllipse(450, 556, 260, 24, .25) +
    `<path d="M236 372 Q 450 420 664 372 L 616 548 Q 450 578 284 548Z" fill="url(#gWood)" filter="url(#shadow)"/>` +
    `<clipPath id="pic32-bk"><path d="M236 372 Q 450 420 664 372 L 616 548 Q 450 578 284 548Z"/></clipPath><g clip-path="url(#pic32-bk)">${weave}</g>` +
    `<ellipse cx="450" cy="380" rx="222" ry="46" fill="#6b4328"/>` +
    `<path d="M262 386 Q 280 190 450 176 Q 620 190 638 386 Q 450 430 262 386Z" fill="#fffaf0" filter="url(#soft)"/>` + heap +
    `<path d="M230 366 Q 450 424 670 366" stroke="#c58b52" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M236 366 Q 450 418 664 366" stroke="#e0aa6f" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>` +
    flake(150, 520, 1.1, 20) + flake(760, 505, 1.2, 140) + flake(110, 440, 1, 80) + flake(810, 440, .9, 30),
    { bg: L.bgPlain('#fbe7bf', '#eab66c') });

  // 4: Israelites gathering small pale flakes
  const stoop = (x, y, s, robe, cloth, skin) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="40" cy="4" rx="90" ry="12" fill="#000" opacity=".18"/>
    <path d="M-40 -104 H34 L60 0 H-56Z" fill="${robe}"/>
    <path d="M-4 -104 L56 -170" stroke="${robe}" stroke-width="66" stroke-linecap="round"/>
    <path d="M56 -160 L96 -78 L108 -20" stroke="${robe}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
    <circle cx="108" cy="-16" r="13" fill="${skin}"/>
    <circle cx="96" cy="-196" r="34" fill="${skin}"/>
    <path d="M60 -196 Q 62 -244 100 -234 Q 132 -224 128 -192 Q 96 -218 60 -196Z" fill="${cloth}"/>
    <path d="M58 -190 Q 46 -150 60 -130 L 74 -150Z" fill="${cloth}"/>
    <circle cx="112" cy="-194" r="4" fill="#2b2118"/>
    <g transform="translate(176 -12)"><ellipse cx="0" cy="-2" rx="44" ry="14" fill="#000" opacity=".15" transform="translate(0 10)"/><path d="M-44 -34 H44 L34 0 H-34Z" fill="${C.wood}"/><ellipse cx="0" cy="-34" rx="44" ry="11" fill="#fffaf0"/></g></g>`;
  let ground = ''; for (let i = 0; i < 16; i++) ground += flake(40 + rnd() * 820, 470 + rnd() * 110, .5 + rnd() * .3, rnd() * 180);
  const p4 = L.wrap(
    L.rays(450, 300, 16, 800, '#fff2c0', .2) + L.sun(450, 300, 56) +
    `<path d="M0 330 Q 220 280 450 320 T 900 300 V600 H0Z" fill="#e8c48a"/>` +
    tent(140, 400, .38, '#a8714a', '#5e3b24') + tent(780, 395, .34, '#b9835a', '#6b4328') +
    `<path d="M0 410 Q 300 370 600 410 T 900 400 V600 H0Z" fill="#dcb072"/>` + ground +
    stoop(70, 505, 1.02, '#5f8f7a', '#e8e0d0', C.skin[1]) +
    stoop(340, 565, 1.32, '#c0392b', '#d9b56a', C.skin[2]) +
    stoop(640, 525, 1.12, '#3d7fd6', '#e8e0d0', C.skin[3]),
    { bg: L.bgDawn() });
  return [p1, p2, p3, p4];
};
