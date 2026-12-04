/* Dance Spain 2027 promo reel, FOOTAGE VERSION: same words, timing and beat as the first reel, but every scene is
   transparent so real dance video shows behind it (the video is cut in tools/compose_base.py, see reel.json).
   Black / red text gets a solid plate so it stays readable on footage. The Spain map is replaced by a city list.
   Original header: Dance Spain 2027 promo reel (1080x1920, 45 s, 120 BPM = one beat every 0.5 s).
   Everything is a pure function of time: window.setT(seconds) draws that exact frame.
   No CSS animations, so frames render the same every time and stay locked to the music. */
(async function () {
  const W = 1080, H = 1920, DUR = 45, BEAT = 0.5, WD = 0.25;
  const FOOT = true;
  const C = { red: '#BB0923', rd: '#8E0719', k: '#101010', ch: '#262626', w: '#FAF7F2', sand: '#EAE2D3' };
  await Promise.all([document.fonts.load('100px Anton'), document.fonts.load('800 20px Inter'), document.fonts.load('600 20px Inter')]);

  /* ---------- math helpers ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const eo3 = x => 1 - Math.pow(1 - x, 3);
  const eoB = x => { const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const eio = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const beatPulse = t => { const ph = ((t % BEAT) + BEAT) % BEAT / BEAT; return Math.pow(1 - ph, 3); };
  const barPulse = t => { const ph = ((t % (4 * BEAT)) + 4 * BEAT) % (4 * BEAT) / (4 * BEAT); return Math.pow(1 - ph, 2.2); };
  const hit = (lt, times, decay = 0.35) => { let v = 0; for (const h of times) { const d = lt - h; if (d >= 0 && d < decay) v = Math.max(v, Math.pow(1 - d / decay, 2)); } return v; };

  /* ---------- DOM helpers ---------- */
  const stage = document.getElementById('stage');
  const mk = (cls, parent) => { const d = document.createElement('div'); d.className = cls; (parent || stage).appendChild(d); return d; };

  function txt(parent, str, o) {
    o = Object.assign({}, o);
    if (FOOT && !o.bg && !o.noPlate) {
      if ((o.cls || 'disp') === 'disp') {
        if (o.color === C.k) { o.bg = C.k; o.color = C.w; o.pad = o.pad || '.03em .16em .07em'; }
        else if (o.color === C.red) { o.bg = C.red; o.color = C.w; o.pad = o.pad || '.03em .16em .07em'; }
      } else if (o.color === C.k) o.color = C.w;
      /* the four short style lines under FLAMENCO / HIP HOP / LATIN / LYRICAL get a black plate */
      if ((o.cls || 'disp') === 'ui' && (o.size || 0) >= 36 && o.color === C.w) { o.bg = C.k; o.pad = '18px 28px 18px 34px'; }
    }
    const el = mk('abs ' + (o.cls || 'disp'), parent);
    el.textContent = str;
    el.style.color = o.color || '#fff';
    if (o.bg) el.style.background = o.bg;
    if (o.pad) el.style.padding = o.pad;
    if (o.ls != null) el.style.letterSpacing = o.ls;
    if (o.lh != null) el.style.lineHeight = o.lh;
    el.style.left = (o.cx != null ? o.cx : W / 2) + 'px';
    el.style.top = (o.cy != null ? o.cy : H / 2) + 'px';
    if (o.w) { el.style.fontSize = '100px'; const w = el.offsetWidth; el.style.fontSize = (100 * o.w / w) + 'px'; }
    else el.style.fontSize = (o.size || 80) + 'px';
    el._h = el.offsetHeight; el._w = el.offsetWidth; el._cx = o.cx != null ? o.cx : W / 2; el._cy = o.cy != null ? o.cy : H / 2;
    put(el, { o: 0 });
    return el;
  }
  function put(el, s) {
    const x = s.x || 0, y = s.y || 0, r = s.r || 0, k = s.s == null ? 1 : s.s, sx = s.sx == null ? 1 : s.sx, sy = s.sy == null ? 1 : s.sy;
    el.style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) rotate(' + r.toFixed(3) + 'deg) scale(' + (k * sx).toFixed(4) + ',' + (k * sy).toFixed(4) + ')';
    el.style.opacity = s.o == null ? 1 : s.o;
  }
  const DIR = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
  function enter(lt, t0, dir, o) {
    o = o || {};
    if (lt < t0) return { o: 0 };
    const dur = o.dur || .26, p = clamp((lt - t0) / dur), e = o.nobounce ? eo3(p) : eoB(p), k = 1 - e, v = DIR[dir] || [0, 0], dist = o.dist || 1300;
    return { o: 1, x: v[0] * dist * k, y: v[1] * dist * k, r: (o.rot || 0) * k, s: o.pop ? (0.55 + 0.45 * e) : 1 };
  }
  function merge(a, b) { return Object.assign({}, a, b, { x: (a.x || 0) + (b.x || 0), y: (a.y || 0) + (b.y || 0), r: (a.r || 0) + (b.r || 0), s: (a.s == null ? 1 : a.s) * (b.s == null ? 1 : b.s), o: a.o == null ? b.o : (b.o == null ? a.o : Math.min(a.o, b.o)) }); }
  function slab(parent, color, w, h, x, y, rot, speed) {
    const el = mk('slab', parent); if (FOOT) el.style.display = 'none'; el.style.cssText += ';background:' + color + ';width:' + w + 'px;height:' + h + 'px;left:' + x + 'px;top:' + y + 'px;transform:rotate(' + rot + 'deg)';
    return { el, x, y, rot, speed };
  }
  function driftSlabs(list, lt) { for (const s of list) s.el.style.transform = 'translateX(' + (s.speed * lt).toFixed(2) + 'px) rotate(' + s.rot + 'deg)'; }
  function stackY(items, cy, gap) {
    const total = items.reduce((a, e) => a + e._h, 0) + gap * (items.length - 1); let y = cy - total / 2;
    for (const e of items) { e.style.top = (y + e._h / 2) + 'px'; e._cy = y + e._h / 2; y += e._h + gap; }
  }
  const shakeXY = (lt, times, amp) => { const v = hit(lt, times, .3); return [Math.sin(lt * 140) * amp * v, Math.cos(lt * 117) * amp * .6 * v]; };

  /* ---------- scene engine ---------- */
  const scenes = [];
  /* a dark veil over the footage so white text reads; stronger for the spotlight scene and the call to action */
  function scrimFor(s) {
    if (s === 26) return 'rgba(16,16,16,.70)';
    if (s === 34) return 'linear-gradient(to bottom, rgba(16,16,16,.55), rgba(16,16,16,.50))';
    if (s === 30) return 'linear-gradient(to bottom, rgba(16,16,16,.40), rgba(16,16,16,.55))';
    return 'linear-gradient(to bottom, rgba(16,16,16,.42) 0%, rgba(16,16,16,.26) 42%, rgba(16,16,16,.52) 100%)';
  }
  function scene(s, e, bg, wipe, build) {
    const el = mk('scene'); el.style.background = FOOT ? scrimFor(s) : bg; el.style.display = 'block';
    const fx = mk('fx', el); fx.style.zIndex = 2;
    const upd = build(el, fx);
    el.style.display = 'none';
    scenes.push({ s, e, el, fx, upd, wipe, on: false });
  }
  function wipePoly(dir, p) {
    const sk = 20, xt = p * (100 + sk), xb = xt - sk;
    if (dir === 'R') return 'polygon(100% 0,' + (100 - xt) + '% 0,' + (100 - xb) + '% 100%,100% 100%)';
    return 'polygon(0 0,' + xt + '% 0,' + xb + '% 100%,0 100%)';
  }

  /* ====================== SCENES ====================== */

  /* 1 · HOOK  0–4  red */
  scene(0, 4, C.red, null, (el, fx) => {
    const sl = [slab(el, C.rd, 1700, 420, -300, 250, -14, 30), slab(el, C.rd, 1700, 330, -500, 1230, -14, -26)];
    const rows = [['READY', 560, C.w, 'L', 0], ['TO DANCE', 860, C.k, 'R', .5], ['ACROSS', 700, C.w, 'L', 1], ['SOUTHERN', 930, C.k, 'R', 1.5]];
    const els = rows.map(r => txt(fx, r[0], { w: r[1], color: r[2] }));
    const last = txt(fx, 'SPAIN?', { w: 640, color: C.w, bg: C.k, pad: '.06em .2em .1em' });
    stackY(els.concat([last]), 880, 14);
    return lt => {
      driftSlabs(sl, lt);
      els.forEach((e, i) => put(e, merge(enter(lt, rows[i][4], rows[i][3], { rot: rows[i][3] === 'L' ? -5 : 5 }), { s: 1 + .03 * (lt > 2.5 ? beatPulse(lt) : 0) })));
      put(last, merge(enter(lt, 2, 'L', { rot: -4 }), { s: 1 + .04 * (lt > 2.5 ? beatPulse(lt) : 0) }));
      const [sx, sy] = shakeXY(lt, [0.5, 1, 1.5, 2, 3, 3.5], 12); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 2 · TITLE  4–8  black */
  scene(4, 8, C.k, 'L', (el, fx) => {
    const sl = [slab(el, C.ch, 1800, 500, -400, 330, 12, 22), slab(el, C.rd, 1500, 200, -100, 1300, 12, -28)];
    const dance = txt(fx, 'DANCE', { w: 900, color: C.w, cy: 540 });
    const spain = txt(fx, 'SPAIN', { w: 640, color: C.w, bg: C.red, pad: '.04em .16em .08em', cy: 900 });
    const sub = txt(fx, 'The Southern Spain Dance Immersion', { cls: 'ui', size: 33, color: C.k, bg: C.w, pad: '22px 30px 22px 36px', cy: 1215, ls: '.1em' });
    const logo = mk('abs logo', fx); logo.style.cssText += ';width:230px;height:230px;left:540px;top:1410px'; logo.innerHTML = '<img src="../../assets/tour-architex-logo.jpg" width="214" height="216" alt="Tour Architex">'; put(logo, { o: 0 });
    return lt => {
      driftSlabs(sl, lt);
      const bp = lt > 1 ? beatPulse(lt) : 0;
      put(dance, merge(enter(lt, 0, 'L', { rot: -4 }), { s: 1 + .025 * bp }));
      put(spain, merge(enter(lt, .5, 'R', { rot: 4 }), { s: 1 + .035 * bp }));
      put(sub, enter(lt, 1.5, 'D', { dist: 500, nobounce: true }));
      put(logo, merge(enter(lt, 2.5, 'U', { dist: 100, pop: true }), {}));
      const [sx, sy] = shakeXY(lt, [0, .5], 14); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 3 · DATE + CITIES  8–12  (the map is replaced by a city list so the footage stays visible) */
  scene(8, 12, C.w, 'R', (el, fx) => {
    const m = txt(fx, 'MARCH', { w: 340, color: C.k });
    const d = txt(fx, '19–27', { w: 700, color: C.red });
    const y = txt(fx, '2027', { w: 250, color: C.k });
    stackY([m, d, y], 560, 6);
    const defs = [['MADRID', 560, 2.0, 'L'], ['GRANADA', 600, 2.5, 'R'], ['MURCIA', 540, 3.0, 'L'], ['CARTAGENA', 700, 3.5, 'R']];
    const chips = defs.map(c => txt(fx, c[0], { w: c[1], color: C.w, bg: C.k, pad: '.04em .2em .08em' }));
    stackY(chips, 1250, 18);
    return lt => {
      put(m, enter(lt, 0, 'L', { rot: -3 }));
      put(d, merge(enter(lt, .5, 'R', { rot: 3 }), { s: 1 + .03 * (lt > 1 ? hit(lt, [.5], .5) : 0) }));
      put(y, enter(lt, 1, 'D', { dist: 500 }));
      chips.forEach((c, i) => put(c, merge(enter(lt, defs[i][2], defs[i][3], { dist: 900, rot: defs[i][3] === 'L' ? -3 : 3 }), { s: 1 + .04 * hit(lt, [defs[i][2]], .4) })));
      const [sx, sy] = shakeXY(lt, [.5, 2, 2.5, 3, 3.5], 10); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 4a · FIND YOUR RHYTHM  12–14  black */
  scene(12, 14, C.k, 'L', (el, fx) => {
    const sl = [slab(el, C.ch, 1800, 420, -400, 380, -9, 20), slab(el, C.rd, 1800, 240, -300, 1290, -9, -24)];
    const a = txt(fx, 'FIND', { w: 380, color: C.w });
    const b = txt(fx, 'YOUR', { w: 410, color: C.w });
    const c = txt(fx, 'RHYTHM.', { w: 720, color: C.red });
    stackY([a, b, c], 640, 8);
    const f1 = txt(fx, 'FOUR STYLES.', { w: 640, color: C.w, cy: 1130 });
    const f2 = txt(fx, 'ENDLESS POSSIBILITIES.', { w: 900, color: C.w, bg: C.red, pad: '.1em .22em .16em', cy: 1290 });
    return lt => {
      driftSlabs(sl, lt);
      put(a, enter(lt, 0, 'L', { rot: -5 })); put(b, enter(lt, .25, 'R', { rot: 5 })); put(c, merge(enter(lt, .5, 'D', { dist: 900 }), { s: 1 + .03 * hit(lt, [.5], .5) }));
      put(f1, enter(lt, 1, 'L', { dist: 900, nobounce: true })); put(f2, enter(lt, 1.5, 'R', { dist: 1000 }));
      const [sx, sy] = shakeXY(lt, [.5, 1, 1.5], 11); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 4b · FLAMENCO  14–15  red – stomps */
  scene(14, 15, C.red, 'R', (el, fx) => {
    const sl = [slab(el, C.rd, 1800, 560, -300, 640, 8, -26)];
    const n = txt(fx, '01 / 04', { cls: 'ui', size: 34, color: C.red, bg: C.w, pad: '14px 24px 14px 30px', cy: 520, ls: '.16em' });
    const f = txt(fx, 'FLAMENCO', { w: 980, color: C.w, cy: 880 });
    const s = txt(fx, 'Stomp. Turn. Feel the rhythm.', { cls: 'ui', size: 38, color: C.w, cy: 1160, ls: '.1em' });
    return lt => {
      driftSlabs(sl, lt);
      const stomps = [0, .25, .5], h = hit(lt, stomps, .2);
      put(n, enter(lt, 0, 'L', { dist: 700 }));
      put(f, { o: 1, y: 26 * h, s: 1 + .04 * h, sy: 1 - .07 * h });
      put(s, enter(lt, .15, 'D', { dist: 400, nobounce: true }));
      const [sx, sy] = shakeXY(lt, stomps, 22); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 4c · HIP HOP  15–16  black – frozen poses */
  scene(15, 16, C.k, 'L', (el, fx) => {
    const sl = [slab(el, C.red, 1100, 520, -50, 650, -6, 0)];
    const n = txt(fx, '02 / 04', { cls: 'ui', size: 34, color: C.k, bg: C.w, pad: '14px 24px 14px 30px', cy: 520, ls: '.16em' });
    const f = txt(fx, 'HIP HOP', { w: 900, color: C.w, cy: 880 });
    const s = txt(fx, 'Hit it. Freeze. Repeat.', { cls: 'ui', size: 38, color: C.w, cy: 1160, ls: '.1em' });
    return lt => {
      const k = Math.max(0, Math.floor(lt / .25)), poses = [[-4, 1.0, -14], [3, 1.07, 10], [-2, 1.03, -6], [5, 1.09, 16]];
      const p = poses[k % 4];
      put(n, enter(lt, 0, 'R', { dist: 700 }));
      put(f, { o: 1, r: p[0], s: p[1], x: p[2] });
      put(s, enter(lt, .15, 'U', { dist: 400, nobounce: true }));
      sl[0].el.style.transform = 'rotate(' + (-6 + p[0] * .8) + 'deg) translateX(' + p[2] * 2 + 'px)';
    };
  });

  /* 4d · LATIN  16–17  deep red – sway */
  scene(16, 17, C.rd, 'R', (el, fx) => {
    const sl = [slab(el, C.red, 1900, 520, -400, 650, 6, 18)];
    const n = txt(fx, '03 / 04', { cls: 'ui', size: 34, color: C.rd, bg: C.w, pad: '14px 24px 14px 30px', cy: 520, ls: '.16em' });
    const f = txt(fx, 'LATIN', { w: 700, color: C.w, cy: 880 });
    const s = txt(fx, 'Move your hips. Find the clave.', { cls: 'ui', size: 38, color: C.w, cy: 1160, ls: '.1em' });
    return lt => {
      driftSlabs(sl, lt);
      put(n, enter(lt, 0, 'L', { dist: 700 }));
      const ph = lt * Math.PI * 2 * 1;
      put(f, { o: 1, x: Math.sin(ph) * 70, r: Math.sin(ph) * 5, y: Math.abs(Math.cos(ph)) * -22 });
      put(s, enter(lt, .15, 'D', { dist: 400, nobounce: true }));
    };
  });

  /* 4e · LYRICAL  17–18  sand – flow */
  scene(17, 18, C.sand, 'L', (el, fx) => {
    const sl = [slab(el, C.w, 1900, 520, -400, 650, -5, 14)];
    const n = txt(fx, '04 / 04', { cls: 'ui', size: 34, color: C.w, bg: C.k, pad: '14px 24px 14px 30px', cy: 520, ls: '.16em' });
    const letters = 'LYRICAL'.split(''), group = mk('abs', fx);
    group.style.cssText += ';left:540px;top:880px;width:1040px;height:300px';
    const spans = letters.map(ch => { const s = document.createElement('span'); s.className = 'disp'; s.textContent = ch; s.style.cssText += ';display:inline-block;font-size:290px;color:#FAF7F2;text-shadow:0 6px 28px rgba(0,0,0,.45);letter-spacing:.02em'; group.appendChild(s); return s; });
    group.style.textAlign = 'center'; group.style.fontSize = '0';
    const s = txt(fx, 'Float. Reach. Let it flow.', { cls: 'ui', size: 38, color: C.k, cy: 1160, ls: '.1em' });
    return lt => {
      driftSlabs(sl, lt);
      put(n, enter(lt, 0, 'R', { dist: 700 }));
      put(group, { o: 1 });
      spans.forEach((sp, i) => { const t0 = .04 * i, p = clamp((lt - t0) / .55), e = eo3(p); sp.style.opacity = p > 0 ? e : 0; sp.style.transform = 'translateY(' + ((1 - e) * 140 + Math.sin(lt * 4 + i * .7) * 7) + 'px) rotate(' + ((1 - e) * -6) + 'deg)'; });
      put(s, enter(lt, .15, 'U', { dist: 400, nobounce: true }));
    };
  });

  /* 5 · NOT YOUR ORDINARY SPRING BREAK  18–22  off-white + crossing bands */
  scene(18, 22, C.w, 'R', (el, fx) => {
    const sl = [slab(el, C.sand, 1800, 360, -300, 260, 8, -20)];
    const rows = [['NOT YOUR', 700, C.k, 'L', 0], ['ORDINARY', 860, C.k, 'R', .5], ['SPRING', 700, C.red, 'L', 1], ['BREAK.', 700, C.red, 'R', 1.5]];
    const els = rows.map(r => txt(fx, r[0], { w: r[1], color: r[2] })); stackY(els, 555, 8);
    const who = txt(fx, 'A dance trip for students', { cls: 'ui', size: 42, color: C.w, bg: C.k, pad: '18px 30px 18px 36px', cy: 1098, ls: '.08em' });
    const band = (txt0, bg, fg, cy, rot, speed, dir) => {
      const b = mk('abs', fx); b.style.cssText += ';left:540px;top:' + cy + 'px;width:1800px;height:112px;background:' + bg + ';overflow:hidden';
      const tr = mk('', b); tr.style.cssText = 'position:absolute;left:0;top:0;height:112px;display:flex;align-items:center;white-space:nowrap';
      const unit = (txt0 + '   ·   ').repeat(4);
      tr.innerHTML = '<span class="disp" style="font-size:72px;color:' + fg + ';letter-spacing:.04em;padding-right:0">' + unit + unit + '</span>';
      const half = () => tr.firstChild.offsetWidth / 2; const hw = half();
      return { b, tr, hw, rot, speed, dir, cy };
    };
    const b1 = band('OPEN TO ALL LEVELS', C.k, C.w, 1240, -4, 330, 1);
    const b2 = band('NO EXPERIENCE NEEDED', C.red, C.w, 1400, 4, 330, -1);
    return lt => {
      driftSlabs(sl, lt);
      els.forEach((e, i) => put(e, merge(enter(lt, rows[i][4], rows[i][3], { rot: rows[i][3] === 'L' ? -5 : 5 }), { s: 1 + .03 * hit(lt, [rows[i][4]], .4) })));
      put(who, enter(lt, 1.7, 'D', { dist: 500, nobounce: true }));
      for (const [b, o, t0] of [[b1, 1, 2], [b2, -1, 2.5]]) {
        const p = clamp((lt - t0) / .4), e = eo3(p);
        b.tr.style.transform = 'translateX(' + (-((lt * b.speed) % b.hw) * b.dir - (b.dir < 0 ? b.hw : 0)) + 'px)';
        b.b.style.transform = 'translate(-50%,-50%) translateX(' + (o * (1 - e) * 1400) + 'px) rotate(' + b.rot + 'deg)';
        b.b.style.opacity = p > 0 ? 1 : 0;
      }
      const [sx, sy] = shakeXY(lt, [0, .5, 1, 1.5], 9); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 6a · DIFFERENT CULTURES. SHARED RHYTHM.  22–24  red */
  scene(22, 24, C.red, 'L', (el, fx) => {
    const sl = [slab(el, C.rd, 1800, 460, -300, 330, 9, 24), slab(el, C.rd, 1800, 380, -500, 1180, 9, -24)];
    const rows = [['DIFFERENT', 900, C.w, 'L', 0], ['CULTURES.', 920, C.k, 'R', .5], ['SHARED', 700, C.w, 'L', 1], ['RHYTHM.', 780, C.k, 'R', 1.5]];
    const els = rows.map(r => txt(fx, r[0], { w: r[1], color: r[2] })); stackY(els, 880, 14);
    return lt => {
      driftSlabs(sl, lt);
      els.forEach((e, i) => put(e, merge(enter(lt, rows[i][4], rows[i][3], { rot: rows[i][3] === 'L' ? -4 : 4 }), { s: 1 + .03 * hit(lt, [rows[i][4]], .4) })));
      const [sx, sy] = shakeXY(lt, [0, .5, 1, 1.5], 10); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 6b · SPAIN IS YOUR STAGE.  24–26  black + curtains */
  scene(24, 26, C.k, null, (el, fx) => {
    const a = txt(fx, 'SPAIN', { w: 700, color: C.w });
    const b = txt(fx, 'IS YOUR', { w: 660, color: C.red });
    const c = txt(fx, 'STAGE.', { w: 760, color: C.w });
    stackY([a, b, c], 880, 12);
    const cl = mk('slab', el), cr = mk('slab', el);
    cl.style.cssText += ';left:0;top:0;width:541px;height:1920px;background:' + C.red; cr.style.cssText += ';left:539px;top:0;width:541px;height:1920px;background:' + C.red;
    cl.style.zIndex = cr.style.zIndex = 5;
    return lt => {
      const p = eio(clamp((lt - .1) / .5));
      cl.style.transform = 'translateX(' + (-p * 560) + 'px)'; cr.style.transform = 'translateX(' + (p * 560) + 'px)';
      put(a, enter(lt, .5, 'U', { dist: 700 })); put(b, enter(lt, 1, 'L', { dist: 900 })); put(c, merge(enter(lt, 1.5, 'D', { dist: 800 }), { s: 1 + .04 * hit(lt, [1.5], .5) }));
      const [sx, sy] = shakeXY(lt, [.5, 1, 1.5], 12); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 7 · YOUR MOMENT IN THE SPOTLIGHT  26–30  black + moving spot */
  scene(26, 30, C.k, 'R', (el, fx) => {
    const rows = [['YOUR MOMENT', 900, 700], ['IN THE', 520, 930], ['SPOTLIGHT.', 900, 1160]];
    const base = rows.map(r => txt(fx, r[0], { w: r[1], color: 'rgba(0,0,0,0)', cy: r[2] }));
    const layer = mk('fx', fx); layer.style.zIndex = 2;
    const lit = rows.map((r, i) => txt(layer, r[0], { w: r[1], color: i === 2 ? C.red : C.w, cy: r[2] }));
    const disc = mk('abs', fx); disc.style.cssText += ';left:0;top:0;border-radius:50%;background:rgba(250,247,242,.07);width:10px;height:10px';
    const chip = txt(fx, 'The final dance showcase', { cls: 'ui', size: 32, color: C.k, bg: C.w, pad: '22px 32px 22px 38px', cy: 1420, ls: '.12em' });
    return lt => {
      base.forEach(e => put(e, { o: 1 })); lit.forEach(e => put(e, { o: 1 }));
      let X, Y, R;
      if (lt < 1) { const p = eio(lt); X = -150 + p * 1380; Y = 700; R = 330; }
      else if (lt < 2) { const p = eio(lt - 1); X = 1230 - p * 1380; Y = 930; R = 300; }
      else if (lt < 3) { const p = eio(lt - 2); X = -150 + p * 1380 * .78; Y = 1160; R = 380; }
      else { const p = eo3(clamp((lt - 3) / .6)); X = 920 + (540 - 920) * p; Y = 1160 + (900 - 1160) * p; R = 380 + 1500 * p; }
      layer.style.clipPath = 'circle(' + R + 'px at ' + X + 'px ' + Y + 'px)';
      disc.style.width = disc.style.height = (R * 2) + 'px'; disc.style.transform = 'translate(' + (X - R) + 'px,' + (Y - R) + 'px)'; disc.style.display = lt < 3 ? 'block' : 'none';
      put(chip, enter(lt, 3.0, 'D', { dist: 500 }));
      const [sx, sy] = shakeXY(lt, [3.0], 12); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* 8 · PAYMENT PLANS AVAILABLE  30–34  red */
  scene(30, 34, C.red, 'L', (el, fx) => {
    const sl = [slab(el, C.rd, 1900, 520, -400, 360, -8, 22), slab(el, C.rd, 1900, 420, -300, 1230, -8, -22)];
    const a = txt(fx, 'PAYMENT', { w: 920, color: C.w });
    const b = txt(fx, 'PLANS', { w: 600, color: C.w, bg: C.k, pad: '.04em .2em .08em' });
    const c = txt(fx, 'AVAILABLE', { w: 940, color: C.w });
    stackY([a, b, c], 800, 12);
    const d = txt(fx, 'Ask us how it works', { cls: 'ui', size: 34, color: C.w, bg: C.k, pad: '24px 34px 24px 40px', cy: 1260, ls: '.1em' });
    return lt => {
      driftSlabs(sl, lt);
      put(a, merge(enter(lt, 0, 'L', { rot: -4 }), { s: 1 + .03 * hit(lt, [0], .5) }));
      put(b, merge(enter(lt, .5, 'R', { rot: 4 }), { s: 1 + .03 * hit(lt, [.5], .5) }));
      put(c, merge(enter(lt, 1, 'D', { dist: 900 }), { s: 1 + .03 * hit(lt, [1], .5) }));
      put(d, merge(enter(lt, 2, 'D', { dist: 700, nobounce: true }), { s: 1 + .03 * (lt > 2.5 ? beatPulse(lt) : 0) }));
      const [sx, sy] = shakeXY(lt, [0, .5, 1, 2, 2.5, 3, 3.5], 9); fx.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    };
  });

  /* FINAL  34–45  red – COMMENT "DANCE" pulses on every beat */
  scene(34, 45, C.red, 'R', (el, fx) => {
    const sl = [slab(el, C.rd, 1900, 330, -400, 260, -7, 14), slab(el, C.rd, 1900, 300, -300, 1500, -7, -14)];
    const logo = mk('abs logo', fx); logo.style.cssText += ';width:160px;height:160px;left:540px;top:315px'; logo.innerHTML = '<img src="../../assets/tour-architex-logo.jpg" width="148" height="149" alt="Tour Architex">'; logo._h = 160; put(logo, { o: 0 });
    const t1 = txt(fx, 'DANCE SPAIN', { w: 800, color: C.w });
    const t2 = txt(fx, 'The Southern Spain Dance Immersion', { cls: 'ui', size: 24, color: C.w, ls: '.09em' });
    const t3 = txt(fx, 'MARCH 19–27, 2027', { w: 560, color: C.w });
    const t4 = txt(fx, 'MADRID · GRANADA · MURCIA', { w: 720, color: C.w });
    const t5 = txt(fx, 'Open to all levels', { cls: 'ui', size: 25, color: C.red, bg: C.w, pad: '13px 24px 13px 28px', ls: '.12em' });
    stackY([logo, t1, t2, t3, t4, t5], 545, 12);
    /* the beat-synced call to action card */
    const grp = mk('abs', fx); grp.style.cssText += ';left:540px;top:1150px;width:940px;height:450px;background:' + C.w + ';box-shadow:14px 14px 0 ' + C.k;
    const c1 = txt(grp, 'COMMENT', { noPlate: true, cls: 'ui', size: 40, color: C.k, cx: 470, cy: 56, ls: '.3em' });
    const c2 = txt(grp, '“DANCE”', { noPlate: true, w: 840, color: C.red, cx: 470, cy: 238 });
    const c3 = txt(grp, 'for more information', { noPlate: true, cls: 'ui', size: 33, color: C.k, cx: 470, cy: 404, ls: '.12em' });
    [c1, c2, c3].forEach(e => put(e, { o: 1 }));
    const strip = mk('abs', fx); strip.style.cssText += ';left:540px;top:1460px;width:1300px;height:92px;background:' + C.k + ';display:flex;align-items:center;justify-content:center';
    strip.innerHTML = '<span class="disp" style="font-size:58px;color:#FAF7F2;letter-spacing:.06em">PAYMENT PLANS AVAILABLE</span>';
    const url = txt(fx, 'tourarchitex.com', { noPlate: true, cls: 'ui', size: 36, color: C.w, cy: 1565, ls: '.14em' });
    return lt => {
      driftSlabs(sl, lt);
      const gt = 34 + lt;                                   /* absolute reel time, the beat grid starts at 0 */
      const bp = beatPulse(gt), bar = barPulse(gt);
      put(logo, enter(lt, .5, 'U', { dist: 700, pop: true }));
      put(t1, merge(enter(lt, .5, 'L', { rot: -3 }), { s: 1 + .02 * bp }));
      put(t2, enter(lt, 1, 'R', { dist: 900, nobounce: true }));
      put(t3, enter(lt, 1, 'L', { dist: 1000, rot: -2 })); put(t4, enter(lt, 1.25, 'R', { dist: 1000, rot: 2 }));
      put(t5, enter(lt, 1.5, 'D', { dist: 500, nobounce: true }));
      const appear = enter(lt, 0, 'D', { dist: 1000 });
      const s = 1 + .075 * bp + .06 * bar;                  /* strong pulse every beat, stronger on each bar */
      grp.style.transform = 'translate(-50%,-50%) translate(' + (appear.x || 0) + 'px,' + (appear.y || 0) + 'px) scale(' + (lt < 0 ? 0 : s).toFixed(4) + ')'; grp.style.opacity = lt < 0 ? 0 : 1;
      c2.style.color = (lt > 1 && Math.floor((gt + 1e-6) / BEAT) % 2 === 1) ? C.k : C.red;  /* alternates red / black on the beat */
      const sp = enter(lt, 1.5, 'L', { dist: 1600, nobounce: true }); strip.style.transform = 'translate(-50%,-50%) translate(' + (sp.x || 0) + 'px,0) rotate(-2deg)'; strip.style.opacity = lt < 1.5 ? 0 : 1;
      put(url, enter(lt, 2, 'D', { dist: 420, nobounce: true }));
      const [sx, sy] = shakeXY(lt, [0, 2.0], 10); fx.style.transform = 'translate(' + (sx + 0) + 'px,' + (sy + 0) + 'px)';
    };
  });

  /* ---------- main entry ---------- */
  /* a short red / black bar leads each scene change (the old full-colour wipe, now only a band so footage stays visible) */
  const band = mk('abs'); band.style.cssText += ';left:0;top:0;width:1080px;height:1920px;transform:none;display:none;z-index:999';
  function wipeBand(t) {
    for (let i = 0; i < scenes.length; i++) {
      const sc = scenes[i];
      if (!sc.wipe || t < sc.s - WD || t >= sc.s) continue;
      const p = eio(clamp((t - (sc.s - WD)) / WD)), sk = 20, xt = p * (100 + sk), xb = xt - sk, bw = 42;
      band.style.display = 'block'; band.style.background = i % 2 ? C.k : C.red;
      band.style.clipPath = sc.wipe === 'R'
        ? 'polygon(' + (100 - xt) + '% 0,' + (100 - xt + bw) + '% 0,' + (100 - xb + bw) + '% 100%,' + (100 - xb) + '% 100%)'
        : 'polygon(' + (xt - bw) + '% 0,' + xt + '% 0,' + xb + '% 100%,' + (xb - bw) + '% 100%)';
      return;
    }
    band.style.display = 'none';
  }
  window.REEL_DUR = DUR;
  window.setT = function (t) {
    t = clamp(t, 0, DUR);
    wipeBand(t);
    for (let i = 0; i < scenes.length; i++) {
      const sc = scenes[i];
      const vis = t >= sc.s - (sc.wipe ? WD : 0) && t < sc.e;
      if (!vis) { if (sc.on) { sc.el.style.display = 'none'; sc.on = false; } continue; }
      if (!sc.on) { sc.el.style.display = 'block'; sc.on = true; }
      const p = sc.wipe ? clamp((t - (sc.s - WD)) / WD) : 1;
      sc.el.style.clipPath = p >= 1 ? 'none' : wipePoly(sc.wipe, eio(p));
      sc.el.style.zIndex = i + 1;
      sc.upd(t - sc.s);
    }
  };
  window.READY = true;
  window.setT(0);
})().catch(e => { window.ERR = String(e && e.stack || e); console.error(window.ERR); });
