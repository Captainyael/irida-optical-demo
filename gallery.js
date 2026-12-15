// Gallery: filter chips + lightbox. Frame drawings come from frames.js.
(function () {
  var F = window.IRIDA;
  var grid = document.getElementById('grid');
  var count = document.getElementById('g-count');
  var chips = document.querySelectorAll('.chip');
  var dialog = document.getElementById('lightbox');
  var shown = F.FRAMES.slice();
  var at = 0;

  var CAT = F.LABELS;

  function render(filter) {
    shown = F.FRAMES.filter(function (f) { return filter === 'all' || f.cat.indexOf(filter) > -1; });
    grid.innerHTML = '';
    shown.forEach(function (f, i) {
      var card = document.createElement('article');
      card.className = 'card';
      card.id = f.id;
      card.innerHTML =
        '<button class="card-open" type="button" aria-label="View larger: ' + f.name + ', ' + f.color + '"><span class="ph">' + F.frameImg(f, i < 4) + '</span></button>' +
        '<div class="card-body"><b>' + f.name + '</b><small>' + f.color + ' · ' + CAT[f.cat[0]] + '</small>' +
        '<span class="price"><mark>[presyo]</mark></span>' +
        '<a class="card-book" href="index.html#book">Book now</a></div>';
      card.querySelector('.card-open').addEventListener('click', function () { open(i); });
      grid.appendChild(card);
    });
    count.textContent = shown.length + (shown.length === 1 ? ' frame' : ' frames');
  }

  function fill() {
    var f = shown[at];
    document.getElementById('lb-art').innerHTML = F.frameImg(f, true);
    document.getElementById('lb-title').textContent = f.name;
    document.getElementById('lb-note').textContent = f.note + '. ' + f.color + '.';
  }
  var opener = null;
  function open(i) {
    at = i;
    opener = document.activeElement;
    fill();
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  }
  function close() {
    if (dialog.close) dialog.close(); else dialog.removeAttribute('open');
  }
  dialog.addEventListener('close', function () { if (opener) opener.focus(); });
  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', function () { at = (at - 1 + shown.length) % shown.length; fill(); });
  document.getElementById('lb-next').addEventListener('click', function () { at = (at + 1) % shown.length; fill(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });
  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') document.getElementById('lb-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lb-next').click();
  });

  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      render(chip.dataset.filter);
    });
  });

  render('all');

  // Coming from a home-page card (gallery.html#round-tortoise): open that frame.
  var hash = location.hash.slice(1);
  if (hash) {
    var idx = shown.map(function (f) { return f.id; }).indexOf(hash);
    if (idx > -1) {
      document.getElementById(hash).scrollIntoView();
      open(idx);
    }
  }
})();
