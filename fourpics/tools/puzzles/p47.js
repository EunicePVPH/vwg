module.exports = (L) => {
  const C = L.C;
  const hexes=(o=.12,col='#f2b632')=>{ let s=''; for(let r=0;r<5;r++) for(let c=0;c<9;c++){ const x=c*104+(r%2?52:0)-10, y=r*90+10; s+=`<polygon points="${[0,1,2,3,4,5].map(i=>{const a=(60*i-30)*Math.PI/180;return (x+Math.cos(a)*50).toFixed(0)+','+(y+Math.sin(a)*50).toFixed(0)}).join(' ')}" fill="none" stroke="${col}" stroke-width="5" opacity="${o}"/>`; } return s; };
  const defs=`<defs><linearGradient id="pic47h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd24a"/><stop offset=".55" stop-color="#f0a21e"/><stop offset="1" stop-color="#c97a0e"/></linearGradient><linearGradient id="pic47c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fd1c5"/><stop offset="1" stop-color="#1f9a98"/></linearGradient></defs>`;
  // ---- 1: honey jar ----
  const p1 = () => {
    let s = L.bgPlain('#fff1cf','#f7d58e') + defs + hexes(.2,'#f0b23a');
    s += L.shadowEllipse(450,548,200,20,.25);
    s += `<g filter="url(#shadow)"><path d="M330 150 H570 V190 Q 650 215 660 300 V 470 Q 660 545 590 545 H310 Q 240 545 240 470 V300 Q 250 215 330 190Z" fill="#e9f4f7" opacity=".85"/>`;
    s += `<path d="M262 300 Q 268 232 340 210 H560 Q 632 232 638 300 V470 Q 638 524 586 524 H314 Q 262 524 262 470Z" fill="url(#pic47h)"/>`;
    s += `<path d="M262 300 Q 268 232 340 210 H560 Q 632 232 638 300 Q 560 275 450 290 Q 340 305 262 300Z" fill="#ffe27a" opacity=".5"/>`;
    s += `<path d="M290 270 Q 280 380 292 470" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".45"/>`;
    s += `<rect x="318" y="108" width="264" height="56" rx="14" fill="#b97b3f"/><rect x="318" y="108" width="264" height="18" rx="9" fill="#d9a066"/></g>`;
    // drip on side
    s += `<path d="M560 212 Q 585 214 590 245 Q 598 290 574 296 Q 560 296 560 270Z" fill="#f2b632"/><circle cx="574" cy="296" r="2" fill="none"/>`;
    // twine
    s += `<path d="M322 164 H578" stroke="#e6cf9f" stroke-width="10" stroke-linecap="round"/>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 2: dipper dripping ----
  const p2 = () => {
    let s = L.bgPlain('#fff4dc','#f4d9a0') + defs;
    s += L.shadowEllipse(450,566,250,16,.22);
    // bowl
    s += `<g filter="url(#shadow)"><path d="M190 470 H710 Q 700 570 620 578 H280 Q 200 570 190 470Z" fill="#3d7fd6"/><ellipse cx="450" cy="470" rx="260" ry="34" fill="#2a5ca8"/><ellipse cx="450" cy="470" rx="236" ry="24" fill="url(#pic47h)"/><ellipse cx="400" cy="466" rx="90" ry="8" fill="#ffe27a" opacity=".6"/></g>`;
    // strand
    s += `<path d="M405 300 Q 420 296 428 310 L 430 410 Q 430 462 422 466 L 404 466 Q 396 450 398 410 L 400 320 Q 400 304 405 300Z" fill="url(#pic47h)"/>`;
    s += `<ellipse cx="415" cy="470" rx="46" ry="11" fill="#ffd24a" opacity=".85"/><path d="M520 250 q 16 30 0 44 q -16 -14 0 -44Z" fill="url(#pic47h)" transform="translate(-80 40)"/>`;
    // dipper
    s += `<g transform="translate(450 235) rotate(26)"><rect x="-12" y="-330" width="24" height="290" rx="12" fill="#c58b52"/><rect x="-12" y="-330" width="9" height="290" rx="4" fill="#e0aa6f"/>`;
    s += `<ellipse cx="0" cy="0" rx="70" ry="82" fill="#d9a066"/>`;
    [-44,-12,22,52].forEach(y=> s += `<ellipse cx="0" cy="${y}" rx="72" ry="11" fill="#a8703d" opacity=".75"/>`);
    s += `<path d="M-64 6 Q -66 -60 0 -62 Q 66 -60 64 6 Q 66 76 0 86 Q -66 76 -64 6Z" fill="url(#pic47h)" opacity=".92"/>`;
    s += `<path d="M-46 -20 Q -48 -44 -20 -50" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/></g>`;
    // drops
    s += `<path d="M612 240 q 20 36 0 52 q -20 -16 0 -52Z M300 330 q 14 26 0 38 q -14 -12 0 -38Z" fill="#f2b632" opacity="0"/>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 3: plastic comb ----
  const p3 = () => {
    let s = L.bgPlain('#e8f5fb','#bfe3f2') + defs;
    s += L.shadowEllipse(450,500,330,22,.22);
    s += `<g filter="url(#shadow)" transform="rotate(-6 450 300)"><path d="M120 190 Q 120 150 160 150 H740 Q 780 150 780 190 V 270 H120Z" fill="url(#pic47c)"/>`;
    for(let i=0;i<16;i++){ const x=128+i*40.5; s+=`<rect x="${x}" y="260" width="26" height="${i%2?170:200}" rx="13" fill="#1f9a98"/>`; }
    s += `<rect x="120" y="240" width="660" height="50" fill="url(#pic47c)"/>`;
    s += `<rect x="150" y="165" width="600" height="22" rx="11" fill="#fff" opacity=".4"/>`;
    for(let i=0;i<16;i++){ const x=128+i*40.5; s+=`<rect x="${x+4}" y="290" width="7" height="${(i%2?170:200)-50}" rx="3.5" fill="#fff" opacity=".28"/>`; }
    s += `<circle cx="190" cy="215" r="16" fill="#1a8180"/><circle cx="710" cy="215" r="16" fill="#1a8180"/></g>`;
    return L.wrap(s,{bg:''});
  };
  // ---- 4: person combing hair ----
  const p4 = () => {
    let s = L.bgPlain('#d6efe9','#a9d9d0') + defs;
    s += `<circle cx="450" cy="250" r="250" fill="#fff" opacity=".35"/>`;
    s += L.bust(450,235,1.5,{shirt:'#f08fa7',style:'long',hair:'#a5532b',skin:C.skin[1]});
    // comb in hair, held by raised hand
    s += `<g transform="translate(545 290) rotate(4)"><rect x="-50" y="-14" width="100" height="30" rx="12" fill="#4fd1c5"/>${Array.from({length:10},(_,k)=>`<rect x="${-46+k*10}" y="10" width="6" height="86" rx="3" fill="#4fd1c5"/>`).join('')}</g>`;
    s += L.arm(640,460,-35,150,-158,213,'#f08fa7',46,C.skin[1]);
    return L.wrap(s,{bg:''});
  };
  return [p1(),p2(),p3(),p4()];
};
