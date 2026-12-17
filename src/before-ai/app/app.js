import { MARKS, TITLES, rank } from "./art.mjs";
import { bestRank } from "./ranks.mjs";
import { createCard, fontsReady } from "./canvas.js";
import { NAME_LIMIT, decode, dress, encode, titleFor } from "./link.mjs";
import { SITES, parse, NotFound } from "./sources.js";

// Links always live on the real site, even when this page is a local copy: a link to one's own machine is
// no use to anyone it is shared with.
const LINKS = "https://dthree.me";
const $ = (id) => document.getElementById(id);
const canvas = $("card"), nameInput = $("name"), status = $("status");
const buttons = { share: $("share"), link: $("link"), copy: $("copy"), download: $("download"), post: $("post") };

const entries = new Map(); // site key → { input, note, eye, toggles, stat, graph, name, timer, abort, asked }

// what was typed, and what was found for it, stays in this browser between visits
// FOUND_VERSION: raise it whenever a lookup's result changes shape or wording, so old ones are fetched again
const STORE = "pre-ai-flex", FRESH_FOR = 86400000, FOUND_VERSION = 5;
const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) ?? {}; } catch { return {}; } })();
const cache = new Map(Object.entries(saved.version === FOUND_VERSION ? saved.found ?? {} : {}).filter(([, f]) => Date.now() - f.at < FRESH_FOR));
const picked = saved.picked ?? {}; // "hackernews": "joined", where a site can show one thing or another
// the short links this browser made: opening one of them brings back the editor instead of the card alone
const mine = new Set(saved.mine ?? []);
const hidden = new Set((saved.hidden ?? []).filter((k) => k !== "title")); // "github.stars": found, but left off the card
let titled = saved.titled === true; // the earned title is off until asked for
// a random name for this browser, so someone who shares five versions of a card counts once
const visitor = saved.visitor ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
const save = () => {
  const typed = Object.fromEntries([...entries].map(([key, e]) => [key, e.input.value]).filter(([, v]) => v));
  const wanted = new Set([...entries.values()].map((e) => e.lookup));
  const found = Object.fromEntries([...cache].filter(([id]) => wanted.has(id)));
  try { localStorage.setItem(STORE, JSON.stringify({ version: FOUND_VERSION, visitor, typed, found, hidden: [...hidden], titled, mine: [...mine].slice(-200), picked, more: moreOpen, name: nameEdited ? nameInput.value : null, theme, shape: format })); } catch {}
};
let nameEdited = false, cardLine = "", hasCard = false, moreOpen = Boolean(saved.more), theme = "dark", format = "ranked", cardStats = [];

const card = createCard(canvas);

const setEnabled = (on) => Object.values(buttons).forEach((b) => { b.disabled = !on; });

const say = (entry, message, state = "") => {
  entry.note.textContent = message;
  entry.row.dataset.state = state;
};

// ── rows ────────────────────────────────────────────────────────────────
for (const site of SITES) {
  const row = $("row").content.firstElementChild.cloneNode(true);
  const input = row.querySelector("input");
  const { icon, color } = MARKS[site.key];
  row.querySelector("path").setAttribute("d", icon);
  if (color) row.style.setProperty("--mark", color);
  row.querySelector(".site").textContent = site.label;
  input.placeholder = site.hint;
  input.id = `in-${site.key}`;
  row.querySelector("label").htmlFor = input.id;
  const entry = { site, row, input, note: row.querySelector("output"), stat: null, graph: null, found: null, timer: 0, abort: null, asked: null };
  entries.set(site.key, entry);
  $("rows").append(row);
  entry.eye = row.querySelector(".eye");
  entry.eye.addEventListener("click", () => { if (!hidden.delete(site.key)) hidden.add(site.key); retoggle(entry); });
  entry.toggles = (site.parts ?? []).map((part) => {
    const button = $(`toggle-${part.key}`).content.firstElementChild.cloneNode(true);
    const toggle = { ...part, id: `${site.key}.${part.key}`, button };
    button.addEventListener("click", () => { flip(entry, toggle); retoggle(entry); });
    row.querySelector(".parts").append(button);
    return toggle;
  });
  entry.either = (site.either ?? []).map((option) => {
    const button = $(`toggle-${option.key}`).content.firstElementChild.cloneNode(true);
    button.addEventListener("click", () => {
      hidden.delete(site.key);
      picked[site.key] = option.key;
      sync(entry);
      if (entry.found) arrive(entry, entry.found);
      save();
    });
    row.querySelector(".parts").append(button);
    return { ...option, button };
  });

  input.addEventListener("input", (e) => read(entry, e.inputType === "insertFromPaste" ? 0 : 550));
  input.addEventListener("change", () => read(entry, 0));
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    read(entry, 0);
    const all = [...entries.values()];
    all.slice(all.indexOf(entry) + 1).find((next) => !next.row.hidden)?.input.focus();
  });
}

