/**
 * Nossos momentos registrados — Dark mobile-first com prendedores de madeira e trilha sonora.
 */
(() => {
  "use strict";

  const DATA = window.GALLERY_DATA;
  if (!DATA) return;

  const START_TIME = Number(DATA.audioStartTime) || 54.6;
  const KEYS = {
    favorites: "nossos_momentos_favs_v1"
  };

  const state = {
    favorites: new Set(getJSON(KEYS.favorites, [])),
    ids: DATA.exhibits.map((e) => e.id),
    lightboxIndex: -1,
    userPausedAudio: false,
    seekedToStart: false
  };

  const el = {
    heroTitle: document.getElementById("heroTitle"),
    heroLead: document.getElementById("heroLead"),
    featuredFrameBtn: document.getElementById("featuredFrameBtn"),
    featuredImg: document.getElementById("featuredImg"),
    photoGrid: document.getElementById("photoGrid"),
    // Audio
    bgAudio: document.getElementById("bgAudio"),
    audioToggle: document.getElementById("audioToggle"),
    audioLabel: document.getElementById("audioLabel"),
    // Letter & WhatsApp
    envelope: document.getElementById("envelope"),
    envelopeRecipient: document.getElementById("envelopeRecipient"),
    waxSealBtn: document.getElementById("waxSealBtn"),
    letterSheet: document.getElementById("letterSheet"),
    letterBody: document.getElementById("letterBody"),
    whatsappWrap: document.getElementById("whatsappWrap"),
    whatsappBtn: document.getElementById("whatsappBtn"),
    whatsappLabel: document.getElementById("whatsappLabel"),
    // Lightbox
    lightbox: document.getElementById("lightbox"),
    lightboxBackdrop: document.getElementById("lightboxBackdrop"),
    lightboxClose: document.getElementById("lightboxClose"),
    lightboxPrev: document.getElementById("lightboxPrev"),
    lightboxNext: document.getElementById("lightboxNext"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxPos: document.getElementById("lightboxPos"),
    favoriteBtn: document.getElementById("favoriteBtn"),
    favoriteBtnLabel: document.getElementById("favoriteBtnLabel"),
    toast: document.getElementById("toast")
  };

  function setStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* ignore */
    }
  }

  function getJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("is-visible"), 2200);
  }

  function exhibitById(id) {
    return DATA.exhibits.find((e) => e.id === id);
  }

  function heartSVG() {
    return `
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"></path>
      </svg>
    `;
  }

  function createClothespin(extraClass = "") {
    const pin = document.createElement("span");
    pin.className = extraClass ? `clothespin ${extraClass}` : "clothespin";
    pin.setAttribute("aria-hidden", "true");
    pin.innerHTML = `<span class="clothespin__wood"></span><span class="clothespin__spring"></span>`;
    return pin;
  }

  /* --------------------------------------------------------------------------
     Audio: starts directly at "Eu quero morar com você num kitnet" (00:54.6)
     -------------------------------------------------------------------------- */
  function syncAudioUI(playing, needsGesture = false) {
    el.audioToggle.classList.toggle("is-playing", playing);
    el.audioToggle.classList.toggle("needs-gesture", needsGesture);
    el.audioToggle.setAttribute("aria-pressed", String(playing));
    el.audioToggle.setAttribute("aria-label", playing ? "Pausar música" : "Tocar música");
    el.audioLabel.textContent = playing ? "Pausar" : "Tocar";
  }

  function ensureStartAtKitnet(force = false) {
    if (!el.bgAudio) return;
    if (force || (!state.seekedToStart && el.bgAudio.currentTime < START_TIME - 0.5)) {
      try {
        el.bgAudio.currentTime = START_TIME;
        state.seekedToStart = true;
      } catch {
        /* Metadata not ready yet; loadedmetadata handler will seek */
      }
    }
  }

  async function tryAutoplay() {
    if (!el.bgAudio) return;
    el.bgAudio.loop = false;
    el.bgAudio.volume = 0.85;
    ensureStartAtKitnet(false);

    try {
      await el.bgAudio.play();
      ensureStartAtKitnet(false);
      syncAudioUI(true, false);
    } catch {
      syncAudioUI(false, true);
      armFirstInteractionPlay();
    }
  }

  let gestureArmed = false;
  function armFirstInteractionPlay() {
    if (gestureArmed) return;
    gestureArmed = true;

    const unlock = async (e) => {
      if (e.target && e.target.closest && e.target.closest("#audioToggle")) {
        cleanup();
        return;
      }
      if (state.userPausedAudio || !el.bgAudio.paused) {
        cleanup();
        return;
      }
      try {
        ensureStartAtKitnet(false);
        await el.bgAudio.play();
        ensureStartAtKitnet(false);
        syncAudioUI(true, false);
        cleanup();
      } catch {
        /* keep armed until valid gesture */
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("touchstart", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      gestureArmed = false;
    };

    window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    window.addEventListener("touchstart", unlock, { capture: true, passive: true });
    window.addEventListener("keydown", unlock, { capture: true });
  }

  function initAudio() {
    if (!el.bgAudio) return;

    el.bgAudio.addEventListener("loadedmetadata", () => ensureStartAtKitnet(false));
    el.bgAudio.addEventListener("canplay", () => ensureStartAtKitnet(false), { once: true });

    el.audioToggle.addEventListener("click", async () => {
      if (el.bgAudio.paused) {
        state.userPausedAudio = false;
        if (el.bgAudio.ended || el.bgAudio.currentTime < START_TIME - 0.5) {
          ensureStartAtKitnet(true);
        }
        try {
          await el.bgAudio.play();
          syncAudioUI(true, false);
        } catch {
          showToast("Não foi possível iniciar o áudio");
        }
      } else {
        state.userPausedAudio = true;
        el.bgAudio.pause();
        syncAudioUI(false, false);
      }
    });

    el.bgAudio.addEventListener("play", () => {
      if (!state.seekedToStart && el.bgAudio.currentTime < START_TIME - 0.5) {
        ensureStartAtKitnet(true);
      }
      syncAudioUI(true, false);
    });

    el.bgAudio.addEventListener("pause", () => {
      if (!el.bgAudio.ended) syncAudioUI(false, false);
    });

    el.bgAudio.addEventListener("ended", () => {
      state.userPausedAudio = true;
      state.seekedToStart = false;
      syncAudioUI(false, false);
    });

    tryAutoplay();
  }

  /* --------------------------------------------------------------------------
     Hydration & Gallery
     -------------------------------------------------------------------------- */
  function hydrateStatic() {
    document.title = DATA.title;
    el.heroTitle.textContent = DATA.title;
    el.heroLead.textContent = DATA.intro;

    const featured = exhibitById(DATA.featuredId);
    if (featured) {
      el.featuredImg.src = featured.image;
      el.featuredImg.alt = `Foto ${featured.id}`;
      el.featuredImg.style.objectPosition = featured.position || "50% 22%";
      el.featuredFrameBtn.addEventListener("click", () => openLightbox(featured.id));
    }

    el.envelopeRecipient.textContent = DATA.recipient;

    // Letter paragraphs preserved exactly verbatim
    el.letterBody.innerHTML = "";
    DATA.letterParagraphs.forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      el.letterBody.appendChild(p);
    });

    if (DATA.whatsappUrl) el.whatsappBtn.href = DATA.whatsappUrl;
    if (DATA.whatsappLabel) el.whatsappLabel.textContent = DATA.whatsappLabel;
  }

  function createPrintCard(exhibit) {
    const isFav = state.favorites.has(exhibit.id);

    const card = document.createElement("article");
    card.className = `print print--${exhibit.style}`;
    card.style.setProperty("--rot", `${exhibit.rotation}deg`);
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Abrir foto ${exhibit.id}`);
    card.dataset.id = exhibit.id;

    if (exhibit.mount === "clothespin-pair") {
      card.appendChild(createClothespin("clothespin--left"));
      card.appendChild(createClothespin("clothespin--right"));
    } else {
      card.appendChild(createClothespin());
    }

    const media = document.createElement("div");
    media.className = "print__media";
    media.dataset.ratio = exhibit.ratio || "portrait";

    const img = document.createElement("img");
    img.className = "print__img";
    img.src = exhibit.image;
    img.alt = `Foto ${exhibit.id}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.style.objectPosition = exhibit.position || "50% 35%";
    media.appendChild(img);

    const fav = document.createElement("button");
    fav.type = "button";
    fav.className = "print__fav" + (isFav ? " is-fav" : "");
    fav.title = isFav ? "Remover das favoritas" : "Guardar nas favoritas";
    fav.setAttribute("aria-label", fav.title);
    fav.innerHTML = heartSVG();
    fav.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(exhibit.id);
    });
    media.appendChild(fav);

    card.appendChild(media);

    const open = () => openLightbox(exhibit.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    return card;
  }

  function setupReveal() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = el.photoGrid.querySelectorAll(".slot");
    if (reduce || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
    );

    nodes.forEach((n) => {
      n.classList.add("reveal-init");
      observer.observe(n);
    });
  }

  function renderGallery() {
    el.photoGrid.innerHTML = "";
    DATA.exhibits
      .filter((e) => e.id !== DATA.featuredId)
      .forEach((exhibit) => {
        const slot = document.createElement("div");
        slot.className = "slot" + (exhibit.span === "wide" ? " slot--wide" : "");
        slot.appendChild(createPrintCard(exhibit));
        el.photoGrid.appendChild(slot);
      });

    setupReveal();
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast("Removida das favoritas");
    } else {
      state.favorites.add(id);
      showToast("Guardada nas favoritas");
    }
    setStore(KEYS.favorites, JSON.stringify([...state.favorites]));

    document.querySelectorAll(`.print[data-id="${id}"] .print__fav`).forEach((btn) => {
      btn.classList.toggle("is-fav", state.favorites.has(id));
    });
    if (state.lightboxIndex >= 0 && state.ids[state.lightboxIndex] === id) {
      syncLightboxFav(id);
    }
  }

  /* --------------------------------------------------------------------------
     Lightbox + Touch Swipe
     -------------------------------------------------------------------------- */
  function syncLightboxFav(id) {
    const isFav = state.favorites.has(id);
    el.favoriteBtn.classList.toggle("is-active", isFav);
    el.favoriteBtn.setAttribute("aria-pressed", String(isFav));
    el.favoriteBtnLabel.textContent = isFav ? "Guardada" : "Guardar";
  }

  function openLightbox(id) {
    const idx = state.ids.indexOf(id);
    if (idx === -1) return;
    state.lightboxIndex = idx;

    const ex = exhibitById(id);
    if (!ex) return;

    el.lightboxImg.src = ex.image;
    el.lightboxImg.alt = `Foto ${ex.id}`;
    el.lightboxPos.textContent = `${ex.id} / ${String(state.ids.length).padStart(2, "0")}`;
    syncLightboxFav(id);

    el.lightbox.classList.add("is-open");
    el.lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    el.lightboxClose.focus();
  }

  function closeLightbox() {
    el.lightbox.classList.remove("is-open");
    el.lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.lightboxIndex = -1;
  }

  function stepLightbox(delta) {
    if (state.lightboxIndex < 0) return;
    const next = (state.lightboxIndex + delta + state.ids.length) % state.ids.length;
    openLightbox(state.ids[next]);
  }

  function initLightboxSwipe() {
    let startX = 0;
    let startY = 0;
    el.lightbox.addEventListener(
      "touchstart",
      (e) => {
        const t = e.changedTouches[0];
        if (!t) return;
        startX = t.clientX;
        startY = t.clientY;
      },
      { passive: true }
    );
    el.lightbox.addEventListener(
      "touchend",
      (e) => {
        if (state.lightboxIndex < 0) return;
        const t = e.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     Letter Envelope
     -------------------------------------------------------------------------- */
  function openEnvelope() {
    el.envelope.classList.add("is-open");
    el.letterSheet.classList.add("is-open");
    el.whatsappWrap.classList.add("is-open");
    el.waxSealBtn.setAttribute("aria-expanded", "true");
    el.letterSheet.setAttribute("aria-hidden", "false");
    el.whatsappWrap.setAttribute("aria-hidden", "false");
    setTimeout(() => el.letterSheet.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
  }

  function bindEvents() {
    el.waxSealBtn.addEventListener("click", openEnvelope);

    el.lightboxClose.addEventListener("click", closeLightbox);
    el.lightboxBackdrop.addEventListener("click", closeLightbox);
    el.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    el.lightboxNext.addEventListener("click", () => stepLightbox(1));
    el.favoriteBtn.addEventListener("click", () => {
      if (state.lightboxIndex >= 0) toggleFavorite(state.ids[state.lightboxIndex]);
    });

    window.addEventListener("keydown", (e) => {
      if (state.lightboxIndex < 0) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });

    initLightboxSwipe();
  }

  function init() {
    hydrateStatic();
    renderGallery();
    bindEvents();
    initAudio();
  }

  init();
})();
