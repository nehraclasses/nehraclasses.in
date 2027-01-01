// Career roadmap page (/roadmap/). Texts are [English, Hindi].
// To change the order of courses: PATHS. To change topics, weeks or projects: STEPS.
const YT = "https://www.youtube.com/playlist?list=";
const WA = "https://api.whatsapp.com/send?phone=919410219232&text=";

// slug: course page. pl: free playlist (its number of free videos comes from "var FREE" in index.html).
// weeks: estimate for about one hour of study a day. Without weeks: coming soon.
export const STEPS = {
  networking: { t: ["Computer Networking", "कंप्यूटर नेटवर्किंग"], weeks: 3, slug: "computer-networking", pl: "PLCncMLS08qaU",
    learn: [["IP addresses and subnetting", "IP एड्रेस और सबनेटिंग"], ["DNS, DHCP and routing", "DNS, DHCP और रूटिंग"], ["Finding network faults", "नेटवर्क की खराबी ढूंढना"]],
    project: ["Plan the IP addresses for a small office with three departments, then test the connection between them.", "तीन विभागों वाले छोटे ऑफिस के लिए IP एड्रेस प्लान करें, फिर उनके बीच कनेक्शन जांचें।"] },
  linux: { t: ["Linux Administration", "Linux एडमिनिस्ट्रेशन"], weeks: 8, slug: "linux-administration", pl: "PL9LY4jTSNS23_yo6XIyIFZeZKL7UlKm-V",
    learn: [["Commands, files, users and permissions", "कमांड, फ़ाइल, यूज़र और परमिशन"], ["Storage with LVM", "LVM से स्टोरेज"], ["Services, firewall and SELinux", "सर्विस, फ़ायरवॉल और SELinux"]],
    project: ["Set up a new server: create users, add a disk with LVM, and open only the ports you need.", "नया सर्वर तैयार करें: यूज़र बनाएं, LVM से डिस्क जोड़ें और सिर्फ़ ज़रूरी पोर्ट खोलें।"] },
  servers: { t: ["Linux Servers", "Linux सर्वर"], weeks: 5, slug: "linux-servers", pl: "PL9LY4jTSNS20-4utxafRl3E7RTPNsc8sg",
    learn: [["Web, DNS and DHCP servers", "वेब, DNS और DHCP सर्वर"], ["File sharing with NFS and Samba", "NFS और Samba से फ़ाइल शेयरिंग"], ["Mail and monitoring", "मेल और मॉनिटरिंग"]],
    project: ["Host a website on your own web server and reach it by name through your own DNS server.", "अपने वेब सर्वर पर वेबसाइट चलाएं और अपने DNS सर्वर से उसे नाम से खोलें।"] },
  git: { t: ["Git and GitHub", "Git और GitHub"], weeks: 3, slug: "git-github", pl: "PLZLDm-DQcr60",
    learn: [["Commits, branches and merging", "कमिट, ब्रांच और मर्ज"], ["Fixing merge conflicts", "मर्ज कॉन्फ्लिक्ट ठीक करना"], ["Pull requests and GitHub Actions", "पुल रिक्वेस्ट और GitHub Actions"]],
    project: ["Put your server scripts on GitHub and change them through a branch and a pull request.", "अपनी सर्वर स्क्रिप्ट GitHub पर रखें और ब्रांच व पुल रिक्वेस्ट से बदलाव करें।"] },
  ansible: { t: ["Ansible Automation", "Ansible ऑटोमेशन"], weeks: 4, slug: "ansible", pl: "PL9LY4jTSNS20TUw719-NFKBkbcqVm_LwL",
    learn: [["Inventory and ad-hoc commands", "इन्वेंटरी और ad-hoc कमांड"], ["Playbooks, variables and roles", "प्लेबुक, वेरिएबल और रोल"], ["Keeping secrets in Vault", "Vault में पासवर्ड सुरक्षित रखना"]],
    project: ["Write one playbook that sets up a web server on three machines at once.", "एक प्लेबुक लिखें जो एक साथ तीन मशीनों पर वेब सर्वर तैयार करे।"] },
  containers: { t: ["Docker and Podman", "Docker और Podman"], weeks: 4, slug: "docker", pl: "PLB2tEhhvGQOc", plName: "Podman",
    learn: [["Images, containers and volumes", "इमेज, कंटेनर और वॉल्यूम"], ["Writing a Dockerfile", "Dockerfile लिखना"], ["Running several services with Compose", "Compose से कई सर्विस चलाना"]],
    project: ["Run a website and its database in two containers, and keep the data after a restart.", "वेबसाइट और उसका डेटाबेस दो कंटेनर में चलाएं और रीस्टार्ट के बाद भी डेटा बचाए रखें।"],
    note: ["The free playlist covers Podman. Docker is taught in the full course.", "फ्री प्लेलिस्ट Podman की है। Docker पूरे कोर्स में सिखाया जाता है।"] },
  kubernetes: { t: ["Kubernetes", "Kubernetes"], weeks: 6, slug: "kubernetes",
    learn: [["Pods, deployments and services", "पॉड, डिप्लॉयमेंट और सर्विस"], ["Storage, config and secrets", "स्टोरेज, कॉन्फ़िग और सीक्रेट"], ["Rolling updates and fixing failed pods", "रोलिंग अपडेट और फेल पॉड ठीक करना"]],
    project: ["Deploy your container website with three copies, then update it without any downtime.", "अपनी कंटेनर वेबसाइट की तीन कॉपी चलाएं, फिर बिना बंद किए उसे अपडेट करें।"] },
  aws: { t: ["AWS Cloud", "AWS क्लाउड"], weeks: 7, slug: "aws", pl: "PL9LY4jTSNS22SEsmIrwQNB4pTl0pFW_mE",
    learn: [["IAM, EC2 and storage", "IAM, EC2 और स्टोरेज"], ["VPC networking", "VPC नेटवर्किंग"], ["Load balancing and auto scaling", "लोड बैलेंसिंग और ऑटो स्केलिंग"]],
    project: ["Run a website on two servers behind a load balancer, and delete everything afterwards to avoid charges.", "लोड बैलेंसर के पीछे दो सर्वर पर वेबसाइट चलाएं और बाद में सब डिलीट करें, ताकि बिल न आए।"] },
  cicd: { t: ["Jenkins and Terraform", "Jenkins और Terraform"], about: ["Automatic builds and releases, and infrastructure written as code.", "ऑटोमैटिक बिल्ड और रिलीज़, और कोड से इन्फ्रास्ट्रक्चर बनाना।"] },
  terraform: { t: ["Terraform", "Terraform"], about: ["Cloud infrastructure written as code, so that you can create it again at any time.", "कोड से क्लाउड इन्फ्रास्ट्रक्चर बनाना, ताकि उसे कभी भी दोबारा तैयार किया जा सके।"] },
  monitoring: { t: ["Prometheus and Grafana", "Prometheus और Grafana"], about: ["Monitoring: metrics, dashboards and alerts for live systems.", "मॉनिटरिंग: चालू सिस्टम के मेट्रिक, डैशबोर्ड और अलर्ट।"] },
  incidents: { t: ["Production troubleshooting", "प्रोडक्शन ट्रबलशूटिंग"], about: ["Finding the cause of an outage, fixing it, and stopping it from happening again.", "सिस्टम बंद होने की वजह ढूंढना, ठीक करना और दोबारा होने से रोकना।"] },
};
// start: where each of the three levels begins (0 = first step). after: jobs that usually need experience first.
export const PATHS = [
  { id: "linux-admin", t: ["Linux Administrator", "Linux एडमिनिस्ट्रेटर"], steps: ["networking", "linux", "servers", "git", "ansible"], start: [0, 2, 3] },
  { id: "cloud-engineer", t: ["Cloud Engineer (AWS)", "क्लाउड इंजीनियर (AWS)"], steps: ["networking", "linux", "aws", "git", "containers", "terraform"], start: [0, 2, 2] },
  { id: "devops", t: ["DevOps Engineer", "DevOps इंजीनियर"], steps: ["linux", "git", "containers", "kubernetes", "ansible", "aws", "cicd"], start: [0, 1, 2] },
  { id: "kubernetes-admin", after: true, t: ["Kubernetes Administrator", "Kubernetes एडमिनिस्ट्रेटर"], steps: ["linux", "git", "containers", "kubernetes", "monitoring"], start: [0, 1, 2] },
  { id: "sre", after: true, t: ["Site Reliability Engineer (SRE)", "साइट रिलायबिलिटी इंजीनियर (SRE)"], steps: ["linux", "git", "containers", "kubernetes", "ansible", "aws", "monitoring", "incidents"], start: [0, 1, 2] },
  { id: "cloud-architect", after: true, t: ["Cloud Architect", "क्लाउड आर्किटेक्ट"], steps: ["networking", "linux", "aws", "containers", "kubernetes", "terraform"], start: [0, 2, 2],
    note: ["Architect jobs usually need some years of experience. Become a Cloud Engineer first, then grow into this role.", "आर्किटेक्ट की जॉब के लिए आमतौर पर कुछ साल का अनुभव चाहिए। पहले क्लाउड इंजीनियर बनें, फिर इस पद की ओर बढ़ें।"] },
  { id: "system-architect", after: true, t: ["System Architect", "सिस्टम आर्किटेक्ट"], steps: ["networking", "linux", "servers", "ansible", "containers", "kubernetes"], start: [0, 2, 3],
    note: ["Architect jobs usually need some years of experience. Become a Linux Administrator first, then grow into this role.", "आर्किटेक्ट की जॉब के लिए आमतौर पर कुछ साल का अनुभव चाहिए। पहले Linux एडमिनिस्ट्रेटर बनें, फिर इस पद की ओर बढ़ें।"] },
];

