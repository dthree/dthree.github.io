import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { addDiagramLinks } from "./diagram-links.mjs";

// Personal site: Markdown posts in src/posts, plain HTML out to _site.
// Links are relative, so _site works opened straight from disk and on GitHub Pages.
// Speech bubbles are sized to their real text once fonts are in: one path, tail centered on the row.
const fitBubbles = `(${function () {
  const fit = () => document.querySelectorAll(".d-bub:not([data-nofit])").forEach((g) => {
    const t = g.querySelector("text"), p = g.querySelector(".d-bubshape"), clip = g.querySelector(".d-bubclip");
    const b = t.getBBox(), cx = +g.dataset.cx, tip = +g.dataset.tip;
    const px = 12, py = 8, tail = 6, r = 9, tw = 6;
    const w = Math.ceil(b.width) + 2 * px, h = Math.ceil(b.height) + 2 * py;
    const x = cx - w / 2, y = tip - tail - h;
    t.setAttribute("transform", `translate(0 ${y + py - b.y})`);
    p.setAttribute("d", `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}` +
      `H${cx + tw}L${cx} ${y + h + tail}L${cx - tw} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`);
    if (clip) clip.setAttribute("d", p.getAttribute("d"));
  });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
}})();`;

// Hovering Slack or Messages in the wire-up diagram plays its notification sound.
const hoverSounds = `(${function () {
  const sounds = { Slack: "slack-message.mp3", Messages: "iphone-message.mp3" };
  for (const [label, file] of Object.entries(sounds)) {
    const row = document.querySelector(`svg.d7 .d-row[aria-label="${label}"]`);
    if (!row) continue;
    const sound = new Audio(new URL(`../../audio/${file}`, location.href));
    sound.preload = "auto";
    sound.volume = 0.6;
    row.addEventListener("mouseenter", () => { sound.currentTime = 0; sound.play().catch(() => {}); });
  }
  // Spotify: an 8-bar loop (128 BPM, 15 s) plays gaplessly while hovered; fetched on first visit to the diagram
  const spotify = document.querySelector('svg.d7 .d-row[aria-label="Spotify"]');
  const wired = spotify?.closest("figure");
  if (spotify && wired) {
    const LOOP_START = 0.1, LOOP_LEN = 14.998;
    let ctx, gain, buffer, source, loading, fallback, fade;
    const fadeTo = (target, done) => {
      clearInterval(fade);
      fade = setInterval(() => {
        const v = fallback.volume + (target > fallback.volume ? 0.06 : -0.06);
        fallback.volume = Math.min(1, Math.max(0, v));
        if (Math.abs(fallback.volume - target) < 0.07) { fallback.volume = target; clearInterval(fade); done?.(); }
      }, 30);
    };
    const load = () => loading ??= fetch(new URL("../../audio/spotify-loop.mp3", location.href))
      .then((r) => r.arrayBuffer())
      .then((data) => {
        ctx = new AudioContext();
        gain = ctx.createGain();
        gain.gain.value = 0;
        gain.connect(ctx.destination);
        return ctx.decodeAudioData(data);
      })
      .then((b) => { buffer = b; })
      .catch(() => {
        // file:// pages can't fetch; a looping <audio> works there (small gap at the wrap)
        fallback = new Audio(new URL("../../audio/spotify-loop.mp3", location.href));
        fallback.loop = true;
        fallback.volume = 0;
        fallback.currentTime = LOOP_START;
        // jump back one 8-bar period so the margins at each end never play
        const wrap = () => {
          if (!fallback.paused && fallback.currentTime >= LOOP_START + LOOP_LEN) fallback.currentTime -= LOOP_LEN;
          requestAnimationFrame(wrap);
        };
        requestAnimationFrame(wrap);
      });
    wired.addEventListener("mouseenter", load, { once: true });
    spotify.addEventListener("mouseenter", async () => {
      await load();
      if (fallback) {
        fallback.play().catch(() => {});
        fadeTo(0.55);
        return;
      }
      if (!buffer) return;
      await ctx.resume().catch(() => {});
      if (!source) {
        source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopStart = LOOP_START;
        source.loopEnd = LOOP_START + LOOP_LEN;
        source.connect(gain);
        source.start(0, LOOP_START);
      }
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0.55, ctx.currentTime, 0.08);
    });
    spotify.addEventListener("mouseleave", () => {
      if (fallback) { fadeTo(0, () => fallback.pause()); return; }
      if (!source) return;
      const s = source;
      source = null;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      s.stop(ctx.currentTime + 0.6);
    });
  }

  // the routing chart's "Says it out loud" card says it out loud
  const loud = document.querySelector("svg.d9 .g3");
  if (loud) {
    const said = new Audio(new URL("../../audio/coffees-on.mp3", location.href));
    said.preload = "auto";
    loud.addEventListener("mouseenter", () => { said.currentTime = 0; said.play().catch(() => {}); });
  }

  // the coffee keeps filling once started and only drains when the pointer leaves the diagram
  const panel = document.querySelector("svg.d7")?.closest("figure");
  const coffee = panel?.querySelector('.d-row[aria-label="Coffee machine"]');
  if (panel && coffee) {
    coffee.addEventListener("mouseenter", () => panel.classList.add("coffee-on"));
    panel.addEventListener("mouseleave", () => panel.classList.remove("coffee-on"));
  }
}})();`;

