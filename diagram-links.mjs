// Product links are added when publishing the SVGs so redrawing the artwork
// doesn't discard the link destinations, hit areas, or focus styling.
const macStudio = "https://www.apple.com/mac-studio/";
const asus = "https://www.asus.com/us/displays-desktops/monitors/tuf-gaming/tuf-gaming-vg289q1a/";
const kanto = "https://www.crutchfield.com/p_310YU4MW/Kanto-YU4-Matte-White.html";
const deskContour = "M13 183h224q1 0 1.6 1l9 14.2q.4.6.4 1.1v3.5q0 2.2-2.2 2.2H233v55q0 2-2 2h-6q-2 0-2-2v-55H27v55q0 2-2 2h-6q-2 0-2-2v-55H4.2Q2 205 2 202.8v-3.5q0-.5.4-1.1l9-14.2q.6-1 1.6-1Z";

const officeLinks = [
  { name: "Vernal Solid Wood Standing Desk", url: "https://www.vernalspace.com/products/vernal-solid-wood-standing-desk?variant=43156548255883" },
  { name: "Kanto YU4 (left speaker)", url: kanto, hit: [12.5, 146, 26, 39], edge: [13.5, 146, 24, 35, 3.6] },
  { name: "Kanto YU4 (right speaker)", url: kanto, hit: [211.5, 147, 26, 39], edge: [212.5, 147, 24, 35, 3.6] },
  {
    name: "ASUS TUF Gaming VG289Q1A (left monitor)", url: asus, hit: [30, 46, 56, 111],
    edge: "M32 47.7q0-.9 1.2-.6l50.6 13.6q1.2.3 1.2 1.4v84.6q0 1.1-1.1 1.35l-50.6 7.8q-1.3.2-1.3-1Z",
  },
  { name: "Apple Studio Display (center monitor)", url: "https://www.apple.com/studio-display/", hit: [86, 88, 80, 50], edge: [86.75, 89, 78.5, 48, 1.65] },
  {
    name: "ASUS TUF Gaming VG289Q1A (right monitor)", url: asus, hit: [166, 46, 56, 103],
    edge: "M166 56.2q0-1.05 1.2-1.25l51.45-7.55q1.35-.2 1.35 1.1v97.8q0 1.35-1.3 1.3l-51.4-1.45q-1.3-.05-1.3-1.25Z",
  },
  {
    name: "Mac Studio Ultra (on the desk)", url: macStudio, hit: [101, 145, 48, 29], roleClass: "desk-mac",
    edge: "M109.6 157.9q0-1.1.6-2l1.8-3.1q.7-1.2 2.3-1.2h21.4q1.6 0 2.3 1.2l1.8 3.1q.6.9.6 2v7.7q0 2-2 2h-26.8q-2 0-2-2Z",
  },
  {
    name: "Logitech G PRO X SUPERLIGHT 2", url: "https://www.logitechg.com/en-us/shop/p/pro-x2-superlight-wireless-mouse", hit: [157, 185, 20, 14],
    edge: "M161.8 194.1q-.7-1.2.1-2.6 1.3-2.4 4.6-2.2 4.1.2 5.4 3.3 1 2.5-4.6 2.85-4.3.2-5.5-1.35Z",
  },
];

const linkStyle = `<style>
  .hardware-link { --hardware-highlight: #2563d9; cursor: pointer; }
  .hardware-link:is(:hover, :focus-visible) :is(.d-txt, .hardware-caption),
  .d2:has(.desk-mac:is(:hover, :focus-visible)) .studio-link .d-txt { fill: var(--hardware-highlight); }
  .hardware-link:is(:hover, :focus-visible) .hardware-outline {
    stroke: var(--hardware-highlight);
    stroke-width: 1.4;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  @media (prefers-color-scheme: dark) { .hardware-link { --hardware-highlight: #6ea2ff; } }
  @media (prefers-reduced-motion: reduce) { .d-link.hardware-link .d-txt { transition: none; } }
</style>`;

function shape(geometry, attributes) {
  if (typeof geometry === "string") return `<path d="${geometry}" ${attributes}/>`;
  const [x, y, width, height, radius = 0] = geometry;
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" ${attributes}/>`;
}

function hardwareLink({ name, url, hit, edge, roleClass = "" }, artwork = "") {
  const target = shape(hit, 'fill="transparent" pointer-events="all" aria-hidden="true"');
  const outline = edge ? shape(edge, 'class="hardware-outline" fill="none" pointer-events="none" aria-hidden="true"') : "";
  return `<a class="d-link hardware-link ${roleClass}" href="${url}" target="_blank" rel="noopener">
  <title>${name}</title>${target}${artwork}${outline}
</a>`;
}

