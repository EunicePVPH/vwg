module.exports = (L) => {
  const { C, wrap } = L;
  // ---- 1: round hole in a plank ----
  const p1 = (() => {
    const bg = `<defs><linearGradient id="p25a-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#8cc3dd"/></linearGradient>
<linearGradient id="p25a-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcab70"/><stop offset="1" stop-color="#b98348"/></linearGradient>
<mask id="p25a-m"><rect width="900" height="600" fill="#fff"/><circle cx="450" cy="300" r="145" fill="#000"/></mask></defs>` + L.rect(0, 0, 900, 600, 'url(#p25a-bg)');
    let w = `<g filter="url(#shadow)"><rect x="40" y="80" width="820" height="440" rx="14" fill="url(#p25a-w)" mask="url(#p25a-m)"/></g>`;
    let grain = '<g mask="url(#p25a-m)" fill="none" stroke="#9a6a38" stroke-linecap="round" opacity=".55">';
    [[130, 6], [190, 4], [250, 5], [350, 4], [410, 6], [480, 5]].forEach(([y, sw], i) => { grain += `<path d="M50 ${y} Q 250 ${y - 18 + i * 3} 450 ${y + 6} T 850 ${y - 8}" stroke-width="${sw}"/>`; });
    grain += `<path d="M50 300 H850" stroke="#8a5a2e" stroke-width="3" opacity="0"/>`;
    grain += `<path d="M50 215 H850 M50 385 H850" stroke="#8a5a2e" stroke-width="4" opacity=".0"/></g>`;
    let nails = [[80, 120], [820, 120], [80, 480], [820, 480]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#6a4a2a"/><circle cx="${x - 2}" cy="${y - 2}" r="3" fill="#c9b79a"/>`).join('');
    const rim = `<circle cx="450" cy="300" r="152" fill="none" stroke="#8a5a2e" stroke-width="14" opacity=".55"/><circle cx="450" cy="300" r="158" fill="none" stroke="#f1c98e" stroke-width="5" opacity=".7"/>`;
    const inner = `<path d="M305 300 A145 145 0 0 0 595 300" fill="none" stroke="#6b4423" stroke-width="12" opacity=".5"/>`;
    return wrap(w + grain + nails + rim + inner, { bg });
  })();

  // ---- 2: hole in the ground ----
  const p2 = (() => {
    const defs = `<defs><radialGradient id="p25b-h" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#050302"/></radialGradient>
<linearGradient id="p25b-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd16f"/><stop offset="1" stop-color="#4fa456"/></linearGradient></defs>`;
    const bg = L.bgSky() + L.cloud(150, 100, 1.1) + L.cloud(740, 140, .9) + `<path d="M0 250 Q 250 200 500 245 T 900 230 V600 H0Z" fill="#74c267"/>` + L.rect(0, 300, 900, 300, 'url(#p25b-g)');
    let s = `<ellipse cx="450" cy="400" rx="330" ry="150" fill="#a8774a"/>`;
    s += `<ellipse cx="450" cy="395" rx="300" ry="130" fill="#8a5a3b"/>`;
    s += `<ellipse cx="450" cy="400" rx="250" ry="108" fill="#5e3b24"/>`;
    s += `<ellipse cx="450" cy="408" rx="225" ry="92" fill="url(#p25b-h)"/>`;
    // soil clumps and grass tufts
    s += [[170, 440, 28], [730, 430, 24], [150, 380, 18], [760, 370, 20], [310, 505, 22], [620, 510, 26]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.3}" ry="${r}" fill="#6b4529"/><ellipse cx="${x - 6}" cy="${y - 6}" rx="${r * .6}" ry="${r * .4}" fill="#a8774a" opacity=".7"/>`).join('');
    s += [[90, 330], [820, 320], [60, 500], [850, 520]].map(([x, y]) => `<path d="M${x - 20} ${y} q 6 -40 14 -44 q 4 20 6 44 M${x} ${y} q 6 -52 18 -56 q 4 30 4 56 M${x + 14} ${y} q 12 -34 28 -34 q -8 18 -10 34" fill="#3d9a5a"/>`).join('');
    // a small pile of soil
    return wrap(defs + s, { bg });
  })();

  // ---- 3: capital E on a card ----
  const p3 = (() => {
    const bg = L.bgPlain('#3aa6a0', '#1f6f82') + [[130, 120, 90], [780, 480, 120], [760, 110, 60], [90, 500, 70]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".1"/>`).join('');
    return wrap(L.letterCard('E', 450, 300, 1.4, '#d6453d', 5), { bg });
  })();

  // ---- 4: capital E on an alphabet block ----
  const p4 = (() => {
    const plain = (x, y, s, col, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#shadow)"><rect x="-110" y="-110" width="220" height="220" rx="22" fill="#e9c58c"/><rect x="-92" y="-92" width="184" height="184" rx="14" fill="${col}"/><circle cx="0" cy="0" r="44" fill="#fff" opacity=".35"/></g>`;
    const bg = L.bgRoom('url(#gRoom)', '#cf9658');
    return wrap(plain(130, 480, .5, '#4a90d9', -8) + plain(790, 490, .45, '#4caf6a', 10) + L.letterBlock('E', 450, 300, 2.0, '#e8505b', -3), { bg });
  })();
  return [p1, p2, p3, p4];
};
