// Helpers shared by the Cloudflare Pages Functions. Files starting with "_" are not routes.
export const json = (status, data, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });

export async function hashIp(request, env) {
  const secret = env.HASH_SECRET || env.NEHRA_GEMINI_API_KEY;
  if (!secret) return null; // never store an unprotected IP hash
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(request.headers.get("CF-Connecting-IP") || "unknown"));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Columns that came later. withDb adds them to an older table.
const LATER = ["ALTER TABLE meetup ADD COLUMN day TEXT", "ALTER TABLE meetup ADD COLUMN people TEXT", "ALTER TABLE meetup ADD COLUMN help TEXT"];

// Runs fn(db); creates the tables or adds the columns the first time they are missing.
export async function withDb(env, fn) {
  try {
    return await fn(env.DB);
  } catch (e) {
    const why = String(e && e.message);
    if (/no such column|has no column named/i.test(why)) {
      for (const sql of LATER) await env.DB.prepare(sql).run().catch((x) => { if (!/duplicate column/i.test(String(x && x.message))) throw x; });
      return fn(env.DB);
    }
    if (!/no such table/i.test(why)) throw e;
    const start = Math.max(0, parseInt(env.COUNTER_START || "0", 10) || 0);
    await env.DB.batch([
      env.DB.prepare("CREATE TABLE IF NOT EXISTS counter (id INTEGER PRIMARY KEY, n INTEGER NOT NULL)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS visitors (h TEXT PRIMARY KEY, t INTEGER NOT NULL)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_rate (h TEXT NOT NULL, w INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (h, w))"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS meetup (id INTEGER PRIMARY KEY, saved TEXT NOT NULL, meetup TEXT NOT NULL, name TEXT NOT NULL, contact TEXT NOT NULL, city TEXT NOT NULL, role TEXT, interest TEXT, msg TEXT, lang TEXT, day TEXT, people TEXT, help TEXT, UNIQUE (contact, meetup))"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS meetup_rate (h TEXT NOT NULL, w INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (h, w))"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS live_cache (id INTEGER PRIMARY KEY, t INTEGER NOT NULL, body TEXT)"),
      env.DB.prepare("INSERT OR IGNORE INTO counter (id, n) VALUES (1, ?)").bind(start),
    ]);
    return fn(env.DB);
  }
}
