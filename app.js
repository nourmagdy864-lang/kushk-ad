(function () {
  var WA = '201096543496';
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
