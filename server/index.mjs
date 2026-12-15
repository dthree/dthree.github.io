// The small server behind dthree.me, for what GitHub Pages can't do. Its own process and database, on a machine
// it shares with other projects and nothing else.
import { createServer } from 'node:http';
import pg from 'pg';
import { beforeAi } from './before-ai.mjs';

const BODY_LIMIT = 4096;

const readBody = async req => {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > BODY_LIMIT) throw Object.assign(new Error('Body too large'), { status: 413 });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
};

export const serve = handlers => createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url, 'http://local'); } catch { res.writeHead(400).end(); return; }
  const request = {
    method: req.method, path: url.pathname, query: url.searchParams, host: req.headers.host ?? '',
    agent: req.headers['user-agent'] ?? '', text: () => readBody(req),
  };
  try {
    for (const handle of handlers) {
      const answer = await handle(request);
      if (!answer) continue;
      res.writeHead(answer.status, { 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', ...answer.headers });
      res.end(req.method === 'HEAD' ? undefined : answer.body);
      return;
    }
    res.writeHead(404).end();
  } catch (error) {
    if (!error.status) console.error(`${req.method} ${url.pathname} failed:`, error.message);
    if (!res.headersSent) res.writeHead(error.status ?? 503, { 'Cache-Control': 'no-store' });
    res.end();
  }
});

if (process.argv[1] === import.meta.filename) {
  // Over the machine's own socket, where Postgres knows this process by its user: no password to keep.
  const database = new pg.Pool({ host: process.env.PGHOST ?? '/var/run/postgresql', database: 'dthree', max: 4, connectionTimeoutMillis: 2000, statement_timeout: 3000 });
  database.on('error', error => console.error('Database connection lost:', error.message));
  const health = async ({ path }) => {
    if (path !== '/health') return null;
    await database.query('SELECT 1 FROM before_ai_cards LIMIT 1');
    return { status: 200, headers: { 'Cache-Control': 'no-store' }, body: 'ok' };
  };
  const server = serve([health, beforeAi({ database })]);
  server.listen(Number(process.env.PORT ?? 7781), '127.0.0.1', () => console.log('Listening'));
  process.on('SIGTERM', () => { server.close(() => database.end().then(() => process.exit(0))); server.closeIdleConnections(); });
}
