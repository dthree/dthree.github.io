// Where each number comes from. Every source takes a handle or profile link and answers with
// { name, value, medals?, graph?, dated, toDate? }. `dated` means the number is from before CUTOFF;
// `toDate` means it is today's total and the card has to say so.
// All of these are public endpoints that allow calls straight from the browser; there is no backend.
const CUTOFF = "2022-11-30"; // the day ChatGPT launched
const CUTOFF_SECONDS = Date.UTC(2022, 11, 1) / 1000;
const DAY = 86400000;

class NotFound extends Error {}

const getJson = async (url, signal) => {
  const res = await fetch(url, { signal });
  if (res.status === 404) throw new NotFound();
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res.json();
};

// runs jobs a few at a time, so a prolific npm author doesn't fire hundreds of requests at once
const pool = async (jobs, size = 6) => {
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, jobs.length) }, async () => {
    while (next < jobs.length) {
      const i = next++;
      out[i] = await jobs[i]();
    }
  }));
  return out;
};

const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);
const decode = (html) => new DOMParser().parseFromString(html, "text/html").documentElement.textContent;

// ── GitHub ──────────────────────────────────────────────────────────────
// up to three of the busiest 53-week stretches before the cutoff, as columns of seven levels
// (null = after the cutoff). `weeks` is the busiest; `years` is all of them, oldest first.
const busiestYears = (days) => {
  const counts = new Map(days.map((d) => [d.date, d.count]));
  const end = Date.parse(CUTOFF);
  const lastSunday = end - new Date(end).getUTCDay() * DAY;
  const first = Date.parse(days[0].date);
  const weeks = [];
  for (let sunday = lastSunday; sunday > first - 7 * DAY || weeks.length < 53; sunday -= 7 * DAY) {
    weeks.unshift({
      sunday,
      days: Array.from({ length: 7 }, (_, d) => {
        const ms = sunday + d * DAY;
        return ms > end ? null : counts.get(isoDay(ms)) ?? 0;
      }),
    });
  }
  const sums = weeks.map((w) => w.days.reduce((a, b) => a + (b ?? 0), 0));
  const totals = sums.slice(0, sums.length - 52).map((_, i) => sums.slice(i, i + 53).reduce((a, b) => a + b, 0));
  const starts = [];
  while (starts.length < 3) {
    let pick = -1;
    totals.forEach((total, i) => {
      if (starts.every((s) => Math.abs(s - i) >= 53) && total > 0 && total >= (totals[pick] ?? 0)) pick = i;
    });
    // a nearly empty year would only water down the busy ones
    if (pick < 0 || (starts.length && totals[pick] < totals[starts[0]] * 0.15)) break;
    starts.push(pick);
  }
  if (!starts.length) return null;
  const yearAt = (start) => weeks.slice(start, start + 53).map((w) => w.days);
  const active = yearAt(starts[0]).flat().filter((c) => c > 0).sort((a, b) => a - b);
  const cut = [0.25, 0.5, 0.75].map((q) => active[Math.floor(q * (active.length - 1))]);
  const level = (c) => (c === null ? null : c === 0 ? 0 : 1 + cut.filter((t) => c > t).length);
  const levels = (start) => yearAt(start).map((days) => days.map(level));
  return { weeks: levels(starts[0]), years: [...starts].sort((a, b) => a - b).map(levels) };
};

// stars on repos they own that existed before the cutoff; GitHub only gives today's star counts cheaply
const ownedRepos = async (user, signal) => {
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await getJson(`https://api.github.com/users/${user}/repos?type=owner&per_page=100&page=${page}`, signal);
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos.filter((r) => r.created_at.slice(0, 10) <= CUTOFF);
};

// the graph is a picture, not a claim: no count is shown, and the card does without it if this fails
const contributionGraph = async (user, signal) => {
  try {
    const data = await getJson(`https://github-contributions-api.jogruber.de/v4/${user}?y=all`, signal);
    const days = data.contributions.filter((d) => d.date <= CUTOFF).sort((a, b) => (a.date < b.date ? -1 : 1));
    return days.length ? busiestYears(days) : null;
  } catch (error) {
    if (error.name === "AbortError") throw error;
    console.warn("[before-ai] contribution graph unavailable", error);
    return null;
  }
};

