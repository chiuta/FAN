# Політіка безпеки

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · **Русиньскый язык** · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Статічный сайт (GitHub Pages), без cookies, без слідованя, без скриптів од третіх сторін.

**Звітованя о уразливостях:** напиште на alexio@trom.tf або отворте приватный *Security advisory* у репозіторії. Див. тыж `/.well-known/security.txt`.

Застосованы заходы: CSP з хешом SHA-256 про скрипты (`scripts/verify-security.mjs` запыняє публікацію при регресіях), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, політіка referrer, жадны вбудованы обробникы, вонкашнї одкази з `rel=noopener`, мінімальны права в процесї публікації, автоматічны актуалізації Dependabot.
