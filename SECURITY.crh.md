# Emniyet siyaseti

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · **Qırımtatarca** · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statik sayt (GitHub Pages), cookie yoq, taqip yoq, üçünci taraf skriptleri yoq.

**Zaifliklerni bildirüv:** alexio@trom.tf adresine yazıñız yaki depoda hususiy *Security advisory* açıñız. Ayrıca baqıñız: `/.well-known/security.txt`.

Qollanılğan tedbirler: skriptler içün SHA-256 hash ile CSP (`scripts/verify-security.mjs` regressiyalarda neşirni toqtata), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, referrer siyaseti, inline işleyiciler yoq, `rel=noopener` ile tış bağlantılar, neşir aqımında eñ az ruhsetler, Dependabot’nıñ avtomat yañıruvları.
