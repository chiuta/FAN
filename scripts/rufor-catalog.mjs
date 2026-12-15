// Generează content/media/rufor/catalog.json din content/media/rufor/<id>/meta.json.
// Folosire: node scripts/rufor-catalog.mjs [director-rufor]   (implicit content/media/rufor)
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(process.argv[2] || join(ROOT, 'content/media/rufor'));
const SITE = 'https://asfanufo.ro/images/sampledata/imagini/rufor/';
const PAGE = 'https://asfanufo.ro/index.php/revista-rufor';
const SERIES = [
  { key: 'oficiala', title: 'Seria oficială', years: '1994–1996', pdf: f => SITE + encodeURIComponent(f) },
  { key: 'samizdat', title: 'Seria samizdat', years: '1979–1986', pdf: f => SITE + 'Rufor_1979/' + encodeURIComponent(f) },
];
// ordine naturală: of01 < of02 < … < of12-13 < of14 … < of20 < of20a < of21; s01 < s02 …
const sortKey = id => { const m = /^[a-z]+(\d+)(.*)$/.exec(id); return m ? [+m[1], m[2]] : [1e9, id]; };
const cmp = (a, b) => { const x = sortKey(a.id), y = sortKey(b.id); return x[0] - y[0] || (x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0); };
const metas = [];
for (const d of await readdir(DIR, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  try { metas.push(JSON.parse(await readFile(join(DIR, d.name, 'meta.json'), 'utf8'))); } catch { console.warn('fără meta.json:', d.name); }
}
const out = { series: SERIES.map(s => ({
  key: s.key, title: s.title, years: s.years,
  issues: metas.filter(m => m.series === s.key).sort(cmp).map(m => {
    const it = { id: m.id, title: m.title, issue: m.issue, year: m.year ?? null, pages: m.pages, w: m.w, h: m.h, ocr: !!m.ocr };
    if (m.volume != null) it.volume = m.volume; if (m.global != null) it.global = m.global; if (m.sizes) it.sizes = m.sizes;
    it.pdf = m.file ? s.pdf(m.file) : PAGE; return it;
  })
})).filter(s => s.issues.length) };
await writeFile(join(DIR, 'catalog.json'), JSON.stringify(out));
console.log(`catalog.json: ${out.series.map(s => `${s.key} ${s.issues.length} numere`).join(', ')} (${DIR})`);
