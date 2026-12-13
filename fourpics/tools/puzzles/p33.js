module.exports = (L) => {
  const C = L.C;
  // bee: facing left, centered at 0,0
  const bee = (id, x, y, s, rot, o = {}) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <defs><clipPath id="${id}"><ellipse cx="14" cy="0" rx="86" ry="56"/></clipPath></defs>
    <ellipse cx="30" cy="-66" rx="58" ry="36" fill="#dff1ff" opacity=".75" transform="rotate(-30 30 -66)" stroke="#b6d6ee" stroke-width="3"/>
    <ellipse cx="-8" cy="-68" rx="50" ry="30" fill="#eef8ff" opacity=".8" transform="rotate(10 -8 -68)" stroke="#b6d6ee" stroke-width="3"/>
    <path d="M100 0 L134 -6 L108 14Z" fill="${C.black}"/>
    <ellipse cx="14" cy="0" rx="86" ry="56" fill="#ffc928" filter="url(#soft)"/>
    <g clip-path="url(#${id})"><rect x="36" y="-70" width="26" height="140" fill="${C.black}"/><rect x="82" y="-70" width="30" height="140" fill="${C.black}"/><rect x="-14" y="-70" width="20" height="140" fill="${C.black}"/><ellipse cx="14" cy="-24" rx="70" ry="22" fill="#fff" opacity=".25"/></g>
    <circle cx="-78" cy="6" r="38" fill="${C.black}"/>
    <path d="M-100 -26 Q -120 -64 -150 -62 M-88 -30 Q -90 -72 -116 -88" stroke="${C.black}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="-92" cy="-4" r="10" fill="#fff"/><circle cx="-95" cy="-4" r="5" fill="#000"/>
    <path d="M-96 26 Q -84 34 -72 26" stroke="#ffc928" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-30 52 L-38 76 M0 56 L0 82 M30 54 L38 80" stroke="${C.black}" stroke-width="7" stroke-linecap="round"/></g>`;

  // 1: honeybee on flower
  let petals = '';
  for (let i = 0; i < 12; i++) petals += `<ellipse cx="0" cy="-165" rx="46" ry="112" fill="${i % 2 ? '#ffffff' : '#fff1f6'}" transform="rotate(${i * 30})"/>`;
  const p1 = L.wrap(
    `<path d="M450 340 Q 430 480 470 620" stroke="${C.greenD}" stroke-width="22" fill="none" stroke-linecap="round"/>` +
    `<path d="M458 520 Q 560 470 620 500 Q 560 560 458 540Z" fill="${C.green}"/>` +
    `<g transform="translate(450 290)" filter="url(#shadow)">${petals}<circle cx="0" cy="0" r="86" fill="${C.orange}"/><circle cx="0" cy="0" r="72" fill="${C.gold}"/><circle cx="-20" cy="-18" r="40" fill="${C.yellow}" opacity=".6"/></g>` +
    bee('pic33-b1', 470, 262, 1.0, -8),
    { bg: L.rect(0, 0, 900, 600, '#a8dd8a') + `<circle cx="140" cy="120" r="150" fill="#d9f2b8" opacity=".6"/><circle cx="780" cy="500" r="190" fill="#7fc66b" opacity=".6"/><circle cx="800" cy="110" r="90" fill="#d9f2b8" opacity=".5"/>` });

  // 2: bumblebee in flight
  const bumble = `<g transform="translate(470 320) rotate(-12) scale(1.5)">
    <defs><clipPath id="pic33-b2"><ellipse cx="20" cy="0" rx="100" ry="76"/></clipPath></defs>
    <ellipse cx="20" cy="-90" rx="76" ry="38" fill="#eaf6ff" opacity=".8" transform="rotate(-24 20 -90)" stroke="#b6d6ee" stroke-width="3"/>
    <ellipse cx="-30" cy="-84" rx="64" ry="30" fill="#f4fbff" opacity=".85" transform="rotate(12 -30 -84)" stroke="#b6d6ee" stroke-width="3"/>
    <g filter="url(#shadow)"><ellipse cx="20" cy="0" rx="100" ry="76" fill="#ffc928"/></g>
    <g clip-path="url(#pic33-b2)"><rect x="-40" y="-90" width="40" height="180" fill="${C.black}" opacity=".0"/><rect x="40" y="-90" width="44" height="180" fill="${C.black}"/><rect x="108" y="-90" width="40" height="180" fill="#fff"/><ellipse cx="-10" cy="-40" rx="60" ry="26" fill="#fff" opacity=".3"/></g>
    <circle cx="-92" cy="8" r="44" fill="${C.black}"/>
    <path d="M-112 -32 Q -126 -76 -156 -78 M-94 -38 Q -92 -84 -120 -102" stroke="${C.black}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-106" cy="-2" r="12" fill="#fff"/><circle cx="-109" cy="-2" r="6" fill="#000"/>
    <path d="M-112 30 Q -98 42 -84 30" stroke="${C.pink}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-34 66 L-44 94 M4 72 L4 100 M40 68 L50 96" stroke="${C.black}" stroke-width="8" stroke-linecap="round"/></g>`;
  const p2 = L.wrap(
    L.cloud(150, 110, 1.1) + L.cloud(740, 170, .9) + L.cloud(690, 520, .7, '#fff', .8) +
    `<path d="M-20 520 Q 220 440 420 500 T 920 470 V620 H-20Z" fill="#74c267"/>` +
    `<path d="M80 470 C 40 330 200 300 190 200 C 180 120 320 140 330 250" stroke="#fff" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round" fill="none"/>` +
    bumble,
    { bg: L.bgSky() });

  // 3: person holding a baby
  const bodyP = (skin, shirt) => `<rect x="-34" y="-110" width="30" height="108" rx="12" fill="#3a4a6a"/><rect x="4" y="-110" width="30" height="108" rx="12" fill="#3a4a6a"/><ellipse cx="-22" cy="0" rx="24" ry="9" fill="#2a2a30"/><ellipse cx="22" cy="0" rx="24" ry="9" fill="#2a2a30"/><path d="M-52 -210 Q-56 -230 -28 -236 H28 Q56 -230 52 -210 L46 -104 H-46Z" fill="${shirt}"/><rect x="-12" y="-250" width="24" height="24" fill="${skin}"/>`;
  const skin = C.skin[1];
  const p3 = L.wrap(
    `<g transform="translate(450 580) scale(1.55)">` + L.shadowEllipse(0, 4, 80, 12, .2) +
    bodyP(skin, C.pink) + L.head(0, -286, 44, { skin, hair: '#4a3426', style: 'bun' }) +
    // baby bundle
    `<g transform="translate(0 -150) scale(1.2) translate(0 0) rotate(-18)"><rect x="-64" y="-36" width="128" height="72" rx="36" fill="#fffdf6"/><path d="M-20 -36 V36 M18 -36 V36" stroke="#a8d8f0" stroke-width="7" opacity=".9"/><path d="M-60 6 H60" stroke="${C.pink}" stroke-width="6" opacity=".7"/></g>` +
    `<g transform="translate(-56 -170) scale(1.2)">${L.head(0, 0, 30, { skin: C.skin[0], hair: '#7a5a3a', style: 'baby', eyes: 'closed' })}<path d="M-30 -4 Q -30 -34 0 -34 Q 30 -34 30 -4 Q 0 -16 -30 -4Z" fill="${C.blue}"/></g>` +
    L.arm(-48, -214, 100, 72, 25, 70, C.pink, 26, skin) + L.arm(48, -214, 80, 72, 155, 66, C.pink, 26, skin) + `</g>`,
    { bg: L.bgPlain('#ffe4d6', '#f7b9a4') + `<circle cx="450" cy="260" r="260" fill="#fff" opacity=".3"/>` });

  // 4: person holding a book in both hands
  const book = `<g transform="translate(0 -124) scale(.84) rotate(-3)" filter="url(#soft)"><rect x="-96" y="-120" width="204" height="240" rx="10" fill="#1f4a8c"/><rect x="-100" y="-124" width="200" height="240" rx="10" fill="${C.blue}"/><rect x="-82" y="-106" width="164" height="212" rx="6" fill="none" stroke="${C.gold}" stroke-width="7"/><rect x="-100" y="-124" width="22" height="240" rx="8" fill="${C.blueD}"/><path d="M0 -60 V50 M-30 -22 H30" stroke="${C.gold}" stroke-width="12" stroke-linecap="round"/></g>`;
  const sk4 = C.skin[2];
  const p4 = L.wrap(
    `<g transform="translate(450 580) scale(1.55)">` +
    L.person(0, 0, 1, { skin: sk4, shirt: C.teal, hair: '#2b2118', style: 'short', armL: [108, 76, 112, 46], armR: [72, 76, 66, 46], shadow: true }) +
    book +
    `<circle cx="-86" cy="-100" r="17" fill="${sk4}"/><circle cx="88" cy="-98" r="17" fill="${sk4}"/>` + `</g>`,
    { bg: L.rect(0, 0, 900, 600, '#f3d9a4') + `<rect x="0" y="470" width="900" height="130" fill="#c58b52"/><rect x="640" y="70" width="200" height="260" rx="10" fill="#9fd3f5" stroke="#fff" stroke-width="12"/><path d="M740 70 V330 M640 200 H840" stroke="#fff" stroke-width="8"/>` });
  return [p1, p2, p3, p4];
};
