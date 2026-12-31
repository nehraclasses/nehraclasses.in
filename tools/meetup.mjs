// Page /meetup/: one form for every meetup. The next meetup and the list of cities are in meetup.json.
// "date" empty (or in the past): the page asks for the city. "date" as 2027-02-14: the page shows the meetup.
import fs from "node:fs";

export const T = {
  en: {
    title: "Nehra Classes Meetup: Linux, DevOps and Cloud | Nehra Classes", h1: "Nehra Classes® Meetup",
    lead: "Meet Vikas Nehra and other Linux and DevOps engineers in person. Talk about careers, open source and real problems at work.",
    soonH: "The next meetup is being planned", soonP: "Tell us your city. We plan meetups where most people want to come, and we tell you when the date is fixed.",
    nextH: "Next meetup", when: "Date", where: "Place", topic: "Topic", map: "Open the map",
    form: "Tell us you want to come", name: "Your name", contact: "WhatsApp number or email", city: "Your city", pick: "Select your city", choose: "Select", other: "Another city", otherName: "Name of your city",
    role: "You are", roles: [["student", "Student"], ["fresher", "Fresher, looking for a job"], ["working", "Working professional"], ["other", "Other"]],
    interest: "What interests you most?", interests: [["linux", "Linux"], ["devops", "DevOps and containers"], ["cloud", "Cloud"], ["networking", "Networking"], ["career", "Career and interviews"]],
    day: "Which day suits you?", days: [["sat", "Saturday"], ["sun", "Sunday"], ["any", "Any day"]],
    people: "How many people will come?", peoples: [["1", "Only me"], ["2", "2 people"], ["3", "3 people"], ["4", "4 or more"]],
    help: "Can you help with the meetup?", helps: [["venue", "I can arrange a place"], ["speak", "I can speak on a topic"], ["organise", "I can help to organise"], ["no", "Not now"]],
    msg: "Message (optional)", agree: "I am 18 or older. Nehra Classes may save these details and contact me about meetups.",
    send: "Send", sending: "Sending…", ok: "Thank you! Your details are saved. We will tell you about the meetup.", again: "Fill in the form again",
    privacyH: "Your details", privacy: "We save only what you enter here and use it only to plan meetups and to tell you about them. The list is never shown on the website. To have your details deleted, write to",
    bad: { name: "Please enter your name.", contact: "Please enter a valid WhatsApp number or email.", city: "Please select or enter your city.", agree: "Please tick the box so that we may save your details.", many: "Too many requests. Please try again in an hour.", fail: "Your details could not be saved. Please send them on WhatsApp." },
    wa: "Send on WhatsApp", cardBtn: "See the meetup page",
  },
  hi: {
    title: "Nehra Classes मीटअप: Linux, DevOps और क्लाउड | Nehra Classes", h1: "Nehra Classes® मीटअप",
    lead: "विकास नेहरा और दूसरे Linux व DevOps इंजीनियर्स से आमने-सामने मिलें। करियर, ओपन सोर्स और काम की असली समस्याओं पर बात करें।",
    soonH: "अगले मीटअप की तैयारी चल रही है", soonP: "अपना शहर बताएँ। जहाँ सबसे ज़्यादा लोग आना चाहेंगे, हम वहीं मीटअप रखेंगे और तारीख तय होने पर आपको बताएँगे।",
    nextH: "अगला मीटअप", when: "तारीख", where: "जगह", topic: "विषय", map: "मैप खोलें",
    form: "बताएँ कि आप आना चाहते हैं", name: "आपका नाम", contact: "WhatsApp नंबर या ईमेल", city: "आपका शहर", pick: "अपना शहर चुनें", choose: "चुनें", other: "दूसरा शहर", otherName: "अपने शहर का नाम लिखें",
    role: "आप कौन हैं", roles: [["student", "छात्र"], ["fresher", "फ्रेशर, नौकरी की तलाश में"], ["working", "नौकरी में"], ["other", "अन्य"]],
    interest: "सबसे ज़्यादा रुचि किसमें है?", interests: [["linux", "Linux"], ["devops", "DevOps और कंटेनर"], ["cloud", "क्लाउड"], ["networking", "नेटवर्किंग"], ["career", "करियर और इंटरव्यू"]],
    day: "कौन सा दिन ठीक रहेगा?", days: [["sat", "शनिवार"], ["sun", "रविवार"], ["any", "कोई भी दिन"]],
    people: "कितने लोग आएँगे?", peoples: [["1", "सिर्फ़ मैं"], ["2", "2 लोग"], ["3", "3 लोग"], ["4", "4 या ज़्यादा"]],
    help: "क्या आप मीटअप में मदद कर सकते हैं?", helps: [["venue", "जगह दिला सकता/सकती हूँ"], ["speak", "किसी विषय पर बोल सकता/सकती हूँ"], ["organise", "व्यवस्था में मदद कर सकता/सकती हूँ"], ["no", "अभी नहीं"]],
    msg: "संदेश (ज़रूरी नहीं)", agree: "मेरी उम्र 18 साल या उससे ज़्यादा है। Nehra Classes ये जानकारी सेव कर सकता है और मीटअप के बारे में मुझसे संपर्क कर सकता है।",
    send: "भेजें", sending: "भेजा जा रहा है…", ok: "धन्यवाद! आपकी जानकारी सेव हो गई। मीटअप के बारे में हम आपको बताएँगे।", again: "फ़ॉर्म दोबारा भरें",
    privacyH: "आपकी जानकारी", privacy: "हम सिर्फ़ वही सेव करते हैं जो आप यहाँ भरते हैं, और उसे सिर्फ़ मीटअप की योजना बनाने और आपको उसकी सूचना देने के लिए इस्तेमाल करते हैं। यह सूची वेबसाइट पर कभी नहीं दिखाई जाती। अपनी जानकारी हटवाने के लिए यहाँ लिखें:",
    bad: { name: "कृपया अपना नाम लिखें।", contact: "कृपया सही WhatsApp नंबर या ईमेल लिखें।", city: "कृपया अपना शहर चुनें या लिखें।", agree: "जानकारी सेव करने की अनुमति के लिए बॉक्स पर टिक करें।", many: "बहुत बार भेजा गया है। कृपया एक घंटे बाद कोशिश करें।", fail: "जानकारी सेव नहीं हो सकी। कृपया WhatsApp पर भेजें।" },
    wa: "WhatsApp पर भेजें", cardBtn: "मीटअप का पेज देखें",
  },
};

