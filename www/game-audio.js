(function () {
  "use strict";
  // LernSchatz v9: interactive audio for ALL games in the Spiele menu.
  //  - reads each question aloud (native TTS plugin, fallback speechSynthesis)
  //  - sound effects: correct / gentle wrong / trophy fanfare / soft tap
  //  - mute toggle in the game pop-up header, persisted in localStorage "ls_game_sound"
  // Game logic in index.html is not modified; this file observes the pop-up DOM.

  var KEY = "ls_game_sound";
  var RATE = 0.9;
  var LOG = [];
  function log(m) { try { LOG.push(Date.now() + " " + m); if (LOG.length > 200) LOG.shift(); console.log("[LSAudio] " + m); } catch (_) {} }

  var T = {
    de: { replay: "Vorlesen", on: "Ton ausschalten", off: "Ton einschalten" },
    en: { replay: "Read aloud", on: "Turn sound off", off: "Turn sound on" },
    fr: { replay: "Lire à voix haute", on: "Couper le son", off: "Activer le son" },
    ro: { replay: "Citește cu voce tare", on: "Oprește sunetul", off: "Pornește sunetul" },
    tr: { replay: "Sesli oku", on: "Sesi kapat", off: "Sesi aç" },
    pl: { replay: "Przeczytaj na głos", on: "Wyłącz dźwięk", off: "Włącz dźwięk" },
    ru: { replay: "Прочитать вслух", on: "Выключить звук", off: "Включить звук" },
    ar: { replay: "اقرأ بصوت عالٍ", on: "إيقاف الصوت", off: "تشغيل الصوت" },
    it: { replay: "Leggi ad alta voce", on: "Disattiva audio", off: "Attiva audio" },
    es: { replay: "Leer en voz alta", on: "Desactivar sonido", off: "Activar sonido" },
    uk: { replay: "Прочитати вголос", on: "Вимкнути звук", off: "Увімкнути звук" },
    fa: { replay: "با صدای بلند بخوان", on: "قطع صدا", off: "وصل صدا" },
    sr: { replay: "Pročitaj naglas", on: "Isključi zvuk", off: "Uključi zvuk" }
  };
  function txt(k) {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || navigator.language.slice(0, 2); } catch (_) {}
    return (T[l] || T.de)[k];
  }

  var muted = false;
  try { muted = localStorage.getItem(KEY) === "off"; } catch (_) {}

  // ---------------------------------------------------------------- effects
  var FILES = { correct: "audio/correct.mp3", wrong: "audio/wrong.mp3", finish: "audio/finish.mp3", tap: "audio/tap.mp3" };
  var pool = {};
  function preload() {
    Object.keys(FILES).forEach(function (k) {
      try { var a = new Audio(FILES[k]); a.preload = "auto"; a.load(); pool[k] = a; } catch (e) { log("preload failed " + k); }
    });
  }
  function sfx(name) {
    if (muted) { log("sfx " + name + " skipped (muted)"); return; }
    try {
      var base = pool[name];
      var a = base ? base.cloneNode(true) : new Audio(FILES[name]);
      a.volume = name === "tap" ? 0.5 : name === "wrong" ? 0.7 : 0.85;
      var p = a.play();
      if (p && p.then) p.then(function () { log("sfx " + name + " playing"); }, function (e) { log("sfx " + name + " error: " + (e && e.name)); });
      else log("sfx " + name + " started");
    } catch (e) { log("sfx " + name + " exception"); }
  }

  // ---------------------------------------------------------------- speech
  var gen = 0; // incremented to cancel queued speech
  function nativeTTS() {
    try {
      var C = window.Capacitor;
      if (C && typeof C.isNativePlatform === "function" && C.isNativePlatform() && C.Plugins && C.Plugins.TextToSpeech) return C.Plugins.TextToSpeech;
    } catch (_) {}
    return null;
  }
  function nativeBridgePresent() {
    try { return !!(window.LernSchatzTTSNative && typeof window.LernSchatzTTSNative.speak === "function"); } catch (_) { return false; }
  }
  function stopSpeech() {
    gen++;
    try { if (window.LernSchatzTTS && window.LernSchatzTTS.__ls) window.LernSchatzTTS.stop(); } catch (_) {}
    var n = nativeTTS();
    if (n) { try { var p = n.stop(); if (p && p.catch) p.catch(function () {}); } catch (_) {} }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }
  function speakWeb(text, lang) {
    return new Promise(function (resolve) {
      try {
        var ss = window.speechSynthesis;
        if (!ss || typeof SpeechSynthesisUtterance === "undefined") { resolve(false); return; }
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang; u.rate = RATE;
        var done = false;
        var fin = function (ok) { if (!done) { done = true; resolve(ok); } };
        u.onend = function () { fin(true); };
        u.onerror = function () { fin(false); };
        ss.speak(u);
        setTimeout(function () { fin(true); }, 1500 + text.length * 140);
      } catch (_) { resolve(false); }
    });
  }
  function speakOne(text, lang) {
    var L = window.LernSchatzTTS;
    if (L && L.__ls && L.engine() !== "none") {
      var srcBtn = document.querySelector("#spModalB .sp-replay");
      return Promise.resolve().then(function () { return L.speak(text, lang, RATE, srcBtn || null); })
        .then(function (ok) { log("tts " + L.engine() + (ok ? " ok" : " failed") + " [" + lang + "] " + text); return !!ok; })
        .catch(function (e) { log("tts helper failed: " + e); return false; });
    }
    var n = nativeTTS();
    if (n) {
      var attempt = function (l) {
        return Promise.resolve().then(function () { return n.speak({ text: text, lang: l, rate: RATE, pitch: 1.05, volume: 1.0 }); })
          .then(function () { log("tts native ok [" + l + "] " + text); return true; });
      };
      return attempt(lang).catch(function (e) {
        var msg = String((e && e.message) || e);
        if (/not supported/i.test(msg) && l_fallback(lang)) {
          return attempt(l_fallback(lang)).catch(function () { log("tts native failed: " + msg); return false; });
        }
        if (/unavailable|not yet initialized/i.test(msg)) {
          // engine still starting: retry once, then web fallback
          return new Promise(function (r) { setTimeout(r, 700); }).then(function () { return attempt(lang); }).catch(function () { return speakWeb(text, lang); });
        }
        log("tts native failed: " + msg);
        return false;
      });
    }
    return speakWeb(text, lang).then(function (ok) { log("tts web " + (ok ? "ok" : "unavailable") + " [" + lang + "] " + text); return ok; });
  }
  function l_fallback(lang) { return lang === "en-GB" ? "en-US" : null; }

  function delay(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // segments: [{t: text, l: lang}]
  function speakSeq(segments, myGen) {
    var i = 0;
    function next() {
      if (myGen !== gen || muted) return Promise.resolve();
      if (i >= segments.length) return Promise.resolve();
      var s = segments[i++];
      var pre = s.pause ? delay(s.pause) : Promise.resolve();
      return pre.then(function () {
        if (myGen !== gen || muted) return;
        if (!s.t) return next();
        return speakOne(s.t, s.l).then(next);
      });
    }
    return next();
  }

  // ---------------------------------------------------------------- text -> speech
  var EN_SUBJECT_TITLES = /^(Englisch → Deutsch|Deutsch → Englisch|English Sentences|English Quiz|Tap & Listen|Songs & Gesten|Basis-Wortschatz|Extra-Wörter)/;
  function cleanTitle(title) {
    return String(title || "").replace(/\s*[•·\-]\s*(Level|Lv\.)\s*\d+.*$/i, "").replace(/ \d+$/, "").trim();
  }
  function isEnglishGame(title, subj) {
    if (subj) return subj === "Englisch";
    return EN_SUBJECT_TITLES.test(cleanTitle(title)) || false;
  }
  function spell(word, lang) {
    var letters = word.replace(/[^A-Za-zÄÖÜäöüß]/g, "").toUpperCase().split("");
    return { t: letters.join(", "), l: lang };
  }
  var LETTERS_ONLY = /^[A-Za-zÄÖÜäöüß]{1,3}$/;

  // returns array of segments for the question
  function questionSegments(q, title, subj) {
    var t = cleanTitle(title);
    var en = isEnglishGame(title, subj);
    if (en && /^(English Sentences|English Quiz)$/.test(t)) {
      return [{ t: q.replace(/___/g, " blank ").replace(/…/g, " blank "), l: "en-GB" }];
    }
    if (en && /^(Tap & Listen|Songs & Gesten|Basis-Wortschatz|Extra-Wörter)/.test(t)) {
      var mq = q.match(/„([^“]+)“/);
      if (mq && mq[1]) return [{ t: mq[1].replace(/___/g, " blank "), l: "en-GB" }];
      return [{ t: q.replace(/[0-9#*]️?⃣/g, "").replace(/[\p{Extended_Pictographic}︎️‍]/gu, "").replace(/___/g, " blank ").trim(), l: "en-GB" }];
    }
    var segs = [];
    var m;
    if (subj === "Mathe" || /^(Plus|Minus|Einmaleins|Geteilt|Vergleichen|Ergänzen|Verliebte Zahlen|Zehnerübergang|Abziehverfahren|Schriftlich|Teilen)/i.test(t)) {
      var s = q.replace(/^Welches Zeichen\?\s*/, "Welches Zeichen passt? ")
        .replace(/○/g, " … ")
        .replace(/\+/g, " plus ")
        .replace(/−|–/g, " minus ")
        .replace(/[×·]/g, " mal ").replace(/÷/g, " geteilt durch ").replace(/≤/g, " kleiner oder gleich ").replace(/≥/g, " größer oder gleich ")
        .replace(/(\d)\s*:\s*(\d)/g, "$1 geteilt durch $2")
        .replace(/___/g, " wie viel ")
        .replace(/=\s*\?/g, " ist gleich?")
        .replace(/=/g, " ist gleich ")
        .replace(/\s+/g, " ").trim();
      return [{ t: s, l: "de-DE" }];
    }
    if (/^Silben klatschen/.test(t)) {
      return [{ t: q.replace(/^Silben:\s*/, "Wie viele Silben hat das Wort ") + "?", l: "de-DE" }];
    }
    if (/^Buchstabe fehlt/.test(t)) {
      if (en && (m = q.match(/^(.+?):\s*(.+)$/))) {
        // "Hund: d _ g"
        segs.push({ t: m[1] + " auf Englisch:", l: "de-DE" });
        segs.push({ t: m[2].replace(/_/g, " Lücke ").replace(/\s+/g, " "), l: "en-GB", pause: 250 });
        return segs;
      }
      return [{ t: "Welcher Buchstabe fehlt? " + q.replace(/_/g, " Lücke "), l: "de-DE" }];
    }
    if (/^ie oder i$/.test(t)) return [{ t: "ie oder i? " + q.replace(/_/g, " Lücke "), l: "de-DE" }];
    if (/^ck, tz/.test(t)) return [{ t: "ck, tz, k oder z? " + q.replace(/_/g, " Lücke "), l: "de-DE" }];
    if (/^Satzzeichen/.test(t)) return [{ t: "Welches Satzzeichen fehlt? " + q.replace(/_\s*$/, ""), l: "de-DE" }];
    if (/^(Der, die oder das|Der, die, das)$/.test(t)) return [{ t: "Der, die oder das? " + q.replace(/___/, "").trim(), l: "de-DE" }];
    if (/^Vergangenheit/.test(t)) return [{ t: q.replace(/…/g, " Lücke "), l: "de-DE" }];
    if (/^das oder dass/.test(t)) return [{ t: q.replace(/___/, " das oder dass "), l: "de-DE" }];
    if (/^Gleiche Bedeutung/.test(t)) return [{ t: "Welches Wort bedeutet das Gleiche wie " + q + "?", l: "de-DE" }];
    if (en && /^Englisch → Deutsch/.test(t) && (m = q.match(/^(.*?)„(.+?)“(.*)$/))) {
      segs.push({ t: m[1].trim(), l: "de-DE" });
      segs.push({ t: m[2], l: "en-GB" });
      if (m[3].replace(/[?.\s]/g, "")) segs.push({ t: m[3], l: "de-DE" });
      return segs.filter(function (x) { return x.t; });
    }
    return [{ t: q.replace(/___/g, " Lücke ").replace(/…/g, " Lücke ").replace(/_/g, " Lücke "), l: "de-DE" }];
  }

  function optionSegment(o, title, subj) {
    var t = cleanTitle(title);
    var en = isEnglishGame(title, subj);
    o = String(o).trim();
    if (o === "?") return { t: "Fragezeichen", l: "de-DE" };
    if (o === ".") return { t: "Punkt", l: "de-DE" };
    if (o === "!") return { t: "Ausrufezeichen", l: "de-DE" };
    if (o === ",") return { t: "Komma", l: "de-DE" };
    if (o === "<") return { t: "kleiner als", l: "de-DE" };
    if (o === ">") return { t: "größer als", l: "de-DE" };
    if (o === "=") return { t: "gleich", l: "de-DE" };
    var englishOpts = en && /^(Deutsch → Englisch|Richtig schreiben|English Sentences|English Quiz|Basis-Wortschatz|Extra-Wörter)/.test(t);
    var letterGame = /^(Anlaute|Buchstabe fehlt|ie oder i|ck, tz)/.test(t);
    if (letterGame && LETTERS_ONLY.test(o)) {
      // single letters / letter groups (A, ck, tz, ie …) -> spell them
      if (o.length === 1 || /^(ck|tz|kk|zz|ie|ih)$/i.test(o)) return spell(o, englishOpts || (en && /^Buchstabe fehlt/.test(t)) ? "en-GB" : "de-DE");
    }
    return { t: o, l: englishOpts ? "en-GB" : "de-DE" };
  }


  // inline SVG speaker icons (emoji fonts on some devices draw a stroke through 🔊)
  function speakerSvg(off) {
    return '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false" style="display:block;margin:auto;pointer-events:none">' +
      '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="' + (off ? "#64748b" : "#0f766e") + '"/>' +
      (off
        ? '<path d="M16 9l5 6M21 9l-5 6" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" fill="none"/>'
        : '<path d="M16 8.5c1.2 1 1.2 6 0 7M18.5 6c2.3 2 2.3 10 0 12" stroke="#0f766e" stroke-width="2" stroke-linecap="round" fill="none"/>') +
      '</svg>';
  }
  function replaySvg() {
    return '<svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" focusable="false" style="display:block;margin:auto;pointer-events:none">' +
      '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="#ffffff"/>' +
      '<path d="M16 8.5c1.2 1 1.2 6 0 7M18.5 6c2.3 2 2.3 10 0 12" stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '</svg>';
  }

  // ---------------------------------------------------------------- state
  var curSubj = null;
  var lastQ = null;       // the .sp-q element already handled
  var lastDone = null;
  var curQuestion = null; // {q, opts, title}

  function modal() { return document.getElementById("spModal"); }
  function isOpen() { var m = modal(); return !!(m && m.classList.contains("open")); }
  function gameTitle() { var e = document.getElementById("spModalT"); return e ? e.textContent || "" : ""; }

  function activeSubject() {
    var m = modal();
    if (m && m.dataset && m.dataset.subject) return m.dataset.subject;
    return curSubj;
  }
  function currentSegments(withOptions) {
    if (!curQuestion) return [];
    var subj = activeSubject();
    var segs = curQuestion.audioText
      ? [{ t: curQuestion.audioText, l: curQuestion.audioLang || (subj === "Englisch" ? "en-GB" : "de-DE") }]
      : questionSegments(curQuestion.q, curQuestion.title, subj);
    if (withOptions && curQuestion.opts.length) {
      curQuestion.opts.forEach(function (o, i) {
        var s = optionSegment(o, curQuestion.title, subj);
        if (i === 0) s = { t: s.t, l: s.l, pause: 450 };
        segs.push(s);
      });
    }
    return segs;
  }
  function readQuestion(withOptions) {
    stopSpeech();
    if (muted || !curQuestion) return;
    var g = gen;
    speakSeq(currentSegments(withOptions), g);
  }

  // ---------------------------------------------------------------- UI
  var css = [
    "#spModalMute{flex:0 0 auto;width:52px;height:52px;min-width:48px;min-height:48px;border:none;border-radius:50%;font-size:1.45rem;line-height:1;cursor:pointer;background:linear-gradient(180deg,#ffffff,#fef3c7);box-shadow:0 4px 0 #fcd34d,0 6px 10px rgba(0,0,0,.18);transition:transform .07s ease,box-shadow .07s ease;-webkit-tap-highlight-color:transparent}",
    "#spModalMute:active{transform:translateY(3px);box-shadow:0 1px 0 #fcd34d}",
    "#spModalMute.muted{background:linear-gradient(180deg,#f1f5f9,#e2e8f0);box-shadow:0 4px 0 #cbd5e1,0 6px 10px rgba(0,0,0,.18)}",
    ".sp-qrow{display:flex;align-items:stretch;gap:10px;margin:8px 0 14px}",
    ".sp-qrow .sp-q{flex:1;margin:0;display:flex;align-items:center;justify-content:center}",
    ".sp-replay{flex:0 0 auto;width:60px;min-width:56px;min-height:56px;border:none;border-radius:18px;font-size:1.7rem;line-height:1;cursor:pointer;background:linear-gradient(180deg,#38bdf8,#0284c7);box-shadow:0 5px 0 #075985,0 8px 14px rgba(2,132,199,.3),inset 0 2px 2px rgba(255,255,255,.4);transition:transform .07s ease,box-shadow .07s ease;-webkit-tap-highlight-color:transparent}",
    ".sp-replay:active{transform:translateY(4px);box-shadow:0 1px 0 #075985}",
    ".sp-replay.speaking{animation:lsPulse 1s ease-in-out infinite}",
    "@keyframes lsPulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.25)}}",
    ".sp-replay.muted{filter:grayscale(.8);opacity:.7}"
  ].join("\n");
  function injectCss() {
    if (document.getElementById("ls-audio-styles")) return;
    var s = document.createElement("style"); s.id = "ls-audio-styles"; s.textContent = css; document.head.appendChild(s);
  }

  function updateMuteUi() {
    var b = document.getElementById("spModalMute");
    if (b) {
      b.innerHTML = '<img src="img/fluffy/' + (muted ? "ui-sound-off" : "ui-sound-on") + '.webp" alt="" style="width:32px;height:32px;object-fit:contain;pointer-events:none">';
      b.classList.toggle("muted", muted);
      b.setAttribute("aria-label", muted ? txt("off") : txt("on"));
      b.setAttribute("aria-pressed", muted ? "true" : "false");
      b.title = muted ? txt("off") : txt("on");
    }
    var r = document.querySelector("#spModalB .sp-replay");
    if (r) r.classList.toggle("muted", muted);
  }
  function setMuted(v) {
    muted = !!v;
    try { localStorage.setItem(KEY, muted ? "off" : "on"); } catch (_) {}
    if (muted) stopSpeech();
    updateMuteUi();
    log("mute " + (muted ? "on" : "off"));
    if (!muted) { sfx("tap"); readQuestion(false); }
  }

  function ensureMuteButton() {
    var m = modal(); if (!m) return;
    if (document.getElementById("spModalMute")) { updateMuteUi(); return; }
    var x = document.getElementById("spModalX"); if (!x) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "spModalMute";
    x.parentNode.insertBefore(b, x);
    b.addEventListener("click", function (e) { e.stopPropagation(); setMuted(!muted); });
    updateMuteUi();
  }

  function addReplay(qEl) {
    if (qEl.parentNode && qEl.parentNode.classList.contains("sp-qrow")) return;
    var row = document.createElement("div");
    row.className = "sp-qrow";
    qEl.parentNode.insertBefore(row, qEl);
    row.appendChild(qEl);
    var b = document.createElement("button");
    b.type = "button"; b.className = "sp-replay"; b.innerHTML = replaySvg();
    b.setAttribute("aria-label", txt("replay")); b.title = txt("replay");
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      log("replay tapped");
      if (muted) { log("replay ignored (muted)"); return; }
      var L = window.LernSchatzTTS;
      if (L && L.__ls && L.isSpeaking && L.isSpeaking() && L.activeElement && L.activeElement() === b) {
        // second tap while speaking -> stop
        log("replay tapped again -> stop");
        stopSpeech();
        return;
      }
      readQuestion(true);
    });
    row.appendChild(b);
    updateMuteUi();
  }

  // long-press an option to hear it (does not answer)
  function bindOptionPress(btn) {
    if (btn.__lsAudio) return;
    btn.__lsAudio = true;
    var timer = null, held = false, sx = 0, sy = 0;
    btn.addEventListener("pointerdown", function (e) {
      held = false; sx = e.clientX; sy = e.clientY;
      clearTimeout(timer);
      timer = setTimeout(function () {
        held = true;
        if (muted) return;
        stopSpeech();
        var s = optionSegment(btn.textContent, gameTitle(), activeSubject());
        log("option long-press");
        speakSeq([s], gen);
      }, 480);
    });
    var cancel = function () { clearTimeout(timer); };
    btn.addEventListener("pointerup", cancel);
    btn.addEventListener("pointerleave", cancel);
    btn.addEventListener("pointercancel", cancel);
    btn.addEventListener("pointermove", function (e) { if (Math.abs(e.clientX - sx) > 12 || Math.abs(e.clientY - sy) > 12) cancel(); });
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    btn.addEventListener("click", function (e) {
      if (held) { held = false; e.stopImmediatePropagation(); e.preventDefault(); }
    }, true);
  }

  // ---------------------------------------------------------------- observe
  function scan() {
    var m = modal();
    if (!m) return;
    if (!m.classList.contains("open")) {
      if (lastQ || lastDone || curQuestion) { stopSpeech(); log("modal closed -> speech stopped"); }
      lastQ = null; lastDone = null; curQuestion = null;
      return;
    }
    ensureMuteButton();
    var body = document.getElementById("spModalB");
    if (!body) return;
    var done = body.querySelector(".sp-done");
    if (done) {
      if (done !== lastDone) {
        lastDone = done; lastQ = null; curQuestion = null;
        stopSpeech();
        sfx("finish");
      }
      return;
    }
    var q = body.querySelector(".sp-q");
    if (q && q !== lastQ) {
      lastQ = q; lastDone = null;
      var opts = Array.prototype.map.call(body.querySelectorAll(".sp-opt"), function (b) { return b.textContent; });
      curQuestion = { q: q.textContent, opts: opts, title: gameTitle(), audioText: q.getAttribute("data-audio-text") || "", audioLang: q.getAttribute("data-audio-lang") || "" };
      addReplay(q);
      body.querySelectorAll(".sp-opt").forEach(bindOptionPress);
      log("question: [" + curSubj + "] " + curQuestion.title + " :: " + curQuestion.q);
      readQuestion(false);
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(function () { scheduled = false; try { scan(); } catch (e) { log("scan error " + e); } }, 0);
  }

  function init() {
    injectCss();
    preload();
    // remember which subject was started (data-gp = "Subject|grade|index")
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-gp],[data-lvgame]") : null;
      if (b && b.dataset.gp) curSubj = b.dataset.gp.split("|")[0];
      else if (b && b.dataset.lvgame) curSubj = b.dataset.lvgame.split("|")[0];
    }, true);
    // answer feedback sounds
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("#spModalB .sp-opt") : null;
      if (!b) return;
      setTimeout(function () {
        if (b.classList.contains("ok")) { stopSpeech(); sfx("correct"); }
        else if (b.classList.contains("bad")) { sfx("wrong"); }
      }, 0);
    }, false);
    // soft tap on end-screen / header buttons
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("#spModal #spAgain, #spModal #spClose2") : null;
      if (b) sfx("tap");
    }, false);
    var mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stopSpeech(); });
    window.addEventListener("pagehide", stopSpeech);
    window.addEventListener("lernschatz:langchange", updateMuteUi);
    schedule();
  }

  window.LSGameAudio = {
    isMuted: function () { return muted; },
    setMuted: setMuted,
    log: function () { return LOG.slice(); },
    stop: stopSpeech,
    questionSegments: questionSegments,
    optionSegment: optionSegment,
    engine: function () { if (window.LernSchatzTTS && window.LernSchatzTTS.__ls) return window.LernSchatzTTS.engine(); return nativeTTS() ? "native" : (window.speechSynthesis ? "web" : "none"); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
