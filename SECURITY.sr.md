# Безбедносна политика

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · **Српски** · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Статички сајт (GitHub Pages), без колачића, без праћења, без скрипти трећих страна.

**Пријава рањивости:** пишите на alexio@trom.tf или отворите приватни *Security advisory* у репозиторијуму. Погледајте и `/.well-known/security.txt`.

Примењене мере: CSP са SHA-256 хешом за скрипте (`scripts/verify-security.mjs` зауставља објављивање при регресијама), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, политика за referrer, без уграђених руковалаца догађајима, спољне везе са `rel=noopener`, минималне дозволе у току објављивања, аутоматска ажурирања алатом Dependabot.
