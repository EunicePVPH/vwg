module.exports = (L) => {
  const { C, wrap, person, cloud, hills, sun, rect, rays } = L;

  // 1. White dove
  const p1 = (() => {
    let s = '';
    s += `<circle cx="450" cy="300" r="330" fill="url(#gGlow)" opacity=".8"/>` + rays(450, 300, 14, 800, '#ffffff', .16);
    s += cloud(130, 120, 1, '#fff', .7) + cloud(770, 500, 1, '#fff', .6) + cloud(150, 520, .7, '#fff', .5);
    const feather = (x, y, ang, len, w, fill) => `<ellipse cx="${(x + Math.cos(ang * Math.PI / 180) * len / 2).toFixed(1)}" cy="${(y + Math.sin(ang * Math.PI / 180) * len / 2).toFixed(1)}" rx="${len / 2}" ry="${w}" fill="${fill}" transform="rotate(${ang} ${(x + Math.cos(ang * Math.PI / 180) * len / 2).toFixed(1)} ${(y + Math.sin(ang * Math.PI / 180) * len / 2).toFixed(1)})"/>`;
    s += `<g transform="translate(470 400) scale(1.5)" filter="url(#shadow)">`;
    // back wing
    for (const a of [-150, -138, -126, -114, -102]) s += feather(10, -20, a, 175, 22, '#d5e3f1');
    // tail
    for (const a of [168, 180, 192]) s += feather(-70, 20, a, 120, 17, '#f4f8fc');
    // body
    s += `<ellipse cx="0" cy="12" rx="104" ry="46" fill="#ffffff" transform="rotate(-8)"/>`;
    s += `<ellipse cx="-10" cy="36" rx="80" ry="18" fill="#e3edf6" transform="rotate(-8)"/>`;
    // head
    s += `<circle cx="96" cy="-34" r="30" fill="#fff"/>`;
    s += `<path d="M122 -42 L156 -30 L122 -22Z" fill="#f0883e"/>`;
    s += `<circle cx="104" cy="-40" r="5" fill="#243045"/>`;
    // front wing
    for (const a of [-168, -152, -138, -124, -110, -96]) s += feather(20, -4, a, 190, 24, a === -96 ? '#ffffff' : '#fdfeff');
    for (const a of [-168, -152, -138, -124, -110]) s += `<path d="M${20 + Math.cos(a * Math.PI / 180) * 40} ${-4 + Math.sin(a * Math.PI / 180) * 40} L${20 + Math.cos(a * Math.PI / 180) * 160} ${-4 + Math.sin(a * Math.PI / 180) * 160}" stroke="#d5e3f1" stroke-width="3" opacity=".8"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgPlain('#4b9ae3', '#b5ddf8') });
  })();

  // 2. Olive branch
  const p2 = (() => {
    let s = '';
    const P = [[90, 520], [330, 500], [500, 320], [800, 130]];
    const pt = t => { const u = 1 - t; return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]]; };
    const tan = t => { const a = pt(Math.max(0, t - .01)), b = pt(Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
    s += `<circle cx="450" cy="300" r="340" fill="#fff" opacity=".5"/>`;
    s += `<path d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" stroke="#6b4a2c" stroke-width="22" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" stroke="#9a6d3a" stroke-width="8" fill="none" stroke-linecap="round" transform="translate(-2 -3)"/>`;
    const leaf = (x, y, ang, len, col) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M0 0 Q ${len * .45} ${-len * .3} ${len} 0 Q ${len * .45} ${len * .3} 0 0Z" fill="${col}"/><path d="M4 0 H${len * .9}" stroke="#fff" stroke-width="3" opacity=".35"/></g>`;
    const olive = (x, y, ang) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M0 0 q 6 18 0 30" stroke="#6b4a2c" stroke-width="5" fill="none" stroke-linecap="round" transform="rotate(${ang})"/><g transform="rotate(${ang}) translate(0 56)"><ellipse rx="22" ry="32" fill="#5a6b2a"/><ellipse cx="-7" cy="-10" rx="6" ry="12" fill="#fff" opacity=".28"/></g></g>`;
    let leaves = '', olives = '';
    for (let i = 1; i <= 9; i++) {
      const t = i / 10, [x, y] = pt(t), a = tan(t), len = 150 - t * 40, col1 = i % 2 ? '#7fa04f' : '#6c9040', col2 = i % 2 ? '#98b76a' : '#86a85a';
      leaves += leaf(x, y, a - 48, len, col1) + leaf(x, y, a + 48, len, col2);
      if (i === 3 || i === 5 || i === 7) olives += olive(x, y, 0);
    }
    leaves += leaf(P[3][0] - 5, P[3][1] + 2, tan(1), 130, '#8aae5c');
    s += `<g filter="url(#soft)">` + leaves + `</g>` + `<g filter="url(#soft)">` + olives + `</g>`;
    return wrap(s, { bg: L.bgPlain('#fff6df', '#f1dcae') });
  })();

  // 3. Two people shaking hands after a disagreement
  const p3 = (() => {
    let s = '';
    s += cloud(180, 110, .9, '#fff', .85) + cloud(720, 90, .8, '#fff', .8) + sun(450, 120, 40);
    s += `<path d="M0 440 Q 250 380 450 430 T 900 410 V600 H0Z" fill="#8fd16f"/><rect x="0" y="500" width="900" height="100" fill="url(#gGrass)"/>`;
    const sA = 1.28;
    s += person(262, 585, sA, { shirt: C.blue, sleeve: C.blue, pants: '#3a4a6a', style: 'short', hair: '#3b2a20', skin: C.skin[1], armR: [30, 55, -20, 60], armL: [100, 70, 90, 66] });
    s += person(638, 585, sA, { shirt: C.orange, sleeve: C.orange, pants: '#5e3b24', style: 'long', hair: '#2b1d14', skin: C.skin[3], armL: [150, 55, 200, 60], armR: [80, 70, 90, 66] });
    // hands meet at the middle
    s += `<g filter="url(#soft)"><rect x="405" y="292" width="80" height="54" rx="26" fill="${C.skin[1]}"/><rect x="440" y="294" width="62" height="50" rx="24" fill="${C.skin[3]}"/><circle cx="448" cy="318" r="30" fill="${C.skin[1]}"/><path d="M448 290 V348" stroke="#000" stroke-width="3" opacity=".14"/></g>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  // 4. Calm lake at sunrise
  const p4 = (() => {
    let s = '';
    const hy = 340;
    s += `<defs><linearGradient id="p40-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7be78"/><stop offset=".4" stop-color="#7fb2c8"/><stop offset="1" stop-color="#2f6f9a"/></linearGradient></defs>`;
    s += `<rect x="0" y="${hy}" width="900" height="${600 - hy}" fill="url(#p40-lake)"/>`;
    s += rays(450, hy, 16, 800, '#fff2c0', .22).replace(/<path/g, '<path clip-path="none"');
    s += `<circle cx="450" cy="${hy}" r="240" fill="url(#gGlow)" opacity=".8"/>`;
    s += `<path d="M380 ${hy} A70 70 0 0 1 520 ${hy}Z" fill="url(#gSun)"/>`;
    // far hills
    s += `<path d="M0 ${hy} L0 285 Q 120 230 240 285 T 380 ${hy}Z" fill="#9b79b0"/><path d="M900 ${hy} L900 270 Q 780 215 650 280 T 520 ${hy}Z" fill="#9b79b0"/>`;
    s += `<path d="M0 ${hy} L0 320 Q 160 290 300 ${hy}Z" fill="#5a4a82"/><path d="M900 ${hy} L900 315 Q 740 280 590 ${hy}Z" fill="#5a4a82"/>`;
    // reflection
    const widths = [120, 150, 110, 140, 100, 120, 80, 90, 60, 50];
    widths.forEach((w, i) => { s += `<rect x="${450 - w / 2}" y="${hy + 12 + i * 24}" width="${w}" height="9" rx="4.5" fill="#ffe9a8" opacity="${(0.85 - i * .07).toFixed(2)}"/>`; });
    for (let i = 0; i < 10; i++) { const x = 60 + (i * 211) % 800, y = hy + 40 + (i * 53) % 200; s += `<path d="M${x} ${y} h60" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".28"/>`; }
    // shoreline foreground
    s += `<path d="M0 600 V540 Q 90 505 200 560 L260 600Z" fill="#2f5a4a"/><path d="M900 600 V550 Q 800 510 700 565 L640 600Z" fill="#2f5a4a"/>`;
    return wrap(s, { bg: L.bgDawn() });
  })();

  return [p1, p2, p3, p4];
};