function wrapIllustration(svg, marker, caption, link) {
  const markerStart = svg.indexOf(marker);
  const start = markerStart + marker.length;
  const label = `>${caption}</text>`;
  const labelStart = svg.indexOf(label, start);
  if (markerStart < 0 || labelStart < 0) throw new Error(`Missing artwork or label for ${link.name}`);

  const end = labelStart + label.length;
  const artwork = svg.slice(start, end);
  // Some source drawings already link just their caption.
  const linkedCaption = artwork.match(/<a\b[^>]*>(\s*<text\b[^>]*>[^<]*<\/text>)$/);
  const body = linkedCaption ? artwork.slice(0, linkedCaption.index) + linkedCaption[1] : artwork;
  const remainder = linkedCaption ? svg.slice(end).replace(/^\s*<\/a>/, "") : svg.slice(end);
  return `${svg.slice(0, start)}\n${hardwareLink(link, body)}${remainder}`;
}

function linkModelBadge(svg, caption, { name, url, labelHalfWidth }) {
  const badge = svg.match(/<circle class="vid" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/);
  if (!badge || !caption.test(svg)) throw new Error(`Missing the ${name} illustration`);
  const [x, y, radius] = badge.slice(1).map(Number);
  // Keep the upper target clear of the arrows beside the badge.
  const badgeHalfWidth = radius + 4;
  const shoulder = labelHalfWidth - badgeHalfWidth;
  const hit = `M${x - badgeHalfWidth} ${y - badgeHalfWidth}h${badgeHalfWidth * 2}v${badgeHalfWidth * 2 + 1}h${shoulder}v38H${x - labelHalfWidth}v-38h${shoulder}Z`;
  const edge = [x - radius, y - radius, radius * 2, radius * 2, radius];
  return svg.replace(caption, (_, text) => hardwareLink({ name, url, hit, edge }, text));
}

function addJarvisLinks(svg) {
  const local = /<text x="([\d.]+)" y="([\d.]+)"([^>]+)>Smart Turn \+ Qwen3<\/text>/;
  const remote = /(<text x="([\d.]+)" y="([\d.]+)"[^>]*>Opus 5\.5<\/text>)\s*(<text\b[^>]*>Claude Code<\/text>)/;
  if (!local.test(svg) || !remote.test(svg)) throw new Error("Missing a model label in the Jarvis illustration");

  svg = svg.replace(local, (_, captionX, captionY, textStyle) => {
    const x = Number(captionX);
    const y = Number(captionY);
    const label = (content, offset, alignment) =>
      `<text x="${x + offset}" y="${y}"${textStyle.replace('text-anchor="middle"', `text-anchor="${alignment}"`)}>${content}</text>`;
    const smartTurn = hardwareLink({
      name: "Smart Turn",
      url: "https://github.com/pipecat-ai/smart-turn",
      hit: `M${x - 30} ${y - 76}h60v58H${x + 7}v23h-76v-23h39Z`,
      edge: [x - 26, y - 72, 52, 52, 26],
    }, label("Smart Turn", 5, "end"));
    const qwen = hardwareLink({
      name: "Qwen3",
      url: "https://github.com/QwenLM/Qwen3",
      hit: [x + 18, y - 18, 48, 23],
    }, label("Qwen3", 20, "start"));
    return `${smartTurn}${label("+", 12, "middle")}${qwen}`;
  });

  return svg.replace(remote, (_, opusLabel, captionX, captionY, codeLabel) => {
    const x = Number(captionX);
    const y = Number(captionY);
    const opus = hardwareLink({
      name: "Opus 5.5",
      url: "https://www.anthropic.com/claude-opus-5-5",
      hit: [x - 31, y - 76, 62, 80],
      edge: [x - 26, y - 72, 52, 52, 26],
    }, opusLabel);
    const code = hardwareLink({
      name: "Claude Code",
      url: "https://claude.com/product/claude-code",
      hit: [x - 40, y + 4, 80, 19],
    }, codeLabel.replace('class="d-muted"', 'class="d-muted hardware-caption"'));
    return opus + code;
  });
}

const hardwareDiagrams = new Set(["step1-rooms.svg", "step2-office.svg", "step3-phone.svg", "step4-location.svg"]);

