import { MARKS } from "./art.mjs";
import { createCard, fontsReady } from "./canvas.js";
import { NAME_LIMIT, dress, encode, titleFor } from "./link.mjs";
import { SITES, parse, NotFound } from "./sources.js";

// share links answer X with a picture of this exact card and send people here. GitHub Pages can't make a
// picture per link, so on dthree.me that one path is passed to a server (tools/flex-link-worker.js)
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const LINKS = LOCAL ? "http://127.0.0.1:5173" : "https://dthree.me";
const $ = (id) => document.getElementById(id);
const canvas = $("card"), nameInput = $("name"), status = $("status");
const buttons = { share: $("share"), link: $("link"), copy: $("copy"), download: $("download"), post: $("post") };

const entries = new Map(); // site key → { input, note, eye, toggles, stat, graph, name, timer, abort, asked }

// what was typed, and what was found for it, stays in this browser between visits
// FOUND_VERSION: raise it whenever a lookup's result changes shape or wording, so old ones are fetched again
const STORE = "pre-ai-flex", FRESH_FOR = 86400000, FOUND_VERSION = 3;
const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) ?? {}; } catch { return {}; } })();
const cache = new Map(Object.entries(saved.version === FOUND_VERSION ? saved.found ?? {} : {}).filter(([, f]) => Date.now() - f.at < FRESH_FOR));
const hidden = new Set(saved.hidden ?? []); // "github.stars": found, but left off the card
const save = () => {
  const typed = Object.fromEntries([...entries].map(([key, e]) => [key, e.input.value]).filter(([, v]) => v));
  const wanted = new Set([...entries.values()].map((e) => e.lookup));
  const found = Object.fromEntries([...cache].filter(([id]) => wanted.has(id)));
  try { localStorage.setItem(STORE, JSON.stringify({ version: FOUND_VERSION, typed, found, hidden: [...hidden], name: nameEdited ? nameInput.value : null, theme })); } catch {}
};
let nameEdited = false, blob = null, link = "", hasCard = false, theme = "dark";

const card = createCard(canvas, {
  onSettled: async () => {
    if (!hasCard) return;
    const made = await card.toBlob();
    if (!hasCard) return;
    blob = made;
    setEnabled(true);
  },
});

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
  const entry = { site, row, input, note: row.querySelector("output"), stat: null, graph: null, timer: 0, abort: null, asked: null };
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

  input.addEventListener("input", (e) => read(entry, e.inputType === "insertFromPaste" ? 0 : 550));
  input.addEventListener("change", () => read(entry, 0));
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    read(entry, 0);
    const all = [...entries.values()];
    all[all.indexOf(entry) + 1]?.input.focus();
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
    if (!found.value && !found.graph) {
      setStat(entry, null);
      say(entry, entry.site.key === "github" ? "Nothing before AI" : found.dated ? "Nothing before AI" : "Nothing yet", "error");
      return;
    }
    setStat(entry, found.value ? found : null, found.graph, found.name);
    say(entry, found.value.toLocaleString("en-US"), "found");
  } catch (error) {
    if (abort.signal.aborted) return;
    setStat(entry, null);
    const missing = error instanceof NotFound;
    if (!missing) console.warn(`[pre-ai-flex] ${entry.site.key} lookup failed`, error);
    say(entry, missing ? "Not found" : "Unavailable, type a number", "error");
  }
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
};
const retoggle = (entry) => { sync(entry); save(); draw(); };

// ── name: filled from the first profile found until you change it; cleared = anonymous ─
nameInput.maxLength = NAME_LIMIT;
nameInput.addEventListener("input", () => { nameEdited = true; save(); draw(); });

// ── card ────────────────────────────────────────────────────────────────
const ghosts = SITES.map((s) => dress(s.key, { value: 0 }));
const ghostGraph = { weeks: Array.from({ length: 53 }, () => Array(7).fill(0)) };

const draw = () => {
  const all = [...entries.values()], gh = entries.get("github");
  const stats = all.filter((e) => e.stat && onCard(e, "stars"))
    .map((e) => (onCard(e, "medals") ? e.stat : { ...e.stat, medals: null }));
  const graph = onCard(gh, "timeline") ? gh.graph : null;
  if (!nameEdited) nameInput.value = all.find((e) => e.name && !hidden.has(e.site.key))?.name ?? "";
  const name = nameInput.value.trim();
  const title = titleFor(name);
  hasCard = stats.length > 0 || Boolean(graph);
  link = hasCard ? `${LINKS}/pre-ai-flex/card?${encode({ name, theme, stats, graph })}` : "";
  blob = null;
  setEnabled(false);
  status.textContent = "";
  canvas.setAttribute("aria-label", hasCard
    ? `${title.who}${title.rest}. ${[...stats.map((s) => `${s.value.toLocaleString("en-US")} ${s.title}`), ...(graph ? ["GitHub contribution graph"] : [])].join(". ")}.`
    : "An empty card");
  card.render(hasCard
    ? { stats, title, theme, ghost: false, graph }
    : { stats: ghosts, title, theme, graph: ghostGraph, ghost: true });
};

const swatches = [...document.querySelectorAll("[data-theme-choice]")];
const setTheme = (choice) => {
  theme = choice;
  canvas.dataset.theme = choice;
  for (const s of swatches) s.setAttribute("aria-pressed", String(s.dataset.themeChoice === choice));
};
for (const s of swatches) s.addEventListener("click", () => { setTheme(s.dataset.themeChoice); save(); draw(); });

// ── sharing ─────────────────────────────────────────────────────────────
const SLOGAN = "Before AI, some of us used to be really cool";

buttons.post.addEventListener("click", () => {
  const query = new URLSearchParams({ text: SLOGAN, url: link });
  window.open(`https://x.com/intent/post?${query}`, "_blank", "noopener");
});
buttons.link.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(link); status.textContent = "Link copied"; }
  catch { status.textContent = "This browser blocked copying."; }
});
buttons.copy.addEventListener("click", async () => {
  try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); status.textContent = "Image copied"; }
  catch { status.textContent = "This browser can’t copy images. Download it instead."; }
});
buttons.download.addEventListener("click", () => {
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: "pre-ai-flex.png" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});
buttons.share.addEventListener("click", () => { navigator.share({ text: SLOGAN, url: link }).catch(() => {}); });
// phones hand the link to the system sheet, which has every app on it
if (matchMedia("(pointer: coarse)").matches && navigator.share) {
  buttons.share.hidden = false;
  buttons.post.hidden = buttons.copy.hidden = true;
}

setEnabled(false);
for (const entry of entries.values()) sync(entry);
fontsReady().then(() => {
  setTheme(saved.version === FOUND_VERSION && saved.theme === "light" ? "light" : "dark");
  if (typeof saved.name === "string") { nameEdited = true; nameInput.value = saved.name; }
  for (const [key, value] of Object.entries(saved.typed ?? {})) if (entries.has(key)) entries.get(key).input.value = value;
  draw();
  for (const entry of entries.values()) if (entry.input.value) read(entry, 0);
});
