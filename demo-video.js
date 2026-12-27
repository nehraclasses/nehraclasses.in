// Plays the demo videos of NehraXterm and NehraXterm Pro in a pop-up (links with data-demo, made by tools/video.mjs).
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a[data-demo]");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return; // then the link opens YouTube
  e.preventDefault();
  var hi = document.documentElement.lang === "hi", d = document.createElement("dialog"), f = document.createElement("iframe"), bar = document.createElement("div"), yt = document.createElement("a"), x = document.createElement("button");
  d.className = "demo-dlg"; d.setAttribute("aria-label", a.dataset.title);
  f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.demo + "?autoplay=1&rel=0"; f.title = a.dataset.title;
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
  yt.href = a.href; yt.target = "_blank"; yt.rel = "noopener"; yt.textContent = hi ? "YouTube पर देखें" : "Watch on YouTube";
  x.type = "button"; x.className = "btn sm"; x.textContent = hi ? "बंद करें" : "Close";
  bar.className = "demo-bar"; bar.append(yt, x); d.append(f, bar); document.body.append(d);
  x.addEventListener("click", function () { d.close(); });
  d.addEventListener("click", function (c) { if (c.target === d) d.close(); });
  d.addEventListener("close", function () { d.remove(); a.focus(); }); // removing the player also stops the sound
  d.showModal(); x.focus();
});
