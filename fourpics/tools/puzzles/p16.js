const H = require('./_h_g3.js');
module.exports = (L) => {
  const C = L.C;
  // 1: ram's horn
  const p1 = (() => {
    let s = L.rays(620,230,16,900,'#fff4c0',.18) ;
    const P=[[170,350],[360,540],[580,430],[730,170]];
    const t = H.taper(P,34,150,{pw:2.0});
    const hl = H.taper(P,34,150,{pw:2.0,off:-0.22,wf:0.22});
    s += H.wave(540,8,160,0.5,'#c9a46a','opacity=".0"');
    s += `<g filter="url(#shadow)"><path d="${t.d}" fill="#a8723a"/></g>`;
    // darker underside
    const un = H.taper(P,34,150,{pw:2.0,off:0.3,wf:0.34});
    s += `<path d="${un.d}" fill="#6e4524" opacity=".7"/>`;
    s += `<path d="${hl.d}" fill="#e9c58c" opacity=".75"/>`;
    // ridges
    for(const t0 of [0.22,0.4,0.58,0.76]){ const p=H.bez(P,t0), d=H.bezD(P,t0), m=Math.hypot(d[0],d[1]); const w=(34+116*Math.pow(t0,2.0))/2; const nx=-d[1]/m, ny=d[0]/m; s+=`<path d="M${H.f(p[0]+nx*w*0.9)} ${H.f(p[1]+ny*w*0.9)} L${H.f(p[0]-nx*w*0.9)} ${H.f(p[1]-ny*w*0.9)}" stroke="#5e3b24" stroke-width="5" opacity=".35" stroke-linecap="round"/>`; }
    // bell opening
    const e=t.end; s+=`<g transform="translate(${H.f(e.x)} ${H.f(e.y)}) rotate(${H.f(e.ang)})"><ellipse cx="0" cy="0" rx="26" ry="${H.f(e.w/2)}" fill="#c58b52"/><ellipse cx="4" cy="0" rx="19" ry="${H.f(e.w/2-9)}" fill="#3a2214"/></g>`;
    // mouthpiece
    const st=t.start; s+=`<g transform="translate(${H.f(st.x)} ${H.f(st.y)}) rotate(${H.f(st.ang)})"><ellipse cx="0" cy="0" rx="10" ry="19" fill="#5e3b24"/><ellipse cx="-3" cy="0" rx="5" ry="9" fill="#2a170c"/></g>`;
    return L.wrap(s,{bg:L.bgDawn()+L.sun(130,120,60)});
  })();
  // 2: fortified city walls
  const p2 = (() => {
    let s = L.cloud(170,100,1.1)+L.cloud(760,150,0.9);
    s += L.rect(0,520,900,80,'url(#gGrass)');
    const stone = 'url(#gStone)';
    const brick = (x,y,w,h) => { let b=''; for(let yy=y+36,r=0;yy<y+h;yy+=36,r++){ b+=L.rect(x,yy,w,3,'#00000016'); for(let xx=x+(r%2)*30;xx<x+w;xx+=60) b+=L.rect(xx,yy,3,36,'#00000012'); } return b; };
    // main wall
    s += `<g filter="url(#shadow)"><rect x="40" y="300" width="820" height="240" fill="${stone}"/>`+H.merlons(40,860,300,52,32,40,'#cbc4b6')+`</g>`;
    s += brick(40,300,820,240);
    // towers
    for(const x of [60,700]){ s += `<g filter="url(#shadow)"><rect x="${x}" y="170" width="140" height="370" fill="${stone}"/>`+H.merlons(x-8,x+148,170,40,22,40,'#cbc4b6')+`<rect x="${x-10}" y="166" width="160" height="14" fill="#a79f90"/></g>`; s += brick(x,170,140,370); s+=`<path d="M${x+55} 270 V240 Q${x+55} 222 ${x+70} 222 Q${x+85} 222 ${x+85} 240 V270Z" fill="#2b2230"/>`; }
    // gate tower
    s += `<g filter="url(#shadow)"><rect x="340" y="215" width="220" height="325" fill="${stone}"/>`+H.merlons(330,570,215,44,22,44,'#cbc4b6')+`<rect x="330" y="211" width="240" height="14" fill="#a79f90"/></g>`;
    s += brick(340,215,220,325);
    s += `<path d="M395 540 V430 Q395 380 450 380 Q505 380 505 430 V540Z" fill="#6e4524"/><path d="M450 380 V540 M395 470 H505" stroke="#3a2214" stroke-width="5"/><path d="M395 540 V430 Q395 380 450 380 Q505 380 505 430 V540" fill="none" stroke="#8d867a" stroke-width="12"/>`;
    s += `<path d="M420 290 V265 Q420 250 435 250 Q450 250 450 265 V290Z M470 290 V265 Q470 250 485 250 Q500 250 500 265 V290Z" fill="#2b2230" opacity=".0"/>`;
    s += `<path d="M435 300 V272 Q435 255 450 255 Q465 255 465 272 V300Z" fill="#2b2230"/>`;
    // flags
    s += `<rect x="448" y="120" width="5" height="95" fill="${C.brownD}"/><path d="M453 122 L510 140 L453 160Z" fill="${C.red}"/>`;
    return L.wrap(s,{});
  })();
  // 3: people marching in a line around a city
  const p3 = (() => {
    let s = L.cloud(150,90,1)+L.cloud(780,120,1.2);
    s += `<path d="M0 270 Q 200 200 450 230 T 900 250 V600 H0Z" fill="#7fc66b"/>`;
    s += `<path d="M0 300 Q 300 250 600 290 T 900 300 V600 H0Z" fill="url(#gGrass)"/>`;
    // path ellipse
    s += `<ellipse cx="450" cy="400" rx="385" ry="160" fill="none" stroke="#e8cf9a" stroke-width="46"/>`;
    // city
    s += `<g transform="translate(450 395)" filter="url(#soft)"><rect x="-170" y="-130" width="340" height="110" fill="url(#gStone)"/>`+H.merlons(-170,170,-130,34,18,24,'#cbc4b6')+`<rect x="-200" y="-170" width="70" height="150" fill="url(#gStone)"/>`+H.merlons(-204,-126,-170,22,10,22,'#cbc4b6')+`<rect x="130" y="-170" width="70" height="150" fill="url(#gStone)"/>`+H.merlons(126,204,-170,22,10,22,'#cbc4b6')+`<path d="M-30 -20 V-70 Q-30 -95 0 -95 Q30 -95 30 -70 V-20Z" fill="#6e4524"/><rect x="-20" y="-160" width="40" height="30" fill="#e0aa6f"/></g>`;
    // people in a line along the front arc
    const cols=[C.red,C.blue,C.green,C.purple,C.orange,C.teal,C.pink,C.blueD];
    const sk=[C.skin[1],C.skin[2],C.skin[0],C.skin[3],C.skin[1],C.skin[2],C.skin[0]];
    const hair=['#3b2a20','#2b2118','#5a3a22','#1d1d22','#4a3220','#3b2a20','#2b2118'];
    const ppl=[]; const n=7;
    for(let i=0;i<n;i++){ const th=(22+i*(136/(n-1)))*Math.PI/180; const x=450+Math.cos(th)*385, y=400+Math.sin(th)*160+8; const sc=0.38+0.22*Math.sin(th); ppl.push({x,y,sc,i}); }
    ppl.sort((a,b)=>a.y-b.y);
    for(const p of ppl){ const i=p.i; const raise = (i===0||i===3||i===6);
      s += L.person(p.x,p.y,p.sc,{robe:true,shirt:cols[i],skin:sk[i],hair:hair[i],style:i%3===0?'beard':'short',});
      if(raise){ // horn held to mouth: small tapered horn near hand
      }
    }
    return L.wrap(s,{});
  })();
  // 4: collapsed stone walls
  const p4 = (() => {
    let s = L.rect(0,0,900,600,'url(#gDawn)');
    s += L.cloud(160,90,1.1,'#f7ead2',.8)+L.cloud(740,70,0.9,'#f7ead2',.8);
    s += `<path d="M0 470 Q 300 430 600 470 T 900 460 V600 H0Z" fill="#d9b877"/><rect x="0" y="500" width="900" height="100" fill="url(#gSand)"/>`;
    const stone='url(#gStone)';
    // left wall stub with jagged top
    s += `<g filter="url(#shadow)"><path d="M0 520 V290 H60 L80 320 H130 L150 370 H200 L235 420 L280 440 V520Z" fill="${stone}"/></g>`;
    for(let y=330;y<520;y+=44) s+=L.rect(0,y,230,3,'#00000016');
    // right wall stub with a tower stump
    s += `<g filter="url(#shadow)"><path d="M900 520 V270 H820 L800 310 H760 L730 360 H690 L650 420 L610 450 V520Z" fill="${stone}"/></g>`;
    for(let y=310;y<520;y+=44) s+=L.rect(660,y,240,3,'#00000016');
    // rubble pile
    const r=H.rng(11); const cols=['#b9b2a5','#a39c8f','#cfc8ba','#8d867a','#c1baab'];
    const pile=[];
    for(let i=0;i<46;i++){ const x=180+r()*540; const peak=Math.max(0,1-Math.abs(x-450)/300); const y=520-peak*(130+r()*80)*(0.45+r()*0.7)-r()*40; pile.push({x,y,w:42+r()*62,h:26+r()*34,a:(r()-0.5)*80,c:cols[i%5]}); }
    pile.sort((a,b)=>a.y-b.y);
    s += L.shadowEllipse(450,535,350,22,.25);
    for(const p of pile) s+=`<rect x="${H.f(-p.w/2)}" y="${H.f(-p.h/2)}" width="${H.f(p.w)}" height="${H.f(p.h)}" rx="7" fill="${p.c}" transform="translate(${H.f(p.x)} ${H.f(p.y)}) rotate(${H.f(p.a)})" stroke="#00000022" stroke-width="2"/>`;
    // fallen big blocks
    s += `<g transform="translate(330 505) rotate(-14)" filter="url(#soft)"><rect x="-70" y="-35" width="140" height="70" rx="8" fill="#cfc8ba"/><rect x="-70" y="-35" width="140" height="14" rx="6" fill="#fff" opacity=".25"/></g>`;
    s += `<g transform="translate(590 515) rotate(18)" filter="url(#soft)"><rect x="-62" y="-30" width="124" height="60" rx="8" fill="#b9b2a5"/></g>`;
    // dust
    s += `<g fill="#f3e6cc" opacity=".55"><ellipse cx="420" cy="360" rx="120" ry="48"/><ellipse cx="500" cy="330" rx="90" ry="40"/><ellipse cx="350" cy="420" rx="70" ry="30"/><ellipse cx="560" cy="400" rx="80" ry="30"/></g>`;
    return L.wrap(s,{bg:''});
  })();
  return [p1,p2,p3,p4];
};
