# Bezpečnostná politika

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · **Slovenčina** · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statický web (GitHub Pages), bez cookies, bez sledovania, bez skriptov tretích strán.

**Hlásenie zraniteľností:** napíšte na alexio@trom.tf alebo v repozitári otvorte súkromné *Security advisory*. Pozri aj `/.well-known/security.txt`.

Použité opatrenia: CSP s hashom SHA-256 pre skripty (`scripts/verify-security.mjs` zastaví publikovanie pri regresiách), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, politika referrera, žiadne inline obslužné rutiny, externé odkazy s `rel=noopener`, minimálne oprávnenia v publikačnom workflow, automatické aktualizácie Dependabotu.
