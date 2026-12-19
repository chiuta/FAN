# fan.fediverse.ro — ASFAN-Romania

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina** · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Situs staticus **ASFAN** (Societas ad phaenomena aëria et spatialia non identificata investiganda), qui contenta `asfanufo.ro` (Joomla, ~210 articuli) et `site.asfan.online` (documenta plena RO/EN) coniungit. Sine crustulis, sine vestigatione, GitHub Pages. Generator proprius, sine dependentiis; **Node.js 24+**. Exemplar: `string.fediverse.ro`.

- `content/posts`, `content/pages` — contenta (RO); `content/i18n/en/` — translationes EN ex site.asfan.online sumptae. Materiae sine data nota habent `dated: false` (data non ostenditur).
- Themata: **ASFAN** (praedefinitum, ut site.asfan.online), **ASFANUFO** (classicum, ut asfanufo.ro) et themata animata/contrasta.
- `content/media-map.json` — imagines cum exemplaribus primigeniis in asfanufo.ro coniunctae manent; `npm run images` eas in `content/media` deportat (in computatro tuo curre, deinde commit fac).

```bash
npm run build:single   # index.html (unus fasciculus)
npm run build          # situs plenus in dist/
npm run admin          # administratio localis
```
Publicatio: push in `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commits cum `alexio@trom.tf`. Licentia: Apache-2.0.

## Linguae (30)

Situs in 30 linguis exstat, iisdem quibus string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (Cyrillice), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (Tatarice Crimaeae, Latine), rmy (Romanice Valachice), rue (Ruthenice), yi (Yiddice, a dextra ad sinistram), eo, la, ja (Iaponice), ko (Coreanice), zh (Sinice simplificata). Quaeque lingua suam habet inscriptionem (`/<cod>/`, Romanica in radice manet), `hreflang` et tabulam situs. Selector linguae in capite est (in telephono: tabula inferior cum quaestione), in pede et in latere; prima visita admonitionem modestam in lingua telephoni accipit, sine redirectione automatica, et nexus linguarum paginam praesentem servant.

- `single/i18n/langs.json` — index linguarum (codex, nomen proprium, BCP 47, `og:locale`, `dir`, utrum dies numeris scribantur).
- `single/i18n/<cod>.json` — interfacies (≈500 textus, clavis est textus Romanicus), titulus, descriptio, tituli et pes paginae. Probatio: `node single/i18n/check.mjs` (claves deficientes vel superfluae, substitutiones `{0}`, litterae inter alphabeta mixtae).
- `content/i18n/<cod>/pages/*.md` et `content/i18n/<cod>/posts/*.md` — paginae et articuli translati (eadem nomina fasciculorum ac in RO). Sine propria translatione textus Anglice apparet (deinde Romanice), cum nota et nexu ad exemplar Romanicum; paginae ductrices, tabula situs et RSS ea tantum continent quae vere translata sunt.
- Quid in 27 linguis additis translatum sit (quod non est, Anglice apparet, cum nota): tota interfacies (≈500 textus) et omnes 27 paginae: 9 paginae principales (de nobis, moderatio, observationem nuntia, nexus, contactus, DDF, qualitas, domus, cursus), 10 paginae partium (nuntii ex orbe terrarum, nuntii recentissimi, institutio de UFO, investigationes ASFAN, sententiae et hypotheses, congressus cum E.T., eventa, historia, commentarius RUFOR, pelliculae) et 8 paginae applicationum et catalogorum (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). Pagina w26 et articuli Anglice manent: 590 articuli Romanice, Anglice et Gallice tantum exstant (in aliis linguis versio Anglica aperitur, deinde Romanica, cum nota).
- Pro lingua nova: adde nomen in `langs.json`, lexicon `<cod>.json` et (si vis) paginas; linguae cum lexico in aedificatione sponte activantur.
- Translationes linguarum postea additarum auxilio intellegentiae artificialis factae sunt neque a loquentibus nativis probatae (nota in folio linguarum apparet); minime certae sunt: rmy, rue, crh, yi, hy, sq, eo, la, dum ja, ko et zh novissimae sunt et nondum a nativis recognitae. Correctiones directe in fasciculis supra memoratis fiunt.
- Iaponice, Coreanice et Sinice: `single/search.js` in eis per subseries quaerit (inter verba spatia non sunt) et unum signum accipit; emphasis (`*…*`) recta et crassa apparet, non cursiva (classis `cj`, vide `lib.mjs` et `single/extra.css`); textus occulti nexuum externorum et videorum in `single/i18n/md.json` sunt.

## Qualitas et securitas

- Pagina `Content-Security-Policy` habet cum `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; scripta inlineata solum per hash SHA-256 permittuntur (stili adhuc `'unsafe-inline'` adhibent).
- Crustula non ponit; `localStorage` solum optiones speciei et vibrationis servat, localiter, in navigatro. Sine analytica et sine scriptis tertiarum partium.
- Solae inclusiones externae permissae (`frame-src`): YouTube in modo `youtube-nocookie`, `videos.trom.tf` et tabula OpenStreetMap.
- Nuntiatio vulnerabilitatum: [SECURITY.la.md](SECURITY.la.md); renovationes dependentiarum a Dependabot observantur.