const github = async ({ handle }, signal) => {
  const user = encodeURIComponent(handle);
  const [repos, graph] = await Promise.all([ownedRepos(user, signal), contributionGraph(user, signal)]);
  return {
    name: handle, dated: false, toDate: true, graph,
    value: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
  };
};

// ── Stack Overflow ──────────────────────────────────────────────────────
const SO = "https://api.stackexchange.com/2.3";
const MAX_HISTORY_PAGES = 10;

// rep earned after the cutoff, newest first; null when there is too much history to walk
const repSinceCutoff = async (id, signal) => {
  let sum = 0;
  for (let page = 1; page <= MAX_HISTORY_PAGES; page++) {
    const { items, has_more } = await getJson(`${SO}/users/${id}/reputation-history?site=stackoverflow&pagesize=100&page=${page}`, signal);
    const recent = items.filter((i) => i.creation_date >= CUTOFF_SECONDS);
    sum += recent.reduce((a, i) => a + i.reputation_change, 0);
    if (recent.length < items.length || !has_more) return sum;
  }
  return null;
};

const medalsAtCutoff = async (user, signal) => {
  const medals = { ...user.badge_counts };
  const [timeline, badges] = await Promise.all([
    getJson(`${SO}/users/${user.user_id}/timeline?site=stackoverflow&pagesize=100&fromdate=${CUTOFF_SECONDS}`, signal),
    getJson(`${SO}/users/${user.user_id}/badges?site=stackoverflow&pagesize=100&sort=awarded&order=desc`, signal),
  ]);
  if (timeline.has_more) return null;
  const rank = new Map(badges.items.map((b) => [b.badge_id, b.rank]));
  for (const event of timeline.items) {
    if (event.timeline_type !== "badge") continue;
    if (!rank.has(event.badge_id)) return null;
    medals[rank.get(event.badge_id)]--;
  }
  return medals;
};

const stackoverflow = async ({ handle, id }, signal) => {
  let user;
  if (id) {
    user = (await getJson(`${SO}/users/${id}?site=stackoverflow`, signal)).items[0];
  } else {
    const { items } = await getJson(`${SO}/users?site=stackoverflow&order=desc&sort=reputation&pagesize=100&inname=${encodeURIComponent(handle)}`, signal);
    user = items.find((u) => decode(u.display_name).toLowerCase() === handle.toLowerCase());
  }
  if (!user) throw new NotFound();
  const since = await repSinceCutoff(user.user_id, signal);
  const medals = since === null ? null : await medalsAtCutoff(user, signal);
  const dated = since !== null && medals !== null;
  const { gold, silver, bronze } = dated ? medals : user.badge_counts;
  return {
    name: decode(user.display_name), dated,
    // everyone starts at 1, which isn't a flex
    value: dated ? (user.reputation - since <= 1 ? 0 : user.reputation - since) : user.reputation,
    toDate: !dated,
    medals: gold + silver + bronze > 0 ? [gold, silver, bronze] : null,
  };
};

// ── npm ─────────────────────────────────────────────────────────────────
const NPM_START = Date.parse("2015-01-10"); // npm's download counts begin here
const npmWindows = (days) => {
  const out = [], end = Date.parse(CUTOFF);
  for (let from = NPM_START; from <= end; from += days * DAY) {
    out.push(`${isoDay(from)}:${isoDay(Math.min(end, from + (days - 1) * DAY))}`);
  }
  return out;
};

const maintainedPackages = async (handle, signal) => {
  const names = [];
  for (let from = 0; from < 1000; from += 250) {
    const { objects, total } = await getJson(`https://registry.npmjs.org/-/v1/search?text=maintainer:${encodeURIComponent(handle)}&size=250&from=${from}`, signal);
    names.push(...objects.map((o) => o.package.name));
    if (names.length >= total || !objects.length) break;
  }
  return [...new Set(names)];
};

