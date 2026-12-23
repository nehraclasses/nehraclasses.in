// Entry point on Cloudflare Workers. Static files come from dist/; only these two paths run code.
import { onRequest as ai } from "./functions/ai.php.js";
import { onRequestGet as counter } from "./functions/counter.php.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/ai.php") return ai({ request, env });
    if (pathname === "/counter.php") {
      if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET" } });
      return counter({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
