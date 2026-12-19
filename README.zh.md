# fan.fediverse.ro — ASFAN-罗马尼亚

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **中文**

**ASFAN**（未确认航空航天现象研究协会）的静态站点，整合了 `asfanufo.ro`（Joomla，约 210 篇文章）和 `site.asfan.online`（RO/EN 完整文档）的内容。无 Cookie，无跟踪，GitHub Pages。自有生成器，无依赖；**Node.js 24+**。参照模型：`string.fediverse.ro`。

- `content/posts`、`content/pages` — 内容（RO）；`content/i18n/en/` — 取自 site.asfan.online 的 EN 翻译。没有已知日期的材料带有 `dated: false`（不显示日期）。
- 主题：**ASFAN**（默认，与 site.asfan.online 相同）、**ASFANUFO**（经典，与 asfanufo.ro 相同）以及动画/高对比度主题。
- `content/media-map.json` — 图片仍链接到 asfanufo.ro 上的原件；`npm run images` 会将它们下载到 `content/media`（请在自己的电脑上运行，然后提交）。

```bash
npm run build:single   # index.html（单文件）
npm run build          # dist/ 中的完整站点
npm run admin          # 本地管理
```
发布：推送到 `main` → GitHub Actions。`CNAME`：`fan.fediverse.ro`。提交使用 `alexio@trom.tf`。许可证：Apache-2.0。

## 语言（30）

站点提供 30 种语言，与 string.fediverse.ro 相同：ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr（西里尔字母）, mk, pl, cs, sk, hr, sq, el, hy, tr, crh（克里米亚鞑靼语，拉丁字母）, rmy（弗拉赫罗姆语）, rue（鲁塞尼亚语）, yi（意第绪语，从右到左）, eo, la, ja（日语）, ko（韩语）, zh（简体中文）。每种语言都有自己的地址（`/<cod>/`，罗马尼亚语保留在根目录）、`hreflang` 和站点地图。语言选择器位于页眉（手机上是带搜索的底部面板）、页脚和侧边栏；首次访问时会以手机语言给出不打扰的建议，不会自动重定向，语言链接会保留当前页面。

- `single/i18n/langs.json` — 语言注册表（代码、自称名称、BCP 47、`og:locale`、`dir`、日期是否用数字书写）。
- `single/i18n/<cod>.json` — 界面（约 500 条文本，键为罗马尼亚语文本）、标题、描述、标签和页脚。检查：`node single/i18n/check.mjs`（缺失或多余的键、`{0}` 替换、不同文字体系之间混用的字母）。
- `content/i18n/<cod>/pages/*.md` 和 `content/i18n/<cod>/posts/*.md` — 已翻译的页面和文章（文件名与 RO 相同）。没有自己的翻译时，文本以英语（其次是罗马尼亚语）显示，并附有说明和指向罗马尼亚语原文的链接；导览页面、站点地图和 RSS 只包含真正已翻译的内容。
- 新增的 27 种语言中已翻译的内容（未翻译的以英语显示，并附说明）：整个界面（约 500 条文本）和全部 27 个页面：9 个主要页面（关于、理事会、报告目击、网站链接、联系、DDF、质量、首页、课程），10 个栏目页面（国际新闻、最新报告、UFO 培训、ASFAN 调查、观点与假说、E.T. 接触、活动、历史、RUFOR 杂志、电影），以及 8 个应用和目录页面（orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume）。w26 页面和文章仍为英语：590 篇文章只有罗马尼亚语、英语和法语版本（在其他语言中会先打开英语版本，再打开罗马尼亚语版本，并附说明）。
- 添加新语言：在 `langs.json` 中添加条目，添加词典 `<cod>.json` 以及（可选）页面；有词典的语言会在构建时自动启用。
- 后来添加的语言的翻译是借助 AI 完成的，未经母语者核查（说明显示在语言面板中）；最不确定的是 rmy, rue, crh, yi, hy, sq, eo, la，而 ja, ko 和 zh 是最新的，尚未经母语者审校。修改直接在上述文件中进行。
- 日语、韩语和中文：`single/search.js` 在这些语言中按子串搜索（词与词之间没有空格），并接受单个字符；强调（`*…*`）显示为直立粗体，而不是斜体（类 `cj`，参见 `lib.mjs` 和 `single/extra.css`）；外部链接和视频的隐藏文本位于 `single/i18n/md.json`。

## 质量与安全

- 页面带有 `Content-Security-Policy`，包含 `object-src 'none'`、`base-uri 'none'`、`form-action 'none'`；内联脚本仅允许通过 SHA-256 哈希运行（样式仍使用 `'unsafe-inline'`）。
- 不设置 Cookie；`localStorage` 仅在浏览器本地保存外观和振动偏好。没有分析工具，也没有第三方脚本。
- 唯一允许的外部嵌入（`frame-src`）：`youtube-nocookie` 模式的 YouTube、`videos.trom.tf` 和 OpenStreetMap 地图。
- 漏洞报告：[SECURITY.zh.md](SECURITY.zh.md)；依赖项更新由 Dependabot 跟踪。
