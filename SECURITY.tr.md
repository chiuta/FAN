# Güvenlik politikası

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · **Türkçe** · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statik site (GitHub Pages), çerez yok, izleme yok, üçüncü taraf betik yok.

**Güvenlik açıklarını bildirme:** alexio@trom.tf adresine yazın ya da depoda özel bir *Security advisory* açın. Ayrıca bkz. `/.well-known/security.txt`.

Uygulanan önlemler: betikler için SHA-256 karmalı CSP (`scripts/verify-security.mjs` gerilemelerde yayımlamayı durdurur), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, referrer politikası, satır içi olay işleyicisi yok, `rel=noopener` içeren harici bağlantılar, yayımlama iş akışında asgari izinler, otomatik Dependabot güncellemeleri.
