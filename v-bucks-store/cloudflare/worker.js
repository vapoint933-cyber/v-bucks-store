/** Cloudflare Worker reverse proxy. Set RENDER_ORIGIN to the HTTPS Render URL. */
export default {
  async fetch(request, env) {
    if (!env.RENDER_ORIGIN) return new Response('Render origin is not configured yet.', { status: 503 });
    const incoming = new URL(request.url);
    const origin = new URL(env.RENDER_ORIGIN);
    const upstream = new URL(incoming.pathname + incoming.search, origin);
    return fetch(new Request(upstream.toString(), request));
  }
};
