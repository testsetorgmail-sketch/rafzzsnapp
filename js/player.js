// =====================================
// RAFZSNAP MUSIC PLAYER V2
// =====================================

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const audio = $("musicAudio");
  const player = $("musicPlayer");
  const playBtn = $("musicPlay");
  const seek = $("musicSeek");

  const playlist = [
    {
      title: "TENANG",
      artist: "GATAU",
      src: "assets/music.mp3"
    },
    {
      title: "Silence",
      artist: "Marshmello ft. Khalid",
      src: "assets/music2.mp3"
    }
  ];

  let current = 0;
  let loading = false;

  function timeFormat(sec) {
    if (!Number.isFinite(sec)) return "0:00";

    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);

    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function renderPlaylist() {
    const box = $("musicList");
    box.innerHTML = "";

    playlist.forEach((song, index) => {
      const button = document.createElement("button");

      button.className =
        "music-item" + (index === current ? " active" : "");

      button.innerHTML = "";

      const name = document.createElement("span");
      name.textContent = song.title;

      const number = document.createElement("span");
      number.textContent = index === current ? "♫" : "▶";

      button.append(name, number);

      button.onclick = () => loadSong(index, true);

      box.appendChild(button);
    });
  }

  async function loadSong(index, autoplay = false) {
    if (loading) return;

    loading = true;

    current = (index + playlist.length) % playlist.length;

    const song = playlist[current];

    audio.pause();
    audio.src = song.src;
    audio.load();

    $("musicTitle").textContent = song.title;
    $("musicArtist").textContent = song.artist;

    $("musicCurrent").textContent = "0:00";
    $("musicDuration").textContent = "0:00";

    seek.value = 0;

    renderPlaylist();

    loading = false;

    if (autoplay) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Music error:", error);
        alert("Lagu gagal diputar. Periksa lokasi file MP3.");
      }
    }
  }

  function updatePlayer() {
    const playing = !audio.paused;

    playBtn.textContent = playing ? "Ⅱ" : "▶";

    player.classList.toggle("playing", playing);
  }

  playBtn.onclick = async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        alert("Musik tidak dapat diputar.");
      }
    } else {
      audio.pause();
    }
  };

  $("musicNext").onclick = () => {
    loadSong(current + 1, true);
  };

  $("musicPrev").onclick = () => {
    loadSong(current - 1, true);
  };

  $("musicPlaylist").onclick = () => {
    $("musicPlaylistBox").classList.toggle("open");
  };

  audio.addEventListener("play", updatePlayer);
  audio.addEventListener("pause", updatePlayer);

  audio.addEventListener("ended", () => {
    loadSong(current + 1, true);
  });

  audio.addEventListener("loadedmetadata", () => {
    $("musicDuration").textContent =
      timeFormat(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    seek.value =
      (audio.currentTime / audio.duration) * 100;

    $("musicCurrent").textContent =
      timeFormat(audio.currentTime);
  });

  seek.oninput = () => {
    if (audio.duration) {
      audio.currentTime =
        (seek.value / 100) * audio.duration;
    }
  };

  audio.addEventListener("error", () => {
    console.error("File musik tidak ditemukan:", audio.src);
  });

  loadSong(0);
})();