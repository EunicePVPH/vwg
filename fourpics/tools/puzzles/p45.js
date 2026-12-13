module.exports = (L) => {
  const C = L.C;
  const flame=(x,y,s,c1,c2)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C -62 -10 -66 -80 -26 -130 C -24 -100 -8 -92 -6 -110 C -4 -150 20 -170 30 -200 C 60 -150 74 -110 64 -60 C 58 -20 30 0 0 0Z" fill="${c1}"/><path d="M0 0 C -34 -4 -34 -44 -8 -70 C -4 -50 6 -46 12 -64 C 34 -40 40 -14 0 0Z" fill="${c2}"/></g>`;
  const backFig=(x,y,r,shirt,hair)=>`<g><ellipse cx="${x}" cy="${y+r*1.9}" rx="${r*1.9}" ry="${r*1.3}" fill="${shirt}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${hair}"/></g>`;
  // ---- 1: business chart ----
  const p1 = () => {
    let s = L.rect(0,0,900,600,'#1f7f86') ;
    s = L.bgPlain('#2aa6a0','#1b6f78');
    s += `<g filter="url(#shadow)"><rect x="90" y="50" width="720" height="500" rx="36" fill="#fffdf6"/></g>`;
    for(let i=0;i<5;i++) s += `<rect x="150" y="${130+i*72}" width="600" height="5" rx="2" fill="#e5dfcc"/>`;
    s += `<rect x="150" y="130" width="6" height="296" fill="#e5dfcc"/>`;
    const hs=[70,120,170,235,310];
    hs.forEach((h,i)=>{ const x=185+i*120; s += `<rect x="${x}" y="${470-h}" width="86" height="${h}" rx="10" fill="${i===4?'url(#pic45g)':'#7fc66b'}"/>`; });
    s = s.replace('<g filter=','<defs><linearGradient id="pic45g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4caf6a"/><stop offset="1" stop-color="#2f8a4d"/></linearGradient></defs><g filter=');
    s += `<rect x="150" y="470" width="600" height="8" rx="4" fill="#243045"/>`;
    // trend line + arrow
    const pts=[[228,370],[348,320],[468,262],[588,205],[690,150]];
    s += `<path d="M${pts.map(p=>p.join(' ')).join(' L')}" stroke="#d6453d" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    pts.slice(0,4).forEach(p=> s += `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#fff" stroke="#d6453d" stroke-width="8"/>`);
    s += `<path d="M740 118 L650 130 L706 192Z" fill="#d6453d" transform="rotate(-8 700 150)"/>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 2: shop owner counting money ----
  const p2 = () => {
    let s = L.bgRoom('#fdeccb','#b97f4a');
    // shelves
    s += `<rect x="60" y="150" width="780" height="14" rx="5" fill="#a8703d"/><rect x="60" y="270" width="780" height="14" rx="5" fill="#a8703d"/>`;
    [[100,'#e8505b'],[160,'#4f8fe0'],[220,'#f2b632'],[610,'#7fc66b'],[670,'#e8505b'],[730,'#9b6fd0']].forEach(([x,c])=>{ s += `<rect x="${x}" y="100" width="42" height="50" rx="8" fill="${c}"/><rect x="${x+4}" y="${220}" width="42" height="50" rx="8" fill="${c}" opacity=".85"/>`; });
    // awning
    for(let i=0;i<9;i++) s += `<path d="M${i*100} 0 H${i*100+100} V50 Q ${i*100+50} 90 ${i*100} 50Z" fill="${i%2?'#fff':'#d6453d'}"/>`;
    s += L.person(450,590,1.25,{shirt:'#4f8fe0',style:'short',hair:'#3b2a20',skin:C.skin[1],shadow:false,armL:[100,50,-30,62],armR:[80,50,-150,62]});
    // money in hands
    s += `<g transform="translate(450 343)"><g transform="rotate(-18)"><rect x="-52" y="-24" width="104" height="48" rx="6" fill="#6fbf73"/><circle cx="0" cy="0" r="13" fill="#3f8f4f"/></g><g transform="rotate(10)"><rect x="-52" y="-24" width="104" height="48" rx="6" fill="#86cf86"/><circle cx="0" cy="0" r="13" fill="#4a9f5a"/></g></g>`;
    s += `<g filter="url(#shadow)"><rect x="20" y="432" width="860" height="38" rx="10" fill="#e0aa6f"/><rect x="40" y="470" width="820" height="150" fill="#a8703d"/></g>`;
    // coin stacks
    const stack=(x,n)=>{ let o=''; for(let i=0;i<n;i++) o+=`<ellipse cx="${x}" cy="${425-i*13}" rx="38" ry="12" fill="${i%2?'#e0a21e':'#f2b632'}"/><rect x="${x-38}" y="${425-i*13}" width="76" height="13" fill="${i%2?'#e0a21e':'#f2b632'}"/><ellipse cx="${x}" cy="${438-i*13}" rx="38" ry="12" fill="${i%2?'#e0a21e':'#f2b632'}"/>`; return o; };
    s = s; 
    [[110,4],[200,6],[700,5],[790,3]].forEach(([x,n])=> s += stack(x,n).split('').join(''));
    // register
    s += `<g filter="url(#soft)"><rect x="590" y="345" width="40" height="3" fill="none"/></g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 3: messenger addressing a crowd ----
  const p3 = () => {
    let s = L.bgDawn() + L.sun(720,170,44) + L.hills(430,'#d7b97a','#c19d5e');
    // rock
    s += `<path d="M250 470 Q 262 380 340 372 H560 Q 640 380 650 470Z" fill="url(#gStone)"/>`;
    s += `<path d="M300 372 H520 L490 395 H330Z" fill="#fff" opacity=".18"/>`;
    s += L.person(450,380,1.0,{robe:true,shirt:'#efe3c9',sleeve:'#efe3c9',style:'beard',hair:'#e8e0d0',skin:C.skin[2],shadow:false,armL:[110,60,100,50],armR:[-30,70,-85,62]});
    s += `<path d="M395 160 q 55 -30 110 0" stroke="none" fill="none"/>`;
    // crowd backs
    const cols=[C.red,C.blue,C.green,C.purple,C.orange,C.teal,'#c9a05a'];
    const hairs=['#3b2a20','#1d1d22','#8a5a3b','#6b4228','#c9a05a'];
    for(let i=0;i<9;i++){ s += backFig(35+i*105+((i*37)%30), 505+((i%2)*18), 38, cols[i%7], hairs[(i*2)%5]); }
    for(let i=0;i<7;i++){ s += backFig(80+i*125, 585, 50, cols[(i+3)%7], hairs[(i*3)%5]); }
    return L.wrap(s,{bg:''});
  };
  // ---- 4: altar & fire ----
  const p4 = () => {
    let s = L.bgDusk();
    s += `<path d="M-20 420 L180 250 L330 380 L520 220 L720 370 L920 280 V600 H-20Z" fill="#5a3a63"/>`;
    s += L.rect(0,470,900,130,'#7a5236');
    s += `<path d="M0 470 Q 300 450 900 480 V600 H0Z" fill="#8f6040"/>`;
    // descending fire beam
    s += `<path d="M420 0 H640 L585 360 H475Z" fill="#ffd95a" opacity=".35"/><path d="M470 0 H590 L565 330 H495Z" fill="#fff3a8" opacity=".5"/>`;
    s += flame(530,170,.8,'#ff9d2e','#ffe27a').replace('<g ','<g opacity=".95" ') ;
    s += flame(495,265,.6,'#f0883e','#ffd95a');
    s += flame(570,290,.5,'#f0883e','#ffd95a');
    // altar (stacked stones)
    const st=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}"/>`;
    s += `<g filter="url(#shadow)">`;
    [[360,'#a79f90'],[455,'#b9b2a5'],[545,'#a79f90']].forEach(([x,c],i)=> s += st(x,470,100,56,c)); 
    s += st(318,470,46,56,'#8d867a')+st(634,470,46,56,'#8d867a');
    [[390,'#b9b2a5'],[490,'#a79f90']].forEach(([x,c])=> s += st(x,420,104,56,c));
    s += st(340,420,54,56,'#8d867a') + st(592,420,54,56,'#a79f90');
    s += st(430,372,130,52,'#b9b2a5') + st(375,372,58,52,'#8d867a')+st(556,372,58,52,'#a79f90');
    s += `</g>`;
    // wood + flame
    s += `<rect x="395" y="352" width="200" height="26" rx="12" fill="#7a4b2a"/><rect x="420" y="330" width="150" height="26" rx="12" fill="#8a5a3b" transform="rotate(-6 495 343)"/>`;
    s += flame(495,345,1.0,'#f0883e','#ffd95a');
    s += `<ellipse cx="495" cy="340" rx="160" ry="70" fill="url(#gGlow)" opacity=".6"/>`;
    // Elijah
    s += L.person(200,560,1.02,{robe:true,shirt:'#7a5a3a',sleeve:'#7a5a3a',style:'beard',hair:'#8a8070',skin:C.skin[2],shadow:true,armL:[110,60,100,50],armR:[-20,70,-60,66]});
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
