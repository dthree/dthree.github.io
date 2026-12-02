import re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from rows import *
root = Path(__file__).resolve().parents[2]
here = Path(__file__).parent
s1, s2 = (here / "step1-base.svg").read_text(), (here / "step2-base.svg").read_text()
FONT = "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif"

def base(k):
    style = s2[s2.index("<style>"):s2.index("</style>") + 8].replace(".d2 ", f".{k} ")
    defs = s2[s2.index("<defs>"):s2.index("</defs>") + 7].replace('id="d2-', f'id="{k}-').replace('url(#d2-', f'url(#{k}-')
    return style, defs

mac = s1[s1.index("<!-- Mac Studio -->"):s1.index("</svg>")]

def finish(k, body, extra_css, bubbles, path, vb="0 0 870 300"):
    style, defs = base(k)
    style = style.replace("</style>", css(k) + (bubble_css(k, len(bubbles)) if bubbles else "") + extra_css + "</style>")
    svg = f'<svg class="{k}" style="overflow:visible" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" font-family="{FONT}">\n{style}\n{defs}\n{body}\n</svg>\n'
    svg = wrap_scene(svg, k, svg.rindex("</svg>"))
    if bubbles:
        svg = svg.replace("</svg>", blur_def(k) + "\n".join(bubbles) + "\n</svg>")
    (root / "src/img" / path).write_text(strip_focus(svg))

def ind_meter(R, c, d=0):
    hs = [5, 9, 13, 8]
    return "".join(f'<rect class="d-led d-acc" style="animation-duration:.7s;animation-delay:{d + n * .12:.2f}s" x="{R-38+n*7}" y="{c-hs[n]/2:.1f}" width="4" height="{hs[n]}" rx="1.5"/>' for n in range(4))

MIC = '<rect x="11" y="1" width="10" height="16" rx="5"/><path d="M6 12a10 10 0 0 0 20 0M16 22v4M11 26h10"/>'
KITCHEN = '<rect x="4" y="11" width="24" height="14" rx="3"/><path d="M1 11h30M0 15h4M28 15h4M11 7c2-2 0-4 0-6M17 7c2-2 0-4 0-6M23 7c2-2 0-4 0-6"/>'
COUCH = '<path d="M5 13V9a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v4"/><rect x="1" y="13" width="30" height="9" rx="3"/><path d="M5 22v4M27 22v4"/>'
BED = '<path d="M2 4v22M32 22v4"/><rect x="2" y="15" width="30" height="7" rx="1.5"/><rect x="6" y="9.5" width="9" height="5.5" rx="2"/>'
DESK = '<rect x="3" y="3" width="26" height="16" rx="2"/><path d="M12 25h8M16 19v6"/>'
PIN = '<path d="M16 26c-6-7-9-11-9-15a9 9 0 0 1 18 0c0 4-3 8-9 15z"/><circle cx="16" cy="11" r="3"/>'
KEYS = '<rect x="1" y="6" width="30" height="18" rx="3"/><path d="M6 11h1M11 11h1M16 11h1M21 11h1M26 11h1M6 15h1M11 15h1M16 15h1M21 15h1M26 15h1M10 19.5h12"/>'

# ---------------- Step 4: triangulate location ----------------
k = "d4"; CX = 330; R = CX + CW
C = centers(6, 150)
rows4 = [("Kitchen dB", KITCHEN, ind_meter(R, C[0])), ("Living room dB", COUCH, ind_meter(R, C[1], .2)),
         ("Bedroom dB", BED, ind_meter(R, C[2], .4)), ("Office dB", DESK, ind_meter(R, C[3], .1)),
         ("Phone GPS", PIN, ind_ripple(R, C[4])), ("Computer activity", KEYS, ind_ripple(R, C[5]))]
jokes4 = ["71 dB. Either the blender or me singing.",
          "Dead silent. Suspiciously silent.",
          "Snoring at 58 dB. Allegedly not me.",
          "Typing at 45 dB. Sighing at 52.",
          "Starbucks. Third time today. They wrote \u201cDeesee\u201d on the cup.",
          "Mouse moved 2 min ago. Probably me. Probably."]
PX, PY, PW, PH = 596, 64, 176, 172
SX, SY, SW, SH = 798, 104, 68, 92
MX, MY = PX + PW / 2, PY + PH / 2
rooms = [(PX, PY), (MX, PY), (PX, MY), (MX, MY)]
spots = [(PX + 44, PY + 58), (MX + 17, MY - 26), (PX + 44, MY + 58), (MX + 44, MY + 58), (SX + 46, SY + 42), (MX + 44, MY + 58)]
body = [f'<g transform="translate(-655 8)">{mac}</g>',
        '<g fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round">']
body += [f'<path d="M182 150 C252 150 266 {c} 322 {c}" marker-end="url(#{k}-a)"/>' for c in C]
body.append("</g>")
body += [row(i, CX, c, n, ic, ind, stream(R + 6, c, PX - 10, 150)) for i, (c, (n, ic, ind)) in enumerate(zip(C, rows4))]
body.append(head(PX - 10, 150))
# floor plan
body.append(f'<rect x="{PX}" y="{PY}" width="{PW}" height="{PH}" rx="6" class="d-cardfill"/>')
body += [f'<rect class="rm rm{i}" x="{x+2}" y="{y+2}" width="{PW/2-4}" height="{PH/2-4}" rx="4"/>' for i, (x, y) in enumerate(rooms)]
g = "d-ink"
body.append(f'<g fill="none" class="{g}" stroke-width="2.4" stroke-linecap="round">'
            f'<rect x="{PX}" y="{PY}" width="{PW}" height="{PH}" rx="6"/>'
            f'<path d="M{MX} {PY}V{PY+30}M{MX} {PY+52}V{MY+28}M{MX} {MY+50}V{PY+PH}"/>'
            f'<path d="M{PX} {MY}H{PX+24}M{PX+48} {MY}H{MX+26}M{MX+50} {MY}H{PX+PW}"/></g>')
body.append(f'<g font-size="10.5" font-weight="600" class="d-muted">'
            f'<text x="{PX+8}" y="{PY+16}">Kitchen</text><text x="{MX+8}" y="{PY+16}">Living room</text>'
            f'<text x="{PX+8}" y="{MY+16}">Bedroom</text><text x="{MX+8}" y="{MY+16}">Office</text></g>')
body.append(f'<g fill="none" class="d-line" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".8">'
            f'<path d="M{PX+6} {MY-24}H{PX+60}V{MY-6}"/><circle cx="{PX+20}" cy="{MY-15}" r="4"/><circle cx="{PX+36}" cy="{MY-15}" r="4"/>'
            f'<rect x="{MX+5}" y="{MY-30}" width="52" height="18" rx="5"/><path d="M{MX+5} {MY-22}h52"/>'
            f'<rect x="{PX+12}" y="{PY+PH-48}" width="40" height="42" rx="3"/><rect x="{PX+17}" y="{PY+PH-44}" width="13" height="8" rx="2"/><rect x="{PX+33}" y="{PY+PH-44}" width="13" height="8" rx="2"/>'
            f'<path d="M{MX+40} {PY+PH-10}H{PX+PW-8}"/><rect x="{MX+50} " y="{PY+PH-30}" width="22" height="14" rx="2"/><circle cx="{MX+61}" cy="{PY+PH-4}" r="0"/></g>')
