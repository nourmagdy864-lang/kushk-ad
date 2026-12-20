(function () {
  var WA = '201211685849';
  var BRAND = 'الكشك';

  function waLink(dish, size, price) {
    var lines = price
      ? ['أهلاً ' + BRAND + ' 👋', 'عايز أطلب:', '• ' + dish + (size ? ' — ' + size : '') + ' — ' + price + ' ج.م', '(من الموقع)']
      : ['أهلاً ' + BRAND + ' 👋', 'عايز أطلب من المنيو'];
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
  }
  window.waLink = waLink;

  /* header state */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* reveal on scroll */
  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 6, 5) * 45) + 'ms';
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* size selector + order links */
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.size');
    if (!chip) return;
    var item = chip.closest('.item');
    var sizes = JSON.parse(item.getAttribute('data-sizes') || '[]');
    var idx = parseInt(chip.getAttribute('data-i'), 10);
    item.querySelectorAll('.size').forEach(function (s) { s.classList.remove('on'); s.setAttribute('aria-pressed', 'false'); });
    chip.classList.add('on');
    chip.setAttribute('aria-pressed', 'true');
    var s = sizes[idx];
    if (!s) return;
    var priceEl = item.querySelector('.item-buy .price');
    if (priceEl) priceEl.innerHTML = s.p + ' <small>ج.م</small>';
    var buy = item.querySelector('.item-buy .add');
    if (buy) buy.setAttribute('href', waLink(item.getAttribute('data-item'), s.l, s.p));
  });

  /* category chips: active state while scrolling the menu */
  var chips = document.querySelectorAll('.cat');
  var groups = document.querySelectorAll('.menu-group');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
    });
  });
  if ('IntersectionObserver' in window && groups.length) {
    var gio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        chips.forEach(function (c) {
          c.classList.toggle('active', c.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    groups.forEach(function (g) { gio.observe(g); });
  }


})();

/* ---------- motion: progress bar, hero parallax, category drift ---------- */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.getElementById('progress');
  var hero = document.querySelector('.hero-media');
  var ticking = false;
  function frame() {
    var y = window.scrollY || window.pageYOffset || 0;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    if (hero && !reduce) hero.style.transform = 'translate3d(0,' + (Math.min(y, 760) * 0.06).toFixed(1) + 'px,0)';
    ticking = false;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  var cats = document.querySelector('.cats');
  if (cats && !reduce) {
    var paused = false, last = 0, dir = -1, stall = 0, resumeT = null;
    function pause() { paused = true; if (resumeT) clearTimeout(resumeT); }
    function resume() { if (resumeT) clearTimeout(resumeT); resumeT = setTimeout(function () { paused = false; }, 2600); }
    cats.addEventListener('pointerenter', pause);
    cats.addEventListener('pointerleave', resume);
    cats.addEventListener('touchstart', pause, { passive: true });
    cats.addEventListener('touchend', resume);
    cats.addEventListener('focusin', pause);
    cats.addEventListener('focusout', resume);
    function tick(t) {
      var max = cats.scrollWidth - cats.clientWidth;
      if (!paused && last && max > 8) {
        var dt = Math.min(64, t - last);
        var before = cats.scrollLeft;
        cats.scrollBy(dir * dt * 0.016, 0);
        if (Math.abs(cats.scrollLeft - before) < 0.01) { stall++; if (stall > 2) { dir = -dir; stall = 0; } } else { stall = 0; }
      }
      last = t;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
