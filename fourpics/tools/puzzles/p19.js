const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  // 1: E on a wooden block, on a play rug
  const p1 = (() => {
    let s = L.rect(0,420,900,180,'#c8503f')+`<g opacity=".5">${[0,1,2,3,4,5].map(i=>L.rect(0,440+i*28,900,10,'#f2b632')).join('')}</g>`+L.rect(0,414,900,10,'#00000022');
    s += `<g transform="translate(120 480) rotate(10)" filter="url(#shadow)"><rect x="-64" y="-64" width="128" height="128" rx="16" fill="#e9c58c"/><rect x="-51" y="-51" width="102" height="102" rx="10" fill="${C.yellow}"/><circle cx="0" cy="0" r="28" fill="${C.orange}"/></g>`;
    s += `<g transform="translate(790 470) rotate(-7)" filter="url(#shadow)"><rect x="-70" y="-70" width="140" height="140" rx="16" fill="#e9c58c"/><rect x="-56" y="-56" width="112" height="112" rx="10" fill="${C.purple}"/><rect x="-26" y="-26" width="52" height="52" rx="8" fill="#fff" opacity=".9"/></g>`;
    s += L.shadowEllipse(450,525,230,20,.3);
    s += L.letterBlock('E',450,310,1.8,C.teal,5);
    return L.wrap(s,{bg:L.bgPlain('#d6ecff','#a9d3f2')});
  })();
  // 2: E flashcard held in a hand
  const p2 = (() => {
    let s = '';
    for(let i=-2;i<10;i++) s+=`<path d="M${i*110} 0 L${i*110+55} 0 L${i*110+55-330} 600 L${i*110-330} 600Z" fill="#fff" opacity=".18"/>`;
    s += L.letterCard('E',450,270,1.4,C.red,-4);
    s += L.arm(760,690,-125,200,-155,90,'#5a8fd6',70,C.skin[2]);
    return L.wrap(s,{bg:L.bgSpot('#fff7d6','#f6c46a')});
  })();
  // 3: lion resting in rocky den
  const p3 = (() => {
    let s = L.rect(0,470,900,130,'url(#gSand)');
    // rock mass
    s += `<g filter="url(#shadow)"><path d="M20 560 L40 300 Q 60 140 220 100 Q 400 40 600 90 Q 800 130 850 300 L880 560Z" fill="#8d867a"/></g>`;
    s += `<path d="M60 300 Q 80 160 230 120 Q 400 70 590 110 Q 780 150 820 300" fill="none" stroke="#b9b2a5" stroke-width="16" stroke-linecap="round" opacity=".7"/>`;
    for(const [x,y,rx,ry,c] of [[110,200,70,44,'#a39c8f'],[760,210,80,50,'#a39c8f'],[200,120,60,40,'#b9b2a5'],[690,120,70,40,'#b9b2a5'],[80,420,60,60,'#7b756a'],[830,440,60,70,'#7b756a'],[450,80,80,34,'#b9b2a5']]) s+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
    // cave opening
    s += `<path d="M190 560 V330 Q190 160 450 160 Q710 160 710 330 V560Z" fill="#33231c"/><path d="M190 560 V330 Q190 160 450 160 Q710 160 710 330 V560Z" fill="none" stroke="#6e675b" stroke-width="14"/>`;
    s += `<ellipse cx="450" cy="470" rx="250" ry="120" fill="#4a3226" opacity=".0"/>`;
    // lion
    s += `<ellipse cx="450" cy="530" rx="200" ry="38" fill="#000" opacity=".3"/>`;
    s += `<path d="M300 540 Q 300 400 450 400 Q 600 400 600 540Z" fill="#e0a24a"/>`;
    s += `<g transform="translate(450 345)"><circle r="140" fill="#9a5a24"/>`+[0,40,80,120,160,200,240,280,320].map(a=>`<circle cx="${H.f(Math.cos(a*Math.PI/180)*112)}" cy="${H.f(Math.sin(a*Math.PI/180)*112)}" r="42" fill="#b3702c"/>`).join('')+`<circle r="104" fill="#c6812f"/>`;
    s += `<circle cx="-72" cy="-62" r="24" fill="#e0a24a"/><circle cx="72" cy="-62" r="24" fill="#e0a24a"/><circle cx="-72" cy="-62" r="12" fill="#c98d6a"/><circle cx="72" cy="-62" r="12" fill="#c98d6a"/>`;
    s += `<circle r="74" fill="#efb85e"/><ellipse cx="0" cy="26" rx="42" ry="32" fill="#fbe2ae"/><path d="M-16 6 h32 l-16 20Z" fill="#6e3b2a"/><path d="M0 24 V42 M-26 44 Q-12 56 0 42 Q12 56 26 44" stroke="#6e3b2a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M-48 -18 q14 -12 28 0 M20 -18 q14 -12 28 0" stroke="#3b2a20" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
    // paws
    s += `<ellipse cx="385" cy="520" rx="50" ry="26" fill="#efb85e"/><ellipse cx="515" cy="520" rx="50" ry="26" fill="#efb85e"/><path d="M365 530 v-8 M385 534 v-10 M405 530 v-8 M495 530 v-8 M515 534 v-10 M535 530 v-8" stroke="#b3702c" stroke-width="4" stroke-linecap="round"/>`;
    return L.wrap(s,{bg:L.bgDawn()});
  })();
  // 4: bear inside its den, snowy hill
  const p4 = (() => {
    let s = `<path d="M0 420 Q 200 350 420 400 T 900 380 V600 H0Z" fill="#e9f3fb"/>`;
    // pines
    const pine=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-9" y="-30" width="18" height="40" fill="${C.brownD}"/><path d="M0 -190 L-60 -90 H-30 L-80 -20 H80 L30 -90 H60Z" fill="#2f8a4d"/><path d="M0 -190 L-30 -148 L0 -156 L30 -148Z M-30 -90 L-10 -108 L10 -108 L30 -90Z" fill="#fff"/></g>`;
    s += pine(80,420,1.1)+pine(170,450,0.8)+pine(820,430,1.2)+pine(740,470,0.8);
    // mound
    s += `<g filter="url(#shadow)"><path d="M90 600 Q 110 250 330 160 Q 450 100 570 160 Q 790 250 810 600Z" fill="#8d867a"/></g>`;
    s += `<path d="M90 600 Q 110 250 330 160 Q 450 100 570 160 Q 790 250 810 600" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".9" stroke-dasharray="260 30 120 40 200 30 300 30"/>`;
    s += `<path d="M300 200 Q 450 60 600 200 Q 450 150 300 200Z" fill="#fff"/>`;
    // hole
    s += `<path d="M250 600 V380 Q250 230 450 230 Q650 230 650 380 V600Z" fill="#2b1f1a"/>`;
    // bear
    s += `<ellipse cx="450" cy="600" rx="190" ry="130" fill="#7a4a2e"/>`;
    s += `<g transform="translate(450 410)"><circle cx="-88" cy="-88" r="46" fill="#6a3f26"/><circle cx="88" cy="-88" r="46" fill="#6a3f26"/><circle cx="-88" cy="-88" r="24" fill="#c98f63"/><circle cx="88" cy="-88" r="24" fill="#c98f63"/>`;
    s += `<ellipse cx="0" cy="0" rx="122" ry="110" fill="#8a5a3b"/><ellipse cx="0" cy="38" rx="64" ry="50" fill="#d9ad7c"/><ellipse cx="0" cy="14" rx="26" ry="18" fill="#2b1f1a"/><path d="M0 30 V54 M-28 62 Q-12 76 0 54 Q12 76 28 62" stroke="#2b1f1a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-48" cy="-22" r="12" fill="#1d1d22"/><circle cx="48" cy="-22" r="12" fill="#1d1d22"/><circle cx="-44" cy="-26" r="4" fill="#fff"/><circle cx="52" cy="-26" r="4" fill="#fff"/></g>`;
    s += `<path d="M250 600 V380 Q250 230 450 230 Q650 230 650 380 V600" fill="none" stroke="#6e675b" stroke-width="14"/>`;
    // snowflakes
    const r=H.rng(21); for(let i=0;i<28;i++) s+=`<circle cx="${H.f(r()*900)}" cy="${H.f(r()*480)}" r="${H.f(3+r()*4)}" fill="#fff" opacity=".85"/>`;
    return L.wrap(s,{bg:L.rect(0,0,900,600,'#b7d9f2')});
  })();
  return [p1,p2,p3,p4];
};
