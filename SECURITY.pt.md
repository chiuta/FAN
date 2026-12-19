# Política de segurança

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · **Português** · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Sítio estático (GitHub Pages), sem cookies, sem rastreio, sem scripts de terceiros.

**Comunicação de vulnerabilidades:** escreva para alexio@trom.tf ou abra um *Security advisory* privado no repositório. Consulte também `/.well-known/security.txt`.

Medidas aplicadas: CSP com hash SHA-256 para os scripts (`scripts/verify-security.mjs` interrompe a publicação em caso de regressões), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, política de referrer, sem manipuladores inline, ligações externas com `rel=noopener`, permissões mínimas no fluxo de publicação, atualizações automáticas do Dependabot.
