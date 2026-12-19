# Política de seguridad

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · **Español** · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Sitio estático (GitHub Pages), sin cookies, sin seguimiento, sin scripts de terceros.

**Notificación de vulnerabilidades:** escribe a alexio@trom.tf o abre un *Security advisory* privado en el repositorio. Consulta también `/.well-known/security.txt`.

Medidas aplicadas: CSP con hash SHA-256 para los scripts (`scripts/verify-security.mjs` detiene la publicación ante regresiones), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, política de referrer, sin manejadores inline, enlaces externos con `rel=noopener`, permisos mínimos en el flujo de publicación, actualizaciones automáticas de Dependabot.
