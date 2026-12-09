// Latar belakang bintang / partikel melayang
(() => {
  const c = document.getElementById("stars");
  if (!c) return;
  const ctx = c.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = ["210,230,255", "120,180,255", "56,200,255", "47,123,255"];
  let w, h, dpr, stars = [], raf;

  function make() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.3,
      vy: -(Math.random() * 0.25 + 0.05),
      vx: (Math.random() - 0.5) * 0.08,
      a: Math.random() * 0.6 + 0.2,
      tw: Math.random() * 0.02 + 0.004,
      ph: Math.random() * 6.28,
      col: COLORS[(Math.random() * COLORS.length) | 0],
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.round((w * h) / 9000));
    stars = Array.from({ length: n }, make);
    if (still) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.ph += s.tw;
      const alpha = s.a * (0.6 + 0.4 * Math.sin(s.ph));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.2832);
      ctx.fillStyle = `rgba(${s.col},${alpha})`;
      ctx.shadowColor = `rgba(${s.col},.8)`;
      ctx.shadowBlur = s.r * 4;
      ctx.fill();
      if (!still) {
        s.x += s.vx; s.y += s.vy;
        if (s.y < -5) { s.y = h + 5; s.x = Math.random() * w; }
        if (s.x < -5) s.x = w + 5;
        if (s.x > w + 5) s.x = -5;
      }
    }
  }

  function loop() { draw(); raf = requestAnimationFrame(loop); }

  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (still) return;
    document.hidden ? cancelAnimationFrame(raf) : loop();
  });
  resize();
  if (!still) loop();
})();
