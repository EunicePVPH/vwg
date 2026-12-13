const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  // 1: THANK YOU card
  const p1 = (() => {
    let s = '';
    s += L.shadowEllipse(450,520,320,22,.22);
    s += `<g filter="url(#shadow)"><rect x="150" y="90" width="600" height="420" rx="30" fill="#fffdf6"/></g>`;
    s += `<rect x="172" y="112" width="556" height="376" rx="20" fill="none" stroke="${C.pink}" stroke-width="8" stroke-dasharray="4 16" stroke-linecap="round"/>`;
    s += L.text('THANK',450,290,126,C.blueD) + L.text('YOU',450,420,126,C.red);
    s += H.heart(215,155,0.6,C.pink,-15)+H.heart(690,150,0.7,C.red,12)+H.heart(700,455,0.5,C.pink,10)+H.heart(205,452,0.55,C.red,-10);
    // flowers
    const fl=(x,y,c)=>`<g transform="translate(${x} ${y})">`+[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-24" rx="14" ry="22" fill="${c}" transform="rotate(${a})"/>`).join('')+`<circle r="14" fill="${C.yellow}"/></g>`;
    s += `<path d="M105 570 Q100 470 140 380" stroke="${C.greenD}" stroke-width="10" fill="none" stroke-linecap="round"/>`+fl(140,380,C.orange)+fl(80,500,C.pink)+`<path d="M800 570 Q806 470 770 380" stroke="${C.greenD}" stroke-width="10" fill="none" stroke-linecap="round"/>`+fl(770,380,C.pink)+fl(830,500,C.orange);
    return L.wrap(s,{bg:L.bgPlain('#ffe9d6','#ffc9a8')});
  })();
  // 2: gratitude, hand over heart
  const p2 = (() => {
    let s = L.sun(760,110,48)+L.cloud(150,110,1.0)+L.hills(470);
    s += L.person(450,578,1.55,{robe:false,shirt:C.orange,sleeve:'#d8722a',pants:'#3a4a6a',skin:C.skin[1],hair:'#3b2a20',style:'short',eyes:'closed',armR:[100,60,213,44]});
    s += H.heart(210,300,0.9,C.red,-12)+H.heart(700,330,0.7,C.pink,14)+H.heart(250,420,0.5,C.pink,-8)+H.heart(660,200,0.5,C.red,10);
    return L.wrap(s,{});
  })();
  // 3: giving a wrapped present
  const p3 = (() => {
    let s = '';
    // confetti
    const r=H.rng(5); const cc=[C.red,C.yellow,C.teal,C.pink,C.orange,C.blue];
    for(let i=0;i<40;i++) s+=`<rect x="${H.f(r()*900)}" y="${H.f(r()*600)}" width="12" height="20" rx="3" fill="${cc[i%6]}" opacity=".7" transform="rotate(${H.f(r()*180)} ${H.f(r()*900)} ${H.f(r()*600)})"/>`;
    s += L.person(450,588,1.6,{robe:false,shirt:C.green,pants:'#3a4a6a',skin:C.skin[2],hair:'#1d1d22',style:'short',armL:[115,66,70,32],armR:[65,66,110,32]});
    // gift in local coordinates
    s += `<g transform="translate(450 588) scale(1.6)"><g filter="url(#soft)"><rect x="-82" y="-232" width="164" height="112" rx="10" fill="${C.purple}"/><rect x="-82" y="-232" width="164" height="30" rx="8" fill="#9a77d6"/><rect x="-14" y="-232" width="28" height="112" fill="${C.yellow}"/><rect x="-82" y="-186" width="164" height="22" fill="${C.yellow}" opacity="0"/><path d="M0 -232 C-40 -280 -66 -250 -40 -234Z M0 -232 C40 -280 66 -250 40 -234Z" fill="${C.yellow}"/><circle cx="0" cy="-234" r="11" fill="#e0a21e"/></g>`+
      [[-65,-124],[65,-124]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="${C.skin[2]}"/>`).join('')+`</g>`;
    return L.wrap(s,{bg:L.bgPlain('#e4d6ff','#f8d3e6')});
  })();
  // 4: hands giving food donation
  const p4 = (() => {
    let s = L.rect(0,470,900,130,'#d9b877')+L.rect(0,462,900,10,'#00000018');
    s += L.shadowEllipse(450,535,300,20,.25);
    // food on top
    s += `<g transform="translate(335 292) rotate(-22)" filter="url(#soft)"><rect x="-120" y="-34" width="240" height="68" rx="34" fill="#d99a4a"/><rect x="-120" y="-34" width="240" height="30" rx="20" fill="#eab466"/>${[-70,-20,30,80].map(x=>`<path d="M${x} -30 l16 50" stroke="#a8702d" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>`;
    s += `<g filter="url(#soft)"><circle cx="520" cy="326" r="52" fill="${C.red}"/><circle cx="510" cy="314" r="14" fill="#fff" opacity=".3"/><path d="M520 278 q4 -24 20 -28" stroke="${C.brownD}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M538 268 q22 -22 36 -4 q-18 20 -36 4Z" fill="${C.green}"/></g>`;
    s += `<g filter="url(#soft)"><circle cx="620" cy="352" r="46" fill="${C.yellow}"/><circle cx="610" cy="340" r="12" fill="#fff" opacity=".35"/></g>`;
    // can
    s += `<g filter="url(#soft)"><rect x="400" y="262" width="84" height="110" rx="10" fill="${C.blueD}"/><rect x="390" y="290" width="84" height="54" fill="#fff4dc"/><circle cx="442" cy="317" r="14" fill="${C.red}"/><ellipse cx="442" cy="262" rx="42" ry="9" fill="#cfd8e3"/></g>`;
    // crate
    s += `<g filter="url(#shadow)"><rect x="240" y="330" width="420" height="200" rx="14" fill="url(#gWood)"/></g>`;
    s += `<rect x="240" y="330" width="420" height="34" rx="12" fill="#e0aa6f"/>`;
    for(const y of [400,465]) s+=L.rect(250,y,400,6,'#8a5a3b',' opacity=".6"');
    s += `<rect x="240" y="500" width="420" height="30" rx="10" fill="#a8703d"/>`;
    // arms
    s += L.arm(-30,470,-8,170,-18,120,C.blue,72,C.skin[1]);
    s += L.arm(930,450,188,170,198,120,C.red,72,C.skin[3]);
    return L.wrap(s,{bg:L.bgPlain('#d3f0ec','#9fd3cf')});
  })();
  return [p1,p2,p3,p4];
};
