// Irida Optical sample v2: hero, featured frames, chatbot preview, booking form, sticky Book now.
// Nothing is sent anywhere.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var F = window.IRIDA;

  /* ---------- Hero: blurry word, sharp inside the lenses ---------- */
  var art = document.getElementById('hero-art');
  if (art && F) {
    F.addDefs();
    var hero = { shape: 'round', color: 'tortoise', weight: 9, lensFill: 'rgba(255,255,255,.18)' };
    var word = '<text x="600" y="352" text-anchor="middle" font-family="Palatino Linotype, Book Antiqua, Palatino, Georgia, serif" font-size="290" letter-spacing="54">IRIDA</text>';
    art.innerHTML =
      '<svg viewBox="0 0 1200 460" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><filter id="hero-blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter>' +
      // A clipPath may hold shapes only (no <g>), so the transform goes on the clipPath itself.
      '<clipPath id="hero-clip"><circle cx="110" cy="80" r="56"/><circle cx="290" cy="80" r="56"/></clipPath></defs>' +
      '<g fill="#1e2924" opacity=".22" filter="url(#hero-blur)">' + word + '</g>' +
      '<g fill="#1e2924" clip-path="url(#hero-clip)">' + word + '</g>' +
      '<g id="hero-glasses">' + F.frameMarkup(hero) + '</g>' +
      '</svg>';
    var g1 = document.getElementById('hero-glasses');
    var g2 = document.getElementById('hero-clip');
    var place = function (dx) {
      var t = 'translate(' + (80 + dx) + ' 20) scale(2.6)';
      g1.setAttribute('transform', t);
      g2.setAttribute('transform', t);
    };
    var current = 0;
    if (reduce) {
      place(0);
    } else {
      // One entrance: the glasses slide in and bring the word into focus.
      var start = null, from = 340;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1600, 1);
        var e = 1 - Math.pow(1 - p, 3);
        current = from * (1 - e);
        place(current);
        if (p < 1) requestAnimationFrame(step);
      };
      place(from);
      requestAnimationFrame(step);
      // On a laptop, the glasses follow the mouse a little.
      if (window.matchMedia('(hover: hover)').matches) {
        var target = 0, raf = null;
        art.parentElement.addEventListener('pointermove', function (ev) {
          var r = art.getBoundingClientRect();
          target = ((ev.clientX - r.left) / r.width - 0.5) * 220;
          if (!raf) raf = requestAnimationFrame(function ease() {
            current += (target - current) * 0.12;
            place(current);
            raf = Math.abs(target - current) > 0.5 ? requestAnimationFrame(ease) : null;
          });
        });
      }
    }
  }

  /* ---------- Featured frames on the home page ---------- */
  var featured = document.getElementById('featured');
  if (featured && F) {
    ['round-black', 'cateye-red', 'aviator-rosegold', 'clipon-magnetic-set'].forEach(function (id) {
      var f = F.FRAMES.filter(function (x) { return x.id === id; })[0];
      var a = document.createElement('a');
      a.className = 'f-card';
      a.href = 'gallery.html#' + f.id;
      a.innerHTML = '<span class="ph">' + F.frameImg(f) + '</span><b>' + f.name + '</b><small>' + f.color + '</small>';
      featured.appendChild(a);
    });
  }

  /* ---------- Chatbot preview ---------- */
  var log = document.getElementById('chat-log');
  var quick = document.getElementById('chat-quick');
  if (log && quick) {
    var booking = {};
    var say = function (html, who) {
      var m = document.createElement('div');
      m.className = 'msg ' + (who || 'bot');
      m.innerHTML = html;
      log.appendChild(m);
      log.scrollTop = log.scrollHeight;
    };
    var buttons = function (list) {
      quick.innerHTML = '';
      list.forEach(function (b) {
        var el = document.createElement('button');
        el.type = 'button';
        el.textContent = b[0];
        el.addEventListener('click', function () {
          say(b[0], 'me');
          quick.innerHTML = '';
          setTimeout(b[1], reduce ? 0 : 400);
        });
        quick.appendChild(el);
      });
    };
    var mainButtons = function () {
      return [['Presyo', price], ['Branches at oras', branches], ['Mag-book ng eye exam', bookStart], ['Kausapin ang staff', staff]];
    };
    var menu = function () { say('Ano pa ang maitutulong ko?'); buttons(mainButtons()); };
    var back = ['Bumalik sa menu', menu];
    function price() {
      say('Ang salamin ay nagsisimula sa <b>₱899</b>. <mark>[ano ang kasama sa ₱899]</mark>');
      say('Dito sa Messenger namin ipapakita ang catalog at presyo ng lenses. <mark>[catalog]</mark>');
      buttons([['Mag-book ng eye exam', bookStart], back]);
    }
    function branches() {
      say('<b>Mandaluyong:</b> 73-E Shaw Blvd, tapat ng JRU<br><b>Marikina:</b> 38 Bayan-Bayanan Ave, tapat ng St. Vincent Hospital');
      say('Bukas: Lun–Biy 10:30 AM–5 PM, Sab–Lin 10:30 AM–6 PM <mark>[kumpirmahin]</mark>');
      buttons([['Mag-book ng eye exam', bookStart], back]);
    }
    function staff() {
      say('Sige! Ipapasa kita sa staff namin. Sasagot sila sa lalong madaling panahon. <mark>[oras ng staff]</mark>');
      buttons([back]);
    }
    function bookStart() {
      booking = {};
      say('Bago tayo magsimula: gagamitin ng Irida Optical ang pangalan at mobile number mo para lang ayusin ang eye-check booking mo. Itatago ito nang hanggang 6 na buwan at hindi ibebenta.');
      buttons([['Agree', bookBranch], ['Hindi muna', menu]]);
    }
    function bookBranch() {
      say('Saang branch?');
      buttons([
        ['Mandaluyong', function () { booking.branch = 'Mandaluyong'; bookDay(); }],
        ['Marikina', function () { booking.branch = 'Marikina'; bookDay(); }]
      ]);
    }
    function bookDay() {
      say('Anong araw?');
      buttons([
        ['Ngayon', function () { booking.day = 'Ngayon'; bookTime(); }],
        ['Bukas', function () { booking.day = 'Bukas'; bookTime(); }],
        ['Ibang araw', function () { booking.day = 'Ibang araw'; bookTime(); }]
      ]);
    }
    function bookTime() {
      say('Anong oras?');
      buttons([
        ['Umaga', function () { booking.time = 'Umaga'; bookDone(); }],
        ['Hapon', function () { booking.time = 'Hapon'; bookDone(); }]
      ]);
    }
    function bookDone() {
      say('Sa totoong bot, dito hihingin ang pangalan at mobile number mo.');
      say('Salamat! Nakatala ang request mo: <b>' + booking.branch + ', ' + booking.day + ', ' + booking.time + '</b>. Tatawag o magte-text ang staff para i-confirm.');
      say('<i>Preview lang: walang ipinadala.</i>');
      buttons([back]);
    }
    say('Hi! Ako ang automated assistant ng Irida Optical. Ano ang maitutulong ko?');
    buttons(mainButtons());
  }

  /* ---------- Booking form (demo only, nothing leaves the page) ---------- */
  var form = document.getElementById('book-form');
  if (form) {
    var err = document.getElementById('form-error');
    var done = document.getElementById('form-done');
    var d = new Date();
    document.getElementById('f-date').min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      done.hidden = true;
      var labels = { 'f-name': 'name', 'f-mobile': 'mobile number', 'f-branch': 'branch', 'f-date': 'date', 'f-time': 'time' };
      var missing = [];
      Object.keys(labels).forEach(function (id) {
        var el = document.getElementById(id);
        var bad = !el.value.trim();
        el.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad) missing.push(labels[id]);
      });
      var mobile = document.getElementById('f-mobile').value.replace(/\D/g, '');
      if (mobile && !/^(09\d{9}|639\d{9})$/.test(mobile)) {
        missing.push('a valid mobile number (09XX XXX XXXX)');
        document.getElementById('f-mobile').setAttribute('aria-invalid', 'true');
      }
      if (!document.getElementById('f-consent').checked) missing.push('your consent (tick the box)');
      if (missing.length) {
        err.textContent = 'Please add: ' + missing.join(', ') + '.';
        err.hidden = false;
        return;
      }
      err.hidden = true;
      done.textContent = 'Sample lang: on the real site, this request goes to Irida Optical\'s Google Sheet and the staff get an alert. Nothing was sent.';
      done.hidden = false;
      form.reset();
    });
  }

})();
