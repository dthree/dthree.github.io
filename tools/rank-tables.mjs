// Builds src/before-ai/app/rank-table.mjs: for each site, how many of its people reach a number.
// Run it now and then: GITHUB_TOKEN=$(gh auth token) node tools/rank-tables.mjs
// Each table is pairs of [number, share of the site's people at or above it], smallest number first.
import { writeFileSync } from "node:fs";

const UA = "dthree.me before-ai rank tables (https://dthree.me/before-ai/)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getJson = async (url, headers = {}, tries = 4) => {
  for (let i = 0; ; i++) {
    const res = await fetch(url, { headers: { "user-agent": UA, ...headers } });
    if (res.ok) return res.json();
    if (i === tries - 1) throw new Error(`${res.status} from ${url}`);
    await sleep(2000 * (i + 1));
  }
};
const LADDER = (top) => [1, 2, 5].flatMap((m) => [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10].map((p) => m * p)).filter((v) => v <= top).sort((a, b) => a - b);
const round = (share) => Number(share.toPrecision(3));

// ── Stack Overflow: the site counts its own users ───────────────────────
const stackoverflow = async () => {
  const api = "https://api.stackexchange.com/2.3";
  const { items: [{ total_users: everyone }] } = await getJson(`${api}/info?site=stackoverflow`);
  const out = [];
  for (const v of LADDER(1e6)) {
    const { total } = await getJson(`${api}/users?site=stackoverflow&sort=reputation&min=${v}&filter=total`);
    out.push([v, round(total / everyone)]);
    await sleep(1500); // the API throttles quick callers
  }
  return out;
};

