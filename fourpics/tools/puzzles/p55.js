module.exports = (L) => {
  const C = L.C;
  const defs = `<defs>
  <linearGradient id="p55-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dfb4"/><stop offset="1" stop-color="#e6bd80"/></linearGradient>
  <linearGradient id="p55-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9824a"/><stop offset="1" stop-color="#8a5a30"/></linearGradient>
  <linearGradient id="p55-fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f0883e"/><stop offset=".55" stop-color="#ffc83a"/><stop offset="1" stop-color="#fff3a8"/></linearGradient>
  <linearGradient id="p55-cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c84a5a"/><stop offset=".5" stop-color="#ee7b86"/><stop offset="1" stop-color="#b73a4c"/></linearGradient>
  <linearGradient id="p55-dim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a4a"/><stop offset="1" stop-color="#7a4a3a"/></linearGradient>
  </defs>`;
  const room = (wall = 'url(#p55-wall)') => L.rect(0, 0, 900, 600, wall) + L.rect(0, 470, 900, 130, 'url(#p55-floor)') + `<rect x="0" y="462" width="900" height="10" fill="#00000026"/>`;
  const flame = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="-26" rx="46" ry="52" fill="url(#gGlow)" opacity=".9"/><path d="M0 -62 Q 22 -34 19 -14 Q 15 2 0 2 Q -15 2 -19 -14 Q -22 -34 0 -62Z" fill="url(#p55-fl)"/><path d="M0 -30 Q 9 -18 7 -8 Q 5 0 0 0 Q -5 0 -7 -8 Q -9 -18 0 -30Z" fill="#fffbe0"/></g>`;

  // 1 upper room, gathered disciples
  const p1 = () => {
    let s = defs + room();
    // arched window
    s += `<path d="M350 330 V170 Q350 90 450 90 Q550 90 550 170 V330Z" fill="#a9d6f5"/><path d="M350 330 V170 Q350 90 450 90 Q550 90 550 170 V330Z" fill="none" stroke="#8a5a30" stroke-width="14"/><path d="M450 90 V330 M350 210 H550" stroke="#8a5a30" stroke-width="8"/>`;
    s += `<rect x="330" y="326" width="240" height="16" rx="5" fill="#8a5a30"/>`;
    // lamps on walls
    s += `<circle cx="150" cy="200" r="14" fill="#ffd95a"/><circle cx="150" cy="200" r="50" fill="url(#gGlow)" opacity=".6"/><circle cx="750" cy="200" r="14" fill="#ffd95a"/><circle cx="750" cy="200" r="50" fill="url(#gGlow)" opacity=".6"/>`;
    // table in middle
    s += `<g filter="url(#soft)"><rect x="300" y="430" width="300" height="24" rx="8" fill="#8a5a30"/><rect x="320" y="454" width="20" height="46" fill="#6e4328"/><rect x="560" y="454" width="20" height="46" fill="#6e4328"/></g>`;
    // back row
    const back = [
      [190, 470, { skin: C.skin[2], hair: '#3b2a20', style: 'beard', shirt: '#3d7fd6', robe: true }],
      [330, 470, { skin: C.skin[1], hair: '#6b4a2a', style: 'short', shirt: '#4caf6a', robe: true }],
      [570, 470, { skin: C.skin[3], hair: '#222', style: 'curly', shirt: '#f0883e', robe: true }],
      [710, 470, { skin: C.skin[0], hair: '#8a8a8a', style: 'beard', shirt: '#7e5bc0', robe: true }],
    ];
    back.forEach(([x, y, o]) => { s += L.person(x, y, .78, Object.assign({ armL: [100, 60, 90, 50], armR: [80, 60, 90, 50] }, o)); });
    // front row
    s += L.person(120, 590, .95, { skin: C.skin[1], hair: '#3b2a20', style: 'short', shirt: '#d6453d', robe: true, armR: [70, 60, 20, 50] });
    s += L.person(450, 590, 1.0, { skin: C.skin[2], hair: '#3b2a20', style: 'beard', shirt: '#2aa6a0', robe: true });
    s += L.person(790, 590, .95, { skin: C.skin[3], hair: '#222', style: 'short', shirt: '#f2b632', robe: true, armL: [110, 60, 160, 50] });
    s += L.person(255, 595, .95, { skin: C.skin[0], hair: '#7a4b2a', style: 'long', shirt: '#f08fa7', robe: true });
    s += L.person(645, 595, .95, { skin: C.skin[1], hair: '#c9a060', style: 'veil', veil: '#f4efe2', shirt: '#9bd0ee', robe: true });
    return L.wrap(s, { bg: '' });
  };

  // 2 curtains blowing
  const p2 = () => {
    let s = defs + room('#e9d3a7');
    // window opening with bright sky
    s += `<rect x="190" y="60" width="520" height="440" rx="6" fill="#8a5a30"/>`;
    s += `<rect x="206" y="76" width="488" height="408" fill="url(#gSky)"/>`;
    s += L.cloud(330, 230, 1.1) + L.cloud(580, 170, .8);
    s += `<path d="M450 76 V484 M206 280 H694" stroke="#8a5a30" stroke-width="10"/>`;
    // wind swooshes
    s += `<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"><path d="M230 320 Q 330 290 420 320 T 600 310 Q 640 300 650 330"/><path d="M250 400 Q 350 370 430 400 T 610 395"/><path d="M270 150 Q 340 130 410 160 T 540 150"/></g>`;
    // rod
    s += `<rect x="150" y="48" width="600" height="16" rx="8" fill="#6e4328"/><circle cx="150" cy="56" r="14" fill="#c98a14"/><circle cx="750" cy="56" r="14" fill="#c98a14"/>`;
    // curtains flying to the right
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M170 64 H300 Q 420 66 540 112 Q 620 135 700 118 Q 690 175 640 205 Q 580 240 610 290 Q 640 340 590 390 Q 540 420 470 400 Q 400 450 340 510 Q 270 540 205 520 Q 235 300 170 64Z" fill="url(#p55-cur)"/>`;
    s += `<path d="M230 70 Q 270 300 230 520 M300 70 Q 340 300 320 515 M390 80 Q 440 250 400 450 M490 100 Q 540 220 500 330 M590 126 Q 620 200 600 250" stroke="#a5384a" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>`;
    s += `</g>`;
    s += `<g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"><path d="M520 290 Q 620 270 700 300 Q 780 330 840 290 Q 880 265 860 235"/><path d="M500 360 Q 600 340 690 372 Q 770 400 830 370"/><path d="M450 440 Q 540 425 620 450 Q 700 470 770 440"/></g>`;
    return L.wrap(s, { bg: '' });
  };

  // 3 small flames above heads
  const p3 = () => {
    let s = defs + L.rect(0, 0, 900, 600, 'url(#p55-dim)') + L.rect(0, 480, 900, 120, '#5a3a30');
    s += `<ellipse cx="450" cy="240" rx="420" ry="260" fill="url(#gGlow)" opacity=".4"/>`;
    const ppl = [
      [200, { skin: C.skin[1], hair: '#3b2a20', style: 'beard', shirt: '#3d7fd6', robe: true }],
      [450, { skin: C.skin[2], hair: '#3b2a20', style: 'short', shirt: '#f4efe2', robe: true }],
      [700, { skin: C.skin[0], hair: '#7a4b2a', style: 'long', shirt: '#d6453d', robe: true }],
    ];
    ppl.forEach(([x, o]) => { s += L.person(x, 585, 1.05, Object.assign({ armL: [100, 60, 80, 50], armR: [80, 60, 100, 50] }, o)); });
    const hy = 585 - 330 * 1.05; // head top approx 239
    ppl.forEach(([x]) => { s += flame(x, hy - 16, 1.15); });
    return L.wrap(s, { bg: '' });
  };

  // 4 joyful speaking crowd
  const p4 = () => {
    let s = defs + L.bgSky() + L.cloud(150, 110, 1.1) + L.cloud(780, 150, .9) + L.hills(450) + `<rect x="0" y="540" width="900" height="60" fill="#4fa456"/>`;
    const ppl = [
      [140, .95, { skin: C.skin[3], hair: '#222', style: 'curly', shirt: '#f0883e', armL: [-130, 70, -100, 56], armR: [100, 60, 90, 50] }],
      [330, 1.0, { skin: C.skin[1], hair: '#3b2a20', style: 'beard', shirt: '#3d7fd6', armL: [100, 60, 90, 50], armR: [-50, 70, -80, 56] }],
      [570, 1.0, { skin: C.skin[0], hair: '#7a4b2a', style: 'long', shirt: '#d6453d', armL: [-130, 70, -80, 56], armR: [80, 60, 90, 50] }],
      [760, .95, { skin: C.skin[2], hair: '#555', style: 'short', shirt: '#4caf6a', armL: [100, 60, 90, 50], armR: [-50, 70, -100, 56] }],
    ];
    ppl.forEach(([x, k, o]) => {
      s += L.person(x, 585, k, Object.assign({ mouth: 'open' }, o));
      // sound arcs by mouth (toward center)
      const hx = x, hy = 585 - 270 * k, dir = x < 450 ? 1 : -1;
      s += `<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".95"><path d="M${hx + dir * 62} ${hy - 16} q ${dir * 14} 16 0 32"/><path d="M${hx + dir * 80} ${hy - 30} q ${dir * 22} 30 0 60"/></g>`;
    });
    // sparkles
    const sp = [[240, 120], [450, 90], [660, 120], [60, 260], [850, 250], [450, 200]];
    sp.forEach(([x, y]) => { s += L.star5(x, y, 16, '#ffd95a', 0); });
    return L.wrap(s, { bg: '' });
  };
  return [p1(), p2(), p3(), p4()];
};
