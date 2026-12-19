# fan.fediverse.ro — ASFAN-Rumania

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Faqe interneti statike e **ASFAN**-it (Shoqata për Studimin e Dukurive të Paidentifikuara Ajrore dhe Hapësinore), që bashkon përmbajtjen e `asfanufo.ro` (Joomla, ~210 artikuj) dhe të `site.asfan.online` (dokumentim i plotë RO/EN). Pa cookies, pa gjurmim, GitHub Pages. Gjenerator i vetin, pa varësi; **Node.js 24+**. Modeli: `string.fediverse.ro`.

- `content/posts`, `content/pages` — përmbajtja (RO); `content/i18n/en/` — përkthime EN të marra nga site.asfan.online. Materialet pa datë të njohur kanë `dated: false` (data nuk shfaqet).
- Temat: **ASFAN** (e parazgjedhur, si site.asfan.online), **ASFANUFO** (klasike, si asfanufo.ro) dhe temat e animuara/me kontrast.
- `content/media-map.json` — imazhet mbeten të lidhura me origjinalet e asfanufo.ro; `npm run images` i shkarkon në `content/media` (ekzekutoje nga kompjuteri yt, pastaj bëj commit).

```bash
npm run build:single   # index.html (një skedar)
npm run build          # faqja e plotë në dist/
npm run admin          # administrim lokal
```
Publikimi: push në `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit-et me `alexio@trom.tf`. Licenca: Apache-2.0.

## Gjuhët (30)

Faqja ekziston në 30 gjuhë, të njëjtat si string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cirilik), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (tatarishte e Krimesë, latinisht), rmy (romanishte vllahe), rue (rusinisht), yi (jidish, nga e djathta në të majtë), eo, la, ja (japonisht), ko (koreanisht), zh (kinezisht e thjeshtuar). Çdo gjuhë ka adresën e vet (`/<cod>/`, rumanishtja mbetet në rrënjë), `hreflang` dhe hartë të faqes. Zgjedhësi i gjuhës ndodhet në kokë (në telefon, një panel poshtë me kërkim), në fund të faqes dhe në shiritin anësor; vizita e parë merr një sugjerim diskret në gjuhën e telefonit, pa ridrejtim automatik, ndërsa lidhjet e gjuhës e ruajnë faqen aktuale.

- `single/i18n/langs.json` — regjistri i gjuhëve (kodi, emri i vetë gjuhës, BCP 47, `og:locale`, `dir`, nëse datat shkruhen numerikisht).
- `single/i18n/<cod>.json` — ndërfaqja (≈500 tekste, çelësi është teksti rumun), titulli, përshkrimi, etiketat dhe fundi i faqes. Kontrolli: `node single/i18n/check.mjs` (çelësa që mungojnë ose teprojnë, zëvendësime `{0}`, shkronja të përziera mes alfabeteve).
- `content/i18n/<cod>/pages/*.md` dhe `content/i18n/<cod>/posts/*.md` — faqet dhe artikujt e përkthyer (të njëjtat emra skedarësh si në RO). Pa përkthim të vet, teksti shfaqet në anglisht (pastaj në rumanisht), me një shënim dhe një lidhje me origjinalin rumun; faqet-udhëzues, harta e faqes dhe RSS përmbajnë vetëm atë që është përkthyer vërtet.
- Çfarë është përkthyer në 27 gjuhët e shtuara (ç’nuk është, shfaqet në anglisht, me shënim): e gjithë ndërfaqja (≈500 tekste) dhe të 27 faqet: 9 faqet kryesore (rreth shoqatës, drejtimi, raportoni një vëzhgim, lidhje, kontakt, DDF, cilësia, kryefaqja, kursi), 10 faqet-rubrika (lajme nga bota, raportimet e fundit, trajnim për UFO, hetimet e ASFAN-it, mendime dhe hipoteza, kontakte me E.T., ngjarje, historia, revista RUFOR, filma) dhe 8 faqet e aplikacioneve dhe katalogëve (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Faqja w26 dhe artikujt mbeten në anglisht: 590 artikujt ekzistojnë vetëm në rumanisht, anglisht dhe frëngjisht (në gjuhët e tjera hapet versioni anglisht, pastaj ai rumun, me shënim).
- Për një gjuhë të re: shtoni hyrjen në `langs.json`, fjalorin `<cod>.json` dhe (opsionalisht) faqet; gjuhët me fjalor aktivizohen automatikisht gjatë ndërtimit.
- Përkthimet e gjuhëve të shtuara më vonë janë bërë me ndihmën e inteligjencës artificiale dhe nuk janë kontrolluar nga folës amtarë (shënimi shfaqet në fletën e gjuhëve); më pak të sigurtat janë: rmy, rue, crh, yi, hy, sq, eo, la, ndërsa ja, ko dhe zh janë më të rejat dhe ende nuk i kanë shqyrtuar folës amtarë. Korrigjimet bëhen drejtpërdrejt në skedarët e mësipërm.
- Japonishtja, koreanishtja dhe kinezishtja: `single/search.js` kërkon në to sipas nënvargjeve (nuk ka hapësira mes fjalëve) dhe pranon një shkronjë të vetme; theksimi (`*…*`) shfaqet drejt dhe me të trasha, jo i pjerrët (klasa `cj`, shih `lib.mjs` dhe `single/extra.css`); tekstet e fshehura të lidhjeve të jashtme dhe të videove ndodhen në `single/i18n/md.json`.

## Cilësia dhe siguria

- Faqja ka një `Content-Security-Policy` me `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; skriptet inline lejohen vetëm me hash SHA-256 (stilet ende përdorin `'unsafe-inline'`).
- Nuk vendos cookies; `localStorage` ruan vetëm preferencat e pamjes dhe të dridhjes, lokalisht, në shfletues. Pa analitikë dhe pa skripte nga palë të treta.
- Të vetmet përfshirje të jashtme të lejuara (`frame-src`): YouTube në mënyrën `youtube-nocookie`, `videos.trom.tf` dhe harta OpenStreetMap.
- Raportimi i cenueshmërive: [SECURITY.sq.md](SECURITY.sq.md); përditësimet e varësive ndiqen nga Dependabot.
