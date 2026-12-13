module.exports = (L) => {
  const { C, wrap, rect, bust, head, cloud } = L;
  const pat = `<pattern id="p41-bur" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 7 H14 M7 0 V14" stroke="#7a5426" stroke-width="2.5" opacity=".28"/><path d="M0 0 H14 M0 14 H14" stroke="#fff" stroke-width="1" opacity=".12"/></pattern>`;

  // 1. Close-up of one human eye
  const p1 = (() => {
    let s = `<defs><clipPath id="p41-eyeclip"><path d="M130 335 Q 450 100 770 335 Q 450 540 130 335Z"/></clipPath>
      <radialGradient id="p41-iris" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a6f8f"/><stop offset=".55" stop-color="#3d9cc0"/><stop offset=".85" stop-color="#2d6f86"/><stop offset="1" stop-color="#1c3f55"/></radialGradient>
      <linearGradient id="p41-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b98c"/><stop offset=".5" stop-color="#f3cfa8"/><stop offset="1" stop-color="#e0a878"/></linearGradient></defs>`;
    s += rect(0, 0, 900, 600, 'url(#p41-skin)');
    // brow
    s += `<path d="M110 150 Q 400 20 800 130" stroke="#3b2a20" stroke-width="46" fill="none" stroke-linecap="round"/>`;
    // lid crease
    s += `<path d="M150 285 Q 450 40 750 285" stroke="#c88f60" stroke-width="12" fill="none" stroke-linecap="round" opacity=".65"/>`;
    s += `<path d="M130 335 Q 450 100 770 335 Q 450 540 130 335Z" fill="#c88f60" opacity=".35" transform="translate(0 10) scale(1.0)"/>`;
    // eyeball
    s += `<path d="M130 335 Q 450 100 770 335 Q 450 540 130 335Z" fill="#fff"/>`;
    s += `<g clip-path="url(#p41-eyeclip)">`;
    s += `<ellipse cx="450" cy="330" rx="520" ry="260" fill="#cfd8e6" opacity=".0"/>`;
    s += `<circle cx="450" cy="325" r="150" fill="url(#p41-iris)"/>`;
    s += `<g stroke="#8fd0e8" stroke-width="3" opacity=".35">` + Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12; return `<path d="M${450 + Math.cos(a) * 60} ${325 + Math.sin(a) * 60} L${450 + Math.cos(a) * 130} ${325 + Math.sin(a) * 130}"/>`; }).join('') + `</g>`;
    s += `<circle cx="450" cy="325" r="62" fill="#14161c"/>`;
    s += `<circle cx="398" cy="278" r="34" fill="#fff" opacity=".95"/><circle cx="492" cy="372" r="15" fill="#fff" opacity=".75"/>`;
    // upper lid shadow
    s += `<path d="M100 335 Q 450 70 800 335 L800 180 L100 180Z" fill="#000" opacity="0"/>`;
    s += `<path d="M130 335 Q 450 90 770 335 Q 450 175 130 335Z" fill="#7a4b2a" opacity=".28"/>`;
    s += `<path d="M130 335 Q 150 430 250 480 L 130 480Z" fill="#fff" opacity="0"/>`;
    s += `</g>`;
    s += `<path d="M130 335 Q 450 100 770 335" stroke="#2b1d14" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M130 335 Q 450 540 770 335" stroke="#b97d50" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
    s += `<ellipse cx="160" cy="345" rx="22" ry="14" fill="#e88b8b" opacity=".85"/>`;
    // lashes
    for (let i = 0; i < 9; i++) { const t = .12 + i * .095, x = 130 + 640 * t, y = (1 - t) * (1 - t) * 335 + 2 * t * (1 - t) * 100 + t * t * 335; const a = -90 + (t - .5) * 90; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l ${(Math.cos(a * Math.PI / 180) * 42).toFixed(0)} ${(Math.sin(a * Math.PI / 180) * 42).toFixed(0)}" stroke="#2b1d14" stroke-width="9" stroke-linecap="round"/>`; }
    return wrap(s, { bg: '' });
  })();

  // 2. Person pointing at own eye
  const p2 = (() => {
    let s = '';
    s += `<circle cx="450" cy="300" r="320" fill="#fff" opacity=".35"/>`;
    s += bust(430, 330, 1.7, { shirt: C.teal, skin: C.skin[1], hair: '#3b2a20', style: 'short' });
    // highlight ring on right-hand eye of the picture
    const ex = 430 + 36 * 1.7, ey = 330 + (-30 + 100 * .05) * 1.7;
    s += `<circle cx="${ex}" cy="${ey}" r="36" fill="none" stroke="${C.gold}" stroke-width="7" stroke-dasharray="14 9"/>`;
    // arm and hand pointing at eye from the right
    s += `<g filter="url(#soft)">`;
    s += `<path d="M830 620 Q 800 470 700 400" stroke="${C.teal}" stroke-width="86" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M830 620 Q 800 470 700 400" stroke="#fff" stroke-width="0" fill="none"/>`;
    s += `<circle cx="680" cy="358" r="52" fill="${C.skin[1]}"/>`;
    s += `<rect x="${ex + 32}" y="${ey - 3}" width="${680 - ex - 32}" height="30" rx="15" fill="${C.skin[1]}" transform="rotate(8 ${ex + 32} ${ey})"/>`;
    s += `<circle cx="${ex + 36}" cy="${ey + 6}" r="15" fill="${C.skin[1]}"/>`;
    s += `<path d="M655 335 q 20 20 50 10" stroke="#d9a070" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
    s += `</g>`;
    return wrap(s, { bg: L.bgPlain('#cdeef0', '#86c4c8') });
  })();

  // 3. Burlap sack of grain
  const p3 = (() => {
    let s = `<defs>${pat}<linearGradient id="p41-sack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9b47a"/><stop offset=".5" stop-color="#e6c58f"/><stop offset="1" stop-color="#b68c52"/></linearGradient><linearGradient id="p41-grain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd95a"/><stop offset="1" stop-color="#d99a1e"/></linearGradient></defs>`;
    s += `<ellipse cx="450" cy="578" rx="260" ry="18" fill="#000" opacity=".2"/>`;
    // spilled grain
    let kern = '';
    let seed = 3; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    // grain mound
    s += `<path d="M310 250 Q 330 120 450 105 Q 570 120 590 250Z" fill="url(#p41-grain)"/>`;
    for (let i = 0; i < 46; i++) { const x = 330 + r() * 240, y = 125 + r() * 120; const dx = Math.abs(x - 450); if (y < 120 + dx * dx / 600) continue; kern += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="11" ry="6" fill="${r() > .5 ? '#f3b72b' : '#ffe27a'}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }
    s += kern;
    s += `<g filter="url(#shadow)"><path d="M300 245 Q 232 400 250 520 Q 254 574 312 576 H588 Q646 574 650 520 Q 668 400 600 245 Z" fill="url(#p41-sack)"/></g>`;
    s += `<path d="M300 245 Q 232 400 250 520 Q 254 574 312 576 H588 Q646 574 650 520 Q 668 400 600 245 Z" fill="url(#p41-bur)"/>`;
    // folded rim
    s += `<path d="M290 232 Q 450 200 610 232 L 600 292 Q 450 262 300 292Z" fill="#c29a5e"/><path d="M290 232 Q 450 200 610 232" stroke="#fff" stroke-width="6" fill="none" opacity=".25"/>`;
    s += `<path d="M300 292 Q 450 262 600 292" stroke="#8a6330" stroke-width="5" fill="none" opacity=".6"/>`;
    // stitches & seam
    s += `<path d="M450 300 V570" stroke="#9a7440" stroke-width="5" stroke-dasharray="14 10" opacity=".8"/>`;
    // patch
    s += `<g transform="rotate(-6 540 470)"><rect x="490" y="430" width="100" height="84" rx="6" fill="#b97d50"/><rect x="496" y="436" width="88" height="72" rx="4" fill="none" stroke="#f6e3b8" stroke-width="3" stroke-dasharray="9 7"/></g>`;
    // spilled grain at the base
    for (let i = 0; i < 18; i++) { const x = 640 + r() * 120 - i * 2, y = 560 + r() * 26; s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="11" ry="6" fill="${r() > .5 ? '#f3b72b' : '#ffe27a'}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }
    return wrap(s, { bg: L.bgPlain('#d9efdb', '#9bc99f') });
  })();

  // 4. Large tied cloth sack
  const p4 = (() => {
    let s = `<defs><radialGradient id="p41-cloth" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff7e4"/><stop offset=".6" stop-color="#ead9b4"/><stop offset="1" stop-color="#c9b083"/></radialGradient></defs>`;
    s += `<ellipse cx="450" cy="572" rx="280" ry="20" fill="#000" opacity=".28"/>`;
    s += `<g filter="url(#shadow)">`;
    // body
    s += `<path d="M430 240 Q 300 270 220 400 Q 170 500 250 560 Q 450 600 650 560 Q 730 500 680 400 Q 600 270 470 240 Z" fill="url(#p41-cloth)"/>`;
    // top ruffle
    s += `<path d="M410 250 Q 340 170 300 120 Q 380 130 430 190 Q 450 90 470 90 Q 490 170 500 190 Q 560 120 600 130 Q 560 190 490 250Z" fill="#f3e6c7"/>`;
    s += `<path d="M430 190 Q 450 140 470 190" stroke="#c9b083" stroke-width="4" fill="none" opacity=".7"/>`;
    s += `</g>`;
    // fold lines from neck
    s += `<g stroke="#b79f70" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"><path d="M440 262 Q 360 330 300 470"/><path d="M450 266 Q 430 380 410 540"/><path d="M462 262 Q 540 340 600 480"/></g>`;
    // cord
    s += `<path d="M395 252 Q 450 285 505 252" stroke="${C.red}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M395 252 Q 450 285 505 252" stroke="#fff" stroke-width="3" fill="none" opacity=".4" stroke-dasharray="8 8"/>`;
    s += `<circle cx="450" cy="275" r="22" fill="${C.red}"/><path d="M440 290 Q 410 340 380 330 M460 290 Q 500 345 530 330" stroke="${C.red}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    // patch
    s += `<g transform="rotate(8 560 470)"><rect x="515" y="430" width="100" height="80" rx="6" fill="#6aa0c8"/><rect x="521" y="436" width="88" height="68" rx="4" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/></g>`;
    return wrap(s, { bg: L.bgPlain('#4b5d8a', '#202c52') });
  })();

  return [p1, p2, p3, p4];
};
