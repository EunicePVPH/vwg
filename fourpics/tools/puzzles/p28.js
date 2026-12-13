module.exports = (L) => {
  const { C, wrap } = L;
  // ---- 1: sea parted ----
  const p1 = (() => {
    const defs = `<defs><linearGradient id="p28a-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b5fae"/><stop offset="1" stop-color="#3fb0e6"/></linearGradient>
<linearGradient id="p28a-w2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#1b5fae"/><stop offset="1" stop-color="#3fb0e6"/></linearGradient>
<linearGradient id="p28a-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3ae"/><stop offset="1" stop-color="#d4a964"/></linearGradient></defs>`;
    let s = `<path d="M0 262 H900 V600 H0Z" fill="#e8cf96"/>`;
    s += `<path d="M418 262 L190 600 H710 L482 262Z" fill="url(#p28a-p)"/>`;
    const wall = (sg) => {
      const X = x => sg > 0 ? x : 900 - x;
      let g = `<path d="M${X(0)} 70 L${X(405)} 232 L${X(418)} 262 L${X(190)} 600 H${X(0)}Z" fill="url(#${sg > 0 ? 'p28a-w' : 'p28a-w2'})"/>`;
      for (let i = 0; i < 9; i++) { const t = i / 9; g += `<path d="M${X(450 - 450 * 0 )} 255 L${X(0)} ${70 + t * 530}" stroke="#fff" stroke-width="3" opacity="${.12 + (i % 3) * .05}" stroke-linecap="round" fill="none" transform="translate(0 0)"/>`; }
      g += `<path d="M${X(0)} 70 L${X(405)} 232" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".9"/>`;
      g += `<path d="M${X(418)} 262 L${X(190)} 600" stroke="#fff" stroke-width="10" opacity=".55"/>`;
      // bubbles
      [[90, 300, 16], [140, 420, 22], [60, 520, 14], [260, 400, 12], [210, 330, 10]].forEach(([x, y, r]) => { g += `<circle cx="${X(x)}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>`; });
      // fish silhouette
      g += `<g transform="translate(${X(120)} 230) scale(${sg} 1)" opacity=".55"><ellipse cx="0" cy="0" rx="34" ry="16" fill="#0f3d78"/><path d="M-30 0 L-52 -14 V14Z" fill="#0f3d78"/></g>`;
      return g;
    };
    // sky wedge (drawn before walls)
    let sky = L.rect(0, 0, 900, 262, 'url(#gSky)') + `<path d="M0 262 H900 V 275 H0Z" fill="#9fd3f5" opacity="0"/>` + L.sun(450, 170, 40) + L.cloud(560, 120, 0.8) + L.cloud(330, 90, 0.7);
    // far shore
    sky += `<path d="M300 262 Q 450 225 600 262Z" fill="#c9a96a"/><path d="M370 262 Q 450 238 530 262Z" fill="#b8975a"/>`;
    s += `<g filter="url(#shadow)">${wall(1)}${wall(-1)}</g>`;
    // sand details
    s += [[330, 500, 40], [560, 540, 34], [430, 400, 18], [500, 345, 12]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .3}" fill="#c59a58" opacity=".6"/>`).join('');
    return wrap(defs + sky + s, { bg: '' });
  })();

  // ---- 2: five loaves, two fish, baskets ----
  const loaf = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#soft)"><path d="M-70 24 Q-84 -56 0 -62 Q84 -56 70 24 Q0 44 -70 24Z" fill="#d9a050"/><path d="M-56 -10 Q0 -40 56 -10" stroke="#fff" stroke-width="10" fill="none" opacity=".25" stroke-linecap="round"/><path d="M-34 -48 L-20 10 M0 -56 V14 M34 -48 L20 10" stroke="#a86a22" stroke-width="7" stroke-linecap="round"/></g>`;
  const fish = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#soft)"><path d="M90 0 L150 -42 Q 138 0 150 42Z" fill="#5a8fb8"/><path d="M-120 0 Q-60 -60 40 -44 Q90 -30 96 0 Q90 30 40 44 Q-60 60 -120 0Z" fill="#8fbfd8"/><path d="M-120 0 Q-60 60 40 44 Q90 30 96 0 Q 0 22 -120 0Z" fill="#dff1f8"/><path d="M-20 -50 L10 -78 L40 -46Z" fill="#5a8fb8"/><path d="M-30 -20 Q 10 -40 50 -26" stroke="#fff" stroke-width="8" fill="none" opacity=".4" stroke-linecap="round"/><path d="M0 -32 Q 12 0 0 34 M30 -34 Q 42 0 30 38" stroke="#5a8fb8" stroke-width="6" fill="none" opacity=".6"/><circle cx="-84" cy="-8" r="9" fill="#14213d"/><circle cx="-87" cy="-11" r="3" fill="#fff"/></g>`;
  const basket = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#soft)"><path d="M-80 -90 Q 0 -190 80 -90" stroke="#a8703d" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-100 -80 H100 L80 80 Q0 100 -80 80Z" fill="#cf9a5a"/><ellipse cx="0" cy="-80" rx="100" ry="22" fill="#6b4423"/><ellipse cx="0" cy="-80" rx="100" ry="22" fill="none" stroke="#b97f40" stroke-width="10"/>${[-40, 0, 40].map(i => `<path d="M${i} -64 L${i * .9} 86" stroke="#a8703d" stroke-width="5"/>`).join('')}<path d="M-92 -20 H92 M-86 30 H86" stroke="#a8703d" stroke-width="8"/></g>`;
  const p2 = (() => {
    const bg = L.bgSky() + L.cloud(140, 100, 1) + L.cloud(750, 130, .9) + L.hills(380, '#74c267', '#5fb35c');
    let s = `<ellipse cx="450" cy="440" rx="440" ry="165" fill="#fff4dc"/><ellipse cx="450" cy="448" rx="440" ry="165" fill="none" stroke="#e8d6ac" stroke-width="8"/>`;
    s += basket(235, 300, .85) + basket(665, 300, .85);
    s += [150, 300, 450, 600, 750].map((x, i) => loaf(x, 415, 1)).join('');
    s += fish(340, 525, .8, -3) + fish(590, 530, .8, 3);
    return wrap(s, { bg });
  })();

  // ---- 3: receiving sight ----
  const p3 = (() => {
    const bg = L.bgPlain('#ffe9a8', '#ffc86b') + L.rays(450, 250, 20, 900, '#fff7d0', .35) + `<circle cx="450" cy="260" r="330" fill="url(#gGlow)" opacity=".7"/>`;
    const skin = C.skin[3];
    let g = `<g transform="translate(450 320) scale(1.55)">`;
    g += `<path d="M-170 260 Q-170 120 -80 90 L80 90 Q170 120 170 260Z" fill="#3d7fd6"/><rect x="-26" y="40" width="52" height="64" rx="12" fill="${skin}"/>`;
    // raised arms with hands by the face
    g += L.arm(-130, 150, -125, 90, -80, 70, '#3d7fd6', 34, skin) + L.arm(130, 150, -55, 90, -100, 70, '#3d7fd6', 34, skin);
    g += L.head(0, -30, 100, { skin, hair: '#1f1812', style: 'curly', mouth: 'none' });
    // big open eyes
    [-36, 36].forEach(dx => { g += `<ellipse cx="${dx}" cy="-34" rx="19" ry="23" fill="#fff"/><circle cx="${dx}" cy="-33" r="13" fill="#5a3a22"/><circle cx="${dx}" cy="-33" r="7" fill="#14100c"/><circle cx="${dx + 5}" cy="-40" r="5" fill="#fff"/><path d="M${dx - 22} -66 Q ${dx} -80 ${dx + 22} -66" stroke="#1f1812" stroke-width="7" fill="none" stroke-linecap="round"/>`; });
    // big smile
    g += `<path d="M-46 14 Q 0 80 46 14Z" fill="#7a2f2a"/><path d="M-40 16 Q 0 24 40 16 L 36 26 Q 0 34 -36 26Z" fill="#fff"/><path d="M-22 48 Q 0 32 22 48 Q 0 62 -22 48Z" fill="#e0707a"/>`;
    g += `<circle cx="-62" cy="8" r="13" fill="#f08fa7" opacity=".45"/><circle cx="62" cy="8" r="13" fill="#f08fa7" opacity=".45"/>`;
    g += `</g>`;
    const sp = [[130, 120, 24], [770, 110, 30], [90, 330, 18], [830, 330, 22], [200, 500, 20], [720, 500, 18]].map(([x, y, r]) => L.star5(x, y, r, '#fff', 0)).join('');
    return wrap(sp + g, { bg });
  })();

  // ---- 4: water poured beside jars of wine ----
  const jar = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)">
