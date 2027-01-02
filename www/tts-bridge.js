/* LernSchatz – universal TTS helper (window.LernSchatzTTS)
   Android app: native android.speech.tts.TextToSpeech via window.LernSchatzTTSNative
                (fallback: @capacitor-community/text-to-speech plugin).
   Browser/desktop: window.speechSynthesis.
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

  function setActive(el) {
    clearActive();
    if (!el || !el.classList) return;
    activeEl = el;
    el.classList.add("ls-tts-speaking");
    el.setAttribute("data-ls-speaking", "1");
  }
  function clearActive() {
    if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
    if (activeEl) {
      try { activeEl.classList.remove("ls-tts-speaking"); activeEl.removeAttribute("data-ls-speaking"); } catch (_) {}
      activeEl = null;
    }
  }
  function watchEnd(myGen, text) {
    var started = Date.now();
    var maxMs = 2500 + String(text || "").length * 160;
    var seenSpeaking = false;
    function tick() {
      if (myGen !== gen) return;
      var n = nativeBridge();
      var busy = false;
      if (n) { try { busy = !!n.isSpeaking(); } catch (_) { busy = false; } }
      else { try { busy = !!(window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)); } catch (_) {} }
      if (busy) seenSpeaking = true;
      var elapsed = Date.now() - started;
      if ((seenSpeaking && !busy) || elapsed > maxMs || (!seenSpeaking && !n && elapsed > 1200)) { clearActive(); return; }
      // native bridge: give the engine time to start before deciding it is idle
      if (!seenSpeaking && n && elapsed > 2500) { clearActive(); return; }
      clearTimer = setTimeout(tick, 180);
    }
    clearTimer = setTimeout(tick, 250);
  }

  function injectCss() {
    if (document.getElementById("ls-tts-css")) return;
    var s = document.createElement("style");
    s.id = "ls-tts-css";
    s.textContent = [
      ".ls-tts-speaking{animation:lsTtsPulse .9s ease-in-out infinite !important;outline:3px solid #38bdf8 !important;outline-offset:2px}",
      "@keyframes lsTtsPulse{0%,100%{transform:scale(1);filter:brightness(1)}50%{transform:scale(1.05);filter:brightness(1.12)}}",
      "@media(prefers-reduced-motion:reduce){.ls-tts-speaking{animation:none !important}}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(s);
  }

  function speakWeb(text, lang, rate) {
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
        u.onend = function () { fin(true); };
        u.onerror = function (e) { log("web error " + (e && e.error)); fin(false); };
        ss.speak(u);
        setTimeout(function () { fin(true); }, 1500 + text.length * 150);
      } catch (e) { resolve(false); }
    });
  }

  function speakCap(p, text, lang, rate) {
    var attempt = function (l) {
      return Promise.resolve().then(function () { return p.speak({ text: text, lang: l, rate: rate, pitch: 1.05, volume: 1.0 }); }).then(function () { return true; });
    };
    return attempt(lang).catch(function (e) {
      var msg = String((e && e.message) || e);
      if (/not supported/i.test(msg) && /^en-/i.test(lang)) return attempt(lang === "en-GB" ? "en-US" : "en-GB").catch(function () { return false; });
      if (/unavailable|not yet initialized/i.test(msg)) {
        return new Promise(function (r) { setTimeout(r, 700); }).then(function () { return attempt(lang); }).catch(function () { return false; });
      }
      log("plugin failed: " + msg);
      return false;
    });
  }

  /** speak(text, lang, rate, sourceEl?) -> Promise<boolean> */
  function speak(text, lang, rate, sourceEl) {
    text = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
    lang = lang || "de-DE";
    rate = (typeof rate === "number" && rate > 0.3 && rate < 2) ? rate : 0.9;
    if (!text) return Promise.resolve(false);
    var myGen = ++gen;
    stopNativeOnly();
    if (sourceEl) setActive(sourceEl); else clearActive();
    var n = nativeBridge();
    var p;
    if (n) {
      var res = -1;
      try { res = n.speak(text, lang, rate); } catch (e) { log("native exception " + e); }
      log("native speak -> " + res + " [" + lang + "] " + text);
      if (res === 0) p = Promise.resolve(true);
      else {
        var cp = capPlugin();
        p = cp ? speakCap(cp, text, lang, rate) : speakWeb(text, lang, rate);
      }
    } else if (capPlugin()) {
      p = speakCap(capPlugin(), text, lang, rate);
    } else {
      p = speakWeb(text, lang, rate);
    }
    return p.then(function (ok) {
      if (myGen !== gen) return ok;
      if (sourceEl) watchEnd(myGen, text);
      // native bridge returns as soon as speech starts: wait until it finishes so
      // callers can chain segments (game questions + options) without cutting off.
      if (n && ok) return waitNativeDone(myGen, text).then(function () { return ok; });
      return ok;
    });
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
  function stop() { gen++; stopNativeOnly(); clearActive(); }

  function engine() {
    if (nativeBridge()) return "native-bridge";
    if (capPlugin()) return "capacitor-plugin";
    if (window.speechSynthesis) return "web";
    return "none";
  }

  window.LernSchatzTTS = {
    __ls: true,
    speak: speak,
    stop: stop,
    engine: engine,
    isReady: function () { var n = nativeBridge(); if (n) { try { return !!n.isReady(); } catch (_) { return false; } } return engine() !== "none"; },
    isNativeApp: isNativeApp,
    setActive: setActive,
    clearActive: clearActive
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
