#!/usr/bin/env node
// Traducerea articolelor în cele 27 de limbi adăugate, pe unități mici și verificabile. Instrucțiuni: scripts/traducere/README.md
//
//   node scripts/traducere/traducere.mjs next [--units N]            ce urmează de făcut (ordinea în care se lucrează)
//   node scripts/traducere/traducere.mjs export <limbă> meta [--limit N]   titlurile și rezumatele care lipsesc, în părți de tradus
//   node scripts/traducere/traducere.mjs export <limbă> wave <K>     valul K de articole întregi, în părți de tradus
//   node scripts/traducere/traducere.mjs import <limbă> meta         preia părțile traduse (out) în content/i18n/<limbă>/meta.json
//   node scripts/traducere/traducere.mjs import <limbă> wave <K>     preia părțile traduse în content/i18n/<limbă>/posts/*.md și le verifică
//   node scripts/traducere/traducere.mjs check <limbă> [slug…]       verifică articolele traduse față de engleză (randare reală)
//   node scripts/traducere/traducere.mjs check <limbă> meta          verifică titlurile și rezumatele din meta.json
//   node scripts/traducere/traducere.mjs plan                        (re)creează scripts/traducere/plan.json (valurile de articole)
//   node scripts/traducere/traducere.mjs guard [dist]                estimează mărimea site-ului publicat față de limita GitHub Pages
import { readFile, writeFile, readdir, mkdir, rm, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { md, parseFront } from '../../lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const CI = join(ROOT, 'content/i18n');
const TMP = process.env.TRADUCERE_TMP || '/tmp/traducere';
const PLAN = join(ROOT, 'scripts/traducere/plan.json');
const LANGS = JSON.parse(await readFile(join(ROOT, 'single/i18n/langs.json'), 'utf8')).map(l => l.c).filter(c => !['ro', 'en', 'fr'].includes(c));
const RANK = ['Raportări recente', 'Investigații ASFAN', 'Contacte E.T.', 'Evenimente', 'Istorie', 'Opinii și ipoteze', 'Instruire OZN', 'Noutăți externe']; // ordinea secțiunilor; ce nu e aici, la urmă
const WAVE_WORDS = 6000, PART_WORDS = 2400, META_LINES = 60, MEDIA_MB = 490, PAGES_LIMIT_MB = 950;

const die = m => { console.error('EROARE: ' + m); process.exit(2); };
const [cmd, ...args] = process.argv.slice(2);
const VALUE_FLAGS = new Set(['units', 'limit']);
const flag = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : (VALUE_FLAGS.has(n) ? args[i + 1] : true); };
const pos = []; for (let i = 0; i < args.length; i++) { if (args[i].startsWith('--')) { if (VALUE_FLAGS.has(args[i].slice(2))) i++; } else pos.push(args[i]); }
const slugsOf = async dir => (await readdir(dir).catch(() => [])).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort();
const readMd = async f => parseFront(await readFile(f, 'utf8'));
const jsonOr = async (f, d) => JSON.parse(await readFile(f, 'utf8').catch(() => 'null')) ?? d;
const wc = s => s.replace(/\(https?:\/\/[^)]*\)|\(\/[^)]*\)|https?:\/\/\S+/g, '').split(/\s+/).filter(Boolean).length;
const needLang = l => { if (!LANGS.includes(l)) die(`limbă necunoscută „${l}”; limbile: ${LANGS.join(' ')}`); return l; };

/* ---------- inventar ---------- */
const POSTS = await slugsOf(join(ROOT, 'content/posts'));
const hasBody = {}; // limbă → Set(slug)
for (const l of LANGS) hasBody[l] = new Set(await slugsOf(join(CI, l, 'posts')));
const metaOf = {}; for (const l of LANGS) metaOf[l] = await jsonOr(join(CI, l, 'meta.json'), {});

