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

let adsgramController = null;

function getAdsgramController(blockId, debug = false) {
  if (!blockId || !window.Adsgram || typeof window.Adsgram.init !== "function") {
    return null;
  }
  if (!adsgramController) {
    adsgramController = window.Adsgram.init({
      blockId: String(blockId),
      debug: Boolean(debug),
      debugConsole: Boolean(debug)
    });
  }
  return adsgramController;
}

async function handleWatchAd() {
  const btn = document.getElementById("watch-ad-btn");
  if (btn) btn.disabled = true;

  try {
    const cfgRes = await fetch("/api/config").catch(() => null);
    const cfg = cfgRes && cfgRes.ok ? await cfgRes.json().catch(() => ({})) : {};
    const controller = getAdsgramController(cfg.adsgramBlockId, cfg.adsgramDebug);

    if (controller) {
      await controller.show();
    }

    const res = await fetch("/api/ad/claim", {
      method: "POST",
      headers: { "X-Telegram-Init-Data": getInitData() }
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && typeof data.triesLeft === "number") {
      state.triesLeft = data.triesLeft;
      document.getElementById("tries-left").textContent = String(state.triesLeft);
      await loadMembersAndLeaderboard();
    }
  } catch (err) {
    console.warn("AdsGram ad skipped or failed:", err);
  } finally {
    if (btn) btn.disabled = false;
  }
}