const read = (entry, delay) => {
  const parsed = parse(entry.input.value);
  // a link pasted into the wrong row goes to the right one
  if (parsed.site && parsed.site !== entry.site.key) {
    const right = entries.get(parsed.site);
    right.input.value = entry.input.value;
    entry.input.value = "";
    read(entry, 0);
    read(right, 0);
    right.input.focus();
    return;
  }
  save();
  const asked = JSON.stringify(parsed);
  if (asked === entry.asked && (delay || !entry.timer)) return;
  clearTimeout(entry.timer);
  entry.timer = 0;
  if (asked !== entry.asked) entry.abort?.abort();
  entry.asked = asked;

  if (parsed.kind !== "profile") entry.found = null;
  if (parsed.kind === "profile" && !entry.site.load) {
    setStat(entry, null);
    say(entry, "Type the number", "error");
    return;
  }
  if (parsed.kind === "profile") {
    say(entry, "", "loading");
    const go = () => { entry.timer = 0; look(entry, parsed.who); };
    if (delay) entry.timer = setTimeout(go, delay); else go();
    return;
  }
  if (parsed.kind === "number" && parsed.value > 0) {
    setStat(entry, { value: parsed.value });
    say(entry, "");
    return;
  }
  setStat(entry, null);
  say(entry, parsed.kind === "badlink" ? "Not a profile link" : "", parsed.kind === "badlink" ? "error" : "");
};

const look = async (entry, who) => {
  const id = `${entry.site.key}:${JSON.stringify(who)}`;
  const abort = new AbortController();
  entry.abort = abort;
  entry.lookup = id;
  try {
    const found = cache.get(id)?.stat ?? await entry.site.load(who, abort.signal);
    if (abort.signal.aborted) return;
    if (!cache.has(id)) cache.set(id, { at: Date.now(), stat: found });
    save();
    arrive(entry, found);
  } catch (error) {
    if (abort.signal.aborted) return;
    entry.found = null;
    setStat(entry, null);
    const missing = error instanceof NotFound;
    if (!missing) console.warn(`[before-ai] ${entry.site.key} lookup failed`, error);
    say(entry, missing ? "Not found" : "Unavailable, type a number", "error");
  }
};

// puts what a lookup found on the card, in the form this row is set to show
const arrive = (entry, found) => {
  entry.found = found;
  const joined = picked[entry.site.key] === "joined" && found.joined;
  const stat = joined || (found.value ? found : null);
  if (!stat && !found.graph) {
    setStat(entry, null);
    say(entry, "Nothing before AI", "error");
    return;
  }
  setStat(entry, stat, found.graph, found.name);
  say(entry, joined ? new Date(Date.UTC(joined.value, joined.month - 1)).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    : found.value.toLocaleString("en-US"), "found");
};

const setStat = (entry, stat, graph = null, name = null) => {
  if (!stat && !entry.stat && graph === entry.graph) return;
  entry.stat = stat && dress(entry.site.key, stat);
  entry.graph = graph;
  entry.name = name;
  entry.row.classList.toggle("filled", Boolean(stat || graph));
  sync(entry);
  draw();
};

// ── show and hide: only ever changes the card, never what was typed or found ─
const offered = (entry) => {
  const choices = entry.toggles.filter((t) => t.found(entry));
  return entry.site.key === "github" && choices.length < 2 ? [] : choices; // one part alone is the row itself
};
const onCard = (entry, key) => {
  if (hidden.has(entry.site.key)) return false;
  const toggle = offered(entry).find((t) => t.key === key);
  return !toggle || !hidden.has(toggle.id);
};
const flip = (entry, toggle) => {
  const row = entry.site.key, others = offered(entry).filter((t) => t !== toggle);
  if (hidden.has(row)) {
    // reaching for one part of a hidden row brings back that part
    hidden.delete(row);
    if (row === "github") others.forEach((t) => hidden.add(t.id));
    hidden.delete(toggle.id);
  } else if (hidden.has(toggle.id)) hidden.delete(toggle.id);
  else if (row === "github" && others.every((t) => hidden.has(t.id))) hidden.add(row); // nothing would be left
  else hidden.add(toggle.id);
};
const press = (button, on, what) => {
  button.setAttribute("aria-pressed", String(on));
  button.setAttribute("aria-label", `${what} on the card`);
  button.dataset.tip = `${on ? "Hide" : "Show"} ${what}`;
};
const sync = (entry) => {
  const has = Boolean(entry.stat || entry.graph), shown = !hidden.has(entry.site.key), choices = offered(entry);
  entry.eye.disabled = !has;
  press(entry.eye, shown, entry.site.label);
  entry.row.classList.toggle("off", has && !shown);
  for (const t of entry.toggles) {
    t.button.hidden = !choices.includes(t);
    press(t.button, onCard(entry, t.key), t.label);
  }
  // a choice of two is only a choice when both exist
  const choice = has && entry.found?.joined, current = picked[entry.site.key] ?? entry.either[0]?.key;
  for (const o of entry.either) {
    o.button.hidden = !choice;
    press(o.button, o.key === current, o.label);
    o.button.dataset.tip = o.key === current ? `Showing ${o.label}` : `Show ${o.label}`;
  }
  tuck();
};