export function meetupData() {
  const m = JSON.parse(fs.readFileSync("meetup.json", "utf8"));
  if (m.date && !(/^\d{4}-\d\d-\d\d$/.test(m.date) && !isNaN(Date.parse(m.date)))) throw new Error("meetup.json: write the date as 2027-02-14");
  if (m.date && !m.city) throw new Error("meetup.json: a meetup with a date needs a city");
  if (m.map && !m.map.startsWith("https://")) throw new Error("meetup.json: map must start with https://");
  return m;
}
const pick = (m, k, lang) => (lang === "hi" && m[k + "_hi"]) || m[k] || "";
const day = (m, lang) => new Date(m.date).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
// One line for the card on the home page. The script in the page hides it when the day is over.
export function meetupLine(lang, esc) {
  const m = meetupData();
  return m.date ? `<p class="mt-line" data-meetup-date="${m.date}"><b>${esc(T[lang].nextH)}: ${esc(day(m, lang))}, ${esc(pick(m, "city", lang))}</b></p>` : "";
}

// The list of cities, by state. The saved name is always the English one, so that both languages count together.
function cities(m, lang, opt) {
  const all = m.cities.flatMap((s) => s.list.map((c) => c[0]));
  if (new Set(all).size !== all.length) throw new Error("meetup.json: a city is there twice");
  const hi = lang === "hi" ? 1 : 0;
  return m.cities.map(({ state, list }) => `<optgroup label="${state[hi]}">${opt(list.map((c) => [c[0], (!hi && c[2]) || c[hi]]))}</optgroup>`).join("");
}

