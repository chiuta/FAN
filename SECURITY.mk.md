# Безбедносна политика

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · **Македонски** · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Статичен сајт (GitHub Pages), без колачиња, без следење, без скрипти од трети страни.

**Пријавување на ранливости:** пишете на alexio@trom.tf или отворете приватен *Security advisory* во репозиториумот. Видете и `/.well-known/security.txt`.

Применети мерки: CSP со SHA-256 хеш за скриптите (`scripts/verify-security.mjs` го запира објавувањето при регресии), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, политика за referrer, без вградени ракувачи, надворешни врски со `rel=noopener`, минимални дозволи во текот на објавувањето, автоматски ажурирања на Dependabot.
