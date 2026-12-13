/* Animated blueprint introduction, synchronised to the narration (built-in clips, one imported MP3/WAV, or manual). */
(function () {
  const FP = (window.FP = window.FP || {});
  const $ = s => document.querySelector(s);
  const TC = ['#3d8bff', '#36c46b', '#ffb300', '#a56bff'];
  const DUR = FP.DUR || {};

  // ---------- script (approved English narration) ----------
  const CUES = [
    { id: 'c01', scene: 0, text: 'Four Pics, One Word: Christian Edition!' },
    { id: 'c02', scene: 1, text: 'Four groups. Ten players in each group.' },
    { id: 'c03', scene: 2, text: 'In every round, four pictures will be shown on the screen. Your mission is to guess the one word that connects these pictures.' },
    { id: 'c04', scene: 3, text: 'It may be a single word, the name of a Bible character, or a combination of words formed from the pictures.' },
    { id: 'c05', scene: 4, text: 'You have only twenty seconds to give your answer.' },
    { id: 'c06', scene: 5, text: 'Work together, write your answer on the whiteboard, and raise it right away.' },
    { id: 'c07', scene: 6, text: 'The first group to give the correct answer earns one point.' },
    { id: 'c08', scene: 7, text: 'Remember, each group may give only one answer in every round.' },
    { id: 'c09', scene: 8, text: 'The first group to collect ten points wins this game!' },
    { id: 'c10', scene: 9, text: 'Is everyone ready?' },
    { id: 'c11', scene: 9, text: 'Be quick. Be sharp. Work together.' },
    { id: 'c12', scene: 9, text: 'Let the challenge begin!' }
  ];
  FP.NARRATION_SCRIPT = CUES.map(c => c.text);
  // min = shortest scene length (seconds) so each animation can finish even when a narration line is short
  const SCENE_DEF = [
    { lead: 1.0, tail: 0.9, min: 4.8 }, { lead: 0.5, tail: 0.5, min: 4.6 }, { lead: 0.5, tail: 0.5, min: 10.0 }, { lead: 0.5, tail: 0.6, min: 9.0 }, { lead: 0.4, tail: 0.4, min: 4.9 },
    { lead: 0.4, tail: 0.4, min: 6.2 }, { lead: 0.4, tail: 0.4, min: 4.8 }, { lead: 0.4, tail: 0.4, min: 6.0 }, { lead: 0.4, tail: 0.6, min: 5.2 }, { lead: 0.5, tail: 0.9, gaps: [0, 0.9, 0.5] }
  ];
  // timeline in "default seconds"
  const TL = (function () {
    let t = 0; const scenes = [];
    SCENE_DEF.forEach((d, i) => {
      const cues = CUES.filter(c => c.scene === i); const start = t; let c = start + d.lead; const cs = [];
      cues.forEach((q, j) => { c += (d.gaps ? d.gaps[j] : 0); const dur = DUR[q.id] || 3; cs.push({ cue: q, start: c, end: c + dur }); c += dur; });
      const end = Math.max(c + d.tail, start + (d.min || 0)); scenes.push({ i, start, end, cues: cs }); t = end;
    });
    return { scenes, total: t, narrEnd: scenes[9].cues[2].end };
  })();
  FP.INTRO_TOTAL = TL.total;

  // ---------- state ----------
  const S = { active: false, paused: false, ready: false, T: 0, scene: -1, last: 0, mode: 'bundled', file: null, fileName: '', scale: 1, raf: 0, played: {}, fired: {}, cd: false, clip: null, imp: null };
  const clips = {};
  function A(p) { return FP.A ? FP.A(p) : p; }
  function clipEl(id) { if (!clips[id]) { const a = new Audio(A('assets/audio/' + id + '.mp3')); a.preload = 'auto'; clips[id] = a; } return clips[id]; }
  function preload() { CUES.forEach(c => clipEl(c.id)); ['n3', 'n2', 'n1', 'go'].forEach(clipEl); }
  function voiceOn() { return FP.audio.flags.voice && FP.audio.flags.here; }

  // ---------- scene markup ----------
  const defs = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="ixg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4bf"/><stop offset=".5" stop-color="#f6c443"/><stop offset="1" stop-color="#c98a14"/></linearGradient></defs></svg>`;
  const corners = `<div class="ix-corner fx" style="left:50px;top:50px;border-right:0;border-bottom:0"></div><div class="ix-corner fx" style="right:50px;top:50px;border-left:0;border-bottom:0"></div><div class="ix-corner fx" style="left:50px;bottom:50px;border-right:0;border-top:0"></div><div class="ix-corner fx" style="right:50px;bottom:50px;border-left:0;border-top:0"></div>`;
  const fig = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})"><circle class="fig" cx="0" cy="-26" r="16"/><path class="fig" d="M-24 26 v-14 a24 24 0 0 1 48 0 v14z"/></g>`;
  const boxRow = (n, top, cls = '') => `<div class="bxs ${cls}" style="top:${top}px">${Array.from({ length: n }, (_, i) => `<div class="bx fx" style="--d:${0}s" data-i="${i}"></div>`).join('')}</div>`;
  const dim = (x1, y1, x2, y2, label, d) => `<g class="fx" style="--d:${d}s"><path class="bp" style="stroke-width:2;opacity:.7" d="M${x1} ${y1} H${x2} M${x1} ${y1 - 12} v24 M${x2} ${y2 - 12} v24"/><text x="${(x1 + x2) / 2}" y="${y1 - 14}" fill="#7fe6ff" font-size="22" text-anchor="middle" font-family="Arial" letter-spacing="4" opacity=".8">${label}</text></g>`;

  const ICONS3 = [
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M55 120 Q165 -20 275 120 q-23 -18 -46 0 q-23 -18 -46 0 q-23 -18 -46 0 q-23 -18 -46 0 q-23 -18 -46 0 M165 108 V170 q0 22 -24 22"/>`,
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M165 18 L228 88 L165 166 L102 88Z M165 18 V166 M102 88 H228 M165 166 q-34 14 -8 30 q26 16 -6 30"/>`,
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M92 160 m-44 0 a44 44 0 1 0 88 0 a44 44 0 1 0 -88 0 M238 160 m-44 0 a44 44 0 1 0 88 0 a44 44 0 1 0 -88 0 M92 160 L150 88 H212 L238 160 M150 88 L176 160 H92 M212 88 L202 62 h26 M138 76 h28"/>`,
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M165 22 a66 66 0 0 1 66 66 q0 44 -52 74 h-28 q-52 -30 -52 -74 a66 66 0 0 1 66 -66z M150 162 v14 M180 162 v14 M138 176 h54 v26 h-54z M165 22 V162"/>`
  ];
  const ICONS4 = [
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M100 110 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M100 110 m-16 0 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M140 110 H280 M238 110 v38 M262 110 v26 M214 110 v22"/>`,
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M112 60 h106 a28 28 0 0 1 28 28 v78 a28 28 0 0 1 -28 28 h-106 a28 28 0 0 1 -28 -28 v-78 a28 28 0 0 1 28 -28z M165 60 V30 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M165 96 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M135 140 h60 M135 164 h60"/>`,
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M50 30 h230 v150 h-230z M64 44 h202 v122 h-202z M92 86 q20 -24 40 0 t40 0 t40 0 M92 126 h110 M240 168 h30"/>`,
    `<path class="bp dr" pathLength="1" style="--d:__d" d="M30 70 h270 v90 h-270z M30 98 h270 M30 130 h270 M62 84 h32 M150 114 h40 M220 144 h40"/><circle class="bp dr" pathLength="1" style="--d:__d" cx="56" cy="115" r="6"/><circle class="bp dr" pathLength="1" style="--d:__d" cx="274" cy="115" r="6"/>`
  ];
  const panel = (i, left, top, icon, d, idPre) => `<div class="pn pop" style="left:${left}px;top:${top}px;--d:${d}s"><svg viewBox="0 0 330 220">${icon.replace(/__d/g, (d + 0.5 + i * 0.1).toFixed(2) + 's')}</svg></div>`;
  const grid4 = (icons, left, top, d0, step) => icons.map((ic, i) => panel(i, left + (i % 2) * 354, top + Math.floor(i / 2) * 244, ic, d0 + i * step)).join('');

  const board = (x, y, w, h, extra, d, scribble = true) => `<div class="board up ${extra || ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--d:${d}s"><svg viewBox="0 0 ${w} ${h}">${scribble ? `<path class="dr" pathLength="1" style="--d:${d + 0.4}s;fill:none;stroke:#2a4fa0;stroke-width:7;stroke-linecap:round" d="M${w * .14} ${h * .35} q${w * .08} -${h * .2} ${w * .16} 0 t${w * .16} 0 t${w * .16} 0 t${w * .16} 0 M${w * .14} ${h * .68} h${w * .5} M${w * .14} ${h * .68}"/>` : ''}</svg></div>`;
  const check = (x, y, d, c = '#34d27a') => `<svg class="fx" style="position:absolute;left:${x}px;top:${y}px;--d:${d}s" width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="${c}" opacity=".95"/><path class="dr" pathLength="1" style="--d:${d + 0.1}s;fill:none;stroke:#fff;stroke-width:12;stroke-linecap:round;stroke-linejoin:round" d="M34 62 l18 18 l34 -40"/></svg>`;
  const xmark = (x, y, d) => `<svg class="pop" style="position:absolute;left:${x}px;top:${y}px;--d:${d}s" width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#ff4d5e"/><path class="dr" pathLength="1" style="--d:${d + 0.1}s;fill:none;stroke:#fff;stroke-width:12;stroke-linecap:round" d="M38 38 L82 82 M82 38 L38 82"/></svg>`;
  const teamTag = (i, x, y, d, name) => `<div class="fx" style="position:absolute;left:${x}px;top:${y}px;width:300px;text-align:center;font:900 34px var(--font);color:${TC[i]};text-shadow:0 0 12px ${TC[i]};--d:${d}s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase">${name}</div>`;
  const names = () => (FP.state && FP.state.names) || ['GROUP 1', 'GROUP 2', 'GROUP 3', 'GROUP 4'];
  const trophySvg = (w, h) => `<svg viewBox="0 0 300 340" width="${w}" height="${h}"><path d="M70 40 H230 V120 Q230 200 150 218 Q70 200 70 120Z" fill="url(#ixg)"/><path d="M70 62 H32 Q22 62 24 76 Q34 140 78 150" fill="none" stroke="url(#ixg)" stroke-width="16" stroke-linecap="round"/><path d="M230 62 H268 Q278 62 276 76 Q266 140 222 150" fill="none" stroke="url(#ixg)" stroke-width="16" stroke-linecap="round"/><rect x="132" y="214" width="36" height="52" fill="url(#ixg)"/><path d="M92 266 H208 L222 306 H78Z" fill="url(#ixg)"/><rect x="62" y="304" width="176" height="26" rx="8" fill="#8a5a10"/><path d="M100 56 H128 V120 Q128 160 104 140 Q96 100 100 56Z" fill="#fff" opacity=".35"/><polygon points="150,78 160,104 188,106 166,124 174,152 150,136 126,152 134,124 112,106 140,104" fill="#fff8d0" opacity=".9"/></svg>`;

  const SCENES = [
    // 1 — title
    {
      html: () => `<div class="sc">${defs}${corners}
        <div class="ix-note fx" style="left:120px;top:96px;--d:.2s">BLUEPRINT · CHRISTIAN EDITION · 4P1W</div>
        <div class="ix-note fx" style="right:120px;top:96px;--d:.3s">SCALE 16:9</div>
        <div class="s1-t" style="top:110px"><div class="ln" style="position:relative;height:225px"><div class="s1-out">4 PICS,</div><span class="s1-fill">4 PICS,</span></div><div class="ln" style="position:relative;height:225px"><div class="s1-out" style="animation-delay:.5s">1 WORD</div><span class="s1-fill">1 WORD</span></div></div>
        <div class="s1-glint"></div><div class="s1-bar" style="top:622px"></div>
        <div class="ix-cap g s1-ed up" style="--d:2.6s;top:660px;font-size:84px;letter-spacing:.42em;padding-left:.42em">CHRISTIAN EDITION</div>
        <div class="ix-cap s1-sound fx" style="--d:3.1s;top:810px">THE SOUND OF SALVATION</div>
        <svg style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none"><g>${dim(260, 960, 1660, 960, '1920 × 1080', 3.4)}</g></svg></div>`,
      sfx: [[0.2, 'whoosh'], [2.1, 'hit'], [2.6, 'pop']]
    },
    // 2 — 4 groups x 10 players
    {
      html: () => {
        const nm = names(); let cards = '';
        for (let g = 0; g < 4; g++) {
          let f = ''; for (let i = 0; i < 10; i++) f += `<g class="pop" style="--d:${(1.6 + g * 0.1 + i * 0.07).toFixed(2)}s;transform-box:fill-box;transform-origin:center;--tc:${TC[g]}">${fig(50 + (i % 5) * 75, 120 + Math.floor(i / 5) * 140)}</g>`;
          cards += `<div class="team4" style="left:${70 + g * 460}px;--tc:${TC[g]}"><div class="bd pop" style="--d:${0.5 + g * 0.3}s"></div><div class="tn fx" style="--d:${0.6 + g * 0.3}s">${nm[g].replace(/</g, '&lt;')}</div><svg width="400" height="430" viewBox="0 0 400 430" style="--tc:${TC[g]}">${f}</svg><div class="x10 slam" style="--d:${3.0 + g * 0.18}s">×10</div></div>`;
        }
        return `<div class="sc">${defs}${corners}<div class="ix-cap g ix-big up" style="top:70px;--d:.5s;font-size:120px">4 GROUPS</div>${cards}<div class="ix-cap up" style="top:900px;font-size:76px;letter-spacing:.2em;--d:1.9s">10 PLAYERS EACH</div></div>`;
      },
      sfx: [[0.5, 'pop'], [0.8, 'pop'], [1.1, 'pop'], [1.4, 'pop'], [1.7, 'whoosh'], [3.0, 'hit'], [3.2, 'pop'], [3.4, 'pop']]
    },
    // 3 — 4 pictures, 1 word
    {
      html: () => `<div class="sc">${defs}${corners}
        <div class="ix-cap g up" style="top:34px;font-size:104px;--d:1.4s">4 PICTURES</div>
        ${grid4(ICONS3, 618, 190, 1.5, 0.3)}
        ${boxRow(7, 700).replace(/--d:0s/g, '--d:4.4s')}
        <div class="ix-cap slam" style="top:850px;font-size:130px;--d:5.9s">1 WORD</div>
        <svg style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${[0, 1, 2, 3].map(i => `<path class="bp dr" pathLength="1" style="--d:${7.6 + i * 0.12}s;stroke-width:3;opacity:.6" d="M${i % 2 ? 1290 : 640} ${i < 2 ? 290 : 520} Q ${960} 640 ${[760, 900, 1020, 1160][i]} 700"/>`).join('')}</svg></div>`,
      sfx: [[1.5, 'pop'], [1.8, 'pop'], [2.1, 'pop'], [2.4, 'pop'], [4.4, 'whoosh'], [5.9, 'hit'], [7.6, 'whoosh']]
    },
    // 4 — picture association + sound-alike  (KEY + BOARD)
    {
      html: () => `<div class="sc">${defs}${corners}
        <div class="ix-cap g up" style="top:34px;font-size:104px;--d:.5s">GUESS THE WORD</div>
        ${grid4(ICONS4, 618, 190, 0.7, 0.35)}
        ${boxRow(8, 700)}
        <div class="ix-note fx" style="left:0;right:0;text-align:center;top:850px;font-size:26px;--d:2s">SAMPLE ONLY — NOT PART OF THE GAME</div></div>`,
      sfx: [[0.7, 'pop'], [1.05, 'pop'], [1.4, 'pop'], [1.75, 'pop'], [5.0, 'letter', 0], [5.25, 'letter', 1], [5.5, 'letter', 2], [6.5, 'letter', 3], [6.75, 'letter', 4], [7.0, 'letter', 5], [7.25, 'letter', 6], [7.5, 'letter', 7], [8.3, 'chime']],
      update(t, root) {
        const word = 'KEYBOARD', bx = root.querySelectorAll('.bx');
        const times = [4.9, 5.15, 5.4, 6.4, 6.65, 6.9, 7.15, 7.4];
        bx.forEach((b, i) => { b.style.opacity = t > 4.2 ? 1 : 0; const on = t >= times[i]; if (on && !b.textContent) { b.textContent = word[i]; b.classList.add('lit'); b.style.animation = 'pop .35s both'; } if (!on && b.textContent) { b.textContent = ''; b.classList.remove('lit'); } });
      },
      boxes: true
    },
    // 5 — 20 seconds
    {
      html: () => {
        let ticks = ''; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = i % 5 === 0 ? 262 : 272, r2 = 288; ticks += `<path d="M${300 + Math.sin(a) * r1} ${300 - Math.cos(a) * r1} L${300 + Math.sin(a) * r2} ${300 - Math.cos(a) * r2}" stroke="#4fdcff" stroke-width="${i % 5 === 0 ? 5 : 2.5}" opacity=".7"/>`; }
        return `<div class="sc">${defs}${corners}
        <svg class="s5-ring fx" style="--d:.2s" viewBox="0 0 600 600"><circle class="bp" cx="300" cy="300" r="240" style="stroke-width:3;opacity:.5"/><circle cx="300" cy="300" r="240" fill="rgba(5,20,55,.75)"/>${ticks}<circle id="s5-arc" cx="300" cy="300" r="240" fill="none" stroke="#f6c443" stroke-width="16" stroke-linecap="round" transform="rotate(-90 300 300)" stroke-dasharray="1508" stroke-dashoffset="0" style="filter:drop-shadow(0 0 12px #f6c443)"/></svg>
        <div class="s5-num" id="s5-num" style="top:410px;font-size:150px">00:20</div>
        <div class="ix-cap g slam" style="top:860px;font-size:130px;--d:1.4s">20 SECONDS</div></div>`;
      },
      sfx: [[1.4, 'hit'], [4.0, 'timeup']],
      update(t, root) {
        const t0 = 1.3, t1 = 4.4; let p = Math.max(0, Math.min(1, (t - t0) / (t1 - t0))); p = Math.pow(p, 1.35);
        const rem = 20 * (1 - p), n = root.querySelector('#s5-num'), arc = root.querySelector('#s5-arc');
        if (n) { const s = Math.max(0, Math.ceil(rem - 0.0001)); n.textContent = '00:' + String(s).padStart(2, '0'); n.classList.toggle('red', s <= 5 && t > t0); }
        if (arc) arc.style.strokeDashoffset = (1508 * p).toFixed(1);
      }
    },
    // 6 — teamwork, write, raise
    {
      html: () => {
        const figs = [0, 1, 2, 3].map(i => `<g class="pop" style="--d:${0.5 + i * 0.15}s;--tc:${TC[i]};transform-box:fill-box;transform-origin:center">${fig(1020 + i * 150, 860, 2.2)}</g>`).join('');
        return `<div class="sc">${defs}${corners}
        <div class="ix-cap g up" style="left:-780px;top:240px;font-size:62px;--d:.4s">1 · WORK TOGETHER</div>
        <div class="ix-cap g up" style="left:-780px;top:390px;font-size:62px;--d:1.8s">2 · WRITE</div>
        <div class="ix-cap g up" style="left:-780px;top:540px;font-size:62px;--d:4.3s">3 · RAISE</div>
        <svg style="position:absolute;inset:0;width:1920px;height:1080px"><g class="fx" style="--d:.6s"><path class="bp" style="stroke-width:3;stroke-dasharray:10 12;opacity:.6" d="M1100 820 Q1260 700 1400 820 M1400 820 Q1550 700 1700 820"/></g>${figs}</svg>
        <div id="s6-board" style="position:absolute;left:980px;top:300px;width:780px;height:420px;transition:transform 1s cubic-bezier(.2,.9,.3,1)">${board(0, 0, 780, 420, '', 1.8, false).replace('class="board up', 'class="board pop').replace('<svg viewBox="0 0 780 420"></svg>', `<svg viewBox="0 0 780 420"><path class="dr slow" pathLength="1" style="--d:2.2s;fill:none;stroke:#2a4fa0;stroke-width:12;stroke-linecap:round;stroke-linejoin:round" d="M110 140 q50 -70 100 0 t100 0 t100 0 t100 0 M110 270 h380 M110 270 q40 40 80 0 t80 0"/></svg>`)}</div></div>`;
      },
      sfx: [[0.4, 'pop'], [1.8, 'pop'], [2.4, 'letter', 2], [3.0, 'letter', 3], [4.3, 'whoosh'], [4.8, 'hit']],
      update(t, root) { const b = root.querySelector('#s6-board'); if (b) b.style.transform = t > 4.4 ? 'translateY(-110px) scale(1.06)' : 'none'; }
    },
    // 7 — correct answer = +1
    {
      html: () => {
        const nm = names(); let b = '';
        for (let i = 0; i < 4; i++) { const x = 140 + i * 440; b += `<div style="--tc:${TC[i]}">${board(x, 360, 380, 250, i === 0 ? 'win7' : '', 0.5 + i * 0.12)}${teamTag(i, x + 40, 640, 0.9 + i * 0.1, nm[i].replace(/</g, '&lt;'))}</div>`; }
        return `<div class="sc">${defs}${corners}${b}
        <div id="s7-ok" class="board ok fx" style="left:140px;top:360px;width:380px;height:250px;--d:2s;background:transparent"></div>
        ${check(260, 425, 2.1)}
        <div class="pts pop" style="left:150px;top:80px;font-size:150px;--d:3.1s;color:#7dffb4;text-shadow:0 0 30px #34d27a">+1</div>
        <div class="ix-cap g up" style="top:80px;left:520px;font-size:96px;text-align:left;padding-left:0;--d:1.9s">CORRECT ANSWER</div>
        <div class="ix-cap up" style="top:200px;left:520px;font-size:96px;text-align:left;--d:3.1s">= +1 POINT</div></div>`;
      },
      sfx: [[0.5, 'pop'], [2.0, 'chime'], [3.1, 'ding']]
    },
    // 8 — one answer per group
    {
      html: () => {
        const nm = names(); let b = '';
        for (let i = 0; i < 4; i++) { const x = 140 + i * 440; const cls = i === 1 ? 'bad' : ''; b += `<div style="--tc:${TC[i]}${i === 1 ? ';transition:opacity .8s' : ''}" ${i === 1 ? 'class="b8x"' : ''}>${board(x, 380, 380, 250, cls, 0.4 + i * 0.12)}${teamTag(i, x + 40, 660, 0.7 + i * 0.1, nm[i].replace(/</g, '&lt;'))}<div class="pop" style="position:absolute;left:${x + 300}px;top:340px;width:84px;height:84px;border-radius:50%;background:#fff;color:#06122b;font:900 56px/84px var(--font);text-align:center;--d:${1.0 + i * 0.15}s;box-shadow:0 0 20px #fff">1</div></div>`; }
        return `<div class="sc">${defs}${corners}${b}
        <div class="ix-cap g up" style="top:90px;font-size:100px;--d:.8s">ONE ANSWER</div><div class="ix-cap up" style="top:215px;font-size:100px;--d:2.4s">PER GROUP</div>
        ${xmark(540 + 0, 300 + 0, 2.9)}
        <div id="s8-ok">${check(1420, 425, 4.1)}</div></div>`;
      },
      sfx: [[0.4, 'pop'], [1.0, 'pip'], [1.15, 'pip', 2], [1.3, 'pip', 4], [1.45, 'pip', 6], [2.9, 'wrong'], [4.1, 'chime']],
      update(t, root) { const e = root.querySelector('.b8x'); if (e) e.style.opacity = t > 3.2 ? 0.22 : 1; }
    },
    // 9 — first to ten
    {
      html: () => {
        let p = ''; for (let i = 0; i < 10; i++) p += `<div class="pip" data-i="${i}">${i + 1}</div>`;
        return `<div class="sc">${defs}${corners}<div class="ix-cap g up" style="top:48px;font-size:100px;--d:.3s">FIRST TO 10</div><div class="ix-cap up" style="top:166px;font-size:100px;--d:2.6s;color:#fff">WINS!</div>
        <div class="s9-pips fx" style="--d:.3s">${p}</div>
        <div class="pts" id="s9-n" style="left:0;right:0;top:330px;text-align:center;font-size:280px">0</div>
        <div id="s9-t" style="position:absolute;left:760px;top:300px;opacity:0;transform:translateY(200px) scale(.4);transition:all .9s cubic-bezier(.2,1.4,.4,1);filter:drop-shadow(0 0 60px rgba(246,196,67,.9))">${trophySvg(400, 453)}</div></div>`;
      },
      sfx: [[2.7, 'win']],
      update(t, root) {
        const n = Math.max(0, Math.min(10, Math.floor((t - 0.5) / 0.19) + 1)); const pips = root.querySelectorAll('.pip');
        pips.forEach((p, i) => { const f = i < n && t > 0.5; if (f !== p.classList.contains('f')) { p.classList.toggle('f', f); if (f && S.playing()) FP.audio.play('pip', i); } });
        const num = root.querySelector('#s9-n'), tr = root.querySelector('#s9-t'), show = t >= 2.7;
        if (num) { num.textContent = Math.max(0, n); num.style.opacity = show ? 0 : (t > 0.5 ? 1 : 0); num.style.transition = 'opacity .3s'; }
        if (tr) { tr.style.opacity = show ? 1 : 0; tr.style.transform = show ? 'none' : 'translateY(200px) scale(.4)'; }
      }
    },
    // 10 — ready
    {
      html: () => `<div class="sc">${defs}${corners}
        <div class="ix-cap g s10-q slam" style="--d:.6s">ARE YOU READY?</div>
        <div class="s10-w"><span class="slam" style="--d:2.7s">QUICK</span><span class="slam" style="--d:3.4s">SHARP</span><span class="slam" style="--d:4.9s">TOGETHER</span></div>
        <div class="ix-cap s10-go up" style="--d:6.2s">LET THE CHALLENGE BEGIN!</div>
        <svg style="position:absolute;left:760px;top:60px;width:400px;height:250px" class="fx" viewBox="0 0 400 250"><path class="bp blink" style="stroke-width:3;opacity:.4" d="M30 125 H370 M200 20 V230"/><circle class="bp blink" cx="200" cy="125" r="90" style="stroke-width:3;opacity:.5"/></svg></div>`,
      sfx: [[0.6, 'hit'], [2.7, 'pop'], [3.4, 'pop'], [4.9, 'pop'], [6.2, 'whoosh']]
    }
  ];
  S.playing = () => S.active && !S.paused && !S.cd;

  // ---------- engine ----------
  const root = () => $('#ix-scene');
  function sceneIndexAt(T) { for (let i = TL.scenes.length - 1; i >= 0; i--) if (T >= TL.scenes[i].start) return i; return 0; }
  function enterScene(i, fast) {
    S.scene = i; const el = root(); const sc = SCENES[i];
    el.classList.remove('on', 'fast'); el.innerHTML = sc.html(); el.style.setProperty('--k', S.mode === 'imported' ? S.scale : 1);
    void el.offsetWidth; el.classList.add('on'); if (fast) el.classList.add('fast');
    const w = $('#ix-wipe'); w.classList.remove('go'); void w.offsetWidth; if (i > 0 || S.T > 0.5) w.classList.add('go');
    S.fired = {}; if (i > 0 && !fast) FP.sfx && FP.sfx('whoosh');
    $('#ix-cd').classList.add('hide');
  }
  function playClip(id) {
    stopClip(); if (S.mode !== 'bundled' || !voiceOn()) return;
    const a = clipEl(id); S.clip = a; try { a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => FP.toast && FP.toast('Click once on the page to enable sound, then replay the intro.')); } catch (e) { }
  }
  function stopClip() { if (S.clip) { try { S.clip.pause(); } catch (e) { } S.clip = null; } }
  function frame(now) {
    S.raf = requestAnimationFrame(frame);
    if (!S.active) return;
    const dt = Math.min(0.1, (now - S.last) / 1000); S.last = now;
    if (!S.paused && !S.cd) {
      if (S.mode === 'imported' && S.imp && !S.ready) { if (S.imp.ended) S.T = TL.narrEnd; else S.T = S.imp.currentTime / S.scale; }
      else if (!S.ready) S.T += dt;
      if (S.T >= TL.total && !S.ready) { S.T = TL.total; setReady(true); }
    }
    const i = Math.min(sceneIndexAt(S.T), 9); if (i !== S.scene) enterScene(i, false);
    const sc = SCENES[i], st = TL.scenes[i], t = S.ready ? 99 : S.T - st.start;
    if (!S.paused && !S.cd) {
      if (sc.sfx) sc.sfx.forEach((e, j) => { if (!S.fired[j] && t >= e[0] && S.T - st.start - e[0] < 0.8) { S.fired[j] = 1; if (!S.ready) FP.audio.play(e[1], e[2]); } else if (t >= e[0]) S.fired[j] = 1; });
      if (S.mode === 'bundled') st.cues.forEach(c => { const k = c.cue.id; if (!S.played[k] && S.T >= c.start) { S.played[k] = 1; if (S.T - c.start < 0.6 && !S.ready) playClip(k); } });
    }
    if (sc.update) sc.update(S.ready ? 99 : t, root());
  }
  function setReady(v) {
    S.ready = v; $('#ixctl').classList.toggle('is-ready', v); const g = $('#x-go'); if (g) g.classList.toggle('hide', !v); const b = document.getElementById('b-go'); if (b) b.classList.toggle('hide', !v);
    if (v) { FP.audio.duck(false); FP.toast && FP.toast('Ready — press Enter / Space (or the START COUNTDOWN button) to begin the 3-2-1-GO'); }
  }
  function prepareMode() {
    let m = FP.state ? FP.state.narr : 'bundled';
    if (m === 'imported' && !S.imp) { FP.toast && FP.toast('No narration file imported yet — using the built-in English voice.'); m = 'bundled'; }
    S.mode = m;
    if (m === 'imported') { S.scale = (S.imp.duration || TL.narrEnd) / TL.narrEnd; }
    else S.scale = 1;
  }
  function start(fromScene) {
    FP.audio.unlock(); preload(); prepareMode();
    S.active = true; S.paused = false; S.cd = false; S.played = {}; S.fired = {}; S.last = performance.now(); setReady(false);
    document.body.dataset.screen = 'intro'; if (FP.game) FP.game.onScreen('intro');
    $('#ixctl').classList.remove('hide'); document.getElementById('scr-intro').classList.remove('paused');
    $('#ix-cd').classList.add('hide');
    FP.audio.music('intro', 0.65); FP.audio.duck(S.mode !== 'manual');
    const i = fromScene || 0; S.T = TL.scenes[i].start;
    for (let j = 0; j < i; j++) TL.scenes[j].cues.forEach(c => S.played[c.cue.id] = 1);
    if (S.mode === 'imported') { try { S.imp.currentTime = S.T * S.scale; S.imp.volume = 1; if (voiceOn()) S.imp.play().catch(() => { }); } catch (e) { } }
    S.scene = -1; if (!S.raf) S.raf = requestAnimationFrame(frame);
    updatePauseBtn();
  }
  function stop() { S.active = false; S.cd = false; stopClip(); if (S.imp) try { S.imp.pause(); } catch (e) { } $('#ixctl').classList.add('hide'); FP.audio.music('off'); FP.audio.duck(false); }
  function jump(i) {
    i = Math.max(0, Math.min(9, i)); stopClip(); S.played = {}; S.fired = {}; setReady(false); S.cd = false;
    for (let j = 0; j < i; j++) TL.scenes[j].cues.forEach(c => S.played[c.cue.id] = 1);
    S.T = TL.scenes[i].start + 0.001; if (S.mode === 'imported' && S.imp) { S.imp.currentTime = S.T * S.scale; if (!S.paused && voiceOn()) S.imp.play().catch(() => { }); }
    enterScene(i, false); S.last = performance.now();
  }
  function togglePause() {
    if (!S.active) return; if (S.ready) return countdown();
    S.paused = !S.paused; document.getElementById('scr-intro').classList.toggle('paused', S.paused);
    if (S.paused) { if (S.clip) S.clip.pause(); if (S.imp) S.imp.pause(); } else { if (S.clip && !S.clip.ended) S.clip.play().catch(() => { }); if (S.mode === 'imported' && S.imp && voiceOn()) S.imp.play().catch(() => { }); S.last = performance.now(); }
    updatePauseBtn();
  }
  function updatePauseBtn() { const b = $('#x-pause'); if (b) b.textContent = S.paused ? '▶' : '❚❚'; }
  function goReadyNow() {
    stopClip(); if (S.imp) S.imp.pause(); S.played = {}; CUES.forEach(c => S.played[c.id] = 1);
    S.T = TL.total; enterScene(9, true); setReady(true); S.last = performance.now();
  }
  function skip() { if (!S.active) return; if (S.ready) return finish(); goReadyNow(); }
  function finish() { stop(); if (FP.game) FP.game.begin(); }
  function countdown() {
    if (!S.active || S.cd) return; S.cd = true; stopClip(); if (S.imp) S.imp.pause();
    const el = $('#ix-cd'), n = $('#ix-cd-n'); el.classList.remove('hide'); FP.audio.duck(false); FP.audio.music('intro', 0.9);
    const seq = [['3', 'n3'], ['2', 'n2'], ['1', 'n1'], ['GO!', 'go']];
    let k = 0;
    (function step() {
      if (!S.cd) return; const [txt, clip] = seq[k]; n.className = k === 3 ? 'go' : ''; n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; n.textContent = txt;
      FP.audio.play(k === 3 ? 'go' : 'cd');
      if (S.mode === 'bundled' && voiceOn()) { const a = clipEl(clip); try { a.currentTime = 0; a.play().catch(() => { }); } catch (e) { } }
      k++; if (k < 4) setTimeout(step, 1000); else setTimeout(() => { if (S.cd) { S.cd = false; finish(); } }, 1100);
    })();
  }
  // ---------- narration import ----------
  function importFile(file) {
    if (!file) return; if (S.imp) { try { S.imp.pause(); } catch (e) { } }
    const url = URL.createObjectURL(file); const a = new Audio(url); a.preload = 'auto';
    a.addEventListener('loadedmetadata', () => { S.imp = a; S.fileName = file.name; S.scale = a.duration / TL.narrEnd; FP.state.narr = 'imported'; FP.game && FP.game.save(); FP.game && FP.game.refreshNarr(); FP.toast(`Imported “${file.name}” (${a.duration.toFixed(1)} s). The animation is stretched to match it. Use ⏮ ⏭ to fine-tune scenes while it plays.`); });
    a.addEventListener('error', () => FP.toast('Could not read that audio file. Try an MP3 or WAV.'));
  }
  FP.intro = { start, stop, skip, jump, togglePause, countdown, importFile, get active() { return S.active; }, get ready() { return S.ready; }, get paused() { return S.paused; }, get scene() { return S.scene; }, get cdActive() { return S.cd; }, next() { jump(Math.min(9, S.scene + 1)); }, prev() { jump(Math.max(0, S.scene - 1)); }, replay() { stopClip(); start(0); }, get fileName() { return S.fileName; }, get hasImport() { return !!S.imp; }, timeline: TL };
})();
