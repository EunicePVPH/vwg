/* Dance Spain 2027 — interactions. Plain JavaScript, no libraries.
   Everything is scoped to #dance-spain-2027 and wrapped so it cannot clash with your theme or other plugins.
   Motion uses only CSS transforms and opacity, requestAnimationFrame and IntersectionObserver.
   Nothing here hijacks scrolling, and "reduce motion" settings are respected. */
(function () {
  'use strict';
  var ID = 'dance-spain-2027';
  var root = document.getElementById(ID);
  if (!root || root.getAttribute('data-ds-ready') === '1') { return; }
  root.setAttribute('data-ds-ready', '1');

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || root).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); }
  var raf = window.requestAnimationFrame ? function (f) { return window.requestAnimationFrame(f); } : function (f) { return setTimeout(function () { f(Date.now()); }, 16); };
  var reduce = false, saveData = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e1) {}
  try { saveData = !!(navigator.connection && navigator.connection.saveData); } catch (e2) {}
  var hasIO = 'IntersectionObserver' in window;

  function merge(a, b) {
    var out = {}, k;
    for (k in a) { if (Object.prototype.hasOwnProperty.call(a, k)) { out[k] = a[k]; } }
    for (k in b) {
      if (!Object.prototype.hasOwnProperty.call(b, k)) { continue; }
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) { out[k] = merge(a[k], b[k]); }
      else { out[k] = b[k]; }
    }
    return out;
  }
  var DEFAULTS = {
    contact: { name: 'Dr. José Luis Rodríguez', role: 'Tour Designer', email: 'JL@tourarchitex.com', phoneDisplay: '(646) 932-5834', phoneDial: '+16469325834' },
    links: { website: 'https://tourarchitex.com/', itineraryPdf: '', applicationUrl: '', parentInfoUrl: '', privacyUrl: '', termsUrl: '' },
    form: { mode: 'email', action: '', method: 'POST', extraFields: {} },
    countdown: { enabled: true, target: '2027-03-19T00:00:00+01:00' },
    share: { url: '', title: 'Dance Spain 2027', text: 'Dance Spain 2027: March 19–27, 2027. Who wants to dance with me?' },
    layout: { fullWidth: true, stickyOffset: 0, loadGoogleFonts: true, showSlotLabels: false, tempMediaNotice: false, assetBase: '' },
    media: { logo: '', hero: { video: '', poster: '', videoOnMobile: false, collage: [] }, wall: [], audio: { src: '' }, artists: [] },
    testimonials: [], designerBio: []
  };
  var C = merge(DEFAULTS, window.DANCE_SPAIN_2027_CONFIG || {});
  var K = C.contact;

  /* Only allow normal web links and relative paths. Blocks javascript: and similar. */
  function safeUrl(u) {
    u = String(u == null ? '' : u).replace(/^\s+|\s+$/g, '');
    if (!u) { return ''; }
    var m = /^([a-z][a-z0-9+.\-]*):/i.exec(u);
    if (m && !/^https?$/i.test(m[1])) { return ''; }
    return u;
  }
  /* Photo paths. A path that starts with assets/photos/ is rewritten to layout.assetBase + file name
     (so you can upload photos to the WordPress Media Library and set the folder once).
     A full web address, or a path starting with /, is used exactly as written. */
  function mu(u) {
    u = safeUrl(u);
    if (!u || /^(https?:)?\/\//i.test(u) || u.charAt(0) === '/') { return u; }
    var b = String((C.layout && C.layout.assetBase) || '').replace(/^\s+|[\s\/]+$/g, '');
    if (!b || u.indexOf('assets/photos/') !== 0) { return u; }
    return safeUrl(b + '/' + u.slice('assets/photos/'.length));
  }
  function enc(s) { return encodeURIComponent(s); }
  function mailto(subject, body) {
    return 'mailto:' + K.email + '?subject=' + enc(subject) + (body ? '&body=' + enc(body) : '');
  }
  function guard(name, fn) {
    try { fn(); } catch (err) { if (window.console && console.warn) { console.warn('[Dance Spain] ' + name + ' failed:', err); } }
  }
  function offsetPx() {
    var off = Number(C.layout.stickyOffset) || 0;
    var bar = document.getElementById('wpadminbar');
    try { if (bar && window.getComputedStyle(bar).position === 'fixed') { off += bar.offsetHeight; } } catch (e3) {}
    return off;
  }
  function stuckNavH() {
    var v = parseFloat(window.getComputedStyle(root).getPropertyValue('--ds-nav-h-s'));
    return isNaN(v) ? 62 : v;
  }
  /* Buttons keep their words inside a <span> (the hover fill sits behind it). */
  function btnSpan(el) { var f = el.firstElementChild; return f && f.tagName === 'SPAN' ? f : el; }
  function btnText(el, t) { btnSpan(el).textContent = t; }
  function mkBtn(tag, cls, text) {
    var n = document.createElement(tag); n.className = 'ds-btn ' + cls;
    var s = document.createElement('span'); s.textContent = text; n.appendChild(s);
    return n;
  }
  function lowBandwidth() {
    var c = navigator.connection;
    return !!(saveData || (c && /(^|-)(2g|3g)$/.test(c.effectiveType || '')));
  }
  function isNarrow() { try { return window.matchMedia('(max-width:899px)').matches; } catch (e) { return false; } }

  /* ---------- 1. full width inside WordPress ---------- */
  function fit() {
    root.style.setProperty('--ds-offset', offsetPx() + 'px');
    if (!C.layout.fullWidth) { return; }
    var s = root.style;
    s.setProperty('max-width', 'none', 'important');
    s.setProperty('margin-left', '0', 'important');
    s.setProperty('margin-right', '0', 'important');
    s.setProperty('width', 'auto', 'important');
    s.setProperty('left', '0px', 'important');
    s.setProperty('position', 'relative', 'important');
    var left = root.getBoundingClientRect().left;
    var vw = document.documentElement.clientWidth;
    s.setProperty('width', vw + 'px', 'important');
    s.setProperty('left', (-left) + 'px', 'important');
  }

  /* ---------- 2. fonts + logo ---------- */
  guard('fonts', function () {
    if (!C.layout.loadGoogleFonts || document.getElementById('ds-fonts-link')) { return; }
    var l1 = document.createElement('link'); l1.rel = 'preconnect'; l1.href = 'https://fonts.googleapis.com';
    var l2 = document.createElement('link'); l2.rel = 'preconnect'; l2.href = 'https://fonts.gstatic.com'; l2.crossOrigin = 'anonymous';
    var l3 = document.createElement('link'); l3.id = 'ds-fonts-link'; l3.rel = 'stylesheet';
    l3.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(l1); document.head.appendChild(l2); document.head.appendChild(l3);
  });
  guard('logo', function () {
    var u = safeUrl(C.media.logo);
    if (u) { root.style.setProperty('--ds-logo', 'url("' + u.replace(/"/g, '%22') + '")'); }
  });

  /* ---------- 3. links, contact, buttons ---------- */
  guard('links', function () {
    var L = C.links;
    $$('[data-ds-link]').forEach(function (a) {
      var u = safeUrl(L[a.getAttribute('data-ds-link')]);
      if (u) { a.setAttribute('href', u); a.hidden = false; }
      else if (a.hasAttribute('data-ds-hide-empty')) { a.hidden = true; }
    });
    var pol = $('[data-ds-policy]');
    if (pol) { pol.hidden = !$$('[data-ds-link][data-ds-hide-empty]', pol).some(function (a) { return !a.hidden; }); }
    $$('[data-ds-email]').forEach(function (a) { a.textContent = K.email; a.setAttribute('href', 'mailto:' + K.email); });
    $$('[data-ds-email-btn]').forEach(function (a) { if (!a.hasAttribute('data-ds-mailto')) { a.setAttribute('href', 'mailto:' + K.email); } });
    $$('[data-ds-phone]').forEach(function (a) { a.textContent = K.phoneDisplay; a.setAttribute('href', 'tel:' + K.phoneDial); });
    $$('[data-ds-phone-btn]').forEach(function (a) { btnText(a, 'Call or text ' + K.phoneDisplay); a.setAttribute('href', 'tel:' + K.phoneDial); });
    $$('[data-ds-mailto]').forEach(function (a) { a.setAttribute('href', mailto(a.getAttribute('data-ds-mailto'))); });
    var it = $('[data-ds-itinerary]'), pdf = safeUrl(L.itineraryPdf);
    if (it && pdf) { it.setAttribute('href', pdf); it.setAttribute('target', '_blank'); it.setAttribute('rel', 'noopener'); it.setAttribute('download', ''); btnText(it, 'Download the Itinerary (PDF)'); }
    var app = $('[data-ds-apply]'), appUrl = safeUrl(L.applicationUrl);
    if (app && appUrl) { app.setAttribute('href', appUrl); $('[data-ds-apply-wrap]').hidden = false; }
    var pi = $('[data-ds-parentinfo]'), piUrl = safeUrl(L.parentInfoUrl);
    if (pi) {
      if (piUrl) { pi.setAttribute('href', piUrl); pi.setAttribute('target', '_blank'); pi.setAttribute('rel', 'noopener'); }
      else { pi.setAttribute('href', mailto('Dance Spain 2027 parent information request', 'Hello Jose,\n\nI am a parent or guardian and I would like more information about Dance Spain 2027.\n\nThank you.')); }
    }
    $$('[data-ds-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });
    /* honest note while the photos are temporary */
    if (C.layout.tempMediaNotice) { $$('[data-ds-tempnote],[data-ds-tempnote-hero]').forEach(function (n) { n.hidden = false; }); }
  });

  /* ---------- 4. kinetic type: words and letters fly in from different directions ---------- */
  function rnd(i, s) { var x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); }
  function setKin(ki, i, dir) {
    var dx = 0, dy = 0, dr = 0, sc = 1, sgn = (i % 2) ? 1 : -1;
    if (dir === 'alt') { dx = sgn * 0.9; dy = 0.12; dr = sgn * 3; }
    else if (dir === 'up') { dy = 1.15; }
    else if (dir === 'pop') { dy = 0.25; dr = sgn * 7; sc = 0.35; }
    else if (dir === 'scatter') { dx = (rnd(i, 1) - 0.5) * 2.4; dy = -(0.9 + rnd(i, 2) * 1.3); dr = (rnd(i, 3) - 0.5) * 60; sc = 1.15; }
    else if (dir === 'scatter2') { dx = (rnd(i, 4) - 0.5) * 1.6; dy = 1 + rnd(i, 5) * 0.9; dr = (rnd(i, 6) - 0.5) * 40; sc = 0.9; }
    var st = ki.style;
    st.setProperty('--i', i); st.setProperty('--dx', dx.toFixed(2)); st.setProperty('--dy', dy.toFixed(2));
    st.setProperty('--dr', dr.toFixed(1) + 'deg'); st.setProperty('--sc', sc);
  }
  function splitKin(el) {
    var mode = el.getAttribute('data-kin') === 'letters' ? 'letters' : 'words';
    var dir = el.getAttribute('data-kin-dir') || 'up';
    var orig = el.innerHTML, n = 0;
    try {
      var text = el.textContent.replace(/\s+/g, ' ').replace(/^ | $/g, '');
      var vis = document.createElement('span'); vis.className = 'ds-kin__v'; vis.setAttribute('aria-hidden', 'true');
      var word = function (w) {
        var kw = document.createElement('span'); kw.className = 'kw';
        var bits = mode === 'letters' ? w.split('') : [w];
        bits.forEach(function (b) {
          var ki = document.createElement('span'); ki.className = 'ki'; ki.textContent = b;
          setKin(ki, n++, dir); kw.appendChild(ki);
        });
        return kw;
      };
      var walk = function (src, dst) {
        Array.prototype.slice.call(src.childNodes).forEach(function (nd) {
          if (nd.nodeType === 3) {
            nd.nodeValue.split(/(\s+)/).forEach(function (part) {
              if (!part) { return; }
              if (/^\s+$/.test(part)) { dst.appendChild(document.createTextNode(' ')); } else { dst.appendChild(word(part)); }
            });
          } else if (nd.nodeType === 1) {
            var c = nd.cloneNode(false); dst.appendChild(c); walk(nd, c);
          }
        });
      };
      walk(el, vis);
      var sr = document.createElement('span'); sr.className = 'ds-sr'; sr.textContent = text;
      el.textContent = '';
      el.appendChild(sr); el.appendChild(vis);
      el.classList.add('kin');
    } catch (err) { el.innerHTML = orig; }
  }
  function restartKin(el) {
    if (!el.classList.contains('kin')) { return; }
    el.classList.remove('is-in'); void el.offsetWidth;
    raf(function () { el.classList.add('is-in'); });
  }
  guard('kinetic', function () {
    if (reduce) { return; }
    $$('[data-kin]').forEach(splitKin);
  });

  /* ---------- 5. photo / video slots (all pictures come from assets/media-config.js) ---------- */
  function entry(path) {
    var parts = String(path).split('.'), o = C.media, i;
    for (i = 0; i < parts.length; i++) { o = o && o[parts[i]]; }
    return o;
  }
  var deferred = [];   /* pictures inside hidden panels load a little before you get there */
  function startImg(o) { if (!o.started) { o.started = true; o.img.src = o.url; } }
  function setSlot(el, path) {
    var e = entry(path), url = '', alt = '', pos = '';
    if (e && typeof e === 'object') { url = mu(e.image); alt = e.alt || ''; pos = e.pos || ''; } else if (typeof e === 'string') { url = mu(e); }
    var label = null;
    if (C.layout.showSlotLabels) {
      label = document.createElement('span'); label.className = 'ds-slot__label'; label.textContent = 'Photo slot: ' + path;
      el.appendChild(label);
    }
    if (!url) { return; }
    var img = new Image();
    img.alt = alt || el.getAttribute('data-ds-alt') || '';
    img.decoding = 'async';
    if (pos) { img.style.setProperty('--pos', pos); }
    img.onload = function () {
      el.classList.add('has-media');
      if (label && label.parentNode) { label.parentNode.removeChild(label); }
    };
    img.onerror = function () { if (img.parentNode) { img.parentNode.removeChild(img); } el.classList.remove('has-media'); };
    var panel = el.closest ? el.closest('[data-ds-panel]') : null;
    if (panel) {
      img.loading = 'eager';
      deferred.push({ img: img, url: url, panel: panel, sec: el.closest('[data-ds-prefetch]'), started: false });
    } else {
      img.loading = 'lazy'; img.src = url;
    }
    el.insertBefore(img, el.firstChild);
  }
  function loadPanelImgs(panel) { deferred.forEach(function (o) { if (o.panel === panel) { startImg(o); } }); }
  guard('slots', function () {
    $$('[data-ds-slot]').forEach(function (el) { setSlot(el, el.getAttribute('data-ds-slot')); });
    if (!hasIO) { deferred.forEach(startImg); return; }
    var secs = $$('[data-ds-prefetch]');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        deferred.forEach(function (o) { if (o.sec === en.target) { startImg(o); } });
        io.unobserve(en.target);
      });
    }, { rootMargin: '900px 0px 900px 0px' });
    secs.forEach(function (s) { io.observe(s); });
    /* anything not inside a prefetch section: load the active panel's pictures right away */
    deferred.forEach(function (o) { if (!o.sec) { startImg(o); } });
  });

  /* ---------- 6. inline silent video (only when a real file is set; photo stays as the fallback) ---------- */
  function inlineVideo(box, url, poster) {
    url = safeUrl(url);
    if (!box || !url || reduce || lowBandwidth() || !/\.(mp4|webm|ogv|m4v)(\?.*)?$/i.test(url)) { return; }
    if (isNarrow() && !(C.media.hero && C.media.hero.videoOnMobile)) { return; }
    var v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.preload = 'metadata';
    var pu = mu(poster); if (pu) { v.poster = pu; }
    v.src = url;
    v.addEventListener('loadeddata', function () { box.classList.add('is-on'); });
    v.addEventListener('error', function () { if (v.parentNode) { v.parentNode.removeChild(v); } box.classList.remove('is-on'); });
    box.appendChild(v);
    var p = v.play && v.play(); if (p && p.catch) { p.catch(function () {}); }
    if (hasIO) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { var q = v.play && v.play(); if (q && q.catch) { q.catch(function () {}); } } else { v.pause(); }
        });
      }, { threshold: 0.05 }).observe(box);
    }
  }
  guard('videos', function () {
    var H = C.media.hero || {};
    inlineVideo($('[data-ds-hero-video]'), H.video, H.poster);
    $$('[data-ds-inline-video]').forEach(function (b) {
      var e = entry(b.getAttribute('data-ds-inline-video'));
      if (e && typeof e === 'object') { inlineVideo(b, e.video, e.poster || e.image); }
    });
    var sv = $('[data-ds-show-video]'), se = entry('showcase.stage');
    if (sv && se && typeof se === 'object') { inlineVideo(sv, se.video, se.poster || se.image); }
  });

  /* ---------- 7. hero: powerful entrance, then a collage that keeps dealing new photos ---------- */
  var hero = $('[data-ds-hero]');
  function heroGo() {
    if (!hero || hero.classList.contains('is-go')) { return; }
    hero.classList.add('is-go');
    var kins = $$('[data-kin]', hero);
    kins.forEach(function (el, i) { setTimeout(function () { el.classList.add('is-in'); }, i === 0 ? 0 : 200 + (i - 1) * 320); });
    $$('.ds-frame.ds-reveal', hero).forEach(function (f, i) { setTimeout(function () { f.classList.add('is-in'); }, 380 + i * 180); });
    setTimeout(function () { hero.classList.add('is-settled'); }, 2800);
  }
  guard('hero', function () {
    if (!hero) { return; }
    var H = C.media.hero || {};
    var pool = (H.collage || []).map(function (x) { return x && mu(x.image) ? { src: mu(x.image), alt: x.alt || '', pos: x.pos || '' } : null; }).filter(Boolean);
    var boxes = $$('[data-ds-frame-slot]', hero);
    function mkImg(item, eager, first) {
      var img = new Image(); img.alt = item.alt; img.decoding = 'async';
      img.loading = eager ? 'eager' : 'lazy';
      if (first) { try { img.fetchPriority = 'high'; } catch (e4) {} }
      if (item.pos) { img.style.setProperty('--pos', item.pos); }
      return img;
    }
    boxes.forEach(function (box, k) {
      var item = pool[k]; if (!item) { return; }
      var img = mkImg(item, k < 3, k === 0);
      box._src = item.src;
      img.onload = function () { box.classList.add('has-media'); };
      img.onerror = function () { if (img.parentNode) { img.parentNode.removeChild(img); } };
      img.src = item.src; box.appendChild(img);
    });
    /* start the entrance once the big font is ready (or after a short wait) */
    var started = false;
    function go() { if (started) { return; } started = true; if (reduce) { hero.classList.add('is-go', 'is-settled'); $$('.ds-frame.ds-reveal', hero).forEach(function (f) { f.classList.add('is-in'); }); $$('[data-kin]', hero).forEach(function (el) { el.classList.add('is-in'); }); } else { heroGo(); } }
    var waited = 0;
    (function poll() {
      var ok = true;
      try { ok = !document.fonts || !document.fonts.check || document.fonts.check('40px Anton'); } catch (e5) { ok = true; }
      if (ok || waited >= 1000) { go(); return; }
      waited += 100; setTimeout(poll, 100);
    })();
    /* deal a new photo into one frame every few seconds */
    if (reduce || pool.length <= boxes.length) { return; }
    var next = boxes.length, turn = 0, order = [0, 2, 1, 3], visible = true;
    if (hasIO) { new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; }).observe(hero); }
    function swap() {
      if (document.hidden || !visible || !hero.classList.contains('is-settled')) { return; }
      var box = boxes[order[turn % order.length]]; turn++;
      if (!box || !box.offsetParent) { return; }
      var item = null, tries = 0;
      while (tries++ < pool.length) {
        var cand = pool[next % pool.length]; next++;
        var inUse = boxes.some(function (b) { return b._src === cand.src; });
        if (!inUse) { item = cand; break; }
      }
      if (!item) { return; }
      var img = mkImg(item, true, false);
      img.className = 'is-out';
      img.style.setProperty('--ox', (turn % 2 ? '16%' : '-16%')); img.style.setProperty('--or', (turn % 2 ? '7deg' : '-7deg'));
      img.onload = function () {
        var old = box.querySelector('img:not(.is-out)');
        box.appendChild(img); void img.offsetWidth;
        img.classList.remove('is-out'); box._src = item.src;
        if (old) {
          old.style.setProperty('--ox', (turn % 2 ? '-16%' : '16%')); old.style.setProperty('--or', (turn % 2 ? '-7deg' : '7deg'));
          old.classList.add('is-out');
          setTimeout(function () { if (old.parentNode) { old.parentNode.removeChild(old); } }, 800);
        }
      };
      img.src = item.src;
    }
    setInterval(swap, 3600);
  });

  /* ---------- 8. navigation: sticky, menu, smooth anchors, progress, active link ---------- */
  var nav = $('[data-ds-nav]'), navWrap = $('[data-ds-navwrap]'), toggle = $('[data-ds-menu-toggle]');
  var menuOpen = false, modalOpen = false;
  var cta = { past: false, joinIn: false, rootIn: true };
  function ctaUpdate() {
    var bar = $('[data-ds-ctabar]'); if (!bar) { return; }
    var show = cta.past && !cta.joinIn && cta.rootIn && !menuOpen && !modalOpen;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
    var a = bar.querySelector('a'); if (a) { a.setAttribute('tabindex', show ? '0' : '-1'); }
  }
  function setMenu(open, returnFocus) {
    if (!nav || !toggle) { return; }
    menuOpen = !!open;
    nav.classList.toggle('is-open', menuOpen);
    toggle.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    var t = toggle.querySelector('.ds-nav__toggle-text'); if (t) { t.textContent = menuOpen ? 'Close' : 'Menu'; }
    if (!menuOpen && returnFocus) { toggle.focus(); }
    ctaUpdate();
  }
  function scrollToId(id, push) {
    var t = document.getElementById(id); if (!t) { return; }
    var y = t.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - stuckNavH() - offsetPx();
    try { window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' }); } catch (e5) { window.scrollTo(0, Math.max(0, y)); }
    if (push) { try { history.replaceState(null, '', '#' + id); } catch (e6) {} }
    t.setAttribute('tabindex', '-1');
    try { t.focus({ preventScroll: true }); } catch (e7) {}
  }
  guard('nav', function () {
    if (toggle) { toggle.addEventListener('click', function () { setMenu(!menuOpen); }); }
    document.addEventListener('keydown', function (e) { if ((e.key === 'Escape' || e.keyCode === 27) && menuOpen) { setMenu(false, true); } });
    document.addEventListener('click', function (e) { if (menuOpen && nav && !nav.contains(e.target)) { setMenu(false); } });
    root.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#ds-"]') : null;
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) { return; }
      var id = a.getAttribute('href').slice(1);
      if (!document.getElementById(id)) { return; }
      e.preventDefault();
      var wasOpen = menuOpen; setMenu(false);
      if (wasOpen) { setTimeout(function () { scrollToId(id, true); }, 60); } else { scrollToId(id, true); }
    });
  });

  var spyLinks = [], progress = $('[data-ds-progress]'), driftEls = [], parEls = [];
  guard('spy', function () {
    $$('.ds-nav__links a[href^="#ds-"]').forEach(function (a) {
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t && !a.classList.contains('ds-btn')) { spyLinks.push({ a: a, t: t }); }
    });
  });
  guard('drift', function () {
    if (reduce) { return; }
    $$('[data-drift]').forEach(function (el) {
      var k = parseFloat(el.getAttribute('data-drift'));
      if (!isNaN(k)) { driftEls.push({ el: el, host: el.parentNode, k: k }); }
    });
    parEls = $$('[data-ds-par]');
  });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var off = offsetPx(), sh = stuckNavH(), vh = window.innerHeight, i;
    var rr = root.getBoundingClientRect(), wr = navWrap ? navWrap.getBoundingClientRect() : { top: 0 };
    if (nav) { nav.classList.toggle('is-stuck', wr.top <= off && rr.bottom > sh + off + 12); }
    if (progress) {
      var span = rr.height - vh, p = span > 0 ? (-rr.top) / span : 0;
      progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, p)).toFixed(4) + ')';
    }
    /* layered movement: photos drift a little against the scroll */
    for (i = 0; i < driftEls.length; i++) {
      var d = driftEls[i], r0 = d.host.getBoundingClientRect();
      if (r0.bottom < -120 || r0.top > vh + 120) { continue; }
      var pp = ((r0.top + r0.height / 2) - vh / 2) / vh;
      var y = Math.max(-64, Math.min(64, pp * d.k * vh));
      d.el.style.setProperty('--dy', y.toFixed(1) + 'px');
    }
    for (i = 0; i < parEls.length; i++) {
      var s0 = parEls[i].parentNode.getBoundingClientRect();
      if (s0.bottom < -80 || s0.top > vh + 80) { continue; }
      var pr = ((s0.top + s0.height / 2) - vh / 2) / (vh / 2 + s0.height / 2);
      parEls[i].style.transform = 'translate3d(0,' + (pr * -4).toFixed(2) + '%,0)';
    }
    var line = off + sh + 120, current = null;
    for (i = 0; i < spyLinks.length; i++) { if (spyLinks[i].t.getBoundingClientRect().top <= line) { current = spyLinks[i]; } }
    spyLinks.forEach(function (s) {
      var on = s === current;
      s.a.classList.toggle('is-active', on);
      if (on) { s.a.setAttribute('aria-current', 'true'); } else { s.a.removeAttribute('aria-current'); }
    });
    if (!hasIO) {
      var j = $('#ds-join'), h = $('[data-ds-hero-ctas]');
      if (j && h) { cta.past = h.getBoundingClientRect().bottom < 0; var jr = j.getBoundingClientRect(); cta.joinIn = jr.top < vh * 0.9 && jr.bottom > 0; cta.rootIn = rr.bottom > 0 && rr.top < vh; ctaUpdate(); }
    }
  }
  function queue() { if (!ticking) { ticking = true; raf(onScroll); } }
  var resizeTimer;
  function onResize() {
    fit(); queue();
    if (menuOpen && window.innerWidth >= 1080) { setMenu(false); }
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(onResize, 80); });
  window.addEventListener('orientationchange', function () { setTimeout(onResize, 250); });
  window.addEventListener('load', function () { onResize(); setTimeout(onResize, 600); });
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { onResize(); }); }
  fit(); onScroll();
  if (location.hash && /^#ds-/.test(location.hash)) { var hid = location.hash.slice(1); window.addEventListener('load', function () { setTimeout(function () { scrollToId(hid, false); }, 350); }); }

  /* ---------- 9. scroll reveals: each piece slides in from its own direction ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) { return; }
    var t0 = null, dur = 900;
    function step(t) {
      var now = typeof t === 'number' ? t : Date.now();
      if (t0 === null) { t0 = now; }
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(target * e));
      if (k < 1) { raf(step); }
    }
    el.textContent = '0';
    setTimeout(function () { raf(step); }, 260);
  }
  guard('reveal', function () {
    $$('[data-ds-stagger]').forEach(function (g) { $$('.ds-st', g).forEach(function (c, i) { c.style.setProperty('--n', i); }); });
    var els = $$('.ds-reveal, [data-ds-stagger], .ds-calm, [data-kin]').filter(function (el) {
      if (hero && hero.contains(el)) { return false; }
      if (el.closest && el.closest('[data-ds-panel]')) { return false; }
      return true;
    });
    var counts = $$('[data-count]');
    if (!hasIO || reduce) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    counts.forEach(function (c) { c.textContent = '0'; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        var t = en.target;
        t.classList.add('is-in'); io.unobserve(t);
        $$('[data-count]', t).forEach(countUp);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  });

  /* ---------- 10. moving banners (rAF; they speed up a little while you scroll) ---------- */
  guard('bands', function () {
    var wrap = $('[data-ds-bands]'); if (!wrap) { return; }
    var btn = $('[data-ds-bands-btn]');
    if (reduce) { if (btn) { btn.hidden = true; } return; }
    var bands = $$('[data-ds-band]', wrap).map(function (b) {
      return { tr: $('.ds-band__track', b), dir: parseFloat(b.getAttribute('data-ds-band')) < 0 ? -1 : 1, pos: 0, w: 0 };
    });
    function measure() { bands.forEach(function (b) { var g = b.tr && b.tr.firstElementChild; b.w = g ? g.getBoundingClientRect().width : 0; }); }
    var visible = false, userPaused = false, running = false, last = 0, lastY = window.pageYOffset || 0, boost = 0;
    function frame(t) {
      if (!running) { return; }
      var now = typeof t === 'number' ? t : Date.now(), dt = Math.min(64, now - last) || 16; last = now;
      var y = window.pageYOffset || 0; boost = boost * 0.9 + Math.min(Math.abs(y - lastY), 60) * 0.12; lastY = y;
      bands.forEach(function (b) {
        if (!b.w) { return; }
        b.pos = (b.pos + 62 * dt / 1000 + boost) % b.w;
        var x = b.dir === -1 ? -b.pos : b.pos - b.w;
        b.tr.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      });
      raf(frame);
    }
    function sync() {
      var want = visible && !userPaused && !document.hidden;
      if (want && !running) { running = true; last = Date.now(); lastY = window.pageYOffset || 0; raf(frame); }
      else if (!want) { running = false; }
    }
    measure();
    window.addEventListener('resize', function () { setTimeout(measure, 120); });
    window.addEventListener('load', measure);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(measure); }
    document.addEventListener('visibilitychange', sync);
    if (hasIO) { new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; sync(); }).observe(wrap); } else { visible = true; sync(); }
    if (btn) {
      btn.addEventListener('click', function () {
        userPaused = !userPaused;
        btn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
        btn.textContent = userPaused ? 'Play' : 'Pause';
        sync();
      });
    }
  });

  /* ---------- 11. switchers: Find your rhythm, the Spain map and the itinerary ---------- */
  function initSwitch(sw) {
    var kind = sw.getAttribute('data-ds-switch');
    var tabs = $$('[data-ds-tab]', sw), panels = $$('[data-ds-panel]', sw);
    var n = panels.length;
    if (!n || tabs.length !== n) { return; }
    var idx = 0, tok = 0, playing = false, playTimer = null, inView = false;
    var prevB = $('[data-ds-prev]', sw), nextB = $('[data-ds-next]', sw), playB = $('[data-ds-play]', sw);
    var countEl = $('[data-ds-count]', sw), barEl = $('[data-ds-days-bar]', sw), daybar = $('.ds-daybar', sw);
    var pins = $$('.ds-pin', sw), map = $('[data-ds-map]', sw), swipe = $('[data-ds-swipe]', sw);

    panels[0].classList.add('is-active');
    tabs.forEach(function (b, k) { b.tabIndex = k === 0 ? 0 : -1; });

    function onChange(i) {
      if (kind === 'cities') {
        var key = tabs[i].getAttribute('data-ds-tab');
        pins.forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-pin') === key); });
      }
      if (kind === 'days') {
        if (countEl) { countEl.textContent = 'Day ' + (i + 1) + ' of ' + n; }
        if (barEl) { barEl.style.transform = 'scaleX(' + ((i + 1) / n).toFixed(3) + ')'; }
        if (prevB) { prevB.setAttribute('aria-disabled', i === 0 ? 'true' : 'false'); }
        if (nextB) { nextB.setAttribute('aria-disabled', i === n - 1 ? 'true' : 'false'); }
        if (daybar) {
          var t = tabs[i], left = t.offsetLeft - (daybar.clientWidth - t.offsetWidth) / 2;
          try { daybar.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' }); } catch (e8) { daybar.scrollLeft = left; }
        }
      }
    }
    function show(i, dir) {
      if (i < 0 || i >= n || i === idx) { return; }
      var prev = idx; idx = i; var t = ++tok;
      dir = dir || (i > prev ? 1 : -1);
      sw.style.setProperty('--dir', dir);
      sw.classList.add('is-live');
      tabs.forEach(function (b, k) { var on = k === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
      var old = panels[prev], nw = panels[i];
      function enter() {
        if (t !== tok) { return; }
        panels.forEach(function (p) { if (p !== nw) { p.classList.remove('is-active', 'is-leaving'); } });
        nw.classList.remove('is-leaving'); nw.classList.add('is-active');
        loadPanelImgs(nw);
        $$('[data-kin]', nw).forEach(restartKin);
      }
      if (!reduce && old && old.classList.contains('is-active')) { old.classList.add('is-leaving'); setTimeout(enter, 230); } else { enter(); }
      onChange(i);
    }
    function stopPlay() {
      if (!playB) { return; }
      playing = false; clearInterval(playTimer);
      btnText(playB, 'Play the week'); playB.setAttribute('aria-pressed', 'false');
    }
    function startPlay() {
      if (idx >= n - 1) { show(0, -1); }
      playing = true; btnText(playB, 'Pause'); playB.setAttribute('aria-pressed', 'true');
      clearInterval(playTimer);
      playTimer = setInterval(function () {
        if (document.hidden || !inView) { return; }
        if (idx >= n - 1) { stopPlay(); return; }
        show(idx + 1, 1);
      }, 3400);
    }
    tabs.forEach(function (b, k) {
      b.addEventListener('click', function () { stopPlay(); show(k); });
      b.addEventListener('keydown', function (e) {
        var key = e.key, to = null;
        if (key === 'ArrowRight' || key === 'ArrowDown') { to = (k + 1) % n; }
        else if (key === 'ArrowLeft' || key === 'ArrowUp') { to = (k - 1 + n) % n; }
        else if (key === 'Home') { to = 0; } else if (key === 'End') { to = n - 1; }
        if (to !== null) { e.preventDefault(); stopPlay(); show(to, to > k ? 1 : -1); tabs[to].focus(); }
      });
    });
    if (prevB) { prevB.addEventListener('click', function () { stopPlay(); show(idx - 1, -1); }); }
    if (nextB) { nextB.addEventListener('click', function () { stopPlay(); show(idx + 1, 1); }); }
    if (playB) { playB.addEventListener('click', function () { if (playing) { stopPlay(); } else { startPlay(); } }); }
    if (swipe) {
      var sx = 0, sy = 0, st = 0;
      swipe.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
      swipe.addEventListener('touchend', function (e) {
        var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - st < 700) { stopPlay(); if (dx < 0) { show(idx + 1, 1); } else { show(idx - 1, -1); } }
      }, { passive: true });
    }
    if (map && pins.length) {
      map.addEventListener('click', function (e) {
        var best = null, bd = 1e9;
        pins.forEach(function (p) {
          var r = p.getBoundingClientRect(), d = Math.sqrt(Math.pow(e.clientX - r.left, 2) + Math.pow(e.clientY - r.top, 2));
          if (d < bd) { bd = d; best = p; }
        });
        if (!best) { return; }
        var key = best.getAttribute('data-pin');
        tabs.forEach(function (b, k) { if (b.getAttribute('data-ds-tab') === key) { show(k); } });
        map.classList.add('is-used');
      });
    }
    onChange(0);
    /* first time it scrolls into view, the active panel performs its entrance */
    function live() {
      sw.classList.add('is-live');
      $$('[data-kin]', panels[idx]).forEach(restartKin);
    }
    if (hasIO && !reduce) {
      var first = true;
      new IntersectionObserver(function (es) {
        var en = es[es.length - 1]; inView = en.isIntersecting;
        if (en.isIntersecting && first) { first = false; live(); }
        if (!en.isIntersecting && playing) { stopPlay(); }
      }, { threshold: 0.18 }).observe(sw);
    } else { inView = true; sw.classList.add('is-live'); $$('[data-kin]', panels[0]).forEach(function (el) { el.classList.add('is-in'); }); }
  }
  guard('switchers', function () { $$('[data-ds-switch]').forEach(function (sw) { guard('switch ' + sw.getAttribute('data-ds-switch'), function () { initSwitch(sw); }); }); });

  /* ---------- 12. showcase curtain opens when you arrive ---------- */
  guard('curtain', function () {
    $$('[data-ds-curtain]').forEach(function (st) {
      if (!hasIO || reduce) { st.classList.add('is-open'); return; }
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { st.classList.add('is-open'); io.unobserve(st); } });
      }, { threshold: 0.3 });
      io.observe(st);
    });
  });

  /* ---------- 13. photo stack: tap or swipe to flip through ---------- */
  guard('deck', function () {
    var deck = $('[data-ds-deck]'); if (!deck) { return; }
    var stack = $('[data-ds-deck-stack]', deck), nextBtn = $('[data-ds-deck-next]', deck), countEl = $('[data-ds-deck-count]', deck);
    var list = (C.media.wall || []).filter(function (w) { return w && mu(w.image); });
    if (list.length < 2) { deck.hidden = true; return; }
    var ROT = [-3, 2.5, -1.5, 4, -4, 1.5, 3, -2];
    var cards = list.map(function (w, i) {
      var c = document.createElement('div'); c.className = 'ds-card'; c._i = i;
      var img = new Image(); img.alt = w.alt || ''; img.decoding = 'async'; img.loading = 'lazy'; img.draggable = false;
      if (w.pos) { img.style.objectPosition = w.pos; }
      img.onerror = function () { dropCard(c); };
      img.src = mu(w.image);
      c.appendChild(img);
      if (C.layout.tempMediaNotice) { var cap = document.createElement('span'); cap.className = 'ds-card__cap'; cap.setAttribute('aria-hidden', 'true'); cap.textContent = 'Concept photo'; c.appendChild(cap); }
      c.style.setProperty('--r', ROT[i % ROT.length] + 'deg');
      stack.appendChild(c);
      return c;
    });
    var order = cards.slice(), all = cards.slice(), busy = false;
    /* a photo that fails to load is removed, so there is never a broken picture in the stack */
    function dropCard(c) {
      var k = order.indexOf(c); if (k < 0) { return; }
      order.splice(k, 1); all.splice(all.indexOf(c), 1);
      if (c.parentNode) { c.parentNode.removeChild(c); }
      all.forEach(function (x, i) { x._i = i; });
      n = order.length;
      if (n < 2) { deck.hidden = true; return; }
      layout();
    }
    function layout() {
      order.forEach(function (c, k) {
        c.style.setProperty('--p', k); c.setAttribute('data-p', k);
        c.classList.toggle('is-deep', k >= 3);
        if (k === 0) { c.removeAttribute('aria-hidden'); } else { c.setAttribute('aria-hidden', 'true'); }
      });
      if (countEl) { countEl.textContent = (order[0]._i + 1) + ' / ' + n; }
    }
    var n = cards.length;
    function next() {
      if (busy) { return; }
      busy = true;
      var front = order[0];
      front.classList.add('is-gone');
      setTimeout(function () {
        order.push(order.shift());
        front.style.transition = 'none'; front.classList.remove('is-gone'); layout();
        void front.offsetWidth; front.style.transition = '';
        busy = false;
      }, reduce ? 0 : 430);
    }
    stack.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.ds-card')) { next(); } });
    if (nextBtn) { nextBtn.addEventListener('click', next); }
    var sx = 0, sy = 0;
    stack.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    stack.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) { next(); }
    }, { passive: true });
    layout();
  });

  /* ---------- 14. share button (phone share sheet, then copy link) ---------- */
  guard('share', function () {
    var btn = $('[data-ds-share]'), st = $('[data-ds-share-status]'); if (!btn) { return; }
    var S = C.share || {};
    function say(msg) { if (st) { st.textContent = msg; st.hidden = false; } }
    function copyLink(text, url) {
      function manual() { say('Copy this link and send it to a friend: ' + url); }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { say('Link copied. Paste it in a message to a friend.'); }, manual); return; }
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e9) {}
      document.body.removeChild(ta);
      if (ok) { say('Link copied. Paste it in a message to a friend.'); } else { manual(); }
    }
    btn.addEventListener('click', function () {
      var url = safeUrl(S.url) || location.href.split('#')[0];
      var data = { title: S.title || 'Dance Spain 2027', text: S.text || '', url: url };
      if (navigator.share) {
        navigator.share(data).then(function () { say('Thanks for sharing!'); }).catch(function (err) { if (err && err.name === 'AbortError') { return; } copyLink((data.text ? data.text + ' ' : '') + url, url); });
      } else { copyLink((data.text ? data.text + ' ' : '') + url, url); }
    });
  });

  /* ---------- 15. optional music (only if a licensed file is set; never plays by itself) ---------- */
  guard('sound', function () {
    var btn = $('[data-ds-sound]'); if (!btn) { return; }
    var src = safeUrl((C.media.audio || {}).src);
    if (!src || !/\.(mp3|m4a|ogg|wav|aac)(\?.*)?$/i.test(src)) { return; }
    var audio = null, on = false, txt = $('[data-ds-sound-text]');
    btn.hidden = false;
    function set(v) { on = v; btn.setAttribute('aria-pressed', on ? 'true' : 'false'); if (txt) { txt.textContent = on ? 'Sound on' : 'Sound off'; } }
    btn.addEventListener('click', function () {
      if (!audio) { audio = new Audio(src); audio.loop = true; audio.volume = 0.6; audio.addEventListener('error', function () { set(false); btn.hidden = true; }); }
      if (on) { audio.pause(); set(false); } else { var p = audio.play(); if (p && p.catch) { p.catch(function () { set(false); }); } set(true); }
    });
    document.addEventListener('visibilitychange', function () {
      if (!audio) { return; }
      if (document.hidden) { audio.pause(); } else if (on) { var p = audio.play(); if (p && p.catch) { p.catch(function () {}); } }
    });
  });

  /* ---------- 16. accordions (FAQ) ---------- */
  guard('accordions', function () {
    function setOpen(it, on) {
      it.classList.toggle('is-open', on);
      var b = $('[data-ds-acc]', it); if (b) { b.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    }
    $$('[data-ds-acc-group]').forEach(function (g) {
      var multi = g.hasAttribute('data-ds-acc-multi'), items = $$('[data-ds-acc-item]', g);
      items.forEach(function (it) {
        setOpen(it, it.hasAttribute('data-open'));
        $('[data-ds-acc]', it).addEventListener('click', function () {
          var on = !it.classList.contains('is-open');
          if (!multi && on) { items.forEach(function (o) { if (o !== it) { setOpen(o, false); } }); }
          setOpen(it, on);
        });
      });
    });
  });

  /* ---------- 17. video modal (opens paused; never autoplays sound) ---------- */
  var modal = $('[data-ds-modal]'), stage = $('[data-ds-stage]'), mTitle = $('[data-ds-modal-title]'), lastFocus = null;
  function parseVideo(u) {
    var m;
    if ((m = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w\-]{6,})/i.exec(u))) { return { t: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?rel=0&playsinline=1' }; }
    if ((m = /vimeo\.com\/(?:video\/)?(\d+)/i.exec(u))) { return { t: 'iframe', src: 'https://player.vimeo.com/video/' + m[1] + '?dnt=1' }; }
    if (/\.(mp4|webm|ogv|m4v|mov)(\?.*)?$/i.test(u)) { return { t: 'file', src: u }; }
    return { t: 'link', src: u };
  }
  function openVideo(url, title, poster, trigger) {
    if (!modal || !stage) { return; }
    var v = parseVideo(url);
    stage.innerHTML = '';
    if (v.t === 'iframe') {
      var f = document.createElement('iframe'); f.src = v.src; f.title = title || 'Video'; f.setAttribute('allow', 'encrypted-media; picture-in-picture; fullscreen'); f.setAttribute('allowfullscreen', ''); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      stage.appendChild(f);
    } else if (v.t === 'file') {
      var el = document.createElement('video'); el.controls = true; el.playsInline = true; el.preload = 'metadata'; el.setAttribute('playsinline', '');
      if (poster) { el.poster = poster; } el.src = v.src; stage.appendChild(el);
    } else {
      var box = document.createElement('div'); box.className = 'ds-modal__fallback';
      var a = mkBtn('a', 'ds-btn--red', 'Open the video'); a.href = v.src; a.target = '_blank'; a.rel = 'noopener';
      box.appendChild(a); stage.appendChild(box);
    }
    mTitle.textContent = title || '';
    lastFocus = trigger || document.activeElement;
    modal.hidden = false; modalOpen = true;
    raf(function () { modal.classList.add('is-open'); });
    document.documentElement.setAttribute('data-ds-lock', '1');
    modal._prevHtml = document.documentElement.style.overflow; modal._prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
    var cb = $('.ds-modal__close', modal); if (cb) { cb.focus(); }
    ctaUpdate();
  }
  function closeVideo() {
    if (!modal || modal.hidden) { return; }
    modal.classList.remove('is-open');
    setTimeout(function () { modal.hidden = true; stage.innerHTML = ''; }, reduce ? 0 : 260);
    modalOpen = false;
    document.documentElement.style.overflow = modal._prevHtml || ''; document.body.style.overflow = modal._prevBody || '';
    document.documentElement.removeAttribute('data-ds-lock');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e10) {} }
    ctaUpdate();
  }
  guard('modal', function () {
    if (!modal) { return; }
    $$('[data-ds-close]', modal).forEach(function (b) { b.addEventListener('click', closeVideo); });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); closeVideo(); return; }
      if (e.key !== 'Tab') { return; }
      var f = $$('button, a[href], video[controls], iframe, [tabindex]:not([tabindex="-1"])', modal).filter(function (nd) { return !nd.disabled && nd.offsetParent !== null; });
      if (!f.length) { return; }
      var first = f[0], last = f[f.length - 1], act = document.activeElement;
      if (e.shiftKey && (act === first || !modal.contains(act))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && act === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalOpen) { closeVideo(); } });
    /* a "Watch" button appears only when a real video link is set for it */
    $$('[data-ds-video]').forEach(function (btn) {
      var e = entry(btn.getAttribute('data-ds-video')), u = e && typeof e === 'object' ? safeUrl(e.video) : '';
      if (!u) { return; }
      btn.hidden = false;
      btn.addEventListener('click', function () { openVideo(u, btn.getAttribute('data-ds-vtitle') || (e.title) || '', mu(e.poster || e.image), btn); });
    });
    /* approved artist / dance school videos */
    var list = (C.media.artists || []).filter(function (a) { return a && safeUrl(a.video); });
    var grid = $('[data-ds-artists-grid]'), artSec = $('#ds-artists');
    if (list.length && grid) {
      list.forEach(function (a) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ds-vcard';
        var pu = mu(a.poster || a.image);
        if (pu) {
          var im = new Image(); im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
          im.onload = function () { b.classList.add('has-media'); }; im.onerror = function () { if (im.parentNode) { im.parentNode.removeChild(im); } };
          im.src = pu; b.appendChild(im);
        }
        var pl = document.createElement('span'); pl.className = 'ds-vcard__play'; pl.textContent = 'Play video'; b.appendChild(pl);
        var tl = document.createElement('span'); tl.className = 'ds-vcard__title'; tl.textContent = a.title || 'Video introduction'; b.appendChild(tl);
        b.addEventListener('click', function () { openVideo(safeUrl(a.video), a.title || '', pu, b); });
        grid.appendChild(b);
      });
      grid.hidden = false; if (artSec) { artSec.hidden = false; }
    }
  });

  /* ---------- 18. optional text that appears only when you add verified content ---------- */
  guard('voices', function () {
    var sec = $('#ds-voices'), box = $('[data-ds-voices]'); if (!sec || !box) { return; }
    var list = (C.testimonials || []).filter(function (t) { return t && String(t.quote || '').replace(/\s+/g, '') && String(t.name || '').replace(/\s+/g, ''); });
    if (!list.length) { return; }
    list.forEach(function (t) {
      var f = document.createElement('figure'); f.className = 'ds-voice';
      var b = document.createElement('blockquote'), p = document.createElement('p'); p.textContent = t.quote; b.appendChild(p); f.appendChild(b);
      var c = document.createElement('figcaption'); c.textContent = t.name + (t.role ? ', ' + t.role : ''); f.appendChild(c);
      box.appendChild(f);
    });
    sec.hidden = false;
  });
  guard('designerbio', function () {
    var box = $('[data-ds-designer-bio]'); if (!box) { return; }
    var list = (C.designerBio || []).filter(function (t) { return String(t || '').replace(/\s+/g, ''); });
    if (!list.length) { return; }
    list.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; box.appendChild(p); });
    box.hidden = false;
  });

  /* ---------- 19. countdown to March 19, 2027 (Spain time) ---------- */
  guard('countdown', function () {
    var box = $('[data-ds-countdown]'); if (!box) { return; }
    var target = Date.parse(C.countdown.target);
    if (!C.countdown.enabled || isNaN(target)) { box.hidden = true; return; }
    var d = $('[data-ds-cd-d]'), h = $('[data-ds-cd-h]'), m = $('[data-ds-cd-m]'), s = $('[data-ds-cd-s]'), cd = $('[data-ds-cd]'), title = $('[data-ds-cd-title]'), note = $('[data-ds-cd-note]');
    var timer = null, lastMin = '', lastSec = -1;
    function pad(nn, w) { nn = String(nn); while (nn.length < w) { nn = '0' + nn; } return nn; }
    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        if (timer) { clearInterval(timer); timer = null; }
        if (-diff > 9 * 86400000) { box.hidden = true; return; }
        d.textContent = '00'; h.textContent = '00'; m.textContent = '00'; if (s) { s.textContent = '00'; }
        cd.setAttribute('aria-label', 'Dance Spain has begun in Spain');
        if (title) { title.textContent = 'Dance Spain is happening now.'; }
        if (note) { note.textContent = 'The program began on March 19, 2027 in Spain. Thank you for dancing with us.'; }
        return;
      }
      var secs = Math.floor(diff / 1000), mins = Math.floor(secs / 60), dd = Math.floor(mins / 1440), hh = Math.floor((mins % 1440) / 60), mm = mins % 60, ss = secs % 60;
      var key = dd + ':' + hh + ':' + mm;
      if (key !== lastMin) {
        lastMin = key;
        d.textContent = pad(dd, dd > 99 ? 3 : 2); h.textContent = pad(hh, 2); m.textContent = pad(mm, 2);
        cd.setAttribute('aria-label', dd + ' days, ' + hh + ' hours and ' + mm + ' minutes until March 19, 2027 in Spain');
      }
      if (s && ss !== lastSec) {
        lastSec = ss; s.textContent = pad(ss, 2);
        if (!reduce) { s.classList.remove('is-tick'); void s.offsetWidth; s.classList.add('is-tick'); }
      }
    }
    tick();
    if (Date.now() < target) { timer = setInterval(tick, 1000); }
  });

  /* ---------- 20. interest form ---------- */
  guard('form', function () {
    var form = $('[data-ds-form]'); if (!form) { return; }
    var errBox = $('[data-ds-form-error]'), status = $('[data-ds-form-status]'), submit = $('[data-ds-submit]');
    var audText = $('[data-ds-aud-text]'), lastBody = '';
    var AUD = {
      'Student': 'Students: fill in your details and ask a parent or guardian for theirs. We contact the parent or guardian.',
      'Parent or guardian': 'Parents and guardians: tell us about your student and how to reach you. Please do not share passport or medical details here.'
    };
    $$('input[name="audience_choice"]').forEach(function (r) {
      r.addEventListener('change', function () { if (r.checked && audText) { audText.textContent = AUD[r.value] || ''; } });
    });
    function clearErrors() {
      errBox.hidden = true; errBox.textContent = '';
      $$('.ds-err', form).forEach(function (nd) { nd.parentNode.removeChild(nd); });
      $$('[aria-invalid]', form).forEach(function (nd) { nd.removeAttribute('aria-invalid'); nd.removeAttribute('aria-describedby'); });
    }
    function fieldError(input, msg) {
      var id = input.id + '-err', s = document.createElement('span');
      s.className = 'ds-err'; s.id = id; s.textContent = msg;
      var host = input.closest ? (input.closest('.ds-field') || input.parentNode) : input.parentNode;
      host.appendChild(s);
      input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', id);
    }
    function validate() {
      var bad = [];
      $$('input[required], select[required], textarea[required]', form).forEach(function (el) {
        var v = (el.type === 'checkbox') ? el.checked : String(el.value).replace(/^\s+|\s+$/g, '');
        if (!v) { fieldError(el, el.type === 'checkbox' ? 'Please tick this box to continue.' : 'This field is required.'); bad.push(el); }
        else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { fieldError(el, 'Please enter a valid email address.'); bad.push(el); }
      });
      return bad;
    }
    function collect() {
      var rows = [];
      function val(name) { var o = form.querySelector('[name="' + name + '"]'); return o ? String(o.value).replace(/^\s+|\s+$/g, '') : ''; }
      var aud = ($('input[name="audience_choice"]:checked') || {}).value || 'Student';
      rows.push(['I am', aud]);
      ['Student name', 'School', 'Grade'].forEach(function (nm) { rows.push([nm, val(nm)]); });
      var styles = $$('input[name="Dance styles"]:checked', form).map(function (c) { return c.value; });
      rows.push(['Dance styles of interest', styles.join(', ') || 'Not specified']);
      rows.push(['Dance experience level', val('Dance experience level') || 'Not specified']);
      ['Parent or guardian name', 'Parent or guardian email', 'Parent phone'].forEach(function (nm) { rows.push([nm, val(nm) || (nm === 'Parent phone' ? 'Not provided' : '')]); });
      rows.push(['Questions or comments', val('Questions or comments') || 'None']);
      return rows;
    }
    function bodyText(rows) {
      var t = 'Hello Jose,\n\nI would like to register my interest in Dance Spain 2027 (March 19–27, 2027).\n\n';
      rows.forEach(function (r) { t += r[0] + ': ' + r[1] + '\n'; });
      t += '\nI am the student’s parent or guardian, or I have my parent or guardian’s permission to share these details. Tour Architex may contact me about Dance Spain 2027.\n\nThank you!';
      return t;
    }
    function showStatus(kind, nodes) {
      status.className = 'ds-form__status ds-form__status--' + kind;
      status.innerHTML = ''; nodes.forEach(function (nd) { status.appendChild(nd); });
      status.hidden = false;
      try { status.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e11) {}
    }
    function p(text) { var nd = document.createElement('p'); nd.textContent = text; return nd; }
    function copyText(text, btn) {
      function done() { btnText(btn, 'Copied'); setTimeout(function () { btnText(btn, 'Copy my details'); }, 2200); }
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
        document.body.appendChild(ta); ta.select();
        try { if (document.execCommand('copy')) { done(); } } catch (e12) {}
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fallback); } else { fallback(); }
    }
    function emailMode(rows) {
      var name = rows[1][1], subject = 'Dance Spain 2027 interest' + (name ? ' - ' + name : '');
      lastBody = bodyText(rows);
      var href = mailto(subject, lastBody);
      var again = mkBtn('a', 'ds-btn--black', 'Open email again'); again.href = href;
      var cp = mkBtn('button', 'ds-btn--outline', 'Copy my details'); cp.type = 'button';
      cp.addEventListener('click', function () { copyText(lastBody, cp); });
      var wrap = document.createElement('div'); wrap.appendChild(again); wrap.appendChild(cp);
      showStatus('ok', [
        p('Your email app should open with your message ready to go. Nothing has been sent yet. Press Send in your email app to finish.'),
        p('Email app did not open? Tap "Copy my details" and send them to ' + K.email + '.'),
        wrap
      ]);
      window.location.href = href;
    }
    function postMode(rows) {
      var url = safeUrl(C.form.action);
      var fd = new FormData(form);
      if (fd['delete']) { fd['delete']('audience_choice'); }
      fd.set('Audience', rows[0][1]);
      var extra = C.form.extraFields || {}, k;
      for (k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) { fd.set(k, extra[k]); } }
      submit.disabled = true; var old = btnSpan(submit).textContent; btnText(submit, 'Sending…');
      fetch(url, { method: (C.form.method || 'POST').toUpperCase(), body: fd, headers: { 'Accept': 'application/json' } })
        .then(function (res) {
          submit.disabled = false; btnText(submit, old);
          if (!res.ok) { throw new Error('HTTP ' + res.status); }
          form.reset();
          showStatus('ok', [p('Thank you. Tour Architex has received your interest and will be in touch with the parent or guardian.')]);
        })
        .catch(function () {
          submit.disabled = false; btnText(submit, old);
          var a = mkBtn('a', 'ds-btn--black', 'Send by email instead'); a.href = mailto('Dance Spain 2027 interest - ' + rows[1][1], bodyText(rows));
          var w = document.createElement('div'); w.appendChild(a);
          showStatus('bad', [p('Sorry, we could not send your form just now. Nothing was submitted. Please try again, or send it by email.'), w]);
        });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.hidden = true;
      clearErrors();
      var bad = validate();
      if (bad.length) {
        errBox.textContent = 'Please check the highlighted fields and try again.'; errBox.hidden = false;
        bad[0].focus();
        return;
      }
      var hp = form.querySelector('[name="company_website"]');
      if (hp && hp.value) { return; }
      var rows = collect();
      if (C.form.mode === 'post' && safeUrl(C.form.action) && window.fetch && window.FormData) { postMode(rows); } else { emailMode(rows); }
    });
  });

  /* ---------- 21. sticky mobile registration button ---------- */
  /* ---------- WordPress: Fluent Forms. If the form did not render, show a clean email fallback ---------- */
  guard('fluent', function () {
    var box = $('[data-ds-fluent]'); if (!box) { return; }
    var slot = $('[data-ds-fluent-slot]', box), fb = $('[data-ds-fluent-fallback]', box);
    if (!slot || !fb) { return; }
    var fid = String(box.getAttribute('data-ds-form-id') || '').replace(/[^0-9]/g, '');
    /* Some editors and page builders do not run the shortcode inside an HTML block.
       If the same Fluent form was added anywhere else on this page (for example in a
       separate Shortcode block), move it into this card so it gets the page's look. */
    function adopt() {
      if (!fid || slot.querySelector('form')) { return; }
      var f = document.getElementById('fluentform_' + fid) || document.querySelector('form[data-form_id="' + fid + '"]');
      if (!f || slot.contains(f)) { return; }
      var wrap = f.closest ? f.closest('.fluentform') : null;
      var node = wrap && !wrap.contains(box) ? wrap : f;
      try { slot.innerHTML = ''; slot.appendChild(node); } catch (e) {}
    }
    function check() {
      adopt();
      var ok = !!slot.querySelector('form');
      slot.hidden = !ok; fb.hidden = ok;
      box.classList.toggle('is-empty', !ok);
    }
    check();
    window.addEventListener('load', function () { check(); setTimeout(check, 1200); setTimeout(check, 3000); setTimeout(check, 7000); });
  });

  guard('ctabar', function () {
    if (!hasIO) { return; }
    var ctas = $('[data-ds-hero-ctas]'), join = $('#ds-join');
    if (ctas) { new IntersectionObserver(function (es) { var en = es[es.length - 1]; cta.past = !en.isIntersecting && en.boundingClientRect.bottom < 0; ctaUpdate(); }).observe(ctas); }
    if (join) { new IntersectionObserver(function (es) { cta.joinIn = es[es.length - 1].isIntersecting; ctaUpdate(); }, { threshold: 0.04 }).observe(join); }
    new IntersectionObserver(function (es) { cta.rootIn = es[es.length - 1].isIntersecting; ctaUpdate(); }).observe(root);
  });

  onScroll();
  root.setAttribute('data-ds-live', '1');
})();
