# fan.fediverse.ro — ASFAN-Romaniya

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

**ASFAN**’nıñ (Tanılmağan Ava ve Kosmik Hadiselerni Tedqiq Etüv Cemiyeti) statik saytı; `asfanufo.ro` (Joomla, ~210 maqale) ve `site.asfan.online` (RO/EN tam vesiqalar) mündericesini bir yerge cem ete. Cookie yoq, taqip yoq, GitHub Pages. Öz generatorı, bağlılıq yoq; **Node.js 24+**. Nümüne: `string.fediverse.ro`.

- `content/posts`, `content/pages` — müderice (RO); `content/i18n/en/` — site.asfan.online saytından alınğan EN tercümeleri. Belli bir tarihi olmağan materialler `dated: false` qullana (tarih kösterilmey).
- Temalar: **ASFAN** (standart, site.asfan.online kibi), **ASFANUFO** (klassik, asfanufo.ro kibi) ve animatsiyalı/yüksek qontrastlı temalar.
- `content/media-map.json` — resimler asfanufo.ro saytındaki aslına bağlı qala; `npm run images` olarnı `content/media` ğa endire (bunı öz kompyuteriñizde çalıştırıñız, soñra commit yapıñız).

```bash
npm run build:single   # index.html (bir dosya)
npm run build          # tam sayt dist/ içinde
npm run admin          # yerli idare
```
Neşir: `main` şubesine push → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit’ler `alexio@trom.tf` ile yapıla. Litsenziya: Apache-2.0.

## Tiller (30)

Sayt 30 tilde bar, olar string.fediverse.ro ile aynı: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (kirilitsa), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (Qırımtatar, Latin), rmy (vlah romani), rue (rusin), yi (idiş, oñdan solğa), eo, la, ja (yapon), ko (koreyce), zh (sadeleştirilgen çin). Er tilniñ öz adresi (`/<cod>/`, romen tili kökte qala), `hreflang` ve sayt haritası bar. Til saylavı başlıqta (telefonda alttaki panel, qıdırıv ile), alt qısımda ve yan panelde buluna; ilk ziyaret telefonnıñ tilinde sessiz bir teklif ala, avtomat yöneltüv olmay, til bağlantıları ise cari sayfanı saqlay.

- `single/i18n/langs.json` — tiller registri (kod, öz ad, BCP 47, `og:locale`, `dir`, tarihler sanlar ile yazıla mı).
- `single/i18n/<cod>.json` — arayüz (≈500 metin, anahtar romen metnidir), başlıq, tarif, etiketler ve alt qısım. Tekşerüv: `node single/i18n/check.mjs` (eksik yaki artıq anahtarlar, `{0}` almaştırmaları, alfabeler arasında qarışqan harfler).
- `content/i18n/<cod>/pages/*.md` ve `content/i18n/<cod>/posts/*.md` — tercüme etilgen sayfalar ve maqaleler (RO’daki ile aynı dosya adları). Öz tercümesi olmağanda metin inglizce (soñra romence) körüne, not ve romen aslına bağlantı ile; rehber sayfalar, sayt haritası ve RSS tek aqiqaten tercüme etilgenini ihtiva ete.
- 27 ilâve etilgen tilde tercüme etilgenler (etilmegeni inglizce körüne, not ile): bütün arayüz (≈500 metin) ve 27 sayfanıñ barısı: 9 baş sayfa (aqqında, idare, közetüvni bildir, internet bağlantıları, baylanış, DDF, keyfiyet, baş sayfa, kurs), 10 bölük sayfası (dünya haberleri, soñki bildirimler, UFO oqutuvı, ASFAN tedqiqatları, fikirler ve gipotezler, E.T. ile temaslar, tedbirler, tarih, RUFOR mecmuası, filmler) ve 8 programma ve katalog sayfası (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). w26 sayfası ve maqaleler inglizce qala: 590 maqale tek romence, inglizce ve fransuzca bar (diger tillerde inglizce versiya açıla, soñra romence, not ile).
- Yañı til içün: `langs.json` ğa kirişni, `<cod>.json` luğatını ve (istege köre) sayfalarnı ilâve etiñiz; luğatı olğan tiller derleme vaqtında avtomat işke tüşe.
- Soñradan ilâve etilgen tillerniñ tercümeleri AI yardımı ile yapılğan ve ana tilini bilgenler tarafından tekşerilmegen (not til sayfasında körüne); eñ az emin olğanları: rmy, rue, crh, yi, hy, sq, eo, la; ja, ko ve zh ise eñ yañıları olıp, ana tilini bilgenler tarafından daa közden keçirilmegen. Tüzetüvler doğrudan yuqarıdaki dosyalarda yapıla.
- Yapon, koreyce ve çin tilleri: `single/search.js` olarda alt satırlar boyunca qıdıra (sözler arasında boşluq yoq) ve bir tek işaretni qabul ete; vurğulav (`*…*`) eğik degil, tüz ve qalın körüne (`cj` sınıfı, baqıñız: `lib.mjs` ve `single/extra.css`); tış bağlantılarnıñ ve videolarnıñ gizli metinleri `single/i18n/md.json` içindedir.

## Keyfiyet ve emniyet

- Sayfada `object-src 'none'`, `base-uri 'none'`, `form-action 'none'` ile `Content-Security-Policy` bar; inline skriptlerge tek SHA-256 hash ile ruhset berile (stiller daa `'unsafe-inline'` qullana).
- Cookie qoymay; `localStorage` tek körünüş ve titreşim saylavlarını, yerli olaraq brauzerde saqlay. Analitika yoq ve üçünci taraf skriptleri yoq.
- Ruhset etilgen yegâne tış kömüvler (`frame-src`): `youtube-nocookie` rejiminde YouTube, `videos.trom.tf` ve OpenStreetMap haritası.
- Zaifliklerni bildirüv: [SECURITY.crh.md](SECURITY.crh.md); bağlılıq yañıruvlarını Dependabot taqip ete.