export function addDiagramLinks(file, svg) {
  if (file === "step7-jarvis.svg") {
    return addJarvisLinks(svg).replace("</svg>", `${linkStyle}\n</svg>`);
  }

  if (file === "step5-voices.svg") {
    const caption = /(?:<a\b[^>]*>\s*)?(<text\b[^>]*>pyannote community-1<\/text>\s*<text\b[^>]*>on Mac Studio<\/text>)(?:\s*<\/a>)?/;
    svg = linkModelBadge(svg, caption, {
      name: "pyannote community-1",
      url: "https://huggingface.co/pyannote/speaker-diarization-community-1",
      labelHalfWidth: 77,
    });
    return svg.replace("</svg>", `${linkStyle}\n</svg>`);
  }

  if (file === "step6-timeline.svg") {
    const haikuLabel = /(<text\b[^>]*>Claude Haiku<\/text>\s*<text\b[^>]*>Sonnet for calls<\/text>)/;
    svg = linkModelBadge(svg, haikuLabel, {
      name: "Claude Haiku",
      url: "https://www.anthropic.com/claude/haiku",
      labelHalfWidth: 51,
    });

    const sqliteLabel = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>SQLite<\/text>\s*<text\b[^>]*>on Mac Studio<\/text>/;
    if (!sqliteLabel.test(svg)) throw new Error("Missing the SQLite illustration label");
    // Keep the cylinder hit area aligned when the diagram moves the label and drawing together.
    svg = svg.replace(sqliteLabel, (text, x, y) => hardwareLink({
      name: "SQLite",
      url: "https://sqlite.org/",
      hit: [x - 45, y - 130, 89, 152],
      edge: `M${x - 40} ${y - 116}a40 10 0 0 1 80 0v86a40 10 0 0 1-80 0Z`,
    }, text));
    return svg.replace("</svg>", `${linkStyle}\n</svg>`);
  }
  if (!hardwareDiagrams.has(file)) return svg;

  const studioLabel = svg.includes(">Mac Studio Ultra</text>") ? "Mac Studio Ultra" : "Mac Studio";
  svg = wrapIllustration(svg, "<!-- Mac Studio -->", studioLabel, {
    name: studioLabel, url: macStudio, hit: [668, 70, 184, 146], roleClass: "studio-link",
  });

  if (file === "step1-rooms.svg") {
    svg = wrapIllustration(svg, "<!-- ReSpeaker XVF3800: round board, 4 mics, 12-LED ring, USB-C, mute button -->", "ReSpeaker XVF3800", {
      name: "ReSpeaker XVF3800", url: "https://www.seeedstudio.com/ReSpeaker-XVF3800-USB-Mic-Array-p-6488.html", hit: [4, 6, 172, 131],
    });
    svg = wrapIllustration(svg, "<!-- Raspberry Pi Zero 2 W -->", "Raspberry Pi Zero 2 W", {
      name: "Raspberry Pi Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/", hit: [4, 139, 172, 110],
    });
  } else if (file === "step2-office.svg") {
    // The desk and speakers sit behind equipment that overlaps their edges.
    svg = svg.replace('<g id="d2-office-desk" aria-hidden="true">', '<g id="d2-office-desk">');
    const caption = /<text\b[^>]*>Office<\/text>/;
    const deskStart = svg.indexOf("<!-- Table structure sits behind the equipment. -->");
    const deskEnd = svg.indexOf("\n\n", deskStart);
    if (deskStart < 0 || deskEnd < 0 || !caption.test(svg)) throw new Error("Missing the office illustration");
    const [desk, leftSpeaker, rightSpeaker, ...accessories] = officeLinks;
    const rearLegs = svg.slice(deskStart, deskEnd).match(/<path id="d2-desk-rear-legs" d="([^"]+)"/)?.[1] ?? "";
    const outline = `${deskContour} ${rearLegs}`.trimEnd();
    svg = `${svg.slice(0, deskEnd)}\n${hardwareLink({ ...desk, hit: outline, edge: outline })}${svg.slice(deskEnd)}`;
    const speakers = [leftSpeaker, rightSpeaker];
    let speakerCount = 0;
    svg = svg.replace(/<use href="#d2-desk-speaker"[^>]*\/>/g, (artwork) => {
      const link = speakers[speakerCount++];
      return hardwareLink(link, artwork);
    });
    if (speakerCount !== speakers.length) throw new Error("Missing a speaker in the office illustration");
    svg = svg.replace(caption, (text) => `${accessories.map((link) => hardwareLink(link)).join("\n")}\n${text}`);
  } else if (file === "step3-phone.svg") {
    svg = wrapIllustration(svg, "<!-- iPhone running Lifelog -->", "iPhone", {
      name: "iPhone 16 Pro Max", url: "https://support.apple.com/en-us/121032", hit: [5, 29, 125, 268],
    });
  }

  return svg.replace("</svg>", `${linkStyle}\n</svg>`);
}
