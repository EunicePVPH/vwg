module.exports = (L) => {
  const {C, wrap, rect} = L;
  const star8 = (x,y,r,fill='url(#gGold)') => {
    let p=[]; for(let i=0;i<16;i++){ const a=(i*22.5-90)*Math.PI/180, rr=i%2?r*0.3:(i%4===0?r:r*0.62); p.push((x+Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1)); }
    return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
  };
  // 1: stable with manger
  const p1 = (() => {
    const bg = rect(0,0,900,600,'url(#p8a-g)') + `<defs><linearGradient id="p8a-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a5c"/><stop offset="1" stop-color="#5a5aa0"/></linearGradient></defs>` + `<ellipse cx="450" cy="330" rx="420" ry="300" fill="url(#gGlow)" opacity=".25"/>` + rect(0,470,900,130,'#6b8f4e');
    let s='';
    // back wall
    s+=`<rect x="170" y="190" width="560" height="290" fill="#6b4a30"/>`;
    s+=`<rect x="200" y="215" width="500" height="265" fill="#2c2018"/>`;
    s+=`<ellipse cx="450" cy="420" rx="230" ry="150" fill="url(#gGlow)" opacity=".75"/>`;
    // roof (thatch)
    s+=`<path d="M110 205 L450 70 L790 205 L790 235 L110 235Z" fill="#c9a24b" filter="url(#soft)"/>`;
    s+=`<path d="M110 205 L450 70 L790 205" fill="none" stroke="#a97f2d" stroke-width="8" stroke-linejoin="round"/>`;
    for(let i=0;i<8;i++) s+=`<path d="M${150+i*85} 232 L${230+i*10+ (i*40)} 130" stroke="#b08a34" stroke-width="5" opacity=".0"/>`;
    // posts
    s+=`<rect x="170" y="225" width="36" height="260" rx="6" fill="url(#gWood)"/><rect x="694" y="225" width="36" height="260" rx="6" fill="url(#gWood)"/>`;
    // hay on floor
    s+=`<ellipse cx="450" cy="490" rx="330" ry="28" fill="#e6c26a"/>`;
    // manger
    s+=`<g filter="url(#shadow)"><path d="M300 385 L600 385 L575 495 L325 495Z" fill="url(#gWood)"/><path d="M300 385 L600 385" stroke="#7a4b2a" stroke-width="10" stroke-linecap="round"/>`;
    s+=`<path d="M315 400 L585 400" stroke="#a8703d" stroke-width="6" opacity=".6"/>`;
    s+=`<path d="M345 495 L330 540 M555 495 L570 540" stroke="#7a4b2a" stroke-width="16" stroke-linecap="round"/></g>`;
    // hay mound
    s+=`<path d="M310 388 Q340 320 400 335 Q450 290 510 330 Q570 315 590 388Z" fill="#f2cf6b"/>`;
    for(let i=0;i<14;i++){ const x=325+i*19; s+=`<path d="M${x} 385 l${(i%3-1)*14} -${40+(i*13)%30}" stroke="#d9a93c" stroke-width="5" stroke-linecap="round"/>`; }
    // star above
    s+=star8(450,150,0,'none');
    s+=`<g opacity=".0"></g>`;
    return wrap(s,{bg});
  })();
  // 2: bright star above nighttime landscape
  const p2 = (() => {
    let s='';
    s+=`<circle cx="450" cy="190" r="260" fill="url(#gGlow)" opacity=".6"/>`;
    s+=L.rays(450,190,16,520,'#fff3b0',.16);
    s+=`<path d="M0 470 Q 150 380 320 440 T 640 420 T 900 400 V600 H0Z" fill="#1b2a52"/>`;
    s+=`<path d="M0 520 Q 220 440 450 500 T 900 480 V600 H0Z" fill="#0f1a3a"/>`;
    s+=`<g transform="translate(450 190)" filter="url(#soft)">`;
    // four-point big star
    s+=`<path d="M0 -150 Q 14 -28 150 0 Q 14 28 0 150 Q -14 28 -150 0 Q -14 -28 0 -150Z" fill="url(#gGold)"/>`;
    s+=`<path d="M0 -90 Q 10 -22 90 0 Q 10 22 0 90 Q -10 22 -90 0 Q -10 -22 0 -90Z" fill="#fff6c8" transform="rotate(45)"/>`;
    s+=`<circle r="34" fill="#fffbe3"/></g>`;
    // tiny pine trees on hills
    const pine=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -70 L26 -22 H-26Z M0 -42 L34 10 H-34Z" fill="#0b1630"/><rect x="-4" y="8" width="8" height="14" fill="#0b1630"/></g>`;
    s+=pine(120,505,1.4)+pine(190,520,1)+pine(760,490,1.5)+pine(830,510,1.1);
    return wrap(s,{bg:L.bgNight(55)});
  })();
  // 3: shepherds with sheep at night
  const p3 = (() => {
    let s='';
    s+=`<circle cx="720" cy="110" r="46" fill="#fff6d0"/><circle cx="740" cy="98" r="40" fill="#1a2756"/>`;
    s+=`<path d="M0 420 Q 200 360 420 410 T 900 390 V600 H0Z" fill="#2f5a45"/><path d="M0 470 Q 300 430 600 480 T 900 460 V600 H0Z" fill="#244a39"/>`;
    // campfire glow
    s+=`<ellipse cx="450" cy="520" rx="200" ry="70" fill="url(#gGlow)" opacity=".5"/>`;
    // sheep
    s+=L.sheep(150,540,1.15)+L.sheep(310,570,0.9,true)+L.sheep(760,545,1.1,true);
    // shepherds with staffs
    const staff=(x,y,h)=>`<path d="M${x} ${y} V${y-h} q 0 -40 -34 -34" stroke="#8a5a3b" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    s+=staff(378,556,290);
    s+=L.person(430,560,0.95,{shirt:'#b4552d',pants:'#5e3b24',hair:'#3b2a20',style:'beard',skin:L.C.skin[2],armL:[100,70,90,60],armR:[100,70,90,60]});
    s+=staff(624,566,270);
    s+=L.person(580,570,0.9,{shirt:'#3d7fd6',pants:'#5e3b24',hair:'#6b4228',style:'short',skin:L.C.skin[1],armR:[100,70,90,60],armL:[100,70,90,60]});
    // staff in hand overlay
    return wrap(s,{bg:L.bgNight(45)});
  })();
  // 4: hill town at dusk
  const p4 = (() => {
    let s='';
    s+=`<circle cx="700" cy="330" r="150" fill="url(#gGlow)" opacity=".55"/>`;
    s+=`<path d="M-20 600 L-20 420 Q 200 340 450 270 Q 700 340 920 430 V600Z" fill="#6e4f3c"/>`;
    s+=`<path d="M-20 600 V500 Q 300 440 450 420 Q 650 450 920 500 V600Z" fill="#4e3a30"/>`;
    const house=(x,y,w,h,c,roof)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x-4}" y="${y-8}" width="${w+8}" height="12" fill="${roof}"/><rect x="${x+w*0.35}" y="${y+h*0.4}" width="${w*0.3}" height="${h*0.6}" rx="${w*0.15}" fill="#3a2418"/><rect x="${x+w*0.12}" y="${y+h*0.15}" width="${w*0.16}" height="${h*0.2}" fill="#ffd66b"/></g>`;
    const col='#e2c690', col2='#d2b27a', roof='#b99a63';
    s+=house(400,200,100,70,col,roof)+house(300,255,110,76,col2,roof)+house(490,250,120,80,col,roof);
    s+=house(200,320,120,80,col,roof)+house(325,325,100,76,col2,roof)+house(430,330,130,84,col,roof)+house(560,325,110,80,col2,roof);
    s+=house(120,385,130,86,col2,roof)+house(260,395,110,80,col,roof)+house(380,420,120,84,col,roof)+house(520,410,130,84,col2,roof)+house(670,390,120,90,col,roof);
    // tower / dome
    s+=`<rect x="440" y="130" width="60" height="75" fill="${col2}"/><path d="M432 135 Q470 70 508 135Z" fill="#c98a14"/><rect x="462" y="150" width="16" height="26" rx="8" fill="#3a2418"/>`;
    // olive trees
    const olive=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-6" y="-40" width="12" height="42" fill="#5a3f2a"/><circle cx="0" cy="-62" r="34" fill="#6f8a4e"/><circle cx="-24" cy="-46" r="22" fill="#7f9a5a"/><circle cx="24" cy="-46" r="22" fill="#7f9a5a"/></g>`;
    s+=olive(70,500,1.5)+olive(820,520,1.6)+olive(600,560,1.1);
    return wrap(s,{bg:L.bgDusk()});
  })();
  return [p1,p2,p3,p4];
};
