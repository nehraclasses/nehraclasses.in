/* Nehra Classes Extended FAQ Hub
 * Each entry: { cat, q_en, a_en }  (q_hi / a_hi are shown on the Hindi page, /hi/)
 * top: true = one of the few questions that show before "See all questions" is pressed.
 * To add a FAQ, append an object to FAQS and (if it is a new category) add a data-faq-cat button in index.html.
 */
(() => {
  const FAQS = [
    /* ---------- Courses ---------- */
    {
      cat: "Courses",
      q_en: "Which topics and courses does Nehra Classes cover?",
      a_en: "The core stack is Computer Networking, Enterprise Linux, Ansible Automation, Linux Servers, AWS Solution Architect Associate, Podman, Docker, Kubernetes, and Git & GitHub. Use the Course Wizard and the Career Roadmap on this page to choose a path that fits your goal.",
      q_hi: "Nehra Classes में कौन-से विषय और कोर्स हैं?",
      a_hi: "मुख्य कोर्स हैं: Computer Networking, Enterprise Linux, Ansible Automation, Linux Servers, AWS Solution Architect Associate, Podman, Docker, Kubernetes और Git & GitHub। अपने लक्ष्य के हिसाब से रास्ता चुनने के लिए इसी पेज पर Course Wizard और करियर रोडमैप देखें।"
    },
    {
      cat: "Courses",
      top: true,
      q_en: "Are the classes in Hindi or English?",
      a_en: "Vikas Nehra teaches in Hindi, English and other regional languages, so you can learn in the language you are most comfortable with.",
      q_hi: "क्लास हिन्दी में होती है या अंग्रेज़ी में?",
      a_hi: "विकास नेहरा हिन्दी, अंग्रेज़ी और अन्य क्षेत्रीय भाषाओं में पढ़ाते हैं, ताकि आप अपनी सुविधा की भाषा में सीख सकें।"
    },
    {
      cat: "Courses",
      top: true,
      q_en: "How do I access the full courses?",
      a_en: "Many foundation tutorials are free on the YouTube channel. For complete playlists, lab walkthroughs and Q&A sessions, join the affordable channel membership, or enrol directly using the course links on the learning portal.",
      q_hi: "पूरे कोर्स कैसे देखें?",
      a_hi: "कई शुरुआती ट्यूटोरियल YouTube चैनल पर फ्री हैं। पूरी प्लेलिस्ट, लैब और Q&A सत्रों के लिए चैनल मेंबरशिप लें, या कोर्स लिंक से लर्निंग पोर्टल पर नामांकन करें।"
    },
    {
      cat: "Courses",
      q_en: "When are the free live classes?",
      a_en: "Free live sessions run on YouTube every Monday, Wednesday and Friday at 9:30 PM IST.",
      q_hi: "फ्री लाइव क्लास कब होती है?",
      a_hi: "हर सोमवार, बुधवार और शुक्रवार रात 9:30 बजे (IST) YouTube पर।"
    },
    {
      cat: "Courses",
      q_en: "Do you offer personal 1-on-1 batches?",
      a_en: "Yes. Personal batches give you individual attention, flexible timing and a plan built around your goal, at nominal fees. Send a message through the Contact form or WhatsApp to discuss your requirement.",
      q_hi: "क्या 1-on-1 पर्सनल बैच मिलता है?",
      a_hi: "हाँ। पर्सनल बैच में व्यक्तिगत ध्यान, लचीला समय और आपके लक्ष्य के अनुसार योजना मिलती है, मामूली शुल्क पर। संपर्क फ़ॉर्म या WhatsApp से बात करें।"
    },
    {
      cat: "Courses",
      q_en: "Are recorded classes and study material available?",
      a_en: "Yes. Channel membership gives you access to recorded tutorials and study material at a nominal fee, on YouTube and in the Nehra Classes app.",
      q_hi: "क्या रिकॉर्डेड क्लास और स्टडी मटेरियल मिलता है?",
      a_hi: "हाँ। चैनल मेंबरशिप में रिकॉर्डेड ट्यूटोरियल और स्टडी मटेरियल मामूली शुल्क पर मिलता है, YouTube और Nehra Classes ऐप दोनों पर।"
    },
    {
      cat: "Courses",
      q_en: "Which syllabus PDFs are available to download?",
      a_en: "You can download 8 structured syllabus PDFs: AWS, Ansible, Computer Networking, Docker, Git/GitHub, Kubernetes, Linux Admin, and Servers.",
      q_hi: "कौन-से सिलेबस PDF डाउनलोड कर सकते हैं?",
      a_hi: "8 सिलेबस PDF उपलब्ध हैं: AWS, Ansible, Computer Networking, Docker, Git/GitHub, Kubernetes, Linux Admin और Servers।"
    },
    {
      cat: "Courses",
      top: true,
      q_en: "I am a complete beginner. Where should I start?",
      a_en: "Start with the free foundation tutorials on YouTube and open the Career Roadmap section on this page to see a step-by-step order. Practise every command in the browser Linux Lab, then check yourself with the IT Quiz. If you are unsure, tell us your background in the Contact form and we will suggest a path.",
      q_hi: "मैं बिल्कुल नया हूँ। कहाँ से शुरू करूँ?",
      a_hi: "YouTube के फ्री शुरुआती ट्यूटोरियल से शुरू करें और इसी पेज पर करियर रोडमैप में क्रम देखें। हर कमांड ब्राउज़र लैब में चलाएँ, फिर IT क्विज़ से खुद को परखें। संदेह हो तो संपर्क फ़ॉर्म में अपना बैकग्राउंड लिखें, हम रास्ता सुझाएँगे।"
    },

    /* ---------- Admission & policies ---------- */
    {
      cat: "Admission",
      top: true,
      q_en: "How do I enrol or ask about a batch?",
      a_en: "Use the Contact form on this page, tap the WhatsApp button, call +91 94102 19232, or email nehraclasses@gmail.com with the course you are interested in and your preferred timing.",
      q_hi: "नामांकन कैसे करें या बैच के बारे में कैसे पूछें?",
      a_hi: "संपर्क फ़ॉर्म भरें, WhatsApp बटन दबाएँ, +91 94102 19232 पर कॉल करें, या nehraclasses@gmail.com पर कोर्स और पसंदीदा समय लिखकर भेजें।"
    },
    {
      cat: "Admission",
      top: true,
      q_en: "What is the refund policy for app courses?",
      a_en: "A refund can be requested in writing at nehraclasses@gmail.com within 2 days of purchase or enrolment, for the unused portion of a course. Registration or enrolment fees and any portion of the course already accessed or used are non-refundable. Please read the full Refund Policy on this page.",
      q_hi: "ऐप कोर्स की रिफंड पॉलिसी क्या है?",
      a_hi: "खरीद या नामांकन के 2 दिन के भीतर, कोर्स के इस्तेमाल न हुए हिस्से के लिए nehraclasses@gmail.com पर लिखित अनुरोध करें। रजिस्ट्रेशन या नामांकन शुल्क और देखा या इस्तेमाल किया गया हिस्सा वापस नहीं होता। पूरी रिफंड पॉलिसी इसी पेज पर पढ़ें।"
    },
    {
      cat: "Admission",
      q_en: "Do you provide corporate or college training?",
      a_en: "Yes. Custom modules are available for IT operations teams, such as Linux administration, Ansible automation, containers and cloud security. Choose 'Request a corporate batch' in the Contact section or email nehraclasses@gmail.com.",
      q_hi: "क्या कॉर्पोरेट या कॉलेज ट्रेनिंग होती है?",
      a_hi: "हाँ। IT ऑपरेशंस टीमों के लिए Linux एडमिनिस्ट्रेशन, Ansible ऑटोमेशन, कंटेनर और क्लाउड सुरक्षा जैसे मॉड्यूल बनाए जाते हैं। 'कॉर्पोरेट बैच' का अनुरोध भेजें या nehraclasses@gmail.com पर लिखें।"
    },

    /* ---------- NehraXterm ---------- */
    {
      cat: "NehraXterm",
      q_en: "What is NehraXterm?",
      a_en: "NehraXterm is an SSH and server-management tool built by Nehra Classes. Installers for Windows, Linux and macOS are listed on the NehraXterm page, together with the current version number and checksums.",
      q_hi: "NehraXterm क्या है?",
      a_hi: "NehraXterm, Nehra Classes का बनाया SSH और सर्वर मैनेजमेंट टूल है। Windows, Linux और macOS के इंस्टॉलर, मौजूदा वर्ज़न और चेकसम NehraXterm पेज पर हैं।"
    },
    {
      cat: "NehraXterm",
      q_en: "What does NehraXterm Pro add to NehraXterm?",
      a_en: "Pro has everything of NehraXterm and adds: commands, updates and logs of many servers at once, an inventory as an Excel file, users and SSH keys of all servers, websites, SSL certificates and database backups, alerts by email, Telegram, Slack and Discord, managers for processes, firewall, disk and cron jobs, uptime and a 30-day history, PDF reports with your logo, and an AI helper with your own Gemini key or Ollama. Both can be installed next to each other.",
      q_hi: "NehraXterm Pro में NehraXterm से ज़्यादा क्या है?",
      a_hi: "Pro में NehraXterm का सब कुछ है, और साथ में: कई सर्वर पर एक साथ कमांड, अपडेट और लॉग, सर्वर की सूची Excel में, सभी सर्वर के यूज़र और SSH key, वेबसाइट, SSL सर्टिफ़िकेट और डेटाबेस बैकअप, Email, Telegram, Slack और Discord अलर्ट, process, firewall, disk और cron मैनेजर, uptime और 30 दिन की हिस्ट्री, आपके लोगो वाली PDF रिपोर्ट, और अपनी Gemini key या Ollama से AI helper। दोनों ऐप एक ही कंप्यूटर पर साथ-साथ चल सकते हैं।"
    },
    {
      cat: "NehraXterm",
      q_en: "What does NehraXterm Pro cost, and is there a trial?",
      a_en: "₹2,699 in India or US$29 elsewhere, per person, per computer, per year. You can try everything free for 7 days with your email address. You can move the licence to another computer; it then stops on the old one. NehraXterm itself stays free.",
      q_hi: "NehraXterm Pro की कीमत क्या है और क्या ट्रायल मिलता है?",
      a_hi: "भारत में ₹2,699 और बाकी देशों में US$29, प्रति व्यक्ति, प्रति कंप्यूटर, प्रति साल। अपने ईमेल से 7 दिन तक सब कुछ मुफ़्त आज़मा सकते हैं। लाइसेंस दूसरे कंप्यूटर पर ले जा सकते हैं; तब पुराने पर बंद हो जाता है। NehraXterm मुफ़्त ही रहेगा।"
    },
    {
      cat: "NehraXterm",
      q_en: "Which NehraXterm installer should I choose?",
      a_en: "On Windows, the .exe setup is recommended for most users (it supports the auto-updater), while the .msi is meant for IT admins and managed deployments. On Linux, pick the .deb for Debian/Ubuntu or the .rpm for Fedora/AlmaLinux. The page highlights the one that matches your system.",
      q_hi: "मुझे NehraXterm का कौन-सा इंस्टॉलर चुनना चाहिए?",
      a_hi: "Windows पर ज़्यादातर लोगों के लिए .exe सही है (ऑटो-अपडेट के साथ); .msi IT एडमिन के लिए है। Linux पर Debian/Ubuntu के लिए .deb और Fedora/AlmaLinux के लिए .rpm चुनें। आपके सिस्टम से मेल खाता इंस्टॉलर हाइलाइट रहता है।"
    },
    {
      cat: "NehraXterm",
      q_en: "How do I verify my NehraXterm installer?",
      a_en: "Compare the SHA-256 checksum shown on the Download card (or in the GitHub Release SHA256SUMS file) with your downloaded .exe, .msi, .deb, .rpm, .dmg, or .app.zip file. On Linux use sha256sum <file>; on Windows use certutil -hashfile <file> SHA256.",
      q_hi: "NehraXterm इंस्टॉलर को वेरिफ़ाई कैसे करें?",
      a_hi: "डाउनलोड कार्ड (या GitHub Release की SHA256SUMS फ़ाइल) का SHA-256 अपनी फ़ाइल से मिलाएँ। Linux पर sha256sum <file> और Windows पर certutil -hashfile <file> SHA256 चलाएँ।"
    },
    {
      cat: "NehraXterm",
      q_en: "Where do I get older or newer NehraXterm releases?",
      a_en: "All released versions are published on the NehraXterm GitHub Releases page. The website only advertises a version once its installers and checksums are published.",
      q_hi: "NehraXterm के पुराने या नए वर्ज़न कहाँ मिलेंगे?",
      a_hi: "सभी वर्ज़न NehraXterm के GitHub Releases पेज पर हैं। वेबसाइट किसी वर्ज़न को तभी दिखाती है जब उसके इंस्टॉलर और चेकसम प्रकाशित हो जाते हैं।"
    },

    /* ---------- Lab & Tools ---------- */
    {
      cat: "Lab",
      q_en: "Why does the browser Linux Lab (v86) take a few seconds to start?",
      a_en: "The lightweight Linux ISO and WebAssembly runtime load only when you open the Lab, which keeps the main page fast. The first boot can take a little longer on slow connections.",
      q_hi: "ब्राउज़र Linux लैब (v86) शुरू होने में कुछ सेकंड क्यों लेती है?",
      a_hi: "Linux ISO और WebAssembly तभी लोड होते हैं जब आप लैब खोलते हैं, ताकि पेज तेज़ रहे। धीमे इंटरनेट पर पहली बार थोड़ा ज़्यादा समय लग सकता है।"
    },
    {
      cat: "Lab",
      q_en: "Is it safe to practise destructive commands in the Lab?",
      a_en: "Yes. The Lab runs inside your browser tab as an emulated machine, so commands such as rm, mkfs or chmod never touch your real computer. Reload the page to get a fresh environment.",
      q_hi: "क्या लैब में खतरनाक कमांड चलाना सुरक्षित है?",
      a_hi: "हाँ। लैब आपके ब्राउज़र टैब के अंदर एक वर्चुअल मशीन है, इसलिए rm, mkfs या chmod आपके असली कंप्यूटर को नहीं छूते। नया माहौल पाने के लिए पेज रीलोड करें।"
    },
    {
      cat: "Lab",
      q_en: "What other free tools are available on this page?",
      a_en: "The Lab Tools section includes a subnet calculator, a Linux permission (chmod) calculator, a cron expression helper, config validators, the Course Wizard and a searchable command cheat-sheet.",
      q_hi: "और कौन-से फ्री टूल मिलते हैं?",
      a_hi: "लैब टूल्स में सबनेट कैलकुलेटर, chmod कैलकुलेटर, cron जनरेटर, YAML/Dockerfile वैलिडेटर, Course Wizard और कमांड चीट-शीट हैं।"
    },

    /* ---------- Quiz ---------- */
    {
      cat: "Quiz",
      q_en: "How does the IT Quiz work?",
      a_en: "Pick a topic, enter your name and press Start. You get 10 multiple-choice questions and 60 seconds in total. Unanswered questions count as wrong when the timer ends, and you can review every mistake with the explanation. Keys 1-4 select the options.",
      q_hi: "IT क्विज़ कैसे काम करता है?",
      a_hi: "विषय चुनें, नाम लिखें और Start दबाएँ। 60 सेकंड में 10 सवाल मिलते हैं। समय खत्म होने पर छूटे सवाल गलत माने जाते हैं, और अंत में हर गलती का कारण देख सकते हैं। 1-4 कुंजियों से उत्तर चुनें।"
    },
    {
      cat: "Quiz",
      q_en: "Which topics does the quiz include?",
      a_en: "Linux Admin, Networking, Docker/Git/Kubernetes/Ansible, Cloud & AWS, Security & Hardening, Bash & Python Scripting, Databases & SQL, Web Servers & HTTP, and Servers & Hardware, or a mixed set of everything.",
      q_hi: "क्विज़ में कौन-से विषय हैं?",
      a_hi: "Linux Admin, Networking, Docker/Git/Kubernetes/Ansible, Cloud & AWS, Security, Bash & Python, Databases & SQL, Web Servers & HTTP, और Servers & Hardware, या सबका मिश्रण।"
    },
    {
      cat: "Quiz",
      q_en: "Will I get the same questions again and again?",
      a_en: "No. The quiz remembers which questions you have already seen and serves unseen ones first. It repeats a question only after the selected topic's pool is used up, starting with the one you saw longest ago. Answer positions are shuffled every time.",
      q_hi: "क्या वही सवाल बार-बार आएँगे?",
      a_hi: "नहीं। क्विज़ याद रखता है कि आप कौन-से सवाल देख चुके हैं और पहले नए सवाल देता है। विषय के सारे सवाल पूरे होने पर ही दोहराता है।"
    },
    {
      cat: "Quiz",
      q_en: "Is my quiz data sent to a server?",
      a_en: "No. Your name, personal best and the list of seen questions are stored only in your own browser (local storage). Clear your browser's site data to reset them.",
      q_hi: "क्या मेरा क्विज़ डेटा सर्वर पर जाता है?",
      a_hi: "नहीं। आपका नाम, सर्वश्रेष्ठ स्कोर और देखे गए सवाल सिर्फ़ आपके ब्राउज़र में रहते हैं। साइट डेटा साफ़ करने से ये मिट जाते हैं।"
    },
    {
      cat: "Quiz",
      q_en: "How can I share my score?",
      a_en: "After the quiz, download the 1:1 score card image, use Share Score Card on a phone, send it as text on WhatsApp, or copy the score to the clipboard.",
      q_hi: "अपना स्कोर कैसे शेयर करें?",
      a_hi: "क्विज़ के बाद स्कोर कार्ड की इमेज डाउनलोड करें, फ़ोन पर Share Score Card दबाएँ, WhatsApp पर भेजें या स्कोर कॉपी करें।"
    },

    /* ---------- AI ---------- */
    {
      cat: "AI",
      q_en: "Does the Nehra Classes AI assistant support syllabus doubts?",
      a_en: "Yes, it helps explain Linux, Networking, Cloud and DevOps concepts. If you are rate-limited, please wait a minute and retry.",
      q_hi: "क्या AI असिस्टेंट सिलेबस के सवालों में मदद करता है?",
      a_hi: "हाँ, यह Linux, Networking, Cloud और DevOps समझाता है। लिमिट का संदेश आए तो एक मिनट रुककर फिर कोशिश करें।"
    },
    {
      cat: "AI",
      q_en: "Do I need my own API key to use the AI assistant?",
      a_en: "No, the assistant works through the site's server-side configuration. If you choose to enter a personal API key, it is kept in page memory only, is never written to local storage, and disappears when you reload the page.",
      q_hi: "क्या AI के लिए अपनी API key चाहिए?",
      a_hi: "नहीं, असिस्टेंट साइट की सर्वर सेटिंग से चलता है। अपनी key डालें तो वह सिर्फ़ पेज की मेमोरी में रहती है और रीलोड करने पर मिट जाती है।"
    },
    {
      cat: "AI",
      q_en: "Can I trust every answer from the AI assistant?",
      a_en: "Treat it as a study helper. Always test commands in the Lab or a test server first, and cross-check important details with the official documentation or your instructor.",
      q_hi: "क्या AI के हर जवाब पर भरोसा कर सकते हैं?",
      a_hi: "इसे पढ़ाई का सहायक मानें। कमांड पहले लैब या टेस्ट सर्वर पर चलाएँ, और ज़रूरी जानकारी आधिकारिक दस्तावेज़ या अपने इंस्ट्रक्टर से मिलाएँ।"
    },

    /* ---------- Career ---------- */
    {
      cat: "Career",
      q_en: "Which job roles do these courses prepare me for?",
      a_en: "The core stack prepares you for Linux Admin, Cloud Engineer, DevOps Engineer, SRE and System Architect roles.",
      q_hi: "ये कोर्स किन जॉब रोल के लिए तैयार करते हैं?",
      a_hi: "Linux Admin, Cloud Engineer, DevOps Engineer, SRE और System Architect।"
    },
    {
      cat: "Career",
      q_en: "Do you offer mock interviews?",
      a_en: "Yes. 1-on-1 scenario-based mock interviews are available for Linux Admin, DevOps, SRE and System Architect roles, with actionable feedback. Use the 'Book Mock Interview' button or the Contact form.",
      q_hi: "क्या मॉक इंटरव्यू होते हैं?",
      a_hi: "हाँ। Linux Admin, DevOps, SRE और System Architect के लिए 1-on-1 मॉक इंटरव्यू होते हैं, फ़ीडबैक के साथ। मॉक इंटरव्यू बटन या संपर्क फ़ॉर्म इस्तेमाल करें।"
    },
    {
      cat: "Career",
      q_en: "How can I appear on the Nehra Classes Podcast?",
      a_en: "Use the buttons in the Podcast & Mock Interviews section, or select the podcast topic in the Contact form and add a short note about your background.",
      q_hi: "Nehra Classes पॉडकास्ट में कैसे आएँ?",
      a_hi: "पॉडकास्ट और मॉक इंटरव्यू सेक्शन का बटन दबाएँ, या संपर्क फ़ॉर्म में पॉडकास्ट विषय चुनकर अपना परिचय लिखें।"
    },
    {
      cat: "Career",
      q_en: "Is there a community where I can ask technical questions?",
      a_en: "Yes. Telegram and WhatsApp communities are available for technical help, and the WhatsApp channel is linked on this page. Remote support is also available on request.",
      q_hi: "क्या टेक्निकल सवाल पूछने के लिए कम्युनिटी है?",
      a_hi: "हाँ। Telegram और WhatsApp कम्युनिटी में टेक्निकल मदद मिलती है। अनुरोध पर रिमोट सपोर्ट भी उपलब्ध है।"
    },

    /* ---------- Support ---------- */
    {
      cat: "Support",
      q_en: "How can I reach Vikas Sir for batches, workshops, or career help?",
      a_en: "Use the WhatsApp button on the page, call +91 94102 19232, or email nehraclasses@gmail.com for class timings, corporate/college workshops and interview preparation.",
      q_hi: "बैच, वर्कशॉप या करियर मदद के लिए विकास सर से कैसे संपर्क करें?",
      a_hi: "WhatsApp बटन दबाएँ, +91 94102 19232 पर कॉल करें, या nehraclasses@gmail.com पर लिखें।"
    },
    {
      cat: "Support",
      q_en: "I found a mistake or a bug on the website. What should I do?",
      a_en: "Please email nehraclasses@gmail.com with the section name, what you expected, what happened, and your browser/device. A screenshot helps a lot.",
      q_hi: "वेबसाइट में गलती मिले तो क्या करें?",
      a_hi: "nehraclasses@gmail.com पर सेक्शन का नाम, क्या होना चाहिए था, क्या हुआ, और अपना ब्राउज़र/डिवाइस लिखें। स्क्रीनशॉट से बहुत मदद मिलती है।"
    },
    {
      cat: "Support",
      q_en: "Can I copy or reuse the website content?",
      a_en: "The website and its materials are proprietary to Nehra Classes. Please contact us for written permission before copying, redistributing or reusing them.",
      q_hi: "क्या वेबसाइट का कंटेंट कॉपी कर सकते हैं?",
      a_hi: "वेबसाइट और इसकी सामग्री Nehra Classes की है। कॉपी, शेयर या दोबारा इस्तेमाल करने से पहले लिखित अनुमति लें।"
    }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function init() {
    const wrap = document.getElementById("nc-faq-hub");
    if (!wrap) return;
    const search = wrap.querySelector("#nc-faq-search");
    const list = wrap.querySelector("#nc-faq-list");
    const langBtn = wrap.querySelector("#nc-faq-lang"); // optional: the page may not include a language toggle
    if (!list) return;
    const more = wrap.querySelector("#nc-faq-more");
    let all = false;
    let cat = "All";
    let lang = document.documentElement.lang === "hi" ? "hi" : "en";

    const CAT_HI = { Courses: "कोर्स", Admission: "एडमिशन", Lab: "लैब", Quiz: "क्विज़", Career: "करियर", Support: "सहायता" };
    const catName = c => (lang === "hi" && CAT_HI[c]) || c;

    // Closed: only the questions with top: true. Open: all of them, with search and categories.
    function show(open) {
      all = open;
      wrap.classList.toggle("short", !open);
      if (more) { more.setAttribute("aria-expanded", open); more.textContent = (lang === "hi" ? (open ? "कम सवाल दिखाएँ" : `सभी ${FAQS.length} सवाल देखें`) : (open ? "Show fewer questions" : `See all ${FAQS.length} questions`)); }
      render();
    }

    function render() {
      const q = ((search && search.value) || "").trim().toLowerCase();
      const filtered = FAQS.filter(f => {
        if (!all) return f.top;
        const matchCat = cat === "All" || f.cat === cat;
        const text = `${f.q_en} ${f.q_hi || ""} ${f.a_en} ${f.a_hi || ""} ${f.cat}`.toLowerCase();
        return matchCat && (!q || text.includes(q));
      });
      list.innerHTML = filtered.length
        ? filtered.map(f => `
          <details class="nc-faq-item${f.top ? " top" : ""}">
            <summary><span class="nc-faq-badge">${esc(catName(f.cat))}</span> ${esc(lang === "hi" && f.q_hi ? f.q_hi : f.q_en)}</summary>
            <p>${esc(lang === "hi" && f.a_hi ? f.a_hi : f.a_en)}</p>
          </details>`).join("")
        : `<p class="nc-muted">${lang === "hi" ? "कोई सवाल नहीं मिला। दूसरा शब्द आज़माएँ।" : "No matching FAQs found."}</p>`;
    }

    wrap.querySelectorAll("[data-faq-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        cat = btn.dataset.faqCat;
        wrap.querySelectorAll("[data-faq-cat]").forEach(b => b.classList.toggle("active", b === btn));
        render();
      });
    });
    if (search) search.addEventListener("input", render);
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        lang = lang === "en" ? "hi" : "en";
        langBtn.textContent = lang === "en" ? "Hindi" : "English";
        render();
      });
    }
    if (more) more.addEventListener("click", () => {
      const open = !all;
      show(open);
      if (!open) document.getElementById("faq").scrollIntoView();
    });
    // Links to #faq (menu, footer, terminal) show the whole list.
    const byHash = () => { if (location.hash === "#faq") show(true); };
    document.querySelectorAll('a[href="#faq"]').forEach(a => a.addEventListener("click", () => show(true)));
    document.addEventListener("nc-open-faq", () => show(true));
    window.addEventListener("hashchange", byHash);
    show(location.hash === "#faq");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
