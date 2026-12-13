module.exports = (L) => {
  const { C, wrap } = L;
  // ---- 1: coat of many colors ----
  const p1 = (() => {
    const cols = ['#d6453d', '#f0883e', '#ffd95a', '#4caf6a', '#2aa6a0', '#3d7fd6', '#7e5bc0', '#f08fa7'];
    const body = 'M340 140 L560 140 L610 545 L290 545Z';
    const sl1 = 'M345 140 L255 168 L125 445 L215 475 L330 270Z';
    const sl2 = 'M555 140 L645 168 L775 445 L685 475 L570 270Z';
    let stripes = '';
    for (let i = 0; i < 22; i++) stripes += `<rect x="${100 + i * 31}" y="100" width="32" height="470" fill="${cols[i % cols.length]}"/>`;
    const defs = `<defs><clipPath id="p26a-c"><path d="${body}"/><path d="${sl1}"/><path d="${sl2}"/></clipPath>
<linearGradient id="p26a-sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>`;
    const bg = L.bgPlain('#fff0d0', '#f4d9a2') + `<ellipse cx="450" cy="560" rx="300" ry="26" fill="#000" opacity=".15"/>`;
    let s = `<g filter="url(#shadow)"><g clip-path="url(#p26a-c)">${stripes}<rect x="100" y="100" width="700" height="470" fill="url(#p26a-sh)"/></g></g>`;
    s += `<path d="M345 140 L255 168 L125 445 L215 475" fill="none" stroke="#000" stroke-width="0"/>`;
    s += `<path d="M347 142 L330 270" stroke="#000" stroke-width="5" opacity=".18"/><path d="M553 142 L570 270" stroke="#000" stroke-width="5" opacity=".18"/>`;
    s += `<path d="M125 445 L215 475 L222 440 L140 410Z" fill="#fff4dc"/><path d="M775 445 L685 475 L678 440 L760 410Z" fill="#fff4dc"/>`;
    s += `<path d="M340 140 Q450 200 560 140 L505 140 L450 250 L395 140Z" fill="#fff4dc"/><path d="M450 250 V545" stroke="#000" stroke-width="4" opacity=".15"/>`;
    s += `<rect x="296" y="505" width="308" height="40" fill="#fff4dc" opacity=".0"/>`;
    s += [0, 1, 2].map(i => `<circle cx="450" cy="${310 + i * 70}" r="9" fill="#fff4dc"/>`).join('');
    // hanger
    s += `<path d="M450 150 V108 q 0 -26 24 -26 q 24 0 24 22 q 0 16 -20 20" fill="none" stroke="#8d867a" stroke-width="9" stroke-linecap="round"/>`;
    s += `<path d="M260 172 Q 450 120 640 172" fill="none" stroke="${C.brown}" stroke-width="14" stroke-linecap="round" opacity=".0"/>`;
    return wrap(defs + `<g transform="translate(450 330) scale(1.12) translate(-450 -330)">${s}</g>`, { bg });
  })();

  // ---- 2: sun, moon and stars together ----
  const p2 = (() => {
    const defs = `<defs><linearGradient id="p26b-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1f5e"/><stop offset=".6" stop-color="#5a3f95"/><stop offset="1" stop-color="#c76f8f"/></linearGradient>
<mask id="p26b-m"><rect width="900" height="600" fill="#fff"/><circle cx="715" cy="278" r="100" fill="#000"/></mask></defs>`;
    const bg = L.rect(0, 0, 900, 600, 'url(#p26b-sky)');
    let s = L.rays(210, 290, 16, 1000, '#ffe9a0', .12) + L.sun(210, 290, 120);
    s += `<circle cx="640" cy="290" r="260" fill="url(#gGlow)" opacity=".18"/><g filter="url(#soft)"><circle cx="660" cy="300" r="118" fill="#f6efd2" mask="url(#p26b-m)"/></g>`;
    const stars = [[410, 90, 30], [480, 170, 24], [380, 240, 22], [450, 330, 28], [390, 430, 22], [470, 510, 26], [560, 70, 20], [850, 120, 22], [820, 480, 24], [90, 90, 20], [90, 510, 22]];
    stars.forEach(([x, y, r]) => { s += `<circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="url(#gGlow)" opacity=".5"/>` + L.star5(x, y, r, '#ffe27a'); });
    return wrap(defs + s, { bg });
  })();

  // ---- 3: sacks of grain ----
  const sack = (x, y, s, col = '#cfa96c', rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#soft)"><path d="M-70 0 Q-92 -100 -48 -150 L-22 -176 Q 0 -166 22 -176 L48 -150 Q 92 -100 70 0 Q 0 20 -70 0Z" fill="${col}"/><path d="M-30 -150 Q -34 -110 -40 -40 M 30 -150 Q 36 -110 42 -40" stroke="#00000022" stroke-width="5" fill="none"/><path d="M-26 -170 Q 0 -150 26 -170 L 30 -196 Q 0 -208 -30 -196Z" fill="${col}"/><path d="M-30 -168 Q 0 -150 30 -168" stroke="#8a5a3b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-50 -90 Q 0 -70 50 -90" stroke="#ffffff33" stroke-width="12" fill="none"/></g>`;
  const wheat = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0 V-150" stroke="#c9a14a" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="-12" cy="${-150 + i * 18}" rx="8" ry="14" fill="#f2c14e" transform="rotate(-25 -12 ${-150 + i * 18})"/><ellipse cx="12" cy="${-150 + i * 18}" rx="8" ry="14" fill="#f2c14e" transform="rotate(25 12 ${-150 + i * 18})"/>`).join('')}<ellipse cx="0" cy="-176" rx="8" ry="16" fill="#f2c14e"/></g>`;
  const p3 = (() => {
    const bg = L.bgRoom('url(#gRoom)', '#b27a45') + `<rect x="0" y="0" width="900" height="470" fill="#e8c88f"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 100}" y="0" width="4" height="470" fill="#00000010"/>`).join('') + L.rect(0, 462, 900, 10, '#00000022');
    let s = wheat(90, 480, 1.4, -8) + wheat(150, 490, 1.2, 6) + wheat(820, 480, 1.4, 8) + wheat(760, 490, 1.2, -5);
    s += L.shadowEllipse(450, 540, 360, 24, .25);
    s += sack(300, 540, 1.05, '#d3ad70') + sack(450, 548, 1.05, '#c99d5e') + sack(600, 540, 1.05, '#d3ad70');
    s += sack(375, 395, 1.05, '#c99d5e', -3) + sack(525, 397, 1.05, '#d3ad70', 3);
    // grain pile in front
    s += `<path d="M330 585 Q 450 490 570 585Z" fill="#f2c14e"/>` + Array.from({ length: 26 }, (_, i) => `<ellipse cx="${350 + (i * 37) % 200}" cy="${560 + (i * 13) % 24}" rx="5" ry="3" fill="#c98f1c"/>`).join('');
    return wrap(s, { bg });
  })();

  // ---- 4: Egyptian palace interior ----
  const p4 = (() => {
    const defs = `<defs><linearGradient id="p26d-col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9c28a"/><stop offset=".5" stop-color="#f6dcae"/><stop offset="1" stop-color="#b98a52"/></linearGradient>
<linearGradient id="p26d-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd0f0"/><stop offset="1" stop-color="#ffe2a8"/></linearGradient>
<clipPath id="p26d-door"><path d="M310 160 H590 V470 H310Z"/></clipPath></defs>`;
    let s = L.rect(0, 0, 900, 600, '#e9cf9f');
    // doorway scene
    s += `<g clip-path="url(#p26d-door)"><rect x="310" y="160" width="280" height="310" fill="url(#p26d-sky)"/><circle cx="520" cy="250" r="34" fill="#ffd23f"/><path d="M310 430 Q 450 400 590 430 V470 H310Z" fill="#e8c27a"/><path d="M360 430 L450 330 L540 430Z" fill="#d9a85a"/><path d="M450 330 L540 430 H470Z" fill="#b98a40"/><path d="M330 430 L380 380 L430 430Z" fill="#d9a85a"/></g>`;
    s += `<path d="M300 470 V160 H600 V470" fill="none" stroke="#3b6fb6" stroke-width="22"/><rect x="290" y="130" width="320" height="30" fill="#f2b632"/>`;
    // frieze
    s += `<rect x="0" y="0" width="900" height="110" fill="#3b6fb6"/><rect x="0" y="100" width="900" height="16" fill="#f2b632"/>` + Array.from({ length: 15 }, (_, i) => `<path d="M${i * 60 + 6} 24 h 48 l-24 56Z" fill="${i % 2 ? '#d6453d' : '#f2b632'}"/>`).join('') + `<rect x="0" y="116" width="900" height="8" fill="#d6453d"/>`;
    // floor
    s += `<path d="M0 470 H900 V600 H0Z" fill="#c9a36a"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${450 + (i - 4) * 30} 470 L${450 + (i - 4) * 150} 600" stroke="#a8814b" stroke-width="4"/>`).join('') + `<path d="M0 520 H900 M0 565 H900" stroke="#a8814b" stroke-width="4"/>`;
    // columns
    const col = (x, w, top, bot) => {
      const lotus = `<path d="M${x - w * .8} ${top + 34} Q ${x - w * .9} ${top - 20} ${x - w * .3} ${top - 28} L ${x + w * .3} ${top - 28} Q ${x + w * .9} ${top - 20} ${x + w * .8} ${top + 34}Z" fill="#4caf6a"/><path d="M${x - w * .45} ${top + 34} Q ${x - w * .45} ${top - 6} ${x} ${top - 14} Q ${x + w * .45} ${top - 6} ${x + w * .45} ${top + 34}Z" fill="#2f8a4d"/>`;
      return `<g filter="url(#soft)"><rect x="${x - w * .9}" y="${bot - 26}" width="${w * 1.8}" height="26" rx="6" fill="#b98a52"/><rect x="${x - w / 2}" y="${top + 30}" width="${w}" height="${bot - top - 30}" fill="url(#p26d-col)"/>${lotus}` +
        [0, 1, 2].map(i => `<rect x="${x - w / 2}" y="${top + 60 + i * 120 * w / 80}" width="${w}" height="${16 * w / 80}" fill="${['#d6453d', '#3b6fb6', '#f2b632'][i]}"/>`).join('') + `</g>`;
    };
    s += col(95, 100, 90, 600) + col(805, 100, 90, 600) + col(215, 62, 150, 520) + col(685, 62, 150, 520);
    return wrap(defs + s, { bg: '' });
  })();
  return [p1, p2, p3, p4];
};
