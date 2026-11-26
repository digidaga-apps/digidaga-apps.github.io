// Builds the static site: index.html, cryptex-vault/{index,privacy,support}.html.
// Every page holds all 7 languages (one <div class="lang-block"> each); assets/site.js shows the chosen one instantly.
// Without JavaScript the English block shows. No cookies, no analytics, nothing loaded from other sites.
// Run: node tools/build.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { T, LANGS, EMAIL, STUDIO, UPDATED, LEARN_ORDER, LEARN_ICON } from './content.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APPSTR = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/app_strings.json'), 'utf8'));
const SITE = 'https://digidaga-apps.github.io';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s, code) => s.replace(/\{(\w+)\}/g, (_, k) => { const v = APPSTR[code][k]; if (v == null) throw new Error(`${code}: no app string ${k}`); return v; });
const mail = `<a class="mail" href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>`;

// page: 'home' | 'app' | 'privacy' | 'support'; up: '' at the root, '../' inside cryptex-vault/
function header(t, page, up, code) {
  const link = (key, href) => `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${esc(t.nav[key])}</a>`;
  return `<header class="top"><div class="wrap top-in">
  <a class="brand" href="${up}index.html"><span class="logo" aria-hidden="true">D</span><span>${STUDIO}</span></a>
  <nav class="nav">${link('home', `${up}index.html`)}${link('app', `${up}cryptex-vault/index.html`)}${link('privacy', `${up}cryptex-vault/privacy.html`)}${link('support', `${up}cryptex-vault/support.html`)}</nav>
  <div class="langs" role="group" aria-label="${esc(t.nav.lang)}">${LANGS.map((l) => `<button type="button" data-set-lang="${l.code}" lang="${l.code}" title="${esc(l.name)}"${l.code === code ? ' aria-pressed="true"' : ' aria-pressed="false"'}>${l.tag}</button>`).join('')}</div>
</div></header>`;
}
const footer = (t, up) => `<footer class="foot"><div class="wrap">
  <p>${esc(t.footer)}</p>
  <p><a href="${up}cryptex-vault/privacy.html">${esc(t.app.privacyLink)}</a> · <a href="${up}cryptex-vault/support.html">${esc(t.app.supportLink)}</a> · ${mail}</p>
  <p class="small">© 2026 ${STUDIO}</p>
</div></footer>`;

