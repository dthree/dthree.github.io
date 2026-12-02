from pathlib import Path
root = Path(__file__).resolve().parents[2]
s1 = (Path(__file__).parent / "step1-base.svg").read_text()  # the drawing before rows and bubbles are added
s2 = (root / "src/img/step2-office.svg").read_text()
style = s2[s2.index("<style>"):s2.index("</style>") + 8].replace(".d2 ", ".d3 ")
style = style.replace("</style>", """.d3 .d-screen{fill:#fbfaf7}.d3 .d-bar{fill:#cfcac1}
@media (prefers-color-scheme:dark){.d3 .d-screen{fill:#1a1917}.d3 .d-bar{fill:#4a4744}}
</style>""")
defs = s2[s2.index("<defs>"):s2.index("</defs>") + 7].replace('id="d2-', 'id="d3-')
mac = s1[s1.index("<!-- Mac Studio -->"):min(i for i in (s1.find("<g class=\"d-bub"), s1.index("</svg>")) if i >= 0)].replace("url(#d1-", "url(#d3-")

C = [86, 158, 230]
T = [158] * 3
CX, CW = 330, 212
R = CX + CW
names = ["Location", "Places visited", "Unlocks &amp; locks"]
icons = [
    '<path d="M16 26c-6-7-9-11-9-15a9 9 0 0 1 18 0c0 4-3 8-9 15z"/><circle cx="16" cy="11" r="3"/>',
    '<circle cx="5" cy="22" r="3"/><circle cx="27" cy="6" r="3"/><path d="M8 22c8 0 10-16 16-16" stroke-dasharray="2.5 3"/>',
    '<rect x="7" y="12" width="18" height="14" rx="3"/><path d="M11 12V8a5 5 0 0 1 10 0v1M16 17v4"/>',
]
def ind(i, c):
    dots = lambda n, d: "".join(f'<circle class="d-led d-acc" style="animation-delay:{k*d}s;animation-duration:1.2s" cx="{R-36+k*10}" cy="{c}" r="3"/>' for k in range(n))
    if i == 0:
        return f'<circle cx="{R-20}" cy="{c}" r="3.5" class="d-acc"/><circle class="d-ripple d-accs" cx="{R-20}" cy="{c}" r="9" fill="none" stroke-width="1.8"/>'
    if i == 1:
        return dots(3, .3)
    if i == 2:
        return f'<rect class="d-led d-acc" style="animation-duration:1.4s" x="{R-31}" y="{c-4}" width="12" height="9" rx="2"/><path class="d-led d-accs" style="animation-duration:1.4s" d="M{R-28} {c-4}v-3a3 3 0 0 1 6 0" fill="none" stroke-width="1.6"/>'
    if i == 3:
        return f'<circle cx="{R-20}" cy="{c}" r="3.5" class="d-acc d-led" style="animation-duration:3s"/>'
    if i == 4:
        return (f'<circle cx="{R-30}" cy="{c}" r="3.5" class="d-acc"/><g fill="none" class="d-accs" stroke-width="2" stroke-linecap="round">'
                f'<path class="d-w1" d="M{R-23} {c-6}a8 8 0 0 1 0 12"/><path class="d-w2" d="M{R-17} {c-11}a14 14 0 0 1 0 22"/></g>')
    if i == 5:
        return f'<circle cx="{R-20}" cy="{c}" r="5" class="d-acc d-led" style="animation-duration:2.2s"/>'
    return dots(3, .2)

