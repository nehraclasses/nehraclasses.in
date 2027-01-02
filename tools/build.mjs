// Builds the website into dist/. Run: node tools/build.mjs   (no packages needed, Node 18+)
// Sources: index.html (home page, course data, texts), faq-data.js, downloads*.json, partials/, tools/pages.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import zlib from "node:zlib";
import { TOOLS, UI, APPS } from "./pages.mjs";
import { installPage, storeButtons, storeRow } from "./install.mjs";
import { demoVideo } from "./video.mjs";
import { T as MEET, meetupBody, meetupLine, meetupScript } from "./meetup.mjs";
import { roadmapBody, roadmapScript, T as ROAD } from "./roadmap.mjs";
import { lastmod } from "./lastmod.mjs";

process.chdir(path.join(import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname), ".."));
const SITE = "https://www.nehraclasses.in";
const OUT = "dist";
const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const src = read("index.html");
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const must = (cond, msg) => { if (!cond) throw new Error("build: " + msg); };

// ---------- read data out of the sources ----------
function literal(text, marker) {
  const at = text.indexOf(marker);
  must(at >= 0, `"${marker}" not found`);
  const start = at + marker.length - 1;
  const open = text[start], close = open === "[" ? "]" : "}";
  let depth = 0, q = null;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === "\\") i++; else if (c === q) q = null; }
    else if (c === '"' || c === "'" || c === "`") q = c;
    else if (c === "/" && text[i + 1] === "/") i = text.indexOf("\n", i);
    else if (c === "/" && text[i + 1] === "*") i = text.indexOf("*/", i) + 1;
    else if (c === open) depth++;
    else if (c === close && --depth === 0) return vm.runInNewContext("(" + text.slice(start, i + 1) + ")");
  }
  throw new Error("build: unclosed literal " + marker);
}
const COURSES = literal(src, "var C=[");
const MEM = literal(src, "var MEM={");
const FREE = literal(src, "var FREE=[");
const I18N = literal(src, "var I18N={");
const FAQS = literal(read("faq-data.js"), "const FAQS = [");
const DL = JSON.parse(read("downloads.json"));
const css = src.match(/<style>([\s\S]*?)<\/style>/)[1];
const between = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i + a.length); must(i >= 0 && j > i, `block "${a}"`); return src.slice(i, j); };

// ---------- HTML helpers ----------
// Replaces the content of every element that has data-i18n="key" with the text for this language.
function translate(html, dict) {
  // data-i18n-ph: placeholder, data-i18n-al: aria-label
  html = html.replace(/<[a-z][^>]*\bdata-i18n-(ph|al)="([^"]+)"[^>]*>/g, (tag, k, key) => dict[key] == null ? tag : tag.replace(k === "ph" ? /\splaceholder="[^"]*"/ : /\saria-label="[^"]*"/, () => ` ${k === "ph" ? "placeholder" : "aria-label"}="${esc(dict[key])}"`));
  const re = /<([a-z][a-z0-9]*)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>/g;
  let out = "", pos = 0, m;
  while ((m = re.exec(html))) {
    if (m.index < pos || dict[m[2]] == null) continue;
    const tag = new RegExp(`<(/?)${m[1]}\\b[^>]*>`, "g");
    tag.lastIndex = re.lastIndex;
    let depth = 1, t;
    while (depth && (t = tag.exec(html))) depth += t[1] ? -1 : 1;
    must(!depth, `unclosed <${m[1]} data-i18n="${m[2]}">`);
    out += html.slice(pos, re.lastIndex) + esc(dict[m[2]]);
    pos = t.index;
  }
  return out + html.slice(pos);
}
const base = (l) => (l === "hi" ? "/hi" : "");
const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
const alternates = (p) => ["en", "hi", "x-default"].map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${base(l)}${p}">`).join("\n");

const urls = [];
function write(p, html) { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }
function page(p, lang, html) { write(base(lang) + p + "index.html", html); urls.push({ p, lang }); }

const ORG = {
  "@type": "EducationalOrganization", "@id": SITE + "/#org", name: "Nehra Classes", url: SITE + "/", logo: SITE + "/logo.png",
  slogan: "Igniting The Minds", foundingDate: "2018-01", email: "nehraclasses@gmail.com", telephone: "+919410219232",
  address: { "@type": "PostalAddress", addressLocality: "Modinagar", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  founder: { "@type": "Person", name: "Vikas Nehra", image: SITE + "/vikas-nehra.png", sameAs: "https://www.linkedin.com/in/ervikasnehra/" },
  sameAs: ["https://www.youtube.com/@NehraClasses", "https://www.linkedin.com/company/nehraclasses/", "https://twitter.com/nehraclasses/", "https://facebook.com/nehraclasses/", "https://www.instagram.com/nehraclasses/", "https://github.com/nehraclasses", "https://t.me/NehraClasses", "https://www.nehraclasses.com"],
};
const L = (o, k, lang) => (lang === "hi" ? o[k + "_hi"] ?? o[k] : o[k]);
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })) });

