# fan.fediverse.ro — ASFAN-Rumanio

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statika retejo de **ASFAN** (Asocio por la Studado de Nekonataj Aeraj kaj Spacaj Fenomenoj), kiu kunigas la enhavon de `asfanufo.ro` (Joomla, ~210 artikoloj) kaj de `site.asfan.online` (plena dokumentaro RO/EN). Sen kuketoj, sen spurado, GitHub Pages. Propra generilo, sen dependecoj; **Node.js 24+**. La modelo: `string.fediverse.ro`.

- `content/posts`, `content/pages` — la enhavo (RO); `content/i18n/en/` — tradukoj EN prenitaj el site.asfan.online. Materialoj sen konata dato havas `dated: false` (la dato ne montriĝas).
- Temoj: **ASFAN** (implicita, kiel site.asfan.online), **ASFANUFO** (klasika, kiel asfanufo.ro) kaj la animaciaj/kontrastaj temoj.
- `content/media-map.json` — la bildoj restas ligitaj al la originaloj ĉe asfanufo.ro; `npm run images` elŝutas ilin en `content/media` (rulu ĝin de via propra komputilo, poste faru commit).

```bash
npm run build:single   # index.html (unu dosiero)
npm run build          # plena retejo en dist/
npm run admin          # loka administrado
```
Publikigo: push al `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit-oj kun `alexio@trom.tf`. Licenco: Apache-2.0.

## Lingvoj (30)

La retejo ekzistas en 30 lingvoj, la samaj kiel string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cirila), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (krime-tatara, latina), rmy (romaa, vlaĥa), rue (rusina), yi (jida, de dekstre maldekstren), eo, la, ja (japana), ko (korea), zh (simpligita ĉina). Ĉiu lingvo havas sian propran adreson (`/<cod>/`, la rumana restas ĉe la radiko), `hreflang` kaj retejmapon. La lingva elektilo troviĝas en la kaplinio (sur telefono — malsupra folio kun serĉo), en la piedlinio kaj en la flanka breto; la unua vizito ricevas diskretan sugeston en la lingvo de la telefono, sen aŭtomata alidirektado, kaj la lingvaj ligiloj konservas la nunan paĝon.

- `single/i18n/langs.json` — la lingva registro (kodo, propra nomo, BCP 47, `og:locale`, `dir`, ĉu datoj estas skribataj nombre).
- `single/i18n/<cod>.json` — la interfaco (≈500 tekstoj, la ŝlosilo estas la rumana teksto), la titolo, la priskribo, la etikedoj kaj la piedlinio. Kontrolo: `node single/i18n/check.mjs` (mankantaj aŭ superfluaj ŝlosiloj, anstataŭigoj `{0}`, literoj miksitaj inter alfabetoj).
- `content/i18n/<cod>/pages/*.md` kaj `content/i18n/<cod>/posts/*.md` — la tradukitaj paĝoj kaj artikoloj (samaj dosiernomoj kiel en RO). Sen propra traduko la teksto aperas en la angla (poste en la rumana), kun noto kaj ligilo al la rumana originalo; la gvidaj paĝoj, la retejmapo kaj la RSS enhavas nur tion, kio vere estas tradukita.
- Kio estas tradukita en la 27 aldonitaj lingvoj (kio ne, aperas en la angla, kun noto): la tuta interfaco (≈500 tekstoj) kaj ĉiuj 27 paĝoj: la 9 ĉefaj paĝoj (pri ni, gvidantaro, raportu observon, ligiloj, kontakto, DDF, kvalito, hejmo, kurso), la 10 sekciaj paĝoj (novaĵoj el la mondo, lastaj raportoj, edukado pri UFO, esploroj de ASFAN, opinioj kaj hipotezoj, kontaktoj kun E.T., eventoj, historio, revuo RUFOR, filmoj) kaj la 8 paĝoj de aplikaĵoj kaj katalogoj (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). La paĝo w26 kaj la artikoloj restas en la angla: la 590 artikoloj ekzistas nur en la rumana, angla kaj franca (en la aliaj lingvoj malfermiĝas la angla versio, poste la rumana, kun noto).
- Por nova lingvo: aldonu la enskribon en `langs.json`, la vortaron `<cod>.json` kaj (laŭvole) la paĝojn; lingvoj kun vortaro aktiviĝas aŭtomate dum la konstruo.
- La tradukoj de la poste aldonitaj lingvoj estis faritaj helpe de artefarita inteligento kaj ne estis kontrolitaj de denaskaj parolantoj (la noto aperas en la lingva folio); la plej malcertaj estas: rmy, rue, crh, yi, hy, sq, eo, la, dum ja, ko kaj zh estas la plej novaj kaj ankoraŭ ne reviziitaj de denaskuloj. Korektoj estas faritaj rekte en la supraj dosieroj.
- Japana, korea kaj ĉina: `single/search.js` serĉas en ili laŭ subĉenoj (inter vortoj ne estas spacoj) kaj akceptas unusolan signon; la emfazo (`*…*`) aperas rekta kaj grasa, ne kursiva (klaso `cj`, vidu `lib.mjs` kaj `single/extra.css`); la kaŝitaj tekstoj de eksteraj ligiloj kaj videoj troviĝas en `single/i18n/md.json`.

## Kvalito kaj sekureco

- La paĝo havas `Content-Security-Policy` kun `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; enliniaj skriptoj estas permesataj nur per SHA-256-haŝo (la stiloj ankoraŭ uzas `'unsafe-inline'`).
- Ĝi ne metas kuketojn; `localStorage` konservas nur preferojn pri aspekto kaj vibrado, loke, en la retumilo. Sen analizo kaj sen triaj skriptoj.
- La solaj permesataj eksteraj enigoj (`frame-src`): YouTube en la reĝimo `youtube-nocookie`, `videos.trom.tf` kaj la mapo de OpenStreetMap.
- Raportado de vundeblecoj: [SECURITY.eo.md](SECURITY.eo.md); ĝisdatigojn de dependecoj sekvas Dependabot.
