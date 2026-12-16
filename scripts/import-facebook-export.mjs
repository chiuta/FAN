#!/usr/bin/env node
// Importă postările dintr-o arhivă oficială Facebook ("Descarcă informațiile tale" / "Descarcă pagina")
// în content/posts/*.md. Folosire:
//   node scripts/import-facebook-export.mjs <folder-arhivă-dezarhivată> [--write] [--min=300] [--tag="Raportări recente"]
// Fără --write rulează doar în simulare (afișează ce ar importa). Formatul JSON al arhivei este necesar
// (la export alege „Format: JSON”). Postările deja prezente pe site (potrivire pe secvențe de 6 cuvinte) sunt sărite.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith('--'));
const flag = (n, d) => (args.find(a => a.startsWith(`--${n}=`)) || '').split('=').slice(1).join('=') || d;
const WRITE = args.includes('--write');
const MIN = +flag('min', 200);              // lungime minimă a textului (caractere)
const TAG = flag('tag', 'Raportări recente');
if (!dir || !fs.existsSync(dir)) { console.error('Dă folderul arhivei dezarhivate.'); process.exit(1); }

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const POSTS = path.join(ROOT, 'content/posts');
const MEDIA = path.join(ROOT, 'content/media/fb');

// Facebook scrie UTF-8 ca latin1 în JSON ("Ã¢" în loc de "â"); îl repar.
const fix = s => { try { return Buffer.from(String(s), 'latin1').toString('utf8'); } catch { return String(s); } };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
const shingles = t => { const w = norm(t), o = new Set(); for (let i = 0; i + 6 <= w.length; i++) o.add(w.slice(i, i + 6).join(' ')); return o; };
const slugify = s => norm(s).slice(0, 9).join('-') || 'postare';

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out); else if (/\.json$/i.test(e.name) && /post/i.test(p)) out.push(p);
  }
  return out;
}

// corpus existent
const known = new Set();
for (const f of fs.readdirSync(POSTS)) if (f.endsWith('.md')) for (const s of shingles(fs.readFileSync(path.join(POSTS, f), 'utf8'))) known.add(s);

function covered(text) {
  const sh = [...shingles(text)];
  if (!sh.length) return true;
  return sh.filter(s => known.has(s)).length / sh.length > 0.5;
}

let items = [];
for (const f of walk(dir)) {
  let j; try { j = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { continue; }
  const arr = Array.isArray(j) ? j : Object.values(j).find(Array.isArray) || [];
  for (const p of arr) {
    if (!p || typeof p !== 'object' || !p.timestamp) continue;
    const text = fix((p.data || []).map(d => d.post || '').filter(Boolean).join('\n\n')).trim();
    const media = [], links = [];
    for (const a of p.attachments || []) for (const d of a.data || []) {
      if (d.media?.uri) media.push(d.media.uri);
      if (d.external_context?.url) links.push(fix(d.external_context.url));
    }
    items.push({ ts: p.timestamp, title: fix(p.title || ''), text, media, links, file: f });
  }
}
items.sort((a, b) => a.ts - b.ts);
console.log(`Găsite ${items.length} postări în arhivă.`);

let n = 0, dup = 0, short = 0;
for (const it of items) {
  if (it.text.length < MIN) { short++; continue; }
  if (covered(it.text)) { dup++; continue; }
  const date = new Date(it.ts * 1000).toISOString().slice(0, 10);
  const lines = it.text.split('\n').map(s => s.trim()).filter(Boolean);
  const title = lines[0].length <= 110 ? lines[0] : lines[0].slice(0, 100).replace(/\s+\S*$/, '') + '…';
  const slug = `${date}-${slugify(title)}`;
  const out = path.join(POSTS, `${slug}.md`);
  if (fs.existsSync(out)) { dup++; continue; }
  const imgs = [];
  for (const m of it.media.filter(u => /\.(jpe?g|png|webp)$/i.test(u))) {
    const src = path.join(dir, m);
    if (!fs.existsSync(src)) continue;
    const name = `${slug}-${imgs.length + 1}.webp`;
    if (WRITE) { fs.mkdirSync(MEDIA, { recursive: true }); execFileSync('convert', [src, '-auto-orient', '-resize', '1600x1600>', '-quality', '80', path.join(MEDIA, name)]); }
    imgs.push(`fb/${name}`);
  }
  const body = [lines.slice(1).join('\n\n') || '', ...imgs.map(i => `![](/media/${i})`), ...it.links.map(l => `Link: ${l}`)].filter(Boolean).join('\n\n');
  const summary = (lines.slice(1).join(' ') || lines[0]).replace(/\s+/g, ' ').replace(/"/g, '\\"').slice(0, 200);
  const md = `---\ntitle: ${title.replace(/:/g, ' –')}\ndate: ${date}\ntags: ${TAG}, Facebook ASFAN\nsummary: ${summary}\ncover: ${imgs[0] ? '/media/' + imgs[0] : ''}\nsource: https://www.facebook.com/asfanufo/\ndraft: false\n---\n\n${body}\n`;
  n++;
  console.log(`${WRITE ? '+' : '·'} ${date}  ${title}  (${it.text.length} car., ${imgs.length} img)`);
  if (WRITE) fs.writeFileSync(out, md);
}
console.log(`\n${WRITE ? 'Scrise' : 'De importat'}: ${n} · deja pe site: ${dup} · prea scurte: ${short}`);
if (!WRITE) console.log('Rulează din nou cu --write ca să creezi fișierele; apoi: npm run build && npm run build:single');
else console.log('Traducerile EN/FR se adaugă separat (content/i18n/<lang>/posts + meta.json).');
