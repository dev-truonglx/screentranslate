import { TRANSLATIONS } from "./i18n.js";

const CHECK_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

const HERO_VIEWS = {
  popup: {
    src: "./media/03-translation-popup.png",
    captionKey: "heroCaptionPopup",
    titleKey: "heroTabPopup"
  },
  slack: {
    src: "./media/05-slack-translate-message.png",
    captionKey: "heroCaptionSlack",
    titleKey: "heroTabSlack"
  },
  ocr: {
    src: "./media/04-screen-ocr-select.png",
    captionKey: "heroCaptionOcr",
    titleKey: "heroTabOcr"
  }
};

let currentLang = detectInitialLang();
let currentHeroTab = "popup";

function detectInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "vi" || param === "en") return param;
    const saved = localStorage.getItem("st-landing-lang");
    if (saved === "vi" || saved === "en") return saved;
  } catch {
    // Ignore storage errors
  }
  return navigator.language?.toLowerCase().startsWith("vi") ? "vi" : "en";
}

function runViewTransition(updateFn) {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    updateFn();
    return;
  }
  document.startViewTransition(updateFn);
}

/* ---------- i18n Rendering ---------- */
function applyLanguage(lang, animate = false) {
  currentLang = lang;
  try {
    localStorage.setItem("st-landing-lang", lang);
  } catch {
    // Ignore storage errors
  }

  const update = () => {
    const t = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.metaDescription);

    for (const el of document.querySelectorAll("[data-i18n]")) {
      const key = el.dataset.i18n;
      if (key in t && typeof t[key] === "string") {
        el.textContent = t[key];
      }
    }

    for (const btn of document.querySelectorAll("[data-lang-btn]")) {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    }

    renderPlanList("plan-free-list", t.planFreeItems);
    renderPlanList("plan-pro-list", t.planProItems);
    renderComparisonTable(t.compRows);
    renderGallery(t.galleryItems);
    renderFaq(t.faqItems);
    updateHeroView(currentHeroTab);
  };

  if (animate) {
    runViewTransition(update);
  } else {
    update();
  }
}

function renderPlanList(id, items) {
  const ul = document.getElementById(id);
  if (!ul) return;
  ul.innerHTML = items.map((text) => `<li>${CHECK_SVG}<span>${escapeHtml(text)}</span></li>`).join("");
}

function renderComparisonTable(rows) {
  const tbody = document.getElementById("compare-tbody");
  if (!tbody) return;
  tbody.innerHTML = rows
    .map(([feature, freeVal, proVal]) => {
      const isTrial = freeVal.includes("30");
      const freeClass = isTrial ? "cell-trial" : "cell-free-ok";
      return `<tr>
        <td>${escapeHtml(feature)}</td>
        <td class="${freeClass}">${escapeHtml(freeVal)}</td>
        <td class="cell-pro">${escapeHtml(proVal)}</td>
      </tr>`;
    })
    .join("");
}

function renderGallery(items) {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  grid.innerHTML = items
    .map(
      (item, idx) => `
      <button type="button" class="gallery-card" data-lightbox-src="${item.src}" data-lightbox-title="${escapeAttr(item.title)}" data-lightbox-caption="${escapeAttr(item.caption)}" data-gallery-idx="${idx}">
        <img src="${item.src}" alt="${escapeAttr(item.title)}" width="${item.w}" height="${item.h}" loading="lazy" />
        <div class="gallery-meta">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.caption)}</span>
        </div>
      </button>`
    )
    .join("");
}

function renderFaq(items) {
  const container = document.getElementById("faq-accordion");
  if (!container) return;
  const openStates = Array.from(container.querySelectorAll("details")).map((d) => d.open);
  container.innerHTML = items
    .map(
      (item, i) => `
      <details${openStates[i] ? " open" : ""}>
        <summary>${escapeHtml(item.q)}</summary>
        <div class="faq-answer"><p>${escapeHtml(item.a)}</p></div>
      </details>`
    )
    .join("");
  syncFaqToggleButton();
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(str) {
  return escapeHtml(str).replaceAll('"', "&quot;");
}

/* ---------- Hero Preview Switcher ---------- */
function updateHeroView(tabId) {
  const view = HERO_VIEWS[tabId];
  if (!view) return;
  currentHeroTab = tabId;
  const t = TRANSLATIONS[currentLang];
  const img = document.getElementById("hero-preview-img");
  const trigger = document.getElementById("hero-preview-trigger");
  const caption = document.getElementById("hero-preview-caption");

  if (img) {
    img.src = view.src;
    img.alt = t[view.titleKey];
  }
  if (trigger) {
    trigger.dataset.lightboxSrc = view.src;
    trigger.dataset.lightboxTitle = t[view.titleKey];
    trigger.dataset.lightboxCaption = t[view.captionKey];
  }
  if (caption) {
    caption.textContent = t[view.captionKey];
  }
  for (const btn of document.querySelectorAll("[data-hero-tab]")) {
    btn.setAttribute("aria-selected", String(btn.dataset.heroTab === tabId));
  }
}

/* ---------- PRO Demo Tabs with View Transitions ---------- */
function initProTabs() {
  const tabButtons = document.querySelectorAll("[data-demo-tab]");
  const panels = document.querySelectorAll("[data-demo-panel]");

  for (const btn of tabButtons) {
    btn.addEventListener("click", () => {
      const target = btn.dataset.demoTab;
      if (btn.getAttribute("aria-selected") === "true") return;

      runViewTransition(() => {
        for (const b of tabButtons) {
          b.setAttribute("aria-selected", String(b === btn));
        }
        for (const panel of panels) {
          const active = panel.dataset.demoPanel === target;
          panel.hidden = !active;
          if (!active) {
            panel.querySelectorAll("video").forEach((v) => v.pause());
          }
        }
      });
    });
  }
}

/* ---------- Dark Mode Toggle (Modern Web Guidance: dark-mode-toggle) ---------- */
function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("theme-toggle");
  if (!meta || !toggleBtn) return;

  const getSystemScheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const getStoredScheme = () => {
    try {
      const v = localStorage.getItem("color-scheme");
      return v === "dark" || v === "light" ? v : null;
    } catch {
      return null;
    }
  };

  toggleBtn.addEventListener("click", () => {
    const system = getSystemScheme();
    const currentRendered = getStoredScheme() ?? system;
    const target = currentRendered === "dark" ? "light" : "dark";

    if (target === system) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // Ignore
      }
      meta.content = "light dark";
    } else {
      try {
        localStorage.setItem("color-scheme", target);
      } catch {
        // Ignore
      }
      meta.content = target;
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      meta.content = e.newValue === "dark" || e.newValue === "light" ? e.newValue : "light dark";
    }
  });
}