/* ---------- planul valurilor ---------- */
async function makePlan() {
  const old = await jsonOr(PLAN, null);
  const inPlan = new Set((old ? old.waves : []).flatMap(w => w.slugs));
  const todo = POSTS.filter(s => !inPlan.has(s) && LANGS.some(l => !hasBody[l].has(s)));
  const rows = [];
  for (const s of todo) {
    const ro = await readMd(join(ROOT, 'content/posts', s + '.md'));
    const sec = (ro.meta.tags || [])[0] || '';
    const en = existsSync(join(CI, 'en/posts', s + '.md')) ? await readMd(join(CI, 'en/posts', s + '.md')) : ro;
    rows.push({ s, rank: RANK.includes(sec) ? RANK.indexOf(sec) : RANK.length, words: wc(en.body) + wc(en.meta.title || '') + wc(en.meta.summary || '') });
  }
  rows.sort((a, b) => a.rank - b.rank || a.words - b.words || (a.s < b.s ? -1 : 1));
  const waves = old ? old.waves : [];
  let cur = null;
  for (const r of rows) {
    if (!cur || (cur.words > 0 && cur.words + r.words > WAVE_WORDS * 1.15) || cur.rank !== r.rank && cur.words >= WAVE_WORDS * .5) { cur = { k: waves.length + 1, words: 0, rank: r.rank, slugs: [] }; waves.push(cur); }
    cur.slugs.push(r.s); cur.words += r.words;
  }
  const out = { waves: waves.map(w => ({ k: w.k, words: w.words, sectiune: RANK[w.rank] ?? 'alte secțiuni', rank: w.rank, slugs: w.slugs })) };
  await writeFile(PLAN, JSON.stringify(out, null, 1) + '\n');
  return out;
}
const getPlan = async () => (await jsonOr(PLAN, null)) || makePlan();

/* ---------- unități ---------- */
const lacksMeta = l => POSTS.filter(s => !hasBody[l].has(s) && !metaOf[l][s]);
async function units() {
  const plan = await getPlan(), out = [];
  for (const l of LANGS) { const n = lacksMeta(l).length; out.push({ kind: 'meta', l, todo: n, done: n === 0 }); }
  for (const w of plan.waves) for (const l of LANGS) { const n = w.slugs.filter(s => !hasBody[l].has(s)).length; out.push({ kind: 'wave', k: w.k, l, todo: n, total: w.slugs.length, words: w.words, sec: w.sectiune, done: n === 0 }); }
  return out;
}

/* ---------- înlocuirea adreselor cu §N ---------- */
function protect(text, urls) {
  const ph = u => { let i = urls.indexOf(u); if (i < 0) { urls.push(u); i = urls.length - 1; } return '§' + (i + 1); };
  return text
    .replace(/\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (m, u, t) => `](${ph(u)}${t})`)
    .replace(/\b(src|href|poster)="([^"]+)"/g, (m, a, u) => `${a}="${ph(u)}"`)
    .replace(/https?:\/\/[^\s)\]>"'§]+/g, ph)
    .replace(/\/media\/[^\s)\]>"'§]+/g, ph);
}
const unprotect = (text, urls) => text.replace(/§(\d+)/g, (m, n) => { const u = urls[+n - 1]; if (u === undefined) throw new Error('substituent necunoscut §' + n); return u; });

/* ---------- împărțirea în părți ---------- */
function splitSafe(body, max) {
  const paras = body.split(/\n{2,}/), chunks = []; let cur = [], w = 0, fence = false;
  const listy = p => /^\s*([-*+]|\d+[.)])\s|^\s*>|^\s*\||^\s*```/.test(p);
  for (let i = 0; i < paras.length; i++) {
    const p = paras[i], pw = p.split(/\s+/).filter(Boolean).length;
    cur.push(p); w += pw;
    if ((p.match(/^\s*```/gm) || []).length % 2) fence = !fence;
    const next = paras[i + 1];
    const safe = next !== undefined && !fence && !listy(p.split('\n').pop()) && !listy(next.split('\n')[0]);
    if (w >= max && safe) { chunks.push(cur.join('\n\n')); cur = []; w = 0; }
  }
  if (cur.length) chunks.push(cur.join('\n\n'));
  return chunks;
}
const REM = '#! Reguli: păstrează toți § (ex. §12) exact; nu traduce adrese; păstrează markdownul 1:1 (titluri, liste, **, *, >, linii goale); niciun rând nu începe cu „N. ” (cifră+punct+spațiu); nu scurta, nu adăuga; conventiile limbii: scripts/traducere/limbi.md';

