module.exports = (L) => {
  const C = L.C;
  const defs = `<defs>
  <linearGradient id="p51-wax" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3e4c0"/><stop offset=".45" stop-color="#fff8e6"/><stop offset="1" stop-color="#e4cf9f"/></linearGradient>
  <linearGradient id="p51-flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f0883e"/><stop offset=".5" stop-color="#ffc83a"/><stop offset="1" stop-color="#fff3a8"/></linearGradient>
  <linearGradient id="p51-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#b9801a"/></linearGradient>
  <linearGradient id="p51-bark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98253"/><stop offset=".5" stop-color="#9a6540"/><stop offset="1" stop-color="#6e4328"/></linearGradient>
  </defs>`;
  // candle centered at x, base at y
  const candle = (x, y, lit, wax = 'url(#p51-wax)') => {
    let s = `<g transform="translate(${x} ${y})" filter="url(#shadow)">`;
    // dish holder
    s += `<ellipse cx="0" cy="-8" rx="170" ry="30" fill="url(#p51-brass)"/><ellipse cx="0" cy="-18" rx="150" ry="22" fill="#ffe9a0"/><ellipse cx="0" cy="-20" rx="120" ry="14" fill="#d9a93c"/>`;
    s += `<rect x="-70" y="-350" width="140" height="338" rx="10" fill="${wax}"/>`;
    s += `<ellipse cx="0" cy="-350" rx="70" ry="18" fill="#fffdf2"/>`;
    s += `<ellipse cx="0" cy="-350" rx="42" ry="9" fill="${lit ? '#f7e3a0' : '#efe0b8'}"/>`;
    // drips
    s += `<path d="M-70 -346 Q-70 -300 -52 -300 Q-36 -300 -36 -340Z" fill="#fffdf2"/><path d="M36 -344 Q36 -270 54 -270 Q70 -270 70 -340Z" fill="#fffdf2"/>`;
    s += `</g>`;
    // wick
    const wy = y - 350;
    s += `<path d="M${x} ${wy} q 3 -16 0 -34" stroke="#3a2f2a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    return s;
  };
  const flame = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="-70" rx="150" ry="170" fill="url(#gGlow)" opacity=".8"/><path d="M0 -190 Q 55 -110 48 -48 Q 40 0 0 0 Q -40 0 -48 -48 Q -55 -110 0 -190Z" fill="url(#p51-flame)"/><path d="M0 -90 Q 24 -55 20 -25 Q 14 0 0 0 Q -14 0 -20 -25 Q -24 -55 0 -90Z" fill="#fffbe0"/></g>`;
  const p1 = () => {
    let s = defs + L.bgNight(0);
    s += `<defs><radialGradient id="p51-room" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#1a1226"/></radialGradient></defs>` + L.rect(0, 0, 900, 600, 'url(#p51-room)');
    s += `<ellipse cx="450" cy="230" rx="380" ry="300" fill="url(#gGlow)" opacity=".55"/>`;
    s += candle(450, 560, true);
    s += flame(450, 202);
    return L.wrap(s, { bg: '' });
  };
  const p2 = () => {
    let s = defs + L.bgPlain('#cfe3f2', '#8fb4d4');
    s += `<rect x="0" y="500" width="900" height="100" fill="#7a9cbd" opacity=".5"/>`;
    s += candle(450, 560, false);
    return L.wrap(s, { bg: '' });
  };
  const p3 = () => {
    let s = defs + L.bgPlain('#f7e9c8', '#e5c98f');
    s += `<ellipse cx="450" cy="470" rx="380" ry="40" fill="#000" opacity=".12"/>`;
    // small wooden stick diagonal, slightly curved
    s += `<g filter="url(#shadow)"><path d="M130 440 Q 440 330 770 150" stroke="url(#p51-bark)" stroke-width="50" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M130 428 Q 440 318 770 138" stroke="#c99466" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`;
    s += `<path d="M300 394 l-6 22 M520 300 l-5 26 M640 232 l-6 20" stroke="#5b3720" stroke-width="5" stroke-linecap="round"/>`;
    s += `<circle cx="132" cy="440" r="14" fill="#d9b080"/><circle cx="132" cy="440" r="6" fill="#b98253"/></g>`;
    return L.wrap(s, { bg: '' });
  };
  const p4 = () => {
    let s = defs + L.bgSky();
    s += L.cloud(160, 120, 1.1) + L.cloud(740, 180, .9);
    s += L.hills(470);
    // person holding a thin stick up
    s += L.person(450, 580, 1.3, { skin: C.skin[1], hair: '#3b2a20', style: 'short', shirt: '#e8774a', pants: '#3a4a6a', armR: [-30, 70, -80, 66], armL: [100, 70, 90, 66] });
    // stick held in right hand (viewer-right): hand at approx
    // person scale 1.4, origin (450,560): arm shoulder (48,-214); a1=-30,l1=70 -> (108.6,-249) ; a2=-80,l2=66 -> (120,-314)
    const k = 1.3, hx = 450 + 120 * k, hy = 580 - 314 * k;
    s += L.arm(450 + 48 * k, 580 - 214 * k, -30, 70 * k, -80, 66 * k, '#e8774a', 26 * k, C.skin[1]);
    s += `<path d="M${hx - 3} ${hy + 40} L${hx + 4} ${hy - 150}" stroke="url(#p51-bark)" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="${26 * k * 0.62}" fill="${C.skin[1]}"/>`;
    return L.wrap(s, { bg: '' });
  };
  return [p1(), p2(), p3(), p4()];
};
