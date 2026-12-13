module.exports = (L) => {
  const C = L.C;
  // ---- 1: back of person in plain shirt ----
  const p1 = () => {
    let s = L.bgPlain('#fbe9c8','#f2cf9a');
    s += `<circle cx="450" cy="300" r="270" fill="#fff" opacity=".35"/>`;
    s += `<g filter="url(#soft)"><path d="M130 600 Q 140 380 150 330 Q 160 300 230 290 H 670 Q 740 300 750 330 Q 760 380 770 600Z" fill="#fff" opacity="0"/>`;
    // arms hanging (skin) and sleeves
    s += `<rect x="128" y="380" width="70" height="230" rx="34" fill="#e8b88c"/><rect x="702" y="380" width="70" height="230" rx="34" fill="#e8b88c"/>`;
    s += `<path d="M190 600 Q 190 360 300 310 H600 Q 710 360 710 600Z" fill="#3d7fd6"/>`;
    s += `<path d="M300 310 Q 160 330 140 470 H 230 Q 240 400 300 380Z" fill="#3d7fd6"/><path d="M600 310 Q 740 330 760 470 H 670 Q 660 400 600 380Z" fill="#3d7fd6"/>`;
    s += `<path d="M300 310 Q 450 350 600 310 L 600 326 Q 450 368 300 326Z" fill="#2a5ca8"/>`;
    s += `<path d="M450 360 V 600" stroke="#2f6bc0" stroke-width="5" opacity=".5"/>`;
    s += `<rect x="404" y="250" width="92" height="90" rx="28" fill="#e8b88c"/>`;
    s += `<ellipse cx="342" cy="190" rx="18" ry="26" fill="#e8b88c"/><ellipse cx="558" cy="190" rx="18" ry="26" fill="#e8b88c"/>`;
    s += `<circle cx="450" cy="180" r="112" fill="#5a3a22"/><path d="M360 120 Q 450 80 540 120" stroke="#7a5230" stroke-width="12" fill="none" stroke-linecap="round" opacity=".6"/>`;
    s += `</g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 2: arrow pointing backward (left) ----
  const p2 = () => {
    let s = L.bgPlain('#2b3a67','#1a2548');
    s += `<g opacity=".25"><rect x="0" y="470" width="900" height="130" fill="#0b1233"/><path d="M0 535 H900" stroke="#fff" stroke-width="8" stroke-dasharray="60 40"/></g>`;
    s += `<g filter="url(#shadow)"><path d="M70 300 L270 120 V230 H 740 Q 780 230 780 270 V330 Q 780 370 740 370 H270 V480Z" fill="#f2b632"/><path d="M70 300 L270 120 V230 H 740 Q 780 230 780 270 V300Z" fill="#ffd95a" opacity=".55"/></g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 3: playground slide ----
  const p3 = () => {
    let s = L.bgSky() + L.sun(780,100,44) + L.cloud(200,100,.9);
    s += L.hills(400,'#7fc66b','#5db35a');
    s += L.tree(800,470,.9) + L.rect(0,500,900,100,'url(#gGrass)') + `<path d="M0 500 H900" stroke="#3f8f4a" stroke-width="4"/>`;
    s += `<g filter="url(#shadow)">`;
    // frame posts
    s += `<rect x="190" y="230" width="16" height="285" rx="6" fill="#d6453d"/><rect x="330" y="230" width="16" height="285" rx="6" fill="#d6453d"/>`;
    // ladder
    s += `<path d="M95 520 L190 240 M150 520 L206 280" stroke="#d6453d" stroke-width="14" stroke-linecap="round"/>`;
    s += `<path d="M95 520 L190 240 L204 244 L150 520Z" fill="none"/>`;
    for(let i=0;i<6;i++){ const t=(i+.6)/6.6; const y=520-t*270; const x1=95+(190-95)*t, x2=150+(206-150)*t; s+=`<path d="M${x1} ${y} L${x2+6} ${y+8}" stroke="#f2b632" stroke-width="12" stroke-linecap="round"/>`; }
    // platform
    s += `<rect x="170" y="228" width="196" height="24" rx="8" fill="#3d7fd6"/>`;
    // rails
    s += `<path d="M186 228 V150 M350 228 V150 M186 160 H350" stroke="#f2b632" stroke-width="12" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M186 160 Q 268 110 350 160Z" fill="#4f8fe0" opacity=".0"/>`;
    // roof
    s += `<path d="M160 150 L268 80 L376 150Z" fill="#d6453d"/>`;
    // slide chute
    s += `<path d="M340 236 L 600 440 Q 650 478 740 484 H 800 V 520 H 730 Q 640 514 570 470 L 330 290Z" fill="#9aa3ad" opacity="0"/>`;
    s += `<path d="M350 232 L 620 428 Q 668 462 770 468 H 830 V 504 H 760 Q 650 498 580 452 L 340 290Z" fill="#ffd95a"/>`;
    s += `<path d="M350 232 L 620 428 Q 668 462 770 468" stroke="#e0a21e" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M340 290 L 580 452 Q 650 498 760 504 H 830" stroke="#e0a21e" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M380 262 L 600 424 Q 640 452 740 462" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".5"/>`;
    // slide support legs
    s += `<path d="M520 440 V515 M640 478 V515" stroke="#d6453d" stroke-width="12" stroke-linecap="round"/>`;
    s += `</g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 4: water park slide ----
  const p4 = () => {
    let s = L.bgSky() + L.sun(560,60,34) + L.cloud(280,70,.8)+ L.cloud(780,60,.6);
    s += L.palm(840,470,1.0);
    // pool
    s += `<rect x="0" y="470" width="900" height="130" fill="#7fd3f0"/><rect x="0" y="470" width="900" height="130" fill="url(#gWater)" opacity=".7"/>`;
    s += `<path d="M0 470 H900" stroke="#fff" stroke-width="10" opacity=".7"/>`;
    const tube=(d,c1,c2,c3)=>`<path d="${d}" stroke="${c2}" stroke-width="92" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c1}" stroke-width="76" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c3}" stroke-width="14" fill="none" stroke-linecap="round" transform="translate(-4 -20)" opacity=".7"/>`;
    s += `<g filter="url(#shadow)">`;
    s += tube('M210 200 C 440 170 700 210 760 320 Q 790 390 740 480','#2ab5c9','#1b8aa0','#fff');
    s += `</g><g filter="url(#shadow)">`;
    // tower
    s += `<rect x="90" y="300" width="22" height="200" fill="#2a5ca8"/><rect x="200" y="300" width="22" height="200" fill="#2a5ca8"/><path d="M90 400 L222 340 M90 500 L222 400" stroke="#2a5ca8" stroke-width="10"/>`;
    s += `<rect x="60" y="270" width="190" height="34" rx="10" fill="#3d7fd6"/><path d="M80 270 V190 M240 270 V190" stroke="#f2b632" stroke-width="12" stroke-linecap="round"/><path d="M60 200 L150 140 L250 200Z" fill="#d6453d"/>`;
    s += tube('M200 250 C 380 250 520 220 520 300 C 520 380 280 340 300 400 C 320 460 520 420 640 470','#ff8a4a','#c9541d','#fff');
    s += `</g>`;
    // splash
    s += `<ellipse cx="650" cy="495" rx="100" ry="26" fill="#fff" opacity=".6"/>`;
    [[610,455,16],[650,430,22],[690,455,16],[580,480,12],[730,478,12],[630,500,14],[675,500,14]].forEach(([x,y,r])=> s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".9"/>`);
    s += `<ellipse cx="746" cy="490" rx="70" ry="20" fill="#fff" opacity=".6"/><circle cx="740" cy="470" r="14" fill="#fff"/><circle cx="780" cy="486" r="10" fill="#fff"/>`;
    s += `<path d="M100 530 q 30 -12 60 0 t 60 0 M400 560 q 30 -12 60 0 t 60 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>`;
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
