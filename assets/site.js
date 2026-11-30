// Language: every page exists once per language (English at the root, the others under /he/, /es/, /de/, /fr/, /pt/,
// /it/). The language buttons are plain links; a click also remembers the choice in this browser (localStorage only).
// An explicit ?lang=xx (links from the app, the stores and YouTube) or a remembered choice opens that language's copy
// of the page. No cookies, no analytics.
(function () {
  var CODES = ['en', 'he', 'es', 'de', 'fr', 'pt', 'it'], KEY = 'dd-lang';
  function norm(c) { c = String(c || '').toLowerCase().slice(0, 2); if (c === 'iw') c = 'he'; return CODES.indexOf(c) >= 0 ? c : null; }
  function saved() { try { return norm(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(c) { try { localStorage.setItem(KEY, c); } catch (e) {} }
  function fromUrl() { var m = /[?&]lang=([a-z]{2})/i.exec(location.search); return m ? norm(m[1]) : null; }
  var page = norm(document.documentElement.lang) || 'en';
  function urlFor(code) {
    var rest = location.pathname.replace(/^\/(he|es|de|fr|pt|it)(\/|$)/, '/');
    return (code === 'en' ? '' : '/' + code) + rest + location.hash;
  }
  var want = fromUrl();
  if (want) save(want); else want = saved();
  if (want && want !== page) { location.replace(urlFor(want)); return; }
  if (fromUrl()) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-set-lang]') : null;
    if (a) save(a.getAttribute('data-set-lang'));
  });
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
