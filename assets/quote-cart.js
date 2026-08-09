/* RK Tablecloths — shared "quick quote" cart.
   Interactive prototype only: persists to localStorage, no backend/payment. */
(function () {
  var KEY = 'rk-quote-cart';
  var SWATCH_ICONS = {
    tablecloth: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><path d="M6 14h36v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-4Z"/><path d="M10 22v14a2 2 0 0 0 2 2h4M38 22v14a2 2 0 0 1-2 2h-4"/><path d="M18 38h12" stroke-dasharray="2 4"/></svg>',
    runner: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><rect x="6" y="18" width="36" height="12" rx="2"/><path d="M6 24h36" stroke-dasharray="1 5"/></svg>',
    napkin: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><path d="M10 10h28v22l-14 6-14-6V10Z"/><path d="M10 10 24 24 38 10"/></svg>',
    casual: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><circle cx="24" cy="24" r="15"/><path d="M24 9v6M24 33v6M9 24h6M33 24h6" stroke-dasharray="1 4"/></svg>'
  };

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    renderBadge();
  }
  function count(items) {
    return (items || read()).reduce(function (n, it) { return n + it.qty; }, 0);
  }
  function add(item) {
    var items = read();
    var existing = items.find(function (it) { return it.id === item.id; });
    if (existing) { existing.qty += (item.qty || 1); }
    else { items.push(Object.assign({ qty: 1 }, item)); }
    write(items);
    return items;
  }
  function updateQty(id, qty) {
    var items = read();
    var it = items.find(function (i) { return i.id === id; });
    if (!it) return items;
    it.qty = Math.max(1, qty);
    write(items);
    return items;
  }
  function remove(id) {
    var items = read().filter(function (i) { return i.id !== id; });
    write(items);
    return items;
  }
  function clear() { write([]); }

  function renderBadge() {
    var n = count();
    document.querySelectorAll('.cart-badge').forEach(function (b) {
      b.textContent = n;
      b.classList.toggle('show', n > 0);
    });
  }

  function icon(swatch) { return SWATCH_ICONS[swatch] || SWATCH_ICONS.tablecloth; }

  function lineHTML(it) {
    return (
      '<div class="quote-line" data-line="' + it.id + '">' +
        '<div class="ph ph--' + it.tone + ' ph--sm"><span class="ph-icon">' + icon(it.swatch) + '</span></div>' +
        '<div class="quote-line-body">' +
          '<div class="name">' + it.name + '</div>' +
          '<div class="meta">' + it.category + (it.price ? ' &middot; ' + it.price : '') + '</div>' +
          '<div class="quote-line-foot">' +
            '<div class="qty-stepper" data-qty-for="' + it.id + '">' +
              '<button type="button" class="js-qty-down" aria-label="Decrease quantity">&minus;</button>' +
              '<span>' + it.qty + '</span>' +
              '<button type="button" class="js-qty-up" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<button type="button" class="remove-line js-remove" data-id="' + it.id + '">Remove</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderDrawer() {
    var body = document.getElementById('quote-drawer-body');
    if (!body) return;
    var items = read();
    if (!items.length) {
      body.innerHTML = '<div class="empty-cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 4h2l1.6 10.6a2 2 0 0 0 2 1.7h8.2a2 2 0 0 0 2-1.6L21 8H7"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><p>Your quote list is empty.<br>Browse the collections and add a few patterns.</p></div>';
      return;
    }
    body.innerHTML = items.map(lineHTML).join('');
  }

  function openDrawer() {
    document.getElementById('quote-overlay').classList.add('open');
    document.getElementById('quote-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
    renderDrawer();
  }
  function closeDrawer() {
    document.getElementById('quote-overlay').classList.remove('open');
    document.getElementById('quote-drawer').classList.remove('open');
    document.body.style.overflow = '';
  }

  function toast(msg) {
    var t = document.getElementById('rk-toast');
    if (!t) return;
    t.querySelector('span').textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function mountChrome() {
    if (document.getElementById('quote-drawer')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="drawer-overlay" id="quote-overlay"></div>' +
      '<aside class="quote-drawer" id="quote-drawer" role="dialog" aria-label="Your quote list">' +
        '<div class="quote-drawer-head">' +
          '<h3 style="margin:0;font-size:20px;">Your Quote List</h3>' +
          '<button type="button" class="btn-icon" id="quote-close" aria-label="Close quote list">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="quote-drawer-body" id="quote-drawer-body"></div>' +
        '<div class="quote-drawer-foot">' +
          '<a class="btn btn-primary" href="quote-review.html">Review Full Quote</a>' +
          '<a class="btn btn-ghost" href="how-to-order.html">See the full ordering process</a>' +
        '</div>' +
      '</aside>' +
      '<div class="toast" id="rk-toast"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 13l4 4L19 7"/></svg><span></span></div>';
    document.body.appendChild(wrap);
    document.getElementById('quote-overlay').addEventListener('click', closeDrawer);
    document.getElementById('quote-close').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

    document.getElementById('quote-drawer-body').addEventListener('click', function (e) {
      var upBtn = e.target.closest('.js-qty-up');
      var downBtn = e.target.closest('.js-qty-down');
      var rmBtn = e.target.closest('.js-remove');
      if (upBtn) {
        var line = upBtn.closest('.quote-line');
        var id = line.dataset.line;
        var current = read().find(function (i) { return i.id === id; });
        updateQty(id, (current ? current.qty : 1) + 1);
        renderDrawer();
      } else if (downBtn) {
        var line2 = downBtn.closest('.quote-line');
        var id2 = line2.dataset.line;
        var current2 = read().find(function (i) { return i.id === id2; });
        if (current2 && current2.qty <= 1) { remove(id2); }
        else { updateQty(id2, (current2 ? current2.qty : 1) - 1); }
        renderDrawer();
      } else if (rmBtn) {
        remove(rmBtn.dataset.id);
        renderDrawer();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    mountChrome();
    renderBadge();

    document.querySelectorAll('.js-cart-toggle').forEach(function (btn) {
      btn.addEventListener('click', openDrawer);
    });

    document.querySelectorAll('.js-add-to-quote').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var d = btn.dataset;
        add({
          id: d.id, name: d.name, category: d.category,
          swatch: d.swatch || 'tablecloth', tone: d.tone || 'a',
          price: d.price || '', qty: 1
        });
        toast('Added "' + d.name + '" to your quote list');
      });
    });
  });

  window.RKCart = { read: read, add: add, updateQty: updateQty, remove: remove, clear: clear, count: count, icon: icon, toast: toast };
})();
