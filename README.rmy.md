# fan.fediverse.ro — ASFAN-Rumunia

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statično sajto e **ASFAN** (Asociacija vaš o sikljovipen e nepinjarde aeriane thaj kosmikane fenomenengo), kaj kidel khetane so si ande `asfanufo.ro` (Joomla, ~210 artikuli) thaj ande `site.asfan.online` (sasti dokumentacija RO/EN). Bi cookies, bi dikhimasko pala tute, GitHub Pages. Korkoro generatoro, bi dependence; **Node.js 24+**. O model: `string.fediverse.ro`.

- `content/posts`, `content/pages` — so si ande (RO); `content/i18n/en/` — EN prevodi lende katar site.asfan.online. E materiali bi dikhli data si len `dated: false` (i data či sikavel pes).
- Teme: **ASFAN** (standardno, sar site.asfan.online), **ASFANUFO** (klasiko, sar asfanufo.ro) thaj e animirime/kontrastosko teme.
- `content/media-map.json` — e fotografije ačhen phandle le originalenca katar asfanufo.ro; `npm run images` salvisarel len ande `content/media` (kerdjol andar tiro kompjutero, pala kodo kere commit).

```bash
npm run build:single   # index.html (jekh fajlo)
npm run build          # sasto sajto ande dist/
npm run admin          # lokalno administraripen
```
Publikimo: push ando `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commiti le `alexio@trom.tf`. Licenca: Apache-2.0.

## Čhiba (30)

O sajto si ande 30 čhiba, e iste sar string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (kirilica), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (kirimsko tatarika, latinika), rmy (vlaxitiko romani), rue (rusinika), yi (idiš, katar o dešno karing o levo), eo, la, ja (japonika), ko (koreanika), zh (lokharde chinezika). Sako čhib si la peski adresa (`/<cod>/`, e rumunika ačhel ando koreno), `hreflang` thaj sajtosko hartija. O alosaripen e čhibjako si ando šero (pe telefono, tele paneli le rodipnaha), ando agor thaj ando paš paneli; o angluno avipen lel jekh sikavipen ande i čhib e telefonosko, bi automatikano bičhaldipen, thaj e linkura e čhibengere ačhaven i pagina kaj si akana.

- `single/i18n/langs.json` — o registro e čhibengo (kodo, o peskiro anav, BCP 47, `og:locale`, `dir`, ramon pes e datumi e numerenca vaj na).
- `single/i18n/<cod>.json` — o interfejso (≈500 teksturi, o ključi si o rumunikano teksto), o šeronav, o ramosaripen, e etiketi thaj o agor e paginako. Verifikaripen: `node single/i18n/check.mjs` (ključa so našti vaj so si but, e zamjene `{0}`, e literi chivde maškar e alfabeti).
- `content/i18n/<cod>/pages/*.md` thaj `content/i18n/<cod>/posts/*.md` — e paginengere thaj artikulengere prevodi (e isti anava e fajlengere sar ando RO). Bi peskiro prevodo, o teksto sikavel pes ando anglikano (pala kodo ando rumunikano), le nota thaj le linkosa ko rumunikano originalo; e pagine-vodiči, o hartija e sajtosko thaj o RSS si len numa so si čačes prevodime.
- So si prevodime ande e 27 čhiba so si thodine (so naj, sikavel pes ando anglikano, le nota): sa o interfejso (≈500 teksturi) thaj sa e 27 pagine: e 9 baredikhle pagine (pa ASFAN-Rumunia, konducerea, informin jek observacia, linkuri, kontakto, DDF, kalitate, kher, kursos), e 10 pagine-rubrike (stiri andar i lume, palutne raporte, educatsia pa UFO, investigaciile ASFAN, opinii thaj ipoteze, kontakturi le E.T., evenimente, istoria, revista RUFOR, filme) thaj e 8 pagine e aplikacijengere thaj e katalogengere (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). I pagina w26 thaj e artikuli ačhen ando anglikano: e 590 artikuli si numa ando rumunikano, anglikano thaj frantsuzikano (ande aver čhiba putrel pes i anglikani versija, pala kodo i rumunikani, le nota).
- Vaš jekh nevi čhib: thov o than ando `langs.json`, o lavustik `<cod>.json` thaj (sar kames) e pagine; e čhiba le lavustikosa aktivin pes korkoro kana kerdjol o build.
- E prevodi e čhibengere so si thodine palal si kerde le AI-ja thaj len na dikhle manuša save vorbin e čhiba sar dakiri čhib (e nota sikavel pes ando paneli e čhibengo); kodola so si ma-sigurne: rmy, rue, crh, yi, hy, sq, eo, la, a ja, ko thaj zh si e nevjende thaj akana ni dikhle katar manuša save vorbin len sar dakiri čhib. E korekture keren pes direkt ande e fajli so si opral.
- Japonika, koreanika thaj chinezika: `single/search.js` rodel ande lende pe kotora e lavengere (naj prazno than maškar e lava) thaj lel jekh simbolo; o akcento (`*…*`) sikavel pes ravno thaj debelo, na italiko (klasa `cj`, dikh `lib.mjs` thaj `single/extra.css`); e garade teksturi e avrutne linkurengere thaj e videjengere si ande `single/i18n/md.json`.

## Kvaliteta thaj sigurnost

- I pagina si la `Content-Security-Policy` le `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; e inline skripture si mukhle numa le hashosa SHA-256 (e stiluri xasnaren vi akana `'unsafe-inline'`).
- Či thovel cookies; `localStorage` ačhavel numa e parvardimata e dikhipnaske thaj e vibracijake, lokalnes, ando brauzero. Bi analitika thaj bi skripture katar avre.
- E jekhe mukhle avrutne ande-thodipena (`frame-src`): YouTube ando režimo `youtube-nocookie`, `videos.trom.tf` thaj i harta OpenStreetMap.
- Phenipen vaš e vulnerabilitati: [SECURITY.rmy.md](SECURITY.rmy.md); e nevjaripena e dependencengere dikhel len o Dependabot.
