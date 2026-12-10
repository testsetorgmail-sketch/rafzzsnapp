/* RafzSnap — Music player mengambang (glassmorphism)
 * Cara tambah lagu: upload file mp3 ke folder assets/music/
 * lalu daftarkan di PLAYLIST di bawah ini.
 */
(() => {
  "use strict";

  const PLAYLIST = [
    { title: "TENANG", artist: "GATAU", src: "assets/music.mp3" },
    // { title: "Marshmello ft. Khalid – Silence", artist: "Marshmello", src: "assets/music2.mp3" },
  ];

  /* ---------- style ---------- */
  const css = `
  .rzp{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));z-index:45;font-family:'Sora',system-ui,sans-serif;color:#eaf1ff}
  .rzp *{box-sizing:border-box;margin:0;padding:0}
  .rzp button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .rzp :focus-visible{outline:2px solid #38c8ff;outline-offset:2px}
  .rzp-glass{background:rgba(255,255,255,.07);border:1px solid rgba(120,170,255,.28);
    backdrop-filter:blur(22px) saturate(140%);-webkit-backdrop-filter:blur(22px) saturate(140%);
    box-shadow:0 14px 40px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12)}
  .rzp-fab{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;animation:rzfab .55s cubic-bezier(.34,1.56,.64,1)}
  .rzp-fab:hover{background:rgba(47,123,255,.25)}
  .rzp-disc{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;flex:none;
    background:conic-gradient(from 40deg,#2f7bff,#38c8ff,#0a2a6e,#2f7bff);box-shadow:0 0 14px rgba(47,123,255,.6)}
  .rzp-disc::after{content:"";width:9px;height:9px;border-radius:50%;background:#03060f;border:1px solid rgba(255,255,255,.4)}
  .rzp.playing .rzp-disc{animation:rzspin 3.5s linear infinite}
  @keyframes rzspin{to{transform:rotate(360deg)}}
  .rzp-panel{display:none;width:min(320px,calc(100vw - 32px));border-radius:26px;padding:14px 16px 16px}
  .rzp-panel{transform-origin:bottom left}
  .rzp.open .rzp-panel{display:block;animation:rzin .6s cubic-bezier(.34,1.56,.64,1) both}
  .rzp.closing .rzp-panel{animation:rzout .38s ease-in both}
  .rzp.open .rzp-fab{display:none}
  @keyframes rzin{0%{opacity:0;transform:translateY(28px) scale(.4)}55%{opacity:1;transform:translateY(-6px) scale(1.06)}78%{transform:translateY(2px) scale(.98)}100%{opacity:1;transform:none}}
  @keyframes rzout{0%{opacity:1;transform:none}25%{transform:translateY(-4px) scale(1.05)}100%{opacity:0;transform:translateY(24px) scale(.3)}}
  @keyframes rzfab{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.18);opacity:1}80%{transform:scale(.94)}100%{transform:none}}
  .rzp-top{display:flex;align-items:center;gap:12px}
  .rzp-top .rzp-disc{width:42px;height:42px}
  .rzp-top .rzp-disc::after{width:12px;height:12px}
  .rzp-meta{flex:1;min-width:0}
  .rzp-title{font-size:.9rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rzp-artist{font-size:.72rem;color:#8fa3c7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rzp-min{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:1.1rem;color:#8fa3c7}
  .rzp-min:hover{background:rgba(255,255,255,.1);color:#fff}
  .rzp-time{display:flex;justify-content:space-between;font-size:.68rem;color:#8fa3c7;margin-top:12px}
  .rzp input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:20px;background:transparent;cursor:pointer}
  .rzp input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:99px;
    background:linear-gradient(90deg,#2f7bff,#38c8ff) 0/var(--p,0%) 100% no-repeat,rgba(255,255,255,.15)}
  .rzp input[type=range]::-moz-range-track{height:5px;border-radius:99px;background:rgba(255,255,255,.15)}
  .rzp input[type=range]::-moz-range-progress{height:5px;border-radius:99px;background:linear-gradient(90deg,#2f7bff,#38c8ff)}
  .rzp input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#fff;margin-top:-4.5px;box-shadow:0 0 8px rgba(56,200,255,.8)}
  .rzp input[type=range]::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:#fff}
  .rzp-ctrl{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px}
  .rzp-btn{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);border:1px solid rgba(120,170,255,.22)}
  .rzp-btn:hover{background:rgba(255,255,255,.16)}
  .rzp-play{width:54px;height:54px;background:linear-gradient(135deg,#2f7bff,#0a5cff 55%,#38c8ff);border:0;box-shadow:0 8px 24px rgba(47,123,255,.5)}
  .rzp-play:hover{background:linear-gradient(135deg,#2f7bff,#0a5cff 55%,#38c8ff);filter:brightness(1.12)}
  .rzp svg{width:20px;height:20px;fill:currentColor;display:block}
  .rzp-vol{display:flex;align-items:center;gap:8px;margin-top:10px}
  .rzp-vol svg{width:16px;height:16px;color:#8fa3c7;flex:none}
  .rzp-note{font-size:.72rem;color:#ff8da1;text-align:center;margin-top:8px;display:none}
  @media(max-width:700px){.rzp{bottom:max(16px,env(safe-area-inset-bottom))}}
  @media(prefers-reduced-motion:reduce){.rzp *{animation:none!important}}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- ikon ---------- */
  const I = {
    note: '<svg viewBox="0 0 24 24"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
    vol: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
  };

  /* ---------- DOM ---------- */
  const root = document.createElement("div");
  root.className = "rzp";
  root.innerHTML = `
    <button class="rzp-fab rzp-glass" id="rzOpen" type="button" aria-label="Buka pemutar musik"><span class="rzp-disc"></span></button>
    <div class="rzp-panel rzp-glass" role="region" aria-label="Pemutar musik">
      <div class="rzp-top">
        <span class="rzp-disc"></span>
        <div class="rzp-meta"><div class="rzp-title" id="rzTitle"></div><div class="rzp-artist" id="rzArtist"></div></div>
        <button class="rzp-min" id="rzMin" type="button" aria-label="Kecilkan pemutar">&minus;</button>
      </div>
      <div class="rzp-time"><span id="rzCur">0:00</span><span id="rzDur">0:00</span></div>
      <input type="range" id="rzSeek" min="0" max="100" step="0.1" value="0" aria-label="Posisi lagu">
      <div class="rzp-ctrl">
        <button class="rzp-btn" id="rzPrev" type="button" aria-label="Lagu sebelumnya">${I.prev}</button>
        <button class="rzp-btn rzp-play" id="rzPlay" type="button" aria-label="Putar">${I.play}</button>
        <button class="rzp-btn" id="rzNext" type="button" aria-label="Lagu berikutnya">${I.next}</button>
      </div>
      <div class="rzp-vol">${I.vol}<input type="range" id="rzVol" min="0" max="1" step="0.01" value="0.7" aria-label="Volume"></div>
      <div class="rzp-note" id="rzNote"></div>
    </div>`;
  document.body.appendChild(root);

  const $ = (id) => root.querySelector("#" + id);
  const elTitle = $("rzTitle"), elArtist = $("rzArtist"), elPlay = $("rzPlay"),
        elSeek = $("rzSeek"), elVol = $("rzVol"), elCur = $("rzCur"), elDur = $("rzDur"), elNote = $("rzNote");

  /* ---------- logika ---------- */
  const audio = new Audio();
  audio.preload = "metadata";
  audio.volume = 0.7;
  let idx = 0;

  const fmt = (s) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ":" + String(r).padStart(2, "0");
  };
  const setFill = (el, pct) => el.style.setProperty("--p", pct + "%");
  const note = (t) => { elNote.textContent = t || ""; elNote.style.display = t ? "block" : "none"; };

  function load(i) {
    if (!PLAYLIST.length) {
      elTitle.textContent = "Belum ada lagu";
      elArtist.textContent = "Tambahkan di js/player.js";
      return;
    }
    idx = (i + PLAYLIST.length) % PLAYLIST.length;
    const t = PLAYLIST[idx];
    audio.src = t.src;
    elTitle.textContent = t.title;
    elArtist.textContent = t.artist || "";
    elSeek.value = 0; setFill(elSeek, 0);
    elCur.textContent = "0:00"; elDur.textContent = "0:00";
    note("");
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist || "RafzSnap" });
    }
  }

  function setPlaying(on) {
    root.classList.toggle("playing", on);
    elPlay.innerHTML = on ? I.pause : I.play;
    elPlay.setAttribute("aria-label", on ? "Jeda" : "Putar");
  }
  function play() {
    if (!PLAYLIST.length) return;
    audio.play().catch(() => note("Lagu tidak bisa diputar. Cek file di assets/music/."));
  }
  const toggle = () => (audio.paused ? play() : audio.pause());
  const next = (auto) => { const was = !audio.paused || auto; load(idx + 1); if (was) play(); };
  const prev = () => {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    const was = !audio.paused; load(idx - 1); if (was) play();
  };

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("ended", () => next(true));
  audio.addEventListener("loadedmetadata", () => { elDur.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const p = (audio.currentTime / audio.duration) * 100;
    elSeek.value = p; setFill(elSeek, p);
    elCur.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("error", () => { setPlaying(false); note("File lagu tidak ditemukan: " + (PLAYLIST[idx] && PLAYLIST[idx].src)); });

  elSeek.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (elSeek.value / 100) * audio.duration;
    setFill(elSeek, elSeek.value);
  });
  elVol.addEventListener("input", () => { audio.volume = +elVol.value; setFill(elVol, elVol.value * 100); });
  setFill(elVol, 70);

  elPlay.addEventListener("click", toggle);
  $("rzNext").addEventListener("click", () => next(false));
  $("rzPrev").addEventListener("click", prev);
  $("rzOpen").addEventListener("click", () => { root.classList.add("open"); elPlay.focus({ preventScroll: true }); });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const panel = root.querySelector(".rzp-panel");
  function finishClose() {
    if (!root.classList.contains("closing") && !root.classList.contains("open")) return;
    root.classList.remove("open", "closing");
    $("rzOpen").focus({ preventScroll: true });
  }
  function closePanel() {
    if (!root.classList.contains("open") || root.classList.contains("closing")) return;
    if (reduce) return finishClose();
    root.classList.add("closing");
    setTimeout(finishClose, 450); // cadangan bila animationend tidak terpicu
  }
  panel.addEventListener("animationend", (e) => { if (e.animationName === "rzout") finishClose(); });
  $("rzMin").addEventListener("click", closePanel);

  if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("play", play);
    navigator.mediaSession.setActionHandler("pause", () => audio.pause());
    navigator.mediaSession.setActionHandler("previoustrack", prev);
    navigator.mediaSession.setActionHandler("nexttrack", () => next(false));
  }

  load(0);
})();
