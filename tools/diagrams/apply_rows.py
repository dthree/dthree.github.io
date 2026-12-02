import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from rows import *
root = Path(__file__).resolve().parents[2] / "src/img"
CX = 330; R = CX + CW

# ---------- Step 1 ----------
p = root / "step1-rooms.svg"; s = p.read_text()
a = s.index("<!-- kit to rooms -->"); b = s.index("<!-- Mac Studio -->")
icons1 = ['<rect x="4" y="11" width="24" height="14" rx="3"/><path d="M1 11h30M0 15h4M28 15h4M11 7c2-2 0-4 0-6M17 7c2-2 0-4 0-6M23 7c2-2 0-4 0-6"/>',
          '<path d="M5 13V9a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v4"/><rect x="1" y="13" width="30" height="9" rx="3"/><path d="M5 22v4M27 22v4"/>',
          '<path d="M2 4v22M32 22v4"/><rect x="2" y="15" width="30" height="7" rx="1.5"/><rect x="6" y="9.5" width="9" height="5.5" rx="2"/>']
names1 = ["Kitchen", "Living room", "Bedroom"]
jokes1 = ["Shit we're out of coffee.", "Ugh, there's lego everywhere", "yes, oh yes!"]
C1 = centers(3, 130); T1 = (684, 140)
seg = ['<!-- kit to rooms -->\n<g fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round">']
seg += [f'<path d="M178 130 C250 130 262 {c} 322 {c}" marker-end="url(#d1-a)"/>' for c in C1]
seg.append('</g>\n<!-- rooms: hover a row -->')
seg += [row(i, CX, c, n, ic, ind_wave(R, c, i * .3), stream(R + 6, c, *T1)) for i, (c, n, ic) in enumerate(zip(C1, names1, icons1))]
seg.append(head(*T1))
seg.append(f'<text x="{R+8}" y="{C1[1]-9}" font-size="11.5" class="d-muted">raw audio</text>\n')
s = s[:a] + "\n".join(seg) + s[b:]
bubbles = blur_def("d1") + "\n".join(bubble("d1", i, CX + CW / 2, c - CH // 2, j) for i, (c, j) in enumerate(zip(C1, jokes1)))
end = s.rindex("</svg>"); s = wrap_scene(s, "d1", end); s = s.replace("</svg>", bubbles + "\n</svg>")
s = patch_svg(s, "d1", 3)
p.write_text(strip_focus(s))

# ---------- Step 2 (keeps the other writer's office drawing) ----------
p = root / "step2-office.svg"; s = p.read_text()
a = s.index('<g fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round">\n<path d="M256 160')
b = s.index('<g transform="translate(0 14)"><!-- Mac Studio -->')
icons2 = ['<rect x="11" y="1" width="10" height="16" rx="5"/><path d="M6 12a10 10 0 0 0 20 0M16 22v4M11 26h10"/>',
          '<rect x="1" y="6" width="30" height="18" rx="3"/><path d="M6 11h1M11 11h1M16 11h1M21 11h1M26 11h1M6 15h1M11 15h1M16 15h1M21 15h1M26 15h1M10 19.5h12"/>',
          '<rect x="9" y="2" width="14" height="24" rx="7"/><path d="M16 2v8"/>',
          '<rect x="1" y="3" width="22" height="16" rx="2"/><rect x="9" y="10" width="22" height="16" rx="2" class="d-cardfill"/><path d="M9 14h22"/>',
          '<rect x="1" y="3" width="30" height="22" rx="2"/><path d="M1 8h30M6 13h18M6 17h13M6 21h16"/>',
          '<rect x="6" y="4" width="20" height="23" rx="3"/><rect x="11" y="1" width="10" height="6" rx="2"/><path d="M11 14h10M11 19h7"/>']
names2 = ["Audio", "Keylog", "Mouse", "Window activity", "Window content", "Clipboard"]
inds2 = [lambda c: ind_wave(R, c), lambda c: ind_keys(R, c), lambda c: ind_ripple(R, c), lambda c: ind_windows(R, c), lambda c: ind_type(R, c), lambda c: ind_windows(R, c)]
jokes2 = ["Certainly, that's in our wheelhouse! We can circle back tomorrow.",
          "google.comwhatislookssmaxxing?",
          "Clicked “Remind me tomorrow” for the 41st day in a row.",
          "Slack → X → Slack → X → X → X → X",
          "Re: Re: Re: Fwd: quick sync?",
          "Copied: \u201cper my last email\u201d"]
C2 = centers(6, 158); T2 = (684, 158)
seg = ['<g fill="none" class="d-line" stroke-width="1.6" stroke-linecap="round">']
seg += [f'<path d="M256 160 C292 160 292 {c} 322 {c}" marker-end="url(#d2-a)"/>' for c in C2]
seg.append('</g>\n<!-- streams: hover a row -->')
seg += [row(i, CX, c, n, ic, f(c), stream(R + 6, c, *T2)) for i, (c, n, ic, f) in enumerate(zip(C2, names2, icons2, inds2))]
seg.append(head(*T2) + "\n")
s = s[:a] + "\n".join(seg) + s[b:]
bubbles = blur_def("d2") + "\n".join(bubble("d2", i, CX + CW / 2, c - CH // 2, j) for i, (c, j) in enumerate(zip(C2, jokes2)))
end = s.rindex("</svg>"); s = wrap_scene(s, "d2", end); s = s.replace("</svg>", bubbles + "\n</svg>")
s = patch_svg(s, "d2", 6)
p.write_text(strip_focus(s))
print("ok", C1, C2)
