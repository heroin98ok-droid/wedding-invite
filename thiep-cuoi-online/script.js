(() => {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  if (!CFG) return;

  /* ================= HELPERS ================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3400);
  }

  /* ================= 1. HYDRATE FROM CONFIG.JS ================= */
  function hydrateContent() {
    const { couple, images, music } = CFG;
    const coupleNames = `${couple.groomName} & ${couple.brideName}`;
    const coupleHearts = `${couple.groomName} ♥ ${couple.brideName}`;

    $$("[data-couple-names]").forEach((el) => (el.textContent = coupleNames));
    $$("[data-couple-hearts]").forEach((el) => (el.textContent = coupleHearts));
    $$("[data-groom-name]").forEach((el) => (el.textContent = couple.groomName));
    $$("[data-bride-name]").forEach((el) => (el.textContent = couple.brideName));
    $$("[data-date-short]").forEach((el) => (el.textContent = CFG.dateDisplayShort));

    $("#groom-role").textContent = couple.groomRole;
    $("#bride-role").textContent = couple.brideRole;
    $("#groom-family").innerHTML =
      `<div class="family-row"><span class="family-label">Ông:</span><strong class="family-name">${esc(couple.groomParents.father)}</strong></div>` +
      `<div class="family-row"><span class="family-label">Bà:</span><strong class="family-name">${esc(couple.groomParents.mother)}</strong></div>`;
    $("#bride-family").innerHTML =
      `<div class="family-row"><span class="family-label">Ông:</span><strong class="family-name">${esc(couple.brideParents.father)}</strong></div>` +
      `<div class="family-row"><span class="family-label">Bà:</span><strong class="family-name">${esc(couple.brideParents.mother)}</strong></div>`;

    $("#hero-img").src = images.hero;
    $("#groom-img").src = images.groom;
    $("#bride-img").src = images.bride;

    const musicLabel = `${music.title} – ${music.artist}`;
    $("#music-name").textContent = musicLabel;

    renderEvents();
    renderGallery();
  }

  /* ================= RENDER EVENTS + STICKER ĐỊNH VỊ CHỈ ĐƯỜNG ================= */
  const MAP_STICKER_SVG = `
    <svg class="map-sticker" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="16" cy="28.5" rx="7" ry="2.2" fill="rgba(122,31,43,0.18)"/>
      <path d="M16 3C10.48 3 6 7.42 6 12.88C6 19.86 14.78 27.2 15.16 27.51C15.65 27.91 16.35 27.91 16.84 27.51C17.22 27.2 26 19.86 26 12.88C26 7.42 21.52 3 16 3Z" fill="#c41e2a"/>
      <circle cx="16" cy="12.5" r="4.2" fill="#fffaf3"/>
      <circle cx="16" cy="12.5" r="1.8" fill="#b3874f"/>
    </svg>`;

  function renderEvents() {
    const wrap = $("#events-layout");
    const list = [CFG.events.brideSide, CFG.events.groomSide];

    wrap.innerHTML = list
      .map(
        (data, idx) => `
        <article class="event-card reveal ${idx === 0 ? "reveal-left" : "reveal-right"}" style="--reveal-delay: ${idx * 130}ms;">
          <h3 class="event-title">${esc(data.title)}</h3>
          <div class="event-time-box">
            <div class="event-time">${esc(data.timeText)}</div>
            <div class="event-lunar">${esc(data.lunarText)}</div>
          </div>
          <a href="${esc(data.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn-map-sticker">
            ${MAP_STICKER_SVG}
            <span>Chỉ đường</span>
          </a>
        </article>
      `
      )
      .join("");
  }

  function downloadICS(ev) {
    const title = `Tiệc Cưới ${ev.title} — ${CFG.couple.groomName} & ${CFG.couple.brideName}`;
    const desc = `Trân trọng kính mời tham dự tiệc chung vui cùng gia đình chúng tôi (${ev.title}: ${ev.timeText}).`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ThiepCuoiOnline//VN",
      "BEGIN:VEVENT",
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${ev.icsStart}`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${ev.icsEnd}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `thiep-cuoi-${ev.icsStart.slice(0, 8)}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Đã tải lịch nhắc (.ics) — mở để lưu vào lịch điện thoại/máy tính!");
  }

  /* ================= INTERACTIVE CALENDAR ================= */
  const calDetails = {
    "27": "<strong>Tại Nhà Gái:</strong> Lúc 15h, Ngày 27.12.2026 (Chủ Nhật • 19/11 Âm lịch).",
    "28": "<strong>Tại Nhà Trai:</strong> Lúc 15h, Ngày 28.12.2026 (Thứ Hai • 20/11 Âm lịch)."
  };

  let calNoteTimer = null;
  $$("[data-cal-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-cal-day]").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      const noteEl = $("#cal-detail-note");
      const nextHtml = calDetails[btn.dataset.calDay] || "";
      noteEl.classList.add("switching");
      clearTimeout(calNoteTimer);
      calNoteTimer = setTimeout(() => {
        noteEl.innerHTML = nextHtml;
        noteEl.classList.remove("switching");
      }, 150);
    });
  });

  /* ================= ALBUM OF LOVE (10 ẢNH DỌC KHÔNG CHỮ + LIGHTBOX) ================= */
  let currentLbIndex = 0;

  function renderGallery() {
    const container = $("#editorial-gallery");
    const cols = window.innerWidth < 960 ? 2 : 4;
    container.innerHTML = CFG.images.gallery
      .map((item, idx) => {
        const src = typeof item === "string" ? item : item.src;
        const delayMs = (idx % cols) * 85;
        return `
      <figure class="pg-item pg-${idx + 1} reveal" style="--reveal-delay: ${delayMs}ms;" data-index="${idx}" tabindex="0" role="button" aria-label="Ảnh ${idx + 1}">
        <img src="${esc(src)}" alt="Album of Love ${idx + 1}" loading="lazy" decoding="async" />
      </figure>
    `;
      })
      .join("");

    $$(".pg-item", container).forEach((el) => {
      const open = () => openLightbox(Number(el.dataset.index));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  const lbModal = $("#lightbox-modal");
  const lbImg = $("#lb-img");
  const lbCounter = $("#lb-counter");
  let lbSwapTimer = null;

  function showLightboxAt(idx, animateSwap = false) {
    const items = CFG.images.gallery;
    currentLbIndex = (idx + items.length) % items.length;
    const item = items[currentLbIndex];
    const src = typeof item === "string" ? item : item.src;
    const apply = () => {
      lbImg.src = src;
      lbImg.alt = `Album of Love ${currentLbIndex + 1}`;
      lbCounter.textContent = `${currentLbIndex + 1} / ${items.length}`;
      lbImg.classList.remove("fading");
    };
    if (animateSwap) {
      lbImg.classList.add("fading");
      clearTimeout(lbSwapTimer);
      lbSwapTimer = setTimeout(apply, 140);
    } else {
      apply();
    }
  }

  function openLightbox(idx) {
    showLightboxAt(idx, false);
    lbModal.classList.add("open");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lbModal.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  $("#lb-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxAt(currentLbIndex - 1, true);
  });
  $("#lb-next").addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxAt(currentLbIndex + 1, true);
  });
  $("#close-lightbox-btn").addEventListener("click", closeLightbox);
  lbModal.addEventListener("click", (e) => {
    if (e.target === lbModal) closeLightbox();
  });

  // Touch swipe support on mobile/tablet inside lightbox
  let touchStartX = 0;
  let touchStartY = 0;
  const lbStage = $("#lightbox-stage");
  lbStage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );
  lbStage.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        showLightboxAt(currentLbIndex + (dx < 0 ? 1 : -1), true);
      }
    },
    { passive: true }
  );

  /* ================= NAVBAR, MOBILE DRAWER & SCROLL SPY ================= */
  const navbar = $("#navbar");
  const fabTop = $("#fab-top");
  const drawer = $("#mobile-drawer");
  const drawerBackdrop = $("#drawer-backdrop");
  const navToggle = $("#nav-toggle");

  function openDrawer() {
    drawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  navToggle.addEventListener("click", openDrawer);
  $("#drawer-close").addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  $$("#drawer-links a").forEach((a) => a.addEventListener("click", closeDrawer));

  $("#drawer-ics-btn").addEventListener("click", () => {
    closeDrawer();
    downloadICS(CFG.events.groomSide);
  });

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 56);
    fabTop.classList.toggle("visible", y > 480);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  fabTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Scroll-spy active link highlight
  const sections = $$("header[id], section[id]");
  const navAnchors = $$(".nav-links a, .drawer-links a");
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  /* ================= COUNTDOWN ================= */
  const targetTime = new Date(CFG.countdownTargetISO).getTime();
  function tickCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      $("#cd-days").textContent = "00";
      $("#cd-hours").textContent = "00";
      $("#cd-mins").textContent = "00";
      $("#cd-secs").textContent = "00";
      return;
    }
    $("#cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("#cd-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    $("#cd-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    $("#cd-secs").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ================= MUSIC PLAYER (LOOP + FALLBACKS) ================= */
  const bgAudio = $("#bg-audio");
  const musicPill = $("#music-pill");
  const musicDisc = $("#music-disc");
  const musicSub = $("#music-sub");
  const musicHelpBadge = $("#music-help-badge");
  const audioPicker = $("#local-audio-picker");

  CFG.music.sources.forEach((src) => {
    const s = document.createElement("source");
    s.src = src;
    s.type = "audio/mpeg";
    bgAudio.appendChild(s);
  });

  bgAudio.loop = true;
  let isPlaying = false;
  let userPaused = false;
  let hasCustomBlob = false;
  let localSourcesFailed = false;
  let ytPlayer = null;
  let ytReady = false;
  let usingYt = false;
  const isHttpHost = location.protocol === "http:" || location.protocol === "https:";

  function setPlayingUI(playing, text) {
    isPlaying = playing;
    musicDisc.classList.toggle("playing", playing);
    musicSub.textContent = text || (playing ? "Đang phát • Lặp lại" : "Đã tạm dừng");
    if (playing) musicHelpBadge.classList.remove("show");
  }

  let failedSources = 0;
  const sourceEls = $$("source", bgAudio);
  sourceEls.forEach((srcEl) => {
    srcEl.addEventListener("error", () => {
      failedSources++;
      if (failedSources >= sourceEls.length && !hasCustomBlob) {
        localSourcesFailed = true;
      }
    });
  });

  bgAudio.addEventListener("ended", () => {
    if (!userPaused) {
      bgAudio.currentTime = 0;
      bgAudio.play().catch(() => {});
    }
  });

  function initYouTubeFallback() {
    if (!isHttpHost || !CFG.music.youtubeFallbackId || window.YT) return;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);
  }

  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player("yt-player", {
      height: "1",
      width: "1",
      videoId: CFG.music.youtubeFallbackId,
      playerVars: {
        autoplay: 1,
        loop: 1,
        playlist: CFG.music.youtubeFallbackId
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (!userPaused && !isPlaying && localSourcesFailed && !hasCustomBlob) {
            usingYt = true;
            ytPlayer.playVideo();
            setPlayingUI(true, "Đang phát • Lặp lại");
          }
        },
        onStateChange: (ev) => {
          if (ev.data === YT.PlayerState.ENDED && !userPaused) {
            ytPlayer.playVideo();
          }
        }
      }
    });
  };

  async function ensureMusicPlaying(showHelpIfMissing = false) {
    if (userPaused) return false;

    if (!localSourcesFailed || hasCustomBlob) {
      try {
        await bgAudio.play();
        setPlayingUI(true);
        return true;
      } catch {
        // Autoplay blocked or missing audio file
      }
    }

    if (isHttpHost && CFG.music.youtubeFallbackId) {
      initYouTubeFallback();
      if (ytReady && ytPlayer) {
        usingYt = true;
        ytPlayer.playVideo();
        setPlayingUI(true, "Đang phát • Lặp lại");
        return true;
      }
    }

    if (showHelpIfMissing && !hasCustomBlob) {
      setPlayingUI(false, "Chạm để chọn nhạc");
      musicHelpBadge.classList.add("show");
    }
    return false;
  }

  function revealInvitationUI() {
    document.body.classList.remove("no-scroll");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove("awaiting-open");
        document.body.classList.add("invitation-opened");
        initReveal();
      });
    });
  }

  function openInvitation() {
    window.scrollTo(0, 0);
    $("#splash-screen").classList.add("hidden");
    revealInvitationUI();
    userPaused = false;
    ensureMusicPlaying(true);
  }

  // Mặc định tự động phát nhạc ngay khi vào trang (hoặc ngay ở chạm đầu tiên nếu trình duyệt chặn autoplay)
  bgAudio.autoplay = true;
  ensureMusicPlaying(false);

  function unlockOnFirstGesture() {
    if (!isPlaying && !userPaused) {
      ensureMusicPlaying(false);
    }
  }
  ["pointerdown", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockOnFirstGesture, { once: true });
  });

  $("#open-btn").addEventListener("click", openInvitation);

  $("#pick-music-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    audioPicker.click();
  });
  $("#dismiss-music-help").addEventListener("click", (e) => {
    e.stopPropagation();
    musicHelpBadge.classList.remove("show");
  });

  audioPicker.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    bgAudio.src = URL.createObjectURL(file);
    bgAudio.loop = true;
    hasCustomBlob = true;
    localSourcesFailed = false;
    usingYt = false;
    userPaused = false;
    bgAudio
      .play()
      .then(() => {
        setPlayingUI(true, "Đang phát • Lặp lại");
        showToast(`Đang phát: ${file.name}`);
      })
      .catch(() => {});
  });

  musicPill.addEventListener("click", () => {
    if (isPlaying) {
      userPaused = true;
      bgAudio.pause();
      if (usingYt && ytPlayer?.pauseVideo) ytPlayer.pauseVideo();
      setPlayingUI(false);
    } else {
      userPaused = false;
      ensureMusicPlaying(true);
    }
  });

  /* ================= KEYBOARD ACCESSIBILITY ================= */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lbModal.classList.contains("open")) closeLightbox();
      if (drawer.classList.contains("open")) closeDrawer();
    } else if (lbModal.classList.contains("open")) {
      if (e.key === "ArrowLeft") showLightboxAt(currentLbIndex - 1, true);
      if (e.key === "ArrowRight") showLightboxAt(currentLbIndex + 1, true);
    }
  });

  /* ================= SCROLL REVEAL ================= */
  let revealInitialized = false;
  function initReveal() {
    if (revealInitialized) return;
    revealInitialized = true;
    const revealEls = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ================= BATTERY-FRIENDLY FALLING PETALS ================= */
  function initPetals() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = $("#petal-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function fit() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    fit();
    window.addEventListener("resize", fit, { passive: true });

    const count = window.innerWidth < 640 ? 10 : 18;
    const petals = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3.8 + 2.4,
      vy: Math.random() * 0.72 + 0.3,
      vx: Math.random() * 0.44 - 0.22,
      a: Math.random() * Math.PI * 2,
      o: Math.random() * 0.32 + 0.16
    }));

    let rafId = null;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.a) * 0.25;
        p.a += 0.018;
        if (p.y > canvas.height + 10) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.fillStyle = `rgba(184, 107, 119, ${p.o})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = requestAnimationFrame(draw);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });

    draw();
  }

  /* ================= BOOT ================= */
  hydrateContent();
  initPetals();
})();
