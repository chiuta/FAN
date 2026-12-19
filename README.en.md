# fan.fediverse.ro — ASFAN-Romania

**English** · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Static site of **ASFAN** (the Association for the Study of Unidentified Aerospace Phenomena), which brings together the content of `asfanufo.ro` (Joomla, ~210 articles) and `site.asfan.online` (full RO/EN documentation). No cookies, no tracking, GitHub Pages. Own generator, no dependencies; **Node.js 24+**. The model: `string.fediverse.ro`.

- `content/posts`, `content/pages` — the content (RO); `content/i18n/en/` — EN translations taken from site.asfan.online. Materials with no known date have `dated: false` (the date is not shown).
- Themes: **ASFAN** (default, as on site.asfan.online), **ASFANUFO** (classic, as on asfanufo.ro) and the animated/contrast themes.
- `content/media-map.json` — the images remain linked to the originals on asfanufo.ro; `npm run images` downloads them into `content/media` (run it from your own computer, then commit).

```bash
npm run build:single   # index.html (single-file)
npm run build          # full site in dist/
npm run admin          # local administration
```
Publishing: push to `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commits with `alexio@trom.tf`. License: Apache-2.0.

## Languages (30)

The site exists in 30 languages, the same as string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (Cyrillic), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (Crimean Tatar, Latin), rmy (Vlax Romani), rue (Rusyn), yi (Yiddish, right to left), eo, la, ja (Japanese), ko (Korean), zh (Simplified Chinese). Each language has its own address (`/<cod>/`, Romanian stays at the root), `hreflang` and sitemap. The language selector is in the header (a bottom sheet with search on phones), in the footer and in the sidebar; the first visit gets a discreet suggestion in the phone's language, without automatic redirection, and the language links keep the current page.

- `single/i18n/langs.json` — the language registry (code, native name, BCP 47, `og:locale`, `dir`, whether dates are written numerically).
- `single/i18n/<cod>.json` — the interface (≈500 texts, the key is the Romanian text), the title, the description, the labels and the footer. Check: `node single/i18n/check.mjs` (missing or extra keys, `{0}` substitutions, letters mixed between alphabets).
- `content/i18n/<cod>/pages/*.md` and `content/i18n/<cod>/posts/*.md` — the translated pages and articles (same file names as in RO). Without its own translation, the text appears in English (then in Romanian), with a note and a link to the Romanian original; the guide pages, the sitemap and the RSS contain only what is really translated.
- What is translated in the 27 added languages (what is not appears in English, with a note): the whole interface (≈500 texts) and all 27 pages: the 9 main pages (about, board, report a sighting, web links, contact, DDF, quality, home, course), the 10 section pages (external news, recent reports, UFO training, ASFAN investigations, opinions and hypotheses, E.T. contacts, events, history, RUFOR magazine, films) and the 8 pages of applications and catalogs (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). The w26 page and the articles remain in English: the 590 articles exist only in Romanian, English and French (in the other languages the English version opens, then the Romanian one, with a note).
- For a new language: add the entry to `langs.json`, the dictionary `<cod>.json` and (optionally) the pages; languages with a dictionary are activated automatically at build time.
- The translations of the later-added languages were made with the help of AI and have not been checked by native speakers (the note appears in the language sheet); the least certain are: rmy, rue, crh, yi, hy, sq, eo, la, while ja, ko and zh are the newest and still not reviewed by natives. Corrections are made directly in the files above.
- Japanese, Korean and Chinese: `single/search.js` searches them by substrings (there are no spaces between words) and accepts a single character; emphasis (`*…*`) appears upright and bold, not italic (class `cj`, see `lib.mjs` and `single/extra.css`); the hidden texts of external links and videos are in `single/i18n/md.json`.

## Quality and security

- The page has a `Content-Security-Policy` with `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; inline scripts are allowed only by SHA-256 hash (styles still use `'unsafe-inline'`).
- It sets no cookies; `localStorage` keeps only layout and vibration preferences, locally, in the browser. No analytics and no third-party scripts.
- The only permitted external embeds (`frame-src`): YouTube in `youtube-nocookie` mode, `videos.trom.tf` and the OpenStreetMap map.
- Reporting vulnerabilities: [SECURITY.en.md](SECURITY.en.md); dependency updates are tracked by Dependabot.
