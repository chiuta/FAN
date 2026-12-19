# Bezpečnostní politika

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · **Čeština** · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statický web (GitHub Pages), bez cookies, bez sledování, bez skriptů třetích stran.

**Hlášení zranitelností:** napište na alexio@trom.tf nebo v repozitáři otevřete soukromé *Security advisory*. Viz také `/.well-known/security.txt`.

Použitá opatření: CSP s hashem SHA-256 pro skripty (`scripts/verify-security.mjs` zastaví publikování při regresích), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, politika referreru, žádné inline obslužné rutiny, externí odkazy s `rel=noopener`, minimální oprávnění v publikačním workflow, automatické aktualizace Dependabotu.