export function meetupBody(lang, esc) {
  const t = T[lang], m = meetupData();
  const opt = (l) => l.map(([v, n]) => `<option value="${esc(v)}">${esc(n)}</option>`).join("");
  const next = m.date ? `<section class="mt-box mt-next" id="mtNext" data-meetup-date="${m.date}"><h2>${esc(t.nextH)}</h2><dl>
<dt>${esc(t.when)}</dt><dd>${esc(day(m, lang))}${m.time ? `, ${esc(pick(m, "time", lang))}` : ""}</dd>
<dt>${esc(t.where)}</dt><dd>${esc([pick(m, "venue", lang), pick(m, "city", lang)].filter(Boolean).join(", "))}</dd>
${m.topic ? `<dt>${esc(t.topic)}</dt><dd>${esc(pick(m, "topic", lang))}</dd>` : ""}</dl>${m.map ? `<a class="btn sm" href="${esc(m.map)}" target="_blank" rel="noopener">${esc(t.map)}</a>` : ""}</section>` : "";
  return `<h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p>
<div class="mt-grid"><div>
${next}<section class="mt-box" id="mtSoon"${m.date ? " hidden" : ""}><h2>${esc(t.soonH)}</h2><p>${esc(t.soonP)}</p></section>
<section class="mt-priv"><h2>${esc(t.privacyH)}</h2><p>${esc(t.privacy)} <a href="mailto:nehraclasses@gmail.com">nehraclasses@gmail.com</a></p></section>
</div><div>
<form id="mtForm" novalidate>
<h2>${esc(t.form)}</h2>
<label>${esc(t.name)}<input name="name" required maxlength="80" autocomplete="name"></label>
<label>${esc(t.contact)}<input name="contact" required maxlength="120"></label>
<label>${esc(t.city)}<select name="city" required><option value="">${esc(t.pick)}</option>${cities(m, lang, opt)}<option value="other">${esc(t.other)}</option></select></label>
<label id="mtOther" hidden>${esc(t.otherName)}<input name="other" maxlength="60" autocomplete="address-level2"></label>
<div class="mt-two"><label>${esc(t.role)}<select name="role"><option value="">${esc(t.choose)}</option>${opt(t.roles)}</select></label><label>${esc(t.interest)}<select name="interest"><option value="">${esc(t.choose)}</option>${opt(t.interests)}</select></label></div>
<div class="mt-two"><label id="mtDay">${esc(t.day)}<select name="day"><option value="">${esc(t.choose)}</option>${opt(t.days)}</select></label><label>${esc(t.people)}<select name="people"><option value="">${esc(t.choose)}</option>${opt(t.peoples)}</select></label></div>
<label>${esc(t.help)}<select name="help"><option value="">${esc(t.choose)}</option>${opt(t.helps)}</select></label>
<label>${esc(t.msg)}<textarea name="msg" rows="3" maxlength="500"></textarea></label>
<label class="mt-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="mt-agree"><input type="checkbox" name="agree"><span>${esc(t.agree)}</span></label>
<p class="mt-err" id="mtErr" role="alert" hidden></p>
<div class="cta"><button class="btn green" type="submit">${esc(t.send)}</button><button class="btn" type="button" id="mtWa" hidden>${esc(t.wa)}</button></div>
</form>
<div class="mt-box mt-ok" id="mtOk" tabindex="-1" hidden><p><b>${esc(t.ok)}</b></p><button class="btn sm" type="button" id="mtAgain">${esc(t.again)}</button></div>
</div></div>`;
}

export const meetupScript = (lang) => `<script>
(function(){
var T=${JSON.stringify({ ...T[lang].bad, send: T[lang].send, sending: T[lang].sending }).replace(/</g, "\\u003c")};
var $=function(i){return document.getElementById(i)},f=$('mtForm'),err=$('mtErr'),wa=$('mtWa'),btn=f.querySelector('[type=submit]'),next=$('mtNext');
var today=new Date(Date.now()+198e5).toISOString().slice(0,10); // the day in India
if(next&&next.dataset.meetupDate<today){next.hidden=true;$('mtSoon').hidden=false;next=null}
if(next)$('mtDay').hidden=true; // the date is fixed: no question about the day
function city(){return f.city.value==='other'?f.other.value.trim():f.city.value}
f.city.onchange=function(){var o=f.city.value==='other';$('mtOther').hidden=!o;if(o)f.other.focus()};
function bad(k,el){err.textContent=T[k];err.hidden=false;wa.hidden=k!=='fail';if(el)el.focus()}
function phone(v){var d=v.replace(/[\\s().-]/g,'');return /^\\+?\\d{10,15}$/.test(d)}
f.onsubmit=function(e){
  e.preventDefault();err.hidden=true;wa.hidden=true;
  var c=f.contact.value.trim();
  if(f.name.value.trim().length<2)return bad('name',f.name);
  if(!phone(c)&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(c))return bad('contact',f.contact);
  if(city().length<2)return bad('city',f.city.value==='other'?f.other:f.city);
  if(!f.agree.checked)return bad('agree',f.agree);
  btn.disabled=true;btn.textContent=T.sending;
  fetch('/meetup/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.name.value,contact:c,city:city(),role:f.role.value,interest:f.interest.value,day:next?'':f.day.value,people:f.people.value,help:f.help.value,msg:f.msg.value,agree:true,website:f.website.value,meetup:next?next.dataset.meetupDate:'',lang:document.documentElement.lang}),signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined})
  .then(function(r){return r.json().catch(function(){return {}}).then(function(j){
    if(j.ok){f.hidden=true;$('mtOk').hidden=false;$('mtOk').focus();return}
    bad(r.status===429?'many':T[j.error]&&j.error!=='fail'?j.error:'fail');
  })}).catch(function(){bad('fail')}).then(function(){btn.disabled=false;btn.textContent=T.send});
};
wa.onclick=function(){var o=function(s){return s.value?s.options[s.selectedIndex].text:''};
  window.open('https://api.whatsapp.com/send?phone=919410219232&text='+encodeURIComponent('Nehra Classes Meetup\\n'+f.name.value+'\\n'+f.contact.value+'\\n'+city()+'\\n'+[o(f.role),o(f.interest),next?'':o(f.day),o(f.people),o(f.help),f.msg.value].filter(Boolean).join('\\n')),'_blank','noopener')};
$('mtAgain').onclick=function(){f.reset();f.city.onchange();$('mtOk').hidden=true;f.hidden=false;f.name.focus()};
})();
</script>`;
