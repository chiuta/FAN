#!/usr/bin/env python3
"""Verifică textele paginii «Calitate și securitate» în toate limbile traduse (echivalentul lui single/i18n/check-quality.py din StrING).

Surse citite:
  single/template.html            șirurile _('…') din blocul «calitate și securitate» (cheile cerute)
  content/quality.json            lista măsurilor de securitate și unealta Lighthouse (chei cerute și ele)
  single/i18n/<cod>.json          dicționarul de interfață (ui, footer) al fiecărei limbi
  content/i18n/<cod>/pages/calitate.md   titlul și introducerea paginii

Pentru fiecare limbă (în afară de ro), față de engleză și de română:
  1. aceleași chei ca engleza (toate șirurile cerute, footer.calitate, pagina calitate.md cu titlu și text);
  2. NFC, fără spații la margini, aceleași marcaje {n} și aceleași etichete HTML ca în cheie;
  3. alfabet corect: în limbile cu alfabet propriu (chirilic, grecesc, armean, ebraic, kana/han/hangul) nu rămân cuvinte latine
     în afara termenilor tehnici și a împrumuturilor din lista ACCEPTAT; în limbile cu alfabet latin nu apar litere din alte alfabete;
     niciun cuvânt nu amestecă alfabete (în afară de japoneză, coreeană, chineză, unde amestecul e firesc);
  4. termenii tehnici din cheie (HTTPS, CSP, SHA-256, FCP, LCP, CLS, rel=noopener, security.txt, ×4 …) se regăsesc în traducere;
  5. nimic netradus: valori identice cu engleza sau cu româna, sau în cea mai mare parte din cuvinte englezești/românești
     (excepții justificate în IDENTIC_OK);
  6. titlul paginii (calitate.md) coincide cu eticheta din subsol (footer.calitate).
Ieșire: cod 0 dacă totul e în regulă, 1 altfel.   Rulare: python3 single/i18n/check-quality.py [cod …]
"""
import json, os, re, sys, unicodedata

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
rd = lambda p: json.load(open(os.path.join(ROOT, p), encoding='utf-8'))
LANGS = [x['c'] for x in rd('single/i18n/langs.json')]
QD = rd('content/quality.json')
only = sys.argv[1:] or [l for l in LANGS if l != 'ro']

# --- cheile cerute -----------------------------------------------------------------------------------
tpl = open(os.path.join(ROOT, 'single/template.html'), encoding='utf-8').read()
a, b = tpl.index('const meter ='), tpl.index('/* ---------- efecte 3D')
LITS = set(re.findall(r"_\('((?:[^'\\]|\\.)*)'\)", tpl[a:b]))
LITS = {k.replace("\\'", "'") for k in LITS}
tool = QD.get('audit', {}).get('tool', '')
m = re.match(r'^(Lighthouse [\d.]+), (.+)$', tool)       # ca în template: prefixul rămâne, restul se traduce
REQUIRED = sorted(LITS | set(QD.get('security', [])) | ({m.group(2)} if m else set()))

# --- alfabete ----------------------------------------------------------------------------------------
EXP = {'ru': {'CYRILLIC'}, 'uk': {'CYRILLIC'}, 'bg': {'CYRILLIC'}, 'sr': {'CYRILLIC'}, 'mk': {'CYRILLIC'}, 'rue': {'CYRILLIC'},
       'el': {'GREEK'}, 'hy': {'ARMENIAN'}, 'yi': {'HEBREW'}, 'ja': {'CJK', 'HIRAGANA', 'KATAKANA', 'KATAKANA-HIRAGANA', 'IDEOGRAPHIC'},
       'ko': {'HANGUL', 'CJK', 'IDEOGRAPHIC'}, 'zh': {'CJK', 'IDEOGRAPHIC'}}
FORBID = {'ja': {'HANGUL'}, 'ko': {'HIRAGANA', 'KATAKANA'}, 'zh': {'HIRAGANA', 'KATAKANA', 'HANGUL'}}
NO_MIX = {'ja', 'ko', 'zh'}            # în CJK un „cuvânt” amestecă firesc scripturi
TECH = ['HTTPS', 'CSP', 'SHA-256', 'FCP', 'LCP', 'CLS', 'upgrade-insecure-requests', 'strict-origin-when-cross-origin',
        'rel=noopener', 'base-uri', 'form-action', '/.well-known/security.txt', 'security.txt', 'esbuild', 'Lighthouse',
        '4G', 'CPU', '×4']
