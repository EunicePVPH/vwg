module.exports = (L) => {
  const C = L.C;
  const wheat=(x,y,h,rot=0,col='#e3a937',n=5)=>{ x=Math.round(x); y=Math.round(y); let g=`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0 Q 3 ${-h/2} 0 ${-h}" stroke="#b98a2c" stroke-width="5" fill="none" stroke-linecap="round"/>`; for(let i=0;i<n;i++){ const yy=-h+i*16; g+=`<ellipse cx="-8" cy="${yy+8}" rx="6" ry="13" fill="${col}" transform="rotate(-30 -8 ${yy+8})"/><ellipse cx="8" cy="${yy+8}" rx="6" ry="13" fill="${col}" transform="rotate(30 8 ${yy+8})"/>`; } g+=`<ellipse cx="0" cy="${-h-12}" rx="6" ry="15" fill="${col}"/></g>`; return g; };
  const field=(y0,y1,seed=3)=>{ let s=`<defs><g id="pic46w">${wheat(0,0,100,0,'#e3a937',4)}</g></defs>`; let r=seed; const rnd=()=>(r=(r*9301+49297)%233280)/233280; for(let y=y0;y<=y1;y+=24){ const k=(y-y0)/(y1-y0); for(let x=-20;x<920;x+=64-k*10){ const sc=(0.6+k*0.7).toFixed(2); s+=`<use href="#pic46w" transform="translate(${Math.round(x+rnd()*30)} ${y}) scale(${sc})"/>`; } } return s; };
  const sheaf=(x,y,s,rot=0)=>{ let g=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse cx="0" cy="4" rx="80" ry="12" fill="#000" opacity=".2"/>`;
    for(let i=-6;i<=6;i++){ const bx=i*9, tx=i*17; g+=`<path d="M${bx} 0 Q ${(bx+tx)/2} -90 ${tx} -190" stroke="#c99634" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="${tx}" cy="-200" rx="8" ry="20" fill="#e9b845" transform="rotate(${i*4} ${tx} -200)"/><path d="M${tx} -215 l ${i*1.5} -22" stroke="#d8a53a" stroke-width="2.5"/>`; }
    g+=`<path d="M-50 0 Q -44 -50 -34 -78 H34 Q44 -50 50 0Z" fill="#e0ab3e"/><path d="M-40 -78 H40 L36 -96 H-36Z" fill="#cf9830"/><rect x="-38" y="-92" width="76" height="16" rx="8" fill="#8a5a3b"/><path d="M-6 -76 q -16 20 -30 14 M6 -76 q 16 20 30 14" stroke="#8a5a3b" stroke-width="8" fill="none" stroke-linecap="round"/></g>`; return g; };
  // ---- 1: gleaning ----
  const p1 = () => {
    let s = L.bgSky() + L.sun(750,110,46) + L.cloud(200,110,.9);
    s += `<path d="M0 270 Q 250 220 520 262 T 900 250 V600 H0Z" fill="#cfd98a"/><path d="M0 300 H900 V600 H0Z" fill="#e9c86a"/>`;
    s += field(320,400,5);
    s += `<path d="M0 430 Q 450 410 900 430 V600 H0Z" fill="#e6c36e"/>`;
    for(let i=0;i<70;i++){ const x=(i*71)%900, y=450+((i*53)%140); s += `<path d="M${x} ${y} l -4 -20 M${x} ${y} l 6 -18" stroke="#b58a3c" stroke-width="3" stroke-linecap="round"/>`; }
    // woman
    s += `<g transform="translate(380 580) scale(1.3)"><ellipse cx="40" cy="6" rx="130" ry="16" fill="#000" opacity=".2"/>
    <path d="M-60 0 L-24 -130 L40 -130 L66 0Z" fill="#d6453d"/>
    <path d="M-4 -130 L108 -205" stroke="#4f8fe0" stroke-width="66" stroke-linecap="round"/><path d="M-14 -126 L22 -150" stroke="#2a5ca8" stroke-width="30" opacity=".0"/>
    <path d="M96 -198 L152 -92" stroke="#4f8fe0" stroke-width="26" stroke-linecap="round"/><circle cx="154" cy="-82" r="17" fill="#e8b88c"/>
    <path d="M70 -190 L24 -96" stroke="#4f8fe0" stroke-width="24" stroke-linecap="round" opacity=".0"/>
    <circle cx="150" cy="-196" r="42" fill="#e8b88c"/><path d="M110 -188 Q 108 -246 160 -240 Q 208 -230 192 -176 Q 186 -210 150 -210 Q 118 -210 110 -188Z" fill="#f2e4c4"/><path d="M110 -188 Q 90 -150 108 -122 Q 116 -168 128 -190Z" fill="#f2e4c4"/>
    <circle cx="170" cy="-190" r="4.5" fill="#2b2118"/><path d="M164 -172 q 10 8 22 0" stroke="#7a3b2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>`;
    s += wheat(580,590,110,-4)+wheat(612,596,100,8)+wheat(548,594,96,-12)+wheat(645,590,90,12);
    // gathered bundle
    s += `<g transform="translate(250 580) rotate(-8) scale(1.3)"><rect x="-24" y="-50" width="48" height="12" rx="6" fill="#8a5a3b"/>${[-14,-5,5,14].map(x=>`<path d="M${x} -40 L${x*2} -100" stroke="#e3a937" stroke-width="8" stroke-linecap="round"/><ellipse cx="${x*2}" cy="-108" rx="7" ry="16" fill="#e9b845"/>`).join('')}</g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 2: two women traveling ----
  const back=(x,y,s,robe,veil,o={})=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="70" ry="12" fill="#000" opacity=".22"/><path d="M-62 -215 Q -78 -110 -84 0 H84 Q78 -110 62 -215 Q0 -240 -62 -215Z" fill="${robe}"/><path d="M-60 -180 Q 0 -150 60 -180 L66 -140 Q 0 -110 -66 -140Z" fill="${veil}" opacity=".9"/><circle cx="0" cy="-262" r="46" fill="${veil}"/><path d="M-46 -255 Q -56 -190 -40 -170 Q 0 -150 40 -170 Q 56 -190 46 -255 Q 0 -222 -46 -255Z" fill="${veil}"/>${o.bundle?`<g><ellipse cx="-58" cy="-160" rx="40" ry="46" fill="${o.bundle}"/><path d="M-96 -170 Q -58 -150 -20 -170" stroke="#00000030" stroke-width="5" fill="none"/></g>`:''}${o.staff?`<rect x="80" y="-250" width="10" height="256" rx="5" fill="#7a4b2a"/>`:''}</g>`;
  const p2 = () => {
    let s = L.bgDawn() + L.sun(450,300,40);
    s += `<path d="M0 360 Q 150 290 320 350 T 650 330 T 900 340 V600 H0Z" fill="#b6c98c"/><path d="M0 400 Q 250 340 520 390 T 900 380 V600 H0Z" fill="#8cbb70"/>`;
    s += L.tree(120,420,.8,'#5aa05c') + L.tree(800,410,.7,'#5aa05c');
    s += `<path d="M280 600 Q 420 500 440 440 Q 450 400 450 372 L 452 372 Q 462 400 470 440 Q 500 500 660 600Z" fill="#e9d3a0"/>`;
        s += back(385,610,1.0,'#4f8fe0','#2a5ca8',{bundle:'#e0aa6f'});
    s += back(585,575,.86,'#b0653a','#efe3c9',{staff:true});
    return L.wrap(s,{bg:''});
  };
  // ---- 3: barley sheaves ----
  const p3 = () => {
    let s = L.bgDawn() + L.sun(190,300,48);
    s += L.hills(380,'#b9c47e','#a8b36a');
    s += `<path d="M0 420 H900 V600 H0Z" fill="#d9b868"/>`;
    for(let i=0;i<60;i++){ const x=(i*83)%900, y=440+((i*47)%150); s += `<path d="M${x} ${y} l -4 -22 M${x} ${y} l 6 -20" stroke="#b58a3c" stroke-width="3" stroke-linecap="round"/>`; }
    s += sheaf(205,500,.78,-3) + sheaf(715,490,.74,3) + sheaf(450,560,1.05,0);
    for(let i=0;i<45;i++){ const x=(i*61)%900, y=520+((i*29)%80); s += `<path d="M${x} ${y} l -5 -26 M${x} ${y} l 7 -24" stroke="#a87c33" stroke-width="3.5" stroke-linecap="round"/>`; }
    return L.wrap(s,{bg:''});
  };
  // ---- 4: woman with newborn ----
  const p4 = () => {
    let s = L.bgPlain('#fdebd0','#f6cfa0');
    s += `<circle cx="450" cy="280" r="270" fill="url(#gGlow)" opacity=".6"/>`;
    s += `<g filter="url(#soft)"><path d="M130 620 Q 140 360 260 320 H 640 Q 760 360 770 620Z" fill="#7e5bc0"/><rect x="408" y="262" width="84" height="80" rx="30" fill="#e8b88c"/></g>`;
    s += L.head(450,200,92,{skin:C.skin[1],hair:'#3b2a20',style:'veil',veil:'#fff4dc',mouth:'smile'});
    // baby bundle
    s += `<g filter="url(#shadow)"><g transform="rotate(-16 450 440)"><rect x="300" y="380" width="300" height="140" rx="70" fill="#fffaf0"/><path d="M360 380 Q 420 450 480 392 L 600 440 V 480 L 330 520 Z" fill="#f3e1bd"/><path d="M345 420 q 70 40 130 -8" stroke="#e3c98f" stroke-width="6" fill="none"/></g></g>`;
    s += `<g transform="rotate(-16 450 440)"><circle cx="352" cy="424" r="58" fill="#f6d2b0"/><path d="M322 396 q 30 -22 60 -2" stroke="#7a5a3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M326 424 q 10 8 20 0 M360 424 q 10 8 20 0" stroke="#3b2a20" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="326" cy="444" r="10" fill="#f08fa7" opacity=".5"/><circle cx="380" cy="446" r="10" fill="#f08fa7" opacity=".5"/><path d="M345 450 q 8 6 16 0" stroke="#a85a4a" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    // arms cradling
    s += `<path d="M260 350 Q 250 480 360 520 L 520 490" stroke="#7e5bc0" stroke-width="58" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="555" cy="478" r="36" fill="#e8b88c"/>`;
    s += `<path d="M640 350 Q 650 470 560 520" stroke="#6a49ac" stroke-width="54" fill="none" stroke-linecap="round" opacity=".0"/>`;
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
