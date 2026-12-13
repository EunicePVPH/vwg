module.exports = (L) => {
  const { C, wrap, cloud, hills, sun, rect, mountains, text, rays } = L;

  // 1. Bright sun in a clear sky
  const p1 = (() => {
    let s = '';
    s += `<circle cx="450" cy="300" r="380" fill="url(#gGlow)" opacity=".7"/>`;
    s += rays(450, 300, 12, 900, '#fff6c0', .3);
    // triangular beams
    for (let i = 0; i < 16; i++) {
      s += `<g transform="rotate(${i * 22.5} 450 300)"><path d="M450 90 L 472 40 L 428 40Z" fill="#ffb21e" transform="translate(0 -20) scale(1 1)" opacity="0"/></g>`;
    }
    for (let i = 0; i < 12; i++) {
      s += `<g transform="rotate(${i * 30} 450 300)"><path d="M420 130 L450 28 L480 130Z" fill="${i % 2 ? '#ffc93c' : '#ffb21e'}"/></g>`;
    }
    s += `<circle cx="450" cy="300" r="140" fill="#ffb21e" opacity=".55"/><circle cx="450" cy="300" r="128" fill="url(#gSun)" filter="url(#soft)"/>`;
    s += `<ellipse cx="410" cy="255" rx="42" ry="22" fill="#fff" opacity=".35" transform="rotate(-30 410 255)"/>`;
    return wrap(s, { bg: L.bgPlain('#3f93e0', '#bfe4fb') });
  })();

  // 2. Sunrise above mountains
  const p2 = (() => {
    let s = '';
    s += rays(450, 400, 20, 900, '#fff2c0', .25);
    s += `<circle cx="450" cy="400" r="300" fill="url(#gGlow)" opacity=".9"/>`;
    s += `<circle cx="450" cy="390" r="100" fill="url(#gSun)"/>`;
    s += cloud(130, 140, 1, '#fff', .55) + cloud(740, 120, .9, '#ffe8c8', .6);
    // far mountains
    s += `<path d="M-20 520 L120 360 L230 450 L350 330 L470 470 L600 340 L720 440 L830 360 L920 480 V600 H-20Z" fill="#d68a7a"/>`;
    s += `<path d="M-20 560 L150 440 L280 520 L420 430 L560 520 L690 450 L800 520 L920 450 V600 H-20Z" fill="#8f5b8a"/>`;
    s += `<path d="M-20 600 L100 520 L240 580 L380 520 L520 585 L680 520 L820 580 L920 530 V600Z" fill="#4a3566"/>`;
    s += `<path d="M120 360 l-34 38 l22 -8 l12 16 l14 -18 l20 14z M350 330 l-40 46 l24 -10 l16 22 l14 -22 l22 14z M600 340 l-36 42 l22 -10 l14 18 l14 -20 l20 14z" fill="#fff" opacity=".7"/>`;
    return wrap(s, { bg: L.bgDawn() });
  })();

  // 3. Calendar with one date circled (numbers only)
  const p3 = (() => {
    let s = '';
    const x0 = 140, y0 = 40, w = 620, h = 530;
    s += `<g filter="url(#shadow)"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="30" fill="#fffdf6"/></g>`;
    s += `<path d="M${x0} ${y0 + 110} V${y0 + 30} Q${x0} ${y0} ${x0 + 30} ${y0} H${x0 + w - 30} Q${x0 + w} ${y0} ${x0 + w} ${y0 + 30} V${y0 + 110}Z" fill="${C.red}"/>`;
    for (const rx of [x0 + 150, x0 + w - 150]) s += `<rect x="${rx - 12}" y="${y0 - 24}" width="24" height="64" rx="12" fill="#5a6370"/><rect x="${rx - 6}" y="${y0 - 18}" width="8" height="52" rx="4" fill="#fff" opacity=".35"/>`;
    // grid
    const gx = x0 + 30, gy = y0 + 140, cw = (w - 60) / 7, ch = 74;
    for (let r = 0; r <= 5; r++) s += `<path d="M${gx} ${gy + r * ch} H${gx + 7 * cw}" stroke="#e2d6bb" stroke-width="3"/>`;
    for (let c = 0; c <= 7; c++) s += `<path d="M${gx + c * cw} ${gy} V${gy + 5 * ch}" stroke="#e2d6bb" stroke-width="3"/>`;
    const off = 3; let circ = null;
    for (let d = 1; d <= 30; d++) {
      const idx = d - 1 + off, c = idx % 7, r = Math.floor(idx / 7);
      const cx = gx + c * cw + cw / 2, cy = gy + r * ch + ch / 2;
      if (d === 18) circ = [cx, cy];
      s += text(String(d), cx, cy + 14, 38, d === 18 ? C.red : '#33425c');
    }
    s += `<ellipse cx="${circ[0]}" cy="${circ[1]}" rx="40" ry="32" fill="none" stroke="${C.red}" stroke-width="8" transform="rotate(-6 ${circ[0]} ${circ[1]})"/>`;
    return wrap(s, { bg: L.bgPlain('#cfe6f7', '#9cc7e6') });
  })();

  // 4. Sunny day with a clock showing noon
  const p4 = (() => {
    let s = '';
    s += sun(140, 120, 55) + cloud(700, 110, .8, '#fff', .9);
    s += `<path d="M0 480 Q 260 420 520 470 T 900 450 V600 H0Z" fill="#7ccd6c"/><rect x="0" y="520" width="900" height="80" fill="url(#gGrass)"/>`;
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M300 170 L450 22 L600 170Z" fill="#b5543c"/><path d="M450 22 L600 170 H520Z" fill="#8d3f2c"/>`;
    s += `<rect x="320" y="165" width="260" height="375" fill="#e8d3a4"/><rect x="320" y="165" width="40" height="375" fill="#fff" opacity=".18"/><rect x="545" y="165" width="35" height="375" fill="#000" opacity=".08"/>`;
    s += `<rect x="300" y="150" width="300" height="26" rx="6" fill="#b9a479"/>`;
    s += `<rect x="410" y="440" width="80" height="100" rx="40" fill="#6a4a2a"/>`;
    s += `<circle cx="450" cy="300" r="112" fill="#fff"/><circle cx="450" cy="300" r="112" fill="none" stroke="#8a5a3b" stroke-width="14"/>`;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += `<path d="M${450 + Math.sin(a) * 86} ${300 - Math.cos(a) * 86} L${450 + Math.sin(a) * 102} ${300 - Math.cos(a) * 102}" stroke="#243045" stroke-width="${i % 3 ? 6 : 10}" stroke-linecap="round"/>`; }
    s += `<path d="M450 300 V222" stroke="#243045" stroke-width="12" stroke-linecap="round"/><path d="M450 300 V240" stroke="${C.red}" stroke-width="0"/>`;
    s += `<path d="M450 300 V212" stroke="#243045" stroke-width="7" stroke-linecap="round" transform="translate(0 0)"/>`;
    s += `<circle cx="450" cy="300" r="11" fill="${C.red}"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  return [p1, p2, p3, p4];
};
