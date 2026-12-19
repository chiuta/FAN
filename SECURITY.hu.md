# Biztonsági irányelv

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · **Magyar** · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statikus webhely (GitHub Pages), sütik nélkül, követés nélkül, harmadik féltől származó szkriptek nélkül.

**Sebezhetőségek jelentése:** írjon az alexio@trom.tf címre, vagy nyisson egy privát *Security advisory*-t a tárolóban. Lásd még: `/.well-known/security.txt`.

Alkalmazott intézkedések: CSP SHA-256 hash-sel a szkriptekhez (a `scripts/verify-security.mjs` regresszió esetén leállítja a közzétételt), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, referrer-szabályzat, nincsenek inline eseménykezelők, külső hivatkozások `rel=noopener` jelzéssel, minimális jogosultságok a közzétételi munkafolyamatban, automatikus Dependabot-frissítések.
