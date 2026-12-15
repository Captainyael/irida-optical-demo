// Frames page: demo product listings with filters, sort and a product detail view.
// Product data lives in products.js (window.IRIDA_PRODUCTS).
(function () {
  var ALL = window.IRIDA_PRODUCTS || [];
  var grid = document.getElementById('grid');
  var count = document.getElementById('g-count');
  var sortSel = document.getElementById('g-sort');
  var chips = document.querySelectorAll('.chip');
  var dialog = document.getElementById('pd');
  var filter = 'all';
  var opener = null;

  var peso = function (n) { return '₱' + n.toLocaleString('en-PH'); };
  var stockText = function (p) { return p.stock === 'low' ? 'Few left' : 'In stock'; };
  var sizeText = function (p) { return p.size.lens + '-' + p.size.bridge + '-' + p.size.temple + ' mm'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var byId = function (id) { return ALL.filter(function (p) { return p.id === id; })[0]; };
  // Detail view: a list with names. Card: inline dots (a button may only hold inline content).
  var swatches = function (p, withNames) {
    var tag = withNames ? 'li' : 'span';
    return p.colors.map(function (c) {
      return '<' + tag + ' class="sw-item"><span class="sw" style="background:' + c.hex + '" aria-hidden="true"></span>' +
        (withNames ? '<span>' + esc(c.name) + '</span>' : '<span class="sr">' + esc(c.name) + '</span>') + '</' + tag + '>';
    }).join('');
  };

  function list() {
    var items = ALL.filter(function (p) { return filter === 'all' || p.cat.indexOf(filter) > -1; });
    if (sortSel.value === 'low') items = items.slice().sort(function (a, b) { return a.price - b.price; });
    if (sortSel.value === 'high') items = items.slice().sort(function (a, b) { return b.price - a.price; });
    return items;
  }

  function render() {
    var items = list();
    grid.innerHTML = '';
    items.forEach(function (p, i) {
      var card = document.createElement('article');
      card.className = 'pcard';
      card.id = p.id;
      card.style.setProperty('--i', i); // stagger order for motion.css
      card.innerHTML =
        '<button class="pcard-open" type="button" aria-haspopup="dialog">' +
          '<span class="ph"><img src="' + p.img + '" alt="' + esc(p.alt) + '" width="' + p.w + '" height="' + p.h + '"' + (i < 4 ? '' : ' loading="lazy"') + ' decoding="async">' +
          (p.tag ? '<span class="ptag ptag-' + p.tag.toLowerCase() + '">' + p.tag + '</span>' : '') + '</span>' +
          '<span class="pcard-body">' +
            '<span class="pcard-name">' + esc(p.name) + '</span>' +
            '<span class="pcard-meta">' + esc(p.shape) + ' · ' + esc(p.material.split(',')[0]) + '</span>' +
            '<span class="swatch-list small">' + swatches(p, false) + '</span>' +
            '<span class="pcard-price">' + peso(p.price) + ' <span class="demo-price">Demo price</span></span>' +
            '<span class="stock stock-' + p.stock + '">' + stockText(p) + '</span>' +
          '</span>' +
        '</button>';
      var btn = card.querySelector('.pcard-open');
      // Pass the card button: Safari doesn't focus a button on click, so activeElement can't be trusted.
      btn.addEventListener('click', function () { open(p.id); opener = btn; });
      grid.appendChild(card);
    });
    count.textContent = items.length + (items.length === 1 ? ' frame' : ' frames');
  }

  function open(id) {
    var p = byId(id);
    if (!p) return;
    opener = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    document.getElementById('pd-img').innerHTML = '<img src="' + p.img + '" alt="' + esc(p.alt) + '" width="' + p.w + '" height="' + p.h + '" decoding="async">';
    var tag = document.getElementById('pd-tag');
    tag.hidden = !p.tag;
    tag.textContent = p.tag;
    tag.className = 'pd-tag ptag-' + (p.tag || '').toLowerCase();
    document.getElementById('pd-name').textContent = p.name;
    document.getElementById('pd-price').textContent = peso(p.price);
    var st = document.getElementById('pd-stock');
    st.textContent = stockText(p);
    st.className = 'stock stock-' + p.stock;
    document.getElementById('pd-desc').textContent = p.desc;
    document.getElementById('pd-colors').innerHTML = swatches(p, true);
    document.getElementById('pd-shape').textContent = p.shape;
    document.getElementById('pd-material').textContent = p.material;
    document.getElementById('pd-size').innerHTML = sizeText(p) + '<small>lens width, bridge, temple length</small>';
    document.getElementById('pd-suits').textContent = p.suits.join(', ') + ' faces';
    document.getElementById('pd-sku').textContent = 'Demo listing ' + p.sku + '. Not an Irida product, price or stock.';
    dialog.classList.remove('closing');
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
    document.body.classList.add('pd-open');
    dialog.scrollTop = 0;
    document.getElementById('pd-close').focus();
    if (history.replaceState) history.replaceState(null, '', '#' + p.id);
  }

  function close() {
    if (!dialog.open) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var done = function () {
      if (!dialog.classList.contains('closing')) return;
      dialog.classList.remove('closing');
      if (dialog.close) dialog.close(); else dialog.removeAttribute('open');
    };
    if (reduce) { dialog.classList.add('closing'); done(); return; }
    dialog.classList.add('closing');
    setTimeout(done, 220);
  }

  dialog.addEventListener('close', function () {
    document.body.classList.remove('pd-open');
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    var back = opener && document.contains(opener) ? opener : document.querySelector('.pcard-open');
    if (back) back.focus();
  });
  dialog.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  document.getElementById('pd-close').addEventListener('click', close);
  dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });

  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      filter = chip.dataset.filter;
      render();
    });
  });
  sortSel.addEventListener('change', render);

  render();

  // A link to one frame (gallery.html#cateye-red, from the home page or shared): open it.
  function fromHash() {
    var hash = location.hash.slice(1);
    if (!hash || !byId(hash) || (dialog.open && document.getElementById('pd-name').textContent === byId(hash).name)) return;
    var card = document.getElementById(hash);
    if (card) card.scrollIntoView();
    open(hash);
    opener = card ? card.querySelector('.pcard-open') : null;
  }
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
