const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  // 1: A on alphabet block
  const p1 = (() => {
    let s = L.rect(0,470,900,130,'url(#gWood)') + L.rect(0,462,900,10,'#00000022');
    s += `<g opacity=".5">${[0,1,2,3].map(i=>L.rect(0,500+i*30,900,2,'#8a5a3b')).join('')}</g>`;
    // plain toy blocks
    s += `<g transform="translate(130 470) rotate(-8)" filter="url(#shadow)"><rect x="-70" y="-70" width="140" height="140" rx="16" fill="#e9c58c"/><rect x="-56" y="-56" width="112" height="112" rx="10" fill="${C.blue}"/><circle cx="0" cy="0" r="30" fill="#fff" opacity=".9"/></g>`;
    s += `<g transform="translate(775 485) rotate(9)" filter="url(#shadow)"><rect x="-64" y="-64" width="128" height="128" rx="16" fill="#e9c58c"/><rect x="-51" y="-51" width="102" height="102" rx="10" fill="${C.green}"/><polygon points="0,-30 30,24 -30,24" fill="#fff" opacity=".9"/></g>`;
    s += L.shadowEllipse(450,512,230,20,.25);
    s += L.letterBlock('A',450,300,1.85,C.red,-3);
    return L.wrap(s,{bg:L.bgPlain('#fff3d2','#fbd9a0')});
  })();
  // 2: A on classroom card pinned to chalkboard
  const p2 = (() => {
    let s = L.rect(0,0,900,600,'#f3e6c8');
    s += `<rect x="50" y="30" width="800" height="470" rx="18" fill="#8a5a3b"/><rect x="68" y="48" width="764" height="434" rx="8" fill="#2f6b57"/>`;
    s += `<rect x="68" y="48" width="764" height="434" rx="8" fill="#fff" opacity=".06"/>`;
    s += `<rect x="40" y="498" width="820" height="34" rx="10" fill="#a8703d"/><rect x="40" y="498" width="820" height="10" rx="5" fill="#c58b52"/>`;
    s += `<rect x="700" y="484" width="60" height="14" rx="6" fill="#fff"/><rect x="620" y="486" width="40" height="12" rx="6" fill="#f2b632"/>`;
    s += L.letterCard('A',450,268,1.28,C.blueD,0);
    s += `<circle cx="450" cy="62" r="17" fill="${C.red}" filter="url(#soft)"/><circle cx="445" cy="57" r="5" fill="#fff" opacity=".6"/>`;
    return L.wrap(s,{bg:''});
  })();
  // 3: small metal handbell
  const p3 = (() => {
    let s = '';
    s += L.shadowEllipse(450,548,200,22,.28);
    s += `<rect x="424" y="70" width="52" height="190" rx="26" fill="url(#gWood)" filter="url(#soft)"/><rect x="432" y="86" width="9" height="150" rx="4" fill="#fff" opacity=".3"/>`;
    s += `<g filter="url(#shadow)"><path d="M400 245 Q400 212 450 212 Q500 212 500 245 C506 335 545 405 655 445 L245 445 C355 405 394 335 400 245Z" fill="url(#gGold)"/>`;
    s += `<rect x="232" y="436" width="436" height="38" rx="19" fill="url(#gGold)"/></g>`;
    s += `<path d="M418 250 C420 330 392 400 305 440" stroke="#fff" stroke-width="16" fill="none" opacity=".4" stroke-linecap="round"/>`;
    s += `<rect x="232" y="452" width="436" height="10" rx="5" fill="#c98a14" opacity=".55"/>`;
    s += `<rect x="443" y="470" width="14" height="26" fill="#8d867a"/><circle cx="450" cy="512" r="28" fill="url(#gMetal)"/>`;
    return L.wrap(s,{bg:L.bgSpot('#fffaf0','#e9c98e')});
  })();
  // 4: big bell in tower
  const p4 = (() => {
    let s = L.cloud(130,110,1.0)+L.cloud(780,200,1.2)+L.cloud(740,70,0.7);
    s += L.hills(520,'#74c267','#4fa456');
    // tower
    s += `<g filter="url(#shadow)"><polygon points="270,150 450,-5 630,150" fill="${C.redD}"/><rect x="290" y="145" width="320" height="465" fill="url(#gStone)"/></g>`;
    for(let y=190;y<600;y+=48){ s+=L.rect(290,y,320,3,'#00000014'); for(let x=290+((y/48)%2)*40;x<610;x+=80) s+=L.rect(x,y,3,48,'#00000012'); }
    s += `<rect x="276" y="140" width="348" height="22" rx="4" fill="${C.stoneD}"/>`;
    // belfry opening
    s += `<path d="M345 420 V250 Q345 175 450 175 Q555 175 555 250 V420Z" fill="#2b2230"/>`;
    s += `<rect x="345" y="212" width="210" height="18" fill="${C.brown}"/>`;
    // bell
    s += `<g><rect x="438" y="226" width="24" height="26" fill="${C.brownD}"/><path d="M392 262 Q392 238 450 238 Q508 238 508 262 C512 320 530 360 552 388 L348 388 C370 360 388 320 392 262Z" fill="url(#gGold)"/><rect x="340" y="382" width="220" height="24" rx="12" fill="url(#gGold)"/><circle cx="450" cy="420" r="0" fill="none"/></g>`;
    s += `<path d="M408 268 C410 320 392 360 372 384" stroke="#fff" stroke-width="10" fill="none" opacity=".4" stroke-linecap="round"/>`;
    s += `<path d="M345 420 V250 Q345 175 450 175 Q555 175 555 250 V420Z" fill="none" stroke="${C.stoneD}" stroke-width="14"/>`;
    // lower window + door
    s += `<path d="M420 560 V500 Q420 470 450 470 Q480 470 480 500 V560Z" fill="#2b2230"/>`;
    return L.wrap(s,{});
  })();
  return [p1,p2,p3,p4];
};
