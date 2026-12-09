/* RafzSnap — animasi scroll: fade in & fade out bertumpuk, halus, dua arah
 * (CSS ikut di dalam file ini, tidak perlu mengubah style.css)
 */
(() => {
  "use strict";
  if (window.__rzReveal) return;
  window.__rzReveal = true;

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return;

  const st = document.createElement("style");
  st.textContent = `
  .rz-rv{
    opacity:0;
    transform:translate3d(0,var(--y,36px),0) scale(.965);
    transition:opacity .85s cubic-bezier(.22,.61,.36,1),transform 1s cubic-bezier(.22,.61,.36,1);
    transition-delay:0s;
    will-change:opacity,transform;
  }
  .rz-rv.rz-in{
    opacity:1;
    transform:translate3d(0,0,0) scale(1);
    transition-delay:var(--d,0s);
  }`;
  document.head.appendChild(st);

  const SEL = [
    ".hero > *", ".sec > h2", ".sec > .sec-head", ".sec > .lead",
    ".fcard", ".frow", ".cmp", ".steps", ".step", ".empty", ".faq", ".foot"
  ].join(",");

  const items = [...document.querySelectorAll(SEL)];
  const count = new Map();

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const el = en.target;
      if (en.isIntersecting) {
        el.classList.add("rz-in");
      } else {
        // keluar lewat atas -> naik sedikit, keluar lewat bawah -> turun sedikit
        const r = en.boundingClientRect;
        const above = r.top + r.height / 2 < innerHeight / 2;
        el.style.setProperty("--y", above ? "-28px" : "36px");
        el.classList.remove("rz-in");
      }
    });
  }, { threshold: 0.1, rootMargin: "-4% 0px -6% 0px" });

  items.forEach((el) => {
    // jeda bertingkat antar saudara supaya muncul bertumpuk
    const p = el.parentElement;
    const n = count.get(p) || 0;
    count.set(p, n + 1);
    el.style.setProperty("--d", Math.min(n * 0.12, 0.6) + "s");
    el.classList.add("rz-rv");
    io.observe(el);
  });
})();
