/* Căutare globală (încărcată la cerere, doar pe ruta #/cauta). Fără dependențe, fără handler inline, fără scripturi externe.
   Indexuri: articole (d/<limbă>/search.json, text simplu), pagini (d/<limbă>/pages.json), cazuri (cfg.globe), etichete (din articole);
   revista RUFOR: descărcată doar la cerere, prin indexul din rufor.js (window.__rufor.idx), apoi reutilizat în sesiune. */
(() => {
  'use strict';
  const MARKS = /[̀-ͯ]/g;
  const DIA = /[\u0300-\u036f]/;
  /* scrieri fără spații între cuvinte: o potrivire poate începe oriunde (nu doar la început de „cuvânt”) */
  const NOSP = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff66-\uff9f]/;
  /* normalizare fără diacritice și majuscule, cu păstrarea lungimii (1:1): pozițiile din n corespund textului afișat din o */
  const prep = s => {
    const o = String(s ?? '').normalize('NFC').replace(MARKS, '');
    /* diacriticele se pierd doar la scrierile cu semne combinate (U+0300–036F); silabele hangul și kana rămân întregi */
    let n = o.replace(/[\u0080-￿]/g, c => { const d = c.normalize('NFD'); if (d.length < 2 || !DIA.test(d[1])) return c.toLowerCase().length === 1 ? c.toLowerCase() : c; const m = d[0]; const l = m.toLowerCase(); return l.length === 1 ? l : m; }).toLowerCase();
    if (n.length !== o.length) n = o.length === o.toLowerCase().length ? o.toLowerCase() : o;
    return { o, n };
  };
  const isW = c => !!c && ((c >= '0' && c <= '9') || (c >= 'a' && c <= 'z') || (c > '\u007f' && !NOSP.test(c)));
  const LSK = 'asfan-search-recent', ENC = 'https://enciclopedia.asfan.online/#e-';
  const LSG = () => { try { return JSON.parse(localStorage.getItem(LSK) || '[]').filter(x => typeof x === 'string').slice(0, 8); } catch { return []; } };
  const LSS = a => { try { a.length ? localStorage.setItem(LSK, JSON.stringify(a)) : localStorage.removeItem(LSK); } catch { } };
  const SUGG = ['Kaikoura', 'Valea Plopului', 'Aiud', 'Hoia-Baciu'];
  const RF = { cat: null, ready: false }; // persistă între deschideri (indexul RUFOR rămâne în rufor.js)
  let IDXP = null, DOCS = null; // indexurile rapide, o singură dată pe sesiune

  /* ---------- interogare ---------- */
  function parse(raw) {
    const phrases = [], words = [];
    const rest = String(raw || '').replace(/["„“”«»]([^"„“”«»]+)["„“”«»]?/g, (m, p) => { const n = prep(p).n.replace(/\s+/g, ' ').trim(); if (n.replace(/[^\p{L}\p{N}]/gu, '').length > 1) phrases.push(n); return ' '; });
    for (const w of prep(rest).n.split(/[^\p{L}\p{N}]+/u)) if (w) words.push(w);
    const terms = [...new Set(words.filter(w => w.length > 1 || /[\d\u30a0-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]/.test(w)))];
    const lone = words.length && !terms.length && !phrases.length;
    return { terms, phrases, lone, empty: !terms.length && !phrases.length, key: terms.join(' ') + '|' + phrases.join('|') };
  }
  /* poziția următoare a lui t la început de cuvânt (prefix); -1 dacă nu există */
  const findW = (n, t, from = 0) => { let p = n.indexOf(t, from); while (p >= 0 && p > 0 && isW(n[p - 1])) p = n.indexOf(t, p + 1); return p; };
  const countW = (n, t) => { let c = 0, p = findW(n, t); while (p >= 0 && c < 50) { c++; p = findW(n, t, p + t.length); } return c; };
  const wholeW = (n, t) => { let p = findW(n, t); while (p >= 0) { if (!isW(n[p + t.length])) return true; p = findW(n, t, p + 1); } return false; };
  /* scor al unui document pe câmpuri; null dacă vreun termen lipsește peste tot */
  function score(d, Q) {
    let sc = 0;
    for (const t of Q.terms) {
      let s = 0;
      if (findW(d.tn, t) >= 0) s += wholeW(d.tn, t) ? 14 : 9;
      if (d.sn && findW(d.sn, t) >= 0) s += 4;
      if (d.gn && findW(d.gn, t) >= 0) s += 3;
      if (d.xn) { const c = countW(d.xn, t); if (c) s += 1 + Math.min(c, 12) * .35; }
      if (!s) return null; sc += s;
    }
    for (const ph of Q.phrases) {
      let s = 0;
      if (d.tn.includes(ph)) s += 30; if (d.sn && d.sn.includes(ph)) s += 12; if (d.gn && d.gn.includes(ph)) s += 6; if (d.xn && d.xn.includes(ph)) s += 7;
      if (!s) return null; sc += s;
    }
    if (Q.terms.length > 1) { // toți termenii în titlu / fraza întreagă alăturată
      if (Q.terms.every(t => findW(d.tn, t) >= 0)) sc += 10;
      const j = Q.terms.join(' '); if (d.tn.includes(j)) sc += 16; else if (d.xn && d.xn.includes(j)) sc += 4;
    }
    return sc;
  }
  /* intervalele de evidențiat într-un text normalizat n */
  function ranges(n, Q, a = 0, b = n.length) {
    const r = [], s = n.slice(a, b);
    for (const t of Q.terms) { let p = findW(s, t); while (p >= 0) { r.push([p, p + t.length]); p = findW(s, t, p + t.length); } }
    for (const ph of Q.phrases) { let p = s.indexOf(ph); while (p >= 0) { r.push([p, p + ph.length]); p = s.indexOf(ph, p + ph.length); } }
    r.sort((x, y) => x[0] - y[0]); const m = [];
    for (const x of r) { const l = m[m.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else m.push([x[0], x[1]]); }
    return m;
  }
  const hl = (esc, o, n, Q, a = 0, b = o.length) => { // text original cu <mark>, totul escapat
    let h = '', i = 0; const so = o.slice(a, b);
    for (const [x, y] of ranges(n, Q, a, b)) { h += esc(so.slice(i, x)) + '<mark>' + esc(so.slice(x, y)) + '</mark>'; i = y; }
    return h + esc(so.slice(i));
  };
  /* fragment de ~160 caractere în jurul primei potriviri */
  function snippet(esc, d, Q, W = 160) {
    const n = d.xn, o = d.xo; if (!n) return null;
    let pos = -1;
    for (const ph of Q.phrases) { const p = n.indexOf(ph); if (p >= 0 && (pos < 0 || p < pos)) pos = p; }
    if (pos < 0) { const ps = Q.terms.map(t => findW(n, t)).filter(p => p >= 0).sort((x, y) => x - y); if (ps.length) { pos = ps[0]; for (const p of ps) if (p - ps[0] < W * .6) pos = ps[0]; } }
    if (pos < 0) return null;
    let a = Math.max(0, pos - 45), b = Math.min(o.length, a + W);
    if (a > 0) { const k = o.indexOf(' ', a); if (k >= 0 && k < pos) a = k + 1; }
    if (b < o.length) { const k = o.lastIndexOf(' ', b); if (k > pos + 8) b = k; }
    return (a > 0 ? '… ' : '') + hl(esc, o, n, Q, a, b) + (b < o.length ? ' …' : '');
  }

  function mount(root, X) {
    const { _, esc, cfg } = X;
    const loc = (() => { const l = cfg.loc === undefined ? 'ro-RO' : cfg.loc; try { return l && Intl.DateTimeFormat.supportedLocalesOf(l).length ? l : ''; } catch { return ''; } })(); // '' = fără date de limbă (crh, rmy, rue, la): format numeric
    const cleanups = []; let dead = false;
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); cleanups.push(() => t.removeEventListener(ev, fn, o)); };
    const inp = root.querySelector('#sp-q'), form = root.querySelector('form'); let st = root.querySelector('[role=status]');
    const coarse = matchMedia('(pointer:coarse)').matches;
    root.querySelector('.sp-form button').textContent = _('Caută');
    st.remove();
    root.insertAdjacentHTML('beforeend', `<p class="sp-count" id="sp-count" role="status" aria-live="polite" aria-atomic="true"></p><div class="sp-body" id="sp-body"></div>${coarse ? '' : `<p class="sp-hint muted">${esc(_('Scurtături: tasta / sau Ctrl+K deschid căutarea; Esc revine la pagina anterioară.'))}</p>`}`);
    const body = root.querySelector('#sp-body'), cnt = root.querySelector('#sp-count');
    let tok = 0, cur = null, debounce = 0, q0 = '';
    const datef = d => loc ? new Date(d).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' }).format(new Date(d));

    /* ---------- indexuri rapide (lazy, în cache) ---------- */
    const getJSON = async u => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); };
    const domText = h => { try { return (new DOMParser().parseFromString(h || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim(); } catch { return ''; } };
    function ensure() {
      if (DOCS) return Promise.resolve(DOCS);
      if (IDXP) return IDXP;
      IDXP = (async () => {
        const posts = X.posts, pages = X.pages, base = cfg.dataBase;
        const [ptx, gtx] = await Promise.all([
          posts[0] && posts[0].x !== undefined ? null : getJSON(base + 'search.json'), // articole: text integral
          base ? getJSON(base + 'pages.json').catch(() => null) : null // pagini: index mic; dacă lipsește, din datele paginii
        ]);
        const by = new Map(posts.map(p => [p.s, p]));
        const arts = posts.map(p => {
          const raw = ptx ? (ptx[p.s] || '') : (p.x || ''), x = prep(raw), t = prep(p.t), s = prep(p.u || ''), g = prep((p.g || []).join(' · '));
          return { k: 'a', p, tn: t.n, to: t.o, sn: s.n, so: s.o, gn: g.n, xo: x.o, xn: x.n, href: '#/articol/' + p.s, d: p.d };
        });
        const pgs = pages.map(p => {
          const raw = gtx && typeof gtx[p.s] === 'string' ? gtx[p.s] : domText(p.h), x = prep(raw), t = prep(p.t);
          const m = /^sectiune-(.+)$/.exec(p.s); const href = m && X.tags.has(m[1]) ? '#/eticheta/' + m[1] : '#/pagina/' + p.s;
          return { k: 'p', tn: t.n, to: t.o, xo: x.o, xn: x.n, href, s: p.s };
        });
        const world = (cfg.sec || {}).world;
        const cases = (cfg.globe || []).map(c => {
          const post = c.s && by.get(c.s), place = c.pl || (post && post.g && post.g[1]) || '', t = prep(c.t), pl = prep(place), yy = String(c.y || '');
          return { k: 'c', c, tn: t.n, to: t.o, sn: pl.n + ' ' + yy, so: place, place, year: c.y, href: c.s ? '#/articol/' + c.s : ENC + c.e, ext: !c.s, globe: world ? '#/eticheta/' + world : '' };
        });
        const tg = [...X.tags].map(([slug, v]) => { const t = prep(v.n); return { k: 't', tn: t.n, to: t.o, n: v.p.length, href: '#/eticheta/' + slug }; });
        DOCS = { arts, pgs, cases, tg }; return DOCS;
      })().catch(e => { IDXP = null; throw e; });
      return IDXP;
    }

    /* ---------- randare ---------- */
    const G = { a: _('Articole'), p: _('Pagini'), c: _('Cazuri din Enciclopedie și de pe glob'), t: _('Etichete') };
    const PAGE = 10, STEP = 20;
    const item = (d, Q) => {
      const T = hl(esc, d.to, d.tn, Q);
      if (d.k === 'a') {
        const p = d.p, meta = [p.nd ? '' : datef(p.d), ...(p.g || []).slice(0, 3).map(g => '#' + g)].filter(Boolean).join(' · ');
        return `<li class="sp-r"><a class="sp-t" href="${esc(d.href)}" data-sp="1">${T}</a><span class="sp-m">${esc(meta)}</span><span class="sp-s">${snippet(esc, d, Q) ?? (d.so ? hl(esc, d.so, d.sn, Q) : esc((d.xo || '').slice(0, 160)))}</span></li>`;
      }
      if (d.k === 'p') return `<li class="sp-r"><a class="sp-t" href="${esc(d.href)}" data-sp="1">${T}</a><span class="sp-s">${snippet(esc, d, Q) ?? esc((d.xo || '').slice(0, 160))}</span></li>`;
      if (d.k === 'c') return `<li class="sp-r"><a class="sp-t" href="${esc(d.href)}" data-sp="1"${d.ext ? ' target="_blank" rel="noopener"' : ''}>${T}${d.ext ? (cfg.dir === 'rtl' ? ' ↖' : ' ↗') : ''}</a><span class="sp-m">${esc([d.year, d.place].filter(Boolean).join(' · '))}${d.globe ? ` · <a class="sp-x" href="${esc(d.globe)}" data-sp="1">${esc(_('Pe glob și în cronologie'))}</a>` : ''}</span></li>`;
      return `<li class="sp-r"><a class="sp-t" href="${esc(d.href)}" data-sp="1">#${T}</a><span class="sp-m">${esc(_('{0} articole', d.n))}</span></li>`;
    };
    function renderGroups(res, Q) {
      const order = ['a', 'p', 'c', 't'].filter(k => res[k].length);
      const total = order.reduce((s, k) => s + res[k].length, 0);
      cnt.textContent = total ? (total === 1 ? _('1 rezultat pentru „{0}”', cur.shown) : _('{0} rezultate pentru „{1}”', total, cur.shown)) + ' — ' + order.map(k => `${G[k]}: ${res[k].length}`).join(', ') : '';
      let h = '';
      if (order.length > 1) h += `<nav class="sp-sum" aria-label="${esc(_('Grupuri de rezultate'))}">${order.map(k => `<button type="button" class="sp-chip" data-go="${k}">${esc(G[k])} <span>${res[k].length}</span></button>`).join('')}</nav>`;
      h += order.map(k => `<section class="sp-g" id="sp-g-${k}" aria-labelledby="sp-h-${k}"><h2 id="sp-h-${k}" class="sect">${esc(G[k])} <span class="sp-n">(${res[k].length})</span></h2><ol class="sp-list" data-k="${k}"></ol><p class="more"><button type="button" class="btn ghost sp-more" data-k="${k}" hidden></button></p></section>`).join('');
      h += `<div id="sp-rf"></div>`;
      body.innerHTML = h;
      for (const k of order) {
        const ol = body.querySelector(`.sp-list[data-k=${k}]`), mb = body.querySelector(`.sp-more[data-k=${k}]`); let shown = 0;
        const step = n => { const part = res[k].slice(shown, shown + n); ol.insertAdjacentHTML('beforeend', part.map(d => item(d, Q)).join('')); shown += part.length; const rem = res[k].length - shown; mb.hidden = !rem; mb.textContent = `${_('Arată mai multe')} (${rem})`; };
        step(PAGE); mb.onclick = () => step(STEP);
      }
    }
    const recents = () => LSG();
    function remember(q) { q = (q || '').trim(); if (q.length < 2) return; const a = [q, ...recents().filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 8); LSS(a); }
    function emptyState() {
      const r = recents();
      cnt.textContent = '';
      body.innerHTML = `<section class="sp-empty"><h2 class="sect">${esc(_('Încearcă una dintre aceste căutări'))}</h2><ul class="chips sp-sug">${SUGG.map(s => `<li><button type="button" class="sp-chip" data-q="${esc(s)}">${esc(s)}</button></li>`).join('')}</ul>
        ${r.length ? `<h2 class="sect">${esc(_('Căutări recente'))}</h2><ul class="chips sp-rec">${r.map((s, i) => `<li class="sp-rl"><button type="button" class="sp-chip" data-q="${esc(s)}">${esc(s)}</button><button type="button" class="sp-del" data-i="${i}" aria-label="${esc(_('Șterge „{0}” din istoric', s))}">×</button></li>`).join('')}</ul><p><button type="button" class="btn ghost sp-clear">${esc(_('Șterge căutările recente'))}</button></p>` : ''}
        <p class="muted">${esc(_('Căutarea acoperă articolele (text integral), paginile, cazurile din Enciclopedie și de pe glob, etichetele și, la cerere, revista RUFOR. Ghilimelele caută o expresie exactă; diacriticele și majusculele nu contează.'))}</p></section><div id="sp-rf"></div>`;
      rfBlock(null);
    }
    function noResults(Q, raw) {
      cnt.textContent = _('Niciun rezultat pentru „{0}”.', raw);
      body.innerHTML = `<section class="sp-none"><h2 class="sect">${esc(_('Niciun rezultat pentru „{0}”.', raw))}</h2><ul class="sp-tips">${[_('Verifică ortografia; diacriticele și majusculele nu contează.'), _('Folosește mai puține cuvinte sau cuvinte mai generale (toate cuvintele trebuie să apară).'), _('Pune între ghilimele o expresie exactă, de exemplu „Piesa de aluminiu”.'), _('Caută și în revista RUFOR, cu butonul de mai jos.')].map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <ul class="chips sp-sug">${SUGG.map(s => `<li><button type="button" class="sp-chip" data-q="${esc(s)}">${esc(s)}</button></li>`).join('')}</ul></section><div id="sp-rf"></div>`;
    }

    /* ---------- căutare rapidă ---------- */
    async function run(raw) {
      const my = ++tok; raw = (raw || '').trim(); const Q = parse(raw); cur = { raw, Q, shown: raw.replace(/["„“”«»]/g, '').replace(/\s+/g, ' ').trim() };
      if (!raw) { emptyState(); return; }
      if (Q.empty) { cnt.textContent = ''; body.innerHTML = `<p class="muted">${esc(_('Scrie cel puțin două litere.'))}</p>`; return; }
      let D; try { if (!DOCS) { cnt.textContent = _('Se caută…'); } D = await ensure(); } catch {
        if (my !== tok) return; cnt.textContent = '';
        body.innerHTML = `<p class="sp-err" role="alert">${esc(_('Nu am putut încărca indexul de căutare. Verifică conexiunea la internet.'))} <button type="button" class="btn ghost sp-retry">${esc(_('Încearcă din nou'))}</button></p>`; return;
      }
      if (my !== tok) return;
      const take = (arr, lim) => arr.map(d => [d, score(d, Q)]).filter(x => x[1] !== null).sort((a, b) => b[1] - a[1] || String(b[0].d || '').localeCompare(String(a[0].d || ''))).map(x => x[0]);
      const res = { a: take(D.arts), p: take(D.pgs), c: take(D.cases), t: take(D.tg) };
      if (!res.a.length && !res.p.length && !res.c.length && !res.t.length) { noResults(Q, cur.shown); rfBlock(Q); return; }
      renderGroups(res, Q); rfBlock(Q);
    }

    /* ---------- RUFOR: la cerere, cu progres, anulabil; indexul se reutilizează ---------- */
    let rfAbort = null, rfTok = 0;
    const rfBase = () => 'https://rufor.fediverse.ro/media/rufor/';
    const mb = n => (n / 1048576).toLocaleString(loc || undefined, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
    const rfTitle = it => { const m = /^RUFOR nr\.\s*(.+)$/.exec(it.title || ''); return m ? _('RUFOR nr. {0}', m[1]) : (it.title || it.id); };
    const loadRufor = () => window.__rufor ? Promise.resolve() : new Promise((ok, ko) => { const sc = document.createElement('script'); sc.src = cfg.rufor + '.js'; sc.onload = ok; sc.onerror = ko; document.head.append(sc); });
    function rfBlock(Q) {
      const box = body.querySelector('#sp-rf'); if (!box) return; const my = ++rfTok;
      if (RF.ready && window.__rufor) { rfResults(box, Q); return; }
      if (rfAbort) { box.innerHTML = rfProgressHtml(); return; } // încărcare în curs
      const sz = cfg.rufTxt ? ` (≈${mb(cfg.rufTxt)} MB)` : '';
      box.innerHTML = `<section class="sp-rf" aria-labelledby="sp-rfh"><h2 class="sect" id="sp-rfh">${esc(_('Revista RUFOR'))}</h2><p>${esc(_('Caută și în revista RUFOR{0}', sz))}</p><p class="muted">${esc(_('Textul numerelor (recunoscut automat din scanări) se descarcă o singură dată, doar la cerere, și se păstrează cât timp ții site-ul deschis.'))}</p><p><button type="button" class="btn sp-rfgo"${Q ? '' : ' disabled'}>${esc(_('Caută în RUFOR'))}</button></p></section>`;
      void my;
    }
    const rfProgressHtml = (a = 0, b = 0) => `<section class="sp-rf" aria-labelledby="sp-rfh"><h2 class="sect" id="sp-rfh">${esc(_('Revista RUFOR'))}</h2><p class="sp-rfst" role="status">${esc(_('Se descarcă textul revistei… {0}/{1}', a, b || '…'))}</p><progress class="sp-prog" max="${b || 1}" value="${a}" aria-label="${esc(_('Progresul descărcării'))}"></progress> <button type="button" class="btn ghost sp-rfcancel">${esc(_('Anulează'))}</button></section>`;
    async function rfStart() {
      const box = body.querySelector('#sp-rf'); if (!box || rfAbort) return;
      rfAbort = new AbortController(); const sig = rfAbort.signal; box.innerHTML = rfProgressHtml();
      const upd = (a, b) => { if (dead) return; const s = body.querySelector('.sp-rfst'), p = body.querySelector('.sp-prog'); if (s) s.textContent = _('Se descarcă textul revistei… {0}/{1}', a, b); if (p) { p.max = b; p.value = a; } };
      try {
        await loadRufor(); const I = window.__rufor.idx; if (!I) throw new Error('idx');
        RF.cat = RF.cat || await I.catalog(rfBase());
        const fails = await I.loadAll(rfBase(), RF.cat, upd, sig);
        RF.ready = true; RF.fails = fails; rfAbort = null;
        if (dead) return; const b2 = body.querySelector('#sp-rf'); if (b2) rfResults(b2, cur && cur.Q);
      } catch (e) {
        rfAbort = null; if (dead) return; const b2 = body.querySelector('#sp-rf'); if (!b2) return;
        const aborted = e && e.name === 'AbortError';
        rfBlock(cur && cur.Q); const b3 = body.querySelector('#sp-rf'); if (b3) b3.insertAdjacentHTML('afterbegin', `<p class="sp-err" role="alert">${esc(aborted ? _('Descărcarea a fost anulată.') : _('Nu am putut descărca revista RUFOR. Verifică conexiunea la internet.'))}</p>`);
      }
    }
    function rfResults(box, Q) {
      const I = window.__rufor.idx, cat = RF.cat;
      if (!Q || Q.empty) { box.innerHTML = `<section class="sp-rf"><h2 class="sect">${esc(_('Revista RUFOR'))}</h2><p class="muted">${esc(_('Indexul revistei este încărcat; scrie o căutare ca să o cauți și în RUFOR.'))}</p></section>`; return; }
      const hits = []; let issues = 0;
      for (const it of cat.all) {
        const ns = I.IDX.get(it.id), os = I.TXT.get(it.id); if (!ns) continue; let any = false, tot = 0;
        ns.forEach((n, i) => {
          if (!Q.terms.every(t => findW(n, t) >= 0) || !Q.phrases.every(p => n.includes(p))) return;
          const c = Q.terms.reduce((s, t) => s + countW(n, t), 0) + Q.phrases.reduce((s, p) => s + 3 * (n.split(p).length - 1), 0);
          hits.push({ it, page: i + 1, c, n, o: os[i] }); any = true; tot += c;
        });
        if (any) issues++;
      }
      const per = new Map(); hits.forEach(h => per.set(h.it.id, (per.get(h.it.id) || 0) + h.c));
      hits.sort((x, y) => per.get(y.it.id) - per.get(x.it.id) || x.it.i - y.it.i || x.page - y.page || 0);
      const sn = h => snippet(esc, { xo: h.o, xn: h.n }, Q, 170) ?? esc(h.o.slice(0, 170));
      const li = h => `<li class="sp-r"><a class="sp-t" href="https://rufor.fediverse.ro/?lang=${esc(cfg.lang || 'ro')}#/rufor/${esc(h.it.id)}/${h.page}" data-sp="1" data-rf="1">${esc(rfTitle(h.it))} · ${esc(_('pagina {0}', h.page))}${h.c > 1 ? ` <small>×${h.c}</small>` : ''}</a><span class="sp-s">${sn(h)}</span></li>`;
      const warn = RF.fails ? `<p class="sp-err">${esc(_('Unele numere nu au putut fi încărcate ({0}).', RF.fails))} <button type="button" class="btn ghost sp-rfretry">${esc(_('Reîncearcă'))}</button></p>` : '';
      box.innerHTML = `<section class="sp-g sp-rf" aria-labelledby="sp-rfh"><h2 class="sect" id="sp-rfh">${esc(_('Revista RUFOR'))} <span class="sp-n">(${hits.length})</span></h2>${warn}
        <p class="muted" role="status">${RF.fails >= cat.all.length ? '' : esc(!hits.length ? _('Niciun rezultat în revista RUFOR.') : issues === 1 ? (hits.length === 1 ? _('1 pagină într-un singur număr') : _('{0} pagini într-un singur număr', hits.length)) : _('{0} pagini în {1} numere', hits.length, issues))}</p><ol class="sp-list"></ol><p class="more"><button type="button" class="btn ghost sp-more" hidden></button></p></section>`;
      const ol = box.querySelector('.sp-list'), mbt = box.querySelector('.sp-more'); let shown = 0;
      const step = n => { const part = hits.slice(shown, shown + n); ol.insertAdjacentHTML('beforeend', part.map(li).join('')); shown += part.length; const rem = hits.length - shown; mbt.hidden = !rem; mbt.textContent = `${_('Arată mai multe')} (${rem})`; };
      step(PAGE); mbt.onclick = () => step(STEP);
    }

    /* ---------- intrare, URL partajabil, evenimente ---------- */
    const setUrl = q => { try { history.replaceState(history.state, '', '#/cauta' + (q ? '/' + encodeURIComponent(q) : '')); } catch { } };
    const go = (q, now) => { clearTimeout(debounce); const f = () => { if (dead) return; setUrl(q.trim()); run(q); }; if (now) f(); else debounce = setTimeout(f, 280); };
    on(inp, 'input', () => go(inp.value));
    on(inp, 'focus', () => { ensure().catch(() => { }); }, { once: true });
    on(form, 'submit', e => { e.preventDefault(); go(inp.value, true); remember(inp.value); if (coarse) inp.blur(); });
    on(document, 'keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && !e.isComposing) { if (X.back) { e.preventDefault(); X.close(); } else if (inp.value) { e.preventDefault(); inp.value = ''; go('', true); inp.focus(); } } });
    on(root, 'click', e => {
      const t = e.target.closest('button, a[data-sp]'); if (!t) return;
      if (t.matches('a[data-sp]')) { remember(cur && cur.raw); if (t.dataset.rf && window.__rufor && window.__rufor.idx.setQ) window.__rufor.idx.setQ(cur ? cur.raw.replace(/["„“”]/g, '') : ''); return; }
      if (t.dataset.q) { inp.value = t.dataset.q; go(t.dataset.q, true); remember(t.dataset.q); inp.focus(); return; }
      if (t.dataset.go) { const g = body.querySelector('#sp-g-' + t.dataset.go); if (g) { g.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); const h = g.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } return; }
      if (t.matches('.sp-del')) { const a = recents(); a.splice(+t.dataset.i, 1); LSS(a); emptyState(); return; }
      if (t.matches('.sp-clear')) { LSS([]); emptyState(); return; }
      if (t.matches('.sp-retry')) { run(inp.value); return; }
      if (t.matches('.sp-rfgo')) { rfStart(); return; }
      if (t.matches('.sp-rfretry')) { RF.ready = false; rfStart(); return; }
      if (t.matches('.sp-rfcancel')) { if (rfAbort) rfAbort.abort(); return; }
    });
    q0 = X.q || inp.value || ''; inp.value = q0;
    run(q0);
    if (!(coarse && q0)) { inp.focus(); const l = inp.value.length; try { inp.setSelectionRange(l, l); } catch { } }
    if (q0) ensure().catch(() => { });
    return () => { dead = true; tok++; rfTok++; clearTimeout(debounce); if (rfAbort) { try { rfAbort.abort(); } catch { } rfAbort = null; } cleanups.forEach(f => f()); };
  }
  window.__search = { mount, parse, prep };
})();