// ---------- NehraXterm privacy policy (pop-up on the home page, and the page that the app opens) ----------
const PRIV = {
  en: { t: "NehraXterm and NehraXterm Pro: Privacy Policy", date: "Effective date: 27 December 2026", file: "partials/xterm-privacy.html",
    intro: "This policy covers NehraXterm (in.nehraclasses.nehraxterm) for Android, Windows, Linux, macOS, iPhone and iPad, and NehraXterm Pro (in.nehraclasses.nehraxterm.pro) for Windows, Linux and macOS, made by Nehra Classes. Contact:", end: ".",
    desc: "Privacy policy of NehraXterm and NehraXterm Pro by Nehra Classes: no ads and no analytics, and what the licence of Pro stores." },
  hi: { t: "NehraXterm और NehraXterm Pro: प्राइवेसी पॉलिसी", date: "लागू होने की तारीख़: 27 दिसंबर 2026", file: "partials/xterm-privacy.hi.html",
    intro: "यह पॉलिसी Nehra Classes के बनाए NehraXterm (in.nehraclasses.nehraxterm) के Android, Windows, Linux, macOS, iPhone और iPad वर्ज़न पर, और NehraXterm Pro (in.nehraclasses.nehraxterm.pro) के Windows, Linux और macOS वर्ज़न पर लागू है। यह अंग्रेज़ी पॉलिसी का अनुवाद है; अंतर होने पर अंग्रेज़ी वाली मान्य होगी। संपर्क:", end: "",
    desc: "Nehra Classes के NehraXterm और NehraXterm Pro की प्राइवेसी पॉलिसी: कोई विज्ञापन या एनालिटिक्स नहीं, और Pro का लाइसेंस क्या जानकारी रखता है।" },
};
// ---------- Nehra Cyber Safety Challenge privacy policy (Google Play and the app link to this page) ----------
const CYBER = {
  en: { t: "Nehra Cyber Safety Challenge: Privacy Policy", date: "Effective date: 25 December 2026", file: "partials/cyber-privacy.html",
    intro: "This policy covers the Nehra Cyber Safety Challenge app (in.nehraclasses.cybersafetychallenge) for Android, made by Nehra Classes. Contact:", end: ".",
    desc: "Privacy policy of the Nehra Cyber Safety Challenge app by Nehra Classes: no data collection, no login, no ads and no analytics." },
  hi: { t: "Nehra Cyber Safety Challenge: प्राइवेसी पॉलिसी", date: "लागू होने की तारीख़: 25 दिसंबर 2026", file: "partials/cyber-privacy.hi.html",
    intro: "यह पॉलिसी Nehra Classes के बनाए Android ऐप Nehra Cyber Safety Challenge (in.nehraclasses.cybersafetychallenge) पर लागू है। यह अंग्रेज़ी पॉलिसी का अनुवाद है; अंतर होने पर अंग्रेज़ी वाली मान्य होगी। संपर्क:", end: "",
    desc: "Nehra Classes के Nehra Cyber Safety Challenge ऐप की प्राइवेसी पॉलिसी: कोई डेटा कलेक्शन, लॉगिन, विज्ञापन या एनालिटिक्स नहीं।" },
};
const CYBER_PATH = "/cybersafety-privacy";
// ---------- privacy policy of this website ----------
const SITE_PRIV = {
  en: { t: "Nehra Classes Website: Privacy Policy", date: "Effective date: 2 January 2027", file: "partials/site-privacy.html",
    intro: "This policy covers the website www.nehraclasses.in, run by Nehra Classes. Our apps have their own policies. Contact:", end: ".",
    desc: "Privacy policy of the website nehraclasses.in: what the meetup form, Nehra AI and the visitor counter save, and how to have your details deleted." },
  hi: { t: "Nehra Classes वेबसाइट: प्राइवेसी पॉलिसी", date: "लागू होने की तारीख़: 2 जनवरी 2027", file: "partials/site-privacy.hi.html",
    intro: "यह पॉलिसी Nehra Classes की वेबसाइट www.nehraclasses.in पर लागू है। हमारे ऐप्स की पॉलिसी अलग हैं। यह अंग्रेज़ी पॉलिसी का अनुवाद है; अंतर होने पर अंग्रेज़ी वाली मान्य होगी। संपर्क:", end: "",
    desc: "nehraclasses.in की प्राइवेसी पॉलिसी: मीटअप फ़ॉर्म, Nehra AI और विज़िटर काउंटर क्या सेव करते हैं, और अपनी जानकारी कैसे हटवाएँ।" },
};
const SITE_PRIV_PATH = "/privacy";
const privacyText = (lang, P = PRIV) => { const v = P[lang]; return `<p style="color:var(--muted)">${v.date}</p>
<p style="color:var(--muted)">${v.intro} <a href="mailto:nehraclasses@gmail.com">nehraclasses@gmail.com</a>${v.end}</p>
<div class="pol-list">
${read(v.file)}</div>`; };
const PRIVACY_PATH = "/nehraxterm-privacy";
function privacy(lang, P = PRIV, path = PRIVACY_PATH) {
  const v = P[lang], url = SITE + base(lang) + path, other = lang === "hi" ? "/" : "/hi/";
  const html = layout({ p: "", lang, title: v.t, desc: v.desc, body: `<h1>${v.t}</h1>\n${privacyText(lang, P)}` });
  write(base(lang) + path + ".html", html.replace('<meta name="robots" content="noindex">', `<link rel="canonical" href="${url}">\n${alternates(path)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url)
    .replace(`<a class="tool-btn" href="${other}"`, `<a class="tool-btn" href="${other}${path.slice(1)}.html"`));
}

// ---------- downloads of all apps (pop-up on the home page, and /downloads/) ----------
const DL_ICON = literal(src, "var DL_ICON={");
const dlData = (f) => (fs.existsSync(f) ? JSON.parse(read(f)) : { tool: {}, files: [] });
const OS_NAME = { windows: "Windows", linux: "Linux", macos: "macOS", android: "Android", ios: "iPhone / iPad" };
function platformBlock(os, data, lang, head, app) {
  const d = I18N[lang], a = APPS[lang], t = data.tool ?? {};
  const files = (data.files ?? []).filter((f) => f.platform === os);
  const rows = files.map((f) => {
    const soon = f.coming_soon || !f.url;
    must(soon || /^https:\/\//.test(f.url), `download address of ${f.label}`);
    const note = [L(f, "note", lang) !== f.note ? f.note_hi : a.notes[`${os}-${f.type}`] ?? f.note, f.size].filter(Boolean).join(" · ");
    return `<div class="app-file"><div><b>${esc(f.label)}</b><small>${esc(note)}</small></div>${soon ? `<span class="app-soon">${esc(d.dl_soon)}</span>`
      : `<a class="btn green sm" href="${esc(f.url)}" aria-label="${esc(`${d.dl_btn}: ${String(t.name).replace("Nehra Xterm", "NehraXterm")} ${f.label}`)}">&#11015; ${esc(d.dl_btn)}</a>`}${!soon && f.sha256 ? `<details><summary>SHA-256</summary><p class="dl-sha">${esc(f.sha256)}</p></details>` : ""}</div>`;
  });
  if (!rows.length) rows.push(`<div class="app-file"><div><b>${OS_NAME[os]}</b><small>${esc(os === "ios" ? d.dl_ios_soon : d.dl_none)}</small></div><span class="app-soon">${esc(d.dl_soon)}</span></div>`);
  const link = /^https:\/\//.test(t.changelog_url ?? "") ? `<a href="${esc(t.changelog_url)}" target="_blank" rel="noopener">${esc(d.dl_changelog)}</a>` : "";
  return `<div class="app-plat"><div class="app-plat-h"><span class="dl-ico">${DL_ICON[os]}</span><${head} class="os-name">${OS_NAME[os]}</${head}>${files.length && t.version ? `<span>${esc(d.dl_version)} ${esc(t.version)}</span>${t.released ? `<span>${esc(d.dl_released)}: ${esc(t.released)}</span>` : ""}${link}` : ""}</div>${storeRow(app, os, lang)}${rows.join("")}</div>`;
}
const PRO = dlData("downloads-pro.json");
const buyBtn = (lang, cls = "btn green") => `<a class="${cls}" href="${base(lang)}/pro/#buy">${esc(APPS[lang].pro.buy)}</a>`;
const proFeats = (lang, list = "feats") => `<ul class="xt-feats">${APPS[lang].pro[list].map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join("")}</ul>`;
// The two cards on the home page. Name, logo and button open the pop-up with the versions of this app; without JavaScript, the page /downloads/.
function appCards(lang) {
  const a = APPS[lang], x = a.pro, d = I18N[lang], b = base(lang);
  const open = (id) => `href="${b}/downloads/#${id}" data-open-downloads="${id}"`;
  const head = (id, name, tag) => `<a class="xt-head" ${open(id)}><img src="/apps/${id}.webp" alt="" width="76" height="76" loading="lazy"><div><h3>${esc(name)}</h3><span class="xt-tag">${esc(tag)}</span></div></a>`;
  const ver = (t, os) => `<p class="xt-ver">${esc(d.dl_version)} ${esc(t.version)} · ${esc(os)}</p>`;
  return `<div class="xt-cards">
<article class="xt-card pro">${head("nehraxterm-pro", x.name, x.trial)}
${demoVideo("nehraxterm-pro", lang, esc)}
<p class="xt-plus">${esc(x.desc)}</p>
${proFeats(lang)}
<div class="xt-foot"><p class="xt-price" style="margin:0"><b>${x.price}</b> ${esc(x.alt)}<small>${esc(x.per)}</small></p>${ver(PRO.tool, x.os)}
<div class="xt-btns"><a class="btn green" ${open("nehraxterm-pro")}>${esc(x.get)}</a><a class="btn" href="${b}/pro/">${esc(x.see)}</a></div>${storeButtons("nehraxterm-pro")}</div></article>
<article class="xt-card">${head("nehraxterm", a.xterm.name, x.free)}
${demoVideo("nehraxterm", lang, esc)}
<p>${esc(d.dl_about_p)}</p>
${proFeats(lang, "freeFeats").replace("<ul ", '<ul style="margin-top:16px" ')}
<ul class="dl-chips">${a.xterm.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
<div class="xt-foot">${ver(DL.tool, "Windows, Linux, macOS, Android")}
<div class="xt-btns"><a class="btn green" ${open("nehraxterm")}>${esc(x.get)}</a><a class="btn" href="${b}/install/#nehraxterm">${esc(a.install)}</a></div>${storeButtons("nehraxterm")}</div></article>
</div>`;
}
// popup: smaller headings, no screenshots
function downloadsBody(lang, popup) {
  const a = APPS[lang], b = base(lang), h = popup ? 4 : 2, pre = popup ? "pop-" : "";
  const pc = DL, android = dlData("downloads-android.json"), ios = dlData("downloads-ios.json"), cyber = dlData("downloads-cyber.json");
  const sec = (id, icon, x, blocks, links, extra = "") => `<section class="app-sec${x === a.pro ? " pro" : ""}" id="${pre}${id}" style="padding-block:24px">
<div class="app-top"><img src="/apps/${icon}.webp" alt="" width="64" height="64" loading="lazy"><div><h${h} class="app-name">${esc(x.name)}</h${h}><p>${esc(x.tag)}</p></div></div>
${x === a.cyber ? "" : demoVideo(id, lang, esc) + "\n"}<p class="app-desc">${esc(x.desc)}</p>
${x.chips ? `<ul class="dl-chips">${x.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>\n` : ""}${extra}${blocks.map(([os, data]) => platformBlock(os, data, lang, `h${h + 1}`, id)).join("\n")}
${x.note ? `<p class="app-note">${esc(x.note)}</p>` : ""}
<p class="app-links">${links.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join("")}</p>
</section>`;
  const shots = popup ? "" : `<div class="app-shots">${a.cyber.shots.map(([f, alt]) => `<img src="/apps/cyber-${f}-${lang}.webp" alt="${esc(alt)}" width="480" height="853" loading="lazy">`).join("")}</div>\n`;
  return `<p class="apps-jump"><a class="btn sm" href="#${pre}nehraxterm-pro">${esc(a.pro.name)}</a><a class="btn sm" href="#${pre}nehraxterm">${esc(a.xterm.name)}</a><a class="btn sm" href="#${pre}cyber-safety">${esc(a.cyber.name)}</a><a class="btn sm" href="${b}/install/">${esc(a.install)}</a></p>
${sec("nehraxterm-pro", "nehraxterm-pro", a.pro, [["windows", PRO], ["linux", PRO], ["macos", PRO]], [[a.install, `${b}/install/`], [a.pro.see, `${b}/pro/`], [a.pro.refund, `${b}/#refund`], [a.privacy, `${b}${PRIVACY_PATH}.html`]],
  `${proFeats(lang)}<p class="xt-price"><b>${a.pro.price}</b> ${esc(a.pro.alt)}<small>${esc(a.pro.per)} · ${esc(a.pro.trial)}</small></p>${buyBtn(lang, "btn sm")}\n`)}
${sec("nehraxterm", "nehraxterm", a.xterm, [["windows", pc], ["linux", pc], ["macos", pc], ["android", android], ["ios", ios]], [[a.install, `${b}/install/#nehraxterm`], [a.guides, `${b}/nehraxterm/`], [a.privacy, `${b}${PRIVACY_PATH}.html`]])}
${sec("cyber-safety", "cyber-safety", a.cyber, [["android", cyber]], [[a.privacy, `${b}${CYBER_PATH}.html`]], shots)}`;
}
function downloads(lang) {
  const a = APPS[lang], u = UI[lang], b = base(lang), p = "/downloads/", t = I18N[lang].nav_apps;
  const body = `${trail(lang, [[u.home, b + "/"], [t]])}
<h1>${esc(a.h1)}</h1><p class="lead">${esc(a.lead)}</p>
${downloadsBody(lang, false)}`;
  page(p, lang, layout({ p, lang, title: a.title, desc: a.lead, graph: [crumbs([[u.home, b + "/"], [t, b + p]])], body, script: OLD_INSTALL_LINKS }));
}
// The guide was part of /downloads/ for a short time: old links such as /downloads/#install-ubuntu go to /install/#ubuntu.
const OLD_INSTALL_LINKS = `<script>(function(){var m=/^#install(?:-([a-z-]+))?$/.exec(location.hash);if(m)location.replace(location.pathname.replace('/downloads/','/install/')+'#'+(m[1]||'nehraxterm'))})();</script>`;
// Name of the package in our own DNF repository, read from its list (needs Node 22.15+; otherwise the name of the .rpm decides).
function dnfPackage() {
  const dir = "rpm/el10/x86_64/repodata", f = fs.existsSync(dir) && fs.readdirSync(dir).find((x) => x.endsWith("-primary.xml.zst"));
  if (f && zlib.zstdDecompressSync) { const m = /<name>([^<]+)<\/name>/.exec(zlib.zstdDecompressSync(fs.readFileSync(path.join(dir, f))).toString()); if (m) return m[1]; }
  return DL.files.some((x) => x.type === "rpm" && /\/nehraxterm-[^/]*$/.test(x.url)) ? "nehraxterm" : "nehra-xterm";
}
function install(lang) {
  const x = installPage(lang, { pro: PRO, proDnf: fs.existsSync("rpm/pro/x86_64/repodata/repomd.xml"), pc: DL, android: dlData("downloads-android.json"), dnfPkg: dnfPackage(), esc });
  const u = UI[lang], b = base(lang), p = "/install/", t = I18N[lang].nav_install;
  const body = `${trail(lang, [[u.home, b + "/"], [t]])}
<h1>${esc(x.h)}</h1><p class="lead">${esc(x.lead)}</p>
${x.html}
<p class="links"><a class="btn sm" href="${b}/downloads/">${esc(x.files)}</a></p>`;
  page(p, lang, layout({ p, lang, title: x.title, desc: x.desc, graph: [crumbs([[u.home, b + "/"], [t, b + p]])], body, script: x.script }));
}

// ---------- home pages ----------
function home(lang) {
  const hi = lang === "hi";
  let h = src.replace('<html lang="en">', `<html lang="${lang}">`);
  const cards = COURSES.map((c) => `<article class="card"><h3><a href="${base(lang)}/courses/${c.slug}/">${esc(L(c, "t", lang))}</a></h3><p>${esc(L(c, "s", lang))}</p></article>`).join("");
  h = h.replace('<div class="grid" id="cgrid"></div>', () => `<div class="grid" id="cgrid">${cards}</div>`);
  const T = I18N[lang];
  const free = FREE.map((c) => `<article class="card"><h3>${esc(L(c, "t", lang))}</h3><p>${esc(L(c, "s", lang))}</p><p class="free-n">${esc((c.free === c.n ? T.free_all : T.free_some).replace("{f}", c.free).replace("{n}", c.n))}</p><div class="row"><a class="btn green sm" href="https://www.youtube.com/playlist?list=${c.pl}" target="_blank" rel="noopener">${esc(T.btn_watch_yt)}</a></div></article>`).join("");
  h = h.replace('id="fgrid"></div>', () => `id="fgrid">${free}</div>`);
  const faq = FAQS.map((f) => `<details class="nc-faq-item${f.top ? " top" : ""}"><summary><span class="nc-faq-badge">${esc(I18N[lang]["fq_" + f.cat] ?? f.cat)}</span> ${esc(L({ q: f.q_en, q_hi: f.q_hi }, "q", lang))}</summary><p>${esc(L({ a: f.a_en, a_hi: f.a_hi }, "a", lang))}</p></details>`).join("");
  must(h.includes("<!-- privacy-text -->"), "privacy pop-up");
  h = h.replace("<!-- privacy-text -->", () => privacyText(lang).replace(/(<\/?)h2>/g, "$1h4>"));
  must(h.includes("<!-- cyber-privacy-text -->"), "cyber privacy pop-up");
  h = h.replace("<!-- cyber-privacy-text -->", () => privacyText(lang, CYBER).replace(/(<\/?)h2>/g, "$1h4>"));
  must(h.includes("<!-- downloads-popup -->"), "downloads pop-up");
  h = h.replace("</style>", () => read("partials/downloads.css") + "</style>");
  must(h.includes("<!-- app-cards -->"), "NehraXterm cards");
  h = h.replace("<!-- app-cards -->", () => appCards(lang));
  h = h.replace("<!-- downloads-popup -->", () => downloadsBody(lang, true));
  must(h.includes("<!-- meetup-next -->"), "next meetup in the card");
  h = h.replace("<!-- meetup-next -->", () => meetupLine(lang, esc));
  must(FAQS.filter((f) => f.top).length, "FAQs with top: true");
  h = h.replace('<div id="nc-faq-list"></div>', () => `<div id="nc-faq-list">${faq}</div>`);
  h = h.replace(/(<script type="application\/json" id="downloads-json-data">)[\s\S]*?(<\/script>)/, (_, a, b) => a + JSON.stringify(DL).replace(/</g, "\\u003c") + b);
  h = h.replace('id="langBtn" title="Switch between English and Hindi">हिन्दी<', `id="langBtn" title="Switch between English and Hindi">${hi ? "EN" : "हिन्दी"}<`);
  if (hi) {
    h = h.replace(/href="\/(courses|tools|roadmap|meetup|nehraxterm|downloads|install|pro)\//g, 'href="/hi/$1/').replaceAll('href="/nehraxterm-privacy.html"', 'href="/hi/nehraxterm-privacy.html"').replaceAll('href="/cybersafety-privacy.html"', 'href="/hi/cybersafety-privacy.html"').replaceAll('href="/privacy.html"', 'href="/hi/privacy.html"')
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(UI.hi.homeTitle)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(UI.hi.homeDesc))
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(UI.hi.homeTitle))
      .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(UI.hi.homeDesc))
      .replace(/(<meta name="twitter:title" content=")[^"]*/, (_, a) => a + esc(UI.hi.homeTitle))
      .replace(/(<meta name="twitter:description" content=")[^"]*/, (_, a) => a + esc(UI.hi.homeDesc))
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE}/hi/`)
      .replace('content="en_IN"', 'content="hi_IN"')
      .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${SITE}/hi/">`);
  }
  const graph = [ORG,
    { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "Nehra Classes", inLanguage: ["en", "hi"], publisher: { "@id": SITE + "/#org" } },
    { "@type": "ItemList", itemListElement: COURSES.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${base(lang)}/courses/${c.slug}/` })) },
    { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: hi ? f.q_hi : f.q_en, acceptedAnswer: { "@type": "Answer", text: hi ? f.a_hi : f.a_en } })) }];
  h = h.replace(/(<link rel="canonical"[^>]*>)/, (m) => m + "\n" + alternates("/")).replace("</head>", () => ld(graph) + "\n</head>");
  page("/", lang, translate(h, I18N[lang]).replaceAll("{faqs}", FAQS.length));
}

// ---------- shared layout for inner pages ----------
const fonts = src.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0];
function layout({ p, lang, title, desc, graph, body, script = "" }) {
  const u = UI[lang], b = base(lang), d = I18N[lang], other = lang === "hi" ? "" : "/hi";
  const nav = [["/courses/", d.nav_courses], ["/#free-videos", d.nav_free], ["/roadmap/", d.nav_roadmap], ["/tools/", d.nav_tools], ["/nehraxterm/", d.nav_downloads], ["/#contact", d.nav_contact]];
  // the same groups as in the menu of index.html
  const more = [
    [d.nav_g_comm, [["/meetup/", d.nav_meetup], ["/#community", d.nav_podcast], ["/#testimonials", d.nav_reviews]]],
    [d.nav_g_prac, [["/#nc-dynamic-quiz", d.nav_quiz], ["/#nc-it-games", d.nav_games]]],
    [d.nav_g_apps, [["/downloads/", d.nav_apps], ["/install/", d.nav_install]]],
    [d.nav_g_about, [["/#about", d.nav_about], ["/#founder", d.nav_founder], ["/#mission", d.nav_mission], ["/#faq", d.nav_faq]]]];
  const login = "https://web.nehraclasses.com/login?orgCode=ljeizx";
  const brand = `<a class="brand" href="${b}/"><picture><source srcset="/logo.webp" type="image/webp"><img src="/logo.png" alt="Nehra Classes® logo" width="46" height="46"></picture><div class="brand-txt"><span>Nehra <b>Classes</b><sup>&reg;</sup></span><small>Igniting The Minds</small></div></a>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#1E9A10">
${p ? `<link rel="canonical" href="${SITE}${b}${p}">\n${alternates(p)}` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nehra Classes®">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${b}${p || "/"}">
<meta property="og:image" content="${SITE}/og-banner.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/logo.png">
<link rel="apple-touch-icon" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<link rel="stylesheet" href="/assets/site.css">
<script>try{if(localStorage.getItem('nc_theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}</script>
${graph ? ld(graph) : ""}
</head>
<body>
<header>
  <div class="wrap bar">
    ${brand}
    <nav class="main" id="nav" aria-label="Main"><a class="btn green nav-login" href="${login}" target="_blank" rel="noopener">${esc(d.student_login)}</a>${nav.map(([h, t]) => `<a href="${b}${h}">${esc(t)}</a>`).join("")}<details class="nav-more"><summary>${esc(d.nav_more)}</summary><div class="nav-drop">${more.map(([g, l]) => `<div><b>${esc(g)}</b>${l.map(([h, t]) => `<a href="${b}${h}">${esc(t)}</a>`).join("")}</div>`).join("")}</div></details></nav>
    <div class="hdr-tools">
      <a class="tool-btn" href="${other}${p || "/"}" hreflang="${lang === "hi" ? "en" : "hi"}" style="text-decoration:none">${lang === "hi" ? "EN" : "हिन्दी"}</a>
      <button type="button" class="tool-btn" id="themeBtn" aria-label="Toggle dark mode">🌙</button>
    </div>
    <a class="btn green sm" href="https://web.nehraclasses.com/login?orgCode=ljeizx" target="_blank" rel="noopener">${esc(d.student_login)}</a>
    <button type="button" id="menu" aria-expanded="false" aria-controls="nav">${esc(d.menu_btn)}</button>
  </div>
</header>
<main class="inner">
<div class="wrap">
${body}
</div>
</main>
<footer>
  <div class="wrap">
    <div class="cols">
      <div>${brand}<p class="foot-desc">${esc(d.foot_desc)}</p>
        ${between("<!-- social-start -->", "<!-- social-end -->")}</div>
      <details open><summary>${esc(d.nav_courses)}</summary><ul>${COURSES.map((c) => `<li><a href="${b}/courses/${c.slug}/">${esc(L(c, "t", lang))}</a></li>`).join("")}</ul></details>
      <details open><summary>${esc(u.toolsApps)}</summary><ul><li><a href="${b}/tools/">${esc(u.allTools)}</a></li>${TOOLS.map((t) => `<li><a href="${b}/tools/${t.slug}/">${esc(t[lang].name)}</a></li>`).join("")}<li><a href="${b}/pro/">NehraXterm Pro</a></li><li><a href="${b}/nehraxterm/">NehraXterm</a></li><li><a href="${b}/downloads/">${esc(d.nav_apps)}</a></li></ul></details>
    </div>
    ${between("<!-- foot-js-start -->", "<!-- foot-js-end -->")}
    <div class="foot-pol"><a href="https://api.whatsapp.com/send?phone=919410219232&amp;text=Hi%20Nehra%20Classes" target="_blank" rel="noopener">WhatsApp +91 94102 19232</a><a href="${b}/#refund">${esc(d.nav_refund)}</a><details><summary>${esc(d.nav_privacies)}</summary><div><a href="${b}${SITE_PRIV_PATH}.html">${esc(d.nav_site_privacy)}</a><a href="${b}/nehraxterm-privacy.html">${esc(d.nav_privacy)}</a><a href="${b}${CYBER_PATH}.html">${esc(d.nav_cyber_privacy)}</a></div></details></div>
    <div class="copy"><span>&copy; 2027 Nehra Classes®. All rights reserved.</span>${between("<!-- credit-start -->", "<!-- credit-end -->")}<span>शिक्षा व्यापार नहीं सेवा है</span></div>
  </div>
</footer>
${body.includes("data-demo=") ? '<script src="/demo-video.js" defer></script>\n' : ""}<script>
(function(){var r=document.documentElement,t=document.getElementById('themeBtn'),n=document.getElementById('nav'),m=document.getElementById('menu');
function ico(){t.textContent=r.classList.contains('dark')?'☀️':'🌙'}ico();
t.onclick=function(){var d=r.classList.toggle('dark');ico();try{localStorage.setItem('nc_theme',d?'dark':'light')}catch(e){}};
m.onclick=function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))};
var o=document.querySelector('.nav-more');document.addEventListener('click',function(e){if(!o.contains(e.target))o.open=false});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&o.open){o.open=false;o.querySelector('summary').focus()}})})();
</script>
${script}
</body>
</html>
`;
}
const trail = (lang, items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([t, h]) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`)).join(" / ")}</nav>`;

// ---------- course pages ----------
const priceLine = (c, lang) => `<p class="price">${c.price ? `<b>${rupee(c.price)}</b> <s>${rupee(c.mrp)}</s>` : c.mem ? `<b>${rupee(MEM.price)}</b>${esc(I18N[lang].per_month)}` : `<b>${esc(I18N[lang].free_yt)}</b> ${esc(I18N[lang].on_yt)}`}</p>`;
const priceHtml = (c, lang) => priceLine(c, lang) + (c.price || c.mem ? `<p class="price-note" style="margin-top:4px">${esc(c.price ? I18N[lang].price_note : I18N[lang].mem_card)}</p>` : "");
const btnText = (c, lang) => I18N[lang][c.price ? "btn_enrol_portal" : c.mem ? "btn_join" : "btn_watch_yt"];
const mainBtn = (c, lang) => `<a class="btn green" href="${c.mem ? MEM.url : c.url}" target="_blank" rel="noopener">${esc(btnText(c, lang))}</a>`;
const memBox = (lang) => `<div class="mem-box"><div><h3>${esc(I18N[lang].mem_h)}</h3><p>${esc(I18N[lang].mem_p)}</p></div><div class="mem-buy"><p class="price"><b>${rupee(MEM.price)}</b>${esc(I18N[lang].per_month)}</p><a class="btn green" href="${MEM.url}" target="_blank" rel="noopener">${esc(I18N[lang].btn_join)}</a></div></div>`;

function course(c, lang) {
  const u = UI[lang], b = base(lang), p = `/courses/${c.slug}/`, t = L(c, "t", lang), s = L(c, "s", lang);
  const related = COURSES.filter((x) => x !== c && x.cats.some((k) => c.cats.includes(k))).slice(0, 3);
  const wa = "https://api.whatsapp.com/send?phone=919410219232&text=" + encodeURIComponent(`Hi Nehra Classes, I want to know more about: ${c.t}`);
  const body = `${trail(lang, [[u.home, b + "/"], [u.courses, b + "/courses/"], [t]])}
