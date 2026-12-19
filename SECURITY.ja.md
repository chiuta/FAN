# セキュリティポリシー

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · **日本語** · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

静的サイト（GitHub Pages）です。Cookie なし、トラッキングなし、サードパーティのスクリプトなし。

**脆弱性の報告：**alexio@trom.tf 宛てにご連絡いただくか、リポジトリで非公開の *Security advisory* を作成してください。`/.well-known/security.txt` も参照してください。

適用している対策：スクリプトに対する SHA-256 ハッシュ付きの CSP（`scripts/verify-security.mjs` が、回帰があると公開を停止します）、`base-uri 'none'`、`form-action 'none'`、`upgrade-insecure-requests`、referrer ポリシー、インラインハンドラーなし、`rel=noopener` 付きの外部リンク、公開ワークフローでの最小限の権限、Dependabot による自動更新。
