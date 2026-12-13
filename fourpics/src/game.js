/* 4 Pics, 1 Word — game engine: questions, timer, scoring, host panel, keyboard, persistence, audience-window sync. */
(function () {
  const FP = (window.FP = window.FP || {});
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const TC = ['#3d8bff', '#36c46b', '#ffb300', '#a56bff'];
  const P = FP.PUZZLES, N = P.length, TARGET = 10, SECS = 20, KEY = 'fp1w.christian.v1';
  FP.A = p => (window.FP_ASSETS && window.FP_ASSETS[p]) || p;
  const AUD = /[?&#]audience/.test(location.search + location.hash);
  FP.AUD = AUD; if (AUD) document.body.classList.add('audience');

  // ---------- persistence (works even when storage is blocked) ----------
  let memStore = null, storageOK = true;
  function load() { try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; } catch (e) { storageOK = false; return memStore; } }
  function persist(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { storageOK = false; memStore = JSON.parse(JSON.stringify(o)); } }
  const fresh = () => ({ v: 1, names: ['GROUP 1', 'GROUP 2', 'GROUP 3', 'GROUP 4'], qi: 0, rec: {}, rev: {}, conn: {}, hist: [], screen: 'home', narr: 'bundled', tm: { status: 'idle', remaining: SECS }, snd: { music: true, sfx: true, voice: true } });
  let S = Object.assign(fresh(), AUD ? {} : (load() || {}));
  S.names = (S.names || []).concat(['GROUP 1', 'GROUP 2', 'GROUP 3', 'GROUP 4']).slice(0, 4).map((n, i) => (n && String(n).trim()) ? String(n).slice(0, 24) : 'GROUP ' + (i + 1));
  S.qi = Math.max(0, Math.min(N - 1, S.qi | 0)); S.rec = S.rec || {}; S.rev = S.rev || {}; S.conn = S.conn || {}; S.hist = S.hist || [];
  S.snd = Object.assign({ music: true, sfx: true, voice: true }, S.snd || {});
  FP.state = S;
  const T = { status: 'idle', remaining: SECS, endAt: 0, lastInt: SECS };
  if (S.tm && (S.tm.status === 'running' || S.tm.status === 'paused')) { T.status = 'paused'; T.remaining = Math.max(0.1, Math.min(SECS, +S.tm.remaining || SECS)); T.lastInt = Math.ceil(T.remaining); }
  else if (S.tm && (S.tm.status === 'timeup' || S.tm.status === 'stopped')) { T.status = S.tm.status; T.remaining = +S.tm.remaining || 0; }
  FP.T = T;
  let ov = false, lastEff = null, justHit = -1, imgsReady = false, imgToken = 0, loadedQ = -1, boxQ = -1, boxRev = false, wonShown = false;
  const now = () => performance.now();
  const cur = () => P[S.qi];
  const pad2 = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- sync to an optional audience window ----------
  let chan = null; try { if ('BroadcastChannel' in window) chan = new BroadcastChannel('fp1w-christian-sync'); } catch (e) { chan = null; }
  const send = m => { if (chan && !AUD) try { chan.postMessage(m); } catch (e) { } };
  function pubState() { return { names: S.names, qi: S.qi, rec: S.rec, rev: S.rev, conn: S.conn, hist: S.hist, screen: S.screen, narr: S.narr, ov, tm: { status: T.status, remaining: T.remaining, wallEnd: T.status === 'running' ? Date.now() + T.remaining * 1000 : 0 } }; }
  function publish() { send({ k: 'state', s: pubState() }); }
  FP.sfx = (n, a) => { FP.audio.play(n, a); send({ k: 'sfx', n, a }); };
  FP.toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(FP.toast._t); FP.toast._t = setTimeout(() => t.classList.remove('on'), 3200); };

  // ---------- derived data ----------
  function totals() { const t = [0, 0, 0, 0]; for (const k in S.rec) { const r = S.rec[k]; if (r && r.t != null) t[r.t]++; } return t; }
  function winner() { const t = totals(); for (let i = 0; i < 4; i++) if (t[i] >= TARGET) return i; return -1; }
  const effScreen = () => FP.intro.active ? 'intro' : (S.screen === 'game' && winner() >= 0 ? 'winner' : S.screen);
  function save() {
    if (AUD) return;
    S.tm = { status: T.status, remaining: +T.remaining.toFixed(2) };
    persist(S); publish();
  }

  // ---------- pictures ----------
  function loadImages() {
    const q = S.qi, tok = ++imgToken; imgsReady = false; loadedQ = q; $('#loading').classList.remove('hide');
    const ims = [1, 2, 3, 4].map(i => $('#pic' + i)); ims.forEach(im => im.classList.remove('ready'));
    const jobs = ims.map((im, i) => new Promise(res => { const src = FP.A(P[q].imgs[i]); im.onload = () => res(true); im.onerror = () => res(false); im.src = src; if (im.complete && im.naturalWidth) res(true); }));
    Promise.all(jobs).then(ok => {
      if (tok !== imgToken) return;
      const all = ok.every(Boolean); imgsReady = all; ims.forEach(im => im.classList.add('ready')); $('#loading').classList.add('hide');
      if (!all) FP.toast('Some pictures failed to load — check the assets folder.');
      render(); const nx = P[q + 1]; if (nx) nx.imgs.forEach(s => { const i = new Image(); i.src = FP.A(s); });
    });
  }

  // ---------- timer ----------
  function timerStart() {
    if (winner() >= 0) return FP.toast('The game has a winner. Undo the last point or reset to play on.');
    if (T.status === 'running') return timerPause();
    if (!imgsReady) return FP.toast('Pictures are still loading — one moment.');
    if (T.status === 'timeup' || T.status === 'stopped') return FP.toast('Round is finished. Press T (Reset timer) to run it again, or go to the next question.');
    if (T.status === 'idle') T.remaining = SECS;
    T.endAt = now() + T.remaining * 1000; T.status = 'running'; T.lastInt = Math.ceil(T.remaining);
    FP.sfx('start'); FP.audio.music('tension', 0.55); save(); render();
  }
  // quiet background music whenever nothing louder (intro, timer, winner) is playing
  function idleMusic() { if (AUD || wonShown || (FP.intro && FP.intro.active)) return; FP.audio.music('bed'); }
  function timerPause() { if (T.status !== 'running') return; T.remaining = Math.max(0, (T.endAt - now()) / 1000); T.status = 'paused'; idleMusic(); save(); render(); }
  function timerReset() { T.status = 'idle'; T.remaining = SECS; T.lastInt = SECS; idleMusic(); save(); render(); }
  function timerStop() { if (T.status === 'running') T.remaining = Math.max(0, (T.endAt - now()) / 1000); if (T.status === 'running' || T.status === 'paused' || T.status === 'idle') T.status = 'stopped'; idleMusic(); }
  function loop() {
    if (T.status === 'running') {
      const rem = (T.endAt - now()) / 1000;
      if (rem <= 0) { T.remaining = 0; T.status = 'timeup'; idleMusic(); FP.sfx('timeup'); save(); render(); }
      else { T.remaining = rem; const ci = Math.ceil(rem); if (ci !== T.lastInt) { T.lastInt = ci; FP.sfx(ci <= 5 ? 'tickUrgent' : 'tick'); } }
      renderTimer();
    }
  }
  setInterval(loop, 100);

  // ---------- actions ----------
  function go(i, quiet) {
    if (i < 0) return FP.toast('This is the first question.');
    if (i >= N) return FP.toast('That was the last prepared question. The host may run sudden-death questions manually — the winning target stays at 10.');
    S.qi = i; T.status = 'idle'; T.remaining = SECS; T.lastInt = SECS; idleMusic(); if (!quiet) FP.audio.play('whoosh');
    save(); render();
  }
  function reveal() {
    const id = cur().id; if (S.rev[id]) return; S.rev[id] = 1; timerStop(); FP.sfx('reveal'); animReveal = true; save(); render();
    setTimeout(() => { FP.sfx('chime'); }, 350 + cur().answer.length * 90);
  }
  let animReveal = false;
  function toggleConn() { const id = cur().id; if (!S.rev[id]) return FP.toast('Reveal the answer first, then show the connection.'); S.conn[id] = !S.conn[id]; save(); render(); }
  function award(t, fromPanel) {
    if (winner() >= 0) return FP.toast('The game already has a winner. Undo the last point to correct it, or reset the game.');
    const id = cur().id, r = S.rec[id];
    if (r && r.t === t) { if (fromPanel) return undoAward(); return FP.toast(`${S.names[t]} already has the point for this round. Press U to undo.`); }
    if (r && r.t != null) { S.hist = S.hist.filter(x => x !== id); }
    S.rec[id] = { t }; S.hist.push(id); timerStop(); justHit = t; setTimeout(() => { justHit = -1; renderScore(); }, 1100);
    FP.sfx('chime'); FP.toast(`+1 ${S.names[t]}  (press U to undo)`); save(); render();
    if (winner() >= 0) setTimeout(() => FP.toast(`${S.names[t]} reached ${TARGET} points!`), 300);
  }
  function unscored() {
    if (winner() >= 0) return FP.toast('The game already has a winner.');
    const id = cur().id; if (S.rec[id] && S.rec[id].t != null) { FP.toast('This round already has a point. Undo it first.'); return; }
    S.rec[id] = { u: 1 }; timerStop(); FP.toast('Round marked UNSCORED'); save(); render();
  }
  function undoAward() {
    const id = cur().id;
    if (S.rec[id]) { const was = S.rec[id]; delete S.rec[id]; S.hist = S.hist.filter(x => x !== id); FP.toast(was.t != null ? 'Point removed' : 'Unscored mark removed'); save(); render(); return; }
    if (winner() >= 0 && S.hist.length) { const last = S.hist.pop(); delete S.rec[last]; S.qi = P.findIndex(p => p.id === last); T.status = 'idle'; T.remaining = SECS; FP.toast('Last point removed — game is back on'); save(); render(); return; }
    FP.toast('Nothing to undo on this question.');
  }
  function resetGame() {
    const names = S.names.slice(), snd = S.snd, narr = S.narr; const f = fresh(); Object.keys(S).forEach(k => delete S[k]); Object.assign(S, f, { names, snd, narr, screen: 'home' });
    T.status = 'idle'; T.remaining = SECS; ov = false; wonShown = false; idleMusic(); save(); render(); FP.toast('Game reset. Team names were kept.');
  }
  function begin() { FP.intro.stop(); S.screen = 'game'; document.body.dataset.screen = 'game'; wonShown = false; idleMusic(); FP.audio.play('whoosh'); save(); render(); }
  function toTitle() { if (FP.intro.active) FP.intro.stop(); S.screen = 'home'; idleMusic(); save(); render(); }
  function confirmBox(title, text, yes) {
    $('#m-title').textContent = title; $('#m-text').textContent = text; $('#modal').classList.remove('hide');
    const close = () => { $('#modal').classList.add('hide'); $('#m-yes').onclick = $('#m-no').onclick = null; };
    $('#m-no').onclick = close; $('#m-yes').onclick = () => { close(); yes(); };
  }
  const modalOpen = () => !$('#modal').classList.contains('hide');
  function introCmd(cmd, a) {
    if (AUD) return;
    send({ k: 'intro', cmd, a });
    switch (cmd) {
      case 'start': FP.intro.start(a || 0); break; case 'replay': FP.intro.replay(); break; case 'next': FP.intro.next(); break; case 'prev': FP.intro.prev(); break;
      case 'pause': FP.intro.togglePause(); break; case 'skip': FP.intro.skip(); break; case 'countdown': FP.intro.countdown(); break;
    }
    render();
  }
  function fullscreen() {
    const d = document, el = d.documentElement; const inFs = d.fullscreenElement || d.webkitFullscreenElement;
    try { if (inFs) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { const p = (el.requestFullscreen || el.webkitRequestFullscreen); if (!p) throw 0; const r = p.call(el); if (r && r.catch) r.catch(() => FP.toast('Fullscreen was blocked by the browser. Press F11 instead.')); } }
    catch (e) { FP.toast('Fullscreen is not available here. Press F11 (or use your browser menu).'); }
  }
  function openAudience() {
    const url = location.href.split('#')[0].split('?')[0] + '?audience=1'; const w = window.open(url, 'fp1w_audience', 'popup=yes,width=1280,height=720');
    if (!w) return FP.toast('The browser blocked the new window. Allow pop-ups, then try again.');
    FP.audio.setFlag('here', false); $('#c-here').checked = false; FP.toast('Audience window opened. Drag it to the projector, press F there, and click once to enable its sound. Sound now plays there.');
    setTimeout(publish, 1200);
  }

  // ---------- rendering ----------
  function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); const st = $('#stage'); st.style.transform = `translate(${-960 * s}px,${-540 * s}px) scale(${s})`; }
  function buildBoxes() {
    const p = cur(), n = p.answer.length, el = $('#boxes'); const w = Math.min(118, Math.floor((1204 - 10 * (n - 1)) / n)), h = Math.round(Math.min(130, w * 1.22));
    el.innerHTML = ''; for (let i = 0; i < n; i++) { const b = document.createElement('div'); b.className = 'lb'; b.style.cssText = `width:${w}px;height:${h}px;font-size:${Math.round(w * 0.74)}px`; b.innerHTML = '<span></span>'; el.appendChild(b); }
    boxQ = S.qi; boxRev = false;
  }
  function renderBoxes() {
    if (boxQ !== S.qi) buildBoxes();
    const p = cur(), rev = !!S.rev[p.id];
    if (rev !== boxRev) {
      $$('#boxes .lb').forEach((b, i) => { const sp = b.firstChild; if (rev) { sp.textContent = p.answer[i]; sp.style.setProperty('--ld', animReveal ? (i * 0.09) + 's' : '0s'); if (!animReveal) sp.style.animationDuration = '.01s'; else sp.style.animationDuration = ''; b.classList.add('show'); } else { sp.textContent = ''; b.classList.remove('show'); } });
      boxRev = rev; animReveal = false;
    }
  }
  function renderTimer() {
    const t = $('#timer'), r = T.status === 'running' ? Math.max(0, (T.endAt - now()) / 1000) : T.remaining, shown = (T.status === 'idle') ? SECS : Math.ceil(r - 0.0001);
    $('#t-num').textContent = Math.max(0, T.status === 'timeup' ? 0 : shown);
    const fg = $('#tr-fg'); fg.style.strokeDashoffset = (1118.5 * (1 - (T.status === 'idle' ? 1 : r / SECS))).toFixed(1);
    t.classList.toggle('idle', T.status === 'idle'); t.classList.toggle('warn', (T.status === 'running' || T.status === 'paused') && r <= 10 && r > 5); t.classList.toggle('hot', (T.status === 'running' || T.status === 'paused') && r <= 5 || T.status === 'timeup');
  }
  function renderScore() {
    const tot = totals(), el = $('#score'); if (el.children.length !== 4) el.innerHTML = [0, 1, 2, 3].map(i => `<div class="sc-row" style="--tc:${TC[i]}"><i></i><div class="sc-name"></div><div class="sc-pts"></div><div class="sc-bar"></div></div>`).join('');
    Array.from(el.children).forEach((row, i) => { row.children[1].textContent = S.names[i]; row.children[2].textContent = tot[i]; row.children[3].style.width = `calc((100% - 18px) * ${Math.min(1, tot[i] / TARGET)})`; row.classList.toggle('hit', justHit === i); });
  }
  function statusText() {
    const r = S.rec[cur().id];
    if (r && r.t != null) return ['ok', `✔ POINT · ${S.names[r.t].toUpperCase()}`];
    if (r && r.u) return ['', 'UNSCORED ROUND'];
    if (T.status === 'timeup') return ['up', "TIME'S UP!"];
    if (T.status === 'paused') return ['', 'PAUSED'];
    return ['', ''];
  }
  function render() {
    fit();
    const eff = effScreen(); document.body.dataset.screen = eff;
    const p = cur(), tot = totals(), wi = winner();
    if (eff !== lastEff) { onEnterScreen(eff); lastEff = eff; }
    // header + pictures
    $('#g-qno').textContent = `QUESTION ${pad2(p.id)} OF ${N}`;
    if (loadedQ !== S.qi && (eff === 'game' || eff === 'winner' || !loadedQ || loadedQ < 0)) loadImages();
    renderBoxes(); renderTimer(); renderScore();
    const st = statusText(), se = $('#t-status'); se.textContent = st[1]; se.className = st[0];
    const cn = $('#conn'); const showC = !!(S.rev[p.id] && S.conn[p.id]); cn.classList.toggle('hide', !showC); if (showC) cn.textContent = p.logic;
    // winner screen
    if (wi >= 0) { $('#win-team').textContent = S.names[wi]; $('#win-team').style.setProperty('--wc', TC[wi]); $('#win-score').textContent = tot[wi]; }
    // scoreboard overlay
    const o = $('#ov-score'); o.classList.toggle('hide', !(ov && (eff === 'game' || eff === 'winner')));
    if (ov) $('#ovs-cards').innerHTML = [0, 1, 2, 3].map(i => `<div class="ovs-card" style="--tc:${TC[i]}"><div class="n">${esc(S.names[i])}</div><div class="p">${tot[i]}</div><div class="dots">${Array.from({ length: TARGET }, (_, k) => `<i class="${k < tot[i] ? 'f' : ''}"></i>`).join('')}</div></div>`).join('');
    // home
    renderHome();
    if (!AUD) renderHost();
    const ic = $('#ixctl'); ic.classList.toggle('hide', !FP.intro.active);
    $('#x-pause').textContent = FP.intro.paused ? '▶' : '❚❚';
    $('#x-mute').style.opacity = (FP.audio.flags.voice || FP.audio.flags.music) ? 1 : 0.4;
  }
  function onEnterScreen(eff) {
    if (eff === 'winner') {
      if (!wonShown) { wonShown = true; setTimeout(() => { FP.audio.music('win'); FP.sfx('win'); }, 150); }
      const c = $('#confetti'); if (!c.children.length) { const cols = ['#f6c443', '#fff2b8', '#4fdcff', '#fff']; for (let i = 0; i < 46; i++) { const d = document.createElement('i'); d.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 4]};animation-duration:${5 + Math.random() * 5}s;animation-delay:${-Math.random() * 8}s;opacity:.85`; c.appendChild(d); } }
    } else { wonShown = false; if (FP.audio.musicMode === 'win') idleMusic(); }
    if (eff === 'game' && loadedQ !== S.qi) loadImages();
  }
  function renderHome() {
    const h = $('#hs-teams'); if (!h.children.length) { h.innerHTML = [0, 1, 2, 3].map(i => `<label class="hs-team" style="--tc:${TC[i]}"><i></i><input data-t="${i}" maxlength="24" spellcheck="false"></label>`).join(''); h.addEventListener('input', e => { const i = +e.target.dataset.t; S.names[i] = e.target.value.trim() ? e.target.value.slice(0, 24) : 'GROUP ' + (i + 1); save(); renderScore(); renderHost(); }); h.addEventListener('blur', () => renderHome(), true); }
    Array.from(h.querySelectorAll('input')).forEach((inp, i) => { if (document.activeElement !== inp) inp.value = S.names[i]; });
    const prog = Object.keys(S.rec).length > 0 || S.qi > 0;
    $('#h-start').textContent = prog ? 'RESUME GAME' : 'START GAME';
    $('#h-narr').value = S.narr; const fn = FP.intro.fileName; $('#h-filename').textContent = fn ? '✔ ' + fn : '';
  }
  FP.refreshNarr = () => { $('#h-narr').value = S.narr; $('#h-narr2').value = S.narr; $('#h-filename').textContent = FP.intro.fileName ? '✔ ' + FP.intro.fileName : ''; $('#h-filename2').textContent = $('#h-filename').textContent; };
  function renderHost() {
    const hp = $('#host'); if (hp.classList.contains('hide')) return;
    const p = cur(), r = S.rec[p.id], tot = totals(), wi = winner();
    $('#h-qline').textContent = `Q ${pad2(p.id)} / ${N} · ${p.answer.length} letters · ${p.type}`;
    $('#h-ans').textContent = p.answer; $('#h-logic').textContent = p.logic ? 'Connection: ' + p.logic : '';
    const run = { idle: 'Timer ready (20 s)', running: 'Timer running', paused: 'Timer paused', timeup: "Time's up", stopped: 'Timer stopped' }[T.status];
    $('#h-status').textContent = `${run} · pictures ${imgsReady ? 'loaded' : 'loading…'} · ${S.rev[p.id] ? 'answer revealed' : 'answer hidden'}`;
    $('#h-live').textContent = AUD ? '' : (FP.intro.active ? 'INTRO' : eff0());
    const bt = $('#b-timer'); bt.textContent = T.status === 'running' ? '❚❚ Pause (Space)' : (T.status === 'paused' ? '▶ Resume (Space)' : '▶ Start 20 s (Space)'); bt.disabled = FP.intro.active || S.screen !== 'game';
    $('#h-award').innerHTML = [0, 1, 2, 3].map(i => `<button class="aw ${r && r.t === i ? 'on' : ''}" style="--tc:${TC[i]}" data-aw="${i}" ${(wi >= 0 && !(r && r.t === i)) ? 'disabled' : ''}><span>${i + 1} · ${esc(S.names[i])}</span><b>${tot[i]}</b></button>`).join('');
    $('#h-recnote').textContent = r ? (r.t != null ? `This round: point to ${S.names[r.t]} (tap the same team again to remove, or another team to correct).` : 'This round: marked UNSCORED.') : 'This round: no point awarded yet.';
    $('#b-reveal').disabled = !!S.rev[p.id]; $('#b-conn').textContent = S.conn[p.id] ? 'Hide connection (C)' : 'Show connection (C)';
    $('#h-jump').max = N; const tm = $('#h-teams'); if (tm.children.length !== 4) { tm.innerHTML = [0, 1, 2, 3].map(i => `<label style="--tc:${TC[i]}"><input data-hn="${i}" maxlength="24" spellcheck="false"></label>`).join(''); tm.addEventListener('input', e => { const i = e.target.dataset.hn; if (i == null) return; S.names[+i] = e.target.value.trim() ? e.target.value.slice(0, 24) : 'GROUP ' + (+i + 1); save(); renderScore(); }); }
    Array.from(tm.querySelectorAll('input')).forEach((inp, i) => { if (document.activeElement !== inp) inp.value = S.names[i]; });
    $('#c-music').checked = FP.audio.flags.music; $('#c-sfx').checked = FP.audio.flags.sfx; $('#c-voice').checked = FP.audio.flags.voice; $('#c-here').checked = FP.audio.flags.here;
    $('#h-narr2').value = S.narr; $('#b-go').classList.toggle('hide', !(FP.intro.active && FP.intro.ready));
    $('#h-foot').textContent = storageOK ? 'Progress is saved automatically in this browser.' : 'Browser storage is unavailable here — progress will NOT survive a reload.';
  }
  const eff0 = () => ({ home: 'TITLE', game: 'GAME', winner: 'WINNER', intro: 'INTRO' }[effScreen()]);

  // ---------- host panel wiring ----------
  function buildStatic() {
    $('#h-key').innerHTML = P.map(p => `${pad2(p.id)} ${p.answer} (${p.answer.length})`).join('<br>');
    $('#h-script').innerHTML = (FP.NARRATION_SCRIPT || []).map(t => `<p>${esc(t)}</p>`).join('');
    $('#h-keys').innerHTML = [['Space', 'start / pause / resume timer (during intro: pause · ready: countdown)'], ['R', 'reveal answer'], ['C', 'show / hide connection'], ['← →', 'previous / next question (intro: scene)'], ['1 2 3 4', 'award the point to that team'], ['0', 'unscored round'], ['U', 'undo award'], ['T', 'reset timer'], ['S', 'scoreboard (intro: skip)'], ['I', 'play intro (title screen)'], ['H', 'show / hide host panel'], ['F', 'fullscreen'], ['M', 'mute / unmute everything'], ['Esc', 'close panel / overlay']].map(([k, v]) => `<kbd>${k}</kbd><span>${v}</span>`).join('');
  }
  function wire() {
    const on = (id, fn) => { const e = $(id); if (e) e.addEventListener('click', ev => { ev.preventDefault(); fn(ev); e.blur && e.blur(); }); };
    on('#b-timer', timerStart); on('#b-treset', timerReset); on('#b-reveal', reveal); on('#b-conn', toggleConn); on('#b-prev', () => go(S.qi - 1)); on('#b-next', () => go(S.qi + 1));
    on('#b-unscored', unscored); on('#b-undo', undoAward); on('#b-jump', () => { const v = parseInt($('#h-jump').value, 10); if (v >= 1 && v <= N) go(v - 1); else FP.toast(`Enter a number from 1 to ${N}.`); });
    on('#b-score', () => { ov = !ov; save(); render(); }); on('#b-full', fullscreen); on('#b-aud', openAudience); on('#b-intro', () => { S.screen = 'home'; introCmd('start', 0); });
    on('#b-title', toTitle); on('#b-go', () => introCmd('countdown'));
    on('#b-reset', () => confirmBox('Reset the entire game?', 'All scores, revealed answers and question progress will be cleared. Team names are kept. This cannot be undone.', resetGame));
    $('#h-award').addEventListener('click', e => { const b = e.target.closest('[data-aw]'); if (b && !b.disabled) award(+b.dataset.aw, true); });
    $('#h-close').addEventListener('click', () => toggleHost(false)); $('#gear').addEventListener('click', () => toggleHost());
    $('#h-ans').addEventListener('click', e => e.currentTarget.classList.toggle('peek'));
    ['music', 'sfx', 'voice', 'here'].forEach(k => $('#c-' + k).addEventListener('change', e => { FP.audio.setFlag(k, e.target.checked); if (k !== 'here') { S.snd[k] = e.target.checked; save(); } if (!e.target.checked && k === 'voice') FP.intro.active && 0; render(); }));
    // home
    on('#h-intro', () => introCmd('start', 0)); on('#h-start', begin);
    const narrChange = e => { S.narr = e.target.value; save(); FP.refreshNarr(); if (S.narr === 'imported' && !FP.intro.hasImport) FP.toast('Choose “Import MP3 / WAV…” to load your narration file.'); };
    $('#h-narr').addEventListener('change', narrChange); $('#h-narr2').addEventListener('change', narrChange);
    const fileChange = e => { const f = e.target.files && e.target.files[0]; if (f) FP.intro.importFile(f); e.target.value = ''; };
    $('#h-file').addEventListener('change', fileChange); $('#h-file2').addEventListener('change', fileChange);
    // intro controls
    on('#x-prev', () => introCmd('prev')); on('#x-next', () => introCmd('next')); on('#x-pause', () => introCmd('pause')); on('#x-replay', () => introCmd('replay')); on('#x-skip', () => introCmd('skip'));
    on('#x-mute', () => { const all = FP.audio.flags.voice || FP.audio.flags.music || FP.audio.flags.sfx; ['voice', 'music', 'sfx'].forEach(k => { FP.audio.setFlag(k, !all); S.snd[k] = !all; }); save(); render(); FP.toast(all ? 'Sound muted (M to unmute)' : 'Sound on'); });
    const xg = document.createElement('button'); xg.id = 'x-go'; xg.className = 'hide'; xg.textContent = '▶ START COUNTDOWN'; xg.style.cssText = 'color:#2a1a00;background:linear-gradient(180deg,#ffe58a,#f1b52e);border-radius:20px'; $('#ixctl').insertBefore(xg, $('#x-prev')); xg.addEventListener('click', () => introCmd('countdown'));
    // pointer activity: show gear / intro controls, hide cursor
    let idle; const wake = () => { document.body.classList.remove('cursor-hide'); $('#gear').classList.add('show'); $('#ixctl').classList.add('show'); clearTimeout(idle); idle = setTimeout(() => { $('#gear').classList.remove('show'); $('#ixctl').classList.remove('show'); document.body.classList.add('cursor-hide'); }, 3200); };
    ['mousemove', 'touchstart', 'pointerdown'].forEach(ev => document.addEventListener(ev, wake, { passive: true })); wake();
    // first interaction unlocks sound
    const unlock = () => { FP.audio.unlock(); $('#gate').classList.add('hide'); if (!AUD && !FP.intro.active && FP.audio.musicMode === 'off' && !wonShown) idleMusic(); }; document.addEventListener('pointerdown', unlock); document.addEventListener('keydown', unlock);
    window.addEventListener('resize', fit); document.addEventListener('fullscreenchange', fit);
  }
  function toggleHost(v) { if (AUD) return; const h = $('#host'); const open = v == null ? h.classList.contains('hide') : v; h.classList.toggle('hide', !open); render(); }

  // ---------- keyboard ----------
  document.addEventListener('keydown', e => {
    const tg = e.target; if (tg && tg.matches && tg.matches('input,select,textarea')) { if (e.key === 'Escape') tg.blur(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key; const low = k.length === 1 ? k.toLowerCase() : k;
    if (modalOpen()) { if (k === 'Escape') $('#m-no').click(); if (k === 'Enter') $('#m-yes').click(); e.preventDefault(); return; }
    if (low === 'h') { e.preventDefault(); return toggleHost(); }
    if (low === 'f') { e.preventDefault(); return fullscreen(); }
    if (low === 'm') { $('#x-mute').click(); return; }
    if (k === 'Escape') { if (ov) { ov = false; save(); render(); } else toggleHost(false); return; }
    if (k === '?') { toggleHost(true); const d = $('#h-keys').parentElement; d.open = true; return; }
    if (AUD) return;
    if (FP.intro.active) {
      if (k === ' ' || k === 'Enter') { e.preventDefault(); return FP.intro.ready ? introCmd('countdown') : introCmd('pause'); }
      if (k === 'ArrowRight') return introCmd('next'); if (k === 'ArrowLeft') return introCmd('prev'); if (low === 'r') return introCmd('replay'); if (low === 's') return introCmd('skip');
      return;
    }
    if (S.screen === 'home') { if (k === 'Enter') { e.preventDefault(); return begin(); } if (low === 'i') return introCmd('start', 0); return; }
    switch (true) {
      case k === ' ': e.preventDefault(); timerStart(); break;
      case low === 'r': reveal(); break; case low === 'c': toggleConn(); break;
      case k === 'ArrowRight' || low === 'n': go(S.qi + 1); break; case k === 'ArrowLeft' || low === 'p': go(S.qi - 1); break;
      case k >= '1' && k <= '4': award(+k - 1); break; case k === '0': unscored(); break; case low === 'u': undoAward(); break;
      case low === 't': timerReset(); break; case low === 's': ov = !ov; save(); render(); break;
    }
  });

  // ---------- audience-window receiver ----------
  if (AUD && chan) {
    $('#gate').classList.remove('hide');
    chan.onmessage = ev => {
      const m = ev.data; if (!m) return;
      if (m.k === 'state') {
        const s = m.s; Object.assign(S, { names: s.names, qi: s.qi, rec: s.rec, rev: s.rev, conn: s.conn, hist: s.hist, screen: s.screen, narr: s.narr }); ov = s.ov;
        T.status = s.tm.status; T.remaining = s.tm.remaining; if (s.tm.status === 'running') { T.endAt = now() + (s.tm.wallEnd - Date.now()); }
        if (s.screen === 'game' && FP.intro.active && !FP.intro.cdActive) FP.intro.stop(); if (s.screen === 'home' && FP.intro.active) FP.intro.stop();
        if (T.status === 'running') loop(); render();
      } else if (m.k === 'sfx') FP.audio.play(m.n, m.a);
      else if (m.k === 'intro') { const c = m.cmd; if (c === 'start') FP.intro.start(m.a || 0); else if (c === 'replay') FP.intro.replay(); else if (c === 'next') FP.intro.next(); else if (c === 'prev') FP.intro.prev(); else if (c === 'pause') FP.intro.togglePause(); else if (c === 'skip') FP.intro.skip(); else if (c === 'countdown') FP.intro.countdown(); render(); }
    };
    chan.postMessage({ k: 'hello' });
  }
  if (!AUD && chan) chan.onmessage = ev => { if (ev.data && ev.data.k === 'hello') publish(); };
  // audience timer must not double-fire sfx (host sends them): override in audience
  if (AUD) { const orig = FP.sfx; FP.sfx = () => { }; }

  // ---------- go ----------
  FP.game = { begin, save, refreshNarr: FP.refreshNarr, onScreen: e => { document.body.dataset.screen = e; }, go, award, reveal, timerStart, timerPause, timerReset, unscored, undoAward, totals, winner, resetGame, render, cur, get imgsReady() { return imgsReady; }, toggleConn, introCmd, toTitle, setOv(v) { ov = v; render(); } };
  buildStatic(); wire();
  FP.audio.flags.music = S.snd.music; FP.audio.flags.sfx = S.snd.sfx; FP.audio.flags.voice = S.snd.voice;
  if (AUD) { FP.audio.flags.here = true; }
  if (S.screen === 'game' || winner() >= 0) S.screen = 'game'; else S.screen = 'home';
  render();
  if (S.screen === 'game') loadImages();
  window.addEventListener('beforeunload', () => { if (!AUD) { S.tm = { status: T.status, remaining: T.remaining }; persist(S); } });
})();
