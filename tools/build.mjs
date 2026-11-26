// Builds the static site: index.html, cryptex-vault/{index,privacy,support}.html.
// Every page holds all 7 languages (one <div class="lang-block"> each); assets/site.js shows the chosen one instantly.
// Without JavaScript the English block shows. No cookies, no analytics, nothing loaded from other sites.
// Run: node tools/build.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { T, LANGS, EMAIL, STUDIO, UPDATED, LEARN_ORDER, LEARN_ICON } from './content.mjs';
import { STUDIO_T, APPS } from './studio.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APPSTR = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/app_strings.json'), 'utf8'));
const SITE = 'https://digidaga-apps.github.io';
// Google Search Console ownership check: only the studio root (index.html) needs it.
const GOOGLE_VERIFY = '_z3Pok1uV_3z_Iuw-fsvqXsyEW5w7mO15_mXhzZbYLs';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s, code) => s.replace(/\{(\w+)\}/g, (_, k) => { const v = APPSTR[code][k]; if (v == null) throw new Error(`${code}: no app string ${k}`); return v; });
const mail = `<a class="mail" href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>`;

// The studio root (index.html) has the studio's own header: Home · Apps · Contact. Every app page (cryptex-vault/*) has
// the app's header: a small ‹ DigiDaga Apps back link, the app's icon and name, and its own sub-navigation.
const langButtons = (label, code) => `<div class="langs" role="group" aria-label="${esc(label)}">${LANGS.map((l) => `<button type="button" data-set-lang="${l.code}" lang="${l.code}" title="${esc(l.name)}" aria-pressed="${l.code === code}">${l.tag}</button>`).join('')}</div>`;
function studioHeader(st, code) {
  return `<header class="top"><div class="wrap top-in">
  <a class="brand" href="index.html"><span class="logo" aria-hidden="true">D</span><span>${STUDIO}</span></a>
  <nav class="nav"><a href="index.html" aria-current="page">${esc(st.nav.home)}</a><a href="#apps">${esc(st.nav.apps)}</a><a href="#contact">${esc(st.nav.contact)}</a></nav>
  ${langButtons(T[code].nav.lang, code)}
</div></header>`;
}
function appHeader(t, st, page, code) {
  const link = (key, href) => `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${esc(t.nav[key])}</a>`;
  return `<header class="top app-top"><div class="wrap top-in">
  <a class="back" href="../index.html" aria-label="${esc(st.nav.back)}"><span class="arr" aria-hidden="true">‹</span> ${STUDIO}</a>
  <a class="brand" href="index.html"><img src="img/icon-256.png" width="34" height="34" alt="" class="brand-icon"><span>Cryptex Vault</span></a>
  <nav class="nav">${link('overview', 'index.html')}${link('privacy', 'privacy.html')}${link('support', 'support.html')}</nav>
  ${langButtons(t.nav.lang, code)}
</div></header>`;
}
const studioFooter = (st) => `<footer class="foot"><div class="wrap">
  <p>${esc(st.footer)}</p>
  <p>${mail}</p>
  <p class="small">© 2026 ${STUDIO}</p>
</div></footer>`;
const appFooter = (t, st) => `<footer class="foot"><div class="wrap">
  <p>${esc(t.footer)}</p>
  <p><a href="privacy.html">${esc(t.app.privacyLink)}</a> · <a href="support.html">${esc(t.app.supportLink)}</a> · ${mail}</p>
  <p class="small">Cryptex Vault · © 2026 <a href="../index.html">${STUDIO}</a></p>
</div></footer>`;

function homeBody(st, code) {
  return `<main>
<section class="hero"><div class="wrap">
  <p class="eyebrow">${esc(st.eyebrow)}</p>
  <h1>${esc(st.hero)}</h1>
  <p class="lead">${esc(st.lead)}</p>
</div></section>
<section class="wrap"><h2>${esc(st.valuesH)}</h2>
  <div class="grid3">${st.values.map(([i, a, b]) => `<div class="card"><div class="emo" aria-hidden="true">${i}</div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
</section>
<section class="wrap" id="apps"><h2>${esc(st.appsH)}</h2>
  <div class="apps-grid">${APPS.map((a) => `<a class="app-card" href="${a.slug}/index.html">
    <img src="${a.icon}" width="96" height="96" alt="">
    <div><p class="cat">${esc(a.category[code])}</p><h3>${esc(a.name)}</h3><p>${esc(a.blurb[code])}</p><p class="soon">${esc(T[code].soon)}</p><span class="btn">${esc(st.more)} <span class="arr" aria-hidden="true">→</span></span></div>
  </a>`).join('\n  ')}
  <div class="app-card more-soon" aria-hidden="true"><span class="plus">＋</span><p>${esc(st.appsSub)}</p></div></div>
</section>
<section class="wrap" id="contact"><div class="contact"><h2>${esc(st.contactH)}</h2><p>${esc(st.contact)}</p><p>${mail}</p></div></section>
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
  { file: 'index.html', studio: true, body: (t, st, code) => homeBody(st, code), meta: (t, st) => st },
  { file: 'cryptex-vault/index.html', page: 'overview', body: (t, st, code) => appBody(t, code), meta: (t) => t.app },
  { file: 'cryptex-vault/privacy.html', page: 'privacy', body: (t, st, code) => privacyBody(t, code), meta: (t) => t.privacy },
  { file: 'cryptex-vault/support.html', page: 'support', body: (t, st, code) => supportBody(t, code), meta: (t) => t.support },
];

for (const P of PAGES) {
  const up = P.studio ? '' : '../';
  const en = P.meta(T.en, STUDIO_T.en);
  const titles = Object.fromEntries(LANGS.map((l) => [l.code, P.meta(T[l.code], STUDIO_T[l.code]).title]));
  const blocks = LANGS.map((l) => {
    const t = T[l.code], st = STUDIO_T[l.code];
    return `<div class="lang-block" data-lang="${l.code}" lang="${l.code}" dir="${l.dir}"${l.code === 'en' ? '' : ' hidden'}>
${P.studio ? studioHeader(st, l.code) : appHeader(t, st, P.page, l.code)}
${P.body(t, st, l.code)}
${P.studio ? studioFooter(st) : appFooter(t, st)}
</div>`;
  }).join('\n');
  const html = `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(en.title)}</title>
<meta name="description" content="${esc(en.desc)}">
${P.studio ? `<meta name="google-site-verification" content="${GOOGLE_VERIFY}" />\n` : ''}<link rel="canonical" href="${SITE}/${P.file.replace(/index\.html$/, '')}">
<link rel="icon" href="${up}assets/favicon-64.png" type="image/png">
<meta name="theme-color" content="#3aa6ee">
<link rel="stylesheet" href="${up}assets/site.css">
<script>window.PAGE_TITLES=${JSON.stringify(titles)};</script>
<script src="${up}assets/site.js" defer></script>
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