<div class="cp">
  <div>
    <h1>${esc(t)}</h1>
    <p class="lead">${esc(s)}</p>
    ${c.price ? `<p class="c-note">${esc(I18N[lang].perks.replace("{v}", c.videos).replace("{d}", c.files))}</p>` : c.note ? `<p class="c-note">${esc(L(c, "note", lang))}</p>` : ""}
    <div class="cp-top">${priceLine(c, lang)}${mainBtn(c, lang)}</div>
    <h2>${esc(u.learn)}</h2>
    <ol class="mods">${L(c, "m", lang).map((m) => { const k = m.search(/:\s/); return k > 0 && k < 60 ? `<li><b>${esc(m.slice(0, k))}</b><span>${esc(m.slice(k + 1).trim())}</span></li>` : `<li><span>${esc(m)}</span></li>`; }).join("")}</ol>
  </div>
  <aside class="cp-box">
    ${priceHtml(c, lang)}
    <dl><dt>${esc(u.format)}</dt><dd>${esc(L(c, "f", lang))}</dd><dt>${esc(u.level)}</dt><dd>${esc(L(c, "l", lang))}</dd><dt>${esc(u.trainer)}</dt><dd>Vikas Nehra</dd></dl>
    ${mainBtn(c, lang)}
    ${c.mem ? `<a class="btn" href="${c.url}" target="_blank" rel="noopener">${esc(I18N[lang].btn_playlist)}</a>` : ""}
    ${c.pdf ? `<a class="btn" href="${c.pdf}" target="_blank" rel="noopener">${esc(u.pdf)}</a>` : ""}
    <a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">${esc(u.ask)}</a>
  </aside>