const npm = async ({ handle, pkg }, signal) => {
  const names = pkg ? [pkg] : await maintainedPackages(handle, signal);
  if (!names.length) throw new NotFound();
  const totals = new Map();
  const add = (name, n) => totals.set(name, (totals.get(name) ?? 0) + (n ?? 0));
  const point = (window, names) => `https://api.npmjs.org/downloads/point/${window}/${names}`;
  // npm counts plain names up to 128 at a time, a year per call; scoped ones only singly, 18 months per call
  const plain = names.filter((n) => !n.startsWith("@")), scoped = names.filter((n) => n.startsWith("@"));
  const jobs = [];
  for (let i = 0; i < plain.length; i += 128) {
    const batch = plain.slice(i, i + 128);
    for (const window of npmWindows(365)) {
      jobs.push(async () => {
        const data = await getJson(point(window, batch.join(",")), signal);
        if (batch.length === 1) add(batch[0], data.downloads);
        else for (const name of batch) add(name, data[name]?.downloads);
      });
    }
  }
  for (const name of scoped) {
    for (const window of npmWindows(540)) {
      jobs.push(async () => {
        // a scoped package with no counts in the window answers 404
        const data = await getJson(point(window, name), signal).catch((e) => { if (e instanceof NotFound) return {}; throw e; });
        add(name, data.downloads);
      });
    }
  }
  await pool(jobs);
  return {
    name: pkg ? null : handle, dated: true,
    value: [...totals.values()].reduce((a, b) => a + b, 0),
  };
};

// ── LeetCode: no public API of its own, so two community mirrors, in order ─
const leetcode = async ({ handle }, signal) => {
  const user = encodeURIComponent(handle);
  const mirrors = [
    async () => {
      const d = await getJson(`https://leetcode-stats.tashif.codes/${user}`, signal);
      if (d.status !== "success") throw new Error("mirror error");
      return d.totalSolved;
    },
    async () => {
      const d = await getJson(`https://alfa-leetcode-api.onrender.com/${user}/solved`, signal);
      if (d.errors) throw new NotFound();
      return d.solvedProblem;
    },
  ];
  let failure;
  for (const mirror of mirrors) {
    try {
      const solved = await mirror();
      if (!Number.isFinite(solved)) throw new Error("mirror changed shape");
      return { name: handle, value: solved, dated: false, toDate: true };
    } catch (e) {
      if (e instanceof NotFound || e.name === "AbortError") throw e;
      failure = e;
    }
  }
  throw failure;
};

// ── Hacker News: karma has no history, but the day someone joined is a pre-AI fact ─
const joinedBefore = (seconds) => {
  if (seconds >= CUTOFF_SECONDS) return null;
  const date = new Date(seconds * 1000);
  return { value: date.getUTCFullYear(), month: date.getUTCMonth() + 1, year: true };
};
const hackernews = async ({ handle }, signal) => {
  const user = await getJson(`https://hacker-news.firebaseio.com/v0/user/${encodeURIComponent(handle)}.json`, signal);
  if (!user) throw new NotFound();
  return {
    name: user.id, value: user.karma, dated: false, toDate: true, joined: joinedBefore(user.created),
  };
};

// ── Typing speed (Monkeytype) ───────────────────────────────────────────
const typing = async ({ handle }, signal) => {
  const { data } = await getJson(`https://api.monkeytype.com/users/${encodeURIComponent(handle)}/profile`, signal);
  const times = data.personalBests?.time ?? {};
  const best = Object.values(times).flat().sort((a, b) => b.wpm - a.wpm)[0];
  return {
    name: data.name, value: best ? Math.round(best.wpm) : 0, dated: false,
  };
};

