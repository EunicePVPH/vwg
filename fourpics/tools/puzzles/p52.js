module.exports = (L) => {
  const C = L.C;
  const defs = `<defs>
  <linearGradient id="p52-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a93dd"/><stop offset=".6" stop-color="#a9d4f7"/><stop offset="1" stop-color="#fff4cf"/></linearGradient>
  <linearGradient id="p52-pearl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f1e8f4"/><stop offset="1" stop-color="#d7e4f2"/></linearGradient>
  <linearGradient id="p52-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a14"/><stop offset=".4" stop-color="#ffe27a"/><stop offset="1" stop-color="#d9a02a"/></linearGradient>
  <linearGradient id="p52-road" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e5a52a"/><stop offset=".6" stop-color="#ffd34e"/><stop offset="1" stop-color="#fff3b0"/></linearGradient>
  <radialGradient id="p52-light" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#fff8d0"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient>
  <linearGradient id="p52-robe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e4eefb"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d4e1f3"/></linearGradient>
  </defs>`;
  const cloudBank = (y, c = '#fff', o = 1) => `<g fill="${c}" opacity="${o}"><ellipse cx="80" cy="${y}" rx="170" ry="60"/><ellipse cx="260" cy="${y + 20}" rx="170" ry="55"/><ellipse cx="470" cy="${y + 10}" rx="190" ry="62"/><ellipse cx="690" cy="${y + 20}" rx="170" ry="56"/><ellipse cx="860" cy="${y}" rx="150" ry="60"/><rect x="0" y="${y + 20}" width="900" height="${620 - y}"/></g>`;

  // 1 pearly gates
  const p1 = () => {
    let s = defs + L.rect(0, 0, 900, 600, 'url(#p52-sky)');
    s += `<circle cx="450" cy="300" r="300" fill="url(#p52-light)"/>`;
    s += L.cloud(120, 120, 1.1, '#fff', .9) + L.cloud(790, 100, 1, '#fff', .9);
    // light behind gates
    s += `<rect x="300" y="110" width="300" height="400" fill="url(#p52-light)"/>`;
    // arch pillars
    s += `<g filter="url(#shadow)">`;
    s += `<rect x="150" y="100" width="70" height="420" rx="14" fill="url(#p52-gold)"/>`;
    s += `<rect x="680" y="100" width="70" height="420" rx="14" fill="url(#p52-gold)"/>`;
    s += `<circle cx="185" cy="96" r="34" fill="url(#p52-pearl)"/><circle cx="715" cy="96" r="34" fill="url(#p52-pearl)"/>`;
    s += `<circle cx="185" cy="96" r="34" fill="none" stroke="#f2b632" stroke-width="6"/><circle cx="715" cy="96" r="34" fill="none" stroke="#f2b632" stroke-width="6"/>`;
    // top arch bar
    s += `<path d="M150 150 Q450 40 750 150 V190 Q450 90 150 190Z" fill="url(#p52-gold)"/>`;
    s += `</g>`;
    // door panels, opened a little with light between
    const door = (x0, x1, flip) => {
      const top = flip ? 'M' + x0 + ' 215 Q' + ((x0 + x1) / 2) + ' 150 ' + x1 + ' 200' : 'M' + x0 + ' 200 Q' + ((x0 + x1) / 2) + ' 150 ' + x1 + ' 215';
      return `<path d="${top} V510 H${x0} Z" fill="url(#p52-pearl)"/><path d="${top} V510 H${x0} Z" fill="none" stroke="#f2b632" stroke-width="6"/>` +
        [1, 2, 3, 4].map(i => `<rect x="${x0 + (x1 - x0) * i / 5 - 3}" y="240" width="6" height="270" fill="#f2b632" opacity=".9"/>`).join('') +
        `<circle cx="${flip ? x0 + 26 : x1 - 26}" cy="380" r="13" fill="#f2b632"/>`;
    };
    s += door(220, 436, false) + door(464, 680, true);
    // clouds at feet
    s += cloudBank(500, '#fff', 1) + L.shadowEllipse(450, 500, 0, 0);
    return L.wrap(s, { bg: '' });
  };

  // 2 golden street
  const p2 = () => {
    let s = defs + L.rect(0, 0, 900, 600, 'url(#p52-sky)');
    s += `<circle cx="450" cy="250" r="330" fill="url(#p52-light)"/>`;
    s += L.rays(450, 250, 18, 700, '#fff7c2', .3);
    s += L.cloud(150, 130, 1, '#fff', .9) + L.cloud(760, 150, .9, '#fff', .9);
    // side clouds ground
    s += `<path d="M0 270 H900 V600 H0Z" fill="#f5fbff"/>`;
    s += `<ellipse cx="100" cy="300" rx="260" ry="40" fill="#fff"/><ellipse cx="820" cy="300" rx="260" ry="40" fill="#fff"/>`;
    // road
    s += `<path d="M418 270 L482 270 L900 600 H0Z" fill="url(#p52-road)" filter="url(#soft)"/>`;
    s += `<defs><clipPath id="p52-clip"><path d="M418 270 L482 270 L900 600 H0Z"/></clipPath></defs><g clip-path="url(#p52-clip)">`;
    // bricks: horizontal courses in perspective
    let ys = [], y = 276, step = 6; while (y < 600) { ys.push(y); step *= 1.28; y += step; }
    ys.forEach(yy => { s += `<path d="M${450 - (32 + (yy - 270) * 1.38)} ${yy} H${450 + (32 + (yy - 270) * 1.38)}" stroke="#b9801a" stroke-width="${2 + (yy - 270) / 40}" opacity=".5"/>`; });
    for (let i = -6; i <= 6; i++) { s += `<path d="M${450 + i * 5} 270 L${450 + i * 140} 600" stroke="#b9801a" stroke-width="3" opacity=".4"/>`; }
    s += `</g>`;
    // edge shine
    s += `<path d="M418 270 L0 600 H120 L440 280Z" fill="#fff" opacity=".15"/>`;
    s += `<circle cx="450" cy="268" r="44" fill="url(#p52-light)"/>`;
    return L.wrap(s, { bg: '' });
  };

  const angel = (x, y, k, tilt = 0, arms = 'up') => {
    let g = `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${k})" filter="url(#soft)">`;
    const wing = f => `<g transform="scale(${f} 1)"><path d="M20 -170 Q150 -270 215 -150 Q160 -150 190 -90 Q140 -100 150 -40 Q100 -60 60 -50Z" fill="#fff"/><path d="M40 -160 Q140 -230 190 -150" stroke="#dfe9f6" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M60 -120 Q130 -150 170 -100" stroke="#dfe9f6" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
    g += wing(1) + wing(-1);
    g += `<path d="M-60 -170 Q-78 -60 -104 20 Q0 48 104 20 Q78 -60 60 -170 Q0 -196 -60 -170Z" fill="url(#p52-robe)"/>`;
    g += `<path d="M-14 -150 Q-20 -60 -30 20 M16 -150 Q22 -60 36 20" stroke="#cfdcf0" stroke-width="5" fill="none"/>`;
    // arms raised in praise
    if (arms === 'up') {
      g += L.arm(-48, -150, -140, 60, -100, 56, '#ffffff', 24, '#fff2dc') + L.arm(48, -150, -40, 60, -80, 56, '#ffffff', 24, '#fff2dc');
    } else {
      g += L.arm(-48, -150, 100, 50, 20, 52, '#ffffff', 24, '#fff2dc') + L.arm(48, -150, 80, 50, 160, 52, '#ffffff', 24, '#fff2dc');
    }
    g += `<rect x="-11" y="-196" width="22" height="22" fill="#fff2dc"/><circle cx="0" cy="-222" r="38" fill="#fff2dc"/>`;
    g += `<ellipse cx="0" cy="-278" rx="40" ry="11" fill="none" stroke="#f2b632" stroke-width="9"/>`;
    g += `</g>`;
    return g;
  };

  const p3 = () => {
    let s = defs + `<defs><linearGradient id="p52-lum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fc9"/><stop offset=".6" stop-color="#7fb8ee"/><stop offset="1" stop-color="#e6f2ff"/></linearGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p52-lum)');
    s += `<circle cx="450" cy="230" r="300" fill="url(#p52-light)" opacity=".55"/>`;
    s += L.rays(450, 230, 20, 800, '#ffffff', .22);
    s += L.cloud(110, 110, 1.1, '#fff', .9) + L.cloud(800, 160, 1, '#fff', .9);
    s += angel(450, 440, 1.15, 0, 'up');
    s += angel(140, 480, .7, -6, 'down');
    s += angel(760, 480, .7, 6, 'down');
    s += cloudBank(500, '#fff', .98);
    return L.wrap(s, { bg: '' });
  };

  const p4 = () => {
    let s = defs + `<defs><radialGradient id="p52-dsk" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#fff9d6"/><stop offset=".5" stop-color="#ffd978"/><stop offset="1" stop-color="#6e5cc0"/></radialGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p52-dsk)');
    s += L.rays(450, 290, 24, 900, '#ffffff', .22);
    // rainbow arch
    const bands = ['#d6453d', '#f0883e', '#ffd95a', '#4caf6a', '#3d7fd6', '#7e5bc0'];
    bands.forEach((c, i) => { const r = 300 - i * 14; s += `<path d="M${450 - r} 420 A${r} ${r} 0 0 1 ${450 + r} 420" fill="none" stroke="${c}" stroke-width="15" opacity=".85"/>`; });
    s += `<circle cx="450" cy="300" r="190" fill="url(#p52-light)" opacity=".9"/>`;
    // throne
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M345 410 V170 Q345 120 395 120 H505 Q555 120 555 170 V410Z" fill="url(#p52-gold)"/>`;
    s += `<path d="M375 400 V180 Q375 150 405 150 H495 Q525 150 525 180 V400Z" fill="#c0392b"/>`;
    s += `<path d="M375 400 V180 Q375 150 405 150 H495 Q525 150 525 180 V400Z" fill="none" stroke="#a82f2a" stroke-width="3"/>`;
    s += `<circle cx="450" cy="100" r="26" fill="url(#gGold)"/>`;
    s += `<rect x="300" y="300" width="60" height="110" rx="14" fill="url(#p52-gold)"/><rect x="540" y="300" width="60" height="110" rx="14" fill="url(#p52-gold)"/>`;
    s += `<rect x="330" y="330" width="240" height="60" rx="12" fill="#e8574a"/>`;
    s += `<rect x="320" y="390" width="260" height="40" rx="10" fill="url(#p52-gold)"/>`;
    s += `<rect x="340" y="430" width="30" height="50" fill="url(#p52-gold)"/><rect x="530" y="430" width="30" height="50" fill="url(#p52-gold)"/>`;
    s += `</g>`;
    // steps
    s += `<rect x="250" y="480" width="400" height="30" rx="8" fill="#fff6d8"/><rect x="200" y="508" width="500" height="34" rx="8" fill="#fffdf0"/>`;
    s += cloudBank(585, '#fff', .98);
    return L.wrap(s, { bg: '' });
  };
  return [p1(), p2(), p3(), p4()];
};
