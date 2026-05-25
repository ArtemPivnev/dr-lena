/**
 * Birthday landing for Lena
 * — Gift messages: edit GIFT_MESSAGES below
 * — Gallery: add JPGs to assets/images/ (see index.html)
 */

(function () {
  "use strict";

  // ===== ЗАМЕНИТЬ: тексты после выбора подарка =====
  const GIFT_MESSAGES = {
    zya: {
      emoji: "🎀",
      title: "Сертификат в ЗЯ — твой!",
      text:
        "5000 рублей на красоту, уют и всё то, от чего глаз радуется. " +
        "Выбирай смело — в этом подарке нет мелкого шрифта и подвоха, только «да, хочу».",
    },
    lichi: {
      emoji: "✨",
      title: "Вишлист Lichi сработал!",
      text:
        "Подарок из твоего списка желаний уже мысленно упакован в фирменную ленту. " +
        "Ты отлично знаешь вкус — я просто официально это признал.",
    },
    offer: {
      emoji: "📈",
      title: "Оффер принят… в параллельной вселенной",
      text:
        "Звучит роскошно, но вообще не факт — зато фантазия на высоте! " +
        "В реальности твой главный бонус: люди, которые тебя ценят, и дни, " +
        "когда можно не отвечать на письма с темой «срочно».",
    },
    restaurant: {
      emoji: "🍷",
      title: "Вечер в ресторане забронирован сердцем",
      text:
        "Хорошее вино, свет при свечах (или при люстре — тоже романтично), " +
        "разговоры без таймера. Бронь на «когда Лена скажет» — действует бессрочно.",
    },
  };

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // --- DOM ---
  const startBtn = document.getElementById("start-btn");
  const giftsGrid = document.getElementById("gifts-grid");
  const giftCards = document.querySelectorAll(".gift-card");
  const resultSection = document.getElementById("result");
  const resultBox = document.getElementById("result-box");
  const resultEmoji = document.getElementById("result-emoji");
  const resultTitle = document.getElementById("result-title");
  const resultText = document.getElementById("result-text");
  const resultRetry = document.getElementById("result-retry");
  const revealEls = document.querySelectorAll(".reveal");
  const yearEl = document.getElementById("year");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  const confettiCanvas = document.getElementById("confetti");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Scroll reveal ---
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // --- Smooth scroll buttons ---
  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-scroll");
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // --- Gallery: скрыть ячейку, если фото не загрузилось ---
  function setupGalleryImages() {
    document.querySelectorAll(".gallery__img").forEach((img) => {
      const figure = img.closest(".gallery__item");
      const hideBroken = () => {
        if (figure) figure.classList.add("is-broken");
      };
      img.addEventListener("error", hideBroken);
      if (img.complete && img.naturalWidth === 0) hideBroken();
    });
  }
  setupGalleryImages();

  // --- Lightbox ---
  document.querySelectorAll(".gallery__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector(".gallery__img");
      if (!img || !img.src) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // --- Gift selection ---
  function resetGifts() {
    giftsGrid.classList.remove("is-locked");
    giftCards.forEach((card) => {
      card.classList.remove("is-selected", "is-dimmed");
    });
    resultSection.hidden = true;
  }

  function showResult(giftId) {
    const data = GIFT_MESSAGES[giftId];
    if (!data) return;

    resultEmoji.textContent = data.emoji;
    resultTitle.textContent = data.title;
    resultText.textContent = data.text;

    resultSection.hidden = false;
    resultBox.style.animation = "none";
    void resultBox.offsetWidth;
    resultBox.style.animation = "";

    resultSection.scrollIntoView({ behavior: "smooth", block: "center" });

    if (!prefersReducedMotion) launchConfetti();
  }

  giftCards.forEach((card) => {
    card.addEventListener("click", () => {
      const giftId = card.getAttribute("data-gift");
      if (giftsGrid.classList.contains("is-locked")) return;

      giftsGrid.classList.add("is-locked");
      giftCards.forEach((c) => {
        if (c === card) c.classList.add("is-selected");
        else c.classList.add("is-dimmed");
      });

      setTimeout(() => showResult(giftId), 420);
    });
  });

  resultRetry.addEventListener("click", () => {
    resetGifts();
    document.getElementById("gifts").scrollIntoView({ behavior: "smooth" });
  });

  // --- Confetti ---
  let confettiAnimId = null;
  const particles = [];

  function launchConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const colors = ["#722f37", "#d4a5a5", "#c9a86c", "#f3ebe3", "#9e5a63"];
    particles.length = 0;

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 80,
        w: 6 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: 2 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
      });
    }

    let frame = 0;
    const maxFrames = 180;

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < maxFrames) {
        confettiAnimId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    tick();
  }

  window.addEventListener("resize", () => {
    if (confettiCanvas) {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
  });
})();