px, py = 12, 35
phone = f'''<!-- iPhone running Lifelog -->
<g transform="translate({px} {py})">
<rect x="-1.5" y="54" width="3" height="16" rx="1.5" fill="#6b6762"/><rect x="-1.5" y="76" width="3" height="24" rx="1.5" fill="#6b6762"/><rect x="110.5" y="70" width="3" height="30" rx="1.5" fill="#6b6762"/>
<rect x="0" y="0" width="112" height="230" rx="22" fill="#8f8a82"/>
<rect x="2.5" y="2.5" width="107" height="225" rx="20" fill="#0b0b0b"/>
<rect x="6" y="6" width="100" height="218" rx="16.5" class="d-screen"/>
<defs><linearGradient id="d3-wall" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#2a3550"/><stop offset=".55" stop-color="#7a4a5a"/><stop offset="1" stop-color="#e08a5c"/></linearGradient></defs>
<rect x="6" y="6" width="100" height="218" rx="16.5" fill="url(#d3-wall)"/>
<rect x="15" y="15" width="12" height="3" rx="1.5" fill="#fff" opacity=".8"/><rect x="86" y="15" width="10" height="3" rx="1.5" fill="#fff" opacity=".8"/>
<rect x="35" y="11" width="42" height="12" rx="6" fill="#000"/>
<g class="d-led" style="animation-duration:2.6s"><rect x="51.5" y="31" width="9" height="7" rx="1.5" fill="#fff"/><path d="M53.5 31v-2.2a2.5 2.5 0 0 1 5 0V31" fill="none" stroke="#fff" stroke-width="1.2"/></g>
<rect x="38" y="44" width="36" height="3" rx="1.5" fill="#fff" opacity=".7"/>
<text x="56" y="76" text-anchor="middle" font-size="30" font-weight="600" fill="#fff" opacity=".95" letter-spacing="-.5">7:02</text>
<rect x="16" y="92" width="80" height="46" rx="10" fill="#fff" opacity=".18"/>
<g opacity=".55" stroke="#fff" stroke-width="1" fill="none"><path d="M18 112c14-6 24 8 40 2s22-10 36-4M30 94c4 14-2 26 6 42M70 94c-6 16 6 26 2 42"/></g>
<path d="M56 121c-4-5-6-7.5-6-10.5a6 6 0 0 1 12 0c0 3-2 5.5-6 10.5z" class="d-acc"/><circle cx="56" cy="110.5" r="2" fill="#fff"/>
<circle class="d-ripple" cx="56" cy="121" r="7" fill="none" stroke="#fff" stroke-width="1.4"/>
<circle cx="24" cy="204" r="8" fill="#000" opacity=".35"/><circle cx="88" cy="204" r="8" fill="#000" opacity=".35"/>
<path d="M22 200h4l-1 3h-2zM23 203h2v5h-2z" fill="#fff"/><rect x="84" y="201" width="8" height="6" rx="1.2" fill="none" stroke="#fff" stroke-width="1"/><circle cx="88" cy="204" r="1.6" fill="none" stroke="#fff" stroke-width=".9"/>
<rect x="40" y="219" width="32" height="2.4" rx="1.2" fill="#fff" opacity=".85"/>
</g>
<text x="68" y="289" text-anchor="middle" font-size="13" font-weight="600" class="d-txt">iPhone</text>'''


