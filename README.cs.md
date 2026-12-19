# fan.fediverse.ro — ASFAN-Rumunsko

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statický web **ASFAN** (Spolku pro studium neidentifikovaných leteckých a kosmických jevů), který sdružuje obsah `asfanufo.ro` (Joomla, ~210 článků) a `site.asfan.online` (úplná dokumentace RO/EN). Bez cookies, bez sledování, GitHub Pages. Vlastní generátor, bez závislostí; **Node.js 24+**. Vzor: `string.fediverse.ro`.

- `content/posts`, `content/pages` — obsah (RO); `content/i18n/en/` — překlady EN převzaté ze site.asfan.online. Materiály bez známého data mají `dated: false` (datum se nezobrazuje).
- Motivy: **ASFAN** (výchozí, jako site.asfan.online), **ASFANUFO** (klasický, jako asfanufo.ro) a animované/kontrastní motivy.
- `content/media-map.json` — obrázky zůstávají propojené s originály na asfanufo.ro; `npm run images` je stáhne do `content/media` (spusťte to na svém počítači a pak proveďte commit).

```bash
npm run build:single   # index.html (jeden soubor)
npm run build          # kompletní web v dist/
npm run admin          # místní administrace
```
Publikování: push do `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commity s `alexio@trom.tf`. Licence: Apache-2.0.

## Jazyky (30)

Web existuje ve 30 jazycích, stejných jako string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cyrilice), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (krymskotatarština, latinka), rmy (vlašská romština), rue (rusínština), yi (jidiš, zprava doleva), eo, la, ja (japonština), ko (korejština), zh (zjednodušená čínština). Každý jazyk má vlastní adresu (`/<cod>/`, rumunština zůstává v kořeni), `hreflang` a mapu webu. Přepínač jazyka je v záhlaví (na telefonu spodní panel s vyhledáváním), v zápatí a v postranním panelu; při první návštěvě se nabídne jazyk telefonu — nenápadně, bez automatického přesměrování, a odkazy na jazyky zachovávají aktuální stránku.

- `single/i18n/langs.json` — registr jazyků (kód, vlastní název, BCP 47, `og:locale`, `dir`, zda se data zapisují číselně).
- `single/i18n/<cod>.json` — rozhraní (≈500 textů, klíčem je rumunský text), název, popis, štítky a zápatí. Kontrola: `node single/i18n/check.mjs` (chybějící nebo přebytečné klíče, substituce `{0}`, písmena promíchaná mezi abecedami).
- `content/i18n/<cod>/pages/*.md` a `content/i18n/<cod>/posts/*.md` — přeložené stránky a články (stejné názvy souborů jako v RO). Bez vlastního překladu se text zobrazí anglicky (pak rumunsky), s poznámkou a odkazem na rumunský originál; stránky-průvodci, mapa webu a RSS obsahují jen to, co je skutečně přeloženo.
- Co je přeloženo do 27 přidaných jazyků (co chybí, se zobrazí anglicky, s poznámkou): celé rozhraní (≈500 textů) a všech 27 stránek: 9 hlavních stránek (o spolku, vedení, nahlásit pozorování, odkazy, kontakt, DDF, kvalita, domů, kurz), 10 stránek-rubrik (zprávy ze světa, nejnovější hlášení, školení UFO, šetření ASFAN, názory a hypotézy, kontakty s E.T., události, historie, časopis RUFOR, filmy) a 8 stránek aplikací a katalogů (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Stránka w26 a články zůstávají anglicky: 590 článků existuje jen rumunsky, anglicky a francouzsky (v ostatních jazycích se otevře anglická verze, pak rumunská, s poznámkou).
- Pro nový jazyk: přidejte záznam do `langs.json`, slovník `<cod>.json` a (volitelně) stránky; jazyky se slovníkem se při sestavení aktivují automaticky.
- Překlady později přidaných jazyků vznikly s pomocí AI a nezkontrolovali je rodilí mluvčí (poznámka se zobrazuje v panelu jazyků); nejméně jisté jsou: rmy, rue, crh, yi, hy, sq, eo, la, zatímco ja, ko a zh jsou nejnovější a rodilí mluvčí je zatím neprošli. Opravy se provádějí přímo ve výše uvedených souborech.
- Japonština, korejština a čínština: `single/search.js` v nich vyhledává podle podřetězců (mezi slovy nejsou mezery) a přijímá jediný znak; zvýraznění (`*…*`) se zobrazuje vzpřímeně a tučně, nikoli kurzívou (třída `cj`, viz `lib.mjs` a `single/extra.css`); skryté texty externích odkazů a videí jsou v `single/i18n/md.json`.

## Kvalita a bezpečnost

- Stránka má `Content-Security-Policy` s `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; inline skripty jsou povoleny pouze pomocí hashe SHA-256 (styly stále používají `'unsafe-inline'`).
- Nenastavuje cookies; `localStorage` uchovává jen předvolby vzhledu a vibrací, lokálně v prohlížeči. Bez analytiky a bez skriptů třetích stran.
- Jediná povolená externí vložení (`frame-src`): YouTube v režimu `youtube-nocookie`, `videos.trom.tf` a mapa OpenStreetMap.
- Hlášení zranitelností: [SECURITY.cs.md](SECURITY.cs.md); aktualizace závislostí sleduje Dependabot.
