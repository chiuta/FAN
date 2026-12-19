# fan.fediverse.ro — ASFAN-Romanya

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

**ASFAN**’ın (Tanımlanamayan Hava ve Uzay Olaylarını İnceleme Derneği) statik sitesi; `asfanufo.ro` (Joomla, ~210 makale) ve `site.asfan.online` (RO/EN tam dokümantasyon) içeriklerini bir araya getirir. Çerez yok, izleme yok, GitHub Pages. Kendi üreteci, bağımlılık yok; **Node.js 24+**. Model: `string.fediverse.ro`.

- `content/posts`, `content/pages` — içerik (RO); `content/i18n/en/` — site.asfan.online’dan alınan EN çevirileri. Tarihi bilinmeyen materyallerde `dated: false` bulunur (tarih gösterilmez).
- Temalar: **ASFAN** (varsayılan, site.asfan.online’daki gibi), **ASFANUFO** (klasik, asfanufo.ro’daki gibi) ve canlandırmalı/yüksek karşıtlıklı temalar.
- `content/media-map.json` — görseller asfanufo.ro’daki orijinallerine bağlı kalır; `npm run images` bunları `content/media` içine indirir (kendi bilgisayarınızda çalıştırın, sonra commit yapın).

```bash
npm run build:single   # index.html (tek dosya)
npm run build          # dist/ içinde tam site
npm run admin          # yerel yönetim
```
Yayımlama: `main` dalına push → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit’ler `alexio@trom.tf` ile yapılır. Lisans: Apache-2.0.

## Diller (30)

Site, string.fediverse.ro ile aynı 30 dilde bulunur: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (Kiril), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (Kırım Tatarcası, Latin), rmy (Vlah Romancası), rue (Rusinçe), yi (Yidiş, sağdan sola), eo, la, ja (Japonca), ko (Korece), zh (Basitleştirilmiş Çince). Her dilin kendi adresi (`/<cod>/`, Rumence kök dizinde kalır), `hreflang` ve site haritası vardır. Dil seçici üst bilgide (telefonda aramalı alt sayfa), alt bilgide ve kenar çubuğunda bulunur; ilk ziyarette telefonun dilinde, otomatik yönlendirme olmadan, gösterişsiz bir öneri sunulur ve dil bağlantıları geçerli sayfayı korur.

- `single/i18n/langs.json` — dil kayıt defteri (kod, kendi adı, BCP 47, `og:locale`, `dir`, tarihlerin sayısal yazılıp yazılmadığı).
- `single/i18n/<cod>.json` — arayüz (≈500 metin, anahtar Rumence metindir), başlık, açıklama, etiketler ve alt bilgi. Denetim: `node single/i18n/check.mjs` (eksik veya fazla anahtarlar, `{0}` yer tutucuları, alfabeler arasında karışmış harfler).
- `content/i18n/<cod>/pages/*.md` ve `content/i18n/<cod>/posts/*.md` — çevrilmiş sayfalar ve makaleler (RO’dakiyle aynı dosya adları). Kendi çevirisi olmayan metin İngilizce (sonra Rumence) görünür, bir not ve Rumence aslına bağlantıyla; rehber sayfalar, site haritası ve RSS yalnızca gerçekten çevrilmiş olanı içerir.
- Eklenen 27 dilde nelerin çevrildiği (çevrilmeyen İngilizce görünür, notla birlikte): tüm arayüz (≈500 metin) ve 27 sayfanın tamamı: 9 ana sayfa (hakkında, yönetim, bir gözlem bildirin, web bağlantıları, iletişim, DDF, kalite, ana sayfa, kurs), 10 bölüm sayfası (dünyadan haberler, son bildirimler, UFO eğitimi, ASFAN soruşturmaları, görüşler ve hipotezler, E.T. temasları, etkinlikler, tarih, RUFOR dergisi, filmler) ve 8 uygulama ve katalog sayfası (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). w26 sayfası ve makaleler İngilizce kalır: 590 makale yalnızca Rumence, İngilizce ve Fransızca bulunur (diğer dillerde önce İngilizce sürüm, sonra Rumence sürüm açılır, notla birlikte).
- Yeni bir dil için: `langs.json` dosyasına girdiyi, `<cod>.json` sözlüğünü ve (isteğe bağlı) sayfaları ekleyin; sözlüğü olan diller derleme sırasında otomatik olarak etkinleştirilir.
- Sonradan eklenen dillerin çevirileri yapay zekâ yardımıyla yapılmıştır ve ana dili konuşanlar tarafından denetlenmemiştir (not dil sayfasında görünür); en az güvenilir olanlar: rmy, rue, crh, yi, hy, sq, eo, la; ja, ko ve zh ise en yenileridir ve henüz ana dili konuşanlarca gözden geçirilmemiştir. Düzeltmeler doğrudan yukarıdaki dosyalarda yapılır.
- Japonca, Korece ve Çince: `single/search.js` bunlarda alt dizelerle arama yapar (sözcükler arasında boşluk yoktur) ve tek bir karakteri kabul eder; vurgu (`*…*`) italik değil, dik ve kalın görünür (`cj` sınıfı, bkz. `lib.mjs` ve `single/extra.css`); harici bağlantıların ve videoların gizli metinleri `single/i18n/md.json` içindedir.

## Kalite ve güvenlik

- Sayfada `object-src 'none'`, `base-uri 'none'`, `form-action 'none'` içeren bir `Content-Security-Policy` vardır; satır içi betiklere yalnızca SHA-256 karması ile izin verilir (stiller hâlâ `'unsafe-inline'` kullanır).
- Çerez ayarlamaz; `localStorage` yalnızca görünüm ve titreşim tercihlerini, yerel olarak tarayıcıda saklar. Analitik yok, üçüncü taraf betik yok.
- İzin verilen tek harici gömmeler (`frame-src`): `youtube-nocookie` modunda YouTube, `videos.trom.tf` ve OpenStreetMap haritası.
- Güvenlik açıklarını bildirme: [SECURITY.tr.md](SECURITY.tr.md); bağımlılık güncellemelerini Dependabot izler.
