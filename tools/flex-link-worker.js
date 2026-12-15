// Cloudflare Worker "dthree-flex-links". Deployed by hand from the Cloudflare dashboard; keep this copy in step.
// Routes: dthree.me/before-ai/*         this Worker
//         dthree.me/before-ai/          none (the page itself)
//         dthree.me/before-ai/app/*     none (its files)
//         dthree.me/pre-ai-flex/card*   this Worker (links shared before the move)
//
// GitHub Pages serves the page. What needs a server goes to the Secrets Project's (its repo, src/server/before-ai):
//   <id>, <id>.png      a short link and its preview image
//   card, card.png      the same, with the whole card in the address
//   save                stores a card, answers with its id
// and "lookup" fetches public counts from the two package sites that refuse calls from other sites' pages:
//   ?docker=name → [{ since, pulls }]   ?gems=name → ["gem", …]
const SERVER = "https://thesecretsproject.com";
const CARD = /^\/(before-ai\/(card|[0-9A-Za-z]{8})|pre-ai-flex\/card)(\.png)?$/;
const NAME = /^[\w.-]{1,60}$/;

const reply = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": status === 200 ? "public, max-age=3600" : "no-store" },
});
const ask = (url) => fetch(url, { headers: { "User-Agent": "dthree.me before-ai" }, cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 3600, "400-599": 0 } } });

const lookup = async (query) => {
  const docker = query.get("docker"), gems = query.get("gems");
  if (!NAME.test(docker ?? gems ?? "")) return reply({ error: "bad name" }, 400);
  if (gems) {
    const res = await ask(`https://rubygems.org/api/v1/owners/${gems}/gems.json`);
    return res.ok ? reply((await res.json()).map((g) => g.name)) : reply({ error: "not found" }, res.status === 404 ? 404 : 502);
  }
  // Docker shows outsiders one page of a hundred, so ask for the most-pulled hundred
  const res = await ask(`https://hub.docker.com/v2/repositories/${docker.toLowerCase()}/?page_size=100&ordering=pull_count`);
  if (!res.ok) return reply({ error: "not found" }, res.status === 404 ? 404 : 502);
  const images = (await res.json()).results.map((r) => ({ since: r.date_registered, pulls: r.pull_count }));
  return reply(images);
};

export default {
  async fetch(request) {
    const { pathname, search, searchParams } = new URL(request.url);
    if (pathname === "/before-ai/lookup") return lookup(searchParams);
    if (pathname === "/before-ai/save" && request.method === "POST") {
      return fetch(SERVER + pathname, { method: "POST", headers: { "Content-Type": "text/plain" }, body: (await request.text()).slice(0, 2000) });
    }
    if (!CARD.test(pathname)) return fetch(request);
    if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405 });
    // only the user agent goes along: it decides between the preview and the redirect
    return fetch(SERVER + pathname + search, {
      method: request.method,
      headers: { "User-Agent": request.headers.get("User-Agent") ?? "" },
      redirect: "manual",
      cf: pathname.endsWith(".png") ? { cacheEverything: true, cacheTtlByStatus: { 200: 31536000, "300-599": 0 } } : { cacheTtl: 0 },
    });
  },
};
