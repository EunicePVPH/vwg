module.exports = (L) => {
  const { C, wrap } = L;
  // ---- 1: mustard seeds in an open hand ----
  const p1 = (() => {
    const bg = L.bgPlain('#fff0cf', '#f6d78e') + `<circle cx="450" cy="300" r="260" fill="#fff" opacity=".25"/>`;
    const skin = '#e8b88c', skinD = '#d39c6e', skinL = '#f3cfa8';
    const finger = (x, top, w = 58) => `<rect x="${x}" y="${top}" width="${w}" height="${430 - top}" rx="${w / 2}" fill="${skin}"/>`;
    let hand = `<g filter="url(#shadow)">`;
        hand += `<rect x="352" y="440" width="196" height="150" rx="30" fill="${skin}"/>`; // wrist
    // thumb
    hand += `<g transform="rotate(-38 330 420)"><rect x="262" y="330" width="62" height="130" rx="31" fill="${skin}"/></g>`;
    // fingers
    hand += finger(318, 205) + finger(380, 150) + finger(442, 135) + finger(504, 175, 56);
    hand += `<rect x="300" y="300" width="260" height="215" rx="50" fill="${skin}"/>`;
    hand += `<path d="M300 540 L 316 500 H 584 L 600 540 V 620 H 300Z" fill="#5b7fc4"/>`;
    hand += `</g>`;
    hand += `<path d="M376 240 V300 M438 205 V300 M500 215 V300" stroke="${skinD}" stroke-width="4" opacity=".5" fill="none" stroke-linecap="round"/>`;
    hand += `<ellipse cx="430" cy="425" rx="120" ry="70" fill="${skinD}" opacity=".35"/>`;
    // seeds
    const seeds = [[385, 410], [430, 395], [475, 410], [405, 440], [452, 435], [495, 440], [370, 450], [420, 468], [470, 470], [515, 410], [440, 365], [398, 372], [488, 375], [350, 410], [535, 448]];
    let sd = '';
    seeds.forEach(([x, y], i) => { sd += `<circle cx="${x}" cy="${y}" r="17" fill="${i % 3 ? '#9a6a22' : '#7a4f18'}"/><circle cx="${x - 5}" cy="${y - 6}" r="5" fill="#d9a550" opacity=".85"/>`; });
    const sparkle = [[250, 180], [650, 220], [600, 120], [200, 330]].map(([x, y]) => L.star5(x, y, 22, '#fff', 0)).join('');
    return wrap(L.rect(0, 0, 0, 0, '#000') + hand + `<g filter="url(#soft)">${sd}</g>` + `<g opacity=".75">${sparkle}</g>`, { bg });
  })();

  // ---- 2: ancient shield ----
  const p2 = (() => {
    const bg = `<defs><radialGradient id="p24b-bg" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#5d6f83"/><stop offset="1" stop-color="#232d3b"/></radialGradient>
<radialGradient id="p24b-bz" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffe3a0"/><stop offset=".5" stop-color="#d49a3a"/><stop offset="1" stop-color="#8a5a1a"/></radialGradient>
<radialGradient id="p24b-red" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e5584b"/><stop offset="1" stop-color="#8f2420"/></radialGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p24b-bg)');
    let s = `<g filter="url(#shadow)"><circle cx="450" cy="305" r="262" fill="url(#p24b-bz)"/>`;
    s += `<circle cx="450" cy="305" r="228" fill="#8a5a1a" opacity=".55"/><circle cx="450" cy="305" r="216" fill="url(#p24b-red)"/>`;
    s += `<circle cx="450" cy="305" r="170" fill="none" stroke="url(#p24b-bz)" stroke-width="18"/>`;
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<circle cx="${450 + Math.cos(a) * 244}" cy="${305 + Math.sin(a) * 244}" r="9" fill="#fff0c0"/>`; }
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += `<circle cx="${450 + Math.cos(a) * 130}" cy="${305 + Math.sin(a) * 130}" r="11" fill="#ffd36e"/>`; }
    s += `<circle cx="450" cy="305" r="84" fill="url(#p24b-bz)"/><circle cx="450" cy="305" r="56" fill="#f3c66a"/><circle cx="432" cy="285" r="22" fill="#fff" opacity=".45"/>`;
    s += `<path d="M260 150 A 250 250 0 0 1 420 70" stroke="#fff" stroke-width="12" fill="none" opacity=".35" stroke-linecap="round"/></g>`;
    return wrap(s, { bg });
  })();

  // ---- 3: walking on water ----
  const p3 = (() => {
    const defs = `<defs><linearGradient id="p24c-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3550"/><stop offset=".6" stop-color="#5c6f93"/><stop offset="1" stop-color="#9cb0cc"/></linearGradient>
<linearGradient id="p24c-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6a9c"/><stop offset="1" stop-color="#143f6b"/></linearGradient></defs>`;
    let bg = L.rect(0, 0, 900, 600, 'url(#p24c-sky)');
    bg += `<circle cx="450" cy="170" r="260" fill="url(#gGlow)" opacity=".9"/>` + L.rays(450, 200, 12, 600, '#fff6c8', .16);
    bg += L.cloud(130, 110, 1.4, '#6d7898', .9) + L.cloud(780, 90, 1.3, '#6d7898', .9) + L.cloud(700, 220, 1, '#7d88a6', .8) + L.cloud(130, 250, .9, '#7d88a6', .8);
    bg += L.rect(0, 330, 900, 270, 'url(#p24c-sea)');
    bg += `<path d="M0 340 q 45 -24 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0V300H0Z" fill="#2f6a9c"/>`;
    // small boat far left
    const boat = `<g transform="translate(120 350)"><path d="M-70 0 H70 L52 36 H-52Z" fill="#8a5a3b"/><rect x="-4" y="-90" width="8" height="90" fill="#5e3b24"/><path d="M6 -86 L56 -10 H6Z" fill="#f4ead2"/></g>`;
    let waves = '';
    for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const y = 400 + r * 42; const x = (i * 170 + r * 70) % 960 - 30; waves += `<path d="M${x} ${y} q 25 -18 50 0 t 50 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${0.25 + r * 0.08}"/>`; }
    const man0 = L.person(450, 505, 1.2, { robe: true, shirt: '#f2e8d0', sleeve: '#f2e8d0', hair: '#5a3a22', style: 'long', skin: C.skin[2], armL: [165, 80, 190, 70], armR: [15, 80, -10, 70] });
    const man = man0.replace(/<\/g>$/, `<path d="M-50 -300 Q -56 -340 0 -338 Q 56 -340 50 -300 Q 56 -250 40 -236 H -40 Q -56 -250 -50 -300Z" fill="#5a3a22"/></g>`);
    const ripple = `<ellipse cx="450" cy="508" rx="150" ry="26" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/><ellipse cx="450" cy="510" rx="215" ry="40" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/><ellipse cx="450" cy="508" rx="100" ry="14" fill="#fff" opacity=".25"/>`;
    return wrap(defs + waves + boat + ripple.split('<ellipse cx="450" cy="510"')[0] + man.replace('shadowEllipse', '') + `<ellipse cx="450" cy="510" rx="215" ry="40" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/>`, { bg });
  })();

  // ---- 4: elderly man looking up at the stars ----
  const p4 = (() => {
    const bg = L.bgNight(140) + `<defs><radialGradient id="p24d-mw" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8fa8ff" stop-opacity=".35"/><stop offset="1" stop-color="#8fa8ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="620" cy="190" rx="420" ry="120" fill="url(#p24d-mw)" transform="rotate(-25 620 190)"/>`;
    let stars = '';
    [[600, 110, 26], [730, 220, 20], [520, 260, 18], [820, 90, 18], [680, 330, 22], [570, 40, 16], [470, 160, 16], [800, 380, 18], [440, 60, 14]].forEach(([x, y, r]) => { stars += `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="url(#gGlow)" opacity=".6"/>` + L.star5(x, y, r, '#fff2a8'); });
    const skin = C.skin[1];
    const robe = `<path d="M-200 220 Q -200 70 -90 40 L 90 40 Q 190 70 200 220Z" fill="#4f7f9a"/><path d="M-60 40 L 0 120 L 60 40Z" fill="#e9dfc7"/>`;
    // upright profile head facing right
    const headp = `<g>
<rect x="-30" y="40" width="60" height="70" rx="14" fill="${skin}" transform="translate(0 -20)"/>
<circle cx="-22" cy="-22" r="84" fill="#f4f4f6"/>
<circle cx="0" cy="-30" r="80" fill="${skin}"/>
<path d="M-82 -20 Q -96 -110 -10 -112 Q 60 -112 64 -58 Q 20 -86 -28 -50 Q -30 10 -60 40 Q -88 30 -82 -20Z" fill="#f4f4f6"/>
<ellipse cx="-34" cy="-18" rx="14" ry="20" fill="#e3a77a"/>
<circle cx="82" cy="-14" r="20" fill="${skin}"/>
<circle cx="44" cy="-34" r="7" fill="#2b2118"/>
<path d="M26 -52 q 18 -10 36 -2" stroke="#f4f4f6" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M-60 20 Q -50 120 30 130 Q 90 126 88 40 Q 70 12 40 22 Q 20 34 -2 28 Q -30 30 -60 20Z" fill="#f4f4f6"/>
<path d="M38 52 q 18 12 34 -4" stroke="#caa" stroke-width="6" fill="none" stroke-linecap="round"/>
</g>`;
    const fig = `<g transform="translate(330 440) scale(1.2)" filter="url(#soft)">${robe}<g transform="translate(14 0) rotate(-38 0 40)">${headp}</g></g>`;
    return wrap(stars + fig, { bg });
  })();
  return [p1, p2, p3, p4];
};
