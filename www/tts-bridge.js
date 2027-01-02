/* LernSchatz – universal TTS helper (window.LernSchatzTTS)
   Android app: native android.speech.tts.TextToSpeech via window.LernSchatzTTSNative
                (fallback: @capacitor-community/text-to-speech plugin).
   Browser/desktop: window.speechSynthesis.
   Play/Stop toggle: tapping the Listen/Anhören button (or word tile) that is currently
   speaking stops the audio. Speech also stops on any navigation / context switch
   (bottom tabs, subject, grade, card header, modal close, test next/prev/finish),
   when the app goes to the background, and when the native engine reports onDone/onStop.
   Also unlocks/keeps HTMLAudioElement playback working inside the Android WebView. */
(function () {
  "use strict";
  if (window.LernSchatzTTS && window.LernSchatzTTS.__ls) return;

  function log(m) { try { console.log("[LernSchatzTTS] " + m); } catch (_) {} }
  function nativeBridge() {
    try {
      var n = window.LernSchatzTTSNative;
      if (n && typeof n.speak === "function") return n;
    } catch (_) {}
    return null;
  }
  function capPlugin() {
    try {
      var C = window.Capacitor;
      if (C && typeof C.isNativePlatform === "function" && C.isNativePlatform() && C.Plugins && C.Plugins.TextToSpeech) return C.Plugins.TextToSpeech;
    } catch (_) {}
    return null;
  }
  function isNativeApp() {
    try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (_) { return false; }
  }

  var gen = 0;
  var activeEl = null;
  var clearTimer = null;
  var isSpeaking = false;
  var currentUtteranceId = "";
  var lastClick = null; // { target, t }

  // Listen / Anhören / Vorlesen buttons: label becomes "⏹ Stop" while speaking.
  var LISTEN_SEL = ".wz-speak,.wk-audio-btn,.sp-replay,.tp-listen,.lst-listen-btn,[data-ls-listen],[data-wz-speak]";
  // Tap-to-Listen word tiles / option speakers: keep their word visible, but a second tap still stops.
  var TILE_SEL = ".wz-say,[data-wz-say],[data-spk-opt],[data-ls-say]";
  var SPEAK_SEL = LISTEN_SEL + "," + TILE_SEL;
  // Navigation / context switches that must silence speech immediately.
  var NAV_SEL = [
    ".nav button", ".nav-btn", ".bnav button", "[data-tab]", "[data-nav]", "[data-t]", "#nav button",
    "[data-ws]", "[data-gs]", "[data-ts]", "[data-f-subj]", "#fGameSubj button", "#fTestSubj button", ".wk-subj-btn", ".subj-chip",
    "[data-wg]", "[data-gg]", "[data-tg]", "[data-f-grade]", "#fGameGrade button", "#fTestGrade button", ".wk-grade-btn", ".grade-chip",
    ".wz-card > summary", ".wk-head", ".wk-card-hd", ".wk-toggle",
    ".modal-close", "#spModalX", "#lvModalX", ".tp-close", ".lst-close", "#lstCloseBtn", "[data-close]",
    ".tp-next", ".tp-prev", ".tp-finish", "#lstNextBtn", "#lstBackBtn", "#lstEvalBtn", ".lst-next", ".lst-back"
  ].join(",");

  function closest(el, sel) {
    try { return el && el.closest ? el.closest(sel) : null; } catch (_) { return null; }
  }
  function isListenButton(el) {
    if (!el || !el.matches) return false;
    try {
      if (el.matches(TILE_SEL)) return false;
      if (el.matches(LISTEN_SEL)) return true;
      if (el.tagName === "BUTTON") {
        var t = (el.textContent || "") + " " + (el.getAttribute("aria-label") || "") + " " + (el.getAttribute("title") || "");
        return /Anhören|Listen|Vorlesen|Ascultă|Écouter|Escuchar|Ascolta|Dinle/i.test(t);
      }
    } catch (_) {}
    return false;
  }

  function setActive(el) {
    clearActive();
    if (!el || !el.classList) return;
    activeEl = el;
    el.classList.add("ls-tts-speaking");
    el.classList.add("ls-speaking");
    el.setAttribute("data-ls-speaking", "1");
    if (isListenButton(el)) {
      try {
        if (el.dataset.lsOrigHtml == null) el.dataset.lsOrigHtml = el.innerHTML;
        if (el.dataset.lsOrigAria == null) el.dataset.lsOrigAria = el.getAttribute("aria-label") || "";
        el.innerHTML = '<span class="ls-stop-ico" aria-hidden="true">⏹</span> Stop';
        watchLabel(el);
        el.setAttribute("aria-label", "Stop");
        el.setAttribute("aria-pressed", "true");
      } catch (_) {}
    }
  }
  var STOP_HTML = '<span class="ls-stop-ico" aria-hidden="true">⏹</span> Stop';
  var labelObserver = null;
  // some UI polish scripts rewrite button icons (e.g. .sp-replay) -> keep "⏹ Stop" visible while speaking
  function watchLabel(el) {
    if (labelObserver) { try { labelObserver.disconnect(); } catch (_) {} }
    try {
      labelObserver = new MutationObserver(function () {
        if (activeEl !== el || !el.classList.contains("ls-speaking")) return;
        if (!el.querySelector(".ls-stop-ico")) { try { el.innerHTML = STOP_HTML; } catch (_) {} }
      });
      labelObserver.observe(el, { childList: true, subtree: true });
    } catch (_) { labelObserver = null; }
  }

  function clearActive() {
    if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
    if (activeEl) {
      var el = activeEl;
      activeEl = null;
      if (labelObserver) { try { labelObserver.disconnect(); } catch (_) {} labelObserver = null; }
      try {
        el.classList.remove("ls-tts-speaking");
        el.classList.remove("ls-speaking");
        el.removeAttribute("data-ls-speaking");
        if (el.dataset && el.dataset.lsOrigHtml != null) {
          el.innerHTML = el.dataset.lsOrigHtml;
          delete el.dataset.lsOrigHtml;
          if (el.dataset.lsOrigAria) el.setAttribute("aria-label", el.dataset.lsOrigAria); else el.removeAttribute("aria-label");
          delete el.dataset.lsOrigAria;
          el.removeAttribute("aria-pressed");
        }
      } catch (_) {}
    }
  }
  function finish(reason) {
    isSpeaking = false;
    currentUtteranceId = "";
    clearActive();
    log("finished (" + reason + ")");
  }

  function injectCss() {
    if (document.getElementById("ls-tts-css")) return;
    var s = document.createElement("style");
    s.id = "ls-tts-css";
    s.textContent = [
      ".ls-tts-speaking,.ls-speaking{animation:lsTtsPulse .9s ease-in-out infinite !important;outline:3px solid #38bdf8 !important;outline-offset:2px}",
      ".ls-stop-ico{display:inline-block;margin-right:2px}",
      ".sp-replay.ls-speaking{font-size:.78rem !important;font-weight:900;color:#fff !important;white-space:nowrap}",
      "@keyframes lsTtsPulse{0%,100%{transform:scale(1);filter:brightness(1)}50%{transform:scale(1.05);filter:brightness(1.12)}}",
      "@media(prefers-reduced-motion:reduce){.ls-tts-speaking,.ls-speaking{animation:none !important}}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(s);
  }

  function speakWeb(text, lang, rate, myGen) {
    return new Promise(function (resolve) {
      try {
        var ss = window.speechSynthesis;
        if (!ss || typeof SpeechSynthesisUtterance === "undefined") { resolve(false); return; }
        try { ss.cancel(); } catch (_) {}
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang; u.rate = rate; u.pitch = 1.05;
        try {
          var voices = ss.getVoices() || [];
          var want = lang.toLowerCase();
          var v = voices.filter(function (x) { return String(x.lang).replace("_", "-").toLowerCase() === want; })[0]
            || voices.filter(function (x) { return String(x.lang).slice(0, 2).toLowerCase() === want.slice(0, 2); })[0];
          if (v) u.voice = v;
        } catch (_) {}
        var done = false;
        var fin = function (ok) { if (!done) { done = true; resolve(ok); } };
        u.onend = function () { fin(true); if (myGen === gen && isSpeaking) finish("web onend"); };
        u.onerror = function (e) { log("web error " + (e && e.error)); fin(false); if (myGen === gen && isSpeaking) finish("web onerror"); };
        ss.speak(u);
        setTimeout(function () { fin(true); }, 1500 + text.length * 150);
      } catch (e) { resolve(false); }
    });
  }

  function speakCap(p, text, lang, rate, myGen) {
    var attempt = function (l) {
      return Promise.resolve().then(function () { return p.speak({ text: text, lang: l, rate: rate, pitch: 1.05, volume: 1.0 }); }).then(function () { return true; });
    };
    var done = function (ok) { if (myGen === gen && isSpeaking) finish("plugin done"); return ok; };
    return attempt(lang).then(done).catch(function (e) {
      var msg = String((e && e.message) || e);
      if (/not supported/i.test(msg) && /^en-/i.test(lang)) return attempt(lang === "en-GB" ? "en-US" : "en-GB").then(done).catch(function () { return done(false); });
      if (/unavailable|not yet initialized/i.test(msg)) {
        return new Promise(function (r) { setTimeout(r, 700); }).then(function () { return attempt(lang); }).then(done).catch(function () { return done(false); });
      }
      log("plugin failed: " + msg);
      return done(false);
    });
  }

  // Was this speak() call triggered by the user tapping the element that is currently speaking?
  function isRetapOfActive(sourceEl) {
    if (!sourceEl || !lastClick || !lastClick.target) return false;
    if (Date.now() - lastClick.t > 1500) return false;
    var t = lastClick.target;
    if (t === sourceEl) return true;
    try { return !!(sourceEl.contains && sourceEl.contains(t)); } catch (_) { return false; }
  }

  /** speak(text, lang, rate, sourceEl?) -> Promise<boolean>. Returns false when a re-tap stopped the audio. */
  function sanitizeForSpeech(raw, lang) {
    var isEn = /^en/i.test(String(lang || ""));
    var s = String(raw == null ? "" : raw);
    s = s.replace(/<[^>]*>/g, " ");
    s = s.replace(/[0-9#*]️?⃣/g, " ");
    try { s = s.replace(/[\p{Extended_Pictographic}︎️‍]/gu, " "); } catch (_) {
      s = s.replace(/[☀-➿︎️‍]/g, " ");
    }
    s = s.replace(/\s*≤\s*/g, isEn ? " less than or equal to " : " kleiner oder gleich ");
    s = s.replace(/\s*≥\s*/g, isEn ? " greater than or equal to " : " größer oder gleich ");
    s = s.replace(/\s*×\s*/g, isEn ? " times " : " mal ");
    s = s.replace(/(\d)\s*·\s*(\d)/g, isEn ? "$1 times $2" : "$1 mal $2");
    s = s.replace(/\s*÷\s*/g, isEn ? " divided by " : " geteilt durch ");
    s = s.replace(/(\d)\s+:\s+(\d)/g, isEn ? "$1 divided by $2" : "$1 geteilt durch $2");
    s = s.replace(/\s*−\s*/g, " minus ");
    s = s.replace(/(\d)\s*-\s*(\d)/g, "$1 minus $2");
    s = s.replace(/(\d)\s*\+\s*(\d)/g, "$1 plus $2");
    s = s.replace(/=\s*\?/g, isEn ? " equals? " : " ist gleich? ");
    s = s.replace(/\s*=\s*/g, isEn ? " equals " : " ist gleich ");
    s = s.replace(/[→➡]/g, ", ");
    s = s.replace(/_{2,}|[▢□]/g, isEn ? " blank " : " Lücke ");
    return s.replace(/\s+/g, " ").trim();
  }
  function speak(text, lang, rate, sourceEl) {
    lang = lang || "de-DE";
    text = sanitizeForSpeech(text, lang);
    lang = lang || "de-DE";
    rate = (typeof rate === "number" && rate > 0.3 && rate < 2) ? rate : 0.9;
    if (!text) return Promise.resolve(false);
    // Play/Stop toggle: second tap on the same speaking button/tile stops it.
    if (isSpeaking && sourceEl && activeEl === sourceEl && isRetapOfActive(sourceEl)) {
      lastClick = null;
      log("toggle -> stop (same button tapped again)");
      stop();
      return Promise.resolve(false);
    }
    var myGen = ++gen;
    stopNativeOnly();
    isSpeaking = true;
    currentUtteranceId = "";
    if (sourceEl) setActive(sourceEl); else clearActive();
    var n = nativeBridge();
    var p;
    if (n) {
      var res = -1;
      var id = "";
      try {
        if (typeof n.speakId === "function") {
          id = String(n.speakId(text, lang, rate) || "");
          res = id ? 0 : -1;
        } else {
          res = n.speak(text, lang, rate);
        }
      } catch (e) { log("native exception " + e); }
      currentUtteranceId = id;
      log("native speak -> " + res + " id=" + id + " [" + lang + "] " + text);
      if (res === 0) p = Promise.resolve(true);
      else {
        var cp = capPlugin();
        p = cp ? speakCap(cp, text, lang, rate, myGen) : speakWeb(text, lang, rate, myGen);
      }
    } else if (capPlugin()) {
      p = speakCap(capPlugin(), text, lang, rate, myGen);
    } else {
      p = speakWeb(text, lang, rate, myGen);
    }
    // safety net: native onDone/onStop normally clears the button; fall back if it never arrives
    safetyTimer(myGen, text, !!n);
    return p.then(function (ok) {
      if (myGen !== gen) return ok;
      // native bridge returns as soon as speech starts: wait until it finishes so
      // callers can chain segments (game questions + options) without cutting off.
      if (n && ok) return waitNativeDone(myGen, text).then(function () { return ok; });
      return ok;
    });
  }

  function safetyTimer(myGen, text, native) {
    if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
    var started = Date.now();
    var len = String(text || "").length;
    var maxMs = native ? 60000 : Math.max(4000, 2500 + len * 160);
    var seenSpeaking = false;
    function tick() {
      if (myGen !== gen || !isSpeaking) return;
      var n = nativeBridge();
      var busy = false;
      if (n) { try { busy = !!n.isSpeaking(); } catch (_) { busy = false; } }
      else { try { busy = !!(window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)); } catch (_) {} }
      if (busy) seenSpeaking = true;
      var elapsed = Date.now() - started;
      if (elapsed > maxMs) { finish("safety timeout"); return; }
      if (!native) {
        // web / plugin engines: poll as a fallback in case onend never fires
        if ((seenSpeaking && !busy) || (!seenSpeaking && elapsed > 1500)) { finish("web idle"); return; }
      } else if (!seenSpeaking && elapsed > 8000) {
        // native never started (engine problem) -> reset the button
        finish("native never started"); return;
      }
      clearTimer = setTimeout(tick, 250);
    }
    clearTimer = setTimeout(tick, 300);
  }

  function waitNativeDone(myGen, text) {
    return new Promise(function (resolve) {
      var started = Date.now();
      var maxMs = 2500 + String(text || "").length * 140;
      var seen = false;
      function tick() {
        if (myGen !== gen) { resolve(); return; }
        var n = nativeBridge();
        var busy = false;
        if (n) { try { busy = !!n.isSpeaking(); } catch (_) { busy = false; } }
        if (busy) seen = true;
        var el = Date.now() - started;
        if ((seen && !busy) || el > maxMs || (!seen && el > 2500)) { resolve(); return; }
        setTimeout(tick, 150);
      }
      setTimeout(tick, 200);
    });
  }

  function stopNativeOnly() {
    var n = nativeBridge();
    if (n) { try { n.stop(); } catch (_) {} }
    var cp = capPlugin();
    if (cp && !n) { try { var q = cp.stop(); if (q && q.catch) q.catch(function () {}); } catch (_) {} }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }
  function stop() {
    var was = isSpeaking;
    gen++;
    stopNativeOnly();
    isSpeaking = false;
    currentUtteranceId = "";
    clearActive();
    if (was) log("stop");
  }

  /** Called from TTSBridge.java (UI thread) on onDone / onStop / onError. */
  function onNativeDone(id) {
    id = id == null ? "" : String(id);
    if (!isSpeaking) return;
    if (!id) return; // empty id = stop() notification before any utterance; nothing to finish
    if (id && currentUtteranceId && id !== currentUtteranceId) { log("ignore stale native done " + id + " (current " + currentUtteranceId + ")"); return; }
    // a chained next segment may start right away: give it a moment, then clear if still the same utterance
    var myGen = gen;
    setTimeout(function () {
      if (myGen !== gen || !isSpeaking) return;
      if (id && currentUtteranceId && id !== currentUtteranceId) return;
      finish("native done " + id);
    }, 220);
  }

  function engine() {
    if (nativeBridge()) return "native-bridge";
    if (capPlugin()) return "capacitor-plugin";
    if (window.speechSynthesis) return "web";
    return "none";
  }

  // ---------------- global auto-stop ----------------
  document.addEventListener("click", function (e) {
    var t = e.target;
    lastClick = { target: t, t: Date.now() };
    if (!isSpeaking) return;
    // never auto-stop from the Listen / Tap-to-Listen element itself (its own handler toggles)
    var sp = closest(t, SPEAK_SEL);
    if (sp) return;
    if (activeEl && activeEl.contains && activeEl.contains(t)) return;
    var nav = closest(t, NAV_SEL);
    if (nav) { log("auto-stop: navigation click " + (nav.id || nav.className || nav.tagName)); stop(); }
  }, true);
  document.addEventListener("visibilitychange", function () { if (document.hidden && isSpeaking) { log("auto-stop: hidden"); stop(); } });
  window.addEventListener("pagehide", function () { if (isSpeaking) stop(); });
  window.addEventListener("blur", function () { if (isSpeaking) { log("auto-stop: blur"); stop(); } });

  window.LernSchatzTTS = {
    __ls: true,
    speak: speak,
    stop: stop,
    engine: engine,
    isReady: function () { var n = nativeBridge(); if (n) { try { return !!n.isReady(); } catch (_) { return false; } } return engine() !== "none"; },
    isNativeApp: isNativeApp,
    isSpeaking: function () { return isSpeaking; },
    activeElement: function () { return activeEl; },
    setActive: setActive,
    clearActive: clearActive,
    _onNativeDone: onNativeDone
  };

  // ---- HTMLAudioElement (mp3 sound effects): make sure play() rejections are visible in logs
  try {
    var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
    if (proto && !proto.__lsPlayWrapped) {
      var origPlay = proto.play;
      proto.play = function () {
        var el = this;
        var r = origPlay.apply(el, arguments);
        if (r && r.catch) r.catch(function (e) { log("audio play failed " + (el.currentSrc || el.src) + ": " + (e && e.name)); });
        return r;
      };
      proto.__lsPlayWrapped = true;
    }
  } catch (_) {}

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectCss); else injectCss();
  log("helper loaded, engine=" + engine());
})();
