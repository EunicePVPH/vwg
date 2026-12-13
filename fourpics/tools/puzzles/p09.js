module.exports = (L) => {
  const {C, wrap, rect} = L;
  // 1: wooden capital A (built from planks)
  const p1 = (() => {
    let s=`<defs><linearGradient id="p9a-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3ac6c"/><stop offset=".5" stop-color="#c98f52"/><stop offset="1" stop-color="#b57b42"/></linearGradient></defs>`;
    s+=L.shadowEllipse(450,545,250,18,.25);
    s+=`<g filter="url(#shadow)">`;
    // letter A polygon: outer, with hole
    s+=`<path d="M450 50 L598 520 L498 520 L470 420 L430 420 L402 520 L302 520 Z" fill="none"/>`;
    // left leg and right leg as planks
    s+=`<path d="M392 50 H508 L690 540 H570 L450 190 L330 540 H210 Z" fill="url(#p9a-w)"/>`;
    s+=`<path d="M392 50 H508 L690 540 H570 L450 190 L330 540 H210 Z" fill="none" stroke="#9a6532" stroke-width="5" stroke-linejoin="round"/>`;
    // crossbar
    s+=`<path d="M352 390 H548 L578 470 H322 Z" fill="#d49a5c" stroke="#9a6532" stroke-width="5" stroke-linejoin="round"/>`;
    // inner triangle hole shown by background below crossbar? leave
    s+=`</g>`;
    // grain lines
    const g=(d)=>`<path d="${d}" stroke="#9a6532" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>`;
    s+=g('M432 90 L292 500')+g('M468 90 L610 480')+g('M410 90 L260 500')+g('M490 90 L650 500');
    s+=`<path d="M360 415 H540 M345 440 H555" stroke="#9a6532" stroke-width="4" opacity=".45"/>`;
    // nail heads
    s+=[[450,110],[250,505],[650,505]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#7a4b2a"/><circle cx="${x-2}" cy="${y-2}" r="3.5" fill="#d9b48a"/>`).join('');
    return wrap(s,{bg:L.bgPlain('#cfe6f5','#eaf5fb')});
  })();
  // 2: large capital A on a card
  const p2 = (() => {
    let s=`<ellipse cx="450" cy="300" rx="400" ry="270" fill="url(#gGlow)" opacity=".35"/>`;
    s+=L.letterCard('A',450,300,1.5,'#d6453d',-4);
    return wrap(s,{bg:L.bgPlain('#fff0cf','#f7c99a')});
  })();
  // 3: group of adult men standing together
  const p3 = (() => {
    let s=`<path d="M0 480 H900 V600 H0Z" fill="#c9b28a"/>`;
    const men=[
      [115,585,1.25,{shirt:'#3d7fd6',pants:'#34425f',hair:'#3b2a20',style:'short',skin:C.skin[1]}],
      [285,592,1.3,{shirt:'#4caf6a',pants:'#3a3a48',hair:'#222',style:'beard',skin:C.skin[3]}],
      [450,598,1.38,{shirt:'#d6453d',pants:'#2f3b52',hair:'#b9b2a5',style:'beard',skin:C.skin[0]}],
      [615,592,1.3,{shirt:'#7e5bc0',pants:'#3f3a2f',hair:'#5e3b24',style:'short',skin:C.skin[2]}],
      [785,585,1.25,{shirt:'#f0883e',pants:'#34425f',hair:'#1d1d22',style:'bald',skin:C.skin[4]}],
    ];
    // back row behind (draw in order so center in front) - draw outer first
    [0,4,1,3,2].forEach(i=>{ const [x,y,k,o]=men[i]; s+=L.person(x,y,k,o); });
    return wrap(s,{bg:L.bgPlain('#a9d8f2','#e6f4fb')});
  })();
  // 4: two men in conversation
  const p4 = (() => {
    let s=`<path d="M0 485 H900 V600 H0Z" fill="#d9c19a"/>`;
    const bubble=(x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)" filter="url(#soft)"><path d="M-70 -45 H70 a24 24 0 0 1 24 24 V12 a24 24 0 0 1 -24 24 H-10 L-50 70 L-44 36 H-70 a24 24 0 0 1 -24 -24 V-21 a24 24 0 0 1 24 -24Z" fill="#fff"/><circle cx="-38" cy="-4" r="10" fill="#9aa3ad"/><circle cx="0" cy="-4" r="10" fill="#9aa3ad"/><circle cx="38" cy="-4" r="10" fill="#9aa3ad"/></g>`;
    s+=L.person(260,580,1.2,{shirt:'#3d7fd6',pants:'#34425f',hair:'#3b2a20',style:'short',skin:C.skin[1],armL:[100,70,90,60],armR:[30,60,-40,50]});
    s+=L.person(640,580,1.2,{shirt:'#c0603a',pants:'#3a3a48',hair:'#222',style:'beard',skin:C.skin[3],armR:[100,70,90,60],armL:[150,60,220,50]});
    s+=bubble(330,85,false)+bubble(570,85,true);
    return wrap(s,{bg:L.bgPlain('#f9e3b8','#fff4dc')});
  })();
  return [p1,p2,p3,p4];
};