export const T = {
  en: {
    title: "Linux, Cloud and DevOps Career Roadmap | Nehra Classes", h1: "Your IT career roadmap",
    lead: "Choose a goal and your current level. The roadmap shows which course to start with, what comes next, and a practical project for every step.",
    goal: "What do you want to become?", first: "To start with", after: "After some experience", level: "Where are you now?",
    levels: ["New to IT", "I can use Linux: files, users, services", "I have experience with servers at work"],
    step: "STEP", weeks: "weeks", here: "Start here", soon: "Coming soon", known: "You may know this already",
    learn: "What you will learn", project: "Practical project", free: "Watch free on YouTube", course: "See the full course",
    start: "Start with {c}", sum: "{n} courses, about {w} weeks with one hour of study a day. This is an estimate.",
    endH: "Ready to begin?", endP: "Watch the first class for free. If you are unsure about the path, ask us on WhatsApp.", go: "Start free: {c}", ask: "Ask on WhatsApp",
    wa: "Hi Nehra Classes, my goal: {g}. My level: {l}. Please guide me on where to start.",
  },
  hi: {
    title: "Linux, क्लाउड और DevOps करियर रोडमैप हिन्दी में | Nehra Classes", h1: "आपका IT करियर रोडमैप",
    lead: "अपना लक्ष्य और अभी का स्तर चुनें। रोडमैप बताएगा कि किस कोर्स से शुरू करना है, उसके बाद क्या सीखना है, और हर चरण का प्रैक्टिकल प्रोजेक्ट क्या है।",
    goal: "आप क्या बनना चाहते हैं?", first: "शुरुआत के लिए", after: "कुछ अनुभव के बाद", level: "आप अभी कहां हैं?",
    levels: ["IT में बिल्कुल नए", "Linux आता है: फ़ाइल, यूज़र, सर्विस", "जॉब में सर्वर संभालने का अनुभव है"],
    step: "चरण", weeks: "हफ्ते", here: "यहां से शुरू करें", soon: "जल्द आ रहा है", known: "शायद यह आपको आता है",
    learn: "आप क्या सीखेंगे", project: "प्रैक्टिकल प्रोजेक्ट", free: "YouTube पर फ्री देखें", course: "पूरा कोर्स देखें",
    start: "{c} से शुरू करें", sum: "{n} कोर्स, रोज़ एक घंटे की पढ़ाई से करीब {w} हफ्ते। यह एक अनुमान है।",
    endH: "शुरू करने के लिए तैयार हैं?", endP: "पहली क्लास फ्री देखें। रास्ते को लेकर कोई सवाल हो तो WhatsApp पर पूछें।", go: "फ्री में शुरू करें: {c}", ask: "WhatsApp पर पूछें",
    wa: "नमस्ते Nehra Classes, मेरा लक्ष्य: {g}। मेरा स्तर: {l}। कृपया बताएं कि कहां से शुरू करूं।",
  },
};

