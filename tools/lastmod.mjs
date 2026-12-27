// Dates for the sitemap: when did the text of a page really change?
// The website publishes /lastmod.json (fingerprint and date of every page). A new build compares its pages with that
// file: same text, same date; new text, today. lastmod.json in this repository is only the start, for when the live file is missing.
import fs from "node:fs";
import crypto from "node:crypto";

const sha = (x) => crypto.createHash("sha256").update(x).digest("hex").slice(0, 16);
// Header, footer and scripts do not count: Google wants the date of the main text only.
export function fingerprint(file) {
  if (!file.endsWith(".html")) return sha(fs.readFileSync(file));
  const h = fs.readFileSync(file, "utf8"), get = (r) => (h.match(r) ?? ["", ""])[1];
  return sha([get(/<title>([\s\S]*?)<\/title>/), get(/<meta name="description" content="([^"]*)/), get(/<main[^>]*>([\s\S]*)<\/main>/).replace(/<script[\s\S]*?<\/script>/g, "")].join("\n"));
}
async function live(url) {
  for (let n = 0; n < 3; n++) {
    try {
      const r = await fetch(`${url}?t=${Date.now()}`, { signal: AbortSignal.timeout(8000) });
      if (r.status === 404) return null;
      if (r.ok) return await r.json();
    } catch { /* try again */ }
  }
  return null;
}
// pages: { "/pro/": "dist/pro/index.html", ... } → { "/pro/": { hash, date } }. No date at all is better than a wrong one.
export async function lastmod(pages, url, seedFile) {
  const now = await live(url), known = now ?? (fs.existsSync(seedFile) ? JSON.parse(fs.readFileSync(seedFile, "utf8")) : {});
  const today = new Date().toISOString().slice(0, 10), out = {};
  for (const [p, file] of Object.entries(pages)) {
    const hash = fingerprint(file), k = known[p];
    const date = k?.hash === hash ? k.date : now ? today : undefined;
    out[p] = date ? { hash, date } : { hash };
  }
  return out;
}
