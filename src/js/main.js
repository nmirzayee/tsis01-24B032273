/* Mobile menu and scroll reveal. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ----- Mobile menu ----- */
  var toggle = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById('site-nav');

  function menuLabel(open) {
    var key = open ? 'a11y.closeMenu' : 'a11y.openMenu';
    var text = window.i18n ? window.i18n.t(key) : null;
    return text || (open ? 'Close menu' : 'Open menu');
  }

  function setOpen(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', menuLabel(open));
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    document.addEventListener('languagechange', function () {
      setOpen(toggle.getAttribute('aria-expanded') === 'true');
    });
  }

  /* ----- Reveal on scroll ----- */
  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }
})();