// ── More: the six main sites always show; the rest show when opened, or when they hold something ─
const more = $("more");
const tuck = () => {
  const extra = [...entries.values()].filter((e) => e.site.more);
  for (const e of extra) e.row.hidden = !moreOpen && !e.input.value;
  more.setAttribute("aria-expanded", String(moreOpen));
  more.querySelector("span").textContent = moreOpen ? "Less" : "More";
  more.hidden = !moreOpen && extra.every((e) => e.input.value);
};
more.addEventListener("click", () => { moreOpen = !moreOpen; tuck(); save(); });
const retoggle = (entry) => { sync(entry); save(); draw(); };

// ── name: filled from the first profile found until you change it; cleared = anonymous ─
nameInput.maxLength = NAME_LIMIT;
// the title this card earned, worn or not
const rankToggle = $("rank");
const pressRank = () => {
  rankToggle.setAttribute("aria-pressed", String(titled));
  rankToggle.title = titled ? "Hide title" : "Show title";
};
rankToggle.addEventListener("click", () => { titled = !titled; pressRank(); save(); draw(); });
pressRank();
nameInput.addEventListener("input", () => { nameEdited = true; save(); draw(); });

// ── card ────────────────────────────────────────────────────────────────
const ghosts = SITES.filter((s) => !s.more).map((s) => dress(s.key, { value: 0 }));
const ghostGraph = { weeks: Array.from({ length: 53 }, () => Array(7).fill(0)) };

const draw = () => {
  if (viewing) {
    const { name, stats, graph, theme: look, format: shape, titled: worn } = viewing, title = titleFor(name);
    setEnabled(false);
    canvas.dataset.theme = look;
    canvas.setAttribute("aria-label", `${title.who}${title.rest}. ${stats.map((s) => `${s.year ? s.value : s.value.toLocaleString("en-US")} ${s.title}`).join(". ")}.`);
    card.render({ stats, title, theme: look, format: shape, titled: worn, ghost: false, graph });
    return;
  }
  const all = [...entries.values()], gh = entries.get("github");
  const stats = all.filter((e) => e.stat && onCard(e, "stars"))
    .map((e) => (onCard(e, "medals") ? e.stat : { ...e.stat, medals: null }));
  const graph = onCard(gh, "timeline") ? gh.graph : null;
  if (!nameEdited) nameInput.value = all.find((e) => e.name && !hidden.has(e.site.key))?.name ?? "";
  const name = nameInput.value.trim();
  const title = titleFor(name);
  rankToggle.disabled = !stats.length;
  rankToggle.textContent = TITLES[rank(stats)];
  hasCard = stats.length > 0 || Boolean(graph);
  cardLine = hasCard ? encode({ name, theme, format, titled, stats, graph }) : "";
  cardStats = hasCard ? stats : [];
  setEnabled(hasCard);
  status.textContent = "";
  canvas.setAttribute("aria-label", hasCard
    ? `${title.who}${title.rest}. ${[...stats.map((s) => `${s.year ? s.value : s.value.toLocaleString("en-US")} ${s.title}`), ...(graph ? ["GitHub contribution graph"] : [])].join(". ")}.`
    : "An empty card");
  card.render(hasCard
    ? { stats, title, theme, format, titled, ghost: false, graph }
    : { stats: ghosts, title, theme, format, titled, graph: ghostGraph, ghost: true });
};

const swatches = [...document.querySelectorAll("[data-theme-choice]")];
const setTheme = (choice) => {
  theme = choice;
  canvas.dataset.theme = choice;
  for (const s of swatches) s.setAttribute("aria-pressed", String(s.dataset.themeChoice === choice));
};
for (const s of swatches) s.addEventListener("click", () => { setTheme(s.dataset.themeChoice); save(); draw(); });
const shapes = [...document.querySelectorAll("[data-format-choice]")];
const setFormat = (choice) => {
  format = choice;
  for (const s of shapes) s.setAttribute("aria-pressed", String(s.dataset.formatChoice === choice));
};
for (const s of shapes) s.addEventListener("click", () => { setFormat(s.dataset.formatChoice); save(); draw(); });

// ── sharing ─────────────────────────────────────────────────────────────
// the post is in the sharer's voice and ends on a question, so it starts a comparison instead of an ad
const POSTS = ["Before AI, I had potential. What about you?", "Before AI, I was sort of awesome. What were you?",
  "Before AI, I was kind of a big deal. What were you?", "Before AI, I was legendary. What were you?"];
