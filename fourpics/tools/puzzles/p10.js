module.exports = (L) => {
  const {C, wrap, rect} = L;
  const reed=(x,y,h,lean,c='#5d8f3e')=>`<g><path d="M${x} ${y} Q ${x+lean*0.3} ${y-h*0.5} ${x+lean} ${y-h}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
  const cattail=(x,y,h,lean)=>reed(x,y,h,lean)+`<g transform="translate(${x+lean} ${y-h}) rotate(${lean*0.3})"><rect x="-10" y="-52" width="20" height="62" rx="10" fill="#7a4b2a"/><rect x="-2" y="-78" width="4" height="30" fill="#5d8f3e"/></g>`;
  // 1: baby in basket
  const p1 = (() => {
    let s=`<rect x="0" y="330" width="900" height="270" fill="url(#gWater)"/>`;
    s+=`<g stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35" fill="none"><path d="M60 400 q40 -14 80 0 t80 0"/><path d="M640 440 q40 -14 80 0 t80 0"/><path d="M80 520 q40 -14 80 0 t80 0"/><path d="M700 540 q40 -14 80 0 t80 0"/><path d="M200 470 q30 -10 60 0"/></g>`;
    // reeds left and right
    s+=[[40,420,300,30],[90,440,340,-20],[140,430,260,20],[770,430,300,-30],[830,420,340,20],[860,450,260,-10],[720,440,240,25]].map(([x,y,h,l],i)=> i%2?cattail(x,y,h,l):reed(x,y,h,l)).join('');
    s+=L.shadowEllipse(450,510,250,22,.3);
    // basket
    s+=`<g filter="url(#shadow)"><path d="M210 360 H690 Q690 520 450 525 Q210 520 210 360Z" fill="#c9954f"/>`;
    s+=`<path d="M210 360 H690 Q690 520 450 525 Q210 520 210 360Z" fill="url(#p10a-weave)"/></g>`;
    s+=`<defs><pattern id="p10a-weave" width="48" height="36" patternUnits="userSpaceOnUse"><rect width="48" height="18" fill="#b27a35" opacity=".5"/><rect x="24" y="18" width="48" height="18" fill="#b27a35" opacity=".5"/></pattern></defs>`;
    // baby head and blanket
    s+=`<path d="M270 372 Q450 300 630 372 V380 H270Z" fill="#9fd3f5"/>`;
    s+=`<g>`+L.head(450,300,92,{skin:C.skin[0],style:'baby',eyes:'closed'})+`</g>`;
    // basket rim on top
    s+=`<rect x="196" y="352" width="508" height="30" rx="15" fill="#a8702f"/><rect x="196" y="352" width="508" height="12" rx="6" fill="#d5a45a" opacity=".6"/>`;
    return wrap(s,{bg:L.bgDawn()});
  })();
  // 2: burning bush
  const p2 = (() => {
    let s=`<path d="M0 440 Q 250 400 500 430 T 900 420 V600 H0Z" fill="#d9b877"/><path d="M0 500 Q 300 470 600 510 T 900 500 V600 H0Z" fill="#c79d5a"/>`;
    s+=`<path d="M60 440 L170 330 L300 440Z M640 440 L760 300 L890 440Z" fill="#b09870"/>`;
    s+=`<ellipse cx="450" cy="270" rx="380" ry="250" fill="url(#gGlow)" opacity=".55"/>`;
    s+=L.shadowEllipse(450,505,300,24,.25);
    s+=`<g transform="translate(450 505) scale(1.12) translate(-450 -505)">`;
    // bush
    s+=`<g filter="url(#soft)"><path d="M420 500 L400 420 M460 500 L470 410 M440 500 L440 400" stroke="#6e4a2a" stroke-width="16" stroke-linecap="round"/>`;
    s+=`<circle cx="450" cy="380" r="110" fill="#3d8f55"/><circle cx="350" cy="410" r="80" fill="#4caf6a"/><circle cx="550" cy="410" r="80" fill="#4caf6a"/><circle cx="410" cy="330" r="70" fill="#5bbf75"/><circle cx="500" cy="335" r="70" fill="#4caf6a"/></g>`;
    // flames
    const flame=(x,y,w,h,c1,c2)=>`<g transform="translate(${x} ${y})"><path d="M0 0 C ${-w} ${-h*0.3} ${-w*0.7} ${-h*0.7} 0 ${-h} C ${w*0.1} ${-h*0.6} ${w*0.9} ${-h*0.5} ${w*0.6} ${-h*0.2} C ${w*0.5} ${-h*0.05} ${w*0.2} 0 0 0Z" fill="${c1}"/><path d="M0 0 C ${-w*0.5} ${-h*0.2} ${-w*0.35} ${-h*0.45} 0 ${-h*0.6} C ${w*0.4} ${-h*0.4} ${w*0.4} ${-h*0.15} 0 0Z" fill="${c2}"/></g>`;
    s+=flame(450,330,70,230,'#f0883e','#ffd95a')+flame(370,360,60,190,'#e8553a','#ffb347')+flame(530,360,60,190,'#e8553a','#ffb347')+flame(320,420,50,140,'#f0883e','#ffd95a')+flame(580,420,50,140,'#f0883e','#ffd95a')+flame(450,430,64,170,'#e8553a','#ffd95a');
    s+=`<g fill="#ffd95a" opacity=".9"><circle cx="330" cy="200" r="7"/><circle cx="580" cy="170" r="6"/><circle cx="500" cy="110" r="5"/><circle cx="395" cy="150" r="5"/></g>`;
    s+=`</g>`;
    return wrap(s,{bg:L.bgPlain('#6fb7ee','#f9dca0')});
  })();
  // 3: two stone tablets
  const p3 = (() => {
    let s=L.rays(450,300,18,800,'#fff7c2',.22);
    s+=L.shadowEllipse(450,540,330,22,.3);
    const tab=(x,rot)=>`<g transform="translate(${x} 310) rotate(${rot})" filter="url(#shadow)"><path d="M-130 230 V-80 Q-130 -230 0 -230 Q130 -230 130 -80 V230Z" fill="url(#gStone)"/><path d="M-130 230 V-80 Q-130 -230 0 -230 Q130 -230 130 -80 V230Z" fill="none" stroke="#7d756a" stroke-width="6"/><path d="M-100 220 V-80 Q-100 -200 0 -200" fill="none" stroke="#e6dfd0" stroke-width="5" opacity=".5"/>${[-130,-90,-50,-10,30,70,110,150].map((y,i)=>`<rect x="-80" y="${y}" width="${i%3==2?110:160}" height="14" rx="7" fill="#6d665b" opacity=".75"/>`).join('')}</g>`;
    s+=tab(310,-5)+tab(590,4);
    return wrap(s,{bg:L.bgPlain('#6fb7ee','#fde7b0')});
  })();
  // 4: sea divided
  const p4 = (() => {
    let s='';
    // sky already bg. distant horizon
    s+=`<path d="M0 250 H900 V600 H0Z" fill="#1f6fb5"/>`;
    // left wall
    s+=`<path d="M0 90 L0 600 L330 600 L395 270 L330 190 Z" fill="url(#gWater)"/>`;
    s+=`<path d="M0 90 L330 190 L395 270 L380 280 L300 220 L0 150Z" fill="#9fe0ff" opacity=".7"/>`;
    s+=`<path d="M900 90 L900 600 L570 600 L505 270 L570 190 Z" fill="url(#gWater)"/>`;
    s+=`<path d="M900 90 L570 190 L505 270 L520 280 L600 220 L900 150Z" fill="#9fe0ff" opacity=".7"/>`;
    // wave lines
    s+=`<g stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".4"><path d="M40 260 q60 -22 120 0 t120 0"/><path d="M30 380 q60 -22 120 0 t120 0"/><path d="M60 500 q60 -22 120 0 t120 0"/><path d="M630 260 q60 -22 120 0 t120 0"/><path d="M640 380 q60 -22 120 0 t120 0"/><path d="M620 500 q60 -22 120 0 t120 0"/></g>`;
    s+=`<path d="M330 600 L395 270 M570 600 L505 270" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
    // dry path
    s+=`<path d="M395 270 L505 270 L570 600 L330 600Z" fill="url(#gSand)"/>`;
    s+=`<path d="M395 270 L505 270 L450 270Z" fill="#fff"/>`;
    s+=`<g fill="#b8935a" opacity=".5"><ellipse cx="440" cy="420" rx="22" ry="8"/><ellipse cx="470" cy="500" rx="30" ry="10"/><ellipse cx="420" cy="350" rx="12" ry="5"/></g>`;
    // far shore + sun
    s+=L.sun(450,200,40);
    s+=`<path d="M395 270 L505 270 L500 255 L400 255Z" fill="#c9a870"/>`;
    return wrap(s,{bg:L.bgSky()});
  })();
  return [p1,p2,p3,p4];
};
