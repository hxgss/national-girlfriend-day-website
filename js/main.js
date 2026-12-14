      const pages = [...document.querySelectorAll(".page")];
      const dots = [...document.querySelectorAll(".dot")];
      const prevButton = document.getElementById("prev-button");
      const nextButton = document.getElementById("next-button");
      let currentPage = 0;
      let touchStart = 0;

      function showPage(index) {
        if (index < 0 || index >= pages.length || index === currentPage) return;
        pages[currentPage].classList.remove("active");
        currentPage = index;
        pages[currentPage].classList.add("active");
        dots.forEach((dot, i) =>
          dot.classList.toggle("active", i === currentPage),
        );
        prevButton.disabled = currentPage === 0;
        nextButton.disabled = currentPage === pages.length - 1;
      }

      prevButton.addEventListener("click", () => showPage(currentPage - 1));
      nextButton.addEventListener("click", () => showPage(currentPage + 1));
      dots.forEach((dot) =>
        dot.addEventListener("click", () =>
          showPage(Number(dot.dataset.target)),
        ),
      );

      document.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") showPage(currentPage + 1);
        if (event.key === "ArrowLeft") showPage(currentPage - 1);
      });

      document.querySelector(".page-stage").addEventListener(
        "touchstart",
        (event) => {
          touchStart = event.changedTouches[0].screenX;
        },
        { passive: true },
      );
      document.querySelector(".page-stage").addEventListener(
        "touchend",
        (event) => {
          const difference = event.changedTouches[0].screenX - touchStart;
          if (Math.abs(difference) > 55)
            showPage(currentPage + (difference < 0 ? 1 : -1));
        },
        { passive: true },
      );

      document.querySelectorAll(".gift-card").forEach((card) => {
        card.addEventListener("click", () => {
          const open = card.classList.toggle("is-open");
          card.setAttribute("aria-expanded", String(open));
        });
      });

      document.querySelectorAll(".reason-card").forEach((card) => {
        card.addEventListener("click", () => {
          const open = card.classList.toggle("is-open");
          card.setAttribute("aria-expanded", String(open));
        });
      });

      function updateDayCount() {
        const start = Date.UTC(2024, 9, 8);
        const now = new Date();
        const today = Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth(),
          now.getUTCDate(),
        );
        document.getElementById("day-count").textContent = (
          Math.max(0, Math.floor((today - start) / 86400000)) + 1
        ).toLocaleString();
      }

      const musicButton = document.getElementById("spotify-button");
      const songPlayer = document.getElementById("song-player");
      const volumeControl = document.getElementById("volume-control");
      let isMusicPlaying = false;
      songPlayer.volume = Number(volumeControl.value);

      function setMusicButtonState(isPlaying) {
        isMusicPlaying = isPlaying;
        musicButton.classList.toggle("is-playing", isPlaying);
        musicButton.setAttribute(
          "aria-label",
          `${isPlaying ? "Pause" : "Play"} Reach Out And Kiss Me by Love Spells`,
        );
        musicButton.querySelector(".music-icon").textContent = isPlaying
          ? "⏸"
          : "▶";
      }

      musicButton.addEventListener("click", () => {
        if (isMusicPlaying) {
          setMusicButtonState(false);
          songPlayer.pause();
          return;
        }
        setMusicButtonState(true);
        songPlayer.play().catch(() => setMusicButtonState(false));
      });

      songPlayer.addEventListener("play", () => setMusicButtonState(true));
      songPlayer.addEventListener("pause", () => setMusicButtonState(false));
      songPlayer.addEventListener("ended", () => setMusicButtonState(false));
      volumeControl.addEventListener("input", () => {
        songPlayer.volume = Number(volumeControl.value);
      });

      window.addEventListener("load", () => {
        updateDayCount();
        prevButton.disabled = true;
        setTimeout(
          () =>
            document.getElementById("loading-screen").classList.add("is-gone"),
          1700,
        );
        lucide.createIcons();
      });
    
