module.exports = (L) => {
  const { C, wrap, person, cloud, hills, sun, rect, shadowEllipse, head } = L;
  const BR = `<linearGradient id="p38-br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7d58a"/><stop offset=".5" stop-color="#d49a47"/><stop offset="1" stop-color="#9a6226"/></linearGradient>`;
  const defs = `<defs>${BR}<linearGradient id="p38-wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c58b52"/><stop offset=".5" stop-color="#e0aa6f"/><stop offset="1" stop-color="#8a5a3b"/></linearGradient><linearGradient id="p38-st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d3d6da"/><stop offset=".6" stop-color="#9aa1aa"/><stop offset="1" stop-color="#6c747d"/></linearGradient><linearGradient id="p38-fe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9edf1"/><stop offset=".5" stop-color="#aab4bf"/><stop offset="1" stop-color="#6f7a87"/></linearGradient></defs>`;

  // helmet drawn in local coords centered at (0,0) head-center, r=44 => scale k
  const helmet = (cx, cy, k, face) => `<g transform="translate(${cx} ${cy}) scale(${k})">
    <path d="M-38 -62 Q 0 -128 38 -62Z" fill="#c0392b"/>
    <path d="M-50 -2 Q -52 -78 0 -84 Q 52 -78 50 -2 L 50 6 Q 50 14 42 14 H-42 Q-50 14 -50 6Z" fill="url(#p38-br)"/>
    <path d="M-40 -8 H40 V-24 H-40Z" fill="#9a6226" opacity=".0"/>
    ${face ? `<path d="M-34 -10 H34 V44 Q34 54 24 54 H-24 Q-34 54 -34 44Z" fill="${face}"/><circle cx="-16" cy="8" r="4.5" fill="#2b2118"/><circle cx="16" cy="8" r="4.5" fill="#2b2118"/><path d="M-12 36 H12" stroke="#7a3b2a" stroke-width="4" stroke-linecap="round"/><path d="M-26 -2 L-8 4 M26 -2 L8 4" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/>` : `<path d="M-34 -10 H34 V44 Q34 54 24 54 H-24 Q-34 54 -34 44Z" fill="#3a2a22"/>`}
    <rect x="-7" y="-12" width="14" height="46" rx="6" fill="url(#p38-br)"/>
    <path d="M-50 -8 H-30 V50 Q-30 62 -42 58 Q-52 54 -52 40Z M50 -8 H30 V50 Q30 62 42 58 Q52 54 52 40Z" fill="url(#p38-br)"/>
    <path d="M-50 -22 Q 0 -34 50 -22" stroke="#9a6226" stroke-width="5" fill="none"/>
    <path d="M-34 -58 Q-20 -76 -6 -78" stroke="#fff" stroke-width="6" opacity=".4" fill="none" stroke-linecap="round"/>
  </g>`;

  // 1. Towering armored warrior beside a much smaller figure
  const p1 = (() => {
    let s = defs;
    s += cloud(160, 100, .9, '#fff', .85) + cloud(640, 80, .7, '#fff', .75);
    s += `<path d="M0 430 Q 200 350 420 420 T 900 390 V600 H0Z" fill="#d7b878"/><rect x="0" y="500" width="900" height="100" fill="#c19c5c"/>`;
    // giant
    const gx = 270, gy = 592, gs = 1.45;
    s += `<g filter="url(#soft)">` + person(gx, gy, gs, { shirt: '#b7843f', sleeve: '#b7843f', pants: '#8a6a3c', skin: C.skin[2], style: 'bald', mouth: 'flat', shadow: true,
      armL: [120, 40, 105, 38], armR: [60, 40, 75, 38] }) + `</g>`;
    s += `<g transform="translate(${gx} ${gy}) scale(${gs})">`;
    // breastplate bands
    s += `<path d="M-52 -210 Q-56 -230 -28 -236 H28 Q56 -230 52 -210 L46 -104 H-46Z" fill="url(#p38-br)"/>`;
    for (let i = 0; i < 4; i++) s += `<path d="M-50 ${-196 + i * 26} Q 0 ${-186 + i * 26} 50 ${-196 + i * 26}" stroke="#7a4b1c" stroke-width="4" fill="none" opacity=".55"/>`;
    s += `<rect x="-47" y="-124" width="94" height="14" fill="#5e3b24"/><rect x="-10" y="-127" width="20" height="20" rx="4" fill="url(#gGold)"/>`;
    // greaves
    s += `<rect x="-34" y="-62" width="30" height="40" rx="10" fill="url(#p38-br)"/><rect x="4" y="-62" width="30" height="40" rx="10" fill="url(#p38-br)"/>`;
    s += helmet(0, -286, 1, C.skin[2]);
    // spear
    s += `<rect x="75" y="-335" width="7" height="345" rx="3" fill="url(#p38-wd)"/><path d="M78.5 -400 L 92 -335 L 65 -335Z" fill="url(#p38-fe)"/>`;
    s += `<circle cx="78" cy="-143" r="17" fill="${C.skin[2]}"/>`;
    // shield
    s += `<circle cx="-92" cy="-138" r="64" fill="url(#p38-br)"/><circle cx="-92" cy="-138" r="50" fill="none" stroke="#7a4b1c" stroke-width="5" opacity=".6"/><circle cx="-92" cy="-138" r="16" fill="#f7d58a"/>`;
    s += `</g>`;
    // small figure (shepherd boy)
    const sx = 700, sy = 590, ss = .56;
    s += `<g filter="url(#soft)">` + person(sx, sy, ss, { robe: true, shirt: '#d4783a', sleeve: '#d4783a', style: 'short', hair: '#4a3020', skin: C.skin[1],
      armL: [100, 40, 90, 40], armR: [-65, 55, -95, 55] }) + `</g>`;
    // sling in raised hand
    const hx = sx + (48 + Math.cos(-65 * Math.PI / 180) * 55 + Math.cos(-95 * Math.PI / 180) * 55) * ss, hy = sy + (-214 + Math.sin(-65 * Math.PI / 180) * 55 + Math.sin(-95 * Math.PI / 180) * 55) * ss;
    s += `<path d="M${hx.toFixed(0)} ${hy.toFixed(0)} q 50 -30 80 20 q -30 30 -80 -20Z" stroke="#6a4a2a" stroke-width="5" fill="none"/><ellipse cx="${(hx + 80).toFixed(0)}" cy="${(hy + 20).toFixed(0)}" rx="9" ry="7" fill="#8a8f96"/>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  // 2. Ancient heavy helmet and armor
  const p2 = (() => {
    let s = defs;
    // stand
    s += `<rect x="438" y="250" width="24" height="330" fill="#5e3b24"/><rect x="330" y="566" width="240" height="26" rx="12" fill="#5e3b24"/>`;
    s += `<g filter="url(#shadow)" transform="translate(0 18)">`;
    // shoulder plates & body
    s += `<ellipse cx="268" cy="338" rx="64" ry="46" fill="url(#p38-br)"/><ellipse cx="632" cy="338" rx="64" ry="46" fill="url(#p38-br)"/>`;
    s += `<path d="M300 300 Q 450 262 600 300 L 626 470 Q 450 548 274 470Z" fill="url(#p38-br)"/>`;
    s += `<path d="M300 300 Q 450 262 600 300 L 626 470 Q 450 548 274 470Z" fill="none" stroke="#7a4b1c" stroke-width="6" opacity=".55"/>`;
    for (let i = 0; i < 4; i++) s += `<path d="M${296 + i * 6} ${340 + i * 38} Q 450 ${352 + i * 38} ${604 - i * 6} ${340 + i * 38}" stroke="#7a4b1c" stroke-width="5" fill="none" opacity=".5"/>`;
    s += `<path d="M450 282 V500" stroke="#7a4b1c" stroke-width="5" opacity=".45"/>`;
    s += `<path d="M330 330 Q 350 300 400 292" stroke="#fff" stroke-width="10" opacity=".35" fill="none" stroke-linecap="round"/>`;
    for (const [x, y] of [[316, 318], [584, 318], [336, 456], [564, 456]]) s += `<circle cx="${x}" cy="${y}" r="7" fill="#f7d58a"/>`;
    s += `</g>`;
    // helmet
    s += `<g filter="url(#shadow)">` + helmet(450, 238, 1.9) + `</g>`;
    return wrap(s, { bg: L.bgSpot('#f6edd6', '#b9a77d') });
  })();

  // 3. Large ancient spear
  const p3 = (() => {
    let s = defs;
    s += `<path d="M0 470 Q 220 390 450 450 T 900 430 V600 H0Z" fill="#2a2152"/><path d="M0 530 Q 300 470 600 520 T 900 510 V600 H0Z" fill="#1c1640"/>`;
    s += `<g transform="translate(450 300) rotate(-36) scale(.84) translate(-455 -302)" filter="url(#shadow)">`;
    s += `<rect x="-70" y="287" width="940" height="30" rx="13" fill="url(#p38-wd)" transform="rotate(0)"/>`;
    s += `<rect x="-70" y="290" width="940" height="8" rx="4" fill="#fff" opacity=".28"/>`;
    // head
    s += `<path d="M860 302 Q 915 240 1040 302 Q 915 364 860 302Z" fill="url(#p38-fe)"/><path d="M860 302 Q 950 296 1040 302" stroke="#6f7a87" stroke-width="3" fill="none"/>`;
    s += `<rect x="836" y="280" width="34" height="44" rx="8" fill="url(#p38-br)"/>`;
    // binding
    s += `<rect x="806" y="285" width="26" height="34" fill="#5e3b24"/>`;
    // butt spike
    s += `<path d="M-70 291 L-120 302 L-70 313Z" fill="#6f7a87"/><rect x="-62" y="288" width="26" height="28" rx="6" fill="url(#p38-br)"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgDusk() });
  })();

  // 4. Small smooth stone in a hand
  const p4 = (() => {
    let s = defs;
    const sk = C.skin[1], skD = '#d9a070';
    s += `<g filter="url(#shadow)">`;
    // forearm and sleeve
    s += `<rect x="360" y="470" width="190" height="140" rx="30" fill="${sk}"/>`;
    s += `<rect x="330" y="540" width="250" height="70" rx="10" fill="#8a5a3b"/>`;
    // thumb (viewer's left)
    s += `<g transform="rotate(-58 335 450)"><rect x="293" y="340" width="68" height="150" rx="34" fill="${sk}"/></g>`;
    // fingers
    const fing = [[308, 150], [372, 185], [436, 170], [500, 128]];
    for (const [x, h] of fing) s += `<rect x="${x}" y="${300 - h}" width="60" height="${h + 80}" rx="30" fill="${sk}"/>`;
    // palm
    s += `<rect x="300" y="280" width="260" height="250" rx="70" fill="${sk}"/>`;
    s += `</g>`;
    // finger separations
    for (const x of [368, 432, 496]) s += `<path d="M${x} 190 V300" stroke="${skD}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    s += `<path d="M330 400 Q 400 430 520 400" stroke="${skD}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
    // stone
    s += `<ellipse cx="435" cy="438" rx="72" ry="14" fill="#000" opacity=".15"/>`;
    s += `<ellipse cx="430" cy="395" rx="64" ry="46" fill="url(#p38-st)" transform="rotate(-12 430 395)"/>`;
    s += `<ellipse cx="410" cy="378" rx="22" ry="11" fill="#fff" opacity=".4" transform="rotate(-22 410 378)"/>`;
    return wrap(s, { bg: L.bgPlain('#cfeaf0', '#7fb8c4') });
  })();

  return [p1, p2, p3, p4];
};
