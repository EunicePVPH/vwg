/* Dance Spain 2027 — interactions. Plain JavaScript, no libraries.
   Everything is scoped to #dance-spain-2027 and wrapped so it cannot clash with your theme or other plugins. */
(function () {
  'use strict';
  var ID = 'dance-spain-2027';
  var root = document.getElementById(ID);
  if (!root || root.getAttribute('data-ds-ready') === '1') { return; }
  root.setAttribute('data-ds-ready', '1');

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || root).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); }
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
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
    links: { website: 'https://tourarchitex.com/', sampleItineraryPdf: '', applicationUrl: '', parentInfoUrl: '', privacyUrl: '', termsUrl: '' },
    form: { mode: 'email', action: '', method: 'POST', extraFields: {} },
    countdown: { enabled: true, target: '2027-03-19T00:00:00+01:00' },
    layout: { fullWidth: true, stickyOffset: 0, loadGoogleFonts: true, showSlotLabels: false },
    media: { logo: '', hero: { video: '', poster: '', images: [] }, artists: [] },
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
    $$('[data-ds-phone-btn]').forEach(function (a) { a.textContent = 'Call or text ' + K.phoneDisplay; a.setAttribute('href', 'tel:' + K.phoneDial); });
    $$('[data-ds-mailto]').forEach(function (a) { a.setAttribute('href', mailto(a.getAttribute('data-ds-mailto'))); });
    var it = $('[data-ds-itinerary]'), pdf = safeUrl(L.sampleItineraryPdf);
    if (it && pdf) { it.setAttribute('href', pdf); it.setAttribute('target', '_blank'); it.setAttribute('rel', 'noopener'); it.setAttribute('download', ''); it.textContent = 'Download Sample Itinerary (PDF)'; }
    var app = $('[data-ds-apply]'), appUrl = safeUrl(L.applicationUrl);
    if (app && appUrl) { app.setAttribute('href', appUrl); $('[data-ds-apply-wrap]').hidden = false; }
    var pi = $('[data-ds-parentinfo]'), piUrl = safeUrl(L.parentInfoUrl);
    if (pi) {
      if (piUrl) { pi.setAttribute('href', piUrl); pi.setAttribute('target', '_blank'); pi.setAttribute('rel', 'noopener'); }
      else { pi.setAttribute('href', mailto('Dance Spain 2027 parent information request', 'Hello Jose,\n\nI am a parent or guardian and I would like more information about Dance Spain 2027.\n\nThank you.')); }
    }
    $$('[data-ds-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });
  });

  /* ---------- 4. photo / video slots ---------- */
  function entry(path) {
    var parts = String(path).split('.'), o = C.media, i;
    for (i = 0; i < parts.length; i++) { o = o && o[parts[i]]; }
    return o;
  }
  var parEls = [];
  function setSlot(el, path) {
    var e = entry(path), url = '', alt = '';
    if (e && typeof e === 'object') { url = safeUrl(e.image); alt = e.alt || ''; } else if (typeof e === 'string') { url = safeUrl(e); }
    var label = null;
    if (C.layout.showSlotLabels) {
      label = document.createElement('span'); label.className = 'ds-slot__label'; label.textContent = 'Photo slot: ' + path;
      el.appendChild(label);
    }
    if (!url) { return; }
    var img = new Image();
    img.alt = alt || el.getAttribute('data-ds-alt') || '';
    img.decoding = 'async'; img.loading = 'lazy'; try { img.fetchPriority = 'low'; } catch (e0) {}
    img.onload = function () {
      el.classList.add('has-media');
      var art = el.closest ? el.closest('[data-ds-style]') : null;
      if (art) { art.classList.add('has-media'); }
      if (el.hasAttribute('data-ds-par')) { parEls.push({ el: el, img: img }); queue(); }
      if (label && label.parentNode) { label.parentNode.removeChild(label); }
    };
    img.onerror = function () { if (img.parentNode) { img.parentNode.removeChild(img); } el.classList.remove('has-media'); };
    img.src = url;
    el.insertBefore(img, el.firstChild);
  }
  guard('slots', function () {
    $$('[data-ds-slot]').forEach(function (el) { setSlot(el, el.getAttribute('data-ds-slot')); });
  });

  /* ---------- 5. hero: photos fade one after another, optional silent video ---------- */
  guard('hero', function () {
    var hero = $('[data-ds-hero]'), box = $('[data-ds-hero-media]');
    var H = C.media.hero || {}, list = [], vid = safeUrl(H.video);
    (H.images || []).forEach(function (it) {
      var u = safeUrl(typeof it === 'string' ? it : it && it.image);
      if (u) { list.push({ src: u, alt: (it && it.alt) || '' }); }
    });
    var poster = safeUrl(H.poster);
    if (!list.length && poster) { list.push({ src: poster, alt: '' }); }
    var slides = [];
    list.forEach(function (it, i) {
      var d = document.createElement('div'); d.className = 'ds-hero__slide' + (i === 0 ? ' is-active' : '');
      var img = new Image(); img.alt = it.alt; img.decoding = 'async';
      if (i === 0) { img.loading = 'eager'; try { img.fetchPriority = 'high'; } catch (e4) {} } else { img.loading = 'lazy'; }
      img.onerror = function () { d.parentNode && d.parentNode.removeChild(d); slides = slides.filter(function (s) { return s !== d; }); if (!slides.length && !box.querySelector('video')) { hero.classList.remove('has-media'); } };
      img.src = it.src; d.appendChild(img); box.appendChild(d); slides.push(d);
    });
    if (slides.length) { hero.classList.add('has-media'); }
    if (slides.length > 1 && !reduce) {
      var idx = 0;
      setInterval(function () {
        if (document.hidden || slides.length < 2) { return; }
        slides[idx].classList.remove('is-active'); idx = (idx + 1) % slides.length; slides[idx].classList.add('is-active');
      }, 6500);
    }
    if (vid && !reduce && !saveData && /\.(mp4|webm|ogv|m4v)(\?.*)?$/i.test(vid)) {
      var v = document.createElement('video');
      v.className = 'ds-hero__video'; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'metadata';
      if (poster) { v.poster = poster; }
      v.src = vid;
      v.addEventListener('loadeddata', function () { hero.classList.add('has-media'); });
      v.addEventListener('error', function () { if (v.parentNode) { v.parentNode.removeChild(v); } });
      box.appendChild(v);
      var p = v.play && v.play(); if (p && p.catch) { p.catch(function () {}); }
      if (hasIO) {
        new IntersectionObserver(function (es) {
          es.forEach(function (en) { if (en.isIntersecting) { var q = v.play && v.play(); if (q && q.catch) { q.catch(function () {}); } } else { v.pause(); } });
        }, { threshold: 0.05 }).observe(hero);
      }
    }
  });

  /* ---------- 6. navigation: sticky, menu, smooth anchors, progress, active link ---------- */
  var nav = $('[data-ds-nav]'), navWrap = $('[data-ds-navwrap]'), toggle = $('[data-ds-menu-toggle]');
  var menuOpen = false;
  var cta = { past: false, joinIn: false, rootIn: true };
  function ctaUpdate() {
    var bar = $('[data-ds-ctabar]'); if (!bar) { return; }
    var show = cta.past && !cta.joinIn && cta.rootIn && !menuOpen && !modalOpen;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
    var a = bar.querySelector('a'); if (a) { a.setAttribute('tabindex', show ? '0' : '-1'); }
  }
  var modalOpen = false;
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

  var spyLinks = [], progress = $('[data-ds-progress]');
  guard('spy', function () {
    $$('.ds-nav__links a[href^="#ds-"]').forEach(function (a) {
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t && !a.classList.contains('ds-btn')) { spyLinks.push({ a: a, t: t }); }
    });
  });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var off = offsetPx(), sh = stuckNavH();
    var rr = root.getBoundingClientRect(), wr = navWrap ? navWrap.getBoundingClientRect() : { top: 0 };
    if (nav) { nav.classList.toggle('is-stuck', wr.top <= off && rr.bottom > sh + off + 12); }
    if (progress) {
      var span = rr.height - window.innerHeight, p = span > 0 ? (-rr.top) / span : 0;
      progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, p)).toFixed(4) + ')';
    }
    var i;
    if (!reduce && parEls.length) {
      var vh = window.innerHeight;
      for (i = 0; i < parEls.length; i++) {
        var pr0 = parEls[i].el.getBoundingClientRect();
        if (pr0.bottom < -80 || pr0.top > vh + 80) { continue; }
        var pr = ((pr0.top + pr0.height / 2) - vh / 2) / (vh / 2 + pr0.height / 2);
        parEls[i].img.style.transform = 'translate3d(0,' + (pr * -5).toFixed(2) + '%,0) scale(1.12)';
      }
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
      if (j && h) { cta.past = h.getBoundingClientRect().bottom < 0; var jr = j.getBoundingClientRect(); cta.joinIn = jr.top < window.innerHeight * 0.9 && jr.bottom > 0; cta.rootIn = rr.bottom > 0 && rr.top < window.innerHeight; ctaUpdate(); }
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

  /* ---------- 7. scroll reveals ---------- */
  guard('reveal', function () {
    var els = $$('.ds-reveal, .ds-wipe');
    if (!hasIO || reduce) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  });

  /* ---------- 8. marquee: pause on hover, focus, touch, or with the button ---------- */
  guard('marquee', function () {
    var m = $('[data-ds-marquee]'), btn = $('[data-ds-marquee-btn]'), userPaused = false, tt;
    if (!m || !btn) { return; }
    btn.addEventListener('click', function () {
      userPaused = !userPaused;
      m.classList.toggle('is-paused', userPaused);
      btn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      btn.textContent = userPaused ? 'Play' : 'Pause';
    });
    m.addEventListener('touchstart', function () { clearTimeout(tt); m.classList.add('is-paused'); }, { passive: true });
    m.addEventListener('touchend', function () { tt = setTimeout(function () { if (!userPaused) { m.classList.remove('is-paused'); } }, 1600); }, { passive: true });
    m.addEventListener('focusin', function () { m.classList.add('is-paused'); });
    m.addEventListener('focusout', function () { if (!userPaused) { m.classList.remove('is-paused'); } });
  });

  /* ---------- 9. dance style panels ---------- */
  guard('styles', function () {
    var items = $$('[data-ds-style]'); if (!items.length) { return; }
    function open(it) {
      items.forEach(function (x) {
        var on = x === it, b = $('.ds-style__tab', x);
        x.classList.toggle('is-open', on);
        if (b) { b.setAttribute('aria-expanded', on ? 'true' : 'false'); }
      });
    }
    items.forEach(function (it, i) {
      var b = $('.ds-style__tab', it);
      b.addEventListener('click', function () { open(it); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') { n = (i + 1) % items.length; }
        else if (k === 'ArrowLeft' || k === 'ArrowUp') { n = (i - 1 + items.length) % items.length; }
        else if (k === 'Home') { n = 0; } else if (k === 'End') { n = items.length - 1; }
        if (n !== null) { e.preventDefault(); $('.ds-style__tab', items[n]).focus(); open(items[n]); }
      });
    });
  });

  /* ---------- 10. destinations carousel (touch swipe + buttons + arrow keys) ---------- */
  guard('carousel', function () {
    var car = $('[data-ds-carousel]'); if (!car) { return; }
    var vp = $('.ds-carousel__viewport', car), slides = $$('.ds-slide', car);
    var prev = $('[data-ds-prev]'), next = $('[data-ds-next]'), count = $('[data-ds-count]');
    function step() {
      if (slides.length > 1) { return slides[1].offsetLeft - slides[0].offsetLeft; }
      return slides[0] ? slides[0].offsetWidth : 300;
    }
    function index() { return Math.max(0, Math.min(slides.length - 1, Math.round(vp.scrollLeft / (step() || 1)))); }
    function update() {
      var i = index(), atEnd = vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 4;
      if (atEnd) { i = slides.length - 1; }
      if (count) { count.textContent = (i + 1) + ' / ' + slides.length; }
      if (prev) { prev.setAttribute('aria-disabled', vp.scrollLeft <= 4 ? 'true' : 'false'); }
      if (next) { next.setAttribute('aria-disabled', atEnd ? 'true' : 'false'); }
    }
    function go(dir) {
      var target = (index() + dir) * step();
      try { vp.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' }); } catch (e8) { vp.scrollLeft = target; }
    }
    if (prev) { prev.addEventListener('click', function () { go(-1); }); }
    if (next) { next.addEventListener('click', function () { go(1); }); }
    vp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var t = false;
    vp.addEventListener('scroll', function () { if (!t) { t = true; raf(function () { t = false; update(); }); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- 11. accordions: itinerary + FAQ ---------- */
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
      if (g.getAttribute('data-ds-acc-group') === 'itin') {
        $$('[data-ds-expand]').forEach(function (b) {
          b.addEventListener('click', function () { var all = b.getAttribute('data-ds-expand') === 'all'; items.forEach(function (it) { setOpen(it, all); }); });
        });
      }
    });
  });

  /* ---------- 12. video modal (opens paused; never autoplays sound) ---------- */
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
      var a = document.createElement('a'); a.className = 'ds-btn ds-btn--red'; a.href = v.src; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open the video';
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
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e9) {} }
    ctaUpdate();
  }
  guard('modal', function () {
    if (!modal) { return; }
    $$('[data-ds-close]', modal).forEach(function (b) { b.addEventListener('click', closeVideo); });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); closeVideo(); return; }
      if (e.key !== 'Tab') { return; }
      var f = $$('button, a[href], video[controls], iframe, [tabindex]:not([tabindex="-1"])', modal).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
      if (!f.length) { return; }
      var first = f[0], last = f[f.length - 1], act = document.activeElement;
      if (e.shiftKey && (act === first || !modal.contains(act))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && act === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalOpen) { closeVideo(); } });
    $$('[data-ds-video]').forEach(function (btn) {
      var e = entry(btn.getAttribute('data-ds-video')), u = e && typeof e === 'object' ? safeUrl(e.video) : '';
      if (!u) { return; }
      btn.hidden = false;
      btn.addEventListener('click', function () { openVideo(u, btn.getAttribute('data-ds-vtitle') || (e.title) || '', safeUrl(e.poster || e.image), btn); });
    });
    /* approved artist / dance school videos */
    var list = (C.media.artists || []).filter(function (a) { return a && safeUrl(a.video); });
    var grid = $('[data-ds-artists-grid]'), artSec = $('#ds-artists');
    if (list.length && grid) {
      list.forEach(function (a) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ds-vcard';
        var pu = safeUrl(a.poster || a.image);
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

  /* ---------- 12b. optional text that appears only when you add verified content ---------- */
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

  /* ---------- 13. countdown to March 19, 2027 (Spain time) ---------- */
  guard('countdown', function () {
    var box = $('[data-ds-countdown]'); if (!box) { return; }
    var target = Date.parse(C.countdown.target);
    if (!C.countdown.enabled || isNaN(target)) { box.hidden = true; return; }
    var d = $('[data-ds-cd-d]'), h = $('[data-ds-cd-h]'), m = $('[data-ds-cd-m]'), cd = $('[data-ds-cd]'), title = $('[data-ds-cd-title]'), note = $('[data-ds-cd-note]');
    var timer = null, last = '';
    function pad(n, w) { n = String(n); while (n.length < w) { n = '0' + n; } return n; }
    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        if (timer) { clearInterval(timer); timer = null; }
        if (-diff > 9 * 86400000) { box.hidden = true; return; }
        d.textContent = '00'; h.textContent = '00'; m.textContent = '00';
        cd.setAttribute('aria-label', 'Dance Spain has begun in Spain');
        if (title) { title.textContent = 'Dance Spain is happening now.'; }
        if (note) { note.textContent = 'The program began on March 19, 2027 in Spain. Thank you for dancing with us.'; }
        return;
      }
      var mins = Math.floor(diff / 60000), dd = Math.floor(mins / 1440), hh = Math.floor((mins % 1440) / 60), mm = mins % 60;
      var key = dd + ':' + hh + ':' + mm;
      if (key === last) { return; }
      last = key;
      d.textContent = pad(dd, dd > 99 ? 3 : 2); h.textContent = pad(hh, 2); m.textContent = pad(mm, 2);
      cd.setAttribute('aria-label', dd + ' days, ' + hh + ' hours and ' + mm + ' minutes until March 19, 2027 in Spain');
    }
    tick();
    if (Date.now() < target) { timer = setInterval(tick, 1000); }
  });

  /* ---------- 14. interest form ---------- */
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
      $$('.ds-err', form).forEach(function (n) { n.parentNode.removeChild(n); });
      $$('[aria-invalid]', form).forEach(function (n) { n.removeAttribute('aria-invalid'); n.removeAttribute('aria-describedby'); });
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
      var rows = [], seen = {};
      function val(name) { var o = form.querySelector('[name="' + name + '"]'); return o ? String(o.value).replace(/^\s+|\s+$/g, '') : ''; }
      var aud = ($('input[name="audience_choice"]:checked') || {}).value || 'Student';
      rows.push(['I am', aud]);
      ['Student name', 'School', 'Grade'].forEach(function (n) { rows.push([n, val(n)]); });
      var styles = $$('input[name="Dance styles"]:checked', form).map(function (c) { return c.value; });
      rows.push(['Dance styles of interest', styles.join(', ') || 'Not specified']);
      rows.push(['Dance experience level', val('Dance experience level') || 'Not specified']);
      ['Parent or guardian name', 'Parent or guardian email', 'Parent phone'].forEach(function (n) { rows.push([n, val(n) || (n === 'Parent phone' ? 'Not provided' : '')]); });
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
      status.innerHTML = ''; nodes.forEach(function (n) { status.appendChild(n); });
      status.hidden = false;
      try { status.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e10) {}
    }
    function p(text) { var n = document.createElement('p'); n.textContent = text; return n; }
    function copyText(text, btn) {
      function done() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy my details'; }, 2200); }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fallback); } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
        document.body.appendChild(ta); ta.select();
        try { if (document.execCommand('copy')) { done(); } } catch (e11) {}
        document.body.removeChild(ta);
      }
    }
    function emailMode(rows) {
      var name = rows[1][1], subject = 'Dance Spain 2027 interest' + (name ? ' - ' + name : '');
      lastBody = bodyText(rows);
      var href = mailto(subject, lastBody);
      var again = document.createElement('a'); again.className = 'ds-btn ds-btn--black'; again.href = href; again.textContent = 'Open email again';
      var cp = document.createElement('button'); cp.type = 'button'; cp.className = 'ds-btn ds-btn--outline'; cp.textContent = 'Copy my details';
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
      fd.delete && fd.delete('audience_choice');
      fd.set('Audience', rows[0][1]);
      var extra = C.form.extraFields || {}, k;
      for (k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) { fd.set(k, extra[k]); } }
      submit.disabled = true; var old = submit.textContent; submit.textContent = 'Sending…';
      fetch(url, { method: (C.form.method || 'POST').toUpperCase(), body: fd, headers: { 'Accept': 'application/json' } })
        .then(function (res) {
          submit.disabled = false; submit.textContent = old;
          if (!res.ok) { throw new Error('HTTP ' + res.status); }
          form.reset();
          showStatus('ok', [p('Thank you. Tour Architex has received your interest and will be in touch with the parent or guardian.')]);
        })
        .catch(function () {
          submit.disabled = false; submit.textContent = old;
          var a = document.createElement('a'); a.className = 'ds-btn ds-btn--black'; a.href = mailto('Dance Spain 2027 interest - ' + rows[1][1], bodyText(rows)); a.textContent = 'Send by email instead';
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

  /* ---------- 15. sticky mobile registration button ---------- */
  guard('ctabar', function () {
    if (!hasIO) { return; }
    var ctas = $('[data-ds-hero-ctas]'), join = $('#ds-join');
    if (ctas) { new IntersectionObserver(function (es) { var en = es[es.length - 1]; cta.past = !en.isIntersecting && en.boundingClientRect.bottom < 0; ctaUpdate(); }).observe(ctas); }
    if (join) { new IntersectionObserver(function (es) { cta.joinIn = es[es.length - 1].isIntersecting; ctaUpdate(); }, { threshold: 0.04 }).observe(join); }
    new IntersectionObserver(function (es) { cta.rootIn = es[es.length - 1].isIntersecting; ctaUpdate(); }).observe(root);
  });

  onScroll();
})();