L = [("Location", '<path d="M16 26c-6-7-9-11-9-15a9 9 0 0 1 18 0c0 4-3 8-9 15z"/><circle cx="16" cy="11" r="3"/>'),
     ("Places visited", '<circle cx="5" cy="22" r="3"/><circle cx="27" cy="6" r="3"/><path d="M8 22c8 0 10-16 16-16" stroke-dasharray="2.5 3"/>'),
     ("Motion &amp; steps", '<ellipse cx="11" cy="10" rx="4" ry="6"/><ellipse cx="21" cy="19" rx="4" ry="6"/>'),
     ("Sleep &amp; heart rate", '<path d="M16 25S5 18.5 5 11a6 6 0 0 1 11-3.3A6 6 0 0 1 27 11c0 7.5-11 14-11 14z"/>'),
     ("Workouts", '<path d="M5 14h22M8 8v12M24 8v12M4 11v6M28 11v6"/>'),
     ("Wi-Fi network", '<path d="M4 11a17 17 0 0 1 24 0M8 15.5a11 11 0 0 1 16 0M12 20a5 5 0 0 1 8 0"/><circle cx="16" cy="24" r="1"/>'),
     ("Unlocks &amp; locks", '<rect x="7" y="12" width="18" height="14" rx="3"/><path d="M11 12V8a5 5 0 0 1 10 0v1M16 17v4"/>'),
     ("App usage", '<rect x="5" y="3" width="10" height="10" rx="3"/><rect x="18" y="3" width="10" height="10" rx="3"/><rect x="5" y="16" width="10" height="10" rx="3"/><rect x="18" y="16" width="10" height="10" rx="3"/>'),
     ("Calls", '<path d="M8 3h4l2 6-3 2a14 14 0 0 0 7 7l2-3 6 2v4a2 2 0 0 1-2 2C14 23 5 14 5 5a2 2 0 0 1 2-2z"/>'),
     ("AirPods &amp; CarPlay", '<path d="M5 20v-4a11 11 0 0 1 22 0v4"/><rect x="3" y="18" width="6" height="8" rx="2"/><rect x="23" y="18" width="6" height="8" rx="2"/>'),
     ("Charging", '<rect x="2" y="8" width="25" height="14" rx="3"/><path d="M30 13v4M16 10l-4 5h5l-2 5"/>'),
     ("Focus", '<path d="M20 4a10 10 0 1 0 8 15A9 9 0 0 1 20 4z"/>')]

import sys
sys.path.insert(0, str(Path(__file__).parent))
from rows import *
jokes = ["11:52pm. Parked outside the gym. Didn\u2019t go in.",
         "Home, office, Taco Bell, home, Taco Bell.",
         "412 steps today. Watch asked if I\u2019d fallen.",
         "Asleep 1:47am. Heart rate 140 reading the news.",
         "Workout detected: carried all the groceries in one trip.",
         "Joined “Pretty Fly for a WiFi”",
         "Unlocked 214 times. Did something 3.",
         "Instagram 3h 12m. Books 0m.",
         "Declined: Mom (4)",
         "Same song. 38th time. In a row.",
         "3%. Living dangerously.",
         "Do Not Disturb. Disturbed anyway."]
rows_y = centers(6, 150)
cols = [188, 188 + CW + 8]
T = (684, 150)
out = [f"""<svg class="d3" style="overflow:visible" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 870 300" font-family="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif">
{style.replace('</style>', css('d3') + bubble_css('d3', 12) + '.d3:has(.d-row:hover) .d-stream,.d3:has(.d-row:focus) .d-stream{stroke:#b4532a;animation-name:d-flow}@media (prefers-color-scheme:dark){.d3:has(.d-row:hover) .d-stream,.d3:has(.d-row:focus) .d-stream{stroke:#e08a5c}}</style>')}
{defs}
{phone}
<rect x="174" y="{rows_y[0]-CH//2-12}" width="{2*CW+8+28}" height="{6*CH+5*GAP+24}" rx="16" fill="none" class="d-line" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/>
<path d="M132 150 H166" fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round" marker-end="url(#d3-a)"/>"""]
for i, (name, icon) in enumerate(L):
    x, c = cols[i // 6], rows_y[i % 6]
    out.append(row(i, x, c, name, icon, ind_ripple(x + CW, c)))
R2 = cols[1] + CW
out.append(f'<path class="d-stream" d="M{R2+20} 150 H{T[0]}" fill="none" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 7" style="animation:d-flow 1s linear infinite"/>' + head(*T))
out.append(f'<g transform="translate(0 8)">{mac}</g>')
svg = "\n".join(out) + "\n</svg>\n"
svg = wrap_scene(svg, "d3", svg.rindex("</svg>"))
svg = svg.replace("</svg>", blur_def("d3") + "\n".join(bubble("d3", i, cols[i // 6] + CW / 2, rows_y[i % 6] - CH // 2, j) for i, j in enumerate(jokes)) + "\n</svg>")
(root / "src/img/step3-phone.svg").write_text(strip_focus(svg))
