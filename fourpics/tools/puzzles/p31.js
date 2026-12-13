module.exports = (L) => {
  const C = L.C;
  // 1: person fishing with rod at a lake
  const rod = `<path d="M146 -196 Q 330 -300 470 -330" stroke="${C.brownD}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const p1 = L.wrap(
    L.sun(760, 110, 50) + L.cloud(220, 90, 1) + L.cloud(560, 150, .7) +
    `<path d="M0 340 Q 180 250 360 320 T 700 300 T 900 320 V420 H0Z" fill="#6aa956"/><path d="M0 360 Q 260 300 520 350 T 900 350 V420 H0Z" fill="#4c8f45"/>` +
    L.rect(0, 400, 900, 200, 'url(#gWater)') +
    `<g fill="none" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"><path d="M540 460 q 30 -10 60 0 t 60 0"/><path d="M660 520 q 30 -10 60 0 t 60 0"/><path d="M420 560 q 30 -10 60 0 t 60 0"/></g>` +
    // line + bobber (rod tip at 100+470*1.15? computed below)
    `<path d="M${215+470*1.1} ${505-330*1.1} L ${215+470*1.1+10} 470" stroke="#fff" stroke-width="3" fill="none"/>` +
    `<circle cx="${215+470*1.1+10}" cy="474" r="15" fill="${C.red}"/><path d="M${215+470*1.1-5} 474 a15 15 0 0 0 30 0Z" fill="#fff"/><ellipse cx="${215+470*1.1+10}" cy="492" rx="32" ry="8" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>` +
    // dock
    `<rect x="0" y="498" width="400" height="26" fill="url(#gWood)"/><rect x="0" y="524" width="400" height="76" fill="#8a5a3b"/><rect x="60" y="524" width="26" height="76" fill="#6b4328"/><rect x="300" y="524" width="26" height="76" fill="#6b4328"/>` +
    `<g transform="translate(215 500) scale(1.1)">` + L.person(0, 0, 1, { shirt: C.red, pants: '#3a4a6a', hair: '#4a3426', armR: [30, 60, -20, 55], armL: [95, 70, 100, 50], shadow: false }) + rod + `</g>` +
    // hat
    `<g transform="translate(215 500) scale(1.1)"><path d="M-62 -310 Q 0 -360 62 -310 Z" fill="${C.goldD}"/><rect x="-78" y="-316" width="156" height="12" rx="6" fill="${C.goldD}"/></g>`,
    { bg: L.bgSky() });

  // 2: casting a fishing net
  const nx = 600, ny = 235, rx = 250, ry = 120;
  let mesh = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; mesh += `M${nx} ${ny} L${(nx + Math.cos(a) * rx).toFixed(1)} ${(ny + Math.sin(a) * ry).toFixed(1)} `; }
  let rings = ''; for (const k of [0.3, 0.55, 0.8]) rings += `<ellipse cx="${nx}" cy="${ny}" rx="${rx * k}" ry="${ry * k}"/>`;
  let weights = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; weights += `<circle cx="${(nx + Math.cos(a) * rx).toFixed(1)}" cy="${(ny + Math.sin(a) * ry).toFixed(1)}" r="9" fill="#5e3b24"/>`; }
  const p2 = L.wrap(
    L.sun(150, 90, 46) + L.cloud(480, 70, .8) +
    `<path d="M0 330 Q 260 280 520 330 T 900 320 V400 H0Z" fill="#6aa956" opacity=".9"/>` +
    L.rect(0, 380, 900, 220, 'url(#gWater)') +
    `<path d="M0 480 Q 150 440 300 470 L 340 600 H0Z" fill="url(#gSand)"/>` +
    `<ellipse cx="${nx}" cy="${ny + 215}" rx="230" ry="26" fill="#0b3a70" opacity=".25"/>` +
    // net
    `<ellipse cx="${nx}" cy="${ny}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".22"/>` +
    `<g fill="none" stroke="#fff6dc" stroke-width="4" stroke-linejoin="round"><path d="${mesh}"/>${rings}</g>` +
    `<ellipse cx="${nx}" cy="${ny}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff6dc" stroke-width="7"/>` + weights +
    `<path d="M${nx} ${ny} L 338 232" stroke="${C.brownD}" stroke-width="5"/>` +
    `<g transform="translate(180 540) scale(1.05)">` + L.person(0, 0, 1, { shirt: C.orange, pants: '#3a4a6a', hair: '#3b2a20', style: 'beard', skin: C.skin[2], armR: [-40, 70, -35, 60], armL: [-140, 70, -90, 55], mouth: 'open' }) + `</g>` +
    [[520, 100, 8], [700, 120, 7], [860, 260, 9], [800, 400, 8]].map(d => `<path d="M${d[0]} ${d[1]} q ${d[2]} -${d[2] * 2} ${d[2] * 2} 0 q 0 ${d[2] * 2} -${d[2] * 2} 0" fill="#fff" opacity=".8"/>`).join(''),
    { bg: L.bgSky() });

  // 3: portrait of an adult man
  const p3 = L.wrap(
    `<defs><clipPath id="pic31-oval"><ellipse cx="450" cy="300" rx="250" ry="280"/></clipPath>
      <radialGradient id="pic31-bg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffe9bb"/><stop offset="1" stop-color="#e3a65e"/></radialGradient></defs>` +
    `<ellipse cx="450" cy="304" rx="276" ry="300" fill="url(#gGold)" filter="url(#shadow)"/>` +
    `<ellipse cx="450" cy="300" rx="262" ry="288" fill="${C.goldD}"/>` +
    `<ellipse cx="450" cy="300" rx="250" ry="280" fill="url(#pic31-bg)"/>` +
    `<g clip-path="url(#pic31-oval)">` + L.bust(450, 296, 1.38, { skin: C.skin[2], hair: '#3b2a20', style: 'beard', shirt: '#5e6fa8' }) + `</g>`,
    { bg: L.bgPlain('#7d3f3a', '#4a1f26') });

  // 4: group of men standing together
  const men = [
    [325, 505, 1.05, { shirt: '#c98a3c', skin: C.skin[2], hair: '#2b2118', style: 'beard', robe: true }],
    [585, 505, 1.05, { shirt: '#5f8f7a', skin: C.skin[3], hair: '#2b2118', style: 'short', robe: true }],
    [190, 580, 1.22, { shirt: '#3d7fd6', skin: C.skin[1], hair: '#4a3426', style: 'beard', robe: true }],
    [450, 580, 1.22, { shirt: '#d6453d', skin: C.skin[3], hair: '#2b2118', style: 'curly', robe: true }],
    [710, 580, 1.22, { shirt: '#7e5bc0', skin: C.skin[0], hair: '#7a5a3a', style: 'turban', turban: '#e8e0d0', robe: true }],
  ];
  const p4 = L.wrap(
    L.sun(780, 100, 44) + L.cloud(210, 90, .9) + L.hills(450) +
    men.map(m => L.person(m[0], m[1], m[2], Object.assign({ armL: [100, 60, 80, 50], armR: [80, 60, 100, 50] }, m[3]))).join(''),
    { bg: L.bgSky() });
  return [p1, p2, p3, p4];
};
