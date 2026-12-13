module.exports = (L) => {
  const {C, wrap, rect} = L;
  // front-facing lion head. mane colors adjustable
  const lionHead=(cx,cy,r,m1='#a8561f',m2='#d27a2c',face='#f2c47a')=>{
    let s=`<g transform="translate(${cx} ${cy}) scale(${r/100})">`;
    for(let i=0;i<14;i++){ const a=i*360/14; s+=`<path d="M0 -150 Q 40 -120 34 -78 L-34 -78 Q -40 -120 0 -150Z" fill="${m1}" transform="rotate(${a})" /><path d="M0 -150 Q 40 -120 34 -78 L-34 -78 Q -40 -120 0 -150Z" fill="${m1}" transform="rotate(${a})"/>`; }
    s+=`<circle r="128" fill="${m1}"/>`;
    for(let i=0;i<14;i++){ const a=i*360/14+13; s+=`<path d="M0 -128 Q 32 -104 26 -70 L-26 -70 Q -32 -104 0 -128Z" fill="${m2}" transform="rotate(${a})"/>`; }
    s+=`<circle r="104" fill="${m2}"/>`;
    // ears
    s+=`<circle cx="-70" cy="-78" r="26" fill="${face}"/><circle cx="70" cy="-78" r="26" fill="${face}"/><circle cx="-70" cy="-78" r="13" fill="#e8956a"/><circle cx="70" cy="-78" r="13" fill="#e8956a"/>`;
    s+=`<ellipse cx="0" cy="6" rx="78" ry="86" fill="${face}"/>`;
    s+=`<ellipse cx="-26" cy="42" rx="34" ry="28" fill="#fbe3b2"/><ellipse cx="26" cy="42" rx="34" ry="28" fill="#fbe3b2"/>`;
    s+=`<path d="M-18 14 H18 L0 36Z" fill="#5e3b24" stroke="#5e3b24" stroke-width="6" stroke-linejoin="round"/>`;
    s+=`<path d="M0 36 V50 M0 50 Q -12 64 -28 56 M0 50 Q 12 64 28 56" stroke="#5e3b24" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s+=`<circle cx="-34" cy="-10" r="9" fill="#2b2118"/><circle cx="34" cy="-10" r="9" fill="#2b2118"/><circle cx="-31" cy="-13" r="3" fill="#fff"/><circle cx="37" cy="-13" r="3" fill="#fff"/>`;
    s+=`<path d="M-50 -30 Q -34 -42 -18 -30 M50 -30 Q 34 -42 18 -30" stroke="#a8561f" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    return s+`</g>`;
  };
  // 1: lion with full mane
  const p1 = (() => {
    let s=`<ellipse cx="450" cy="300" rx="400" ry="290" fill="url(#gGlow)" opacity=".55"/>`;
    s+=`<g filter="url(#shadow)">${lionHead(450,300,184)}</g>`;
    return wrap(s,{bg:L.bgPlain('#f9c97a','#e98c3a')});
  })();
  // 2: rocky den with lions
  const lion=(x,y,s,flip=false,body='#d9a35a')=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><path d="M-95 -10 Q -130 -40 -110 -80" stroke="${body}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="-110" cy="-82" r="12" fill="#a8561f"/><ellipse cx="0" cy="-34" rx="100" ry="44" fill="${body}"/><rect x="-70" y="-30" width="30" height="34" rx="14" fill="${body}"/><rect x="30" y="-30" width="30" height="34" rx="14" fill="${body}"/><ellipse cx="-56" cy="2" rx="24" ry="9" fill="#c98f45"/><ellipse cx="46" cy="2" rx="24" ry="9" fill="#c98f45"/><g transform="translate(80 -60)">${lionHead(0,0,52,'#8e4519','#b86a28','#f2c47a')}</g></g>`;
  const p2 = (() => {
    let s='';
    // rock mass
    s+=`<path d="M-20 600 V300 Q -20 90 200 70 Q 450 10 700 70 Q 920 100 920 300 V600Z" fill="#8d867a"/>`;
    s+=`<path d="M-20 600 V420 Q 40 300 120 340 Q 90 450 120 600Z M920 600 V420 Q 860 300 780 340 Q 810 450 780 600Z" fill="#6f695f"/>`;
    s+=`<path d="M120 120 Q 220 60 340 90 Q 300 150 200 160Z M560 90 Q 680 60 780 130 Q 700 160 600 150Z" fill="#a39c8e"/>`;
    // cave opening
    s+=`<path d="M130 600 V330 Q 130 130 450 130 Q 770 130 770 330 V600Z" fill="#2a1d14"/>`;
    s+=`<path d="M130 600 V330 Q 130 130 450 130 Q 770 130 770 330 V600Z" fill="none" stroke="#5a5348" stroke-width="14"/>`;
    s+=`<ellipse cx="450" cy="420" rx="300" ry="190" fill="#4a3322"/>`;
    // floor
    s+=`<path d="M130 600 V470 Q 450 430 770 470 V600Z" fill="#6b4a30"/>`;
    // lions inside
    s+=lion(300,395,.72,true,'#b9803f')+lion(270,545,1.3,false)+lion(650,520,1.2,true,'#c9904a');
    // glowing eyes in the dark
    s+=`<g fill="#ffe27a"><ellipse cx="220" cy="270" rx="9" ry="6"/><ellipse cx="250" cy="270" rx="9" ry="6"/><ellipse cx="660" cy="250" rx="9" ry="6"/><ellipse cx="690" cy="250" rx="9" ry="6"/></g>`;
    // boulders in front
    s+=`<ellipse cx="90" cy="560" rx="110" ry="60" fill="#a39c8e"/><ellipse cx="830" cy="570" rx="120" ry="60" fill="#a39c8e"/>`;
    return wrap(s,{bg:L.bgPlain('#e8b97a','#f6d9a8')});
  })();
  // 3: man kneeling in prayer beside open window
  const p3 = (() => {
    let s=L.bgRoom('url(#gRoom)','#8a5a3b');
    // window on the left with open shutters, night sky + moon
    s+=`<path d="M70 500 V200 Q 70 70 210 70 Q 350 70 350 200 V500Z" fill="#1c2a5c" />`;
    s+=`<path d="M70 500 V200 Q 70 70 210 70 Q 350 70 350 200 V500Z" fill="url(#gNight)"/>`;
    s+=`<circle cx="250" cy="190" r="34" fill="#fff6d0"/><circle cx="264" cy="180" r="30" fill="#1f2d64"/>`;
    s+=`<g fill="#fff"><circle cx="140" cy="150" r="4"/><circle cx="190" cy="250" r="3"/><circle cx="300" cy="300" r="3"/><circle cx="130" cy="320" r="4"/></g>`;
    s+=`<path d="M70 420 L110 370 L150 400 L200 340 L240 390 L290 350 L350 410 V500 H70Z" fill="#0b1633"/>`;
    s+=`<path d="M70 500 V200 Q 70 70 210 70 Q 350 70 350 200 V500Z" fill="none" stroke="#c58b52" stroke-width="22"/>`;
    s+=`<path d="M210 70 V500 M70 280 H350" stroke="#c58b52" stroke-width="0"/>`;
    // open shutters
    s+=`<path d="M70 120 L10 150 V470 L70 500Z" fill="#a8703d"/><path d="M350 120 L410 150 V470 L350 500Z" fill="#a8703d"/>`;
    s+=`<path d="M40 180 V440 M385 180 V440" stroke="#7a4b2a" stroke-width="6"/>`;
    // sill
    s+=`<rect x="40" y="498" width="340" height="24" rx="6" fill="#d9a066"/>`;
    // kneeling man (profile, facing left)
    const robe='#3d7fd6', skin=C.skin[1];
    s+=L.shadowEllipse(580,512,180,16,.25);
    s+=`<g filter="url(#soft)">`;
    // lower leg on floor
    s+=`<path d="M520 490 L660 492" stroke="#2a4f8f" stroke-width="52" stroke-linecap="round"/><ellipse cx="682" cy="492" rx="14" ry="22" fill="${skin}"/>`;
    // thigh
    s+=`<path d="M545 470 L585 330" stroke="#2a4f8f" stroke-width="64" stroke-linecap="round"/>`;
    // torso
    s+=`<path d="M545 345 Q 535 250 515 190 L605 205 Q 640 270 640 345Z" fill="${robe}"/>`;
    s+=`<path d="M520 190 Q 560 170 600 205" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".5"/>`;
    // neck+head
    s+=`<rect x="505" y="150" width="30" height="50" rx="10" fill="${skin}" transform="rotate(-8 520 175)"/>`;
    s+=`<circle cx="500" cy="125" r="54" fill="${skin}"/>`;
    s+=`<path d="M450 125 Q 450 62 508 66 Q 556 70 556 118 Q 520 90 462 108Z" fill="#3b2a20"/>`;
    s+=`<path d="M540 120 Q 552 150 530 168 Q 500 178 480 160 Q 520 160 540 120Z" fill="#3b2a20"/>`;
    s+=`<circle cx="481" cy="122" r="5" fill="#2b2118"/><path d="M448 128 q-12 10 0 18" stroke="${skin}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M470 150 q10 6 20 0" stroke="#7a3b2a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    // arms to clasped hands in front of chest
    s+=`<path d="M560 215 L520 285 L440 270" stroke="#2a5ca8" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    s+=`<circle cx="428" cy="266" r="26" fill="${skin}"/><circle cx="416" cy="258" r="18" fill="${skin}"/>`;
    s+=`</g>`;
    return wrap(s,{bg:''});
  })();
  // 4: royal decree scroll with seal
  const p4 = (() => {
    let s='';
    s+=L.rays(450,300,20,800,'#ffffff',.06);
    s+=L.shadowEllipse(450,560,330,20,.35);
    s+=`<g filter="url(#shadow)">`;
    // top roll
    s+=`<rect x="120" y="60" width="660" height="70" rx="35" fill="#e8c88a"/><rect x="120" y="60" width="660" height="26" rx="13" fill="#f6e2b4"/>`;
    s+=`<circle cx="115" cy="95" r="30" fill="#c58b52"/><circle cx="785" cy="95" r="30" fill="#c58b52"/><circle cx="115" cy="95" r="14" fill="#8a5a3b"/><circle cx="785" cy="95" r="14" fill="#8a5a3b"/>`;
    // paper
    s+=`<rect x="160" y="110" width="580" height="380" fill="#f9ecc8"/>`;
    // bottom roll
    s+=`<rect x="120" y="470" width="660" height="70" rx="35" fill="#e8c88a"/><rect x="120" y="470" width="660" height="26" rx="13" fill="#f6e2b4"/>`;
    s+=`<circle cx="115" cy="505" r="30" fill="#c58b52"/><circle cx="785" cy="505" r="30" fill="#c58b52"/><circle cx="115" cy="505" r="14" fill="#8a5a3b"/><circle cx="785" cy="505" r="14" fill="#8a5a3b"/>`;
    s+=`</g>`;
    // gold border + squiggle lines (no readable text)
    s+=`<rect x="190" y="140" width="520" height="320" fill="none" stroke="#c98a14" stroke-width="6"/><rect x="202" y="152" width="496" height="296" fill="none" stroke="#c98a14" stroke-width="2"/>`;
    s+=`<g stroke="#8a6a3b" stroke-width="9" stroke-linecap="round" opacity=".75"><path d="M250 190 H650"/><path d="M250 225 H620"/><path d="M250 260 H650"/><path d="M250 295 H570"/><path d="M250 330 H400"/><path d="M500 330 H650"/></g>`;
    s+=`<g fill="#c98a14"><path d="M450 160 l-26 -16 l10 22 l16 -6 l16 6 l10 -22Z" opacity="0"/></g>`;
    // ribbons + seal
    s+=`<path d="M410 400 L360 550 L395 538 L420 570 L460 420Z" fill="#a82f2a"/><path d="M490 400 L540 550 L505 538 L480 570 L440 420Z" fill="#d6453d"/>`;
    s+=`<g filter="url(#soft)"><circle cx="450" cy="390" r="76" fill="#b3261e"/><circle cx="450" cy="390" r="76" fill="none" stroke="#8d1c16" stroke-width="8"/><circle cx="450" cy="390" r="56" fill="none" stroke="#e0615a" stroke-width="5"/>`;
    s+=`<path d="M410 412 L418 372 L434 392 L450 360 L466 392 L482 372 L490 412Z" fill="#f2b632" stroke="#e0615a" stroke-width="2"/><rect x="410" y="414" width="80" height="10" rx="4" fill="#f2b632"/></g>`;
    return wrap(s,{bg:L.bgSpot('#8e5bd0','#3b1f72')});
  })();
  return [p1,p2,p3,p4];
};
