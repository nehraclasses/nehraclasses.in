// Texts for the generated pages (English and Hindi).
export const UI = {
  en: {
    home: "Home", courses: "Courses", tools: "Lab Tools", learn: "What you will learn", format: "Format", level: "Level", trainer: "Trainer",
    pdf: "Download syllabus (PDF)", ask: "Ask on WhatsApp", related: "Related courses", details: "Syllabus and details", moreTools: "More free tools",
    coursesH: "Linux, Cloud and DevOps courses", coursesTitle: "Linux, AWS, Docker, Kubernetes and DevOps Courses | Nehra Classes",
    coursesLead: "Nine practical courses by Vikas Nehra in Hindi and English: networking, Linux, Ansible, AWS, containers, Kubernetes and Git. Open a course for its full syllabus.",
    xtermH: "Nehra Xterm: free SSH, SFTP and RDP tool", xtermTitle: "Nehra Xterm Download: Free SSH, SFTP and RDP Client | Nehra Classes",
  },
  hi: {
    home: "होम", courses: "कोर्सेज", tools: "लैब टूल्स", learn: "आप क्या सीखेंगे", format: "प्रारूप", level: "स्तर", trainer: "ट्रेनर",
    pdf: "सिलेबस डाउनलोड करें (PDF)", ask: "WhatsApp पर पूछें", related: "मिलते-जुलते कोर्स", details: "सिलेबस और विवरण", moreTools: "और फ्री टूल्स",
    coursesH: "Linux, क्लाउड और DevOps कोर्स", coursesTitle: "Linux, AWS, Docker, Kubernetes और DevOps कोर्स हिन्दी में | Nehra Classes",
    coursesLead: "विकास नेहरा के नौ प्रैक्टिकल कोर्स, हिन्दी और अंग्रेज़ी में: नेटवर्किंग, Linux, Ansible, AWS, कंटेनर, Kubernetes और Git। पूरा सिलेबस देखने के लिए कोर्स खोलें।",
    xtermH: "Nehra Xterm: फ्री SSH, SFTP और RDP टूल", xtermTitle: "Nehra Xterm डाउनलोड: फ्री SSH, SFTP और RDP टूल | Nehra Classes",
    homeTitle: "Nehra Classes® | Linux, क्लाउड और DevOps ट्रेनिंग हिन्दी में",
    homeDesc: "विकास नेहरा से Computer Networking, Linux, Ansible, AWS, Docker, Kubernetes और Git सीखें, हिन्दी और अंग्रेज़ी में। फ्री लाइव क्लास और प्रैक्टिकल लैब।",
  },
};

