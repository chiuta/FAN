// node scripts/translation-status.mjs  — cât e tradus, pe limbi: pagini, articole, titluri/rezumate (meta.json), cazuri din Enciclopedie
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const langs = JSON.parse(await readFile(join(ROOT, 'single/i18n/langs.json'), 'utf8'));
const ls = async d => (await readdir(join(ROOT, d)).catch(() => [])).filter(f => f.endsWith('.md'));
const rj = async f => JSON.parse(await readFile(join(ROOT, f), 'utf8').catch(() => 'null'));
const posts = (await ls('content/posts')).length, pages = (await ls('content/pages')).length;
const enc = ((await rj('content/enc-cases.json')) || []).length;
const w = (s, n) => String(s).padStart(n);
const rows = [];
for (const l of langs) {
  if (l.c === 'ro') continue;
  const p = (await ls(`content/i18n/${l.c}/posts`)).length, g = (await ls(`content/i18n/${l.c}/pages`)).length;
  const m = Object.keys((await rj(`content/i18n/${l.c}/meta.json`)) || {}).length, e = Object.keys((await rj(`content/i18n/${l.c}/enc-cases.json`)) || {}).length;
  rows.push({ c: l.c, g, p, m, e });
}
console.log(`limbă  pagini/${pages}  articole/${posts}  titluri+rezumate  Enciclopedie/${enc}`);
let tp = 0, tg = 0;
for (const r of rows) { console.log(`${r.c.padEnd(5)}  ${w(r.g, 6)}      ${w(r.p, 6)}        ${w(r.m, 6)}           ${w(r.e, 6)}`); tp += r.p; tg += r.g; }
const lg = rows.filter(r => !['en', 'fr'].includes(r.c));
console.log(`\ncele ${lg.length} de limbi adăugate: articole traduse ${lg.reduce((s, r) => s + r.p, 0)} din ${lg.length * posts} (${(100 * lg.reduce((s, r) => s + r.p, 0) / (lg.length * posts)).toFixed(1)} %), pagini ${lg.reduce((s, r) => s + r.g, 0)} din ${lg.length * pages}`);
