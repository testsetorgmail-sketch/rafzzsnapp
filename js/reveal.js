/* RafzSnap — animasi muncul saat scroll (CSS ikut di dalam file ini) */
(() => {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return;

  const st = document.createElement("style");
  st.textContent = `
  .rz-rv{opacity:0;transform:translateY(34px) scale(.95);
    transition:opacity .6s ease,transform .75s cubic-bezier(.34,1.56,.64,1);
    transition-delay:var(--d,0s);will-change:opacity,transform}
  .rz-rv.rz-in{opacity:1;transform:none}`;
  document.head.appendChild(st);

  const SEL = [
    ".hero > *", ".sec > h2", ".sec > .sec-head", ".sec > .lead",
    ".fcard", ".frow", ".cmp", ".steps", ".step", ".empty", ".faq", ".foot"
  ].join(",");

  const seen = new Map();
  const items = [...document.querySelectorAll(SEL)];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("rz-in");
      io.unobserve(el);
      // bersihkan setelah selesai agar hover/transisi lain normal
      const done = () => { el.classList.remove("rz-rv", "rz-in"); el.style.removeProperty("--d"); };
      el.addEventListener("transitionend", (e) => { if (e.propertyName === "transform") done(); }, { once: true });
      setTimeout(done, 1600);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  items.forEach((el) => {
    const p = el.parentElement;
    const n = seen.get(p) || 0;
    seen.set(p, n + 1);
    el.style.setProperty("--d", Math.min(n * 0.09, 0.45) + "s");
    el.classList.add("rz-rv");
    io.observe(el);
  });
})();
