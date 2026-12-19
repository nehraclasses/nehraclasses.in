/* Nehra Classes Extended Bilingual FAQ Hub */
(() => {
  const FAQS = [
    {
      cat: "Courses",
      q_en: "Which syllabus PDFs are available to download?",
      q_hi: "Kaunse syllabus PDFs download ke liye available hain?",
      a_en: "You can download 8 structured syllabus PDFs: AWS, Ansible, Computer Networking, Docker, Git/GitHub, Kubernetes, Linux Admin, and Servers.",
      a_hi: "8 syllabus PDFs available hain: AWS, Ansible, Computer Networking, Docker, Git/GitHub, Kubernetes, Linux Admin, aur Servers."
    },
    {
      cat: "NehraXterm",
      q_en: "How do I verify my NehraXterm installer?",
      q_hi: "NehraXterm installer ko verify kaise karein?",
      a_en: "Compare the SHA-256 checksum from the GitHub Release SHA256SUMS file with your downloaded .exe, .msi, .deb, .rpm, .dmg, or .app.zip file.",
      a_hi: "GitHub Release ke SHA256SUMS file se apne downloaded installer (.exe, .msi, .deb, .rpm, .dmg, ya .app.zip) ka SHA-256 hash match karein."
    },
    {
      cat: "Lab",
      q_en: "Why does the browser Linux Lab (v86) take a few seconds to start?",
      q_hi: "Browser Linux Lab (v86) start hone mein kuch seconds kyu lagte hain?",
      a_en: "The lightweight Linux ISO and WebAssembly runtime load lazily only when you open the Lab tab, keeping the main page fast.",
      a_hi: "Main page ko fast rakhne ke liye Linux ISO aur WebAssembly runtime sirf tab load hote hain jab aap Lab tab kholte hain."
    },
    {
      cat: "AI",
      q_en: "Does the Nehra Classes AI assistant support syllabus doubts?",
      q_hi: "Kya AI assistant syllabus doubts solve karta hai?",
      a_en: "Yes, it helps explain Linux, Networking, Cloud, and DevOps concepts. If rate-limited, please wait a minute and retry.",
      a_hi: "Haan, ye Linux, Networking, Cloud aur DevOps concepts samjhata hai. Rate limit hone par ek minute ruk kar retry karein."
    },
    {
      cat: "Support",
      q_en: "How can I reach Vikas Sir for batches, workshops, or career help?",
      q_hi: "Batches, workshops ya career support ke liye contact kaise karein?",
      a_en: "Use the WhatsApp inquiry button on the page or email nehraclasses@gmail.com for class timings, corporate/college workshops, and interview prep.",
      a_hi: "Page par diye gaye WhatsApp button ya nehraclasses@gmail.com par email karke batch timing, workshop aur interview prep ki jaankari lein."
    }
  ];

  function init() {
    const wrap = document.getElementById("nc-faq-hub");
    if (!wrap) return;
    const search = wrap.querySelector("#nc-faq-search");
    const list = wrap.querySelector("#nc-faq-list");
    const langBtn = wrap.querySelector("#nc-faq-lang");
    let cat = "All";
    let lang = "en";

    function render() {
      const q = (search.value || "").trim().toLowerCase();
      const filtered = FAQS.filter(f => {
        const matchCat = cat === "All" || f.cat === cat;
        const text = `${f.q_en} ${f.q_hi} ${f.a_en} ${f.a_hi} ${f.cat}`.toLowerCase();
        return matchCat && (!q || text.includes(q));
      });
      list.innerHTML = filtered.length
        ? filtered.map(f => `
          <details class="nc-faq-item">
            <summary><span class="nc-faq-badge">${f.cat}</span> ${lang === "hi" ? f.q_hi : f.q_en}</summary>
            <p>${lang === "hi" ? f.a_hi : f.a_en}</p>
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
    search.addEventListener("input", render);
    langBtn.addEventListener("click", () => {
      lang = lang === "en" ? "hi" : "en";
      langBtn.textContent = lang === "en" ? "Switch to हिन्दी" : "Switch to English";
      render();
    });
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
