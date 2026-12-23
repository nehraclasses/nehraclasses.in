// /counter.php on Cloudflare Pages. Reply: {"count": n}. "counted": false tells the page to try again on the next visit.
import { json, hashIp, withDb } from "./_shared.js";

const DAY = 86400;
const BOT = /bot|crawl|spider|slurp|curl|wget|python|headless|monitor|lighthouse/i;

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json(503, { count: 0, error: "Storage unavailable" });
  const ua = request.headers.get("User-Agent") || "";
  const hit = new URL(request.url).searchParams.get("hit") === "1" && ua && !BOT.test(ua);
  const start = Math.max(0, parseInt(env.COUNTER_START || "0", 10) || 0); // the count is never below this
  try {
    const h = hit ? await hashIp(request, env) : null;
    const count = await withDb(env, async (db) => {
      if (h) {
        const now = Math.floor(Date.now() / 1000);
        // Returns a row only for a new visitor, or one last counted over a day ago.
        const fresh = await db
          .prepare("INSERT INTO visitors (h, t) VALUES (?1, ?2) ON CONFLICT(h) DO UPDATE SET t = ?2 WHERE t < ?3 RETURNING h")
          .bind(h, now, now - DAY)
          .first();
        if (fresh) {
          const res = await db.batch([
            db.prepare("UPDATE counter SET n = MAX(n, ?) + 1 WHERE id = 1 RETURNING n").bind(start),
            db.prepare("DELETE FROM visitors WHERE t < ?").bind(now - DAY),
          ]);
          return res[0].results[0].n;
        }
      }
      const row = await db.prepare("SELECT n FROM counter WHERE id = 1").first();
      return Math.max(row ? row.n : 0, start);
    });
    return json(200, hit ? { count, counted: !!h } : { count });
  } catch (e) {
    console.error("counter:", e);
    return json(503, { count: 0, error: "Storage unavailable" });
  }
}
