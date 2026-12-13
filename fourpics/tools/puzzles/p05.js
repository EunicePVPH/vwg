module.exports = (L) => {
  const {C, wrap, rect} = L;
  // 1: alphabet block on a play rug
  const p1 = wrap(
    L.bgPlain('#fff0cf','#f6d79a') +
    `<ellipse cx="450" cy="520" rx="330" ry="52" fill="#000" opacity=".12"/>` +
    L.letterBlock('A',450,300,1.72,'#e8505b',-5), {bg:''});
  // 2: flashcard
  const p2 = wrap(
    L.bgPlain('#d6f1ee','#8fd0cb') + L.rays(450,300,18,800,'#ffffff',.18) +
    L.letterCard('A',450,305,1.5,'#2a5ca8',4), {bg:''});

  // 3: concrete dam
  const conc='#c9c5bd', concD='#a8a399';
  const spill = (x) => `<g>
    <rect x="${x-34}" y="300" width="68" height="190" fill="#e8f4fb" opacity="0"/>
    <path d="M${x-26} 300 L${x+26} 300 L${x+34} 470 L${x-34} 470Z" fill="#dff1fb"/>
    <path d="M${x-12} 305 V460 M${x+10} 305 V462" stroke="#fff" stroke-width="6" opacity=".8"/>
  </g>`;
  const p3 = wrap(
    L.bgSky() + L.cloud(160,110,1.2) + L.cloud(720,90,1) +
    // far mountains/canyon sides
    `<path d="M-20 600 V150 Q80 120 150 230 L240 300 L240 600Z" fill="#9aa98a"/><path d="M920 600 V130 Q820 110 760 220 L660 300 L660 600Z" fill="#9aa98a"/>` +
    `<path d="M-20 600 V260 Q60 230 120 300 L200 380 L200 600Z" fill="#7a8f6a"/><path d="M920 600 V250 Q840 220 790 290 L700 380 L700 600Z" fill="#7a8f6a"/>` +
    // reservoir behind
    `<path d="M120 270 L780 270 L700 300 L200 300Z" fill="#4fb0e8"/>` +
    // dam wall
    `<g filter="url(#shadow)"><path d="M150 285 L750 285 L810 520 L90 520Z" fill="url(#gStone)"/>
      <path d="M150 285 L750 285 L752 300 L148 300Z" fill="#e5e1d8"/>
      <path d="M150 285 H750" stroke="#8d867a" stroke-width="5"/>
      ${[180,230,280,330,380,430,480,530,580,630,680,720].map(x=>`<path d="M${x} 285 v-24 M${x-30} 262 h60" stroke="#8d867a" stroke-width="0"/>`).join('')}
      <path d="M130 360 H770 M112 430 H788 M180 320 H720" stroke="#9c9486" stroke-width="3" opacity=".7"/>
      ${[320,450,580].map(x=>`<rect x="${x-40}" y="310" width="80" height="60" rx="8" fill="#6d665a"/>`).join('')}
    </g>` +
    spill(320)+spill(450)+spill(580) +
    // pillars / rails on top
    `<g stroke="#6d665a" stroke-width="5">${Array.from({length:13},(_,i)=>{const x=170+i*47;return `<path d="M${x} 285 V262"/>`}).join('')}<path d="M170 262 H730"/></g>` +
    // plunge pool & river
    `<path d="M0 520 Q150 490 300 520 T600 520 T900 520 V600 H0Z" fill="#4fb0e8"/><path d="M0 560 Q150 540 300 560 T600 560 T900 560 V600 H0Z" fill="#2a85c8"/>` +
    `<ellipse cx="320" cy="500" rx="60" ry="14" fill="#fff" opacity=".85"/><ellipse cx="450" cy="500" rx="60" ry="14" fill="#fff" opacity=".85"/><ellipse cx="580" cy="500" rx="60" ry="14" fill="#fff" opacity=".85"/>`, {bg:''});

  // 4: beaver dam
  const log = (x,y,w,rot,col='#8a5a3b') => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w/2}" y="-17" width="${w}" height="34" rx="17" fill="${col}"/><ellipse cx="${w/2-4}" cy="0" rx="9" ry="14" fill="#e0b080"/><path d="M${-w/2+24} -6 h${w-60} M${-w/2+30} 7 h${w-80}" stroke="#5e3b24" stroke-width="3" opacity=".5"/></g>`;
  const beaver = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#soft)">
    <path d="M-60 -20 Q-150 -10 -170 40 Q-150 90 -90 60Z" fill="#4a2f1e"/>
    <path d="M-150 20 l30 20 M-130 5 l36 28 M-160 50 l30 14" stroke="#2e1c11" stroke-width="3" opacity=".6"/>
    <ellipse cx="0" cy="-10" rx="86" ry="100" fill="#8a5a3b"/>
    <ellipse cx="0" cy="10" rx="52" ry="68" fill="#c9915e"/>
    <ellipse cx="-62" cy="30" rx="22" ry="40" fill="#7a4b2a" transform="rotate(14 -62 30)"/><ellipse cx="62" cy="30" rx="22" ry="40" fill="#7a4b2a" transform="rotate(-14 62 30)"/>
    <ellipse cx="-30" cy="110" rx="34" ry="14" fill="#6e4429"/><ellipse cx="30" cy="110" rx="34" ry="14" fill="#6e4429"/>
    <circle cx="-62" cy="-112" r="22" fill="#6e4429"/><circle cx="62" cy="-112" r="22" fill="#6e4429"/>
    <circle cx="0" cy="-82" r="68" fill="#9a6642"/>
    <ellipse cx="0" cy="-58" rx="40" ry="30" fill="#d9a979"/>
    <ellipse cx="0" cy="-72" rx="16" ry="11" fill="#2b2118"/>
    <rect x="-13" y="-52" width="12" height="28" rx="4" fill="#fff"/><rect x="1" y="-52" width="12" height="28" rx="4" fill="#fff"/>
    <path d="M0 -52 V-26" stroke="#d9d0c0" stroke-width="2"/>
    <circle cx="-30" cy="-98" r="8" fill="#2b2118"/><circle cx="30" cy="-98" r="8" fill="#2b2118"/><circle cx="-27" cy="-101" r="2.6" fill="#fff"/><circle cx="33" cy="-101" r="2.6" fill="#fff"/>
  </g>`;
  const p4 = wrap(
    L.bgSky() + L.cloud(150,110,1.1) + L.cloud(740,80,1.0) +
    L.hills(330,'#74c267','#5db05c') + L.tree(80,340,.8,'#3f9450') + L.tree(830,350,.9,'#3f9450') + L.tree(190,320,.5,'#3f9450') +
    // pond behind the dam
    `<path d="M0 330 Q450 300 900 330 V470 H0Z" fill="#4fb0e8"/><path d="M120 360 q40 -10 80 0 M600 350 q40 -10 80 0 M380 372 q40 -10 80 0" stroke="#bfe6fb" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    // stream in front
    `<path d="M0 500 H900 V600 H0Z" fill="#2a85c8"/><path d="M0 520 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V600 H0Z" fill="#4fb0e8"/>` +
    // dam of logs
    `<g filter="url(#shadow)">${log(190,470,300,-2)}${log(480,478,300,2)}${log(740,470,300,-1)}${log(120,436,260,3)}${log(370,436,300,-2)}${log(640,438,300,2)}${log(820,430,240,-3)}${log(250,402,260,-3,'#7a4b2a')}${log(540,398,300,2,'#7a4b2a')}${log(780,395,220,-2,'#7a4b2a')}${log(450,500,340,0,'#6e4429')}</g>` +
    `<g stroke="#8a5a3b" stroke-width="9" stroke-linecap="round">${[[70,420,40,370],[130,400,110,350],[700,400,720,352],[860,410,850,360],[340,398,330,356]].map(([a,b,c,d])=>`<path d="M${a} ${b} L${c} ${d}"/>`).join('')}</g>` +
    beaver(480,340,1.0), {bg:''});
  return [p1,p2,p3,p4];
};