</div>
<h2>${esc(u.related)}</h2>
<div class="grid">${related.map((r) => `<article class="card"><h3><a href="${b}/courses/${r.slug}/">${esc(L(r, "t", lang))}</a></h3><p>${esc(L(r, "s", lang))}</p></article>`).join("")}</div>`;
  const graph = [{ "@type": "Course", name: t, description: s, url: SITE + b + p, inLanguage: lang, provider: { "@type": "EducationalOrganization", "@id": SITE + "/#org", name: "Nehra Classes", url: SITE + "/" } },
    crumbs([[u.home, b + "/"], [u.courses, b + "/courses/"], [t, b + p]])];
  page(p, lang, layout({ p, lang, title: `${t} | Nehra Classes`, desc: s.length > 158 ? s.slice(0, 155).replace(/\s+\S*$/, "") + "…" : s, graph, body }));
}
function courseIndex(lang) {
  const u = UI[lang], b = base(lang), p = "/courses/";
  const body = `${trail(lang, [[u.home, b + "/"], [u.courses]])}
<h1>${esc(u.coursesH)}</h1><p class="lead">${esc(u.coursesLead)}</p>
<div class="grid">${COURSES.map((c) => `<article class="card"><small>${esc(c.badge)}</small><h3><a href="${b}/courses/${c.slug}/">${esc(L(c, "t", lang))}</a></h3><p>${esc(L(c, "s", lang))}</p>${priceLine(c, lang)}<div class="row"><a class="btn green sm" href="${b}/courses/${c.slug}/">${esc(u.details)}</a></div></article>`).join("")}</div>
<p class="price-note">${esc(I18N[lang].price_note)}</p>
${memBox(lang)}`;
  page(p, lang, layout({ p, lang, title: u.coursesTitle, desc: u.coursesLead, graph: [crumbs([[u.home, b + "/"], [u.courses, b + p]])], body }));
}

// ---------- tool pages: the panel and its code come from index.html ----------
function panel(key) {
  const at = src.indexOf(`<h3 data-i18n="${key}"`);
  must(at > 0, `tool panel ${key}`);
  const start = src.lastIndexOf('<div class="tool-panel', at);
  const re = /<(\/?)div\b[^>]*>/g;
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(src))) { depth += m[1] ? -1 : 1; if (!depth) return src.slice(start, re.lastIndex); }
  throw new Error("build: unclosed panel " + key);
}
const copyJs = between("/* ---------- Generic Copy-by-Element-ID", "/* ---------- 1. Linux chmod");
const shim = (lang, extra = "") => `var $=function(i){return document.getElementById(i)},curLang='${lang}';function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}${extra}`;
function tool(t, lang) {
  const u = UI[lang], b = base(lang), p = `/tools/${t.slug}/`, x = t[lang];
  const html = translate(panel(t.key), I18N[lang]).replace(/<h3[^>]*>[\s\S]*?<\/h3>\s*<p[^>]*>[\s\S]*?<\/p>/, "");
  const body = `${trail(lang, [[u.home, b + "/"], [u.tools, b + "/tools/"], [x.name]])}
