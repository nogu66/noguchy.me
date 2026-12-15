// Proxies sub-paths to separately deployed apps (formerly Vercel rewrites).
// Only the paths listed in wrangler.jsonc `assets.run_worker_first` reach this
// Worker; everything else is served from static assets directly.
const PROXIES = [
  { prefix: "/sandbox", origin: "https://noguchy-sandbox.vercel.app" },
  {
    prefix: "/tools/qr",
    origin: "https://qrcode-generator-npj.pages.dev",
    trailingSlash: true,
  },
];

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: typeof fetch } }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);
    for (const { prefix, origin, trailingSlash } of PROXIES) {
      if (url.pathname === prefix && trailingSlash) {
        url.pathname = `${prefix}/`;
        return Response.redirect(url.toString(), 308);
      }
      if (url.pathname === prefix || url.pathname.startsWith(`${prefix}/`)) {
        // Assign pathname instead of resolving a relative URL: "//host/x" would
        // otherwise be read as protocol-relative and proxy to an arbitrary host.
        const upstream = new URL(origin);
        upstream.pathname = url.pathname.slice(prefix.length) || "/";
        upstream.search = url.search;
        return fetch(new Request(upstream, request));
      }
    }
    return env.ASSETS.fetch(request);
  },
};
