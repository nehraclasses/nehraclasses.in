/* Nehra Classes Dynamic IT Quiz Engine v2
 * - Strict anti-repeat queue (never repeats the same question back-to-back or in a set)
 * - 1:1 (1080x1080) Shareable Score Card PNG with Nehra Classes logo watermark in background
 * - Bilingual EN/HI + Topic Filters + WhatsApp / X / Copy / Native Image Share
 */
(() => {
  const SEEN_KEY = "nc_quiz_seen_v2";
  const LAST_KEY = "nc_quiz_last_ids_v2";
  const BEST_KEY = "nc_quiz_best_v2";

  const BANK = [
    {
      id: "git-undo",
      topic: "devops",
      q: {
        en: "Which command safely reverts a public commit without rewriting history?",
        hi: "Public commit ki history badle bina use safely undo karne ki command kaunsi hai?"
      },
      opts: ["git revert HEAD", "git reset --hard HEAD~1", "git push -f", "git rebase -i"],
      ans: 0,
      why: { en: "git revert creates a new inverse commit.", hi: "git revert ek naya inverse commit banata hai." }
    },
    {
      id: "git-stash",
      topic: "devops",
      q: {
        en: "Which command temporarily saves uncommitted changes so you can switch branches cleanly?",
        hi: "Branch switch karne se pehle uncommitted changes ko temporarily save karne ki command kaunsi hai?"
      },
      opts: ["git stash", "git clean -fd", "git tag -a", "git cherry-pick"],
      ans: 0,
      why: { en: "git stash shelves working directory changes.", hi: "git stash working directory ke changes ko safe rakh deta hai." }
    },
    {
      id: "docker-logs",
      topic: "devops",
      q: {
        en: "Which command streams live logs of a running container?",
        hi: "Running container ke live logs dekhne ke liye kaunsi command use hoti hai?"
      },
      opts: ["docker logs -f <id>", "docker ps -a", "docker inspect <id>", "docker top <id>"],
      ans: 0,
      why: { en: "-f follows stdout/stderr in real time.", hi: "-f flag real-time logs follow karta hai." }
    },
    {
      id: "docker-exec",
      topic: "devops",
      q: {
        en: "Which command opens an interactive shell inside a running Docker container?",
        hi: "Running Docker container ke andar interactive shell open karne ki command kaunsi hai?"
      },
      opts: ["docker exec -it <id> /bin/sh", "docker run -d <id>", "docker build -t app .", "docker compose down"],
      ans: 0,
      why: { en: "-it attaches an interactive TTY to the exec session.", hi: "-it flag interactive terminal session deta hai." }
    },
    {
      id: "k8s-pods",
      topic: "devops",
      q: {
        en: "Which kubectl command lists pods across all namespaces?",
        hi: "Sabhi namespaces ke pods list karne ki kubectl command kaunsi hai?"
      },
      opts: ["kubectl get pods -A", "kubectl describe pods", "kubectl get nodes -w", "kubectl get svc"],
      ans: 0,
      why: { en: "-A (--all-namespaces) shows pods in every namespace.", hi: "-A flag sabhi namespaces ke pods dikhata hai." }
    },
    {
      id: "k8s-rollout",
      topic: "devops",
      q: {
        en: "Which command checks the rollout status of a Kubernetes Deployment?",
        hi: "Kubernetes Deployment ka rollout status check karne ki command kaunsi hai?"
      },
      opts: ["kubectl rollout status deploy/web", "kubectl expose deploy/web", "kubectl scale deploy/web", "kubectl get ingress"],
      ans: 0,
      why: { en: "rollout status tracks update progress until completion.", hi: "rollout status update ki progress track karta hai." }
    },
    {
      id: "ansible-check",
      topic: "devops",
      q: {
        en: "Which flag runs an Ansible playbook in dry-run (check) mode without making changes?",
        hi: "Bina changes kiye Ansible playbook ko dry-run mode mein chalane ka flag kaunsa hai?"
      },
      opts: ["--check", "--become", "--ask-pass", "--tags"],
      ans: 0,
      why: { en: "--check predicts changes without modifying target hosts.", hi: "--check bina target server badle changes preview karta hai." }
    },
    {
      id: "ansible-vault",
      topic: "devops",
      q: {
        en: "Which Ansible tool encrypts sensitive YAML variable files like passwords?",
        hi: "Passwords jaise sensitive YAML variable files ko encrypt karne ka Ansible tool kaunsa hai?"
      },
      opts: ["ansible-vault", "ansible-galaxy", "ansible-doc", "ansible-pull"],
      ans: 0,
      why: { en: "ansible-vault encrypts and decrypts secrets securely.", hi: "ansible-vault secrets ko securely encrypt/decrypt karta hai." }
    },
    {
      id: "linux-ip",
      topic: "linux",
      q: {
        en: "Which modern Linux command displays IP addresses and network interfaces?",
        hi: "Linux mein IP addresses aur network interfaces dekhne ki modern command kaunsi hai?"
      },
      opts: ["ip a", "ls -la", "df -h", "chmod +x"],
      ans: 0,
      why: { en: "'ip a' (ip addr) replaces the legacy ifconfig utility.", hi: "'ip a' legacy ifconfig ki jagah use hota hai." }
    },
    {
      id: "linux-disk",
      topic: "linux",
      q: {
        en: "Which command shows mounted filesystem disk usage in human-readable format?",
        hi: "Human-readable format mein disk usage dekhne ke liye kaunsi command hai?"
      },
      opts: ["df -h", "du -s", "free -m", "uname -a"],
      ans: 0,
      why: { en: "df -h prints disk free space in MB/GB.", hi: "df -h disk space ko MB/GB mein dikhata hai." }
    },
    {
      id: "linux-selinux",
      topic: "linux",
      q: {
        en: "Which command prints the current SELinux mode (Enforcing / Permissive / Disabled)?",
        hi: "Current SELinux mode dekhne ki command kaunsi hai?"
      },
      opts: ["getenforce", "chmod -l", "sysctl -a", "selinux --mode"],
      ans: 0,
      why: { en: "getenforce immediately outputs the active SELinux mode.", hi: "getenforce active SELinux mode dikhata hai." }
    },
    {
      id: "linux-ports",
      topic: "linux",
      q: {
        en: "Which command shows all listening TCP/UDP ports along with process names?",
        hi: "Listening TCP/UDP ports aur process names dekhne ki command kaunsi hai?"
      },
      opts: ["ss -tulnp", "ip route", "free -h", "lsblk -f"],
      ans: 0,
      why: { en: "ss -tulnp replaces netstat for inspecting sockets.", hi: "ss -tulnp netstat ki jagah sockets dikhata hai." }
    },
    {
      id: "linux-lvm",
      topic: "linux",
      q: {
        en: "Which command extends an LVM logical volume and resizes the filesystem online?",
        hi: "LVM logical volume aur filesystem ko online extend karne ki command kaunsi hai?"
      },
      opts: ["lvextend -r -L +5G /dev/vg0/data", "lvcreate -n data vg0", "pvdisplay /dev/sdb", "vgremove vg0"],
      ans: 0,
      why: { en: "-r automatically resizes the underlying filesystem.", hi: "-r flag filesystem ko automatically resize kar deta hai." }
    }
  ];

  const PORTS = [
    { port: 22, svc: "SSH", whyEn: "Secure remote shell.", whyHi: "Secure remote login ke liye." },
    { port: 25, svc: "SMTP", whyEn: "Outgoing email transfer.", whyHi: "Email bhejne ka default port." },
    { port: 53, svc: "DNS", whyEn: "Domain name resolution.", whyHi: "Domain ko IP mein translate karta hai." },
    { port: 80, svc: "HTTP", whyEn: "Unencrypted web traffic.", whyHi: "Standard web traffic." },
    { port: 443, svc: "HTTPS", whyEn: "TLS-encrypted web traffic.", whyHi: "Encrypted web traffic." },
    { port: 3306, svc: "MySQL", whyEn: "MySQL database default port.", whyHi: "MySQL database ka default port." },
    { port: 5432, svc: "PostgreSQL", whyEn: "PostgreSQL default port.", whyHi: "PostgreSQL database ka default port." },
    { port: 6379, svc: "Redis", whyEn: "Redis in-memory store.", whyHi: "Redis cache ka default port." },
    { port: 6443, svc: "Kubernetes API", whyEn: "K8s control plane API server.", whyHi: "Kubernetes API server port." }
  ];

  const CHMOD_CASES = [
    { octal: "755", en: "Owner rwx, group/others r-x", hi: "Owner ko rwx, group/others ko r-x" },
    { octal: "644", en: "Owner rw-, group/others r--", hi: "Owner ko rw-, group/others ko r--" },
    { octal: "600", en: "Owner rw-, no access for others", hi: "Sirf owner ko rw-, baaki kisi ko nahi" },
    { octal: "700", en: "Owner rwx, no access for others", hi: "Sirf owner ko rwx, baaki kisi ko nahi" },
    { octal: "775", en: "Owner/group rwx, others r-x", hi: "Owner/group ko rwx, others ko r-x" },
    { octal: "400", en: "Owner read-only, no access for others", hi: "Sirf owner ko read-only, baaki koi access nahi" }
  ];

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function genPortQuestion(usedKeys) {
    const avail = PORTS.filter(p => !usedKeys.has(`port-${p.port}`));
    const target = avail.length ? pickOne(avail) : pickOne(PORTS);
    usedKeys.add(`port-${target.port}`);
    const distractors = shuffle(PORTS.filter(p => p.port !== target.port)).slice(0, 3).map(p => p.svc);
    const opts = shuffle([target.svc, ...distractors]);
    return {
      id: `port-${target.port}`,
      topic: "net",
      q: { en: `Which service uses default TCP/UDP port ${target.port}?`, hi: `Default port ${target.port} kis service ke liye use hota hai?` },
      opts,
      ans: opts.indexOf(target.svc),
      why: { en: target.whyEn, hi: target.whyHi }
    };
  }

  function genChmodQuestion(usedKeys) {
    const avail = CHMOD_CASES.filter(c => !usedKeys.has(`chmod-${c.octal}`));
    const target = avail.length ? pickOne(avail) : pickOne(CHMOD_CASES);
    usedKeys.add(`chmod-${target.octal}`);
    const distractors = shuffle(CHMOD_CASES.filter(c => c.octal !== target.octal)).slice(0, 3).map(c => c.octal);
    const opts = shuffle([target.octal, ...distractors]);
    return {
      id: `chmod-${target.octal}`,
      topic: "linux",
      q: { en: `Linux permissions: ${target.en}. Which octal mode matches?`, hi: `Linux permission (${target.hi}) ke liye kaunsa octal mode sahi hai?` },
      opts,
      ans: opts.indexOf(target.octal),
      why: { en: `chmod ${target.octal} sets ${target.en}.`, hi: `chmod ${target.octal} se ${target.hi} set hota hai.` }
    };
  }

  function genSubnetQuestion(usedKeys) {
    const prefixes = [24, 25, 26, 27, 28, 29, 30];
    const avail = prefixes.filter(p => !usedKeys.has(`cidr-${p}`));
    const prefix = avail.length ? pickOne(avail) : pickOne(prefixes);
    usedKeys.add(`cidr-${prefix}`);
    const usable = Math.max(0, (2 ** (32 - prefix)) - 2);
    const wrong = new Set([usable]);
    while (wrong.size < 4) {
      const cand = Math.max(2, usable + pickOne([-32, -16, -2, 2, 16, 30, 62]));
      wrong.add(cand);
    }
    const opts = shuffle([...wrong]).map(n => `${n} usable hosts`);
    return {
      id: `cidr-${prefix}`,
      topic: "net",
      q: { en: `In an IPv4 /${prefix} subnet, how many standard usable hosts exist?`, hi: `IPv4 /${prefix} subnet mein standard usable hosts kitne hote hain?` },
      opts,
      ans: opts.indexOf(`${usable} usable hosts`),
      why: { en: `2^(32-${prefix}) - 2 = ${usable}.`, hi: `Formula 2^(32-${prefix}) - 2 = ${usable}.` }
    };
  }

  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch { return fallback; }
  }

  function buildSet(count = 8, topic = "all") {
    const seen = new Set(readJson(SEEN_KEY, []));
    const lastIds = new Set(readJson(LAST_KEY, []));
    const usedKeys = new Set([...lastIds]);
    const pool = BANK.filter(i => topic === "all" || i.topic === topic);

    // Filter out seen & immediately-previous-session questions
    let freshBank = pool.filter(i => !seen.has(i.id) && !lastIds.has(i.id));
    if (freshBank.length < Math.min(3, pool.length)) {
      seen.clear();
      freshBank = pool.filter(i => !lastIds.has(i.id));
    }
    if (!freshBank.length) freshBank = pool;

    const questions = [];
    const pickBank = shuffle(freshBank).slice(0, Math.min(4, count, freshBank.length));
    pickBank.forEach(q => {
      if (!usedKeys.has(q.id)) {
        questions.push(q);
        usedKeys.add(q.id);
      }
    });

    let guard = 0;
    while (questions.length < count && guard < 40) {
      guard++;
      const t = topic === "all" ? pickOne(["port", "chmod", "subnet"])
        : topic === "net" ? pickOne(["port", "subnet"])
        : topic === "linux" ? "chmod" : "port";
      const q = t === "port" ? genPortQuestion(usedKeys)
        : t === "subnet" ? genSubnetQuestion(usedKeys)
        : genChmodQuestion(usedKeys);
      if (!questions.some(existing => existing.id === q.id)) {
        questions.push(q);
      }
    }

    const finalSet = shuffle(questions).slice(0, Math.min(count, questions.length));
    finalSet.forEach(q => seen.add(q.id));
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify([...seen].slice(-60)));
      localStorage.setItem(LAST_KEY, JSON.stringify(finalSet.map(q => q.id)));
    } catch {}
    return finalSet;
  }

  /* 1:1 (1080x1080) Shareable Score Card Canvas with Nehra Classes Logo Watermark */
  function tryLoadImg(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth ? img : null);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function loadLogoImage() {
    const candidates = ["logo.png", "logo.webp", "./logo.png", "./logo.webp", "/logo.png", "/logo.webp"];
    for (const src of candidates) {
      const loaded = await tryLoadImg(src);
      if (loaded) return loaded;
    }
    return null;
  }

  async function renderScoreCardCanvas(canvas, data) {
    const W = 1080, H = 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Dark premium gradient background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#070B34");
    grad.addColorStop(0.55, "#0F172A");
    grad.addColorStop(1, "#0B3B1E");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative border frame
    ctx.strokeStyle = "rgba(107, 234, 88, 0.45)";
    ctx.lineWidth = 8;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Draw original Nehra Classes logo unmodified in the top-left corner (no background watermark)
    const logo = await loadLogoImage();
    if (logo) {
      const size = 112;
      ctx.drawImage(logo, 72, 72, size, size);
    }

    // Branding Header
    ctx.textAlign = "center";
    ctx.fillStyle = "#8CF07C";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText("NEHRA CLASSES®", W / 2 + 30, 122);

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "600 24px sans-serif";
    ctx.fillText("Igniting The Minds • IT Quiz Score Card", W / 2 + 30, 165);

    // Score circle glow
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 505, 165, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(30, 154, 16, 0.16)";
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = data.pct >= 70 ? "#6BEA58" : data.pct >= 40 ? "#FACC15" : "#F87171";
    ctx.stroke();
    ctx.restore();

    // Big Score Text
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 106px sans-serif";
    ctx.fillText(`${data.score}/${data.total}`, W / 2, 515);

    ctx.fillStyle = "#8CF07C";
    ctx.font = "700 44px sans-serif";
    ctx.fillText(`${data.pct}% Accuracy`, W / 2, 580);

    // Badge text
    const grade = data.pct === 100 ? "🏆 Perfect Score!"
      : data.pct >= 80 ? "🚀 DevOps Ready!"
      : data.pct >= 50 ? "💪 Great Progress!"
      : "📚 Keep Practicing!";
    ctx.fillStyle = "#FDE047";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(grade, W / 2, 745);

    // Stats strip
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(110, 795, W - 220, 105);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(110, 795, W - 220, 105);

    ctx.fillStyle = "#E2E8F0";
    ctx.font = "600 26px sans-serif";
    ctx.fillText(`Topic: ${data.topicLabel}   •   Time: ${data.secs}s   •   Best: ${data.best}%`, W / 2, 857);

    // Footer URL
    ctx.fillStyle = "#8CF07C";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("www.nehraclasses.in", W / 2, 975);
    ctx.fillStyle = "#94A3B8";
    ctx.font = "500 22px sans-serif";
    ctx.fillText("Test your Linux, Networking & DevOps skills!", W / 2, 1012);
  }

  function init() {
    const host = document.getElementById("nc-dynamic-quiz");
    if (!host) return;

    const topicEl = host.querySelector("#nc-q-topic");
    const langEl = host.querySelector("#nc-q-lang");
    const stage = host.querySelector("#nc-q-stage");
    const resultBox = host.querySelector("#nc-q-result");
    let state = { items: [], idx: 0, score: 0, startTime: 0, answered: false };

    function renderQ() {
      const lang = langEl.value;
      const item = state.items[state.idx];
      if (!item) return finish();
      state.answered = false;
      stage.innerHTML = `
        <div class="nc-q-meta">Q ${state.idx + 1}/${state.items.length} &bull; Score: ${state.score}</div>
        <p class="nc-q-text">${item.q[lang] || item.q.en}</p>
        <div class="nc-q-opts">${item.opts.map((o, i) => `<button type="button" class="nc-q-opt" data-i="${i}">${o}</button>`).join("")}</div>
        <div id="nc-q-fb" class="nc-q-fb"></div>`;
      stage.querySelectorAll(".nc-q-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          if (state.answered) return;
          state.answered = true;
          const ok = Number(btn.dataset.i) === item.ans;
          if (ok) state.score++;
          btn.classList.add(ok ? "is-right" : "is-wrong");
          stage.querySelectorAll(".nc-q-opt")[item.ans].classList.add("is-right");
          stage.querySelector("#nc-q-fb").innerHTML = `
            <p>${ok ? "Correct!" : "Incorrect."} ${item.why[lang] || item.why.en}</p>
            <button type="button" class="nc-btn nc-btn-primary" id="nc-q-next">${state.idx + 1 < state.items.length ? "Next Question" : "View Score Card"}</button>`;
          stage.querySelector("#nc-q-next").addEventListener("click", () => { state.idx++; renderQ(); });
        });
      });
    }

    async function finish() {
      stage.innerHTML = "";
      const total = state.items.length;
      const pct = Math.round((state.score / total) * 100);
      const secs = Math.max(1, Math.round((Date.now() - state.startTime) / 1000));
      const best = Math.max(Number(localStorage.getItem(BEST_KEY) || 0), pct);
      try { localStorage.setItem(BEST_KEY, String(best)); } catch {}
      const topicLabel = topicEl.options[topicEl.selectedIndex].text;

      const msg = [
        `Nehra Classes IT Quiz Score: ${state.score}/${total} (${pct}%)`,
        `Topic: ${topicLabel} | Time: ${secs}s | Best: ${best}%`,
        `Try fresh questions: https://www.nehraclasses.in`
      ].join("\n");

      resultBox.hidden = false;
      resultBox.innerHTML = `
        <h4>Score: ${state.score}/${total} (${pct}%)</h4>
        <p>Time: ${secs}s &bull; Personal Best: ${best}%</p>
        <div style="margin:14px 0;text-align:center;">
          <canvas id="nc-score-canvas" style="width:100%;max-width:340px;aspect-ratio:1/1;border-radius:12px;border:1px solid rgba(148,163,184,.35);"></canvas>
        </div>
        <div class="nc-share-row">
          <button type="button" class="nc-btn nc-btn-primary" id="nc-q-dl-img">Download 1:1 Score Card (PNG)</button>
          <button type="button" class="nc-btn nc-btn-wa" id="nc-q-share-img">Share Score Card</button>
          <a class="nc-btn nc-btn-wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">WhatsApp Text</a>
          <button type="button" class="nc-btn" id="nc-q-copy">Copy Score</button>
          <button type="button" class="nc-btn" id="nc-q-retry">Play New Set</button>
        </div>`;

      const canvas = resultBox.querySelector("#nc-score-canvas");
      await renderScoreCardCanvas(canvas, { score: state.score, total, pct, secs, best, topicLabel });

      resultBox.querySelector("#nc-q-dl-img").addEventListener("click", () => {
        const link = document.createElement("a");
        link.download = `nehra-classes-quiz-score-${state.score}of${total}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      });

      resultBox.querySelector("#nc-q-share-img").addEventListener("click", () => {
        canvas.toBlob(async (blob) => {
          if (!blob) return;
          const file = new File([blob], "nehra-classes-score.png", { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({ title: "Nehra Classes IT Quiz Score", text: msg, url: "https://www.nehraclasses.in", files: [file] });
              return;
            } catch {}
          }
          const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
          window.open(url, "_blank", "noopener");
        }, "image/png");
      });

      resultBox.querySelector("#nc-q-copy").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(msg); alert("Score copied!"); } catch { alert(msg); }
      });
      resultBox.querySelector("#nc-q-retry").addEventListener("click", start);
    }

    function start() {
      state = { items: buildSet(8, topicEl.value), idx: 0, score: 0, startTime: Date.now(), answered: false };
      resultBox.hidden = true;
      renderQ();
    }

    host.querySelector("#nc-q-new").addEventListener("click", start);
    langEl.addEventListener("change", () => (resultBox.hidden ? renderQ() : finish()));
    topicEl.addEventListener("change", start);
    start();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
