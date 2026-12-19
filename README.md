# fan.fediverse.ro — ASFAN-România

[English](README.en.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Site static al **ASFAN** (Asociația pentru Studiul Fenomenelor Aerospațiale Neidentificate), care reunește conținutul `asfanufo.ro` (Joomla, ~210 articole) și `site.asfan.online` (documentare integrală RO/EN). Fără cookie-uri, fără urmărire, GitHub Pages. Generator propriu, fără dependențe; **Node.js 24+**. Modelul: `string.fediverse.ro`.

- `content/posts`, `content/pages` — conținutul (RO); `content/i18n/en/` — traduceri EN preluate din site.asfan.online. Materialele fără dată cunoscută au `dated: false` (data nu se afișează).
- Teme: **ASFAN** (implicită, ca site.asfan.online), **ASFANUFO** (clasic, ca asfanufo.ro) și temele animate/contrast.
- `content/media-map.json` — imaginile rămân legate de originalele de pe asfanufo.ro; `npm run images` le descarcă în `content/media` (rulează-l de pe calculatorul tău, apoi commit).

```bash
npm run build:single   # index.html (single-file)
npm run build          # site complet în dist/
npm run admin          # administrare locală
```
Publicare: push pe `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit-uri cu `alexio@trom.tf`. Licență: Apache-2.0.

## Limbi (30)

Site-ul există în 30 de limbi, aceleași ca string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (chirilic), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (tătară crimeeană, latin), rmy (romani vlax), rue (rusină), yi (idiș, de la dreapta la stânga), eo, la, ja (japoneză), ko (coreeană), zh (chineză simplificată). Fiecare limbă are adresa ei (`/<cod>/`, româna rămâne la rădăcină), `hreflang` și sitemap. Selectorul de limbă e în antet (foaie de jos cu căutare pe telefon), în subsol și în bara laterală; prima vizită primește o sugestie discretă în limba telefonului, fără redirecționare automată, iar legăturile de limbă păstrează pagina curentă.

- `single/i18n/langs.json` — registrul limbilor (cod, nume propriu, BCP 47, `og:locale`, `dir`, dacă datele se scriu numeric).
- `single/i18n/<cod>.json` — interfața (≈500 texte, cheia este textul românesc), titlul, descrierea, etichetele și subsolul. Verificare: `node single/i18n/check.mjs` (chei lipsă sau în plus, substituiri `{0}`, litere amestecate între alfabete).
- Pagina «Calitate și securitate»: textele ei sunt în `ui` (cele din blocul de calitate din `single/template.html` și din `content/quality.json`), în `footer.calitate` și în `content/i18n/<cod>/pages/calitate.md`; `python3 single/i18n/check-quality.py` verifică (chei complete, NFC, substituenți, termeni tehnici păstrați: HTTPS, CSP, SHA-256, FCP, LCP, CLS, alfabetul potrivit limbii, nimic rămas netradus față de engleză sau română, nici măcar fără diacritice).
- `content/i18n/<cod>/pages/*.md` și `content/i18n/<cod>/posts/*.md` — paginile și articolele traduse (aceleași nume de fișier ca în RO). Fără traducere proprie, textul apare în engleză (apoi în română), cu o notă și legătură spre originalul românesc; paginile-ghid, sitemap-ul și RSS-ul conțin doar ce e tradus cu adevărat.
- Ce e tradus în cele 27 de limbi adăugate (ce nu e, apare în engleză, cu notă): toată interfața (≈500 texte), toate cele 28 de pagini (cele 9 principale, cele 10 pagini-secțiune, cele 8 pagini de aplicații și cataloage și pagina W26), cele 95 de cazuri din Enciclopedia FAN și de pe glob (`content/i18n/<cod>/enc-cases.json`) și 90 din cele 590 de articole: cele 62 din „Cazuri din lume” și 28 de articole scurte (Filme, revista RUFOR, Despre). Restul de 500 de articole există doar în română, engleză și franceză; în celelalte limbi se deschide varianta engleză, apoi cea română, cu notă. `content/i18n/<cod>/meta.json` (slug → [titlu, rezumat]) poate traduce doar titlul și rezumatul unui articol încă netradus integral. În selectorul de limbi, grupul „Tradus integral” cuprinde doar limbile cu cel puțin 95 % din articole traduse (`FULLSET` în `scripts/build-single.mjs`). Starea pe limbi: `node scripts/translation-status.mjs`. Restul articolelor se traduce pe loturi, cu uneltele și regulile din `scripts/traducere/` (vezi `scripts/traducere/README.md`).
- Pentru o limbă nouă: adaugă intrarea în `langs.json`, dicționarul `<cod>.json` și (opțional) paginile; limbile cu dicționar sunt activate automat la build.
- Traducerile din limbile adăugate ulterior sunt făcute cu ajutorul AI și nu au fost verificate de vorbitori nativi (nota apare în foaia de limbă); cele mai puțin sigure: rmy, rue, crh, yi, hy, sq, eo, la, iar ja, ko și zh sunt cele mai noi și încă nerevizuite de nativi. Corecturile se fac direct în fișierele de mai sus.
- Japoneza, coreeana și chineza: `single/search.js` caută în ele pe subșiruri (nu există spații între cuvinte) și acceptă un singur caracter; accentuarea (`*…*`) apare dreaptă și îngroșată, nu cursivă (clasa `cj`, vezi `lib.mjs` și `single/extra.css`); textele ascunse ale linkurilor externe și ale videoclipurilor sunt în `single/i18n/md.json`.

## Calitate și securitate

- Pagina are `Content-Security-Policy` cu `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; scripturile inline sunt permise doar prin hash SHA-256 (stilurile încă folosesc `'unsafe-inline'`).
- Nu setează cookie-uri; în `localStorage` se păstrează doar preferințe de aspect și vibrație, local, în browser. Fără analitice și fără scripturi de la terți.
- Singurele încorporări externe permise (`frame-src`): YouTube în modul `youtube-nocookie`, `videos.trom.tf` și harta OpenStreetMap.
- Raportarea vulnerabilităților: [SECURITY.md](SECURITY.md); actualizările de dependențe sunt urmărite de Dependabot.
