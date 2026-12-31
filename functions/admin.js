// /login: private pages for the owner, in English and Hindi. After the login a menu shows every list in PAGES.
// Works only when the secret ADMIN_PASSWORD (14 characters or more) is set in Cloudflare. The password is never in this repository.
// A new list: write a file like admin-meetup.js and add it to PAGES. It then has the login, the menu and /login/<name>.
import { hashIp, withDb } from "./_shared.js";
import { ist } from "./admin-util.js";
import { meetup } from "./admin-meetup.js";

const PAGES = { meetup };

const HOURS = 12; // how long a login lasts
const TRIES = 10; // wrong passwords per hour from one connection
const MIN = 14;
const COOKIE = "nc_admin";

const T = {
  hi: {
    title: "Nehra Classes एडमिन", only: "यह पेज सिर्फ़ एडमिन के लिए है।", student: "स्टूडेंट लॉगिन यहाँ है", pw: "पासवर्ड", login: "लॉगिन करें", logout: "लॉगआउट", menu: "मेनू", csv: "Excel फ़ाइल (CSV)", swap: "English",
    many: "बहुत बार गलत पासवर्ड डाला गया। एक घंटे बाद कोशिश करें।", wrong: "पासवर्ड गलत है।", again: "दोबारा लॉगिन करें।",
    closed: "एडमिन पेज अभी बंद है", closedP: `Cloudflare में Secret <b>ADMIN_PASSWORD</b> जोड़ें (कम से कम ${MIN} अक्षर)।`, fail: "पेज नहीं खुला", failP: "थोड़ी देर बाद फिर कोशिश करें।",
  },
  en: {
    title: "Nehra Classes admin", only: "This page is only for the admin.", student: "Student login is here", pw: "Password", login: "Log in", logout: "Log out", menu: "Menu", csv: "Excel file (CSV)", swap: "हिन्दी",
    many: "Too many wrong passwords. Try again in an hour.", wrong: "The password is wrong.", again: "Please log in again.",
    closed: "The admin page is closed", closedP: `Add the secret <b>ADMIN_PASSWORD</b> in Cloudflare (${MIN} characters or more).`, fail: "The page did not open", failP: "Try again in a little while.",
  },
};
const langOf = (request) => (/(?:^|;\s*)nc_admin_lang=hi(?:;|$)/.test(request.headers.get("Cookie") || "") ? "hi" : "en"); // English first
const swap = (lang, here) => `<a class="b" href="${here}?lang=${lang === "hi" ? "en" : "hi"}" lang="${lang === "hi" ? "en" : "hi"}">${T[lang].swap}</a>`;

const enc = new TextEncoder();
const sign = async (secret, text) => {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
};
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
// Compares two texts in the same time, whatever they are.
async function same(a, b) {
  const k = hex(crypto.getRandomValues(new Uint8Array(32)));
  const [x, y] = await Promise.all([sign(k, a), sign(k, b)]);
  return x.reduce((d, v, i) => d | (v ^ y[i]), 0) === 0;
}
const token = async (pw, until) => `${until}.${hex(await sign(pw, `admin:${until}`))}`;
async function loggedIn(request, pw) {
  const c = (request.headers.get("Cookie") || "").match(/(?:^|;\s*)nc_admin=(\d+)\.[0-9a-f]+/);
  if (!c || Number(c[1]) < Date.now()) return false;
  return same(c[0].slice(c[0].indexOf("=") + 1), await token(pw, c[1]));
}
const cookie = (value, age) => `${COOKIE}=${value}; Path=/login; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;

const SAFE = { "Cache-Control": "no-store, private", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin" };
const go = (to, extra = {}) => new Response(null, { status: 303, headers: { Location: to, ...SAFE, ...extra } });

function page(status, lang, body, { title = T[lang].title, script = "" } = {}) {
  const nonce = hex(crypto.getRandomValues(new Uint8Array(16)));
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style nonce="${nonce}">
:root{color-scheme:light dark;--bg:#fff;--card:#F3F8F1;--line:#D5DED2;--ink:#0B1354;--muted:#525B78;--green:#1A7F0B;--red:#B91C1C}
@media (prefers-color-scheme:dark){:root{--bg:#0E1428;--card:#18203A;--line:#33405F;--ink:#E9EDF8;--muted:#AAB4CF;--green:#6FD35D;--red:#FCA5A5}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,"Noto Sans Devanagari",sans-serif}
main{max-width:1240px;margin:0 auto;padding:24px 18px 60px}h1{font-size:1.6rem;margin:0}h2{font-size:1.1rem;margin:28px 0 10px}
header,.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}header h1{margin-right:auto}.bar{margin:14px 0}
input,select,button,.b{font:inherit;color:inherit;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px 13px;min-height:44px;text-decoration:none}
button,.b{cursor:pointer;font-weight:600}.main{background:#1A7F0B;border-color:#1A7F0B;color:#fff}
.menu{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:24px}.menu a{display:block;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;color:inherit;text-decoration:none}.menu a:hover{border-color:var(--green)}.menu b{display:block;font-size:1.15rem}
.login a{color:var(--green)}.login{max-width:380px;margin:12vh auto 0;display:grid;gap:14px}.login input{width:100%}.err{color:var(--red);font-weight:600;margin:0}
.cities{display:flex;flex-wrap:wrap;gap:8px}.cities button{background:var(--card)}.cities button[aria-pressed=true]{background:#1A7F0B;border-color:#1A7F0B;color:#fff}
#q{flex:1 1 240px;min-width:0}.muted{color:var(--muted)}table{border-collapse:collapse;width:100%}th,td{text-align:left;vertical-align:top;padding:10px;border-bottom:1px solid var(--line)}
th{color:var(--muted);font-size:.88rem;white-space:nowrap}td a{color:var(--green)}td{overflow-wrap:break-word}.msg{overflow-wrap:anywhere;min-width:110px}.nw{white-space:nowrap}.del{color:var(--red);font-weight:500;white-space:nowrap}form{margin:0}[hidden]{display:none!important}
@media (max-width:1140px){thead{display:none}tr,td{display:block}tr{border:1px solid var(--line);border-radius:10px;margin-bottom:12px;padding:10px 12px}td{border:0;padding:3px 0}td:empty{display:none}td[data-l]::before{content:attr(data-l) ": ";color:var(--muted)}}
</style></head><body><main>${body}</main>${script ? `<script nonce="${nonce}">${script}</script>` : ""}</body></html>`, {
    status,
    headers: { ...SAFE, "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": `default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'` },
  });
}
const login = (status, lang, here, error = "") => page(status, lang, `<form class="login" method="post" action="/login"><div class="bar"><h1>${T[lang].title}</h1>${swap(lang, here)}</div><p class="muted">${T[lang].only} <a href="https://web.nehraclasses.com/login?orgCode=ljeizx">${T[lang].student}</a></p><input type="hidden" name="do" value="login"><input type="text" name="user" value="nehraclasses" autocomplete="username" hidden>
<label>${T[lang].pw}<input type="password" name="password" autocomplete="current-password" required autofocus></label>${error ? `<p class="err" role="alert">${error}</p>` : ""}<button class="main">${T[lang].login}</button></form>`);