# împrumuturi tehnice care pot rămâne în litere latine în limbile cu alt alfabet
ACCEPTAT = {'cookie', 'cookies', 'iframe', 'iframes', 'referrer', 'fingerprinting', 'byte', 'cache', 'pixels', 'seo', 'lighthouse',
            'https', 'csp', 'sha', 'fcp', 'lcp', 'cls', 'tbt', 'cpu', 'esbuild', 'security', 'txt', 'well', 'known', 'base', 'uri',
            'form', 'action', 'upgrade', 'insecure', 'requests', 'strict', 'origin', 'when', 'cross', 'rel', 'noopener', 'g',
            'youtube', 'openstreetmap', 'videos', 'trom', 'tf', 'node', 'js', 'ms', 's', 'kib', 'asfan'}
# valori care coincid legitim cu engleza sau româna: (limbă, cheia românească)
IDENTIC_OK = {
    ('fr', 'Performanță'), ('fr', 'articole'), ('fr', 'pagini'),                            # «Performance», «articles», «pages» sunt și franceze
    ('it', 'Politică de securitate a conținutului (CSP)'), ('de', 'Politică de securitate a conținutului (CSP)'),   # nume consacrat, păstrat și în kit
    ('it', 'Politică de referrer: strict-origin-when-cross-origin'),                         # «Referrer policy» (numele antetului)
    ('rmy', 'articole'), ('rmy', 'pagini'),                                                  # împrumuturi românești uzuale în romani
    ('es', 'Politică de referrer: strict-origin-when-cross-origin'), ('pt', 'Politică de referrer: strict-origin-when-cross-origin'),   # «Política de referrer» (rudă apropiată)
}

def script(ch):
    try:
        return unicodedata.name(ch).split()[0]
    except ValueError:
        return 'UNK'

def words(s):
    return [w.lower() for w in re.findall(r'[^\W\d_]{2,}', s)]

def norm(s):
    s = ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
    return re.sub(r'[\W_]+', ' ', s).strip()      # fără diacritice: «Incarcare completa» = «Încărcare completă»

RO_CH = re.compile('[ăĂșȘțȚ]')
RO_CH_RMY = re.compile('[ăĂșȘțȚîÎâÂ]')              # romani nu folosește aceste litere: sunt rămășițe din română
errs = []
err = lambda l, msg: errs.append(f'{l}: {msg}')
ph = lambda s: sorted(re.findall(r'\{\d+\}', s))
tg = lambda s: sorted(re.findall(r'</?[a-z][^>]*>', s, re.I))

def front(path):
    """(titlu, corp) dintr-un .md cu front matter simplu."""
    t = open(path, encoding='utf-8').read()
    mm = re.match(r'^---\n(.*?)\n---\n(.*)$', t, re.S)
    if not mm:
        return None, t
    tt = re.search(r'^title:\s*(.*)$', mm.group(1), re.M)
    return (tt.group(1).strip().strip('"\'') if tt else None), mm.group(2).strip()

EN = rd('single/i18n/en.json')
EN_T, EN_B = front(os.path.join(ROOT, 'content/i18n/en/pages/calitate.md'))
RO_T, RO_B = front(os.path.join(ROOT, 'content/pages/calitate.md'))