// The wire-up diagram's party tricks: Spotify grooves, the calendar buries the Mac, email floods in.
const wiredEffects = `(${function () {
  const svg = document.querySelector("svg.d7");
  const fig = svg && svg.closest("figure");
  if (!fig) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const row = (label) => svg.querySelector(`.d-row[aria-label="${label}"]`);
  const under = Object.assign(document.createElement("div"), { className: "fx-under" });
  const over = Object.assign(document.createElement("div"), { className: "fx-over" });
  fig.prepend(under);
  fig.append(over);

  // Spotify: an equalizer pulses up behind everything while the Mac bobs (the bob lives in the SVG)
  const eq = Object.assign(document.createElement("div"), { className: "eq" });
  for (let n = 0; n < 44; n++) {
    const bar = document.createElement("i");
    bar.style.setProperty("--d", `${0.28 + Math.random() * 0.45}s`);
    bar.style.setProperty("--o", `${-Math.random()}s`);
    bar.style.setProperty("--h", `${0.25 + Math.random() * 0.75}`);
    eq.append(bar);
  }
  under.append(eq);
  row("Spotify")?.addEventListener("mouseenter", () => fig.classList.add("spotify-on"));
  row("Spotify")?.addEventListener("mouseleave", () => fig.classList.remove("spotify-on"));

  // Calendar: meetings drop in and stack until the Mac is buried
  const meetings = ["Sync", "Quick sync", "Sync about the sync", "1:1", "Standup", "Retro", "Planning", "Pre-meeting",
    "Post-mortem", "Coffee chat", "Focus time (declined)", "Lunch (moved)", "All hands", "Brainstorm", "Check-in",
    "Alignment", "Touch base", "Office hours", "Roadmap", "Can we hop on a call?"];
  const colors = ["#4f86f7", "#8e6cf0", "#33b07a", "#f28b30", "#e5484d", "#2bb3c0", "#d1489a"];
  let calTimer = null, heights = [];
  const dropMeeting = () => {
    const { width: W, height: H } = fig.getBoundingClientRect();
    const cols = Math.max(3, Math.floor(W / 150)), colW = W / cols;
    if (heights.length !== cols) heights = Array(cols).fill(0);
    const low = Math.min(...heights);
    if (low > H + 10) { clearInterval(calTimer); calTimer = null; return; }
    let col = Math.floor(Math.random() * cols);
    if (heights[col] > low + 50) col = heights.indexOf(low);
    const h = 30 + Math.round(Math.random() * 3) * 9;
    const block = document.createElement("div");
    block.className = "cal";
    const hour = 9 + Math.floor(Math.random() * 8);
    block.innerHTML = `${meetings[Math.floor(Math.random() * meetings.length)]}<small>${hour > 12 ? hour - 12 : hour}:${Math.random() < 0.5 ? "00" : "30"} ${hour >= 12 ? "PM" : "AM"}</small>`;
    Object.assign(block.style, { left: `${col * colW + 3}px`, width: `${colW - 6}px`, height: `${h}px`,
      background: colors[Math.floor(Math.random() * colors.length)], transform: `translateY(${-h - 20}px)` });
    over.append(block);
    const y = H - heights[col] - h;
    heights[col] += h + 3;
    requestAnimationFrame(() => requestAnimationFrame(() => { block.style.transform = `translateY(${y}px)`; }));
  };
  row("Calendar")?.addEventListener("mouseenter", () => {
    if (calm || calTimer) return;
    dropMeeting();
    calTimer = setInterval(dropMeeting, 170);
  });

  // Email: envelopes rain faster and faster while the unread count explodes
  const badge = Object.assign(document.createElement("div"), { className: "unread", textContent: "0" });
  over.append(badge);
  const envelope = `<svg viewBox="0 0 30 21" width="30" height="21"><rect x=".75" y=".75" width="28.5" height="19.5" rx="3" fill="#fbfaf7" stroke="#c9c4ba" stroke-width="1.5"/><path d="M2 3l13 9 13-9" fill="none" stroke="#c9c4ba" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  let mailOn = false, mailTimer = null, sent = 0, unread = 0;
  const rain = () => {
    if (!mailOn) return;
    const { width: W, height: H } = fig.getBoundingClientRect();
    const env = Object.assign(document.createElement("div"), { className: "env", innerHTML: envelope });
    over.append(env);
    const x = Math.random() * (W - 30), drift = (Math.random() - 0.5) * 80, r0 = (Math.random() - 0.5) * 50, r1 = r0 + (Math.random() - 0.5) * 180;
    env.animate([{ transform: `translate(${x}px, -30px) rotate(${r0}deg)` }, { transform: `translate(${x + drift}px, ${H + 30}px) rotate(${r1}deg)` }],
      { duration: 1400 + Math.random() * 1400, easing: "cubic-bezier(.45,0,.75,.55)" }).onfinish = () => env.remove();
    sent++;
    unread += 1 + Math.floor(unread * 0.075);
    badge.textContent = unread > 9999 ? "9,999+" : unread.toLocaleString();
    mailTimer = setTimeout(rain, Math.max(16, 420 * Math.pow(0.94, sent)));
  };
  row("Email")?.addEventListener("mouseenter", () => {
    if (calm || mailOn) return;
    mailOn = true;
    badge.classList.add("on");
    rain();
  });

  // leaving the diagram clears the calendar and marks everything as read
  // touch screens never fire mouseleave: a tap anywhere outside the diagram counts as leaving it
  document.addEventListener("touchstart", (e) => { if (!fig.contains(e.target)) fig.dispatchEvent(new MouseEvent("mouseleave")); }, { passive: true });
  fig.addEventListener("mouseleave", () => {
    clearInterval(calTimer); calTimer = null; heights = [];
    mailOn = false; clearTimeout(mailTimer); sent = 0; unread = 0;
    badge.classList.remove("on");
    over.querySelectorAll(".cal, .env").forEach((el) => {
      el.getAnimations().forEach((a) => a.pause());
      el.style.transition = "opacity .35s ease";
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 400);
    });
  });
}})();`;

// A post with `scrollAudio:` in its front matter plays that file once ever per reader (remembered in
// localStorage), a second into the reader's scrolling.
// The quiet level is baked into the file (iOS ignores element volume). Browsers refuse sound until the reader
// clicks, taps or presses a key on the page, and a trackpad or wheel scroll doesn't count; if refused, it plays
// on their next click, tap or key instead.
const scrollAudio = `(${function () {
  const voice = document.querySelector("audio.scroll-audio");
  if (!voice) return;
  const gestures = ["pointerdown", "keydown", "touchend"];
  const onGesture = () => {
    gestures.forEach((g) => removeEventListener(g, onGesture, true));
    voice.play().catch(() => {});
  };
  // plays only when the reader scrolls down from the very top (0 → ~20px). A reload that restores
  // the page further down doesn't count; scrolling back to the top re-arms it.
  const key = `played:${location.pathname}:scroll-audio`;
  let played = false, armed = false;
  try { played = localStorage.getItem(key) === "1"; } catch {}
  voice.addEventListener("playing", () => { try { localStorage.setItem(key, "1"); } catch {} });
  const settle = () => setTimeout(() => { armed = scrollY < 5; }, 300);
  document.readyState === "complete" ? settle() : addEventListener("load", settle);
  addEventListener("scroll", () => {
    if (played) return;
    if (scrollY < 5) { armed = true; return; }
    if (armed && scrollY >= 2) {
      played = true;
      dispatchEvent(new Event("hello:start"));
      voice.play().catch(() => gestures.forEach((g) => addEventListener(g, onGesture, true)));
    }
  }, { passive: true });
}})();`;

export default function (config) {
  config.addGlobalData("scrollAudioScript", () => scrollAudio);
  // a content hash for a file under src/, so a re-rendered asset is never served stale from cache
  config.addFilter("fileVersion", (file) =>
    crypto.createHash("sha1").update(fs.readFileSync(path.join("src", file))).digest("hex").slice(0, 10));
  config.addPassthroughCopy("src/css");
  config.addPassthroughCopy("src/ledger");
  config.addPassthroughCopy("src/cat-home-simulator");
  config.addPassthroughCopy("src/christmas-tree");
  config.addPassthroughCopy("src/marbles"); // marble-world e30ec4a4569de774aef6c580c40e9fcbf667f7c1f0c2525e04350f9b4adce5e1 assets/collision-orders-C2ui8sgN.js assets/explorer-C5FKPtzP.js assets/explorer-DSyd5mXu.css assets/index-DceAI1Pq.js assets/main-CAsLTmry.js assets/main-xIYSP9sU.css assets/scene-file-worker-CXwQ6pdF.js assets/sim-worker-CiL-1uZ5.js assets/test-run-C7qI_OKC.js assets/test-run-CI7HRAte.css assets/three-CcaXwLgG.js assets/ui-elements-w-4k4eh2.js
  config.addPassthroughCopy("src/cat-petting-simluator-2-0");
  config.addPassthroughCopy("src/before-ai");
  config.addPassthroughCopy("src/commonpedia");
  config.addPassthroughCopy("src/northbridge-times");
  config.addPassthroughCopy("src/status");
  config.addPassthroughCopy("src/notes");
  // a content hash on the stylesheet URL, so a deploy never serves new HTML with a cached old stylesheet
  config.addGlobalData("cssVersion", () =>
    crypto.createHash("sha1").update(fs.readFileSync("src/css/style.css")).digest("hex").slice(0, 10));
  config.addPassthroughCopy("src/audio");
  config.addPassthroughCopy("src/img/og");
  config.addPassthroughCopy("src/img/posts");
  // Tesla Fleet API: the app's public key, fetched by Tesla and by the car when pairing (lifelog/tesla.py)
  config.addPassthroughCopy("src/.well-known");
  config.addTemplateFormats("svg");
  config.addExtension("svg", {
    outputFileExtension: "svg",
    compile(svg, inputPath) {
      return () => addDiagramLinks(path.basename(inputPath), svg);
    },
  });
  // ![alt](…/img/x.svg) is inlined, so a diagram's links, hover and dark mode work like the page's own
  config.addTransform("inline-svg", function (html) {
    if (!this.page.outputPath?.endsWith(".html")) return html;
    const out = html.replace(/<p><img src="[^"]*?\/img\/([\w-]+\.svg)" alt="([^"]*)"><\/p>/g, (_, file, alt) =>
      `<figure class="diagram" aria-label="${alt}">${addDiagramLinks(file, fs.readFileSync(path.join("src/img", file), "utf8"))}</figure>`);
    return out === html ? html : out.replace("</body>", `<script>${fitBubbles}</script>\n<script>${hoverSounds}</script>\n<script>${wiredEffects}</script>\n</body>`);
  });
  // posts with `draft: true` show only when building with DRAFTS=1
  config.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && !process.env.DRAFTS) return false;
  });
  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md")
      .filter((p) => !p.data.draft || process.env.DRAFTS)
      .sort((a, b) => b.date - a.date));
  config.addFilter("root", (url) => {
    const depth = (url || "/").split("/").filter(Boolean).length;
    return depth ? "../".repeat(depth) : "./";
  });
  config.addFilter("year", () => new Date().getFullYear());
  // the post's first sentence, from its first paragraph
  config.addFilter("excerpt", (html) => {
    const p = (html || "").match(/<p>([\s\S]*?)<\/p>/);
    const text = p ? p[1].replace(/<[^>]+>/g, "").trim() : "";
    const first = text.match(/^.*?[.!?](\s|$)/);
    return (first ? first[0] : text).trim();
  });
  config.addFilter("date", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false };
}
