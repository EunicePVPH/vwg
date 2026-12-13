module.exports = (L) => {
  const {C, wrap, rect} = L;
  const wing=(x,y,rx,ry,rot,o=.8)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#cfe9fb" opacity="${o}" transform="rotate(${rot} ${x} ${y})" stroke="#8fc0e0" stroke-width="3"/>`;
  // 1: honeybee on a flower
  const p1 = (() => {
    let s=`<path d="M0 520 Q 300 470 600 510 T 900 490 V600 H0Z" fill="url(#gGrass)"/>`;
    // stem + leaves
    s+=`<path d="M450 330 Q 440 450 460 600" stroke="#2f8a4d" stroke-width="22" fill="none" stroke-linecap="round"/>`;
    s+=`<path d="M455 500 Q 330 440 300 470 Q 340 540 455 520Z" fill="#4caf6a"/><path d="M455 470 Q 570 400 620 430 Q 580 500 458 495Z" fill="#4caf6a"/>`;
    // flower petals
    let petals='';
    for(let i=0;i<12;i++){ petals+=`<ellipse cx="450" cy="170" rx="42" ry="110" fill="${i%2?'#fff':'#fff3f6'}" transform="rotate(${i*30} 450 280)" />`; }
    s+=`<g transform="translate(0 40)" filter="url(#soft)">`+petals.replace(/cy="170"/g,'cy="160"').replace(/450 280/g,'450 280')+`<circle cx="450" cy="280" r="68" fill="#f2b632"/><circle cx="450" cy="280" r="68" fill="url(#gGold)"/><g fill="#c98a14" opacity=".6"><circle cx="430" cy="262" r="7"/><circle cx="470" cy="270" r="7"/><circle cx="455" cy="300" r="7"/><circle cx="428" cy="296" r="6"/></g></g>`;
    // bee on the flower center (right-top of center), tilted
    s+=`<g transform="translate(520 215) rotate(-18) scale(1.6)" filter="url(#soft)">`;
    s+=wing(-18,-50,22,52,-25)+wing(18,-52,22,52,25);
    s+=`<ellipse cx="0" cy="0" rx="70" ry="46" fill="#ffc933"/>`;
    s+=`<clipPath id="p11a-c"><ellipse cx="0" cy="0" rx="70" ry="46"/></clipPath><g clip-path="url(#p11a-c)" fill="#2b2118"><rect x="-30" y="-50" width="20" height="100"/><rect x="6" y="-50" width="20" height="100"/><rect x="42" y="-50" width="20" height="100"/></g>`;
    s+=`<circle cx="-62" cy="-6" r="30" fill="#2b2118"/><circle cx="-72" cy="-14" r="8" fill="#fff"/><circle cx="-70" cy="-14" r="3.5" fill="#000"/>`;
    s+=`<path d="M-80 -30 q-8 -26 -28 -32 M-66 -34 q2 -28 -10 -42" stroke="#2b2118" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s+=`<path d="M70 0 l22 4 l-22 8z" fill="#2b2118"/>`;
    s+=`<path d="M-30 40 v22 M0 44 v22 M30 40 v22" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/></g>`;
    return wrap(s,{bg:L.bgSky()+L.sun(130,110,50)+L.cloud(700,110,1.1)});
  })();
  // 2: bumblebee in flight
  const p2 = (() => {
    let s=L.cloud(160,470,1.2,'#fff',.7)+L.cloud(760,150,1,'#fff',.8);
    // flight path
    s+=`<path d="M60 520 C 160 420 120 330 260 350 S 330 430 420 360" stroke="#fff" stroke-width="6" stroke-dasharray="4 20" stroke-linecap="round" fill="none" opacity=".8"/>`;
    s+=`<g transform="translate(540 300) rotate(-8) scale(2.1)" filter="url(#soft)">`;
    s+=`<g><ellipse cx="-12" cy="-62" rx="30" ry="62" fill="#e6f6ff" opacity=".85" transform="rotate(-30 -12 -62)" stroke="#bfe0f2" stroke-width="3"/><ellipse cx="26" cy="-58" rx="28" ry="56" fill="#e6f6ff" opacity=".85" transform="rotate(22 26 -58)" stroke="#bfe0f2" stroke-width="3"/></g>`;
    s+=`<ellipse cx="0" cy="0" rx="78" ry="58" fill="#2b2118"/>`;
    s+=`<clipPath id="p11b-c"><ellipse cx="0" cy="0" rx="78" ry="58"/></clipPath><g clip-path="url(#p11b-c)"><rect x="-30" y="-60" width="34" height="120" fill="#ffd23f"/><rect x="38" y="-60" width="30" height="120" fill="#ffd23f"/></g>`;
    s+=`<path d="M70 -8 l30 10 l-28 14z" fill="#2b2118"/>`;
    s+=`<circle cx="-74" cy="-4" r="34" fill="#3a2d22"/><circle cx="-86" cy="-12" r="9" fill="#fff"/><circle cx="-84" cy="-12" r="4" fill="#000"/><path d="M-96 8 q10 10 22 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".0"/>`;
    s+=`<path d="M-90 -34 q-6 -26 -30 -30 M-74 -38 q4 -28 -8 -48" stroke="#2b2118" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s+=`<path d="M-26 52 v26 M10 56 v26 M40 48 v24" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/></g>`;
    return wrap(s,{bg:L.bgSky()+L.sun(780,420,44)});
  })();
  // back view person walking away. (x,y)=feet.
  const back=(x,y,s,o={})=>{
    const skin=o.skin||C.skin[1], shirt=o.shirt||C.blue, pants=o.pants||'#34425f', hair=o.hair||'#3b2a20';
    let g=`<g transform="translate(${x} ${y}) scale(${s})">`+L.shadowEllipse(0,4,70,12,.22);
    g+=`<rect x="-34" y="-112" width="30" height="108" rx="12" fill="${pants}" transform="rotate(5 -19 -112)"/><rect x="6" y="-112" width="30" height="94" rx="12" fill="${pants}" transform="rotate(-6 21 -112)"/>`;
    g+=`<ellipse cx="-24" cy="0" rx="24" ry="9" fill="#2a2a30"/><ellipse cx="26" cy="-14" rx="22" ry="8" fill="#2a2a30"/>`;
    g+=`<path d="M-52 -210 Q-56 -230 -28 -236 H28 Q56 -230 52 -210 L46 -104 H-46Z" fill="${shirt}"/>`;
    g+=`<rect x="-12" y="-250" width="24" height="24" fill="${skin}"/>`;
    g+=L.arm(-48,-214,100,70,95,60,o.sleeve||shirt,26,skin)+L.arm(48,-214,100,70,90,60,o.sleeve||shirt,26,skin);
    if(o.pack) g+=`<rect x="-34" y="-232" width="68" height="84" rx="20" fill="${o.pack}"/><rect x="-24" y="-182" width="48" height="26" rx="10" fill="#00000022"/>`;
    g+=`<circle cx="0" cy="-286" r="44" fill="${hair}"/><path d="M-40 -270 Q0 -240 40 -270" fill="none"/>`;
    return g+'</g>';
  };
  // 3: person leaving a house through doorway
  const p3 = (() => {
    let s=`<path d="M0 470 H900 V600 H0Z" fill="url(#gGrass)"/>`;
    // path
    s+=`<path d="M330 470 H570 L760 600 H140Z" fill="#e8d3a6"/>`;
    // house
    s+=`<g filter="url(#soft)"><rect x="200" y="140" width="500" height="340" fill="#f2d9a0"/><path d="M170 150 L450 20 L730 150Z" fill="#c0503a"/>`;
    s+=`<rect x="240" y="230" width="90" height="90" rx="6" fill="#9fd3f5"/><rect x="570" y="230" width="90" height="90" rx="6" fill="#9fd3f5"/><path d="M285 230 V320 M240 275 H330 M615 230 V320 M570 275 H660" stroke="#fff" stroke-width="6"/>`;
    // doorway open
    s+=`<rect x="380" y="230" width="140" height="250" rx="10" fill="#fff4dc"/><rect x="390" y="240" width="120" height="240" fill="#6b4a30"/><rect x="396" y="246" width="108" height="234" fill="#ffd98a"/>`;
    s+=`<path d="M390 240 L360 470 L390 480Z" fill="#a8703d"/>`;
    s+=`<rect x="370" y="478" width="160" height="14" fill="#cfc8ba"/></g>`;
    // person on path, walking out, back view
    s+=`<path d="M450 495 Q 470 540 560 560 T 600 585" stroke="#fff" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round" fill="none"/>`;
    s+=L.person(650,592,1.05,{shirt:'#d6453d',pants:'#34425f',hair:'#5e3b24',style:'short',skin:C.skin[1],armL:[110,70,100,56],armR:[70,70,80,58]});
    s+=`<rect x="615" y="395" width="70" height="84" rx="20" fill="#2a5ca8" opacity="0"/>`;
    return wrap(s,{bg:L.bgSky()+L.cloud(150,90,1)+L.cloud(780,110,.9)});
  })();
  // 4: person walking away from office exit
  const p4 = (() => {
    let s=`<path d="M0 480 H900 V600 H0Z" fill="#b9bec6"/><path d="M0 480 H900" stroke="#9aa3ad" stroke-width="8"/>`;
    // office building
    s+=`<g filter="url(#soft)"><rect x="180" y="40" width="540" height="440" fill="#9fb2c9"/>`;
    for(let r=0;r<2;r++) for(let c=0;c<5;c++) s+=`<rect x="${210+c*100}" y="${70+r*95}" width="75" height="70" rx="4" fill="#d6ecff"/><path d="M${210+c*100} ${70+r*95} l30 70 M${230+c*100} ${70+r*95} l30 70" stroke="#fff" stroke-width="4" opacity=".5"/>`;
    s+=`<rect x="180" y="250" width="540" height="14" fill="#6f8099"/>`;
    // glass double door, open
    s+=`<rect x="340" y="300" width="220" height="180" fill="#3a4a60"/><rect x="350" y="310" width="100" height="170" fill="#bfe6ff" opacity=".9"/><path d="M450 310 L520 322 V480 H450Z" fill="#d6f0ff"/><path d="M450 310 V480" stroke="#fff" stroke-width="6"/><rect x="440" y="392" width="6" height="40" rx="3" fill="#6f8099"/><rect x="500" y="392" width="6" height="40" rx="3" fill="#6f8099"/>`;
    s+=`<rect x="326" y="290" width="248" height="14" fill="#6f8099"/></g>`;
    // person walking away with briefcase
    s+=L.person(660,592,1.05,{shirt:'#2a3a5c',pants:'#1f2b44',hair:'#1d1d22',style:'short',skin:C.skin[2],armL:[110,70,100,56],armR:[85,70,90,58]});
    s+=`<g transform="translate(710 592) scale(1.05)"><rect x="-34" y="-86" width="70" height="52" rx="8" fill="#7a4b2a"/><rect x="-12" y="-100" width="26" height="16" rx="6" fill="none" stroke="#5e3b24" stroke-width="6"/></g>`;
    s+=`<path d="M450 495 Q 470 540 560 560" stroke="#fff" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round" fill="none" opacity="0"/>`;
    return wrap(s,{bg:L.bgPlain('#cfe6f5','#eef7fc')});
  })();
  return [p1,p2,p3,p4];
};
