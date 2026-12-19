#!/usr/bin/env node
// Verifică dicționarele de interfață: chei lipsă/în plus față de sursele care folosesc _('…'),
// marcajele {0}, {1}… și etichetele HTML păstrate, escape-urile \n, valori goale.
// Rulare: node single/i18n/check.mjs [cod …]   (fără argumente: toate limbile din langs.json cu fișier)
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = process.env.I18N_DIR ? resolve(process.env.I18N_DIR) : join(ROOT, 'single/i18n');
const reg = JSON.parse(await readFile(join(ROOT, 'single/i18n/langs.json'), 'utf8'));
const want = process.argv.slice(2).length ? process.argv.slice(2) : reg.map(l => l.c).filter(c => c !== 'ro' && existsSync(join(DIR, c + '.json')));

// chei folosite în cod
const SRC = ['single/template.html', 'single/search.js', 'single/rufor.js', 'single/astro.js'];
const used = new Set();
const re = /(?<![\w$.])_\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1/g;
for (const f of SRC) {
  const t = await readFile(join(ROOT, f), 'utf8');
  for (const m of t.matchAll(re)) {
    let k = m[2];
    if (m[1] === '`' && k.includes('${')) continue;
    k = k.replace(/\\n/g, '\n').replace(/\\(['"`\\])/g, '$1').replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
    used.add(k);
  }
}
for (const k of JSON.parse(await readFile(join(ROOT, 'single/i18n/dynamic.json'), 'utf8')).chei) used.add(k); // chei construite dinamic în cod
const ph = s => (s.match(/\{\d+\}/g) || []).sort().join(',');
const tg = s => (s.match(/<\/?[a-z][^>]*>/gi) || []).map(x => x.replace(/\s.*?>/, '>')).sort().join(',');
let bad = 0;
const en = JSON.parse(await readFile(join(DIR, 'en.json'), 'utf8'));
for (const c of want) {
  const d = JSON.parse(await readFile(join(DIR, c + '.json'), 'utf8'));
  const msg = [];
  for (const k of used) if (!(k in d.ui)) msg.push('lipsește: ' + JSON.stringify(k.slice(0, 70)));
  for (const k of Object.keys(d.ui)) if (!used.has(k)) msg.push('în plus (neutilizat): ' + JSON.stringify(k.slice(0, 60)));
  for (const [k, v] of Object.entries(d.ui)) {
    if (typeof v !== 'string' || !v.trim()) { msg.push('gol: ' + JSON.stringify(k.slice(0, 60))); continue; }
    if (ph(k) !== ph(v)) msg.push(`marcaje {n} diferite: ${JSON.stringify(k.slice(0, 50))} → ${JSON.stringify(v.slice(0, 50))}`);
    if (tg(k) !== tg(v)) msg.push(`etichete HTML diferite: ${JSON.stringify(k.slice(0, 50))} → ${JSON.stringify(v.slice(0, 60))}`);
    if (k.includes('\n') !== v.includes('\n')) msg.push('linie nouă diferită: ' + JSON.stringify(k.slice(0, 50)));
  }
  for (const part of ['tags', 'footer', 'stub']) {
    for (const k of Object.keys(en[part] || {})) if (!d[part] || !(k in d[part])) msg.push(`${part}.${k} lipsește`);
    for (const [k, v] of Object.entries(d[part] || {})) if (typeof v !== 'string' || !v.trim()) msg.push(`${part}.${k} gol`);
  }
  for (const k of ['name', 'tagline', 'description']) if (!d[k]) msg.push(k + ' lipsește');
  const ok = msg.length === 0;
  console.log(`${ok ? '✓' : '✗'} ${c}: ${Object.keys(d.ui).length} texte de interfață${ok ? '' : ', ' + msg.length + ' probleme'}`);
  for (const m of msg.slice(0, 12)) console.log('    ' + m);
  if (msg.length > 12) console.log(`    … și încă ${msg.length - 12}`);
  if (!ok) bad++;
}
console.log(`chei folosite în cod: ${used.size}`);
process.exit(bad ? 1 : 0);
