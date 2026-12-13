module.exports = (L) => {
  const C = L.C;
  // ---- 1: church members around a table (front view) ----
  const p1 = () => {
    let s = L.bgRoom('url(#gRoom)', '#b97f4a');
    // arched window with cross
    s += `<path d="M330 330 V130 Q330 40 450 40 Q570 40 570 130 V330Z" fill="#8fc5ee"/><path d="M330 330 V130 Q330 40 450 40 Q570 40 570 130 V330Z" fill="none" stroke="#e6c48e" stroke-width="14"/>`;
    s += `<rect x="440" y="75" width="20" height="150" rx="4" fill="#fff" opacity=".85"/><rect x="400" y="120" width="100" height="20" rx="4" fill="#fff" opacity=".85"/>`;
    s += `<rect x="318" y="326" width="264" height="14" rx="5" fill="#e6c48e"/>`;
    const ppl = [
      [135, {shirt:C.red, style:'long', hair:'#5a3a22', skin:C.skin[1]}],
      [300, {shirt:C.teal, style:'short', hair:'#2b2118', skin:C.skin[3]}],
      [450, {shirt:C.purple, style:'bun', hair:'#8a5a3b', skin:C.skin[0]}],
      [600, {shirt:C.orange, style:'beard', hair:'#6b4228', skin:C.skin[2]}],
      [765, {shirt:C.green, style:'curly', hair:'#1d1d22', skin:C.skin[4]}],
    ];
    ppl.forEach(([x,o],i)=>{ s += L.person(x, 530, 0.88, Object.assign({shadow:false}, o, i%2?{armL:[60,60,110,60]}:{})); });
    // table
    s += `<g filter="url(#shadow)"><rect x="30" y="395" width="840" height="40" rx="14" fill="#fff7e8"/><path d="M50 430 H850 V600 H50Z" fill="#f4e3c3"/><path d="M50 430 H850 V462 H50Z" fill="#e6cf9f"/></g>`;
    // dishes
    const plate = (x)=>`<ellipse cx="${x}" cy="412" rx="42" ry="11" fill="#fff"/><ellipse cx="${x}" cy="410" rx="28" ry="7" fill="#e9eef3"/>`;
    [90,215,375,525,685,810].forEach(x=> s += plate(x));
    s += `<ellipse cx="450" cy="408" rx="52" ry="12" fill="#c58b52"/><ellipse cx="428" cy="396" rx="24" ry="15" fill="#e9b872"/><ellipse cx="470" cy="397" rx="24" ry="15" fill="#d99b52"/>`;
    s += `<rect x="130" y="372" width="26" height="36" rx="6" fill="#e8505b"/><rect x="740" y="372" width="26" height="36" rx="6" fill="#4f8fe0"/>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 2: group sharing a meal, seen from above ----
  const p2 = () => {
    let s = L.rect(0,0,900,600,'#e3c28b');
    for(let i=0;i<10;i++) s += L.rect(0,i*60,900,4,'#00000012');
    // table
    s += `<circle cx="450" cy="300" r="162" fill="#000" opacity=".18" transform="translate(0 10)"/><circle cx="450" cy="300" r="162" fill="#9a6338"/><circle cx="450" cy="300" r="148" fill="#fff7e8"/><circle cx="450" cy="300" r="148" fill="none" stroke="#e6cf9f" stroke-width="8"/>`;
    const skins=[C.skin[1],C.skin[3],C.skin[0],C.skin[2],C.skin[4],C.skin[1]];
    const hairs=['#3b2a20','#1d1d22','#8a5a3b','#c9a05a','#2b2118','#5a3a22'];
    const shirts=[C.red,C.teal,C.purple,C.orange,C.green,C.blue];
    for(let i=0;i<6;i++){
      s += `<g transform="rotate(${i*60} 450 300)">`;
      s += `<ellipse cx="450" cy="46" rx="66" ry="34" fill="${shirts[i]}" filter="url(#soft)"/>`;
      s += `<circle cx="450" cy="78" r="33" fill="${hairs[i]}" filter="url(#soft)"/><ellipse cx="415" cy="82" rx="6" ry="9" fill="${skins[i]}"/><ellipse cx="485" cy="82" rx="6" ry="9" fill="${skins[i]}"/>`;
      s += `<circle cx="412" cy="148" r="15" fill="${skins[i]}"/><circle cx="488" cy="148" r="15" fill="${skins[i]}"/>`;
      s += `<circle cx="450" cy="190" r="34" fill="#fff" filter="url(#soft)"/><circle cx="450" cy="190" r="22" fill="#e9eef3"/>`;
      s += `<circle cx="450" cy="190" r="12" fill="${['#e9b872','#e8505b','#7fc66b','#f0883e','#e9b872','#f2b632'][i]}"/>`;
      s += `</g>`;
    }
    // center: bread basket, bowl, cup
    s += `<g filter="url(#soft)"><circle cx="450" cy="300" r="52" fill="#c58b52"/><circle cx="450" cy="300" r="42" fill="#e0aa6f"/><ellipse cx="432" cy="292" rx="26" ry="14" fill="#f0c27c" transform="rotate(-25 432 292)"/><ellipse cx="470" cy="300" rx="26" ry="14" fill="#e3a352" transform="rotate(25 470 300)"/><ellipse cx="448" cy="316" rx="24" ry="13" fill="#f0c27c"/></g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 3: large passenger ship at sea ----
  const p3 = () => {
    let s = L.bgSky() + L.sun(780,110,48) + L.cloud(150,110,1.1) + L.cloud(560,70,.8);
    s += L.rect(0,400,900,200,'url(#gWater)');
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M95 365 H830 L770 455 Q 760 470 730 470 H 200 Q 135 462 95 365Z" fill="#1c2f5a"/><path d="M104 388 H818 L806 408 H116Z" fill="#d6453d"/><path d="M95 365 H830 L826 372 H99Z" fill="#fff"/>`;
    s += `<rect x="165" y="305" width="600" height="62" rx="10" fill="#fff"/><rect x="215" y="245" width="500" height="62" rx="10" fill="#f4f6f8"/><rect x="300" y="190" width="330" height="58" rx="10" fill="#fff"/><rect x="560" y="140" width="110" height="52" rx="12" fill="#f4f6f8"/>`;
    s += `<rect x="580" y="156" width="70" height="20" rx="8" fill="#3d6fa8"/>`;
    [[350,150],[455,160]].forEach(([x,y],i)=>{ s += `<path d="M${x-30} ${y+40} L${x-24} ${y} H${x+24} L${x+30} ${y+40}Z" fill="#d6453d"/><rect x="${x-27}" y="${y+8}" width="54" height="14" fill="#ffd95a"/><rect x="${x-28}" y="${y-6}" width="56" height="12" rx="4" fill="#1d1d22"/>`; });
    s += `</g>`;
    // windows
    const row=(x0,x1,y,step,r=true)=>{ let o=''; for(let x=x0;x<=x1;x+=step) o+=`<rect x="${x}" y="${y}" width="22" height="22" rx="${r?11:4}" fill="#4f8fd0"/>`; return o; };
    s += row(190,730,325,36) + row(240,680,265,36) + row(325,595,208,36) ;
    s += row(130,790,418,36,false).replace(/#4f8fd0/g,'#ffd95a').replace(/height="22"/g,'height="14"').replace(/width="22"/g,'width="14"').replace(/rx="4"/g,'rx="7"');
    // water in front
    s += `<path d="M0 452 Q 75 432 150 452 T 300 452 T 450 452 T 600 452 T 750 452 T 900 452 V 600 H0Z" fill="#2c8bd0" opacity=".9"/><path d="M0 505 Q 75 485 150 505 T 300 505 T 450 505 T 600 505 T 750 505 T 900 505 V 600 H0Z" fill="#1f6fb5"/><path d="M0 556 Q 75 540 150 556 T 300 556 T 450 556 T 600 556 T 750 556 T 900 556 V 600 H0Z" fill="#1a5c9c"/>`;
    s += `<path d="M770 452 q 20 -8 40 0 M120 452 q 20 -8 40 0 M250 505 q 20 -8 40 0 M640 505 q 20 -8 40 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 4: sailing ship in a harbor ----
  const p4 = () => {
    let s = L.bgDawn() + L.sun(700,250,46);
    s += `<path d="M0 400 Q 150 330 300 380 T 600 360 T 900 380 V 440 H0Z" fill="#8fa0b8"/>`;
    // lighthouse
    s += `<g transform="translate(790 370)"><path d="M-30 0 L-20 -190 H20 L30 0Z" fill="#fff"/><path d="M-26 -60 L-23 -100 H23 L26 -60Z M-21 -140 L-20 -170 H20 L21 -140Z" fill="#d6453d"/><rect x="-26" y="-212" width="52" height="24" rx="4" fill="#3b3b44"/><rect x="-16" y="-208" width="32" height="16" fill="#ffd95a"/><path d="M-30 -212 L0 -245 L30 -212Z" fill="#d6453d"/></g>`;
    s += L.rect(0,420,900,180,'url(#gWater)');
    // ship
    s += `<g transform="translate(0 20)" filter="url(#shadow)">`;
    s += `<rect x="387" y="60" width="12" height="350" rx="4" fill="#5e3b24"/><rect x="547" y="100" width="12" height="310" rx="4" fill="#5e3b24"/>`;
    const sail=(x,y,w,h,c='#fff4dc')=>`<path d="M${x} ${y} H${x+w} L${x+w-10} ${y+h} Q ${x+w/2} ${y+h+26} ${x+10} ${y+h}Z" fill="${c}"/><path d="M${x+w/2} ${y} V${y+h+8}" stroke="#e8d4a8" stroke-width="3"/>`;
    s += sail(318,80,150,115) + sail(305,215,176,125,'#fbe9c2') + sail(487,115,130,100) + sail(478,235,148,105,'#fbe9c2');
    s += `<path d="M399 60 l55 12 l-55 14Z" fill="#d6453d"/>`;
    s += `<path d="M210 400 H730 Q 690 480 630 485 H 300 Q 240 470 210 400Z" fill="#8a5a3b"/><path d="M210 400 H730 L722 420 H220Z" fill="#c58b52"/><path d="M730 400 L795 380 L730 425Z" fill="#6f4529"/>`;
    for(let x=280;x<=640;x+=60) s += `<circle cx="${x}" cy="448" r="9" fill="#3b2a20"/>`;
    s += `</g>`;
    s += `<path d="M0 500 Q 75 482 150 500 T 300 500 T 450 500 T 600 500 T 750 500 T 900 500 V 600 H0Z" fill="#2c8bd0"/>`;
    // pier
    s += `<g filter="url(#shadow)"><rect x="0" y="470" width="360" height="26" fill="#a8703d"/><rect x="0" y="496" width="360" height="12" fill="#7a4b2a"/>`;
    [40,150,260].forEach(x=> s += `<rect x="${x}" y="496" width="20" height="104" fill="#5e3b24"/>`);
    [70,250].forEach(x=> s += `<rect x="${x-12}" y="438" width="24" height="38" rx="10" fill="#3b3b44"/>`);
    s += `<path d="M82 450 Q 150 500 230 460" stroke="#e0c58a" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    s += `<path d="M400 560 q 20 -8 40 0 M620 530 q 20 -8 40 0 M480 590 q 20 -8 40 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
