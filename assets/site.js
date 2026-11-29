// Language switcher: every page holds all 7 languages; show one, instantly. The choice is kept in this browser only
// (localStorage, or ?lang= in the address). No cookies, no analytics.
(function () {
  var CODES = ['en', 'he', 'es', 'de', 'fr', 'pt', 'it'], KEY = 'dd-lang';
  function norm(c) { c = String(c || '').toLowerCase().slice(0, 2); if (c === 'iw') c = 'he'; return CODES.indexOf(c) >= 0 ? c : null; }
  function saved() { try { return norm(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function fromUrl() { var m = /[?&]lang=([a-z]{2})/i.exec(location.search); return m ? norm(m[1]) : null; }
  function fromBrowser() { var l = navigator.languages || [navigator.language]; for (var i = 0; i < l.length; i++) { var c = norm(l[i]); if (c) return c; } return null; }
  function show(code, keep) {
    var blocks = document.querySelectorAll('.lang-block');
    for (var i = 0; i < blocks.length; i++) blocks[i].hidden = blocks[i].getAttribute('data-lang') !== code;
    var block = document.querySelector('.lang-block[data-lang="' + code + '"]');
    document.documentElement.lang = code;
    document.documentElement.dir = block ? block.getAttribute('dir') : 'ltr';
    if (window.PAGE_TITLES && PAGE_TITLES[code]) document.title = PAGE_TITLES[code];
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var j = 0; j < btns.length; j++) btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-set-lang') === code ? 'true' : 'false');
    // links between our pages carry the language, so it holds even where storage is blocked
    var links = document.querySelectorAll('a[href]');
    for (var k = 0; k < links.length; k++) {
      var h = links[k].getAttribute('href');
      if (/^[a-z]+:/i.test(h) || !/\.html(\?lang=[a-z]{2})?$/.test(h)) continue;
      links[k].setAttribute('href', h.replace(/\?lang=[a-z]{2}$/, '') + '?lang=' + code);
    }
    if (keep) {
      try { localStorage.setItem(KEY, code); } catch (e) {}
      try { history.replaceState(null, '', location.pathname + '?lang=' + code + location.hash); } catch (e) {}
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-set-lang]') : null;
    if (b) { show(b.getAttribute('data-set-lang'), true); }
  });
  show(fromUrl() || saved() || fromBrowser() || 'en', !!fromUrl());
})();
// Promo film: the page shows a local poster; only a press on it inserts the YouTube player (youtube-nocookie.com).
document.addEventListener('click', function (e) {
  var b = e.target.closest ? e.target.closest('button[data-yt]') : null;
  if (!b) return;
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute('data-yt')) +
    '?autoplay=1&rel=0&playsinline=1&hl=' + encodeURIComponent(b.getAttribute('data-hl') || 'en');
  f.title = b.getAttribute('aria-label') || 'Video';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.className = 'yt-frame';
  b.parentNode.replaceChild(f, b);
});
