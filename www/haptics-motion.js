(function () {
  "use strict";
  // LernSchatz v13: tap haptics (vibration feedback) + gentle icon animations.
  // Self-contained: observes the DOM, does not change game, billing, sign-in or lock logic.
  //  - Haptics: @capacitor/haptics impact LIGHT on taps of interactive elements,
  //    success/error notification on correct/wrong game answers, warning on locked padlocks.
  //    Fallback navigator.vibrate when the plugin is unavailable. Toggle "ls_haptics" (default on).
  //  - Animations: press effect, nav icon bounce on select, staggered pop-in, subtle idle float,
  //    padlock shake on locked levels. Idle loops are disabled for prefers-reduced-motion.

  var KEY = "ls_haptics";
  var LOG = [];
  function log(m) { try { LOG.push(Date.now() + " " + m); if (LOG.length > 200) LOG.shift(); } catch (_) {} }

  var enabled = true;
  try { enabled = localStorage.getItem(KEY) !== "off"; } catch (_) {}

  function lang() {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || navigator.language.slice(0, 2); } catch (_) {}
    return l;
  }
  // [vibration label, turn off, turn on]
  var T = {
    de: ["Vibration", "Vibration ausschalten", "Vibration einschalten"],
    en: ["Vibration", "Turn vibration off", "Turn vibration on"],
    fr: ["Vibration", "Désactiver la vibration", "Activer la vibration"],
    ro: ["Vibrație", "Oprește vibrația", "Pornește vibrația"],
    tr: ["Titreşim", "Titreşimi kapat", "Titreşimi aç"],
    pl: ["Wibracje", "Wyłącz wibracje", "Włącz wibracje"],
    ru: ["Вибрация", "Выключить вибрацию", "Включить вибрацию"],
    ar: ["الاهتزاز", "إيقاف الاهتزاز", "تشغيل الاهتزاز"],
    it: ["Vibrazione", "Disattiva vibrazione", "Attiva vibrazione"],
    es: ["Vibración", "Desactivar vibración", "Activar vibración"],
    uk: ["Вібрація", "Вимкнути вібрацію", "Увімкнути вібрацію"],
    fa: ["لرزش", "خاموش کردن لرزش", "روشن کردن لرزش"],
    sr: ["Vibracija", "Isključi vibraciju", "Uključi vibraciju"]
  };
  function txt(i) { return (T[lang()] || T.de)[i]; }

  // ---------------------------------------------------------------- haptics
  function plugin() {
    try {
      var C = window.Capacitor;
      if (C && typeof C.isNativePlatform === "function" && C.isNativePlatform() && C.Plugins && C.Plugins.Haptics) return C.Plugins.Haptics;
    } catch (_) {}
    return null;
  }
  function webVibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) {}
  }
  function call(method, opts, fallback) {
    if (!enabled) { log("skip " + method + " (off)"); return; }
    var H = plugin();
    if (H && typeof H[method] === "function") {
      try {
        var p = H[method](opts);
        if (p && p.catch) p.catch(function () { webVibrate(fallback); });
        log("haptics " + method + " " + JSON.stringify(opts));
        return;
      } catch (_) {}
    }
    webVibrate(fallback);
    log("vibrate fallback " + JSON.stringify(fallback));
  }
  function tap() { call("impact", { style: "LIGHT" }, 10); }
  function success() { call("notification", { type: "SUCCESS" }, [0, 14, 50, 14]); }
  function error() { call("notification", { type: "ERROR" }, [0, 30, 40, 30]); }
  function warning() { call("notification", { type: "WARNING" }, [0, 25, 50, 25]); }

  var INTERACTIVE = [
    "button", "[role=button]", "a[href]", "select", "summary", "label[for]",
    "input[type=checkbox]", "input[type=radio]", "input[type=button]", "input[type=submit]",
    ".card", ".chip", ".opt", ".ls-tile", ".ls-hg", ".sp-card", ".ls-lv-btn",
    "[data-t]", "[data-htile]", "[data-lvgame]", "[data-sv]", "[data-pdf]", "[data-gp]", "[data-tid]", "[data-free]", "[data-sub]",
    ".ls-avatar-opt", ".onb-av", "[data-avatar]"
  ].join(",");
  var LOCKED = ".ls-lv-btn.locked, .sp-card.sp-locked, .ls-card-locked, .sp-gchip";

  var lastFire = 0;
  function fire(kind) {
    var now = Date.now();
    if (now - lastFire < 40) { log("debounced " + kind); return; }
    lastFire = now;
    if (kind === "warning") warning();
    else if (kind === "success") success();
    else if (kind === "error") error();
    else tap();
  }

  // pointer tracking: a tap = pointerdown + pointerup without moving (scrolling never vibrates)
  var down = null;
  document.addEventListener("pointerdown", function (e) {
    if (e.isPrimary === false) return;
    var t = e.target && e.target.closest ? e.target.closest(INTERACTIVE) : null;
    down = t ? { el: t, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId } : null;
    if (t && !t.disabled) pressOn(t);
  }, true);
  document.addEventListener("pointermove", function (e) {
    if (!down || down.moved) return;
    if (Math.abs(e.clientX - down.x) > 10 || Math.abs(e.clientY - down.y) > 10) down.moved = true;
  }, true);
  document.addEventListener("pointercancel", function () { down = null; pressOffAll(); }, true);
  document.addEventListener("pointerup", function (e) {
    pressOffAll();
    var d = down; down = null;
    if (!d || d.moved || d.id !== e.pointerId) return;
    var t = e.target && e.target.closest ? e.target.closest(INTERACTIVE) : null;
    if (!t) return;
    if (!(t === d.el || d.el.contains(t) || t.contains(d.el))) return;
    if (t.disabled) return;
    var locked = t.closest(LOCKED);
    if (locked && locked.classList.contains("sp-gchip") && !locked.querySelector(".sp-glock")) locked = null;
    if (locked) { fire("warning"); shakePadlock(locked); return; }
    if (t.id === "lsHapticsBtn") {
      // turning ON gives a confirming tap; turning OFF stays silent
      if (!enabled) { setEnabled(true); fire("tap"); } else { fire("tap"); setEnabled(false); }
      return;
    }
    var gameOpt = t.closest("#spModalB .sp-opt");
    fire("tap");
    if (gameOpt) {
      setTimeout(function () {
        if (gameOpt.classList.contains("ok")) success();
        else if (gameOpt.classList.contains("bad")) error();
      }, 60);
    }
  }, true);

  // ---------------------------------------------------------------- toggle
  function vibSvg(off) {
    return '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">' +
      '<rect x="8" y="5" width="8" height="14" rx="2" fill="none" stroke="' + (off ? "#64748b" : "#b45309") + '" stroke-width="2"/>' +
      '<path d="M4.5 8.5c-1 2.2-1 4.8 0 7M19.5 8.5c1 2.2 1 4.8 0 7" fill="none" stroke="' + (off ? "#64748b" : "#b45309") + '" stroke-width="2" stroke-linecap="round"/>' +
      (off ? '<path d="M4 4l16 16" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>' : '') +
      '</svg>';
  }
  function updateToggleUi() {
    var b = document.getElementById("lsHapticsBtn");
    if (!b) return;
    b.innerHTML = '<img src="img/fluffy/' + (enabled ? "ui-vib-on" : "ui-vib-off") + '.webp" alt="" style="width:32px;height:32px;object-fit:contain;pointer-events:none">';
    b.classList.toggle("off", !enabled);
    var label = enabled ? txt(1) : txt(2);
    b.setAttribute("aria-label", txt(0) + ": " + label);
    b.setAttribute("aria-pressed", enabled ? "true" : "false");
    b.title = txt(0) + " – " + label;
  }
  function setEnabled(v) {
    enabled = !!v;
    try { localStorage.setItem(KEY, enabled ? "on" : "off"); } catch (_) {}
    updateToggleUi();
    log("haptics " + (enabled ? "on" : "off"));
  }
  function ensureToggle() {
    var m = document.getElementById("spModalMute");
    if (!m) return;
    if (document.getElementById("lsHapticsBtn")) { return; }
    var b = document.createElement("button");
    b.type = "button"; b.id = "lsHapticsBtn";
    m.parentNode.insertBefore(b, m);
    updateToggleUi();
  }

  // ---------------------------------------------------------------- animations
  function pressOn(t) {
    var el = t.closest(".sp-card") || t;
    if (el.matches && el.matches("select, input, label")) return;
    el.classList.add("ls-hx-press");
  }
  function pressOffAll() {
    var els = document.querySelectorAll(".ls-hx-press");
    for (var i = 0; i < els.length; i++) els[i].classList.remove("ls-hx-press");
  }
  function restart(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }
  function shakePadlock(el) {
    restart(el, "ls-hx-padshake");
    setTimeout(function () { el.classList.remove("ls-hx-padshake"); }, 500);
  }

  function popIn(container, selector) {
    if (!container) return;
    var els = container.querySelectorAll(selector);
    var n = Math.min(els.length, 24);
    for (var i = 0; i < els.length; i++) {
      els[i].style.setProperty("--ls-hx-d", (Math.min(i, 14) * 22) + "ms");
      restart(els[i], "ls-hx-pop");
    }
    setTimeout(function () {
      for (var j = 0; j < els.length; j++) { els[j].classList.remove("ls-hx-pop"); els[j].style.removeProperty("--ls-hx-d"); }
    }, 420 + n * 22);
  }

  var visible = {};
  function isShown(el) { return !!el && getComputedStyle(el).display !== "none"; }
  function checkScreens() {
    var screens = [
      ["home", document.getElementById("p-home"), ".ls-tile, .ls-hg, #lsContCard"],
      ["games", document.getElementById("p-games"), ".sp-card, .sp-gchip, .sp-sec-h"],
      ["sheets", document.getElementById("p-sheets"), "#gSheets .card, #fSubj .chip, #fGrade .chip"],
      ["tests", document.getElementById("p-tests"), "#gTests .card, #fTestSubj .chip, #fTestGrade .chip"],
      ["levels", document.getElementById("levelModal"), ".ls-lv-btn"]
    ];
    screens.forEach(function (s) {
      var el = s[1];
      var on = s[0] === "levels" ? (!!el && el.classList.contains("open")) : isShown(el);
      if (on && !visible[s[0]]) popIn(el, s[2]);
      visible[s[0]] = on;
    });
    ensureToggle();
  }

  // nav: gentle bounce of the icon of the tab that becomes active
  function bindNav() {
    var nav = document.querySelector(".nav");
    if (!nav) return;
    var mo = new MutationObserver(function (muts) {
      muts.forEach(function (mu) {
        var b = mu.target;
        if (b.classList && b.classList.contains("active") && mu.oldValue && !/\bactive\b/.test(mu.oldValue)) {
          restart(b, "ls-hx-navbounce");
          setTimeout(function () { b.classList.remove("ls-hx-navbounce"); }, 520);
        }
      });
    });
    nav.querySelectorAll("button").forEach(function (b) { mo.observe(b, { attributes: true, attributeFilter: ["class"], attributeOldValue: true }); });
  }

  var css = [
    /* v13: bar-less floating bottom menu - only the fluffy icons (+ legible labels) float over the content */
    ".nav{background:transparent !important;border:none !important;border-top:none !important;box-shadow:none !important;border-radius:0 !important;pointer-events:none;padding:2px 6px calc(4px + env(safe-area-inset-bottom,0px)) !important;min-height:0 !important}",
    "body.ny-theme .nav{background:transparent !important;border:none !important;border-top:none !important;box-shadow:none !important}",
    ".nav button{position:relative;pointer-events:auto;background:none !important;background-color:transparent !important;background-image:none !important;box-shadow:none !important;min-height:78px !important;padding:60px 2px 2px !important;font-size:12.5px !important;color:#1e293b !important;text-shadow:0 0 2px #fff,0 0 3px #fff,0 0 5px rgba(255,255,255,.95),0 0 8px rgba(255,255,255,.85)}",
    ".nav button.active,.nav button:active{background:none !important;background-color:transparent !important;background-image:none !important;box-shadow:none !important}",
    ".nav button.active{color:#0f766e !important}",
    "body.ny-theme .nav button.active{background:none !important;background-color:transparent !important;box-shadow:none !important;color:#92400e !important}",
    ".nav button::before{content:\"\";position:absolute;left:50%;top:2px;width:56px;height:56px;margin-left:-28px;background:var(--navico) center/contain no-repeat;pointer-events:none;transform:translate3d(0,0,0);filter:drop-shadow(0 5px 5px rgba(15,23,42,.32));transition:width .2s ease,height .2s ease,margin .2s ease,filter .2s ease}",
    ".nav button.active::before{top:-4px;width:66px;height:66px;margin-left:-33px;filter:drop-shadow(0 0 7px rgba(255,255,255,.95)) drop-shadow(0 0 12px rgba(45,212,191,.75)) drop-shadow(0 6px 6px rgba(15,23,42,.34))}",
    "body.ny-theme .nav button.active::before{filter:drop-shadow(0 0 7px rgba(255,255,255,.95)) drop-shadow(0 0 12px rgba(251,191,36,.85)) drop-shadow(0 6px 6px rgba(15,23,42,.34))}",
    "@keyframes lsHxNavFloat{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-4px,0)}}",
    ".nav button::before{animation:lsHxNavFloat 3.6s ease-in-out infinite}",
    ".nav button:nth-child(2)::before{animation-delay:-.7s}.nav button:nth-child(3)::before{animation-delay:-1.4s}.nav button:nth-child(4)::before{animation-delay:-2.1s}.nav button:nth-child(5)::before{animation-delay:-2.8s}",
    "@keyframes lsHxNavBounce{0%{transform:translate3d(0,0,0) scale(1)}30%{transform:translate3d(0,-10px,0) scale(1.05)}55%{transform:translate3d(0,2px,0) scale(0.94)}75%{transform:translate3d(0,-4px,0) scale(1.04)}100%{transform:translate3d(0,0,0) scale(1)}}",
    ".nav button.ls-hx-navbounce::before{animation:lsHxNavBounce .5s cubic-bezier(.34,1.4,.64,1),lsHxNavFloat 3.6s ease-in-out infinite}",
    /* soft borderless fade behind the floating menu; does not block taps */
    ".nav{isolation:isolate}",
    ".nav::before{content:'';position:absolute;left:0;right:0;bottom:0;top:-38px;z-index:-1;pointer-events:none;background:linear-gradient(to bottom,rgba(247,250,249,0) 0%,rgba(247,250,249,.78) 25%,rgba(247,250,249,.98) 45%,#f7faf9 72%,#f7faf9 100%)}",
    "body.ny-theme .nav::before{background:linear-gradient(to bottom,rgba(254,252,232,0) 0%,rgba(254,252,232,.78) 25%,rgba(254,252,232,.98) 45%,#fefce8 72%,#fefce8 100%)}",
    /* keep scroll content clear of the floating icons */
    "body{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px)) !important}",
    ".toast{bottom:calc(96px + env(safe-area-inset-bottom,0px)) !important}",
    "@media (orientation:portrait) and (min-height:521px){#lsHomeShell{height:calc(100dvh - 64px - env(safe-area-inset-bottom, 0px)) !important}#lsHomeScroll{padding-bottom:120px !important}}",
    /* press effect */
    ".ls-hx-press{transform:scale(0.92) !important;transition:transform .08s ease !important}",
    ".nav button.ls-hx-press{transform:none !important}",
    ".nav button.ls-hx-press::before{transform:scale(0.9) !important}",
    ".nav button,.ls-tile,.ls-hg,.sp-card,.ls-lv-btn,.sp-opt,.opt,.chip,.btn,button.ls-prof-btn2,#lsHapticsBtn{transition:transform .18s cubic-bezier(.34,1.56,.64,1),box-shadow .18s ease}",
    /* staggered pop-in */
    "@keyframes lsHxPop{0%{opacity:1;transform:translate3d(0,10px,0) scale(0.94)}70%{opacity:1;transform:translate3d(0,-2px,0) scale(1.02)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}",
    ".ls-hx-pop{animation:lsHxPop .32s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--ls-hx-d,0ms)}",
    /* subtle idle float of icons (transform only) */
    "@keyframes lsHxFloat{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(0,-3px,0) rotate(1.5deg)}}",
    ".ls-tile img,.sp-card .sp-ico,.sp-sec-h img,.ls-cont-l>img{animation:lsHxFloat 3.8s ease-in-out infinite;will-change:transform}",
    ".ls-tiles .ls-tile:nth-child(2) img,.sp-grid .sp-card:nth-child(2n) .sp-ico{animation-delay:-1.2s}",
    ".ls-tiles .ls-tile:nth-child(3) img,.sp-grid .sp-card:nth-child(3n) .sp-ico{animation-delay:-2.3s}",
    ".ls-tiles .ls-tile:nth-child(4) img{animation-delay:-3s}",
    /* padlock shake */
    "@keyframes lsHxPad{0%,100%{transform:translate3d(0,0,0) rotate(0)}20%{transform:translate3d(-3px,0,0) rotate(-10deg)}40%{transform:translate3d(3px,0,0) rotate(10deg)}60%{transform:translate3d(-2px,0,0) rotate(-6deg)}80%{transform:translate3d(2px,0,0) rotate(6deg)}}",
    ".ls-hx-padshake .ls-lv-pad,.ls-hx-padshake .sp-lock img,.ls-hx-padshake .ls-lock-badge img,.ls-hx-padshake .sp-glock{display:inline-block;animation:lsHxPad .42s ease}",
    /* vibration toggle, same 3D style as the sound toggle */
    "#lsHapticsBtn{flex:0 0 auto;width:52px;height:52px;min-width:48px;min-height:48px;border:none;border-radius:50%;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#ffffff,#fef3c7);box-shadow:0 4px 0 #fcd34d,0 6px 10px rgba(0,0,0,.18);-webkit-tap-highlight-color:transparent}",
    "#lsHapticsBtn.off{background:linear-gradient(180deg,#f1f5f9,#e2e8f0);box-shadow:0 4px 0 #cbd5e1,0 6px 10px rgba(0,0,0,.18)}",
    "@media(prefers-reduced-motion:reduce){.ls-tile img,.sp-card .sp-ico,.sp-sec-h img,.ls-cont-l>img,.nav button::before,.nav button.ls-hx-navbounce::before{animation:none !important}.ls-hx-pop{animation:none !important}}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById("ls-haptics-motion-css")) return;
    var s = document.createElement("style"); s.id = "ls-haptics-motion-css"; s.textContent = css;
    document.head.appendChild(s);
  }

  function labelNav() {
    var btns = document.querySelectorAll(".nav button[data-t]");
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || "").replace(/^[\s\p{S}\p{P}]+/u, "").trim();
      if (t) btns[i].setAttribute("aria-label", t);
    }
  }

  function init() {
    injectCss();
    bindNav();
    labelNav();
    window.addEventListener("lernschatz:langchange", function () { setTimeout(labelNav, 0); });
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; try { checkScreens(); } catch (e) { log("check error " + e); } }, 30);
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
    window.addEventListener("lernschatz:langchange", updateToggleUi);
    checkScreens();
  }

  window.LSHaptics = {
    isEnabled: function () { return enabled; },
    setEnabled: setEnabled,
    log: function () { return LOG.slice(); },
    hasPlugin: function () { return !!plugin(); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
