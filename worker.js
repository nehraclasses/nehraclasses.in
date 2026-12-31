// Entry point on Cloudflare Workers. Five paths run code; pages come from dist/ after the address check.
// Images, scripts and other files skip this code (run_worker_first in wrangler.jsonc).
import { onRequest as ai } from "./functions/ai.php.js";
import { onRequestGet as counter } from "./functions/counter.php.js";
import { onRequestGet as live } from "./functions/live.js";
import { onRequest as meetup } from "./functions/meetup.js";
import { onRequest as admin } from "./functions/admin.js";

const ROOT = "nehraclasses.in";
const WWW = "www.nehraclasses.in";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    if (pathname === "/ai.php") return ai({ request, env });
    if (pathname === "/meetup/join") return meetup({ request, env });
    if (pathname === "/counter.php" || pathname === "/live.json") {
      if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET" } });
      return (pathname === "/live.json" ? live : counter)({ request, env });
    }
    // The page was called /nehra-xterm/ before. Old links, bookmarks and search results still work.
    const renamed = pathname.replace(/^(\/hi)?\/nehra-xterm(\/.*)?$/, (_, hi = "", rest = "/") => `${hi}/nehraxterm${rest}`);
    if (renamed !== pathname) {
      url.hostname = url.hostname === ROOT ? WWW : url.hostname;
      if (url.hostname === WWW) url.protocol = "https:";
      url.pathname = renamed;
      return Response.redirect(url.href, 301);
    }
    // One address for every page: https://www.nehraclasses.in
    if (url.hostname === ROOT || (url.hostname === WWW && url.protocol === "http:")) {
      url.hostname = WWW;
      url.protocol = "https:";
      return Response.redirect(url.href, 301);
    }
    if (pathname === "/login" || pathname.startsWith("/login/")) return admin({ request, env });
    return env.ASSETS.fetch(request);
  },
};
