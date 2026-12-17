import test from 'node:test';
import assert from 'node:assert/strict';
import { TITLES, rank } from '../src/before-ai/app/art.mjs';
import { encode } from '../src/before-ai/app/link.mjs';
import { beforeAi, readCard, renderCard } from './before-ai.mjs';
import { cardId, createAdmission } from './cards.mjs';
import { serve } from './index.mjs';

const weeks = Array.from({ length: 53 }, (_, w) => Array.from({ length: 7 }, (_, d) => (w === 52 && d > 3 ? null : (w + d) % 5)));
const stat = (key, value, more = {}) => ({ key, value, ...more });
const link = encode({ name: 'dthree', theme: 'dark', graph: { weeks, years: [weeks] },
  stats: [stat('github', 17287), stat('stackoverflow', 18981, { medals: [14, 70, 104] }), stat('hackernews', 686, { toDate: true })] });

/** The statements the store makes, with the cards table's two unique constraints. */
function table() {
  const rows = new Map(), shares = new Map();
  const query = async (sql, [a, b, c]) => {
    if (sql.includes('before_ai_shares')) { shares.set(`${a} ${b}`, c); return { rows: [] }; }
    if (sql.startsWith('INSERT')) { if (!rows.has(a) && ![...rows.values()].includes(b)) rows.set(a, b); return { rows: [] }; }
    if (sql.includes('WHERE card')) return { rows: [...rows].filter(([, card]) => card === a).map(([id]) => ({ id })) };
    return { rows: rows.has(a) ? [{ card: rows.get(a) }] : [] };
  };
  return { rows, shares, db: { query } };
}

async function start(t, render, { db, admit, fetchDocker } = {}) {
  const server = serve([beforeAi({ database: db ?? table().db, render, admit, fetchDocker })]).listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => { server.close(); server.closeAllConnections(); });
  return (path, agent = 'Twitterbot/1.0', body) => fetch(`http://127.0.0.1:${server.address().port}${path}`,
    { redirect: 'manual', headers: { 'user-agent': agent, 'content-type': 'text/plain' }, method: body === undefined ? 'GET' : 'POST', body });
}

test('a preview fetcher gets this card as a large image; a person goes to the generator', async t => {
  const get = await start(t);
  const page = await get(`/before-ai/card?${link}`), html = await page.text();
  assert.equal(page.status, 200);
  assert.equal(page.headers.get('set-cookie'), null);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /property="og:title" content="dthree before AI"/);
  const image = html.match(/property="og:image" content="([^"]+)"/)[1].replaceAll('&amp;', '&');
  assert.ok(image.startsWith('https://dthree.me/before-ai/card.png?'));
  const png = await get(image.slice('https://dthree.me'.length));
  assert.equal(png.headers.get('content-type'), 'image/png');
  assert.match(png.headers.get('cache-control'), /immutable/);
  const bytes = Buffer.from(await png.arrayBuffer());
  assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [2400, 1260]);

  const visit = await get(`/before-ai/card?${link}`, 'Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 Safari/605.1.15');
  assert.equal(visit.status, 302);
  const landed = new URL(visit.headers.get('location'));
  assert.equal(landed.origin + landed.pathname, 'https://dthree.me/before-ai/');
  assert.equal(landed.searchParams.get('so'), '18981.14.70.104', 'a person sees the card they were sent');
});

test('malformed cards are refused and cannot inject markup or an abusive name', async t => {
  const get = await start(t);
  for (const bad of ['', 'gh=0', 'gh=-1', 'gh=1e9', 'npm=5.1.2.3', 'g=abc', 'gh=1&g=!!', `gh=1&n=${'a'.repeat(41)}`]) {
    assert.equal((await get(`/before-ai/card.png?${bad}`)).status, 404, bad);
    assert.equal((await get(`/before-ai/card?${bad}`)).status, 302, bad);
  }
  const hostile = await (await get(`/before-ai/card?gh=5&n=${encodeURIComponent('"><script>x</script>')}`)).text();
  assert.doesNotMatch(hostile, /<script/);
  assert.doesNotMatch(readCard(new URLSearchParams({ gh: '5', n: 'fuck' })).name, /fuck/);
  assert.equal(readCard(new URLSearchParams({ gh: '5', n: '漢字' })).name, '', 'a name the typeface cannot draw is left off');
});

test('equivalent links share one render and a flood of new ones is turned away', async t => {
  let renders = 0;
  const get = await start(t, () => { renders++; return Buffer.from('png'); });
  await get('/before-ai/card.png?gh=5&hn=6');
  await get('/before-ai/card.png?hn=6&gh=5&utm_source=x');
  assert.equal(renders, 1);
  const flood = await Promise.all(Array.from({ length: 120 }, (_, i) => get(`/before-ai/card.png?gh=${i + 100}`)));
  assert.ok(flood.every(res => res.status === 200 || res.status === 503));
  assert.ok(flood.some(res => res.status === 200));
});