<h1>${esc(x.h1)}</h1><p class="lead">${esc(x.lead)}</p>
<div class="tools-grid one">${html}</div>
<div class="prose">${x.body}</div>
<h2>${esc(u.moreTools)}</h2>
<p class="links">${TOOLS.filter((o) => o !== t).map((o) => `<a class="btn sm" href="${b}/tools/${o.slug}/">${esc(o[lang].name)}</a>`).join(" ")}</p>
<p class="lead">${esc(x.cta)} <a href="${b}/courses/${t.course}/">${esc(L(COURSES.find((c) => c.slug === t.course), "t", lang))}</a></p>`;
  const script = `<script>\n(function(){\n${shim(lang)}\n${copyJs}\n${between(...t.js)}\n${t.init}\n})();\n</script>`;
  const graph = [{ "@type": "WebApplication", name: x.name, description: x.lead, url: SITE + b + p, applicationCategory: "EducationalApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: 0, priceCurrency: "INR" } }, crumbs([[u.home, b + "/"], [x.name, b + p]])];
  page(p, lang, layout({ p, lang, title: x.title, desc: x.lead, graph, body, script }));
}

// ---------- all lab tools on one page (/tools/); on the home page the same tools are a pop-up ----------
function toolsPage(lang) {
  const u = UI[lang], d = I18N[lang], b = base(lang), p = "/tools/";
  const html = translate(between("<!-- tools-start -->", "<!-- tools-end -->"), d);
  const body = `${trail(lang, [[u.home, b + "/"], [u.tools]])}