function homeBody(t, code) {
  const h = t.home;
  return `<main>
<section class="hero"><div class="wrap">
  <h1>${esc(h.hero)}</h1>
  <p class="lead">${esc(h.lead)}</p>
</div></section>
<section class="wrap"><h2>${esc(h.valuesH)}</h2>
  <div class="grid3">${h.values.map(([i, a, b]) => `<div class="card"><div class="emo" aria-hidden="true">${i}</div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
</section>
<section class="wrap"><h2>${esc(h.appsH)}</h2>
  <a class="app-card" href="cryptex-vault/index.html">
    <img src="cryptex-vault/img/icon-256.png" width="112" height="112" alt="">
    <div><h3>Cryptex Vault</h3><p>${esc(h.appBlurb)}</p><p class="soon">${esc(t.soon)}</p><span class="btn">${esc(h.more)} <span class="arr" aria-hidden="true">→</span></span></div>
  </a>
</section>
<section class="wrap"><div class="contact"><h2>${esc(h.contactH)}</h2><p>${esc(h.contact)}</p><p>${mail}</p></div></section>
</main>`;
}

function appBody(t, code) {
  const a = t.app, learn = APPSTR[code].learn;
  return `<main>
<section class="hero app-hero"><div class="wrap hero-row">
  <img class="app-icon" src="img/icon-256.png" width="160" height="160" alt="Cryptex Vault">
  <div><h1>Cryptex Vault</h1><p class="tag">${esc(a.tagline)}</p><p class="lead">${esc(a.lead)}</p>
  <ul class="chips">${a.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
  <p class="soon">${esc(t.soon)}</p></div>
</div></section>
<section class="wrap"><h2>${esc(a.learnH)}</h2>
  <div class="grid4">${LEARN_ORDER.map((k) => `<div class="card small-card"><div class="emo" aria-hidden="true">${LEARN_ICON[k]}</div><h3>${esc(learn[k][0])}</h3><p>${esc(learn[k][1])}</p></div>`).join('')}</div>
</section>
<section class="wrap"><h2>${esc(a.shotsH)}</h2>
  <div class="shots">${[1, 2, 3].map((n, i) => `<img src="img/${code}-${n}.jpg" width="450" height="975" loading="lazy" alt="${esc(a.shotAlt[i])}">`).join('')}</div>
</section>
<section class="wrap"><h2>${esc(a.featH)}</h2>
  <div class="grid4">${a.feats.map(([i, x, y]) => `<div class="card small-card"><div class="emo" aria-hidden="true">${i}</div><h3>${esc(x)}</h3><p>${esc(y)}</p></div>`).join('')}</div>
</section>
<section class="wrap"><div class="contact"><h2>${esc(a.linksH)}</h2>
  <p class="btns"><a class="btn" href="privacy.html">${esc(a.privacyLink)}</a> <a class="btn alt" href="support.html">${esc(a.supportLink)}</a></p>
  <p>${mail}</p></div></section>
</main>`;
}

function privacyBody(t, code) {
  const p = t.privacy;
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(p.h1)}</h1>
  <p class="sub">${esc(p.sub)}</p>
  <p class="small">${esc(p.updated)} ${esc(UPDATED[code])}</p>
  <div class="summary"><h2>${esc(p.summaryH)}</h2><ul>${p.summary.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${mail}</p></div>
  ${p.s.map(([h, ps], i) => `<section><h2>${i + 1}. ${esc(h)}</h2>${ps.map((x, j) => `<p>${esc(x)}${i === p.s.length - 1 && j === ps.length - 1 ? mail : ''}</p>`).join('')}</section>`).join('\n  ')}
</div></main>`;
}

function supportBody(t, code) {
  const s = t.support;
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(s.h1)}</h1>
  <p class="sub">${esc(s.sub)}</p>
  <div class="summary"><p>${mail}</p></div>
  <h2>${esc(s.faqH)}</h2>
  <div class="faq">${s.q.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(fill(q, code))}</summary><p>${esc(fill(a, code))}</p></details>`).join('')}</div>
  <div class="contact"><h2>${esc(s.contactH)}</h2><p>${esc(s.contact)}</p><p>${mail}</p></div>
</div></main>`;
}

const PAGES = [
  { file: 'index.html', page: 'home', up: '', body: homeBody, meta: (t) => t.home },
  { file: 'cryptex-vault/index.html', page: 'app', up: '../', body: appBody, meta: (t) => t.app },
  { file: 'cryptex-vault/privacy.html', page: 'privacy', up: '../', body: privacyBody, meta: (t) => t.privacy },
  { file: 'cryptex-vault/support.html', page: 'support', up: '../', body: supportBody, meta: (t) => t.support },
];

for (const P of PAGES) {
  const en = P.meta(T.en);
  const titles = Object.fromEntries(LANGS.map((l) => [l.code, P.meta(T[l.code]).title]));
  const blocks = LANGS.map((l) => {
    const t = T[l.code];
    return `<div class="lang-block" data-lang="${l.code}" lang="${l.code}" dir="${l.dir}"${l.code === 'en' ? '' : ' hidden'}>
${header(t, P.page, P.up, l.code)}
${P.body(t, l.code)}
${footer(t, P.up)}
</div>`;
  }).join('\n');
  const html = `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(en.title)}</title>
<meta name="description" content="${esc(en.desc)}">
<link rel="canonical" href="${SITE}/${P.file.replace(/index\.html$/, '')}">
<link rel="icon" href="${P.up}assets/favicon-64.png" type="image/png">
<meta name="theme-color" content="#3aa6ee">
<link rel="stylesheet" href="${P.up}assets/site.css">
<script>window.PAGE_TITLES=${JSON.stringify(titles)};</script>
<script src="${P.up}assets/site.js" defer></script>
</head>
<body>
${blocks}
</body>
</html>
`;
  fs.mkdirSync(path.dirname(path.join(ROOT, P.file)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, P.file), html);
  console.log(`${P.file}: ${LANGS.length} languages, ${(html.length / 1024).toFixed(0)} KB`);
}
