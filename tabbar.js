// Section icons: mark the section you are reading (aria-current) in the bottom pill and the header.
(function () {
  // While typing in the form, the phone keyboard is up: move the pill out of the way.
  var isField = function (el) { return el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && el.type !== 'checkbox'; };
  document.addEventListener('focusin', function (e) { if (isField(e.target)) document.body.classList.add('typing'); });
  document.addEventListener('focusout', function (e) { if (isField(e.target)) document.body.classList.remove('typing'); });

  var links = [].slice.call(document.querySelectorAll('.tabbar a[href^="#"], .nav a[href^="#"]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var set = function (id) {
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) set(e.target.id || ''); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  [].forEach.call(document.querySelectorAll('main > section'), function (s) { io.observe(s); });
})();
