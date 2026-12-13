module.exports = (L) => {
  const { C, wrap, person, sheep, cloud, hills, sun, rays, rect } = L;

  // 1. Lighthouse guiding ships to safety
  const p1 = (() => {
    let s = '';
    s += `<circle cx="450" cy="190" r="300" fill="url(#gGlow)" opacity=".55"/>`;
    s += `<path d="M450 150 L1000 40 V330 Z" fill="#fff7c8" opacity=".38"/><path d="M450 150 L-100 40 V330 Z" fill="#fff7c8" opacity=".38"/>`;
    s += `<rect x="0" y="440" width="900" height="160" fill="url(#gWater)"/>`;
    for (let i = 0; i < 10; i++) { const x = (i * 97) % 900, y = 470 + (i * 41) % 110; s += `<path d="M${x} ${y} q 25 -16 50 0 t 50 0" stroke="#fff" stroke-width="6" fill="none" opacity=".4" stroke-linecap="round"/>`; }
    s += `<path d="M300 520 Q 330 420 450 410 Q 570 420 610 520Z" fill="#6e665b"/><path d="M330 520 Q 360 440 450 432 Q 540 440 580 520Z" fill="#8d867a"/>`;
    s += `<g filter="url(#shadow)"><path d="M405 430 L425 190 H475 L495 430Z" fill="#fff"/>`;
    s += `<path d="M416 340 H484 L489 385 H411Z M423 250 H477 L474 285 H426Z" fill="#d6453d"/>`;
    s += `<rect x="410" y="150" width="80" height="44" rx="6" fill="#ffd95a"/><rect x="418" y="158" width="64" height="28" rx="4" fill="#fff3a8"/>`;
    s += `<path d="M400 150 H500 L450 104Z" fill="#a82f2a"/><rect x="398" y="188" width="104" height="10" rx="4" fill="#4b5560"/></g>`;
    s += `<g transform="translate(720 500)"><path d="M-70 0 H70 L50 36 H-50Z" fill="#c58b52"/><rect x="-4" y="-80" width="8" height="80" fill="#6e4328"/><path d="M4 -76 L54 -10 H4Z" fill="#fff"/></g>`;
    return wrap(s, { bg: L.bgNight(30) });
  })();

  // 2. Life preserver ring
  const p2 = (() => {
    let s = '';
    const cx = 450, cy = 300, R = 175, Wd = 120;
    // waves
    for (let i = 0; i < 14; i++) {
      const x = (i * 137) % 900, y = 40 + (i * 83) % 540;
      s += `<path d="M${x} ${y} q 25 -18 50 0 t 50 0" stroke="#fff" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy + 14}" r="${R + Wd / 2 + 4}" fill="#0a3b6e" opacity=".3"/>`;
    // hole
    s += `<circle cx="${cx}" cy="${cy}" r="${R - Wd / 2}" fill="#2a8fd0"/>`;
    s += `<g filter="url(#shadow)"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff" stroke-width="${Wd}"/></g>`;
    const arc = (a0, a1, col) => {
      const r = Math.PI / 180, ro = R + Wd / 2, ri = R - Wd / 2;
      const P = (rad, a) => `${(cx + Math.cos(a * r) * rad).toFixed(1)} ${(cy + Math.sin(a * r) * rad).toFixed(1)}`;
      return `<path d="M${P(ro, a0)} A${ro} ${ro} 0 0 1 ${P(ro, a1)} L${P(ri, a1)} A${ri} ${ri} 0 0 0 ${P(ri, a0)}Z" fill="${col}"/>`;
    };
    for (let k = 0; k < 4; k++) s += arc(k * 90 - 22, k * 90 + 22, C.red);
    s += `<circle cx="${cx}" cy="${cy}" r="${R + Wd / 2 - 7}" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R - Wd / 2 + 7}" fill="none" stroke="#000" stroke-width="3" opacity=".08"/>`;
    // rope loops
    const rr = Math.PI / 180;
    for (let k = 0; k < 4; k++) {
      const a0 = (k * 90 + 45) * rr, a1 = (k * 90 + 135) * rr, am = (k * 90 + 90) * rr;
      const ro = R + Wd / 2;
      const P = (a, rad) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
      s += `<path d="M${P(a0, ro - 4)} Q ${P(am, ro + 62)} ${P(a1, ro - 4)}" stroke="#d6b27a" stroke-width="9" fill="none" stroke-linecap="round"/>`;
      s += `<path d="M${P(a0, ro - 4)} Q ${P(am, ro + 62)} ${P(a1, ro - 4)}" stroke="#b58a52" stroke-width="3" fill="none" stroke-dasharray="6 10"/>`;
      s += `<circle cx="${(cx + Math.cos(a0) * (R)).toFixed(1)}" cy="${(cy + Math.sin(a0) * R).toFixed(1)}" r="12" fill="#b58a52"/>`;
    }
    return wrap(s, { bg: rect(0, 0, 900, 600, 'url(#gWater)') });
  })();

  // 3. Broken chains
  const p3 = (() => {
    const link = (x, y, w, h, sw, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="none" stroke="url(#gMetal)" stroke-width="${sw}"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="none" stroke="#000" stroke-width="2" opacity=".15"/></g>`;
    // half-open link (C shape): gap on side 'r' or 'l'
    const cLink = (x, y, w, h, sw, side) => {
      const hw = w / 2, hh = h / 2, rr = hh;
      // path around rounded rectangle leaving gap on one side
      if (side === 'r') return `<path d="M${x + hw - rr} ${y - hh} H${x - hw + rr} A${rr} ${rr} 0 0 0 ${x - hw + rr} ${y + hh} H${x + hw - rr}" fill="none" stroke="url(#gMetal)" stroke-width="${sw}" stroke-linecap="round"/>`;
      return `<path d="M${x - hw + rr} ${y - hh} H${x + hw - rr} A${rr} ${rr} 0 0 1 ${x + hw - rr} ${y + hh} H${x - hw + rr}" fill="none" stroke="url(#gMetal)" stroke-width="${sw}" stroke-linecap="round"/>`;
    };
    let s = '';
    s += `<circle cx="450" cy="300" r="320" fill="url(#gGlow)" opacity=".55"/>`;
    s += rays(450, 300, 18, 700, '#ffe9a0', .14);
    s += `<g filter="url(#shadow)"><g transform="translate(450 310) rotate(-14) scale(.88) translate(-10 0)">`;
    // left chain
    s += link(-380, 0, 150, 100, 28);
    s += link(-262, 0, 100, 62, 28);          // narrow (side-on) link
    s += link(-162, 0, 150, 100, 28);
    s += cLink(-62, 0, 150, 100, 28, 'r');
    // right chain (offset down & rotated slightly to show it dropped)
    s += `<g transform="translate(60 40) rotate(10)">`;
    s += cLink(100, 0, 150, 100, 28, 'l');
    s += link(212, 0, 100, 62, 28);
    s += link(312, 0, 150, 100, 28);
    s += `</g></g></g>`;
    // shards & sparks
    const sp = (x, y, a) => `<path d="M${x} ${y} l 8 -26 l 8 26 l -8 8Z" fill="#ffe27a" transform="rotate(${a} ${x} ${y})"/>`;
    s += sp(440, 200, -10) + sp(520, 215, 25) + sp(410, 440, 170) + sp(500, 450, 200) + sp(470, 150, 5);
    s += `<circle cx="440" cy="300" r="10" fill="#fff" opacity=".8"/><circle cx="500" cy="330" r="7" fill="#fff" opacity=".7"/>`;
    return wrap(s, { bg: L.bgPlain('#3b4a96', '#14213d') });
  })();

  // 4. Shepherd rescuing a lost sheep
  const p4 = (() => {
    let s = '';
    s += sun(140, 120, 50) + cloud(330, 100, 1, '#fff', .9) + cloud(640, 150, .7, '#fff', .8);
    s += hills(430, '#7ccd6c', '#4fa456');
    // crook
    const px = 450, py = 585, ps = 1.28;
    s += `<g transform="translate(${px} ${py}) scale(${ps})">`;
    s += L.shadowEllipse(0, 4, 90, 14, .25);
    // sheep behind shoulders
    s += `<g transform="translate(0 -150) scale(1.7)"><g>
      <circle cx="-30" cy="-58" r="28" fill="#f4f4f4"/><circle cx="0" cy="-72" r="32" fill="#fff"/><circle cx="30" cy="-58" r="28" fill="#f4f4f4"/>
      <ellipse cx="0" cy="-45" rx="52" ry="30" fill="#fff"/>
      <ellipse cx="-62" cy="-48" rx="20" ry="22" fill="#3b3b44"/><ellipse cx="-52" cy="-68" rx="9" ry="6" fill="#3b3b44" transform="rotate(30 -52 -68)"/><circle cx="-66" cy="-52" r="3" fill="#fff"/>
    </g></g>`;
    s += `</g>`;
    // body of shepherd using person (inner scale)
    s += person(px, py, ps, { robe: true, shirt: '#9a6d3a', sleeve: '#9a6d3a', style: 'beard', hair: '#4a3020', skin: C.skin[1], shadow: false,
      armL: [112, 62, 100, 6], armR: [68, 62, 80, 6] });
    // sheep legs dangling in front + hands
    s += `<g transform="translate(${px} ${py}) scale(${ps})">
      <rect x="-86" y="-208" width="15" height="70" rx="7" fill="#3b3b44"/><rect x="-62" y="-208" width="15" height="62" rx="7" fill="#3b3b44" transform="translate(-4 4)"/>
      <rect x="70" y="-208" width="15" height="70" rx="7" fill="#3b3b44"/><rect x="48" y="-208" width="15" height="62" rx="7" fill="#3b3b44"/>
      <circle cx="-77" cy="-152" r="17" fill="${C.skin[1]}"/><circle cx="77" cy="-152" r="17" fill="${C.skin[1]}"/>
    </g>`;
    // staff
    s += `<path d="M770 560 L770 220 Q 770 150 710 150 Q 665 150 665 195" stroke="#8a5a3b" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    return wrap(s, { bg: L.bgSky() });
  })();

  return [p1, p2, p3, p4];
};
