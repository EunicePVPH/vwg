module.exports = (L) => {
  const { C, wrap } = L;
  // ---- 1: gold medal with 1 ----
  const p1 = (() => {
    const bg = L.bgSpot('#6fa0e6', '#25407f') + L.rays(450, 380, 18, 900, '#ffffff', .07);
    let s = `<g filter="url(#shadow)"><path d="M250 -10 L 400 270 H 520 L 370 -10Z" fill="#d6453d"/><path d="M650 -10 L 500 270 H 380 L 530 -10Z" fill="#2a5ca8"/><path d="M370 -10 L 520 270 H 520 L 400 -10Z" fill="#000" opacity="0"/></g>`;
    s += `<g filter="url(#shadow)"><circle cx="450" cy="375" r="200" fill="url(#gGold)"/><circle cx="450" cy="375" r="168" fill="#f9d66a"/><circle cx="450" cy="375" r="168" fill="none" stroke="#c98a14" stroke-width="10"/><circle cx="450" cy="375" r="190" fill="none" stroke="#fff2b0" stroke-width="6" opacity=".7"/></g>`;
    s += L.text('1', 450, 460, 260, '#a9690c');
    s += `<path d="M300 280 A 170 170 0 0 1 400 215" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none" opacity=".5"/>`;
    s += L.star5(240, 130, 20, '#ffe27a') + L.star5(700, 480, 22, '#ffe27a') + L.star5(740, 160, 16, '#fff') + L.star5(170, 460, 16, '#fff');
    return wrap(s, { bg });
  })();

  // ---- 2: winner on podium ----
  const p2 = (() => {
    const bg = L.bgSpot('#7b5cc4', '#2a1f5c');
    let s = `<path d="M450 0 L 300 600 H 600Z" fill="#fff" opacity=".08"/>`;
    const conf = ['#ffd95a', '#f08fa7', '#7fc66b', '#9fd3f5', '#f0883e'];
    for (let i = 0; i < 46; i++) { const x = (i * 197) % 900, y = (i * 113) % 340; s += `<rect x="${x}" y="${y}" width="14" height="8" rx="2" fill="${conf[i % 5]}" transform="rotate(${(i * 47) % 180} ${x} ${y})" opacity=".9"/>`; }
    const pod = `<g filter="url(#shadow)"><rect x="90" y="460" width="250" height="140" fill="#cfd5db"/><rect x="560" y="500" width="250" height="100" fill="#d9a066"/><rect x="330" y="400" width="240" height="200" fill="url(#gGold)"/>
<rect x="90" y="460" width="250" height="14" fill="#fff" opacity=".5"/><rect x="560" y="500" width="250" height="14" fill="#fff" opacity=".4"/><rect x="330" y="400" width="240" height="14" fill="#fff" opacity=".5"/></g>`;
    const person = L.person(450, 404, .95, { shirt: C.red, pants: '#2b3550', hair: '#2a1d15', style: 'short', skin: C.skin[2], mouth: 'open', armL: [-125, 78, -95, 62], armR: [-55, 78, -85, 62], shadow: false });
    return wrap(s + pod + L.text('1', 450, 540, 150, '#8a5a0a') + person, { bg });
  })();

  // ---- 3: newborn infant wrapped in blanket ----
  const p3 = (() => {
    const bg = L.bgPlain('#ffe9ef', '#ffd3df') + [[120, 110, 70], [790, 130, 50], [820, 470, 90], [90, 480, 60]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".35"/>`).join('');
    let s = `<g filter="url(#shadow)"><ellipse cx="450" cy="520" rx="340" ry="70" fill="#fff"/></g>`;
    s += `<g filter="url(#shadow)"><path d="M215 300 Q 205 480 290 535 Q 450 575 610 535 Q 695 480 685 300 Q 600 230 450 230 Q 300 230 215 300Z" fill="#a9d7f0"/></g>`;
    s += `<path d="M215 330 Q 450 470 685 330 L 690 372 Q 450 530 210 372Z" fill="#fff" opacity=".9"/>`;
    s += `<path d="M300 530 Q 330 440 450 430 Q 570 440 600 530" fill="none" stroke="#7bb7d8" stroke-width="6" opacity=".6"/>`;
    s += [[300, 440], [600, 450], [450, 500], [360, 515], [540, 515]].map(([x, y]) => L.star5(x, y, 13, '#fff', 0)).join('');
    s += `<ellipse cx="450" cy="215" rx="150" ry="140" fill="#a9d7f0"/>`;
    s += L.head(450, 220, 115, { skin: '#f6d2b0', hair: '#7a4f33', style: 'baby', eyes: 'closed', mouth: 'smile' });
    s += `<circle cx="385" cy="262" r="19" fill="#f08fa7" opacity=".5"/><circle cx="515" cy="262" r="19" fill="#f08fa7" opacity=".5"/>`;
    s += `<path d="M335 150 Q 450 60 565 150 Q 450 112 335 150Z" fill="#fff" opacity=".0"/>`;
    s += `<path d="M300 300 Q 450 440 600 300 L 640 330 Q 450 490 260 330Z" fill="#fff"/>`;
    return wrap(s, { bg });
  })();

  // ---- 4: hatched chick beside eggshell ----
  const p4 = (() => {
    const bg = L.bgPlain('#cfeec0', '#9ad27a') + `<ellipse cx="450" cy="540" rx="440" ry="90" fill="#e6c97a"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M${20 + i * 38} ${520 + (i * 17) % 50} l ${40 + (i % 3) * 14} ${-8 + (i % 2) * 16}" stroke="#c9a24a" stroke-width="6" stroke-linecap="round"/>`).join('');
    let s = L.shadowEllipse(330, 545, 150, 20, .25);
    // chick
    s += `<g filter="url(#shadow)"><circle cx="330" cy="370" r="170" fill="#ffd84a"/><circle cx="330" cy="215" r="105" fill="#ffd84a"/><path d="M300 120 q 10 -40 -4 -56 M330 112 q 6 -50 -8 -64" stroke="#ffd84a" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="190" cy="370" rx="40" ry="80" fill="#ffc933" transform="rotate(14 190 370)"/><ellipse cx="470" cy="380" rx="40" ry="80" fill="#ffc933" transform="rotate(-14 470 380)"/>
<path d="M300 215 L 330 262 L 360 215 Q 330 200 300 215Z" fill="#f0883e"/><path d="M300 224 H360" stroke="#c9601a" stroke-width="3"/>
<circle cx="285" cy="185" r="14" fill="#2b2118"/><circle cx="375" cy="185" r="14" fill="#2b2118"/><circle cx="280" cy="180" r="5" fill="#fff"/><circle cx="370" cy="180" r="5" fill="#fff"/>
<ellipse cx="255" cy="226" rx="16" ry="10" fill="#f08fa7" opacity=".6"/><ellipse cx="405" cy="226" rx="16" ry="10" fill="#f08fa7" opacity=".6"/>
<path d="M300 520 V548 M360 520 V548 M284 548 H318 M344 548 H378" stroke="#f0883e" stroke-width="12" stroke-linecap="round"/></g>`;
    // eggshell: bottom half with jagged top
    const shellPath = 'M560 430 L 590 395 L 620 435 L 650 390 L 685 435 L 715 392 L 745 432 L 770 405 Q 795 480 760 530 Q 665 575 570 530 Q 535 480 560 430Z';
    s += `<g filter="url(#shadow)"><path d="${shellPath}" fill="#fffaf0"/><path d="M575 520 Q 665 560 755 520" stroke="#e5d9bd" stroke-width="10" fill="none"/><path d="M568 462 Q 560 500 580 525" stroke="#e5d9bd" stroke-width="8" fill="none" opacity=".0"/></g>`;
    // top shell piece tilted beside
    s += `<g transform="translate(836 530) rotate(70) scale(.6)" filter="url(#soft)"><path d="M-48 20 L -28 -14 L -6 22 L 16 -16 L 40 22 Q 44 -50 0 -72 Q -52 -50 -48 20Z" fill="#fffaf0"/></g>`;
    return wrap(s, { bg });
  })();
  return [p1, p2, p3, p4];
};
