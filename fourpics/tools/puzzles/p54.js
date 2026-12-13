module.exports = (L) => {
  const C = L.C;
  const defs = `<defs>
  <radialGradient id="p54-lt" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#fff3b8"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></radialGradient>
  <linearGradient id="p54-rail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0aa6f"/><stop offset=".5" stop-color="#f7d6a0"/><stop offset="1" stop-color="#b9824a"/></linearGradient>
  <linearGradient id="p54-nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1233"/><stop offset=".7" stop-color="#2b3a7a"/><stop offset="1" stop-color="#5a5aa6"/></linearGradient>
  <linearGradient id="p54-nur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde7ef"/><stop offset="1" stop-color="#fff3d8"/></linearGradient>
  </defs>`;
  const mini = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -50 Q-90 -110 -100 -30 Q-60 -40 -50 -10Z M0 -50 Q90 -110 100 -30 Q60 -40 50 -10Z" fill="#fff"/><path d="M-30 -60 Q-44 -10 -52 30 Q0 44 52 30 Q44 -10 30 -60Q0 -76 -30 -60Z" fill="#fff"/><circle cx="0" cy="-84" r="22" fill="#fff6e0"/><ellipse cx="0" cy="-114" rx="24" ry="7" fill="none" stroke="#f2b632" stroke-width="6"/></g>`;

  // 1 ladder dream
  const p1 = () => {
    let s = defs + L.rect(0, 0, 900, 600, 'url(#p54-nt)') + L.bgNight(60).replace(/<rect[^>]*gNight[^>]*\/>/, '');
    s += `<ellipse cx="450" cy="20" rx="330" ry="300" fill="url(#p54-lt)"/>`;
    s += L.rays(450, -20, 14, 800, '#fff7c2', .18);
    s += L.cloud(240, 90, 1.1, '#fff', .75) + L.cloud(660, 80, 1.0, '#fff', .75);
    // ground
    s += `<path d="M0 540 Q 220 480 450 520 T 900 500 V600 H0Z" fill="#1e2a52"/><path d="M0 570 Q 300 530 600 560 T 900 550 V600 H0Z" fill="#141c3d"/>`;
    // ladder: rails converge upward
    s += `<g filter="url(#soft)">`;
    s += `<path d="M345 545 L425 40" stroke="url(#p54-rail)" stroke-width="28" stroke-linecap="round"/><path d="M575 545 L475 40" stroke="url(#p54-rail)" stroke-width="28" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) {
      const t = i / 8.6, y = 505 - t * 440;
      const xl = 345 + (425 - 345) * ((545 - y) / 505), xr = 575 + (475 - 575) * ((545 - y) / 505);
      s += `<path d="M${xl.toFixed(0)} ${y.toFixed(0)} H${xr.toFixed(0)}" stroke="#f7d6a0" stroke-width="${(14 - t * 6).toFixed(0)}" stroke-linecap="round"/>`;
    }
    s += `</g>`;
    s += mini(430, 400, .62) + mini(505, 250, .45) + mini(440, 135, .32);
    // sleeper
    s += `<g transform="translate(250 560)"><ellipse cx="0" cy="8" rx="150" ry="12" fill="#000" opacity=".3"/>`;
    s += `<ellipse cx="-120" cy="-2" rx="44" ry="22" fill="#8d867a"/>`;
    s += `<rect x="-100" y="-40" width="210" height="44" rx="22" fill="#c0463a"/>`;
    s += `<ellipse cx="116" cy="-6" rx="22" ry="12" fill="#5e3b24"/>`;
    s += `<circle cx="-104" cy="-34" r="30" fill="#e8b88c"/><path d="M-132 -40 Q-104 -78 -76 -40 Q-104 -56 -132 -40Z" fill="#3b2a20"/><path d="M-116 -30 q 8 6 16 0" stroke="#3b2a20" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    return L.wrap(s, { bg: '' });
  };

  // 2 newborn twins
  const p2 = () => {
    let s = defs + `<defs><linearGradient id="p54-w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9f7"/><stop offset="1" stop-color="#f8e7f0"/></linearGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p54-w2)');
    s += `<circle cx="140" cy="110" r="60" fill="#fff" opacity=".6"/><circle cx="780" cy="130" r="80" fill="#fff" opacity=".5"/>`;
    // blanket
    s += `<ellipse cx="450" cy="470" rx="440" ry="120" fill="#fff6e8"/><ellipse cx="450" cy="470" rx="400" ry="100" fill="#ffd9a8" opacity=".5"/>`;
    const baby = (x, y, wrap, hair, hairColor, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#soft)"><ellipse cx="0" cy="120" rx="125" ry="150" fill="${wrap}"/><path d="M-70 40 Q0 120 90 60 M-90 100 Q0 170 100 120" stroke="#ffffff" stroke-width="12" fill="none" opacity=".55" stroke-linecap="round"/><circle cx="0" cy="-30" r="96" fill="#f6d2b0"/>${hair}<path d="M-52 -26 q 14 12 28 0 M24 -26 q 14 12 28 0" stroke="#3b2a20" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-18 24 q 18 16 36 0" stroke="#b5603f" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-62" cy="12" r="15" fill="#f29a8a" opacity=".55"/><circle cx="62" cy="12" r="15" fill="#f29a8a" opacity=".55"/></g>`;
    const hairA = `<path d="M-90 -50 Q-70 -135 0 -130 Q70 -135 90 -50 Q60 -92 0 -92 Q-60 -92 -90 -50Z" fill="#c9562f"/><path d="M-20 -128 q 8 -26 24 -6" stroke="#c9562f" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    const hairB = `<path d="M-14 -126 q 14 -22 28 0" stroke="#7a4b2a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += baby(290, 250, '#9fd3f5', hairA, '', -4);
    s += baby(610, 250, '#ffe27a', hairB, '', 4);
    return L.wrap(s, { bg: '' });
  };

  // 3 wrestling at night
  const p3 = () => {
    let s = defs + L.rect(0, 0, 900, 600, 'url(#p54-nt)') + L.bgNight(70).replace(/<rect[^>]*gNight[^>]*\/>/, '');
    // moon
    s += `<circle cx="720" cy="120" r="140" fill="url(#gGlow)" opacity=".35"/><circle cx="720" cy="120" r="56" fill="#fff6d0"/><circle cx="740" cy="106" r="50" fill="#0e1a45" opacity="0"/>`;
    // dawn glow low on horizon
    // river
    s += `<path d="M0 480 H900 V600 H0Z" fill="#1a2a60"/><path d="M60 520 H240 M360 550 H560 M640 515 H830 M180 575 H330" stroke="#6f86c9" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
    s += `<path d="M0 470 Q 150 440 320 470 T 640 465 T 900 450 V490 H0Z" fill="#0f1738"/>`;
    // silhouettes locked together
    const fig = (x, y, tilt, col, rim, dir) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(1.15)" fill="${col}">
      <rect x="-40" y="-130" width="28" height="132" rx="13" transform="rotate(${dir * -10} -26 -130)"/>
      <rect x="12" y="-130" width="28" height="132" rx="13" transform="rotate(${dir * 14} 26 -130)"/>
      <rect x="-44" y="-262" width="88" height="150" rx="36"/>
      <rect x="-12" y="-296" width="24" height="40" rx="8"/>
      <circle cx="0" cy="-322" r="40"/>
    </g>`;
    s += `<g filter="url(#soft)">`;
    s += fig(300, 560, 11, '#0a0f26', '#f6a35c', -1);
    s += fig(600, 560, -11, '#4a5aa0', '#f6a35c', 1);
    // arms locked across the middle
    s += `<path d="M392 290 Q460 268 548 312" stroke="#0a0f26" stroke-width="32" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M508 290 Q440 330 360 318" stroke="#4a5aa0" stroke-width="32" stroke-linecap="round" fill="none"/>`;
    s += `</g>`;
    return L.wrap(s, { bg: '' });
  };

  // 4 coat of many colors
  const p4 = () => {
    let s = defs + `<defs><linearGradient id="p54-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c58a"/><stop offset="1" stop-color="#ffeccb"/></linearGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p54-day)');
    s += L.sun(450, 170, 60) + L.rect(0, 500, 900, 100, '#d9b877') + `<path d="M0 500 Q 200 470 450 495 T 900 490 V520 H0Z" fill="#c9a760"/>`;
    const k = 1.35;
    // father (left) facing right-ish: white hair + beard, brown robe
    s += L.person(145, 592, k, { skin: C.skin[2], hair: '#d8d8d8', style: 'beard', shirt: '#8a5a3b', robe: true, armR: [17, 50, 17, 50], armL: [100, 60, 95, 56] });
    s += L.person(755, 592, k, { skin: C.skin[2], hair: '#3b2a20', style: 'curly', shirt: '#f4efe2', robe: true, armL: [163, 50, 163, 50], armR: [85, 60, 95, 56] });
    // coat: striped tunic held between them
    const stripes = ['#d6453d', '#f0883e', '#ffd95a', '#4caf6a', '#3d7fd6', '#7e5bc0'];
    s += `<g filter="url(#soft)">`;
    // body of coat
    const bx = 400, bw = 100, by = 290;
    stripes.forEach((c, i) => { s += `<rect x="${bx + i * bw / 6}" y="${by}" width="${bw / 6 + 1}" height="230" fill="${c}"/>`; });
    // sleeves left and right
    stripes.slice(0, 3).forEach((c, i) => { s += `<path d="M${bx} ${by + i * 16} L${bx - 62 + i * 4} ${by + 40 + i * 0} L${bx - 62 + i * 4} ${by + 62} L${bx} ${by + 16 + i * 16 + 12}Z" fill="${c}"/>`; });
    s += `<path d="M${bx} ${by + 6} L${bx - 62} ${by + 28} V${by + 66} L${bx} ${by + 70}Z" fill="#d6453d"/><path d="M${bx} ${by + 40} L${bx - 62} ${by + 40} V${by + 66} L${bx} ${by + 70}Z" fill="#f0883e"/>`;
    s += `<path d="M${bx + bw} ${by + 6} L${bx + bw + 62} ${by + 28} V${by + 66} L${bx + bw} ${by + 70}Z" fill="#3d7fd6"/><path d="M${bx + bw} ${by + 40} L${bx + bw + 62} ${by + 40} V${by + 66} L${bx + bw} ${by + 70}Z" fill="#7e5bc0"/>`;
    s += `<path d="M${bx + 40} ${by} Q ${bx + 70} ${by + 28} ${bx + 100} ${by}Z" fill="#ffeccb"/>`;
    s += `</g>`;
    return L.wrap(s, { bg: '' });
  };
  return [p1(), p2(), p3(), p4()];
};
