const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  const arcs = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${C.goldD}" stroke-width="8" fill="none" stroke-linecap="round"><path d="M-50 -20 Q-70 0 -50 20"/><path d="M-75 -40 Q-110 0 -75 40"/></g>`;
  // 1: person waving goodbye at a doorway
  const p1 = (() => {
    let s = L.rect(0,0,900,600,'#e8c9a0');
    for(let y=20;y<600;y+=44) s+=L.rect(0,y,900,3,'#00000014');
    s += `<rect x="190" y="0" width="520" height="600" fill="#a8703d"/>`;
    s += `<rect x="215" y="25" width="470" height="575" fill="url(#gRoom)"/>`;
    s += `<rect x="215" y="25" width="470" height="575" fill="#3a2214" opacity=".28"/>`;
    s += L.rect(215,500,470,100,'#c58b52')+L.rect(215,494,470,8,'#00000022');
    // open door leaf
    s += `<g filter="url(#shadow)"><path d="M215 25 L110 75 V600 L215 600Z" fill="${C.redD}"/></g><path d="M215 60 L128 100 V560 L215 560Z" fill="#fff" opacity=".12"/><circle cx="196" cy="340" r="9" fill="${C.gold}"/>`;
    // step & mat
    s += `<rect x="150" y="560" width="600" height="40" fill="#b9b2a5"/><rect x="330" y="568" width="240" height="26" rx="8" fill="${C.green}"/>`;
    s += L.person(450,570,1.45,{robe:false,shirt:C.teal,pants:'#3a4a6a',skin:C.skin[1],hair:'#3b2a20',style:'short',armR:[-55,70,-105,64],shadow:false});
    s += `<g transform="translate(0 0)">${arcs(690,230,1.0).replace('translate(690 230)','translate(745 205)')}</g>`;
    return L.wrap(s,{bg:''});
  })();
  // 2: person waving goodbye from departing vehicle
  const p2 = (() => {
    let s = L.sun(780,100,45)+L.cloud(180,100,1.1)+L.hills(430,'#74c267','#4fa456');
    s += L.rect(0,470,900,130,'#6b7280')+L.rect(0,462,900,12,'#a3a9b2');
    s += [0,1,2,3,4,5].map(i=>L.rect(40+i*160,535,90,10,'#fff4dc')).join('');
    // dust & speed lines
    s += `<g fill="#f3e6cc" opacity=".85"><circle cx="150" cy="500" r="40"/><circle cx="100" cy="480" r="30"/><circle cx="190" cy="460" r="30"/><circle cx="60" cy="510" r="26"/></g>`;
    s += `<g stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M40 330 H150"/><path d="M20 390 H120"/><path d="M60 280 H140"/></g>`;
    // car (facing right)
    s += H.wave(1,0,1,0,'none');
    s += L.shadowEllipse(470,540,300,16,.3);
    s += `<g filter="url(#shadow)">`;
    s += `<path d="M230 220 Q 245 160 300 160 H540 Q 590 160 625 270 L700 285 Q 770 295 780 340 V470 H170 V350 Q 170 290 230 270Z" fill="${C.red}"/>`;
    s += `</g>`;
    // window
    s += `<path d="M262 225 Q 270 178 305 178 H530 Q 568 178 596 268 H262Z" fill="#cfe9f7"/><rect x="408" y="178" width="14" height="92" fill="${C.redD}"/>`;
    // passenger in rear window (viewer-left window)
    s += `<clipPath id="pic21-win"><path d="M262 225 Q 270 178 305 178 H408 V268 H262Z"/></clipPath><g clip-path="url(#pic21-win)"><path d="M290 290 Q 295 262 335 260 Q 375 262 380 290Z" fill="${C.blue}"/>${L.head(335,228,36,{skin:C.skin[2],hair:'#2b2118',style:'short'})}</g>`;
    s += `<path d="M170 400 H780" stroke="${C.redD}" stroke-width="5" opacity=".5"/><rect x="730" y="345" width="50" height="26" rx="8" fill="${C.yellow}"/><rect x="170" y="350" width="40" height="22" rx="8" fill="#e8505b" opacity=".0"/>`;
    // waving arm out of window
    s += L.arm(372,268,-25,60,-95,62,C.blue,26,C.skin[2]);
    s += `<g fill="#2a2a30"><circle cx="290" cy="470" r="62"/><circle cx="650" cy="470" r="62"/></g><g fill="#cfd5dc"><circle cx="290" cy="470" r="34"/><circle cx="650" cy="470" r="34"/></g><g fill="#8d93a0"><circle cx="290" cy="470" r="12"/><circle cx="650" cy="470" r="12"/></g>`;
    return L.wrap(s,{});
  })();
  // 3: bull standing in a field (side view, facing left)
  const p3 = (() => {
    let s = L.cloud(150,110,1.1)+L.cloud(740,90,0.9)+L.hills(400,'#8fd16f','#74c267');
    s += L.rect(0,440,900,160,'url(#gGrass)');
    // fence
    s += `<g fill="#c58b52"><rect x="0" y="405" width="900" height="14"/><rect x="0" y="440" width="900" height="14"/>${[60,260,460,660,860].map(x=>`<rect x="${x}" y="385" width="18" height="90" rx="4"/>`).join('')}</g>`;
    s += L.shadowEllipse(470,530,270,18,.3);
    const body='#6b3f27', dark='#4a2a18';
    // legs
    s += `<g fill="${dark}"><rect x="300" y="400" width="48" height="125" rx="16"/><rect x="580" y="400" width="48" height="125" rx="16"/></g>`;
    s += `<g fill="${body}"><rect x="360" y="400" width="48" height="128" rx="16"/><rect x="520" y="400" width="48" height="128" rx="16"/></g><g fill="#2a1a10"><rect x="360" y="515" width="48" height="14" rx="6"/><rect x="520" y="515" width="48" height="14" rx="6"/><rect x="300" y="512" width="48" height="14" rx="6"/><rect x="580" y="512" width="48" height="14" rx="6"/></g>`;
    // tail
    s += `<path d="M695 300 Q 745 330 735 420" stroke="${dark}" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="735" cy="432" rx="14" ry="26" fill="#2a1a10"/>`;
    // body
    s += `<g filter="url(#shadow)"><ellipse cx="500" cy="330" rx="215" ry="105" fill="${body}"/><circle cx="370" cy="285" r="95" fill="${body}"/><path d="M330 270 Q 230 300 215 350 L255 420 Q 340 400 400 350Z" fill="${body}"/></g>`;
    s += `<ellipse cx="520" cy="400" rx="150" ry="36" fill="#8a5a3b" opacity=".6"/>`;
    // head
    s += `<g transform="translate(205 372) rotate(12) scale(1.2)"><ellipse cx="0" cy="0" rx="82" ry="58" fill="#7a4a2e"/><ellipse cx="-50" cy="22" rx="42" ry="34" fill="#e0b38c"/><ellipse cx="-62" cy="20" rx="8" ry="10" fill="#4a2a18"/><circle cx="-18" cy="-18" r="9" fill="#1d1d22"/><circle cx="-15" cy="-21" r="3" fill="#fff"/><ellipse cx="38" cy="-40" rx="32" ry="16" fill="${dark}" transform="rotate(-20 38 -40)"/><path d="M-4 -46 Q -20 -120 -100 -112" stroke="#f3e6cc" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-4 -46 Q -20 -120 -100 -112" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5" transform="translate(-4 -3)"/></g>`;
    // nose ring
    s += `<circle cx="146" cy="414" r="12" fill="none" stroke="#c0c6cc" stroke-width="5" opacity="0"/>`;
    return L.wrap(s,{});
  })();
  // 4: close-up of a bull with horns
  const p4 = (() => {
    let s = '';
    const ho = (side) => { const k=side; const P=[[450+k*100,150],[450+k*240,130],[450+k*360,170],[450+k*350,50]]; const t=H.taper(P,56,10,{pw:0.9}); return `<path d="${t.d}" fill="#f3e6cc" stroke="#d9c9a4" stroke-width="3"/>`; };
    s += `<g filter="url(#shadow)">` + ho(-1)+ho(1) + `</g>`;
    // ears
    s += `<g fill="#6b3f27"><ellipse cx="238" cy="215" rx="75" ry="38" transform="rotate(-25 238 215)"/><ellipse cx="662" cy="215" rx="75" ry="38" transform="rotate(25 662 215)"/></g><g fill="#d9a07a"><ellipse cx="246" cy="217" rx="48" ry="20" transform="rotate(-25 246 217)"/><ellipse cx="654" cy="217" rx="48" ry="20" transform="rotate(25 654 217)"/></g>`;
    // head
    s += `<g filter="url(#shadow)"><path d="M450 70 C 600 70 650 190 625 310 C 605 420 560 520 450 545 C 340 520 295 420 275 310 C 250 190 300 70 450 70Z" fill="#7a4a2e"/></g>`;
    s += `<path d="M450 70 C 520 70 575 100 600 150 C 530 120 370 120 300 150 C 325 100 380 70 450 70Z" fill="#4a2a18"/>`;
    s += `<path d="M450 120 C 480 120 500 200 490 330 L450 430 L410 330 C 400 200 420 120 450 120Z" fill="#fff" opacity=".9"/>`;
    // curls
    s += [-50,0,50].map(x=>`<circle cx="${450+x}" cy="${100+(x?14:0)}" r="34" fill="#4a2a18"/>`).join('');
    // muzzle
    s += `<ellipse cx="450" cy="460" rx="128" ry="95" fill="#e0b38c"/><ellipse cx="450" cy="470" rx="100" ry="70" fill="#efc8a4"/>`;
    s += `<ellipse cx="400" cy="455" rx="22" ry="30" fill="#5e3b24" transform="rotate(15 400 455)"/><ellipse cx="500" cy="455" rx="22" ry="30" fill="#5e3b24" transform="rotate(-15 500 455)"/>`;
    s += `<path d="M450 495 V520 M410 530 Q430 545 450 520 Q470 545 490 530" stroke="#8a5a3b" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    // eyes
    s += `<circle cx="365" cy="270" r="22" fill="#1d1d22"/><circle cx="535" cy="270" r="22" fill="#1d1d22"/><circle cx="358" cy="262" r="7" fill="#fff"/><circle cx="528" cy="262" r="7" fill="#fff"/>`;
    s += `<path d="M335 238 Q365 222 395 240 M505 240 Q535 222 565 238" stroke="#4a2a18" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    return L.wrap(s,{bg:L.bgSpot('#ffe9b0','#e8a95a')});
  })();
  return [p1,p2,p3,p4];
};
