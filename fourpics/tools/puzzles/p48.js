module.exports = (L) => {
  const C = L.C;
  const defs=`<defs><linearGradient id="pic48r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9bda6"/><stop offset="1" stop-color="#8f8470"/></linearGradient><linearGradient id="pic48d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17121f"/><stop offset="1" stop-color="#3d2f42"/></linearGradient><radialGradient id="pic48s" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#d8d1c2"/><stop offset=".7" stop-color="#a39a89"/><stop offset="1" stop-color="#7d7565"/></radialGradient><linearGradient id="pic48w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6ecf5"/></linearGradient></defs>`;
  const rocks=(list)=>list.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="#9a907d"/><ellipse cx="${x-r*.2}" cy="${y-r*.2}" rx="${r*.6}" ry="${r*.3}" fill="#b9b09c"/>`).join('');
  const stone=(x,y,r)=>`<g filter="url(#shadow)"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#pic48s)"/><circle cx="${x}" cy="${y}" r="${r*.78}" fill="none" stroke="#7d7565" stroke-width="${r*.05}" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r*.3}" fill="#b8b0a0" opacity=".5"/></g>`;
  // ---- 1: empty rock tomb ----
  const p1 = () => {
    let s = L.bgDawn() + defs + L.sun(150,330,50);
    s += `<path d="M-50 600 V360 Q 120 190 450 170 Q 780 190 950 360 V600Z" fill="url(#pic48r)"/>`;
    s += `<path d="M-50 480 Q 200 430 450 450 T 950 440 V600 H-50Z" fill="#b8ad96" opacity=".5"/>`;
    s += `<path d="M300 520 V350 Q 300 255 450 255 Q 600 255 600 350 V520Z" fill="#7d7565"/>`;
    s += `<path d="M322 520 V352 Q 322 278 450 278 Q 578 278 578 352 V520Z" fill="url(#pic48d)"/>`;
    s += `<path d="M322 520 V470 Q 450 440 578 470 V520Z" fill="#5a4a55"/><path d="M322 470 Q 450 440 578 470" stroke="#7a6a75" stroke-width="6" fill="none"/>`;
    s += L.rect(0,520,900,80,'url(#gGrass)') + `<path d="M0 520 H900" stroke="#3f8f4a" stroke-width="4"/>`;
    s += `<path d="M280 520 H620 L650 600 H250Z" fill="#d9c9a0" opacity=".8"/>`;
    s += rocks([[110,545,46],[790,550,52],[700,520,30]]);
    [[60,570],[180,580],[760,585],[860,570]].forEach(([x,y],i)=> s += `<circle cx="${x}" cy="${y}" r="8" fill="${['#fff','#f08fa7','#ffd95a','#fff'][i]}"/>`);
    return L.wrap(s,{bg:''});
  };
  // ---- 2: stone rolled away ----
  const p2 = () => {
    let s = L.bgSky() + defs + L.sun(700,120,50) + L.cloud(160,110,.9);
    s += `<path d="M-40 600 V300 Q 40 190 300 180 H 600 Q 860 190 940 300 V600Z" fill="url(#pic48r)"/>`;
    s += `<path d="M430 520 V340 Q 430 230 560 230 Q 690 230 690 340 V520Z" fill="#8d8473"/><path d="M450 520 V345 Q 450 252 560 252 Q 670 252 670 345 V520Z" fill="url(#pic48d)"/>`;
    s += `<path d="M450 520 V485 Q 560 465 670 485 V520Z" fill="#5a4a55"/>`;
    s += L.rect(0,520,900,80,'#cdb98a');
    s += `<path d="M30 505 H520 Q 540 505 540 520 V 540 H30Z" fill="#6f6556"/><rect x="30" y="505" width="500" height="10" fill="#4f473b"/>`;
    s += stone(230,385,148);
    s += `<path d="M0 560 Q 450 540 900 565 V600 H0Z" fill="#bda877"/>`;
    s += rocks([[820,560,40],[400,570,26]]);
    return L.wrap(s,{bg:''});
  };
  // ---- 3: burial cloth inside ----
  const p3 = () => {
    let s = defs + L.rect(0,0,900,600,'#241c2b');
    s += `<path d="M0 0 H900 V600 H0Z" fill="url(#pic48d)"/>`;
    s += `<path d="M120 480 V250 Q 120 100 450 100 Q 780 100 780 250 V480Z" fill="#4a3b4f"/><path d="M160 480 V255 Q 160 140 450 140 Q 740 140 740 255 V480Z" fill="#2d2335"/>`;
    // light from entrance (left)
    s += `<path d="M0 60 L 560 360 L 560 470 L 0 330Z" fill="#fff0b8" opacity=".16"/><path d="M0 150 L 460 400 L 460 460 L 0 400Z" fill="#fff0b8" opacity=".12"/>`;
    s += `<ellipse cx="450" cy="380" rx="300" ry="120" fill="url(#gGlow)" opacity=".5"/>`;
    // ledge
    s += `<g filter="url(#shadow)"><rect x="60" y="440" width="780" height="40" rx="10" fill="#cbbfa8"/><rect x="60" y="480" width="780" height="130" fill="#968c78"/><rect x="60" y="480" width="780" height="14" fill="#7d7565" opacity=".6"/></g>`;
    // cloth: folded stack
    s += `<g filter="url(#shadow)">`;
    [[250,400,400,'#fffdf6'],[262,356,376,'#f3ecd9'],[276,312,348,'#fffdf6'],[292,276,316,'#f1e9d4']].forEach(([x,y,w,c],i)=>{ s += `<rect x="${x}" y="${y}" width="${w}" height="46" rx="16" fill="${c}"/><path d="M${x+14} ${y+36} H${x+w-14}" stroke="#d9cfb4" stroke-width="5" stroke-linecap="round"/>`; });
    s += `</g>`;
    s += `<path d="M300 292 H600 M285 328 H615 M270 372 H630" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
    // small rolled face cloth
    s += `<g filter="url(#soft)"><rect x="680" y="404" width="110" height="40" rx="20" fill="#f6efdc"/><path d="M706 408 V440 M734 406 V442" stroke="#d9cfb4" stroke-width="5"/></g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 4: angel beside empty tomb ----
  const p4 = () => {
    let s = L.bgDusk() + defs;
    s += `<path d="M-60 600 V330 Q 20 190 250 175 Q 440 190 480 340 V600Z" fill="url(#pic48r)"/>`;
    s += `<path d="M110 520 V365 Q 110 285 210 285 Q 310 285 310 365 V520Z" fill="url(#pic48d)"/><path d="M110 520 V490 Q 210 470 310 490 V520Z" fill="#5a4a55"/>`;
    s += L.rect(0,520,900,80,'url(#gGrass)');
    s += stone(375,470,70);
    // angel
    s += `<ellipse cx="660" cy="190" rx="230" ry="250" fill="url(#gGlow)" opacity=".9"/>`;
    const wing=(m)=>`<g transform="translate(660 250) scale(${m} 1)"><path d="M40 20 Q 150 -60 190 -170 Q 160 -150 150 -165 Q 130 -120 110 -120 Q 90 -90 70 -90 Q 120 -50 40 40Z" fill="#fff"/><path d="M40 40 Q 190 -10 230 -110 Q 215 -40 130 70Z" fill="#eef2f8"/><path d="M40 60 Q 160 30 215 -40 Q 190 40 90 100Z" fill="#fff" opacity=".9"/></g>`;
    s += wing(1)+wing(-1);
    s += `<g filter="url(#soft)"><path d="M610 235 Q 590 400 570 545 H750 Q 730 400 710 235 Q 660 215 610 235Z" fill="url(#pic48w)"/><path d="M640 260 Q 635 400 625 545" stroke="#dfe6f0" stroke-width="6" fill="none"/>`;
    s += `<path d="M706 250 Q 740 350 748 420" stroke="#fff" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M620 250 L 530 300" stroke="#fff" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="520" cy="305" r="22" fill="#fff"/>`;
    s += `<circle cx="660" cy="180" r="48" fill="#fff9e6"/></g>`;
    s += `<ellipse cx="660" cy="108" rx="52" ry="12" fill="none" stroke="#ffd95a" stroke-width="7"/>`;
    s += rocks([[850,560,40],[480,555,28]]);
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
