# fan.fediverse.ro — ASFAN-România

Site static al **ASFAN** (Asociația pentru Studiul Fenomenelor Aerospațiale Neidentificate), care reunește conținutul `asfanufo.ro` (Joomla, ~210 articole) și `site.asfan.online` (documentare integrală RO/EN). Fără cookie-uri, fără urmărire, GitHub Pages. Generator propriu, fără dependențe; **Node.js 24+**. Modelul: `string.fediverse.ro`.

- `content/posts`, `content/pages` — conținutul (RO); `content/i18n/en/` — traduceri EN preluate din site.asfan.online. Materialele fără dată cunoscută au `dated: false` (data nu se afișează).
- Teme: **ASFAN** (implicită, ca site.asfan.online), **ASFANUFO** (clasic, ca asfanufo.ro) și temele animate/contrast.
- `content/media-map.json` — imaginile rămân legate de originalele de pe asfanufo.ro; `npm run images` le descarcă în `content/media` (rulează-l de pe calculatorul tău, apoi commit).

```bash
npm run build:single   # index.html (single-file)
npm run build          # site complet în dist/
npm run admin          # administrare locală
```
Publicare: push pe `main` → GitHub Actions. `CNAME`: `fan.fediverse.ro`. Commit-uri cu `alexio@trom.tf`. Licență: Apache-2.0.

## Calitate și securitate

- Pagina are `Content-Security-Policy` cu `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; scripturile inline sunt permise doar prin hash SHA-256 (stilurile încă folosesc `'unsafe-inline'`).
- Nu setează cookie-uri; în `localStorage` se păstrează doar preferințe de aspect și vibrație, local, în browser. Fără analitice și fără scripturi de la terți.
- Singurele încorporări externe permise (`frame-src`): YouTube în modul `youtube-nocookie`, `videos.trom.tf` și harta OpenStreetMap.
- Raportarea vulnerabilităților: [SECURITY.md](SECURITY.md); actualizările de dependențe sunt urmărite de Dependabot.
