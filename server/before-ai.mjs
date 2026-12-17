// Share links for dthree.me/before-ai: saves cards, draws their preview images and answers X with them.
// The card is drawn by the page's own code, so a preview can never differ from what its maker saw.

import { fileURLToPath } from 'node:url';
import { RegExpMatcher, TextCensor, englishDataset, englishRecommendedTransformers } from 'obscenity';
import { H, W, paint, still } from '../src/before-ai/app/art.mjs';
import { decode, encode, titleFor } from '../src/before-ai/app/link.mjs';
import { cardStore, createAdmission } from './cards.mjs';
import { createSvgSurface } from './svg-surface.mjs';

const ADDRESS = 'https://dthree.me';
const GENERATOR = `${ADDRESS}/before-ai/`;
const SLOGAN = 'Before AI, some of us used to be really cool';
const font = {
  fontFiles: [500, 600].map(weight => fileURLToPath(new URL(`../src/before-ai/app/fonts/Geist-${weight}.ttf`, import.meta.url))),
  loadSystemFonts: false, defaultFontFamily: 'Geist',
};
// Link-preview fetchers, including Apple Messages, which borrows two of these names.
const PREVIEWER = /bot\b|crawler|spider|preview|externalhit|facebot|slack|discord|telegram|whatsapp|embed|unfurl|curl|wget/i;
const KEEP = 200, WAITING = 24;

const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const rude = new RegExpMatcher({ ...englishDataset.build(), ...englishRecommendedTransformers });
const censor = new TextCensor();
// A name is visitor-written text drawn under this site's address; one the typeface can't draw is left off.
const cleanName = name => {
  if (!/^[\p{Script=Latin}\p{Script=Cyrillic}\p{N}\p{P}\p{Zs}$+=~^|]*$/u.test(name)) return '';
  const matches = rude.getAllMatches(name);
  return matches.length ? censor.applyTo(name, matches) : name;
};

/** The card a line describes, or null. */
export const readCard = query => {
  const card = decode(query);
  return card && { ...card, name: cleanName(card.name) };
};

// twice the size, like the page's own canvas, so it stays sharp wherever it is shown large
const SCALE = 2;
export const renderCard = card => {
  const { surface, png } = createSvgSurface(W, H, font, SCALE);
  paint(surface, still(surface, { ...card, title: titleFor(card.name) }), path => path);
  return png();
};

const reply = (status, headers = {}, body = '') => ({ status, headers, body });
// sites keep a preview image by its address; raise this when cards are drawn differently
const LOOK = 2;
const NEVER = { 'Cache-Control': 'no-store' };

