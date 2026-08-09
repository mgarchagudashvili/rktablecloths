/* RK Tablecloths — shared site behavior: nav, reveal-on-scroll, accordions, filters. */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // Mobile nav
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
      });
    }

    // Reveal on scroll
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }

    // Accordions
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      var panel = item.querySelector('.accordion-panel');
      if (!trigger || !panel) return;
      trigger.addEventListener('click', function () {
        var open = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.style.maxHeight = open ? panel.scrollHeight + 'px' : null;
      });
    });

    // Filter chip groups: [data-filter-group] wraps .chip[data-filter], targets [data-filter-target] items via data-category
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var targetSelector = group.dataset.filterGroup;
      var items = document.querySelectorAll(targetSelector);
      group.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          group.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
          chip.setAttribute('aria-pressed', 'true');
          var val = chip.dataset.filter;
          items.forEach(function (it) {
            var show = val === 'all' || it.dataset.category === val;
            it.style.display = show ? '' : 'none';
          });
        });
      });
    });

    // Simple auto-rotating testimonial/lookbook carousels: [data-carousel]
    document.querySelectorAll('[data-carousel]').forEach(function (car) {
      var track = car.querySelector('.carousel-track');
      var dots = car.querySelectorAll('.carousel-dot');
      if (!track || !dots.length) return;
      var index = 0;
      function go(i) {
        index = (i + dots.length) % dots.length;
        track.style.transform = 'translateX(-' + (index * 100) + '%)';
        dots.forEach(function (d, di) { d.setAttribute('aria-current', di === index ? 'true' : 'false'); });
      }
      dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
      car.querySelectorAll('.carousel-prev').forEach(function (b) { b.addEventListener('click', function () { go(index - 1); }); });
      car.querySelectorAll('.carousel-next').forEach(function (b) { b.addEventListener('click', function () { go(index + 1); }); });
    });

    // Lightbox for lookbook: [data-lightbox-trigger] opens #lightbox with matching content
    var lightbox = document.getElementById('lightbox');
    if (lightbox) {
      document.querySelectorAll('[data-lightbox-trigger]').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var placeholder = lightbox.querySelector('[data-lightbox-placeholder]');
          var photo = lightbox.querySelector('[data-lightbox-photo]');
          if (trigger.dataset.photo) {
            photo.src = trigger.dataset.photo;
            photo.alt = trigger.dataset.alt || '';
            photo.hidden = false;
            placeholder.hidden = true;
          } else {
            placeholder.className = 'ph lightbox-tone ph--' + trigger.dataset.tone;
            placeholder.hidden = false;
            photo.hidden = true;
          }
          lightbox.querySelector('.lightbox-title').textContent = trigger.dataset.title || '';
          lightbox.querySelector('.lightbox-desc').textContent = trigger.dataset.desc || '';
          lightbox.classList.add('open');
          document.body.style.overflow = 'hidden';
        });
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.closest('.lightbox-close')) {
          lightbox.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
      });
    }

    // Product swatches: click swaps the card's photo, variant label, and quote item name
    document.querySelectorAll('[data-swatch-group]').forEach(function (group) {
      var card = group.closest('.card');
      if (!card) return;
      var img = card.querySelector('[data-swatch-target] img');
      var label = card.querySelector('[data-variant-label]');
      var addBtn = card.querySelector('.js-add-to-quote');
      group.querySelectorAll('.swatch-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          group.querySelectorAll('.swatch-btn').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
          btn.setAttribute('aria-pressed', 'true');
          if (img && btn.dataset.img) { img.src = btn.dataset.img; img.alt = btn.dataset.alt || img.alt; }
          if (label && btn.dataset.variant) label.textContent = btn.dataset.variant;
          if (addBtn && btn.dataset.variant) {
            addBtn.dataset.name = (addBtn.dataset.baseName || addBtn.dataset.name) + ' — ' + btn.dataset.variant;
            addBtn.dataset.id = (addBtn.dataset.baseId || addBtn.dataset.id) + '-' + btn.dataset.variantId;
          }
        });
      });
    });

    // Contact / quote forms: intercept submit, show inline confirmation (no backend wired yet)
    document.querySelectorAll('form[data-mock-submit]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var confirmEl = document.querySelector(form.dataset.mockSubmit);
        form.hidden = true;
        if (confirmEl) confirmEl.hidden = false;
        if (form.dataset.clearCart === 'true' && window.RKCart) window.RKCart.clear();
      });
    });
  });
})();
