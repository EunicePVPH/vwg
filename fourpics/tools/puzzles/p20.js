const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  const drops = (cx,cy,n,seed,spread=120) => { const r=H.rng(seed); let s=''; for(let i=0;i<n;i++){ const a=r()*Math.PI*2, d=60+r()*spread; s+=`<ellipse cx="${H.f(cx+Math.cos(a)*d)}" cy="${H.f(cy+Math.sin(a)*d*0.8)}" rx="6" ry="9" fill="#d8f0ff" opacity=".9"/>`; } return s; };
  // 1: calm shallow river
  const p1 = (() => {
    let s = L.cloud(140,100,1.1)+L.cloud(760,80,0.9);
    s += `<path d="M0 250 Q 180 190 340 235 T 640 220 T 900 240 V600 H0Z" fill="#74c267"/>`;
    s += L.tree(90,300,0.9)+L.tree(810,310,0.85)+L.tree(190,285,0.6)+L.tree(720,290,0.6);
    s += `<path d="M0 330 Q 200 290 400 330 T 900 320 V600 H0Z" fill="url(#gGrass)"/>`;
    const cx = y => 450+70*Math.sin((y-235)/365*Math.PI*1.1);
    const hw = y => 10+Math.pow((y-235)/365,1.5)*440;
    let left='',right=[];
    for(let y=235;y<=600;y+=10){ left+=(y>235?' L':'M')+H.f(cx(y)-hw(y))+' '+y; right.push(H.f(cx(y)+hw(y))+' '+y); }
    const river=left+' L'+right.reverse().join(' L')+'Z';
    s += `<defs><linearGradient id="pic20-riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6eaf2"/><stop offset="1" stop-color="#4fbfd0"/></linearGradient><clipPath id="pic20-clip"><path d="${river}"/></clipPath></defs>`;
    s += `<path d="${river}" fill="#8d867a" transform="translate(0 6)"/><path d="${river}" fill="url(#pic20-riv)"/>`;
    s += `<g clip-path="url(#pic20-clip)">`;
    const r=H.rng(4);
    for(let i=0;i<90;i++){ const y=245+r()*355; const k=(y-235)/365; const x=cx(y)+(r()*2-1)*hw(y); const rx=(8+r()*16)*(0.3+k*1.4); s+=`<ellipse cx="${H.f(x)}" cy="${H.f(y)}" rx="${H.f(rx)}" ry="${H.f(rx*0.55)}" fill="${['#b9a98a','#9c9486','#cdbf9e','#8d867a'][i%4]}" opacity=".65"/>`; }
    for(let i=0;i<7;i++){ const y=270+r()*320; const k=(y-235)/365; const x=cx(y)+(r()*2-1)*hw(y)*0.8; const w=(30+r()*50)*(0.4+k); s+=`<path d="M${H.f(x-w/2)} ${H.f(y)} q ${H.f(w/4)} -8 ${H.f(w/2)} 0 t ${H.f(w/2)} 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`; }
    s += `</g>`;
    // reeds
    const reed=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})" stroke="#2f8a4d" stroke-width="7" stroke-linecap="round" fill="none"><path d="M0 0 Q-6 -60 -20 -100"/><path d="M0 0 Q4 -70 6 -120"/><path d="M0 0 Q12 -50 32 -90"/></g>`;
    s += reed(110,580,1.1)+reed(60,520,0.9)+reed(830,590,1.2)+reed(880,520,0.9);
    return L.wrap(s,{});
  })();
  // 2: church baptismal pool
  const p2 = (() => {
    let s = L.rect(0,0,900,380,'#f6e8cc')+L.rect(0,380,900,220,'#c9b48c');
    for(let x=0;x<900;x+=60) s+=L.rect(x,0,3,380,'#00000010');
    s += L.rays(450,230,16,600,'#fff7c2',.22);
    // niche + cross
    s += `<path d="M300 380 V170 Q300 40 450 40 Q600 40 600 170 V380Z" fill="#fff8e6"/><path d="M300 380 V170 Q300 40 450 40 Q600 40 600 170 V380" fill="none" stroke="#b9a37a" stroke-width="12"/>`;
    s += `<g filter="url(#soft)"><rect x="436" y="86" width="28" height="210" rx="4" fill="url(#gWood)"/><rect x="386" y="130" width="128" height="28" rx="4" fill="url(#gWood)"/></g>`;
    s += `<path d="M0 380 H900" stroke="#00000018" stroke-width="6"/>`;
    // pool: back wall of basin, water, front wall
    s += `<path d="M190 388 H710 L780 480 H120Z" fill="#6f94b8"/>`;
    s += `<path d="M205 400 H695 L760 480 H140Z" fill="url(#gWater)"/>`;
    s += `<path d="M205 400 H695 L760 480 H140Z" fill="#fff" opacity=".12"/>`;
    s += [[260,430,100],[430,420,130],[560,450,90],[330,462,70]].map(p=>`<path d="M${p[0]} ${p[1]} h${p[2]}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`).join('');
    s += `<g filter="url(#shadow)"><rect x="100" y="476" width="700" height="96" rx="10" fill="url(#gStone)"/></g>`;
    s += `<rect x="100" y="476" width="700" height="18" rx="9" fill="#e6dfd0"/>`;
    for(let x=100;x<800;x+=70) s+=L.rect(x,494,3,78,'#00000018');
    s += L.rect(100,532,700,3,'#00000018');
    // steps at side of pool
    s += `<g filter="url(#soft)"><rect x="640" y="420" width="120" height="14" rx="4" fill="#e6dfd0"/><rect x="660" y="436" width="110" height="14" rx="4" fill="#d9d1c0"/><rect x="680" y="452" width="100" height="14" rx="4" fill="#cdc5b4"/></g>`;
    // rails
    s += `<g stroke="#c0c6cc" stroke-width="9" stroke-linecap="round" fill="none"><path d="M650 470 V400 Q650 380 670 380 H690"/></g>`;
    return L.wrap(s,{bg:''});
  })();
  // 3: person being immersed with assistance
  const p3 = (() => {
    let s = L.rect(0,0,900,600,'#d3ecf0');
    for(let x=0;x<900;x+=60) s+=L.rect(x,0,3,600,'#00000010');
    s += L.rays(450,200,14,700,'#fff7c2',.25);
    // pastor
    s += '<g transform="translate(0 -70)">';
    s += L.person(620,650,1.1,{robe:true,shirt:'#2a5ca8',sleeve:'#2a5ca8',skin:C.skin[3],hair:'#1d1d22',style:'beard',armL:[170,118,175,118],armR:[-50,70,-80,60],shadow:false});
    // person leaning back, pivot at hips
    s += `<g transform="translate(400 470) rotate(-70)">${L.person(0,104,0.95,{robe:true,shirt:'#ffffff',sleeve:'#ffffff',skin:C.skin[1],hair:'#6b3f27',style:'long',eyes:'closed',mouth:'flat',armL:[70,50,-15,45],armR:[110,50,209,47],shadow:false})}</g>`;
    // water
    s += `<rect x="0" y="470" width="900" height="260" fill="#2f95d6" opacity=".72"/>`;
    s += `<path d="M0 470 Q 60 462 130 470 T 260 470 T 400 470 T 540 470 T 680 470 T 820 470 T 960 470" stroke="#fff" stroke-width="6" fill="none" opacity=".75" stroke-linecap="round"/>`;
    s += drops(270,440,8,3,70);
    s += '</g>';
    return L.wrap(s,{bg:''});
  })();
  // 4: person emerging from the water, arms raised
  const p4 = (() => {
    let s = L.rect(0,0,900,600,'url(#gDawn)')+L.sun(450,170,60)+L.rays(450,170,16,800,'#fff7c2',.25);
    s += `<path d="M0 330 Q 150 270 300 320 T 600 300 T 900 320 V600 H0Z" fill="#4fa456"/>`+L.tree(90,340,0.9)+L.tree(800,345,1.0)+L.tree(200,330,0.6)+L.tree(710,330,0.6);
    s += `<rect x="0" y="380" width="900" height="220" fill="url(#gWater)"/>`;
    s += L.person(450,640,1.5,{robe:true,shirt:'#ffffff',sleeve:'#ffffff',skin:C.skin[2],hair:'#2b2118',style:'curly',mouth:'open',armL:[-125,75,-95,70],armR:[-55,75,-85,70],shadow:false});
    // water around waist
    s += `<rect x="0" y="470" width="900" height="140" fill="#2f95d6" opacity=".78"/>`;
    s += `<path d="M0 470 Q 60 458 120 470 T 240 470 T 360 470 T 480 470 T 600 470 T 720 470 T 840 470 T 960 470" stroke="#fff" stroke-width="6" fill="none" opacity=".8" stroke-linecap="round"/>`;
    s += `<ellipse cx="450" cy="486" rx="180" ry="20" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/><ellipse cx="450" cy="492" rx="260" ry="30" fill="none" stroke="#fff" stroke-width="4" opacity=".4"/>`;
    s += drops(450,300,18,8,230);
    return L.wrap(s,{bg:''});
  })();
  return [p1,p2,p3,p4];
};