# the coffee shop down the street, drawn as a floor plan like the house
r = 6
body.append(f'<rect x="{SX}" y="{SY}" width="{SW}" height="{SH}" rx="{r}" class="d-cardfill"/>')
body.append(f'<path d="M{SX} {SY+56}V{SY+r}a{r} {r} 0 0 1 {r} -{r}H{SX+SW-r}a{r} {r} 0 0 1 {r} {r}V{SY+SH-r}a{r} {r} 0 0 1 -{r} {r}H{SX+r}a{r} {r} 0 0 1 -{r} -{r}V{SY+76}" fill="none" class="d-ink" stroke-width="2.4" stroke-linecap="round"/>')
body.append(f'<g fill="none" class="d-line" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".8">'
            f'<path d="M{SX+8} {SY+18}H{SX+SW-8}V{SY+8}"/>'
            f'<rect x="{SX+12}" y="{SY+9}" width="11" height="7" rx="1.5"/><circle cx="{SX+32}" cy="{SY+12.5}" r="2.2"/><circle cx="{SX+40}" cy="{SY+12.5}" r="2.2"/>'
            f'<circle cx="{SX+18}" cy="{SY+46}" r="6"/><circle cx="{SX+18}" cy="{SY+36}" r="2.4"/><circle cx="{SX+18}" cy="{SY+56}" r="2.4"/>'
            f'<circle cx="{SX+48}" cy="{SY+74}" r="6"/><circle cx="{SX+38}" cy="{SY+74}" r="2.4"/><circle cx="{SX+58}" cy="{SY+74}" r="2.4"/></g>')
body.append(f'<text x="{SX+SW/2}" y="{SY+SH+18}" text-anchor="middle" font-size="10.5" font-weight="600" class="d-muted">Starbucks</text>')
# a tag per room, shown once the dot gets there
hover_tags = ["Feeding cat", "Petting cat", "Dreaming of cats", "Posting cats", "Talking about cats", "Typing cat ~/.ssh/id_rsa"]
for i, ((sx, sy), label) in enumerate(zip(spots, hover_tags)):
    w = len(label) * 5.5 + 18
    left = i in (3, 4, 5)                      # office and Starbucks sit near the right edge
    x = sx - 13 - w if left else sx + 13
    body.append(f'<g class="dc-h dc-h{i}"><rect x="{x:.0f}" y="{sy-11}" width="{w:.0f}" height="22" rx="7" class="dc-tag-bg" stroke-width="1"/>'
                f'<text x="{x + w/2:.0f}" y="{sy+3.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#f5f5f7">'
                + (f'Typing <tspan font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="500">{label[7:]}</tspan>' if label.startswith("Typing ") else label)
                + '</text></g>')
body.append('<g class="dc"><circle class="dc-ring" r="10" fill="none" stroke-width="2"/><circle r="8" class="d-acc"/><text y="3" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">DC</text></g>')
body.append(f'<text x="{MX}" y="{PY+PH+26}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">Where’s DC?</text>')
tx, ty = spots[1][0] + 52, spots[1][1] - 15
body.append(f'<g class="dc-tag"><rect x="{tx-38}" y="{ty}" width="76" height="30" rx="8" class="dc-tag-bg" stroke-width="1"/>'
            f'<text x="{tx}" y="{ty+12.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#f5f5f7">On phone,</text>'
            f'<text x="{tx}" y="{ty+24}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#f5f5f7">looking at cats</text></g>')
moves = "".join(f".{k}:has(.r{i}:hover) .dc,.{k}:has(.r{i}:focus) .dc{{transform:translate({x}px,{y}px)}}" for i, (x, y) in enumerate(spots))
lights = "".join(f".{k}:has(.r{i}:hover) .rm{min(i, 3) if i != 4 else 9},.{k}:has(.r{i}:focus) .rm{min(i, 3) if i != 4 else 9}{{fill-opacity:.14}}" for i in range(6)) + f".{k}:has(.r5:hover) .rm3,.{k}:has(.r5:focus) .rm3{{fill-opacity:.14}}"
extra = (f".{k} .rm{{fill:#b4532a;fill-opacity:0;transition:fill-opacity .3s}}"
         f".{k} .dc{{transform:translate({spots[1][0]}px,{spots[1][1]}px);transition:transform .6s cubic-bezier(.5,0,.2,1)}}"
         f".{k} .dc-tag{{transition:opacity .25s}}.{k}:has(.d-row:hover) .dc-tag{{opacity:0}}"
         f".{k} .dc-h{{opacity:0;transition:opacity .2s}}" + "".join(f".{k}:has(.r{i}:hover) .dc-h{i}{{opacity:1;transition-delay:.45s}}" for i in range(6)) + ""
         f".{k} .dc-tag-bg{{fill:rgba(28,28,30,.9);stroke:rgba(255,255,255,.14)}}"
         f".{k} .dc-ring{{stroke:#b4532a;transform-box:fill-box;transform-origin:center;animation:d-ripple 1.8s infinite ease-out}}"
         f"@media (prefers-color-scheme:dark){{.{k} .rm{{fill:#e08a5c}}.{k} .dc-ring{{stroke:#e08a5c}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k} .dc{{transition:none}}.{k} .dc-ring{{animation:none}}}}" + moves + lights)
finish(k, "\n".join(body), extra, [], "step4-location.svg")

# ---------------- Step 5: learn voices, tag speakers ----------------
k = "d5"; CX = 20; R = CX + CW
C = centers(4, 150)
rows5 = [("Kitchen", KITCHEN), ("Living room", COUCH), ("Bedroom", BED), ("Office", DESK)]
jokes5 = ["3 voices. 2 humans, 1 hungry cat.",
          "New speaker identified: Dora the Explorer.",
          "Speaker 1: \u201cAre you asleep?\u201d Speaker 2: \u201cYes.\u201d",
          "Speaker: DC. Talking to himself. Again."]
NX, NY = 334, 150
body = [row(i, CX, c, n, ic, ind_wave(R, c, i * .3), stream(R + 6, c, NX - 34, NY)) for i, (c, (n, ic)) in enumerate(zip(C, rows5))]
body.append(head(NX - 34, NY))
body.append(f'<circle class="vid" cx="{NX}" cy="{NY}" r="26" stroke-width="1.5"/>')
body.append(f'<g transform="translate({NX-16} {NY-16})" fill="none" class="d-ink" stroke-width="2" stroke-linecap="round">'
            '<path d="M16 3a13 13 0 0 1 13 13M3 16A13 13 0 0 1 16 3M8 26a13 13 0 0 1-5-10M16 8a8 8 0 0 1 8 8v3M8 16a8 8 0 0 1 4-7M16 13a3 3 0 0 1 3 3c0 5-2 9-5 12M13 16c0 4-1 7-3 9M24 23c-1 2-2 4-4 6"/></g>')
body.append(f'<text x="{NX}" y="{NY+46}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">pyannote community-1</text>'
            f'<text x="{NX}" y="{NY+62}" text-anchor="middle" font-size="12" font-weight="500" class="d-muted">on Mac Studio</text>')
body.append(f'<path d="M{NX+36} {NY}H{NX+74}" fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>')
TX, TW = NX + 84, 432
lines = [("DC", "me", "“I’m going to start going to the gym.”"),
         ("Unknown #4", "tv", "“Sign here, please.”"),
         ("TV", "tv", "“Are you still watching?”"),
         ("DC", "me", "“…yes.”")]
