// Generează index.html: tot conținutul (text, pagini, teme, QR) într-un singur fișier HTML.
// Imaginile rămân EXTERNE, la rezoluție maximă (originalele de pe WordPress), cu copii de rezervă în repo.
// Folosire: node scripts/build-single.mjs [fișier-ieșire]
import { readdir, readFile, writeFile, mkdir, cp, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
let ESB = null; try { ESB = await import('esbuild'); } catch { console.log('esbuild lipsește — fără minimizare (npm install)'); }
import { createHash } from 'node:crypto';
const seal = h => { // CSP: scripturile inline sunt permise doar prin hash SHA-256 (fără 'unsafe-inline' pentru scripturi)
  const hs = [...h.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].filter(m => !/type="application\/(ld\+)?json"/.test(m[0].slice(0, m[0].indexOf('>') + 1)) && m[1].trim()).map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  return h.replace(/(Content-Security-Policy" content=")([^"]*)"/, (a, pre, v) => pre + v.replace("script-src 'self' 'unsafe-inline'", `script-src 'self' ${[...new Set(hs)].join(' ')}`).replace("base-uri 'self'", "base-uri 'none'").replace("form-action 'self'", "form-action 'none'") + '; upgrade-insecure-requests"');
};
const minHtml = async h => { if (!ESB) return h; const parts = h.split(/(<script>[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>)/g); for (let i = 1; i < parts.length; i += 2) { const m = parts[i].match(/^<(script|style)>([\s\S]*)<\/\1>$/); if (!m || m[2].length < 2000) continue; try { const r = await ESB.transform(m[2], { loader: m[1] === 'script' ? 'js' : 'css', minify: true, legalComments: 'none', target: 'es2020' }); parts[i] = `<${m[1]}>${r.code.trim()}</${m[1]}>`; } catch (er) { console.log('minimizare omisă:', er.message.split('\n')[0]); } } return parts.join(''); };
import { fileURLToPath } from 'node:url';
import { parseFront, md, slugify } from '../lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DRAFTS = process.argv.includes('--drafts');
const ARGS = process.argv.slice(2).filter(a => a !== '--drafts' && a !== '--all-langs');
const SITE_DIR = ARGS[0] === '--site' ? resolve(process.cwd(), ARGS[1] || 'dist') : null;
const OUT0 = SITE_DIR ? join(SITE_DIR, 'index.html') : (ARGS[0] ? resolve(process.cwd(), ARGS[0]) : join(ROOT, 'index.html'));
const site = JSON.parse(await readFile(join(ROOT, 'site.config.json'), 'utf8'));
try { const cn = (await readFile(join(ROOT, 'CNAME'), 'utf8')).trim().split(/\s+/)[0]; if (cn) site.singleUrl = 'https://' + cn; } catch { }
const IM = JSON.parse(await readFile(join(ROOT, 'content/media-map.json'), 'utf8'));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const repoPath = site.repo.replace('https://github.com/', '');

async function load_unused(dir) {
  const out = [];
  for (const f of (await readdir(join(ROOT, dir))).filter(f => f.endsWith('.md'))) {
    const { meta, body } = parseFront(await readFile(join(ROOT, dir, f), 'utf8'));
    out.push({ meta, body, slug: meta.slug || f.replace(/\.md$/, '') });
  }
  return out;
}

/* ---------- limbi: registrul (single/i18n/langs.json) are cele 27 de limbi; sunt active doar cele care au fișier de interfață (single/i18n/<cod>.json) ----------
   Fișierele single-file de la rădăcină (index.html, index.en.html, index.fr.html) rămân doar în ro/en/fr (cele din repo);
   celelalte limbi se construiesc în varianta de site (--site dist) sau, la cerere, cu --all-langs. */
const I18N_DIR = process.env.I18N_DIR ? resolve(process.env.I18N_DIR) : join(ROOT, 'single/i18n'); // I18N_DIR: director alternativ cu traduceri (pentru probe), fără a atinge repo-ul
const REG = JSON.parse(await readFile(join(ROOT, 'single/i18n/langs.json'), 'utf8'));
const ALLFLAG = process.argv.includes('--all-langs');
const ALL = REG.filter(l => l.c === 'ro' || existsSync(join(I18N_DIR, `${l.c}.json`)));
const LANGS_ALL = ALL.map(l => l.c);
const LI = Object.fromEntries(ALL.map(l => [l.c, l]));
const LNAME = Object.fromEntries(ALL.map(l => [l.c, l.n]));
const BASE = Object.fromEntries(ALL.map(l => [l.c, l.c === 'ro' ? '' : '/' + l.c]));
const LANGS = SITE_DIR || ALLFLAG ? LANGS_ALL : LANGS_ALL.filter(c => ['ro', 'en', 'fr'].includes(c)); // limbile generate acum
const I18N = { ro: null };
for (const l of LANGS_ALL.slice(1)) I18N[l] = JSON.parse(await readFile(join(I18N_DIR, `${l}.json`), 'utf8'));
for (const l of LANGS_ALL.slice(1)) if (l !== 'en') { // cheile lipsă se completează din engleză, ca niciun text să nu rămână în română
  const E = I18N.en, X = I18N[l];
  X.ui = { ...E.ui, ...X.ui }; X.tags = { ...E.tags, ...X.tags }; X.footer = { ...E.footer, ...X.footer }; X.stub = { ...E.stub, ...X.stub };
  for (const k of ['name', 'tagline', 'description']) X[k] ??= E[k];
}
const META = {}; for (const l of LANGS_ALL.slice(1)) META[l] = JSON.parse(await readFile(join(ROOT, `content/i18n/${l}/meta.json`), 'utf8').catch(() => '{}'));
const dirOf = c => (LI[c] && LI[c].dir) || '';
const dirAttr = c => dirOf(c) ? ` dir="${dirOf(c)}"` : '';
/* ce există tradus, pe limbi: articole și pagini (null = toate, pentru română); pentru hreflang, sitemap și pagini-ghid */
const AV = { posts: { ro: null }, pages: { ro: null } };
for (const l of LANGS_ALL.slice(1)) for (const k of ['posts', 'pages']) AV[k][l] = new Set((await readdir(join(ROOT, 'content/i18n', l, k)).catch(() => [])).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)));
const hasAlt = (c, path) => { const m = /^\/(articol|pagina)\/([^/]+)\/$/.exec(path); if (!m || c === 'ro') return true; return AV[m[1] === 'articol' ? 'posts' : 'pages'][c].has(m[2]); };
const NPOSTS = (await readdir(join(ROOT, 'content/posts')).catch(() => [])).filter(f => f.endsWith('.md')).length;
const FULLSET = new Set(LANGS_ALL.filter(c => c === 'ro' || AV.posts[c].size >= Math.ceil(NPOSTS * .95))); // „tradus integral” = cel puțin 95 % din articole traduse (restul: interfață + pagini; articolele lipsă apar în engleză)
const slugifyL = s => { const n = norm(s); return (/[\u0370-\u1dff\u2c00-\ud7ff]/.test(n) ? n.replace(/[^\p{L}\p{N}\p{M}]+/gu, '-') : n.replace(/[^a-z0-9]+/g, '-')).replace(/^-+|-+$/g, ''); }; // aceeași regulă ca slugify din template (chirilică, greacă, armeană, ebraică: literele rămân)
const now = new Date();

async function loadAll(dir, lang) {
  const out = [], kind = dir.split('/').pop();
  const tr = async (lg, slug) => { const f = join(ROOT, 'content/i18n', lg, kind, slug + '.md'); return existsSync(f) ? parseFront(await readFile(f, 'utf8')) : null; };
  for (const f of (await readdir(join(ROOT, dir))).filter(f => f.endsWith('.md'))) {
    let { meta, body } = parseFront(await readFile(join(ROOT, dir, f), 'utf8'));
    const slug = meta.slug || f.replace(/\.md$/, '');
    let rl = false, fb = '';
    if (lang !== 'ro') {
      const t = await tr(lang, slug), mj = META[lang] && META[lang][slug];
      if (t) { meta = { ...meta, title: t.meta.title || meta.title, summary: t.meta.summary ?? meta.summary }; body = t.body; }
      else {
        const e = lang !== 'en' ? await tr('en', slug) : null; // lipsește traducerea: se arată traducerea în engleză (cu notă în interfață), apoi originalul românesc
        if (e) { fb = 'en'; meta = { ...meta, title: e.meta.title || meta.title, summary: e.meta.summary ?? meta.summary }; body = e.body; } else rl = true;
        if (mj) meta = { ...meta, title: mj[0] || meta.title, summary: mj[1] ?? meta.summary }; // titlul și rezumatul pot veni din meta.json
      }
      meta.tags = (meta.tags || []).map(g => I18N[lang].tags[g] || g);
    }
    out.push({ meta, body, slug, rl, fb });
  }
  return out;
}
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', laquo: '«', raquo: '»' };
const htmlText = h => String(h || '').replace(/<(script|style|iframe|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<\/(p|div|li|h[1-6]|tr|blockquote|figcaption|ul|ol|table)>|<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')
  .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, c) => c[0] === '#' ? String.fromCodePoint(c[1].toLowerCase() === 'x' ? parseInt(c.slice(2), 16) : +c.slice(1)) : (ENT[c.toLowerCase()] ?? m)).replace(/\s+/g, ' ').trim(); // text simplu pentru indexul de căutare
const rufTxt = await (async () => { let n = 0; try { for (const d of await readdir(join(ROOT, 'content/media/rufor'), { withFileTypes: true })) if (d.isDirectory()) n += (await stat(join(ROOT, 'content/media/rufor', d.name, 'text.json')).catch(() => ({ size: 0 }))).size; } catch { } return n; })();
const SITE_NAME = 'ASFAN-România';
const e = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const URL_ = (site.singleUrl || site.url).replace(/\/$/, '');
const minCss = x => x.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*([{};,>])\s*/g, '$1').replace(/:\s+/g, ':').replace(/\s{2,}/g, ' ').replace(/;}/g, '}').trim();
const css0 = (await readFile(join(ROOT, 'assets/style.css'), 'utf8')) + '\n' + (await readFile(join(ROOT, 'single/extra.css'), 'utf8'));
const bgNames = ['home', 'articole', 'etichete', 'laborator', 'media', 'afise', 'qr', 'contact', 'articol'];
const SECTION_TAGS = [['news', 'Noutăți externe'], ['reports', 'Raportări recente'], ['et', 'Contacte E.T.'], ['events', 'Evenimente'], ['rufor', 'Revista RUFOR'], ['films', 'Filme'], ['history', 'Istorie'], ['world', 'Cazuri din lume'], ['investigations', 'Investigații ASFAN'], ['opinions', 'Opinii și ipoteze'], ['training', 'Instruire OZN']];
const astroSrc = await readFile(join(ROOT, 'single/astro.js'), 'utf8');
const qr = (await readFile(join(ROOT, 'vendor/qrcode.js'), 'utf8')).replace(/<\/script/gi, '<\\/script');
const tpl = await readFile(join(ROOT, 'single/template.html'), 'utf8');
const bgB64 = {};
if (!SITE_DIR) for (const n of bgNames) bgB64[n] = (await readFile(join(ROOT, 'single/fractals', n + '.webp'))).toString('base64');
const DEFAULT_IMG = `${URL_}/og-default.jpg`;
const ogDir = l => l === 'ro' ? '' : l + '/';
const outFile = l => SITE_DIR ? join(SITE_DIR, l === 'ro' ? '' : l, 'index.html') : (l === 'ro' ? OUT0 : OUT0.replace(/\.html$/, `.${l}.html`));
const OUTSET = new Set(LANGS); // limbile generate acum (în varianta single-file, restul trimit la site-ul publicat)
const langLinks = () => ALL.map(l => ({ c: l.c, n: l.n, b: l.bcp, d: l.dir || '', en: l.en, f: FULLSET.has(l.c) ? 1 : 0, u: SITE_DIR ? (BASE[l.c] || '') + '/' : (OUTSET.has(l.c) ? (l.c === 'ro' ? 'index.html' : `index.${l.c}.html`) : `${URL_}${BASE[l.c]}/`) }));
const put = async (rel, txt) => { if (rel.endsWith('.html')) txt = seal(txt); const f = join(SITE_DIR, rel); await mkdir(dirname(f), { recursive: true }); await writeFile(f, txt); };
const LOGO_B64 = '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';
const STUB_CSS = `.logo{height:34px;width:auto;vertical-align:middle;margin-right:.5rem;border-radius:4px}:root{color-scheme:dark light}body{margin:0;font:18px/1.7 system-ui,sans-serif;background:#1b1714;color:#f1ebdd}a{color:#e9b99c}main,header,footer{max-width:760px;margin:0 auto;padding:1rem 1.2rem}img{max-width:100%;height:auto;border-radius:10px}h1{line-height:1.2}.m{color:#b9b7d3;font-size:.9rem}blockquote{border-left:3px solid #8a3a28;margin:1rem 0;padding:.1rem 1rem;color:#d9cfb9}.video a{display:inline-block}.video img{display:none}@media(prefers-color-scheme:light){body{background:#f1ebdd;color:#1b1714}a{color:#6b2a1c}.m{color:#544b42}}`;
const STR_RO = { open: 'Deschide în aplicația ASFAN', foot: 'ASFAN-România — fără cookie-uri, fără urmărire.', noscript: 'Site-ul funcționează cel mai bine cu JavaScript activat. Fără el, poți citi articolele direct:', pages: 'Pagini', nf: 'Pagina nu a fost găsită', nfp: 'Pagina căutată nu există.', back: 'Înapoi la', locale: 'ro_RO', loc: 'ro-RO', rss: site.description };
const SUM = { posts: 0, pages: 0, im: 0 };
const allUrls = []; // pentru sitemap: {lang, path, lastmod}

