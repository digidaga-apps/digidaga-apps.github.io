// Builds the static site: index.html, cryptex-vault/{index,privacy,support,parents-guide}.html,
// mikas-mysteries/{index,privacy}.html (texts in tools/mikas.json), color-and-spell/{index,privacy,support}.html (texts in tools/colorspell.json, exported from the game repo by its
// tools/export_website.mjs), wiggle-out/{index,privacy,support}.html (texts in tools/wiggleout.mjs), sitemap.xml, robots.txt, app-ads.txt.
// Every page exists once per language: English at the root (x-default), the others under /<code>/ (he/, es/, de/, fr/,
// pt/, it/), each with its own lang/dir, title, description, keywords, Open Graph tags, canonical and the full hreflang
// set. Assets use root paths (/assets/, /cryptex-vault/img/), page links stay relative, so every link stays inside its
// language. The language buttons are plain links; assets/site.js only follows an explicit ?lang= (links from the app,
// the stores and YouTube) or a saved choice. No cookies, no analytics, nothing loaded from other sites (the promo film
// is a local poster until the visitor presses play; only then a youtube-nocookie.com player is inserted).
// Run: node tools/build.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { T, LANGS, EMAIL, STUDIO, UPDATED, LEARN_ORDER, LEARN_ICON, PLAY_LIVE, PLAY_URL, PLAY_HL } from './content.mjs';
import { GUIDE, GUIDE_LINK, PLAY_ALT } from './guide.mjs';
import { STUDIO_T, APPS } from './studio.mjs';
import { YT_CHANNEL, YT_VIDEO, YT_FALLBACK, YT_UPLOADED, VIDEO_T } from './videos.mjs';
import { PREFIX, OG_LOCALE, HREFLANG, keywords } from './seo.mjs';
import { CS, CS_PLAY_LIVE, CS_PLAY_URL } from './colorspell.mjs';
import { WO, WO_PLAY_LIVE, WO_PLAY_URL, WO_VIDEO, WO_VIDEO_UPLOADED } from './wiggleout.mjs';
import { MK, MK_PLAY_LIVE, MK_PLAY_URL, MK_VIDEO } from './mikas.mjs';
import { SP, SP_DATE } from './studio_privacy.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APPSTR = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/app_strings.json'), 'utf8'));
// "A peek inside": the Google Play screenshots of each app (DigiDaga/tools/export_site_shots.py writes them + alt texts)
const SHOTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/shots.json'), 'utf8'));
const nn = (i) => String(i).padStart(2, '0');
// a swipeable strip: the phone shots on small screens, the 10" tablet shots (landscape) on wide ones
function shotsSection(slug, code, h) {
  const s = SHOTS[slug], dir = `/${slug}/img/shots/${code}`;
  return `<section class="wrap"><h2>${esc(h)}</h2>
  <ul class="strip">${s.alt[code].map((alt, i) => `<li><picture><source media="(min-width: 900px)" srcset="${dir}-t${nn(i + 1)}.webp" width="960" height="600"><img src="${dir}-${nn(i + 1)}.webp" width="450" height="800"${i > 1 ? ' loading="lazy"' : ''} alt="${esc(alt)}"></picture></li>`).join('')}</ul>
</section>`;
}
const shotUrls = (slug, code) => [1, 2, 3].map((n) => `https://digidaga-apps.github.io/${slug}/img/shots/${code}-${nn(n)}.webp`);
const SITE = 'https://digidaga-apps.github.io';
// Google Search Console ownership check: only the studio root (index.html) needs it.
const GOOGLE_VERIFY = '_z3Pok1uV_3z_Iuw-fsvqXsyEW5w7mO15_mXhzZbYLs';
// Pinterest claimed website (1 Jan 2027): the same root page.
const PINTEREST_VERIFY = 'bf91dda1b997a6991e4a421e9ee3888b';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s, code) => s.replace(/\{(\w+)\}/g, (_, k) => { const v = APPSTR[code][k]; if (v == null) throw new Error(`${code}: no app string ${k}`); return v; });
const playUrl = (code) => `${PLAY_URL}&hl=${PLAY_HL[code]}`;
// the official badge while the listing is live, else the "coming soon" line
const playOrSoon = (t, code) => PLAY_LIVE
  ? `<p class="play-badge"><a href="${esc(playUrl(code))}" rel="noopener"><img src="/cryptex-vault/img/badges/google-play-${code}.png" width="194" height="75" alt="${esc(PLAY_ALT[code])}"></a></p>`
  : `<p class="soon">${esc(t.soon)}</p>`;
// promo film: a local poster button; site.js swaps in the YouTube player on click (nothing from YouTube before that)
function videoSection(code, ids = YT_VIDEO, img = '/cryptex-vault/img') {
  const v = VIDEO_T[code], own = !!ids[code], id = ids[code] || ids[YT_FALLBACK], pc = own ? code : YT_FALLBACK;
  const hl = PLAY_HL[code];
  return `<section class="wrap"><h2>${esc(v.h)}</h2>
  <div class="video"><button type="button" class="yt" data-yt="${esc(id)}" data-hl="${esc(hl)}" aria-label="${esc(v.play)}${own ? '' : ` (${esc(v.inEn)})`}">
    <img src="${img}/video-${pc}.jpg" width="960" height="540" loading="lazy" alt=""><span class="yt-play" aria-hidden="true"></span></button></div>
  <p class="video-note">${own ? '' : `<strong>${esc(v.inEn)}.</strong> `}${esc(v.note)} <a href="${esc(YT_CHANNEL)}" rel="noopener">${esc(v.channel)} <span class="arr" aria-hidden="true">→</span></a></p>
</section>`;
}
const mail = `<a class="mail" href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>`;