for c, (who, kind, said) in zip(C, lines):
    pw = len(who) * 6.4 + 18
    body.append(f'<rect x="{TX}" y="{c-CH//2}" width="{TW}" height="{CH}" rx="9" class="d-card" stroke-width="1"/>'
                f'<rect x="{TX+7}" y="{c-10}" width="{pw:.0f}" height="20" rx="10" class="sp-{kind}"/>'
                f'<text x="{TX+7+pw/2:.0f}" y="{c+4}" text-anchor="middle" font-size="11" font-weight="700" class="sp-{kind}-t">{xesc(who)}</text>'
                f'<text x="{TX+pw+18:.0f}" y="{c+4.5}" font-size="13" font-weight="500" class="d-txt{" sp-strike" if kind == "tv" else ""}">{xesc(said)}</text>'
                + (f'<text x="{TX+TW-12}" y="{c+4}" text-anchor="end" font-size="11" font-weight="600" class="d-muted">dropped</text>' if kind == "tv" else ""))
# Jarvis asks about the unknown voice: an iPhone-style notification that drops in on a loop
JX, JY, JW, JH = 516, -10, 334, 72
body.append(f'<g class="jv">'
            f'<rect x="{JX}" y="{JY}" width="{JW}" height="{JH}" rx="16" class="jv-glass" stroke-width="1"/>'
            f'<rect x="{JX+12}" y="{JY+20}" width="32" height="32" rx="8" class="d-acc"/>'
            f'<g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M{JX+21} {JY+33}v6M{JX+25} {JY+30}v12M{JX+29} {JY+27}v18M{JX+33} {JY+31}v10M{JX+37} {JY+34}v4"/></g>'
            f'<text x="{JX+54}" y="{JY+23}" font-size="10.5" font-weight="700" letter-spacing=".04em" class="jv-t2">JARVIS</text>'
            f'<text x="{JX+JW-12}" y="{JY+23}" text-anchor="end" font-size="10.5" class="jv-t2">now</text>'
            f'<text x="{JX+54}" y="{JY+41}" font-size="12.5" font-weight="600" class="jv-t1">Who was on that 37-minute call</text>'
            f'<text x="{JX+54}" y="{JY+58}" font-size="12.5" font-weight="600" class="jv-t1">about Magic: The Gathering?</text></g>')
extra = (f".{k} .jv-glass{{fill:rgba(28,28,30,.88);stroke:rgba(255,255,255,.14);filter:drop-shadow(0 8px 18px rgba(0,0,0,.25))}}"
         f".{k} .jv-t1{{fill:#f5f5f7}}.{k} .jv-t2{{fill:rgba(245,245,247,.6)}}"
         f".{k} .jv{{animation:jv-drop 7s infinite}}"
         f"@keyframes jv-drop{{0%,8%{{transform:translateY(-140px);animation-timing-function:cubic-bezier(.2,.9,.25,1)}}16%{{transform:translateY(3px)}}20%,80%{{transform:none;animation-timing-function:cubic-bezier(.5,0,.75,.2)}}88%,100%{{transform:translateY(-140px)}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k} .jv{{animation:none}}}}"
         f"@media (prefers-color-scheme:dark){{.{k} .jv-glass{{fill:rgba(44,44,46,.9)}}}}")
extra += (f".{k} .d-link{{cursor:pointer}}.{k} .d-link .d-txt{{transition:fill .15s}}.{k} .d-link:hover .d-txt{{fill:#2563d9}}"
          f"@media (prefers-color-scheme:dark){{.{k} .d-link:hover .d-txt{{fill:#6ea2ff}}}}")
extra += (f".{k} .vid{{fill:#f4f1ea;stroke:#c9c4ba;transition:stroke .2s}}.{k}:has(.d-row:hover) .vid,.{k}:has(.d-row:focus) .vid{{stroke:#b4532a}}"
         f".{k} .sp-me{{fill:#b4532a}}.{k} .sp-me-t{{fill:#fff}}.{k} .sp-unk{{fill:#e6e2da}}.{k} .sp-unk-t{{fill:#4a4744}}"
         f".{k} .sp-tv{{fill:none;stroke:#c9c4ba;stroke-dasharray:3 3}}.{k} .sp-tv-t{{fill:#96918a}}.{k} .sp-strike{{opacity:.5;text-decoration:line-through}}"
         f"@media (prefers-color-scheme:dark){{.{k} .vid{{fill:#1f1d1b;stroke:#3a3733}}.{k}:has(.d-row:hover) .vid,.{k}:has(.d-row:focus) .vid{{stroke:#e08a5c}}"
         f".{k} .sp-me{{fill:#e08a5c}}.{k} .sp-me-t{{fill:#161514}}.{k} .sp-unk{{fill:#3a3733}}.{k} .sp-unk-t{{fill:#d9d5cc}}.{k} .sp-tv{{stroke:#57534d}}.{k} .sp-tv-t{{fill:#96918a}}}}")
