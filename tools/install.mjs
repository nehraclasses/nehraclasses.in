// The page /install/ ("How to install NehraXterm Pro and NehraXterm", More > Install), English and Hindi.
// Versions, file names, links and SHA-256 values come from downloads*.json, so a new release needs no change here.

import { VIDEO } from "./video.mjs";

// Set live to true when Partner Center shows "In the Store". The button and the "Coming soon" texts then change by themselves.
export const MS_STORE = { id: "9PMV2C4MVP07", live: true };
const STORE_URL = `https://apps.microsoft.com/detail/${MS_STORE.id}`;
const SNAP_URL = "https://snapcraft.io/nehraxterm";
// NehraXterm Pro in the Microsoft Store. The address opens by itself as soon as Microsoft has passed the app.
const PRO_STORE_ID = "9N7J1MQDZT98", PRO_STORE_URL = `https://apps.microsoft.com/detail/${PRO_STORE_ID}`, PRO_SNAP_URL = "https://snapcraft.io/nehraxterm-pro";

// Store buttons on the home page, Downloads, /pro/, /nehraxterm/ and here. The emoji are pictures (Noto Emoji), because Windows 10 has no window emoji.
const PHONEPE = "https://www.phonepeappstore.com/apps", PHONEPE_URL = `${PHONEPE}/tools/nehraxterm/in.nehraclasses.nehraxterm/`;
export const STORES = { nehraxterm: { windows: STORE_URL, linux: SNAP_URL, android: PHONEPE_URL }, "nehraxterm-pro": { windows: PRO_STORE_URL, linux: PRO_SNAP_URL }, "cyber-safety": { android: `${PHONEPE}/education/cyber-challenge/in.nehraclasses.cybersafetychallenge/` } };
const STORE_NAME = { windows: "Microsoft Store", linux: "Snap Store", android: "PhonePe Appstore" }, STORE_OS = { windows: "Windows", linux: "Linux", android: "Android" };
const emoji = (os) => `<img class="st-emo" src="/apps/emoji-${os}.webp" alt="${STORE_OS[os]}" width="22" height="22">`;
export const storeButtons = (app) => `<p class="st-btns">${Object.keys(STORES[app]).map((os) => `<a class="btn sm" href="${STORES[app][os]}" target="_blank" rel="noopener">${emoji(os)} ${STORE_NAME[os]}</a>`).join("")}</p>`;
/** The store as the first line of a system on the Downloads page. */
export function storeRow(app, os, lang) {
  if (!STORES[app]?.[os]) return "";
  const hi = lang === "hi", name = { nehraxterm: "NehraXterm", "nehraxterm-pro": "NehraXterm Pro", "cyber-safety": "Nehra Cyber Safety Challenge" }[app];
  const note = os === "android" ? (hi ? "फ़ोन पर पेज खोलें, या कंप्यूटर पर पेज का QR कोड स्कैन करें" : "Open the page on your phone, or scan its QR code from a computer") : os === "windows" ? (hi ? "अपडेट Store से अपने-आप आते हैं" : "The Store keeps it up to date") : (hi ? "Ubuntu और snap वाले दूसरे Linux के लिए · अपडेट अपने-आप आते हैं" : "For Ubuntu and other Linux with snap · updates by itself");
  const wait = app === "nehraxterm-pro" && os === "windows" ? (hi ? " · Microsoft की जाँच पूरी होने पर खुलेगा" : " · opens when Microsoft has finished its check") : "";
  return `<div class="app-file"><div><b>${emoji(os)} ${STORE_NAME[os]}</b><small>${note}${wait}</small></div><a class="btn green sm" href="${STORES[app][os]}" target="_blank" rel="noopener" aria-label="${name}: ${STORE_NAME[os]}">${hi ? "Store खोलें" : "Open store"}</a></div>`;
}
const REPO_URL = "https://www.nehraclasses.in/rpm/nehraxterm.repo";
const KEY_URL = "https://www.nehraclasses.in/rpm/RPM-GPG-KEY-nehraclasses";
const KEY_FPR = "C968 7937 A138 004E ABD3 7C62 08BE 91D2 7ECA 1DF5";

const T = {
  en: { h: "How to install NehraXterm Pro and NehraXterm", title: "Install NehraXterm Pro and NehraXterm on Windows, Ubuntu, AlmaLinux, macOS and Android | Nehra Classes", desc: "Step-by-step guide to install, update and remove NehraXterm Pro and NehraXterm on Windows, Linux, macOS and Android, with the mouse or with commands.", files: "All download files", lead: "First NehraXterm Pro, below it the free NehraXterm. Choose your system. Every system has two ways: with the mouse (GUI) or with commands. You need only one of them.", nav: "Choose your system",
    gui: "With the mouse (GUI)", cli: "With commands", upd: "Update", rem: "Uninstall", help: "Problems and solutions", copy: "Copy", copied: "Copied", soon: "Coming soon", need: "Works on", ver: "Latest version", rel: "Released", other: "Other Linux" },
  hi: { h: "NehraXterm Pro और NehraXterm कैसे इंस्टॉल करें", title: "NehraXterm Pro और NehraXterm इंस्टॉल करें: Windows, Ubuntu, AlmaLinux, macOS, Android | Nehra Classes", desc: "Windows, Linux, macOS और Android पर NehraXterm Pro और NehraXterm इंस्टॉल, अपडेट और हटाने का पूरा तरीका, माउस से या कमांड से।", files: "सभी डाउनलोड फ़ाइलें", lead: "पहले NehraXterm Pro, उसके नीचे मुफ़्त NehraXterm। अपना सिस्टम चुनें। हर सिस्टम के लिए दो तरीके हैं: माउस से (GUI) या कमांड से। दोनों में से कोई एक ही काफ़ी है।", nav: "अपना सिस्टम चुनें",
    gui: "माउस से (GUI)", cli: "कमांड से", upd: "अपडेट करना", rem: "हटाना (Uninstall)", help: "दिक्कतें और उनके हल", copy: "कॉपी करें", copied: "कॉपी हो गया", soon: "जल्द आ रहा है", need: "किस पर चलेगा", ver: "लेटेस्ट वर्ज़न", rel: "रिलीज़", other: "बाकी Linux" },
};