// The apps with their own pages: folder, header icon + name per language, footer links.
const CRYPTEX = { slug: 'cryptex-vault', icon: () => '/cryptex-vault/img/icon-256.png', name: () => 'Cryptex Vault', guide: true };
const COLORSPELL = { slug: 'color-and-spell', icon: (code) => `/color-and-spell/img/icon-256${code === 'he' ? '-he' : ''}.png`,
  name: (code) => CS[code].name, guide: false };
const WIGGLE = { slug: 'wiggle-out', icon: () => '/wiggle-out/img/icon-256.png', name: (code) => WO[code].name, guide: false,
  footer: (code) => WO[code].footer, links: (code) => WO[code].website };
// Mika's Mysteries: overview + privacy pages (no support page yet), so its header and footer leave the support link out
const MIKA = { slug: 'mikas-mysteries', icon: () => '/mikas-mysteries/img/icon-256.png', name: (code) => MK[code].name, guide: false,
  footer: (code) => MK[code].footer, links: (code) => ({ privacyLink: MK[code].privacy.title }), noSupport: true };

// The studio root (index.html) has the studio's own header: Home · Apps · Contact. Every app page (cryptex-vault/*) has
// the app's header: a small ‹ DigiDaga Apps back link, the app's icon and name, and its own sub-navigation.
const pageUrl = (file, code) => `/${PREFIX[code]}${file.replace(/index\.html$/, '')}`;   // root path of a page in a language
const langButtons = (label, code, file) => `<nav class="langs" aria-label="${esc(label)}">${LANGS.map((l) => `<a href="${pageUrl(file, l.code)}" data-set-lang="${l.code}" lang="${l.code}" hreflang="${HREFLANG[l.code]}" title="${esc(l.name)}"${l.code === code ? ' aria-current="true"' : ''}>${l.tag}</a>`).join('')}</nav>`;
function studioHeader(st, code, file) {
  return `<header class="top"><div class="wrap top-in">
  <a class="brand" href="index.html"><span class="logo" aria-hidden="true">D</span><span>${STUDIO}</span></a>
  <nav class="nav"><a href="index.html"${file === 'index.html' ? ' aria-current="page"' : ''}>${esc(st.nav.home)}</a><a href="${file === 'index.html' ? '' : 'index.html'}#apps">${esc(st.nav.apps)}</a><a href="${file === 'index.html' ? '' : 'index.html'}#contact">${esc(st.nav.contact)}</a></nav>
  ${langButtons(T[code].nav.lang, code, file)}
</div></header>`;
}
function appHeader(t, st, page, code, file, A = CRYPTEX) {
  const link = (key, href) => `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${esc(t.nav[key])}</a>`;
  return `<header class="top app-top"><div class="wrap top-in">
  <a class="back" href="../index.html" aria-label="${esc(st.nav.back)}"><span class="arr" aria-hidden="true">‹</span> ${STUDIO}</a>
  <a class="brand" href="index.html"><img src="${A.icon(code)}" width="34" height="34" alt="" class="brand-icon"><span>${esc(A.name(code))}</span></a>
  <nav class="nav">${link('overview', 'index.html')}${link('privacy', 'privacy.html')}${A.noSupport ? '' : link('support', 'support.html')}</nav>
  ${langButtons(t.nav.lang, code, file)}
</div></header>`;
}
const ytLink = `<a href="${esc(YT_CHANNEL)}" rel="noopener">YouTube</a>`;
const studioFooter = (st, code) => `<footer class="foot"><div class="wrap">
  <p>${esc(st.footer)}</p>
  <p><a href="privacy.html">${esc(SP[code](spNames(code)).footerLink)}</a> · ${mail} · ${ytLink}</p>
  <p class="small">© 2026 ${STUDIO}</p>
</div></footer>`;
const appFooter = (t, st, A = CRYPTEX) => `<footer class="foot"><div class="wrap">
  <p>${esc(A.footer ? A.footer(t.code) : t.footer)}</p>
  <p><a href="privacy.html">${esc((A.links ? A.links(t.code) : t.app).privacyLink)}</a>${A.noSupport ? '' : ` · <a href="support.html">${esc((A.links ? A.links(t.code) : t.app).supportLink)}</a>`}${A.guide ? ` · <a href="parents-guide.html">${esc(GUIDE_LINK[t.code])}</a>` : ''} · ${ytLink} · ${mail}</p>
  <p class="small">${esc(A.name(t.code))} · © 2026 <a href="../index.html">${STUDIO}</a></p>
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
    <img src="/${(a.iconL && a.iconL[code]) || a.icon}" width="96" height="96" alt="">
    <div><p class="cat">${esc(a.category[code])}</p><h3>${esc((a.nameL && a.nameL[code]) || a.name)}</h3><p>${esc(a.blurb[code])}</p><p class="soon">${esc((a.live ?? PLAY_LIVE) ? PLAY_ALT[code] : T[code].soon)}</p><span class="btn">${esc(st.more)} <span class="arr" aria-hidden="true">→</span></span></div>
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
  <img class="app-icon" src="/cryptex-vault/img/icon-256.png" width="160" height="160" alt="Cryptex Vault">
  <div><h1>Cryptex Vault</h1><p class="tag">${esc(a.tagline)}</p><p class="lead">${esc(a.lead)}</p>
  <ul class="chips">${a.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
  ${playOrSoon(t, code)}</div>
</div></section>
${videoSection(code)}
<section class="wrap"><h2>${esc(a.learnH)}</h2>
  <div class="grid4">${LEARN_ORDER.map((k) => `<div class="card small-card"><div class="emo" aria-hidden="true">${LEARN_ICON[k]}</div><h3>${esc(learn[k][0])}</h3><p>${esc(learn[k][1])}</p></div>`).join('')}</div>
</section>
${shotsSection('cryptex-vault', code, a.shotsH)}
<section class="wrap"><h2>${esc(a.featH)}</h2>
  <div class="grid4">${a.feats.map(([i, x, y]) => `<div class="card small-card"><div class="emo" aria-hidden="true">${i}</div><h3>${esc(x)}</h3><p>${esc(y)}</p></div>`).join('')}</div>
</section>
<section class="wrap"><div class="contact"><h2>${esc(a.linksH)}</h2>
  <p class="btns"><a class="btn" href="parents-guide.html">${esc(GUIDE_LINK[code])}</a> <a class="btn alt" href="privacy.html">${esc(a.privacyLink)}</a> <a class="btn alt" href="support.html">${esc(a.supportLink)}</a></p>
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

// The studio-wide privacy policy (privacy.html at the root; texts in tools/studio_privacy.mjs). Its "This website"
// paragraph is the Cryptex policy's, so the two pages never disagree about the site.
function spNames(code) {
  const nm = (slug) => { const a = APPS.find((x) => x.slug === slug); return (a.nameL && a.nameL[code]) || a.name; };
  return { cx: 'Cryptex Vault', cs: nm('color-and-spell'), mk: nm('mikas-mysteries').split(':')[0].trim(), wo: 'Wiggle Out' };
}
function studioPrivacyBody(code) {
  const p = SP[code](spNames(code));
  const site = T[code].privacy.s.find(([, x]) => x.join(' ').includes('youtube-nocookie'))[1].join(' ');
  const apps = APPS.map((a) => `<li><a href="${a.slug}/privacy.html">${esc((a.nameL && a.nameL[code]) || a.name)}</a></li>`).join('');
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(p.h1)}</h1>
  <p class="sub">${esc(p.sub)}</p>
  <p class="small">${esc(p.updated)} ${esc(SP_DATE[code])}</p>
  <div class="summary"><h2>${esc(p.summaryH)}</h2><ul>${p.summary.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${mail}</p></div>
  <section><h2>${esc(p.appsH)}</h2><p>${esc(p.appsIntro)}</p><ul>${apps}</ul></section>
  ${p.s.map(([h, ps], i) => `<section><h2>${i + 1}. ${esc(h)}</h2>${ps.map((x, j) => `<p>${esc(x === '{site}' ? site : x)}${i === p.s.length - 1 && j === ps.length - 1 ? mail : ''}</p>`).join('')}</section>`).join('\n  ')}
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

function guideBody(t, code) {
  const g = GUIDE[code];
  return `<main class="doc guide"><article class="wrap narrow">
  <p class="eyebrow">${esc(GUIDE_LINK[code])}</p>
  <h1>${esc(g.h1)}</h1>
  <p class="lead">${esc(g.lead)}</p>
  ${g.s.map(([h, ps]) => `<section><h2>${esc(h)}</h2>${ps.map((x) => `<p>${esc(x)}</p>`).join('')}</section>`).join('\n  ')}
  <div class="summary"><h2>${esc(g.tipsH)}</h2><ul>${g.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <section><h2>${esc(g.endH)}</h2><p>${esc(g.end)}</p></section>
  <div class="contact"><p class="btns"><a class="btn" href="index.html">${esc(g.cta)} <span class="arr" aria-hidden="true">→</span></a></p>${playOrSoon(t, code)}</div>
</article></main>`;
}

// Color & Spell pages (texts: tools/colorspell.json via colorspell.mjs)
const csPlayUrl = (code) => `${CS_PLAY_URL}&hl=${PLAY_HL[code]}`;
// the promo film shows only once the app is live: the films stay unlisted until launch (their descriptions link to Play)
const CS_VIDEO = Object.fromEntries(Object.entries(CS).filter(([, c]) => c.video).map(([k, c]) => [k, c.video.id]));
const csVideoOn = CS_PLAY_LIVE && !!CS_VIDEO[YT_FALLBACK];
const csPlayOrSoon = (t, code) => CS_PLAY_LIVE
  ? `<p class="play-badge"><a href="${esc(csPlayUrl(code))}" rel="noopener"><img src="/cryptex-vault/img/badges/google-play-${code}.png" width="194" height="75" alt="${esc(PLAY_ALT[code])}"></a></p>`
  : `<p class="soon">${esc(t.soon)}</p>`;
const cards = (list) => list.map(([i, x, y]) => `<div class="card small-card"><div class="emo" aria-hidden="true">${i}</div><h3>${esc(x)}</h3><p>${esc(y)}</p></div>`).join('');
// "Lead: rest" paragraphs show the lead in bold, as the game's own docs/privacy.html does
const leadPara = (p) => { const i = p.indexOf(':'); return i > 0 && i < 40 ? `<p><b>${esc(p.slice(0, i + 1))}</b>${esc(p.slice(i + 1))}</p>` : `<p>${esc(p)}</p>`; };
function csAppBody(t, code) {
  const c = CS[code], w = c.website, g = c.guide;
  return `<main>
<section class="hero app-hero"><div class="wrap hero-row">
  <img class="app-icon" src="${COLORSPELL.icon(code)}" width="160" height="160" alt="${esc(c.name)}">
  <div><h1>${esc(c.name)}</h1><p class="tag">${esc(w.tagline)}</p><p class="lead">${esc(w.lead)}</p>
  <ul class="chips">${w.chips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  ${csPlayOrSoon(t, code)}</div>
</div></section>
${csVideoOn ? videoSection(code, CS_VIDEO, '/color-and-spell/img') : ''}
<section class="wrap"><h2>${esc(g.learnH)}</h2>
  <div class="grid4">${cards(g.learn)}</div>
</section>
${shotsSection('color-and-spell', code, w.shotsH)}
<section class="wrap"><h2>${esc(w.featH)}</h2>
  <div class="grid4">${cards(w.feats)}</div>
</section>
<section class="wrap"><div class="contact"><h2>${esc(w.linksH)}</h2>
  <p class="btns"><a class="btn" href="support.html">${esc(g.title)}</a> <a class="btn alt" href="privacy.html">${esc(w.privacyLink)}</a></p>
  <p>${mail}</p></div></section>
</main>`;
}
// "This website: ..." from the studio policy (cryptex-vault/privacy.html), the section that covers this site
const siteNote = (code) => { const [h, ps] = T[code].privacy.s.find(([, x]) => x.join(' ').includes('youtube-nocookie'));
  return `${h}: ${ps.join(' ')}`; };
function csPrivacyBody(t, code) {
  const c = CS[code], p = c.privacy;
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(p.title)}</h1>
  <p class="sub">${esc(c.name)} · ${STUDIO}</p>
  <p class="small">${esc(p.updated)}: ${esc(c.updatedDate)}</p>
  <section>${[...p.paragraphs.slice(0, -1), siteNote(code), p.paragraphs.at(-1)].map(leadPara).join('\n  ')}</section>
  <div class="summary"><p>${esc(p.contactAsk)}</p><p>${mail}</p></div>
</div></main>`;
}
// Mika's Mysteries overview: every text is the approved Play listing (store_copy.json "full": the tagline, the story
// paragraph and its 7 titled sections), the approved screenshot captions and the 7 promo films
const mkPlayUrl = (code) => `${MK_PLAY_URL}&hl=${PLAY_HL[code]}`;
const mkPlayOrSoon = (t, code) => MK_PLAY_LIVE
  ? `<p class="play-badge"><a href="${esc(mkPlayUrl(code))}" rel="noopener"><img src="/cryptex-vault/img/badges/google-play-${code}.png" width="194" height="75" alt="${esc(PLAY_ALT[code])}"></a></p>`
  : `<p class="soon">${esc(t.soon)}</p>`;
function mkAppBody(t, code) {
  const c = MK[code], w = c.website, cs = CS[code].website;
  return `<main>
<section class="hero app-hero"><div class="wrap hero-row">
  <img class="app-icon" src="${MIKA.icon(code)}" width="160" height="160" alt="${esc(c.name)}">
  <div><h1>${esc(c.name)}</h1><p class="tag">${esc(w.tagline)}</p><p class="lead">${esc(w.lead)}</p>
  ${mkPlayOrSoon(t, code)}</div>
</div></section>
${videoSection(code, MK_VIDEO, '/mikas-mysteries/img')}
<section class="wrap"><div class="grid3 mk-secs">${w.sections.map((s) => `<div class="card"><h3>${esc(s.h)}</h3>${s.items.length > 1
    ? `<ul>${s.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(s.items[0])}</p>`}</div>`).join('\n  ')}</div>
</section>
${shotsSection('mikas-mysteries', code, cs.shotsH)}
<section class="wrap"><div class="contact"><h2>${esc(cs.linksH)}</h2>
  <p class="btns"><a class="btn" href="privacy.html">${esc(c.privacy.title)}</a></p>
  <p>${mail}</p></div></section>
</main>`;
}
// Mika's Mysteries privacy page: the first paragraph starts with the app's name, which has a colon ("Mika's Mysteries:
// Kids Story"), so it is never shown as a bold "Lead:"; the other paragraphs follow the "Lead: rest" rule
function mkPrivacyBody(t, code) {
  const c = MK[code], p = c.privacy, [first, ...rest] = p.paragraphs;
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(p.title)}</h1>
  <p class="sub">${esc(c.name)} · ${STUDIO}</p>
  <p class="small">${esc(p.updated)}: ${esc(c.updatedDate)}</p>
  <section><p>${esc(first)}</p>
  ${[...rest.slice(0, -1), siteNote(code), rest.at(-1)].map(leadPara).join('\n  ')}</section>
  <div class="summary"><p>${esc(p.contactAsk)}</p><p>${mail}</p></div>
</div></main>`;
}
function csSupportBody(t, code) {
  const c = CS[code], g = c.guide, s = t.support;
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(g.title)}</h1>
  <p class="sub">${esc(g.family)}</p>
  <div class="summary"><p>${mail}</p></div>
  <section><h2>${esc(g.howH)}</h2>${g.how.map(([i, x, y]) => `<p><b>${i} ${esc(x)}:</b> ${esc(y)}</p>`).join('')}</section>
  <section><h2>${esc(g.modesH)}</h2>${[g.helper, g.reader].map(([x, y]) => `<p><b>${esc(x)}:</b> ${esc(y)}</p>`).join('')}<p>${esc(g.modesNote)}</p></section>
  <section><h2>${esc(g.featH)}</h2>${g.feat.map(([i, x, y]) => `<p><b>${i} ${esc(x)}:</b> ${esc(y)}</p>`).join('')}</section>
  <section><h2>${esc(g.safeH)}</h2><ul>${g.safe.map(([i, x]) => `<li>${i} ${esc(x)}</li>`).join('')}</ul></section>
  <div class="contact"><h2>${esc(s.contactH)}</h2><p>${esc(s.contact)}</p><p>${mail}</p></div>
</div></main>`;
}

