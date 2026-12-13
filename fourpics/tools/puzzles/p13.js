module.exports = (L) => {
  const {C, wrap, rect} = L;
  // 1: heavy rain outdoors
  const p1 = (() => {
    let s='';
    // dark clouds
    const dc=(x,y,k,c)=>L.cloud(x,y,k,c,1);
    s+=dc(150,100,2.6,'#5d6b80')+dc(450,70,3.2,'#4b586c')+dc(760,110,2.6,'#5d6b80')+dc(300,150,2.2,'#6f7d92')+dc(620,160,2.4,'#6f7d92');
    // ground
    s+=`<path d="M0 440 Q 220 400 450 430 T 900 420 V600 H0Z" fill="#3f7a52"/><path d="M0 500 H900 V600 H0Z" fill="#35684a"/>`;
    // tree bending
    s+=`<g transform="translate(150 460)"><path d="M0 0 Q 8 -80 -20 -150" stroke="#5e3b24" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="-26" cy="-190" r="60" fill="#2f6e4a"/><circle cx="-70" cy="-160" r="40" fill="#2f6e4a"/><circle cx="20" cy="-165" r="42" fill="#2f6e4a"/></g>`;
    // puddles
    s+=`<ellipse cx="300" cy="540" rx="130" ry="28" fill="#7fb6d8" opacity=".8"/><ellipse cx="650" cy="510" rx="110" ry="22" fill="#7fb6d8" opacity=".8"/><ellipse cx="480" cy="580" rx="90" ry="16" fill="#7fb6d8" opacity=".8"/>`;
    s+=`<g fill="none" stroke="#fff" stroke-width="4" opacity=".8"><ellipse cx="280" cy="540" rx="40" ry="9"/><ellipse cx="350" cy="548" rx="24" ry="6"/><ellipse cx="640" cy="510" rx="34" ry="8"/></g>`;
    // rain streaks
    let seed=11; const r=()=> (seed=(seed*9301+49297)%233280)/233280;
    let rain='';
    for(let i=0;i<110;i++){ const x=r()*980-40, y=r()*560+120; const l=40+r()*40; rain+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-14 ${l.toFixed(0)}" />`; }
    s+=`<g stroke="#dff1ff" stroke-width="5" stroke-linecap="round" opacity=".75">${rain}</g>`;
    return wrap(s,{bg:L.bgPlain('#4d5a70','#8a9bb0')});
  })();
  // 2: raindrops on a window
  const p2 = (() => {
    let s='';
    // blurred outside
    s+=`<defs><filter id="p13b-blur"><feGaussianBlur stdDeviation="14"/></filter></defs>`;
    s+=`<g filter="url(#p13b-blur)"><rect x="-40" y="-40" width="980" height="680" fill="#9db3c6"/><circle cx="200" cy="420" r="120" fill="#6e9a78"/><circle cx="420" cy="470" r="140" fill="#7fae88"/><circle cx="700" cy="440" r="130" fill="#5f8f6e"/><rect x="560" y="120" width="160" height="260" fill="#b9a089"/><rect x="100" y="150" width="120" height="200" fill="#c9b9a3"/><circle cx="450" cy="120" r="80" fill="#e7eef5"/></g>`;
    // frame
    s+=`<path d="M0 0 H900 V600 H0Z M70 70 V530 H830 V70Z" fill="#f4efe6" fill-rule="evenodd" filter="url(#soft)"/>`;
    s+=`<rect x="440" y="60" width="20" height="480" fill="#f4efe6"/><rect x="60" y="290" width="780" height="20" fill="#f4efe6"/>`;
    // drops
    const drop=(x,y,k,trail=0)=>`<g transform="translate(${x} ${y}) scale(${k})">${trail?`<path d="M-8 -10 Q-9 ${trail*0.5} 0 ${trail} Q9 ${trail*0.5} 8 -10Z" fill="#ffffff" opacity=".3"/>`:''}<path d="M0 -46 C 22 -14 36 6 36 26 A36 36 0 0 1 -36 26 C -36 6 -22 -14 0 -46Z" fill="#cfe6f7" opacity=".45"/><path d="M0 -46 C 22 -14 36 6 36 26 A36 36 0 0 1 -36 26 C -36 6 -22 -14 0 -46Z" fill="none" stroke="#fff" stroke-width="4" opacity=".9"/><ellipse cx="-12" cy="14" rx="7" ry="12" fill="#fff" opacity=".9" transform="rotate(20 -12 14)"/><path d="M8 40 a24 24 0 0 0 16 -14" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></g>`;
    const drops=[[130,130,1.6,150],[300,100,1.1,0],[200,260,1.2,0],[330,220,2,0],[540,140,1.7,170],[690,110,1.2,0],[780,200,1.9,0],[600,330,1.3,0],[160,400,1.8,120],[360,420,1.2,0],[470,360,2.1,0],[680,430,1.7,110],[790,360,1.1,0],[260,500,1.3,0],[560,480,1.2,0],[800,500,1.5,0]];
    // tiny drops
    const tiny=[[90,240],[250,160],[410,150],[500,250],[620,60],[740,300],[120,500],[420,520],[690,520],[840,420],[400,300],[250,350]];
    s+=tiny.map(([x,y])=>drop(x,y,.5)).join('');
    s+=drops.map(([x,y,k,t])=>drop(x,y,k*0.78,t*0.6)).join('');
    return wrap(s,{bg:''});
  })();
  // 3: decorative ribbon bow
  const p3 = (() => {
    let s=`<ellipse cx="450" cy="300" rx="380" ry="260" fill="url(#gGlow)" opacity=".5"/>`;
    s+=L.shadowEllipse(450,555,240,20,.25);
    s+=`<g filter="url(#shadow)">`;
    // tails
    s+=`<path d="M420 320 L300 540 L350 520 L380 560 L460 350Z" fill="#b7312b"/><path d="M480 320 L600 540 L550 520 L520 560 L440 350Z" fill="#c43b32"/>`;
    // loops
    s+=`<path d="M450 300 C 360 130 130 60 110 220 C 100 340 330 360 450 300Z" fill="#d6453d"/>`;
    s+=`<path d="M450 300 C 540 130 770 60 790 220 C 800 340 570 360 450 300Z" fill="#d6453d"/>`;
    s+=`<path d="M440 300 C 360 190 220 130 160 200 C 140 260 300 330 440 300Z" fill="#a82f2a" opacity=".55"/>`;
    s+=`<path d="M460 300 C 540 190 680 130 740 200 C 760 260 600 330 460 300Z" fill="#a82f2a" opacity=".55"/>`;
    s+=`<path d="M300 150 C 220 150 150 180 135 215" stroke="#ff8a80" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/><path d="M600 150 C 680 150 750 180 765 215" stroke="#ff8a80" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/>`;
    // knot
    s+=`<rect x="390" y="240" width="120" height="120" rx="34" fill="#e0524a"/><path d="M405 262 Q450 244 495 262" stroke="#ff9a90" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`;
    s+=`</g>`;
    return wrap(s,{bg:L.bgPlain('#fff1d1','#f6d5a3')});
  })();
  // 4: archery bow, no arrow
  const p4 = (() => {
    let s=`<path d="M0 470 Q 300 420 600 460 T 900 440 V600 H0Z" fill="url(#gGrass)"/>`;
    s+=L.shadowEllipse(450,545,200,16,.2);
    s+=`<g transform="translate(450 300) rotate(0)" filter="url(#shadow)">`;
    // bow limbs (recurve) bulging left, string on right
    s+=`<path d="M90 -250 Q 50 -230 20 -180 Q -150 -90 -150 0 Q -150 90 20 180 Q 50 230 90 250" stroke="#7a4b2a" stroke-width="34" fill="none" stroke-linecap="round"/>`;
    s+=`<path d="M90 -250 Q 50 -230 20 -180 Q -150 -90 -150 0 Q -150 90 20 180 Q 50 230 90 250" stroke="url(#gWood)" stroke-width="26" fill="none" stroke-linecap="round"/>`;
    s+=`<path d="M60 -226 Q 30 -200 8 -164 Q -140 -86 -140 0" stroke="#f0c690" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`;
    // grip
    s+=`<rect x="-176" y="-64" width="54" height="128" rx="14" fill="#5e3b24"/><path d="M-176 -40 H-122 M-176 -16 H-122 M-176 8 H-122 M-176 32 H-122" stroke="#8a5a3b" stroke-width="5"/>`;
    // string
    s+=`<path d="M90 -250 V250" stroke="#f3ead2" stroke-width="6"/>`;
    s+=`<circle cx="90" cy="-250" r="12" fill="#c98a14"/><circle cx="90" cy="250" r="12" fill="#c98a14"/>`;
    s+=`</g>`;
    return wrap(s,{bg:L.bgSky()+L.cloud(700,110,1.1)+L.cloud(140,140,.9)});
  })();
  return [p1,p2,p3,p4];
};
