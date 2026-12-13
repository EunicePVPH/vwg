module.exports = (L) => {
  const {C, wrap, bust, rect} = L;
  const p1 = wrap(
    L.bgSpot('#fff1d6','#f0c88a') +
    `<circle cx="450" cy="300" r="250" fill="#fff" opacity=".35"/>` +
    bust(450, 270, 1.3, {skin:C.skin[1], hair:'#4a3020', style:'beard', shirt:'#2a5ca8'}), {bg:''});
  const p2 = wrap(
    L.bgSpot('#e8f6ff','#9fd3f5') +
    `<circle cx="450" cy="300" r="250" fill="#fff" opacity=".35"/>` +
    bust(450, 300, 1.25, {skin:C.skin[0], hair:'#d79a3c', style:'short', shirt:'#e8505b'}) +
    // freckles
    `<g fill="#d99a72" opacity=".8">${[[-48,-6],[-34,6],[-60,8],[48,-6],[34,6],[60,8]].map(([x,y])=>`<circle cx="${450+x*1.25}" cy="${300+(y-30+14)*1.25}" r="3.5"/>`).join('')}</g>`, {bg:''});

  // pour-over coffee
  const coffee = `
  <ellipse cx="450" cy="548" rx="230" ry="22" fill="#000" opacity=".22"/>
  <!-- carafe -->
  <path d="M345 330 L555 330 L600 520 Q604 545 575 545 L325 545 Q296 545 300 520 Z" fill="#d9eefa" opacity=".55"/>
  <path d="M312 440 L588 440 L600 520 Q604 545 575 545 L325 545 Q296 545 300 520 Z" fill="#6b3a1e"/>
  <path d="M312 440 L588 440 L590 455 L310 455Z" fill="#8a5330"/>
  <path d="M345 330 L555 330 L600 520 Q604 545 575 545 L325 545 Q296 545 300 520 Z" fill="none" stroke="#ffffff" stroke-width="6" opacity=".7"/>
  <path d="M330 360 L352 360 L335 520 L316 520Z" fill="#fff" opacity=".35"/>
  <rect x="340" y="318" width="220" height="22" rx="8" fill="#c9d6df"/>
  <!-- dripper -->
  <path d="M265 215 L635 215 L520 322 L380 322 Z" fill="#f4f1ea"/>
  <path d="M265 215 L635 215 L626 228 L274 228Z" fill="#dcd6c8"/>
  <path d="M290 232 L610 232 L515 316 L385 316Z" fill="#5a2f17"/>
  <path d="M300 232 L600 232 L590 244 L310 244Z" fill="#7b4526"/>
  <rect x="368" y="320" width="164" height="14" rx="6" fill="#e6e0d2"/>
  <!-- ridges -->
  <path d="M265 215 L380 322 M635 215 L520 322" stroke="#d6cfbd" stroke-width="3"/>
  <!-- drips -->
  <g fill="#6b3a1e">
    <path d="M450 336 q-9 18 0 26 q9 -8 0 -26z"/><path d="M450 380 q-8 16 0 23 q8 -7 0 -23z"/>
    <path d="M450 418 q-7 12 0 18 q7 -6 0 -18z"/>
  </g>
  <rect x="445" y="334" width="10" height="26" fill="#6b3a1e" opacity=".0"/>
  <!-- steam -->
  <g stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".75">
    <path d="M370 180 q-26 -34 0 -66 q26 -32 0 -64"/><path d="M450 170 q-26 -34 0 -66 q26 -32 0 -64"/><path d="M530 180 q-26 -34 0 -66 q26 -32 0 -64"/>
  </g>
  <!-- kettle spout stream from top -->
  <path d="M700 80 q-60 20 -150 90" stroke="#9fd3f5" stroke-width="16" fill="none" stroke-linecap="round" opacity=".0"/>`;
  const p3 = wrap(`<g transform="translate(450 330) scale(1.05) translate(-450 -325)">${coffee}</g>`, {bg: L.bgPlain('#fbe9cf','#e8c28f')});

  // transparent teapot
  const tea = `
  <ellipse cx="450" cy="520" rx="260" ry="22" fill="#000" opacity=".22"/>
  <!-- cup -->
  <path d="M690 400 h120 v20 q0 70 -60 70 q-60 0 -60 -70z" fill="#fff"/>
  <path d="M690 400 h120 v18 h-120z" fill="#e8505b"/>
  <ellipse cx="750" cy="402" rx="60" ry="9" fill="#c9702e"/>
  <path d="M810 415 q42 0 36 36 q-6 28 -50 24" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>
  <ellipse cx="750" cy="498" rx="66" ry="10" fill="#e8505b"/>
  <!-- teapot body -->
  <path d="M230 360 Q230 190 450 190 Q670 190 670 360 Q670 505 450 505 Q230 505 230 360Z" fill="#dff1fb" opacity=".6"/>
  <path d="M244 360 Q244 280 450 280 Q656 280 656 360 Q656 492 450 492 Q244 492 244 360Z" fill="#c9702e"/>
  <path d="M244 330 Q260 290 450 288 Q640 290 656 330 L656 345 Q640 310 450 308 Q260 310 244 345Z" fill="#e39544" opacity=".9"/>
  <!-- tea leaves and bag -->
  <g fill="#6a8a2a"><ellipse cx="400" cy="440" rx="20" ry="9" transform="rotate(-20 400 440)"/><ellipse cx="470" cy="455" rx="22" ry="9" transform="rotate(15 470 455)"/><ellipse cx="530" cy="430" rx="18" ry="8" transform="rotate(-35 530 430)"/><ellipse cx="440" cy="400" rx="18" ry="8" transform="rotate(30 440 400)"/></g>
  <path d="M330 340 q40 20 80 0" stroke="#fff" stroke-width="0" fill="none"/>
  <path d="M230 360 Q230 190 450 190 Q670 190 670 360 Q670 505 450 505 Q230 505 230 360Z" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/>
  <path d="M265 330 Q268 250 340 225" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".65"/>
  <!-- spout -->
  <path d="M236 330 Q170 330 150 250 Q144 232 160 236 Q186 300 240 300Z" fill="#dff1fb" opacity=".75" stroke="#fff" stroke-width="5"/>
  <path d="M232 318 Q180 316 164 262" stroke="#c9702e" stroke-width="12" fill="none" opacity=".9"/>
  <!-- handle -->
  <path d="M660 280 Q770 270 750 360 Q738 420 650 440" stroke="#ffffff" stroke-width="24" fill="none" stroke-linecap="round" opacity=".0"/>
  <!-- lid and knob -->
  <path d="M340 200 Q450 150 560 200Z" fill="#e6f4fb" stroke="#fff" stroke-width="5"/>
  <circle cx="450" cy="158" r="20" fill="#e8505b"/>
  <!-- string tag -->
  <path d="M520 330 q40 -80 90 -160" stroke="#fff" stroke-width="3" fill="none" opacity="0"/>
  <!-- steam -->
  <g stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" opacity=".8">
    <path d="M395 120 q-22 -26 0 -52 q22 -26 0 -52"/><path d="M505 120 q-22 -26 0 -52 q22 -26 0 -52"/>
  </g>`;
  // handle on right drawn before body for layering fix
  const teaHandle = `<path d="M648 270 Q780 250 770 360 Q760 440 640 450" stroke="#cfe9f7" stroke-width="26" fill="none" stroke-linecap="round" opacity=".7"/><path d="M648 270 Q780 250 770 360 Q760 440 640 450" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`;
  const p4 = wrap(teaHandle + tea.replace(/<!-- cup -->[\s\S]*?<!-- teapot body -->/, '<!-- teapot body -->'), {bg: L.bgPlain('#e7f3ec','#b9dcc6')});
  return [p1,p2,p3,p4];
};
