# 安全政策

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · **中文**

静态站点（GitHub Pages），无 Cookie，无跟踪，无第三方脚本。

**漏洞报告：**请写信至 alexio@trom.tf，或在仓库中创建私有的 *Security advisory*。另见 `/.well-known/security.txt`。

已采取的措施：为脚本使用带 SHA-256 哈希的 CSP（`scripts/verify-security.mjs` 会在出现回归时停止发布）、`base-uri 'none'`、`form-action 'none'`、`upgrade-insecure-requests`、referrer 策略、无内联处理程序、带 `rel=noopener` 的外部链接、发布工作流中的最小权限、Dependabot 自动更新。
