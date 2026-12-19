# fan.fediverse.ro — ASFAN-Rumanía

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Español** · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Sitio estático de **ASFAN** (Asociación para el Estudio de los Fenómenos Aeroespaciales No Identificados), que reúne el contenido de `asfanufo.ro` (Joomla, ~210 artículos) y de `site.asfan.online` (documentación íntegra RO/EN). Sin cookies, sin seguimiento, GitHub Pages. Generador propio, sin dependencias; **Node.js 24+**. El modelo: `string.fediverse.ro`.

- `content/posts`, `content/pages` — el contenido (RO); `content/i18n/en/` — traducciones EN tomadas de site.asfan.online. Los materiales sin fecha conocida tienen `dated: false` (la fecha no se muestra).
- Temas: **ASFAN** (predeterminado, como site.asfan.online), **ASFANUFO** (clásico, como asfanufo.ro) y los temas animados/de contraste.
- `content/media-map.json` — las imágenes siguen vinculadas a los originales de asfanufo.ro; `npm run images` las descarga en `content/media` (ejecútalo desde tu ordenador y luego haz commit).

```bash
npm run build:single   # index.html (archivo único)
npm run build          # sitio completo en dist/
npm run admin          # administración local
```
Publicación: push a `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commits con `alexio@trom.tf`. Licencia: Apache-2.0.

## Idiomas (30)

El sitio existe en 30 idiomas, los mismos que string.fediverse.ro: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr (cirílico), mk, pl, cs, sk, hr, sq, el, hy, tr, crh (tártaro de Crimea, latino), rmy (romaní vlax), rue (rusino), yi (yidis, de derecha a izquierda), eo, la, ja (japonés), ko (coreano), zh (chino simplificado). Cada idioma tiene su propia dirección (`/<cod>/`, el rumano permanece en la raíz), `hreflang` y sitemap. El selector de idioma está en la cabecera (hoja inferior con búsqueda en el teléfono), en el pie de página y en la barra lateral; la primera visita recibe una sugerencia discreta en el idioma del teléfono, sin redirección automática, y los enlaces de idioma conservan la página actual.

- `single/i18n/langs.json` — el registro de idiomas (código, nombre propio, BCP 47, `og:locale`, `dir`, si las fechas se escriben en forma numérica).
- `single/i18n/<cod>.json` — la interfaz (≈500 textos, la clave es el texto rumano), el título, la descripción, las etiquetas y el pie de página. Comprobación: `node single/i18n/check.mjs` (claves que faltan o sobran, sustituciones `{0}`, letras mezcladas entre alfabetos).
- `content/i18n/<cod>/pages/*.md` y `content/i18n/<cod>/posts/*.md` — las páginas y los artículos traducidos (los mismos nombres de archivo que en RO). Sin traducción propia, el texto aparece en inglés (luego en rumano), con una nota y un enlace al original rumano; las páginas-guía, el sitemap y el RSS contienen solo lo que está realmente traducido.
- Qué está traducido en los 27 idiomas añadidos (lo que no lo está aparece en inglés, con una nota): toda la interfaz (≈500 textos) y las 27 páginas: las 9 páginas principales (acerca de, junta directiva, informa de un avistamiento, enlaces web, contacto, DDF, calidad, inicio, curso), las 10 páginas de sección (noticias internacionales, informes recientes, formación OVNI, investigaciones de ASFAN, opiniones e hipótesis, contactos con E.T., eventos, historia, revista RUFOR, películas) y las 8 páginas de aplicaciones y catálogos (orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). La página w26 y los artículos siguen en inglés: los 590 artículos existen solo en rumano, inglés y francés (en los demás idiomas se abre la versión inglesa y luego la rumana, con una nota).
- Para un idioma nuevo: añade la entrada en `langs.json`, el diccionario `<cod>.json` y (opcionalmente) las páginas; los idiomas con diccionario se activan automáticamente al compilar.
- Las traducciones de los idiomas añadidos posteriormente se hicieron con ayuda de IA y no han sido revisadas por hablantes nativos (la nota aparece en la hoja de idioma); las menos seguras: rmy, rue, crh, yi, hy, sq, eo, la, mientras que ja, ko y zh son las más recientes y aún no han sido revisadas por nativos. Las correcciones se hacen directamente en los archivos indicados arriba.
- Japonés, coreano y chino: `single/search.js` busca en ellos por subcadenas (no hay espacios entre las palabras) y acepta un solo carácter; el énfasis (`*…*`) aparece recto y en negrita, no en cursiva (clase `cj`, véase `lib.mjs` y `single/extra.css`); los textos ocultos de los enlaces externos y de los vídeos están en `single/i18n/md.json`.

## Calidad y seguridad

- La página tiene una `Content-Security-Policy` con `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; los scripts inline solo se permiten mediante hash SHA-256 (los estilos aún usan `'unsafe-inline'`).
- No establece cookies; `localStorage` solo guarda preferencias de aspecto y de vibración, en local, en el navegador. Sin analítica y sin scripts de terceros.
- Los únicos contenidos externos incrustables permitidos (`frame-src`): YouTube en modo `youtube-nocookie`, `videos.trom.tf` y el mapa de OpenStreetMap.
- Notificación de vulnerabilidades: [SECURITY.es.md](SECURITY.es.md); las actualizaciones de dependencias las vigila Dependabot.
