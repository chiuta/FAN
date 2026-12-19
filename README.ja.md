# fan.fediverse.ro — ASFAN-ルーマニア

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · **日本語** · [한국어](README.ko.md) · [中文](README.zh.md)

**ASFAN**（未確認航空宇宙現象研究協会）の静的サイトです。`asfanufo.ro`（Joomla、約 210 本の記事）と `site.asfan.online`（RO/EN の完全なドキュメント）の内容をまとめています。Cookie なし、トラッキングなし、GitHub Pages。独自のジェネレーターを使い、依存関係はありません。**Node.js 24+**。モデルは `string.fediverse.ro` です。

- `content/posts`、`content/pages` — コンテンツ（RO）。`content/i18n/en/` — site.asfan.online から取り込んだ EN 翻訳。日付が不明な資料には `dated: false` が付きます（日付は表示されません）。
- テーマ：**ASFAN**（既定。site.asfan.online と同じ）、**ASFANUFO**（クラシック。asfanufo.ro と同じ）、アニメーション/高コントラストのテーマ。
- `content/media-map.json` — 画像は asfanufo.ro の元画像にひも付いたままです。`npm run images` で `content/media` にダウンロードします（自分のコンピューターで実行し、その後コミットしてください）。

```bash
npm run build:single   # index.html（単一ファイル）
npm run build          # dist/ に完全なサイト
npm run admin          # ローカル管理
```
公開：`main` へ push → GitHub Actions。`CNAME`：`fan.fediverse.ro`。コミットは `alexio@trom.tf` で行います。ライセンス：Apache-2.0。

## 言語（30）

このサイトは string.fediverse.ro と同じ 30 言語で提供されています：ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr（キリル文字）, mk, pl, cs, sk, hr, sq, el, hy, tr, crh（クリミア・タタール語、ラテン文字）, rmy（ヴラフ・ロマ語）, rue（ルシン語）, yi（イディッシュ語、右から左）, eo, la, ja（日本語）, ko（韓国語）, zh（簡体字中国語）。各言語には専用のアドレス（`/<cod>/`、ルーマニア語はルートのまま）、`hreflang`、サイトマップがあります。言語セレクターはヘッダー（スマートフォンでは検索付きのボトムシート）、フッター、サイドバーにあります。初回訪問時にはスマートフォンの言語で控えめな提案が表示され、自動リダイレクトは行われません。言語リンクは現在のページを維持します。

- `single/i18n/langs.json` — 言語レジストリ（コード、自称名、BCP 47、`og:locale`、`dir`、日付を数字で書くかどうか）。
- `single/i18n/<cod>.json` — インターフェース（約 500 のテキスト、キーはルーマニア語のテキスト）、タイトル、説明、ラベル、フッター。検証：`node single/i18n/check.mjs`（不足または余分なキー、`{0}` の置換、異なる文字体系の文字の混在）。
- `content/i18n/<cod>/pages/*.md` と `content/i18n/<cod>/posts/*.md` — 翻訳済みのページと記事（ファイル名は RO と同じ）。独自の翻訳がない場合、テキストは英語（次にルーマニア語）で表示され、注記とルーマニア語の原文へのリンクが付きます。ガイドページ、サイトマップ、RSS には、実際に翻訳されたものだけが含まれます。
- 追加された 27 言語で翻訳されているもの（翻訳されていないものは、注記付きで英語で表示されます）：インターフェース全体（約 500 のテキスト）と 27 ページすべて。9 つのメインページ（概要、役員、目撃を報告する、ウェブリンク、お問い合わせ、DDF、品質、ホーム、講座）、10 のセクションページ（海外ニュース、最新の報告、UFO 研修、ASFAN の調査、見解と仮説、E.T. との接触、イベント、歴史、雑誌 RUFOR、映画）、アプリとカタログの 8 ページ（orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume）。ページ w26 と記事は英語のままです。590 本の記事はルーマニア語、英語、フランス語にしかありません（それ以外の言語では、英語版、次にルーマニア語版が注記付きで開きます）。
- 新しい言語を追加するには：`langs.json` にエントリーを、`<cod>.json` に辞書を、（任意で）ページを追加してください。辞書のある言語はビルド時に自動的に有効になります。
- 後から追加された言語の翻訳は AI の助けを借りて作成されており、ネイティブスピーカーによる確認は受けていません（注記は言語シートに表示されます）。特に確実性が低いのは rmy, rue, crh, yi, hy, sq, eo, la で、ja, ko, zh は最も新しく、ネイティブによるレビューもまだです。修正は上記のファイルに直接加えます。
- 日本語、韓国語、中国語：`single/search.js` はこれらの言語では部分文字列で検索し（単語の間にスペースがないため）、1 文字だけでも受け付けます。強調（`*…*`）は斜体ではなく、直立の太字で表示されます（クラス `cj`、`lib.mjs` と `single/extra.css` を参照）。外部リンクと動画の非表示テキストは `single/i18n/md.json` にあります。

## 品質とセキュリティ

- このページには、`object-src 'none'`、`base-uri 'none'`、`form-action 'none'` を指定した `Content-Security-Policy` があります。インラインスクリプトは SHA-256 ハッシュによってのみ許可されます（スタイルは引き続き `'unsafe-inline'` を使用しています）。
- Cookie は設定しません。`localStorage` には表示と振動の設定だけをブラウザー内にローカルで保存します。分析ツールもサードパーティのスクリプトもありません。
- 許可されている外部埋め込みは次のものだけです（`frame-src`）：`youtube-nocookie` モードの YouTube、`videos.trom.tf`、OpenStreetMap の地図。
- 脆弱性の報告：[SECURITY.ja.md](SECURITY.ja.md)。依存関係の更新は Dependabot が追跡します。
