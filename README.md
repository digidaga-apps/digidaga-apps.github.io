# DigiDaga Apps website

Static site on GitHub Pages: https://digidaga-apps.github.io/

| Page | URL | Store use |
|---|---|---|
| Studio home (Home · Apps · Contact) | `/` | developer website |
| Cryptex Vault | `/cryptex-vault/` | Apple Marketing URL |
| Privacy Policy | `/cryptex-vault/privacy.html` | Google Play + App Store Privacy Policy URL |
| Help & Support | `/cryptex-vault/support.html` | Apple Support URL |

Every page holds all 7 languages (en, he, es, de, fr, pt, it); `assets/site.js` shows one (`?lang=xx`, saved in the
browser). No cookies, no analytics, nothing loaded from other sites.

Edit the text in `tools/content.mjs` (and `tools/app_strings.json`, copied from the app's own UI strings), then run
`node tools/build.mjs` and commit the generated HTML.

Structure: the studio root (`index.html`, text in `tools/studio.mjs`) is about DigiDaga Apps only; every app keeps its
own pages, header (‹ DigiDaga Apps back link + its own Overview / Privacy / Support) and footer inside its folder.
To add an app: one entry in `APPS` (tools/studio.mjs) and a folder like `cryptex-vault/`.
