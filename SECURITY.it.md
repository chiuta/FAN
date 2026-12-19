# Politica di sicurezza

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · **Italiano** · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Sito statico (GitHub Pages), senza cookie, senza tracciamento, senza script di terze parti.

**Segnalazione delle vulnerabilità:** scrivi a alexio@trom.tf oppure apri un *Security advisory* privato nel repository. Vedi anche `/.well-known/security.txt`.

Misure applicate: CSP con hash SHA-256 per gli script (`scripts/verify-security.mjs` blocca la pubblicazione in caso di regressioni), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, policy del referrer, nessun handler inline, link esterni con `rel=noopener`, permessi minimi nel flusso di pubblicazione, aggiornamenti automatici di Dependabot.