test('every combination of sites a link can carry survives the trip and renders', () => {
  const all = [stat('github', 17287, { toDate: true }), stat('stackoverflow', 18981, { medals: [14, 70, 104] }), stat('npm', 17538430),
    stat('leetcode', 483, { toDate: true }), stat('hackernews', 2008, { year: true, month: 3 }), stat('typing', 125), stat('pypi', 5716461983),
    stat('docker', 915704337, { toDate: true }), stat('crates', 3525130276, { toDate: true }), stat('gems', 659046193), stat('dribbble', 117571), stat('codepen', 4210)];
  for (let count = 1; count <= all.length; count++) {
    const card = readCard(new URLSearchParams(encode({ name: 'dthree', theme: 'light', stats: all.slice(0, count), graph: null })));
    assert.deepEqual(card.stats.map(s => [s.key, s.value]), all.slice(0, count).map(s => [s.key, s.value]));
    assert.ok(renderCard(card).length > 5000);
  }
  const joined = readCard(new URLSearchParams('hn=200803j')).stats[0];
  assert.equal(joined.title, 'joined in March');
  for (const bad of ['hn=202303j', 'hn=200813j', 'gh=200803j']) assert.equal(readCard(new URLSearchParams(bad)), null, bad);
});

test('a saved card gets one short link that previews, redirects people and draws the same image', async t => {
  const { rows, db } = table();
  const get = await start(t, undefined, { db });
  const save = async (body) => (await get('/before-ai/save', 'Safari', body)).text();
  const id = await save(link);
  assert.match(id, /^[0-9A-Za-z]{8}$/);
  assert.equal(await save(link + '&utm_source=x'), id, 'the same card keeps its link');
  assert.equal(rows.size, 1);
  assert.doesNotMatch([...rows.values()][0], /utm_source/);
  const html = await (await get(`/before-ai/${id}`)).text();
  assert.match(html, new RegExp(`og:url" content="https://dthree.me/before-ai/${id}"`));
  assert.match(html, new RegExp(`og:image" content="https://dthree.me/before-ai/${id}\\.png\\?v=\\d+"`));
  const short = Buffer.from(await (await get(`/before-ai/${id}.png`)).arrayBuffer());
  assert.deepEqual(short, Buffer.from(await (await get(`/before-ai/card.png?${link}`)).arrayBuffer()));
  const landed = new URL((await get(`/before-ai/${id}`, 'Mozilla/5.0 Safari/605')).headers.get('location'));
  assert.equal(landed.searchParams.get('id'), id, 'the page can tell whether this browser made it');
  assert.equal(landed.searchParams.get('n'), 'dthree');
  assert.equal((await get('/before-ai/AAAAAAAA', 'Mozilla/5.0 Safari/605')).headers.get('location'), 'https://dthree.me/before-ai/');
  assert.equal((await get('/before-ai/AAAAAAAA.png')).status, 404);
  assert.equal((await get('/before-ai/AAAAAAAA')).status, 302);
  assert.equal((await get('/pre-ai-flex/card?gh=5')).status, 200, 'links shared before the move still preview');
});

test('saving refuses bad cards and floods, filters names, and survives an id already taken', async t => {
  const { rows, db } = table();
  const get = await start(t, undefined, { db });
  assert.equal((await get('/before-ai/save', 'x', 'gh=0')).status, 400);
  assert.equal((await get('/before-ai/save', 'x', 'x'.repeat(3000))).status >= 400, true);
  assert.equal(rows.size, 0);
  await get('/before-ai/save', 'x', 'gh=5&n=fuck');
  assert.doesNotMatch([...rows.values()][0], /fuck/);
  rows.set(cardId('gh=77'), 'gh=1');
  const id = await (await get('/before-ai/save', 'x', 'gh=77')).text();
  assert.equal(rows.get(id), 'gh=77');
  const closed = await start(t, undefined, { admit: () => false });
  assert.equal((await closed('/before-ai/save', 'x', 'gh=5')).status, 429);
  let now = 0;
  const admit = createAdmission({ burst: 2, perSecond: 1, perDay: 4, now: () => now });
  assert.deepEqual([admit(), admit(), admit()], [true, true, false]);
  now = 5000;
  assert.deepEqual([admit(), admit(), admit()], [true, true, false]);
  now = 60_000;
  assert.equal(admit(), false, 'the day has a ceiling');
  now = 86_400_000;
  assert.equal(admit(), true);
});

