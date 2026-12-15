// Scroll motion for the Irida demo. Progressive: if this file fails or the visitor asks for
// reduced motion, html never gets the "motion" class and every element shows as normal.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;

  var $$ = function (sel, ctx) { return [].slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Reveal on scroll ---------- */
  // [selector, kind]. Siblings that reveal together get a small stagger.
  var GROUPS = [
    ['.hero-copy > *', 'up'],
    ['.proof .stat', 'up'],
    ['.band h2, .row-head, .page-head h1', 'text'],
    ['.page-head .lead, .page-head .demo-note, .page-head .chips, .page-head .list-bar', 'up'],
    ['.mood, .still', 'photo'],
    ['.mood figcaption', 'up'],
    ['.visit li', 'up'],
    ['.featured .f-card, #frames .fine', 'up'],
    ['.price-big, .price-grid > div > p, .price-list li', 'up'],
    ['.branch, .branch-info > div, #branches .fine', 'up'],
    ['.book-grid > div > p, .privacy, #book-form', 'up'],
    ['#faq details', 'up'],
    ['.chat-grid > div > p, .phone', 'up'],
    ['main > .band-dark .wrap > p, main > .band-dark .wrap > .btn', 'up']
  ];
  var targets = [];
  GROUPS.forEach(function (g) {
    $$(g[0]).forEach(function (el) {
      if (el.classList.contains('rv') || el.classList.contains('rv-photo')) return;
      el.classList.add(g[1] === 'photo' ? 'rv-photo' : 'rv');
      if (g[1] === 'text') el.classList.add('rv-text');
      targets.push(el);
    });
  });
  // Stagger: count earlier revealed siblings in the same parent.
  targets.forEach(function (el) {
    var i = 0, s = el.previousElementSibling;
    while (s) { if (s.classList.contains('rv') || s.classList.contains('rv-photo')) i++; s = s.previousElementSibling; }
    el.style.setProperty('--d', (Math.min(i, 6) * 0.09) + 's');
  });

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

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      // After the reveal, hand the element back to its normal styles (hover lifts etc.).
      if (el.classList.contains('rv')) {
        var wait = 1100 + parseFloat(el.style.getPropertyValue('--d') || 0) * 1000;
        setTimeout(function () { el.classList.remove('rv', 'rv-text', 'in'); el.style.removeProperty('--d'); }, wait);
      }
      stats.forEach(function (s) { if (e.target.contains(s.el) && !s.done) { s.done = true; countUp(s); } });
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  targets.forEach(function (el) { io.observe(el); });

  /* ---------- Hero: frame lines draw on, shine sweeps ---------- */
  var glasses = document.getElementById('hero-glasses');
  if (glasses) {
    $$('path, circle, ellipse, rect', glasses).forEach(function (sh) {
      var shine = sh.getAttribute('stroke') === '#fff';
      sh.setAttribute('pathLength', '1');
      sh.classList.add(shine ? 'hero-shine' : 'hero-line');
    });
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
  // A jump (a menu link, the End key) can skip past sections without them ever crossing the screen.
  // When scrolling settles, show anything already above the screen right away.
  var settle = null;
  function catchUp() {
    targets = targets.filter(function (el) {
      if (el.classList.contains('in') || !el.classList.contains('rv') && !el.classList.contains('rv-photo')) return false;
      if (el.getBoundingClientRect().bottom < 0) {
        io.unobserve(el);
        if (el.classList.contains('rv')) { el.classList.remove('rv', 'rv-text'); el.style.removeProperty('--d'); }
        else { el.style.transition = 'none'; el.classList.add('in'); }
        stats.forEach(function (s) { if (el.contains(s.el) && !s.done) { s.done = true; s.el.textContent = s.to.toFixed(s.dec) + s.suf; } });
        return false;
      }
      return true;
    });
  }
  var onScroll = function () {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    clearTimeout(settle);
    settle = setTimeout(catchUp, 160);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Turn motion on last, so a failure above leaves the page fully visible.
  root.classList.add('motion');
  frame();
})();