// ── GitHub: repositories with at least that many stars, among accounts with a repository ─
// One repository per person is the approximation: most people's stars sit in one project.
const github = async () => {
  const headers = { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" };
  const everyone = (await getJson("https://api.github.com/search/users?q=type:user+repos:%3E0&per_page=1", headers)).total_count;
  const out = [];
  for (const v of LADDER(5e5)) {
    const { total_count } = await getJson(`https://api.github.com/search/repositories?q=stars:%3E%3D${v}&per_page=1`, headers);
    out.push([v, round(Math.min(1, total_count / everyone))]);
    await sleep(2500); // search allows 30 a minute
  }
  return out;
};

// ── PyPI and RubyGems: every project's downloads, in ClickHouse's public copy ─
const clickhouse = async (sql) => {
  const res = await fetch("https://sql-clickhouse.clickhouse.com/?user=demo&default_format=JSONCompact", { method: "POST", body: sql });
  if (!res.ok) throw new Error(`${res.status} from ClickHouse: ${await res.text()}`);
  return (await res.json()).data;
};
const shares = async (inner, top) => {
  const ladder = LADDER(top);
  const [[count, ...over]] = await clickhouse(`SELECT count(), ${ladder.map((v) => `countIf(t >= ${v})`).join(", ")} FROM (${inner})`);
  return ladder.map((v, i) => [v, round(Number(over[i]) / Number(count))]);
};
const pypi = () => shares("SELECT project, sum(count) AS t FROM pypi.pypi_downloads_per_day GROUP BY project", 1e11);
const gems = () => shares("SELECT name, max(total_downloads) AS t FROM rubygems.daily_downloads GROUP BY name", 1e10);

// ── npm, Docker Hub, crates.io: ecosyste.ms ranks every package by downloads ─
// Reading the package at rank r gives one point: r packages have at least its downloads. Divided by the
// registry's publishers (npm, Docker) or packages (crates.io). npm counts last month, so a month is scaled to
// two years, about what a package's lifetime total comes to.
const registry = async (name, per = "packages_count", scale = 1) => {
  const base = `https://packages.ecosyste.ms/api/v1/registries/${name}`;
  const info = await getJson(base);
  const everyone = per === "packages_count" ? info.packages_count : info[per];
  const out = [];
  for (const rank of LADDER(info.packages_count)) {
    const [pkg] = await getJson(`${base}/packages?per_page=1&page=${rank}&sort=downloads&order=desc`);
    if (!pkg?.downloads) break;
    out.push([pkg.downloads * scale, round(Math.min(1, rank / everyone))]);
    await sleep(400);
  }
  // smallest number first, and a number that repeats keeps its widest share
  return [...new Map(out.reverse()).entries()].sort((a, b) => a[0] - b[0]);
};
const npm = () => registry("npmjs.org", "maintainers_count", 24);
const docker = () => registry("hub.docker.com", "namespaces_count");
const crates = () => registry("crates.io");

// ── Hacker News: a sample of everything ever posted, each poster weighed by how much they post ─
const hackernews = async (items = 4000) => {
  const api = "https://hacker-news.firebaseio.com/v0";
  const max = await getJson(`${api}/maxitem.json`);
  const ids = Array.from({ length: items }, () => 1 + Math.floor(Math.random() * max));
  const authors = new Set();
  const users = [];
  const run = async (jobs, size = 40) => { let next = 0; await Promise.all(Array.from({ length: size }, async () => { while (next < jobs.length) await jobs[next++](); })); };
  await run(ids.map((id) => async () => { const it = await getJson(`${api}/item/${id}.json`).catch(() => null); if (it?.by) authors.add(it.by); }));
  await run([...authors].map((by) => async () => { const u = await getJson(`${api}/user/${by}.json`).catch(() => null); if (u) users.push({ karma: u.karma, weight: 1 / Math.max(1, u.submitted?.length ?? 1) }); }));
  const total = users.reduce((s, u) => s + u.weight, 0);
  return LADDER(5e5).map((v) => [v, round(users.filter((u) => u.karma >= v).reduce((s, u) => s + u.weight, 0) / total)]).filter(([, s]) => s > 0);
};

// ── LeetCode: profiles carry a global rank; LeetCode ranks everyone past 5,000,000 as 5,000,001 ─
// A sample of public profiles maps problems solved to rank; shares are of those five million.
const NAMES = ["alex", "david", "john", "sam", "chris", "kevin", "jason", "eric", "ryan", "daniel", "michael", "tom", "james", "brian", "andrew", "steven", "mark", "paul", "peter", "jack", "leo", "max", "ben", "nick", "adam", "henry", "lucas", "ethan", "noah", "liam", "anna", "emma", "lisa", "amy", "kate", "sara", "rahul", "amit", "rohit", "ankit", "vikas", "arjun", "wei", "li", "zhang", "wang", "chen", "yang", "kim", "park", "lee", "votrubac", "uwi", "awice", "neal_wu", "lee215", "jianchao-li", "stefanpochmann", "dbabichev", "hiepit", "cpcs", "larryleizhou"];
const leetcode = async () => {
  const pairs = [];
  for (const n of NAMES) {
    const d = await getJson(`https://leetcode-stats.tashif.codes/${n}`, {}, 2).catch(() => null);
    if (d?.status === "success" && d.totalSolved > 0 && d.ranking < 5e6) pairs.push([d.totalSolved, d.ranking]);
  }
  pairs.sort((a, b) => a[0] - b[0]);
  // a rank can only improve as the count grows
  const out = [];
  for (const [solved, ranking] of pairs) {
    const best = Math.min(ranking, ...pairs.filter(([s]) => s <= solved).map(([, r]) => r));
    out.push([solved, round(best / 5e6)]);
  }
  return [...new Map(out).entries()];
};

// ── typing speed: published figures, not ours ───────────────────────────
// Dhakal et al., "Observations on Typing from 136 Million Keystrokes" (Aalto University, CHI 2018):
// 168,000 typists averaged 51.56 words a minute, standard deviation 20.20.
const typing = () => {
  const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
  const above = (v) => 0.5 * (1 - erf((v - 51.56) / (20.2 * Math.SQRT2)));
  return Array.from({ length: 33 }, (_, i) => 40 + i * 5).map((v) => [v, round(above(v))]);
};

const SITES = { stackoverflow, github, npm, leetcode, hackernews, typing, pypi, docker, crates, gems };
// name sites to rebuild only those; the rest keep what the file already has
const only = process.argv.slice(2);
const file = new URL("../src/before-ai/app/rank-table.mjs", import.meta.url);
const table = await import(file).then((m) => m.TABLE).catch(() => ({}));
for (const [key, build] of Object.entries(SITES)) {
  if (only.length && !only.includes(key)) continue;
  try { table[key] = (await build()).filter(([, share]) => share > 0); console.error(key, table[key].length, "points"); } catch (e) { console.error(key, "failed:", e.message); }
}
const at = new Date().toISOString().slice(0, 10);
writeFileSync(file,
  `// Made by tools/rank-tables.mjs on ${at}; do not edit by hand.\n// Per site: [number, share of its people at or above it], smallest number first.\nexport const TABLE = ${JSON.stringify(table)};\n`);
