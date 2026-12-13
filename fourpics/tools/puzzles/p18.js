const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  // 1: wooden sailing ship
  const p1 = (() => {
    let s = L.sun(780,110,50)+L.cloud(150,100,1.1)+L.cloud(520,70,0.8);
    s += `<rect x="0" y="400" width="900" height="200" fill="url(#gWater)"/>`;
    s += H.wave(410,6,120,1,'#6cc3ee','opacity=".6"');
    // masts
    s += `<rect x="323" y="90" width="14" height="250" rx="5" fill="${C.brownD}"/><rect x="573" y="70" width="14" height="270" rx="5" fill="${C.brownD}"/>`;
    s += `<rect x="225" y="98" width="210" height="10" rx="5" fill="${C.brownD}"/><rect x="475" y="80" width="210" height="10" rx="5" fill="${C.brownD}"/>`;
    s += `<path d="M580 72 L660 58 L580 44Z" fill="${C.red}"/>`;
    // sails
    const sail=(x,y,w,h)=>`<g filter="url(#soft)"><path d="M${x} ${y} L${x+w} ${y} L${x+w-8} ${y+h} Q ${x+w/2} ${y+h+30} ${x+8} ${y+h}Z" fill="#fff4dc"/><path d="M${x+w*0.5} ${y} V${y+h+14}" stroke="#e2d6bb" stroke-width="4"/><rect x="${x+8}" y="${y+h*0.42}" width="${w-16}" height="16" fill="${C.red}" opacity=".85"/></g>`;
    s += sail(230,108,200,170) + sail(480,90,200,190);
    // jib
    s += `<path d="M700 330 L790 295 L610 100Z" fill="#fff4dc" opacity="0"/>`;
    s += `<path d="M690 325 L610 98 L610 325Z" fill="#fbe9c0" filter="url(#soft)" opacity=".0"/>`;
    // hull
    s += `<g filter="url(#shadow)"><path d="M150 330 L740 330 L800 300 Q 770 420 640 470 L290 470 Q 190 430 150 330Z" fill="url(#gWood)"/></g>`;
    s += `<path d="M168 372 Q 220 420 300 430 L650 430 Q 740 395 774 345 L762 340 Q 720 390 640 405 L300 405 Q 230 395 180 355Z" fill="#8a5a3b" opacity=".6"/>`;
    s += `<rect x="150" y="322" width="600" height="16" rx="6" fill="${C.brownD}"/>`;
    s += [0,1,2,3,4].map(i=>`<circle cx="${300+i*90}" cy="375" r="12" fill="#3a2214"/><circle cx="${300+i*90}" cy="375" r="6" fill="#6e4524"/>`).join('');
    s += `<path d="M800 300 L850 270" stroke="${C.brownD}" stroke-width="12" stroke-linecap="round"/>`;
    s += H.wave(455,9,110,0,'#2f8fd0','opacity=".92"')+H.wave(500,10,150,2,'url(#gWater)','');
    return L.wrap(s,{});
  })();
  // 2: very large fish in the sea
  const p2 = (() => {
    let s = `<rect width="900" height="600" fill="#2b86c4"/>`+`<rect width="900" height="600" fill="url(#gWater)" opacity=".7"/>`;
    s += L.rays(450,-80,10,900,'#d9f3ff',.12);
    s += `<path d="M0 560 Q200 520 450 560 T900 550 V600 H0Z" fill="#d9b877"/>`;
    s += `<g fill="#5aa86a"><path d="M60 570 q-30 -80 0 -150 q10 80 30 150Z"/><path d="M850 570 q30 -80 -4 -150 q-12 80 -34 150Z"/></g>`;
    // fish body (faces left)
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M690 300 C750 250 790 200 850 160 C826 250 826 350 850 440 C790 400 750 350 690 300Z" fill="#3a76ad"/>`;
    s += `<path d="M300 160 Q 400 50 540 170Z" fill="#3a76ad"/><path d="M400 440 Q 450 530 540 430Z" fill="#3a76ad"/>`;
    s += `<path d="M90 300 C120 160 300 105 500 160 C620 195 690 250 730 300 C690 350 620 410 500 440 C300 495 120 440 90 300Z" fill="#4f8fc4"/>`;
    s += `</g>`;
    s += `<path d="M110 330 C150 440 300 490 500 440 C620 410 690 350 730 300 C640 360 500 400 350 395 C240 390 150 370 110 330Z" fill="#cfe6f3"/>`;
    s += `<path d="M150 200 C250 130 420 120 520 165 C400 150 260 170 150 200Z" fill="#fff" opacity=".18"/>`;
    // mouth + gill + eye
    s += `<path d="M92 310 Q 150 345 250 340" stroke="#1d3d63" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M340 215 Q 310 300 340 380 M375 220 Q 345 300 375 375" stroke="#2f6aa0" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`;
    s += `<circle cx="205" cy="255" r="38" fill="#fff"/><circle cx="198" cy="258" r="21" fill="#1d1d22"/><circle cx="191" cy="250" r="7" fill="#fff"/>`;
    // scale arcs
    s += [[460,240],[520,270],[460,300],[520,330],[580,300],[580,250],[460,360]].map(p=>`<path d="M${p[0]} ${p[1]} q 22 20 0 40" stroke="#2f6aa0" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>`).join('');
    // bubbles
    s += [[60,250,18],[40,190,12],[85,140,22],[30,90,10]].map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#fff" opacity=".35"/>`).join('');
    // small fish
    const sf=(x,y,c)=>`<g transform="translate(${x} ${y})"><ellipse rx="26" ry="14" fill="${c}"/><path d="M24 0 l22 -14 v28Z" fill="${c}"/><circle cx="-14" cy="-3" r="3" fill="#1d1d22"/></g>`;
    s += sf(160,520,C.orange)+sf(790,100,C.yellow)+sf(700,520,C.orange);
    return L.wrap(s,{bg:''});
  })();
  // 3: stormy ocean, dark clouds
  const p3 = (() => {
    let s = `<defs><linearGradient id="pic18-storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1f3a"/><stop offset="1" stop-color="#58688a"/></linearGradient><linearGradient id="pic18-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5f8a"/><stop offset="1" stop-color="#0f2742"/></linearGradient></defs>`;
    s += L.rect(0,0,900,600,'url(#pic18-storm)');
    s += [[120,110,1.9],[420,80,2.2],[740,120,2.0],[260,210,1.7],[600,230,1.8]].map(c=>L.cloud(c[0],c[1],c[2],'#2a3150',.96)).join('');
    s += [[40,40,1.6],[330,160,1.4],[860,40,1.6],[520,180,1.3]].map(c=>L.cloud(c[0],c[1],c[2],'#3c4568',.9)).join('');
    // sea layers (two-harmonic waves)
    const wv=(y,a1,w1,p1,a2,w2,p2)=>x=>y+Math.sin(x/w1*Math.PI*2+p1)*a1+Math.sin(x/w2*Math.PI*2+p2)*a2;
    const layers=[[wv(370,22,260,0.5,10,110,1),'#2f6a96'],[wv(430,30,230,2.1,12,95,0.3),'#235a86'],[wv(505,38,200,4,14,80,2),'#15405f']];
    s += `<rect x="0" y="330" width="900" height="270" fill="url(#pic18-sea)"/>`;
    // lightning (strikes the sea)
    for(const [fn,col] of layers){ let d='M-10 610'; for(let x=-10;x<=910;x+=10) d+=' L'+x+' '+H.f(fn(x)); s+=`<path d="${d} L910 610Z" fill="${col}"/>`; let e=''; for(let x=-10;x<=910;x+=10) e+=(x>-10?' L':'M')+x+' '+H.f(fn(x)); s+=`<path d="${e}" fill="none" stroke="#e8f4ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`; }
    s += `<polygon points="490,150 400,300 450,300 395,430 520,270 468,270 540,150" fill="#fff6a8" filter="url(#soft)"/>`;
    const r=H.rng(9);
    // rain
    for(let i=0;i<70;i++){ const x=r()*980-40, y=r()*560; s+=`<path d="M${H.f(x)} ${H.f(y)} l-18 44" stroke="#cfe4ff" stroke-width="3" stroke-linecap="round" opacity=".45"/>`; }
    return L.wrap(s,{bg:''});
  })();
  // 4: ancient walled Near Eastern city
  const p4 = (() => {
    let s = L.sun(190,170,70);
    const mud='#d9b074', mudD='#b98a50', mudL='#ecc98e';
    s += `<path d="M0 470 Q 300 430 600 465 T 900 450 V600 H0Z" fill="#e6c78a"/>`;
    // houses behind
    for(const [x,w,h] of [[180,90,90],[690,100,110],[260,70,70],[600,80,80]]) s+=`<rect x="${x}" y="${330-h+90}" width="${w}" height="${h+20}" fill="${mudL}"/><rect x="${x+w/2-9}" y="${330-h+130}" width="18" height="28" rx="9" fill="#3a2214" opacity=".7"/>`;
    // ziggurat
    s += `<g filter="url(#soft)"><rect x="300" y="300" width="300" height="70" fill="${mud}"/><rect x="340" y="240" width="220" height="64" fill="${mudL}"/><rect x="380" y="184" width="140" height="60" fill="${mud}"/><rect x="415" y="134" width="70" height="54" fill="${mudL}"/><rect x="430" y="100" width="40" height="38" fill="${C.blue}"/><rect x="424" y="96" width="52" height="10" fill="${C.gold}"/></g>`;
    s += `<path d="M450 300 L370 370 H530Z M450 300 V370" fill="none"/>`;
    s += `<path d="M440 370 L440 300 M460 370 L460 300" stroke="${mudD}" stroke-width="10" opacity=".6"/>`;
    // palms
    s += L.palm(40,530,0.9)+L.palm(868,532,0.95);
    // city wall
    s += `<g filter="url(#shadow)"><rect x="140" y="370" width="620" height="170" fill="${mud}"/>`+H.merlons(140,760,370,36,22,30,mud)+`</g>`;
    for(const x of [100,690]) s+=`<g filter="url(#shadow)"><rect x="${x}" y="320" width="110" height="220" fill="${mudL}"/>`+H.merlons(x-6,x+116,320,28,12,28,mudL)+`</g><path d="M${x+40} 390 V370 Q${x+55} 350 ${x+70} 370 V390Z" fill="#3a2214" opacity=".8"/>`;
    s += `<g filter="url(#shadow)"><rect x="350" y="340" width="200" height="200" fill="${mudL}"/>`+H.merlons(344,556,340,34,14,30,mudL)+`</g>`;
    s += `<path d="M395 540 V450 Q395 405 450 405 Q505 405 505 450 V540Z" fill="#3a2214"/><path d="M395 540 V450 Q395 405 450 405 Q505 405 505 450 V540" fill="none" stroke="${mudD}" stroke-width="12"/>`;
    s += [[200,460],[280,500],[620,470],[700,505]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="60" height="6" rx="3" fill="${mudD}" opacity=".5"/>`).join('');
    s += `<rect x="0" y="538" width="900" height="62" fill="#e0bb78"/>`;
    return L.wrap(s,{bg:L.bgDawn()});
  })();
  return [p1,p2,p3,p4];
};