// Downloads page and pop-up. Versions, sizes and links come from downloads*.json. notes: by platform and file type, otherwise the note in the JSON file.
export const APPS = {
  en: {
    h1: "Downloads", title: "Downloads: Nehra Xterm and Cyber Safety Challenge | Nehra Classes",
    lead: "The latest versions of all software and apps by Nehra Classes, free to download and use.",
    guides: "More help", install: "How to install", privacy: "Privacy policy", notes: {},
    xterm: {
      name: "Nehra Xterm", tag: "Remote access and server management for computers and phones",
      desc: "SSH terminal, SFTP file manager, remote desktop, tunnels, SSH key tool and an encrypted password vault in one app. No account needed.",
      chips: ["SSH", "SFTP", "RDP", "VNC", "FTP", "Tunnels", "Encrypted vault"],
      note: "Windows, macOS or Android may show a warning, because files downloaded here do not come from an app store. Continue only with files downloaded from this website.",
    },
    cyber: {
      name: "Nehra Cyber Safety Challenge", tag: "Learn to spot online fraud in 5 minutes a day",
      desc: "A 30-day story in Hindi and English that teaches your family to recognise UPI, OTP, KYC and \"digital arrest\" fraud, with games, a message check and help after a fraud. It works offline, without login or ads.",
      chips: ["Hindi and English", "30-day story", "Games and quiz", "QR and message check", "1930 help", "Certificate"],
      note: "Made by Nehra Classes. Not a government app.",
      shots: [["1-home", "Home screen of the app"], ["2-day", "Story of the day"], ["3-stop", "Questions before you pay"], ["4-msg", "Check of a suspicious message"]],
    },
  },
  hi: {
    h1: "डाउनलोड्स", title: "डाउनलोड्स: Nehra Xterm और साइबर सुरक्षा चैलेंज | Nehra Classes",
    lead: "Nehra Classes के सभी सॉफ़्टवेयर और ऐप्स के लेटेस्ट वर्ज़न, डाउनलोड और इस्तेमाल के लिए मुफ़्त।",
    guides: "और मदद", install: "इंस्टॉल कैसे करें", privacy: "प्राइवेसी पॉलिसी",
    notes: {
      "windows-exe": "ज़्यादातर लोगों के लिए यही सही है (अपने-आप अपडेट)", "windows-msi": "IT एडमिन और एक साथ कई कंप्यूटरों के लिए",
      "linux-deb": "Debian, Ubuntu और दूसरे DEB वाले सिस्टम के लिए", "linux-rpm": "Fedora, AlmaLinux और दूसरे RPM वाले सिस्टम के लिए",
      "android-apk": "मुफ़्त APK। Android 7.0 या उससे नया",
    },
    xterm: {
      name: "Nehra Xterm", tag: "कंप्यूटर और फ़ोन के लिए रिमोट एक्सेस और सर्वर मैनेजमेंट",
      desc: "SSH टर्मिनल, SFTP फ़ाइल मैनेजर, रिमोट डेस्कटॉप, टनल, SSH key टूल और एन्क्रिप्टेड पासवर्ड वॉल्ट, एक ही ऐप में। अकाउंट की ज़रूरत नहीं।",
      chips: ["SSH", "SFTP", "RDP", "VNC", "FTP", "टनल", "एन्क्रिप्टेड वॉल्ट"],
      note: "Windows, macOS या Android चेतावनी दिखा सकता है, क्योंकि यहाँ से डाउनलोड की हुई फ़ाइलें किसी ऐप स्टोर से नहीं आतीं। सिर्फ़ इसी वेबसाइट से डाउनलोड की हुई फ़ाइल इंस्टॉल करें।",
    },
    cyber: {
      name: "नेहरा साइबर सुरक्षा चैलेंज", tag: "रोज़ 5 मिनट में ऑनलाइन ठगी पहचानना सीखें",
      desc: "हिंदी और English में 30 दिन की कहानी, जो आपके परिवार को UPI, OTP, KYC और \"डिजिटल अरेस्ट\" की ठगी पहचानना सिखाती है। साथ में गेम, मैसेज की जाँच और ठगी के बाद की मदद। बिना इंटरनेट, लॉगिन और विज्ञापन के चलता है।",
      chips: ["हिंदी और English", "30 दिन की कहानी", "गेम और क्विज़", "QR और मैसेज की जाँच", "1930 मदद", "सर्टिफ़िकेट"],
      note: "यह ऐप Nehra Classes ने बनाया है। यह सरकारी ऐप नहीं है।",
      shots: [["1-home", "ऐप की होम स्क्रीन"], ["2-day", "आज की कहानी"], ["3-stop", "पैसा भेजने से पहले के सवाल"], ["4-msg", "संदिग्ध मैसेज की जाँच"]],
    },
  },
};

