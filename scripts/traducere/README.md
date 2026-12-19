# Traducerea articolelor rămase, pe loturi

Cele 27 de limbi adăugate (`it es pt de hu uk ru bg sr mk pl cs sk hr sq el hy tr crh rmy rue yi eo la ja ko zh`) au interfața, cele 28 de pagini, enciclopedia și 90 de articole traduse. Rămân **500 de articole** (≈ 300.000 de cuvinte pe limbă), care apar în engleză, cu notă. Acest folder conține uneltele și regulile pentru a le traduce treptat, în sesiuni scurte, fiecare verificabilă și publicabilă separat. Starea: `node scripts/translation-status.mjs`.

Se lucrează pe **unități**, în ordinea dată de `node scripts/traducere/traducere.mjs next`:

1. **Titluri și rezumate** (`meta`): pentru fiecare limbă, titlul și rezumatul tuturor celor 500 de articole, în `content/i18n/<cod>/meta.json`. Listele, căutarea și cardurile arată imediat titluri în limba cititorului, chiar dacă textul se deschide încă în engleză.
2. **Valuri de articole întregi** (`wave`): `plan.json` împarte cele 500 de articole în 52 de valuri de ≈ 6.000 de cuvinte (întâi „Raportări recente”, apoi investigații, contacte E.T., evenimente, istorie, opinii, instruire, noutăți externe; în fiecare secțiune, cele mai scurte întâi). O unitate = un val într-o limbă, scris în `content/i18n/<cod>/posts/<slug>.md`. Valurile se fac pe rând pentru toate limbile.

Starea se deduce din fișiere (nu există alt registru), deci o unitate întreruptă se reia de unde a rămas.

## Pregătirea (sesiune nouă)

```bash
# depozitul: apelează add_repo (owner chiuta, repo FAN, access push) și clonează cum indică rezultatul;
# fără fișierele media (≈ 470 MB), care nu sunt necesare:
git clone --depth 1 --filter=blob:none --sparse <adresa din rezultatul add_repo> fan && cd fan
git sparse-checkout set --no-cone '/*' '!/content/media/'
git config user.email alexio@trom.tf && git config user.name Alexio
node --version            # ≥ 22 e suficient pentru aceste scripturi (CI-ul rulează pe cel mai recent)
npm ci --ignore-scripts --no-fund      # esbuild: minimizare ca în CI; fără el construirea merge, dar mărimea estimată iese mai mare
node scripts/traducere/traducere.mjs next --units 8
```

## O unitate, pas cu pas

1. **Citește convențiile**: secțiunea limbii din `limbi.md`, două articole deja traduse în acea limbă (`content/i18n/<cod>/posts/nurnberg-1561-batalia-din-cer.md`, `roswell-1947.md`) și, pentru termeni, `single/i18n/<cod>.json`.
2. **Exportă**: `node scripts/traducere/traducere.mjs export <cod> meta` sau `export <cod> wave <K>`. Se creează `/tmp/traducere/<cod>-meta/` sau `/tmp/traducere/<cod>-w<K>/` cu fișiere `part-NN.src.txt` (≤ ≈ 2.400 de cuvinte fiecare). În sursă, adresele sunt înlocuite cu `§N`.
3. **Tradu parte cu parte**: citește `part-NN.src.txt` (Read) și scrie `part-NN.out.txt` (Write) în același folder, cu **același format**:
   - `meta`: aceleași linii `slug<TAB>titlu<TAB>rezumat`, în aceeași ordine, cu titlul și rezumatul traduse.
   - `wave`: aceleași marcaje `@@@ slug` (început de articol, cu front matter `title:` și `summary:` traduse) și `@@+ slug` (continuarea unui articol lung), același număr de paragrafe, titluri, liste, citate, `**` și `*`, toți `§N` la locul lor.
   Nu scurta, nu adăuga, nu rezuma; nu tipări textul în conversație, scrie-l direct în fișier.
4. **Preia și verifică**: după fiecare 2–3 părți și la sfârșit, `node scripts/traducere/traducere.mjs import <cod> meta` sau `import <cod> wave <K>`. Scrie fișierele și rulează verificarea (structură randată față de engleză: titluri, paragrafe, liste, legături, imagini; cifre; litere amestecate între alfabete; asteriscuri rămase). `✗` = eroare de reparat; `~ cifre` = avertisment (verifică: cifrele pot fi scrise altfel în limbă). Corectează **direct în fișierul `.md`** (sau în `meta.json`), nu în `.out.txt` (importul nu suprascrie ce există fără `--force`), apoi `node scripts/traducere/traducere.mjs check <cod> [slug…]` (sau `check <cod> meta`) până la `0 cu erori`.
5. **Citește**: deschide 2–3 articole traduse la întâmplare și caută cuvinte rămase în engleză, formulări literale, alfabete amestecate, ghilimele greșite.
6. **Publică unitatea** (vezi mai jos), apoi treci la următoarea.

## Verificare și publicare (după fiecare unitate)

```bash
node scripts/build-single.mjs --site dist            # construire completă de probă (30–70 s)
node scripts/verify-security.mjs dist
node scripts/traducere/traducere.mjs guard           # încape sub limita de 1 GB a GitHub Pages
git add content/i18n
git commit -m "Traducere pe loturi: <cod> — <titluri și rezumate | valul K (secțiunea)>, N articole"
git pull --rebase origin main && git push origin main
```

- Mesajele de commit sunt în română. `git push` poate afișa „repository moved”: e normal.
- `npm run build:single` **nu** e necesar (fișierele `index*.html` din rădăcină conțin doar ro/en/fr).
- Conflicte la `git pull --rebase`: în `content/i18n/<cod>` păstrează ambele părți (altă sesiune a tradus altceva); în fișiere generate (`index*.html`) regenerează cu `npm run build:single`; dacă nu e clar, oprește-te și raportează.
- După ultimul push, așteaptă construirea: `gh run list --repo chiuta/FAN --workflow "Publică pe GitHub Pages" --limit 3` (durează 3–4 minute). Dacă eșuează din cauza unei traduceri, repar-o; dacă nu reușești repede, `git revert` pe commit-ul tău, push, și raportează.

## Reguli

- Se modifică **doar** `content/i18n/<cod>/posts/*.md` și `content/i18n/<cod>/meta.json` pentru cele 27 de limbi. Nu se ating `content/posts`, `content/i18n/en`, `content/i18n/fr`, scripturile, fluxurile de lucru, interfața (`single/i18n/*.json`), secretele sau credențialele.
- Nu se rescriu traduceri existente (în afară de corecturi evidente în unitatea curentă). Nu se folosesc servicii externe de traducere, nu se copiază text din alte site-uri.
- Fără `git push --force`. Fără subagenți: se lucrează singur, în ordine.
- Calitatea contează mai mult decât viteza: text natural, fidel, cu convențiile din `limbi.md`. Traducerile sunt făcute cu AI și neverificate de vorbitori nativi; nu se pretinde altceva.

## Timp și raport

- Lucrează cel mult ≈ 3 ore (verifică cu `date`); nu începe o unitate nouă după ≈ 2 ore 30 de minute. După **fiecare unitate** fă commit și push (munca nu se pierde dacă sesiunea se oprește).
- La final trimite utilizatorului, cu `SendUserMessage`, în română, 4–6 rânduri: ce unități ai terminat (limbă, titluri/val), cifrele din `node scripts/translation-status.mjs`, probleme întâlnite, ce urmează.
- Dacă nu poți clona depozitul sau publica, spune-o clar și oprește-te; nu inventa rezultate.
