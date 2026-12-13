module.exports = (L) => {
  const {C, wrap, rect} = L;
  const waves = (y, c1, c2, amp=14) => {
    const wv = (yy, col, ph) => { let d=`M0 ${yy}`; for(let x=0;x<=900;x+=100){ d+=` q 25 ${-amp*(ph?-1:1)} 50 0 t 50 0`; } return `<path d="${d} V600 H0Z" fill="${col}"/>`; };
    return wv(y,c1,0)+wv(y+40,c2,1);
  };
  const rain = (n, seed=3, col='#cfe6fb', op=.8, len=46) => { let s=''; let sd=seed; const r=()=>(sd=(sd*9301+49297)%233280)/233280; for(let i=0;i<n;i++){ const x=r()*980-40, y=r()*620-40; s+=`<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x-len*0.3).toFixed(0)}" y2="${(y+len).toFixed(0)}" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity="${op}"/>`; } return `<g>${s}</g>`; };
  const stormCloud = (x,y,s=1) => L.cloud(x,y,s,'#6d7a92',1);

  // ----- 1: Ark on floodwater -----
  const ark = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)">
    <path d="M-300 -20 L300 -20 Q290 60 220 90 L-220 90 Q-290 60 -300 -20Z" fill="url(#gWood)"/>
    <path d="M-296 8 H296 M-286 36 H286 M-262 64 H262" stroke="#8a5a3b" stroke-width="5" opacity=".55"/>
    <path d="M-300 -20 L300 -20 L296 -2 H-296Z" fill="#7a4b2a"/>
    <rect x="-210" y="-120" width="420" height="104" fill="#d9a066"/>
    <path d="M-210 -92 H210 M-210 -64 H210 M-210 -36 H210" stroke="#a8703d" stroke-width="4" opacity=".6"/>
    <path d="M-235 -118 L0 -230 L235 -118Z" fill="#a8453a"/>
    <path d="M-235 -118 L0 -230 L0 -118Z" fill="#c4574a"/>
    <path d="M-248 -116 H248" stroke="#7a2f2a" stroke-width="12" stroke-linecap="round"/>
    <rect x="-40" y="-100" width="80" height="84" rx="38" fill="#5e3b24"/>
    <rect x="-150" y="-92" width="50" height="46" rx="8" fill="#ffe9a8"/><rect x="100" y="-92" width="50" height="46" rx="8" fill="#ffe9a8"/>
    <path d="M-125 -92 V-46 M-150 -69 H-100 M125 -92 V-46 M100 -69 H150" stroke="#8a5a3b" stroke-width="4"/>
    <path d="M300 -20 L360 -62" stroke="#8a5a3b" stroke-width="14" stroke-linecap="round"/>
  </g>`;
  const p1 = wrap(
    rect(0,0,900,600,'url(#gDawn)') + L.cloud(140,110,1.3,'#fff',.9) + L.cloud(760,90,1.1,'#fff',.9) +
    `<ellipse cx="450" cy="440" rx="480" ry="30" fill="#cfe9fb" opacity=".0"/>` +
    waves(440,'#4fb0e8','#2a85c8') .replace('</path>','') +
    ark(430,405,1.1) +
    `<g transform="translate(0 20)">${waves(500,'#3a9ad8','#1f6fb5')}</g>`, {bg:''});
  // ----- 2: Rainbow over a landscape -----
  const bands = ['#e8505b','#f0883e','#ffd95a','#4caf6a','#3d9be0','#4b4ab5','#9159c4'];
  const rainbow = (cx,cy,r0,w) => bands.map((c,i)=>`<path d="M${cx-(r0-i*w)} ${cy} A ${r0-i*w} ${r0-i*w} 0 0 1 ${cx+(r0-i*w)} ${cy}" fill="none" stroke="${c}" stroke-width="${w+1}"/>`).join('');
  const p2 = wrap(
    L.bgSky() + L.sun(780,90,40) + L.cloud(130,120,1.2) + L.cloud(560,70,0.9) +
    rainbow(450,470,380,26) +
    L.cloud(100,430,1.5) + L.cloud(800,430,1.5) +
    L.hills(450,'#74c267','#4fa456') + L.tree(120,500,0.9) + L.tree(780,520,1) + L.tree(660,470,0.6,'#3f9450') + L.tree(250,470,0.55,'#3f9450') +
    `<g>${[[200,560,'#ffd95a'],[330,540,'#f08fa7'],[540,565,'#fff'],[700,550,'#ffd95a'],[430,580,'#f08fa7']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><circle r="9" fill="${c}"/><circle r="4" fill="#f0883e"/></g>`).join('')}</g>`, {bg:''});

  // ----- 3: pairs of animals walking -----
  const elephant = (x,y,s=1,flip=false,c='#9aa3b5',d='#7e879c') => `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">
    <rect x="-62" y="-60" width="26" height="60" rx="12" fill="${d}"/><rect x="34" y="-60" width="26" height="60" rx="12" fill="${d}"/>
    <path d="M-80 -105 Q-110 -90 -105 -50" stroke="${d}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-100" rx="86" ry="58" fill="${c}"/>
    <rect x="-34" y="-60" width="26" height="60" rx="12" fill="${c}"/><rect x="14" y="-60" width="26" height="60" rx="12" fill="${c}"/>
    <path d="M100 -90 Q135 -80 120 -30 Q116 -8 132 -6" stroke="${c}" stroke-width="26" fill="none" stroke-linecap="round"/>
    <circle cx="82" cy="-120" r="46" fill="${c}"/>
    <ellipse cx="62" cy="-118" rx="30" ry="42" fill="${d}"/>
    <path d="M106 -78 q22 4 24 22" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="-130" r="5" fill="#2b2118"/>
  </g>`;
  const giraffe = (x,y,s=1,flip=false) => `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">
    <rect x="-52" y="-130" width="16" height="130" rx="7" fill="#e0a43a"/><rect x="38" y="-130" width="16" height="130" rx="7" fill="#e0a43a"/>
    <path d="M-64 -170 Q-96 -150 -88 -110" stroke="#c98a14" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M52 -176 L96 -300" stroke="#f2b632" stroke-width="34" stroke-linecap="round"/>
    <ellipse cx="0" cy="-165" rx="70" ry="40" fill="#f2b632"/>
    <rect x="-26" y="-130" width="16" height="130" rx="7" fill="#f2b632"/><rect x="18" y="-130" width="16" height="130" rx="7" fill="#f2b632"/>
    <ellipse cx="112" cy="-312" rx="36" ry="21" fill="#f2b632" transform="rotate(-12 112 -312)"/>
    <rect x="86" y="-350" width="7" height="20" rx="3" fill="#8a5a3b"/><rect x="104" y="-350" width="7" height="20" rx="3" fill="#8a5a3b"/>
    <circle cx="122" cy="-318" r="4.5" fill="#2b2118"/>
    <g fill="#a8661d"><circle cx="-34" cy="-172" r="12"/><circle cx="6" cy="-155" r="11"/><circle cx="34" cy="-182" r="10"/><circle cx="-6" cy="-190" r="8"/><circle cx="70" cy="-240" r="8"/><circle cx="86" cy="-285" r="7"/></g>
  </g>`;
  const p3 = wrap(
    L.bgSky() + L.sun(110,90,38) + L.cloud(640,100,1) + L.hills(400,'#80cc6d','#5db05c') +
    L.rect(0,500,900,100,'#e4cd92') + `<path d="M0 510 Q450 480 900 510 V540 Q450 520 0 540Z" fill="#d7b878" opacity=".6"/>` +
    giraffe(80,500,0.8) + giraffe(205,548,0.82,false) +
    elephant(410,505,0.72) + elephant(570,548,0.74) +
    L.sheep(715,505,0.95) + L.sheep(810,548,1.0), {bg:''});

  // ----- 4: heavy rain and flooded land -----
  const p4 = wrap(
    rect(0,0,900,600,'#5b6a86') + `<rect width="900" height="330" fill="url(#gNight)" opacity=".55"/>` +
    stormCloud(120,100,1.8) + stormCloud(420,60,2.1) + stormCloud(760,110,1.7) + stormCloud(280,170,1.4) + stormCloud(620,190,1.4) +
    // submerged scene
    `<path d="M0 330 Q150 290 300 330 T600 320 T900 330 V600 H0Z" fill="#7d8f6a"/>` +
    // house
    `<g transform="translate(250 360)"><rect x="-90" y="-100" width="180" height="140" fill="#e8c9a0"/><path d="M-115 -96 L0 -190 L115 -96Z" fill="#a8453a"/><rect x="-22" y="-70" width="44" height="46" rx="6" fill="#7aa6d4"/></g>` +
    L.tree(650,400,1.0,'#3f7a4a') +
    `<g fill="#8a5a3b">${[560,600,740,780].map(x=>`<rect x="${x}" y="370" width="12" height="60" rx="3"/>`).join('')}<rect x="552" y="385" width="250" height="9" fill="#8a5a3b"/></g>` +
    // flood water
    `<path d="M0 400 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V600 H0Z" fill="#6f98b8" opacity=".92"/>` +
    `<path d="M0 450 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V600 H0Z" fill="#4f7aa0"/>` +
    `<g stroke="#bcd7ee" stroke-width="4" fill="none" opacity=".7">${[[200,520],[420,500],[640,540],[790,505],[90,560]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="8"/>`).join('')}</g>` +
    rain(130,11,'#e3f0ff',.85,60), {bg:''});
  return [p1,p2,p3,p4];
};