// js: start and end markers of the tool's code in index.html. init: runs once on the page.
export const TOOLS = [
  {
    slug: "subnet-calculator", key: "sub_h", course: "computer-networking",
    js: ["/* ---------- IPv4 Subnetting", "/* ---------- Course Recommendation Wizard"], init: "calcSubnet();",
    en: {
      name: "Subnet calculator", title: "IPv4 Subnet Calculator (CIDR) | Nehra Classes", h1: "IPv4 subnet calculator",
      lead: "Enter an IPv4 address with a CIDR prefix to get the network ID, subnet mask, broadcast address and usable host range.",
      cta: "Learn subnetting step by step:",
      body: `<h2>How subnetting works</h2><p>The prefix says how many of the 32 bits belong to the network. The remaining bits number the hosts. A <code>/26</code> leaves 6 host bits, so each subnet has 2<sup>6</sup> = 64 addresses. The first is the network ID and the last is the broadcast address, which leaves 62 for hosts.</p><table><thead><tr><th>Prefix</th><th>Subnet mask</th><th>Usable hosts</th></tr></thead><tbody><tr><td>/24</td><td>255.255.255.0</td><td>254</td></tr><tr><td>/25</td><td>255.255.255.128</td><td>126</td></tr><tr><td>/26</td><td>255.255.255.192</td><td>62</td></tr><tr><td>/27</td><td>255.255.255.224</td><td>30</td></tr><tr><td>/28</td><td>255.255.255.240</td><td>14</td></tr><tr><td>/29</td><td>255.255.255.248</td><td>6</td></tr><tr><td>/30</td><td>255.255.255.252</td><td>2</td></tr></tbody></table><p>A <code>/31</code> is used on point-to-point links, where both addresses are usable. A <code>/32</code> is a single host.</p>`,
    },
    hi: {
      name: "सबनेट कैलकुलेटर", title: "IPv4 सबनेट कैलकुलेटर (CIDR) हिन्दी में | Nehra Classes", h1: "IPv4 सबनेट कैलकुलेटर",
      lead: "CIDR प्रीफ़िक्स के साथ IPv4 एड्रेस डालें और नेटवर्क ID, सबनेट मास्क, ब्रॉडकास्ट एड्रेस और होस्ट रेंज पाएँ।",
      cta: "सबनेटिंग शुरू से सीखें:",
      body: `<h2>सबनेटिंग कैसे काम करती है</h2><p>प्रीफ़िक्स बताता है कि 32 में से कितने बिट नेटवर्क के हैं। बाकी बिट होस्ट के लिए होते हैं। <code>/26</code> में 6 होस्ट बिट बचते हैं, यानी हर सबनेट में 2<sup>6</sup> = 64 एड्रेस। पहला नेटवर्क ID और आखिरी ब्रॉडकास्ट एड्रेस होता है, इसलिए होस्ट के लिए 62 बचते हैं।</p><table><thead><tr><th>प्रीफ़िक्स</th><th>सबनेट मास्क</th><th>उपयोगी होस्ट</th></tr></thead><tbody><tr><td>/24</td><td>255.255.255.0</td><td>254</td></tr><tr><td>/25</td><td>255.255.255.128</td><td>126</td></tr><tr><td>/26</td><td>255.255.255.192</td><td>62</td></tr><tr><td>/27</td><td>255.255.255.224</td><td>30</td></tr><tr><td>/28</td><td>255.255.255.240</td><td>14</td></tr><tr><td>/29</td><td>255.255.255.248</td><td>6</td></tr><tr><td>/30</td><td>255.255.255.252</td><td>2</td></tr></tbody></table><p><code>/31</code> पॉइंट-टू-पॉइंट लिंक पर इस्तेमाल होता है, जहाँ दोनों एड्रेस काम आते हैं। <code>/32</code> एक ही होस्ट है।</p>`,
    },
  },
  {
    slug: "chmod-calculator", key: "perm_h", course: "linux-administration",
    js: ["/* ---------- 1. Linux chmod", "/* ---------- 2. Crontab"], init: "calcPermissions();",
    en: {
      name: "chmod calculator", title: "Linux chmod Calculator with umask | Nehra Classes", h1: "Linux chmod and umask calculator",
      lead: "Tick read, write and execute for owner, group and others to get the octal and symbolic permission, plus a ready chmod command.",
      cta: "Learn Linux permissions with practice:",
      body: `<h2>Reading a permission number</h2><p>Each digit is a sum: read is 4, write is 2 and execute is 1. In <code>755</code> the owner has 4+2+1 = 7, and group and others have 4+1 = 5.</p><table><thead><tr><th>Octal</th><th>Symbolic</th><th>Common use</th></tr></thead><tbody><tr><td>644</td><td>rw-r--r--</td><td>Normal files</td></tr><tr><td>600</td><td>rw-------</td><td>Private keys</td></tr><tr><td>755</td><td>rwxr-xr-x</td><td>Directories and scripts</td></tr><tr><td>1777</td><td>rwxrwxrwt</td><td>Shared directories such as /tmp</td></tr><tr><td>2775</td><td>rwxrwsr-x</td><td>Team directories (SGID)</td></tr></tbody></table><p>The umask removes permissions from new files and directories. With umask <code>022</code>, new files get 644 and new directories get 755.</p>`,
    },
    hi: {
      name: "chmod कैलकुलेटर", title: "Linux chmod कैलकुलेटर और umask हिन्दी में | Nehra Classes", h1: "Linux chmod और umask कैलकुलेटर",
      lead: "Owner, group और others के लिए read, write, execute चुनें और octal व symbolic परमिशन के साथ तैयार chmod कमांड पाएँ।",
      cta: "Linux परमिशन अभ्यास के साथ सीखें:",
      body: `<h2>परमिशन नंबर कैसे पढ़ें</h2><p>हर अंक एक जोड़ है: read 4, write 2 और execute 1। <code>755</code> में owner के पास 4+2+1 = 7 है, और group व others के पास 4+1 = 5।</p><table><thead><tr><th>Octal</th><th>Symbolic</th><th>आम इस्तेमाल</th></tr></thead><tbody><tr><td>644</td><td>rw-r--r--</td><td>सामान्य फ़ाइलें</td></tr><tr><td>600</td><td>rw-------</td><td>प्राइवेट key</td></tr><tr><td>755</td><td>rwxr-xr-x</td><td>डायरेक्टरी और स्क्रिप्ट</td></tr><tr><td>1777</td><td>rwxrwxrwt</td><td>/tmp जैसी साझा डायरेक्टरी</td></tr><tr><td>2775</td><td>rwxrwsr-x</td><td>टीम डायरेक्टरी (SGID)</td></tr></tbody></table><p>umask नई फ़ाइलों और डायरेक्टरी से परमिशन हटाता है। umask <code>022</code> होने पर नई फ़ाइल को 644 और नई डायरेक्टरी को 755 मिलता है।</p>`,
    },
  },
  {
    slug: "cron-generator", key: "cron_h", course: "linux-administration",
    js: ["/* ---------- 2. Crontab", "/* ---------- 3. YAML"], init: "evalCron();",
    en: {
      name: "Cron generator", title: "Crontab Generator and Explainer | Nehra Classes", h1: "Crontab generator and explainer",
      lead: "Type a five-field cron expression to read it in plain words and see the next three run times.",
      cta: "Learn cron, at and systemd timers:",
      body: `<h2>The five fields</h2><p>The order is minute, hour, day of month, month and day of week. <code>*</code> means every value, <code>*/15</code> means every 15, <code>1-5</code> is a range and <code>1,3,5</code> is a list.</p><table><thead><tr><th>Expression</th><th>Meaning</th></tr></thead><tbody><tr><td><code>0 * * * *</code></td><td>Every hour</td></tr><tr><td><code>30 21 * * 1,3,5</code></td><td>9:30 PM on Monday, Wednesday and Friday</td></tr><tr><td><code>0 2 * * 0</code></td><td>2:00 AM every Sunday</td></tr><tr><td><code>0 0 1 * *</code></td><td>Midnight on the first of each month</td></tr></tbody></table><p>If you set both day of month and day of week, cron runs when either one matches. Edit your jobs with <code>crontab -e</code> and list them with <code>crontab -l</code>.</p>`,
    },
    hi: {
      name: "Cron जनरेटर", title: "Crontab जनरेटर हिन्दी में | Nehra Classes", h1: "Crontab जनरेटर और एक्सप्लेनर",
      lead: "पाँच फ़ील्ड वाला cron एक्सप्रेशन लिखें, उसका मतलब समझें और अगले तीन रन-टाइम देखें।",
      cta: "cron, at और systemd timers सीखें:",
      body: `<h2>पाँच फ़ील्ड</h2><p>क्रम है: मिनट, घंटा, महीने का दिन, महीना और हफ़्ते का दिन। <code>*</code> का मतलब हर मान, <code>*/15</code> का मतलब हर 15, <code>1-5</code> रेंज है और <code>1,3,5</code> सूची।</p><table><thead><tr><th>एक्सप्रेशन</th><th>मतलब</th></tr></thead><tbody><tr><td><code>0 * * * *</code></td><td>हर घंटे</td></tr><tr><td><code>30 21 * * 1,3,5</code></td><td>सोम, बुध, शुक्र रात 9:30 बजे</td></tr><tr><td><code>0 2 * * 0</code></td><td>हर रविवार रात 2:00 बजे</td></tr><tr><td><code>0 0 1 * *</code></td><td>हर महीने की पहली तारीख, आधी रात</td></tr></tbody></table><p>महीने का दिन और हफ़्ते का दिन दोनों देने पर cron किसी एक के मिलने पर भी चलता है। जॉब बदलने के लिए <code>crontab -e</code> और देखने के लिए <code>crontab -l</code> चलाएँ।</p>`,
    },
  },
  {
    slug: "yaml-validator", key: "lint_h", course: "kubernetes",
    js: ["/* ---------- 3. YAML", "/* ---------- 4. Interactive Git"], init: "",
    en: {
      name: "YAML and Kubernetes validator", title: "YAML, Kubernetes and Dockerfile Validator | Nehra Classes", h1: "YAML, Kubernetes and Dockerfile validator",
      lead: "Paste a manifest, playbook or Dockerfile to find syntax errors and missing required fields. Your code stays in your browser.",
      cta: "Learn to write manifests yourself:",
      body: `<h2>What it checks</h2><ul><li><b>YAML:</b> syntax, indentation and tabs, using a full YAML parser. Ansible tags such as <code>!vault</code> are accepted.</li><li><b>Kubernetes:</b> <code>apiVersion</code>, <code>kind</code>, <code>metadata.name</code>, <code>spec</code>, selectors that match the pod labels, and a name and image for each container.</li><li><b>Dockerfile:</b> unknown instructions and a missing <code>FROM</code>.</li></ul><h2>The most common mistake</h2><p>Fields that belong under <code>metadata</code> or <code>spec</code> are not indented. The file is still valid YAML, but Kubernetes sees an empty <code>spec</code>. For a final check against your cluster, run <code>kubectl apply --dry-run=server -f file.yaml</code>.</p>`,
    },
    hi: {
      name: "YAML और Kubernetes वैलिडेटर", title: "YAML, Kubernetes और Dockerfile वैलिडेटर | Nehra Classes", h1: "YAML, Kubernetes और Dockerfile वैलिडेटर",
      lead: "मैनिफेस्ट, प्लेबुक या Dockerfile पेस्ट करें और सिंटैक्स की गलतियाँ व छूटे हुए ज़रूरी फ़ील्ड देखें। आपका कोड ब्राउज़र में ही रहता है।",
      cta: "मैनिफेस्ट खुद लिखना सीखें:",
      body: `<h2>यह क्या जाँचता है</h2><ul><li><b>YAML:</b> सिंटैक्स, इंडेंटेशन और टैब, पूरे YAML पार्सर से। <code>!vault</code> जैसे Ansible टैग भी चलते हैं।</li><li><b>Kubernetes:</b> <code>apiVersion</code>, <code>kind</code>, <code>metadata.name</code>, <code>spec</code>, pod लेबल से मेल खाते selector, और हर कंटेनर का name व image।</li><li><b>Dockerfile:</b> गलत instruction और छूटा हुआ <code>FROM</code>।</li></ul><h2>सबसे आम गलती</h2><p><code>metadata</code> या <code>spec</code> के अंदर के फ़ील्ड इंडेंट नहीं होते। फ़ाइल YAML के हिसाब से सही रहती है, पर Kubernetes को <code>spec</code> खाली दिखता है। क्लस्टर पर अंतिम जाँच के लिए <code>kubectl apply --dry-run=server -f file.yaml</code> चलाएँ।</p>`,
    },
  },
];
