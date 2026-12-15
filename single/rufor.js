/* Cititorul interactiv RUFOR (încărcat la cerere, doar pe rutele #/rufor*). Fără dependențe, fără handler inline. */
(() => {
  'use strict';
  const MARKS = /[̀-ͯ]/g;
  /* normalizare fără diacritice, cu păstrarea lungimii (1:1), ca pozițiile să corespundă textului afișat */
  const prep = s => {
    const o = String(s ?? '').normalize('NFC').replace(MARKS, '');
    let n = o.replace(/[\u0080-￿]/g, c => { const m = c.normalize('NFD')[0]; const l = m.toLowerCase(); return l.length === 1 ? l : m; }).toLowerCase();
    if (n.length !== o.length) n = o;
    return { o, n };
  };
  const pad = p => String(p).padStart(3, '0');
  const ORIG = 'https://asfanufo.ro/index.php/revista-rufor';
  let CATP = null, IDXP = null; const IDX = new Map(), TXT = new Map(), TXP = new Map();
  const UI = { q: '', side: false, tab: 'search' };

  function mount(root, X) {
    const { _, esc, cfg } = X;
    const BASE = (cfg.localBase ? cfg.localBase + '/' : '/') + 'media/rufor/';
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = []; let dead = false; const timers = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); cleanups.push(() => t.removeEventListener(ev, fn, o)); };
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
    const titleOf = it => { const m = /^RUFOR nr\.\s*(.+)$/.exec(it.title || ''); return m ? _('RUFOR nr. {0}', m[1]) : (it.title || it.id); };
    const serTitle = s => ({ oficiala: _('Seria oficială'), samizdat: _('Seria samizdat') })[s.key] || s.title;
    const loadCat = () => CATP || (CATP = fetch(BASE + 'catalog.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(c => {
      c.all = []; c.byId = {};
      for (const s of c.series) { s.issues.forEach((it, i) => { it.ser = s; it.i = i; c.all.push(it); c.byId[it.id] = it; }); }
      return c;
    }).catch(e => { CATP = null; throw e; }));
    const getText = id => TXP.get(id) || (TXT.has(id) ? Promise.resolve(TXT.get(id)) : (() => {
      const p = fetch(BASE + id + '/text.json').then(r => r.ok ? r.json() : []).catch(() => []).then(a => {
        const o = [], n = []; (Array.isArray(a) ? a : []).forEach(s => { const x = prep(s); o.push(x.o); n.push(x.n); });
        TXT.set(id, o); IDX.set(id, n); return o;
      });
      TXP.set(id, p); return p;
    })());
    const ensureIndex = (cat, prog) => {
      if (!IDXP) IDXP = (async () => {
        const q = cat.all.slice(); let done = 0; const tot = q.length;
        await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { const it = q.shift(); await getText(it.id); done++; IDXP.prog && IDXP.prog(done, tot); } }));
      })();
      IDXP.prog = prog; return IDXP;
    };
    const markUp = (raw, terms) => {
      const n = prep(raw).n, r = [];
      for (const t of terms) { let p = n.indexOf(t); while (p >= 0) { r.push([p, p + t.length]); p = n.indexOf(t, p + t.length); } }
      r.sort((a, b) => a[0] - b[0]); const m = [];
      for (const x of r) { const l = m[m.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else m.push(x); }
      let h = '', i = 0; const o = prep(raw).o;
      for (const [a, b] of m) { h += esc(o.slice(i, a)) + '<mark>' + esc(o.slice(a, b)) + '</mark>'; i = b; }
      return h + esc(o.slice(i));
    };
    let token = 0;
    async function runSearch(cat, q, status) {
      const my = ++token, terms = [...new Set(prep(q).n.split(/\s+/).filter(t => t.length > 1))];
      if (!terms.length) return { hits: [], terms, issues: 0, tot: 0 };
      await ensureIndex(cat, (a, b) => { if (my === token && status) status(_('Se încarcă textul… {0}/{1}', a, b)); });
      if (my !== token) return null;
      const hits = []; const iss = new Set(); let tot = 0;
      for (const it of cat.all) {
        const ns = IDX.get(it.id), os = TXT.get(it.id); if (!ns) continue;
        ns.forEach((n, i) => {
          let first = -1, c = 0;
          for (const t of terms) { let p = n.indexOf(t); if (p < 0) return; if (first < 0 || p < first) first = p; while (p >= 0) { c++; p = n.indexOf(t, p + t.length); } }
          const o = os[i], a = Math.max(0, first - 60), b = Math.min(o.length, first + 100);
          hits.push({ id: it.id, page: i + 1, n: c, a, b, o }); iss.add(it.id); tot += c;
        });
      }
      return { hits, terms, issues: iss.size, tot };
    }
    const snip = (h, terms) => (h.a > 0 ? '…' : '') + markUp(h.o.slice(h.a, h.b).replace(/\s+/g, ' '), terms) + (h.b < h.o.length ? '…' : '');
    const resItem = (cat, h, terms, cur) => {
      const it = cat.byId[h.id];
      return `<li><a href="#/rufor/${h.id}/${h.page}" data-id="${h.id}" data-p="${h.page}"${cur ? ' aria-current="true"' : ''}><span class="rf-rh">${esc(titleOf(it))} · ${esc(_('pagina {0}', h.page))}${h.n > 1 ? ' · ×' + h.n : ''}</span><span class="rf-rs">${snip(h, terms)}</span></a></li>`;
    };
    /* listă de rezultate cu „arată mai multe” */
    function showResults(cat, box, ul, res, cur) {
      const PAGE = 40; let shown = 0; ul.innerHTML = '';
      const more = box.querySelector('.rf-more');
      const step = () => { const part = res.hits.slice(shown, shown + PAGE); ul.insertAdjacentHTML('beforeend', part.map(h => resItem(cat, h, res.terms, cur && cur.id === h.id && cur.page === h.page)).join('')); shown += part.length; if (more) more.hidden = shown >= res.hits.length; };
      step(); if (more) more.onclick = step;
    }

    root.innerHTML = `<p class="muted" role="status">${_('Se încarcă…')}</p>`;
    const [id, pg] = (X.b || '').split('/');
    loadCat().then(cat => { if (dead) return; if (id) { const it = cat.byId[id]; if (it) reader(cat, it, parseInt(pg, 10)); else missing(); } else shelf(cat); })
      .catch(() => { if (!dead) root.innerHTML = `<p>${_('Arhiva online nu este încă disponibilă.')} <a href="${ORIG}" rel="noopener" target="_blank">${_('Pagina originală')}</a></p>`; });
    const missing = () => { root.innerHTML = `<h1>${_('Numărul nu a fost găsit')}</h1><p><a href="#/rufor">${_('← Toate numerele')}</a></p>`; };

    /* ---------- raftul ---------- */
    function shelf(cat) {
      document.title = _('Revista RUFOR — arhivă online') + ' · ASFAN';
      root.innerHTML = `<div class="rf-shelf"><h1 tabindex="-1">${_('Revista RUFOR — arhivă online')}</h1>
<p class="muted">${_('Numerele revistei RUFOR, scanate pagină cu pagină. Răsfoiește-le ca pe o carte sau caută un cuvânt în tot textul.')}</p>
<form class="rf-sf" role="search"><label for="rfq" class="sr">${_('Caută în tot textul revistei')}</label><input id="rfq" type="search" autocomplete="off" placeholder="${esc(_('Caută în tot textul revistei'))}"><button class="btn" type="submit">${_('Caută')}</button></form>
<p class="rf-st muted" role="status" aria-live="polite"></p>
<section class="rf-rb" hidden aria-label="${esc(_('Rezultatele căutării'))}"><ol class="rf-res"></ol><p><button type="button" class="btn ghost rf-more" hidden>${_('Arată mai multe')}</button></p></section>
${cat.series.map(s => `<section class="rf-ser"><h2 class="sect">${esc(serTitle(s))} <small class="muted">${esc(s.years || '')} · ${esc(_('{0} numere', s.issues.length))}</small></h2><ul class="rf-grid">${s.issues.map(it => `<li class="rf-card"><a class="rf-cover" href="#/rufor/${it.id}" tabindex="-1"><img src="${BASE}${it.id}/p001.webp" loading="lazy" decoding="async" alt="${esc(_('{0}, coperta', titleOf(it)))}"${it.w && it.h ? ` width="${it.w}" height="${it.h}"` : ''}></a><div class="rf-ci"><h3>${esc(titleOf(it))}</h3><p class="muted">${esc(_('{0} pagini', it.pages))}${it.year ? ' · ' + esc(it.year) : ''}</p><a class="btn" href="#/rufor/${it.id}" aria-label="${esc(_('Deschide {0}', titleOf(it)))}">${_('Deschide')}</a></div></li>`).join('')}</ul></section>`).join('')}
<p class="muted"><a href="${ORIG}" rel="noopener" target="_blank">${_('Pagina originală')}</a></p></div>`;
      const q = root.querySelector('#rfq'), st = root.querySelector('.rf-st'), box = root.querySelector('.rf-rb'), ul = root.querySelector('.rf-res');
      const go = async () => {
        UI.q = q.value.trim(); if (!UI.q) { box.hidden = true; st.textContent = ''; token++; return; }
        st.textContent = _('Se caută…'); const r = await runSearch(cat, UI.q, m => { st.textContent = m; });
        if (!r || dead) return;
        if (!r.hits.length) { box.hidden = true; st.textContent = _('Niciun rezultat.'); return; }
        st.textContent = _('{0} pagini în {1} numere', r.hits.length, r.issues); box.hidden = false; showResults(cat, box, ul, r);
      };
      ul.addEventListener('click', e => { if (e.target.closest('a[data-id]')) { UI.side = true; UI.tab = 'search'; } });
      q.value = UI.q; let t = 0; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(go, 350); }); timers.push(t);
      root.querySelector('.rf-sf').addEventListener('submit', e => { e.preventDefault(); clearTimeout(t); go(); });
      if (UI.q) go();
    }

    /* ---------- cititorul ---------- */
    function reader(cat, it, startPage) {
      const N = it.pages || 1, title = titleOf(it), ratio = (it.w && it.h) ? it.w / it.h : 0.71;
      const ser = it.ser.issues, prevIt = ser[it.i - 1], nextIt = ser[it.i + 1];
      const pdf = it.pdf || ORIG;
      let page = Math.min(N, Math.max(1, startPage || 1)), si = 0, two = false, spreads = [], z = 1, px = 0, py = 0, busy = null, sw = 300, sh = 420;
      root.innerHTML = `<div class="rf" id="rf" role="region" aria-label="${esc(_('Cititor: {0}', title))}">
<div class="rf-bar"><a class="rf-back" href="#/rufor">${_('← Toate numerele')}</a><h1 class="rf-title" tabindex="-1">${esc(title)}</h1><span class="rf-links">${prevIt ? `<a class="rf-lk" href="#/rufor/${prevIt.id}" rel="prev">${_('‹ Numărul anterior')}</a>` : `<span class="rf-lk off" aria-disabled="true">${_('‹ Numărul anterior')}</span>`}${nextIt ? `<a class="rf-lk" href="#/rufor/${nextIt.id}" rel="next">${_('Numărul următor ›')}</a>` : `<span class="rf-lk off" aria-disabled="true">${_('Numărul următor ›')}</span>`}<a class="rf-lk" href="${esc(pdf)}" rel="noopener" target="_blank">${_('Descarcă PDF')}</a><a class="rf-lk" href="${ORIG}" rel="noopener" target="_blank">${_('Pagina originală')}</a></span></div>
<div class="rf-tools" role="toolbar" aria-label="${esc(_('Unelte cititor'))}">
<button type="button" class="rf-b" data-a="prev" aria-label="${esc(_('Pagina anterioară'))}">‹</button><span class="rf-ind" aria-live="polite"></span><button type="button" class="rf-b" data-a="next" aria-label="${esc(_('Pagina următoare'))}">›</button>
<form class="rf-go"><label class="sr" for="rf-gi">${_('Mergi la pagina…')}</label><input id="rf-gi" type="number" min="1" max="${N}" inputmode="numeric" placeholder="${esc(_('Mergi la pagina…'))}"><button type="submit" class="rf-b">${_('Mergi')}</button></form>
<span class="rf-sp"></span>
<button type="button" class="rf-b" data-a="zout" aria-label="${esc(_('Micșorează'))}">−</button><span class="rf-zv" aria-hidden="true">100%</span><button type="button" class="rf-b" data-a="zin" aria-label="${esc(_('Mărește'))}">+</button>
<button type="button" class="rf-b" data-a="fs" aria-pressed="false">${_('Ecran complet')}</button>
<button type="button" class="rf-b" data-a="search" aria-expanded="false" aria-controls="rf-side">${_('Căutare')}</button>
<button type="button" class="rf-b" data-a="text" aria-expanded="false" aria-controls="rf-side">${_('Text')}</button></div>
<div class="rf-main"><div class="rf-stage" tabindex="0" aria-label="${esc(_('Paginile revistei; săgețile stânga și dreapta întorc pagina'))}"><div class="rf-zoom"><div class="rf-persp"><div class="rf-book"><div class="rf-slot l"></div><div class="rf-slot r"></div></div></div></div>
<button type="button" class="rf-edge l" data-a="prev" aria-label="${esc(_('Pagina anterioară'))}"><span aria-hidden="true">‹</span></button><button type="button" class="rf-edge r" data-a="next" aria-label="${esc(_('Pagina următoare'))}"><span aria-hidden="true">›</span></button></div>
<aside class="rf-side" id="rf-side" aria-label="${esc(_('Căutare și text'))}" hidden><div class="rf-tabs" role="group"><button type="button" class="rf-b" data-t="search">${_('Căutare')}</button><button type="button" class="rf-b" data-t="text">${_('Text')}</button></div>
<div class="rf-pan" data-p="search"><form class="rf-sf" role="search"><label class="sr" for="rf-q">${_('Caută în tot textul revistei')}</label><input id="rf-q" type="search" autocomplete="off" placeholder="${esc(_('Caută în tot textul revistei'))}"><button type="submit" class="rf-b">${_('Caută')}</button></form><p class="rf-st muted" role="status" aria-live="polite"></p><ol class="rf-res"></ol><p><button type="button" class="btn ghost rf-more" hidden>${_('Arată mai multe')}</button></p></div>
<div class="rf-pan" data-p="text" hidden><p class="muted rf-tn"></p><div class="rf-txt" tabindex="0" lang="ro"></div></div></aside></div></div>`;
      const $ = s => root.querySelector(s), rf = $('#rf'), stage = $('.rf-stage'), zoomEl = $('.rf-zoom'), book = $('.rf-book'), L = $('.rf-slot.l'), R = $('.rf-slot.r');
      const ind = $('.rf-ind'), gi = $('#rf-gi'), zv = $('.rf-zv'), side = $('#rf-side');
      document.title = title + ' · ASFAN';
      const sizeOf = p => { const s = it.sizes; if (!s) return null; const v = Array.isArray(s) ? (s[p - 1] ?? s[p]) : (s[p] ?? s[String(p)]); if (!v) return null; return Array.isArray(v) ? v : (v.w ? [v.w, v.h] : null); };
      const alt = p => _('{0}, pagina {1}', title, p);
      const src = p => BASE + it.id + '/p' + pad(p) + '.webp';
      const mkImg = (p, hidden) => { const im = new Image(); im.alt = hidden ? '' : alt(p); im.decoding = 'async'; im.draggable = false; im.src = src(p); const s = sizeOf(p); if (s) { im.width = s[0]; im.height = s[1]; } im.addEventListener('error', () => { im.replaceWith(Object.assign(document.createElement('span'), { className: 'rf-err', textContent: _('Pagina nu a putut fi încărcată.') })); }); return im; };
      const fill = (el, p, hidden) => { el.textContent = ''; el.classList.toggle('empty', !p); if (p) el.append(mkImg(p, hidden)); };
      /* perechi de pagini: copertă singură, apoi 2-3, 4-5 …; pe mobil o pagină */
      const build = () => { spreads = []; if (two) { spreads.push({ l: null, r: 1 }); for (let p = 2; p <= N; p += 2) spreads.push({ l: p, r: p + 1 <= N ? p + 1 : null }); } else for (let p = 1; p <= N; p++) spreads.push({ l: null, r: p }); };
      const spreadOf = p => two ? (p === 1 ? 0 : Math.min(spreads.length - 1, Math.floor(p / 2))) : p - 1;
      const shiftOf = sp => two ? (!sp.l ? -sw / 2 : !sp.r ? sw / 2 : 0) : 0;
      const paint = sp => { fill(L, sp.l); fill(R, sp.r); book.style.transform = `translateX(${shiftOf(sp)}px)`; book.classList.toggle('both', !!(sp.l && sp.r)); };
      const prim = sp => sp.l || sp.r;

      const layout = () => {
        const nt = innerWidth >= 900, cw = stage.clientWidth, ch = stage.clientHeight, cols = nt ? 2 : 1;
        sh = Math.max(140, Math.min(ch - 12, (cw - 12) / cols / ratio)); sw = sh * ratio;
        book.style.setProperty('--sw', sw + 'px'); book.style.setProperty('--sh', sh + 'px'); book.classList.toggle('two', nt); book.classList.toggle('one', !nt);
        if (nt !== two || !spreads.length) { two = nt; build(); si = spreadOf(page); if (busy) busy.fin(); paint(spreads[si]); ui(); } else book.style.transform = `translateX(${shiftOf(spreads[si])}px)`;
        clampPan(); applyZoom();
      };
      const PRE = new Map();
      const pre = p => { if (p < 1 || p > N || PRE.has(p)) return; const im = new Image(); im.decoding = 'async'; im.src = src(p); PRE.set(p, im); };
      const preload = () => later(() => { for (const d of [1, -1, 2]) { const sp = spreads[si + d]; if (sp) { pre(sp.l); pre(sp.r); } } }, 350);
      const lang = () => { const h = location.hash; root.ownerDocument.querySelectorAll('.langs a').forEach(a => { a.href = a.getAttribute('href').replace(/#.*$/, '') + h; }); };
      const ui = () => {
        const sp = spreads[si]; page = prim(sp);
        ind.textContent = sp.l && sp.r ? _('paginile {0}–{1} din {2}', sp.l, sp.r, N) : _('pagina {0} din {1}', page, N);
        gi.value = ''; gi.placeholder = _('Mergi la pagina…');
        rf.querySelectorAll('[data-a=prev]').forEach(b => b.disabled = si <= 0); rf.querySelectorAll('[data-a=next]').forEach(b => b.disabled = si >= spreads.length - 1);
        const h = `#/rufor/${it.id}/${page}`; if (location.hash !== h) history.replaceState(null, '', h); lang();
        preload(); refreshSide();
      };
      /* întoarcerea paginii (CSS 3D) */
      const DUR = 600;
      function flip(target) {
        const dir = target > si ? 1 : -1, cur = spreads[si], nxt = spreads[target];
        if (busy) busy.fin();
        if (reduced()) { si = target; paint(nxt); ui(); return; }
        const leaf = document.createElement('div'); leaf.className = 'rf-leaf'; const f = document.createElement('div'), b = document.createElement('div'); f.className = 'rf-face f'; b.className = 'rf-face b'; leaf.append(f, b);
        let a0, a1, o;
        if (two) {
          if (dir > 0) { fill(f, cur.r, true); fill(b, nxt.l, true); leaf.style.left = sw + 'px'; o = 'left'; a0 = 0; a1 = -180; fill(R, nxt.r); }
          else { fill(f, cur.l, true); fill(b, nxt.r, true); leaf.style.left = '0px'; o = 'right'; a0 = 0; a1 = 180; fill(L, nxt.l); }
        } else {
          leaf.style.left = '0px'; o = 'left';
          if (dir > 0) { fill(f, cur.r, true); fill(b, null); a0 = 0; a1 = -180; fill(R, nxt.r); }
          else { fill(f, nxt.r, true); fill(b, null); a0 = -180; a1 = 0; }
        }
        leaf.style.transformOrigin = o + ' center'; leaf.style.transform = `rotateY(${a0}deg)`; book.append(leaf);
        book.style.transform = `translateX(${shiftOf(nxt)}px)`; book.classList.remove('both');
        let fin = () => { clearTimeout(tm); leaf.remove(); busy = null; si = target; paint(nxt); ui(); };
        const tm = setTimeout(() => busy && busy.fin(), DUR + 120); timers.push(tm);
        busy = { fin: () => fin() };
        leaf.getBoundingClientRect();
        leaf.style.transition = `transform ${DUR}ms cubic-bezier(.45,.05,.25,1)`; leaf.style.transform = `rotateY(${a1}deg)`;
        leaf.addEventListener('transitionend', e => { if (e.target === leaf && busy) busy.fin(); });
      }
      const goSpread = t => { t = Math.max(0, Math.min(spreads.length - 1, t)); if (t === si) return; z > 1 && (px = py = 0, applyZoom()); if (Math.abs(t - si) === 1) flip(t); else { if (busy) busy.fin(); si = t; paint(spreads[si]); ui(); } };
      const step = d => goSpread(si + d);
      const goPage = p => { p = Math.max(1, Math.min(N, p | 0)); const t = spreadOf(p); if (t === si) { page = p; return; } goSpread(t); };
      /* zoom și mutare */
      const clampPan = () => { const bw = sw * (two ? 2 : 1) * z, bh = sh * z, mx = Math.max(0, (bw - stage.clientWidth) / 2 + 30), my = Math.max(0, (bh - stage.clientHeight) / 2 + 30); px = Math.max(-mx, Math.min(mx, px)); py = Math.max(-my, Math.min(my, py)); };
      const applyZoom = () => { zoomEl.style.transform = z === 1 && !px && !py ? '' : `translate(${px}px,${py}px) scale(${z})`; stage.classList.toggle('zoomed', z > 1.001); zv.textContent = Math.round(z * 100) + '%'; };
      const zoomTo = (nz, cx = 0, cy = 0) => { nz = Math.max(1, Math.min(4, nz)); const k = nz / z; px = cx - (cx - px) * k; py = cy - (cy - py) * k; z = nz; if (z === 1) px = py = 0; clampPan(); applyZoom(); };
      const rel = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
      on(stage, 'wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const [x, y] = rel(e); zoomTo(z * Math.exp(-e.deltaY * 0.0025), x, y); }, { passive: false });
      on(stage, 'dblclick', e => { if (e.target.closest('button')) return; const [x, y] = rel(e); z > 1 ? zoomTo(1) : zoomTo(2.5, x, y); });
      let ptr = null;
      on(stage, 'pointerdown', e => { if (e.target.closest('button,a,input') || (e.pointerType === 'mouse' && e.button !== 0)) return; ptr = { x: e.clientX, y: e.clientY, px, py, id: e.pointerId }; try { stage.setPointerCapture(e.pointerId); } catch { } });
      on(stage, 'pointermove', e => { if (!ptr || e.pointerId !== ptr.id) return; if (z > 1) { px = ptr.px + e.clientX - ptr.x; py = ptr.py + e.clientY - ptr.y; clampPan(); applyZoom(); } });
      on(stage, 'pointerup', e => { if (!ptr || e.pointerId !== ptr.id) return; const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y; ptr = null; if (z === 1 && Math.abs(dx) > 45 && Math.abs(dx) > 1.3 * Math.abs(dy)) step(dx < 0 ? 1 : -1); });
      on(stage, 'pointercancel', () => { ptr = null; });
      on(stage, 'dragstart', e => e.preventDefault());
      /* butoane */
      const fsOk = !!(document.fullscreenEnabled && rf.requestFullscreen), fsb = $('[data-a=fs]'); if (!fsOk) fsb.hidden = true;
      const sideTab = t => { UI.tab = t; side.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); side.querySelectorAll('.rf-pan').forEach(p => p.hidden = p.dataset.p !== t); rf.querySelectorAll('.rf-tools [data-a=search],.rf-tools [data-a=text]').forEach(b => b.setAttribute('aria-expanded', UI.side && b.dataset.a === t)); if (t === 'text') showText(); };
      const sideOpen = (open, t) => { UI.side = open; side.hidden = !open; rf.classList.toggle('side', open); if (open) sideTab(t || UI.tab); else rf.querySelectorAll('.rf-tools [data-a=search],.rf-tools [data-a=text]').forEach(b => b.setAttribute('aria-expanded', 'false')); later(layout, 30); };
      on(rf, 'click', e => {
        const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
        ({ prev: () => step(-1), next: () => step(1), zin: () => zoomTo(z * 1.4), zout: () => zoomTo(z / 1.4),
          fs: () => document.fullscreenElement ? document.exitFullscreen() : rf.requestFullscreen().catch(() => { }),
          search: () => sideOpen(!(UI.side && UI.tab === 'search'), 'search'), text: () => sideOpen(!(UI.side && UI.tab === 'text'), 'text') })[b.dataset.a]();
      });
      on(side, 'click', e => { const t = e.target.closest('[data-t]'); if (t) sideTab(t.dataset.t); });
      on(document, 'fullscreenchange', () => { const f = document.fullscreenElement === rf; fsb.setAttribute('aria-pressed', f); fsb.textContent = f ? _('Ieși din ecran complet') : _('Ecran complet'); later(layout, 60); });
      on($('.rf-go'), 'submit', e => { e.preventDefault(); const v = parseInt(gi.value, 10); if (v) goPage(v); });
      on(document, 'keydown', e => {
        if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
        const k = { ArrowLeft: () => step(-1), ArrowRight: () => step(1), Home: () => goSpread(0), End: () => goSpread(spreads.length - 1), '+': () => zoomTo(z * 1.4), '=': () => zoomTo(z * 1.4), '-': () => zoomTo(z / 1.4), 0: () => zoomTo(1) }[e.key];
        if (k) { e.preventDefault(); k(); }
      });
      if (window.ResizeObserver) { const ro = new ResizeObserver(() => layout()); ro.observe(stage); cleanups.push(() => ro.disconnect()); } else on(window, 'resize', layout);
      cleanups.push(() => { if (document.fullscreenElement === rf) document.exitFullscreen().catch(() => { }); });
      /* bara laterală: căutare + text */
      const qIn = $('#rf-q'), sst = side.querySelector('.rf-st'), sbox = side.querySelector('[data-p=search]'), sul = side.querySelector('.rf-res'); let lastRes = null;
      const refreshSide = () => { if (!UI.side) return; if (UI.tab === 'text') showText(); else if (lastRes) sul.querySelectorAll('a').forEach(a => a.toggleAttribute('aria-current', a.dataset.id === it.id && +a.dataset.p === page || (!!spreads[si].l && a.dataset.id === it.id && +a.dataset.p === spreads[si].r))); };
      const doSearch = async () => {
        UI.q = qIn.value.trim(); if (!UI.q) { lastRes = null; sul.innerHTML = ''; sst.textContent = ''; sbox.querySelector('.rf-more').hidden = true; token++; refreshText(); return; }
        sst.textContent = _('Se caută…'); const r = await runSearch(cat, UI.q, m => { sst.textContent = m; }); if (!r || dead) return;
        lastRes = r; sst.textContent = r.hits.length ? _('{0} pagini în {1} numere', r.hits.length, r.issues) : _('Niciun rezultat.');
        showResults(cat, sbox, sul, r, { id: it.id, page }); refreshText();
      };
      let st = 0; qIn.value = UI.q; on(qIn, 'input', () => { clearTimeout(st); st = setTimeout(doSearch, 350); });
      on(sbox.querySelector('form'), 'submit', e => { e.preventDefault(); clearTimeout(st); doSearch(); });
      on(sul, 'click', e => { const a = e.target.closest('a[data-id]'); if (!a || a.dataset.id !== it.id || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); goPage(+a.dataset.p); });
      const txtBox = side.querySelector('.rf-txt'), tnote = side.querySelector('.rf-tn');
      const terms = () => [...new Set(prep(UI.q).n.split(/\s+/).filter(t => t.length > 1))];
      let tk = 0; const refreshText = () => { if (UI.side && UI.tab === 'text') showText(); };
      async function showText() {
        const my = ++tk; txtBox.textContent = _('Se încarcă…'); const arr = await getText(it.id); if (my !== tk || dead) return;
        const sp = spreads[si], ts = UI.q ? terms() : [], ps = [sp.l, sp.r].filter(Boolean);
        tnote.textContent = it.ocr ? _('Text recunoscut automat (OCR); poate conține erori.') : '';
        txtBox.innerHTML = ps.map(p => { const t = (arr[p - 1] || '').trim(); return `<h3>${esc(_('pagina {0}', p))}</h3><div class="rf-pre">${t ? (ts.length ? markUp(t, ts) : esc(t)) : `<span class="muted">${esc(_('Nu există text pentru această pagină.'))}</span>`}</div>`; }).join('');
      }
      layout();
      if (UI.side) { sideOpen(true, UI.tab); if (UI.q) doSearch(); }
    }
    return () => { dead = true; token++; timers.forEach(clearTimeout); cleanups.forEach(f => f()); };
  }
  window.__rufor = { mount };
})();