bubbles = [bubble(k, i, CX + CW / 2, c - CH // 2, j) for i, (c, j) in enumerate(zip(C, jokes5))]
finish(k, "\n".join(body), extra, bubbles, "step5-voices.svg", vb="0 -16 870 248")


# ---------------- Step 6: one timeline ----------------
k = "d6"; CX = 10; R = CX + CW
C = centers(6, 160)
SPEECH = '<path d="M4 5h24a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H12l-6 5v-5H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M9 11h14M9 15h9"/>'
DEVICE = '<rect x="2" y="4" width="20" height="14" rx="2"/><rect x="21" y="10" width="9" height="16" rx="2"/><path d="M8 22h8"/>'
PHONE = '<rect x="9" y="1" width="14" height="26" rx="3"/><path d="M14 23h4"/>'
HEART = '<path d="M16 25S5 18.5 5 11a6 6 0 0 1 11-3.3A6 6 0 0 1 27 11c0 7.5-11 14-11 14z"/>'
rows6 = [("Speech", SPEECH, ind_wave(R, C[0])), ("Location", PIN, ind_ripple(R, C[1])),
         ("Active device", DEVICE, ind_windows(R, C[2])), ("Computer activity", KEYS, ind_keys(R, C[3])),
         ("Phone activity", PHONE, ind_ripple(R, C[4])), ("Health & sleep".replace("&", "&amp;"), HEART, ind_ripple(R, C[5]))]
jokes6 = ["Said \u201cliterally\u201d 212 times. Literally.",
          "Couch to fridge: 14 round trips.",
          "Phone. Phone. Phone. Briefly the Mac.",
          "Typed a long reply. Deleted it. Sent \u201ck.\u201d",
          "Screen time up 40%. Weekly report: ignored.",
          "Strain 2.1. Felt like a 20."]
TLX, TLY, TLW, TLH = 358, 14, 330, 294
AX, AY = 294, 160
body = [row(i, CX, c, n, ic, ind, stream(R + 6, c, AX - 34, AY)) for i, (c, (n, ic, ind)) in enumerate(zip(C, rows6))]
body.append(head(AX - 34, AY))
# the summarizer between the raw streams and the timeline
body.append(f'<circle class="vid" cx="{AX}" cy="{AY}" r="26" stroke-width="1.5"/>')
body.append(f'<g transform="translate({AX} {AY})" class="d-acc"><path d="M0 -13C1.6 -4 4 -1.6 13 0C4 1.6 1.6 4 0 13C-1.6 4 -4 1.6 -13 0C-4 -1.6 -1.6 -4 0 -13Z"/><path d="M9 -11C9.5 -8.5 10.5 -7.5 13 -7C10.5 -6.5 9.5 -5.5 9 -3C8.5 -5.5 7.5 -6.5 5 -7C7.5 -7.5 8.5 -8.5 9 -11Z" opacity=".7"/></g>')
body.append(f'<text x="{AX}" y="{AY+46}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">Claude Haiku</text>'
            f'<text x="{AX}" y="{AY+62}" text-anchor="middle" font-size="12" font-weight="500" class="d-muted">Sonnet for calls</text>')
body.append(f'<path d="M{AX+34} {AY}H{TLX-10}" fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>')
body.append(f'<rect x="{TLX}" y="{TLY}" width="{TLW}" height="{TLH}" rx="14" class="d-card" stroke-width="1"/>')
entries = [("6:12 AM", "1h 20m", "blue", "Asleep", ["Hit snooze 4 times. Each one", "\u201cjust five more.\u201d"], "Bedroom \u00b7 iPhone"),
           ("7:32 AM", "41m", "blue", "Doomscrolling in bed", ["Read 40 headlines. Remembers none.", "Got out of bed: eventually."], "Bedroom \u00b7 iPhone"),
           ("8:15 AM", "6m", "blue", "Breakfast", ["A protein bar, eaten in the car,", "in the driveway."], "Kitchen \u2192 Car"),
           ("8:40 AM", "12m", "blue", "Driving", ["Rehearsed an argument I will", "never actually have."], "Car \u00b7 CarPlay"),
           ("9:00 AM", "1h 28m", "blue", "Inbox", ["Answered 3 emails. Starred 40", "for later. Later never came."], "Office \u00b7 Mac"),
           ("10:28 AM", "37m", "call", "Call about Magic: The Gathering", ["37 minutes appraising one card from 1999.", "Nobody was buying."], "Office \u00b7 Unknown #7"),
           ("11:05 AM", "2h 14m", "blue", "Deep work", ["Renamed one file. Reorganized the", "desktop. Felt incredible."], "Office \u00b7 Mac"),
           ("1:19 PM", "22m", "blue", "Lunch", ["Cereal again. Asked Jarvis if that", "counts as a meal."], "Kitchen"),
           ("1:45 PM", "48m", "call", "Team meeting", ["Said \u201cgreat point\u201d about a point", "I didn\u2019t hear."], "Office \u00b7 6 people"),
           ("3:10 PM", "25m", "blue", "Walk", ["Walked to the mailbox and back.", "Logged it as cardio."], "Outside \u00b7 iPhone"),
           ("5:30 PM", "1h 5m", "blue", "Dinner", ["Watched a cooking show.", "Ordered pizza."], "Living room"),
           ("8:02 PM", "2h 40m", "blue", "One more episode", ["It was five more episodes."], "Living room \u00b7 TV"),
           ("11:48 PM", "6h 24m", "blue", "Bed", ["Set an alarm for 6. Laughed."], "Bedroom \u00b7 iPhone")]
PITCH = 62
DAY = PITCH * len(entries)
# the list runs past both edges of the panel and fades out, like a scrolled view
body.append(f'<defs><clipPath id="{k}-tlclip"><rect x="{TLX}" y="{TLY}" width="{TLW}" height="{TLH}" rx="14"/></clipPath>'
            f'<linearGradient id="{k}-fadeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>'
            f'<mask id="{k}-fade" maskUnits="userSpaceOnUse" x="{TLX}" y="{TLY}" width="{TLW}" height="{TLH}"><rect x="{TLX}" y="{TLY}" width="{TLW}" height="{TLH}" fill="url(#{k}-fadeg)"/></mask></defs>')
body.append(f'<g clip-path="url(#{k}-tlclip)"><g mask="url(#{k}-fade)"><g class="tl-scroll">')
y = TLY - 14
for t_, dur, kind, title, lines, tags in entries * 2:
    body.append(f'<text x="{TLX+70}" y="{y+4}" text-anchor="end" font-size="11" font-weight="700" class="d-txt">{t_}</text>'
                f'<text x="{TLX+70}" y="{y+18}" text-anchor="end" font-size="10" class="d-muted">{dur}</text>'
                f'<rect x="{TLX+80}" y="{y-8}" width="3" height="56" rx="1.5" class="bar-{kind}"/>'
                f'<text x="{TLX+94}" y="{y+4}" font-size="12.5" font-weight="700" class="d-txt">{xesc(title)}</text>'
                + "".join(f'<text x="{TLX+94}" y="{y+19+n*13}" font-size="10.5" class="d-muted">{xesc(l)}</text>' for n, l in enumerate(lines))
                + f'<text x="{TLX+94}" y="{y+19+len(lines)*13}" font-size="9.5" font-weight="600" class="d-muted" opacity=".75">{xesc(tags)}</text>')
    y += PITCH
body.append('</g></g></g>')
# local database, pointing at the original files
DX, DY, DW, DH = 740, 112, 80, 86
rx_, ry_ = DW / 2, 10
body.append(f'<path d="M{TLX+TLW+6} 160 H{DX-10}" fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>')
body.append(f'<g class="d-ink" stroke-width="2.2" stroke-linejoin="round">'
            f'<path d="M{DX} {DY}V{DY+DH}A{rx_} {ry_} 0 0 0 {DX+DW} {DY+DH}V{DY}" class="d-cardfill"/>'
            f'<ellipse cx="{DX+rx_}" cy="{DY}" rx="{rx_}" ry="{ry_}" class="d-cardfill"/>'
            f'<path d="M{DX} {DY+28}A{rx_} {ry_} 0 0 0 {DX+DW} {DY+28}M{DX} {DY+56}A{rx_} {ry_} 0 0 0 {DX+DW} {DY+56}" fill="none" stroke-width="1.4" opacity=".55"/></g>')
body.append(f'<text x="{DX+rx_}" y="{DY+DH+30}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">SQLite</text>'
            f'<text x="{DX+rx_}" y="{DY+DH+46}" text-anchor="middle" font-size="12" font-weight="500" class="d-muted">on Mac Studio</text>')
extra = (f".{k} .tl-scroll{{animation:tl-scroll {len(entries) * 4}s linear infinite}}@keyframes tl-scroll{{to{{transform:translateY(-{DAY}px)}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k} .tl-scroll{{animation:none}}}}"
         f".{k} .vid{{fill:#f4f1ea;stroke:#c9c4ba;transition:stroke .2s}}.{k}:has(.d-row:hover) .vid{{stroke:#b4532a}}@media (prefers-color-scheme:dark){{.{k} .vid{{fill:#1f1d1b;stroke:#3a3733}}.{k}:has(.d-row:hover) .vid{{stroke:#e08a5c}}}}"
         f".{k} .bar-blue{{fill:#4f86f7}}.{k} .bar-call{{fill:#b4532a}}"
         f"@media (prefers-color-scheme:dark){{.{k} .bar-call{{fill:#e08a5c}}}}")
finish(k, "\n".join(body), extra, [], "step6-timeline.svg", vb="0 0 870 322")


# ---------------- Wire up a few more things: Mac Studio in the middle ----------------
import math as _m
k = "d7"
MC = (435, 140)
names7 = ["Coffee machine", "Spotify", "Whoop", "Hue lights", "Slack", "Messages", "Calendar", "Email"]
icons7 = ['<rect x="5" y="3" width="22" height="24" rx="2"/><path d="M5 9h22M11 17h10v5a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z"/>',
          '<path d="M12 22V6l14-3v16"/><circle cx="9" cy="22" r="3"/><circle cx="23" cy="19" r="3"/>',
          '<path d="M2 16h7l3-7 4 14 3-7h11"/>',
          '<path d="M16 3a8 8 0 0 0-5 14v4h10v-4A8 8 0 0 0 16 3zM12 25h8"/>',
          '<path d="M12 4 9 26M23 4l-3 22M5 11h23M4 19h23"/>',
          '<path d="M16 4C8.3 4 3 8.6 3 14c0 3 1.6 5.6 4.2 7.4L6 27l6-3.2c1.3.3 2.6.4 4 .4 7.7 0 13-4.6 13-10.2S23.7 4 16 4z"/>',
          '<rect x="3" y="5" width="26" height="22" rx="3"/><path d="M3 11h26M10 2v6M22 2v6M9 16h3M15 16h3M21 16h3M9 21h3M15 21h3"/>',
          '<rect x="3" y="6" width="26" height="20" rx="3"/><path d="M4 8l12 9 12-9"/>']
jokes7 = ["Brewed at 6:00. Drank at 9:40. Cold.",
          "Focus playlist. Skipped every song.",
          "Recovery 34%. Scheduled a run anyway.",
          "“Dim the lights.” Kitchen went pitch black.",
          "Status: “heads down.” Head was not down.",
          "Sent “lol” with a completely straight face.",
          "Double-booked with myself. Both of me declined.",
          "Inbox zero. Archived everything. Read nothing."]
pos = []
for n in range(8):
    a = _m.radians(-67.5 + n * 45)
    pos.append((MC[0] + 300 * _m.cos(a), MC[1] + 112 * _m.sin(a)))
# Whoop hover: the Mac puts on a sweatband and jogs
band = ('<g class="band" transform="translate(692 90) scale(.78)">'
        '<path d="M3 44H141V57H3Z" fill="#e5484d"/><path d="M141 44L166 21V34L141 57Z" fill="#c23a3f"/>'
        '<path d="M3 48.5H141L166 25.5M3 52.5H141L166 29.5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".9"/>'
        '<path d="M-2 46q-9-3-13 3M-2 52q-10 1-12 8" fill="none" stroke="#e5484d" stroke-width="4" stroke-linecap="round"/></g>')
sweat = [("sw-l", 366, 126, 0), ("sw-l", 366, 134, .35), ("sw-r", 503, 110, .15), ("sw-r", 503, 118, .5),
         ("sw-d", 392, 140, .1), ("sw-d", 428, 140, .45), ("sw-d", 466, 140, .25), ("sw-d", 486, 132, .6)]
drops = ''.join(f'<g class="drop {c}" style="animation-delay:{d}s"><path d="M{x} {y}c-2.6 3.6-4 6-4 8a4 4 0 0 0 8 0c0-2-1.4-4.4-4-8z" fill="#4aa8ff"/>'
                f'<circle cx="{x-1.3}" cy="{y+7.6}" r="1.1" fill="#fff" opacity=".8"/></g>' for c, x, y, d in sweat)
body = [f'<g transform="translate(-323 6)"><g class="jog">{mac}{band}</g></g>{drops}']
for i, ((cx, cy), name, icon) in enumerate(zip(pos, names7, icons7)):
    x, c = round(cx - CW / 2), round(cy)
    if cy < MC[1] - 60:                          # top: from the chip's bottom edge down onto the Mac
        tx = MC[0] + (-30 if cx < MC[0] else 30)
        s = f'<path class="d-stream" d="M{round(cx)} {c+CH//2+4} C{round(cx)} {c+40} {tx} {MC[1]-70} {tx} {MC[1]-44}" fill="none" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 7" style="animation:d-flow 1s linear infinite"/>'
    elif cy > MC[1] + 60:                        # bottom: from the chip's top edge up to the Mac
        tx = MC[0] + (-34 if cx < MC[0] else 34)
        s = f'<path class="d-stream" d="M{round(cx)} {c-CH//2-4} C{round(cx)} {c-40} {tx} {MC[1]+70} {tx} {MC[1]+40}" fill="none" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 7" style="animation:d-flow 1s linear infinite"/>'
    else:                                        # sides: from the chip's near edge to the Mac's side
        left = cx < MC[0]
        x0 = x + CW + 6 if left else x - 6
        tx = MC[0] + (-70 if left else 70)
        s = stream(x0, c, tx, max(MC[1] - 20, min(MC[1] + 20, c)))
    url = {"Spotify": "https://open.spotify.com/", "Slack": "https://slack.com/", "Whoop": "https://www.whoop.com/",
           "Hue lights": "https://www.philips-hue.com/", "Coffee machine": "https://xbloom.com/"}.get(name)
    r_ = row(i, x, c, name, icon, ind_ripple(x + CW, c), s)
    body.append(r_)
extra = ""
extra = (f".{k} .jog{{transform-box:fill-box;transform-origin:50% 100%}}.{k} .band{{opacity:0;transition:opacity .2s}}.{k} .drop{{opacity:0}}"
         f".{k}:has(.r2:hover) .band{{opacity:1}}"
         f".{k}:has(.r1:hover) .jog{{animation:bob .52s cubic-bezier(.4,0,.6,1) infinite}}"
         f"@keyframes bob{{0%,100%{{transform:translateY(0) rotate(0deg)}}25%{{transform:translateY(-6px) rotate(-2deg)}}50%{{transform:translateY(0) rotate(0deg)}}75%{{transform:translateY(-6px) rotate(2deg)}}}}"
         f".{k}:has(.r2:hover) .jog{{animation:jog .46s ease-in-out infinite}}"
         f".{k}:has(.r2:hover) .sw-l{{animation:swl .8s ease-in infinite}}.{k}:has(.r2:hover) .sw-r{{animation:swr .8s ease-in infinite}}.{k}:has(.r2:hover) .sw-d{{animation:swd .9s ease-in infinite}}"
         f"@keyframes jog{{0%,100%{{transform:translateY(0) rotate(-1.5deg)}}25%{{transform:translateY(-7px) rotate(0deg)}}50%{{transform:translateY(0) rotate(1.5deg)}}75%{{transform:translateY(-7px) rotate(0deg)}}}}"
         f"@keyframes swl{{0%{{opacity:0;transform:translate(0,0)}}15%{{opacity:1}}45%{{transform:translate(-14px,-8px)}}100%{{opacity:0;transform:translate(-26px,22px)}}}}"
         f"@keyframes swr{{0%{{opacity:0;transform:translate(0,0)}}15%{{opacity:1}}45%{{transform:translate(14px,-8px)}}100%{{opacity:0;transform:translate(26px,22px)}}}}"
         f"@keyframes swd{{0%{{opacity:0;transform:translate(0,0) scale(.6)}}20%{{opacity:1;transform:translate(0,2px) scale(1)}}100%{{opacity:0;transform:translate(0,34px) scale(1)}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k}:has(.r1:hover) .jog,.{k}:has(.r2:hover) .jog,.{k}:has(.r2:hover) .drop{{animation:none}}}}")
finish(k, "\n".join(body), extra, [], "step3b-wired.svg", vb="0 0 870 286")


# ---------------- Jarvis: statement -> local end-of-thought model -> Opus -> everything ----------------
k = "d8"
CYCLE = 6
say = "“Jarvis, start my coffee”"
BX, BY, BW, BH = 8, 124, 236, 52
chars = "".join(f'<tspan class="say" style="animation-delay:{0.2 + n * 0.06:.2f}s">{xesc(ch)}</tspan>' for n, ch in enumerate(say))
body = [f'<path d="M{BX+16} {BY}H{BX+BW-16}A16 16 0 0 1 {BX+BW} {BY+16}V{BY+BH-16}A16 16 0 0 1 {BX+BW-16} {BY+BH}H{BX+34}L{BX+20} {BY+BH+10}L{BX+22} {BY+BH}H{BX+16}A16 16 0 0 1 {BX} {BY+BH-16}V{BY+16}A16 16 0 0 1 {BX+16} {BY}Z" class="d-card" stroke-width="1"/>',
        f'<g transform="translate({BX+14} {BY+15}) scale(.68)" fill="none" class="d-ink" stroke-width="2.6" stroke-linecap="round">{MIC}</g>',
        f'<text x="{BX+42}" y="{BY+31}" font-size="13.5" font-weight="600" class="d-txt" xml:space="preserve">{chars}</text>']
N1, N2 = (318, 150), (478, 150)
body.append(f'<path d="M{BX+BW+8} 150 H{N1[0]-36}" fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>')
body.append(f'<circle class="vid n1" cx="{N1[0]}" cy="{N1[1]}" r="26" stroke-width="1.5"/>'
            f'<g transform="translate({N1[0]-16} {N1[1]-16})" fill="none" class="d-ink" stroke-width="2" stroke-linecap="round"><path d="M3 16h2M8 12v8M13 8v16M18 11v10M23 14v4"/></g>'
            f'<path d="M{N1[0]+12} {N1[1]-10}v20" class="d-accs" stroke-width="2.4" stroke-linecap="round"/>'
            f'<text x="{N1[0]}" y="{N1[1]+46}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">Smart Turn + Qwen3</text>'
            f'<text x="{N1[0]}" y="{N1[1]+62}" text-anchor="middle" font-size="12" font-weight="500" class="d-muted">local, ~60 ms</text>')
body.append(f'<path d="M{N1[0]+34} 150 H{N2[0]-36}" fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>')
body.append(f'<circle class="vid n2" cx="{N2[0]}" cy="{N2[1]}" r="26" stroke-width="1.5"/>'
            f'<g transform="translate({N2[0]} {N2[1]})" class="d-acc"><path d="M0 -13C1.6 -4 4 -1.6 13 0C4 1.6 1.6 4 0 13C-1.6 4 -4 1.6 -13 0C-4 -1.6 -1.6 -4 0 -13Z"/><path d="M9 -11C9.5 -8.5 10.5 -7.5 13 -7C10.5 -6.5 9.5 -5.5 9 -3C8.5 -5.5 7.5 -6.5 5 -7C7.5 -7.5 8.5 -8.5 9 -11Z" opacity=".7"/></g>'
            f'<text x="{N2[0]}" y="{N2[1]+46}" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">Opus 5.5</text>'
            f'<text x="{N2[0]}" y="{N2[1]+62}" text-anchor="middle" font-size="12" font-weight="500" class="d-muted">Claude Code</text>')
CX = 648
C = centers(6, 150)
TIMELINE = '<circle cx="4" cy="7" r="1.5"/><circle cx="4" cy="15" r="1.5"/><circle cx="4" cy="23" r="1.5"/><path d="M10 7h18M10 15h18M10 23h12"/>'
LOGS = '<path d="M7 2h12l7 7v19H7z"/><path d="M19 2v7h7M11 15h11M11 20h11M11 25h7"/>'
BOOK = '<path d="M3 5a2 2 0 0 1 2-2h9v23H5a2 2 0 0 0-2 2zM29 5a2 2 0 0 0-2-2h-9v23h9a2 2 0 0 1 2 2z"/>'
TOOLS = '<path d="M20 4a6 6 0 0 0-5.6 8.2L4 22.6 7.4 26l10.4-10.4A6 6 0 0 0 26 10l-3.6 3.6-3.4-.6-.6-3.4L22 6a6 6 0 0 0-2-2z"/>'
PROMPT = '<rect x="2" y="4" width="28" height="24" rx="3"/><path d="M8 13l4 3-4 3M15 20h8"/>'
rows8 = [("Timeline", TIMELINE), ("Raw logs", LOGS), ("Device &amp; location", DEVICE), ("Knowledge &amp; memory", BOOK), ("System prompt", PROMPT), ("Tools", TOOLS)]
jokes8 = ["“What did I do today?” “Honestly? Not much.”",
          "“What did I say at 2pm?” Plays it back. Regret.",
          "Answers on your phone. You’re on the couch.",
          "Remembers you hate oat milk. And everything else.",
          "Added \u201cbe nicer to DC\u201d to its own prompt. Then deleted it.",
          "Asked for the lights. Started the coffee. Close enough."]
for i, (c, (n, ic)) in enumerate(zip(C, rows8)):
    link = (f'<path class="d-stream" d="M{N2[0]+34} {N2[1]} C{N2[0]+90} {N2[1]} {CX-64} {c} {CX-8} {c}" fill="none" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 7" '
            f'marker-start="url(#{k}-a)" marker-end="url(#{k}-a)" style="animation:d-flow 1s linear infinite"/>')
    body.append(row(i, CX, c, n, ic, "", link))
extra = (f".{k} .vid{{fill:#f4f1ea;stroke:#c9c4ba}}.{k} .say{{opacity:0;animation:say {CYCLE}s infinite}}"
         f"@keyframes say{{0%{{opacity:0}}1%,78%{{opacity:1}}80%,100%{{opacity:0}}}}"
         f".{k} .n1{{animation:n1 {CYCLE}s infinite}}.{k} .n2{{animation:n2 {CYCLE}s infinite}}"
         f"@keyframes n1{{0%,32%{{stroke:#c9c4ba}}36%,50%{{stroke:#b4532a}}54%,100%{{stroke:#c9c4ba}}}}"
         f"@keyframes n2{{0%,50%{{stroke:#c9c4ba}}54%,72%{{stroke:#b4532a}}76%,100%{{stroke:#c9c4ba}}}}"
         f"@media (prefers-color-scheme:dark){{.{k} .vid{{fill:#1f1d1b;stroke:#3a3733}}"
         f"@keyframes n1{{0%,32%{{stroke:#3a3733}}36%,50%{{stroke:#e08a5c}}54%,100%{{stroke:#3a3733}}}}"
         f"@keyframes n2{{0%,50%{{stroke:#3a3733}}54%,72%{{stroke:#e08a5c}}76%,100%{{stroke:#3a3733}}}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k} .say{{animation:none;opacity:1}}.{k} .n1,.{k} .n2{{animation:none}}}}")
pops8 = [
    [[("Today", "title")], [("7:32  ", "muted"), ("Doomscrolling in bed", "body")], [("11:05  ", "muted"), ("\u201cDeep work\u201d", "body")], [("1:19  ", "muted"), ("Cereal. Again.", "body")]],
    [[("[16:02:11] ", "muted"), ("dc: ok last episode", "mono")], [("[17:48:03] ", "muted"), ("dc: ok last episode", "mono")], [("[19:31:40] ", "muted"), ("dc: ok LAST episode", "mono")]],
    [[("\u25cf ", "acc"), ("Living room \u00b7 couch", "body")], [("iPhone \u00b7 Instagram \u00b7 42 min", "muted")], [("Mac \u00b7 asleep since 3:10", "muted")]],
    [[("people/mom.md", "mono")], [("\u2022 Calls on Sundays", "body")], [("\u2022 Do NOT mention the gym", "body")]],
    [[("CORE.md", "mono")], [("- Be gentle and encouraging.", "del")], [("+ Roast him. He likes it.", "add")]],
    [[("\u203a start_coffee()", "mono"), ("\u2713", "good")], [("\u203a dim_lights(\"kitchen\")", "mono"), ("\u2713", "good")], [("\u203a go_to_gym()", "mono"), ("\u2717 not found", "bad")]],
]
bubbles = [card(k, i, CX + CW / 2, c - CH // 2, p) for i, (c, p) in enumerate(zip(C, pops8))]
finish(k, "\n".join(body), extra, bubbles, "step7-jarvis.svg", vb="0 20 870 260")


# ---------------- Reply routing: a logic chart ----------------
k = "d9"
Y = 170
D = [205, 375, 545]
HW, HH = 64, 44
body = []
body.append(f'<rect x="6" y="{Y-20}" width="112" height="40" rx="20" class="d-card" stroke-width="1"/>'
            f'<text x="62" y="{Y+4.5}" text-anchor="middle" font-size="12.5" font-weight="700" class="d-txt">Answer ready</text>')
arrow = lambda x1, y1, x2, y2, cls="d-line": f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" class="{cls}" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>'
lbl = lambda x, y, s, anchor="middle": f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="10" font-weight="700" letter-spacing=".06em" class="d-muted">{s}</text>'
body.append(arrow(120, Y, D[0] - HW - 6, Y))
qs = [["At the Mac?"], ["On the phone?"], ["Anyone else", "around, or a call?"]]
for i, (x, q_) in enumerate(zip(D, qs)):
    body.append(f'<path d="M{x} {Y-HH} L{x+HW} {Y} L{x} {Y+HH} L{x-HW} {Y} Z" class="d-card" stroke-width="1.2" stroke-linejoin="round"/>')
    if len(q_) == 1:
        body.append(f'<text x="{x}" y="{Y+4}" text-anchor="middle" font-size="11.5" font-weight="700" class="d-txt">{q_[0]}</text>')
    else:
        body.append(f'<text x="{x}" y="{Y-3}" text-anchor="middle" font-size="10.5" font-weight="700" class="d-txt">{q_[0]}</text>'
                    f'<text x="{x}" y="{Y+11}" text-anchor="middle" font-size="10.5" font-weight="700" class="d-txt">{q_[1]}</text>')
    nxt = D[i + 1] - HW - 6 if i < 2 else 654
    body.append(arrow(x + HW + 4, Y, nxt, Y))
    body.append(lbl((x + HW + nxt) / 2 + 2, Y - 8, "NO"))
results = [("Quiet Mac pop-up", "You’ll ignore it, quietly."),
           ("Phone push", "Face-down. Buzzes anyway."),
           ("Silent phone push", "Knows when to shut up.")]
for i, (x, (title, sub)) in enumerate(zip(D, results)):
    body.append(f'<g class="rt-g g{i}">'
                f'<path class="rtp" d="M{x} {Y-HH-4} L{x} 86" fill="none" stroke-width="1.6" stroke-linecap="round" marker-end="url(#{k}-a)"/>'
                + lbl(x + 8, 112, "YES", "start") +
                f'<rect class="rtc" x="{x-80}" y="22" width="160" height="58" rx="11" stroke-width="1.2"/>'
                f'<text x="{x}" y="45" text-anchor="middle" font-size="12.5" font-weight="700" class="d-txt">{title}</text>'
                f'<text x="{x}" y="63" text-anchor="middle" font-size="10.5" class="d-muted">{xesc(sub)}</text></g>')
FX, FY, FW, FH = 660, 126, 200, 88
body.append(f'<g class="rt-g g3"><rect class="rtc" x="{FX}" y="{FY}" width="{FW}" height="{FH}" rx="12" stroke-width="1.2"/>'
            f'<g transform="translate({FX+14} {FY+12}) scale(.62)" fill="none" class="d-ink" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8h5l7 6V6l-7 6z"/>'
            f'<path class="spk s1" d="M21 11a6 6 0 0 1 0 10"/><path class="spk s2" d="M25 7a11 11 0 0 1 0 18"/></g>'
            f'<text x="{FX+40}" y="{FY+25}" font-size="13" font-weight="700" class="d-txt">Says it out loud</text>'
            f'<text x="{FX+40}" y="{FY+41}" font-size="10.5" class="d-muted">in the room that heard you</text>'
            f'<text x="{FX+40}" y="{FY+70}" font-size="13" font-weight="700" class="d-txt">“Coffee’s on.”</text></g>')

WAVE = '<path d="M-6 0v0M-3 -3v6M0 -6v12M3 -3v6M6 0v0" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>'
def lines(x, y, rows, size=13, step=18, fill="#f5f5f7", weight=500):
    return "".join(f'<text x="{x}" y="{y + n*step}" font-size="{size}" font-weight="{weight}" fill="{fill}">{xesc(r)}</text>' for n, r in enumerate(rows))
# 0: the Jarvis pop-up on the Mac
px, py, pw, ph = 40, 94, 340, 116
pop0 = (f'<g class="rt-pop p0"><rect x="{px}" y="{py}" width="{pw}" height="{ph}" rx="14" fill="#1f1f21" stroke="rgba(255,255,255,.16)" stroke-width="1"/>'
        f'<defs><linearGradient id="{k}-jv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b6670"/><stop offset="1" stop-color="#1e3a41"/></linearGradient></defs>'
        f'<rect x="{px+16}" y="{py+14}" width="26" height="26" rx="6.5" fill="url(#{k}-jv)"/><g transform="translate({px+29} {py+27})">{WAVE}</g>'
        f'<text x="{px+52}" y="{py+32}" font-size="13.5" font-weight="600" fill="#a1a1a6">Jarvis</text>'
        f'<g fill="none" stroke="#8e8e93" stroke-width="1.3" stroke-linejoin="round"><rect x="{px+pw-62}" y="{py+18}" width="11" height="13" rx="2"/><path d="M{px+pw-58} {py+18}v-2.5a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-2.5"/>'
        f'<path d="M{px+pw-28} {py+20}l10 10M{px+pw-18} {py+20}l-10 10" stroke-linecap="round" stroke-width="1.5"/></g>'
        + lines(px + 16, py + 62, ["You've opened the investor update 6 times", "since lunch and typed zero words. Write one", "ugly sentence. I'll allow ugly."]) + '</g>')
# 1: a phone push notification
qx, qy, qw, qh = 212, 94, 326, 78
pop1 = (f'<g class="rt-pop p1"><rect x="{qx}" y="{qy}" width="{qw}" height="{qh}" rx="18" fill="rgba(36,36,38,.97)" stroke="rgba(255,255,255,.14)" stroke-width="1"/>'
        f'<rect x="{qx+12}" y="{qy+14}" width="30" height="30" rx="7.5" class="d-acc"/><g transform="translate({qx+27} {qy+29})">{WAVE}</g>'
        f'<text x="{qx+52}" y="{qy+25}" font-size="10" font-weight="700" letter-spacing=".05em" fill="rgba(245,245,247,.6)">JARVIS</text>'
        f'<text x="{qx+qw-14}" y="{qy+25}" text-anchor="end" font-size="10" fill="rgba(245,245,247,.6)">now</text>'
        + lines(qx + 52, qy + 44, ["38 minutes on Instagram. Your call with", "Sam starts in 2. Find pants."], size=12.5, step=17, weight=600) + '</g>')
# 2: a message in the app's chat
rx_, ry_, rw, rh = 395, 94, 310, 92
pop2 = (f'<g class="rt-pop p2"><rect x="{rx_}" y="{ry_}" width="{rw}" height="{rh}" rx="16" fill="#1c1c1e" stroke="rgba(255,255,255,.14)" stroke-width="1"/>'
        f'<rect x="{rx_+14}" y="{ry_+12}" width="46" height="20" rx="10" fill="#2c2c2e"/><text x="{rx_+37}" y="{ry_+26}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f5f5f7">Chat</text>'
        f'<text x="{rx_+70}" y="{ry_+26}" font-size="10.5" font-weight="600" fill="#8e8e93">Timeline</text>'
        f'<rect x="{rx_+14}" y="{ry_+42}" width="{rw-40}" height="40" rx="14" fill="#2c2c2e"/>'
        + lines(rx_ + 26, ry_ + 58, ["Not saying this out loud, you're with", "people: your fly's been down since lunch."], size=12, step=16) + '</g>')
body += [pop0, pop1, pop2]
extra = (f".{k} .rt-g{{cursor:default}}.{k} .rtc{{fill:#f4f1ea;stroke:#e6e2da;transition:stroke .15s}}.{k} .rtp{{stroke:#74706a;transition:stroke .15s}}"
         f".{k} .rt-g:hover .rtc{{stroke:#b4532a}}.{k} .rt-g:hover .rtp{{stroke:#b4532a}}"
         f".{k} .rt-pop{{opacity:0;transform:translateY(6px);transition:opacity .18s ease,transform .22s cubic-bezier(.3,1.3,.5,1);pointer-events:none;filter:drop-shadow(0 10px 24px rgba(0,0,0,.35))}}"
         + "".join(f".{k}:has(.g{i}:hover) .p{i}{{opacity:1;transform:none}}" for i in range(3))
         + f".{k} .g3:hover .spk{{animation:spk 1s ease-in-out infinite}}.{k} .g3:hover .s2{{animation-delay:.18s}}@keyframes spk{{0%,100%{{opacity:.25}}50%{{opacity:1}}}}"
         f"@media (prefers-color-scheme:dark){{.{k} .rtc{{fill:#1f1d1b;stroke:#2c2a27}}.{k} .rtp{{stroke:#96918a}}.{k} .rt-g:hover .rtc,.{k} .rt-g:hover .rtp{{stroke:#e08a5c}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k} .rt-pop{{transition:none}}.{k} .spk{{animation:none!important}}}}")
finish(k, "\n".join(body), extra, [], "step8-routing.svg", vb="0 0 870 248")


# ---------------- The app's glance bar + a Jarvis nag ----------------
k = "d10"
AXp, AYp, AW, AH = 110, 16, 650, 400
body = [f'<rect x="{AXp}" y="{AYp}" width="{AW}" height="{AH}" rx="24" fill="#1c1c1e" stroke="#2c2c2e" stroke-width="1"/>',
        f'<rect x="{AXp+20}" y="{AYp+26}" width="80" height="42" rx="21" fill="#2c2c2e"/>',
        f'<text x="{AXp+60}" y="{AYp+53}" text-anchor="middle" font-size="17" font-weight="700" fill="#f5f5f7">Chat</text>',
        f'<text x="{AXp+124}" y="{AYp+53}" font-size="17" font-weight="600" fill="#8e8e93">Timeline</text>',
        f'<rect x="{AXp+342}" y="{AYp+22}" width="288" height="50" rx="25" fill="#232325" stroke="#303032" stroke-width="1"/>',
        ]
RC = (AXp + 369, AYp + 47)
circ = 2 * 3.14159 * 17
segs = [(AXp + 342, 58), (AXp + 400, 76), (AXp + 476, 72), (AXp + 548, 74)]
hit = lambda x, w: f'<rect x="{x}" y="{AYp+22}" width="{w}" height="50" fill="transparent"/>'
body.append(f'<g class="d-row r0">{hit(*segs[0])}<circle cx="{RC[0]}" cy="{RC[1]}" r="17" fill="none" stroke="#3a3a3c" stroke-width="4"/>'
            f'<circle class="ring" cx="{RC[0]}" cy="{RC[1]}" r="17" fill="none" stroke="#34c759" stroke-width="4" stroke-linecap="round" '
            f'stroke-dasharray="{circ*.67:.1f} {circ:.1f}" transform="rotate(-90 {RC[0]} {RC[1]})"/>'
            f'<text x="{RC[0]}" y="{RC[1]+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#f5f5f7">67</text></g>')
vals = [("150", "cal"), ("197", "lb"), ("2/3", "done")]
for i, ((x, w), (num, unit)) in enumerate(zip(segs[1:], vals), start=1):
    body.append(f'<g class="d-row r{i}">{hit(x, w)}<text x="{x+w/2}" y="{AYp+52}" text-anchor="middle" font-size="14.5" font-weight="700" fill="#f5f5f7">{num}'
                f'<tspan font-size="12.5" font-weight="500" fill="#8e8e93"> {unit}</tspan></text></g>')
    body.append(f'<path d="M{x} {AYp+36}v22" stroke="#3a3a3c" stroke-width="1"/>')
body.append(f'<path d="M{AXp} {AYp+92}H{AXp+AW}" stroke="#2c2c2e" stroke-width="1"/>')
nag = ["nag #2. You found time for the dishes, so you've got fifteen",
       "minutes for your neck. You sit at that Mac all day like a shrimp in",
       "a hoodie, so do the fucking exercises now and tell me when it's",
       "done."]
body += [f'<text x="{AXp+26}" y="{AYp+128+n*27}" font-size="16.5" font-weight="500" fill="#f5f5f7">{xesc(l)}</text>' for n, l in enumerate(nag)]
jokes10 = ["Recovery 67%. Whoop says rest. You won’t.",
           "150 calories by 11am. Suspiciously virtuous.",
           "197. Down 4 lb. Still \u201cfatty.\u201d",
           "2 of 3 done. Guess which one."]
extra = (f".{k} .ring{{animation:ring 1.6s cubic-bezier(.3,.7,.2,1) both}}@keyframes ring{{from{{stroke-dasharray:0 {circ:.1f}}}}}"
         f"@media (prefers-reduced-motion:reduce){{.{k} .ring{{animation:none}}}}")
bubbles = [bubble(k, i, x + w / 2, AYp + 22, j) for i, ((x, w), j) in enumerate(zip(segs, jokes10))]
finish(k, "\n".join(body), extra, bubbles, "step9-glance.svg", vb="0 0 870 192")