<path d="M-60 -100 Q-100 -50 -95 30 Q-90 120 -45 150 H45 Q90 120 95 30 Q100 -50 60 -100Z" fill="url(#p28d-clay)"/>
<path d="M-50 -150 L-60 -100 H60 L50 -150Z" fill="#b8643a"/>
<path d="M-98 -10 H98 M-92 60 H92" stroke="#8a4524" stroke-width="10" opacity=".35"/>
<path d="M-64 -108 Q-120 -100 -104 -30" stroke="#a85a30" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M64 -108 Q120 -100 104 -30" stroke="#a85a30" stroke-width="16" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-150" rx="56" ry="16" fill="#a85a30"/><ellipse cx="0" cy="-150" rx="46" ry="12" fill="${o.liq || '#b01c46'}"/>${o.liq ? '<ellipse cx="0" cy="-152" rx="26" ry="5" fill="#fff" opacity=".5"/>' : '<ellipse cx="-12" cy="-153" rx="16" ry="3" fill="#e0556f" opacity=".7"/>'}
<path d="M-62 -30 Q-66 40 -50 100" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".22"/></g>`;
  const p4 = (() => {
    const defs = `<defs><linearGradient id="p28d-clay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0915d"/><stop offset=".5" stop-color="#cc7a47"/><stop offset="1" stop-color="#a95b32"/></linearGradient>
