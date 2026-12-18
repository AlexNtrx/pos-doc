"use strict";

// Fullscreen is optional. Every section and diagram works without JavaScript.
const fullscreen = document.querySelector("#fullscreen");
const status = document.querySelector("#status");
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else status.textContent = "Selaimesi ei tue koko näyttöä.";
  } catch {
    status.textContent = "Koko näyttöä ei voitu avata.";
  }
}
fullscreen.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", () => {
  const label = document.fullscreenElement ? "Poistu koko näytöstä" : "Koko näyttö";
  fullscreen.setAttribute("aria-label", label);
  fullscreen.querySelector(".fullscreen-label").textContent = label;
});
document.addEventListener("keydown", event => {
  if (event.key.toLowerCase() === "f" && !event.ctrlKey && !event.metaKey && !event.altKey && !event.repeat) {
    event.preventDefault();
    toggleFullscreen();
  }
});

// Reveal each heading, diagram or card as it enters the viewport. The effect runs once.
function setupScrollReveal() {
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll([
    ".hero-text", ".hero-figure", ".section-heading",
    ".feature-grid > article", ".architecture", ".security-band",
    ".workflow-card", ".expanded-db", ".insight", ".technical-card",
    ".subheading", ".compact-roles", ".manual-flow", ".manual-table-wrap",
    ".repo-card", ".demo-strip", ".source-note"
  ].join(","));

  const reveal = target => {
    target.classList.add("is-visible");
    observer.unobserve(target);
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, {root: null, rootMargin: "0px 0px -5% 0px", threshold: 0});

  targets.forEach(target => {
    target.classList.add("reveal");
    observer.observe(target);
  });
  document.documentElement.classList.add("reveal-ready");

  // If a keyboard user focuses a link before scrolling, show its containing card immediately.
  document.addEventListener("focusin", event => {
    const target = event.target.closest(".reveal");
    if (target) reveal(target);
  });
}
setupScrollReveal();
