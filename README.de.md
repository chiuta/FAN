# fan.fediverse.ro — ASFAN-Rumänien

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · **Deutsch** · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statische Website der **ASFAN** (Verein für die Erforschung unidentifizierter Luft- und Raumfahrtphänomene), die die Inhalte von `asfanufo.ro` (Joomla, ~210 Artikel) und `site.asfan.online` (vollständige Dokumentation RO/EN) zusammenführt. Ohne Cookies, ohne Tracking, GitHub Pages. Eigener Generator, ohne Abhängigkeiten; **Node.js 24+**. Das Vorbild: `string.fediverse.ro`.

- `content/posts`, `content/pages` — die Inhalte (RO); `content/i18n/en/` — EN-Übersetzungen, übernommen von site.asfan.online. Materialien ohne bekanntes Datum haben `dated: false` (das Datum wird nicht angezeigt).
- Themes: **ASFAN** (Standard, wie site.asfan.online), **ASFANUFO** (klassisch, wie asfanufo.ro) und die animierten/Kontrast-Themes.
- `content/media-map.json` — die Bilder bleiben mit den Originalen auf asfanufo.ro verknüpft; `npm run images` lädt sie nach `content/media` herunter (auf dem eigenen Rechner ausführen, dann committen).

```bash
npm run build:single   # index.html (Einzeldatei)
npm run build          # vollständige Website in dist/
npm run admin          # lokale Verwaltung
```
Veröffentlichung: Push auf `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commits mit `alexio@trom.tf`. Lizenz: Apache-2.0.

## Sprachen (30)

Die Website gibt es in 30 Sprachen, denselben wie string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (kyrillisch), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (Krimtatarisch, lateinisch), rmy (Vlax-Romani), rue (Russinisch), yi (Jiddisch, von rechts nach links), eo, la, ja (Japanisch), ko (Koreanisch), zh (vereinfachtes Chinesisch). Jede Sprache hat ihre eigene Adresse (`/<cod>/`, Rumänisch bleibt im Stammverzeichnis), `hreflang` und Sitemap. Die Sprachauswahl befindet sich in der Kopfzeile (auf dem Telefon ein unteres Blatt mit Suche), in der Fußzeile und in der Seitenleiste; der erste Besuch erhält einen dezenten Vorschlag in der Sprache des Telefons, ohne automatische Weiterleitung, und die Sprachlinks behalten die aktuelle Seite bei.

- `single/i18n/langs.json` — das Sprachregister (Code, Eigenbezeichnung, BCP 47, `og:locale`, `dir`, ob Daten numerisch geschrieben werden).
- `single/i18n/<cod>.json` — die Oberfläche (≈500 Texte, der Schlüssel ist der rumänische Text), der Titel, die Beschreibung, die Beschriftungen und die Fußzeile. Prüfung: `node single/i18n/check.mjs` (fehlende oder überzählige Schlüssel, `{0}`-Ersetzungen, zwischen Alphabeten vermischte Buchstaben).
- `content/i18n/<cod>/pages/*.md` und `content/i18n/<cod>/posts/*.md` — die übersetzten Seiten und Artikel (dieselben Dateinamen wie in RO). Ohne eigene Übersetzung erscheint der Text auf Englisch (dann auf Rumänisch), mit einem Hinweis und einem Link zum rumänischen Original; die Leitseiten, die Sitemap und der RSS-Feed enthalten nur, was wirklich übersetzt ist.
- Was in den 27 hinzugefügten Sprachen übersetzt ist (was fehlt, erscheint auf Englisch, mit Hinweis): die gesamte Oberfläche (≈500 Texte) und alle 27 Seiten: die 9 Hauptseiten (Über uns, Vorstand, Sichtung melden, Weblinks, Kontakt, DDF, Qualität, Startseite, Kurs), die 10 Rubrikseiten (internationale Nachrichten, aktuelle Meldungen, UFO-Schulung, ASFAN-Untersuchungen, Meinungen und Hypothesen, E.T.-Kontakte, Veranstaltungen, Geschichte, Zeitschrift RUFOR, Filme) und die 8 Seiten für Anwendungen und Kataloge (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Die Seite w26 und die Artikel bleiben auf Englisch: Die 590 Artikel gibt es nur auf Rumänisch, Englisch und Französisch (in den anderen Sprachen öffnet sich die englische Fassung, dann die rumänische, mit Hinweis).
- Für eine neue Sprache: den Eintrag in `langs.json`, das Wörterbuch `<cod>.json` und (optional) die Seiten hinzufügen; Sprachen mit Wörterbuch werden beim Build automatisch aktiviert.
- Die Übersetzungen der später hinzugefügten Sprachen wurden mit Hilfe von KI erstellt und nicht von Muttersprachlern geprüft (der Hinweis erscheint im Sprachblatt); am unsichersten sind: rmy, rue, crh, yi, hy, sq, eo, la, während ja, ko und zh die neuesten und noch nicht von Muttersprachlern überprüft sind. Korrekturen erfolgen direkt in den oben genannten Dateien.
- Japanisch, Koreanisch und Chinesisch: `single/search.js` sucht darin nach Teilzeichenfolgen (zwischen den Wörtern gibt es keine Leerzeichen) und akzeptiert ein einzelnes Zeichen; die Hervorhebung (`*…*`) erscheint aufrecht und fett, nicht kursiv (Klasse `cj`, siehe `lib.mjs` und `single/extra.css`); die versteckten Texte externer Links und Videos stehen in `single/i18n/md.json`.

## Qualität und Sicherheit

- Die Seite hat eine `Content-Security-Policy` mit `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; Inline-Skripte sind nur per SHA-256-Hash erlaubt (Stile verwenden noch `'unsafe-inline'`).
- Sie setzt keine Cookies; `localStorage` speichert nur Darstellungs- und Vibrationseinstellungen, lokal im Browser. Keine Analysen und keine Skripte von Dritten.
- Die einzigen erlaubten externen Einbettungen (`frame-src`): YouTube im Modus `youtube-nocookie`, `videos.trom.tf` und die OpenStreetMap-Karte.
- Schwachstellen melden: [SECURITY.de.md](SECURITY.de.md); Abhängigkeits-Updates werden von Dependabot verfolgt.
