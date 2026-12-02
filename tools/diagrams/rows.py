import re
"""Shared row builder: every box is 212x44 with 12px gaps; idle grey, hover lights it up and pops a bubble."""
from html import escape
from xml.sax.saxutils import escape as xesc

CW, CH, GAP = 182, 32, 6
PITCH = CH + GAP
IDLE, IDLE_D = "#c9c4ba", "#57534d"
ACC, ACC_D = "#b4532a", "#e08a5c"
BUBBLE = "#2f7bf6"

def centers(n, mid):
    top = mid - (n - 1) * PITCH / 2
    return [round(top + i * PITCH) for i in range(n)]

def css(k):
    d = f".{k}"
    return f"""
{d} .d-row{{cursor:default;outline:none}}
{d} .d-link{{cursor:pointer}}{d} .d-link .d-txt{{transition:fill .15s}}{d} .d-link:hover .d-txt,{d} text .d-link:hover{{fill:#2563d9}}{d} .d-link:hover .vid,{d} .d-link:hover .d-ink{{stroke:#2563d9}}@media (prefers-color-scheme:dark){{{d} .d-link:hover .d-txt,{d} text .d-link:hover{{fill:#6ea2ff}}{d} .d-link:hover .vid,{d} .d-link:hover .d-ink{{stroke:#6ea2ff}}}}
{d} .d-ind .d-acc{{fill:{IDLE}}}{d} .d-ind .d-accs,{d} .d-stream,{d} .d-head{{stroke:{IDLE}}}
{d} .d-ind *,{d} .d-stream{{animation-name:none}}{d} .d-ind .d-ripple{{opacity:0}}{d} .d-row:hover .d-ind .d-ripple,{d} .d-row:focus .d-ind .d-ripple{{opacity:1}}
{d} .d-row:hover .d-ind .d-acc,{d} .d-row:focus .d-ind .d-acc{{fill:{ACC}}}
{d} .d-row:hover .d-ind .d-accs,{d} .d-row:focus .d-ind .d-accs,{d} .d-row:hover .d-stream,{d} .d-row:focus .d-stream,{d}:has(.d-row:hover) .d-head,{d}:has(.d-row:focus) .d-head{{stroke:{ACC}}}
{d} .d-row:hover .d-led,{d} .d-row:focus .d-led{{animation-name:d-led}}
{d} .d-row:hover .d-w1,{d} .d-row:hover .d-w2,{d} .d-row:focus .d-w1,{d} .d-row:focus .d-w2{{animation-name:d-wave}}
{d} .d-row:hover .d-ripple,{d} .d-row:focus .d-ripple{{animation-name:d-ripple}}
{d} .d-row:hover .d-type,{d} .d-row:focus .d-type{{animation-name:d-type}}
{d} .d-row:hover .d-stream,{d} .d-row:focus .d-stream{{animation-name:d-flow}}
{d} .d-row:hover .d-card,{d} .d-row:focus .d-card{{stroke:{ACC}}}
{d} .d-bubbase{{fill:#f8f7f4}}{d} .d-bubshape{{fill:rgba(28,28,30,.62);stroke:rgba(255,255,255,.18);filter:drop-shadow(0 6px 14px rgba(0,0,0,.28))}}{d} .d-bub text{{fill:#f5f5f7}}
{d} .d-bub{{visibility:hidden;opacity:0;transform:translateY(6px) scale(.96);transform-box:fill-box;transform-origin:50% 100%;transition:opacity .15s,transform .2s cubic-bezier(.3,1.4,.5,1),visibility .15s;pointer-events:none}}
@media (prefers-color-scheme:dark){{{d} .d-bubbase{{fill:#191817}}{d} .d-bubshape{{fill:rgba(40,40,42,.55);stroke:rgba(255,255,255,.16);filter:drop-shadow(0 8px 18px rgba(0,0,0,.55))}}{d} .d-ind .d-acc{{fill:{IDLE_D}}}{d} .d-ind .d-accs,{d} .d-stream,{d} .d-head{{stroke:{IDLE_D}}}
{d} .d-row:hover .d-ind .d-acc,{d} .d-row:focus .d-ind .d-acc{{fill:{ACC_D}}}
{d} .d-row:hover .d-ind .d-accs,{d} .d-row:focus .d-ind .d-accs,{d} .d-row:hover .d-stream,{d} .d-row:focus .d-stream,{d}:has(.d-row:hover) .d-head,{d}:has(.d-row:focus) .d-head,{d} .d-row:hover .d-card,{d} .d-row:focus .d-card{{stroke:{ACC_D}}}}}
@media (prefers-reduced-motion:reduce){{{d} .d-bub{{transition:none}}}}
"""

def bubble_css(k, n):
    d = f".{k}"
    on = ",".join(f"{d}:has(.r{i}:hover) .b{i},{d}:has(.r{i}:focus) .b{i}" for i in range(n))
    typing = ",".join(f"{d}:has(.r{i}:hover) .b{i} .ch,{d}:has(.r{i}:focus) .b{i} .ch" for i in range(n))
    return (f"{on}{{visibility:visible;opacity:1;transform:none}}\n"
            f"{d} .d-bub .ch{{opacity:0}}\n"
            f"{typing}{{animation:d-ch .01s linear forwards}}\n"
            f"@keyframes d-ch{{to{{opacity:1}}}}\n"
            f"@media (prefers-reduced-motion:reduce){{{d} .d-bub .ch{{opacity:1}}}}\n")

