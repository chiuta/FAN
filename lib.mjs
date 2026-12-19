// Funcții comune (Markdown, front matter) pentru build.mjs și scripts/build-single.mjs
/* ---------- utilitare ---------- */
export const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NONLATIN = /[\u0370-\u1dff\u2c00-\ud7ff]/; // greacă, chirilică, armeană, ebraică etc.: literele se păstrează în slug (aceeași regulă ca în template)
export const slugify = s => { const n = s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); return (NONLATIN.test(n) ? n.replace(/[^\p{L}\p{N}\p{M}]+/gu, '-') : n.replace(/[^a-z0-9]+/g, '-')).replace(/^-+|-+$/g, ''); };
export const fmtDate = d => new Date(d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const isoDate = d => new Date(d).toISOString().slice(0, 10);

export function parseFront(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    const k = line.slice(0, i).trim();
    let v = line.slice(i + 1).trim();
    if (k === 'tags') v = v.split(',').map(t => t.trim()).filter(Boolean);
    else if (k === 'draft') v = v === 'true';
    else v = v.replace(/^["']|["']$/g, '');
    meta[k] = v;
  }
  return { meta, body: m[2] };
}

/* ---------- Markdown minimal ---------- */
const CJKR = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/; // kana, han, hangul
function inline(t) {
  t = esc(t);
  t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, h0) => { const h = /^(https?:|mailto:|tel:|#|\/(?!\/)|\.{0,2}\/|[a-z0-9_-]+(\/|\.|$))/i.test(h0) && !/^\s*(javascript|vbscript|data|file|blob):/i.test(h0) ? h0 : '#'; const ext = /^(https?:)?\/\//i.test(h); return `<a href="${h}"${ext ? ' rel="noopener noreferrer" target="_blank"' : ''}>${a}${ext ? '<span class="sr"> ' + LS.ext + '</span>' : ''}</a>`; });
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(\[’‘«„“—–\u3000-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uFF00-\uFFEF]|&#39;|&quot;)\*([^*]+)\*/g, (m, a, b) => `${a}<em${CJKR.test(b) ? ' class="cj"' : ''}>${b}</em>`); // și după litere/semne CJK (fără spații între cuvinte); emfaza cu text CJK primește clasa „cj” (fără cursiv, vezi extra.css)
  return t;
}
import { readFileSync } from 'node:fs';
const MD_T = JSON.parse(readFileSync(new URL('./single/i18n/md.json', import.meta.url), 'utf8')); // texte ascunse (cititoare de ecran, videoclipuri) pentru toate limbile
let LS = MD_T.ro;
export function md(src, lang = 'ro') {
  LS = MD_T[lang] || MD_T.en;
  const lines = src.replace(/\r/g, '').split('\n');
  const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if (l.startsWith('```')) {
      const buf = []; i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++; out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`); continue;
    }
    if ((m = l.match(/^(#{1,4})\s+(.*)$/))) {
      const n = Math.max(2, m[1].length); // # și ## => h2 (h1 e titlul paginii)
      out.push(`<h${n} id="${slugify(m[2])}">${inline(m[2])}</h${n}>`); i++; continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(l.trim())) { out.push('<hr>'); i++; continue; }
    if (l.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${md(buf.join('\n'), lang)}</blockquote>`); continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l); const buf = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) buf.push(`<li>${inline(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''))}</li>`);
      out.push(`<${ordered ? 'ol' : 'ul'}>${buf.join('')}</${ordered ? 'ol' : 'ul'}>`); continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*]|\d+\.)\s+)/.test(lines[i])) buf.push(lines[i++]);
    const yt = buf.length === 1 && buf[0].trim().match(/^\[[^\]]*\]\(https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})[^)]*\)$/);
    if (yt) { out.push(`<div class="video" data-yt="${yt[1]}"><a href="https://www.youtube.com/watch?v=${yt[1]}" rel="noopener" target="_blank" role="button" aria-label="${LS.playAria}"><img src="https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg" alt="" loading="lazy"><span>${LS.play}</span></a></div>`); continue; }
    out.push(`<p>${inline(buf.map(x => x.endsWith('  ') ? x.trimEnd() + '⏎' : x).join(' ')).replace(/⏎ ?/g, '<br>')}</p>`);
  }
  return out.join('\n');
}

