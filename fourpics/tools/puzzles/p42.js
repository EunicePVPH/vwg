module.exports = (L) => {
  const { C, wrap, person, head, cloud, hills, sun, rect, star5, rays, shadowEllipse } = L;

  // 1. Elderly man looking up at countless stars
  const p1 = (() => {
    let s = '';
    let seed = 11; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    s += `<ellipse cx="560" cy="200" rx="520" ry="110" fill="#8fa0e8" opacity=".18" transform="rotate(-24 560 200)"/>`;
    s += `<ellipse cx="560" cy="200" rx="400" ry="60" fill="#c9d3ff" opacity=".14" transform="rotate(-24 560 200)"/>`;
    for (let i = 0; i < 170; i++) {
      const x = r() * 900, y = r() * 430, rad = .8 + r() * r() * 3.6;
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(1)}" fill="#fff" opacity="${(.45 + r() * .55).toFixed(2)}"/>`;
    }
    for (let i = 0; i < 14; i++) { const x = 40 + r() * 820, y = 30 + r() * 330; s += `<g opacity=".9"><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="14" fill="url(#gGlow)"/><path d="M${x.toFixed(0)} ${(y - 9).toFixed(0)} V${(y + 9).toFixed(0)} M${(x - 9).toFixed(0)} ${y.toFixed(0)} H${(x + 9).toFixed(0)}" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`; }
    s += star5(120, 110, 22, '#ffe27a') + star5(700, 80, 18, '#ffe27a', 14) + star5(820, 260, 16, '#fff3a8', 8);
    // ground
    s += `<path d="M0 520 Q 250 470 500 510 T 900 490 V600 H0Z" fill="#1d2a52"/><path d="M0 560 Q 300 520 600 555 T 900 545 V600 H0Z" fill="#141c3d"/>`;
    // man from behind
    const mx = 330, my = 590, k = 1.35;
    s += `<g transform="translate(${mx} ${my}) scale(${k})">`;
    s += `<ellipse cx="0" cy="4" rx="80" ry="12" fill="#000" opacity=".3"/>`;
    s += `<path d="M-62 -205 Q -78 -100 -84 0 H84 Q78 -100 62 -205 Q0 -232 -62 -205Z" fill="#9a7a52"/>`;
    s += `<path d="M0 -222 V0" stroke="#7a5c38" stroke-width="5" opacity=".6"/>`;
    s += `<rect x="-14" y="-252" width="28" height="30" fill="#e8b88c"/>`;
    // raised arm pointing at sky
    s += `<path d="M50 -210 L100 -262 L142 -338" stroke="#9a7a52" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="145" cy="-344" r="17" fill="#e8b88c"/>`;
    // other arm with staff
    s += `<path d="M-50 -210 L-78 -140" stroke="#9a7a52" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="-80" cy="-132" r="16" fill="#e8b88c"/>`;
    s += `<path d="M-84 -4 V-300" stroke="#6a4a2a" stroke-width="10" stroke-linecap="round"/>`;
    // head from behind, tilted back: white hair, ears
    s += `<g transform="rotate(8 0 -290)"><circle cx="-44" cy="-290" r="9" fill="#e8b88c"/><circle cx="44" cy="-290" r="9" fill="#e8b88c"/><circle cx="0" cy="-296" r="44" fill="#f2f2f6"/><path d="M-30 -270 Q 0 -250 30 -270" stroke="#c9ccd6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-38 -310 Q 0 -340 38 -310" stroke="#fff" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/></g>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgNight(0) });
  })();

  // 2. Ancient nomad tent
  const p2 = (() => {
    let s = '';
    s += `<circle cx="150" cy="380" r="260" fill="url(#gGlow)" opacity=".5"/>` + sun(150, 400, 56);
    s += cloud(600, 110, .9, '#ffd9b8', .6) + cloud(300, 170, .6, '#ffd9b8', .5);
    s += `<path d="M-20 440 Q 200 400 360 440 T 700 430 T 940 440 V600 H-20Z" fill="#e3b777"/><path d="M-20 520 Q 300 470 600 515 T 940 505 V600 H-20Z" fill="url(#gSand)"/>`;
    // palm
    s += L.palm(790, 470, 1.15);
    // ropes and stakes
    s += `<g stroke="#5e3b24" stroke-width="5" opacity=".85"><path d="M215 300 L110 520"/><path d="M685 300 L790 520"/><path d="M290 190 L240 530"/><path d="M610 190 L660 530"/></g>`;
    s += `<g fill="#5e3b24"><path d="M100 524 l12 -26 l12 26z"/><path d="M778 524 l12 -26 l12 26z"/><path d="M232 534 l10 -22 l10 22z"/><path d="M652 534 l10 -22 l10 22z"/></g>`;
    s += `<g filter="url(#shadow)">`;
    // tent body (front view)
    s += `<path d="M450 70 L 800 480 Q 450 520 100 480Z" fill="#a8703d"/>`;
    const stripe = (a, b, col) => `<path d="M450 70 L ${a} 495 L ${b} 495Z" fill="${col}" opacity=".9"/>`;
    s += stripe(240, 330, '#7a4b2a') + stripe(560, 650, '#7a4b2a') + stripe(100, 150, '#d9b27a') + stripe(750, 800, '#d9b27a');
    // overlay shading
    s += `<path d="M450 70 L 800 480 Q 620 500 450 500Z" fill="#000" opacity=".1"/>`;
    // door
    s += `<path d="M450 200 L 560 495 Q 450 510 340 495Z" fill="#2b1a10"/>`;
    s += `<path d="M450 200 L 330 497 Q 392 504 410 495 L 450 330Z" fill="#c07c44"/><path d="M450 200 L 570 497 Q 508 504 490 495 L 450 330Z" fill="#c07c44"/>`;
    // pole top
    s += `<rect x="441" y="40" width="18" height="50" rx="8" fill="#5e3b24"/><circle cx="450" cy="36" r="12" fill="${C.gold}"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgDusk() });
  })();

  // 3. Elderly father holding a baby
  const p3 = (() => {
    let s = '';
    s += `<circle cx="450" cy="300" r="330" fill="url(#gGlow)" opacity=".8"/>`;
    s += cloud(150, 110, .8, '#fff', .55) + cloud(760, 140, .7, '#fff', .5);
    s += `<path d="M0 520 Q 300 480 600 515 T 900 500 V600 H0Z" fill="#e3c08a"/>`;
    const px = 450, py = 590, ps = 1.42;
    s += person(px, py, ps, { robe: true, shirt: '#6c8ebf', sleeve: '#6c8ebf', style: 'beard', hair: '#eeeeee', skin: C.skin[1],
      armL: [95, 72, 15, 12], armR: [85, 72, 165, 14] });
    s += `<g transform="translate(${px} ${py}) scale(${ps})">`;
    // swaddled baby
    s += `<g filter="url(#soft)"><ellipse cx="-4" cy="-160" rx="82" ry="40" fill="#fff4dc" transform="rotate(-14 -4 -160)"/>`;
    s += `<path d="M-68 -140 Q -4 -112 60 -150" stroke="#e2cfa6" stroke-width="5" fill="none" opacity=".8"/><path d="M-60 -168 Q -4 -140 52 -176" stroke="#e2cfa6" stroke-width="5" fill="none" opacity=".8"/></g>`;
    s += head(-62, -184, 29, { skin: '#f6d2b0', style: 'baby', hair: '#6b4a2a' });
    s += `<circle cx="-34" cy="-122" r="17" fill="${C.skin[1]}"/><circle cx="48" cy="-130" r="17" fill="${C.skin[1]}"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgPlain('#fde9c4', '#f3c98c') });
  })();

  // 4. Ram caught by its horns in a bush near an altar
  const p4 = (() => {
    let s = '';
    s += sun(780, 110, 44) + cloud(150, 110, .9, '#fff', .8);
    s += `<path d="M0 420 Q 220 340 450 410 T 900 380 V600 H0Z" fill="#9bd27a"/><path d="M0 500 Q 300 450 600 495 T 900 480 V600 H0Z" fill="url(#gGrass)"/>`;
    // altar (right)
    s += `<g transform="translate(790 530) scale(.66)"><ellipse cx="0" cy="6" rx="140" ry="14" fill="#000" opacity=".2"/><g filter="url(#soft)"><rect x="-120" y="-70" width="240" height="72" rx="12" fill="#a69f92"/><rect x="-96" y="-134" width="192" height="72" rx="12" fill="#c2bbae"/><rect x="-70" y="-190" width="140" height="62" rx="10" fill="#d4cdc0"/>`;
    s += `<g stroke="#7a4b2a" stroke-width="16" stroke-linecap="round"><path d="M-62 -208 L58 -230"/><path d="M-50 -226 L66 -208"/><path d="M-30 -246 L40 -212"/></g></g></g>`;
    // bush, back layer (behind the ram)
    const leafBlob = [[200,430,52],[250,380,60],[310,330,62],[380,300,58],[420,360,54],[360,400,58],[270,440,56],[210,340,46],[330,255,48],[420,270,40],[170,480,40],[440,430,42]];
    s += `<g stroke="#5e3b24" stroke-width="12" stroke-linecap="round" fill="none"><path d="M290 545 Q 240 430 190 340"/><path d="M290 545 Q 290 400 330 250"/><path d="M290 545 Q 360 420 430 280"/><path d="M290 545 Q 330 450 450 380"/></g>`;
    leafBlob.forEach(([x, y, r], i) => { s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#3f8f4a','#4fa456','#58b060'][i % 3]}"/>`; });
    // ram group
    s += `<g transform="translate(580 548) scale(.95)">`;
    s += shadowEllipse(0, 6, 170, 16, .22);
    s += `<g fill="#4a3a30"><rect x="-110" y="-80" width="24" height="84" rx="10"/><rect x="-66" y="-80" width="24" height="84" rx="10"/><rect x="56" y="-80" width="24" height="84" rx="10"/><rect x="98" y="-80" width="24" height="84" rx="10"/></g>`;
    s += `<g fill="#f7f0e2">`;
    for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2; s += `<circle cx="${(Math.cos(a) * 130).toFixed(0)}" cy="${(-135 + Math.sin(a) * 68).toFixed(0)}" r="42"/>`; }
    s += `<ellipse cx="0" cy="-135" rx="140" ry="74"/></g>`;
    s += `<g fill="#e4d8c0" opacity=".7"><circle cx="40" cy="-100" r="22"/><circle cx="-30" cy="-120" r="18"/><circle cx="85" cy="-150" r="20"/></g>`;
    // head
    s += `<ellipse cx="-188" cy="-170" rx="42" ry="58" fill="#d8c096" transform="rotate(24 -188 -170)"/>`;
    s += `<ellipse cx="-208" cy="-128" rx="24" ry="20" fill="#bda57a" transform="rotate(24 -208 -128)"/><circle cx="-208" cy="-124" r="5" fill="#3a2a22"/>`;
    s += `<circle cx="-186" cy="-190" r="6" fill="#2b2118"/><circle cx="-184" cy="-192" r="2" fill="#fff"/>`;
    s += `<ellipse cx="-146" cy="-186" rx="12" ry="26" fill="#bda57a" transform="rotate(70 -146 -186)"/>`;
    // curled horn, tip hooked forward into the bush
    const hp = 'M-150 -215 C -130 -330, -225 -360, -262 -295 C -276 -262, -252 -238, -232 -252';
    s += `<path d="${hp}" stroke="#8a6a3c" stroke-width="32" fill="none" stroke-linecap="round"/><path d="${hp}" stroke="#c9a064" stroke-width="22" fill="none" stroke-linecap="round"/>`;
    s += `<path d="${hp}" stroke="#8a6a3c" stroke-width="3" stroke-dasharray="6 14" fill="none" opacity=".7"/>`;
    s += `</g>`;
    // bush, front layer: leaves and thorny twigs crossing over the horn tip
    for (const [x, y, r, c] of [[300, 275, 34, '#4fa456'], [345, 245, 30, '#3f8f4a'], [262, 300, 28, '#58b060'], [395, 300, 36, '#4fa456']]) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    s += `<g stroke="#5e3b24" stroke-width="9" stroke-linecap="round" fill="none"><path d="M205 330 Q 280 290 350 330"/><path d="M240 235 Q 300 285 360 260"/><path d="M215 285 Q 270 320 330 255"/><path d="M420 250 Q 360 300 300 310"/></g>`;
    for (const [x, y, a] of [[240, 308, -30], [300, 285, 20], [330, 262, -60], [262, 300, 150], [356, 330, 200], [372, 266, 10]]) s += `<path d="M${x} ${y} l 8 -20 l 8 20z" fill="#5e3b24" transform="rotate(${a} ${x + 8} ${y})"/>`;
    return wrap(s, { bg: L.bgDawn() });
  })();

  return [p1, p2, p3, p4];
};
