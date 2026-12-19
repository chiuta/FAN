# Политика за сигурност

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · **Български** · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Статичен сайт (GitHub Pages), без бисквитки, без проследяване, без скриптове от трети страни.

**Докладване на уязвимости:** пишете на alexio@trom.tf или отворете частен *Security advisory* в хранилището. Вижте и `/.well-known/security.txt`.

Прилагани мерки: CSP с хеш SHA-256 за скриптовете (`scripts/verify-security.mjs` спира публикуването при регресии), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, политика за referrer, без вградени обработчици, външни връзки с `rel=noopener`, минимални права в процеса на публикуване, автоматични актуализации от Dependabot.