/* ---------- export ---------- */
async function clearSrc(dir) { await mkdir(dir, { recursive: true }); for (const f of await readdir(dir)) if (/\.src\.txt$|^urls\.json$|^manifest\.json$/.test(f)) await rm(join(dir, f)); } // fișierele .out.txt rămân
async function exportMeta(l) {
  const limit = +flag('limit', 1e9);
  const dir = join(TMP, `${l}-meta`); await clearSrc(dir);
  const todo = lacksMeta(l).slice(0, limit), lines = [];
  for (const s of todo) { const en = await readMd(join(CI, 'en/posts', s + '.md')); lines.push([s, en.meta.title || '', en.meta.summary || ''].map(x => x.replace(/[\t\n]+/g, ' ')).join('\t')); }
  const parts = []; for (let i = 0; i < lines.length; i += META_LINES) parts.push(lines.slice(i, i + META_LINES));
  for (const [i, p] of parts.entries()) await writeFile(join(dir, `part-${String(i + 1).padStart(2, '0')}.src.txt`), `#! Fiecare linie: slug<TAB>titlu<TAB>rezumat. Scrie în part-NN.out.txt aceleași linii (același slug, aceeași ordine), cu titlul și rezumatul traduse; păstrează TAB-urile; rezumat gol rămâne gol; nume proprii, cifre și „…” de la sfârșit se păstrează. Convențiile: scripts/traducere/limbi.md\n` + p.join('\n') + '\n');
  console.log(`${l}: ${todo.length} articole fără titlu/rezumat tradus (din ${lacksMeta(l).length}); ${parts.length} părți în ${dir}`);
  console.log(`  pentru fiecare part-NN.src.txt scrie part-NN.out.txt; apoi: node scripts/traducere/traducere.mjs import ${l} meta`);
}
async function exportWave(l, k) {
  const plan = await getPlan(), w = plan.waves.find(x => x.k === +k); if (!w) die(`nu există valul ${k} (sunt ${plan.waves.length})`);
  const dir = join(TMP, `${l}-w${k}`); await clearSrc(dir);
  const slugs = w.slugs.filter(s => !hasBody[l].has(s)), urls = [], blocks = [], manifest = {};
  for (const s of slugs) {
    const raw = (await readFile(join(CI, 'en/posts', s + '.md'), 'utf8')).replace(/\r/g, '');
    const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw); if (!m) die('fără front matter: ' + s);
    const head = protect(m[1], urls), body = protect(m[2].replace(/^\n+/, '').replace(/\s+$/, ''), urls);
    const chunks = splitSafe(body, PART_WORDS); manifest[s] = chunks.length;
    chunks.forEach((c, i) => blocks.push({ s, i, w: c.split(/\s+/).filter(Boolean).length + (i ? 0 : 30), text: i === 0 ? `@@@ ${s}\n---\n${head}\n---\n\n${c}\n` : `@@+ ${s}\n${c}\n` }));
  }
  const parts = []; let cur = [], cw = 0;
  for (const b of blocks) { if (cur.length && (cw + b.w > PART_WORDS * 1.3 || b.i > 0)) { parts.push(cur); cur = []; cw = 0; } cur.push(b); cw += b.w; }
  if (cur.length) parts.push(cur);
  for (const [i, p] of parts.entries()) await writeFile(join(dir, `part-${String(i + 1).padStart(2, '0')}.src.txt`), REM + '\n' + p.map(b => b.text).join('\n'));
  await writeFile(join(dir, 'urls.json'), JSON.stringify(urls));
  await writeFile(join(dir, 'manifest.json'), JSON.stringify(manifest));
  console.log(`${l}, valul ${k} (${w.sectiune}): ${slugs.length} articole de tradus (din ${w.slugs.length}), ${blocks.reduce((a, b) => a + b.w, 0)} cuvinte, ${parts.length} părți în ${dir}`);
  console.log(`  pentru fiecare part-NN.src.txt scrie part-NN.out.txt (aceleași marcaje @@@ / @@+); apoi: node scripts/traducere/traducere.mjs import ${l} wave ${k}`);
}