/* ---------- Native <dialog> Lightbox with Top-Layer Exit & closedby Fallbacks ---------- */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function initLightbox() {
  const dialog = document.getElementById("lightbox-dialog");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  if (!dialog || !img || !title || !caption) return;

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox-src]");
    if (!trigger) return;
    img.src = trigger.dataset.lightboxSrc;
    img.alt = trigger.dataset.lightboxTitle || "";
    title.textContent = trigger.dataset.lightboxTitle || "";
    caption.textContent = trigger.dataset.lightboxCaption || "";
    dialog.showModal();
  });

  closeBtn?.addEventListener("click", () => closeTopLayer(dialog));

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  // Fallback for browsers without native dialog closedby="any"
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) closeTopLayer(dialog);
    });
  }
}

/* ---------- FAQ Expand/Collapse All ---------- */
function syncFaqToggleButton() {
  const accordion = document.getElementById("faq-accordion");
  const btn = document.getElementById("faq-toggle-all");
  if (!accordion || !btn) return;
  const items = accordion.querySelectorAll(":scope > details");
  const allOpen = items.length > 0 && Array.from(items).every((d) => d.open);
  btn.setAttribute("aria-expanded", String(allOpen));
}

function initFaqControls() {
  const accordion = document.getElementById("faq-accordion");
  const btn = document.getElementById("faq-toggle-all");
  if (!accordion || !btn) return;

  const toggleAll = () => {
    const expand = btn.getAttribute("aria-expanded") !== "true";
    for (const details of accordion.querySelectorAll(":scope > details")) {
      details.open = expand;
    }
    syncFaqToggleButton();
  };

  if (Object.hasOwn(HTMLButtonElement.prototype, "commandForElement")) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command !== "--toggle-all") return;
        toggleAll();
      },
      { capture: true }
    );
  } else {
    btn.addEventListener("click", toggleAll);
  }

  document.addEventListener(
    "toggle",
    (event) => {
      if (event.target.matches("#faq-accordion > details")) {
        syncFaqToggleButton();
      }
    },
    { capture: true }
  );
}

/* ---------- Lazy Video Fallback & Reduced-Motion Sync (lazy-load-video-and-audio) ---------- */
function initMediaOptimization() {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const syncReducedMotion = (prefersReduced) => {
    for (const video of document.querySelectorAll("video[autoplay]")) {
      if (prefersReduced) {
        video.removeAttribute("autoplay");
        video.pause();
      }
    }
  };
  syncReducedMotion(reducedMotionQuery.matches);
  reducedMotionQuery.addEventListener("change", (e) => syncReducedMotion(e.matches));

  const supportsLazyMedia = Object.hasOwn(HTMLMediaElement.prototype, "loading");
  if (!supportsLazyMedia) {
    const lazyMedia = document.querySelectorAll('video[loading="lazy"]');
    const mediaObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const media = entry.target;
          if (media.dataset.poster) {
            media.poster = media.dataset.poster;
            delete media.dataset.poster;
          }
          if (media.dataset.preload) {
            media.preload = media.dataset.preload;
            delete media.dataset.preload;
          }
          if (media.paused && media.readyState === 0) {
            media.load();
          }
          observer.unobserve(media);
        }
      },
      { rootMargin: "200px 0px" }
    );

    for (const media of lazyMedia) {
      if (media.hasAttribute("poster")) {
        media.dataset.poster = media.getAttribute("poster");
        media.removeAttribute("poster");
      }
      if (media.hasAttribute("preload") && media.getAttribute("preload") !== "none") {
        media.dataset.preload = media.getAttribute("preload");
      }
      media.preload = "none";
      mediaObserver.observe(media);
    }
  }
}

/* ---------- Scroll-Reveal Fallback (scroll-entry-exit-effects) ---------- */
function initScrollRevealFallback() {
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
}

/* ---------- Bootstrap ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initProTabs();
  initLightbox();
  initFaqControls();
  initMediaOptimization();
  initScrollRevealFallback();

  for (const btn of document.querySelectorAll("[data-lang-btn]")) {
    btn.addEventListener("click", () => {
      const targetLang = btn.dataset.langBtn;
      if (targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  }

  for (const btn of document.querySelectorAll("[data-hero-tab]")) {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.heroTab;
      if (targetTab !== currentHeroTab) {
        runViewTransition(() => updateHeroView(targetTab));
      }
    });
  }

  applyLanguage(currentLang, false);
});
