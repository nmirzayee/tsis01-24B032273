/* Language switching for kk / ru / en.
   Reads window.portfolioTranslations (text per language) and window.portfolioContent
   (values for {{placeholders}}) from translations.js.
   data-i18n="a.b.c"            -> element text (or attribute named in data-i18n-attr)
   data-i18n-aria-label="a.b"   -> aria-label */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'lang';
  var currentLang = DEFAULT_LANG;

  function lookup(dict, path) {
    return path.split('.').reduce(function (obj, part) {
      return obj && obj[part] !== undefined ? obj[part] : undefined;
    }, dict);
  }

  function fill(text) {
    var content = window.portfolioContent || {};
    return String(text).replace(/\{\{(\w+)\}\}/g, function (match, name) {
      return content[name] !== undefined ? content[name] : '';
    });
  }

  function t(key, lang) {
    var dict = (window.portfolioTranslations || {})[lang || currentLang];
    var value = dict ? lookup(dict, key) : undefined;
    return typeof value === 'string' ? fill(value) : undefined;
  }

  function readSaved() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(v) !== -1 ? v : null;
    } catch (e) {
      return null; /* storage blocked: use default */
    }
  }

  function save(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (value === undefined) return;
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) el.setAttribute(attr, value);
      else el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n-aria-label'));
      if (value !== undefined) el.setAttribute('aria-label', value);
    });
    var title = t('meta.title');
    if (title) document.title = title;
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    if (!window.portfolioTranslations || !window.portfolioTranslations[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    apply();
    document.querySelectorAll('[data-language]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-language') === lang ? 'true' : 'false');
    });
    save(lang);
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } }));
  }

  window.i18n = { setLang: setLang, t: t, current: function () { return currentLang; } };

  document.querySelectorAll('[data-language]').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.getAttribute('data-language')); });
  });
  setLang(readSaved() || DEFAULT_LANG);
})();
