// Proxies sub-paths to separately deployed apps (formerly Vercel rewrites).
// Only the paths listed in wrangler.jsonc `assets.run_worker_first` reach this
// Worker; everything else is served from static assets directly.
// `origin` is fetched over the internet; `binding` names a service binding to
// another Worker in this account.
const PROXIES = [
  { prefix: "/sandbox", origin: "https://noguchy-sandbox.vercel.app" },
  { prefix: "/tools/qr", binding: "QR", trailingSlash: true },
  { prefix: "/tools/mahjong", binding: "MAHJONG", trailingSlash: true },
];

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: typeof fetch }, QR: { fetch: typeof fetch }, MAHJONG: { fetch: typeof fetch } }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);
    for (const { prefix, origin, binding, trailingSlash } of PROXIES) {
      if (url.pathname === prefix && trailingSlash) {
        url.pathname = `${prefix}/`;
        return Response.redirect(url.toString(), 308);
      }
      if (url.pathname === prefix || url.pathname.startsWith(`${prefix}/`)) {
        // Assign pathname instead of resolving a relative URL: "//host/x" would
        // otherwise be read as protocol-relative and proxy to an arbitrary host.
        const upstream = new URL(origin ?? url.origin);
        upstream.pathname = url.pathname.slice(prefix.length) || "/";
        upstream.search = url.search;
        const proxied = new Request(upstream, request);
        if (!binding) return fetch(proxied);
        // The bound Worker serves from its own root, so its redirects (e.g.
        // /index.html -> /) point outside the prefix unless we put it back.
        const response = await env[binding].fetch(proxied);
        const location = response.headers.get("Location");
        if (!location?.startsWith("/") || location.startsWith("//")) {
          return response;
        }
        const rewritten = new Response(response.body, response);
        rewritten.headers.set("Location", `${prefix}${location}`);
        return rewritten;
      }
    }
    return env.ASSETS.fetch(request);
  },
};
