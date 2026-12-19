# fan.fediverse.ro — ASFAN-Rumunia

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Statyczna strona **ASFAN** (Stowarzyszenia Badań nad Niezidentyfikowanymi Zjawiskami Lotniczymi i Kosmicznymi), która łączy treści z `asfanufo.ro` (Joomla, ~210 artykułów) i `site.asfan.online` (pełna dokumentacja RO/EN). Bez cookies, bez śledzenia, GitHub Pages. Własny generator, bez zależności; **Node.js 24+**. Wzorzec: `string.fediverse.ro`.

- `content/posts`, `content/pages` — treść (RO); `content/i18n/en/` — tłumaczenia EN przejęte z site.asfan.online. Materiały bez znanej daty mają `dated: false` (data nie jest wyświetlana).
- Motywy: **ASFAN** (domyślny, jak na site.asfan.online), **ASFANUFO** (klasyczny, jak na asfanufo.ro) oraz motywy animowane/kontrastowe.
- `content/media-map.json` — obrazy pozostają powiązane z oryginałami na asfanufo.ro; `npm run images` pobiera je do `content/media` (uruchom to na własnym komputerze, a następnie zrób commit).

```bash
npm run build:single   # index.html (jeden plik)
npm run build          # pełna witryna w dist/
npm run admin          # lokalna administracja
```
Publikacja: push do `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commity z `alexio@trom.tf`. Licencja: Apache-2.0.

## Języki (30)

Witryna istnieje w 30 językach, tych samych co string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cyrylica), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (krymskotatarski, alfabet łaciński), rmy (romski wlaski), rue (rusiński), yi (jidysz, od prawej do lewej), eo, la, ja (japoński), ko (koreański), zh (chiński uproszczony). Każdy język ma własny adres (`/<cod>/`, rumuński pozostaje w katalogu głównym), `hreflang` i mapę witryny. Selektor języka znajduje się w nagłówku (na telefonie — dolny panel z wyszukiwaniem), w stopce i na pasku bocznym; przy pierwszej wizycie pojawia się dyskretna sugestia w języku telefonu, bez automatycznego przekierowania, a odnośniki językowe zachowują bieżącą stronę.

- `single/i18n/langs.json` — rejestr języków (kod, nazwa własna, BCP 47, `og:locale`, `dir`, czy daty zapisuje się liczbowo).
- `single/i18n/<cod>.json` — interfejs (≈500 tekstów, kluczem jest tekst rumuński), tytuł, opis, etykiety i stopka. Weryfikacja: `node single/i18n/check.mjs` (brakujące lub nadmiarowe klucze, podstawienia `{0}`, litery pomieszane między alfabetami).
- `content/i18n/<cod>/pages/*.md` i `content/i18n/<cod>/posts/*.md` — przetłumaczone strony i artykuły (te same nazwy plików co w RO). Bez własnego tłumaczenia tekst pojawia się po angielsku (potem po rumuńsku), z adnotacją i odnośnikiem do rumuńskiego oryginału; strony-przewodniki, mapa witryny i RSS zawierają tylko to, co naprawdę przetłumaczono.
- Co jest przetłumaczone w 27 dodanych językach (czego nie ma, pojawia się po angielsku, z adnotacją): cały interfejs (≈500 tekstów) i wszystkie 27 stron: 9 stron głównych (o stowarzyszeniu, zarząd, zgłoś obserwację, linki, kontakt, DDF, jakość, strona główna, kurs), 10 stron-działów (wiadomości ze świata, najnowsze zgłoszenia, szkolenie UFO, badania ASFAN, opinie i hipotezy, kontakty z E.T., wydarzenia, historia, czasopismo RUFOR, filmy) oraz 8 stron aplikacji i katalogów (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Strona w26 i artykuły pozostają po angielsku: 590 artykułów istnieje tylko po rumuńsku, angielsku i francusku (w pozostałych językach otwiera się wersja angielska, potem rumuńska, z adnotacją).
- Dla nowego języka: dodaj wpis w `langs.json`, słownik `<cod>.json` i (opcjonalnie) strony; języki ze słownikiem są aktywowane automatycznie podczas budowania.
- Tłumaczenia języków dodanych później wykonano przy pomocy AI i nie zostały sprawdzone przez rodzimych użytkowników języka (adnotacja pojawia się w arkuszu języków); najmniej pewne są: rmy, rue, crh, yi, hy, sq, eo, la, natomiast ja, ko i zh są najnowsze i nie przejrzeli ich jeszcze rodzimi użytkownicy. Poprawki wprowadza się bezpośrednio w wymienionych wyżej plikach.
- Japoński, koreański i chiński: `single/search.js` wyszukuje w nich po podciągach (między słowami nie ma spacji) i przyjmuje pojedynczy znak; wyróżnienie (`*…*`) jest wyświetlane prosto i pogrubione, a nie kursywą (klasa `cj`, zob. `lib.mjs` i `single/extra.css`); ukryte teksty linków zewnętrznych i filmów znajdują się w `single/i18n/md.json`.

## Jakość i bezpieczeństwo

- Strona ma `Content-Security-Policy` z `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; skrypty inline są dozwolone tylko przez hash SHA-256 (style nadal używają `'unsafe-inline'`).
- Nie ustawia cookies; w `localStorage` zapisywane są tylko preferencje wyglądu i wibracji, lokalnie, w przeglądarce. Bez analityki i bez skryptów firm trzecich.
- Jedyne dozwolone zewnętrzne osadzenia (`frame-src`): YouTube w trybie `youtube-nocookie`, `videos.trom.tf` i mapa OpenStreetMap.
- Zgłaszanie podatności: [SECURITY.pl.md](SECURITY.pl.md); aktualizacje zależności śledzi Dependabot.
