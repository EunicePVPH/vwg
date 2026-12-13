module.exports = (L) => {
  const { C, wrap } = L;
  // ---- 1: man with very long hair ----
  const hairC = '#5a3a22', hairL = '#7a5233';
  const p1 = (() => {
    const bg = L.bgSky() + L.cloud(160, 120, 1.1) + L.cloud(760, 170, 0.9) + L.hills(470) + L.ground(520);
    const behind = `<path d="M-50 -310 Q-140 -300 -134 -160 Q-138 -80 -120 -10 Q-100 18 -80 -4 Q-60 22 -40 0 Q-20 22 0 0 Q20 22 40 0 Q60 22 80 -4 Q100 18 120 -10 Q138 -80 134 -160 Q140 -300 50 -310Z" fill="${hairC}"/>`;
    const front = (sg) => `<path d="M${sg*30} -262 Q${sg*74} -250 ${sg*84} -190 Q${sg*96} -100 ${sg*96} -40 Q${sg*98} 8 ${sg*80} 4 Q${sg*62} 18 ${sg*56} -10 Q${sg*54} -100 ${sg*40} -170 Q${sg*30} -215 ${sg*30} -262Z" fill="${hairC}"/><path d="M${sg*52} -230 Q${sg*70} -150 ${sg*74} -30" stroke="${hairL}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
    const man = L.person(450, 560, 1.6, { style: 'short', hair: hairC, shirt: '#c9a46a', pants: '#8a6a4a', skin: C.skin[1], armL: [100, 60, 100, 50], armR: [80, 60, 80, 50] });
    // insert hair layers: behind person and in front
    const m = man.replace(/^(<g transform="[^"]*">)/, (g) => g + `<g>${behind}</g>`);
    const out = m.replace(/<\/g>$/, `${front(-1)}${front(1)}</g>`);
    const tipShadow = `<ellipse cx="450" cy="566" rx="230" ry="16" fill="#000" opacity=".15"/>`;
    return wrap(bg + tipShadow + out, { bg: '' });
  })();

  // ---- 2: broken ropes ----
  const rope = (d, w = 30, ends = []) => {
    let s = `<path d="${d}" stroke="#7a5a2e" stroke-width="${w + 8}" fill="none" stroke-linecap="round" opacity=".35" transform="translate(0 8)"/>`;
    s += `<path d="${d}" stroke="#d8b06a" stroke-width="${w}" fill="none" stroke-linecap="butt"/>`;
    s += `<path d="${d}" stroke="#a9803f" stroke-width="${w}" fill="none" stroke-dasharray="7 17" stroke-linecap="butt"/>`;
    s += `<path d="${d}" stroke="#f1d69a" stroke-width="${w * 0.25}" fill="none" stroke-dasharray="3 21" stroke-dashoffset="-6" opacity=".8"/>`;
    for (const [x, y, ang] of ends) {
      s += `<g transform="translate(${x} ${y}) rotate(${ang})">`;
      for (let i = -3; i <= 3; i++) s += `<path d="M0 ${i * w / 7} q ${22 + (i % 2 ? 6 : 0)} ${i * 2.5} ${34 + Math.abs(i) * 2} ${i * 5}" stroke="${i % 2 ? '#c49a55' : '#e6c283'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      s += `</g>`;
    }
    return s;
  };
  const p2 = (() => {
    const bg = L.rect(0, 0, 900, 600, 'url(#p22b-g)') + `<defs><linearGradient id="p22b-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b6a56"/><stop offset="1" stop-color="#4a3c30"/></linearGradient></defs>`
      + [[90, 90, 30], [800, 520, 40], [830, 90, 26], [70, 540, 34], [450, 40, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.6}" ry="${r}" fill="#00000022"/>`).join('');
    // each piece ends are frayed; piece directions: start end angle = direction pointing out of the rope
    let s = '';
    s += rope('M120 200 C 260 120 340 280 450 190', 32, [[120, 200, 180 + 30]]) ;
    s += rope('M470 120 C 600 80 700 190 790 150', 32, [[790, 150, -20], [470, 120, 200]]);
    s += rope('M110 420 C 220 340 330 470 470 400', 32, [[110, 420, 215], [470, 400, 0]]);
    s += rope('M520 330 C 640 290 700 470 800 440 C 830 430 850 470 830 500', 32, [[520, 330, 190], [830, 500, 90]]);
    s += rope('M200 540 C 300 500 400 560 520 520', 30, [[200, 540, 180], [520, 520, 10]]);
    return wrap(`<g filter="url(#soft)">${s}</g>`, { bg });
  })();

  // ---- 3: two stone pillars ----
  const pillar = (x, y, h, w, o = {}) => {
    const top = y - h;
    const flutes = Array.from({ length: 5 }, (_, i) => `<rect x="${x - w / 2 + 14 + i * (w - 28) / 4 - 3}" y="${top + 50}" width="6" height="${h - 90}" fill="#fff" opacity=".18"/>`).join('');
    const cracks = o.crack ? `<path d="M${x - 10} ${top + 120} l 18 30 l -12 28 l 20 34" stroke="#6d665a" stroke-width="5" fill="none" stroke-linejoin="round"/>` : '';
    return `<g filter="url(#shadow)">
<rect x="${x - w / 2 - 26}" y="${y - 44}" width="${w + 52}" height="44" rx="6" fill="url(#gStone)"/>
<rect x="${x - w / 2 - 12}" y="${y - 70}" width="${w + 24}" height="30" rx="5" fill="#c4bcaf"/>
<rect x="${x - w / 2}" y="${top + 40}" width="${w}" height="${h - 100}" fill="url(#p22c-sh)"/>
<rect x="${x - w / 2 - 12}" y="${top + 10}" width="${w + 24}" height="34" rx="5" fill="#c4bcaf"/>
<rect x="${x - w / 2 - 30}" y="${top - 24}" width="${w + 60}" height="40" rx="8" fill="url(#gStone)"/></g>${flutes}${cracks}`;
  };
  const p3 = (() => {
    const defs = `<defs><linearGradient id="p22c-sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3dccd"/><stop offset=".55" stop-color="#c9c1b2"/><stop offset="1" stop-color="#8f8778"/></linearGradient></defs>`;
    const bg = L.bgDusk() + L.sun(450, 420, 60) + `<path d="M0 470 Q 200 410 400 470 T 900 450 V600 H0Z" fill="#7c4a63"/>` + L.rect(0, 500, 900, 100, '#4a3340');
    return wrap(defs + pillar(280, 540, 400, 120, { crack: true }) + pillar(620, 540, 400, 120), { bg });
  })();

  // ---- 4: donkey jawbone ----
  const p4 = (() => {
    const bg = L.bgSky() + L.cloud(700, 110, 1) + `<path d="M0 360 Q 250 300 500 350 T 900 330 V600 H0Z" fill="#e9cf98"/>` + L.rect(0, 400, 900, 200, 'url(#gSand)') + `<path d="M0 440 Q 300 410 600 450 T 900 430 V600 H0Z" fill="#dcc083" opacity=".6"/>`;
    const bone = `<g transform="rotate(-6 450 330)" filter="url(#shadow)">
<path d="M100 400 Q 90 360 130 345 L 560 300 Q 620 290 640 240 Q 650 140 690 120 Q 740 110 750 150 Q 770 220 750 290 Q 740 380 640 440 Q 520 470 330 450 L 150 435 Q 105 430 100 400Z" fill="#f3ead6"/>
<path d="M130 410 L 560 360 Q 640 350 690 290" stroke="#d9ccb0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M200 440 Q 400 465 620 430 Q 730 380 744 290" stroke="#d9ccb0" stroke-width="12" fill="none" opacity=".6"/>
<ellipse cx="250" cy="388" rx="20" ry="12" fill="#bfae8c"/>
${Array.from({ length: 7 }, (_, i) => { const x = 150 + i * 62; const y = 342 - i * 6.2; return `<path d="M${x} ${y + 6} q 4 -52 22 -50 q 20 0 22 48 Z" fill="#fffaf0"/><path d="M${x + 22} ${y - 42} q 12 6 14 48" stroke="#e4d8bd" stroke-width="5" fill="none"/>`; }).join('')}
<circle cx="715" cy="165" r="22" fill="#d9ccb0" opacity=".7"/></g>`;
    const rocks = `<ellipse cx="120" cy="520" rx="60" ry="28" fill="#a89a85"/><ellipse cx="800" cy="500" rx="46" ry="22" fill="#b3a590"/>`;
    return wrap(rocks + L.shadowEllipse(430, 478, 300, 22, .22) + bone, { bg });
  })();
  return [p1, p2, p3, p4];
};
