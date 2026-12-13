module.exports = (L) => {
  const { C, wrap, person, cloud, hills, sun, rect, shadowEllipse } = L;

  // 1. Walking cane
  const p1 = (() => {
    let s = '';
    s += `<ellipse cx="470" cy="560" rx="260" ry="26" fill="#000" opacity=".16"/>`;
    s += `<g transform="rotate(14 470 330)" filter="url(#shadow)">`;
    const d = 'M430 548 V250 Q430 78 548 78 Q664 78 664 190 Q664 232 636 246';
    s += `<path d="${d}" stroke="#6a3f22" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="${d}" stroke="#a8703d" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="${d}" stroke="#d9a066" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(-7 -3)" opacity=".85"/>`;
    // gold collar + tip
    s += `<rect x="404" y="270" width="52" height="30" rx="8" fill="url(#gGold)"/>`;
    s += `<rect x="404" y="276" width="52" height="6" fill="#fff" opacity=".35"/>`;
    s += `<rect x="410" y="520" width="40" height="36" rx="12" fill="#2a2a30"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgSpot('#fff9e8', '#f0d9a8') });
  })();

  // 2. Sugarcane stalks
  const p2 = (() => {
    let s = '';
    s += cloud(150, 110, 1, '#fff', .85) + cloud(760, 90, .8, '#fff', .8);
    s += `<path d="M0 420 Q 220 330 450 410 T 900 380 V600 H0Z" fill="#9bd27a"/>`;
    s += `<rect x="0" y="500" width="900" height="100" fill="#6aa550"/>`;
    const stalk = (x, tilt, h, shade) => {
      const segH = 92, n = Math.ceil(h / segH);
      let g = `<g transform="translate(${x} 575) rotate(${tilt})">`;
      const cols = shade === 'p' ? ['#9a5a86', '#85476f', '#5b2c4d'] : ['#a5cf52', '#8dbd3f', '#5f8c2a'];
      for (let i = 0; i < n; i++) {
        const y0 = -(i + 1) * segH;
        g += `<rect x="-19" y="${y0}" width="38" height="${segH + 1}" rx="3" fill="${cols[i % 2]}"/>`;
        g += `<rect x="-19" y="${y0}" width="9" height="${segH + 1}" fill="#fff" opacity=".16"/>`;
        g += `<rect x="-22" y="${y0 + segH - 9}" width="44" height="11" rx="5" fill="${cols[2]}"/>`;
      }
      const top = -n * segH;
      // leaves
      const blade = (ang, len, col) => { const a = ang * Math.PI / 180, sx = Math.sin(a), cy = Math.cos(a);
        const tx = sx * len, ty = top - cy * len * .7 + 55; const mx = sx * len * .5, my = top - cy * len * 1.0;
        return `<path d="M0 ${top + 4} Q ${mx - 16 * cy} ${my - 16 * sx} ${tx} ${ty} Q ${mx + 16 * cy} ${my + 16 * sx + 20} 0 ${top + 4}Z" fill="${col}"/>`; };
      g += blade(-70, 210, '#4fa456') + blade(70, 210, '#4fa456') + blade(-38, 200, '#66b958') + blade(38, 200, '#66b958') + blade(-8, 170, '#7fcb6b') + blade(10, 150, '#5fb04f');
      return g + '</g>';
    };
    s += `<g filter="url(#shadow)">`;
    s += stalk(270, -9, 280, 'g') + stalk(365, -4, 370, 'p') + stalk(450, 1, 370, 'g') + stalk(540, 6, 370, 'p') + stalk(635, 11, 280, 'g');
    s += `</g>`;
    // cut pieces in front
    const piece = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-90" y="-18" width="180" height="36" rx="5" fill="#a5cf52"/><rect x="-90" y="-18" width="180" height="9" fill="#fff" opacity=".18"/><rect x="-10" y="-21" width="12" height="42" rx="5" fill="#5f8c2a"/><rect x="62" y="-21" width="12" height="42" rx="5" fill="#5f8c2a"/><ellipse cx="90" cy="0" rx="8" ry="18" fill="#e9f2b8"/></g>`;
    s += `<g filter="url(#soft)">` + piece(150, 565, -4) + piece(760, 568, 5) + `</g>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  // 3. Ancient farmer offering harvested crops
  const p3 = (() => {
    let s = '';
    s += sun(760, 110, 48) + cloud(150, 120, 1, '#fff', .85);
    s += `<path d="M0 400 Q 250 340 500 400 T 900 380 V600 H0Z" fill="#e8c76b"/>`;
    // wheat field strokes
    for (let i = 0; i < 40; i++) {
      const x = 10 + i * 23, y = 430 + (i % 4) * 14;
      s += `<path d="M${x} ${y + 40} V${y - 20}" stroke="#c99a2e" stroke-width="5"/><ellipse cx="${x}" cy="${y - 28}" rx="7" ry="16" fill="#f2c64a"/>`;
    }
    s += `<rect x="0" y="500" width="900" height="100" fill="#cf9f4a"/>`;
    // altar of stones at right
    s += `<g filter="url(#soft)"><rect x="650" y="400" width="190" height="62" rx="10" fill="#b9b2a5"/><rect x="670" y="340" width="150" height="70" rx="10" fill="#cfc8ba"/><rect x="640" y="455" width="210" height="60" rx="10" fill="#9c9486"/><rect x="650" y="400" width="190" height="10" fill="#fff" opacity=".25"/></g>`;
    const px = 280, py = 585, ps = 1.38;
    s += person(px, py, ps, { robe: true, shirt: '#b5543c', sleeve: '#b5543c', style: 'turban', turban: '#f4e8cf', skin: C.skin[2], hair: '#2b2118',
      armL: [22, 80, -10, 74], armR: [28, 50, -5, 48] });
    // basket in local coords
    s += `<g transform="translate(${px} ${py}) scale(${ps})">`;
    const bx = 150, by = -215;
    // produce
    s += `<g>`;
    // wheat stalks
    for (let i = -3; i <= 3; i++) s += `<path d="M${bx + i * 14} ${by - 20} L${bx + i * 22} ${by - 120}" stroke="#d9a63a" stroke-width="5" stroke-linecap="round"/><ellipse cx="${bx + i * 22}" cy="${by - 128}" rx="8" ry="20" fill="#f2c64a" transform="rotate(${i * 7} ${bx + i * 22} ${by - 128})"/>`;
    s += `<circle cx="${bx - 46}" cy="${by - 36}" r="26" fill="${C.red}"/><circle cx="${bx + 8}" cy="${by - 48}" r="28" fill="#e9772e"/><circle cx="${bx + 56}" cy="${by - 34}" r="25" fill="${C.red}"/>`;
    s += `<circle cx="${bx - 50}" cy="${by - 42}" r="7" fill="#fff" opacity=".35"/><circle cx="${bx + 52}" cy="${by - 40}" r="7" fill="#fff" opacity=".35"/>`;
    s += `<g fill="${C.purple}"><circle cx="${bx - 6}" cy="${by - 18}" r="11"/><circle cx="${bx + 14}" cy="${by - 18}" r="11"/><circle cx="${bx + 4}" cy="${by - 2}" r="11"/></g>`;
    s += `</g>`;
    // basket body
    s += `<path d="M${bx - 86} ${by - 8} H${bx + 86} L${bx + 66} ${by + 70} Q ${bx} ${by + 82} ${bx - 66} ${by + 70}Z" fill="#c58b52"/>`;
    s += `<path d="M${bx - 80} ${by + 14} H${bx + 80} M${bx - 74} ${by + 38} H${bx + 74} M${bx - 36} ${by - 6} L${bx - 28} ${by + 74} M${bx} ${by - 6} V${by + 78} M${bx + 36} ${by - 6} L${bx + 28} ${by + 74}" stroke="#8a5a3b" stroke-width="5" fill="none"/>`;
    s += `<rect x="${bx - 92}" y="${by - 16}" width="184" height="18" rx="9" fill="#a8703d"/>`;
    // hands under basket
    s += `<circle cx="${bx - 30}" cy="${by + 78}" r="17" fill="${C.skin[2]}"/><circle cx="${bx + 38}" cy="${by + 76}" r="17" fill="${C.skin[2]}"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  // 4. Two ancient brothers arguing (no violence)
  const p4 = (() => {
    let s = '';
    s += cloud(450, 90, .9, '#fff', .8);
    s += `<path d="M0 430 Q 200 360 420 420 T 900 400 V600 H0Z" fill="#c9b27a"/><rect x="0" y="480" width="900" height="120" fill="#b99a5c"/>`;
    const brow = (cx, cy, r, dir) => `<path d="M${cx - r * .6} ${cy - r * .38 + (dir > 0 ? 0 : 10)} L${cx - r * .12} ${cy - r * .38 + (dir > 0 ? 10 : 0)} M${cx + r * .12} ${cy - r * .38 + (dir > 0 ? 10 : 0)} L${cx + r * .6} ${cy - r * .38 + (dir > 0 ? 0 : 10)}" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/>`;
    const A = { x: 235, y: 585, s: 1.3 }, B = { x: 665, y: 585, s: 1.3 };
    s += person(A.x, A.y, A.s, { robe: true, shirt: C.blue, sleeve: C.blue, style: 'short', hair: '#3b2a20', skin: C.skin[1], mouth: 'open',
      armR: [-25, 50, -15, 44], armL: [-130, 66, -95, 62] });
    s += person(B.x, B.y, B.s, { robe: true, shirt: C.green, sleeve: C.green, style: 'beard', hair: '#4a3020', skin: C.skin[2], mouth: 'open',
      armL: [205, 50, 195, 44], armR: [-50, 66, -85, 62] });
    s += `<g transform="translate(${A.x} ${A.y}) scale(${A.s})">${brow(0, -286, 44, 1)}</g>`;
    s += `<g transform="translate(${B.x} ${B.y}) scale(${B.s})">${brow(0, -286, 44, 1)}</g>`;
    // tension burst between them
    const bs = (a, r0, r1, w) => `<path d="M${450 + Math.cos(a) * r0} ${200 + Math.sin(a) * r0} L${450 + Math.cos(a) * r1} ${200 + Math.sin(a) * r1}" stroke="${C.orange}" stroke-width="${w}" stroke-linecap="round"/>`;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2; s += bs(a, 22, 44 + (i % 2) * 14, 8); }
    s += `<circle cx="450" cy="200" r="12" fill="${C.red}"/>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  return [p1, p2, p3, p4];
};