// ── PyPI and RubyGems: ClickHouse keeps both sites' daily download counts in a public database ─
const askClickHouse = async (sql, signal) => {
  const res = await fetch("https://sql-clickhouse.clickhouse.com/?user=demo&default_format=JSONCompact", { method: "POST", body: sql, signal });
  if (!res.ok) throw new Error(`${res.status} from ClickHouse`);
  return (await res.json()).data;
};
const quoted = (names) => names.map((n) => `'${n}'`).join(",");
const SAFE_NAME = /^[\w.-]+$/;

// PyPI has no public list of what someone maintains, so this takes the packages themselves
const pypi = async ({ handle }, signal) => {
  const names = [...new Set(handle.split(/[\s,]+/).filter(Boolean).map((n) => n.toLowerCase().replace(/[-_.]+/g, "-")))];
  if (!names.length || names.length > 200 || !names.every((n) => SAFE_NAME.test(n))) throw new NotFound();
  const rows = await askClickHouse(`SELECT sum(count), sumIf(count, date <= '${CUTOFF}') FROM pypi.pypi_downloads_per_day WHERE project IN (${quoted(names)})`, signal);
  if (!Number(rows[0][0])) throw new NotFound();
  return { name: null, value: Number(rows[0][1]), dated: true };
};

// these two refuse calls from other sites' pages, so dthree.me asks for us (tools/flex-link-worker.js)
const LOOKUP = "https://dthree.me/before-ai/lookup";

const gems = async ({ handle, gem }, signal) => {
  const names = gem ? [gem] : await getJson(`${LOOKUP}?gems=${encodeURIComponent(handle)}`, signal);
  const safe = names.filter((n) => SAFE_NAME.test(n));
  if (!safe.length) throw new NotFound();
  const rows = await askClickHouse(`SELECT sum(t) FROM (SELECT max(total_downloads) AS t FROM rubygems.daily_downloads WHERE name IN (${quoted(safe)}) AND date <= '${CUTOFF}' GROUP BY name)`, signal);
  return { name: gem ? null : handle, value: Number(rows[0][0]), dated: true };
};

const docker = async ({ handle }, signal) => {
  const images = await getJson(`${LOOKUP}?docker=${encodeURIComponent(handle)}`, signal);
  if (!images.length) throw new NotFound();
  const value = images.filter((i) => i.since.slice(0, 10) <= CUTOFF).reduce((sum, i) => sum + i.pulls, 0);
  return { name: handle, value, dated: false, toDate: true };
};

// ── crates.io: totals only, for crates that existed by the cutoff ───────
const crates = async ({ handle, crate }, signal) => {
  const API = "https://crates.io/api/v1";
  const found = [];
  if (crate) found.push((await getJson(`${API}/crates/${encodeURIComponent(crate)}`, signal)).crate);
  else {
    const { user } = await getJson(`${API}/users/${encodeURIComponent(handle)}`, signal);
    for (let page = 1; page <= 10; page++) {
      const { crates: batch, meta } = await getJson(`${API}/crates?user_id=${user.id}&per_page=100&page=${page}`, signal);
      found.push(...batch);
      if (!batch.length || found.length >= meta.total) break;
    }
  }
  const value = found.filter((c) => c.created_at.slice(0, 10) <= CUTOFF).reduce((sum, c) => sum + c.downloads, 0);
  return { name: crate ? null : handle, value, dated: false, toDate: true };
};

const path = (url) => url.pathname.split("/").filter(Boolean).map(decodeURIComponent);

