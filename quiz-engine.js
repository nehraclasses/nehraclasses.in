/* Nehra Classes Dynamic IT Quiz Engine v3
 * - 10 questions in 60 seconds (live countdown, auto-submit when time is up)
 * - Large question bank in quiz-bank.js (9 topics) + generated port / chmod / subnet questions
 * - Smart anti-repeat: unseen questions are always served first; oldest-seen only when a topic runs out
 * - Options are shuffled every time (correct answer position is random)
 * - 1:1 (1080x1080) shareable score card PNG with player name + WhatsApp / native share / copy
 */
(() => {
  const SEEN_KEY = "nc_quiz_seen_v3";
  const BEST_KEY = "nc_quiz_best_v3";
  const NAME_KEY = "nc_quiz_name_v3";
  const QUIZ_LEN = 10;
  const QUIZ_SECS = 60;

  const BANK = Array.isArray(window.NC_QUIZ_BANK) ? window.NC_QUIZ_BANK : [];
  const PORTS = window.NC_QUIZ_PORTS || [];
  const CHMOD = window.NC_QUIZ_CHMOD || [];
  const CIDRS = [24, 25, 26, 27, 28, 29, 30];

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch (e) { return fallback; }
  }
  function writeStore(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function readStore(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ---------- question pool ---------- */
  function fromRow(r) {
    return {
      id: r[0], topic: r[1],
      make() {
        const opts = shuffle(r.slice(3, 7));
        return { id: r[0], topic: r[1], q: r[2], opts, ans: opts.indexOf(r[3]), why: r[7] };
      }
    };
  }
  function portItem(p) {
    return {
      id: `port-${p.port}`, topic: "net",
      make() {
        const wrong = shuffle(PORTS.filter(x => x.port !== p.port)).slice(0, 3).map(x => x.svc);
        const opts = shuffle([p.svc, ...wrong]);
        return { id: `port-${p.port}`, topic: "net", q: `Which service uses default port ${p.port}?`, opts, ans: opts.indexOf(p.svc), why: p.why };
      }
    };
  }
  function chmodItem(c) {
    return {
      id: `chmod-${c.octal}`, topic: "linux",
      make() {
        const wrong = shuffle(CHMOD.filter(x => x.octal !== c.octal)).slice(0, 3).map(x => x.octal);
        const opts = shuffle([c.octal, ...wrong]);
        return { id: `chmod-${c.octal}`, topic: "linux", q: `Linux permissions: "${c.d}". Which octal mode matches?`, opts, ans: opts.indexOf(c.octal), why: `chmod ${c.octal} sets: ${c.d}.` };
      }
    };
  }
  function cidrItem(prefix) {
    return {
      id: `cidr-${prefix}`, topic: "net",
      make() {
        const usable = (2 ** (32 - prefix)) - 2;
        const set = new Set([usable]);
        const cands = shuffle([usable * 2 + 2, Math.max(2, (usable + 2) / 2 - 2), usable + 2, usable + 4, usable * 2, Math.max(2, usable - 2), usable + 30, usable + 62]);
        for (const n of cands) { if (set.size >= 4) break; if (n > 0) set.add(n); }
        const opts = shuffle([...set]).map(n => `${n} usable hosts`);
        return { id: `cidr-${prefix}`, topic: "net", q: `In an IPv4 /${prefix} subnet, how many usable host addresses are there?`, opts, ans: opts.indexOf(`${usable} usable hosts`), why: `2^(32-${prefix}) - 2 = ${usable}.` };
      }
    };
  }

  const ALL_ITEMS = [
    ...BANK.map(fromRow),
    ...PORTS.map(portItem),
    ...CHMOD.map(chmodItem),
    ...CIDRS.map(cidrItem)
  ];

  /* Pick `count` items spread evenly over topics (round-robin) */
  function balancedPick(items, count) {
    const groups = {};
    shuffle(items).forEach(it => { (groups[it.topic] = groups[it.topic] || []).push(it); });
    const keys = shuffle(Object.keys(groups));
    const out = [];
    while (out.length < count && keys.some(k => groups[k].length)) {
      for (const k of keys) {
        if (out.length >= count) break;
        if (groups[k].length) out.push(groups[k].pop());
      }
    }
    return out;
  }

  function buildSet(count, topic) {
    const pool = ALL_ITEMS.filter(i => topic === "all" || i.topic === topic);
    if (!pool.length) return [];
    let seen = readJson(SEEN_KEY, []);
    if (!Array.isArray(seen)) seen = [];
    const seenIdx = new Map(seen.map((id, i) => [id, i]));
    const unseen = pool.filter(i => !seenIdx.has(i.id));
    let picked;
    if (unseen.length >= count) {
      picked = balancedPick(unseen, count);
    } else {
      // topic nearly exhausted: take all unseen + the longest-ago seen ones
      const older = pool.filter(i => seenIdx.has(i.id)).sort((a, b) => seenIdx.get(a.id) - seenIdx.get(b.id));
      picked = [...unseen, ...older.slice(0, Math.min(count - unseen.length, older.length))];
    }
    const ids = new Set(picked.map(p => p.id));
    seen = seen.filter(id => !ids.has(id)).concat(picked.map(p => p.id)).slice(-600);
    writeStore(SEEN_KEY, JSON.stringify(seen));
    return shuffle(picked).map(p => p.make());
  }

  /* ---------- 1:1 score card ---------- */
  function tryLoadImg(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth ? img : null);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }
  async function loadLogoImage() {
    for (const src of ["logo.png", "logo.webp", "/logo.png", "/logo.webp"]) {
      const loaded = await tryLoadImg(src);
      if (loaded) return loaded;
    }
    return null;
  }
  async function loadFirst(list) {
    for (const src of list) { const im = await tryLoadImg(src); if (im) return im; }
    return null;
  }
  async function renderScoreCardCanvas(canvas, d) {
    const W = 1080, H = 1080;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#070B34"); grad.addColorStop(0.55, "#0F172A"); grad.addColorStop(1, "#0B3B1E");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(107, 234, 88, 0.45)"; ctx.lineWidth = 8;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    const logo = await loadLogoImage();
    if (logo) ctx.drawImage(logo, 72, 72, 112, 112);

    // Founder photo (top-right, circular, cropped from the top so the face stays visible)
    const photo = await loadFirst(["vikas-nehra.webp", "vikas-nehra.png", "/vikas-nehra.webp", "/vikas-nehra.png"]);
    if (photo) {
      const r = 56, cx = W - 72 - r, cy = 72 + r;
      const side = Math.min(photo.naturalWidth, photo.naturalHeight);
      const sx = (photo.naturalWidth - side) / 2;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.closePath(); ctx.clip();
      ctx.drawImage(photo, sx, 0, side, side, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.lineWidth = 5; ctx.strokeStyle = "#6BEA58"; ctx.stroke();
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#8CF07C"; ctx.font = "bold 38px sans-serif";
    ctx.fillText("NEHRA CLASSES®", W / 2 + 30, 122);
    ctx.fillStyle = "#CBD5E1"; ctx.font = "600 24px sans-serif";
    ctx.fillText("Igniting The Minds • IT Quiz Score Card", W / 2 + 30, 165);

    // player name
    let name = d.name || "Student";
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 40px sans-serif";
    while (ctx.measureText(name).width > W - 240 && name.length > 3) name = name.slice(0, -2);
    if (name !== (d.name || "Student")) name += "…";
    ctx.fillText(name, W / 2, 262);

    ctx.save();
    ctx.beginPath(); ctx.arc(W / 2, 505, 165, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(30, 154, 16, 0.16)"; ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = d.pct >= 70 ? "#6BEA58" : d.pct >= 40 ? "#FACC15" : "#F87171";
    ctx.stroke(); ctx.restore();

    ctx.fillStyle = "#FFFFFF"; ctx.font = "800 106px sans-serif";
    ctx.fillText(`${d.score}/${d.total}`, W / 2, 515);
    ctx.fillStyle = "#8CF07C"; ctx.font = "700 44px sans-serif";
    ctx.fillText(`${d.pct}% Accuracy`, W / 2, 580);

    const grade = d.pct === 100 ? "🏆 Perfect Score!" : d.pct >= 80 ? "🚀 DevOps Ready!" : d.pct >= 50 ? "💪 Great Progress!" : "📚 Keep Practicing!";
    ctx.fillStyle = "#FDE047"; ctx.font = "bold 38px sans-serif";
    ctx.fillText(grade, W / 2, 725);

    ctx.fillStyle = "rgba(15, 23, 42, 0.72)"; ctx.fillRect(110, 760, W - 220, 92);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)"; ctx.lineWidth = 2;
    ctx.strokeRect(110, 760, W - 220, 92);
    ctx.fillStyle = "#E2E8F0"; ctx.font = "600 26px sans-serif";
    ctx.fillText(`Topic: ${d.topicLabel}   •   Time: ${d.secs}s   •   Best: ${d.best}%`, W / 2, 815);

    // Signature + founder name
    const sig = await loadFirst(["signature.png", "signature.webp", "/signature.png", "/signature.webp"]);
    if (sig) {
      const h = 70, w = Math.min(340, sig.naturalWidth * (h / sig.naturalHeight));
      ctx.drawImage(sig, W / 2 - w / 2, 862, w, h);
    } else {
      ctx.fillStyle = "#FDE047";
      ctx.font = "italic 700 58px 'Segoe Script','Brush Script MT','Lucida Handwriting','Apple Chancery',cursive";
      ctx.fillText("Vikas Nehra", W / 2, 920);
    }
    ctx.strokeStyle = "rgba(253, 224, 71, 0.55)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 170, 938); ctx.lineTo(W / 2 + 170, 938); ctx.stroke();
    ctx.fillStyle = "#E2E8F0"; ctx.font = "600 23px sans-serif";
    ctx.fillText("Vikas Nehra  •  Founder & Lead Trainer", W / 2, 972);

    ctx.fillStyle = "#8CF07C"; ctx.font = "bold 28px sans-serif";
    ctx.fillText("www.nehraclasses.in", W / 2, 1008);
    ctx.fillStyle = "#94A3B8"; ctx.font = "500 20px sans-serif";
    ctx.fillText("Test your Linux, Networking & DevOps skills!", W / 2, 1034);
  }

  /* ---------- UI ---------- */
  function init() {
    const host = document.getElementById("nc-dynamic-quiz");
    if (!host) return;
    const topicEl = host.querySelector("#nc-q-topic");
    const stage = host.querySelector("#nc-q-stage");
    const resultBox = host.querySelector("#nc-q-result");
    const startBtn = host.querySelector("#nc-q-start-btn");
    const newBtn = host.querySelector("#nc-q-new");
    const nameEl = host.querySelector("#nc-q-name");
    const startBox = host.querySelector("#nc-q-start-box");
    if (!topicEl || !stage || !resultBox) return;

    if (!BANK.length) {
      // quiz-bank.js missing on the server (not uploaded / wrong path / blocked) - tell the owner clearly
      console.error("Nehra Quiz: quiz-bank.js did not load. Upload it next to index.html and clear the cache.");
      stage.innerHTML = `<p class="nc-bad"><b>Quiz question bank could not be loaded.</b> Please refresh the page (Ctrl+F5). If it still fails, contact nehraclasses@gmail.com.</p>`;
      return;
    }

    let state = null;          // running quiz
    let tick = null, advance = null;

    if (nameEl) nameEl.value = readStore(NAME_KEY) || "";

    function stopTimers() { clearInterval(tick); clearTimeout(advance); tick = advance = null; }
    function topicLabel() { return topicEl.options[topicEl.selectedIndex].text; }
    function poolSize() { return ALL_ITEMS.filter(i => topicEl.value === "all" || i.topic === topicEl.value).length; }

    function showIdle() {
      stopTimers(); state = null;
      topicEl.disabled = false;
      if (startBox) startBox.style.display = "flex";
      resultBox.hidden = true; resultBox.innerHTML = "";
      const best = readStore(BEST_KEY);
      stage.innerHTML = `
        <div class="nc-q-intro">
          <p><b>${QUIZ_LEN} questions &bull; ${QUIZ_SECS} seconds</b> &bull; Topic: <b>${esc(topicLabel())}</b> &bull; ${poolSize()} questions in this pool${best ? ` &bull; Your best: <b>${esc(best)}%</b>` : ""}</p>
          <p class="nc-q-hint">Pick a topic, enter your name and press <b>Start</b>. The timer starts immediately. Tip: press keys 1-4 to answer faster.</p>
        </div>`;
    }

    function start() {
      stopTimers();
      const items = buildSet(QUIZ_LEN, topicEl.value);
      if (!items.length) { stage.innerHTML = `<p>No questions available for this topic yet.</p>`; return; }
      const name = ((nameEl && nameEl.value) || "").trim().slice(0, 30);
      if (nameEl) writeStore(NAME_KEY, name);
      state = { items, idx: 0, score: 0, answers: [], name: name || "Student", startTime: Date.now(), deadline: Date.now() + QUIZ_SECS * 1000, locked: false };
      topicEl.disabled = true;
      if (startBox) startBox.style.display = "none";
      resultBox.hidden = true; resultBox.innerHTML = "";
      stage.innerHTML = `
        <div class="nc-q-bar" aria-hidden="true"><span class="nc-q-fill" id="nc-q-fill"></span></div>
        <div class="nc-q-top"><span class="nc-q-meta" id="nc-q-meta"></span><span class="nc-q-timer" id="nc-q-timer">${QUIZ_SECS}s</span></div>
        <div id="nc-q-body"></div>`;
      const timerEl = stage.querySelector("#nc-q-timer");
      const timerText = document.createTextNode(`${QUIZ_SECS}s`);
      timerEl.textContent = ""; timerEl.appendChild(timerText);
      const fill = stage.querySelector("#nc-q-fill");
      const update = () => {
        const left = Math.max(0, state.deadline - Date.now());
        timerText.nodeValue = `${Math.ceil(left / 1000)}s`;
        fill.style.width = `${(left / (QUIZ_SECS * 1000)) * 100}%`;
        timerEl.classList.toggle("is-low", left <= 10000);
        if (left <= 0) finish(true);
      };
      update();
      tick = setInterval(update, 200);
      renderQ();
    }

    function renderQ() {
      if (!state) return;
      const item = state.items[state.idx];
      if (!item) return finish(false);
      state.locked = false;
      stage.querySelector("#nc-q-meta").textContent = `Q ${state.idx + 1}/${state.items.length}  •  Score: ${state.score}`;
      stage.querySelector("#nc-q-body").innerHTML = `
        <p class="nc-q-text">${esc(item.q)}</p>
        <div class="nc-q-opts">${item.opts.map((o, i) => `<button type="button" class="nc-q-opt" data-i="${i}"><span class="nc-q-key">${i + 1}</span>${esc(o)}</button>`).join("")}</div>
        <div id="nc-q-fb" class="nc-q-fb" aria-live="polite"></div>`;
      stage.querySelectorAll(".nc-q-opt").forEach(btn => btn.addEventListener("click", () => answer(Number(btn.dataset.i))));
    }

    function answer(i) {
      if (!state || state.locked) return;
      const item = state.items[state.idx];
      state.locked = true;
      const ok = i === item.ans;
      if (ok) state.score++;
      state.answers.push({ item, chosen: i, ok });
      const btns = stage.querySelectorAll(".nc-q-opt");
      btns.forEach(b => (b.disabled = true));
      btns[i].classList.add(ok ? "is-right" : "is-wrong");
      btns[item.ans].classList.add("is-right");
      stage.querySelector("#nc-q-fb").innerHTML = ok ? `<span class="nc-ok">✓ Correct!</span>` : `<span class="nc-bad">✗ Answer: ${esc(item.opts[item.ans])}</span>`;
      advance = setTimeout(() => { state.idx++; renderQ(); }, ok ? 650 : 1100);
    }

    async function finish(timeUp) {
      if (!state) return;
      stopTimers();
      const st = state; state = null;
      topicEl.disabled = false;
      const total = st.items.length;
      const pct = Math.round((st.score / total) * 100);
      const secs = Math.min(QUIZ_SECS, Math.max(1, Math.round((Date.now() - st.startTime) / 1000)));
      const best = Math.max(Number(readStore(BEST_KEY) || 0), pct);
      writeStore(BEST_KEY, String(best));
      const label = topicLabel();
      const answered = st.answers.length;

      const missed = st.items.map((item, i) => ({ item, a: st.answers[i] })).filter(x => !x.a || !x.a.ok);
      const msg = [
        `${st.name} scored ${st.score}/${total} (${pct}%) in the Nehra Classes IT Quiz`,
        `Topic: ${label} | Time: ${secs}s | Best: ${best}%`,
        `Can you beat it? https://www.nehraclasses.in`
      ].join("\n");

      stage.innerHTML = "";
      if (startBox) startBox.style.display = "flex";
      resultBox.hidden = false;
      resultBox.innerHTML = `
        <h4>${timeUp ? "⏱ Time's up! " : ""}Score: ${st.score}/${total} (${pct}%)</h4>
        <p>${esc(st.name)} &bull; Answered: ${answered}/${total} &bull; Time: ${secs}s &bull; Personal Best: ${best}%</p>
        <div style="margin:14px 0;text-align:center;">
          <canvas id="nc-score-canvas" style="width:100%;max-width:340px;aspect-ratio:1/1;border-radius:12px;border:1px solid var(--line);"></canvas>
        </div>
        <div class="nc-share-row">
          <button type="button" class="nc-btn nc-btn-primary" id="nc-q-dl-img">Download Score Card (PNG)</button>
          <button type="button" class="nc-btn nc-btn-wa" id="nc-q-share-img">Share Score Card</button>
          <a class="nc-btn nc-btn-wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">WhatsApp Text</a>
          <button type="button" class="nc-btn" id="nc-q-copy">Copy Score</button>
          <button type="button" class="nc-btn nc-btn-primary" id="nc-q-retry">Play New Set</button>
        </div>
        ${missed.length ? `<details class="nc-q-review" open><summary>Review ${missed.length} missed question${missed.length > 1 ? "s" : ""}</summary>
          ${missed.map(m => `<div class="nc-q-rev-item"><p><b>${esc(m.item.q)}</b></p><p class="nc-ok">✓ ${esc(m.item.opts[m.item.ans])}</p>${m.a ? `<p class="nc-bad">✗ Your answer: ${esc(m.item.opts[m.a.chosen])}</p>` : `<p class="nc-bad">Not answered</p>`}<p class="nc-q-why">${esc(m.item.why)}</p></div>`).join("")}
        </details>` : `<p class="nc-ok"><b>Flawless! No mistakes to review.</b></p>`}`;

      const canvas = resultBox.querySelector("#nc-score-canvas");
      await renderScoreCardCanvas(canvas, { score: st.score, total, pct, secs, best, topicLabel: label, name: st.name });

      resultBox.querySelector("#nc-q-dl-img").addEventListener("click", () => {
        const link = document.createElement("a");
        link.download = `nehra-classes-quiz-score-${st.score}of${total}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      });
      resultBox.querySelector("#nc-q-share-img").addEventListener("click", () => {
        canvas.toBlob(async (blob) => {
          if (!blob) return;
          const file = new File([blob], "nehra-classes-score.png", { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try { await navigator.share({ title: "Nehra Classes IT Quiz Score", text: msg, url: "https://www.nehraclasses.in", files: [file] }); return; } catch (e) {}
          }
          window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
        }, "image/png");
      });
      resultBox.querySelector("#nc-q-copy").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(msg); alert("Score copied!"); } catch (e) { alert(msg); }
      });
      resultBox.querySelector("#nc-q-retry").addEventListener("click", start);
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    /* events */
    if (startBtn) startBtn.addEventListener("click", start);
    if (newBtn) newBtn.addEventListener("click", start);
    if (nameEl) nameEl.addEventListener("keydown", (e) => { if (e.key === "Enter") start(); });
    topicEl.addEventListener("change", showIdle);
    document.addEventListener("keydown", (e) => {
      if (!state || state.locked) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "")) return;
      if (e.key >= "1" && e.key <= "4") answer(Number(e.key) - 1);
    });

    showIdle();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
