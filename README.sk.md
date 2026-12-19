# fan.fediverse.ro — ASFAN-Rumunsko

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statický web **ASFAN** (Spolku na štúdium neidentifikovaných leteckých a kozmických javov), ktorý združuje obsah `asfanufo.ro` (Joomla, ~210 článkov) a `site.asfan.online` (úplná dokumentácia RO/EN). Bez cookies, bez sledovania, GitHub Pages. Vlastný generátor, bez závislostí; **Node.js 24+**. Vzor: `string.fediverse.ro`.

- `content/posts`, `content/pages` — obsah (RO); `content/i18n/en/` — preklady EN prevzaté zo site.asfan.online. Materiály bez známeho dátumu majú `dated: false` (dátum sa nezobrazuje).
- Motívy: **ASFAN** (predvolený, ako site.asfan.online), **ASFANUFO** (klasický, ako asfanufo.ro) a animované/kontrastné motívy.
- `content/media-map.json` — obrázky zostávajú prepojené s originálmi na asfanufo.ro; `npm run images` ich stiahne do `content/media` (spustite to na svojom počítači a potom urobte commit).

```bash
npm run build:single   # index.html (jeden súbor)
npm run build          # kompletný web v dist/
npm run admin          # lokálna administrácia
```
Publikovanie: push do `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commity s `alexio@trom.tf`. Licencia: Apache-2.0.

## Jazyky (30)

Web existuje v 30 jazykoch, rovnakých ako string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cyrilika), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (krymskotatárčina, latinka), rmy (vlašská rómčina), rue (rusínčina), yi (jidiš, sprava doľava), eo, la, ja (japončina), ko (kórejčina), zh (zjednodušená čínština). Každý jazyk má vlastnú adresu (`/<cod>/`, rumunčina zostáva v koreni), `hreflang` a mapu webu. Prepínač jazyka je v hlavičke (na telefóne spodný panel s vyhľadávaním), v pätičke a v bočnom paneli; pri prvej návšteve sa ponúkne jazyk telefónu — nenápadne, bez automatického presmerovania, a odkazy na jazyky zachovávajú aktuálnu stránku.

- `single/i18n/langs.json` — register jazykov (kód, vlastný názov, BCP 47, `og:locale`, `dir`, či sa dátumy zapisujú číselne).
- `single/i18n/<cod>.json` — rozhranie (≈500 textov, kľúčom je rumunský text), názov, popis, štítky a pätička. Kontrola: `node single/i18n/check.mjs` (chýbajúce alebo nadbytočné kľúče, substitúcie `{0}`, písmená zmiešané medzi abecedami).
- `content/i18n/<cod>/pages/*.md` a `content/i18n/<cod>/posts/*.md` — preložené stránky a články (rovnaké názvy súborov ako v RO). Bez vlastného prekladu sa text zobrazí po anglicky (potom po rumunsky), s poznámkou a odkazom na rumunský originál; stránky-sprievodcovia, mapa webu a RSS obsahujú len to, čo je naozaj preložené.
- Čo je preložené do 27 pridaných jazykov (čo chýba, zobrazí sa po anglicky, s poznámkou): celé rozhranie (≈500 textov) a všetkých 27 stránok: 9 hlavných stránok (o spolku, vedenie, nahlásiť pozorovanie, odkazy, kontakt, DDF, kvalita, domov, kurz), 10 stránok-rubrík (správy zo sveta, najnovšie hlásenia, školenie UFO, vyšetrovania ASFAN, názory a hypotézy, kontakty s E.T., udalosti, história, časopis RUFOR, filmy) a 8 stránok aplikácií a katalógov (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Stránka w26 a články zostávajú po anglicky: 590 článkov existuje len po rumunsky, anglicky a francúzsky (v ostatných jazykoch sa otvorí anglická verzia, potom rumunská, s poznámkou).
- Pre nový jazyk: pridajte záznam do `langs.json`, slovník `<cod>.json` a (voliteľne) stránky; jazyky so slovníkom sa pri zostavení aktivujú automaticky.
- Preklady neskôr pridaných jazykov vznikli s pomocou AI a neskontrolovali ich rodení hovoriaci (poznámka sa zobrazuje v paneli jazykov); najmenej isté sú: rmy, rue, crh, yi, hy, sq, eo, la, zatiaľ čo ja, ko a zh sú najnovšie a rodení hovoriaci ich zatiaľ neprezreli. Opravy sa robia priamo vo vyššie uvedených súboroch.
- Japončina, kórejčina a čínština: `single/search.js` v nich vyhľadáva podľa podreťazcov (medzi slovami nie sú medzery) a prijíma jediný znak; zvýraznenie (`*…*`) sa zobrazuje vzpriamene a tučne, nie kurzívou (trieda `cj`, pozri `lib.mjs` a `single/extra.css`); skryté texty externých odkazov a videí sú v `single/i18n/md.json`.

## Kvalita a bezpečnosť

- Stránka má `Content-Security-Policy` s `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; inline skripty sú povolené iba pomocou hashu SHA-256 (štýly stále používajú `'unsafe-inline'`).
- Nenastavuje cookies; `localStorage` uchováva iba predvoľby vzhľadu a vibrácií, lokálne v prehliadači. Bez analytiky a bez skriptov tretích strán.
- Jediné povolené externé vloženia (`frame-src`): YouTube v režime `youtube-nocookie`, `videos.trom.tf` a mapa OpenStreetMap.
- Hlásenie zraniteľností: [SECURITY.sk.md](SECURITY.sk.md); aktualizácie závislostí sleduje Dependabot.
