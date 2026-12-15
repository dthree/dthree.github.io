// Cloudflare Worker "dthree-flex-links", on the route dthree.me/pre-ai-flex/card*
// GitHub Pages serves everything else. These two paths need a server to draw each card's preview image,
// and the one that does it is the Secrets Project's (its repo, src/server/pre-ai-flex). Nobody sees that address.
// The route also matches any file there starting with "card", so the page must not have one.
// Deployed by hand from the Cloudflare dashboard; keep this copy in step.
const SERVER = "https://thesecretsproject.com";
const PATHS = ["/pre-ai-flex/card", "/pre-ai-flex/card.png"];

export default {
  async fetch(request) {
    const { pathname, search } = new URL(request.url);
    if (!PATHS.includes(pathname)) return new Response(null, { status: 404 });
    if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405 });
    // only the user agent goes along: it decides between the preview and the redirect
    return fetch(SERVER + pathname + search, {
      method: request.method,
      headers: { "User-Agent": request.headers.get("User-Agent") ?? "" },
      redirect: "manual",
      cf: pathname.endsWith(".png") ? { cacheEverything: true } : { cacheTtl: 0 },
    });
  },
};
