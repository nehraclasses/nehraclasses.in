/* Nehra Classes IT Learning Mini-Games (Zero-Backend) */
(() => {
  const CMDS = [
    { task: "Show IP addresses & interfaces", ans: "ip a", opts: ["ip a", "df -h", "ls -l", "ps aux"] },
    { task: "List all files including hidden ones", ans: "ls -la", opts: ["ls -la", "cd ..", "pwd", "cat /etc/hosts"] },
    { task: "Make script executable by owner/group/others", ans: "chmod 755 run.sh", opts: ["chmod 755 run.sh", "chmod 600 run.sh", "chown root run.sh", "rm -f run.sh"] },
    { task: "Check human-readable disk space", ans: "df -h", opts: ["df -h", "free -h", "top", "uname -r"] },
    { task: "Stream live Docker container logs", ans: "docker logs -f app", opts: ["docker logs -f app", "docker ps", "docker stop app", "docker images"] }
  ];

  function shuffle(a) { return [...a].sort(() => Math.random() - 0.5); }

  function init() {
    const box = document.getElementById("nc-it-games");
    if (!box) return;
    const stage = box.querySelector("#nc-game-stage");
    let score = 0, streak = 0, timer = null, timeLeft = 60;

    function nextRound() {
      const item = CMDS[Math.floor(Math.random() * CMDS.length)];
      stage.innerHTML = `
        <div class="nc-q-meta">Time: <b id="nc-g-time">${timeLeft}s</b> &bull; Score: <b>${score}</b> &bull; Streak: <b>${streak}</b></div>
        <p class="nc-q-text">Task: ${item.task}</p>
        <div class="nc-q-opts">${shuffle(item.opts).map(o => `<button type="button" class="nc-q-opt">${o}</button>`).join("")}</div>`;
      stage.querySelectorAll(".nc-q-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          if (btn.textContent === item.ans) { score += 10; streak++; }
          else { streak = 0; }
          nextRound();
        });
      });
    }

    function startBlitz() {
      clearInterval(timer);
      score = 0; streak = 0; timeLeft = 60;
      nextRound();
      timer = setInterval(() => {
        timeLeft--;
        const t = box.querySelector("#nc-g-time");
        if (t) t.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) {
          clearInterval(timer);
          const best = Math.max(Number(localStorage.getItem("nc_blitz_best") || 0), score);
          localStorage.setItem("nc_blitz_best", String(best));
          stage.innerHTML = `<h4>Time's Up! Score: ${score} (Best: ${best})</h4><button type="button" class="nc-btn nc-btn-primary" id="nc-g-restart">Play Again</button>`;
          stage.querySelector("#nc-g-restart").addEventListener("click", startBlitz);
        }
      }, 1000);
    }

    box.querySelector("#nc-g-start").addEventListener("click", startBlitz);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
