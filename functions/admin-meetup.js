// /login/meetup: the answers of the meetup form, for the owner only.
import { esc, ist, csv } from "./admin-util.js";

const ROLES = { student: "छात्र", fresher: "फ्रेशर", working: "नौकरी में", other: "अन्य" };
const INTERESTS = { linux: "Linux", devops: "DevOps", cloud: "क्लाउड", networking: "नेटवर्किंग", career: "करियर" };
const DAYS = { sat: "शनिवार", sun: "रविवार", any: "कोई भी दिन" };
const PEOPLE = { 1: "1", 2: "2", 3: "3", 4: "4 या ज़्यादा" };
const HELP = { venue: "जगह दिला सकते हैं", speak: "बोल सकते हैं", organise: "व्यवस्था में मदद", no: "अभी नहीं" };

const SCRIPT = `const q=document.getElementById('q'),n=document.getElementById('n'),rows=[...document.querySelectorAll('tbody tr')],bs=[...document.querySelectorAll('[data-city]')];let c='';
function f(){const t=q.value.trim().toLowerCase();let k=0;for(const r of rows){const ok=(!c||r.dataset.c===c)&&(!t||r.textContent.toLowerCase().includes(t));r.hidden=!ok;k+=ok}n.textContent=k}
if(q){q.oninput=f;bs.forEach(b=>b.onclick=()=>{c=c===b.dataset.city?'':b.dataset.city;bs.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.city===c)));f()})}
document.querySelectorAll('.df').forEach(x=>x.onsubmit=e=>{if(!confirm(x.dataset.n+' की जानकारी हमेशा के लिए हटा दें?'))e.preventDefault()})`;


const contact = (c) => (c.includes("@") ? `<a href="mailto:${esc(encodeURIComponent(c))}">${esc(c)}</a>` : `<a href="https://wa.me/${esc(c.replace(/\D/g, ""))}" target="_blank" rel="noopener noreferrer">${esc(c)}</a>`);

export const meetup = {
  title: "मीटअप की सूची",
  script: SCRIPT,
  async summary(db) {
    const { n } = await db.prepare("SELECT COUNT(DISTINCT contact) AS n FROM meetup").first();
    return n ? `${n} लोगों ने फ़ॉर्म भरा है` : "अभी तक किसी ने फ़ॉर्म नहीं भरा है";
  },
  rows: async (db) => (await db.prepare("SELECT id, saved, meetup, name, contact, city, role, interest, day, people, help, msg FROM meetup ORDER BY saved DESC, id DESC LIMIT 20000").all()).results,
  remove: (db, id) => db.prepare("DELETE FROM meetup WHERE id = ?").bind(id).run(),
  csv: (rows) => csv([["समय (IST)", "नाम", "संपर्क", "शहर", "कौन हैं", "रुचि", "कौन सा दिन", "कितने लोग", "मदद", "संदेश", "मीटअप की तारीख"],
    ...rows.map((r) => [ist(r.saved), r.name, r.contact, r.city, ROLES[r.role], INTERESTS[r.interest], DAYS[r.day], PEOPLE[r.people], HELP[r.help], r.msg, r.meetup])]),
  body(rows) {
    if (!rows.length) return `<p>अभी तक किसी ने फ़ॉर्म नहीं भरा है।</p>`;
    // One person counts once in a city, also after answers for two meetups. The rows are newest first.
    const by = {}, last = new Map();
    for (const r of rows) {
      (by[r.city] ??= new Set()).add(r.contact);
      if (!last.has(r.contact)) last.set(r.contact, r);
    }
    const cities = Object.entries(by).map(([c, s]) => [c, s.size]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const all = [...last.values()].reduce((n, r) => n + (Number(r.people) || 1), 0);
    return `<p class="muted">${last.size} लोगों ने फ़ॉर्म भरा, साथियों को मिलाकर लगभग ${all} लोग, ${cities.length} शहर</p>
<h2>शहर के हिसाब से</h2><div class="cities">${cities.map(([c, k]) => `<button type="button" data-city="${esc(c)}" aria-pressed="false">${esc(c)}: ${k}</button>`).join("")}</div>
<div class="bar"><input id="q" type="search" placeholder="नाम, नंबर, शहर या जवाब खोजें" aria-label="खोजें"><span class="muted">दिख रहे हैं: <b id="n">${rows.length}</b></span></div>
<table><thead><tr><th>नाम</th><th>संपर्क</th><th>शहर</th><th>परिचय</th><th>दिन</th><th>लोग</th><th>मदद</th><th>संदेश</th><th>मीटअप</th><th>समय</th><th></th></tr></thead><tbody>
${rows.map((r) => `<tr data-c="${esc(r.city)}"><td><b>${esc(r.name)}</b></td><td class="nw">${contact(r.contact)}</td><td>${esc(r.city)}</td><td>${[ROLES[r.role], INTERESTS[r.interest]].filter(Boolean).join(", ")}</td><td data-l="दिन">${DAYS[r.day] || ""}</td><td data-l="लोग">${PEOPLE[r.people] || ""}</td><td data-l="मदद">${HELP[r.help] || ""}</td><td data-l="संदेश">${esc(r.msg)}</td><td data-l="मीटअप">${esc(r.meetup) || "तय नहीं"}</td><td class="muted">${ist(r.saved)}</td><td><form class="df" method="post" data-n="${esc(r.name)}"><input type="hidden" name="id" value="${r.id}"><button class="del" name="do" value="delete">हटाएँ</button></form></td></tr>`).join("\n")}
</tbody></table>`;
  },
};
