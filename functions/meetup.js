// POST /meetup/join: saves an answer of the form on /meetup/ in the D1 table "meetup". Nothing reads the table for visitors.
// See the list: /login (CLOUDFLARE.md, "Private pages").
import { json, hashIp, withDb } from "./_shared.js";

const PER_HOUR = 20; // answers from one internet connection (a whole class may share one)
const PER_DAY = 1000; // all answers together
const ROLES = ["student", "fresher", "working", "other"];
const INTERESTS = ["linux", "devops", "cloud", "networking", "career"];
const DAYS = ["sat", "sun", "any"];
const PEOPLE = ["1", "2", "3", "4"]; // 4: four or more
const HELP = ["venue", "speak", "organise", "no"];
const one = (list, v) => (list.includes(v) ? v : "");
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export function check(b) {
  const name = clean(b.name, 80), raw = clean(b.contact, 120), digits = raw.replace(/[\s().-]/g, "");
  if (name.length < 2) return { error: "name" };
  let contact;
  if (/^\+?\d{10,15}$/.test(digits)) {
    // the same Indian number, however it was typed: 98…, 098…, +91 98…
    const d = digits.replace(/^\+/, "").replace(/^0(?=\d{10}$)/, "");
    contact = "+" + (d.length === 10 ? "91" + d : d);
  } else if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw)) contact = raw.toLowerCase();
  else return { error: "contact" };
  const city = clean(b.city, 60).replace(/(^|[\s/(-])([a-z])/g, (_, a, c) => a + c.toUpperCase());
  if (city.length < 2) return { error: "city" };
  if (b.agree !== true) return { error: "agree" };
  return { row: { name, contact, city, role: one(ROLES, b.role), interest: one(INTERESTS, b.interest), day: one(DAYS, b.day), people: one(PEOPLE, b.people), help: one(HELP, b.help), msg: clean(b.msg, 500),
    meetup: /^\d{4}-\d\d-\d\d$/.test(b.meetup) ? b.meetup : "", lang: b.lang === "hi" ? "hi" : "en" } };
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") return json(405, { ok: false, error: "fail" }, { Allow: "POST" });
  if (request.headers.get("Origin") !== new URL(request.url).origin) return json(403, { ok: false, error: "fail" });
  if (Number(request.headers.get("Content-Length")) > 8000) return json(413, { ok: false, error: "fail" });
  const text = await request.text();
  if (text.length > 8000) return json(413, { ok: false, error: "fail" });
  let b;
  try { b = JSON.parse(text); } catch { b = null; }
  if (!b || typeof b !== "object") return json(400, { ok: false, error: "fail" });
  if (b.website) return json(200, { ok: true }); // only programs fill in the hidden field
  const { row: r, error } = check(b);
  if (error) return json(400, { ok: false, error });
  if (!env.DB) return json(503, { ok: false, error: "fail" });
  try {
    const h = (await hashIp(request, env)) ?? "all", hour = Math.floor(Date.now() / 36e5), now = new Date().toISOString().slice(0, 19) + "Z";
    const limited = await withDb(env, async (db) => {
      const { n } = await db.prepare("INSERT INTO meetup_rate (h, w, n) VALUES (?, ?, 1) ON CONFLICT(h, w) DO UPDATE SET n = n + 1 RETURNING n").bind(h, hour).first();
      if (n === 1) await db.prepare("DELETE FROM meetup_rate WHERE w < ?").bind(hour).run();
      if (n > (h === "all" ? 100 : PER_HOUR)) return true;
      const day = await db.prepare("SELECT COUNT(*) AS n FROM meetup WHERE saved > ?").bind(new Date(Date.now() - 864e5).toISOString().slice(0, 19) + "Z").first();
      return day.n >= PER_DAY;
    });
    if (limited) return json(429, { ok: false, error: "many" });
    // The same person for the same meetup: the new answer replaces the old one.
    await withDb(env, (db) => db.prepare(`INSERT INTO meetup (saved, meetup, name, contact, city, role, interest, msg, lang, day, people, help) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(contact, meetup) DO UPDATE SET saved = excluded.saved, name = excluded.name, city = excluded.city, role = excluded.role, interest = excluded.interest, msg = excluded.msg, lang = excluded.lang, day = excluded.day, people = excluded.people, help = excluded.help`)
      .bind(now, r.meetup, r.name, r.contact, r.city, r.role, r.interest, r.msg, r.lang, r.day, r.people, r.help).run());
    return json(200, { ok: true });
  } catch (e) {
    console.error("meetup:", e && e.message); // never the answer itself
    return json(503, { ok: false, error: "fail" });
  }
}