/* ---------- verificări ---------- */
const cnt = (h, re) => (h.match(re) || []).length;
const sig = h => ({ h2: cnt(h, /<h2[ >]/g), h3: cnt(h, /<h3[ >]/g), p: cnt(h, /<p>/g), ul: cnt(h, /<ul>/g), li: cnt(h, /<li>/g), bq: cnt(h, /<blockquote>/g), strong: cnt(h, /<strong>/g), em: cnt(h, /<em[ >]/g), a: cnt(h, /<a /g), hr: cnt(h, /<hr>/g), video: cnt(h, /class="video"/g), pre: cnt(h, /<pre>/g), img: cnt(h, /<img /g) });
const hrefs = h => [...h.matchAll(/(?:href|src)="([^"]*)"/g)].map(m => m[1]).sort();
const nums = s => (s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/[\w.-]+@[\w.-]+/g, ' ').match(/\d+/g) || []).sort();
const LAT = /[A-Za-z\u00C0-\u024F]/, NON = /[\u0370-\u03FF\u0400-\u04FF\u0530-\u058F\u0590-\u05FF]/;
const diff = (a, b) => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); for (const x of b) m.set(x, (m.get(x) || 0) - 1); return [...m].filter(([, v]) => v).map(([k, v]) => `${k}${v > 0 ? ' (lipsește ' + v + '×)' : ' (în plus ' + -v + '×)'}`); };
const mixed = t => { const out = []; const txt = t.replace(/https?:\/\/\S+|[\w.-]+@[\w.-]+|\([^)]*\)\S*/g, ' '); for (const w of txt.split(/[\s,.;:!?()«»„“”"‘’'*_>|—–/\\[\]·•\u055A-\u055F\u0589\u058A\u060C\u061B\u061F\u06D4]+/)) for (const part of w.split(/[-־]/)) if (LAT.test(part) && NON.test(part)) out.push(part); return out; };
async function checkPosts(l, only = []) {
  const files = (await slugsOf(join(CI, l, 'posts'))).filter(s => !only.length || only.includes(s)); let bad = 0;
  for (const slug of files) {
    const en = await readMd(join(CI, 'en/posts', slug + '.md')), tr = await readMd(join(CI, l, 'posts', slug + '.md'));
    const he = md(en.body, 'en'), ht = md(tr.body, l), errs = [], warn = [], se = sig(he), st = sig(ht);
    for (const k of Object.keys(se)) if (se[k] !== st[k]) (k === 'em' ? warn : errs).push(`${k}: EN ${se[k]} ≠ ${st[k]}`);
    const dh = diff(hrefs(he), hrefs(ht)); if (dh.length) errs.push('href: ' + dh.join('; '));
    const dn = diff(nums(he), nums(ht)); if (dn.length) warn.push('cifre: ' + dn.join('; '));
    if (!tr.meta.title) errs.push('titlu lipsă');
    if (Object.keys(en.meta).join() !== Object.keys(tr.meta).join()) errs.push('chei front matter: ' + Object.keys(tr.meta).join());
    for (const m of mixed(tr.meta.title + ' ' + (tr.meta.summary || '') + ' ' + tr.body)) errs.push('litere amestecate: ' + m);
    if (/\t|\{\d\}|§\d/.test(tr.body + tr.meta.title)) errs.push('tab, {n} sau § rămas');
    { const plain = ht.replace(/<[^>]+>/g, ' '), pe = he.replace(/<[^>]+>/g, ' '); if (cnt(plain, /\*/g) > cnt(pe, /\*/g)) errs.push('asterisc rămas în text (emfază nerandată): ' + (plain.match(/.{0,20}\*.{0,20}/) || [''])[0]); }
    if (errs.length || warn.length) console.log(`${errs.length ? '✗' : '~'} ${l}/${slug}\n   ${errs.concat(warn).join('\n   ')}`);
    if (errs.length) bad++;
  }
  console.log(`${l}: ${files.length} articole verificate, ${bad} cu erori`);
  return bad;
}
async function checkMeta(l) {
  let bad = 0, n = 0;
  for (const [s, v] of Object.entries(metaOf[l])) {
    n++; const errs = [], warn = [];
    if (!Array.isArray(v) || v.length !== 2 || typeof v[0] !== 'string' || typeof v[1] !== 'string') { console.log(`✗ ${l}/${s}: intrare invalidă`); bad++; continue; }
    if (!existsSync(join(CI, 'en/posts', s + '.md'))) { console.log(`✗ ${l}/${s}: articol necunoscut`); bad++; continue; }
    const en = (await readMd(join(CI, 'en/posts', s + '.md'))).meta;
    if (!v[0].trim()) errs.push('titlu gol');
    if (!v[1].trim() && (en.summary || '').trim()) errs.push('rezumat gol');
    if (/\t|\n|§\d|\{\d\}/.test(v.join(' '))) errs.push('tab, rând nou, § sau {n}');
    for (const m of mixed(v.join(' '))) errs.push('litere amestecate: ' + m);
    const dn = diff(nums((en.title || '') + ' ' + (en.summary || '')), nums(v.join(' '))); if (dn.length) warn.push('cifre: ' + dn.join('; '));
    if (/^\s*\d+\.\s/.test(v[1]) || /\*/.test(v.join(''))) errs.push('rezumat cu marcaj markdown (N. sau *)');
    if (errs.length || warn.length) console.log(`${errs.length ? '✗' : '~'} ${l}/${s}\n   ${errs.concat(warn).join('\n   ')}`);
    if (errs.length) bad++;
  }
  console.log(`${l}: ${n} intrări meta verificate, ${bad} cu erori`);
  return bad;
}

/* ---------- import ---------- */
const outFiles = async dir => (await readdir(dir).catch(() => [])).filter(f => /^part-\d+\.out\.txt$/.test(f)).sort().map(f => join(dir, f));
async function importMeta(l) {
  const dir = join(TMP, `${l}-meta`), files = await outFiles(dir); if (!files.length) die(`nu există fișiere part-NN.out.txt în ${dir}`);
  const force = flag('force', false), src = new Map();
  for (const f of await readdir(dir)) if (/\.src\.txt$/.test(f)) for (const ln of (await readFile(join(dir, f), 'utf8')).replace(/\r/g, '').split('\n')) if (ln && !ln.startsWith('#!')) src.set(ln.split('\t')[0], ln.split('\t'));
  const d = { ...metaOf[l] }; let n = 0, kept = 0;
  for (const f of files) for (const ln of (await readFile(f, 'utf8')).replace(/\r/g, '').split('\n')) {
    if (!ln.trim() || ln.startsWith('#!')) continue;
    const p = ln.split('\t'); if (p.length !== 3) die(`${f}: linie cu ${p.length} câmpuri (trebuie 3, separate prin TAB): ${ln.slice(0, 80)}`);
    if (!src.has(p[0])) { console.log(`  (sărit: ${p[0]} nu face parte din exportul curent)`); continue; }
    if (!p[1].trim()) die(`${f}: titlu gol la ${p[0]}`);
    if (d[p[0]] && !force) { kept++; continue; } // deja preluat (eventual corectat de mână în meta.json): nu se suprascrie fără --force
    d[p[0]] = [p[1].trim(), p[2].trim()]; n++;
  }
  const sorted = Object.fromEntries(Object.entries(d).sort(([a], [b]) => a < b ? -1 : 1));
  await mkdir(join(CI, l), { recursive: true }); await writeFile(join(CI, l, 'meta.json'), JSON.stringify(sorted, null, 1) + '\n');
  metaOf[l] = sorted;
  const left = [...src.keys()].filter(s => !sorted[s]);
  console.log(`${l}: ${n} intrări noi${kept ? `, ${kept} deja existente păstrate` : ''}, ${Object.keys(sorted).length} în meta.json` + (left.length ? `; încă lipsesc ${left.length} din exportul curent: ${left.slice(0, 6).join(', ')}…` : ''));
  const bad = await checkMeta(l); process.exit(bad ? 1 : 0);
}
async function importWave(l, k) {
  const dir = join(TMP, `${l}-w${k}`), files = await outFiles(dir); if (!files.length) die(`nu există fișiere part-NN.out.txt în ${dir}`);
  const force = flag('force', false);
  const urls = JSON.parse(await readFile(join(dir, 'urls.json'), 'utf8')), manifest = JSON.parse(await readFile(join(dir, 'manifest.json'), 'utf8'));
  const got = {}; // slug → { first, chunks: [] }
  for (const f of files) {
    const raw = (await readFile(f, 'utf8')).replace(/\r/g, '').split('\n').filter(x => !x.startsWith('#!')).join('\n');
    const bl = raw.split(/^(@@[@+]) ([A-Za-z0-9_.-]+)[ \t]*\n/m);
    for (let i = 1; i < bl.length; i += 3) {
      const [mark, slug, text] = [bl[i], bl[i + 1], bl[i + 2].replace(/^\n+/, '').replace(/\s+$/, '')];
      if (!(slug in manifest)) { console.log(`  (sărit: ${slug} nu face parte din exportul curent)`); continue; }
      const g = got[slug] ||= { chunks: [] };
      if (mark === '@@@') { if (g.first !== undefined) die(`${f}: bloc @@@ dublat pentru ${slug}`); g.first = text; } else g.chunks.push(text);
    }
  }
  const written = [], incomplete = [], failed = [];
  for (const [slug, g] of Object.entries(got)) {
    if (hasBody[l].has(slug) && !force) continue; // deja scris (eventual corectat de mână): nu se suprascrie fără --force
    if (g.first === undefined || g.chunks.length !== manifest[slug] - 1) { incomplete.push(`${slug} (${(g.first === undefined ? 0 : 1) + g.chunks.length}/${manifest[slug]} părți)`); continue; }
    try {
      const m = /^---\n([\s\S]*?)\n---\n*([\s\S]*)$/.exec(g.first); if (!m) throw new Error('lipsește front matter-ul');
      const en = await readMd(join(CI, 'en/posts', slug + '.md'));
      const keys = m[1].split('\n').filter(x => x.trim()).map(x => x.split(':', 1)[0]);
      if (keys.join() !== Object.keys(en.meta).join()) throw new Error(`chei front matter ${keys.join()} în loc de ${Object.keys(en.meta).join()}`);
      const text = unprotect(`---\n${m[1]}\n---\n\n${[m[2], ...g.chunks].filter(x => x.trim()).join('\n\n')}\n`, urls);
      await mkdir(join(CI, l, 'posts'), { recursive: true }); await writeFile(join(CI, l, 'posts', slug + '.md'), text); hasBody[l].add(slug); written.push(slug);
    } catch (e) { failed.push(`${slug}: ${e.message}`); }
  }
  const waiting = Object.keys(manifest).filter(s => !hasBody[l].has(s));
  console.log(`${l}, valul ${k}: ${written.length} articole scrise` + (incomplete.length ? `; incomplete: ${incomplete.join(', ')}` : '') + (failed.length ? `; EȘUATE: ${failed.join(' | ')}` : '') + `; mai lipsesc ${waiting.length} din val`);
  const bad = written.length ? await checkPosts(l, written) : 0; process.exit(bad || failed.length ? 1 : 0);
}

/* ---------- ce urmează ---------- */
async function next() {
  const all = await units(), n = +flag('units', 6);
  const phase = (k, label) => { const u = all.filter(x => x.kind === k); return `${label}: ${u.filter(x => x.done).length}/${u.length} unități gata`; };
  console.log(phase('meta', 'titluri și rezumate (meta)') + ' | ' + phase('wave', 'articole întregi (valuri)'));
  const pend = all.filter(x => !x.done).slice(0, n);
  if (!pend.length) { console.log('Totul e tradus în toate limbile. Nu mai e nimic de făcut.'); return; }
  console.log(`Următoarele ${pend.length} unități, în ordine:`);
  pend.forEach((u, i) => console.log(` ${i + 1}. ` + (u.kind === 'meta'
    ? `${u.l} — titluri și rezumate pentru ${u.todo} articole → node scripts/traducere/traducere.mjs export ${u.l} meta`
    : `${u.l} — valul ${u.k} (${u.sec}, ${u.total} articole, ≈${u.words} cuvinte${u.todo < u.total ? `, mai lipsesc ${u.todo}` : ''}) → node scripts/traducere/traducere.mjs export ${u.l} wave ${u.k}`)));
}
async function sizeMb(dir, skip = []) { let t = 0; for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) { const p = join(dir, e.name); if (e.isDirectory()) { if (!skip.includes(e.name)) t += await sizeMb(p, skip); } else t += (await stat(p)).size / 1048576; } return t; }
async function guard() {
  const dist = args[0] || join(ROOT, 'dist'); if (!existsSync(dist)) die('nu există ' + dist + ' (rulează întâi node scripts/build-single.mjs --site dist)');
  const media = existsSync(join(dist, 'media')) ? await sizeMb(join(dist, 'media')) : 0, rest = await sizeMb(dist, ['media']), total = rest + (media || MEDIA_MB);
  console.log(`site fără media: ${rest.toFixed(0)} MB; media: ${(media || MEDIA_MB).toFixed(0)} MB${media ? '' : ' (estimat, nu e în acest depozit)'}; total estimat ${total.toFixed(0)} MB din limita de ${PAGES_LIMIT_MB} MB (GitHub Pages: 1 GB)`);
  if (total > PAGES_LIMIT_MB) { console.log('✗ mărimea estimată depășește limita: NU publica; raportează problema'); process.exit(1); }
  console.log('✓ încape');
}

switch (cmd) {
  case 'next': await next(); break;
  case 'plan': { const p = await makePlan(); console.log(`${p.waves.length} valuri, ${p.waves.reduce((a, w) => a + w.slugs.length, 0)} articole, ${p.waves.reduce((a, w) => a + w.words, 0)} cuvinte → ${PLAN}`); break; }
  case 'export': { const l = needLang(pos[0]); if (pos[1] === 'meta') await exportMeta(l); else if (pos[1] === 'wave' && pos[2]) await exportWave(l, pos[2]); else die('folosește: export <limbă> meta | export <limbă> wave <K>'); break; }
  case 'import': { const l = needLang(pos[0]); if (pos[1] === 'meta') await importMeta(l); else if (pos[1] === 'wave' && pos[2]) await importWave(l, pos[2]); else die('folosește: import <limbă> meta | import <limbă> wave <K>'); break; }
  case 'check': { const l = needLang(pos[0]); const bad = pos[1] === 'meta' ? await checkMeta(l) : await checkPosts(l, pos.slice(1)); process.exit(bad ? 1 : 0); }
  case 'guard': await guard(); break;
  default: console.log(await readFile(fileURLToPath(import.meta.url), 'utf8').then(t => t.split('\n').slice(1, 12).join('\n').replace(/^\/\/ ?/gm, '')));
}