/** Answers { status, headers, body } for a request, or null when the path isn't one of these. */
export const beforeAi = ({ database, render = renderCard, admit = createAdmission(), fetchDocker = fetch }) => {
  const store = cardStore(database);
  const kept = new Map();
  let line = Promise.resolve(), waiting = 0;
  // One at a time, with a short line: drawing blocks this process, and made-up links must not be able to
  // occupy it. Cloudflare keeps finished images.
  const image = card => {
    const key = encode(card), hit = kept.get(key);
    if (hit) return Promise.resolve(hit);
    if (waiting >= WAITING) return Promise.resolve(null);
    waiting++;
    const made = line.then(() => new Promise(done => setImmediate(done))).then(() => kept.get(key) ?? render(card));
    line = made.then(() => {}, () => {}).finally(() => { waiting--; });
    return made.then(png => {
      kept.set(key, png);
      if (kept.size > KEEP) kept.delete(kept.keys().next().value);
      return png;
    });
  };

  const picture = async card => {
    if (!card) return reply(404, NEVER);
    const png = await image(card);
    if (!png) return reply(503, { ...NEVER, 'Retry-After': '2' });
    return reply(200, { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' }, png);
  };

  // a person lands on the generator showing this card; the browser that made it gets its editor back
  const page = (request, card, link, src, id) => {
    const headers = { 'Cache-Control': 'private, no-store', Vary: 'User-Agent' };
    if (!card) return reply(302, { ...headers, Location: GENERATOR });
    if (!PREVIEWER.test(request.agent)) return reply(302, { ...headers, Location: `${GENERATOR}?${id ? `id=${id}&` : ''}${encode(card)}` });
    const { who, rest } = titleFor(card.name), title = escape(who + rest), url = escape(ADDRESS + link), shown = escape(`${ADDRESS}${src}${src.includes('?') ? '&' : '?'}v=${LOOK}`);
    return reply(200, { ...headers, 'Content-Type': 'text/html; charset=utf-8' }, '<!doctype html><html lang="en"><head><meta charset="utf-8">'
      + `<title>${title}</title><meta name="description" content="${SLOGAN}"><meta name="robots" content="noindex">`
      + `<meta property="og:type" content="website"><meta property="og:url" content="${url}">`
      + `<meta property="og:title" content="${title}"><meta property="og:description" content="${SLOGAN}">`
      + `<meta property="og:image" content="${shown}"><meta property="og:image:type" content="image/png">`
      + `<meta property="og:image:width" content="${W * SCALE}"><meta property="og:image:height" content="${H * SCALE}"><meta property="og:image:alt" content="${title}">`
      + `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:creator" content="@heydthree">`
      + `<meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${SLOGAN}"><meta name="twitter:image" content="${shown}">`
      + `</head><body><img src="${shown}" alt="${title}" width="${W}" height="${H}"><p><a href="${GENERATOR}">Make your own</a></p></body></html>`);
  };

  // Docker Hub answers neither other sites' pages nor Cloudflare's addresses, so the page asks through here.
  const pulls = new Map();
  let asking = 0;
  const docker = async name => {
    const open = { 'Access-Control-Allow-Origin': '*' };
    if (!/^[a-z0-9]{2,30}$/.test(name)) return reply(400, open);
    const fresh = body => reply(200, { ...open, 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' }, body);
    const hit = pulls.get(name);
    if (hit && Date.now() - hit.at < 3_600_000) return fresh(hit.body);
    if (asking >= 6) return reply(503, { ...open, ...NEVER });
    asking++;
    try {
      // One page of a hundred is all Docker shows without an account, so ask for the most pulled.
      const answer = await fetchDocker(`https://hub.docker.com/v2/repositories/${name}/?page_size=100&ordering=pull_count`, { signal: AbortSignal.timeout(6000) });
      if (!answer.ok) return reply(answer.status === 404 ? 404 : 502, { ...open, ...NEVER });
      const body = JSON.stringify((await answer.json()).results.map(r => ({ since: r.date_registered, pulls: r.pull_count })));
      pulls.set(name, { at: Date.now(), body });
      if (pulls.size > 500) pulls.delete(pulls.keys().next().value);
      return fresh(body);
    } finally { asking--; }
  };

  const save = async body => {
    // open to other origins so a local copy of the page can make real links
    const headers = { ...NEVER, 'Access-Control-Allow-Origin': '*' };
    const sent = new URLSearchParams(body.length <= 2048 ? body : ''), card = readCard(sent);
    if (!card) return reply(400, headers);
    if (!admit()) return reply(429, headers);
    // Stored as it will be drawn: filtered, canonical and without anything extra that was sent.
    const id = await store.save(encode(card)), visitor = sent.get('_by') ?? '';
    if (/^[0-9a-f]{32}$/.test(visitor)) {
      const named = (sent.get('_found') ?? '').split(',');
      // the link is what they came for; losing a statistic must not cost them it
      await store.shared(visitor, id, card.stats.map(s => s.key).filter(key => named.includes(key)))
        .catch(error => console.error('[before-ai] share not counted', error.message));
    }
    return reply(200, { ...headers, 'Content-Type': 'text/plain' }, id);
  };

  return async request => {
    const { method, path, query } = request;
    if (path === '/before-ai/save') return method === 'POST' ? save(await request.text()) : reply(405);
    if (method !== 'GET' && method !== 'HEAD') return null;
    if (path === '/before-ai/lookup') return docker((query.get('docker') ?? '').toLowerCase());
    // The whole card in the address: the fallback when a save fails, and links shared before short ones existed.
    const carried = /^\/(?:before-ai|pre-ai-flex)\/card(\.png)?$/.exec(path);
    if (carried) {
      const card = readCard(query), text = card ? encode(card) : '';
      return carried[1] ? picture(card) : page(request, card, `/before-ai/card?${text}`, `/before-ai/card.png?${text}`);
    }
    const short = /^\/before-ai\/([0-9A-Za-z]{8})(\.png)?$/.exec(path);
    if (!short) return null;
    const text = await store.find(short[1]), card = text === null ? null : readCard(new URLSearchParams(text));
    return short[2] ? picture(card) : page(request, card, `/before-ai/${short[1]}`, `/before-ai/${short[1]}.png`, short[1]);
  };
};
