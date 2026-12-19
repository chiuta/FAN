# fan.fediverse.ro — ASFAN-Roménia

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Sítio estático da **ASFAN** (Associação para o Estudo dos Fenómenos Aeroespaciais Não Identificados), que reúne o conteúdo de `asfanufo.ro` (Joomla, ~210 artigos) e de `site.asfan.online` (documentação integral RO/EN). Sem cookies, sem rastreio, GitHub Pages. Gerador próprio, sem dependências; **Node.js 24+**. O modelo: `string.fediverse.ro`.

- `content/posts`, `content/pages` — o conteúdo (RO); `content/i18n/en/` — traduções EN retiradas de site.asfan.online. Os materiais sem data conhecida têm `dated: false` (a data não é apresentada).
- Temas: **ASFAN** (predefinido, como site.asfan.online), **ASFANUFO** (clássico, como asfanufo.ro) e os temas animados/de contraste.
- `content/media-map.json` — as imagens continuam ligadas aos originais de asfanufo.ro; `npm run images` descarrega-as para `content/media` (execute-o no seu computador e depois faça commit).

```bash
npm run build:single   # index.html (ficheiro único)
npm run build          # sítio completo em dist/
npm run admin          # administração local
```
Publicação: push para `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commits com `alexio@trom.tf`. Licença: Apache-2.0.

## Línguas (30)

O sítio existe em 30 línguas, as mesmas de string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cirílico), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (tártaro da Crimeia, latino), rmy (romani vlax), rue (rusino), yi (iídiche, da direita para a esquerda), eo, la, ja (japonês), ko (coreano), zh (chinês simplificado). Cada língua tem o seu próprio endereço (`/<cod>/`, o romeno fica na raiz), `hreflang` e sitemap. O seletor de língua está no cabeçalho (folha inferior com pesquisa no telemóvel), no rodapé e na barra lateral; a primeira visita recebe uma sugestão discreta na língua do telemóvel, sem redirecionamento automático, e as ligações de língua mantêm a página atual.

- `single/i18n/langs.json` — o registo das línguas (código, nome próprio, BCP 47, `og:locale`, `dir`, se as datas se escrevem em forma numérica).
- `single/i18n/<cod>.json` — a interface (≈500 textos, a chave é o texto romeno), o título, a descrição, as etiquetas e o rodapé. Verificação: `node single/i18n/check.mjs` (chaves em falta ou a mais, substituições `{0}`, letras misturadas entre alfabetos).
- `content/i18n/<cod>/pages/*.md` e `content/i18n/<cod>/posts/*.md` — as páginas e os artigos traduzidos (os mesmos nomes de ficheiro que em RO). Sem tradução própria, o texto aparece em inglês (depois em romeno), com uma nota e uma ligação ao original romeno; as páginas-guia, o sitemap e o RSS contêm apenas o que está realmente traduzido.
- O que está traduzido nas 27 línguas acrescentadas (o que não está aparece em inglês, com uma nota): toda a interface (≈500 textos) e todas as 27 páginas: as 9 páginas principais (sobre, direção, comunicar um avistamento, ligações úteis, contacto, DDF, qualidade, início, curso), as 10 páginas de secção (notícias internacionais, relatos recentes, formação OVNI, investigações da ASFAN, opiniões e hipóteses, contactos com E.T., eventos, história, revista RUFOR, filmes) e as 8 páginas de aplicações e catálogos (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). A página w26 e os artigos permanecem em inglês: os 590 artigos existem apenas em romeno, inglês e francês (nas outras línguas abre-se a versão inglesa, depois a romena, com uma nota).
- Para uma língua nova: acrescente a entrada em `langs.json`, o dicionário `<cod>.json` e (opcionalmente) as páginas; as línguas com dicionário são ativadas automaticamente na compilação.
- As traduções das línguas acrescentadas posteriormente foram feitas com a ajuda de IA e não foram verificadas por falantes nativos (a nota aparece na folha de língua); as menos seguras: rmy, rue, crh, yi, hy, sq, eo, la, ao passo que ja, ko e zh são as mais recentes e ainda não foram revistas por nativos. As correções fazem-se diretamente nos ficheiros acima.
- Japonês, coreano e chinês: `single/search.js` pesquisa neles por subcadeias (não há espaços entre as palavras) e aceita um único caráter; o destaque (`*…*`) aparece direito e a negrito, não em itálico (classe `cj`, ver `lib.mjs` e `single/extra.css`); os textos ocultos das ligações externas e dos vídeos estão em `single/i18n/md.json`.

## Qualidade e segurança

- A página tem uma `Content-Security-Policy` com `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; os scripts inline só são permitidos por hash SHA-256 (os estilos ainda usam `'unsafe-inline'`).
- Não define cookies; `localStorage` guarda apenas preferências de aspeto e de vibração, localmente, no navegador. Sem análises e sem scripts de terceiros.
- Os únicos conteúdos externos incorporáveis permitidos (`frame-src`): YouTube em modo `youtube-nocookie`, `videos.trom.tf` e o mapa do OpenStreetMap.
- Comunicação de vulnerabilidades: [SECURITY.pt.md](SECURITY.pt.md); as atualizações das dependências são acompanhadas pelo Dependabot.
