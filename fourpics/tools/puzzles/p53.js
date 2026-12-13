module.exports = (L) => {
  const C = L.C;
  const defs = `<defs>
  <linearGradient id="p53-clay" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3a56a"/><stop offset="1" stop-color="#a8683a"/></linearGradient>
  <linearGradient id="p53-flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f0883e"/><stop offset=".5" stop-color="#ffc83a"/><stop offset="1" stop-color="#fff3a8"/></linearGradient>
  <linearGradient id="p53-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3c8a0"/><stop offset=".5" stop-color="#ffe9cc"/><stop offset="1" stop-color="#e9b98a"/></linearGradient>
  <linearGradient id="p53-chrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b7580"/><stop offset=".4" stop-color="#e8edf2"/><stop offset="1" stop-color="#5c6670"/></linearGradient>
  <linearGradient id="p53-curt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7e1f2a"/><stop offset=".5" stop-color="#b8343f"/><stop offset="1" stop-color="#7e1f2a"/></linearGradient>
  </defs>`;
  // 1 oil lamp
  const p1 = () => {
    let s = defs;
    s += `<defs><radialGradient id="p53-bg1" cx=".4" cy=".4" r=".8"><stop offset="0" stop-color="#8a5a3b"/><stop offset="1" stop-color="#1e1422"/></radialGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p53-bg1)');
    s += `<ellipse cx="250" cy="260" rx="330" ry="260" fill="url(#gGlow)" opacity=".6"/>`;
    // table
    s += L.rect(0, 470, 900, 130, '#5e3b24') + `<rect x="0" y="462" width="900" height="14" fill="#8a5a3b"/>`;
    // lamp
    s += `<g transform="translate(70 0)">`;
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M180 345 Q 120 330 70 350 Q 120 380 190 400Z" fill="url(#p53-clay)"/>`; // spout
    s += `<path d="M230 330 Q 450 280 660 330 Q 700 430 600 480 H300 Q 190 440 230 330Z" fill="url(#p53-clay)"/>`; // body
    s += `<ellipse cx="450" cy="335" rx="190" ry="34" fill="#7a4526"/><ellipse cx="450" cy="332" rx="150" ry="22" fill="#4a2b18"/>`; // opening/oil
    s += `<ellipse cx="450" cy="326" rx="110" ry="12" fill="#c89a3a" opacity=".6"/>`;
    s += `<path d="M640 360 Q 790 330 770 430 Q 750 490 630 450" fill="none" stroke="url(#p53-clay)" stroke-width="34" stroke-linecap="round"/>`; // handle
    s += `<rect x="330" y="478" width="240" height="22" rx="10" fill="#8f5530"/>`; // foot
    s += `<path d="M270 400 Q 450 440 640 400" stroke="#8f5530" stroke-width="6" fill="none" opacity=".6"/>`;
    s += `</g>`;
    // flame at spout tip
    s += `<g transform="translate(92 352)"><ellipse cx="0" cy="-50" rx="90" ry="110" fill="url(#gGlow)"/><path d="M0 -150 Q 42 -90 36 -40 Q 30 8 0 8 Q -30 8 -36 -40 Q -42 -90 0 -150Z" fill="url(#p53-flame)"/><path d="M0 -70 Q 18 -42 14 -20 Q 10 4 0 4 Q -10 4 -14 -20 Q -18 -42 0 -70Z" fill="#fffbe0"/></g>`;
    s += `</g>`;
    return L.wrap(s, { bg: '' });
  };
  // 2 electric table lamp
  const p2 = () => {
    let s = defs;
    s += `<defs><linearGradient id="p53-wall2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4a6b"/><stop offset="1" stop-color="#3f6a8a"/></linearGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p53-wall2)');
    s += L.rect(0, 500, 900, 100, '#7a4b2a') + `<rect x="0" y="494" width="900" height="12" fill="#b98253"/>`;
    // light cone down
    s += `<path d="M360 200 L180 500 H720 L540 200Z" fill="#fff3b0" opacity=".25"/>`;
    s += `<ellipse cx="450" cy="190" rx="300" ry="230" fill="url(#gGlow)" opacity=".5"/>`;
    s += `<g filter="url(#shadow)">`;
    s += `<ellipse cx="450" cy="490" rx="110" ry="22" fill="#2a2a30"/><path d="M340 490 Q 340 440 400 430 H500 Q 560 440 560 490Z" fill="#3a3f4b"/>`;
    s += `<rect x="430" y="270" width="40" height="170" rx="14" fill="url(#p53-chrome)"/>`;
    s += `<path d="M345 90 L555 90 L620 270 H280Z" fill="url(#p53-shade)"/>`;
    s += `<ellipse cx="450" cy="270" rx="170" ry="26" fill="#fff6d8"/>`;
    s += `<ellipse cx="450" cy="90" rx="105" ry="16" fill="#f3c8a0"/>`;
    s += `</g>`;
    s += `<circle cx="450" cy="268" r="30" fill="#fffbe0"/><circle cx="450" cy="268" r="50" fill="url(#gGlow)"/>`;
    return L.wrap(s, { bg: '' });
  };
  // 3 music stand
  const p3 = () => {
    let s = defs;
    s += L.bgPlain('#f4e8cc', '#dcc08c');
    s += `<rect x="0" y="500" width="900" height="100" fill="#b9854e"/>`;
    s += `<g filter="url(#shadow)">`;
    // tripod legs
    s += `<g stroke="#2f3640" stroke-width="16" stroke-linecap="round"><path d="M450 440 L260 545"/><path d="M450 440 L640 545"/><path d="M450 440 L450 560"/></g>`;
    s += `<rect x="438" y="260" width="24" height="190" rx="8" fill="#3a424d"/><rect x="430" y="330" width="40" height="16" rx="5" fill="#8a95a1"/>`;
    // desk
    s += `<path d="M190 100 H710 V300 H190Z" fill="#3a424d"/>`;
    s += `<rect x="170" y="290" width="560" height="26" rx="8" fill="#2f3640"/>`;
    // sheet of music
    s += `<rect x="225" y="120" width="450" height="164" rx="6" fill="#fffdf4"/>`;
    for (let k = 0; k < 2; k++) {
      const y0 = 148 + k * 66;
      for (let i = 0; i < 5; i++) s += `<rect x="245" y="${y0 + i * 9}" width="410" height="3" fill="#14213d"/>`;
      s += `<rect x="245" y="${y0 - 2}" width="4" height="40" fill="#14213d"/>`;
      const xs = [305, 375, 445, 515, 585];
      xs.forEach((x, i) => { const ny = y0 + 36 - ((i * 2 + k) % 5) * 9; s += `<ellipse cx="${x}" cy="${ny}" rx="12" ry="9" fill="#14213d" transform="rotate(-20 ${x} ${ny})"/><rect x="${x + 9}" y="${ny - 44}" width="4" height="44" fill="#14213d"/>`; });
    }
    s += `</g>`;
    return L.wrap(s, { bg: '' });
  };
  // 4 microphone stand
  const p4 = () => {
    let s = defs;
    s += L.rect(0, 0, 900, 600, 'url(#p53-curt)');
    for (let i = 0; i < 9; i++) s += `<path d="M${i * 100 + 50} 0 V600" stroke="#5a1520" stroke-width="12" opacity=".35"/>`;
    s += `<ellipse cx="450" cy="250" rx="330" ry="300" fill="url(#gGlow)" opacity=".35"/>`;
    s += L.rect(0, 520, 900, 80, '#2a2230') + `<rect x="0" y="514" width="900" height="10" fill="#4a3a54"/>`;
    s += `<g filter="url(#shadow)" transform="translate(0 28)">`;
    // tripod base
    s += `<g stroke="#1f2430" stroke-width="16" stroke-linecap="round"><path d="M450 450 L280 545"/><path d="M450 450 L620 545"/><path d="M450 450 L450 556"/></g>`;
    s += `<rect x="438" y="190" width="24" height="270" rx="8" fill="url(#p53-chrome)"/>`;
    s += `<rect x="426" y="350" width="48" height="22" rx="8" fill="#1f2430"/>`;
    // mic clip + mic
    s += `<rect x="424" y="170" width="52" height="30" rx="8" fill="#1f2430"/>`;
    s += `<rect x="424" y="86" width="52" height="96" rx="24" fill="#2b313c"/>`;
    s += `<circle cx="450" cy="70" r="52" fill="url(#p53-chrome)"/>`;
    s += `<g stroke="#4a525d" stroke-width="4" opacity=".7"><path d="M406 70 H494 M413 48 H487 M413 92 H487 M450 20 V120 M428 28 V112 M472 28 V112"/></g>`;
    s += `</g>`;
    return L.wrap(s, { bg: '' });
  };
  return [p1(), p2(), p3(), p4()];
};