<h1>${esc(d.sec_tools)}</h1><p class="lead">${esc(d.tools_lead)}</p>
<div id="tools-hub">${html}</div>
<h2>${esc(u.ownPages)}</h2>
<p class="links">${TOOLS.map((o) => `<a class="btn sm" href="${b}/tools/${o.slug}/">${esc(o[lang].name)}</a>`).join(" ")}</p>`;
  const script = `<script>\n(function(){\n${shim(lang)}\n${between("/* ---------- IPv4 Subnetting", "/* ---------- Course Recommendation Wizard")}\n${between("/* ---------- Searchable Command", "/* ---------- Career Roadmap Data")}\n${between("/* ---------- Tools Hub Filter Tabs", "/* ---------- 6. Browser-Based")}\ncalcSubnet();renderCheats();calcPermissions();evalCron();\n})();\n</script>`;
  const graph = [{ "@type": "CollectionPage", name: d.sec_tools, description: d.tools_lead, url: SITE + b + p, hasPart: TOOLS.map((t) => ({ "@type": "WebApplication", name: t[lang].name, url: `${SITE}${b}/tools/${t.slug}/`, applicationCategory: "EducationalApplication", operatingSystem: "Any" })) }, crumbs([[u.home, b + "/"], [u.tools, b + p]])];
  page(p, lang, layout({ p, lang, title: u.toolsTitle, desc: d.tools_lead, graph, body, script }));
}

// ---------- NehraXterm ----------
function xterm(lang) {
  const u = UI[lang], b = base(lang), p = "/nehraxterm/", d = I18N[lang];
  const inner = `<p class="links" style="margin:0 0 22px"><a class="btn sm" href="${b}/pro/">${esc(APPS[lang].pro.name)}: ${esc(APPS[lang].pro.see)}</a></p>\n` + read("partials/xterm-page.html")
    .replace("<!-- guides -->", () => read("partials/xterm-guides.html").replace("<!-- install-link -->", `<p><a class="btn green sm" href="${b}/install/#nehraxterm">${esc(APPS[lang].install)}</a></p>`));
  const dict = Object.fromEntries(Object.entries(d).filter(([k]) => k.startsWith("dl_")));
  const enDict = Object.fromEntries(Object.entries(I18N.en).filter(([k]) => k.startsWith("dl_")));
  const body = `${trail(lang, [[u.home, b + "/"], ["NehraXterm"]])}
