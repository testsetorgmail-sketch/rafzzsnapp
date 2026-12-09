(() => {
  "use strict";

  const API = "https://api.nexadev.my.id/api/snaptik/?url=";
  const HIST_KEY = "rafzsnap_history";
  const HIST_MAX = 8;
  const $ = (id) => document.getElementById(id);

  const urlEl = $("url"), go = $("go"), msg = $("msg"), result = $("result");

  /* ---------- util ---------- */
  function toast(text) {
    const t = $("toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2400);
  }
  const showError = (t) => { msg.textContent = t; msg.style.display = "block"; };
  const clearError = () => { msg.style.display = "none"; };
  const isTikTok = (s) => /^https?:\/\/([a-z0-9-]+\.)?tiktok\.com\//i.test(s);

  /* ---------- storage (aman jika diblokir) ---------- */
  function loadHist() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch { return []; }
  }
  function saveHist(list) {
    try { localStorage.setItem(HIST_KEY, JSON.stringify(list)); } catch {}
  }

  /* ---------- request: langsung -> /api/proxy -> allorigins ---------- */
  async function getJson(u) {
    const r = await fetch(u);
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }
  async function fetchData(link) {
    const target = API + encodeURIComponent(link);
    const attempts = [
      () => getJson(target),
      () => getJson("/api/proxy?url=" + encodeURIComponent(link)),
      () => getJson("https://api.allorigins.win/raw?url=" + encodeURIComponent(target)),
    ];
    let lastErr;
    for (const run of attempts) {
      try {
        const d = await run();
        if (d && d.status && d.download_links && d.download_links.length) return d;
        lastErr = new Error("empty");
      } catch (e) { lastErr = e; }
    }
    throw lastErr;
  }

  /* ---------- download ---------- */
  async function saveFile(url, name, btn) {
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span><span class="spin"></span>Mengunduh...</span>';
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const b = await r.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast("Unduhan dimulai");
    } catch {
      window.open(url, "_blank", "noopener");
      toast("Dibuka di tab baru. Tahan videonya lalu simpan.");
    }
    btn.innerHTML = label;
    btn.disabled = false;
  }

  /* ---------- render hasil ---------- */
  function render(d) {
    const thumb = $("thumb");
    thumb.src = d.thumbnail || "";
    thumb.style.display = d.thumbnail ? "block" : "none";
    $("title").textContent = d.title || "Video TikTok";

    const box = $("dls");
    box.innerHTML = "";
    d.download_links.forEach((l, i) => {
      const audio = /mp3|audio/i.test(l.type);
      const hd = /hd/i.test(l.type);
      const desc = audio ? "Audio saja, cocok untuk backsound"
                 : hd ? "Kualitas tinggi, file lebih besar"
                 : "Ukuran ringan, cepat disimpan";

      const b = document.createElement("button");
      b.type = "button";
      b.className = "dl" + (audio ? " audio" : "");

      const left = document.createElement("span");
      const t = document.createElement("span");
      t.className = "t";
      t.textContent = l.type.replace(/^Download\s*/i, "");
      const dd = document.createElement("span");
      dd.className = "d";
      dd.textContent = desc;
      left.append(t, dd);

      const small = document.createElement("small");
      small.textContent = audio ? "MP3" : "MP4";
      b.append(left, small);

      b.addEventListener("click", () =>
        saveFile(l.url, `RafzSnap-${Date.now()}-${i}.${audio ? "mp3" : "mp4"}`, b));
      box.appendChild(b);
    });
    result.style.display = "block";
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------- riwayat ---------- */
  function renderHist() {
    const list = loadHist();
    const box = $("hist");
    box.innerHTML = "";
    $("histEmpty").style.display = list.length ? "none" : "block";
    $("clearHist").style.display = list.length ? "" : "none";

    list.forEach((h) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hitem";
      const img = document.createElement("img");
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.loading = "lazy";
      if (h.thumbnail) img.src = h.thumbnail;
      const wrap = document.createElement("div");
      const title = document.createElement("b");
      title.textContent = h.title || "Video TikTok";
      const date = document.createElement("span");
      date.textContent = new Date(h.time).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
      wrap.append(title, date);
      b.append(img, wrap);
      b.addEventListener("click", () => {
        urlEl.value = h.link;
        window.scrollTo({ top: 0, behavior: "smooth" });
        go.click();
      });
      box.appendChild(b);
    });
  }
  function addHist(link, d) {
    const list = loadHist().filter((h) => h.link !== link);
    list.unshift({ link, title: d.title, thumbnail: d.thumbnail, time: Date.now() });
    saveHist(list.slice(0, HIST_MAX));
    renderHist();
  }

  /* ---------- aksi utama ---------- */
  go.addEventListener("click", async () => {
    const link = urlEl.value.trim();
    clearError();
    result.style.display = "none";
    if (!isTikTok(link)) return showError("Link tidak valid. Gunakan link dari TikTok.");

    go.disabled = true;
    go.innerHTML = '<span class="spin"></span>Memproses...';
    try {
      const d = await fetchData(link);
      render(d);
      addHist(link, d);
    } catch {
      showError("Gagal mengambil video. Cek link atau coba lagi nanti.");
    } finally {
      go.disabled = false;
      go.textContent = "Download";
    }
  });
  urlEl.addEventListener("keydown", (e) => { if (e.key === "Enter") go.click(); });

  $("pasteBtn").addEventListener("click", async () => {
    try {
      urlEl.value = (await navigator.clipboard.readText()).trim();
      urlEl.focus();
    } catch { showError("Izin clipboard ditolak. Tempel manual ke kolom."); }
  });

  $("clearHist").addEventListener("click", () => {
    saveHist([]);
    renderHist();
    toast("Riwayat dihapus");
  });

  /* ---------- navbar ---------- */
  const burger = $("burger"), links = $("links");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }));

  // tandai menu aktif saat scroll
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...links.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- tombol ke atas ---------- */
  const toTop = $("toTop");
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600), { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  $("yr").textContent = new Date().getFullYear();
  renderHist();
})();
      
