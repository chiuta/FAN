# fan.fediverse.ro — ASFAN-Romania

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Sito statico dell’**ASFAN** (Associazione per lo Studio dei Fenomeni Aerospaziali Non Identificati), che riunisce i contenuti di `asfanufo.ro` (Joomla, ~210 articoli) e di `site.asfan.online` (documentazione integrale RO/EN). Senza cookie, senza tracciamento, GitHub Pages. Generatore proprio, senza dipendenze; **Node.js 24+**. Il modello: `string.fediverse.ro`.

- `content/posts`, `content/pages` — i contenuti (RO); `content/i18n/en/` — traduzioni EN riprese da site.asfan.online. I materiali senza una data nota hanno `dated: false` (la data non viene mostrata).
- Temi: **ASFAN** (predefinito, come site.asfan.online), **ASFANUFO** (classico, come asfanufo.ro) e i temi animati/a contrasto.
- `content/media-map.json` — le immagini restano collegate agli originali su asfanufo.ro; `npm run images` le scarica in `content/media` (eseguilo dal tuo computer, poi fai il commit).

```bash
npm run build:single   # index.html (file unico)
npm run build          # sito completo in dist/
npm run admin          # amministrazione locale
```
Pubblicazione: push su `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit con `alexio@trom.tf`. Licenza: Apache-2.0.

## Lingue (30)

Il sito esiste in 30 lingue, le stesse di string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cirillico), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (tataro di Crimea, latino), rmy (romani vlax), rue (ruteno), yi (yiddish, da destra a sinistra), eo, la, ja (giapponese), ko (coreano), zh (cinese semplificato). Ogni lingua ha il proprio indirizzo (`/<cod>/`, il rumeno resta alla radice), `hreflang` e sitemap. Il selettore della lingua si trova nell’intestazione (pannello inferiore con ricerca sul telefono), nel piè di pagina e nella barra laterale; la prima visita riceve un suggerimento discreto nella lingua del telefono, senza reindirizzamento automatico, e i link di lingua mantengono la pagina corrente.

- `single/i18n/langs.json` — il registro delle lingue (codice, nome nativo, BCP 47, `og:locale`, `dir`, se le date si scrivono in forma numerica).
- `single/i18n/<cod>.json` — l’interfaccia (≈500 testi, la chiave è il testo rumeno), il titolo, la descrizione, le etichette e il piè di pagina. Verifica: `node single/i18n/check.mjs` (chiavi mancanti o in più, sostituzioni `{0}`, lettere mescolate tra alfabeti).
- `content/i18n/<cod>/pages/*.md` e `content/i18n/<cod>/posts/*.md` — le pagine e gli articoli tradotti (stessi nomi di file che in RO). Senza una traduzione propria, il testo appare in inglese (poi in rumeno), con una nota e un link all’originale rumeno; le pagine-guida, la sitemap e l’RSS contengono solo ciò che è davvero tradotto.
- Che cosa è tradotto nelle 27 lingue aggiunte (ciò che non lo è appare in inglese, con una nota): tutta l’interfaccia (≈500 testi) e tutte le 27 pagine: le 9 pagine principali (chi siamo, direzione, segnala un avvistamento, link web, contatti, DDF, qualità, home, corso), le 10 pagine di sezione (notizie dall’estero, segnalazioni recenti, formazione UFO, indagini ASFAN, opinioni e ipotesi, contatti con E.T., eventi, storia, rivista RUFOR, film) e le 8 pagine di applicazioni e cataloghi (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). La pagina w26 e gli articoli restano in inglese: i 590 articoli esistono solo in rumeno, inglese e francese (nelle altre lingue si apre la versione inglese, poi quella rumena, con una nota).
- Per una nuova lingua: aggiungi la voce in `langs.json`, il dizionario `<cod>.json` e (facoltativo) le pagine; le lingue con un dizionario vengono attivate automaticamente alla compilazione.
- Le traduzioni delle lingue aggiunte in seguito sono state fatte con l’aiuto dell’IA e non sono state verificate da madrelingua (la nota appare nel pannello della lingua); le meno sicure: rmy, rue, crh, yi, hy, sq, eo, la, mentre ja, ko e zh sono le più recenti e non ancora riviste da madrelingua. Le correzioni si fanno direttamente nei file qui sopra.
- Giapponese, coreano e cinese: `single/search.js` vi cerca per sottostringhe (non ci sono spazi tra le parole) e accetta un solo carattere; l’enfasi (`*…*`) appare dritta e in grassetto, non in corsivo (classe `cj`, vedi `lib.mjs` e `single/extra.css`); i testi nascosti dei link esterni e dei video sono in `single/i18n/md.json`.

## Qualità e sicurezza

- La pagina ha una `Content-Security-Policy` con `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; gli script inline sono consentiti solo tramite hash SHA-256 (gli stili usano ancora `'unsafe-inline'`).
- Non imposta cookie; `localStorage` conserva solo le preferenze di aspetto e di vibrazione, in locale, nel browser. Senza analitiche e senza script di terze parti.
- Gli unici contenuti esterni incorporabili consentiti (`frame-src`): YouTube in modalità `youtube-nocookie`, `videos.trom.tf` e la mappa OpenStreetMap.
- Segnalazione delle vulnerabilità: [SECURITY.it.md](SECURITY.it.md); gli aggiornamenti delle dipendenze sono monitorati da Dependabot.