// FREE, courses: lists from index.html. d: texts of this language from I18N.
export function roadmapBody(lang, { esc, base, FREE, courses, d }) {
  const t = T[lang], k = lang === "hi" ? 1 : 0;
  for (const p of PATHS) for (const s of p.steps) if (!STEPS[s]) throw new Error("roadmap: unknown step " + s);
  const one = (key, i) => {
    const s = STEPS[key], c = s.slug && courses.find((x) => x.slug === s.slug), f = s.pl && FREE.find((x) => x.pl === s.pl);
    if (s.slug && !c) throw new Error("roadmap: no course " + s.slug);
    const note = [s.note?.[k], f && (f.free === f.n ? d.free_all : d.free_some).replace("{f}", f.free).replace("{n}", f.n), !f && c?.note && (k ? c.note_hi : c.note)].filter(Boolean);
    const head = `<summary><span class="rm-h"><span class="r-num">${esc(t.step)} ${i + 1}</span><span class="rm-t">${esc(s.t[k])}</span><small>${s.weeks ? `${s.weeks} ${esc(t.weeks)}` : esc(t.soon)}</small><em class="rm-tag"></em></span></summary>`;
    const body = s.weeks ? `<div class="rm-two"><div><h3>${esc(t.learn)}</h3><ul>${s.learn.map((x) => `<li>${esc(x[k])}</li>`).join("")}</ul></div><div class="rm-pro"><h3>${esc(t.project)}</h3><p>${esc(s.project[k])}</p></div></div>
<div class="links">${s.pl ? `<a class="btn green sm" href="${YT}${s.pl}" target="_blank" rel="noopener">${esc(t.free)}</a>` : ""}<a class="btn sm" href="${base}/courses/${s.slug}/">${esc(t.course)}</a></div>${note.length ? `<p class="rm-note">${note.map(esc).join(" ")}</p>` : ""}` : `<p>${esc(s.about[k])}</p>`;
    return `<li class="road-box${s.weeks ? "" : " soon"}"><details open>${head}\n${body}</details></li>`;
  };
  const button = (x, on) => `<button type="button" aria-pressed="${on}">${esc(x)}</button>`;
  // The script counts the buttons in the order of PATHS.
  if (PATHS.some((p, i) => i && PATHS[i - 1].after && !p.after)) throw new Error("roadmap: paths with after: true come last");
  const goals = (after) => `<p class="rm-g" id="rmG${+after}">${esc(after ? t.after : t.first)}</p><div class="pills" role="group" aria-labelledby="rmGoalH rmG${+after}">${PATHS.filter((p) => !!p.after === after).map((p) => button(p.t[k], p === PATHS[0])).join("")}</div>`;
  return `<h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p>
<div class="road-box rm-pick"><div><h2 id="rmGoalH">${esc(t.goal)}</h2><div id="rmGoal">${goals(false)}${goals(true)}</div></div><div><h2 id="rmLevelH">${esc(t.level)}</h2><div class="pills" id="rmLevel" role="group" aria-labelledby="rmLevelH">${t.levels.map((x, i) => button(x, !i)).join("")}</div></div></div>
${PATHS.map((p, n) => `<section class="rm-path" data-path="${p.id}"${n ? " hidden" : ""}>
<div class="rm-route" tabindex="0" role="group" aria-label="${esc(p.t[k])}"><ol>${p.steps.map((s, i) => `<li${STEPS[s].weeks ? "" : ' class="soon"'}><a href="#"><i>${i + 1}</i>${esc(STEPS[s].t[k])}</a></li>`).join("")}</ol></div>
<h2>${esc(p.t[k])}</h2><p class="lead rm-sum" aria-live="polite"></p>${p.note ? `<p class="rm-exp">${esc(p.note[k])}</p>` : ""}
<ol class="rm-steps">
${p.steps.map(one).join("\n")}
</ol></section>`).join("\n")}
<noscript><style>.rm-path[hidden]{display:block!important}.rm-pick,.rm-route{display:none}</style></noscript>
<div class="mem-box"><div><h3>${esc(t.endH)}</h3><p>${esc(t.endP)}</p></div><div class="mem-buy"><a class="btn green" id="rmFree" href="${YT}${STEPS[PATHS[0].steps[0]].pl}" target="_blank" rel="noopener">${esc(t.go.replace("{c}", STEPS[PATHS[0].steps[0]].t[k]))}</a><a class="btn" id="rmWa" href="${WA}Hi%20Nehra%20Classes" target="_blank" rel="noopener">${esc(t.ask)}</a></div></div>`;
}

