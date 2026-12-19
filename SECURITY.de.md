# Sicherheitsrichtlinie

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · **Deutsch** · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Statische Website (GitHub Pages), ohne Cookies, ohne Tracking, ohne Skripte von Dritten.

**Schwachstellen melden:** Schreiben Sie an alexio@trom.tf oder eröffnen Sie im Repository ein privates *Security advisory*. Siehe auch `/.well-known/security.txt`.

Umgesetzte Maßnahmen: CSP mit SHA-256-Hash für Skripte (`scripts/verify-security.mjs` stoppt die Veröffentlichung bei Regressionen), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, Referrer-Richtlinie, keine Inline-Handler, externe Links mit `rel=noopener`, minimale Berechtigungen im Veröffentlichungs-Workflow, automatische Dependabot-Updates.
