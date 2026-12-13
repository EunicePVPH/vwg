module.exports = (L) => {
  const {C, wrap, rect} = L;
  const note=(x,y,s=1,c='#f2b632',rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="17" ry="12" transform="rotate(-20)"/><rect x="12" y="-62" width="6" height="62"/><path d="M12 -62 q 28 6 24 38 q -6 -20 -24 -22Z"/></g>`;
  // 1: hands playing a tambourine
  const p1 = (() => {
    let s='';
    s+=`<circle cx="470" cy="300" r="300" fill="url(#gGlow)" opacity=".4"/>`;
    s+=`<g transform="translate(470 300) scale(1.12)" filter="url(#shadow)">`;
    s+=`<circle r="200" fill="#c58b52"/><circle r="200" fill="url(#gWood)"/><circle r="152" fill="#fff4dc"/><circle r="152" fill="none" stroke="#a8703d" stroke-width="6"/>`;
    s+=`<circle r="152" fill="#e9d3a6" opacity=".35"/>`;
    // jingle slots
    for(let i=0;i<6;i++){ const a=i*60+20; s+=`<g transform="rotate(${a}) translate(176 0)"><rect x="-26" y="-12" width="52" height="24" rx="12" fill="#6e4524"/><circle cx="-8" cy="-3" r="19" fill="url(#gGold)"/><circle cx="12" cy="3" r="19" fill="url(#gGold)"/><circle cx="-8" cy="-3" r="7" fill="#c98a14"/><circle cx="12" cy="3" r="7" fill="#c98a14"/></g>`; }
    // ribbons
    s+=`<path d="M-120 -128 q-30 90 -10 160 l30 -10 q-10 -70 20 -130Z" fill="#d6453d" transform="rotate(-8)"/><path d="M-130 -110 q-50 70 -40 150 l26 -8 q-10 -70 24 -130Z" fill="#3d7fd6" transform="rotate(-8)" opacity=".95"/>`;
    s+=`</g>`;
    // holding hand: arm from bottom-left
    s+=L.arm(60,610,-35,260,-70,100,'#3d7fd6',58,C.skin[1]);
    // striking hand from upper right with motion arcs
    s+=`<g stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"><path d="M610 330 q40 -30 60 -80"/><path d="M640 350 q60 -40 82 -110"/><path d="M590 380 q20 -10 30 -30"/></g>`;
    s+=L.arm(900,60,155,250,125,170,'#d6453d',58,C.skin[2]);
    return wrap(s,{bg:L.bgPlain('#ffe9bd','#f9b56a')});
  })();
  // 2: choir singing
  const p2 = (() => {
    let s=`<rect x="0" y="0" width="900" height="600" fill="#f6dfb2"/>`;
    // arched backdrop
    s+=`<path d="M60 600 V240 Q60 40 450 40 Q840 40 840 240 V600Z" fill="#fff3d2" opacity=".6"/>`;
    const robe=['#8e2b3a','#8e2b3a'];
    const skins=[C.skin[1],C.skin[3],C.skin[0],C.skin[2],C.skin[4],C.skin[1],C.skin[3]];
    const hairs=['#3b2a20','#1d1d22','#b9b2a5','#5e3b24','#1d1d22','#6b4228','#222'];
    const styles=['short','curly','long','bun','short','long','beard'];
    // back row
    [170,310,450,590,730].forEach((x,i)=>{ s+=L.person(x,395,0.78,{robe:true,shirt:'#8e2b3a',skin:skins[i],hair:hairs[i],style:styles[i],mouth:'open',shadow:false,armL:[95,40,80,30],armR:[85,40,100,30]}); });
    s+=`<rect x="0" y="352" width="900" height="250" fill="#a8703d"/><rect x="0" y="352" width="900" height="14" fill="#d9a066"/>`;
    // front row
    [110,240,380,520,660,790].forEach((x,i)=>{ s+=L.person(x,590,0.92,{robe:true,shirt:'#2a5ca8',skin:skins[(i+2)%7],hair:hairs[(i+3)%7],style:styles[(i+1)%7],mouth:'open',shadow:false,armL:[95,40,80,30],armR:[85,40,100,30]}); });
    // white stole collars + book hints via front riser
    s+=`<rect x="0" y="462" width="900" height="140" fill="#7a4b2a"/><rect x="0" y="462" width="900" height="12" fill="#a8703d"/>`;
    s+=note(60,170,1.1)+note(840,120,1)+note(450,50,.9,'#d6453d');
    return wrap(s,{bg:L.bgPlain('#f6dfb2','#f6dfb2')});
  })();
  // 3: congregation raising hands
  const p3 = (() => {
    let s=`<path d="M100 600 V230 Q100 60 250 60 Q400 60 400 230 V600Z" fill="#6aa9de"/><path d="M500 600 V230 Q500 60 650 60 Q800 60 800 230 V600Z" fill="#e8a24a"/>`;
    s+=`<path d="M250 60 V600 M100 330 H400 M500 330 H800 M650 60 V600" stroke="#8d6a4a" stroke-width="10"/>`;
    s+=`<ellipse cx="450" cy="330" rx="420" ry="260" fill="url(#gGlow)" opacity=".5"/>`;
    s+=`<rect x="0" y="470" width="900" height="130" fill="#b57b42"/>`;
    const up={armL:[-120,70,-100,66],armR:[-60,70,-80,66],eyes:'closed'};
    const skins=[C.skin[1],C.skin[3],C.skin[0],C.skin[2],C.skin[4],C.skin[1]];
    const shirts=['#d6453d','#4caf6a','#7e5bc0','#f0883e','#3d7fd6','#e0a82e'];
    [[330,560,.75,0],[570,560,.75,1],[90,560,.72,2],[810,560,.72,3]].forEach(([x,y,k,i])=>{ s+=L.person(x,y,k,{...up,shirt:shirts[i],skin:skins[i],hair:['#3b2a20','#222','#b9b2a5','#5e3b24'][i],style:['short','curly','long','bun'][i],shadow:false,legs:false}); });
    [[200,660,1.05,4],[450,660,1.1,5],[700,660,1.05,1]].forEach(([x,y,k,i])=>{ s+=L.person(x,y,k,{...up,shirt:shirts[(i+2)%6],skin:skins[(i+1)%6],hair:['#3b2a20','#222','#5e3b24','#b9b2a5','#1d1d22','#6b4228'][i],style:['short','long','beard','bun','short','curly'][i],shadow:false,legs:false}); });
    return wrap(s,{bg:L.bgPlain('#fff0cf','#f9d9a0')});
  })();
  // 4: pair of cymbals
  const p4 = (() => {
    let s='';
    s+=`<g stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"><path d="M450 120 V40"/><path d="M370 150 L330 80"/><path d="M530 150 L570 80"/><path d="M450 480 V560"/><path d="M370 450 L330 520"/><path d="M530 450 L570 520"/></g>`;
    const cym=(cx,cy,rot,flip)=>`<g transform="translate(${cx} ${cy}) rotate(${rot})" filter="url(#shadow)"><circle r="196" fill="url(#gGold)"/><circle r="196" fill="none" stroke="#b97d10" stroke-width="6"/><circle r="165" fill="none" stroke="#fff3b0" stroke-width="5" opacity=".6"/><circle r="120" fill="none" stroke="#c98a14" stroke-width="5" opacity=".5"/><circle r="64" fill="#f7c944"/><circle r="64" fill="none" stroke="#b97d10" stroke-width="5"/><circle r="26" fill="#c98a14"/><path d="M-170 -60 A180 180 0 0 1 -60 -170" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".6"/></g>`;
    s+=cym(235,310,-12)+cym(665,290,12);
    // straps and hands from sides at the dome
    s+=`<path d="M240 310 q-80 40 -140 140" stroke="#c43b32" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M660 290 q80 40 140 140" stroke="#c43b32" stroke-width="22" stroke-linecap="round" fill="none"/>`;
    s+=L.arm(-10,640,-60,210,-35,120,'#3d7fd6',52,C.skin[1]);
    s+=L.arm(910,640,240,210,215,120,'#d6453d',52,C.skin[3]);
    // burst
    s+=`<g transform="translate(450 300)">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0 -40 L0 -90" stroke="#fff" stroke-width="12" stroke-linecap="round" transform="rotate(${i*45})" opacity=".0"/>`).join('')}</g>`;
    return wrap(s,{bg:L.bgSpot('#fff4d8','#f3a860')});
  })();
  return [p1,p2,p3,p4];
};
