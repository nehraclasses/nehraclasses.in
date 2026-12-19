/* Floating Back-to-Top Button */
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("nc-back-to-top");
    if (!btn) return;
    const toggle = () => btn.classList.toggle("show", window.scrollY > 300);
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });
})();
