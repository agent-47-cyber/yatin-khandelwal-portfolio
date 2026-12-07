import { load } from "@fingerprintjs/botd";

(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const ALLOWED_HOSTS = [
    "yatin-khandelwal-portfolio.pages.dev",
    "aishwarya-maheshwari.pages.dev",
    "khandelwalyatin2.workers.dev",
    "localhost",
    "127.0.0.1",
  ];

  const host = (window.location.hostname || "").toLowerCase();
  const hostAllowed = ALLOWED_HOSTS.some(
    (h) => host === h || host.endsWith("." + h)
  );

  const lockViewport = (reason) => {
    try {
      if (window.__tsushimaFx && typeof window.__tsushimaFx.destroyPortfolioFx === "function") {
        window.__tsushimaFx.destroyPortfolioFx();
      }
    } catch (_) {}
    try {
      document.documentElement.style.overflow = "hidden";
      document.body.innerHTML =
        '<main style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#110E0D;color:#F8F2EA;font-family:monospace;padding:24px;text-align:center;">' +
        '<div style="max-width:460px;border:1px solid rgba(201,142,39,0.45);padding:32px;background:#171211;">' +
        '<p style="color:#B52328;letter-spacing:0.24em;font-size:11px;margin:0 0 12px;">SHINOBI DEFENSE // ACCESS RESTRICTED</p>' +
        '<h1 style="font-size:22px;letter-spacing:0.12em;margin:0 0 12px;color:#F8F2EA;">INSPECTION BLOCKED</h1>' +
        '<p style="font-size:12px;line-height:1.6;color:#A89E91;margin:0;">' +
        reason +
        "</p></div></main>";
    } catch (_) {}
  };

  // 1. Domain & iframe anti-cloning / anti-clickjacking lock
  if (!hostAllowed) {
    lockViewport("Unauthorized mirror or cloned host detected.");
    return;
  }
  try {
    if (window.self !== window.top) {
      lockViewport("Embedded frame inspection is disabled.");
      return;
    }
  } catch (_) {
    lockViewport("Embedded frame inspection is disabled.");
    return;
  }

  // 2. Keyboard & context-menu anti-inspect deterrence (preserves form inputs & katana clicks)
  document.addEventListener(
    "contextmenu",
    (ev) => {
      const t = ev.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      ev.preventDefault();
    },
    true
  );

  document.addEventListener(
    "dragstart",
    (ev) => {
      if (ev.target && ev.target.tagName === "IMG") {
        ev.preventDefault();
      }
    },
    true
  );

  document.addEventListener(
    "keydown",
    (ev) => {
      const k = (ev.key || "").toLowerCase();
      const ctrlOrMeta = ev.ctrlKey || ev.metaKey;
      const isInspectKey =
        ev.key === "F12" ||
        (ctrlOrMeta && ev.shiftKey && (k === "i" || k === "j" || k === "c" || k === "k")) ||
        (ctrlOrMeta && (k === "u" || k === "s"));
      if (isInspectKey) {
        ev.preventDefault();
        ev.stopPropagation();
        return false;
      }
    },
    true
  );

  // 3. Real-time BotD + headless automation / scraper detection
  const hasAutomationGlobals = () => {
    try {
      return Boolean(
        navigator.webdriver ||
          window.__playwright__binding__ ||
          window.__pwInitScripts ||
          window._phantom ||
          window.callPhantom ||
          window.__nightmare ||
          document.documentElement.getAttribute("webdriver")
      );
    } catch (_) {
      return false;
    }
  };

  if (hasAutomationGlobals()) {
    lockViewport("Automated browser or scraping runtime detected.");
    return;
  }

  load()
    .then((botd) => botd.detect())
    .then((result) => {
      if (result && result.bot) {
        lockViewport("Automated headless client detected by BotD.");
      }
    })
    .catch(() => {});

  // 4. Docked DevTools viewport delta guard (desktop fine-pointer only)
  const checkDockedDevtools = () => {
    try {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const wDiff = Math.abs(window.outerWidth - window.innerWidth);
      const hDiff = Math.abs(window.outerHeight - window.innerHeight);
      if (wDiff > 220 || hDiff > 220) {
        // Trigger subtle runtime trap without harming normal zoomed mobile/tablet browsers
        // eslint-disable-next-line no-debugger
        debugger;
      }
    } catch (_) {}
  };
  window.setInterval(checkDockedDevtools, 3500);
})();
