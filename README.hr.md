# fan.fediverse.ro — ASFAN-Rumunjska

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statično web-mjesto udruge **ASFAN** (Udruga za proučavanje neidentificiranih zračnih i svemirskih pojava) koje objedinjuje sadržaj s `asfanufo.ro` (Joomla, ~210 članaka) i `site.asfan.online` (potpuna dokumentacija RO/EN). Bez kolačića, bez praćenja, GitHub Pages. Vlastiti generator, bez ovisnosti; **Node.js 24+**. Uzor: `string.fediverse.ro`.

- `content/posts`, `content/pages` — sadržaj (RO); `content/i18n/en/` — prijevodi na EN preuzeti sa site.asfan.online. Materijali bez poznatog datuma imaju `dated: false` (datum se ne prikazuje).
- Teme: **ASFAN** (zadana, kao site.asfan.online), **ASFANUFO** (klasična, kao asfanufo.ro) te animirane/kontrastne teme.
- `content/media-map.json` — slike ostaju povezane s izvornicima na asfanufo.ro; `npm run images` ih preuzima u `content/media` (pokrenite to na svom računalu, a zatim napravite commit).

```bash
npm run build:single   # index.html (jedna datoteka)
npm run build          # cijelo web-mjesto u dist/
npm run admin          # lokalna administracija
```
Objava: push na `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commitovi s `alexio@trom.tf`. Licencija: Apache-2.0.

## Jezici (30)

Web-mjesto postoji na 30 jezika, istih kao string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (ćirilica), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (krimskotatarski, latinica), rmy (vlaški romski), rue (rusinski), yi (jidiš, zdesna nalijevo), eo, la, ja (japanski), ko (korejski), zh (pojednostavljeni kineski). Svaki jezik ima vlastitu adresu (`/<cod>/`, rumunjski ostaje u korijenu), `hreflang` i kartu web-mjesta. Izbornik jezika nalazi se u zaglavlju (na telefonu donji panel s pretraživanjem), u podnožju i na bočnoj traci; pri prvom posjetu nudi se jezik telefona — nenametljivo, bez automatskog preusmjeravanja, a poveznice jezika zadržavaju trenutačnu stranicu.

- `single/i18n/langs.json` — registar jezika (kod, vlastiti naziv, BCP 47, `og:locale`, `dir`, zapisuju li se datumi brojčano).
- `single/i18n/<cod>.json` — sučelje (≈500 tekstova, ključ je rumunjski tekst), naslov, opis, oznake i podnožje. Provjera: `node single/i18n/check.mjs` (ključevi koji nedostaju ili su suvišni, zamjene `{0}`, slova pomiješana između pisama).
- `content/i18n/<cod>/pages/*.md` i `content/i18n/<cod>/posts/*.md` — prevedene stranice i članci (isti nazivi datoteka kao u RO). Bez vlastitog prijevoda tekst se prikazuje na engleskom (zatim na rumunjskom), uz napomenu i poveznicu na rumunjski izvornik; stranice-vodiči, karta web-mjesta i RSS sadrže samo ono što je doista prevedeno.
- Što je prevedeno na 27 dodanih jezika (ono čega nema prikazuje se na engleskom, uz napomenu): cijelo sučelje (≈500 tekstova) i svih 27 stranica: 9 glavnih stranica (o udruzi, uprava, prijavite opažanje, poveznice, kontakt, DDF, kvaliteta, početna, tečaj), 10 stranica-rubrika (vijesti iz svijeta, najnovije prijave, UFO obuka, istrage ASFAN-a, mišljenja i hipoteze, kontakti s E.T.-jem, događaji, povijest, časopis RUFOR, filmovi) i 8 stranica aplikacija i kataloga (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Stranica w26 i članci ostaju na engleskom: 590 članaka postoji samo na rumunjskom, engleskom i francuskom (na ostalim jezicima otvara se engleska verzija, zatim rumunjska, uz napomenu).
- Za novi jezik: dodajte unos u `langs.json`, rječnik `<cod>.json` i (po želji) stranice; jezici s rječnikom aktiviraju se automatski pri izgradnji.
- Prijevodi naknadno dodanih jezika napravljeni su uz pomoć umjetne inteligencije i nisu ih provjerili izvorni govornici (napomena se prikazuje u listu jezika); najmanje su sigurni: rmy, rue, crh, yi, hy, sq, eo, la, dok su ja, ko i zh najnoviji i izvorni ih govornici još nisu pregledali. Ispravci se unose izravno u gore navedene datoteke.
- Japanski, korejski i kineski: `single/search.js` u njima pretražuje po podnizovima (između riječi nema razmaka) i prihvaća jedan znak; isticanje (`*…*`) prikazuje se uspravno i podebljano, a ne kurzivom (klasa `cj`, vidi `lib.mjs` i `single/extra.css`); skriveni tekstovi vanjskih poveznica i videozapisa nalaze se u `single/i18n/md.json`.

## Kvaliteta i sigurnost

- Stranica ima `Content-Security-Policy` s `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; ugrađene skripte dopuštene su samo putem SHA-256 hasha (stilovi još koriste `'unsafe-inline'`).
- Ne postavlja kolačiće; `localStorage` čuva samo postavke izgleda i vibracije, lokalno u pregledniku. Bez analitike i bez skripti trećih strana.
- Jedina dopuštena vanjska ugrađivanja (`frame-src`): YouTube u načinu `youtube-nocookie`, `videos.trom.tf` i karta OpenStreetMap.
- Prijava ranjivosti: [SECURITY.hr.md](SECURITY.hr.md); ažuriranja ovisnosti prati Dependabot.
