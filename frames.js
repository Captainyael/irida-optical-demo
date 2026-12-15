// Frame drawings: our own SVG illustrations (no photos). Each frame is a left lens shape,
// mirrored for the right lens. Shared by the home page and the gallery.
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  // Left lens shapes, drawn around the point (110, 80) in a 400 x 160 box.
  var SHAPES = {
    round: '<circle cx="110" cy="80" r="60"/>',
    oval: '<ellipse cx="110" cy="80" rx="70" ry="50"/>',
    rect: '<rect x="42" y="36" width="136" height="88" rx="20"/>',
    square: '<rect x="48" y="26" width="124" height="108" rx="12"/>',
    cateye: '<path d="M38 52 C70 30 150 30 180 50 C186 92 162 128 112 130 C66 132 44 104 38 52 Z"/>',
    aviator: '<path d="M44 44 C80 30 150 30 178 44 C184 92 160 136 118 136 C74 136 46 100 44 44 Z"/>',
    hex: '<path d="M80 24 H140 L176 80 L140 136 H80 L44 80 Z"/>',
    browline: '<rect x="44" y="34" width="132" height="94" rx="30"/>'
  };

  var COLORS = {
    black: { stroke: '#1d1d1b', label: 'Black' },
    tortoise: { stroke: 'url(#irida-tort)', label: 'Tortoise' },
    clear: { stroke: 'rgba(150,164,170,.6)', label: 'Clear' },
    gold: { stroke: '#b58f3c', label: 'Gold' },
    navy: { stroke: '#233150', label: 'Navy' },
    wine: { stroke: '#7d2a33', label: 'Wine' },
    green: { stroke: '#2f4a3c', label: 'Green' },
    pink: { stroke: '#d6919a', label: 'Pink' },
    blue: { stroke: '#3f6fb4', label: 'Blue' }
  };

  // The gallery list: free stock photos (Unsplash License, see CREDITS.md).
  // Styles are examples, not Irida's real stock. Irida's own photos can replace them later.
  var FRAMES = [
    { id: 'round-black', img: 'img/round-black.webp', w: 900, h: 600, cat: ['classic'], name: 'Round', color: 'Black fade', note: 'A soft round acetate frame for every day', alt: 'Round black acetate glasses on a white table' },
    { id: 'browline-tortoise', img: 'img/browline-tortoise.webp', w: 900, h: 600, cat: ['classic'], name: 'Browline', color: 'Tortoise and gold', note: 'Heavy top, thin metal rim below', alt: 'Tortoiseshell browline glasses resting on a white book' },
    { id: 'clear-crystal', img: 'img/clear-crystal.webp', w: 900, h: 1125, cat: ['classic'], name: 'Clear', color: 'Crystal', note: 'See-through frame that goes with anything', alt: 'Clear crystal glasses frame on a white surface' },
    { id: 'round-navy', img: 'img/round-navy.webp', w: 900, h: 705, cat: ['classic'], name: 'Panto', color: 'Black', note: 'Slightly rounded, light to wear', alt: 'Black panto glasses on a blue background' },
    { id: 'aviator-rosegold', img: 'img/aviator-rosegold.webp', w: 900, h: 1125, cat: ['classic'], name: 'Aviator', color: 'Rose gold, lilac lens', note: 'Thin metal frame with a tinted lens', alt: 'Rose gold aviator glasses with lilac lenses on a white surface' },
    { id: 'square-tortoise', img: 'img/square-tortoise.webp', w: 900, h: 900, cat: ['bold'], name: 'Square', color: 'Black to tortoise', note: 'Thick, statement acetate', alt: 'Thick square glasses fading from black to tortoise, in window light' },
    { id: 'cateye-red', img: 'img/cateye-red.webp', w: 900, h: 900, cat: ['bold', 'colorful'], name: 'Cat-eye', color: 'Red', note: 'Lifted outer corners', alt: 'Red cat-eye glasses on a white block beside flowers' },
    { id: 'octagon-black', img: 'img/octagon-black.webp', w: 900, h: 900, cat: ['bold'], name: 'Octagon', color: 'Black and gold', note: 'Eight-sided thin frame', alt: 'Black octagon glasses with gold temples on a grey surface' },
    { id: 'geometric-colors', img: 'img/geometric-colors.webp', w: 900, h: 900, cat: ['bold', 'colorful'], name: 'Geometric', color: 'Wine, lilac, peach', note: 'Six-sided frames in bright colors', alt: 'Three geometric glasses frames in wine, lilac and peach on stone shapes' },
    { id: 'colorful-light', img: 'img/colorful-light.webp', w: 900, h: 601, cat: ['colorful'], name: 'Light colors', color: 'Mixed', note: 'Thin, light frames in soft colors', alt: 'Several glasses in soft colors spread on a white table' },
    { id: 'clipon-cateye', img: 'img/clipon-cateye.webp', w: 900, h: 1125, cat: ['clip'], name: 'Cat-eye clip-on', color: 'Black, grey sun lens', note: 'A sun lens clips on top of your glasses', alt: 'Black cat-eye glasses with a grey clip-on sun lens' },
    { id: 'clipon-magnetic-set', img: 'img/clipon-magnetic-set.webp', w: 900, h: 508, cat: ['clip'], name: 'Magnetic clip-on set', color: '5 sun lenses', note: 'One frame, five magnetic sun lenses', alt: 'A glasses frame with five magnetic clip-on sun lenses in different colors' }
  ];
  var LABELS = { classic: 'Classic', bold: 'Bold', colorful: 'Colorful', clip: 'Clip-on' };

  // A photo card image (lazy).
  function frameImg(f, eager) {
    return '<img src="' + f.img + '" alt="' + f.alt + '" width="' + f.w + '" height="' + f.h + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }

  var tortAdded = false;
  function addDefs() {
    if (tortAdded) return;
    tortAdded = true;
    var holder = document.createElement('div');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.innerHTML = '<svg xmlns="' + NS + '" width="0" height="0"><defs>' +
      '<pattern id="irida-tort" width="26" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">' +
      '<rect width="26" height="22" fill="#5a2f15"/>' +
      '<ellipse cx="6" cy="6" rx="6" ry="3.5" fill="#9a5a28" opacity=".85"/><ellipse cx="19" cy="15" rx="5" ry="3" fill="#b8742f" opacity=".7"/>' +
      '<ellipse cx="16" cy="4" rx="3" ry="2" fill="#2e170a"/><ellipse cx="5" cy="17" rx="3.5" ry="2" fill="#3a1d0d"/></pattern>' +
      '<linearGradient id="irida-lens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#dfe8ec" stop-opacity=".55"/></linearGradient>' +
      '<linearGradient id="irida-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2b2b" stop-opacity=".92"/><stop offset="1" stop-color="#4a5d5a" stop-opacity=".8"/></linearGradient>' +
      '</defs></svg>';
    document.body.appendChild(holder);
  }

  function mirror(markup) {
    return '<g transform="translate(400 0) scale(-1 1)">' + markup + '</g>';
  }

  // Returns the inner markup of a frame drawing (400 x 160 box).
  function frameMarkup(f) {
    var c = COLORS[f.color];
    var lens = SHAPES[f.shape];
    var w = f.weight;
    var both = function (inner) { return inner + mirror(inner); };
    var lenses = both('<g fill="' + (f.lensFill || 'url(#irida-lens)') + '" stroke="' + c.stroke + '" stroke-width="' + w + '" stroke-linejoin="round">' + lens + '</g>');
    var shine = both('<path d="M74 58 Q92 44 118 42" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>');
    var bridge = '<path d="M172 70 Q200 52 228 70" fill="none" stroke="' + c.stroke + '" stroke-width="' + Math.max(w - 2, 4) + '" stroke-linecap="round"/>';
    var temples = both('<path d="M38 62 L10 56" stroke="' + c.stroke + '" stroke-width="' + Math.max(w - 3, 3) + '" stroke-linecap="round"/>');
    var extra = '';
    if (f.brow) {
      extra += both('<path d="M44 52 Q48 30 82 30 H140 Q174 30 178 52" fill="none" stroke="#1d1d1b" stroke-width="16" stroke-linecap="round"/>');
    }
    if (f.clip) {
      extra += '<g transform="translate(0 -8)">' + both('<g fill="url(#irida-sun)" stroke="#1d1d1b" stroke-width="3" opacity=".9" transform="translate(110 80) scale(.96) translate(-110 -80)">' + lens + '</g>') +
        '<path d="M176 62 Q200 52 224 62" fill="none" stroke="#1d1d1b" stroke-width="4"/></g>';
    }
    var inner = temples + lenses + shine + bridge + extra;
    if (f.small) inner = '<g transform="translate(200 80) scale(.82) translate(-200 -80)">' + inner + '</g>';
    return inner;
  }

  function frameSVG(f, label) {
    addDefs();
    return '<svg viewBox="0 0 400 160" xmlns="' + NS + '" role="img" aria-label="' + (label || (COLORS[f.color].label + ' ' + f.name.toLowerCase() + ' frame, illustration')) + '">' + frameMarkup(f) + '</svg>';
  }

  // Sticky "Book now" on phones: appears after the first screen, hides while the form is on screen.
  document.addEventListener('DOMContentLoaded', function () {
    var sticky = document.querySelector('.sticky-book');
    if (!sticky) return;
    var formOnScreen = false;
    var update = function () { sticky.classList.toggle('hide', window.scrollY < 400 || formOnScreen); };
    var bookSec = document.getElementById('book');
    if (bookSec && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { formOnScreen = entries[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(bookSec);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  });

  window.IRIDA = { FRAMES: FRAMES, LABELS: LABELS, frameImg: frameImg, COLORS: COLORS, SHAPES: SHAPES, frameSVG: frameSVG, frameMarkup: frameMarkup, addDefs: addDefs };
})();
