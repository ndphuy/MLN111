// ── CUSTOM CURSOR ──
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;

// Motion / capability flags
const prefersReducedMotion =
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  if (cursor) {
    // Only update cursor position for non-touch and when motion is allowed
    if (!isTouchDevice && !prefersReducedMotion) {
      cursor.style.left = mx + "px";
      cursor.style.top = my + "px";
    }
  }
});

// Smoothly follow cursor with ring
// Smoothly follow cursor with ring (use RAF; skip on touch/reduced-motion)
function animateRing() {
  if (isTouchDevice || prefersReducedMotion) return;
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  if (ring) {
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
  }
  requestAnimationFrame(animateRing);
}
requestAnimationFrame(animateRing);

// ── PROGRESS BAR ──
const progress = document.getElementById("progress");
let latestScrollY = window.scrollY || 0;
window.addEventListener("scroll", () => {
  latestScrollY = window.scrollY;
});

// ── PARALLAX HERO (RAF loop)
const hero = document.getElementById("scene-hero");
const mtnFar = document.querySelector(".mtn-far");
const mtnMid = document.querySelector(".mtn-mid");
const mtnNear = document.querySelector(".mtn-near");
const mtnFore = document.querySelector(".mtn-fore");
const moonEl = document.querySelector(".moon");
const atmosEl = document.querySelector(".atmos");
const starsEl = document.querySelector(".stars");
const silhouette = document.querySelector(".silhouette");

let heroHeight = (hero && hero.offsetHeight) || window.innerHeight;
window.addEventListener("resize", () => {
  heroHeight = (hero && hero.offsetHeight) || window.innerHeight;
});

// Mouse position for parallax (normalized -1 to 1)
let mouseNX = 0,
  mouseNY = 0;
window.addEventListener("mousemove", (e) => {
  if (isTouchDevice || prefersReducedMotion) return;
  mouseNX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseNY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function rafUpdate() {
  // Progress bar smoothing
  if (progress) {
    const pct =
      (latestScrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progress.style.width = pct + "%";
  }

  if (hero && !prefersReducedMotion) {
    const scrollY = latestScrollY;
    const p = Math.min(scrollY / heroHeight, 1);

    // compute offsets
    const ox = mouseNX * 12; // horizontal parallax multiplier
    const oy = mouseNY * 8; // vertical parallax multiplier

    if (mtnFar)
      mtnFar.style.transform = `translate3d(${ox * 0.5}px, ${scrollY * 0.08}px, 0)`;
    if (mtnMid)
      mtnMid.style.transform = `translate3d(${ox * 0.9}px, ${scrollY * 0.15}px, 0)`;
    if (mtnNear)
      mtnNear.style.transform = `translate3d(${ox * 1.4}px, ${scrollY * 0.25}px, 0)`;
    if (mtnFore)
      mtnFore.style.transform = `translate3d(${ox * 1.8}px, ${scrollY * 0.35}px, 0)`;

    if (moonEl)
      moonEl.style.transform = `translate3d(${ox * 0.6}px, ${-scrollY * 0.2 + oy}px, 0)`;
    if (starsEl) starsEl.style.opacity = Math.max(0, 1 - p * 1.5);
    if (atmosEl)
      atmosEl.style.transform = `translateX(-50%) translateY(${scrollY * 0.1}px)`;

    const heroContent = hero.querySelector(".hero-content");
    if (heroContent) {
      heroContent.style.transform = `translate3d(${ox * 0.8}px, ${scrollY * 0.3}px, 0)`;
      // Reduce fade multiplier so text stays visible longer while scrolling
      heroContent.style.opacity = Math.max(0, 1 - p * 1.7);
    }

    if (silhouette)
      silhouette.style.transform = `translateX(-50%) translateY(${scrollY * 0.4}px)`;
  }

  requestAnimationFrame(rafUpdate);
}
requestAnimationFrame(rafUpdate);

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
);

revealEls.forEach((el) => observer.observe(el));

// ── ANALYSIS CARD REDESIGN INTERACTION ──
const analysisContainer = document.querySelector(".analysis-container");
const analysisGrid = document.querySelector(".analysis-grid");
const analysisCards = document.querySelectorAll(".analysis-card");
const detailPane = document.querySelector(".analysis-detail-pane");

let fadeTimeout = null;

function resetAnalysis() {
  if (analysisContainer) {
    analysisContainer.classList.remove("has-active");
  }
  analysisCards.forEach((c) => {
    c.classList.remove("state-a", "state-b", "state-c");
    c.setAttribute("aria-expanded", "false");
  });
  if (detailPane) {
    detailPane.classList.add("detail-fade-out");
    if (fadeTimeout) clearTimeout(fadeTimeout);
    fadeTimeout = setTimeout(() => {
      detailPane.innerHTML = "";
      detailPane.classList.remove("detail-fade-out");
    }, 200);
  }
}

if (analysisGrid) {
  const cardsArray = Array.from(analysisCards);

  analysisGrid.addEventListener("click", (e) => {
    const clickedCard = e.target.closest(".analysis-card");
    if (!clickedCard) return;

    const clickedIndex = cardsArray.indexOf(clickedCard);
    if (clickedIndex === -1) return;

    // Check if clicked card is already active
    if (clickedCard.classList.contains("state-a")) {
      resetAnalysis();
      return;
    }

    // Apply rotation logic and visual states
    cardsArray.forEach((card, i) => {
      card.classList.remove("state-a", "state-b", "state-c");
      const diff = (i - clickedIndex + 3) % 3;
      if (diff === 0) {
        card.classList.add("state-a");
        card.setAttribute("aria-expanded", "true");
      } else if (diff === 1) {
        card.classList.add("state-b");
        card.setAttribute("aria-expanded", "false");
      } else {
        card.classList.add("state-c");
        card.setAttribute("aria-expanded", "false");
      }
    });

    // Handle detail pane rendering with transition and race-condition safety
    if (analysisContainer) {
      analysisContainer.classList.add("has-active");
    }

    if (detailPane) {
      if (fadeTimeout) clearTimeout(fadeTimeout);
      detailPane.classList.add("detail-fade-out");

      fadeTimeout = setTimeout(() => {
        const cardTitle = clickedCard.querySelector(".card-title")?.innerHTML || "";
        const cardNumText = clickedCard.querySelector(".card-num")?.textContent || `0${clickedIndex + 1}`;
        const cardBodies = clickedCard.querySelectorAll(".card-body");
        
        let bodyHtml = "";
        cardBodies.forEach(p => {
          bodyHtml += `<p class="detail-body">${p.innerHTML}</p>`;
        });

        detailPane.innerHTML = `
          <div class="analysis-detail-content">
            <div class="detail-num">${cardNumText}</div>
            ${bodyHtml}
          </div>
        `;

        detailPane.classList.remove("detail-fade-out");
      }, 200);
    }
  });

  analysisGrid.addEventListener("keydown", (e) => {
    const active = document.activeElement;
    if (!active || !active.classList.contains("analysis-card")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      active.click();
    }
  });
}

// Global Escape key handler for reset
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    resetAnalysis();
  }
});

