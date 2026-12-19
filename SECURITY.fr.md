# Politique de sécurité

[English](SECURITY.en.md) · [Română](SECURITY.md) · **Français** · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Site statique (GitHub Pages), sans cookies, sans suivi, sans scripts tiers.

**Signalement des vulnérabilités :** écrivez à alexio@trom.tf ou ouvrez un *Security advisory* privé dans le dépôt. Voir aussi `/.well-known/security.txt`.

Mesures appliquées : CSP avec hachage SHA-256 pour les scripts (`scripts/verify-security.mjs` bloque la publication en cas de régression), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, politique de referrer, aucun gestionnaire inline, liens externes avec `rel=noopener`, permissions minimales dans le flux de publication, mises à jour automatiques de Dependabot.