export function roadmapScript(lang) {
  const t = T[lang], k = lang === "hi" ? 1 : 0;
  const data = { t: { here: t.here, known: t.known, start: t.start, sum: t.sum, go: t.go, wa: t.wa, levels: t.levels },
    p: PATHS.map((p) => ({ id: p.id, t: p.t[k], start: p.start, s: p.steps.map((x) => { const s = STEPS[x]; return { t: s.t[k], w: s.weeks || 0, pl: s.pl, n: s.plName || s.t[k] }; }) })) };
  return `<script>
(function(){
var D=${JSON.stringify(data).replace(/</g, "\\u003c")},T=D.t,$=function(i){return document.getElementById(i)},goal=0,level=0;
var paths=[].slice.call(document.querySelectorAll('.rm-path')),gb=[].slice.call($('rmGoal').querySelectorAll('button')),lb=[].slice.call($('rmLevel').children);
function fromHash(){for(var i=0;i<D.p.length;i++)if('#'+D.p[i].id===location.hash){goal=i;return true}}
function show(){
  var p=D.p[goal],st=p.start[level],el=paths[goal],left=p.s.slice(st).filter(function(s){return s.w}),weeks=left.reduce(function(a,s){return a+s.w},0);
  gb.forEach(function(b,i){b.setAttribute('aria-pressed',i===goal)});lb.forEach(function(b,i){b.setAttribute('aria-pressed',i===level)});
  paths.forEach(function(x,i){x.hidden=i!==goal});
  el.querySelector('h2').textContent=T.start.replace('{c}',p.s[st].t);
  el.querySelector('.rm-sum').textContent=T.sum.replace('{n}',left.length).replace('{w}',weeks);
  var dots=el.querySelectorAll('.rm-route li'),cards=el.querySelectorAll('.rm-steps>li');
  p.s.forEach(function(s,i){[dots[i],cards[i]].forEach(function(x){x.classList.toggle('known',i<st);x.classList.toggle('now',i===st)});
    cards[i].querySelector('details').open=i>=st;cards[i].querySelector('.rm-tag').textContent=i===st?T.here:i<st?T.known:''});
  var r=el.querySelector('.rm-route'),n=dots[st];r.scrollLeft=n.offsetLeft-r.clientWidth/2+n.offsetWidth/2;
  var f=p.s.slice(st).filter(function(s){return s.pl})[0];
  $('rmFree').href='${YT}'+f.pl;$('rmFree').textContent=T.go.replace('{c}',f.n);
  $('rmWa').href='${WA}'+encodeURIComponent(T.wa.replace('{g}',p.t).replace('{l}',T.levels[level]));
  document.querySelectorAll('header .tool-btn[hreflang]').forEach(function(a){a.hash=location.hash});
}
gb.forEach(function(b,i){b.onclick=function(){goal=i;history.replaceState(null,'','#'+D.p[i].id);show()}});
lb.forEach(function(b,i){b.onclick=function(){level=i;show()}});
paths.forEach(function(p){p.querySelectorAll('.rm-route li').forEach(function(x,i){x.firstElementChild.onclick=function(e){e.preventDefault();
  var c=p.querySelectorAll('.rm-steps>li')[i],d=c.querySelector('details');d.open=true;c.scrollIntoView();d.firstElementChild.focus({preventScroll:true})}})});
window.addEventListener('hashchange',function(){if(fromHash())show()});
fromHash();show();
})();
</script>`;
}
