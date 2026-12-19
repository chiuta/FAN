# Политика безопасности

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · **Русский** · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Статический сайт (GitHub Pages), без cookie, без отслеживания, без сторонних скриптов.

**Сообщения об уязвимостях:** напишите на alexio@trom.tf или откройте приватный *Security advisory* в репозитории. См. также `/.well-known/security.txt`.

Применяемые меры: CSP с хешем SHA-256 для скриптов (`scripts/verify-security.mjs` останавливает публикацию при регрессиях), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, политика referrer, никаких встроенных обработчиков событий, внешние ссылки с `rel=noopener`, минимальные права в процессе публикации, автоматические обновления Dependabot.
