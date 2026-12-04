/* Dance Spain reel overlay engine (1080x1920, 30 fps, transparent background).
   Everything is a pure function of time: window.setT(seconds) draws that exact frame, so the
   frames are identical on every render and stay locked to the music and the voiceover.
   The reel definition (window.REEL) is injected by overlay_render.js from reels/<id>.json. */
(async function () {
  const W = 1080, H = 1920, FPS = 30, FR = 1 / FPS;
  const R = window.REEL, MODE = window.MODE || 'video';
  const C = { red: '#BB0923', black: '#101010', white: '#FAF7F2', ink: '#101010' };
  const col = c => C[c] || c || 'transparent';
  await Promise.all([document.fonts.load('100px Anton'), document.fonts.load('800 20px Inter'), document.fonts.load('600 20px Inter')]);

  /* ---------- helpers ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const outExpo = x => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const outCubic = x => 1 - Math.pow(1 - x, 3);
  const inCubic = x => x * x * x;
  const outBack = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const BP = R.beat.bpm, BFIRST = R.beat.first, PER = 60 / BP;
  const beatPulse = t => { if (t < BFIRST) return 0; const ph = ((t - BFIRST) % PER) / PER; return Math.pow(1 - ph, 3); };
  const stage = document.getElementById('stage');
  const mk = (cls, parent) => { const d = document.createElement('div'); d.className = cls; (parent || stage).appendChild(d); return d; };
  const items = [];

  /* ---------- scrim: soft black gradients so text always reads ---------- */
  function scrim(o) {
    const el = mk('fill'); el.style.pointerEvents = 'none';
    const top = o.top == null ? 0.3 : o.top, bot = o.bottom == null ? 0.5 : o.bottom;
    el.style.background = `linear-gradient(to bottom, rgba(16,16,16,${top}) 0%, rgba(16,16,16,0) 26%, rgba(16,16,16,0) 52%, rgba(16,16,16,${bot}) 100%)`;
    items.push({ update(t) { el.style.display = t >= o.t && t < o.until ? 'block' : 'none'; } });
  }

  /* ---------- flat colour sheet (dims the picture behind the final card) ---------- */
  function sheet(o) {
    const el = mk('fill'); el.style.zIndex = '-1'; /* always behind captions and slabs */
    items.push({ update(t) {
      const a = o.alpha * clamp((t - o.t) / (o.fade || 0.35));
      const on = t >= o.t && t < (o.until || 1e9);
      el.style.display = on ? 'block' : 'none';
      el.style.background = o.red ? `linear-gradient(to bottom, rgba(16,16,16,${a}) 0%, rgba(60,4,12,${a}) 100%)` : `rgba(16,16,16,${a})`;
    } });
  }

  /* ---------- slab text: bold type on a solid slab, wipes in on the beat ---------- */
  function slab(o) {
    const wrap = mk('fill'); wrap.style.pointerEvents = 'none';
    const els = [];
    let y = o.y;
    o.lines.forEach((ln, i) => {
      const el = mk('abs ' + (ln.font === 'ui' ? 'ui' : 'disp'), wrap);
      el.textContent = ln.text;
      el.style.fontSize = (ln.size || 120) + 'px';
      const pad = ln.pad || (ln.font === 'ui' ? [18, 28] : [Math.round((ln.size || 120) * 0.09), Math.round((ln.size || 120) * 0.2)]);
      el.style.padding = pad[0] + 'px ' + pad[1] + 'px';
      el.style.background = col(ln.bg); el.style.color = col(ln.color || 'white');
      if (ln.ls != null) el.style.letterSpacing = ln.ls;
      if (ln.stroke) { el.style.webkitTextStroke = ln.stroke + 'px ' + col(ln.strokeColor || 'white'); }
      const w = el.offsetWidth, h = el.offsetHeight;
      let left = o.x;
      if (o.align === 'center') left = o.x - w / 2; else if (o.align === 'right') left = o.x - w;
      el.style.left = left + 'px'; el.style.top = y + 'px';
      els.push({ el, w, h, i, left, y, ln });
      y += h + (o.gap == null ? 12 : o.gap);
    });
    const dur = (o.inFrames || 7) * FR, stagger = (o.stagger == null ? 3 : o.stagger) * FR, outDur = 4 * FR;
    const anim = o.anim || 'wipe';
    items.push({ update(t) {
      const on = t >= o.t && t < o.until;
      wrap.style.display = on ? 'block' : 'none';
      if (!on) return;
      for (const e of els) {
        const ti = t - o.t - e.i * stagger;
        const p = clamp(ti / dur);
        const to = o.until - t; // time left
        const q = (o.exit || 'cut') === 'wipe' ? clamp(1 - to / outDur) : 0;
        const el = e.el;
        el.style.opacity = '1'; el.style.clipPath = 'none';
        let tx = 0, ty = 0, sc = 1;
        if (p <= 0) { el.style.opacity = '0'; continue; }
        if (anim === 'wipe') { el.style.clipPath = `inset(0 ${(1 - outExpo(p)) * 100}% 0 0)`; tx = (1 - outExpo(p)) * -36; }
        else if (anim === 'slam') { sc = lerp(1.45, 1, clamp(outBack(p), 0, 1.15)); el.style.opacity = String(clamp(p * 3)); }
        else if (anim === 'rise') { el.style.clipPath = `inset(${(1 - outExpo(p)) * 100}% 0 0 0)`; ty = (1 - outExpo(p)) * 50; }
        else if (anim === 'pop') { sc = lerp(0.55, 1, outBack(p)); el.style.opacity = String(clamp(p * 4)); }
        if (q > 0) el.style.clipPath = `inset(0 0 0 ${outCubic(q) * 100}%)`;
        const pulse = o.pulse ? 1 + o.pulse * beatPulse(t) : 1;
        el.style.transformOrigin = '50% 50%';
        el.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${(sc * pulse).toFixed(4)})`;
      }
    } });
  }

  /* ---------- transition wipe: a flat slab sweeps across on the beat ---------- */
  function wipe(o) {
    const a = mk('fill'), b = mk('fill');
    a.style.background = col(o.color || 'red'); b.style.background = col(o.color2 || 'black');
    const dur = o.dur || 0.3, dir = o.dir === 'rl' ? -1 : 1;
    const draw = (el, p) => {
      // p 0..1: first half covers, second half uncovers
      let l, r;
      if (p < 0.5) { l = 0; r = outCubic(p * 2); } else { r = 1; l = outCubic((p - 0.5) * 2); }
      if (dir < 0) { const nl = 1 - r, nr = 1 - l; l = nl; r = nr; }
      el.style.left = (l * W) + 'px'; el.style.width = Math.max(0, (r - l) * W) + 'px';
    };
    items.push({ update(t) {
      const p = (t - o.t) / dur;
      const on = p >= 0 && p <= 1;
      a.style.display = b.style.display = on ? 'block' : 'none';
      if (!on) return;
      draw(a, p); draw(b, clamp(p - 0.12 / dur * 1));
      if (!o.color2) b.style.display = 'none';
    } });
  }

  /* ---------- chapter tabs (V1): small row of the four styles, the current one lit ---------- */
  function tabs(o) {
    const wrap = mk('fill'); wrap.style.pointerEvents = 'none';
    const row = mk('abs ui', wrap); row.style.left = '0'; row.style.top = o.y + 'px'; row.style.width = W + 'px'; row.style.textAlign = 'center'; row.style.letterSpacing = '0.1em';
    const spans = o.names.map(n => { const s = document.createElement('span'); s.textContent = n; s.style.cssText = 'display:inline-block;margin:0 9px;padding:11px 16px;font-size:30px;border-radius:6px'; row.appendChild(s); return s; });
    items.push({ update(t) {
      const on = t >= o.t && t < o.until;
      wrap.style.display = on ? 'block' : 'none';
      if (!on) return;
      let act = -1;
      o.schedule.forEach((s, i) => { if (t >= s) act = i; });
      const p = clamp((t - o.t) / 0.25);
      row.style.opacity = String(p);
      spans.forEach((s, i) => {
        s.style.background = i === act ? col('red') : 'rgba(16,16,16,0.72)';
        s.style.color = i === act ? '#fff' : 'rgba(250,247,242,0.75)';
      });
    } });
  }

  /* ---------- animated captions synced to the voiceover ---------- */
  function captions(o) {
    const phrases = R.captions.phrases.filter(p => p.t0 >= (o.from || 0) && p.t0 < (o.to || 1e9));
    const size = o.size || 92;
    const els = phrases.map(ph => {
      const el = mk('cap'); el.style.top = o.y + 'px'; el.style.fontSize = size + 'px'; el.style.padding = '0 70px'; el.style.boxSizing = 'border-box';
      el.style.display = 'none';
      el.style.transform = 'translateY(-50%)';
      ph._w = ph.words.map(w => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w.w; el.appendChild(s); el.appendChild(document.createTextNode(' ')); return s; });
      ph._el = el; return el;
    });
    items.push({ update(t) {
      const skipped = (o.skip || []).some(r => t >= r[0] && t < r[1]);
      for (const ph of phrases) {
        const el = ph._el, on = !skipped && t >= ph.t0 && t < ph.t1;
        el.style.display = on ? 'block' : 'none';
        if (!on) continue;
        const p = clamp((t - ph.t0) / (6 * FR));
        const yy = (1 - outCubic(p)) * 26;
        el.style.transform = `translateY(calc(-50% + ${yy.toFixed(2)}px)) scale(${lerp(0.94, 1, outCubic(p)).toFixed(4)})`;
        el.style.opacity = String(clamp(p * 2.5) * clamp((ph.t1 - t) / (3 * FR)));
        ph.words.forEach((w, i) => {
          const s = ph._w[i];
          const active = t >= w.t0 - 0.02 && t < (ph.words[i + 1] ? ph.words[i + 1].t0 - 0.02 : ph.t1);
          const spoken = t >= w.t0 - 0.02;
          s.style.background = active ? col('red') : 'rgba(16,16,16,0.0)';
          s.style.color = '#FAF7F2';
          s.style.opacity = spoken ? '1' : '0.8';
          s.style.textShadow = active ? 'none' : '0 3px 16px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)';
          s.style.transform = active ? 'scale(1.07)' : 'scale(1)';
        });
      }
    } });
  }

  /* ---------- final call-to-action card ---------- */
  function cta(o) {
    const wrap = mk('fill'); wrap.style.pointerEvents = 'none';
    const T = o.t, tm = o.times;               // tm: logo,title,date,levels,payment,pill,sub (absolute seconds)
    const parts = [];
    const add = (el, t, kind) => { parts.push({ el, t, kind }); };
    // logo card (unmodified logo image)
    const lg = mk('logo', wrap); const im = document.createElement('img'); im.src = '../../assets/tour-architex-logo.jpg'; im.style.width = '236px'; im.style.height = 'auto'; lg.appendChild(im);
    lg.style.left = (W / 2 - 138) + 'px'; lg.style.top = o.y + 'px'; lg.style.width = '276px'; lg.style.height = '276px';
    lg.style.boxShadow = '0 10px 40px rgba(0,0,0,.45)';
    add(lg, tm.logo, 'pop');
    const line = (txt, cls, size, bg, color, y, pad, ls) => {
      const e = mk('abs ' + cls, wrap); e.textContent = txt; e.style.fontSize = size + 'px'; e.style.background = col(bg); e.style.color = col(color); e.style.padding = pad; e.style.letterSpacing = ls || '';
      const w = e.offsetWidth; e.style.left = (W / 2 - w / 2) + 'px'; e.style.top = y + 'px'; return e;
    };
    let y = o.y + 276 + 30;
    const title = line('DANCE SPAIN', 'disp', 176, 'red', 'white', y, '16px 40px 10px', '0.01em'); add(title, tm.title, 'slam'); y += title.offsetHeight + 16;
    const date = line(R.facts.dates.toUpperCase(), 'ui', 50, 'white', 'ink', y, '17px 34px', '0.08em'); add(date, tm.date, 'wipe'); y += date.offsetHeight + 18;
    const lev = line(R.facts.levels, 'ui', 40, 'black', 'white', y, '16px 30px', '0.1em'); add(lev, tm.levels, 'wipe'); y += lev.offsetHeight + 12;
    const pay = line(R.facts.payment, 'ui', 40, 'red', 'white', y, '16px 30px', '0.1em'); add(pay, tm.payment, 'wipe'); y += pay.offsetHeight + 34;
    const pill = line('COMMENT DANCE', 'disp', 116, 'white', 'red', y, '14px 44px 8px', '0.02em'); pill.style.borderRadius = '120px'; add(pill, tm.pill, 'slam'); y += pill.offsetHeight + 18;
    const sub = line(R.facts.ctaSub, 'ui', 36, 'black', 'white', y, '14px 26px', '0.12em'); add(sub, tm.sub, 'wipe');
    items.push({ update(t) {
      const on = t >= T;
      wrap.style.display = on ? 'block' : 'none';
      if (!on) return;
      for (const p of parts) {
        const q = clamp((t - p.t) / (8 * FR)), el = p.el;
        if (q <= 0) { el.style.opacity = '0'; continue; }
        el.style.opacity = '1'; el.style.clipPath = 'none';
        let sc = 1, tx = 0;
        if (p.kind === 'wipe') { el.style.clipPath = `inset(0 ${(1 - outExpo(q)) * 100}% 0 0)`; tx = (1 - outExpo(q)) * -30; }
        else if (p.kind === 'slam') { sc = lerp(1.35, 1, clamp(outBack(q), 0, 1.12)); el.style.opacity = String(clamp(q * 3)); }
        else if (p.kind === 'pop') { sc = lerp(0.5, 1, outBack(q)); el.style.opacity = String(clamp(q * 4)); }
        if (el === pill && t > tm.pill + 0.3) sc *= 1 + 0.04 * beatPulse(t);
        el.style.transformOrigin = '50% 50%';
        el.style.transform = `translateX(${tx.toFixed(2)}px) scale(${sc.toFixed(4)})`;
      }
    } });
  }

  /* ---------- cover (poster) ---------- */
  function coverLayout(o) {
    const w = mk('fill');
    const sheetEl = mk('fill', w); sheetEl.style.background = 'linear-gradient(to bottom, rgba(16,16,16,.55) 0%, rgba(16,16,16,.05) 30%, rgba(16,16,16,.05) 45%, rgba(16,16,16,.8) 100%)';
    const slabEl = (txt, size, bg, color, x, y, font) => {
      const e = mk('abs ' + (font || 'disp'), w); e.textContent = txt; e.style.fontSize = size + 'px'; e.style.background = col(bg); e.style.color = col(color);
      e.style.padding = font === 'ui' ? '16px 28px' : Math.round(size * 0.1) + 'px ' + Math.round(size * 0.22) + 'px'; e.style.left = x + 'px'; e.style.top = y + 'px'; return e;
    };
    const lg = mk('logo', w); const im = document.createElement('img'); im.src = '../../assets/tour-architex-logo.jpg'; im.style.width = '196px'; lg.appendChild(im);
    lg.style.left = '60px'; lg.style.top = '270px'; lg.style.width = '232px'; lg.style.height = '232px';
    let y = o.y;
    o.lines.forEach(l => { const e = slabEl(l.text, l.size, l.bg, l.color, 60, y); y += e.offsetHeight + 14; });
    y += 16;
    const d = slabEl(R.facts.title.toUpperCase() + ' · ' + R.facts.dates.toUpperCase(), 40, 'white', 'ink', 60, y, 'ui'); y += d.offsetHeight + 14;
    slabEl(o.footer || 'COMMENT DANCE', 40, 'red', 'white', 60, y, 'ui');
  }

  /* ---------- build ---------- */
  for (const o of R.overlays) {
    ({ scrim, sheet, slab, wipe, tabs, captions, cta, cover: coverLayout })[o.type](o);
  }
  window.REEL_DUR = R.duration;
  window.setT = t => { for (const it of items) it.update(t); };
  window.READY = true;
})().catch(e => { window.ERR = String(e && e.stack || e); });
