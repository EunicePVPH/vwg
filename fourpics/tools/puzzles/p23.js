module.exports = (L) => {
  const { C, wrap } = L;
  // athlete drawn with limb segments. hip=(x,y). angles: 0=right, 90=down, -90=up
  const ath = (x, y, o) => {
    const skin = o.skin || C.skin[1], shirt = o.shirt, pants = o.pants || '#2b3550', shoe = o.shoe || '#fff';
    const r = a => a * Math.PI / 180;
    const T = o.torso || 130, ta = o.ta, sx = x + Math.cos(r(ta)) * T, sy = y + Math.sin(r(ta)) * T;
    const limb = (px, py, a1, l1, a2, l2, col, w, hand) => L.arm(px, py, a1, l1, a2, l2, col, w, hand);
    let s = '';
    // far limbs first (darker)
    s += limb(x, y, o.legB[0], 85, o.legB[1], 85, pants, 36, shoe);
    s += limb(sx, sy, o.armB[0], 62, o.armB[1], 56, shirt, 28, skin);
    s += `<path d="M${x} ${y} L${sx.toFixed(1)} ${sy.toFixed(1)}" stroke="${shirt}" stroke-width="64" stroke-linecap="round"/>`;
    s += `<circle cx="${x}" cy="${y}" r="34" fill="${pants}"/>`;
    s += limb(x, y, o.legF[0], 85, o.legF[1], 85, pants, 38, shoe);
    const hx = sx + Math.cos(r(ta)) * 40, hy = sy + Math.sin(r(ta)) * 40 - 10;
    s += `<rect x="${(sx - 11).toFixed(1)}" y="${(sy - 30).toFixed(1)}" width="22" height="34" rx="8" fill="${skin}"/>`;
    s += L.head(hx, hy, 42, { skin, hair: o.hair || '#3b2a20', style: 'short', mouth: 'flat' });
    s += `<path d="M${(hx - 44).toFixed(1)} ${(hy - 14).toFixed(1)} Q${hx} ${(hy - 22).toFixed(1)} ${(hx + 44).toFixed(1)} ${(hy - 14).toFixed(1)}" stroke="${o.band || '#fff'}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    s += limb(sx, sy, o.armF[0], 62, o.armF[1], 56, shirt, 30, skin);
    const k=o.k||1; return `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${s}</g>`;
  };
  const track = (hor = 330) => L.bgSky() + L.cloud(150, 90, 1) + L.cloud(720, 130, .8)
    + `<path d="M0 ${hor} Q 200 ${hor - 40} 450 ${hor - 10} T 900 ${hor - 20} V ${hor + 60} H0Z" fill="#6cbf6a"/>` + L.rect(0, hor + 20, 900, 600 - hor, '#d9604a')
    + [0, 1, 2, 3].map(i => `<rect x="0" y="${hor + 20 + 60 + i * 90}" width="900" height="6" fill="#fff" opacity=".85"/>`).join('')
    + L.rect(0, hor + 14, 900, 10, '#fff', 'opacity=".9"');

  // 1: relay baton
  const p1 = (() => {
    const baton = `<g transform="rotate(-10 482 192)" filter="url(#soft)"><rect x="412" y="181" width="140" height="22" rx="11" fill="${C.gold}"/><rect x="412" y="181" width="140" height="8" rx="4" fill="#fff" opacity=".4"/></g>`;
    const A = ath(240, 360, { k: 1.3, ta: -72, shirt: C.blue, pants: '#2b3550', skin: C.skin[2], torso: 135, legF: [40, 95], legB: [120, 165], armF: [10, -5], armB: [150, 120], band: '#fff', hair: '#1f1812' });
    const B = ath(640, 345, { k: 1.3, ta: -80, shirt: C.red, pants: '#2b3550', skin: C.skin[1], torso: 135, legF: [55, 100], legB: [130, 175], armF: [60, 100], armB: [170, 190], hair: '#8a4b1d', band: '#fff' });
    return wrap(track() + L.shadowEllipse(300, 515, 190, 14) + L.shadowEllipse(690, 505, 150, 14) + B + A + baton, { bg: '' });
  })();

  // 2: passing a ball
  const p2 = (() => {
    const bg = L.bgRoom('url(#gRoom)', '#d49a5c') + `<rect x="0" y="470" width="900" height="6" fill="#fff" opacity=".6"/><circle cx="450" cy="600" r="140" fill="none" stroke="#fff" stroke-width="6" opacity=".6"/>`
      + `<rect x="60" y="60" width="780" height="320" rx="0" fill="none"/>`;
    const ball = `<g filter="url(#soft)"><circle cx="450" cy="290" r="48" fill="#ee7d34"/><path d="M402 290 H498 M450 242 V338 M416 256 Q 450 290 416 324 M484 256 Q 450 290 484 324" stroke="#8a3d12" stroke-width="5" fill="none"/></g>`;
    const l = L.person(190, 585, 1.4, { shirt: C.red, pants: '#2b3550', hair: '#2a1d15', style: 'short', skin: C.skin[2], armL: [105, 70, 95, 60], armR: [8, 70, 0, 70] });
    const r = L.person(710, 585, 1.4, { shirt: C.blue, pants: '#2b3550', hair: '#d9a441', style: 'long', skin: C.skin[0], armR: [75, 70, 85, 60], armL: [172, 70, 180, 70] });
    const motion = `<path d="M330 292 Q 380 270 396 288 M330 344 Q 370 360 392 346" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
    return wrap(l + r + ball, { bg });
  })();

  // 3: hurdle
  const p3 = (() => {
    const bar = `<g filter="url(#soft)"><rect x="415" y="440" width="12" height="100" fill="#cfd5db"/><rect x="615" y="440" width="12" height="100" fill="#cfd5db"/><rect x="380" y="532" width="80" height="12" rx="6" fill="#9aa3ad"/><rect x="580" y="532" width="80" height="12" rx="6" fill="#9aa3ad"/>
<rect x="405" y="398" width="232" height="46" rx="8" fill="#fff"/><rect x="405" y="398" width="232" height="46" rx="8" fill="none" stroke="#e3e7ea" stroke-width="3"/><path d="M440 398 h40 l-40 46 h-40z M530 398 h40 l-40 46 h-40z M620 398 h17 v46 h-57z" fill="${C.red}" opacity="0"/>
<rect x="450" y="398" width="46" height="46" fill="${C.red}"/><rect x="542" y="398" width="46" height="46" fill="${C.red}"/></g>`;
    const A = ath(440, 392, { k: 1.4, ta: -55, shirt: C.green, pants: '#2b3550', skin: C.skin[1], torso: 125, legF: [-8, 5], legB: [190, 110], armF: [20, 70], armB: [165, 100], band: '#fff', hair: '#3b2a20' });
    return wrap(track(300) + L.shadowEllipse(520, 548, 200, 12) + bar + A, { bg: '' });
  })();

  // 4: bridge over river
  const p4 = (() => {
    const bg = L.bgSky() + L.sun(760, 110, 46) + L.cloud(200, 100, 1);
    const water = `<rect x="0" y="380" width="900" height="220" fill="url(#gWater)"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${40 + i * 190} ${470 + (i % 2) * 40} q 30 -14 60 0 t 60 0" stroke="#fff" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>`).join('');
    const banks = `<path d="M0 330 H120 V400 Q 60 440 0 470Z" fill="#5faf5e"/><path d="M900 330 H780 V400 Q 840 440 900 470Z" fill="#5faf5e"/>`;
    // stone bridge: deck + 3 arches
    const arches = [210, 450, 690].map(cx => `<path d="M${cx - 95} 430 V400 A 95 95 0 0 1 ${cx + 95} 400 V430Z" fill="#2a6aa8" opacity="0"/>`).join('');
    let b = `<g filter="url(#shadow)"><path d="M60 270 H840 V440 H60Z" fill="#c9bfae"/>`;
    b += `<rect x="40" y="226" width="820" height="50" rx="10" fill="#b4a995"/><rect x="40" y="226" width="820" height="14" rx="7" fill="#d8cfbf"/>`;
    b += `</g>`;
    // arches cutouts: draw water-colored arch shapes on top of the bridge body
    let cut = '';
    for (const cx of [210, 450, 690]) cut += `<path d="M${cx - 90} 440 V400 Q ${cx - 90} 322 ${cx} 322 Q ${cx + 90} 322 ${cx + 90} 400 V440Z" fill="url(#p23d-w)"/>`;
    let stones = '';
    for (let i = 0; i < 16; i++) stones += `<rect x="${60 + i * 50}" y="226" width="3" height="50" fill="#9b907d" opacity=".6"/>`;
    const defs = `<defs><linearGradient id="p23d-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f2"/><stop offset="1" stop-color="#4fb0e8"/></linearGradient></defs>`;
    const arch2 = [210, 450, 690].map(cx => `<path d="M${cx - 100} 440 V400 Q ${cx - 100} 312 ${cx} 312 Q ${cx + 100} 312 ${cx + 100} 400 V440" stroke="#a79c88" stroke-width="14" fill="none"/>`).join('');
    const pier = [330, 570].map(x => `<rect x="${x - 20}" y="300" width="40" height="140" fill="#b4a995"/>`).join('');
    const foam = `<ellipse cx="330" cy="442" rx="38" ry="8" fill="#fff" opacity=".6"/><ellipse cx="570" cy="442" rx="38" ry="8" fill="#fff" opacity=".6"/>`;
    return wrap(defs + banks + `<rect x="0" y="380" width="900" height="30" fill="url(#gWater)" opacity="0"/>` + b + arch2 + cut + pier + foam + stones.replace(/stroke/g, 'stroke') , { bg: bg + water });
  })();
  return [p1, p2, p3, p4];
};