const header = (lang, here, title, extra = "", back = true) => `<header>${back ? `<a class="b" href="/login">← ${T[lang].menu}</a>` : ""}<h1>${title}</h1>${extra}${swap(lang, here)}<form method="post" action="/login"><button name="do" value="logout">${T[lang].logout}</button></form></header>`;

async function home(db, lang) {
  const cards = await Promise.all(Object.entries(PAGES).map(async ([k, p]) => `<a href="/login/${k}"><b>${p.title(lang)}</b><span class="muted">${await p.summary(db, lang)}</span></a>`));
  return page(200, lang, `${header(lang, "/login", T[lang].title, "", false)}<nav class="menu">${cards.join("")}</nav>`);
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url), pw = env.ADMIN_PASSWORD || "", name = url.pathname.split("/")[2] || "";
  const p = Object.hasOwn(PAGES, name) ? PAGES[name] : null, here = p ? `/login/${name}` : "/login", lang = langOf(request), t = T[lang];
  if (request.method !== "GET" && request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, POST", ...SAFE } });
  const want = url.searchParams.get("lang");
  if (request.method === "GET" && (want === "hi" || want === "en")) return go(here, { "Set-Cookie": `nc_admin_lang=${want}; Path=/login; Max-Age=31536000; Secure; HttpOnly; SameSite=Strict` });
  if (pw.length < MIN || !env.DB) return page(503, lang, `<div class="bar"><h1>${t.closed}</h1>${swap(lang, here)}</div><p>${t.closedP}</p>`);
  try {
    if (request.method === "GET") {
      if (!(await loggedIn(request, pw))) return p || !name ? login(200, lang, here) : go("/login");
      if (!p) return name ? go("/login") : await withDb(env, (db) => home(db, lang));
      const rows = await withDb(env, (db) => p.rows(db));
      if (url.searchParams.has("csv")) return new Response(p.csv(rows, lang), { headers: { ...SAFE, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${name}-${ist(new Date().toISOString()).slice(0, 10)}.csv"` } });
      return page(200, lang, header(lang, here, p.title(lang), rows.length ? `<a class="b main" href="${here}?csv=1">${t.csv}</a>` : "") + p.body(rows, lang), { title: p.title(lang), script: rows.length ? p.script : "" });
    }
    if (request.headers.get("Origin") !== url.origin) return new Response("Forbidden", { status: 403, headers: SAFE });
    if (!(Number(request.headers.get("Content-Length")) <= 4000)) return new Response("Too large", { status: 413, headers: SAFE });
    const form = await request.formData().catch(() => new FormData()), what = form.get("do");
    if (what === "logout") return go("/login", { "Set-Cookie": cookie("", 0) });
    if (what === "login") {
      const h = "admin:" + ((await hashIp(request, env)) ?? "all"), hour = Math.floor(Date.now() / 36e5);
      // Counted before the check, so that many tries at once do not get past the limit.
      const { n } = await withDb(env, (db) => db.prepare("INSERT INTO meetup_rate (h, w, n) VALUES (?, ?, 1) ON CONFLICT(h, w) DO UPDATE SET n = n + 1 RETURNING n").bind(h, hour).first());
      if (n > TRIES) return login(429, lang, here, t.many);
      if (!(await same(String(form.get("password") ?? ""), pw))) return login(401, lang, here, t.wrong);
      await env.DB.prepare("DELETE FROM meetup_rate WHERE h = ?").bind(h).run();
      const until = Date.now() + HOURS * 36e5;
      return go("/login", { "Set-Cookie": cookie(await token(pw, until), HOURS * 3600) });
    }
    if (!(await loggedIn(request, pw))) return login(401, lang, here, t.again);
    if (p && what === "delete" && /^\d{1,15}$/.test(form.get("id") ?? "")) {
      await p.remove(env.DB, Number(form.get("id")));
      return go(here);
    }
    return new Response("Bad request", { status: 400, headers: SAFE });
  } catch (e) {
    console.error("admin:", e && e.message);
    return page(503, lang, `<h1>${t.fail}</h1><p>${t.failP}</p>`);
  }
}
