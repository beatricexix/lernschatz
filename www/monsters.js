(function () {
  "use strict";
  // LernSchatz v14: Playful fluffy monsters (monsters.js)
  // Gags: run across bottom, peek from behind card/edge/popup, hide & reappear, home icon/nav swap (visual transforms only).
  // Never blocks controls (pointer-events:none on layer), respects consent/parent-gate/billing/sign-in, quiet during active test/game,
  // pauses when hidden, off with prefers-reduced-motion, toggle persisted in localStorage "ls_monsters" (default on).

  var KEY = "ls_monsters";
  var DIR = "img/monsters/";
  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) {}

  var I18N = {
    de: ["Monster", "Monster ausschalten", "Monster einschalten"],
    en: ["Monsters", "Turn monsters off", "Turn monsters on"],
    fr: ["Monstres", "Désactiver les monstres", "Activer les monstres"],
    ro: ["Monștri", "Oprește monștrii", "Pornește monștrii"],
    tr: ["Canavarlar", "Canavarları kapat", "Canavarları aç"],
    pl: ["Potworki", "Wyłącz potworki", "Włącz potworki"],
    ru: ["Монстрики", "Выключить монстриков", "Включить монстриков"],
    ar: ["الوحوش", "إيقاف الوحوش", "تشغيل الوحوش"],
    it: ["Mostri", "Disattiva i mostri", "Attiva i mostri"],
    es: ["Monstruos", "Desactivar monstruos", "Activar monstruos"],
    uk: ["Монстрики", "Вимкнути монстриків", "Увімкнути монстриків"],
    fa: ["هیولاها", "خاموش کردن هیولاها", "روشن کردن هیولاها"],
    sr: ["Čudovišta", "Isključi čudovišta", "Uključi čudovišta"]
  };

  function lang() {
    try { return window.LSUI ? window.LSUI.lang() : (localStorage.getItem("ls_lang") || "de"); } catch (_) { return "de"; }
  }
  function txt(i) {
    var l = lang();
    return ((I18N[l] || I18N.de)[i]) || I18N.de[i];
  }

  var enabled = true;
  try { if (localStorage.getItem(KEY) === "off") enabled = false; } catch (_) {}

  var monsters = [];
  var layerEl = null;
  var activeCleanups = [];
  var swapCleanups = [];
  var timer = null;
  var running = false;
  var paused = false;

  function log(m) { try { console.log("[LSMonsters] " + m); } catch (_) {} }

  var css = [
    "#lsMonsterLayer{position:fixed;inset:0;pointer-events:none;z-index:960;overflow:hidden}",
    "#lsMonsterLayer.ls-m-modal{z-index:10040}",
    "#lsMonsterLayer.ls-m-behind{z-index:10010}",
    ".ls-m-clip{position:fixed;overflow:hidden;pointer-events:none;transform-origin:center center}",
    ".ls-monster{position:absolute;pointer-events:none;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;will-change:transform}",
    ".ls-monster img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(15,23,42,.22))}",
    ".ls-m-runner{position:fixed;bottom:86px;left:0;width:88px;height:88px;pointer-events:none;cursor:pointer;will-change:transform}",
    ".ls-m-runner img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(15,23,42,.22))}",
    "@keyframes lsMBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-9px) rotate(3deg)}}",
    ".ls-m-bob{animation:lsMBob .34s ease-in-out infinite}",
    "@keyframes lsMLaugh{0%{transform:scale(1) rotate(0)}25%{transform:scale(1.12) rotate(-8deg)}55%{transform:scale(1.06) rotate(8deg)}100%{transform:scale(.4) translateY(-90px) rotate(20deg);opacity:0}}",
    ".ls-m-flee{animation:lsMLaugh .48s cubic-bezier(.34,1.3,.64,1) forwards !important;pointer-events:none !important}",
    ".ls-m-spark{position:fixed;pointer-events:none;font-size:18px;z-index:10060;animation:lsMSpark .65s ease-out forwards}",
    "@keyframes lsMSpark{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--dx,0px),var(--dy,-45px)) scale(1.2)}}",
    /* Nav visual-only swap offset (button hit area never moves) */
    "#lsMonsterLayer .ls-monster.ls-m-carry{z-index:3}",
    ".nav button.ls-m-navswap::before{animation:none !important;transition:transform .75s cubic-bezier(.45,.05,.25,1) !important;transform:translate3d(var(--ls-mx,0px),var(--ls-my,0px),0) !important}",
    ".ls-tile>.ls-life.ls-m-tileswap{transition:transform .52s cubic-bezier(.34,1.38,.64,1) !important;z-index:8 !important}",
    /* Toggle button matching #lsHapticsBtn & #spModalMute */
    "#lsMonstersBtn{flex:0 0 auto;width:52px;height:52px;min-width:48px;min-height:48px;border:none;border-radius:50%;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#ffffff,#dcfce7);box-shadow:0 4px 0 #86efac,0 6px 10px rgba(0,0,0,.18);-webkit-tap-highlight-color:transparent;padding:0}",
    "#lsMonstersBtn.off{background:linear-gradient(180deg,#f1f5f9,#e2e8f0);box-shadow:0 4px 0 #cbd5e1,0 6px 10px rgba(0,0,0,.18)}",
    "#lsMonstersBtn img{width:34px;height:34px;object-fit:contain;pointer-events:none}",
    "#lsMonstersProfBtn{display:inline-flex;align-items:center;gap:8px;width:100%;justify-content:center;margin-top:8px}",
    "#lsMonstersProfBtn img{width:26px;height:26px;object-fit:contain}",
    "@media(prefers-reduced-motion:reduce){#lsMonsterLayer{display:none !important}}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById("ls-monsters-css")) return;
    var s = document.createElement("style");
    s.id = "ls-monsters-css";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function ensureLayer() {
    if (!layerEl) {
      layerEl = document.createElement("div");
      layerEl.id = "lsMonsterLayer";
      layerEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(layerEl);
    }
    return layerEl;
  }

  function isVisibleEl(sel) {
    var el = document.querySelector(sel);
    if (!el) return false;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  // Real modal ids (verified against the code that creates them):
  // consent #v7ConsentModal / #v7TermsModal, onboarding #onbLoginModal, reminder #v7ReminderModal,
  // parent gate #parentGateModal, Elternbereich #elternModal, subscription #subModal, profile #profileModal.
  var BLOCK_IDS = ["lsGradePick", "lsTermsGate", "v7ConsentModal", "v7TermsModal", "onbLoginModal", "v7ReminderModal", "parentGateModal", "elternModal", "subModal", "profileModal"];
  function isBlocked() {
    if (document.hidden) return true;
    // Never appear over consent, onboarding, parent gate, Elternbereich, subscription, profile, billing, or sign-in
    for (var i = 0; i < BLOCK_IDS.length; i++) {
      if (isVisibleEl("#" + BLOCK_IDS[i])) return true;
    }
    if (isVisibleEl("#v7TermsAccept") || isVisibleEl("#onbNameInp")) return true;
    if (isVisibleEl("#billingAccountUI") || isVisibleEl("#gsiPanel")) return true;
    return false;
  }

  function isQuietContext() {
    return isVisibleEl("#spModal.open") || isVisibleEl("#lsTestModal.open") || isVisibleEl("#levelModal.open");
  }

  function isHomeVisible() {
    var ph = document.getElementById("p-home");
    if (!ph || getComputedStyle(ph).display === "none") return false;
    if (isQuietContext() || isBlocked()) return false;
    if (document.querySelector(".ls-sub-modal.open, .modal.open")) return false;
    return true;
  }

  function pickMonster() {
    if (!monsters.length) return null;
    return monsters[Math.floor(Math.random() * monsters.length)];
  }
  function imgUrl(m, state) { return DIR + m.id + "_" + state + ".webp"; }

  function restoreSwaps() {
    while (swapCleanups.length) {
      try { swapCleanups.pop()(); } catch (_) {}
    }
  }

  function clearActive() {
    restoreSwaps();
    while (activeCleanups.length) {
      try { activeCleanups.pop()(); } catch (_) {}
    }
    if (layerEl) {
      layerEl.innerHTML = "";
      layerEl.classList.remove("ls-m-modal");
      layerEl.classList.remove("ls-m-behind");
    }
    running = false;
  }

  function burstSparks(x, y) {
    var syms = ["✨", "💛", "⭐", "🎉"];
    for (var i = 0; i < 6; i++) {
      var sp = document.createElement("span");
      sp.className = "ls-m-spark";
      sp.textContent = syms[i % syms.length];
      sp.style.left = x + "px";
      sp.style.top = y + "px";
      var ang = (Math.PI * 2 * i) / 6;
      sp.style.setProperty("--dx", Math.round(Math.cos(ang) * 44) + "px");
      sp.style.setProperty("--dy", Math.round(Math.sin(ang) * 44 - 18) + "px");
      document.body.appendChild(sp);
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 700); })(sp);
    }
  }

  // Monsters are pointer-events:none, so taps always reach the control underneath.
  // A passive document-level listener makes a monster laugh and run away when a tap lands inside its visible rect.
  function fleeMonster(el) {
    if (!el || el.__fled) return;
    el.__fled = true;
    var m = el.__monster;
    if (el.__img && m) el.__img.src = imgUrl(m, "happy");
    el.classList.add("ls-m-flee");
    var r = el.getBoundingClientRect();
    burstSparks(r.left + r.width / 2, r.top + r.height / 2);
    try { if (window.LSHaptics) window.LSHaptics.tap(); } catch (_) {}
    restoreSwaps();
    if (el.__onFlee) el.__onFlee();
    setTimeout(function () { clearActive(); }, 520);
  }
  function bindTapToFlee(el, imgEl, m, onFlee) {
    el.__monster = m; el.__img = imgEl; el.__onFlee = onFlee || null;
  }
  function visibleMonsterRect(el) {
    var r = el.getBoundingClientRect();
    var clip = el.parentNode && el.parentNode.classList && el.parentNode.classList.contains("ls-m-clip") ? el.parentNode.getBoundingClientRect() : null;
    var l = r.left, t = r.top, rr = r.right, b = r.bottom;
    if (clip) { l = Math.max(l, clip.left); t = Math.max(t, clip.top); rr = Math.min(rr, clip.right); b = Math.min(b, clip.bottom); }
    l = Math.max(l, 0); t = Math.max(t, 0); rr = Math.min(rr, window.innerWidth); b = Math.min(b, window.innerHeight);
    return { left: l, top: t, right: rr, bottom: b };
  }
  function onDocTap(e) {
    if (!running) return;
    var x = e.clientX, y = e.clientY;
    if (typeof x !== "number") return;
    var els = document.querySelectorAll("#lsMonsterLayer .ls-monster, #lsMonsterLayer .ls-m-runner");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.__fled) continue;
      if (el.classList.contains("ls-monster")) {
        var cs = getComputedStyle(el);
        if (Number(cs.opacity) < 0.3) continue;
      }
      var r = visibleMonsterRect(el);
      if (r.right - r.left < 6 || r.bottom - r.top < 6) continue;
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) { fleeMonster(el); break; }
    }
  }

  // ---- GAG 1: Run across the bottom ----
  function gagRun(m) {
    var layer = ensureLayer();
    var vw = window.innerWidth || 390;
    var rtl = Math.random() < 0.5;
    var el = document.createElement("div");
    el.className = "ls-m-runner";
    el.dataset.monster = m.id;
    el.dataset.gag = "run";
    var im = document.createElement("img");
    im.src = imgUrl(m, "run");
    im.alt = "";
    im.className = "ls-m-bob";
    if (rtl) im.style.transform = "scaleX(-1)";
    el.appendChild(im);
    layer.appendChild(el);

    var startX = rtl ? vw + 20 : -110;
    var endX = rtl ? -110 : vw + 20;
    el.style.transform = "translate3d(" + startX + "px,0,0)";

    var dur = 3600;
    var t0 = performance.now();
    var raf = 0;
    function step(now) {
      if (el.__fled || !running) return;
      var p = Math.min(1, (now - t0) / dur);
      var x = startX + (endX - startX) * p;
      el.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
      if (p < 1) raf = requestAnimationFrame(step);
      else clearActive();
    }
    raf = requestAnimationFrame(step);
    activeCleanups.push(function () { cancelAnimationFrame(raf); });
    bindTapToFlee(el, im, m);
    log("gag run: " + m.id);
  }

  // Helper: clipped peek aligned flush with an edge (*_peek.webp is cut flat at bottom)
  // v14 QA: larger (92px), never covering an icon, never clipped by the screen edge.
  function spawnPeek(m, opts, onDone) {
    var layer = ensureLayer();
    if (opts.overModal) layer.classList.add("ls-m-modal");
    if (opts.behind) layer.classList.add("ls-m-behind");
    var size = opts.size || 92;
    var clip = document.createElement("div");
    clip.className = "ls-m-clip";
    clip.style.width = size + "px";
    clip.style.height = size + "px";
    clip.style.left = Math.round(opts.left) + "px";
    clip.style.top = Math.round(opts.top) + "px";
    if (opts.clipBottom != null) clip.style.height = Math.max(8, Math.round(opts.clipBottom - opts.top)) + "px";

    var el = document.createElement("div");
    el.className = "ls-monster";
    el.dataset.monster = m.id;
    el.dataset.gag = opts.gag || "peek";
    el.style.inset = "0";
    if (opts.clipBottom != null) { el.style.bottom = "auto"; el.style.width = size + "px"; el.style.height = size + "px"; }
    // side peeks: lie the monster on its side so the flat bottom faces the screen edge,
    // and push it outward so the flat cut meets the edge line (still fully inside the clip box)
    var rot = opts.rotate ? " rotate(" + opts.rotate + "deg)" : "";
        var outX = ""; // keep the rotated peek fully inside the clip so it is never cut by the screen edge
    var hidden = "translateY(105%)" + rot;
    var shown = (opts.edge ? "translateY(0%)" + outX : "translateY(4%)") + rot;
    if (opts.clipBottom != null) shown = "translateY(-" + Math.max(0, Math.round(size - (opts.clipBottom - opts.top))) + "px)";
    el.style.transform = hidden;
    el.style.transition = "transform .42s cubic-bezier(.34,1.3,.64,1)";
    var im = document.createElement("img");
    im.src = imgUrl(m, "peek");
    im.alt = "";
    el.appendChild(im);
    clip.appendChild(el);
    layer.appendChild(clip);

    var timers = [];
    timers.push(setTimeout(function () {
      if (!el.__fled) el.style.transform = shown;
    }, 30));
    timers.push(setTimeout(function () {
      if (!el.__fled) el.style.transform = "translateY(108%)" + rot;
    }, (opts.holdMs || 1800) + 420));
    timers.push(setTimeout(function () {
      if (clip.parentNode) clip.parentNode.removeChild(clip);
      if (onDone) onDone();
    }, (opts.holdMs || 1800) + 920));

    activeCleanups.push(function () { timers.forEach(clearTimeout); });
    bindTapToFlee(el, im, m, function () { timers.forEach(clearTimeout); });
    return clip;
  }

  function edgeSpot(size) {
    var vw = window.innerWidth || 390;
    var vh = window.innerHeight || 840;
    var rightSide = Math.random() < 0.5;
    var top = Math.max(150, Math.min(vh - 260, 200 + Math.random() * (vh - 460)));
    return { left: rightSide ? vw - size : 0, top: top, size: size, rotate: rightSide ? -90 : 90, edge: true, overModal: false };
  }

  function pickPeekSpot(edgeOnly) {
    var vw = window.innerWidth || 390;
    var vh = window.innerHeight || 840;
    var size = 92;
    // Test pop-up / game modal: peek over the TOP edge of the modal card, near a corner, fully on screen.
    var modalCard = null;
    var tm = document.getElementById("lsTestModal");
    if (tm && tm.classList.contains("open")) modalCard = tm.querySelector(".lst-card");
    if (!modalCard) { var sm = document.getElementById("spModal"); if (sm && sm.classList.contains("open")) modalCard = sm.querySelector(".sp-modal-card"); }
    if (modalCard) {
      var mr = modalCard.getBoundingClientRect();
      if (mr.top < size - 4 + 8) {
        // Tall card (e.g. result view): too little room above it for a full peek.
        // Show the monster peeking over the card's top edge, clipped at that edge so it stays
        // behind the card and never reaches the title or the close button.
        var sz2 = size;
        var lx2 = mr.left + mr.width * 0.42 - sz2 / 2;
        lx2 = Math.max(4, Math.min(vw - sz2 - 4, lx2));
        return { left: lx2, top: Math.max(0, mr.top - sz2), size: sz2, rotate: 0, overModal: true, clipBottom: mr.top };
      }
      var lx = mr.left + mr.width * 0.42 - size / 2; // left-of-centre: clear of the close button at the top right
      lx = Math.max(4, Math.min(vw - size - 4, lx));
      return { left: lx, top: Math.max(4, mr.top - size + 4), size: size, rotate: 0, overModal: true };
    }
    if (!edgeOnly) {
      var cards = Array.prototype.filter.call(
        document.querySelectorAll(".ls-tile, .ls-cont3d, .sp-card"),
        function (c) {
          var r = c.getBoundingClientRect();
          return r.width > 110 && r.top > 150 && r.top < vh - 200 && r.left >= 0 && r.right <= vw + 4;
        }
      );
      if (cards.length && Math.random() < 0.75) {
        var c = cards[Math.floor(Math.random() * cards.length)];
        var r = c.getBoundingClientRect();
        var cands;
        if (c.classList.contains("ls-tile")) { var inner = (r.left + r.width / 2 < vw / 2) ? r.right - size * 0.42 : r.left - size * 0.58; cands = [inner]; } // icon is centered: use a shoulder
        else if (c.classList.contains("ls-cont3d")) cands = [r.left + r.width * 0.5 - size / 2];
        else cands = [r.right - size - 14, r.left + 14];
        var left = cands[Math.floor(Math.random() * cands.length)];
        left = Math.max(4, Math.min(vw - size - 4, left));
        return { left: left, top: r.top - size + 5, size: size, rotate: 0, overModal: false };
      }
    }
    return edgeSpot(size);
  }

  // ---- GAG 2: Peek from behind card, popup, or screen edge ----
  function gagPeek(m, edgeOnly) {
    var spot = pickPeekSpot(edgeOnly);
    spot.gag = edgeOnly ? "edgePeek" : "peek";
    spot.holdMs = edgeOnly ? 1200 : 1850;
    spawnPeek(m, spot, function () { clearActive(); });
    log("gag " + spot.gag + ": " + m.id);
  }

  // ---- GAG 3: Hide and reappear elsewhere ----
  function gagHideSeek(m) {
    var s1 = pickPeekSpot(false);
    s1.gag = "hideSeek";
    s1.holdMs = 1100;
    spawnPeek(m, s1, function () {
      if (!running) return;
      var t = setTimeout(function () {
        if (!running) return;
        var s2 = pickPeekSpot(true);
        s2.gag = "hideSeek";
        s2.holdMs = 1500;
        spawnPeek(m, s2, function () { clearActive(); });
      }, 450);
      activeCleanups.push(function () { clearTimeout(t); });
    });
    log("gag hideSeek: " + m.id);
  }

  // ---- GAG 4: On Home, carry/swap two home card icons or two bottom-nav icons (visual transforms only!) ----
  // v14 QA: clearly visible sequence: monster walks to icon A, grabs it (A lifts), carries it over to B's
  // place while B slides across to A's place, stays swapped ~3 s, then both spring back.
  function gagSwap(m) {
    if (!isHomeVisible()) { gagPeek(m, false); return; }
    var vw0 = window.innerWidth || 390, vh0 = window.innerHeight || 840;
    var navEl = document.querySelector(".nav");
    var navTop = navEl ? navEl.getBoundingClientRect().top : vh0;
    function fullyVisible(elm) {
      var r = elm.getBoundingClientRect();
      return r.width > 8 && r.height > 8 && r.top >= 0 && r.left >= 0 && r.right <= vw0 + 1 && r.bottom <= Math.min(vh0, navTop) - 2;
    }
    var useNav = Math.random() < 0.5;
    var a, b, hostA, hostB, rA, rB;
    // tile pairs: same row, neighbours, both fully visible (icon included)
    var pairs = [];
    var tiles = Array.prototype.filter.call(document.querySelectorAll("#p-home .ls-tile"), fullyVisible);
    for (var ti = 0; ti < tiles.length; ti++) {
      for (var tj = ti + 1; tj < tiles.length; tj++) {
        var ri = tiles[ti].getBoundingClientRect(), rj = tiles[tj].getBoundingClientRect();
        if (Math.abs(ri.top - rj.top) > 6) continue;
        var gap = Math.max(ri.left, rj.left) - Math.min(ri.right, rj.right);
        if (gap > 40) continue;
        var ia = tiles[ti].querySelector(":scope > .ls-life") || tiles[ti].querySelector(":scope > img");
        var ib = tiles[tj].querySelector(":scope > .ls-life") || tiles[tj].querySelector(":scope > img");
        if (ia && ib && fullyVisible(ia) && fullyVisible(ib)) pairs.push([tiles[ti], tiles[tj], ia, ib]);
      }
    }
    if (!useNav && !pairs.length) useNav = true;
    if (useNav) {
      var navBtns = Array.prototype.filter.call(document.querySelectorAll(".nav button"), function (nb) {
        var r = nb.getBoundingClientRect();
        return r.width > 8 && r.height > 8 && r.top >= 0 && r.left >= 0 && r.right <= vw0 + 1 && r.bottom <= vh0 + 1;
      });
      if (navBtns.length >= 2) {
        var i1 = Math.floor(Math.random() * (navBtns.length - 1));
        a = navBtns[i1]; b = navBtns[i1 + 1]; hostA = a; hostB = b; // neighbouring nav icons
      } else if (pairs.length) useNav = false;
    }
    if (!useNav) {
      if (!pairs.length) { gagPeek(m, false); return; }
      var pr = pairs[Math.floor(Math.random() * pairs.length)];
      hostA = pr[0]; hostB = pr[1]; a = pr[2]; b = pr[3];
    }
    if (!a || !b) { gagPeek(m, false); return; }
    rA = a.getBoundingClientRect(); rB = b.getBoundingClientRect();
    var cA = { x: rA.left + rA.width / 2, y: rA.top + rA.height / 2 };
    var cB = { x: rB.left + rB.width / 2, y: rB.top + rB.height / 2 };
    var dx = cB.x - cA.x, dy = cB.y - cA.y;

    var MS = 84;
    var layer = ensureLayer();
    var el = document.createElement("div");
    el.className = "ls-monster";
    el.dataset.monster = m.id;
    el.dataset.gag = "swap";
    el.style.width = MS + "px";
    el.style.height = MS + "px";
    el.style.transition = "none";
    var im = document.createElement("img");
    im.src = imgUrl(m, "run");
    im.alt = "";
    el.appendChild(im);
    layer.appendChild(el);

    // monster stands just above the icon (nav: above the nav bar), never covering it
    function monsterPos(cx, iconTop) { return { x: cx - MS / 2, y: iconTop - MS + 10 }; }
    var mA = monsterPos(cA.x, rA.top), mB = monsterPos(cB.x, rB.top);
    var vw = window.innerWidth || 390;
    var startX = dx > 0 ? Math.max(-MS * 0.6, mA.x - 90) : Math.min(vw - MS * 0.4, mA.x + 90);
    function place(p, extra) { el.style.transform = "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px,0)" + (extra || ""); }
    el.style.left = "0px"; el.style.top = "0px";
    place({ x: startX, y: mA.y });
    if (startX > mA.x) im.style.transform = "scaleX(-1)";

    var iconA = a, iconB = b;
    function setIcon(elm, tx, ty, scale, lift) {
      var t = "translate3d(" + tx.toFixed(1) + "px," + (ty + (lift || 0)).toFixed(1) + "px,0) scale(" + (scale || 1) + ")";
      if (useNav) { elm.style.setProperty("--ls-mx", tx.toFixed(1) + "px"); elm.style.setProperty("--ls-my", (ty + (lift || 0)).toFixed(1) + "px"); }
      else elm.style.transform = t;
    }
    function armIcons(spring) {
      var ease = spring ? "transform .6s cubic-bezier(.34,1.56,.64,1)" : "transform .75s cubic-bezier(.45,.05,.25,1)";
      if (useNav) { iconA.classList.add("ls-m-navswap"); iconB.classList.add("ls-m-navswap"); }
      else {
        iconA.classList.add("ls-m-tileswap"); iconB.classList.add("ls-m-tileswap");
        iconA.style.transition = ease; iconB.style.transition = ease;
      }
    }
    var armed = false;
    function restoreNow() {
      if (!armed) return;
      armed = false;
      [iconA, iconB].forEach(function (elm) {
        elm.style.removeProperty("--ls-mx"); elm.style.removeProperty("--ls-my");
        elm.style.transform = ""; elm.style.transition = "";
        elm.classList.remove("ls-m-navswap"); elm.classList.remove("ls-m-tileswap");
      });
    }
    swapCleanups.push(restoreNow);

    var timers = [];
    function at(ms, fn) { timers.push(setTimeout(function () { if (!el.__fled) fn(); }, ms)); }
    // 1) walk to icon A
    at(40, function () { el.style.transition = "transform .6s ease-in-out"; place(mA); });
    // 2) grab: A lifts up toward the monster
    at(700, function () {
      armed = true; armIcons(false);
      im.src = imgUrl(m, "idle"); im.style.transform = "";
      el.classList.remove("ls-m-bob");
      setIcon(iconA, 0, 0, 1.12, -14);
    });
    // 3) carry A across to B while B slides across to A's place
    at(1150, function () {
      im.src = imgUrl(m, "run");
      if (dx < 0) im.style.transform = "scaleX(-1)";
      el.classList.add("ls-m-bob");
      el.style.transition = "transform .8s cubic-bezier(.45,.05,.25,1)";
      place(mB, " translateY(-10px)");
      setIcon(iconA, dx, dy, 1.12, -14);
      setIcon(iconB, -dx, -dy, 1, 0);
    });
    // 4) put A down at B's place; swapped state holds ~3 s
    at(2000, function () {
      el.classList.remove("ls-m-bob");
      el.style.transition = "transform .25s ease-out";
      place(mB);
      setIcon(iconA, dx, dy, 1, 0);
      im.src = imgUrl(m, "happy"); im.style.transform = "";
    });
    at(2600, function () {
      // monster steps aside so both swapped icons are fully visible
      el.style.transition = "transform .45s ease-in-out";
      var side = mB.x + (dx > 0 ? MS * 0.75 : -MS * 0.75);
      side = Math.max(2, Math.min(vw - MS - 2, side));
      place({ x: side, y: mB.y - 6 });
    });
    // 5) spring back after ~3 s swapped (2000 -> 5100)
    at(5100, function () {
      armIcons(true);
      if (!useNav) { iconA.style.transition = "transform .6s cubic-bezier(.34,1.56,.64,1)"; iconB.style.transition = "transform .6s cubic-bezier(.34,1.56,.64,1)"; }
      setIcon(iconA, 0, 0, 1, 0); setIcon(iconB, 0, 0, 1, 0);
      el.style.transition = "opacity .4s ease"; el.style.opacity = "0";
    });
    at(5800, function () { clearActive(); });

    activeCleanups.push(function () { timers.forEach(clearTimeout); });
    bindTapToFlee(el, im, m, function () { timers.forEach(clearTimeout); });
    log("gag swap (" + (useNav ? "nav" : "tiles") + "): " + m.id);
  }

  function play(forceGag) {
    if (!enabled || reduced || !monsters.length) return false;
    if (!forceGag && isBlocked()) return false;
    clearActive();
    running = true;
    var m = pickMonster();
    if (!m) { running = false; return false; }

    var gag = forceGag;
    if (!gag) {
      if (isQuietContext()) gag = "edgePeek";
      else {
        var pool = isHomeVisible() ? ["run", "peek", "hideSeek", "swap"] : ["run", "peek", "hideSeek"];
        gag = pool[Math.floor(Math.random() * pool.length)];
      }
    }
    if (gag === "run") gagRun(m);
    else if (gag === "peek") gagPeek(m, false);
    else if (gag === "edgePeek") gagPeek(m, true);
    else if (gag === "hideSeek") gagHideSeek(m);
    else if (gag === "swap") gagSwap(m);
    else gagPeek(m, false);
    return gag;
  }

  function scheduleNext(first) {
    clearTimeout(timer);
    if (!enabled || reduced || paused) return;
    var delay = first
      ? (8000 + Math.random() * 4000)
      : (25000 + Math.random() * 20000);
    timer = setTimeout(function () {
      if (enabled && !reduced && !paused && !running) play();
      scheduleNext(false);
    }, Math.round(delay));
  }

  function updateToggleUi() {
    var src = enabled ? "img/fluffy/ui-monster-on.webp" : "img/fluffy/ui-monster-off.webp";
    var label = enabled ? txt(1) : txt(2);
    var b = document.getElementById("lsMonstersBtn");
    if (b) {
      b.innerHTML = '<img src="' + src + '" alt="">';
      b.classList.toggle("off", !enabled);
      b.setAttribute("aria-label", txt(0) + ": " + label);
      b.setAttribute("aria-pressed", enabled ? "true" : "false");
      b.title = txt(0) + " – " + label;
    }
    var pb = document.getElementById("lsMonstersProfBtn");
    if (pb) {
      pb.innerHTML = '<img src="' + src + '" alt=""><span>' + txt(0) + ': ' + (window.LSUI ? window.LSUI.t(enabled ? 'on' : 'off') : (enabled ? 'ON' : 'OFF')) + '</span>';
      pb.setAttribute("aria-label", txt(0) + ": " + label);
      pb.setAttribute("aria-pressed", enabled ? "true" : "false");
    }
  }

  function setEnabled(v) {
    enabled = !!v;
    try { localStorage.setItem(KEY, enabled ? "on" : "off"); } catch (_) {}
    updateToggleUi();
    if (!enabled) {
      clearTimeout(timer);
      clearActive();
    } else {
      scheduleNext(true);
    }
    log("monsters " + (enabled ? "on" : "off"));
  }

  function ensureToggles() {
    var hap = document.getElementById("lsHapticsBtn") || document.getElementById("spModalMute");
    if (hap && !document.getElementById("lsMonstersBtn")) {
      var b = document.createElement("button");
      b.type = "button";
      b.id = "lsMonstersBtn";
      hap.parentNode.insertBefore(b, hap);
      b.addEventListener("click", function (e) { e.stopPropagation(); setEnabled(!enabled); });
      updateToggleUi();
    }
    var profEltern = document.getElementById("profElternBtn");
    if (profEltern && !document.getElementById("lsMonstersProfBtn")) {
      var pb = document.createElement("button");
      pb.type = "button";
      pb.id = "lsMonstersProfBtn";
      pb.className = "ls-acc-abo-btn";
      profEltern.parentNode.insertBefore(pb, profEltern);
      pb.addEventListener("click", function (e) { e.stopPropagation(); setEnabled(!enabled); });
      updateToggleUi();
    }
  }

  function loadMonsters() {
    return fetch(DIR + "monsters.json")
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (data) {
        var arr = Array.isArray(data) ? data : (data && data.monsters) || [];
        monsters = arr.filter(function (x) { return x && x.id; });
        log("loaded " + monsters.length + " monsters");
      })
      .catch(function () { monsters = []; });
  }

  function init() {
    injectCss();
    ensureToggles();
    var mo = new MutationObserver(function () { ensureToggles(); });
    mo.observe(document.body, { childList: true, subtree: true });

    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".nav button, .ls-tile, [data-t]")) restoreSwaps();
    }, true);
    window.addEventListener("lernschatz:modalchange", function () { restoreSwaps(); if (isBlocked()) clearActive(); });
    window.addEventListener("lernschatz:langchange", updateToggleUi);
    window.addEventListener("scroll", restoreSwaps, true);
    document.addEventListener("visibilitychange", function () {
      paused = !!document.hidden;
      if (paused) { clearTimeout(timer); clearActive(); }
      else if (enabled && !reduced) scheduleNext(false);
    });

    document.addEventListener("pointerdown", onDocTap, { capture: true, passive: true });
    document.addEventListener("touchstart", function (e) {
      if (window.PointerEvent || !e.touches || !e.touches.length) return;
      onDocTap({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY });
    }, { capture: true, passive: true });
    // remove a monster already on screen as soon as a blocked modal opens
    var blockMo = new MutationObserver(function () { if (running && isBlocked()) clearActive(); });
    blockMo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] });
    setInterval(function () { if (running && isBlocked()) clearActive(); }, 250);

    loadMonsters().then(function () {
      if (enabled && !reduced && !document.hidden) scheduleNext(true);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.LSMonsters = {
    isEnabled: function () { return enabled && !reduced; },
    setEnabled: setEnabled,
    play: play,
    stop: clearActive,
    restoreSwaps: restoreSwaps,
    list: function () { return monsters.map(function (m) { return m.id; }); }
  };
})();