<linearGradient id="p28d-wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8ff"/><stop offset="1" stop-color="#4fb0e8"/></linearGradient></defs>`;
    const bg = L.bgRoom('url(#gRoom)', '#b98450') + `<rect x="0" y="0" width="900" height="460" fill="#f1dcb0"/>` + Array.from({ length: 10 }, (_, i) => `<rect x="${i * 100}" y="0" width="4" height="460" fill="#00000010"/>`).join('') + L.rect(0, 452, 900, 12, '#00000025');
    let s = L.shadowEllipse(450, 545, 400, 22, .25);
    s += jar(120, 390, .95) + jar(345, 390, .95) + jar(570, 390, .95, { liq: '#4fb0e8' });
    // pitcher pouring into the right jar
    const pitcher = `<g transform="translate(765 195) rotate(-42) scale(.85)" filter="url(#shadow)">
<path d="M-70 -80 Q-96 -40 -60 -20 Q-90 90 -50 130 H60 Q 100 90 70 -20 Q 90 -60 60 -80Z" fill="url(#p28d-clay)"/>
<path d="M60 -50 Q 130 -50 120 20 Q 118 80 66 90" stroke="#a85a30" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M-70 -80 L-96 -100 Q-70 -92 -60 -60Z" fill="#a85a30"/>
<ellipse cx="-2" cy="-80" rx="66" ry="14" fill="#a85a30"/><ellipse cx="-2" cy="-80" rx="52" ry="9" fill="#bfe8ff"/>
<path d="M-48 -20 Q-54 50 -36 100" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".25"/></g>`;
    // stream: from spout to jar mouth
    const stream = `<path d="M697 155 Q 620 160 580 238" stroke="url(#p28d-wt)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M699 153 Q 624 158 584 232" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>`;
    const splash = `<ellipse cx="520" cy="240" rx="46" ry="12" fill="#bfe8ff" opacity=".0"/><circle cx="606" cy="226" r="6" fill="#bfe8ff"/><circle cx="548" cy="222" r="5" fill="#bfe8ff"/><circle cx="580" cy="212" r="4" fill="#fff"/>`;
    // jar 3 contains water
    return wrap(defs + s.replace(/(<ellipse cx="0" cy="-150" rx="44" ry="11" fill="#7a1030"\/>)/g, '$1') + pitcher + stream + splash, { bg });
  })();
  return [p1, p2, p3, p4];
};
