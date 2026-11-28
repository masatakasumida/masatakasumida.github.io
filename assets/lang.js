// 言語の切り替え。
// <html data-langs="ja en ..."> にそのページの言語を書き、window.I18N = { ja: {...}, en: {...} } に文言を入れる。
// data-i18n="key" の中身、data-i18n-alt="key" の alt、data-src="…{lang}…" の画像を差し替える。
// 最初の言語は ?lang=、前に選んだ言語、ブラウザの言語の順で決め、どれも合わなければ英語にする。
(function () {
  var LABELS = { ja: '日本語', en: 'English', zh: '简体中文', th: 'ไทย', vi: 'Tiếng Việt' };
  var HTML_LANG = { ja: 'ja', en: 'en', zh: 'zh-Hans', th: 'th', vi: 'vi' };
  var root = document.documentElement;
  var langs = (root.getAttribute('data-langs') || 'ja en').split(/\s+/);

  function normalize(code) {
    if (!code) return null;
    code = code.toLowerCase();
    if (code.indexOf('zh') === 0) return 'zh';
    return code.split('-')[0];
  }
  function supported(code) { return langs.indexOf(code) >= 0 ? code : null; }

  function pick() {
    var q = supported(normalize(new URLSearchParams(location.search).get('lang')));
    if (q) return q;
    try {
      var s = supported(localStorage.getItem('lang'));
      if (s) return s;
    } catch (e) {}
    var list = navigator.languages || [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var n = supported(normalize(list[i]));
      if (n) return n;
    }
    return supported('en') || langs[0];
  }

  function apply(lang) {
    var dict = (window.I18N || {})[lang] || {};
    root.lang = HTML_LANG[lang] || lang;
    if (dict.title) document.title = dict.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-alt')];
      if (v !== undefined) el.alt = v;
    });
    document.querySelectorAll('[data-src]').forEach(function (el) {
      el.src = el.getAttribute('data-src').replace('{lang}', lang);
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set') === lang ? 'true' : 'false');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-switch').forEach(function (box) {
      langs.forEach(function (code) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-set', code);
        b.lang = HTML_LANG[code] || code;
        b.textContent = LABELS[code] || code;
        b.addEventListener('click', function () {
          try { localStorage.setItem('lang', code); } catch (e) {}
          apply(code);
        });
        box.appendChild(b);
      });
    });
    apply(pick());
  });
})();
