# DigiDaga Apps website

Static site on GitHub Pages: https://digidaga-apps.github.io/

**Status (3 Dec 2026):** Cryptex Vault: Kids Puzzles is live on Google Play
(https://play.google.com/store/apps/details?id=com.cryptex.vaultpuzzle), v1.0.0, tagged `v1.0.0` on the game repo's `main`.
`PLAY_LIVE = true` in `tools/content.mjs`: every page shows the Google Play badge and links. The App Store is still to come.

| Page | URL | Store use |
|---|---|---|
| Studio home (Home · Apps · Contact) | `/` | developer website |
| Cryptex Vault | `/cryptex-vault/` | Apple Marketing URL |
| Privacy Policy | `/cryptex-vault/privacy.html` | Google Play + App Store Privacy Policy URL |
| Help & Support | `/cryptex-vault/support.html` | Apple Support URL |
| Wiggle Out: Snake Escape | `/wiggle-out/` (+ `privacy.html`, `support.html`) | 13+ logic puzzle with AdMob ads; texts in `tools/wiggleout.mjs`, policy mirrors the game repo's `docs/PRIVACY_POLICY.md` |

Every page exists in 7 languages: English at the root URLs above (hreflang x-default), the others under `/he/`, `/es/`,
`/de/`, `/fr/`, `/pt/`, `/it/` (e.g. `/he/cryptex-vault/privacy.html`). Each has its own `lang`/`dir`, title,
description, keywords, Open Graph tags (localized `cryptex-vault/img/og-<lang>.jpg`), self canonical, the full hreflang
set, and JSON-LD (Organization + WebSite + MobileApplication + VideoObject / Article, `sameAs` the YouTube channel and the
Google Play listing; SEO data in `tools/seo.mjs`). `sitemap.xml` lists all 35 URLs with their alternates. The language
buttons are links; `assets/site.js` follows an explicit `?lang=xx` (old links, the app, the stores) or a choice saved in
the browser. Assets use root paths (`/assets/`, `/cryptex-vault/img/`), so preview over HTTP
(`python3 -m http.server`), not file://. No cookies, no analytics, nothing loaded from other sites (the promo film loads
from youtube-nocookie.com only on play).

Edit the text in `tools/content.mjs` (and `tools/app_strings.json`, copied from the app's own UI strings), then run
`node tools/build.mjs` and commit the generated HTML.

Structure: the studio root (`index.html`, text in `tools/studio.mjs`) is about DigiDaga Apps only; every app keeps its
own pages, header (‹ DigiDaga Apps back link + its own Overview / Privacy / Support) and footer inside its folder.
To add an app: one entry in `APPS` (tools/studio.mjs) and a folder like `cryptex-vault/`.