def check_text(l, label, key, v, en_v, ro_v):
    """Verificări de formă, de alfabet și de „netradus” pentru un text tradus."""
    if not isinstance(v, str) or not v.strip() or v != v.strip():
        err(l, f'{label}: text gol sau cu spații la margini')
        return
    if unicodedata.normalize('NFC', v) != v:
        err(l, f'{label}: nu e în NFC: {v!r}')
    if ph(key) != ph(v):
        err(l, f'{label}: marcajele {{n}} diferă ({ph(key)} → {ph(v)})')
    if tg(key) != tg(v):
        err(l, f'{label}: etichetele HTML diferă')
    for t in TECH:
        if t in key and t not in v:
            err(l, f'{label}: termenul tehnic {t!r} lipsește din {v!r}')
    exp = EXP.get(l, set())
    letters = [c for c in v if c.isalpha()]
    scripts = {script(c) for c in letters} - {'UNK'}
    if l in FORBID and scripts & FORBID[l]:
        err(l, f'{label}: caractere din alt sistem de scriere {sorted(scripts & FORBID[l])} în {v!r}')
    if l in EXP:                               # limbă cu alfabet propriu
        for w in re.findall(r'[A-Za-z]{2,}', v):      # cuvinte latine rămase, în afara termenilor tehnici și a împrumuturilor
            if w.lower() not in ACCEPTAT and not re.fullmatch(r'[A-Z]{2,6}', w):
                err(l, f'{label}: cuvânt latin netradus {w!r} în {v!r}')
        for w in re.findall(r'\w+', v):
            sc = {script(c) for c in w if c.isalpha()} - {'UNK'}
            if l not in NO_MIX and len(sc) > 1:
                err(l, f'{label}: cuvânt cu alfabete amestecate {w!r} {sorted(sc)} în {v!r}')
            elif sc - {'LATIN'} - exp:
                err(l, f'{label}: alfabet neașteptat în {w!r} {sorted(sc - {"LATIN"} - exp)}')
        core = [w for w in re.findall(r'[^\W\d_]+', v) if w.lower() not in ACCEPTAT and not re.fullmatch(r'[A-Z]{2,6}', w)]
        if core and not any(script(c) in exp for c in letters):
            err(l, f'{label}: nu conține litere din alfabetul limbii: {v!r}')
        return
    odd = scripts - {'LATIN'}                  # alfabet latin (inclusiv crh, rmy, la, eo)
    if odd:
        err(l, f'{label}: litere din alt alfabet {sorted(odd)} în {v!r}')
    for w in re.findall(r'\w+', v):
        sc = {script(c) for c in w if c.isalpha()} - {'UNK'}
        if len(sc) > 1:
            err(l, f'{label}: cuvânt cu alfabete amestecate {w!r} {sorted(sc)}')
    if (RO_CH.search(v) and l != 'rmy') or (l == 'rmy' and RO_CH_RMY.search(v)):
        err(l, f'{label}: literă specific românească (ă ș ț) în {v!r}')
    if l == 'en' or (l, key) in IDENTIC_OK:      # engleza e referința; pentru restul, excepțiile sunt justificate mai sus
        return
    vw = [w for w in words(v) if w not in ACCEPTAT]
    if not vw:
        return
    same_en = en_v is not None and norm(v) == norm(en_v)
    same_ro = norm(v) == norm(ro_v or key)
    ew, rw = set(words(en_v or '')), set(words(ro_v or key))
    if same_en and (len(vw) >= 2 or len(vw[0]) > 6):
        err(l, f'{label}: netradus (identic cu engleza): {v!r}')
    elif same_ro and len(vw[0]) > 3:
        err(l, f'{label}: netradus (identic cu româna): {v!r}')
    elif len(vw) >= 3 and sum(w in ew for w in vw) / len(vw) >= .8:
        err(l, f'{label}: în mare parte engleză: {v!r}')
    elif l != 'rmy' and len(vw) >= 3 and sum(w in rw for w in vw) / len(vw) >= .8:
        err(l, f'{label}: în mare parte română: {v!r}')

for l in only:
    if l == 'ro':
        continue
    p = os.path.join(ROOT, f'single/i18n/{l}.json')
    if not os.path.exists(p):
        err(l, 'nu are single/i18n/' + l + '.json')
        continue
    d = rd(f'single/i18n/{l}.json')
    ui, ft = d.get('ui', {}), d.get('footer', {})
    for k in REQUIRED:
        if k not in ui:
            err(l, f'lipsește cheia {k!r}')
            continue
        check_text(l, f'ui[{k[:40]!r}]', k, ui[k], EN['ui'].get(k), k)
    if 'calitate' not in ft:
        err(l, 'lipsește footer.calitate')
    else:
        check_text(l, 'footer.calitate', 'Calitate și securitate', ft['calitate'], EN['footer'].get('calitate'), 'Calitate și securitate')
    pg = os.path.join(ROOT, f'content/i18n/{l}/pages/calitate.md')
    if not os.path.exists(pg):
        err(l, f'lipsește content/i18n/{l}/pages/calitate.md')
        continue
    t, body = front(pg)
    if not t or not body:
        err(l, 'calitate.md fără titlu sau fără text')
        continue
    check_text(l, 'calitate.md titlu', 'Calitate și securitate', t, EN_T, RO_T)
    check_text(l, 'calitate.md text', 'Indicatorii de performanță și de securitate ai acestui site: măsurători făcute la construire și verificări făcute chiar acum, în browserul tău.', body, EN_B, RO_B)
    if 'calitate' in ft and ft['calitate'] != t:
        err(l, f'titlul paginii {t!r} diferă de footer.calitate {ft["calitate"]!r}')
    if body.count('\n\n') != RO_B.count('\n\n'):
        err(l, 'calitate.md: număr diferit de paragrafe față de original')

ncheck = len([l for l in only if l != 'ro'])
print(f'calitate (FAN): {ncheck} limbi, {len(REQUIRED)} chei cerute + footer + pagină, {len(errs)} probleme')
for e in errs[:80]:
    print(' ', e)
if len(errs) > 80:
    print(f'  … și încă {len(errs) - 80}')
sys.exit(1 if errs else 0)
