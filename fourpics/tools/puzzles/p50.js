module.exports = (L) => {
  const C = L.C;
  // 1: newborn in manger
  const p1 = () => {
    let s = '';
    s += `<defs><radialGradient id="p50a-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc861" stop-opacity=".5"/><stop offset="1" stop-color="#ffc861" stop-opacity="0"/></radialGradient>
    <linearGradient id="p50a-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a44"/><stop offset="1" stop-color="#6b4a3a"/></linearGradient></defs>`;
    s += L.rect(0, 0, 900, 600, 'url(#p50a-wall)');
    // wooden beams in background
    s += `<rect x="0" y="0" width="900" height="60" fill="#4a3226"/><rect x="60" y="0" width="40" height="470" fill="#4a3226" opacity=".6"/><rect x="800" y="0" width="40" height="470" fill="#4a3226" opacity=".6"/>`;
    s += L.rect(0, 470, 900, 130, '#c9a063');
    s += `<path d="M0 470 H900 V490 H0Z" fill="#00000022"/>`;
    // glow
    s += `<ellipse cx="450" cy="330" rx="470" ry="330" fill="url(#p50a-glow)"/>`;
    // star through window
    s += L.star5(450, 90, 38, '#fff3a8');
    s += `<circle cx="450" cy="90" r="70" fill="url(#gGlow)" opacity=".6"/>`;
    // straw floor
    s += `<ellipse cx="450" cy="520" rx="330" ry="40" fill="#e8c46a"/>`;
    // manger legs (X)
    s += `<g stroke="#7a4b2a" stroke-width="30" stroke-linecap="round"><path d="M250 410 L190 520"/><path d="M650 410 L710 520"/><path d="M290 410 L210 520" stroke="#6a3f22"/><path d="M610 410 L690 520" stroke="#6a3f22"/></g>`;
    // back rim of manger and hay
    s += `<path d="M180 330 H720 L670 400 H230Z" fill="#7a4b2a"/>`;
    s += `<ellipse cx="450" cy="335" rx="262" ry="22" fill="#e9c35e"/>`;
    // baby swaddled
    s += `<g filter="url(#soft)" transform="translate(0 -42)">`;
    s += `<rect x="330" y="285" width="300" height="120" rx="60" fill="#fff6e4"/>`;
    s += `<path d="M420 292 L520 398" stroke="#ead9b6" stroke-width="10" stroke-linecap="round"/><path d="M480 288 L580 398" stroke="#ead9b6" stroke-width="10" stroke-linecap="round"/><path d="M370 300 L440 398" stroke="#ead9b6" stroke-width="10" stroke-linecap="round"/>`;
    s += `<circle cx="365" cy="320" r="72" fill="#fff0d2" opacity="0"/>`;
    s += `<circle cx="352" cy="328" r="62" fill="#f6d2b0"/>`;
    s += `<path d="M300 318 Q352 245 404 318 Q352 282 300 318Z" fill="#fff6e4"/>`;
    s += `<path d="M300 322 Q290 345 312 380 L330 380 Q312 345 318 322Z" fill="#fff6e4"/>`;
    s += `<path d="M330 330 q 12 10 26 0 M356 330 q 12 10 26 0" stroke="#3b2a20" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(-4 0)"/>`;
    s += `<path d="M340 358 q 12 12 26 0" stroke="#b5603f" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s += `<circle cx="318" cy="350" r="10" fill="#f29a8a" opacity=".6"/><circle cx="386" cy="350" r="10" fill="#f29a8a" opacity=".6"/>`;
    s += `</g>`;
    // manger front
    s += `<g filter="url(#shadow)"><path d="M170 360 H730 L670 440 H230Z" fill="url(#gWood)"/></g>`;
    s += `<path d="M205 395 H695 M215 412 H685" stroke="#9b6532" stroke-width="5" opacity=".5" stroke-linecap="round"/>`;
    s += `<path d="M170 360 H730" stroke="#e0aa6f" stroke-width="10" stroke-linecap="round"/>`;
    // hay tufts
    s += `<path d="M200 505 l30 -25 l10 25 M640 505 l30 -22 l14 22 M560 515 l20 -30 l16 30" stroke="#d9a93c" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    return L.wrap(s, { bg: '' });
  };

  // 2: carpenter's tools
  const p2 = () => {
    let s = '';
    s += `<defs><linearGradient id="p50b-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6f7a"/><stop offset="1" stop-color="#1f4f5c"/></linearGradient></defs>`;
    s += L.rect(0, 0, 900, 600, 'url(#p50b-wall)');
    // bench
    s += L.rect(0, 380, 900, 220, 'url(#gWood)');
    s += `<rect x="0" y="372" width="900" height="16" fill="#e8b57a"/>`;
    s += `<path d="M0 450 H900 M0 520 H900" stroke="#8a5a30" stroke-width="4" opacity=".4"/>`;
    // pegboard shadows
    // saw (large, diagonal)
    s += `<g transform="translate(610 330) rotate(-8) scale(.78)" filter="url(#shadow)">`;
    s += `<path d="M-300 -40 L240 -40 L240 55 L-300 20 Z" fill="url(#gMetal)"/>`;
    s += `<path d="M-300 20 L240 55" stroke="#8a95a1" stroke-width="3"/>`;
    for (let i = 0; i < 17; i++) { const x = -296 + i * 32; s += `<path d="M${x} ${20 + (x + 300) / 540 * 35} l 14 14 l 14 -12Z" fill="#c9d1d9"/>`; }
    s += `<path d="M240 -50 Q 330 -60 340 10 Q 335 80 245 70 Z" fill="#c0412f"/><ellipse cx="292" cy="10" rx="26" ry="38" fill="#3a2a2a"/>`;
    s += `</g>`;
    // hammer
    s += `<g transform="translate(300 330) rotate(24) scale(1.08)" filter="url(#shadow)">`;
    s += `<rect x="-24" y="-80" width="48" height="350" rx="22" fill="#c58b52"/><rect x="-24" y="-80" width="48" height="350" rx="22" fill="none" stroke="#8a5a30" stroke-width="3"/><rect x="-24" y="170" width="48" height="100" rx="22" fill="#8a5a30" opacity=".35"/>`;
    s += `<path d="M-30 -135 Q-100 -150 -160 -150 Q-120 -100 -30 -72Z" fill="#aab3be"/>`;
    s += `<rect x="-32" y="-138" width="90" height="70" rx="8" fill="url(#gMetal)"/>`;
    s += `<rect x="52" y="-150" width="50" height="94" rx="10" fill="#8a95a1"/>`;
    s += `</g>`;
    // square tool (L)
    s += `<g transform="translate(400 545) rotate(-3)" filter="url(#soft)"><path d="M0 0 H200 V40 H40 V -140 H0Z" fill="#e6b24e"/><path d="M0 0 H200 V40 H40 V-140 H0Z" fill="none" stroke="#b58420" stroke-width="3"/></g>`;
    // nails
    s += [[760, 520], [800, 500], [790, 548]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(${x % 50})"><rect x="-3" y="-30" width="6" height="56" fill="#aab3be"/><rect x="-14" y="-34" width="28" height="8" rx="3" fill="#c9d1d9"/></g>`).join('');
    return L.wrap(s, { bg: '' });
  };

  // 3: basket of bread and fish
  const p3 = () => {
    let s = '';
    s += L.bgDawn();
    s += L.rays(450, 300, 16, 800, '#fff3c0', .25);
    s += `<circle cx="450" cy="300" r="300" fill="url(#gGlow)" opacity=".7"/>`;
    s += `<path d="M0 470 Q 200 420 450 460 Q 700 420 900 470 V600 H0Z" fill="#6aa856"/>`;
    s += L.shadowEllipse(450, 535, 260, 22, .22);
    const loaf = (x, y, r) => `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .78}" fill="#d9954a"/><ellipse cx="${x}" cy="${y - r * .1}" rx="${r * .9}" ry="${r * .62}" fill="#e8b068"/><path d="M${x - r * .5} ${y - r * .2} l${r * .3} ${r * .35} M${x} ${y - r * .3} l${r * .3} ${r * .4} M${x + r * .35} ${y - r * .2} l${r * .25} ${r * .3}" stroke="#b9772f" stroke-width="5" stroke-linecap="round"/></g>`;
    const fish = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-80 0 Q -30 -48 40 -6 L88 -40 V40 L40 6 Q -30 48 -80 0Z" fill="url(#gMetal)"/><path d="M-60 0 Q -20 -30 30 -4" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/><circle cx="-52" cy="-6" r="6" fill="#1d1d22"/></g>`;
    s += `<g filter="url(#shadow)">`;
    s += loaf(340, 330, 78) + loaf(450, 300, 86) + loaf(565, 330, 78) + loaf(395, 385, 70) + loaf(505, 385, 70);
    s += fish(310, 250, -28) + fish(590, 250, 28);
    s += `<path d="M215 400 H685 L640 540 Q 450 572 260 540Z" fill="#c58b52"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${236 + i * 8} ${420 + i * 22} H${664 - i * 8}" stroke="#8a5a30" stroke-width="5" opacity=".55"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${250 + i * 50} 405 L${262 + i * 46} 545" stroke="#e0aa6f" stroke-width="6" opacity=".65"/>`;
    s += `<path d="M205 396 H695" stroke="#a8703d" stroke-width="22" stroke-linecap="round"/>`;
    s += `</g>`;
    return L.wrap(s, { bg: '' });
  };

  // 4: empty tomb
  const p4 = () => {
    let s = '';
    s += `<defs><radialGradient id="p50d-in" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#f2b632"/></radialGradient></defs>`;
    s += L.bgDawn();
    s += L.sun(120, 200, 55);
    s += L.cloud(700, 110, 1, '#fff', .8);
    // rock hill
    s += `<path d="M120 520 Q 140 160 450 130 Q 760 160 800 520Z" fill="#b9a98a"/>`;
    s += `<path d="M120 520 Q 150 220 330 160 Q 200 280 220 520Z" fill="#cdbf9f"/>`;
    s += `<path d="M800 520 Q 770 230 650 160 Q 700 300 690 520Z" fill="#9c8d70"/>`;
    // tomb opening
    s += `<path d="M300 520 V300 Q 300 230 380 230 H440 Q 500 230 500 300 V520Z" fill="url(#p50d-in)"/>`;
    s += `<path d="M300 520 V300 Q 300 230 380 230 H440 Q 500 230 500 300 V520Z" fill="none" stroke="#7d6e52" stroke-width="12"/>`;
    s += `<rect x="330" y="470" width="140" height="50" rx="10" fill="#f3e8cc"/>`;
    // folded cloth
    s += `<rect x="345" y="440" width="110" height="34" rx="14" fill="#fff"/>`;
    s += `<path d="M360 456 H440" stroke="#e5dcc4" stroke-width="5" stroke-linecap="round"/>`;
    // groove track
    s += `<rect x="0" y="520" width="900" height="80" fill="url(#gGrass)"/>`;
    s += `<path d="M450 520 L560 520" stroke="#8d867a" stroke-width="0"/>`;
    // rolled stone
    s += `<g filter="url(#shadow)"><circle cx="640" cy="440" r="115" fill="url(#gStone)"/><circle cx="640" cy="440" r="115" fill="none" stroke="#8d867a" stroke-width="5"/><path d="M590 400 Q 620 380 650 400 M610 480 Q 640 500 680 470" stroke="#8d867a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></g>`;
    s += `<ellipse cx="640" cy="555" rx="120" ry="12" fill="#000" opacity=".22"/>`;
    return L.wrap(s, { bg: '' });
  };
  return [p1(), p2(), p3(), p4()];
};
