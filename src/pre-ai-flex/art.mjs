// How a card looks: the one place it is laid out and drawn.
// The page draws with it on a canvas; the link-preview server (the secrets repo, src/server/pre-ai-flex/art.ts)
// runs a verbatim copy against an SVG surface. Change it here, then copy it there.
//
// 1200×630 is the link-preview shape, and X shows it uncropped in the feed. A phone shows it about
// 345px wide, so nothing is set smaller than 26px. The only colour comes from the sites themselves:
// their marks, Stack Overflow's medals and GitHub's own graph.

// each site as the card shows it, in the card's order. `toDate` is the wording when the number is today's total
// rather than the total from before ChatGPT
export const MARKS = {
  github: {
    title: "stars",
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  stackoverflow: {
    title: "reputation", toDate: "reputation to date", color: "#f48024",
    icon: "M15.725 0l-1.72 1.277 6.39 8.588 1.716-1.277L15.725 0zm-3.94 3.418l-1.369 1.644 8.225 6.85 1.369-1.644-8.225-6.85zm-3.15 4.465l-.905 1.94 9.702 4.517.904-1.94-9.701-4.517zm-1.85 4.86l-.44 2.093 10.473 2.201.44-2.092-10.473-2.203zM1.89 15.47V24h19.19v-8.53h-2.133v6.397H4.021v-6.396H1.89zm4.265 2.133v2.13h10.66v-2.13H6.154Z",
  },
  npm: {
    title: "downloads", color: "#cb3837",
    icon: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z",
  },
  leetcode: {
    title: "problems solved", toDate: "solved to date", color: "#ffa116",
    icon: "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z",
  },
  hackernews: {
    title: "karma", toDate: "karma to date", color: "#ff6600",
    icon: "M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z",
  },
  typing: {
    title: "words per minute", color: "#e2b714",
    icon: "M3.5 5A3.5 3.5 0 0 0 0 8.5v7A3.5 3.5 0 0 0 3.5 19h17a3.5 3.5 0 0 0 3.5-3.5v-7A3.5 3.5 0 0 0 20.5 5zM4 8h2v2H4zM8 8h2v2H8zM12 8h2v2h-2zM16 8h4v2h-4zM4 14h2v2H4zM8 14h8v2H8zM18 14h2v2h-2z",
  },
};

export const W = 1200, H = 630;
const M = 60, INNER = W - 2 * M;
const ADDRESS = "dthree.me/pre-ai-flex";
const FONT = 'Geist, "Helvetica Neue", Arial, sans-serif';
const MEDALS = ["#e6ad00", "#9a9ea4", "#b97a48"];
const THEMES = {
  light: { ground: "#ffffff", ink: "#0c0d0f", muted: "#63666c", graph: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"] },
  dark: { ground: "#0f1012", ink: "#f5f5f3", muted: "#94969c", graph: ["#1d1f22", "#0e4429", "#006d32", "#26a641", "#39d353"] },
};
const CAP_HEIGHT = 0.71, COMMA = 0.17; // of Geist's figures: how tall they stand, how far a comma hangs
const GRAPH = { pitch: INNER / 53 + 0.07, gap: 4 };
GRAPH.height = GRAPH.pitch * 7 - GRAPH.gap;

const full = (n) => Math.round(n).toLocaleString("en-US");
const compact = (n) => {
  const [div, suffix] = n >= 1e12 ? [1e12, "T"] : n >= 1e9 ? [1e9, "B"] : [1e6, "M"];
  const v = n / div, places = v >= 100 ? 1 : v >= 10 ? 10 : 100; // three figures, never rounded up
  return `${Math.floor(v * places) / places}${suffix}`;
};
export const show = (n, short) => (short && n >= 1e6 ? compact(n) : full(n));

const setFont = (ctx, size, weight = 600, tracking = 0) => {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.letterSpacing = `${tracking * size}px`;
};
const figures = (ctx, size) => setFont(ctx, size, 600, -0.05);
// tracking adds a trailing gap after the last letter; leave it out of every measurement
const widthOf = (ctx, str, size, tracking) => ctx.measureText(str).width - tracking * size;

// ── labels: the site's mark, then words and/or medals ───────────────────
const labelParts = (ctx, stat, size, roomy) => {
  setFont(ctx, size, 500, -0.01);
  const parts = [{ kind: "mark", w: size * 1.02, after: size * 0.36 }];
  if (!stat.medals || roomy) parts.push({ kind: "word", str: stat.title, w: ctx.measureText(stat.title).width, after: size * 0.8 });
  (stat.medals ?? []).forEach((n, i) => {
    if (!n) return;
    parts.push({ kind: "dot", color: MEDALS[i], w: size * 0.5, after: size * 0.24 });
    parts.push({ kind: "word", str: full(n), w: ctx.measureText(full(n)).width, after: size * 0.5 });
  });
  const width = parts.reduce((sum, p, i) => sum + p.w + (i < parts.length - 1 ? p.after : 0), 0);
  return { parts, width };
};

const drawLabel = (ctx, stat, x, y, size, roomy, theme, icon) => {
  let at = x;
  for (const p of labelParts(ctx, stat, size, roomy).parts) {
    if (p.kind === "mark") {
      ctx.save();
      ctx.translate(at, y - size * 0.355 - p.w / 2);
      ctx.scale(p.w / 24, p.w / 24);
      ctx.fillStyle = stat.color ?? theme.ink;
      ctx.fill(icon(stat.icon), "evenodd");
      ctx.restore();
    } else if (p.kind === "dot") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(at + p.w / 2, y - size * 0.34, p.w / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = theme.muted;
      ctx.fillText(p.str, at, y);
    }
    at += p.w + p.after;
  }
};

// ── layout: stats in, positions out ─────────────────────────────────────
// Two arrangements. With a few stats and no graph, each number gets its own full-width line.
// Otherwise they sit in columns, in rows that always reach both edges (so five is two over three).
const ROWS = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [2, 3], 6: [3, 3] };
const ROWS_OVER_GRAPH = { ...ROWS, 4: [4] };
const TOP = 122; // the title's space

// the largest size at which every number fits; millions shorten only when that buys real size
const fitFigures = (ctx, stats, room, cap, patience = 0.8) => {
  const at = (short) => {
    figures(ctx, 100);
    return Math.min(cap, (room / Math.max(...stats.map((s) => widthOf(ctx, show(s.value, short), 100, -0.05)))) * 100);
  };
  const long = at(false);
  return long >= cap * patience ? { size: long, short: false } : { size: at(true), short: true };
};

const fitLabel = (ctx, stats, room, cap, roomy) =>
  Math.min(cap, (room / Math.max(...stats.map((s) => labelParts(ctx, s, 100, roomy).width))) * 100);

const lines = (ctx, stats) => {
  const n = stats.length, bottom = H - M + 2;
  const label = 38, widest = Math.max(...stats.map((s) => labelParts(ctx, s, label, false).width));
  const gap = n === 2 ? 56 : 42;
  const cap = (bottom - TOP - 34 - gap * (n - 1)) / n / CAP_HEIGHT;
  const { size, short } = fitFigures(ctx, stats, INNER - widest - 48, cap);
  const step = size * CAP_HEIGHT + gap;
  return stats.map((stat, i) => {
    const y = bottom - step * (n - 1 - i);
    return { stat, short, size, label, roomy: false, x: M, y, labelX: W - M - labelParts(ctx, stat, label, false).width, labelY: y };
  });
};

const columns = (ctx, stats, hasGraph) => {
  const n = stats.length, rows = (hasGraph ? ROWS_OVER_GRAPH : ROWS)[n];
  const bottom = hasGraph ? H - M - GRAPH.height - 36 : H - M;
  const space = bottom - TOP - (hasGraph ? 8 : 36);
  const between = hasGraph ? 24 : 40;
  const blocks = [];
  let used = 0;
  for (const count of rows) {
    const group = stats.slice(used, used + count);
    used += count;
    const width = INNER / count, roomy = count < 3;
    const label = fitLabel(ctx, group, width - (count === 4 ? 46 : 24), n === 1 ? 44 : count === 2 ? 34 : 31, roomy);
    const tail = label * 0.22;
    // the label clears the figures' hanging commas
    const rowCap = ((space - (rows.length - 1) * between) / rows.length - label * 1.08 - tail) / (CAP_HEIGHT + COMMA);
    const cap = !hasGraph ? rowCap : rows.length > 1 ? Math.min(88, rowCap) : rowCap * 0.9;
    const { size, short } = fitFigures(ctx, group, width - (count === 1 ? 0 : count === 2 ? 60 : 36), cap, n === 1 ? 0.4 : 0.8);
    blocks.push({ group, width, roomy, label, tail, size, short });
  }
  // an even grid reads as one table, so its rows share a size
  if (blocks.every((b) => b.group.length === blocks[0].group.length)) {
    const size = Math.min(...blocks.map((b) => b.size)), label = Math.min(...blocks.map((b) => b.label));
    for (const b of blocks) Object.assign(b, { size, label });
  }
  for (const b of blocks) {
    b.below = Math.max(b.label * 1.5, b.size * COMMA + b.label * 1.08);
    b.height = b.size * CAP_HEIGHT + b.below + b.tail;
  }
  const total = blocks.reduce((sum, b) => sum + b.height, 0);
  const gap = rows.length > 1 ? Math.min(hasGraph ? 34 : 84, (space - total) / (rows.length - 1)) : 0;
  // with a graph the numbers float evenly between title and graph; without one they stand on the bottom margin
  let y = bottom - total - gap * (rows.length - 1);
  if (hasGraph) y -= (y - (TOP + 8)) / 2;
  const cells = [];
  for (const b of blocks) {
    b.group.forEach((stat, i) => {
      const x = M + b.width * i, base = y + b.size * CAP_HEIGHT;
      cells.push({ stat, short: b.short, size: b.size, label: b.label, roomy: b.roomy, x, y: base, labelX: x, labelY: base + b.below });
    });
    y += b.height + gap;
  }
  return cells;
};

// where the graph's years start: one under the numbers, or all of them filling a card without numbers
export const graphRows = (graph, alone) => {
  if (!graph) return [];
  if (!alone) return [{ weeks: graph.weeks, y: H - M - GRAPH.height }];
  const n = graph.years.length, gap = 16;
  const tall = n * GRAPH.height + (n - 1) * gap, top = TOP + (H - M - TOP - tall) * (n === 1 ? 0.5 : 1);
  return graph.years.map((weeks, i) => ({ weeks, y: top + i * (GRAPH.height + gap) }));
};

export const layout = (ctx, stats, hasGraph) => !stats.length ? [] :
  !hasGraph && (stats.length === 2 || stats.length === 3) ? lines(ctx, stats) : columns(ctx, stats, hasGraph);

// ── drawing ─────────────────────────────────────────────────────────────
// `icon` turns an SVG path into whatever this surface fills: a Path2D in browsers
export const paint = (ctx, scene, icon) => {
  const theme = THEMES[scene.theme];
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  ctx.fillStyle = theme.ground;
  ctx.fillRect(0, 0, W, H);

  setFont(ctx, 27, 500, 0);
  const address = ctx.measureText(ADDRESS).width;
  ctx.fillStyle = theme.muted;
  ctx.fillText(ADDRESS, W - M - address, 88);

  // the name in ink, the rest quieter; a long name shrinks to keep clear of the address
  const { who, rest } = scene.title;
  let size = 46;
  setFont(ctx, size, 600, -0.03);
  const wide = ctx.measureText(who + rest).width, room = INNER - address - 48;
  if (wide > room) { size *= room / wide; setFont(ctx, size, 600, -0.03); }
  ctx.fillStyle = theme.ink;
  ctx.fillText(who, M, 88);
  ctx.fillStyle = theme.muted;
  ctx.fillText(rest, M + ctx.measureText(who).width, 88);

  for (const { weeks, y: top, alpha } of scene.graphs) {
    const side = GRAPH.pitch - GRAPH.gap;
    ctx.globalAlpha = alpha;
    weeks.forEach((week, w) => week.forEach((level, d) => {
      if (level === null) return;
      ctx.fillStyle = theme.graph[level];
      ctx.beginPath();
      ctx.roundRect(M + w * GRAPH.pitch, top + d * GRAPH.pitch, side, side, 3);
      ctx.fill();
    }));
  }

  for (const c of scene.cells) {
    ctx.globalAlpha = c.alpha;
    figures(ctx, c.size);
    ctx.fillStyle = theme.ink;
    // each figure carries its own space on the left; set the ink itself on the margin
    const bearing = ctx.measureText(show(c.stat.value, c.short)).actualBoundingBoxLeft;
    ctx.fillText(show(c.value, c.short), c.x + bearing, c.y);
    drawLabel(ctx, c.stat, c.labelX, c.labelY, c.label, c.roomy, theme, icon);
  }
  ctx.globalAlpha = 1;
};


// the whole card at rest, with nothing moving
export const still = (ctx, { stats, title, graph, theme }) => ({
  title, theme,
  cells: layout(ctx, stats, Boolean(graph)).map((c) => ({ ...c, value: c.stat.value, alpha: 1 })),
  graphs: graphRows(graph, !stats.length).map((g) => ({ ...g, alpha: 1 })),
});