for (const lang of LANGS) {
  const up0 = lang === 'ro' || !SITE_DIR ? '' : '../';
  const I = I18N[lang], base = BASE[lang], ST = { ...(I ? I.stub : STR_RO), locale: LI[lang].og, loc: LI[lang].loc, date: LI[lang].loc }; // loc gol = fără date de limbă (crh, rmy, rue, la): date numerice ISO
  const posts = (await loadAll('content/posts', lang)).filter(p => (DRAFTS || (!p.meta.draft && new Date(p.meta.date || now) <= now)))
    .map(({ meta, body, slug, rl, fb }) => ({
      s: slug, t: meta.title || slug, d: meta.date || now.toISOString().slice(0, 10), g: meta.tags || [],
      u: meta.summary || '', c: meta.cover || '', h: md(body, lang), m: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
      x: norm([meta.title, meta.summary, (meta.tags || []).join(' '), body.replace(/[#*>`\[\]()!_]/g, ' ')].join(' ')).replace(/\s+/g, ' ').slice(0, 9000),
      src: meta.source || '', ...(rl ? { rl: 1 } : {}), ...(fb ? { fb } : {}), ...(meta.dated === 'false' ? { nd: 1 } : {})
    })).sort((a, b) => new Date(b.d) - new Date(a.d));
  const pages = (await loadAll('content/pages', lang)).map(({ meta, body, slug, rl, fb }) => ({ s: slug, t: meta.title || slug, h: md(body, lang), ...(rl ? { rl: 1 } : {}), ...(fb ? { fb } : {}) }));
  const used = new Set();
  for (const p of [...posts, ...pages]) for (const m of (p.h + ' ' + (p.c || '')).matchAll(/\/media\/[A-Za-z0-9._\/-]+/g)) used.add(m[0]);
  const im = Object.fromEntries(Object.entries(IM).filter(([k]) => used.has(k)));
  const ogOk = p => existsSync(join(ROOT, 'content/og', ogDir(lang), p.s + '.jpg'));
  const evTag = I ? (I.tags['Evenimente'] || 'Evenimente') : 'Evenimente';
  const sections = SECTION_TAGS.map(([k, tg]) => [k, slugifyL(I ? (I.tags[tg] || tg) : tg), I ? (I.tags[tg] || tg) : tg]);
  const data = {
    cfg: {
      title: site.title, tagline: I ? I.tagline : site.tagline, description: I ? I.description : site.description, url: URL_, blog: 'https://asfanufo.ro',
      email: site.email, support: site.support, postsOnHome: site.postsOnHome,
      footerPages: (site.footerNav || []).map(n => { const sl = n.href.replace(/\//g, ''); return [sl, I ? (I.footer[sl] || n.label) : n.label]; }),
      localBase: SITE_DIR ? (process.env.LOCAL_BASE || '') : 'content',
      fallbackBase: `https://raw.githubusercontent.com/${repoPath}/main/content`,
      globe: await (async () => { const rd = async f => JSON.parse(await readFile(join(ROOT, f), 'utf8').catch(() => 'null')); const geo = await rd('content/cases-geo.json') || {}, enc = await rd('content/enc-cases.json') || [];
        const site = posts.filter(p => geo[p.s]).map(p => ({ t: p.t, y: +String(p.d).slice(0, 4), d: p.d, lat: geo[p.s][0], lon: geo[p.s][1], s: p.s, ro: 0 }));
        const dist = (a, b) => Math.hypot(a.lat - b.lat, (a.lon - b.lon) * Math.cos(a.lat * Math.PI / 180));
        const tr = lang === 'ro' ? {} : (await rd(`content/i18n/${lang}/enc-cases.json`) || await rd('content/i18n/en/enc-cases.json') || {});
        const extra = enc.filter(c => !site.some(x => x.y === c.y && dist(x, c) < 3)).map(c => ({ t: (tr[c.e] || [])[0] || c.t, y: c.y, d: c.d, lat: c.lat, lon: c.lon, e: c.e, ro: c.ro, pl: (tr[c.e] || [])[1] || c.pl }));
        return [...site, ...extra].sort((a, b) => String(a.d).localeCompare(String(b.d))); })(),
      roOutline: JSON.parse(await readFile(join(ROOT, 'content/ro-outline.json'), 'utf8').catch(() => 'null')),
      geo: JSON.parse(await readFile(join(ROOT, 'content/cases-geo.json'), 'utf8').catch(() => 'null')), land: JSON.parse(await readFile(join(ROOT, 'content/land-mask.json'), 'utf8').catch(() => 'null')),
      quality: { ...JSON.parse(await readFile(join(ROOT, 'content/quality.json'), 'utf8').catch(() => '{}')), built: new Date().toISOString().slice(0, 10), posts: posts.length, pages: pages.length, csp: true },
      rufor: up0 + 'rufor', search: up0 + 'search', rufTxt, lang, bcp: LI[lang].bcp, dir: dirOf(lang), full: FULLSET.has(lang) ? 1 : 0, loc: ST.loc, base, ogdir: ogDir(lang), langs: langLinks(), eventTag: slugifyL(evTag),
      sections: sections.map(([k, sl, nm]) => [sl, nm]), sec: Object.fromEntries(sections.map(([k, sl]) => [k, sl]))
    },
    T: I ? I.ui : {},
    posts: SITE_DIR ? posts.map(({ x, ...p }) => ({ ...p, h: '', hx: 1 })) : posts, pages, IM: im, OG: posts.filter(ogOk).map(p => p.s)
  };
  if (SITE_DIR) { data.cfg.dataBase = (lang === 'ro' ? '' : '../') + 'd/' + lang + '/';
    for (const p of posts) if (!p.fb) await put(`d/${lang}/${p.s}.html`, p.h); // articolele fb (text de rezervă din altă limbă) se citesc din d/<fb>/, fără duplicate
    await put(`d/${lang}/search.json`, JSON.stringify(Object.fromEntries(posts.filter(p => !p.fb).map(p => [p.s, htmlText(p.h)]))));
    await put(`d/${lang}/pages.json`, JSON.stringify(Object.fromEntries(pages.map(p => [p.s, htmlText(p.h)])))); } // corpurile articolelor se încarcă la cerere
  const json = JSON.stringify(data).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, '');
  const up = lang === 'ro' || !SITE_DIR ? '' : '../';
  if (SITE_DIR) await put(`d/${lang}/data.json`, json);
  let bgCss = '';
  for (const n of bgNames) bgCss += SITE_DIR ? `.bgi-${n}{--bgi:url("${up}bg/${n}.webp")}\n` : `.bgi-${n}{--bgi:url("data:image/webp;base64,${bgB64[n]}")}\n`;
  const css = minCss(css0) + '\n' + bgCss;
  const desc = data.cfg.description;
  const alts = (path) => LANGS_ALL.filter(c => hasAlt(c, path)).map(c => `<link rel="alternate" hreflang="${LI[c].bcp}" href="${URL_}${BASE[c]}${path}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${URL_}${path}">`;
  const hasRss = posts.some(p => !p.fb), rssBase = hasRss ? base : '/en'; // limbile fără articole traduse trimit la fluxul în engleză
  const metaTags = ({ title, desc, url, image, type = 'website', extra = '', altPath = null }) => `<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${e(url)}">
${SITE_DIR && altPath !== null ? alts(altPath) + '\n' : ''}<link rel="alternate" type="application/rss+xml" title="${e(SITE_NAME)}" href="${URL_}${rssBase}/rss.xml">
<meta property="og:site_name" content="${e(SITE_NAME)}">
<meta property="og:locale" content="${ST.locale}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${e(url)}">
<meta property="og:image" content="${e(image)}">
<meta property="og:image:alt" content="${e(title)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="theme-color" content="#f1ebdd">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(title)}">
<meta name="twitter:description" content="${e(desc)}">
<meta name="twitter:image" content="${e(image)}">
${extra}`;
  const indexMeta = (SITE_DIR ? `<link rel="preload" as="image" href="${up}bg/home.webp" type="image/webp">\n<link rel="preconnect" href="https://asfanufo.ro">\n` : '') + `<link rel="icon" href="${up}favicon-32.png" sizes="32x32" type="image/png"><link rel="icon" href="${up}icon-192.png" sizes="192x192" type="image/png"><link rel="manifest" href="${up}manifest.webmanifest">\n<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">\n` + metaTags({
    title: (I && I.ui && I.ui['ASFAN-România']) || SITE_NAME, desc, url: URL_ + base + '/', image: DEFAULT_IMG, altPath: '/',
    extra: ld({ '@context': 'https://schema.org', '@type': 'Blog', name: SITE_NAME, url: URL_ + base + '/', inLanguage: LI[lang].bcp, description: desc, publisher: { '@type': 'Organization', name: 'ASFAN-România', url: 'https://asfanufo.ro' } })
  });
  const sref = (kind, p) => p.fb ? `${URL_}/${p.fb}/${kind}/${p.s}/` : `${kind}/${p.s}/`; // fără pagină-ghid proprie: trimite la limba de rezervă
  const nsPosts = posts.filter(p => !p.fb);
  const noscript = `<noscript><div class="noscript-box"><h1>${e(SITE_NAME)}</h1><p>${e(ST.noscript)}</p>
${nsPosts.length ? `<ul>${nsPosts.map(p => `<li><a href="articol/${p.s}/">${e(p.t)}</a> <small>(${p.d})</small></li>`).join('')}</ul>\n` : ''}<p>${e(ST.pages)}: ${pages.map(p => `<a href="${sref('pagina', p)}">${e(p.t)}</a>`).join(' · ')}</p>
<p>${langLinks().map(l => `<a href="${e(l.u)}" lang="${l.b}" hreflang="${l.b}"${l.d ? ` dir="${l.d}"` : ''}>${e(l.n)}</a>`).join(' · ')}</p></div></noscript>`;
  // textele statice din antet, în limba paginii încă de la prima afișare (fără sclipirea în română cât se încarcă datele); la rulare le rescrie oricum aceleași chei din dicționar
  const UIS = data.T || {}, tt = x => e(UIS[x] || x), nmT = UIS['ASFAN-România'] || 'ASFAN-România', btS = nmT.indexOf('ASFAN') === 0 ? nmT.slice(5) : '-România';
  const tplL = lang === 'ro' ? tpl : tpl
    .replace('<title>ASFAN-România</title>', () => `<title>${e(nmT)}</title>`)
    .replace('>Sari la conținut</a>', () => `>${tt('Sari la conținut')}</a>`)
    .replace('<span>ASFAN · Asociația pentru Studiul Fenomenelor Aerospațiale Neidentificate</span>', () => `<span>ASFAN · ${tt('Asociația pentru Studiul Fenomenelor Aerospațiale Neidentificate')}</span>`)
    .replaceAll('aria-label="ASFAN-România — acasă"', () => `aria-label="${tt('ASFAN-România — acasă')}"`)
    .replaceAll('Fenomene Aerospațiale Neidentificate</', () => `${tt('Fenomene Aerospațiale Neidentificate')}</`)
    .replace('<i class="bt">-România</i>', () => `<i class="bt">${e(btS)}</i>`)
    .replace(' aria-label="Meniu principal: deschide sau închide">Meniu</button>', () => `>${tt('Meniu')}</button>`)
    .replace('<nav id="menu" aria-label="Principal">', () => `<nav id="menu" aria-label="${tt('Principal')}">`)
    .replace('<span class="srch-t">Caută</span>', () => `<span class="srch-t">${tt('Caută')}</span>`)
    .replace('<span class="lb-c">RO</span>', () => `<span class="lb-c">${lang.toUpperCase()}</span>`)
    .replace('aria-controls="ldlg"><svg', () => `aria-label="${tt('Alege limba')} (${lang.toUpperCase()})" aria-controls="ldlg"><svg`)
    .replace('aria-haspopup="dialog">Aspect</button>', () => `aria-haspopup="dialog">${tt('Aspect')}</button>`);
  const html = await minHtml(tplL.replace('<html lang="ro"', `<html lang="${LI[lang].bcp}"${dirAttr(lang)}`)
    .replace('/*@STYLE*/', () => css).replace('/*@QR*/', () => qr).replace('/*@ASTRO*/', () => astroSrc).replace('/*@DATA*/', () => SITE_DIR ? '' : json).replace('<!--@DATAURL-->', () => SITE_DIR ? `<link rel="preload" as="fetch" href="${up}d/${lang}/data.json" crossorigin>` : '')
    .replace('<!--@META-->', () => indexMeta).replace('<!--@NOSCRIPT-->', () => noscript));
  await mkdir(dirname(outFile(lang)), { recursive: true });
  await writeFile(outFile(lang), seal(html));
  console.log(`${outFile(lang)}: ${(html.length / 1e6).toFixed(2)} MB · ${posts.length} articole, ${pages.length} pagini, ${Object.keys(im).length} imagini externe`);
  if (!SITE_DIR) continue;

  /* ---------- varianta de site: pagini-ghid pentru partajare (OG/Twitter), SEO și fără JavaScript ---------- */
  const pageSlugs = new Set(pages.map(p => p.s));
  const fixHtml = h => h
    .replace(/<img src="(\/media\/[^"]+)"([^>]*)>/g, (m, p, r) => `<img src="${e(p)}" data-fb="${e(IM[p] || data.cfg.fallbackBase + p)}"${r}>`)
    .replace(/href="\/articol\/([^"\/]+)\/"/g, `href="${URL_}${base}/articol/$1/"`)
    .replace(/href="\/eticheta\/([^"\/]+)\/"/g, `href="${URL_}${base}/#/eticheta/$1"`)
    .replace(/href="\/([a-z0-9-]+)\/"/g, (m, sl) => pageSlugs.has(sl) ? `href="${URL_}${base}/pagina/${sl}/"` : m);
  const dateL = d => ST.date ? new Date(d).toLocaleDateString(ST.date, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : new Date(d).toISOString().slice(0, 10); // fără date de limbă: ISO
  const root = lang === 'ro' ? '../../' : '../../../'; // spre rădăcina site-ului
  function stub({ kind, slug, title, desc, image, date, tags, body }) {
    const path = `/${kind}/${slug}/`, url = URL_ + base + path;
    const article = kind === 'articol';
    const extra = (article ? [`<meta property="article:published_time" content="${date}">`, ...tags.map(t => `<meta property="article:tag" content="${e(t)}">`)].join('\n') : '') +
      ld(article ? { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description: desc, datePublished: date, image: [image], inLanguage: LI[lang].bcp, keywords: tags.join(', '),
        author: { '@type': 'Person', name: site.author }, publisher: { '@type': 'Organization', name: 'ASFAN-România' }, mainEntityOfPage: url }
        : { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: desc, url, inLanguage: LI[lang].bcp });
    return `<!doctype html>
<html lang="${LI[lang].bcp}"${dirAttr(lang)}><head><meta charset="utf-8"><meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-src https://www.youtube-nocookie.com https://videos.trom.tf https://www.openstreetmap.org; object-src 'none'; base-uri 'self'; form-action 'self'"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)} · ASFAN</title>
<link rel="icon" href="${root}favicon-32.png" sizes="32x32" type="image/png"><link rel="icon" href="${root}icon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="${root}apple-touch-icon.png"><link rel="manifest" href="${root}manifest.webmanifest">
${metaTags({ title, desc, url, image, type: article ? 'article' : 'website', extra, altPath: path })}
<script>addEventListener('error',function(v){var t=v.target;if(t&&t.tagName==='IMG'&&t.dataset.fb&&!t.dataset.d){t.dataset.d=1;t.src=t.dataset.fb}},true);location.replace('../../#/${kind}/${slug}')</script>
<style>${STUB_CSS}</style></head><body>
<header role="banner"><img class="logo" src="data:image/png;base64,${LOGO_B64}" width="34" height="34" alt=""><a href="../../">← ${e(SITE_NAME)}</a></header>
<main><article><h1>${e(title)}</h1>${article ? `<p class="m"><time datetime="${date}">${dateL(date)}</time>${tags.length ? ' · ' + tags.map(t => '#' + e(t)).join(' ') : ''}</p>` : ''}
${fixHtml(body)}</article>
<p class="m"><a href="../../#/${kind}/${slug}">${e(ST.open)}</a></p></main>
<footer class="m">${e(ST.foot)}</footer></body></html>`;
  }
  const cardOf = p => ogOk(p) ? `${process.env.OG_BASE || URL_ + '/og'}/${ogDir(lang)}${p.s}.jpg` : DEFAULT_IMG;
  const gp = posts.filter(p => !p.fb), gg = pages.filter(p => !p.fb); // fără pagină-ghid proprie pentru conținutul luat din altă limbă (ar fi un duplicat)
  for (const p of gp) await put(`${base.slice(1)}/articol/${p.s}/index.html`.replace(/^\//, ''), stub({ kind: 'articol', slug: p.s, title: p.t, desc: p.u || p.t, image: cardOf(p), date: p.d, tags: p.g, body: p.h }));
  for (const p of gg) await put(`${base.slice(1)}/pagina/${p.s}/index.html`.replace(/^\//, ''), stub({ kind: 'pagina', slug: p.s, title: p.t, desc: `${p.t} — ${SITE_NAME}`, image: DEFAULT_IMG, date: '', tags: [], body: p.h }));
  allUrls.push({ lang, path: '/' }, ...gg.map(p => ({ lang, path: `/pagina/${p.s}/` })), ...gp.map(p => ({ lang, path: `/articol/${p.s}/`, ...(p.nd ? {} : { lastmod: p.d }) })));
  if (hasRss) await put(`${base.slice(1)}/rss.xml`.replace(/^\//, ''), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${e(SITE_NAME)}</title><link>${URL_}${base}/</link><description>${e(ST.rss)}</description><language>${LI[lang].bcp}</language><atom:link href="${URL_}${base}/rss.xml" rel="self" type="application/rss+xml"/>\n${posts.filter(p => !p.nd).slice(0, 30).map(p => `<item><title>${e(p.t)}</title><link>${URL_}${base}/articol/${p.s}/</link><guid>${URL_}${base}/articol/${p.s}/</guid><pubDate>${new Date(p.d).toUTCString()}</pubDate><description>${e(p.u)}</description>${p.g.map(t => `<category>${e(t)}</category>`).join('')}</item>`).join('\n')}\n</channel></rss>\n`);
  SUM.posts += gp.length; SUM.pages += gg.length; SUM.langs = (SUM.langs || 0) + 1;
}
{ // cititorul RUFOR: fișiere separate, încărcate doar la ruta #/rufor (același domeniu, CSP 'self')
  const od = SITE_DIR || dirname(OUT0); let js = await readFile(join(ROOT, 'single/rufor.js'), 'utf8'), rcss = minCss(await readFile(join(ROOT, 'single/rufor.css'), 'utf8'));
  if (ESB) js = (await ESB.transform(js, { loader: 'js', minify: true, legalComments: 'none', target: 'es2020' })).code;
  await mkdir(od, { recursive: true }); await writeFile(join(od, 'rufor.js'), js); await writeFile(join(od, 'rufor.css'), rcss);
  console.log(`rufor.js ${(js.length / 1024).toFixed(1)} KB, rufor.css ${(rcss.length / 1024).toFixed(1)} KB`);
  let sjs = await readFile(join(ROOT, 'single/search.js'), 'utf8'), scss = minCss(await readFile(join(ROOT, 'single/search.css'), 'utf8'));
  if (ESB) sjs = (await ESB.transform(sjs, { loader: 'js', minify: true, legalComments: 'none', target: 'es2020' })).code;
  await writeFile(join(od, 'search.js'), sjs); await writeFile(join(od, 'search.css'), scss);
  console.log(`search.js ${(sjs.length / 1024).toFixed(1)} KB, search.css ${(scss.length / 1024).toFixed(1)} KB`);
}
if (!SITE_DIR) process.exit(0);

const urlEl = u => `<url><loc>${e(URL_ + BASE[u.lang] + u.path)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${LANGS_ALL.filter(c => hasAlt(c, u.path)).map(c => `<xhtml:link rel="alternate" hreflang="${LI[c].bcp}" href="${e(URL_ + BASE[c] + u.path)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${e(URL_ + u.path)}"/></url>`;
await put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${allUrls.map(urlEl).join('\n')}\n</urlset>\n`);
await put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${URL_}/sitemap.xml\n`);
await put('404.html', `<!doctype html><html lang="ro"><meta charset="utf-8"><meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-src https://www.youtube-nocookie.com https://videos.trom.tf https://www.openstreetmap.org; object-src 'none'; base-uri 'self'; form-action 'self'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pagina nu a fost găsită · ASFAN</title><style>${STUB_CSS}.l404{margin:.9rem 0}.l404 a{white-space:normal}</style><main><h1>404</h1><p>Pagina căutată nu există. <a href="/">Înapoi la ${e(SITE_NAME)}</a>.</p>${LANGS_ALL.filter(c => c !== 'ro').map(c => { const S = I18N[c].stub; return `<p class="l404" lang="${LI[c].bcp}"${dirAttr(c)}>${e(S.nfp)} <a href="${BASE[c]}/">${e(S.back)} ${e(SITE_NAME)}</a>.</p>`; }).join('')}</main>`);
await put('.nojekyll', '');
await mkdir(join(SITE_DIR, 'bg'), { recursive: true });
for (const n of bgNames) await cp(join(ROOT, 'single/fractals', n + '.webp'), join(SITE_DIR, 'bg', n + '.webp'));
await cp(join(ROOT, 'single/apple-touch-icon.png'), join(SITE_DIR, 'apple-touch-icon.png'));
await cp(join(ROOT, 'single/icon-512.png'), join(SITE_DIR, 'icon-512.png'));
for (const f of ['icon-192.png', 'favicon-32.png', 'icon-maskable-512.png']) await cp(join(ROOT, 'single/' + f), join(SITE_DIR, f));
await put('sw.js', `// Service worker: imagini și pictograme din cache (rapid, offline); pagini și date: rețea întâi, cache ca rezervă.
const V = 'fan-${Date.now().toString(36)}', STATIC = /\\/(media|bg|og)\\/|\\/(icon|favicon|apple)[^/]*\\.png$/;
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'manifest.webmanifest', 'd/ro/data.json']).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (STATIC.test(u.pathname)) { e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => { if (x.ok) { const k = x.clone(); caches.open(V).then(c => c.put(r, k)); } return x; }))); return; }
  e.respondWith(fetch(r).then(x => { if (x.ok) { const k = x.clone(); caches.open(V).then(c => c.put(r, k)); } return x; }).catch(() => caches.match(r).then(h => h || caches.match('./'))));
});
`);
await put('manifest.webmanifest', JSON.stringify({ name: 'ASFAN-România', short_name: 'ASFAN', description: site.description, lang: 'ro', dir: 'ltr', start_url: '/', scope: '/', id: '/', display: 'standalone', orientation: 'any', background_color: '#05040a', theme_color: '#05040a', categories: ['education', 'news'], icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }], shortcuts: [{ name: 'Raportări recente', url: '/#/eticheta/raportari-recente' }, { name: 'Cazuri din lume', url: '/#/eticheta/cazuri-din-lume' }, { name: 'Raportează o observație', url: 'https://raportare.asfan.online/' }] }, null, 1));
await put('.well-known/security.txt', `Contact: mailto:${site.email}\nExpires: 2027-12-31T23:59:59.000Z\nPreferred-Languages: ro, en, fr\nCanonical: ${URL_}/.well-known/security.txt\n`);
await cp(join(ROOT, 'single/og-default.jpg'), join(SITE_DIR, 'og-default.jpg'));
try { await stat(join(ROOT, 'content/media')); await cp(join(ROOT, 'content/media'), join(SITE_DIR, 'media'), { recursive: true }); } catch { }
try { await cp(join(ROOT, 'content/og'), join(SITE_DIR, 'og'), { recursive: true }); } catch { }
await put('propuneri.html', await readFile(join(ROOT, 'single/propuneri.html'), 'utf8'));
try { await cp(join(ROOT, 'CNAME'), join(SITE_DIR, 'CNAME')); } catch { }
try { await cp(join(ROOT, '.well-known'), join(SITE_DIR, '.well-known'), { recursive: true }); await writeFile(join(SITE_DIR, '.nojekyll'), ''); } catch { }
console.log(`Site complet în ${SITE_DIR}: ${SUM.posts + SUM.pages} pagini-ghid (${SUM.langs} limbi), sitemap.xml, rss.xml, robots.txt, 404.html`);
