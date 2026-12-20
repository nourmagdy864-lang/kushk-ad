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
    if (buy) buy.setAttribute('data-price', s.p);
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

/* ---------- cart ---------- */
(function () {
  var WA = '201211685849';
  var KEY = 'kushk_cart_v1';
  var drawer = document.getElementById('cart');
  if (!drawer) return;
  var backdrop = document.getElementById('cartBackdrop');
  var linesEl = document.getElementById('cartLines');
  var totalEl = document.getElementById('cartTotal');
  var sendEl = document.getElementById('cartSend');
  var toastEl = document.getElementById('cartToast');
  var clearEl = document.getElementById('cartClear');
  var closeEl = document.getElementById('cartClose');
  var counts = [].slice.call(document.querySelectorAll('[data-cart-count]'));
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function totals() {
    var q = 0, sum = 0;
    cart.forEach(function (l) { q += l.qty; sum += l.qty * l.price; });
    return { qty: q, sum: sum };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }

  function waMessage() {
    var out = ['أهلاً الكشك 👋', 'عايز أطلب:'];
    cart.forEach(function (l) {
      var line = '• ' + l.name + (l.size ? ' — ' + l.size : '') + ' ×' + l.qty + ' — ' + l.price + ' ج.م';
      if (l.qty > 1) line += ' = ' + (l.price * l.qty) + ' ج.م';
      out.push(line);
    });
    out.push('الإجمالي: ' + totals().sum + ' ج.م');
    out.push('(من الموقع)');
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(out.join('\n'));
  }

  function render() {
    var t = totals();
    counts.forEach(function (c) { c.textContent = t.qty; c.hidden = t.qty === 0; });
    if (!cart.length) {
      linesEl.innerHTML = '<p class="cart-empty">السلة فاضية — اختار من المنيو ودوس على +</p>';
    } else {
      linesEl.innerHTML = cart.map(function (l, i) {
        return '<div class="cart-line">' +
          '<div class="cart-line-main">' +
            '<p class="cart-line-name">' + esc(l.name) + '</p>' +
            (l.size ? '<p class="cart-line-size">' + esc(l.size) + '</p>' : '') +
            '<div class="cart-qty">' +
              '<button type="button" data-qty="-1" data-i="' + i + '" aria-label="قلل الكمية">−</button>' +
              '<span>' + l.qty + '</span>' +
              '<button type="button" data-qty="1" data-i="' + i + '" aria-label="زود الكمية">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="cart-line-right">' +
            '<span class="cart-line-price">' + (l.price * l.qty) + ' ج.م</span>' +
            (l.qty > 1 ? '<span class="cart-line-unit">' + l.price + ' ج.م للواحد</span>' : '') +
            '<button type="button" class="cart-remove" data-rm="' + i + '">شيل</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    totalEl.textContent = t.sum + ' ج.م';
    sendEl.setAttribute('href', waMessage());
    sendEl.classList.toggle('is-empty', !cart.length);
    if (clearEl) clearEl.hidden = !cart.length;
  }

  function harden() {
    /* inline fallbacks: the drawer must be a full-screen overlay even if a
       stale cached stylesheet never applied the .cart rules */
    var wide = !!(window.matchMedia && window.matchMedia('(min-width:1001px)').matches);
    drawer.style.position = 'fixed';
    drawer.style.top = '0';
    drawer.style.bottom = '0';
    drawer.style.left = '0';
    drawer.style.right = wide ? '' : '0';
    drawer.style.width = wide ? '' : '100%';
    drawer.style.height = wide ? '' : '100%';
    drawer.style.zIndex = '95';
    drawer.style.display = 'flex';
    drawer.style.flexDirection = 'column';
    drawer.style.background = '#0E0B0A';
    if (backdrop) {
      backdrop.style.position = 'fixed';
      backdrop.style.top = '0';
      backdrop.style.right = '0';
      backdrop.style.bottom = '0';
      backdrop.style.left = '0';
      backdrop.style.zIndex = '90';
      backdrop.style.background = 'rgba(4,3,3,.66)';
    }
  }
  function open() {
    harden();
    drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.documentElement.classList.add('cart-open');
    drawer.removeAttribute('aria-hidden');
    drawer.setAttribute('aria-hidden', 'false');
    if (closeEl) closeEl.focus();
  }
  function close() {
    drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.documentElement.classList.remove('cart-open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(function () {
      if (!drawer.classList.contains('open')) { drawer.style.display = ''; drawer.style.visibility = ''; drawer.style.opacity = ''; }
    }, 340);
  }

  var toastT = null;
  function toast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('show');
    if (toastT) clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  function add(name, size, price) {
    var k = name + '|' + (size || '');
    var found = null;
    cart.forEach(function (l) { if (l.name + '|' + (l.size || '') === k) found = l; });
    if (found) found.qty += 1;
    else cart.push({ name: name, size: size || '', price: price, qty: 1 });
    save(); render();
    counts.forEach(function (c) {
      var btn = c.closest('.cart-btn');
      if (btn) { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); }
    });
    toast('تمت إضافة ' + name + (size ? ' — ' + size : '') + ' للسلة');
  }

  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      e.preventDefault();
      var name = addBtn.getAttribute('data-name') || '';
      var price = parseInt(addBtn.getAttribute('data-price'), 10) || 0;
      var size = '';
      var row = addBtn.closest('.item');
      if (row) {
        var sizes = [];
        try { sizes = JSON.parse(row.getAttribute('data-sizes') || '[]'); } catch (err) {}
        var on = row.querySelector('.size.on');
        var idx = on ? parseInt(on.getAttribute('data-i'), 10) : -1;
        if (sizes[idx]) { size = sizes[idx].l; price = sizes[idx].p; }
      }
      add(name, size, price);
      return;
    }
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); open(); return; }
    var q = e.target.closest('[data-qty]');
    if (q) {
      var i = parseInt(q.getAttribute('data-i'), 10);
      var line = cart[i];
      if (!line) return;
      line.qty += parseInt(q.getAttribute('data-qty'), 10);
      if (line.qty < 1) cart.splice(i, 1);
      save(); render();
      return;
    }
    var rm = e.target.closest('[data-rm]');
    if (rm) { cart.splice(parseInt(rm.getAttribute('data-rm'), 10), 1); save(); render(); return; }
    if (e.target === backdrop || e.target.closest('#cartClose')) { close(); return; }
    if (e.target.closest('#cartClear')) { cart = []; save(); render(); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) close();
  });

  /* direct bindings so a tap always opens the cart, whatever happens to the
     document-level delegate */
  [].slice.call(document.querySelectorAll('[data-open-cart]')).forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.preventDefault(); open(); });
    btn.addEventListener('touchend', function (e) { e.preventDefault(); open(); });
  });
  if (closeEl) closeEl.addEventListener('click', function (e) { e.preventDefault(); close(); });
  if (backdrop) backdrop.addEventListener('click', function (e) { e.preventDefault(); close(); });
  if (clearEl) clearEl.addEventListener('click', function (e) { e.preventDefault(); cart = []; save(); render(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) close();
  });

  render();
  drawer.setAttribute('aria-hidden', 'true');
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