// Set to true when the snap nehraxterm-pro is in the channel "stable"; until then the page does not mention it.
export const PRO_SNAP = true;

export function installPage(lang, { pro, proDnf, pc, android, dnfPkg, esc }) {
  const t = T[lang], hi = lang === "hi", s = (en, h) => (hi ? h : en);
  const file = (data, type, not = /$^/) => {
    const f = (data.files ?? []).find((x) => x.type === type && x.url && !not.test(x.label));
    if (!f) throw new Error(`build: install guide needs a ${type} file in downloads*.json`);
    return { url: f.url, sha: f.sha256, name: f.url.split("/").pop() };
  };
  const exe = file(pc, "exe"), msi = file(pc, "msi"), deb = file(pc, "deb"), rpm = file(pc, "rpm"), dmg = file(pc, "dmg", /Intel/i), dmgIntel = file(pc, "dmg", /^(?!.*Intel)/i), apk = file(android, "apk");

  // The Linux package was called nehra-xterm up to v1.6.3 and is called nehraxterm from v1.6.4 on
  const debPkg = /^nehraxterm_/.test(deb.name) ? "nehraxterm" : "nehra-xterm", rpmPkg = /^nehraxterm-/.test(rpm.name) ? "nehraxterm" : "nehra-xterm";
  const day = (d) => new Date(d + "T00:00:00Z").toLocaleDateString(hi ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const late = { windows: (live) => live && s("The Microsoft Store can show it a few days later, after the check by Microsoft.", "Microsoft Store में यह Microsoft की जाँच के बाद, कुछ दिन देर से दिख सकता है।"), ubuntu: () => s("The Snap Store can show it a little later.", "Snap Store में यह थोड़ी देर बाद दिख सकता है।") };
  const version = (id) => { const x = (id === "android" ? android : pc).tool, n = late[id]?.(MS_STORE.live); return `<p class="ins-ver"><b>${t.ver}: ${esc(x.version)}</b> · ${t.rel}: ${day(x.released)}${n ? `<br>${n}` : ""}</p>`; };

  const code = (c) => `<div class="ins-code"><pre><code>${esc(c)}</code></pre><button type="button" class="ins-copy" hidden>${t.copy}</button></div>`;
  const ol = (...x) => `<ol>${x.map((i) => `<li>${i}</li>`).join("")}</ol>`;
  const link = (u, x) => `<a href="${esc(u)}"${/^https:\/\/(apps\.microsoft|snapcraft)/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${x}</a>`;
  const btn = (u, x) => `<p><a class="btn green sm" href="${esc(u)}" target="_blank" rel="noopener">${x}</a></p>`;
  const way = (title, body) => `<div class="ins-way"><h4>${title}</h4>${body}</div>`;
  const faq = (...x) => `<details class="ins-help"><summary>${t.help}</summary><dl>${x.map(([q, a]) => `<dt>${q}</dt><dd>${a}</dd>`).join("")}</dl></details>`;
  const dir = "~/Downloads";
  const getLinux = (f) => code(`cd ${dir}\ncurl -fLO ${f.url}\necho "${f.sha}  ${f.name}" | sha256sum -c`);
  const shaOk = s("The last command checks the file. It must say <b>OK</b>.", "आख़िरी कमांड फ़ाइल की जाँच करती है। उसमें <b>OK</b> आना चाहिए।");
  const start = s("Start it from the application menu, or type:", "ऐप मेन्यू से खोलें, या यह लिखें:");
  const M = MS_STORE.live;

  const panels = [
    ["windows", "Windows", s("Windows 10 and 11, 64-bit", "Windows 10 और 11, 64-bit"), `
<h3>Microsoft Store</h3>
${M ? btn(STORE_URL, emoji("windows") + " " + s("Open in Microsoft Store", "Microsoft Store में खोलें")) : `<p><span class="app-soon">Microsoft Store: ${t.soon}</span></p><p>${s("Microsoft is still checking the app. The two ways below will work as soon as it is live. Until then, use the setup file further down.", "Microsoft अभी ऐप की जाँच कर रहा है। नीचे के दोनों तरीके ऐप लाइव होते ही चलेंगे। तब तक उसके नीचे दी गई सेटअप फ़ाइल इस्तेमाल करें।")}</p>`}
${way(t.gui, ol(s("Open <b>Microsoft Store</b> from the Start menu.", "Start मेन्यू से <b>Microsoft Store</b> खोलें।"), s("Search for <b>NehraXterm</b>. The publisher must be <b>Nehra Classes</b>.", "<b>NehraXterm</b> सर्च करें। Publisher में <b>Nehra Classes</b> लिखा होना चाहिए।"), s("Click <b>Get</b> or <b>Install</b>, then <b>Open</b>.", "<b>Get</b> या <b>Install</b> दबाएँ, फिर <b>Open</b>।")))}
${way(t.cli, `<p>${s("Open <b>Terminal</b> or <b>PowerShell</b> and run:", "<b>Terminal</b> या <b>PowerShell</b> खोलकर यह चलाएँ:")}</p>${code(`winget install --id ${MS_STORE.id} --source msstore`)}<p>${s("If it asks you to accept the terms, type <b>Y</b> and press Enter.", "शर्तें मानने के लिए पूछे, तो <b>Y</b> लिखकर Enter दबाएँ।")}</p>`)}
<h3>${s("Setup file (.exe or .msi)", "सेटअप फ़ाइल (.exe या .msi)")}</h3>
${way(t.gui, ol(s(`Download the ${link(exe.url, "setup file (.exe)")}. It suits most people. The ${link(msi.url, ".msi file")} is for IT admins.`, `${link(exe.url, "सेटअप फ़ाइल (.exe)")} डाउनलोड करें। ज़्यादातर लोगों के लिए यही सही है। ${link(msi.url, ".msi फ़ाइल")} IT एडमिन के लिए है।`), s("Open the <b>Downloads</b> folder and double-click the file.", "<b>Downloads</b> फ़ोल्डर खोलकर फ़ाइल पर डबल-क्लिक करें।"), s("If you see “Windows protected your PC”, click <b>More info</b>, then <b>Run anyway</b>. Do this only for the file from this website.", "“Windows protected your PC” दिखे, तो <b>More info</b> और फिर <b>Run anyway</b> दबाएँ। ऐसा सिर्फ़ इसी वेबसाइट की फ़ाइल के लिए करें।"), s("Follow the steps, then open <b>NehraXterm</b> from the Start menu.", "स्क्रीन के स्टेप पूरे करें, फिर Start मेन्यू से <b>NehraXterm</b> खोलें।")))}
${way(t.cli, `<p>${s("Run this in PowerShell. It downloads the file and checks it. The answer must be <b>True</b>:", "इसे PowerShell में चलाएँ। यह फ़ाइल डाउनलोड करके जाँचती है। जवाब <b>True</b> आना चाहिए:")}</p>${code(`$f = "$env:USERPROFILE\\Downloads\\${exe.name}"\nInvoke-WebRequest "${exe.url}" -OutFile $f\n(Get-FileHash $f).Hash -eq "${exe.sha}"`)}<p>${s("Then start the setup:", "फिर सेटअप चलाएँ:")}</p>${code("Start-Process $f")}<p>${s("For the .msi file (IT admins, after downloading it):", ".msi फ़ाइल के लिए (IT एडमिन, डाउनलोड करने के बाद):")}</p>${code(`msiexec /i "$env:USERPROFILE\\Downloads\\${msi.name}"`)}`)}
<h3>${t.upd}</h3>
<ul><li>${s("<b>Setup file:</b> NehraXterm tells you about a new version. You can also install the new file over the old one.", "<b>सेटअप फ़ाइल:</b> नया वर्ज़न आने पर NehraXterm ख़ुद बताता है। नई फ़ाइल को पुराने के ऊपर भी इंस्टॉल कर सकते हैं।")}</li><li>${s("<b>Microsoft Store:</b> open the Store, go to <b>Library</b> or <b>Downloads</b> and check for updates, or run:", "<b>Microsoft Store:</b> Store में <b>Library</b> या <b>Downloads</b> खोलकर अपडेट देखें, या यह चलाएँ:")}${code(`winget upgrade --id ${MS_STORE.id} --source msstore`)}</li></ul>
<h3>${t.rem}</h3>
<p>${s("Open <b>Settings → Apps → Installed apps</b>, find <b>NehraXterm</b> and choose <b>Uninstall</b>. Or run:", "<b>Settings → Apps → Installed apps</b> खोलें, <b>NehraXterm</b> ढूँढें और <b>Uninstall</b> चुनें। या यह चलाएँ:")}</p>${code("winget uninstall --name NehraXterm")}
${faq([s("“winget” is not recognised", "“winget” नहीं पहचाना जा रहा"), s("Update <b>App Installer</b> in the Microsoft Store, then open a new Terminal window.", "Microsoft Store में <b>App Installer</b> अपडेट करें, फिर नई Terminal विंडो खोलें।")],
  [s("The check says False", "जाँच में False आया"), s("The download is incomplete or changed. Delete the file and download it again. Do not open it.", "फ़ाइल अधूरी है या बदली हुई है। उसे हटाकर दोबारा डाउनलोड करें। उसे खोलें नहीं।")],
  [s("NehraXterm appears twice", "NehraXterm दो बार दिख रहा है"), s("You installed both the Store version and the setup file. Uninstall one of them.", "आपने Store वाला और सेटअप फ़ाइल वाला, दोनों इंस्टॉल कर लिए हैं। एक को हटा दें।")])}`],

    ["ubuntu", "Ubuntu", s("Ubuntu 22.04 or newer, 64-bit (Intel or AMD)", "Ubuntu 22.04 या नया, 64-bit (Intel या AMD)"), `
<h3>${s("App Center (Snap Store), recommended", "App Center (Snap Store), यही तरीका अपनाएँ")}</h3>
${btn(SNAP_URL, emoji("linux") + " " + s("Open in Snap Store", "Snap Store में खोलें"))}
${way(t.gui, ol(s("Open <b>App Center</b> (called <b>Ubuntu Software</b> on Ubuntu 22.04).", "<b>App Center</b> खोलें (Ubuntu 22.04 में इसका नाम <b>Ubuntu Software</b> है)।"), s("Search for <b>nehraxterm</b>. The publisher must be <b>Nehra Classes</b>.", "<b>nehraxterm</b> सर्च करें। Publisher में <b>Nehra Classes</b> लिखा होना चाहिए।"), s("Click <b>Install</b>, enter your password, then click <b>Open</b>.", "<b>Install</b> दबाएँ, अपना पासवर्ड डालें, फिर <b>Open</b> दबाएँ।")))}
${way(t.cli, `${code("sudo snap install nehraxterm")}<p>${s("Check it and start it:", "जाँचें और चलाएँ:")}</p>${code("snap list nehraxterm\nnehraxterm")}<p>${s("To use the SSH keys in your <code>~/.ssh</code> folder, run this once:", "अपने <code>~/.ssh</code> फ़ोल्डर की SSH keys इस्तेमाल करनी हों, तो यह एक बार चलाएँ:")}</p>${code("sudo snap connect nehraxterm:ssh-keys")}`)}
<h3>${s("Package file (.deb)", "पैकेज फ़ाइल (.deb)")}</h3>
${way(t.gui, ol(s(`Download the ${link(deb.url, ".deb file")}.`, `${link(deb.url, ".deb फ़ाइल")} डाउनलोड करें।`), s("In the <b>Downloads</b> folder, right-click the file, choose <b>Open With</b>, then <b>App Center</b> or <b>Software Install</b>.", "<b>Downloads</b> फ़ोल्डर में फ़ाइल पर राइट-क्लिक करें, <b>Open With</b> चुनें, फिर <b>App Center</b> या <b>Software Install</b>।"), s("Click <b>Install</b> and enter your password.", "<b>Install</b> दबाएँ और अपना पासवर्ड डालें।")))}
${way(t.cli, `${getLinux(deb)}<p>${shaOk}</p>${code(`sudo apt update\nsudo apt install ./${deb.name}`)}`)}
<h3>${t.upd}</h3>
<ul><li>${s("<b>Snap:</b> updates arrive by themselves. To update now, open <b>App Center → Manage</b>, or run:", "<b>Snap:</b> अपडेट अपने-आप आते हैं। अभी अपडेट करना हो, तो <b>App Center → Manage</b> खोलें, या यह चलाएँ:")}${code("sudo snap refresh nehraxterm")}</li><li>${s("<b>.deb:</b> download the new file and install it in the same way.", "<b>.deb:</b> नई फ़ाइल डाउनलोड करके उसी तरह इंस्टॉल करें।")}</li></ul>
<h3>${t.rem}</h3>
<p>${s("Open <b>App Center → Manage</b>, choose <b>NehraXterm</b> and uninstall it. Or run the command for your version:", "<b>App Center → Manage</b> में <b>NehraXterm</b> चुनकर हटाएँ। या अपने वर्ज़न वाली कमांड चलाएँ:")}</p>${code("sudo snap remove nehraxterm")}${code(`sudo apt remove ${debPkg}`)}
${faq([s("“snap: command not found”", "“snap: command not found” आ रहा है"), `${s("Install snapd, then sign out and in again:", "snapd इंस्टॉल करें, फिर एक बार लॉग आउट करके लॉग इन करें:")}${code("sudo apt update\nsudo apt install snapd")}`],
  [s("My SSH keys are not found", "मेरी SSH keys नहीं मिल रहीं"), s("The snap may not read <code>~/.ssh</code> until you run the <code>snap connect</code> command above.", "ऊपर वाली <code>snap connect</code> कमांड चलाने तक snap को <code>~/.ssh</code> पढ़ने की अनुमति नहीं होती।")],
  [s("NehraXterm appears twice", "NehraXterm दो बार दिख रहा है"), s("You installed both the snap and the .deb file. Remove one of them.", "आपने snap और .deb दोनों इंस्टॉल कर लिए हैं। एक को हटा दें।")])}`],

    ["almalinux-rocky", "AlmaLinux / Rocky Linux", s("AlmaLinux 10 and Rocky Linux 10, 64-bit (Intel or AMD)", "AlmaLinux 10 और Rocky Linux 10, 64-bit (Intel या AMD)"), `
<h3>${s("Step 1: turn on EPEL (once)", "स्टेप 1: EPEL चालू करें (एक बार)")}</h3>
<p>${s("NehraXterm needs a few libraries from the EPEL repository. Both ways below need this step. Open <b>Terminal</b> and run:", "NehraXterm को EPEL repository की कुछ लाइब्रेरी चाहिए। नीचे के दोनों तरीकों में यह स्टेप ज़रूरी है। <b>Terminal</b> खोलकर यह चलाएँ:")}</p>${code("sudo dnf install -y epel-release\nsudo crb enable")}
<h3>${s("Step 2: install NehraXterm", "स्टेप 2: NehraXterm इंस्टॉल करें")}</h3>
${way(`${t.cli} (${s("recommended", "यही तरीका अपनाएँ")})`, `<p>${s("Add the Nehra Classes repository. New versions then arrive with your system updates:", "Nehra Classes की repository जोड़ें। इसके बाद नए वर्ज़न सिस्टम अपडेट के साथ आएँगे:")}</p>${code(`sudo curl -fsSL -o /etc/yum.repos.d/nehraxterm.repo ${REPO_URL}\nsudo dnf install ${dnfPkg}`)}<p>${s("DNF asks you to accept the signing key. Type <b>y</b> only if the fingerprint is:", "DNF signing key मानने के लिए पूछेगा। <b>y</b> तभी लिखें जब fingerprint यह हो:")}</p><p class="dl-sha">${KEY_FPR}</p><p>${dnfPkg === "nehraxterm" ? s("Check it and start it:", "जाँचें और चलाएँ:") : s("Check it and start it. The package is called <code>nehra-xterm</code>, the command <code>nehraxterm</code>:", "जाँचें और चलाएँ। पैकेज का नाम <code>nehra-xterm</code> है और कमांड <code>nehraxterm</code>:")}</p>${code(`rpm -q ${dnfPkg}\nnehraxterm`)}<p>${s("Links:", "लिंक:")} ${link(REPO_URL, s("repository file", "repository फ़ाइल"))} · ${link(KEY_URL, "signing key")}</p>`)}
${way(t.gui, `${ol(s(`Download the ${link(rpm.url, ".rpm file")}.`, `${link(rpm.url, ".rpm फ़ाइल")} डाउनलोड करें।`), s("In the <b>Downloads</b> folder, double-click the file. The <b>Software</b> app opens.", "<b>Downloads</b> फ़ोल्डर में फ़ाइल पर डबल-क्लिक करें। <b>Software</b> ऐप खुलेगा।"), s("Click <b>Install</b> and enter your password.", "<b>Install</b> दबाएँ और अपना पासवर्ड डालें।"), s("Open <b>NehraXterm</b> from <b>Activities</b>.", "<b>Activities</b> से <b>NehraXterm</b> खोलें।"))}<p>${s("NehraXterm does not appear when you search inside the Software app, so open the downloaded file.", "Software ऐप के अंदर सर्च करने पर NehraXterm नहीं दिखेगा, इसलिए डाउनलोड की हुई फ़ाइल ही खोलें।")}</p>`)}
<h3>${t.upd}</h3>
<p>${s("With the repository, NehraXterm is updated together with the system. To update only NehraXterm:", "repository जोड़ने पर NehraXterm सिस्टम के साथ अपडेट होता है। सिर्फ़ NehraXterm अपडेट करना हो, तो:")}</p>${code(`sudo dnf upgrade --refresh ${dnfPkg}`)}<p>${s("Without the repository, download the new .rpm file and open it.", "repository नहीं जोड़ी है, तो नई .rpm फ़ाइल डाउनलोड करके खोलें।")}</p>
<h3>${t.rem}</h3>
${code(`sudo dnf remove ${dnfPkg}\nsudo rm -f /etc/yum.repos.d/nehraxterm.repo`)}
${faq([s("“nothing provides libwebkit2gtk-4.1” or “libayatana-appindicator3”", "“nothing provides libwebkit2gtk-4.1” या “libayatana-appindicator3” आ रहा है"), s("EPEL is not turned on. Do step 1, then install again. On version 9 this message stays, because the repository is made for version 10.", "EPEL चालू नहीं है। स्टेप 1 करके दोबारा इंस्टॉल करें। वर्ज़न 9 पर यह मैसेज आता रहेगा, क्योंकि repository वर्ज़न 10 के लिए बनी है।")],
  [s(`“Unable to find a match: ${dnfPkg}”`, `“Unable to find a match: ${dnfPkg}” आ रहा है`), `${s("Clear the old lists and check that the repository is there:", "पुरानी सूची साफ़ करें और देखें कि repository जुड़ी है:")}${code("sudo dnf clean all\ndnf repolist | grep nehraxterm")}`])}`],

    ["linux", t.other, s("Debian, Fedora and other 64-bit systems (Intel or AMD)", "Debian, Fedora और दूसरे 64-bit सिस्टम (Intel या AMD)"), `
<h3>Debian</h3>
${way(t.gui, ol(s(`Download the ${link(deb.url, ".deb file")}.`, `${link(deb.url, ".deb फ़ाइल")} डाउनलोड करें।`), s("Open it with your software app (<b>Software</b> or <b>Discover</b>) and click <b>Install</b>.", "उसे अपने सॉफ़्टवेयर ऐप (<b>Software</b> या <b>Discover</b>) में खोलें और <b>Install</b> दबाएँ।")))}
${way(t.cli, `${getLinux(deb)}<p>${shaOk}</p>${code(`sudo apt update\nsudo apt install ./${deb.name}`)}`)}
<h3>Fedora</h3>
${way(t.gui, ol(s(`Download the ${link(rpm.url, ".rpm file")}.`, `${link(rpm.url, ".rpm फ़ाइल")} डाउनलोड करें।`), s("Double-click it. The <b>Software</b> app opens. Click <b>Install</b>.", "उस पर डबल-क्लिक करें। <b>Software</b> ऐप खुलेगा। <b>Install</b> दबाएँ।")))}
${way(t.cli, `${getLinux(rpm)}<p>${shaOk}</p>${code(`sudo dnf install ./${rpm.name}`)}`)}
<h3>${s("Arch Linux, Manjaro, openSUSE and others", "Arch Linux, Manjaro, openSUSE और दूसरे")}</h3>
<p>${s(`Use the snap. The ${link(SNAP_URL, "Snap Store page")} shows at the bottom how to set up snapd on your system. After that:`, `snap इस्तेमाल करें। ${link(SNAP_URL, "Snap Store के पेज")} पर नीचे लिखा है कि आपके सिस्टम पर snapd कैसे लगाएँ। उसके बाद:`)}</p>${code("sudo snap install nehraxterm")}
<p>${start}</p>${code("nehraxterm")}
<h3>${t.upd}</h3>
<p>${s("Debian and Fedora: download the new file and install it in the same way. Snap:", "Debian और Fedora: नई फ़ाइल डाउनलोड करके उसी तरह इंस्टॉल करें। Snap:")}</p>${code("sudo snap refresh nehraxterm")}
<h3>${t.rem}</h3>
<p>Debian:</p>${code(`sudo apt remove ${debPkg}`)}<p>Fedora:</p>${code(`sudo dnf remove ${rpmPkg}`)}<p>Snap:</p>${code("sudo snap remove nehraxterm")}`],

    ["macos", "macOS", s("Macs with Apple Silicon (M1 or newer) and Intel Macs", "Apple Silicon (M1 या नए) और Intel, दोनों तरह के Mac"), `
${way(t.gui, ol(s(`Download the file for your Mac: ${link(dmg.url, "Apple Silicon")} or ${link(dmgIntel.url, "Intel")}. <b>Apple menu → About This Mac</b> shows which one you have.`, `अपने Mac की फ़ाइल डाउनलोड करें: ${link(dmg.url, "Apple Silicon")} या ${link(dmgIntel.url, "Intel")}। आपका Mac कौन सा है, यह <b>Apple मेन्यू → About This Mac</b> में दिखेगा।`), s("Double-click the .dmg file and drag <b>NehraXterm</b> into <b>Applications</b>.", ".dmg फ़ाइल पर डबल-क्लिक करें और <b>NehraXterm</b> को <b>Applications</b> में खींचें।"), s("Open NehraXterm. If macOS blocks it, go to <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>.", "NehraXterm खोलें। macOS रोके, तो <b>System Settings → Privacy &amp; Security</b> में जाकर <b>Open Anyway</b> दबाएँ।")))}
${way(t.cli, [["Apple Silicon", dmg], ["Intel", dmgIntel]].map(([n, f]) => `<p><b>${n}:</b></p>${code(`cd ${dir}\ncurl -fLO ${f.url}\necho "${f.sha}  ${f.name}" | shasum -a 256 -c\nhdiutil attach ${f.name} -mountpoint /Volumes/NehraXterm\ncp -R /Volumes/NehraXterm/NehraXterm.app /Applications/\nhdiutil detach /Volumes/NehraXterm\nopen -a NehraXterm`)}`).join("") + `<p>${s("The check in the third line must say <b>OK</b>.", "तीसरी लाइन की जाँच में <b>OK</b> आना चाहिए।")}</p>`)}
<h3>${t.upd}</h3>
<p>${s("Download the new .dmg file, drag NehraXterm into Applications again and choose <b>Replace</b>.", "नई .dmg फ़ाइल डाउनलोड करें, NehraXterm को फिर से Applications में खींचें और <b>Replace</b> चुनें।")}</p>
<h3>${t.rem}</h3>
<p>${s("In <b>Finder → Applications</b>, drag NehraXterm to the Trash. Or run:", "<b>Finder → Applications</b> में NehraXterm को Trash में डालें। या यह चलाएँ:")}</p>${code("rm -rf /Applications/NehraXterm.app")}
${faq([s("“NehraXterm is damaged and can't be opened”", "“NehraXterm is damaged and can't be opened” आ रहा है"), `${s("macOS shows this for apps that are not signed with an Apple certificate. If you downloaded the file from this website, run this and open the app again:", "जिन ऐप पर Apple का certificate नहीं होता, उन पर macOS यह दिखाता है। फ़ाइल इसी वेबसाइट से ली है, तो यह चलाकर ऐप दोबारा खोलें:")}${code("xattr -cr /Applications/NehraXterm.app")}`])}`],

    ["android", "Android", s("Android 7.0 or newer", "Android 7.0 या नया"), `
<h3>PhonePe Appstore</h3>
${btn(PHONEPE_URL, emoji("android") + " " + s("Open in PhonePe Appstore", "PhonePe Appstore में खोलें"))}
${way(s("On your phone", "अपने फ़ोन पर"), ol(s("Open the page above on your phone. On a computer, scan the QR code on that page.", "ऊपर वाला पेज फ़ोन पर खोलें। कंप्यूटर पर हों, तो उस पेज का QR कोड स्कैन करें।"), s("If you do not have the PhonePe Appstore yet, install it when the page asks.", "PhonePe Appstore फ़ोन में न हो, तो पेज के कहने पर उसे इंस्टॉल करें।"), s("Check that the app is <b>NehraXterm</b> by <b>Vikas Nehra</b>, then tap <b>Install</b>.", "देख लें कि ऐप <b>NehraXterm</b> है और नाम <b>Vikas Nehra</b> लिखा है, फिर <b>Install</b> दबाएँ।")))}
<h3>${s("APK file from this website", "इस वेबसाइट से APK फ़ाइल")}</h3>
${way(t.gui, ol(s(`On your phone, download the ${link(apk.url, "APK file")}.`, `अपने फ़ोन पर ${link(apk.url, "APK फ़ाइल")} डाउनलोड करें।`), s("Open the file from the notification or the <b>Files</b> app.", "नोटिफ़िकेशन या <b>Files</b> ऐप से फ़ाइल खोलें।"), s("If Android asks, allow your browser to install apps (<b>Install unknown apps</b>). You can turn this off again afterwards.", "Android पूछे, तो अपने ब्राउज़र को ऐप इंस्टॉल करने की अनुमति दें (<b>Install unknown apps</b>)। बाद में इसे फिर बंद कर सकते हैं।"), s("Tap <b>Install</b>, then <b>Open</b>.", "<b>Install</b> दबाएँ, फिर <b>Open</b>।")))}
${way(`${t.cli} (adb)`, `<p>${s("From a computer with <code>adb</code>, with USB debugging turned on in the phone:", "जिस कंप्यूटर में <code>adb</code> हो, वहाँ से। फ़ोन में USB debugging चालू होना चाहिए:")}</p>${code(`curl -fLO ${apk.url}\nadb install -r ${apk.name}`)}`)}
<h3>${t.upd}</h3>
<p>${s("Download the new APK and open it. Do not uninstall the old version first, so your sessions stay.", "नया APK डाउनलोड करके खोलें। पुराना वर्ज़न पहले न हटाएँ, ताकि आपके सेशन बने रहें।")}</p>
<h3>${t.rem}</h3>
<p>${s("Hold the app icon and choose <b>Uninstall</b>. This also deletes the sessions saved in the app.", "ऐप के आइकन को दबाकर रखें और <b>Uninstall</b> चुनें। इससे ऐप में सेव किए हुए सेशन भी हट जाते हैं।")}</p>`],
  ];

  // ---- NehraXterm Pro: files from the website only. Without a SHA-256 in downloads-pro.json, the commands leave out the check.
  const N = "NehraXterm Pro", pf = (type, not) => file(pro, type, not);
  const pExe = pf("exe"), pMsi = pf("msi"), pDeb = pf("deb"), pRpm = pf("rpm"), pDmg = pf("dmg", /Intel/i), pDmgI = pf("dmg", /^(?!.*Intel)/i);
  const fetchPro = (f, sum = "sha256sum -c") => `cd ${dir}\ncurl -fLO ${f.url}${f.sha ? `\necho "${f.sha}  ${f.name}" | ${sum}` : ""}`;
  const okPro = (f) => (f.sha ? `<p>${shaOk}</p>` : "");
  const trial = `<h3>${s("Start the trial or enter the licence", "ट्रायल शुरू करें या लाइसेंस डालें")}</h3>${ol(s("In NehraXterm Pro, open <b>Help → Licence</b>.", "NehraXterm Pro में <b>Help → Licence</b> खोलें।"), s("Choose <b>Free trial</b> for 7 days, or <b>I have a licence key</b>.", "7 दिन के लिए <b>Free trial</b> चुनें, या key हो तो <b>I have a licence key</b>।"), s("Enter your email address, then the code that you receive.", "अपना ईमेल डालें, फिर ईमेल पर आया कोड डालें।"))}`;
  const updPro = `<h3>${t.upd}</h3><p>${s("NehraXterm Pro tells you about a new version. You can also download the new file and install it over the old one.", "नया वर्ज़न आने पर NehraXterm Pro ख़ुद बताता है। नई फ़ाइल डाउनलोड करके पुराने के ऊपर भी इंस्टॉल कर सकते हैं।")}</p>`;
  const proPanels = [
    ["pro-windows", "Windows", s("Windows 10 and 11, 64-bit", "Windows 10 और 11, 64-bit"), `
<h3>Microsoft Store</h3>
${btn(PRO_STORE_URL, emoji("windows") + " " + s("Open in Microsoft Store", "Microsoft Store में खोलें"))}
<p>${s("The page opens when Microsoft has finished its check. If it does not open yet, use the setup file below.", "यह पेज Microsoft की जाँच पूरी होने पर खुलेगा। अभी न खुले, तो नीचे दी गई सेटअप फ़ाइल इस्तेमाल करें।")}</p>
${way(t.gui, ol(s("Open <b>Microsoft Store</b> and search for <b>NehraXterm Pro</b>. The publisher must be <b>Nehra Classes</b>.", "<b>Microsoft Store</b> खोलकर <b>NehraXterm Pro</b> सर्च करें। Publisher में <b>Nehra Classes</b> लिखा होना चाहिए।"), s("Click <b>Get</b> or <b>Install</b>, then <b>Open</b>. Updates come from the Store.", "<b>Get</b> या <b>Install</b> दबाएँ, फिर <b>Open</b>। अपडेट Store से आएँगे।")))}
${way(t.cli, code(`winget install --id ${PRO_STORE_ID} --source msstore`))}
<h3>${s("Setup file (.exe or .msi)", "सेटअप फ़ाइल (.exe या .msi)")}</h3>
${way(t.gui, ol(s(`Download the ${link(pExe.url, "setup file (.exe)")}. The ${link(pMsi.url, ".msi file")} is for IT admins.`, `${link(pExe.url, "सेटअप फ़ाइल (.exe)")} डाउनलोड करें। ${link(pMsi.url, ".msi फ़ाइल")} IT एडमिन के लिए है।`), s("Open the <b>Downloads</b> folder and double-click the file.", "<b>Downloads</b> फ़ोल्डर खोलकर फ़ाइल पर डबल-क्लिक करें।"), s("If you see “Windows protected your PC”, click <b>More info</b>, then <b>Run anyway</b>. Do this only for the file from this website.", "“Windows protected your PC” दिखे, तो <b>More info</b> और फिर <b>Run anyway</b> दबाएँ। ऐसा सिर्फ़ इसी वेबसाइट की फ़ाइल के लिए करें।"), s(`Follow the steps, then open <b>${N}</b> from the Start menu.`, `स्क्रीन के स्टेप पूरे करें, फिर Start मेन्यू से <b>${N}</b> खोलें।`)))}
${way(t.cli, `<p>${s("In PowerShell:", "PowerShell में:")}</p>${code(`$f = "$env:USERPROFILE\\Downloads\\${pExe.name}"\nInvoke-WebRequest "${pExe.url}" -OutFile $f${pExe.sha ? `\n(Get-FileHash $f).Hash -eq "${pExe.sha}"` : ""}`)}${pExe.sha ? `<p>${s("The answer must be <b>True</b>. Then start the setup:", "जवाब <b>True</b> आना चाहिए। फिर सेटअप चलाएँ:")}</p>` : ""}${code("Start-Process $f")}`)}
${trial}${updPro}
<h3>${t.rem}</h3><p>${s(`Open <b>Settings → Apps → Installed apps</b>, find <b>${N}</b> and choose <b>Uninstall</b>. Or run:`, `<b>Settings → Apps → Installed apps</b> खोलें, <b>${N}</b> ढूँढें और <b>Uninstall</b> चुनें। या यह चलाएँ:`)}</p>${code(`winget uninstall --name "${N}" --exact`)}`],
    ["pro-linux", "Linux", s("Ubuntu, Debian, AlmaLinux, Rocky Linux and Fedora, 64-bit (Intel or AMD)", "Ubuntu, Debian, AlmaLinux, Rocky Linux और Fedora, 64-bit (Intel या AMD)"), `
${PRO_SNAP ? `<h3>Ubuntu App Center</h3>
${btn(PRO_SNAP_URL, emoji("linux") + " " + s("Open in Snap Store", "Snap Store में खोलें"))}
${way(t.cli, code("sudo snap install nehraxterm-pro"))}
` : ""}<h3>Ubuntu / Debian (.deb)</h3>
${way(t.gui, ol(s(`Download the ${link(pDeb.url, ".deb file")}.`, `${link(pDeb.url, ".deb फ़ाइल")} डाउनलोड करें।`), s("Open it with your software app and click <b>Install</b>.", "उसे अपने सॉफ़्टवेयर ऐप में खोलें और <b>Install</b> दबाएँ।")))}
${way(t.cli, `${code(fetchPro(pDeb))}${okPro(pDeb)}${code(`sudo apt update\nsudo apt install ./${pDeb.name}`)}`)}
<h3>AlmaLinux / Rocky Linux / Fedora (.rpm)</h3>
<p>${s("On AlmaLinux 10 and Rocky Linux 10, turn on EPEL first (once):", "AlmaLinux 10 और Rocky Linux 10 पर पहले EPEL चालू करें (एक बार):")}</p>${code("sudo dnf install -y epel-release\nsudo crb enable")}
${proDnf ? way(`${t.cli} (${s("recommended", "यही तरीका अपनाएँ")})`, `<p>${s("Add the Nehra Classes repository. New versions then arrive with your system updates:", "Nehra Classes की repository जोड़ें। इसके बाद नए वर्ज़न सिस्टम अपडेट के साथ आएँगे:")}</p>${code("sudo curl -fsSL -o /etc/yum.repos.d/nehraxterm-pro.repo https://www.nehraclasses.in/rpm/nehraxterm-pro.repo\nsudo dnf install nehraxterm-pro")}<p>${s("DNF asks you to accept the signing key. Type <b>y</b> only if the fingerprint is:", "DNF signing key मानने के लिए पूछेगा। <b>y</b> तभी लिखें जब fingerprint यह हो:")}</p><p class="dl-sha">${KEY_FPR}</p>`) : ""}
${way(t.gui, ol(s(`Download the ${link(pRpm.url, ".rpm file")}.`, `${link(pRpm.url, ".rpm फ़ाइल")} डाउनलोड करें।`), s("Double-click it and click <b>Install</b>.", "उस पर डबल-क्लिक करें और <b>Install</b> दबाएँ।")))}
${way(proDnf ? s("Only the .rpm file, with commands", "सिर्फ़ .rpm फ़ाइल, कमांड से") : t.cli, `${code(fetchPro(pRpm))}${okPro(pRpm)}${code(`sudo dnf install ./${pRpm.name}`)}`)}
<p>${start}</p>${code("nehraxterm-pro")}
${trial}${updPro}
<h3>${t.rem}</h3><p>Ubuntu / Debian:</p>${code("sudo apt remove nehraxterm-pro")}<p>AlmaLinux / Rocky Linux / Fedora:</p>${code(`sudo dnf remove nehraxterm-pro${proDnf ? "\nsudo rm -f /etc/yum.repos.d/nehraxterm-pro.repo" : ""}`)}`],
    ["pro-macos", "macOS", s("Macs with Apple Silicon (M1 or newer) and Intel Macs", "Apple Silicon (M1 या नए) और Intel, दोनों तरह के Mac"), `
${way(t.gui, ol(s(`Download the file for your Mac: ${link(pDmg.url, "Apple Silicon")} or ${link(pDmgI.url, "Intel")}. <b>Apple menu → About This Mac</b> shows which one you have.`, `अपने Mac की फ़ाइल डाउनलोड करें: ${link(pDmg.url, "Apple Silicon")} या ${link(pDmgI.url, "Intel")}। आपका Mac कौन सा है, यह <b>Apple मेन्यू → About This Mac</b> में दिखेगा।`), s(`Double-click the .dmg file and drag <b>${N}</b> into <b>Applications</b>.`, `.dmg फ़ाइल पर डबल-क्लिक करें और <b>${N}</b> को <b>Applications</b> में खींचें।`), s("If macOS blocks it, go to <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>.", "macOS रोके, तो <b>System Settings → Privacy &amp; Security</b> में जाकर <b>Open Anyway</b> दबाएँ।")))}
${way(t.cli, [["Apple Silicon", pDmg], ["Intel", pDmgI]].map(([n, f]) => `<p><b>${n}:</b></p>${code(`${fetchPro(f, "shasum -a 256 -c")}\nhdiutil attach ${f.name} -mountpoint /Volumes/NehraXtermPro\ncp -R "/Volumes/NehraXtermPro/${N}.app" /Applications/\nhdiutil detach /Volumes/NehraXtermPro\nopen -a "${N}"`)}`).join(""))}
${trial}${updPro}
<h3>${t.rem}</h3><p>${s(`In <b>Finder → Applications</b>, drag ${N} to the Trash. Or run:`, `<b>Finder → Applications</b> में ${N} को Trash में डालें। या यह चलाएँ:`)}</p>${code(`rm -rf "/Applications/${N}.app"`)}
${faq([s(`“${N} is damaged and can't be opened”`, `“${N} is damaged and can't be opened” आ रहा है`), `${s("macOS shows this for apps that are not signed with an Apple certificate. If you downloaded the file from this website, run this and open the app again:", "जिन ऐप पर Apple का certificate नहीं होता, उन पर macOS यह दिखाता है। फ़ाइल इसी वेबसाइट से ली है, तो यह चलाकर ऐप दोबारा खोलें:")}${code(`xattr -cr "/Applications/${N}.app"`)}`])}`],
  ];
  const proVer = `<p class="ins-ver"><b>${t.ver}: ${esc(pro.tool.version)}</b>${pro.tool.released ? ` · ${t.rel}: ${day(pro.tool.released)}` : ""}</p>`;
  // The player loads only after a click. Without JavaScript the picture is a link to YouTube.
  const video = (id, name) => { const v = VIDEO[id], u = `https://youtu.be/${v.id}`; return `<div class="ins-video" id="${id}-video"><h3>${s(`Demo video: see what ${name} can do`, `डेमो वीडियो: देखें कि ${name} में क्या-क्या है`)}</h3>
<a class="ins-play" href="${u}" target="_blank" rel="noopener" data-video="${v.id}" data-title="${esc(v.title)}" aria-label="${esc(s(`Play the video: ${v.title}`, `वीडियो चलाएँ: ${v.title}`))}"><img src="https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg" alt="" width="1280" height="720"${id === "nehraxterm-pro" ? "" : ' loading="lazy"'} decoding="async"></a>
<p><button type="button" class="btn green sm ins-go" hidden>▶ ${s("Play the video", "वीडियो चलाएँ")}</button> <a href="${u}" target="_blank" rel="noopener">${s("Watch on YouTube", "YouTube पर देखें")}</a></p></div>`; };
  const block = (id, icon, name, list, ver) => `<section class="app-sec ins${id === "nehraxterm-pro" ? " pro" : ""}" id="${id}" style="padding-block:24px">
<div class="ins-sec-h"><img src="/apps/${icon}.webp" alt="" width="56" height="56"><h2>${name}</h2></div>
${video(id, name)}
<nav class="ins-tabs" aria-label="${name}: ${t.nav}">${list.map(([i, n]) => `<a href="#${i}">${n}</a>`).join("")}</nav>
${list.map(([i, n, need, body]) => `<div class="ins-panel" id="${i}"><h2 class="ins-os">${n}</h2><p class="ins-need"><b>${t.need}:</b> ${need}</p>${ver(i)}${body}</div>`).join("\n")}
</section>`;
  const html = `<p class="apps-jump"><a class="btn sm" href="#nehraxterm-pro">${N}</a><a class="btn sm" href="#nehraxterm">NehraXterm</a></p>
${block("nehraxterm-pro", "nehraxterm-pro", N, proPanels, () => proVer)}
${block("nehraxterm", "nehraxterm", "NehraXterm", panels, version)}`;

  // Without JavaScript all guides are shown one below the other. The script turns them into tabs; every tab has its own link.
  const script = `<script>
(function(){
document.querySelectorAll('.ins-video').forEach(function(v){
var a=v.querySelector('.ins-play'),go=v.querySelector('.ins-go');go.hidden=false;
function play(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.video+'?autoplay=1&rel=0';f.title=a.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
var d=document.createElement('div');d.className='ins-play';d.appendChild(f);a.replaceWith(d);go.remove();f.focus()}
a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();play()});go.addEventListener('click',play)});
var u=navigator.userAgent,os=/Android/.test(u)?'android':/Windows/.test(u)?'windows':/Macintosh/.test(u)?'macos':/Ubuntu/.test(u)?'ubuntu':/Fedora|Debian/.test(u)?'linux':/Linux/.test(u)?'ubuntu':'windows';
document.querySelectorAll('.ins').forEach(function(box){
var pro=box.id==='nehraxterm-pro',tabs=box.querySelectorAll('.ins-tabs a'),panels=box.querySelectorAll('.ins-panel');
function show(id){panels.forEach(function(p){p.hidden=p.id!==id});tabs.forEach(function(a){if(a.hash==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
function fromHash(){var id=location.hash.slice(1).replace(/[^a-z-]/g,'');if(!id||!box.querySelector('.ins-panel[id="'+id+'"]'))return;show(id);box.scrollIntoView()}
box.classList.add('js');show(!pro?os:os==='windows'||os==='macos'?'pro-'+os:os==='android'?'pro-windows':'pro-linux');fromHash();window.addEventListener('hashchange',fromHash);
tabs.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show(a.hash.slice(1));history.replaceState(null,'',a.hash)})});
box.querySelectorAll('.ins-copy').forEach(function(b){if(!navigator.clipboard)return;b.hidden=false;b.addEventListener('click',function(){navigator.clipboard.writeText(b.previousElementSibling.textContent).then(function(){b.textContent=${JSON.stringify(t.copied)};setTimeout(function(){b.textContent=${JSON.stringify(t.copy)}},1600)})})});
});
})();
</script>`;
  return { html, script, h: t.h, lead: t.lead, title: t.title, desc: t.desc, files: t.files };
}