// order here is the order on the page and on the card
const SITES = [
  {
    key: "github", label: "GitHub",
    parts: [
      { key: "stars", label: "stars", found: (e) => Boolean(e.stat) },
      { key: "timeline", label: "timeline", found: (e) => Boolean(e.graph) },
    ],
    hint: "username or number", load: github,
    host: /(^|\.)github\.com$/, fromLink: (u) => ({ handle: path(u)[0] }),
  },
  {
    key: "stackoverflow", label: "Stack Overflow",
    parts: [{ key: "medals", label: "badges", found: (e) => Boolean(e.stat?.medals) }],
    hint: "profile link or number", load: stackoverflow,
    host: /(^|\.)stackoverflow\.com$/,
    fromLink: (u) => { const who = path(u)[1]; return /^\d+$/.test(who) ? { id: who } : { handle: who }; },
  },
  {
    key: "npm", label: "npm", hint: "username or number", load: npm,
    host: /(^|\.)npmjs\.com$/,
    fromLink: (u) => { const p = path(u); return p[0] === "package" ? { pkg: p[1]?.startsWith("@") ? `${p[1]}/${p[2]}` : p[1] } : { handle: p[0]?.replace(/^~/, "") }; },
  },
  {
    key: "leetcode", label: "LeetCode", hint: "username or number", load: leetcode,
    host: /(^|\.)leetcode\.com$/, fromLink: (u) => { const p = path(u); return { handle: p[0] === "u" ? p[1] : p[0] }; },
  },
  {
    key: "hackernews", label: "Hacker News", hint: "username or number", load: hackernews,
    // one or the other: the first is the default
    either: [{ key: "karma", label: "karma" }, { key: "joined", label: "join date" }],
    host: /^news\.ycombinator\.com$/, fromLink: (u) => ({ handle: u.searchParams.get("id") }),
  },
  {
    key: "typing", label: "Typing speed", hint: "Monkeytype or WPM", load: typing,
    host: /(^|\.)monkeytype\.com$/, fromLink: (u) => ({ handle: path(u)[1] }),
  },
  // the rest sit under "More", biggest package sites first
  {
    key: "pypi", label: "PyPI", more: true, hint: "package names or number", load: pypi,
    host: /(^|\.)pypi\.org$/, fromLink: (u) => { const p = path(u); return { handle: p[0] === "project" ? p[1] : null }; },
  },
  {
    key: "docker", label: "Docker Hub", more: true, hint: "username or number", load: docker,
    host: /^hub\.docker\.com$/, fromLink: (u) => { const p = path(u); return { handle: p[0] === "u" || p[0] === "r" ? p[1] : p[0] }; },
  },
  {
    key: "crates", label: "crates.io", more: true, hint: "username or number", load: crates,
    host: /^crates\.io$/, fromLink: (u) => { const p = path(u); return p[0] === "crates" ? { crate: p[1] } : { handle: p[1] }; },
  },
  {
    key: "gems", label: "RubyGems", more: true, hint: "username or number", load: gems,
    host: /^rubygems\.org$/, fromLink: (u) => { const p = path(u); return p[0] === "gems" ? { gem: p[1] } : { handle: p[1] }; },
  },
  // neither of these lets a page look anyone up
  { key: "dribbble", label: "Dribbble", more: true, hint: "followers", host: /(^|\.)dribbble\.com$/, fromLink: () => null },
  { key: "codepen", label: "CodePen", more: true, hint: "hearts", host: /(^|\.)codepen\.io$/, fromLink: () => null },
];

// what someone typed: a plain number, a link (to any of the sites), or a handle
const parse = (raw) => {
  const text = raw.trim();
  if (!text) return { kind: "empty" };
  const number = text.match(/^(\d[\d,\s]*(?:\.\d+)?)\s*([kmb]?)\+?(?:\s*wpm)?$/i);
  if (number) {
    const scale = { "": 1, k: 1e3, m: 1e6, b: 1e9 }[number[2].toLowerCase()];
    return { kind: "number", value: Math.round(parseFloat(number[1].replace(/[,\s]/g, "")) * scale) };
  }
  if (/^https?:\/\//i.test(text) || /^[\w-]+(\.[\w-]+)+\/\S/.test(text)) {
    let url;
    try { url = new URL(/^https?:/i.test(text) ? text : `https://${text}`); } catch { return { kind: "badlink" }; }
    const site = SITES.find((s) => s.host.test(url.hostname));
    if (site && !site.load) return { kind: "profile", site: site.key, who: {} };
    const who = site?.fromLink(url);
    return who && Object.values(who).some(Boolean) ? { kind: "profile", site: site.key, who } : { kind: "badlink" };
  }
  return { kind: "profile", who: { handle: text.replace(/^[@~]/, "") } };
};
export { SITES, parse, NotFound };
