#!/usr/bin/env python3
"""Trece proprietățile CSS fizice (stânga/dreapta) pe proprietăți logice (început/sfârșit),
ca situl să se oglindească corect în limbile scrise de la dreapta la stânga (idiș).
Rezultatul în limbile LTR e identic. Rulare: python3 scripts/css-logical.py fișier.css [...]
Rămân fizice, intenționat: centrările (left:50% + translate), perechile left:0/right:0,
cronologia (.tl*), săgețile lightbox, plasările absolute ale barei desktop din temele asfan/asfanufo,
chenarele sigure (env(safe-area-inset-*)), cadrele de animație."""
import re, sys

def split_top(s, sep):
    out, d, q, cur = [], 0, None, ''
    for ch in s:
        if q:
            cur += ch
            if ch == q: q = None
            continue
        if ch in '"\'': q = ch; cur += ch; continue
        if ch == '(': d += 1
        elif ch == ')': d -= 1
        if ch == sep and d == 0: out.append(cur); cur = ''
        else: cur += ch
    out.append(cur)
    return out

def vals(v):
    return [x for x in split_top(v.replace('\n', ' '), ' ') if x.strip()]

MAP = {
    'margin-left': 'margin-inline-start', 'margin-right': 'margin-inline-end',
    'padding-left': 'padding-inline-start', 'padding-right': 'padding-inline-end',
    'border-left': 'border-inline-start', 'border-right': 'border-inline-end',
    'border-left-color': 'border-inline-start-color', 'border-right-color': 'border-inline-end-color',
    'border-left-width': 'border-inline-start-width', 'border-right-width': 'border-inline-end-width',
    'border-left-style': 'border-inline-start-style', 'border-right-style': 'border-inline-end-style',
}
POS = {'left': 'inset-inline-start', 'right': 'inset-inline-end'}
SKIP_SEL_POS = re.compile(r'\.tl(?![a-z0-9_])|\.tl-|\.lb-prev|\.lb-next|nav#menu|button\.theme|\.langs|\.globe-hud|#ghist|#gyear|\.lhint|^\s*(from|to|\d+%)\s*$')
SKIP_SEL_ALL = re.compile(r'\.tl(?![a-z0-9_])|\.tl-')

def conv_body(sel, body):
    decls = [d for d in split_top(body, ';')]
    names = []
    for d in decls:
        m = re.match(r'\s*([-\w]+)\s*:', d)
        names.append(m.group(1) if m else None)
    centered = bool(re.search(r'translate(?:X)?\(\s*-50%', body))
    has_l0r0 = ('left' in names and 'right' in names and re.search(r'(?<![-\w])left\s*:\s*0\s*(?:;|$)', body) and re.search(r'(?<![-\w])right\s*:\s*0\s*(?:;|$)', body))
    out = []
    n = 0
    for d in decls:
        m = re.match(r'(\s*)([-\w]+)(\s*:\s*)(.*?)(\s*)$', d, re.S)
        if not m or not d.strip():
            out.append(d); continue
        ws, p, col, v, tail = m.groups()
        imp = ''
        mi = re.search(r'\s*!important\s*$', v)
        if mi: imp = mi.group(0); v = v[:mi.start()]
        pl = p.lower()
        new = None
        if SKIP_SEL_ALL.search(sel) and pl != 'text-align':
            out.append(d); continue
        if pl in MAP:
            new = ws + MAP[pl] + col + v + imp + tail
        elif pl in POS:
            if centered or has_l0r0 or SKIP_SEL_POS.search(sel) or 'safe-area' in v:
                new = None
            else:
                new = ws + POS[pl] + col + v + imp + tail
        elif pl == 'text-align' and v.strip() in ('left', 'right') and not SKIP_SEL_ALL.search(sel):
            new = ws + p + col + ('start' if v.strip() == 'left' else 'end') + imp + tail
        elif pl in ('margin', 'padding') and 'safe-area' not in v:
            a = vals(v)
            if len(a) == 4 and a[1] != a[3]:
                T, R, B, L = a
                new = f"{ws}{pl}-block{col}{T} {B}{imp};{pl}-inline{col}{L} {R}{imp}{tail}"
        elif pl == 'border-radius' and '/' not in v:
            a = vals(v)
            if len(a) == 2: a = [a[0], a[1], a[0], a[1]]
            elif len(a) == 3: a = [a[0], a[1], a[2], a[1]]
            if len(a) == 4 and (a[0] != a[1] or a[3] != a[2]):
                TL, TR, BR, BL = a
                new = (f"{ws}border-start-start-radius{col}{TL}{imp};border-start-end-radius{col}{TR}{imp};"
                       f"border-end-end-radius{col}{BR}{imp};border-end-start-radius{col}{BL}{imp}{tail}")
        if new is not None and new != d: n += 1; out.append(new)
        else: out.append(d)
    return ';'.join(out), n

def convert(css):
    total = 0
    res = []
    i = 0
    stack_sel = ''
    pos = 0
    out = []
    # parcurgem: găsim blocuri cele mai interioare { ... } fără acolade în interior
    pattern = re.compile(r'\{([^{}]*)\}')
    last = 0
    for m in pattern.finditer(css):
        pre = css[last:m.start()]
        # selectorul = după ultimul '{' sau '}' sau ';' (la nivel de at-rule fără corp) din pre
        cut = max(pre.rfind('{'), pre.rfind('}'), pre.rfind(';'))
        sel = pre[cut + 1:]
        sel = re.sub(r'/\*.*?\*/', '', sel, flags=re.S).strip()
        out.append(pre)
        body = m.group(1)
        if sel.startswith('@') and not sel.startswith('@media') and not sel.startswith('@supports'):
            out.append('{' + body + '}')  # @font-face, @keyframes interior (from/to rămân intacte)
        else:
            nb, k = conv_body(sel, body)
            total += k
            out.append('{' + nb + '}')
        last = m.end()
    out.append(css[last:])
    return ''.join(out), total

if __name__ == '__main__':
    for f in sys.argv[1:]:
        s = open(f, encoding='utf8').read()
        r, n = convert(s)
        open(f, 'w', encoding='utf8').write(r)
        print(f, 'declarații convertite:', n)