test('a portrait card keeps its shape through a short link and earns the right title', async t => {
  const { rows, db } = table();
  const get = await start(t, undefined, { db });
  const wide = await (await get('/before-ai/save', 'x', 'gh=5000&n=dc')).text();
  const portrait = await (await get('/before-ai/save', 'x', 'gh=5000&n=dc&f=p')).text();
  assert.notEqual(wide, portrait);
  assert.match(rows.get(portrait), /f=p/);
  const [a, b] = await Promise.all([wide, portrait].map(async id => Buffer.from(await (await get(`/before-ai/${id}.png`)).arrayBuffer())));
  assert.notDeepEqual(a, b);
  const title = (query) => TITLES[rank(readCard(new URLSearchParams(query)).stats)];
  assert.equal(title('gh=99'), 'Had potential');
  assert.equal(title('gh=100'), 'Sort of awesome');
  assert.equal(title('gh=1000&lc=1'), 'Kind of a big deal', 'a weak number never drags a strong one down');
  assert.equal(title('gh=10000'), 'Legendary');
  assert.equal(title('gh=1000&so=10000&npm=10000000'), 'Legendary', 'three big deals are legendary together');
  assert.equal(title('wpm=250'), 'Kind of a big deal', 'typing alone tops out');
  assert.equal(title('hn=200803j'), 'Had potential', 'a join date is not an achievement');
});

test('a hidden title stays hidden, and Docker counts are asked for once an hour', async t => {
  assert.notDeepEqual(renderCard(readCard(new URLSearchParams('gh=3'))), renderCard(readCard(new URLSearchParams('gh=3&r=0'))));
  let asked = 0;
  const fetchDocker = (async (url) => {
    asked++;
    return url.includes('/gone/') ? new Response('', { status: 404 })
      : Response.json({ results: [{ date_registered: '2015-01-01T00:00:00Z', pull_count: 9, name: 'private detail' }] });
  });
  const get = await start(t, undefined, { fetchDocker });
  assert.deepEqual(await (await get('/before-ai/lookup?docker=Someone')).json(), [{ since: '2015-01-01T00:00:00Z', pulls: 9 }]);
  await get('/before-ai/lookup?docker=someone');
  assert.equal(asked, 1);
  assert.equal((await get('/before-ai/lookup?docker=gone')).status, 404);
  assert.equal((await get('/before-ai/lookup?docker=../x')).status, 400);
});

test('a share counts once per browser with what was really looked up, and can never cost anyone their link', async t => {
  const { rows, shares, db } = table(), me = 'a'.repeat(32);
  const get = await start(t, undefined, { db });
  const save = async body => (await get('/before-ai/save', 'x', body)).text();
  const id = await save(`gh=5&npm=9&_by=${me}&_found=github,leetcode,bogus`);
  assert.deepEqual([...shares], [[`${me} ${id}`, ['github']]], 'only sites on the card count');
  assert.equal(await save(`gh=5&npm=9&_by=${me}&_found=github`), id);
  assert.equal(shares.size, 1);
  assert.equal(rows.get(id), 'gh=5&npm=9', 'nothing about the visitor is in the link');
  await save('gh=6&_by=nonsense&_found=github');
  await save('gh=7');
  assert.equal(shares.size, 1);
  t.mock.method(console, 'error', () => {});
  const broken = await start(t, undefined, { db: { query: (sql, args) => sql.includes('before_ai_shares') ? Promise.reject(new Error('down')) : db.query(sql, args) } });
  assert.match(await (await broken('/before-ai/save', 'x', `gh=8&_by=${me}`)).text(), /^[0-9A-Za-z]{8}$/);
});

test('a ranked card keeps its shape through a link and puts each site rank under its number', async () => {
  const { decode } = await import('../src/before-ai/app/link.mjs');
  const { topOf, bestRank, shareOf } = await import('../src/before-ai/app/ranks.mjs');
  const card = decode(new URLSearchParams(encode({ name: 'dthree', theme: 'dark', format: 'ranked', stats: [stat('stackoverflow', 18981), stat('typing', 125)] })));
  assert.equal(card.format, 'ranked');
  assert.equal(decode(new URLSearchParams(link)).format, 'wide', 'older links keep the wide card');
  const so = { key: 'stackoverflow', value: 18981 };
  assert.ok(shareOf(so) < 0.001, 'nearly twenty thousand reputation is rare');
  assert.match(topOf(so), /^top 0\.0\d%$/);
  assert.equal(topOf({ key: 'stackoverflow', value: 1 }), null, 'a rank is only shown when it flatters');
  assert.equal(topOf({ key: 'dribbble', value: 50000 }), null, 'a site without a table has no rank');
  assert.equal(topOf({ key: 'hackernews', value: 2015, year: true }), null);
  assert.match(bestRank(card.stats), /^top [\d.]+% (on Stack Overflow|at typing)$/);
  const png = await renderCard(card);
  assert.equal(png.subarray(1, 4).toString(), 'PNG');
});
