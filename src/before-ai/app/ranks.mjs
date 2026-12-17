// Where a number stands on its own site: "top 2.3%". The tables come from tools/rank-tables.mjs.
// The page and the site's server (server/before-ai.mjs) both use this file.
import { TABLE } from "./rank-table.mjs";

// the share of a site's people with at least this number; null where the site has no table or the number is below it
export const shareOf = (stat) => {
  const table = TABLE[stat.key];
  if (stat.year || stat.marks || !table?.length || stat.value < table[0][0]) return null;
  const i = table.findIndex(([v]) => v > stat.value);
  if (i === -1) return table[table.length - 1][1]; // past the last point: at least that rare
  const [[v0, s0], [v1, s1]] = [table[i - 1], table[i]];
  if (!s1) return s0;
  const f = Math.log(stat.value / v0) / Math.log(v1 / v0);
  return Math.exp(Math.log(s0) + f * (Math.log(s1) - Math.log(s0)));
};

// only a rank worth showing, rounded toward modesty, never finer than 0.01%
export const SHOWN = 0.2;
export const topOf = (stat) => {
  const share = shareOf(stat);
  if (share === null || share > SHOWN) return null;
  const pct = share * 100, step = pct >= 10 ? 1 : pct >= 1 ? 0.1 : 10 ** Math.floor(Math.log10(pct));
  return `top ${Number(Math.max(0.01, Math.ceil(pct / step) * step).toPrecision(2))}%`;
};

// the stats as the ranked card draws them
export const ranked = (stats) => stats.map((s) => ({ ...s, top: topOf(s) }));

// the best rank on a card, for the post that goes with it
const WHERE = { github: "on GitHub", stackoverflow: "on Stack Overflow", npm: "on npm", leetcode: "on LeetCode", hackernews: "on Hacker News",
  typing: "at typing", pypi: "on PyPI", docker: "on Docker Hub", crates: "on crates.io", gems: "on RubyGems" };
export const bestRank = (stats) => {
  const best = stats.map((s) => ({ s, share: shareOf(s) })).filter((r) => r.share !== null && r.share <= SHOWN).sort((a, b) => a.share - b.share)[0];
  return best ? `${topOf(best.s)} ${WHERE[best.s.key]}` : null;
};
