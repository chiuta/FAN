# fan.fediverse.ro — ASFAN-Románia

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Az **ASFAN** (Azonosítatlan Légi és Űrjelenségeket Tanulmányozó Egyesület) statikus webhelye, amely egyesíti az `asfanufo.ro` (Joomla, ~210 cikk) és a `site.asfan.online` (teljes RO/EN dokumentáció) tartalmát. Sütik nélkül, követés nélkül, GitHub Pages. Saját generátor, függőségek nélkül; **Node.js 24+**. A minta: `string.fediverse.ro`.

- `content/posts`, `content/pages` — a tartalom (RO); `content/i18n/en/` — a site.asfan.online oldalról átvett EN fordítások. Az ismert dátum nélküli anyagoknál `dated: false` szerepel (a dátum nem jelenik meg).
- Témák: **ASFAN** (alapértelmezett, mint a site.asfan.online), **ASFANUFO** (klasszikus, mint az asfanufo.ro) és az animált/kontrasztos témák.
- `content/media-map.json` — a képek továbbra is az asfanufo.ro eredetijeihez kapcsolódnak; az `npm run images` letölti őket a `content/media` mappába (a saját számítógépedről futtasd, majd commitolj).

```bash
npm run build:single   # index.html (egyetlen fájl)
npm run build          # teljes webhely a dist/ mappában
npm run admin          # helyi adminisztráció
```
Közzététel: push a `main` ágra → GitHub Actions. `CNAME`: `fan.fediverse.ro`. A commitok az `alexio@trom.tf` azonosítóval készülnek. Licenc: Apache-2.0.

## Nyelvek (30)

A webhely 30 nyelven érhető el, ugyanazokon, mint a string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cirill), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (krími tatár, latin), rmy (vlah romani), rue (ruszin), yi (jiddis, jobbról balra), eo, la, ja (japán), ko (koreai), zh (egyszerűsített kínai). Minden nyelvnek saját címe van (`/<cod>/`, a román a gyökérben marad), `hreflang` és oldaltérkép. A nyelvválasztó a fejlécben (telefonon alsó lap kereséssel), a láblécben és az oldalsávban található; az első látogatás diszkrét javaslatot kap a telefon nyelvén, automatikus átirányítás nélkül, a nyelvi hivatkozások pedig megőrzik az aktuális oldalt.

- `single/i18n/langs.json` — a nyelvek nyilvántartása (kód, saját név, BCP 47, `og:locale`, `dir`, a dátumok számokkal íródnak-e).
- `single/i18n/<cod>.json` — a felület (≈500 szöveg, a kulcs a román szöveg), a cím, a leírás, a címkék és a lábléc. Ellenőrzés: `node single/i18n/check.mjs` (hiányzó vagy felesleges kulcsok, `{0}` helyettesítések, ábécék között összekevert betűk).
- `content/i18n/<cod>/pages/*.md` és `content/i18n/<cod>/posts/*.md` — a lefordított oldalak és cikkek (ugyanazok a fájlnevek, mint RO-ban). Saját fordítás nélkül a szöveg angolul (majd románul) jelenik meg, megjegyzéssel és a román eredetire mutató hivatkozással; az útmutató oldalak, az oldaltérkép és az RSS csak azt tartalmazzák, ami valóban le van fordítva.
- Mi van lefordítva a 27 hozzáadott nyelven (ami nincs, az angolul jelenik meg, megjegyzéssel): a teljes felület (≈500 szöveg) és mind a 27 oldal: a 9 főoldal (az egyesületről, vezetőség, észlelés bejelentése, webes hivatkozások, kapcsolat, DDF, minőség, kezdőlap, tanfolyam), a 10 rovatoldal (nemzetközi hírek, friss jelentések, UFO-képzés, ASFAN-vizsgálatok, vélemények és hipotézisek, E.T.-kapcsolatok, események, történelem, RUFOR folyóirat, filmek) és az alkalmazások és katalógusok 8 oldala (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). A w26 oldal és a cikkek angolul maradnak: az 590 cikk csak románul, angolul és franciául létezik (a többi nyelven az angol változat nyílik meg, majd a román, megjegyzéssel).
- Új nyelvhez: add hozzá a bejegyzést a `langs.json` fájlban, a `<cod>.json` szótárat és (opcionálisan) az oldalakat; a szótárral rendelkező nyelvek a buildkor automatikusan aktiválódnak.
- A később hozzáadott nyelvek fordításai mesterséges intelligencia segítségével készültek, és anyanyelvi beszélők nem ellenőrizték őket (a megjegyzés a nyelvlapon jelenik meg); a legkevésbé biztosak: rmy, rue, crh, yi, hy, sq, eo, la, míg a ja, ko és zh a legújabbak, és anyanyelvi beszélők még nem nézték át őket. A javításokat közvetlenül a fenti fájlokban kell elvégezni.
- Japán, koreai és kínai: a `single/search.js` részkarakterláncok alapján keres bennük (a szavak között nincs szóköz), és egyetlen karaktert is elfogad; a kiemelés (`*…*`) egyenesen és félkövéren jelenik meg, nem dőlten (`cj` osztály, lásd `lib.mjs` és `single/extra.css`); a külső hivatkozások és a videók rejtett szövegei a `single/i18n/md.json` fájlban vannak.

## Minőség és biztonság

- Az oldal `Content-Security-Policy` szabályzata: `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; az inline szkriptek csak SHA-256 hash-sel engedélyezettek (a stílusok még használják az `'unsafe-inline'` értéket).
- Nem állít be sütiket; a `localStorage` csak megjelenési és rezgési beállításokat őriz, helyben, a böngészőben. Nincs analitika és nincsenek harmadik féltől származó szkriptek.
- Az egyetlen engedélyezett külső beágyazás (`frame-src`): a YouTube `youtube-nocookie` módban, a `videos.trom.tf` és az OpenStreetMap térkép.
- Sebezhetőségek jelentése: [SECURITY.hu.md](SECURITY.hu.md); a függőségfrissítéseket a Dependabot követi.
