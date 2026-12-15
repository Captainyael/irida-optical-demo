// Scroll motion for the Irida demo. Progressive: if this file fails or the visitor asks for
// reduced motion, html never gets the "motion" class and every element shows as normal.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;

  var $$ = function (sel, ctx) { return [].slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Reveal on scroll ---------- */
  // [selector, kind]. Kinds: up, left (comes in from the left), right, alt (left/right in turn),
  // text (heading: small move from the left + blur to sharp), photo (fade; see motion.css).
  // Chong (2026-12-15): not everything from below; some sections from the left or right.
  var GROUPS = [
    ['.hero-copy > *', 'up'],
    ['.proof .stat', 'up'],
    ['.band h2, .row-head, .page-head h1', 'text'],
    ['.page-head .lead, .page-head .demo-note, .page-head .chips, .page-head .list-bar', 'left'],
    ['.mood', 'photo'],
    ['.mood figcaption', 'right'],
    ['.visit li', 'alt'],
    ['.featured .f-card', 'alt'],
    ['#frames .fine', 'left'],
    ['.price-big, .price-grid > div > p', 'left'],
    ['.still', 'photo'],
    ['.price-list li', 'right'],
    ['.branch', 'alt'],
    ['.branch-info > div', 'alt'],
    ['#branches .fine', 'left'],
    ['.book-grid > div > p, .privacy', 'left'],
    ['#book-form', 'right'],
    ['#faq details', 'left'],
    ['.chat-grid > div > p', 'left'],
    ['.phone', 'right'],
    ['main > .band-dark .wrap > p, main > .band-dark .wrap > .btn', 'left']
  ];
  var targets = [];
  GROUPS.forEach(function (g) {
    $$(g[0]).forEach(function (el, n) {
      if (el.classList.contains('rv') || el.classList.contains('rv-photo')) return;
      var kind = g[1] === 'alt' ? (n % 2 ? 'right' : 'left') : g[1];
      el.classList.add(kind === 'photo' ? 'rv-photo' : 'rv');
      if (kind === 'text') el.classList.add('rv-text');
      if (kind === 'left') el.classList.add('rv-l');
      if (kind === 'right') el.classList.add('rv-r');
      targets.push(el);
    });
  });
  // Stagger: count earlier revealed siblings in the same parent.
  targets.forEach(function (el) {
    var i = 0, s = el.previousElementSibling;
    while (s) { if (s.classList.contains('rv') || s.classList.contains('rv-photo')) i++; s = s.previousElementSibling; }
    el.style.setProperty('--d', (Math.min(i, 6) * 0.09) + 's');
  });

  /* ---------- Frames page cards: left column from the left, right column from the right,
     middle columns from below, in a diagonal stagger (row + column) ---------- */
  var grid = document.getElementById('grid');
  function placeCards() {
    var cards = $$('.pcard', grid);
    if (!cards.length) return;
    var lefts = [];
    cards.forEach(function (c) { if (lefts.indexOf(c.offsetLeft) < 0) lefts.push(c.offsetLeft); });
    lefts.sort(function (a, b) { return a - b; });
    var cols = lefts.length;
    cards.forEach(function (c, i) {
      var col = lefts.indexOf(c.offsetLeft), row = Math.floor(i / cols);
      var dir = cols === 1 ? 0 : col === 0 ? -1 : col === cols - 1 ? 1 : 0;
      c.style.setProperty('--dx', (dir * 56) + 'px');
      c.style.setProperty('--dy', dir ? '0px' : '30px');
      c.style.setProperty('--i', row + col);
    });
  }
  if (grid && 'MutationObserver' in window) {
    // gallery.js re-draws the cards on every filter or sort; place them before they paint.
    new MutationObserver(placeCards).observe(grid, { childList: true });
    placeCards();
  }

  /* ---------- Stats count up ---------- */
  var stats = $$('.proof .stat b').map(function (b) {
    var m = b.textContent.trim().match(/^([\d.]+)(\D*)$/);
    if (!m) return null;
    var dec = (m[1].split('.')[1] || '').length;
    var s = { el: b, to: parseFloat(m[1]), dec: dec, suf: m[2] };
    b.textContent = (0).toFixed(dec) + s.suf;
    return s;
  }).filter(Boolean);
  function countUp(s) {
    var t0 = null;
    var step = function (t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 4);
      s.el.textContent = (s.to * e).toFixed(s.dec) + s.suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* Replay (Chong, 2026-12-16: "hindi na siya nag-animate sa second time ... Dapat nag-animate pa rin").
     Every reveal plays again each time its section comes back on screen. Once an element is well off
     screen (more than 80px past the edge, so it can't bounce back in), it quietly returns to its
     hidden start, and the next visit animates it again. */
  var REST = ['rv', 'rv-text', 'rv-l', 'rv-r'];
  targets.forEach(function (el) { el._rv = REST.filter(function (c) { return el.classList.contains(c); }); el._d = el.style.getPropertyValue('--d'); });
  function reveal(el) {
    if (el._shown) return;
    el._shown = true;
    el.classList.add('in');
    // After the reveal, hand the element back to its normal styles (hover lifts etc.).
    if (el._rv.length) {
      var wait = 1100 + parseFloat(el._d || 0) * 1000;
      el._t = setTimeout(function () { el.classList.remove.apply(el.classList, el._rv.concat('in')); el.style.removeProperty('--d'); }, wait);
    }
    stats.forEach(function (s) { if (el.contains(s.el) && !s.done) { s.done = true; countUp(s); } });
  }
  function rest(el) {
    if (!el._shown) return;
    el._shown = false;
    clearTimeout(el._t);
    el.style.transition = 'none';               // jump to the start without animating it off screen
    if (el._rv.length) { el.classList.add.apply(el.classList, el._rv); if (el._d) el.style.setProperty('--d', el._d); }
    el.classList.remove('in');
    void el.offsetWidth;
    el.style.transition = '';
    stats.forEach(function (s) { if (el.contains(s.el)) { s.done = false; s.el.textContent = (0).toFixed(s.dec) + s.suf; } });
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) reveal(e.target); });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  var away = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (!e.isIntersecting) rest(e.target); });
  }, { rootMargin: '80px 0px 80px 0px', threshold: 0 });
  targets.forEach(function (el) { io.observe(el); away.observe(el); });

  /* Frames page cards replay too: off screen they wait hidden, and on screen the card-in animation runs again. */
  var cardIn = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.remove('pc-wait'); });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
  var cardAway = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (!e.isIntersecting) e.target.classList.add('pc-wait'); });
  }, { rootMargin: '80px 0px 80px 0px', threshold: 0 });
  function watchCards() { $$('.pcard', grid).forEach(function (c) { if (!c._watched) { c._watched = true; cardIn.observe(c); cardAway.observe(c); } }); }
  if (grid && 'MutationObserver' in window) { new MutationObserver(watchCards).observe(grid, { childList: true }); watchCards(); }

  /* ---------- Hero: frame lines draw on, shine sweeps ---------- */
  var glasses = document.getElementById('hero-glasses');
  if (glasses) {
    $$('path, circle, ellipse, rect', glasses).forEach(function (sh) {
      var shine = sh.getAttribute('stroke') === '#fff';
      sh.setAttribute('pathLength', '1');
      sh.classList.add(shine ? 'hero-shine' : 'hero-line');
    });
    // Draw the frame lines again whenever the hero comes back on screen.
    var heroAway = false;
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      if (!e.isIntersecting) { heroAway = true; return; }
      if (!heroAway) return;
      heroAway = false;
      $$('.hero-line, .hero-shine', glasses).forEach(function (sh) { sh.style.animation = 'none'; void sh.getBoundingClientRect(); sh.style.animation = ''; });
    }, { threshold: 0 }).observe(glasses);
  }

  /* ---------- Parallax: hero art and the big shop photo ---------- */
  var heroArt = document.getElementById('hero-art');
  var mood = document.querySelector('.mood img');
  var moodClip = null;
  if (mood) {
    moodClip = document.createElement('span');
    moodClip.className = 'mood-clip';
    mood.parentNode.insertBefore(moodClip, mood);
    moodClip.appendChild(mood);
  }

  /* ---------- Scroll-progress line ---------- */
  var top = document.querySelector('.top');
  var line = null;
  if (top) {
    line = document.createElement('div');
    line.className = 'scroll-line';
    line.setAttribute('aria-hidden', 'true');
    top.appendChild(line);
  }

  var ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    if (line) {
      var max = document.documentElement.scrollHeight - vh;
      line.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    }
    // The hero art drifts up a little faster than the page, so it lifts away from the headline.
    if (heroArt && y < vh * 1.2) heroArt.style.transform = 'translate3d(0,' + (y * -0.16).toFixed(1) + 'px,0)';
    if (moodClip) {
      var r = moodClip.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        var p = (r.top + r.height / 2 - vh / 2) / vh; // -1 .. 1 across the screen
        mood.style.setProperty('--py', (p * r.height * -0.09).toFixed(1) + 'px');
      }
    }
  }
  // (A jump past sections needs no catch-up any more: whatever was skipped animates when it is scrolled back to.)
  var onScroll = function () {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Turn motion on last, so a failure above leaves the page fully visible.
  root.classList.add('motion');
  frame();
})();
