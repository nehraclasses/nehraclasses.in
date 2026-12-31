// /login/meetup: the answers of the meetup form, for the owner only.
import { esc, ist, csv } from "./admin-util.js";

const T = {
  hi: {
    title: "मीटअप की सूची", none: "अभी तक किसी ने फ़ॉर्म नहीं भरा है", filled: (n) => `${n} लोगों ने फ़ॉर्म भरा है`,
    total: (n, all, c) => `${n} लोगों ने फ़ॉर्म भरा, साथियों को मिलाकर लगभग ${all} लोग, ${c} शहर`,
    roles: { student: "छात्र", fresher: "फ्रेशर", working: "नौकरी में", other: "अन्य" },
    interests: { linux: "Linux", devops: "DevOps", cloud: "क्लाउड", networking: "नेटवर्किंग", career: "करियर" },
    days: { sat: "शनिवार", sun: "रविवार", any: "कोई भी दिन" }, people: { 1: "1", 2: "2", 3: "3", 4: "4 या ज़्यादा" },
    help: { venue: "जगह दिला सकते हैं", speak: "बोल सकते हैं", organise: "व्यवस्था में मदद", no: "अभी नहीं" },
    csv: ["समय (IST)", "नाम", "संपर्क", "शहर", "कौन हैं", "रुचि", "कौन सा दिन", "कितने लोग", "मदद", "संदेश", "मीटअप की तारीख"],
    byCity: "शहर के हिसाब से", search: "नाम, नंबर, शहर या जवाब खोजें", shown: "दिख रहे हैं", name: "नाम", contact: "संपर्क", city: "शहर", about: "परिचय", day: "दिन", num: "लोग", helps: "मदद", msg: "संदेश", meetup: "मीटअप", time: "समय",
    open: "तय नहीं", del: "हटाएँ", sure: (n) => `${n} की जानकारी हमेशा के लिए हटा दें?`,
  },
  en: {
    title: "Meetup list", none: "Nobody has filled in the form yet", filled: (n) => (n === 1 ? "1 person has filled in the form" : `${n} people have filled in the form`),
    total: (n, all, c) => `Forms from ${n} ${n === 1 ? "person" : "people"}, about ${all} with friends, ${c} ${c === 1 ? "city" : "cities"}`,
    roles: { student: "Student", fresher: "Fresher", working: "Working", other: "Other" },
    interests: { linux: "Linux", devops: "DevOps", cloud: "Cloud", networking: "Networking", career: "Career" },
    days: { sat: "Saturday", sun: "Sunday", any: "Any day" }, people: { 1: "1", 2: "2", 3: "3", 4: "4 or more" },
    help: { venue: "Can arrange a place", speak: "Can speak", organise: "Can help to organise", no: "Not now" },
    csv: ["Time (IST)", "Name", "Contact", "City", "Role", "Interest", "Day", "People", "Help", "Message", "Meetup date"],
    byCity: "By city", search: "Search name, number, city or answer", shown: "Shown", name: "Name", contact: "Contact", city: "City", about: "About", day: "Day", num: "People", helps: "Help", msg: "Message", meetup: "Meetup", time: "Time",
    open: "Not fixed", del: "Delete", sure: (n) => `Delete the details of ${n} for ever?`,
  },
};

const SCRIPT = `const q=document.getElementById('q'),n=document.getElementById('n'),rows=[...document.querySelectorAll('tbody tr')],bs=[...document.querySelectorAll('[data-city]')];let c='';
function f(){const t=q.value.trim().toLowerCase();let k=0;for(const r of rows){const ok=(!c||r.dataset.c===c)&&(!t||r.textContent.toLowerCase().includes(t));r.hidden=!ok;k+=ok}n.textContent=k}
if(q){q.oninput=f;bs.forEach(b=>b.onclick=()=>{c=c===b.dataset.city?'':b.dataset.city;bs.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.city===c)));f()})}
document.querySelectorAll('.df').forEach(x=>x.onsubmit=e=>{if(!confirm(x.dataset.m))e.preventDefault()})`;


const contact = (c) => (c.includes("@") ? `<a href="mailto:${esc(encodeURIComponent(c))}">${esc(c)}</a>` : `<a href="https://wa.me/${esc(c.replace(/\D/g, ""))}" target="_blank" rel="noopener noreferrer">${esc(c)}</a>`);

export const meetup = {
  title: (lang) => T[lang].title,
  script: SCRIPT,
  async summary(db, lang) {
    const { n } = await db.prepare("SELECT COUNT(DISTINCT contact) AS n FROM meetup").first();
    return n ? T[lang].filled(n) : T[lang].none;
  },
  rows: async (db) => (await db.prepare("SELECT id, saved, meetup, name, contact, city, role, interest, day, people, help, msg FROM meetup ORDER BY saved DESC, id DESC LIMIT 20000").all()).results,
  remove: (db, id) => db.prepare("DELETE FROM meetup WHERE id = ?").bind(id).run(),
  csv(rows, lang) {
    const t = T[lang];
    return csv([t.csv, ...rows.map((r) => [ist(r.saved), r.name, r.contact, r.city, t.roles[r.role], t.interests[r.interest], t.days[r.day], t.people[r.people], t.help[r.help], r.msg, r.meetup])]);
  },
  body(rows, lang) {
    const t = T[lang];
    if (!rows.length) return `<p>${t.none}</p>`;
    // One person counts once in a city, also after answers for two meetups. The rows are newest first.
    const by = {}, last = new Map();
    for (const r of rows) {
      (by[r.city] ??= new Set()).add(r.contact);
      if (!last.has(r.contact)) last.set(r.contact, r);
    }
    const cities = Object.entries(by).map(([c, s]) => [c, s.size]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const all = [...last.values()].reduce((n, r) => n + (Number(r.people) || 1), 0);
    return `<p class="muted">${t.total(last.size, all, cities.length)}</p>
<h2>${t.byCity}</h2><div class="cities">${cities.map(([c, k]) => `<button type="button" data-city="${esc(c)}" aria-pressed="false">${esc(c)}: ${k}</button>`).join("")}</div>
<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}"><span class="muted">${t.shown}: <b id="n">${rows.length}</b></span></div>
<table><thead><tr>${[t.name, t.contact, t.city, t.about, t.day, t.num, t.helps, t.msg, t.meetup, t.time].map((h) => `<th>${h}</th>`).join("")}<th></th></tr></thead><tbody>
${rows.map((r) => `<tr data-c="${esc(r.city)}"><td><b>${esc(r.name)}</b></td><td class="nw">${contact(r.contact)}</td><td>${esc(r.city)}</td><td>${[t.roles[r.role], t.interests[r.interest]].filter(Boolean).join(", ")}</td><td data-l="${t.day}">${t.days[r.day] || ""}</td><td data-l="${t.num}">${t.people[r.people] || ""}</td><td data-l="${t.helps}">${t.help[r.help] || ""}</td><td class="msg" data-l="${t.msg}">${esc(r.msg)}</td><td data-l="${t.meetup}">${esc(r.meetup) || t.open}</td><td class="muted">${ist(r.saved)}</td><td><form class="df" method="post" data-m="${esc(t.sure(r.name))}"><input type="hidden" name="id" value="${r.id}"><button class="del" name="do" value="delete">${t.del}</button></form></td></tr>`).join("\n")}
</tbody></table>`;
  },
};
