# Sigurnosna politika

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · **Hrvatski** · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statično web-mjesto (GitHub Pages), bez kolačića, bez praćenja, bez skripti trećih strana.

**Prijava ranjivosti:** pišite na alexio@trom.tf ili otvorite privatni *Security advisory* u repozitoriju. Pogledajte i `/.well-known/security.txt`.

Primijenjene mjere: CSP s SHA-256 hashom za skripte (`scripts/verify-security.mjs` zaustavlja objavu u slučaju regresija), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, politika referrera, bez ugrađenih rukovatelja događajima, vanjske poveznice s `rel=noopener`, minimalne dozvole u tijeku objave, automatska ažuriranja alata Dependabot.
