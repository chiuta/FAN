# Security policy

**English** · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Static site (GitHub Pages), no cookies, no tracking, no third-party scripts.

**Reporting vulnerabilities:** write to alexio@trom.tf or open a private *Security advisory* in the repository. See also `/.well-known/security.txt`.

Measures applied: CSP with a SHA-256 hash for scripts (`scripts/verify-security.mjs` stops publication on regressions), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, referrer policy, no inline handlers, external links with `rel=noopener`, minimal permissions in the publishing workflow, automatic Dependabot updates.