// ── SCENE 5 VIEWPOINTS INTERACTION ──
const viewPanels = document.querySelectorAll(".view-panel");
viewPanels.forEach((panel) => {
  panel.addEventListener("click", () => {
    panel.classList.toggle("expanded");
    const isExpanded = panel.classList.contains("expanded");
    panel.setAttribute("aria-expanded", isExpanded ? "true" : "false");
  });

  panel.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      panel.click();
    }
  });
});

// ── SCENE 5 CONCLUSION INTERACTION ──
const conclusionBtn = document.querySelector(".views-conclusion-btn");
const conclusionContent = document.querySelector(".views-conclusion-content");

if (conclusionBtn && conclusionContent) {
  conclusionBtn.addEventListener("click", () => {
    conclusionContent.classList.toggle("expanded");
    const isExpanded = conclusionContent.classList.contains("expanded");
    conclusionBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
  });

  conclusionBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      conclusionBtn.click();
    }
  });
}

// ── CURSOR HOVER STATES & KEYBOARD HANDLING ──
// Hide decorative cursor on touch devices or when reduced-motion is preferred
if (isTouchDevice || prefersReducedMotion) {
  if (cursor) cursor.style.display = "none";
  if (ring) ring.style.display = "none";
} else {
  // pointerover to detect interactive elements (links, buttons, items with data-cursor)
  document.addEventListener("pointerover", (e) => {
    const target = e.target.closest(
      '[data-cursor], a, button, [role="button"]',
    );
    if (target && cursor) cursor.classList.add("cursor--hover");
    if (target && ring) ring.classList.add("cursor-ring--hover");
  });

  document.addEventListener("pointerout", (e) => {
    const related = e.relatedTarget;
    // remove hover when pointer leaves interactive elements
    if (cursor) cursor.classList.remove("cursor--hover");
    if (ring) ring.classList.remove("cursor-ring--hover");
  });

  // keyboard navigation: when Tab is pressed, hide the custom cursor and reveal native focus
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      document.body.classList.add("keyboard-navigation");
      if (cursor) cursor.style.display = "none";
      if (ring) ring.style.display = "none";
    }
  });
  document.addEventListener("mousedown", () => {
    document.body.classList.remove("keyboard-navigation");
    if (cursor) cursor.style.display = "";
    if (ring) ring.style.display = "";
  });
}
