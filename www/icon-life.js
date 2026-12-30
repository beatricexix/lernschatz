(function () {
  "use strict";
  // LernSchatz v13: icons come alive.
  //  - playful tap reactions per icon (squash & stretch, wiggle, jump, sparkles, gift lid, book + heart, bulb glow ...)
  //  - gentle idle life (occasional small wiggle)
  //  - live analog clock on the reminder card (real device time, ticks every second)
  //  - home layout like the mockup: big free-standing icon centered above the title, trophy left in the continue card
  // Layered art is optional: files in img/fluffy/parts/ described by img/fluffy/parts/parts.json.
  // Missing layers fall back to animating the single icon image (SVG clock hands if needed).
  // Texts and functionality are unchanged; navigation is only delayed briefly so the reaction is visible.

  var PARTS_DIR = "img/fluffy/parts/";
  var parts = null;          // parsed parts.json or null
  var partsOk = {};          // file -> true if it loads
  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) {}

  function log(m) { try { console.log("[LSLife] " + m); } catch (_) {} }

  // ---------------------------------------------------------------- icon identity
  // map image src -> icon id (same ids as the fluffy manifest)
  function idFromSrc(src) {
    if (!src) return null;
    var mf = /img\/fluffy\/([a-z0-9\-]+)\.(png|webp)/i.exec(src);
    if (mf && mf[1].indexOf("_happy") < 0) return mf[1];
    var m = /img\/(nav|home|games)\/([a-z0-9\-]+)\.(png|webp)/i.exec(src);
    if (!m) return null;
    var dir = m[1], name = m[2];
    if (dir === "nav") return "nav-" + name;
    if (dir === "home") return "home-" + name;
    if (name.indexOf("subj-") === 0 || name === "trophy") return name;
    if (name === "padlock" || name === "rocket") return null;
    return "game-" + name;
  }

  // reaction per icon id; fallback "pop"
  var REACT = {
    "home-free": "gift",
    "home-parents": "book",
    "home-abo": "crown",
    "home-reminder": "clock",
    "trophy": "trophy",
    "nav-wissen": "bulb",
    "nav-games": "gamepad",
    "nav-home": "house",
    "nav-worksheets": "pencil",
    "nav-tests": "clipboard",
    "home-account": "avatar",
    "subj-mathe": "bounce",
    "subj-deutsch": "book",
    "subj-hsu": "grow",
    "subj-englisch": "wiggle",
    "game-plus": "spin",
    "game-minus": "squash",
    "game-einmaleins": "spin",
    "game-geteilt": "squash",
    "game-reime": "swing",
    "game-silben": "clap",
    "game-vergangenheit": "rewind",
    "game-steigerung": "rise",
    "game-schreiben": "pencil"
  };
  var FALLBACKS = ["pop", "wiggle", "bounce", "swing", "squash"];
  function reactionFor(id) {
    if (REACT[id]) return REACT[id];
    var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return FALLBACKS[h % FALLBACKS.length];
  }

  // ---------------------------------------------------------------- assets
  function probe(file) {
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { partsOk[file] = true; res(true); };
      im.onerror = function () { partsOk[file] = false; res(false); };
      im.src = PARTS_DIR + partFile(file);
    });
  }
  function partFile(file) { return String(file).replace(/\.png$/i, ".webp"); }
  function loadParts() {
    return fetch(PARTS_DIR + "parts.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      .then(function (j) {
        parts = j;
        var files = [];
        if (j) {
          var list = j.parts || j.layers || j;
          if (Array.isArray(list)) list.forEach(function (p) { if (p && p.file) files.push(p.file); });
          else if (list && typeof list === "object") Object.keys(list).forEach(function (k) { var p = list[k]; files.push(typeof p === "string" ? p : (p && p.file) || (k + ".png")); });
        }
        if (!j) files = ["gift_body.png", "gift_lid.png", "book_closed.png", "book_open.png", "clock_body.png"];
        // Only probe actual animation layers; clock hands are drawn as SVG.
        var known = ["gift_body.png", "gift_lid.png", "book_closed.png", "book_open.png", "heart.png", "clock_body.png"];
        files = files.filter(function (f, i) { return known.indexOf(f) >= 0 && files.indexOf(f) === i; });
        if (!j || !j.parts || !j.parts.heart) files = files.filter(function (f) { return f !== "heart.png"; });
        return Promise.all(files.map(probe));
      }).then(function () {
        readSuggestions();
        var ids = (parts && parts.happyIds) || null;
        return Promise.all(["avatar-bear", "avatar-bunny", "avatar-dino", "avatar-fox", "avatar-owl", "game-anlaute", "game-artikel", "game-buchstabe", "game-ck-tz", "game-das-dass", "game-de-en", "game-dialog", "game-einmaleins", "game-en-quiz", "game-ergaenzen", "game-faelle", "game-gegenteile", "game-geteilt", "game-hsu-dazu", "game-hsu-gruppe", "game-hsu-nicht", "game-ie-i", "game-mehrzahl", "game-minus", "game-nachbarzahlen", "game-natur", "game-nomen", "game-plus", "game-rechtschreibung", "game-reime", "game-sachaufgaben", "game-satzglieder", "game-satzzeichen", "game-schreiben", "game-silben", "game-steigerung", "game-synonyme", "game-uebersetzen", "game-verdoppeln", "game-vergangenheit", "game-vergleichen", "game-vergleichen2", "game-verkehr", "game-wortarten", "game-zahlenfolgen", "game-zusammengesetzt", "home-abo", "home-account", "home-continue", "nav-games", "nav-home", "nav-tests", "nav-wissen", "nav-worksheets", "sp-hero-arcade", "subj-deutsch", "subj-englisch", "subj-hsu", "subj-mathe", "test-grade-1", "test-grade-2", "test-grade-3", "test-grade-4", "test-subj-deutsch", "test-subj-englisch", "test-subj-hsu", "test-subj-mathe", "trophy", "ui-back", "ui-check", "ui-close", "ui-globe", "ui-monster-off", "ui-monster-on", "ui-next", "ui-padlock", "ui-parent-gate", "ui-play", "ui-retry", "ui-settings", "ui-sheet", "ui-sound-off", "ui-sound-on", "ui-sparkle", "ui-star", "ui-start", "ui-trophy-test", "ui-vib-off", "ui-vib-on", "ui-wissen-search"].map(probeHappy));
      }).then(function () { log("parts loaded: " + Object.keys(partsOk).filter(function (k) { return partsOk[k]; }).join(",")); });
  }
  function has(file) { return !!partsOk[file]; }

  // pivot from parts.json if given ({x:0..1,y:0..1} or "50% 80%")
  function pivot(name, fallback) {
    try {
      var list = parts && (parts.parts || parts.layers || parts);
      var p = null;
      if (Array.isArray(list)) p = list.filter(function (x) { return x && (x.id === name || x.name === name || x.file === name + ".png"); })[0];
      else if (list && typeof list === "object") p = list[name];
      var pv = p && p.pivot;
      if (Array.isArray(pv)) return (pv[0] * (pv[0] <= 1 ? 100 : 1)) + "% " + (pv[1] * (pv[1] <= 1 ? 100 : 1)) + "%";
      if (pv && typeof pv === "object") return (pv.x * (pv.x <= 1 ? 100 : 1)) + "% " + (pv.y * (pv.y <= 1 ? 100 : 1)) + "%";
      if (typeof pv === "string") return pv;
    } catch (_) {}
    return fallback;
  }

  // ---------------------------------------------------------------- stage setup
  // wraps an <img> in a span.ls-life so layers/particles can be positioned over it
  function stageFor(img) {
    if (!img || img.__lsStage) return img && img.__lsStage;
    var st = document.createElement("span");
    st.className = "ls-life";
    img.parentNode.insertBefore(st, img);
    st.appendChild(img);
    img.__lsStage = st;
    st.__img = img;
    return st;
  }

  function layer(st, file, cls) {
    var im = document.createElement("img");
    im.className = "ls-life-layer " + cls;
    im.src = PARTS_DIR + partFile(file);
    im.alt = "";
    im.setAttribute("aria-hidden", "true");
    st.appendChild(im);
    return im;
  }

  function setupGift(st) {
    if (st.__gift || !has("gift_body.png") || !has("gift_lid.png")) return;
    st.__gift = true;
    st.classList.add("ls-life-gift");
    layer(st, "gift_body.png", "ls-gift-body");
    var lid = layer(st, "gift_lid.png", "ls-gift-lid");
    lid.style.transformOrigin = pivot("gift_lid", "50% 100%");
  }
  function setupBook(st) {
    if (st.__book || !has("book_closed.png") || !has("book_open.png")) return;
    st.__book = true;
    st.classList.add("ls-life-book");
    layer(st, "book_closed.png", "ls-book-closed");
    var op = layer(st, "book_open.png", "ls-book-open");
    op.style.transformOrigin = pivot("book_open", "50% 100%");
    if (has("heart.png")) layer(st, "heart.png", "ls-book-heart");
  }

  // ---------------------------------------------------------------- particles
  var COLORS = ["#f43f5e", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#fde047", "#fb7185"];
  // gift: warm glow + confetti and stars bursting up out of the opened box, timed after the anticipation shake
  function giftBurst(st) {
    if (reduced) return;
    clearTimeout(st.__glowT);
    var glow = st.querySelector(".ls-gift-glow");
    if (!glow) { glow = document.createElement("span"); glow.className = "ls-gift-glow"; st.appendChild(glow); }
    glow.classList.remove("on"); void glow.offsetWidth; glow.classList.add("on");
    setTimeout(function () {
      var cols = ["#f43f5e", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#fde047", "#fb7185", "#2dd4bf"];
      for (var i = 0; i < 18; i++) {
        var p = document.createElement("i");
        var star = i % 3 === 0;
        p.className = "ls-life-p ls-gift-p" + (star ? " ls-gift-star" : "");
        var ang = -Math.PI / 2 + (i / 17 - 0.5) * Math.PI * 1.15 + (Math.random() - 0.5) * 0.25;
        var dist = 30 + Math.random() * 34;
        p.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
        p.style.setProperty("--dy", (Math.sin(ang) * dist - 10).toFixed(1) + "px");
        p.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
        if (!star) p.style.background = cols[i % cols.length];
        p.style.animationDelay = (Math.random() * 90) + "ms";
        st.appendChild(p);
        (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1300); })(p);
      }
    }, 230);
  }
  function burst(st, n, kind) {
    if (reduced) return;
    for (var i = 0; i < n; i++) {
      var p = document.createElement("i");
      p.className = "ls-life-p " + (kind === "spark" ? "spark" : (i % 3 === 0 ? "spark" : "conf"));
      var ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.5;
      var dist = 34 + Math.random() * 26;
      p.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
      p.style.setProperty("--dy", (Math.sin(ang) * dist - 14).toFixed(1) + "px");
      p.style.setProperty("--rot", Math.round(Math.random() * 540 - 270) + "deg");
      p.style.background = COLORS[i % COLORS.length];
      p.style.animationDelay = Math.round(Math.random() * 60) + "ms";
      st.appendChild(p);
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1100); })(p);
    }
  }

  // ---------------------------------------------------------------- reactions
  var CLASS_FOR = {
    gift: "ls-rx-gift", book: "ls-rx-book", crown: "ls-rx-crown", clock: "ls-rx-clock", trophy: "ls-rx-trophy",
    bulb: "ls-rx-bulb", gamepad: "ls-rx-gamepad", house: "ls-rx-house", pencil: "ls-rx-pencil", clipboard: "ls-rx-clipboard",
    avatar: "ls-rx-avatar", bounce: "ls-rx-bounce", grow: "ls-rx-grow", wiggle: "ls-rx-wiggle", spin: "ls-rx-spin",
    squash: "ls-rx-squash", swing: "ls-rx-swing", clap: "ls-rx-clap", rewind: "ls-rx-rewind", rise: "ls-rx-rise", pop: "ls-rx-pop"
  };
  var DUR = 700;
  function react(st, id) {
    if (!st || reduced) return;
    var rx = reactionFor(id || "");
    var cls = CLASS_FOR[rx] || "ls-rx-pop";
    Object.keys(CLASS_FOR).forEach(function (k) { st.classList.remove(CLASS_FOR[k]); });
    st.classList.remove("ls-idle");
    void st.offsetWidth;
    Array.prototype.slice.call(st.classList).forEach(function (c) { if (c.indexOf("ls-happy-") === 0) st.classList.remove(c); });
    var ha = happyAnim[id];
    if (ha && typeof ha === "object" && ha.custom) { cls = ha.custom; }
    else if (ha && CLASS_FOR[ha] && rx !== "gift" && rx !== "book" && rx !== "clock") { rx = ha; cls = CLASS_FOR[rx]; }
    st.classList.add(cls);
    var sdur = happyAnim[id + "#dur"];
    if (sdur) st.style.animationDuration = Math.max(400, Math.min(900, sdur)) + "ms"; else st.style.animationDuration = "";
    showHappy(st, id, 900);
    var pt = happyAnim[id + "#particles"];
    if (pt && rx !== "gift" && rx !== "book") { burst(st, typeof pt === "number" ? Math.min(pt, 12) : 6, pt === "confetti" ? "conf" : "spark"); }
    // gift particles are emitted from inside the box once the lid lifts (giftBurst)
    else if (rx === "crown") burst(st, 7, "spark");
    else if (rx === "trophy" || rx === "bulb" || rx === "clipboard") burst(st, 6, "spark");
    else if (rx === "book") burst(st, 4, "spark");
    clearTimeout(st.__rxT);
    var hold = (rx === "gift" || rx === "book") ? 1150 : DUR + 50;
    st.__rxT = setTimeout(function () { st.classList.remove(cls); st.style.animationDuration = ""; }, hold);
    if (rx === "gift") giftBurst(st);
  }

  var BUILTIN_HAPPY = {"game-rechtschreibung": {"animation": {"name": "happy-rechtschreibung-giggle", "duration": "600ms", "keyframes": "@keyframes happy-rechtschreibung-giggle { 0%,100% { transform: translateY(0) rotate(0deg) scale(1); } 25% { transform: translateY(-3px) rotate(-3deg) scale(1.02); } 50% { transform: translateY(0) rotate(3deg) scale(1.03); } 75% { transform: translateY(-2px) rotate(-1deg) scale(1.01); } }"}, "particles": "mint and golden sparkles"}, "game-reime": {"animation": {"name": "happy-reime-sing", "duration": "600ms", "keyframes": "@keyframes happy-reime-sing { 0%,100% { transform: rotate(0deg) scale(1); } 25% { transform: rotate(-5deg) scale(1.02); } 50% { transform: rotate(5deg) scale(1.03); } 75% { transform: rotate(-2deg) scale(1.01); } }"}, "particles": "pink music notes and hearts"}, "game-satzzeichen": {"animation": {"name": "happy-satzzeichen-surprise", "duration": "600ms", "keyframes": "@keyframes happy-satzzeichen-surprise { 0%,100% { transform: translateY(0) rotate(0deg) scale(1); } 30% { transform: translateY(-4px) rotate(3deg) scale(1.03); } 60% { transform: translateY(0) rotate(-3deg) scale(1.01); } 80% { transform: translateY(-1px) rotate(1deg) scale(1); } }"}, "particles": "red and yellow stars"}, "game-schreiben": {"animation": {"name": "happy-schreiben-write", "duration": "600ms", "keyframes": "@keyframes happy-schreiben-write { 0%,100% { transform: translate(0,0) rotate(0deg) scale(1); } 25% { transform: translate(-3px,0) rotate(-4deg) scale(1.01); } 50% { transform: translate(3px,-1px) rotate(4deg) scale(1.02); } 75% { transform: translate(-2px,0) rotate(-2deg) scale(1.01); } }"}, "particles": "yellow and pink hearts"}, "game-steigerung": {"animation": {"name": "happy-steigerung-steps", "duration": "600ms", "keyframes": "@keyframes happy-steigerung-steps { 0%,100% { transform: translateY(0) scale(1); } 25% { transform: translateY(-2px) scale(1.02); } 50% { transform: translateY(-4px) scale(1.03); } 75% { transform: translateY(-1px) scale(1.01); } }"}, "particles": "golden stars"}, "game-uebersetzen": {"animation": {"name": "happy-uebersetzen-chat", "duration": "600ms", "keyframes": "@keyframes happy-uebersetzen-chat { 0%,100% { transform: translateX(0) rotate(0deg) scale(1); } 25% { transform: translateX(-3px) rotate(-3deg) scale(1.02); } 50% { transform: translateX(3px) rotate(3deg) scale(1.02); } 75% { transform: translateX(-1px) rotate(-1deg) scale(1.01); } }"}, "particles": "pink hearts"}, "game-vergangenheit": {"animation": {"name": "happy-vergangenheit-rewind", "duration": "600ms", "keyframes": "@keyframes happy-vergangenheit-rewind { 0%,100% { transform: rotate(0deg) scale(1); } 30% { transform: rotate(-8deg) scale(1.02); } 60% { transform: rotate(4deg) scale(1.02); } 80% { transform: rotate(-2deg) scale(1.01); } }"}, "particles": "golden sparkles"}, "game-wortarten": {"animation": {"name": "happy-wortarten-wobble", "duration": "600ms", "keyframes": "@keyframes happy-wortarten-wobble { 0%,100% { transform: rotate(0deg) scale(1,1); } 25% { transform: rotate(-3deg) scale(1.02,0.98); } 50% { transform: rotate(3deg) scale(0.99,1.03); } 75% { transform: rotate(-1deg) scale(1.01,0.99); } }"}, "particles": "yellow sparkles"}};

  // ---------------------------------------------------------------- happy frames (<id>_happy.webp delivered by app)
  var happyOk = {};
  var happyAnim = {};   // id -> animation name from parts.json suggestions
  function probeHappy(id) {
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { happyOk[id] = true; res(true); };
      im.onerror = function () { happyOk[id] = false; res(false); };
      im.src = "img/fluffy/" + id + "_happy.webp";
    });
  }
  var customCss = [];
  var NAME_MAP = { hop: "bounce", wiggle: "wiggle", bounce: "bounce", squash: "squash", pulse: "grow", wobble: "swing", jiggle: "wiggle", shake: "wiggle", spin: "spin", swing: "swing" };
  function addSuggestion(id, x) {
    if (!x) return;
    var a = x.animation || x.css || x.suggested_animation || x.suggestedAnimation;
    if (a && typeof a === "object" && a.keyframes) {
      var name = "lsHappy_" + String(id).replace(/[^a-z0-9]/gi, "_");
      var kf = String(a.keyframes).replace(/@keyframes\s+[A-Za-z0-9_\-]+/, "@keyframes " + name);
      // keep size: clamp any scale above 1.05
      kf = kf.replace(/scale\(([^)]*)\)/g, function (m, inner) {
        return "scale(" + inner.split(",").map(function (v) { var n = parseFloat(v); return n > 1.05 ? "1.05" : v.trim(); }).join(",") + ")";
      });
      customCss.push(kf);
      var dur = a.duration || "600ms";
      customCss.push('.ls-life.ls-happy-' + name + '{animation:' + name + ' ' + dur + ' ease-in-out}');
      happyAnim[id] = { custom: "ls-happy-" + name };
    } else if (a && typeof a === "object" && a.name) {
      var nm = NAME_MAP[a.name] || a.name;
      if (CLASS_FOR[nm]) happyAnim[id] = nm;
      if (a.duration_ms) happyAnim[id + "#dur"] = a.duration_ms;
    } else if (typeof a === "string") {
      var m = /(lsRx[A-Za-z]+)/.exec(a);
      if (m) happyAnim[id] = m[1];
      else if (/^[a-z\-]+$/.test(a) && CLASS_FOR[a]) happyAnim[id] = a;
    }
    if (x.particles) happyAnim[id + "#particles"] = x.particles;
  }
  function readSuggestions() {
    var seen = {};
    try {
      var src = parts && (parts.icons || parts.happy || parts.surprises);
      if (src) {
        var entries = Array.isArray(src) ? src.map(function (x) { return [x.id, x]; }) : Object.keys(src).map(function (k) { return [k, src[k]]; });
        entries.forEach(function (e) { if (e[1] && (e[1].animation || e[1].particles)) { addSuggestion(e[0], e[1]); seen[e[0]] = true; } });
      }
    } catch (_) {}
    Object.keys(BUILTIN_HAPPY).forEach(function (id) { if (!seen[id]) addSuggestion(id, BUILTIN_HAPPY[id]); });
    if (customCss.length) {
      var st = document.getElementById("ls-icon-life-custom");
      if (!st) { st = document.createElement("style"); st.id = "ls-icon-life-custom"; document.head.appendChild(st); }
      st.textContent = customCss.join("\n") + "\n@media(prefers-reduced-motion:reduce){.ls-life{animation:none !important}}";
    }
  }
  function showHappy(st, id, ms) {
    if (!st || !happyOk[id]) return;
    var img = st.__img;
    if (!img) return;
    if (!st.__origSrc) st.__origSrc = img.getAttribute("src");
    img.setAttribute("src", "img/fluffy/" + id + "_happy.webp");
    clearTimeout(st.__happyT);
    st.__happyT = setTimeout(function () { img.setAttribute("src", st.__origSrc); }, ms || 900);
  }
  var NAV_ID = { home: "nav-home", sheets: "nav-worksheets", games: "nav-games", tests: "nav-tests", wissen: "nav-wissen" };
  function navHappy(b, ms) {
    var id = NAV_ID[b.dataset.t];
    if (!id || !happyOk[id]) return;
    b.style.setProperty("--navico", 'url("img/fluffy/' + id + '_happy.webp")');
    clearTimeout(b.__happyT);
    b.__happyT = setTimeout(function () { b.style.removeProperty("--navico"); }, ms || 800);
  }

  // ---------------------------------------------------------------- delayed activation + double-tap guard
  // Elements whose activation opens something: let the reaction play first.
  var DELAY_SEL = ".ls-tile, .ls-cont3d, .sp-card .sp-play, .sp-card, #lsContBtn";
  var NAV_SEL = ".nav button";
  var busyUntil = 0;
  var replaying = false;
  function delayFor(el) {
    if (reduced) return 0;
    if (el.closest(NAV_SEL)) return 160;
    if (el.closest(".ls-t-free, .ls-t-par")) return 850; // gift opens / book opens: let the animation be seen
    return 400;
  }
  // window capture runs before document-level capture handlers of other modules
  window.addEventListener("click", function (e) {
    if (replaying) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest(DELAY_SEL + ", " + NAV_SEL);
    var now = Date.now();
    if (now < busyUntil) {
      // double tap while a reaction/navigation is pending: ignore
      if (el || t.closest("button, .card")) { e.preventDefault(); e.stopImmediatePropagation(); }
      return;
    }
    if (!el) return;
    var img = iconImgFor(el);
    var st = img && stageFor(img);
    if (st) react(st, idFromSrc(img.getAttribute("src")));
    var d = delayFor(el);
    if (!d) return;
    busyUntil = now + d + 250;
    e.preventDefault();
    e.stopImmediatePropagation();
    setTimeout(function () {
      replaying = true;
      try { el.click(); } finally { replaying = false; }
      setTimeout(function () { busyUntil = 0; }, 200);
    }, d);
  }, true);

  function iconImgFor(el) {
    if (el.matches(".nav button")) return null; // nav icons are CSS backgrounds; animated via ::before class on the button
    if (el.matches(".sp-card")) el = el.querySelector(".sp-play") || el;
    var img = el.querySelector("img.sp-ico, img");
    if (el.matches(".sp-play")) { var card = el.closest(".sp-card"); img = card && card.querySelector("img.sp-ico"); }
    return img;
  }

  // v14: instant non-blocking reaction for Tests chips, popup buttons, avatars, and plush UI icons
  document.addEventListener("pointerdown", function (e) {
    if (reduced) return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(DELAY_SEL + ", " + NAV_SEL)) return;
    var host = t.closest("#fTestSubj .chip, #fTestGrade .chip, #fSubj .chip, #fGrade .chip, #gTests .btn-p, #lsTestModal button, #mdl #mdlX, .ls-av-btn");
    if (!host) return;
    var img = host.querySelector("img");
    var st = img && stageFor(img);
    if (st) react(st, idFromSrc(img.getAttribute("src")));
  }, { passive: true });

  // nav: react on pointerup (activation delay handled above); animate the ::before icon through the button class
  document.addEventListener("pointerup", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".nav button") : null;
    if (!b || reduced) return;
    var t = b.dataset.t;
    var cls = "ls-navrx-" + t;
    b.classList.remove(cls); void b.offsetWidth; b.classList.add(cls);
    setTimeout(function () { b.classList.remove(cls); }, 650);
    navHappy(b, 800);
  }, true);

  // other icons (game tiles already covered, level modal icon, section headers, avatars): react without delaying
  document.addEventListener("pointerup", function (e) {
    var t = e.target;
    if (!t || !t.closest || reduced) return;
    if (t.closest(DELAY_SEL + ", " + NAV_SEL)) return;
    var host = t.closest(".sp-sec-h, .ls-av-pick, #lsHdrAvatar, .sp-modal-h, .ls-sub-h, .sp-done, .ls-prof-av");
    if (!host) return;
    var img = host.matches("img") ? host : host.querySelector("img");
    if (!img) return;
    var id = idFromSrc(img.getAttribute("src"));
    if (!id) return;
    react(stageFor(img), id);
  }, true);

  // ---------------------------------------------------------------- idle life
  function idleTick() {
    if (reduced || document.hidden) return;
    var stages = Array.prototype.filter.call(document.querySelectorAll(".ls-life"), function (s) {
      var r = s.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
    });
    if (!stages.length) return;
    var s = stages[Math.floor(Math.random() * stages.length)];
    if (s.__rxT && Array.prototype.some.call(s.classList, function (c) { return c.indexOf("ls-rx-") === 0; })) return;
    s.classList.remove("ls-idle"); void s.offsetWidth; s.classList.add("ls-idle");
    setTimeout(function () { s.classList.remove("ls-idle"); }, 1200);
  }

  // ---------------------------------------------------------------- live clock
  function svgHands() {
    var pv = pivot("clock_body", "49.47% 54.5%").split(' ');
    var x = parseFloat(pv[0]), y = parseFloat(pv[1]);
    if (!isFinite(x) || !isFinite(y)) { x = 49.47; y = 54.5; }
    var o = ' style="transform-origin:' + x + '% ' + y + '%"';
    function line(c, tail, len) {
      return '<line class="ls-hand ' + c + '" x1="' + x + '" y1="' + (y + tail) + '" x2="' + x + '" y2="' + (y - len) + '"' + o + '/>';
    }
    return '<svg class="ls-clock-svg" viewBox="0 0 100 100" aria-hidden="true">' +
      line("ls-hand-h", 2, 12.5) + line("ls-hand-m", 2.5, 21) + line("ls-hand-s", 4, 23) +
      '<circle class="ls-hand-pin" cx="' + x + '" cy="' + y + '" r="2.5"/></svg>';
  }
  var clocks = [];
  function setupClock(img) {
    var st = stageFor(img);
    if (!st || st.__clock) return;
    st.__clock = true;
    st.classList.add("ls-clock");
    if (has("clock_body.png")) {
      var body = layer(st, "clock_body.png", "ls-clock-body");
      st.classList.add("ls-clock-layered");
    }
    var hands = {};
    var wrap = document.createElement("span");
    wrap.className = "ls-clock-svgwrap";
    wrap.innerHTML = svgHands();
    st.appendChild(wrap);
    hands.svg = wrap;
    clocks.push({ st: st, hands: hands });
    tickClock();
  }
  function setRot(el, deg) { if (el) el.style.transform = "rotate(" + deg.toFixed(2) + "deg)"; }
  function tickClock() {
    var d = new Date();
    var s = d.getSeconds(), m = d.getMinutes(), h = d.getHours() % 12;
    var sd = s * 6, md = m * 6 + s * 0.1, hd = h * 30 + m * 0.5 + s / 120;
    clocks.forEach(function (c) {
      if (c.hands.svg) {
        setRot(c.hands.svg.querySelector(".ls-hand-h"), hd);
        setRot(c.hands.svg.querySelector(".ls-hand-m"), md);
        setRot(c.hands.svg.querySelector(".ls-hand-s"), sd);
      } else {
        setRot(c.hands.hour, hd); setRot(c.hands.minute, md); setRot(c.hands.second, sd);
      }
    });
  }
  function scheduleTick() {
    tickClock();
    setTimeout(scheduleTick, 1000 - (Date.now() % 1000) + 5);
  }

  // ---------------------------------------------------------------- scan DOM
  function scan() {
    var imgs = document.querySelectorAll(".ls-tile img, .ls-cont-l > img, .sp-card img.sp-ico, .sp-sec-h img, .sp-hero img, #lvModalIco, #spModalIco, #fTestSubj img, #fTestGrade img, #fSubj img, #fGrade img, #mdl .ws-modal-ico, #mdl #mdlX img, #gTests img.ls-btn-ico, #lsTestModal img.ls-ui-ico, .ls-av-btn img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var id = idFromSrc(img.getAttribute("src"));
      if (!id) continue;
      var st = stageFor(img);
      if (!st) continue;
      st.dataset.icon = id;
      if (id === "home-free") setupGift(st);
      if (id === "home-parents" && img.closest(".ls-tile")) setupBook(st);
      if (id === "home-reminder" && img.closest(".ls-tile")) setupClock(img);
    }
  }

  // ---------------------------------------------------------------- CSS
  var css = [
    ".ls-life{position:relative;display:inline-block;line-height:0;transform-origin:50% 85%}",
    ".ls-life>img{display:block}",
    ".ls-life-layer{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}",
    /* home layout like the mockup: big icon centered above the title, slightly overlapping the card top */
    ".ls-tiles{row-gap:36px !important;margin-top:18px}",
    ".ls-tile{overflow:visible !important;padding-top:84px !important;padding-bottom:10px !important;gap:3px !important}",
    ".ls-tile>.ls-life{position:absolute;left:50%;top:-20px;width:104px;height:104px;margin-left:-52px;z-index:2}",
    ".ls-tile>.ls-life>img,.ls-tile .ls-life-layer{width:104px;height:104px;object-fit:contain}",
    /* slightly more compact home so the language row fits above the floating menu */
    "#lsHomeV10{gap:9px !important;padding-bottom:6px !important}",
    ".ls-ny-banner{padding-top:7px !important;padding-bottom:7px !important}",
    ".ls-hero3d{padding:10px 14px !important}",
    ".ls-hero3d p{margin:2px 0 7px !important}",
    ".ls-hg{padding-top:5px !important;padding-bottom:5px !important}",
    ".ls-cont3d{padding-top:8px !important;padding-bottom:8px !important}",
    ".ls-lang-bar{padding:4px 12px !important}",
    ".ls-lang-bar select{padding-top:4px !important;padding-bottom:4px !important}",
    ".ls-cont-l>.ls-life{flex:0 0 auto;width:56px;height:56px}",
    ".ls-cont-l>.ls-life>img{width:56px !important;height:56px !important}",
    ".sp-card>.ls-life{display:inline-block}",
    /* layered gift / book: hide base image when layers exist */
    ".ls-life-book>img:not(.ls-life-layer){visibility:hidden}",
    /* gift at rest: original static image; layers only during the opening animation */
    ".ls-life-gift .ls-gift-body,.ls-life-gift .ls-gift-lid{visibility:hidden}",
    ".ls-life-gift.ls-rx-gift>img:not(.ls-life-layer){visibility:hidden}",
    ".ls-life-gift.ls-rx-gift .ls-gift-body,.ls-life-gift.ls-rx-gift .ls-gift-lid{visibility:visible}",
    ".ls-gift-lid{transition:none;z-index:3}",
    ".ls-book-open{opacity:0}",
    ".ls-book-heart{position:absolute;left:50%;top:30%;width:34% !important;height:34% !important;margin-left:-17%;opacity:0;font-size:28px;line-height:1;color:#ef4444;text-align:center}",
    /* clock */
    ".ls-clock-layered>img:not(.ls-life-layer){visibility:hidden}",
    ".ls-clock-svgwrap{position:absolute;inset:0;pointer-events:none;z-index:3}",
    ".ls-clock-svg{width:100%;height:100%;display:block;overflow:visible}",
    ".ls-hand{stroke-linecap:round;fill:none;transform-box:view-box;transform-origin:50% 50%}",
    ".ls-hand-h{stroke:#172554;stroke-width:5.4}",
    ".ls-hand-m{stroke:#1d4ed8;stroke-width:3.2}",
    ".ls-hand-s{stroke:#dc2626;stroke-width:1.4}",
    ".ls-hand-pin{fill:#dc2626;stroke:#fff;stroke-width:1.2}",
    /* particles */
    ".ls-life-p{position:absolute;left:50%;top:40%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:2px;pointer-events:none;animation:lsLifeP .85s ease-out both;z-index:5}",
    ".ls-life-p.spark{border-radius:50%;background:#fde047 !important;box-shadow:0 0 6px #fde047;width:7px;height:7px}",
    "@keyframes lsLifeP{0%{opacity:0;transform:translate3d(0,0,0) scale(0.3) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate3d(var(--dx),calc(var(--dy) + 26px),0) scale(1) rotate(var(--rot))}}",
    /* reactions (transform on the stage; layers add their own motion) */
    "@keyframes lsRxPop{0%{transform:scale(1)}30%{transform:scale(1.05,0.82)}55%{transform:scale(0.92,1.05) translateY(-8px)}75%{transform:scale(1.04,0.96)}100%{transform:scale(1)}}",
    "@keyframes lsRxWiggle{0%,100%{transform:rotate(0)}20%{transform:rotate(-12deg) scale(1.05)}40%{transform:rotate(10deg)}60%{transform:rotate(-7deg)}80%{transform:rotate(4deg)}}",
    "@keyframes lsRxBounce{0%{transform:translateY(0) scale(1)}25%{transform:translateY(3px) scale(1.05,0.86)}55%{transform:translateY(-16px) scale(0.94,1.05)}80%{transform:translateY(0) scale(1.05,0.94)}100%{transform:translateY(0) scale(1)}}",
    "@keyframes lsRxSwing{0%,100%{transform:rotate(0)}25%{transform:rotate(14deg)}50%{transform:rotate(-10deg)}75%{transform:rotate(5deg)}}",
    "@keyframes lsRxSquash{0%{transform:scale(1)}35%{transform:scale(1.05,0.72)}65%{transform:scale(0.88,1.05)}100%{transform:scale(1)}}",
    "@keyframes lsRxSpin{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(1.05)}100%{transform:rotate(360deg) scale(1)}}",
    "@keyframes lsRxHouse{0%{transform:translateY(0) scale(1)}20%{transform:translateY(2px) scale(1.05,0.88)}50%{transform:translateY(-18px) rotate(-4deg) scale(0.95,1.05)}75%{transform:translateY(0) scale(1.05,0.94)}88%{transform:translateY(-5px)}100%{transform:translateY(0)}}",
    "@keyframes lsRxPencil{0%{transform:rotate(0) translateX(0)}20%{transform:rotate(-10deg) translateX(-4px)}40%{transform:rotate(-4deg) translateX(3px)}60%{transform:rotate(-10deg) translateX(-3px)}80%{transform:rotate(-4deg) translateX(3px)}100%{transform:rotate(0)}}",
    "@keyframes lsRxClip{0%{transform:scale(1)}30%{transform:scale(0.9,1.05)}50%{transform:scale(1.05,0.9)}70%{transform:scale(0.97,1.03)}100%{transform:scale(1)}}",
    "@keyframes lsRxCrown{0%{transform:rotate(0) scale(1)}20%{transform:rotate(-9deg) scale(1.05)}40%{transform:rotate(8deg) scale(1.05)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}100%{transform:rotate(0) scale(1)}}",
    "@keyframes lsRxTrophy{0%{transform:translateY(0) rotate(0) scale(1)}20%{transform:translateY(3px) scale(1.05,0.85)}50%{transform:translateY(-22px) rotate(8deg) scale(0.95,1.05)}70%{transform:translateY(0) rotate(-5deg) scale(1.05,0.92)}85%{transform:translateY(-6px) rotate(2deg)}100%{transform:translateY(0) rotate(0)}}",
    "@keyframes lsRxClock{0%{transform:rotate(0)}15%{transform:rotate(-10deg)}35%{transform:rotate(9deg)}55%{transform:rotate(-6deg)}75%{transform:rotate(3deg)}100%{transform:rotate(0)}}",
    "@keyframes lsRxBulb{0%{filter:brightness(1)}30%{filter:brightness(1.45) drop-shadow(0 0 12px #fde047)}60%{filter:brightness(1.2) drop-shadow(0 0 8px #fde047)}100%{filter:brightness(1)}}",
    "@keyframes lsRxGamepad{0%,100%{transform:rotate(0) translateX(0)}20%{transform:rotate(-8deg) translateX(-3px)}40%{transform:rotate(8deg) translateX(3px)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}}",
    "@keyframes lsRxAvatar{0%{transform:scale(1)}30%{transform:scale(1.05,0.88)}55%{transform:scale(0.92,1.05) translateY(-6px)}100%{transform:scale(1)}}",
    "@keyframes lsRxGrow{0%{transform:scale(1)}40%{transform:scale(1.05) translateY(-4px)}70%{transform:scale(0.96)}100%{transform:scale(1)}}",
    "@keyframes lsRxClap{0%,100%{transform:scale(1)}25%{transform:scale(0.9,1.05)}50%{transform:scale(1.05,0.92)}75%{transform:scale(0.95,1.04)}}",
    "@keyframes lsRxRewind{0%{transform:rotate(0)}60%{transform:rotate(-360deg)}100%{transform:rotate(-360deg)}}",
    "@keyframes lsRxRise{0%{transform:translateY(0)}40%{transform:translateY(-14px) scale(1.05)}100%{transform:translateY(0)}}",
    ".ls-rx-pop{animation:lsRxPop .6s ease}",
    ".ls-rx-wiggle{animation:lsRxWiggle .6s ease}",
    ".ls-rx-bounce{animation:lsRxBounce .65s ease}",
    ".ls-rx-swing{animation:lsRxSwing .65s ease;transform-origin:50% 10%}",
    ".ls-rx-squash{animation:lsRxSquash .55s ease}",
    ".ls-rx-spin{animation:lsRxSpin .65s ease-in-out}",
    ".ls-rx-house{animation:lsRxHouse .65s ease}",
    ".ls-rx-pencil{animation:lsRxPencil .65s ease}",
    ".ls-rx-clipboard{animation:lsRxClip .55s ease}",
    ".ls-rx-crown{animation:lsRxCrown .7s ease}",
    ".ls-rx-trophy{animation:lsRxTrophy .7s ease}",
    ".ls-rx-clock{animation:lsRxClock .7s ease}",
    ".ls-rx-avatar{animation:lsRxAvatar .6s ease}",
    ".ls-rx-grow{animation:lsRxGrow .6s ease}",
    ".ls-rx-clap{animation:lsRxClap .6s ease}",
    ".ls-rx-rewind{animation:lsRxRewind .7s ease-in-out}",
    ".ls-rx-rise{animation:lsRxRise .6s ease}",
    ".ls-rx-bulb{animation:lsRxBounce .6s ease}",
    ".ls-rx-bulb>img{animation:lsRxBulb .7s ease}",
    ".ls-rx-gamepad{animation:lsRxGamepad .6s ease}",
    /* gift: lid pops off (layered) */
    "@keyframes lsLidPop{0%{transform:translateY(0) rotate(0) scale(1)}12%{transform:translateY(1%) rotate(-3deg)}20%{transform:translateY(0) rotate(3deg)}26%{transform:translateY(-2%) rotate(-2deg)}46%{transform:translateY(-27%) rotate(-12deg) scale(1.02)}58%{transform:translateY(-23%) rotate(7deg)}70%{transform:translateY(-25%) rotate(-4deg)}86%{transform:translateY(-6%) rotate(3deg)}94%{transform:translateY(1%) rotate(-1deg)}100%{transform:translateY(0) rotate(0)}}",
    ".ls-rx-gift.ls-life-gift .ls-gift-lid{animation:lsLidPop 1.05s cubic-bezier(.3,1.15,.5,1);z-index:3}",
    "@keyframes lsGiftShake{0%{transform:translateX(0) rotate(0) scale(1)}5%{transform:translateX(-3px) rotate(-3deg) scale(1.02,0.97)}10%{transform:translateX(3px) rotate(3deg)}15%{transform:translateX(-2px) rotate(-2deg)}20%{transform:translateX(1px) rotate(1deg) scale(1.03,0.95)}32%{transform:translateY(2px) scale(1.04,0.94)}44%{transform:translateY(-5px) rotate(-2deg) scale(0.98,1.03)}60%{transform:translateY(0) rotate(1deg) scale(1)}80%{transform:translateY(-1px) scale(1.01,0.99)}100%{transform:translateX(0) rotate(0) scale(1)}}",
    ".ls-rx-gift{animation:lsGiftShake 1.05s ease-in-out}",
    ".ls-rx-gift:not(.ls-life-gift)>img{animation:lsGiftShake 1.05s ease-in-out}",
    ".ls-gift-body{z-index:2}",
    ".ls-tile>.ls-life.ls-rx-gift{z-index:6}",
    ".ls-tile:has(>.ls-life.ls-rx-gift){z-index:6}",
    ".ls-gift-glow{position:absolute;left:50%;top:30%;width:70%;height:50%;margin-left:-35%;border-radius:50%;pointer-events:none;opacity:0;z-index:1;background:radial-gradient(ellipse at center,rgba(255,236,150,.95) 0%,rgba(255,196,80,.55) 40%,rgba(255,170,60,0) 72%)}",
    "@keyframes lsGiftGlow{0%,18%{opacity:0;transform:scale(.4)}40%{opacity:1;transform:scale(1.15)}70%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}",
    ".ls-gift-glow.on{animation:lsGiftGlow 1.05s ease-out}",
    ".ls-gift-p{z-index:4;top:34% !important;animation:lsGiftP 1s cubic-bezier(.2,.7,.3,1) both !important}",
    ".ls-gift-star{width:12px !important;height:12px !important;margin:-6px 0 0 -6px !important;border-radius:0 !important;background:#fbbf24 !important;box-shadow:0 0 6px #fde047;clip-path:polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}",
    "@keyframes lsGiftP{0%{opacity:0;transform:translate3d(0,6px,0) scale(.2) rotate(0)}12%{opacity:1}60%{opacity:1}100%{opacity:0;transform:translate3d(var(--dx),calc(var(--dy) + 34px),0) scale(1) rotate(var(--rot))}}",
    /* book: opens, heart bounces */
    "@keyframes lsBookOpen{0%{opacity:0;transform:scale(0.9)}30%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}",
    "@keyframes lsBookClose{0%{opacity:1}100%{opacity:0}}",
    ".ls-rx-book.ls-life-book .ls-book-open{animation:lsBookOpen .45s cubic-bezier(.3,1.4,.5,1) forwards}",
    ".ls-rx-book.ls-life-book .ls-book-closed{animation:lsBookClose .2s ease forwards}",
    ".ls-life-book:not(.ls-rx-book) .ls-book-open{transition:opacity .25s ease .3s}",
    ".ls-life-book:not(.ls-rx-book) .ls-book-closed{transition:opacity .25s ease .3s}",
    "@keyframes lsHeartBounce{0%{opacity:0;transform:translateY(10px) scale(0.3)}30%{opacity:1;transform:translateY(-18px) scale(1.05)}55%{opacity:1;transform:translateY(-30px) scale(1)}100%{opacity:0;transform:translateY(-46px) scale(0.9)}}",
    ".ls-rx-book .ls-book-heart{animation:lsHeartBounce .75s ease .1s}",
    ".ls-rx-book:not(.ls-life-book){animation:lsRxPop .6s ease}",
    /* idle life */
    "@keyframes lsIdleWiggle{0%,100%{transform:rotate(0) scale(1)}30%{transform:rotate(-4deg) scale(1.03)}60%{transform:rotate(3deg)}80%{transform:rotate(-1deg)}}",
    ".ls-idle{animation:lsIdleWiggle 1.1s ease-in-out}",
    /* nav icon reactions on the ::before icon layer */
    ".nav button[class*='ls-navrx-']::before{animation-duration:.6s !important}",
    ".nav button.ls-navrx-home::before{animation:lsRxHouse .6s ease !important}",
    ".nav button.ls-navrx-sheets::before{animation:lsRxPencil .6s ease !important}",
    ".nav button.ls-navrx-games::before{animation:lsRxGamepad .6s ease !important}",
    ".nav button.ls-navrx-tests::before{animation:lsRxClip .55s ease !important}",
    ".nav button.ls-navrx-wissen::before{animation:lsRxBounce .6s ease !important;filter:brightness(1.35) drop-shadow(0 0 10px #fde047) !important}",
    "@media(prefers-reduced-motion:reduce){.ls-life,.ls-life *,.nav button[class*='ls-navrx-']::before{animation:none !important}.ls-life-p{display:none !important}}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById("ls-icon-life-css")) return;
    var s = document.createElement("style"); s.id = "ls-icon-life-css"; s.textContent = css; document.head.appendChild(s);
  }

  function init() {
    injectCss();
    loadParts().then(function () {
      scan();
      var pending = false;
      new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; try { scan(); } catch (e) { log("scan " + e); } }, 40);
      }).observe(document.body, { childList: true, subtree: true });
    });
    scheduleTick();
    document.addEventListener("visibilitychange", function () { if (!document.hidden) tickClock(); });
    window.addEventListener("focus", tickClock);
    setInterval(idleTick, 4200);
    try { window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", function (e) { reduced = e.matches; }); } catch (_) {}
  }

  window.LSIconLife = {
    react: function (el) { var img = el.tagName === "IMG" ? el : el.querySelector("img"); if (img) react(stageFor(img), idFromSrc(img.getAttribute("src"))); },
    parts: function () { return partsOk; },
    tick: tickClock
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