<div class="tool-head"><img src="/apps/nehraxterm.webp" alt="NehraXterm logo" width="96" height="96"><div><h1>${esc(u.xtermH)}</h1><p class="lead">${esc(d.dl_lead)}</p></div></div>
${demoVideo("nehraxterm", lang, esc)}
${storeButtons("nehraxterm")}
${translate(inner, d).replaceAll('href="/nehraxterm-privacy.html"', `href="${b}/nehraxterm-privacy.html"`)}`;
  const js = between("/* ---- Downloads section", "applyLanguage(curLang);");
  const script = `<script type="application/json" id="downloads-json-data">${JSON.stringify(DL).replace(/</g, "\\u003c")}</script>
<script>\n(function(){\n${shim(lang, `var I18N={en:${JSON.stringify(enDict)},hi:${JSON.stringify(lang === "hi" ? dict : {})}};`)}\n${js}\nrenderDownloads();\n})();\n</script>`;
  const graph = [{ "@type": "SoftwareApplication", name: "NehraXterm", alternateName: "Nehra Xterm", description: d.dl_about_p, url: SITE + b + p, applicationCategory: "DeveloperApplication", operatingSystem: "Windows, Linux, macOS, Android", offers: { "@type": "Offer", price: 0, priceCurrency: "INR" }, author: { "@id": SITE + "/#org" } }, crumbs([[u.home, b + "/"], ["NehraXterm", b + p]])];
  page(p, lang, layout({ p, lang, title: u.xtermTitle, desc: d.dl_about_p.slice(0, 155).replace(/\s+\S*$/, "") + "…", graph, body, script }));
}

// ---------- buying: the licence server starts the payment, the window of Razorpay takes the money, the key comes by email ----------
const SHOP = "https://licence.nehraclasses.in/v1/order";
const waBuy = (lang) => "https://api.whatsapp.com/send?phone=919410219232&text=" + encodeURIComponent(APPS[lang].pro.wa);
function buyForm(lang) {
  const x = APPS[lang].pro, f = x.form;
  return `<form class="buy-box" id="buyForm">
<label for="buyMail">${esc(f.mail)}</label><input id="buyMail" type="email" required maxlength="200" autocomplete="email" aria-describedby="buyHint"><p id="buyHint" class="buy-hint">${esc(f.hint)}</p>
<fieldset><legend>${esc(f.pay)}</legend><label><input type="radio" name="cur" value="INR" checked> ₹2,699 <span>${esc(f.inr)}</span></label><label><input type="radio" name="cur" value="USD"> US$29 <span>${esc(f.usd)}</span></label></fieldset>
<details><summary>${esc(f.renew)}</summary><label for="buyKey">${esc(f.key)}</label><input id="buyKey" type="text" maxlength="40" autocomplete="off" spellcheck="false" placeholder="NXPRO-XXXXX-XXXXX-XXXXX-XXXXX"></details>
<button class="btn green" type="submit" id="buyBtn">${esc(f.go)}</button>
<p class="buy-msg" id="buyMsg" role="status"></p>
<p class="buy-hint">${esc(f.terms)} <a href="${base(lang)}/#refund">${esc(x.refund)}</a></p>
<noscript><p>${esc(f.noscript)}</p></noscript>
<p class="buy-hint">${esc(f.help)} <a href="${esc(waBuy(lang))}" target="_blank" rel="noopener">WhatsApp</a></p>
</form>`;
}
const buyScript = (lang) => `<script>
(function(){
var T=${JSON.stringify(APPS[lang].pro.form.msg).replace(/</g, "\\u003c")},f=document.getElementById('buyForm'),btn=document.getElementById('buyBtn'),msg=document.getElementById('buyMsg');
try{if(!/^Asia.(Calcutta|Kolkata)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone))f.elements.cur.value='USD'}catch(e){}
function say(t,k){msg.textContent=t;msg.className='buy-msg '+(k||'')}
function lib(){return window.Razorpay?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=ok;s.onerror=function(){s.remove();no(new Error('lib'))};document.head.appendChild(s)})}
f.addEventListener('submit',function(e){
  e.preventDefault();if(btn.disabled)return;
  var mail=document.getElementById('buyMail').value.trim(),key=document.getElementById('buyKey').value.trim();
  btn.disabled=true;say(T.wait);
  lib().then(function(){return fetch('${SHOP}',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:mail,currency:f.elements.cur.value,renew:key})})})
  .then(function(r){return r.json()}).then(function(o){
    if(!o.order){btn.disabled=false;return say(T[o.error]||T.fail,'bad')}
    var paid=false;say('');
    var r=new Razorpay({key:o.key,order_id:o.order,amount:o.amount,currency:o.currency,name:'Nehra Classes',description:'NehraXterm Pro',image:'https://www.nehraclasses.in/apps/nehraxterm-pro.webp',prefill:{email:mail},theme:{color:'#1E9A10'},
      handler:function(){paid=true;f.classList.add('done');say((key?T.renewed:T.done).replace('{mail}',mail),'good')},
      modal:{ondismiss:function(){if(!paid){btn.disabled=false;say(T.closed)}}}});
    r.open();
  }).catch(function(){btn.disabled=false;say(T.fail,'bad')});
});
})();
</script>`;

// ---------- NehraXterm Pro (the app opens this address for "Buy") ----------
function pro(lang) {
  const x = APPS[lang].pro, u = UI[lang], b = base(lang), p = "/pro/";
  const cell = (v) => (v === 1 ? x.yes : v === 0 ? x.no : esc(v));
  const body = `${trail(lang, [[u.home, b + "/"], [x.name]])}
