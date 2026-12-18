// splash-bg.js — Uses your GitHub image URL for the splash screen background
export const SPLASH_BG_CONFIG = {
  imageUrl: "https://raw.githubusercontent.com/full-submit/employer99.github.io/refs/heads/main/1797590674120.jpg",
  overlayColor: "rgba(6, 14, 34, 0.72)",
  position: "center center",
  size: "cover",
  repeat: "no-repeat"
};

export function applySplashBackground(targetId = "splash-screen") {
  const el = document.getElementById(targetId);
  if (!el) return;

  el.style.backgroundImage = `linear-gradient(${SPLASH_BG_CONFIG.overlayColor}, ${SPLASH_BG_CONFIG.overlayColor}), url("${SPLASH_BG_CONFIG.imageUrl}")`;
  el.style.backgroundPosition = SPLASH_BG_CONFIG.position;
  el.style.backgroundSize = SPLASH_BG_CONFIG.size;
  el.style.backgroundRepeat = SPLASH_BG_CONFIG.repeat;
}

if (typeof window !== "undefined") {
  window.SPLASH_BG_CONFIG = SPLASH_BG_CONFIG;
  window.applySplashBackground = applySplashBackground;
  document.addEventListener("DOMContentLoaded", () => applySplashBackground("splash-screen"));
}