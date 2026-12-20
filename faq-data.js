/* Nehra Classes Extended FAQ Hub
 * Each entry: { cat, q_en, a_en }  (optional q_hi / a_hi are used only if a language toggle exists on the page)
 * To add a FAQ, append an object to FAQS and (if it is a new category) add a data-faq-cat button in index.html.
 */
(() => {
  const FAQS = [
    /* ---------- Courses ---------- */
    {
      cat: "Courses",
      q_en: "Which topics and courses does Nehra Classes cover?",
      a_en: "The core stack is Computer Networking, Enterprise Linux, Ansible Automation, Linux Servers, AWS Solution Architect Associate, Podman, Docker, Kubernetes, and Git & GitHub. Use the Course Wizard and the Career Roadmap on this page to choose a path that fits your goal."
    },
    {
      cat: "Courses",
      q_en: "Are the classes in Hindi or English?",
      a_en: "Vikas Nehra teaches in Hindi, English and other regional languages, so you can learn in the language you are most comfortable with."
    },
    {
      cat: "Courses",
      q_en: "How do I access the full courses?",
      a_en: "Many foundation tutorials are free on the YouTube channel. For complete playlists, lab walkthroughs and Q&A sessions, join the affordable channel membership, or enrol directly using the course links on the learning portal."
    },
    {
      cat: "Courses",
      q_en: "When are the free live classes?",
      a_en: "Free live sessions run on YouTube every Monday, Wednesday and Friday at 9:30 PM IST."
    },
    {
      cat: "Courses",
      q_en: "Do you offer personal 1-on-1 batches?",
      a_en: "Yes. Personal batches give you individual attention, flexible timing and a plan built around your goal, at nominal fees. Send a message through the Contact form or WhatsApp to discuss your requirement."
    },
    {
      cat: "Courses",
      q_en: "Are recorded classes and study material available?",
      a_en: "Yes. Channel membership gives you access to recorded tutorials and study material at a nominal fee, on YouTube and in the Nehra Classes app."
    },
    {
      cat: "Courses",
      q_en: "Which syllabus PDFs are available to download?",
      a_en: "You can download 8 structured syllabus PDFs: AWS, Ansible, Computer Networking, Docker, Git/GitHub, Kubernetes, Linux Admin, and Servers."
    },
    {
      cat: "Courses",
      q_en: "I am a complete beginner. Where should I start?",
      a_en: "Start with the free foundation tutorials on YouTube and open the Career Roadmap section on this page to see a step-by-step order. Practise every command in the browser Linux Lab, then check yourself with the IT Quiz. If you are unsure, tell us your background in the Contact form and we will suggest a path."
    },

    /* ---------- Admission & policies ---------- */
    {
      cat: "Admission",
      q_en: "How do I enrol or ask about a batch?",
      a_en: "Use the Contact form on this page, tap the WhatsApp button, call +91 94102 19232, or email nehraclasses@gmail.com with the course you are interested in and your preferred timing."
    },
    {
      cat: "Admission",
      q_en: "What is the refund policy for app courses?",
      a_en: "A refund can be requested in writing at nehraclasses@gmail.com within 2 days of purchase or enrolment, for the unused portion of a course. Registration or enrolment fees and any portion of the course already accessed or used are non-refundable. Please read the full Refund Policy on this page."
    },
    {
      cat: "Admission",
      q_en: "Do you provide corporate or college training?",
      a_en: "Yes. Custom modules are available for IT operations teams, such as Linux administration, Ansible automation, containers and cloud security. Choose 'Request a corporate batch' in the Contact section or email nehraclasses@gmail.com."
    },

    /* ---------- NehraXterm ---------- */
    {
      cat: "NehraXterm",
      q_en: "What is NehraXterm?",
      a_en: "NehraXterm is an SSH and server-management tool built by Nehra Classes. Installers for Windows, Linux and macOS are listed in the Download section, together with the current version number and checksums."
    },
    {
      cat: "NehraXterm",
      q_en: "Which NehraXterm installer should I choose?",
      a_en: "On Windows, the .exe setup is recommended for most users (it supports the auto-updater), while the .msi is meant for IT admins and managed deployments. On Linux, pick the .deb for Debian/Ubuntu or the .rpm for Fedora/RHEL. The Download page highlights the one that matches your system."
    },
    {
      cat: "NehraXterm",
      q_en: "How do I verify my NehraXterm installer?",
      a_en: "Compare the SHA-256 checksum shown on the Download card (or in the GitHub Release SHA256SUMS file) with your downloaded .exe, .msi, .deb, .rpm, .dmg, or .app.zip file. On Linux use sha256sum <file>; on Windows use certutil -hashfile <file> SHA256."
    },
    {
      cat: "NehraXterm",
      q_en: "Where do I get older or newer NehraXterm releases?",
      a_en: "All released versions are published on the NehraXterm GitHub Releases page. The website only advertises a version once its installers and checksums are published."
    },

    /* ---------- Lab & Tools ---------- */
    {
      cat: "Lab",
      q_en: "Why does the browser Linux Lab (v86) take a few seconds to start?",
      a_en: "The lightweight Linux ISO and WebAssembly runtime load only when you open the Lab, which keeps the main page fast. The first boot can take a little longer on slow connections."
    },
    {
      cat: "Lab",
      q_en: "Is it safe to practise destructive commands in the Lab?",
      a_en: "Yes. The Lab runs inside your browser tab as an emulated machine, so commands such as rm, mkfs or chmod never touch your real computer. Reload the page to get a fresh environment."
    },
    {
      cat: "Lab",
      q_en: "What other free tools are available on this page?",
      a_en: "The Lab Tools section includes a subnet calculator, a Linux permission (chmod) calculator, a cron expression helper, config validators, the Course Wizard and a searchable command cheat-sheet."
    },

    /* ---------- Quiz ---------- */
    {
      cat: "Quiz",
      q_en: "How does the IT Quiz work?",
      a_en: "Pick a topic, enter your name and press Start. You get 10 multiple-choice questions and 60 seconds in total. Unanswered questions count as wrong when the timer ends, and you can review every mistake with the explanation. Keys 1-4 select the options."
    },
    {
      cat: "Quiz",
      q_en: "Which topics does the quiz include?",
      a_en: "Linux Admin, Networking, Docker/Git/Kubernetes/Ansible, Cloud & AWS, Security & Hardening, Bash & Python Scripting, Databases & SQL, Web Servers & HTTP, and Servers & Hardware, or a mixed set of everything."
    },
    {
      cat: "Quiz",
      q_en: "Will I get the same questions again and again?",
      a_en: "No. The quiz remembers which questions you have already seen and serves unseen ones first. It repeats a question only after the selected topic's pool is used up, starting with the one you saw longest ago. Answer positions are shuffled every time."
    },
    {
      cat: "Quiz",
      q_en: "Is my quiz data sent to a server?",
      a_en: "No. Your name, personal best and the list of seen questions are stored only in your own browser (local storage). Clear your browser's site data to reset them."
    },
    {
      cat: "Quiz",
      q_en: "How can I share my score?",
      a_en: "After the quiz, download the 1:1 score card image, use Share Score Card on a phone, send it as text on WhatsApp, or copy the score to the clipboard."
    },

    /* ---------- AI ---------- */
    {
      cat: "AI",
      q_en: "Does the Nehra Classes AI assistant support syllabus doubts?",
      a_en: "Yes, it helps explain Linux, Networking, Cloud and DevOps concepts. If you are rate-limited, please wait a minute and retry."
    },
    {
      cat: "AI",
      q_en: "Do I need my own API key to use the AI assistant?",
      a_en: "No, the assistant works through the site's server-side configuration. If you choose to enter a personal API key, it is kept in page memory only, is never written to local storage, and disappears when you reload the page."
    },
    {
      cat: "AI",
      q_en: "Can I trust every answer from the AI assistant?",
      a_en: "Treat it as a study helper. Always test commands in the Lab or a test server first, and cross-check important details with the official documentation or your instructor."
    },

    /* ---------- Career ---------- */
    {
      cat: "Career",
      q_en: "Which job roles do these courses prepare me for?",
      a_en: "The core stack prepares you for Linux Admin, Cloud Engineer, DevOps Engineer, SRE and System Architect roles."
    },
    {
      cat: "Career",
      q_en: "Do you offer mock interviews?",
      a_en: "Yes. 1-on-1 scenario-based mock interviews are available for Linux Admin, DevOps, SRE and System Architect roles, with actionable feedback. Use the 'Book Mock Interview' button or the Contact form."
    },
    {
      cat: "Career",
      q_en: "How can I appear on the Nehra Classes Podcast?",
      a_en: "Use the buttons in the Podcast & Mock Interviews section, or select the podcast topic in the Contact form and add a short note about your background."
    },
    {
      cat: "Career",
      q_en: "Is there a community where I can ask technical questions?",
      a_en: "Yes. Telegram and WhatsApp communities are available for technical help, and the WhatsApp channel is linked on this page. Remote support is also available on request."
    },

    /* ---------- Support ---------- */
    {
      cat: "Support",
      q_en: "How can I reach Vikas Sir for batches, workshops, or career help?",
      a_en: "Use the WhatsApp button on the page, call +91 94102 19232, or email nehraclasses@gmail.com for class timings, corporate/college workshops and interview preparation."
    },
    {
      cat: "Support",
      q_en: "I found a mistake or a bug on the website. What should I do?",
      a_en: "Please email nehraclasses@gmail.com with the section name, what you expected, what happened, and your browser/device. A screenshot helps a lot."
    },
    {
      cat: "Support",
      q_en: "Can I copy or reuse the website content?",
      a_en: "The website and its materials are proprietary to Nehra Classes. Please contact us for written permission before copying, redistributing or reusing them."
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
    let cat = "All";
    let lang = "en";

    function render() {
      const q = ((search && search.value) || "").trim().toLowerCase();
      const filtered = FAQS.filter(f => {
        const matchCat = cat === "All" || f.cat === cat;
        const text = `${f.q_en} ${f.q_hi || ""} ${f.a_en} ${f.a_hi || ""} ${f.cat}`.toLowerCase();
        return matchCat && (!q || text.includes(q));
      });
      list.innerHTML = filtered.length
        ? filtered.map(f => `
          <details class="nc-faq-item">
            <summary><span class="nc-faq-badge">${esc(f.cat)}</span> ${esc(lang === "hi" && f.q_hi ? f.q_hi : f.q_en)}</summary>
            <p>${esc(lang === "hi" && f.a_hi ? f.a_hi : f.a_en)}</p>
          </details>`).join("")
        : `<p class="nc-muted">No matching FAQs found.</p>`;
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
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
