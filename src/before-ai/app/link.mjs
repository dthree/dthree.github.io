// A card as one line of text. It holds only what the card shows: no handles, no hidden rows, and no name on an
// anonymous card. A short link stores this line on the server; a long link carries it in the address.
// The page and the site's server (server/before-ai.mjs) both use this file.
import { MARKS } from "./art.mjs";

const SHORT = { github: "gh", stackoverflow: "so", npm: "npm", leetcode: "lc", hackernews: "hn", typing: "wpm",
  pypi: "py", docker: "dk", crates: "cr", gems: "rb", dribbble: "dr", codepen: "cp" };
const CELLS = 53 * 7, YEAR_BYTES = Math.ceil(CELLS / 3), EMPTY = 5; // three squares to a byte; 5 = no square
export const NAME_LIMIT = 40;

const pack = (years) => {
  const bytes = years.flatMap((weeks) => {
    const cells = weeks.flat().map((level) => level ?? EMPTY);
    return Array.from({ length: YEAR_BYTES }, (_, i) => [0, 1, 2].reduce((sum, j) => sum * 6 + (cells[i * 3 + j] ?? EMPTY), 0));
  });
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

const unpack = (text) => {
  if (!/^[\w-]+$/.test(text) || text.length > 500) return null;
  let raw;
  try { raw = atob(text.replace(/-/g, "+").replace(/_/g, "/")); } catch { return null; }
  const years = raw.length / YEAR_BYTES;
  if (![1, 2, 3].includes(years)) return null;
  const cells = [...raw].flatMap((c) => { const b = c.charCodeAt(0); return [Math.floor(b / 36), Math.floor(b / 6) % 6, b % 6]; });
  return Array.from({ length: years }, (_, y) => Array.from({ length: 53 }, (_, w) => Array.from({ length: 7 }, (_, d) => {
    const level = cells[y * YEAR_BYTES * 3 + w * 7 + d];
    return level >= EMPTY ? null : level;
  })));
};

export const encode = ({ name, theme, format, titled = true, stats, graph }) => {
  const query = new URLSearchParams();
  if (name) query.set("n", name);
  for (const { key, value, toDate, medals, year, month } of stats) {
    if (year) { query.set(SHORT[key], `${value}${String(month).padStart(2, "0")}j`); continue; }
    query.set(SHORT[key], `${value}${toDate ? "d" : ""}${medals ? `.${medals.join(".")}` : ""}`);
  }
  if (graph) query.set("g", pack(stats.length ? [graph.weeks] : graph.years));
  if (theme === "light") query.set("t", "l");
  if (format === "portrait") query.set("f", "p");
  if (format === "ranked") query.set("f", "r");
  if (!titled) query.set("r", "0");
  return query.toString();
};

// null unless the query describes a card this page could have made
export const decode = (query) => {
  const name = (query.get("n") ?? "").trim();
  if ([...name].length > NAME_LIMIT) return null;
  const stats = [];
  for (const key of Object.keys(MARKS)) {
    const text = query.get(SHORT[key]);
    if (text === null) continue;
    const joined = key === "hackernews" && text.match(/^(20[01]\d|202[0-2])(0[1-9]|1[0-2])j$/);
    if (joined) { stats.push(dress(key, { value: Number(joined[1]), year: true, month: Number(joined[2]) })); continue; }
    const m = text.match(/^(\d{1,15})(d?)(?:\.(\d{1,6})\.(\d{1,6})\.(\d{1,6}))?$/);
    if (!m || !Number(m[1]) || (m[3] && key !== "stackoverflow")) return null;
    stats.push(dress(key, { value: Number(m[1]), toDate: Boolean(m[2]), medals: m[3] ? m.slice(3).map(Number) : null }));
  }
  const g = query.get("g"), years = g === null ? null : unpack(g);
  if (g !== null && !years) return null;
  if (!stats.length && !years) return null;
  return { name, stats, graph: years && { weeks: years[years.length - 1], years }, theme: query.get("t") === "l" ? "light" : "dark", format: { p: "portrait", r: "ranked" }[query.get("f")] ?? "wide", titled: query.get("r") !== "0" };
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// a number as the card draws it
export const dress = (key, stat) => {
  const { title, toDate, color, icon } = MARKS[key];
  return { ...stat, key, color, icon, title: stat.year ? `joined in ${MONTHS[stat.month - 1]}` : stat.toDate && toDate ? toDate : title };
};

export const titleFor = (name) => ({ who: name || "Me,", rest: " before AI" });
