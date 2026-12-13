/* Original synthesized sound: music + effects (Web Audio, no external files). Narration clips are normal <audio> files. */
(function () {
  const FP = (window.FP = window.FP || {});
  let ctx = null, master, musicBus, sfxBus, analyser, noiseBuf;
  const flags = { music: true, sfx: true, voice: true, here: true };
  let musicMode = 'off', musicTimer = null, nextStepTime = 0, step = 0, intensity = 0.6, duckAmt = 1;
  const BPM = 124, STEP = 60 / BPM / 2; // 8th notes

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    master = ctx.createGain(); master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    analyser = ctx.createAnalyser(); analyser.fftSize = 512;
    master.connect(comp); comp.connect(analyser); analyser.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.0; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  function unlock() { const c = ensure(); if (c && c.state === 'suspended') c.resume(); return !!c; }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // ---- primitives ----
  function tone(f, t, dur, o = {}) {
    if (!ctx) return;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + dur);
    const v = (o.vol == null ? 0.3 : o.vol), a = o.attack || 0.005;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let out = g;
    if (o.lp) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.lp; osc.connect(fl); fl.connect(g); } else osc.connect(g);
    g.connect(o.bus || sfxBus); osc.start(t); osc.stop(t + dur + 0.05);
  }
  function noise(t, dur, o = {}) {
    if (!ctx) return;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = o.type || 'bandpass'; fl.frequency.setValueAtTime(o.f1 || 1000, t); if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + dur); fl.Q.value = o.q || 1;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.3, t + (o.attack || dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(o.bus || sfxBus); src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  // ---- sound effects ----
  const SFX = {
    tick(t) { tone(1200, t, 0.06, { type: 'square', vol: 0.22, lp: 3500 }); tone(600, t, 0.08, { type: 'triangle', vol: 0.2 }); },
    tickUrgent(t) { tone(1760, t, 0.08, { type: 'square', vol: 0.2, lp: 4000 }); tone(880, t, 0.12, { type: 'triangle', vol: 0.2 }); },
    timeup(t) { for (let i = 0; i < 3; i++) tone(260, t + i * 0.34, 0.3, { type: 'sawtooth', vol: 0.3, to: 150, lp: 1400 }); tone(110, t, 1.1, { type: 'sine', vol: 0.4, to: 60 }); },
    start(t) { noise(t, 0.35, { f1: 400, f2: 6000, vol: 0.25 }); tone(440, t + 0.25, 0.25, { type: 'triangle', vol: 0.25 }); tone(880, t + 0.3, 0.3, { type: 'triangle', vol: 0.25 }); },
    chime(t) { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { tone(f, t + i * 0.09, 0.9, { type: 'triangle', vol: 0.28 }); tone(f * 2, t + i * 0.09, 0.5, { type: 'sine', vol: 0.1 }); }); },
    wrong(t) { tone(180, t, 0.4, { type: 'square', vol: 0.2, to: 110, lp: 900 }); },
    reveal(t) { noise(t, 0.5, { f1: 300, f2: 5000, vol: 0.22 }); tone(392, t + 0.4, 0.5, { type: 'triangle', vol: 0.2 }); },
    letter(t, i = 0) { tone(520 + i * 55, t, 0.18, { type: 'triangle', vol: 0.2 }); tone(1040 + i * 110, t, 0.1, { type: 'sine', vol: 0.08 }); },
    whoosh(t) { noise(t, 0.6, { f1: 250, f2: 4500, vol: 0.2, q: 0.7 }); },
    pop(t) { tone(300, t, 0.12, { type: 'sine', vol: 0.3, to: 700 }); },
    hit(t) { tone(90, t, 0.5, { type: 'sine', vol: 0.55, to: 40 }); noise(t, 0.2, { f1: 800, f2: 200, vol: 0.2, attack: 0.01 }); },
    pip(t, i = 0) { tone(392 * Math.pow(2, i / 12 * 1.5), t, 0.2, { type: 'triangle', vol: 0.22 }); },
    ding(t) { tone(1318.5, t, 0.8, { type: 'sine', vol: 0.3 }); tone(1975.5, t + 0.05, 0.6, { type: 'sine', vol: 0.15 }); },
    cd(t) { tone(660, t, 0.22, { type: 'square', vol: 0.18, lp: 2500 }); tone(330, t, 0.25, { type: 'sine', vol: 0.3 }); },
    go(t) { [523.25, 659.25, 783.99, 1046.5].forEach(f => tone(f, t, 0.9, { type: 'sawtooth', vol: 0.12, lp: 3500 })); noise(t, 0.6, { f1: 600, f2: 7000, vol: 0.3 }); tone(100, t, 0.6, { type: 'sine', vol: 0.5, to: 45 }); },
    win(t) {
      const ch = [[0, [60, 64, 67]], [0.28, [65, 69, 72]], [0.56, [67, 71, 74]], [0.9, [72, 76, 79, 84]]];
      ch.forEach(([dt, notes]) => notes.forEach(n => { tone(mtof(n), t + dt, dt > 0.8 ? 1.9 : 0.4, { type: 'sawtooth', vol: 0.1, lp: 3200, attack: 0.02 }); tone(mtof(n - 12), t + dt, dt > 0.8 ? 1.9 : 0.4, { type: 'triangle', vol: 0.12 }); }));
      for (let i = 0; i < 12; i++) tone(mtof(84 + (i % 5) * 2), t + 1.0 + i * 0.07, 0.4, { type: 'sine', vol: 0.08 });
      tone(90, t + 0.9, 0.9, { type: 'sine', vol: 0.5, to: 45 });
    },
    save(t) { tone(700, t, 0.1, { type: 'sine', vol: 0.18 }); }
  };
  function play(name, arg) {
    if (!flags.sfx || !flags.here) return;
    if (!unlock() || !ctx || !SFX[name]) return;
    try { SFX[name](ctx.currentTime + 0.01, arg); } catch (e) { /* ignore */ }
  }

  // ---- music: original suspense loop (A minor, 124 BPM) ----
  const PROG = [[45, [57, 60, 64]], [41, [53, 57, 60]], [48, [55, 60, 64]], [43, [55, 59, 62]]]; // bass note + chord per bar
  function schedStep(t, s) {
    const bar = Math.floor(s / 8) % 4, st = s % 8, [bass, chord] = PROG[bar];
    const I = intensity;
    // pad (once per bar)
    if (st === 0) chord.forEach((n, i) => { tone(mtof(n), t, STEP * 8, { type: i % 2 ? 'sawtooth' : 'triangle', vol: 0.05 + 0.03 * I, attack: 0.6, lp: 900 + 800 * I, bus: musicBus }); });
    // pulsing bass
    tone(mtof(bass), t, STEP * 0.9, { type: 'sawtooth', vol: (st % 2 ? 0.1 : 0.17) * (0.5 + 0.5 * I), lp: 350 + 500 * I, bus: musicBus });
    // arp (sixteenth feel on each 8th, two notes)
    if (I > 0.35) { const n = chord[(s * 5) % 3] + (st % 4 === 3 ? 12 : 0) + 12; tone(mtof(n), t, STEP * 0.5, { type: 'square', vol: 0.035 * I, lp: 2200, bus: musicBus }); tone(mtof(n + 7), t + STEP / 2, STEP * 0.4, { type: 'square', vol: 0.025 * I, lp: 2200, bus: musicBus }); }
    // kick on 1 & 3 (quarter) and hats
    if (I > 0.5) { if (st % 4 === 0) tone(120, t, 0.18, { type: 'sine', vol: 0.4 * I, to: 45, bus: musicBus }); if (st % 2 === 1) noise(t, 0.05, { type: 'highpass', f1: 7000, vol: 0.06 * I, attack: 0.003, bus: musicBus }); if (st === 4) noise(t, 0.16, { f1: 1800, vol: 0.12 * I, attack: 0.005, bus: musicBus }); }
  }
  function musicLoop() {
    if (!ctx) return;
    while (nextStepTime < ctx.currentTime + 0.4) { if (musicMode !== 'off' && !curTrack) schedStep(Math.max(nextStepTime, ctx.currentTime + 0.01), step); nextStepTime += STEP; step++; }
  }
  // ---- recorded music (MP3 loops, played with plain <audio>, so it also works from a file) ----
  const TRACKS = { intro: 'm_intro', bed: 'm_bed', tension: 'm_tense' };
  const TVOL = { intro: 0.5, bed: 0.4, tension: 0.5 };
  const tEls = {}; let curTrack = null, fileFail = {};
  function trackEl(mode) {
    const id = TRACKS[mode]; if (!id || fileFail[mode]) return null;
    if (!tEls[mode]) { const a = new Audio(FP.A ? FP.A('assets/audio/' + id + '.mp3') : 'assets/audio/' + id + '.mp3'); a.loop = true; a.preload = 'auto'; a.volume = 0; a.addEventListener('error', () => { fileFail[mode] = 1; if (curTrack === mode) { curTrack = null; setMusicGain(); } }); tEls[mode] = a; }
    return tEls[mode];
  }
  function fileWanted() { return flags.music && flags.here; }
  function fileTargetVol(mode) { return (fileWanted() ? (TVOL[mode] || 0) : 0) * (duckAmt < 1 ? 0.45 : 1); }
  function fadeEl(a, to, ms, stopAfter) {
    if (a._fade) clearInterval(a._fade);
    const from = a.volume, n = Math.max(1, Math.round(ms / 50)); let k = 0;
    a._fade = setInterval(() => { k++; a.volume = Math.max(0, Math.min(1, from + (to - from) * k / n)); if (k >= n) { clearInterval(a._fade); a._fade = 0; if (stopAfter) { try { a.pause(); } catch (e) { } } } }, 50);
  }
  function applyFileMusic() {
    Object.keys(tEls).forEach(m => { if (m !== curTrack && !tEls[m].paused && !tEls[m]._leaving) { tEls[m]._leaving = 1; fadeEl(tEls[m], 0, 600, true); setTimeout(() => { tEls[m]._leaving = 0; }, 700); } });
    if (!curTrack) return;
    const a = tEls[curTrack]; if (!a) return;
    a._leaving = 0;
    const v = fileTargetVol(curTrack);
    if (a.paused && v > 0) { try { const pr = a.play(); if (pr && pr.catch) pr.catch(() => { }); } catch (e) { } }
    fadeEl(a, v, 500, v === 0);
  }
  function setMusicGain() {
    if (!ctx) return;
    const synthMode = curTrack ? 'off' : musicMode;
    const base = { off: 0, intro: 0.55, tension: 0.33, bed: 0.2, win: 0.5 }[synthMode] || 0;
    const v = (flags.music && flags.here ? base : 0) * duckAmt;
    musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setTargetAtTime(v, ctx.currentTime, 0.25);
    applyFileMusic();
  }
  function music(mode, inten) {
    if (!flags.here) { musicMode = mode; return; }
    if (!unlock()) return;
    if (inten != null) intensity = inten;
    musicMode = mode;
    curTrack = (mode !== 'off' && trackEl(mode)) ? mode : null;
    if (mode !== 'off' && !musicTimer) { nextStepTime = ctx.currentTime + 0.05; step = 0; musicTimer = setInterval(musicLoop, 100); }
    if (mode === 'off') setTimeout(() => { if (musicMode === 'off' && musicTimer) { clearInterval(musicTimer); musicTimer = null; } }, 1500);
    setMusicGain();
  }
  function duck(on) { duckAmt = on ? 0.32 : 1; setMusicGain(); }
  function setFlag(k, v) { flags[k] = v; if (k === 'music' || k === 'here') setMusicGain(); if (k === 'here' && !v) { try { FP.narr && FP.narr.stop(); } catch (e) { } } }
  function level() { if (!analyser) return 0; const d = new Uint8Array(analyser.fftSize); analyser.getByteTimeDomainData(d); let m = 0; for (const x of d) m = Math.max(m, Math.abs(x - 128)); return m / 128; }
  FP.audio = { get fileTrack() { return curTrack; }, get fileVolume() { return curTrack && tEls[curTrack] ? tEls[curTrack].volume : 0; }, get filePlaying() { return !!(curTrack && tEls[curTrack] && !tEls[curTrack].paused); }, flags, unlock, play, music, duck, setFlag, level, ensure, get ctx() { return ctx; }, get musicMode() { return musicMode; } };
})();
