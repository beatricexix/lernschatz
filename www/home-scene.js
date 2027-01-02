/* LernSchatz Home scene redesign: moves the existing legal links and language selector
   into the top bar while the Home tab is visible, and toggles body.ls-scene-home.
   Elements are MOVED (not cloned), so every existing id, listener and i18n update keeps working.
   On the other tabs they are put back where the app originally placed them. */
(function () {
  "use strict";

  var homeSpots = {};

  function isHomeVisible() {
    var ph = document.getElementById("p-home");
    if (!ph) return false;
    if (ph.style.display === "none") return false;
    try { return getComputedStyle(ph).display !== "none"; } catch (_) { return true; }
  }

  function remember(el) {
    if (el && el.id && !homeSpots[el.id]) homeSpots[el.id] = { parent: el.parentNode, next: el.nextSibling };
  }

  function restore(el) {
    var spot = el && el.id ? homeSpots[el.id] : null;
    if (!el || !spot || !spot.parent) return;
    if (el.parentNode === spot.parent) return;
    if (spot.next && spot.next.parentNode === spot.parent) spot.parent.insertBefore(el, spot.next);
    else spot.parent.appendChild(el);
  }

  function langBar() {
    var lang = document.getElementById("lang");
    return lang ? lang.closest(".ls-lang-bar, .panel") : null;
  }

  function arrangeHeader() {
    var hdr = document.querySelector("header .hdr");
    if (!hdr) return;

    if (!isHomeVisible()) {
      restore(langBar());
      restore(document.getElementById("legalFooter"));
      return;
    }

    var badges = hdr.querySelector(".badges");
    var title = hdr.querySelector("strong");

    var left = hdr.querySelector(".ls-scene-left");
    if (!left) {
      left = document.createElement("div");
      left.className = "ls-scene-left";
      hdr.insertBefore(left, hdr.firstChild);
    }
    var legal = document.getElementById("legalFooter");
    if (legal && legal.parentNode !== left) { remember(legal); left.appendChild(legal); }
    if (title && title.parentNode !== left) left.appendChild(title);

    var bar = langBar();
    if (bar && bar.parentNode !== hdr) {
      if (!bar.id) bar.id = "lsSceneLangBar";
      remember(bar);
      if (badges) hdr.insertBefore(bar, badges);
      else hdr.appendChild(bar);
    }
  }

  var lastNativeHome = null;
  function syncNativeBottom(home) {
    var bridge = window.LernSchatzHomeScene;
    if (!bridge) return;
    try {
      var inset = home ? (Number(bridge.getBottomInset()) || 0) : 0;
      document.body.style.setProperty("--ls-home-bottom-inset", inset + "px");
      var topInset = home && typeof bridge.getTopInset === "function" ? (Number(bridge.getTopInset()) || 0) : 0;
      document.body.style.setProperty("--ls-home-top-inset", topInset + "px");
      document.body.classList.toggle("ls-home-edge", home);
      if (lastNativeHome !== home) {
        bridge.setHomeVisible(home);
        lastNativeHome = home;
      }
    } catch (_) {}
  }

  var wasHome = false;

  function lockHomeScroll() {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    [".wrap", "#home", "#p-home", "#lsHomeShell", "#lsHomeScroll"].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) { el.scrollTop = 0; el.scrollLeft = 0; }
    });
  }

  function sync() {
    if (!document.body) return;
    arrangeHeader();
    var home = isHomeVisible();
    document.body.classList.toggle("ls-scene-home", home);
    document.documentElement.classList.toggle("home-scene-active", home);
    document.body.classList.toggle("home-scene-active", home);
    if (home && !wasHome) lockHomeScroll();
    wasHome = home;
    syncNativeBottom(home);
  }

  var overlaySelector = '.modal, .overlay, .popup, .sheet, .dialog, dialog[open], [role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="listbox"], [role="menu"], .dropdown, select, textarea, #lsTermsGate, #lsGradePick, #lsScanModal, #lsTestModal, .ls-sub-modal, .v7-overlay, .lsf-pg.is-fixed';

  function isLockedHomeElement(el) {
    return el === document.documentElement || el === document.body ||
      el.classList.contains("wrap") || ["home", "p-home", "lsHomeShell", "lsHomeScroll"].indexOf(el.id) !== -1;
  }

  function allowsOverlayScrolling(target) {
    var el = target && target.nodeType === 1 ? target : target && target.parentElement;
    while (el && el !== document.documentElement && el !== document.body) {
      if (!isLockedHomeElement(el)) {
        var s = getComputedStyle(el);
        if (!el.hidden && s.display !== "none" && s.visibility !== "hidden" && el.getAttribute("aria-hidden") !== "true") {
          if (el.matches(overlaySelector)) return true;
          // Custom fixed overlays opened from Home (excluding navigation and toasts).
          if (s.position === "fixed" && !el.closest(".nav, .toast, #lsMonsterLayer")) return true;
          if ((s.overflowY === "auto" || s.overflowY === "scroll") && el.scrollHeight > el.clientHeight) return true;
          if ((s.overflowX === "auto" || s.overflowX === "scroll") && el.scrollWidth > el.clientWidth) return true;
        }
      }
      el = el.parentElement;
    }
    return false;
  }

  function preventHomeScrolling(e) {
    if (!document.body || !document.body.classList.contains("home-scene-active")) return;
    if (!isHomeVisible()) { sync(); return; }
    if (allowsOverlayScrolling(e.target)) return;
    if (e.cancelable) e.preventDefault();
  }

  document.addEventListener("touchmove", preventHomeScrolling, { passive: false });
  document.addEventListener("wheel", preventHomeScrolling, { passive: false });
  document.addEventListener("scroll", function (e) {
    if (!document.body || !document.body.classList.contains("home-scene-active") || !isHomeVisible()) return;
    var el = e.target === document ? document.scrollingElement : e.target;
    if (el && el.nodeType === 1 && isLockedHomeElement(el)) {
      if (el.scrollTop) el.scrollTop = 0;
      if (el.scrollLeft) el.scrollLeft = 0;
    }
  }, true);

  function init() {
    sync();
    [0, 60, 250, 800, 1800].forEach(function (ms) { setTimeout(sync, ms); });
    document.addEventListener("click", function () { setTimeout(sync, 0); setTimeout(sync, 80); }, true);
    window.addEventListener("popstate", function () { setTimeout(sync, 0); });
    window.addEventListener("lernschatz:langchange", function () { setTimeout(sync, 0); });
    window.addEventListener("lernschatz:insets", sync);
    window.addEventListener("resize", function () { setTimeout(sync, 0); });
    var ph = document.getElementById("p-home");
    if (ph && window.MutationObserver) {
      new MutationObserver(function () { sync(); }).observe(ph, { attributes: true, attributeFilter: ["style", "class", "hidden"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.addEventListener("load", function () { sync(); });
})();