// the ranked card leads with where its best number stands
const postText = () => {
  const best = format === "ranked" && bestRank(cardStats);
  if (best) return `Before AI, I was ${best}. What were you?`;
  return !titled || rankToggle.disabled ? "Before AI, some of us used to be really cool" : POSTS[TITLES.indexOf(rankToggle.textContent)];
};

// The server keeps the card and answers with a short name for it; the same card always gets the same one.
// If that fails for any reason, the long link says it all by itself.
let short = { card: "", url: null };
const shareLink = () => {
  if (short.card === cardLine) return short.url;
  const card = cardLine;
  const found = [...entries.values()].filter((e) => e.stat && e.found).map((e) => e.site.key);
  const url = fetch(`${LINKS}/before-ai/save`, { method: "POST", headers: { "Content-Type": "text/plain" }, body: `${card}&_by=${visitor}&_found=${found}`, signal: AbortSignal.timeout(2500) })
    .then((res) => { if (!res.ok) throw new Error(`save answered ${res.status}`); return res.text(); })
    .then((id) => { mine.add(id); save(); return `${LINKS}/before-ai/${id}`; })
    .catch((error) => {
      console.warn("[before-ai] short link unavailable", error);
      if (short.card === card) short = { card: "", url: null };
      return `${LINKS}/before-ai/card?${card}`;
    });
  short = { card, url };
  return url;
};
// reaching for a share button is reason enough to have the link ready by the click
for (const b of [buttons.post, buttons.link, buttons.share]) {
  for (const event of ["pointerenter", "pointerdown", "focus"]) b.addEventListener(event, () => { if (cardLine) shareLink(); });
}

buttons.post.addEventListener("click", async () => {
  // opened before the wait, or the browser takes it for a pop-up
  const tab = window.open("about:blank", "_blank");
  if (tab) tab.opener = null;
  const target = `https://x.com/intent/post?${new URLSearchParams({ text: postText(), url: await shareLink() })}`;
  if (tab) tab.location.href = target; else location.href = target;
});
buttons.link.addEventListener("click", async () => {
  try {
    // Safari only allows a copy that starts inside the click, so hand it the promise
    await navigator.clipboard.write([new ClipboardItem({ "text/plain": shareLink().then((url) => new Blob([url], { type: "text/plain" })) })]);
    status.textContent = "Link copied";
  } catch {
    try { await navigator.clipboard.writeText(await shareLink()); status.textContent = "Link copied"; }
    catch { status.textContent = "This browser blocked copying."; }
  }
});
buttons.copy.addEventListener("click", async () => {
  try { await navigator.clipboard.write([new ClipboardItem({ "image/png": card.toBlob() })]); status.textContent = "Image copied"; }
  catch { status.textContent = "This browser can’t copy images. Download it instead."; }
});
buttons.download.addEventListener("click", async () => {
  const url = URL.createObjectURL(await card.toBlob());
  Object.assign(document.createElement("a"), { href: url, download: "before-ai.png" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});
buttons.share.addEventListener("click", async () => { navigator.share({ text: postText(), url: await shareLink() }).catch(() => {}); });
// phones hand the link to the system sheet, which has every app on it
if (matchMedia("(pointer: coarse)").matches && navigator.share) {
  buttons.share.hidden = false;
  buttons.post.hidden = buttons.copy.hidden = true;
}

// ── a shared link: someone else's card as it was sent, the form at rest, and one way to make your own ──
const sent = new URLSearchParams(location.search);
let viewing = mine.has(sent.get("id")) ? null : decode(sent);
if (!viewing && location.search) history.replaceState(null, "", location.pathname);
const form = document.querySelector("form"), yours = $("yours");
const setViewing = (shown) => {
  viewing = shown;
  document.body.classList.toggle("viewing", Boolean(shown));
  form.inert = Boolean(shown);
  yours.hidden = !shown;
};
yours.addEventListener("click", () => {
  setViewing(null);
  history.replaceState(null, "", location.pathname);
  setTheme(theme);
  draw();
  scrollTo({ top: 0, behavior: "smooth" });
});

setEnabled(false);
for (const entry of entries.values()) sync(entry);
setViewing(viewing);
fontsReady().then(() => {
  setTheme(saved.theme === "light" ? "light" : "dark");
  setFormat(["ranked", "wide", "portrait"].includes(saved.shape) ? saved.shape : "ranked");
  if (typeof saved.name === "string") { nameEdited = true; nameInput.value = saved.name; }
  for (const [key, value] of Object.entries(saved.typed ?? {})) if (entries.has(key)) entries.get(key).input.value = value;
  draw();
  for (const entry of entries.values()) if (entry.input.value) read(entry, 0);
});
