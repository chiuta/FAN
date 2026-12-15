// Aduce în content/media imaginile de pe asfanufo.ro (originalele), după content/media-map.json.
// Rulează-l de pe calculatorul tău (serverul asfanufo.ro refuză uneori descărcările automate din cloud):
//   npm run images          → descarcă ce lipsește; apoi commit + push
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const map = JSON.parse(await readFile(join(ROOT, 'content/media-map.json'), 'utf8'));
await mkdir(join(ROOT, 'content/media'), { recursive: true });
const jobs = Object.entries(map).filter(([k, u]) => /^https:\/\/asfanufo\.ro\//.test(u));
let ok = 0, skip = 0, fail = 0, i = 0;
const exists = async f => { try { await stat(f); return true; } catch { return false; } };
async function worker() {
  for (; ;) {
    const j = jobs[i++]; if (!j) return;
    const [key, url] = j, dst = join(ROOT, 'content', key);
    if (await exists(dst)) { skip++; continue; }
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'asfan-fediverse-ro image fetch (https://asfan.fediverse.ro)' } });
      if (!r.ok || !/^image\//.test(r.headers.get('content-type') || '')) throw new Error(r.status + ' ' + r.headers.get('content-type'));
      await writeFile(dst, Buffer.from(await r.arrayBuffer())); ok++;
    } catch (e) { fail++; console.error('eșec', url, String(e.message || e)); }
  }
}
await Promise.all([1, 2, 3, 4].map(worker));
console.log(`Imagini: ${ok} descărcate, ${skip} existente, ${fail} eșuate din ${jobs.length}`);