<div class="cp">
<div>
<div class="tool-head"><img src="/apps/nehraxterm-pro.webp" alt="" width="96" height="96"><div><h1>${esc(x.name)}</h1><p class="lead">${esc(x.tag)}</p></div></div>
${demoVideo("nehraxterm-pro", lang, esc)}
<h2>${esc(x.featH)}</h2>
${proFeats(lang)}
<h2>${esc(x.cmpH)}</h2>
<div class="prose cmp-wrap"><table><thead><tr><th>${esc(x.func)}</th><th>NehraXterm</th><th>NehraXterm Pro</th></tr></thead><tbody>${x.cmp.map(([n, f, q]) => `<tr><td>${esc(n)}</td><td>${cell(f)}</td><td>${cell(q)}</td></tr>`).join("")}</tbody></table></div>
<h2 id="buy" style="scroll-margin-top:96px">${esc(x.buy)}</h2>
${buyForm(lang)}
<h2>${esc(x.buyH)}</h2>
<div class="prose"><ol>${x.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>
<h2>${esc(x.licH)}</h2>
<div class="prose"><ul>${x.lic.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
</div>
<aside class="cp-box"><p class="xt-price" style="margin:0"><b>${x.price}</b> ${esc(x.alt)}<small>${esc(x.per)}</small></p>
<p style="margin:0">${esc(x.trial)}<br>${esc(x.os)}<br>${esc(I18N[lang].dl_version)} ${esc(PRO.tool.version)}</p>
<a class="btn green" href="${b}/downloads/#nehraxterm-pro">${esc(I18N[lang].dl_btn)}</a>
${storeButtons("nehraxterm-pro")}
${buyBtn(lang, "btn")}
<a href="${b}/install/">${esc(APPS[lang].install)}</a><a href="${b}/#refund">${esc(x.refund)}</a><a href="${b}${PRIVACY_PATH}.html">${esc(APPS[lang].privacy)}</a></aside>
</div>`;
  const graph = [{ "@type": "SoftwareApplication", name: x.name, description: x.meta, url: SITE + b + p, applicationCategory: "DeveloperApplication", operatingSystem: "Windows, Linux, macOS", softwareVersion: PRO.tool.version,
    offers: [{ "@type": "Offer", price: 2699, priceCurrency: "INR" }, { "@type": "Offer", price: 29, priceCurrency: "USD" }], author: { "@id": SITE + "/#org" } }, crumbs([[u.home, b + "/"], [x.name, b + p]])];
  page(p, lang, layout({ p, lang, title: x.title, desc: x.meta, graph, body, script: buyScript(lang) }));
}

// ---------- meetup (tools/meetup.mjs, meetup.json) ----------
function meetupPage(lang) {
  const t = MEET[lang], b = base(lang), p = "/meetup/", home = UI[lang].home, name = I18N[lang].nav_meetup;
  page(p, lang, layout({ p, lang, title: t.title, desc: t.lead, graph: [crumbs([[home, b + "/"], [name, b + p]])], body: `${trail(lang, [[home, b + "/"], [name]])}\n${meetupBody(lang, esc)}`, script: meetupScript(lang) }));
}

// ---------- career roadmap (tools/roadmap.mjs) ----------
function roadmapPage(lang) {
  const t = ROAD[lang], b = base(lang), p = "/roadmap/", home = UI[lang].home, name = I18N[lang].nav_roadmap;
  const body = `${trail(lang, [[home, b + "/"], [name]])}\n${roadmapBody(lang, { esc, base: b, FREE, courses: COURSES, d: I18N[lang] })}`;
  page(p, lang, layout({ p, lang, title: t.title, desc: t.lead, graph: [crumbs([[home, b + "/"], [name, b + p]])], body, script: roadmapScript(lang) }));
}

// ---------- run ----------
fs.rmSync(OUT, { recursive: true, force: true });
for (const lang of ["en", "hi"]) {
  must(COURSES.every((c) => c.slug), "every course needs a slug");
  home(lang);
  courseIndex(lang);
  COURSES.forEach((c) => course(c, lang));
  toolsPage(lang);
  TOOLS.forEach((t) => tool(t, lang));
  roadmapPage(lang);
  meetupPage(lang);
  xterm(lang);
  pro(lang);
  downloads(lang);
  install(lang);
}
privacy("en");
privacy("hi");
privacy("en", CYBER, CYBER_PATH);
privacy("hi", CYBER, CYBER_PATH);
privacy("en", SITE_PRIV, SITE_PRIV_PATH);
privacy("hi", SITE_PRIV, SITE_PRIV_PATH);
write("404.html", layout({ p: "", lang: "en", title: "Page not found | Nehra Classes", desc: "Page not found.", body: '<h1>Page not found</h1><p class="lead">This page does not exist or has moved.</p><p class="links"><a class="btn green" href="/">Home</a> <a class="btn" href="/courses/">Courses</a> <a class="btn" href="/nehraxterm/">NehraXterm</a></p>' }));
write("assets/site.css", css + read("partials/inner.css") + read("partials/downloads.css"));
const pdfs = fs.readdirSync("syllabus").filter((f) => f.endsWith(".pdf"));
// Sitemap: made new in every build, with every page, the privacy policies and the syllabus files.
const listed = [...urls.map(({ p, lang }) => ({ p, lang, file: `${OUT}${base(lang)}${p}index.html` })),
  ...[PRIVACY_PATH, CYBER_PATH, SITE_PRIV_PATH].flatMap((p) => ["en", "hi"].map((lang) => ({ p, lang, file: `${OUT}${base(lang)}${p}.html` })))];
const dates = await lastmod(Object.fromEntries([...listed.map((u) => [base(u.lang) + u.p, u.file]), ...pdfs.map((f) => [`/syllabus/${f}`, `syllabus/${f}`])]), SITE + "/lastmod.json", "lastmod.json");
const changed = (k) => (dates[k].date ? `<lastmod>${dates[k].date}</lastmod>` : "");
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  + listed.map(({ p, lang }) => `  <url><loc>${SITE}${base(lang)}${p}</loc>${changed(base(lang) + p)}${["en", "hi"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${base(l)}${p}"/>`).join("")}</url>\n`).join("")
  + pdfs.map((f) => `  <url><loc>${SITE}/syllabus/${f}</loc>${changed(`/syllabus/${f}`)}</url>\n`).join("") + "</urlset>\n");
write("lastmod.json", JSON.stringify(dates, null, 1) + "\n");
// Only public files are copied. PHP files, private/ and config files never reach dist/.
for (const f of ["robots.txt", "_headers", "og-banner.jpg", "logo.png", "logo.webp", "vikas-nehra.png", "vikas-nehra.webp", "signature.png", "quiz-bank.js", "quiz-engine.js", "faq-data.js", "games.js", "back-to-top.js", "demo-video.js", "downloads-pro.json", "downloads.json", "downloads-android.json", "downloads-ios.json", "downloads-cyber.json", "apps", "vendor", "v86", "syllabus", "reviews", "rpm"])
  if (fs.existsSync(f)) fs.cpSync(f, path.join(OUT, f), { recursive: true });
console.log(`Built ${urls.length} pages into ${OUT}/`);