def wrap(text, width=36):
    words, lines, cur = text.split(" "), [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    lines.append(cur)
    return lines

PADX, PADY, LINE, TAIL, GAP_TIP = 12, 8, 17, 6, 3

def bubble_path(x, y, w, h, cx, r=9, tw=6):
    return (f"M{x+r:.1f} {y:.1f}H{x+w-r:.1f}A{r} {r} 0 0 1 {x+w:.1f} {y+r:.1f}V{y+h-r:.1f}"
            f"A{r} {r} 0 0 1 {x+w-r:.1f} {y+h:.1f}H{cx+tw:.1f}L{cx:.1f} {y+h+TAIL:.1f}L{cx-tw:.1f} {y+h:.1f}"
            f"H{x+r:.1f}A{r} {r} 0 0 1 {x:.1f} {y+h-r:.1f}V{y+r:.1f}A{r} {r} 0 0 1 {x+r:.1f} {y:.1f}Z")

def bubble(k, i, cx, top, text):
    """Comic speech bubble whose tail points at (cx, top). One path, so no seams; the page refits it to the real text width."""
    lines = wrap(text)
    tip = top - GAP_TIP
    h = len(lines) * LINE + 2 * PADY - 4
    y = tip - TAIL - h
    w = max(len(l) for l in lines) * 6.9 + 2 * PADX
    first = y + PADY + 12
    pos, spans = 0, []
    for j, l in enumerate(lines):
        chars = "".join(f'<tspan class="ch" style="animation-delay:{0.05 + (pos + n) * 0.016:.3f}s">{xesc(ch)}</tspan>' for n, ch in enumerate(l))
        pos += len(l) + 1
        spans.append(f'<tspan x="{cx:.1f}" dy="{0 if j == 0 else LINE}">{chars}</tspan>')
    d = bubble_path(cx - w/2, y, w, h, cx)
    return (f'<g class="d-bub b{i}" data-cx="{cx:.1f}" data-tip="{tip:.1f}">'
            f'<clipPath id="{k}-clip{i}"><path class="d-bubclip" d="{d}"/></clipPath>'
            f'<g clip-path="url(#{k}-clip{i})"><rect class="d-bubbase" x="-100" y="-200" width="1100" height="700"/><use href="#{k}-scene" filter="url(#{k}-blur)"/></g>'
            f'<path class="d-bubshape" d="{d}" stroke-width="1" stroke-linejoin="round"/>'
            f'<text x="{cx:.1f}" y="{first:.1f}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt" xml:space="preserve">{"".join(spans)}</text></g>')

def blur_def(k):
    return f'<defs><filter id="{k}-blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="5"/></filter></defs>'

def wrap_scene(svg, k, bubbles_start):
    """Everything drawn before the bubbles goes in one group the bubbles can blur behind them."""
    a = svg.index("</style>") + len("</style>")
    return svg[:a] + f'\n<g id="{k}-scene">' + svg[a:bubbles_start] + "</g>\n" + svg[bubbles_start:]

def row(i, x, c, name, icon, indicator, stream=""):
    R = x + CW
    return (f'<g class="d-row r{i}" aria-label="{escape(name)}">'
            f'<rect x="{x}" y="{c-CH//2}" width="{CW}" height="{CH}" rx="9" class="d-card" stroke-width="1"/>'
            f'<g transform="translate({x+8} {c-10}) scale(.68)" fill="none" class="d-ink" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">{icon}</g>'
            f'<text x="{x+38}" y="{c+4.5}" font-size="13" font-weight="600" class="d-txt">{name}</text>'
            f'<g class="d-ind" transform="translate({R} {c}) scale(.7) translate({-R} {-c})">{indicator}</g>{stream}</g>')

def stream(x0, c, tx, ty):
    h = (tx - x0) * .5
    return f'<path class="d-stream" d="M{x0} {c} C{x0+h:.1f} {c} {tx-h:.1f} {ty} {tx} {ty}" fill="none" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 7" style="animation:d-flow 1s linear infinite"/>'

def head(tx, ty):
    return f'<path class="d-head" d="M{tx-7} {ty-6} {tx+1} {ty} {tx-7} {ty+6}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'

# indicators, right-aligned to the card edge R
def ind_wave(R, c, delay=0):
    return (f'<circle cx="{R-30}" cy="{c}" r="3.5" class="d-acc"/><g fill="none" class="d-accs" stroke-width="2" stroke-linecap="round">'
            f'<path class="d-w1" style="animation-delay:{delay}s" d="M{R-23} {c-6}a8 8 0 0 1 0 12"/><path class="d-w2" style="animation-delay:{delay+.3}s" d="M{R-17} {c-11}a14 14 0 0 1 0 22"/></g>')
def ind_keys(R, c):
    return "".join(f'<rect class="d-led d-acc" style="animation-delay:{k*0.25}s;animation-duration:.9s" x="{R-36+k*10}" y="{c-4}" width="8" height="8" rx="1.5"/>' for k in range(3))
def ind_ripple(R, c):
    return f'<circle cx="{R-20}" cy="{c}" r="3.5" class="d-acc"/><circle class="d-ripple d-accs" cx="{R-20}" cy="{c}" r="9" fill="none" stroke-width="1.8"/>'
def ind_windows(R, c):
    return (f'<rect class="d-led d-acc" x="{R-34}" y="{c-7}" width="12" height="10" rx="2" style="animation-duration:1.6s"/>'
            f'<rect class="d-led d-acc" x="{R-20}" y="{c-3}" width="12" height="10" rx="2" style="animation-duration:1.6s;animation-delay:.8s"/>')
def ind_type(R, c):
    return (f'<g fill="none" class="d-accs" stroke-width="2" stroke-linecap="round"><path d="M{R-32} {c-4}h24" opacity=".45"/>'
            f'<path class="d-type" d="M{R-32} {c+3}h24"/></g>')

def patch_svg(svg, k, n):
    svg = re.sub(r'<title>[^<]*</title>\n?', '', svg)
    svg = svg.replace(f'<svg class="{k}" ', f'<svg class="{k}" style="overflow:visible" ', 1) if 'style="overflow:visible"' not in svg[:300] else svg
    i = svg.index("</style>")
    return svg[:i] + css(k) + bubble_css(k, n) + svg[i:]

def strip_focus(svg):
    """Rows are hover-only: drop every selector that keys off :focus."""
    def fix(m):
        sels = [s for s in m.group(1).split(",") if ":focus" not in s]
        return ",".join(sels) + "{" if sels else "__drop__{"
    svg = re.sub(r"([^{}]+)\{", lambda m: fix(m) if ":focus" in m.group(1) else m.group(0), svg)
    return re.sub(r"__drop__\{[^{}]*\}", "", svg)

STYLE = {"title": ('font-weight="700"', "#f5f5f7", 6.6), "muted": ('', "rgba(245,245,247,.62)", 5.9),
         "body": ('font-weight="500"', "#f5f5f7", 6.1), "mono": ('font-family="ui-monospace, SFMono-Regular, Menlo, monospace"', "#e9e6e0", 6.75),
         "del": ('font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-decoration="line-through"', "#ff8a80", 6.75),
         "add": ('font-family="ui-monospace, SFMono-Regular, Menlo, monospace"', "#7ee2a0", 6.75),
         "bad": ('font-family="ui-monospace, SFMono-Regular, Menlo, monospace"', "#ff8a80", 6.75),
         "good": ('font-family="ui-monospace, SFMono-Regular, Menlo, monospace"', "#7ee2a0", 6.75),
         "acc": ('font-weight="700"', "#f2a275", 6.4)}

def card(k, i, cx, top, lines, max_x=866):
    """A mini glass card (same glass as the bubbles) with left-aligned, styled lines. Each line: [(text, style), ...]."""
    pad, lh = 12, 16.5
    right = lambda line: line[-1][1] in ("good", "bad") and len(line) > 1   # last segment is a right-aligned status
    body = [line[:-1] if right(line) else line for line in lines]
    status_w = max([len(line[-1][0]) * STYLE[line[-1][1]][2] for line in lines if right(line)] or [0])
    w = max(sum(len(s) * STYLE[st][2] for s, st in line) for line in body) + (status_w + 18 if status_w else 0) + 2 * pad
    h = len(lines) * lh + 2 * pad - 6
    x = min(cx - w / 2, max_x - w)
    tip = top - GAP_TIP
    y = tip - TAIL - h
    rows = []
    for n, line in enumerate(lines):
        yy = y + pad + 9 + n * lh
        segs = "".join(f'<tspan {STYLE[st][0]} fill="{STYLE[st][1]}">{xesc(s)}</tspan>' for s, st in (line[:-1] if right(line) else line))
        rows.append(f'<text x="{x + pad:.1f}" y="{yy:.1f}" font-size="11" xml:space="preserve">{segs}</text>')
        if right(line):
            s, st = line[-1]
            rows.append(f'<text x="{x + w - pad:.1f}" y="{yy:.1f}" text-anchor="end" font-size="11" {STYLE[st][0]} fill="{STYLE[st][1]}">{xesc(s)}</text>')
    d = bubble_path(x, y, w, h, cx)
    return (f'<g class="d-bub b{i}" data-nofit="1">'
            f'<clipPath id="{k}-clip{i}"><path d="{d}"/></clipPath>'
            f'<g clip-path="url(#{k}-clip{i})"><rect class="d-bubbase" x="-100" y="-200" width="1100" height="700"/><use href="#{k}-scene" filter="url(#{k}-blur)"/></g>'
            f'<path class="d-bubshape" d="{d}" stroke-width="1" stroke-linejoin="round"/>' + "".join(rows) + '</g>')
