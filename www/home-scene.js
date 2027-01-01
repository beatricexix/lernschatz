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
      document.body.classList.toggle("ls-home-edge", home);
      if (lastNativeHome !== home) {
        bridge.setHomeVisible(home);
        lastNativeHome = home;
      }
    } catch (_) {}
  }

  function sync() {
    arrangeHeader();
    var home = isHomeVisible();
    document.body.classList.toggle("ls-scene-home", home);
    syncNativeBottom(home);
  }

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
      new MutationObserver(function () { sync(); }).observe(ph, { attributes: true, attributeFilter: ["style", "class"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.addEventListener("load", function () { sync(); });
})();