// Wiggle Out pages (texts: tools/wiggleout.mjs). A 13+ game with ads: no "No ads" claims here.
const woPlayUrl = (code) => `${WO_PLAY_URL}&hl=${PLAY_HL[code]}`;
const woPlayOrSoon = (t, code) => WO_PLAY_LIVE
  ? `<p class="play-badge"><a href="${esc(woPlayUrl(code))}" rel="noopener"><img src="/cryptex-vault/img/badges/google-play-${code}.png" width="194" height="75" alt="${esc(PLAY_ALT[code])}"></a></p>`
  : `<p class="soon">${esc(t.soon)}</p>`;
function woAppBody(t, code) {
  const c = WO[code], w = c.website;
  return `<main>
<section class="hero app-hero"><div class="wrap hero-row">
  <img class="app-icon" src="${WIGGLE.icon(code)}" width="160" height="160" alt="${esc(c.name)}">
  <div><h1>${esc(c.name)}</h1><p class="tag">${esc(w.tagline)}</p><p class="lead">${esc(w.lead)}</p>
  <ul class="chips">${w.chips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  ${woPlayOrSoon(t, code)}</div>
</div></section>
${videoSection(code, WO_VIDEO, '/wiggle-out/img')}
<section class="wrap"><h2>${esc(w.featH)}</h2>
  <div class="grid3">${w.feats.map(([i, x, y]) => `<div class="card"><div class="emo" aria-hidden="true">${i}</div><h3>${esc(x)}</h3><p>${esc(y)}</p></div>`).join('')}</div>
</section>
<section class="wrap"><div class="contact"><h2>${esc(w.linksH)}</h2>
  <p class="btns"><a class="btn" href="support.html">${esc(w.supportLink)}</a> <a class="btn alt" href="privacy.html">${esc(w.privacyLink)}</a></p>
  <p>${mail}</p></div></section>
</main>`;
}
function woPrivacyBody(t, code) {
  const c = WO[code], p = c.privacy;
  const site = T[code].privacy.s.find(([, x]) => x.join(' ').includes('youtube-nocookie'));
  const s = [...p.s.slice(0, -1), site, p.s.at(-1)];
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(p.h1)}</h1>
  <p class="sub">${esc(p.sub)}</p>
  <p class="small">${esc(p.updated)} ${esc(c.updatedDate)}</p>
  <div class="summary"><h2>${esc(p.summaryH)}</h2><ul>${p.summary.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${mail}</p></div>
  ${s.map(([h, ps], i) => `<section><h2>${i + 1}. ${esc(h)}</h2>${ps.map((x, j) => `<p>${esc(x)}${i === s.length - 1 && j === ps.length - 1 ? mail : ''}</p>`).join('')}</section>`).join('\n  ')}
</div></main>`;
}
function woSupportBody(t, code) {
  const s = WO[code].support;
  return `<main class="doc"><div class="wrap narrow">
  <h1>${esc(s.h1)}</h1>
  <p class="sub">${esc(s.sub)}</p>
  <div class="summary"><p>${mail}</p></div>
  <h2>${esc(s.faqH)}</h2>
  <div class="faq">${s.q.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  <div class="contact"><h2>${esc(s.contactH)}</h2><p>${esc(s.contact)}</p><p>${mail}</p></div>
</div></main>`;
}

const PAGES = [
  { file: 'index.html', key: 'home', studio: true, body: (t, st, code) => homeBody(st, code), meta: (t, st) => st },
  { file: 'privacy.html', key: 'studio-privacy', studio: true, body: (t, st, code) => studioPrivacyBody(code),
    meta: (t) => SP[t.code](spNames(t.code)) },
  { file: 'cryptex-vault/index.html', key: 'app', page: 'overview', body: (t, st, code) => appBody(t, code), meta: (t) => t.app },
  { file: 'cryptex-vault/privacy.html', key: 'privacy', page: 'privacy', body: (t, st, code) => privacyBody(t, code), meta: (t) => t.privacy },
  { file: 'cryptex-vault/support.html', key: 'support', page: 'support', body: (t, st, code) => supportBody(t, code), meta: (t) => t.support },
  { file: 'cryptex-vault/parents-guide.html', key: 'guide', page: 'guide', body: (t, st, code) => guideBody(t, code), meta: (t) => GUIDE[t.code], article: true },
  { file: 'color-and-spell/index.html', key: 'app', page: 'overview', app: COLORSPELL, body: (t, st, code) => csAppBody(t, code), meta: (t) => CS[t.code].website },
  { file: 'color-and-spell/privacy.html', key: 'privacy', page: 'privacy', app: COLORSPELL, body: (t, st, code) => csPrivacyBody(t, code),
    meta: (t) => ({ title: `${CS[t.code].privacy.title} · ${CS[t.code].name} · ${STUDIO}`, desc: CS[t.code].privacy.paragraphs[0] }) },
  { file: 'color-and-spell/support.html', key: 'support', page: 'support', app: COLORSPELL, body: (t, st, code) => csSupportBody(t, code),
    meta: (t) => ({ title: `${T[t.code].support.h1} · ${CS[t.code].name} · ${STUDIO}`, desc: CS[t.code].guide.family }) },
  { file: 'wiggle-out/index.html', key: 'app', page: 'overview', app: WIGGLE, body: (t, st, code) => woAppBody(t, code), meta: (t) => WO[t.code].website },
  { file: 'wiggle-out/privacy.html', key: 'privacy', page: 'privacy', app: WIGGLE, body: (t, st, code) => woPrivacyBody(t, code),
    meta: (t) => ({ title: `${WO[t.code].privacy.h1} · ${WO[t.code].name} · ${STUDIO}`, desc: WO[t.code].privacy.summary.slice(1, 4).join(' ') }) },
  { file: 'wiggle-out/support.html', key: 'support', page: 'support', app: WIGGLE, body: (t, st, code) => woSupportBody(t, code),
    meta: (t) => ({ title: `${WO[t.code].support.h1} · ${WO[t.code].name} · ${STUDIO}`, desc: WO[t.code].support.sub }) },
  { file: 'mikas-mysteries/index.html', key: 'app', page: 'overview', app: MIKA, body: (t, st, code) => mkAppBody(t, code),
    meta: (t) => ({ title: `${MK[t.code].name} · ${STUDIO}`, desc: MK[t.code].footer }) },
  { file: 'mikas-mysteries/privacy.html', key: 'privacy', page: 'privacy', app: MIKA, body: (t, st, code) => mkPrivacyBody(t, code),
    meta: (t) => ({ title: `${MK[t.code].privacy.title} · ${MK[t.code].name} · ${STUDIO}`, desc: MK[t.code].privacy.paragraphs[0] }) },
];
for (const l of LANGS) T[l.code].code = l.code;

// JSON-LD: one entity graph (studio ↔ YouTube channel ↔ the app ↔ its Google Play listing), the same @ids on every page
const ORG_ID = `${SITE}/#organization`, SITE_ID = `${SITE}/#website`, APP_ID = `${SITE}/cryptex-vault/#app`;
const org = { '@type': 'Organization', '@id': ORG_ID, name: STUDIO, url: `${SITE}/`, logo: `${SITE}/assets/digidaga-logo-512.jpg`,
  email: EMAIL, sameAs: [YT_CHANNEL] };
const website = (code) => ({ '@type': 'WebSite', '@id': SITE_ID, name: STUDIO, url: `${SITE}/`, publisher: { '@id': ORG_ID },
  inLanguage: LANGS.map((l) => HREFLANG[l.code]) });
const app = (code) => ({ '@type': 'MobileApplication', '@id': APP_ID, name: 'Cryptex Vault', alternateName: 'Cryptex Vault: Learning Games',
  url: `${SITE}${pageUrl('cryptex-vault/index.html', code)}`, description: T[code].app.desc, operatingSystem: 'Android',
  applicationCategory: 'EducationalApplication', applicationSubCategory: 'Kids puzzle game', inLanguage: LANGS.map((l) => HREFLANG[l.code]),
  image: `${SITE}/cryptex-vault/img/icon-256.png`, screenshot: shotUrls('cryptex-vault', code),
  audience: { '@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 9 },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  ...(PLAY_LIVE ? { installUrl: playUrl(code), downloadUrl: playUrl(code) } : {}),
  publisher: { '@id': ORG_ID }, author: { '@id': ORG_ID }, sameAs: [PLAY_URL] });
function video(code) {
  const id = YT_VIDEO[code] || YT_VIDEO[YT_FALLBACK], pc = YT_VIDEO[code] ? code : YT_FALLBACK;
  return { '@type': 'VideoObject', name: `Cryptex Vault – ${VIDEO_T[code].h}`, description: T[code].app.desc,
    thumbnailUrl: `${SITE}/cryptex-vault/img/video-${pc}.jpg`, uploadDate: YT_UPLOADED[pc],
    embedUrl: `https://www.youtube.com/embed/${id}`, url: `https://www.youtube.com/watch?v=${id}`, inLanguage: HREFLANG[pc],
    publisher: { '@id': ORG_ID }, about: { '@id': APP_ID } };
}
const CS_ID = `${SITE}/color-and-spell/#app`;
const csApp = (code) => ({ '@type': 'MobileApplication', '@id': CS_ID, name: 'Color & Spell', alternateName: CS[code].name,
  url: `${SITE}${pageUrl('color-and-spell/index.html', code)}`, description: CS[code].website.desc, operatingSystem: 'Android',
  applicationCategory: 'EducationalApplication', applicationSubCategory: 'Kids coloring and reading game', inLanguage: LANGS.map((l) => HREFLANG[l.code]),
  image: `${SITE}${COLORSPELL.icon(code)}`, screenshot: shotUrls('color-and-spell', code),
  audience: { '@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 7 },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  ...(CS_PLAY_LIVE ? { installUrl: csPlayUrl(code), downloadUrl: csPlayUrl(code), sameAs: [CS_PLAY_URL] } : {}),
  publisher: { '@id': ORG_ID }, author: { '@id': ORG_ID } });
function csVideo(code) {
  const pc = CS_VIDEO[code] ? code : YT_FALLBACK, id = CS_VIDEO[pc];
  return { '@type': 'VideoObject', name: `${CS[code].name} – ${VIDEO_T[code].h}`, description: CS[code].website.desc,
    thumbnailUrl: `${SITE}/color-and-spell/img/video-${pc}.jpg`, uploadDate: CS[pc].video.uploaded,
    embedUrl: `https://www.youtube.com/embed/${id}`, url: `https://www.youtube.com/watch?v=${id}`, inLanguage: HREFLANG[pc],
    publisher: { '@id': ORG_ID }, about: { '@id': CS_ID } };
}
const MK_ID = `${SITE}/mikas-mysteries/#app`;
const mkApp = (code) => ({ '@type': 'MobileApplication', '@id': MK_ID, name: "Mika's Mysteries", alternateName: MK[code].name,
  url: `${SITE}${pageUrl('mikas-mysteries/index.html', code)}`, description: MK[code].footer, operatingSystem: 'Android',
  applicationCategory: 'EducationalApplication', screenshot: shotUrls('mikas-mysteries', code),
  applicationSubCategory: 'Kids story and detective game', inLanguage: LANGS.map((l) => HREFLANG[l.code]),
  image: `${SITE}${MIKA.icon(code)}`, audience: { '@type': 'PeopleAudience', suggestedMinAge: 4, suggestedMaxAge: 7 },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  ...(MK_PLAY_LIVE ? { installUrl: mkPlayUrl(code), downloadUrl: mkPlayUrl(code), sameAs: [MK_PLAY_URL] } : {}),
  publisher: { '@id': ORG_ID }, author: { '@id': ORG_ID } });
function mkVideo(code) {
  const id = MK_VIDEO[code];
  return { '@type': 'VideoObject', name: `${MK[code].name} – ${VIDEO_T[code].h}`, description: MK[code].footer,
    thumbnailUrl: `${SITE}/mikas-mysteries/img/video-${code}.jpg`, uploadDate: MK[code].video.uploaded.slice(0, 10),
    embedUrl: `https://www.youtube.com/embed/${id}`, url: `https://www.youtube.com/watch?v=${id}`, inLanguage: HREFLANG[code],
    publisher: { '@id': ORG_ID }, about: { '@id': MK_ID } };
}
const WO_ID = `${SITE}/wiggle-out/#app`;
const woApp = (code) => ({ '@type': 'MobileApplication', '@id': WO_ID, name: 'Wiggle Out: Snake Escape', alternateName: WO[code].name,
  url: `${SITE}${pageUrl('wiggle-out/index.html', code)}`, description: WO[code].website.desc, operatingSystem: 'Android',
  applicationCategory: 'GameApplication', applicationSubCategory: 'Logic puzzle game', inLanguage: LANGS.map((l) => HREFLANG[l.code]),
  image: `${SITE}${WIGGLE.icon(code)}`, audience: { '@type': 'PeopleAudience', suggestedMinAge: 13 },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  ...(WO_PLAY_LIVE ? { installUrl: woPlayUrl(code), downloadUrl: woPlayUrl(code), sameAs: [WO_PLAY_URL] } : {}),
  publisher: { '@id': ORG_ID }, author: { '@id': ORG_ID } });
function woVideo(code) {
  const pc = WO_VIDEO[code] ? code : YT_FALLBACK, id = WO_VIDEO[pc];
  return { '@type': 'VideoObject', name: `${WO[code].name} – ${VIDEO_T[code].h}`, description: WO[code].website.desc,
    thumbnailUrl: `${SITE}/wiggle-out/img/video-${pc}.jpg`, uploadDate: WO_VIDEO_UPLOADED[pc],
    embedUrl: `https://www.youtube.com/embed/${id}`, url: `https://www.youtube.com/watch?v=${id}`, inLanguage: HREFLANG[pc],
    publisher: { '@id': ORG_ID }, about: { '@id': WO_ID } };
}
function graph(P, code, m) {
  const url = `${SITE}${pageUrl(P.file, code)}`, lang = HREFLANG[code];
  const page = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title, description: m.desc, inLanguage: lang, isPartOf: { '@id': SITE_ID } };
  if (P.app === MIKA) return [org, website(code), mkApp(code), ...(P.key === 'app' ? [mkVideo(code)] : []), P.key === 'app'
    ? { ...page, about: { '@id': MK_ID }, mainEntity: { '@id': MK_ID } } : { ...page, about: { '@id': MK_ID } }];
  if (P.app === WIGGLE) return [org, website(code), woApp(code), ...(P.key === 'app' ? [woVideo(code)] : []), P.key === 'app'
    ? { ...page, about: { '@id': WO_ID }, mainEntity: { '@id': WO_ID } } : { ...page, about: { '@id': WO_ID } }];
  if (P.app === COLORSPELL) return [org, website(code), csApp(code), ...(P.key === 'app' && csVideoOn ? [csVideo(code)] : []), P.key === 'app'
    ? { ...page, about: { '@id': CS_ID }, mainEntity: { '@id': CS_ID } } : { ...page, about: { '@id': CS_ID } }];
  // the studio's own description (STUDIO_T desc) on the home page's Organization; other pages keep the short one
  if (P.key === 'home') return [{ ...org, description: STUDIO_T[code].desc }, website(code), { ...page, about: { '@id': ORG_ID } }];
  if (P.key === 'studio-privacy') return [org, website(code), { ...page, about: { '@id': ORG_ID } }];
  if (P.key === 'app') return [org, website(code), app(code), video(code), { ...page, about: { '@id': APP_ID }, mainEntity: { '@id': APP_ID } }];
  if (P.article) return [org, website(code), app(code), { '@type': 'Article', '@id': `${url}#article`, headline: m.h1, description: m.desc, url,
    inLanguage: lang, image: `${SITE}/cryptex-vault/img/og-${code}.jpg`, datePublished: '2026-11-29', author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID }, mainEntityOfPage: url, about: { '@id': APP_ID } }];
  return [org, website(code), app(code), { ...page, about: { '@id': APP_ID } }];
}

const csKeywords = (key, code) => ['Color & Spell', CS[code].name, STUDIO,
  ...(key === 'app' ? CS[code].keywords : key === 'privacy' ? [CS[code].privacy.title] : [T[code].support.h1])]
  .filter((x, i, a) => a.indexOf(x) === i).join(', ');
const WO_KW = { en: ['snake puzzle', 'logic puzzle', 'brain teaser', 'tap away puzzle', 'offline puzzle game'],
  he: ['פאזל נחשים', 'פאזל היגיון', 'משחק חשיבה', 'משחק בלי אינטרנט'], es: ['puzle de serpientes', 'puzle de lógica', 'juego de ingenio', 'juego sin conexión'],
  de: ['Schlangen-Puzzle', 'Logikrätsel', 'Denkspiel', 'Offline-Spiel'], fr: ['puzzle serpents', 'jeu de logique', 'casse-tête', 'jeu hors ligne'],
  pt: ['puzzle de cobras', 'jogo de lógica', 'quebra-cabeça', 'jogo offline'], it: ['puzzle serpenti', 'rompicapo di logica', 'gioco di logica', 'gioco offline'] };
const woKeywords = (key, code) => ['Wiggle Out', WO[code].name, STUDIO,
  ...(key === 'app' ? WO_KW[code] : key === 'privacy' ? [WO[code].privacy.h1] : [WO[code].support.h1])]
  .filter((x, i, a) => a.indexOf(x) === i).join(', ');
const mkKeywords = (key, code) => ["Mika's Mysteries", MK[code].name, STUDIO, key === 'privacy' ? MK[code].privacy.title : APPS.find((a) => a.slug === 'mikas-mysteries').category[code]].filter((x, i, a) => a.indexOf(x) === i).join(', ');
const files = [];
for (const P of PAGES) {
  for (const l of LANGS) {
    const code = l.code, t = T[code], st = STUDIO_T[code], m = P.meta(t, st);
    const url = `${SITE}${pageUrl(P.file, code)}`;
    const alts = LANGS.map((x) => `<link rel="alternate" hreflang="${HREFLANG[x.code]}" href="${SITE}${pageUrl(P.file, x.code)}">`).join('\n')
      + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${pageUrl(P.file, 'en')}">`;
    const ogTitle = P.article ? m.h1 : m.title;
    const html = `<!doctype html>
<html lang="${code}" dir="${l.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
<meta name="keywords" content="${esc(P.app === COLORSPELL ? csKeywords(P.key, code) : P.app === WIGGLE ? woKeywords(P.key, code) : P.app === MIKA ? mkKeywords(P.key, code) : keywords(P.key, code))}">
${P.file === 'index.html' && code === 'en' ? `<meta name="google-site-verification" content="${GOOGLE_VERIFY}" />\n<meta name="p:domain_verify" content="${PINTEREST_VERIFY}"/>\n` : ''}<link rel="canonical" href="${url}">
${alts}
<meta property="og:type" content="${P.article ? 'article' : 'website'}">
<meta property="og:site_name" content="${STUDIO}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(m.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${OG_LOCALE[code]}">
${LANGS.filter((x) => x.code !== code).map((x) => `<meta property="og:locale:alternate" content="${OG_LOCALE[x.code]}">`).join('\n')}
<meta property="og:image" content="${SITE}/${(P.app || CRYPTEX).slug}/img/og-${code}.jpg">
<meta property="og:image:width" content="1024">
<meta property="og:image:height" content="500">
<meta property="og:image:alt" content="${esc((P.app || CRYPTEX).name(code))}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph(P, code, m) }).replace(/</g, '\\u003c')}</script>
<link rel="icon" href="/assets/favicon-64.png" type="image/png">
<meta name="theme-color" content="#3aa6ee">
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/site.js" defer></script>
</head>
<body>
<div class="lang-block" data-lang="${code}">
${P.studio ? studioHeader(st, code, P.file) : appHeader(t, st, P.page, code, P.file, P.app)}
${P.body(t, st, code)}
${P.studio ? studioFooter(st, code) : appFooter(t, st, P.app)}
</div>
</body>
</html>
`;
    const out = path.join(ROOT, PREFIX[code], P.file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    files.push({ P, code, url });
  }
  console.log(`${P.file}: ${LANGS.length} languages (/${LANGS.filter((l) => PREFIX[l.code]).map((l) => PREFIX[l.code]).join(', /')})`);
}

// sitemap.xml (every language URL, each listing all its alternates) + robots.txt
const xurl = (P, code) => `${SITE}${pageUrl(P.file, code)}`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${files.map(({ P, url }) => `  <url><loc>${url}</loc>
${LANGS.map((x) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[x.code]}" href="${xurl(P, x.code)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${xurl(P, 'en')}"/>
  </url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
// app-ads.txt (IAB): AdMob checks it on the developer website listed in Google Play
fs.writeFileSync(path.join(ROOT, 'app-ads.txt'), 'google.com, pub-2408249296350400, DIRECT, f08c47fec0942fa0\n');
console.log(`sitemap.xml: ${files.length} URLs with hreflang alternates, robots.txt, app-ads.txt`);
