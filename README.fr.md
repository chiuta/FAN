# fan.fediverse.ro — ASFAN-Roumanie

[English](README.en.md) · [Română](README.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Site statique de l’**ASFAN** (Association pour l’étude des phénomènes aérospatiaux non identifiés), qui réunit le contenu de `asfanufo.ro` (Joomla, ~210 articles) et de `site.asfan.online` (documentation intégrale RO/EN). Sans cookies, sans suivi, GitHub Pages. Générateur maison, sans dépendances ; **Node.js 24+**. Le modèle : `string.fediverse.ro`.

- `content/posts`, `content/pages` — le contenu (RO) ; `content/i18n/en/` — traductions EN reprises de site.asfan.online. Les documents sans date connue ont `dated: false` (la date n’est pas affichée).
- Thèmes : **ASFAN** (par défaut, comme site.asfan.online), **ASFANUFO** (classique, comme asfanufo.ro) et les thèmes animés/contraste.
- `content/media-map.json` — les images restent liées aux originaux d’asfanufo.ro ; `npm run images` les télécharge dans `content/media` (à lancer depuis votre ordinateur, puis commit).

```bash
npm run build:single   # index.html (fichier unique)
npm run build          # site complet dans dist/
npm run admin          # administration locale
```
Publication : push sur `main` → GitHub Actions. `CNAME` : `fan.fediverse.ro`. Commits avec `alexio@trom.tf`. Licence : Apache-2.0.

## Langues (30)

Le site existe en 30 langues, les mêmes que string.fediverse.ro : ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cyrillique), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (tatar de Crimée, latin), rmy (romani vlax), rue (ruthène), yi (yiddish, de droite à gauche), eo, la, ja (japonais), ko (coréen), zh (chinois simplifié). Chaque langue a sa propre adresse (`/<cod>/`, le roumain reste à la racine), `hreflang` et sitemap. Le sélecteur de langue se trouve dans l’en-tête (feuille inférieure avec recherche sur téléphone), dans le pied de page et dans la barre latérale ; la première visite reçoit une suggestion discrète dans la langue du téléphone, sans redirection automatique, et les liens de langue conservent la page courante.

- `single/i18n/langs.json` — le registre des langues (code, nom propre, BCP 47, `og:locale`, `dir`, indication si les dates s’écrivent en chiffres).
- `single/i18n/<cod>.json` — l’interface (≈500 textes, la clé est le texte roumain), le titre, la description, les étiquettes et le pied de page. Vérification : `node single/i18n/check.mjs` (clés manquantes ou en trop, substitutions `{0}`, lettres mélangées entre alphabets).
- `content/i18n/<cod>/pages/*.md` et `content/i18n/<cod>/posts/*.md` — les pages et articles traduits (mêmes noms de fichier qu’en RO). Sans traduction propre, le texte apparaît en anglais (puis en roumain), avec une note et un lien vers l’original roumain ; les pages-guides, le sitemap et le RSS ne contiennent que ce qui est réellement traduit.
- Ce qui est traduit dans les 27 langues ajoutées (ce qui ne l’est pas apparaît en anglais, avec une note) : toute l’interface (≈500 textes) et les 27 pages : les 9 pages principales (à propos, direction, signaler une observation, liens web, contact, DDF, qualité, accueil, cours), les 10 pages-rubriques (actualités externes, signalements récents, formation OVNI, enquêtes ASFAN, opinions et hypothèses, contacts E.T., événements, histoire, revue RUFOR, films) et les 8 pages d’applications et de catalogues (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). La page w26 et les articles restent en anglais : les 590 articles n’existent qu’en roumain, en anglais et en français (dans les autres langues, la version anglaise s’ouvre, puis la roumaine, avec une note).
- Pour une nouvelle langue : ajoutez l’entrée dans `langs.json`, le dictionnaire `<cod>.json` et (facultatif) les pages ; les langues dotées d’un dictionnaire sont activées automatiquement à la compilation.
- Les traductions des langues ajoutées ultérieurement ont été faites avec l’aide de l’IA et n’ont pas été vérifiées par des locuteurs natifs (la note apparaît dans la feuille de langue) ; les moins sûres : rmy, rue, crh, yi, hy, sq, eo, la, tandis que ja, ko et zh sont les plus récentes et n’ont pas encore été relues par des natifs. Les corrections se font directement dans les fichiers ci-dessus.
- Japonais, coréen et chinois : `single/search.js` y cherche par sous-chaînes (il n’y a pas d’espaces entre les mots) et accepte un seul caractère ; l’emphase (`*…*`) apparaît droite et en gras, non en italique (classe `cj`, voir `lib.mjs` et `single/extra.css`) ; les textes cachés des liens externes et des vidéos se trouvent dans `single/i18n/md.json`.

## Qualité et sécurité

- La page a une `Content-Security-Policy` avec `object-src 'none'`, `base-uri 'none'`, `form-action 'none'` ; les scripts inline ne sont autorisés que par hachage SHA-256 (les styles utilisent encore `'unsafe-inline'`).
- Elle ne dépose aucun cookie ; `localStorage` ne conserve que les préférences d’affichage et de vibration, en local, dans le navigateur. Sans analytique et sans scripts tiers.
- Les seuls contenus externes intégrables autorisés (`frame-src`) : YouTube en mode `youtube-nocookie`, `videos.trom.tf` et la carte OpenStreetMap.
- Signalement des vulnérabilités : [SECURITY.fr.md](SECURITY.fr.md) ; les mises à jour des dépendances sont suivies par Dependabot.
