# Політика безпеки

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · **Українська** · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Статичний сайт (GitHub Pages), без cookie, без стеження, без сторонніх скриптів.

**Повідомлення про вразливості:** напишіть на alexio@trom.tf або відкрийте приватний *Security advisory* у репозиторії. Див. також `/.well-known/security.txt`.

Застосовані заходи: CSP із хешем SHA-256 для скриптів (`scripts/verify-security.mjs` зупиняє публікацію у разі регресій), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, політика referrer, жодних вбудованих обробників подій, зовнішні посилання з `rel=noopener`, мінімальні дозволи в процесі публікації, автоматичні оновлення Dependabot.
