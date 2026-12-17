// The card on the page is one canvas: what you see is the exact image you share.
import { W, H, graphRows, layout, paint, rank } from "./art.mjs";
import { ranked } from "./ranks.mjs";

const SCALE = 2;

// ── the live card: eases from whatever is showing to the next arrangement ─
// the same year keeps its place in the animation when it moves between arrangements
const weekId = (weeks) => weeks.flat().join("");
const MOVES = ["x", "y", "size", "label", "labelX", "labelY", "value", "alpha"];
export const createCard = (canvas) => {
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const ease = (t) => 1 - (1 - t) ** 4;
  const mix = (a, b, t) => a + (b - a) * t;
  let shown = null, frameId = 0, finish = null;

  const toPath = (d) => new Path2D(d);
  const run = (step) => {
    finish = null;
    if (calm.matches || document.hidden || !shown) { step(1); return; }
    finish = () => { cancelAnimationFrame(frameId); finish = null; step(1); };
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 600));
      step(t);
      if (t < 1) frameId = requestAnimationFrame(tick); else finish = null;
    };
    frameId = requestAnimationFrame(tick);
  };

  // the portrait card only performs when it arrives or its numbers change, not on every letter of a name
  const renderPortrait = (scene) => {
    const told = JSON.stringify([scene.stats.map((s) => [s.key, s.value]), scene.ghost]);
    const fresh = shown?.format !== "portrait" || shown.told !== told;
    run((t) => {
      shown = { ...scene, told, cells: [], graphs: [], grown: fresh ? ease(t) : 1 };
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      paint(ctx, shown, toPath);
    });
  };

  const render = (scene) => {
    const { stats, title, graph, ghost, theme, titled } = scene;
    cancelAnimationFrame(frameId);
    if (scene.format === "portrait") return renderPortrait(scene);
    const alpha = ghost ? 0.14 : 1;
    const cells = layout(ctx, scene.format === "ranked" && !ghost ? ranked(stats) : stats, Boolean(graph)).map((c) => ({ ...c, value: c.stat.value, alpha }));
    const before = new Map((shown && !shown.ghost ? shown.cells : []).map((c) => [c.stat.key, c]));
    const from = cells.map((c) => before.get(c.stat.key) ?? { ...c, y: c.y + 14, labelY: c.labelY + 14, value: c.value * 0.5, alpha: 0 });
    const graphs = graphRows(graph, !stats.length).map((g) => ({ ...g, alpha: ghost ? 0.7 : 1 }));
    const graphsFrom = graphs.map((g) => {
      const old = shown?.ghost === ghost ? shown.graphs.find((o) => o.id === weekId(g.weeks)) : null;
      return old ?? { y: g.y, alpha: 0 };
    });
    const step = (t) => {
      const e = ease(t);
      shown = {
        title, ghost, theme, tier: !titled || ghost || !stats.length ? null : rank(stats),
        graphs: graphs.map((g, i) => ({ ...g, id: weekId(g.weeks), y: mix(graphsFrom[i].y, g.y, e), alpha: mix(graphsFrom[i].alpha, g.alpha, e) })),
        cells: cells.map((c, i) => (t === 1 ? c : { ...c, ...Object.fromEntries(MOVES.map((k) => [k, mix(from[i][k], c[k], e)])) })),
      };
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      paint(ctx, shown, toPath);
    };
    run(step);
  };

  // asked for mid-move, the image is of where the card is going
  const toBlob = () => { finish?.(); return new Promise((resolve) => canvas.toBlob(resolve, "image/png")); };
  return { render, toBlob };
};

export const fontsReady = () => Promise.race([
  Promise.all([document.fonts.load("600 80px Geist"), document.fonts.load("500 30px Geist")]),
  new Promise((resolve) => setTimeout(resolve, 2500)),
]).catch(() => {});
