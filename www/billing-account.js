(function () {
  const STORAGE_KEY = "lernschatz_account_v1";
  const ASSIGNED_GRADES_KEY = "ls_sub_assigned_grades_v1";

  const PLANS = [
    { grade: 1, subId: "sub_single_k1", legacySubId: "sub_klasse_1", oneTimeId: "inapp_klasse_1", priceSub: "8,99 € / Monat", priceOne: "29,99 € einmalig" },
    { grade: 2, subId: "sub_single_k2", legacySubId: "sub_klasse_2", oneTimeId: "inapp_klasse_2", priceSub: "10,99 € / Monat", priceOne: "32,99 € einmalig" },
    { grade: 3, subId: "sub_single_k3", legacySubId: "sub_klasse_3", oneTimeId: "inapp_klasse_3", priceSub: "12,99 € / Monat", priceOne: "35,99 € einmalig" },
    { grade: 4, subId: "sub_single_k4", legacySubId: "sub_klasse_4", oneTimeId: "inapp_klasse_4", priceSub: "14,99 € / Monat", priceOne: "39,99 € einmalig" }
  ];

  // New 12-plan SKUs + legacy SKUs (backward compatibility for active testers)
  const SINGLE_SKU_GRADE = {
    sub_single_k1: 1, sub_single_k2: 2, sub_single_k3: 3, sub_single_k4: 4,
    sub_klasse_1: 1, sub_klasse_2: 2, sub_klasse_3: 3, sub_klasse_4: 4
  };
  const FAMILY_LOW_SKUS = ["sub_family_2_low", "sub_family_3_low", "sub_family_4_low", "sub_family_5_low"];
  const FAMILY_HIGH_SKUS = ["sub_family_2_high", "sub_family_3_high", "sub_family_4_high", "sub_family_5_high"];
  const FAMILY_LEGACY_SKUS = ["sub_familie_2", "sub_familie_3", "sub_familie_4", "sub_familie_5", "sub_familie_6plus"];
  const ALL_FAMILY_SKUS = FAMILY_LOW_SKUS.concat(FAMILY_HIGH_SKUS, FAMILY_LEGACY_SKUS);

  function isLegacyFamilySub(x) { return FAMILY_LEGACY_SKUS.indexOf(String(x)) !== -1; }
  function isLowFamilySub(x) { return FAMILY_LOW_SKUS.indexOf(String(x)) !== -1; }
  function isHighFamilySub(x) { return FAMILY_HIGH_SKUS.indexOf(String(x)) !== -1; }
  function isFamilySub(x) { return ALL_FAMILY_SKUS.indexOf(String(x)) !== -1; }
  function familyChildCount(sku) {
    const m = /^sub_family_([2-5])_(low|high)$/.exec(String(sku));
    return m ? Number(m[1]) : 0;
  }

  function loadAssignedGrades() {
    try {
      const raw = localStorage.getItem(ASSIGNED_GRADES_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map(Number).filter(g => g >= 1 && g <= 4).slice(0, 5);
    } catch (_) {
      return [];
    }
  }

  function saveAssignedGrades(grades) {
    const clean = (Array.isArray(grades) ? grades : []).map(Number).filter(g => g >= 1 && g <= 4).slice(0, 5);
    try {
      localStorage.setItem(ASSIGNED_GRADES_KEY, JSON.stringify(clean));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("lernschatz:assignedgradeschange", { detail: clean }));
    return clean;
  }

  // Accepts grade numbers (from MainActivity) and SKU strings.
  function normalizeSubs(list) {
    const out = [];
    let maxLow = false, maxHigh = false;
    (Array.isArray(list) ? list : []).forEach(x => {
      const s = String(x);
      if (isLowFamilySub(s)) { maxLow = true; return; }
      if (isHighFamilySub(s) || isLegacyFamilySub(s)) { maxHigh = true; return; }
      if (Object.prototype.hasOwnProperty.call(SINGLE_SKU_GRADE, s)) {
        const g = SINGLE_SKU_GRADE[s];
        if (!out.includes(g)) out.push(g);
        return;
      }
      const n = Number(x);
      if (n >= 1 && n <= 4 && !out.includes(n)) out.push(n);
    });
    if (maxHigh) [1, 2, 3, 4].forEach(g => { if (!out.includes(g)) out.push(g); });
    else if (maxLow) [1, 2].forEach(g => { if (!out.includes(g)) out.push(g); });
    return out;
  }

  function normalizeSubSkus(list) {
    const out = [];
    (Array.isArray(list) ? list : []).forEach(x => {
      const s = String(x);
      if ((Object.prototype.hasOwnProperty.call(SINGLE_SKU_GRADE, s) || isFamilySub(s)) && !out.includes(s)) {
        out.push(s);
      }
    });
    return out;
  }

  const defaultState = {
    email: "",
    signedIn: false,
    activeSubs: [],     // unlocked grade ints
    activeSubSkus: [],  // exact active Play SKUs (e.g. ["sub_single_k2"], ["sub_family_2_low"])
    ownedGrades: []     // one-time purchases
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return Object.assign({}, defaultState, raw ? JSON.parse(raw) : {});
    } catch (_) {
      return Object.assign({}, defaultState);
    }
  }

  let acc = loadState();

  // Review access (Google Play review): separate expiry in localStorage; merged into acc.ownedGrades in memory only.
  const REVIEW_UNTIL_KEY = "lernschatz_review_until_v1";
  const REVIEW_GRADES = [1, 2, 3, 4];
  let playSubs = normalizeSubs(acc.activeSubs);
  let playSubSkus = normalizeSubSkus(acc.activeSubSkus);
  let playOwned = (acc.ownedGrades || []).map(Number);

  function reviewUntil() {
    try {
      const v = Number(localStorage.getItem(REVIEW_UNTIL_KEY) || 0);
      if (v > Date.now()) return v;
      if (v) localStorage.removeItem(REVIEW_UNTIL_KEY); // expired -> drop the grant
    } catch (_) {}
    return 0;
  }

  // Strict per-child grade entitlement calculation from active Play SKUs + assigned grades
  function getEntitlementPolicy() {
    const skus = playSubSkus.slice();
    const assigned = loadAssignedGrades();
    const unlocked = [];
    let isFamily = false;
    let isLegacyFamily = false;
    let tier = null; // "single" | "low" | "high" | "legacy_family"
    let maxAllowedGrade = 0;
    let childCount = 0;

    if (skus.length > 0) {
      skus.forEach(sku => {
        if (isLegacyFamilySub(sku)) {
          isFamily = true;
          isLegacyFamily = true;
          tier = "legacy_family";
          maxAllowedGrade = 4;
          [1, 2, 3, 4].forEach(g => { if (!unlocked.includes(g)) unlocked.push(g); });
        } else if (isHighFamilySub(sku)) {
          isFamily = true;
          tier = "high";
          maxAllowedGrade = Math.max(maxAllowedGrade, 4);
          childCount = Math.max(childCount, familyChildCount(sku));
          const allowed = assigned.length
            ? assigned.slice(0, childCount || assigned.length).filter(g => g >= 1 && g <= 4)
            : [1, 2, 3, 4];
          allowed.forEach(g => { if (!unlocked.includes(g)) unlocked.push(g); });
        } else if (isLowFamilySub(sku)) {
          isFamily = true;
          if (!tier) tier = "low";
          maxAllowedGrade = Math.max(maxAllowedGrade, 2);
          childCount = Math.max(childCount, familyChildCount(sku));
          const allowed = assigned.length
            ? assigned.slice(0, childCount || assigned.length).filter(g => g >= 1 && g <= 2)
            : [1, 2];
          allowed.forEach(g => { if (!unlocked.includes(g)) unlocked.push(g); });
        } else if (Object.prototype.hasOwnProperty.call(SINGLE_SKU_GRADE, sku)) {
          const g = SINGLE_SKU_GRADE[sku];
          if (!tier) tier = "single";
          maxAllowedGrade = Math.max(maxAllowedGrade, g);
          childCount = Math.max(childCount, 1);
          if (!unlocked.includes(g)) unlocked.push(g);
        }
      });
    } else if (playSubs.length > 0) {
      // Fallback when only grade numbers were stored
      playSubs.forEach(g => {
        if (g >= 1 && g <= 4 && !unlocked.includes(g)) unlocked.push(g);
        maxAllowedGrade = Math.max(maxAllowedGrade, g);
      });
      tier = unlocked.length > 1 ? "high" : "single";
      isFamily = unlocked.length > 1;
      childCount = Math.max(1, unlocked.length);
    }

    return {
      hasActiveSub: skus.length > 0 || playSubs.length > 0,
      skus,
      tier,
      isFamily,
      isLegacyFamily,
      maxAllowedGrade,
      childCount,
      assignedGrades: assigned,
      unlockedGrades: unlocked
    };
  }

  // acc = Play entitlements (+ local fallback purchases) plus review grades while the review grant is valid
  function applyReviewGrant() {
    const owned = playOwned.slice();
    if (reviewUntil()) REVIEW_GRADES.forEach(g => { if (!owned.includes(g)) owned.push(g); });
    const policy = getEntitlementPolicy();
    acc.activeSubs = policy.unlockedGrades.slice();
    acc.activeSubSkus = playSubSkus.slice();
    acc.ownedGrades = owned;
  }
  applyReviewGrant();

  function saveState() {
    try {
      // persist only real entitlements; the review grant lives in its own key
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.assign({}, acc, {
        activeSubs: playSubs.slice(),
        activeSubSkus: playSubSkus.slice(),
        ownedGrades: playOwned.slice()
      })));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("lernschatz:accountchange", { detail: acc }));
  }

  function hasGradeAccess(grade) {
    const g = Number(grade);
    if (!(g >= 1 && g <= 4)) return false;
    if (acc.ownedGrades.includes(g)) return true;
    const policy = getEntitlementPolicy();
    return policy.unlockedGrades.includes(g);
  }

  function needsUpgradeForGrade(targetGrade, childIndex) {
    const g = Number(targetGrade);
    if (!(g >= 1 && g <= 4)) return { needsUpgrade: false };
    if (acc.ownedGrades.includes(g)) return { needsUpgrade: false };
    const policy = getEntitlementPolicy();
    if (!policy.hasActiveSub) return { needsUpgrade: false };
    if (policy.isLegacyFamily) return { needsUpgrade: false };

    const assigned = policy.assignedGrades.slice();
    // Single-child subscription: switching to any higher grade requires parent-approved upgrade
    if (policy.tier === "single") {
      if (g > policy.maxAllowedGrade) {
        return { needsUpgrade: true, reason: "single_higher_grade", currentTier: "single", targetGrade: g, suggestedGrades: [g] };
      }
      return { needsUpgrade: false };
    }
    // Family low plan: max grade is 2 -> switching into grade 3 or 4 requires upgrade to high tier
    if (policy.tier === "low" && g > 2) {
      const next = assigned.length ? assigned.slice() : [1, 2];
      const idx = typeof childIndex === "number" && childIndex >= 0 && childIndex < next.length ? childIndex : 0;
      next[idx] = g;
      return { needsUpgrade: true, reason: "family_low_to_high", currentTier: "low", targetGrade: g, suggestedGrades: next };
    }
    return { needsUpgrade: false };
  }

  // Trigger Eltern-Check and open the upgrade modal pre-selected to the new grade/tier.
  function requestGradeSwitch(targetGrade, childIndex) {
    const g = Number(targetGrade);
    const check = needsUpgradeForGrade(g, childIndex);
    if (!check.needsUpgrade) {
      const assigned = loadAssignedGrades();
      if (assigned.length) {
        const idx = typeof childIndex === "number" && childIndex >= 0 && childIndex < assigned.length ? childIndex : 0;
        assigned[idx] = g;
        saveAssignedGrades(assigned);
        applyReviewGrant();
        saveState();
      }
      return true;
    }
    const openUpgrade = () => {
      if (typeof window.LS_OPEN_SUB_MODAL === "function") {
        window.LS_OPEN_SUB_MODAL(g);
      }
      if (window.LSFluffySub && typeof window.LSFluffySub.setGrades === "function" && check.suggestedGrades) {
        window.LSFluffySub.setGrades(check.suggestedGrades);
      }
    };
    if (window.LSFluffySubGate && typeof window.LSFluffySubGate.openForCallback === "function") {
      window.LSFluffySubGate.openForCallback(openUpgrade);
    } else if (typeof window.LS_PARENT_GATE === "function") {
      window.LS_PARENT_GATE(openUpgrade);
    } else {
      openUpgrade();
    }
    return false;
  }

  function triggerNativeBilling(productId, type, grade) {
    const bridge = window.LernSchatzBilling;
    if (bridge && typeof bridge.purchase === "function") {
      bridge.purchase(productId, type);
      return;
    }
    // Inside the Android app never grant access without a real Google Play purchase.
    if (window.LernSchatzBilling || (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform())) {
      return;
    }
    // Fallback local pentru testare în emulator/browser (până legi Google Play BillingClient)
    playSubs = normalizeSubs(acc.activeSubs);
    playOwned = (acc.ownedGrades || []).map(Number).filter(g => playOwned.includes(g) || !reviewUntil() || !REVIEW_GRADES.includes(g));
    if (type === "sub") {
      if (acc.activeSubs.includes(grade)) {
        acc.activeSubs = acc.activeSubs.filter(x => x !== grade);
        playSubSkus = playSubSkus.filter(s => SINGLE_SKU_GRADE[s] !== grade);
      } else {
        acc.activeSubs.push(grade);
        if (productId && !playSubSkus.includes(productId)) playSubSkus.push(productId);
      }
    } else {
      if (!acc.ownedGrades.includes(grade)) {
        acc.ownedGrades.push(grade);
      }
      if (!playOwned.includes(grade)) playOwned.push(grade);
    }
    playSubs = normalizeSubs(acc.activeSubs);
    applyReviewGrant();
    saveState();
    renderBillingUI();
  }

  function ensureContainer() {
    let box = document.getElementById("billingAccountUI");
    if (box) return box;

    const shopBox = document.getElementById("shopBox");
    const pShop = document.getElementById("p-shop");
    const target = shopBox || pShop;
    if (!target) return null;

    box = document.createElement("div");
    box.id = "billingAccountUI";
    box.setAttribute("data-keep-ltr", "");
    target.innerHTML = "";
    target.appendChild(box);
    return box;
  }

  function renderBillingUI() {
    const box = ensureContainer();
    if (!box) return;

    box.innerHTML = `
      <div class="panel" style="margin-bottom:12px">
        <h3 style="margin:0 0 6px">👤 Konto (Optional)</h3>
        <p style="margin:0 0 10px;color:#475569;font-size:.9rem">
          Jedes Einzel-Abo schaltet <strong>nur die gewählte Klasse</strong> frei.
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input id="accEmail" type="email" placeholder="Eltern-E-Mail (optional)" value="${acc.email || ""}"
            style="flex:1;min-width:200px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:9px" />
          <button type="button" class="btn btn-p" id="accSaveBtn">${acc.signedIn ? "Konto aktualisieren" : "Konto anlegen / Login"}</button>
          ${acc.signedIn ? `<button type="button" class="btn btn-s" id="accLogoutBtn">Abmelden</button>` : ""}
        </div>
        <div id="accStatus" style="margin-top:8px;font-size:.85rem;color:#0f766e;font-weight:700">
          ${acc.signedIn ? `Angemeldet: ${acc.email || "Lokales Konto"}` : "Gastmodus aktiv (Käufe an Google Play gebunden)"}
        </div>
      </div>

      <div class="grid">
        ${PLANS.map(p => {
          const isSub = acc.activeSubs.includes(p.grade);
          const isOwned = acc.ownedGrades.includes(p.grade);
          const unlocked = isSub || isOwned;
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="pill">Klasse ${p.grade}</span>
                <strong style="font-size:.82rem;color:${unlocked ? "#15803d" : "#475569"}">
                  ${isSub ? "Abo aktiv" : isOwned ? "Einmalig gekauft" : "Gesperrt"}
                </strong>
              </div>
              <strong style="font-size:1rem">Klasse ${p.grade} — Nur diese Klasse</strong>
              <div style="font-size:.85rem;color:#475569">
                Monats-Abo: <strong>${p.priceSub.split(" / ")[0]} / ${(typeof window.LSt === "function" && window.LSt(5) ? window.LSt(5) : "Monat")}</strong><br/>
                Ohne Abo: <strong>${p.priceOne}</strong>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
                <button type="button" class="btn btn-p" data-buy-sub="${p.grade}" data-sku="${p.subId}">
                  ${isSub ? "Abo verwalten / kündigen" : "Monats-Abo wählen"}
                </button>
                ${!isOwned ? `<button type="button" class="btn btn-o" data-buy-one="${p.grade}" data-sku="${p.oneTimeId}">Einzeln kaufen</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    const saveBtn = box.querySelector("#accSaveBtn");
    if (saveBtn) {
      saveBtn.onclick = () => {
        const input = box.querySelector("#accEmail");
        acc.email = (input ? input.value : "").trim();
        acc.signedIn = true;
        saveState();
        renderBillingUI();
      };
    }

    const logoutBtn = box.querySelector("#accLogoutBtn");
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        acc.signedIn = false;
        saveState();
        renderBillingUI();
      };
    }

    box.querySelectorAll("[data-buy-sub]").forEach(btn => {
      btn.onclick = () => {
        triggerNativeBilling(btn.dataset.sku, "sub", Number(btn.dataset.buySub));
      };
    });

    box.querySelectorAll("[data-buy-one]").forEach(btn => {
      btn.onclick = () => {
        triggerNativeBilling(btn.dataset.sku, "inapp", Number(btn.dataset.buyOne));
      };
    });
  }

  // Prices & optional intro offers from Google Play ProductDetails; static EUR cents stay as fallback.
  let playPrices = {};
  let playOffers = {};
  function applyPlayPrices() {
    try {
      PLANS.forEach(p => {
        const sub = playPrices[p.subId] || playPrices[p.legacySubId];
        if (typeof sub === "string" && sub) {
          document.querySelectorAll('#subs [data-sub="' + p.subId + '"], #subs [data-sub="' + p.legacySubId + '"]').forEach(btn => {
            const card = btn.closest(".card");
            const line = card && card.querySelector("strong + div");
            if (line && line !== btn) line.textContent = sub + " / " + (typeof window.LSt === "function" && window.LSt(5) ? window.LSt(5) : "Monat");
          });
        }
        document.querySelectorAll('#billingAccountUI [data-sku="' + p.subId + '"]').forEach(btn => {
          const card = btn.closest(".card");
          const strongs = card ? card.querySelectorAll("div strong") : [];
          if (typeof sub === "string" && sub && strongs[0]) strongs[0].textContent = sub + " / " + (typeof window.LSt === "function" && window.LSt(5) ? window.LSt(5) : "Monat");
          const one = playPrices[p.oneTimeId];
          if (typeof one === "string" && one && strongs[1]) strongs[1].textContent = one + " einmalig";
        });
      });
    } catch (_) {}
  }

  window.LernSchatzBillingUI = {
    render: renderBillingUI,
    hasGradeAccess,
    getEntitlementPolicy,
    needsUpgradeForGrade,
    requestGradeSwitch,
    getAssignedGrades: loadAssignedGrades,
    setAssignedGrades: (grades) => {
      const saved = saveAssignedGrades(grades);
      applyReviewGrant();
      saveState();
      renderBillingUI();
      return saved;
    },
    getState: () => Object.assign({}, acc),
    getPlayPrices: () => Object.assign({}, playPrices),
    getPlayOffers: () => Object.assign({}, playOffers),
    grantReviewAccess: (days) => {
      const until = Date.now() + (Number(days) || 30) * 86400000;
      try { localStorage.setItem(REVIEW_UNTIL_KEY, String(until)); } catch (_) {}
      applyReviewGrant();
      saveState();
      renderBillingUI();
      applyPlayPrices();
      return until;
    },
    reviewAccessUntil: () => reviewUntil(),
    refreshReviewAccess: () => {
      applyReviewGrant();
      saveState();
      renderBillingUI();
      applyPlayPrices();
    },
    setOfferDetailsFromPlay: (offers) => {
      if (!offers || typeof offers !== "object") return;
      playOffers = Object.assign({}, playOffers, offers);
      window.dispatchEvent(new CustomEvent("lernschatz:priceschange", { detail: { prices: playPrices, offers: playOffers } }));
    },
    setPricesFromPlay: (prices) => {
      if (!prices || typeof prices !== "object") return;
      playPrices = Object.assign({}, playPrices, prices);
      applyPlayPrices();
      window.dispatchEvent(new CustomEvent("lernschatz:priceschange", { detail: { prices: playPrices, offers: playOffers } }));
    },
    setActiveSubSkusFromPlay: (activeSubSkus) => {
      if (!Array.isArray(activeSubSkus)) return;
      playSubSkus = normalizeSubSkus(activeSubSkus);
      applyReviewGrant();
      saveState();
      renderBillingUI();
    },
    setEntitlementsFromPlay: (activeSubs, ownedGrades, activeSubSkus) => {
      // Not arrays = Play query failed: keep the last known entitlements.
      if (!Array.isArray(activeSubs) || !Array.isArray(ownedGrades)) return;
      const prevSkus = Array.isArray(playSubSkus) ? playSubSkus.slice() : [];
      playSubs = normalizeSubs(activeSubs);
      playSubSkus = Array.isArray(activeSubSkus) ? normalizeSubSkus(activeSubSkus) : playSubSkus;
      playOwned = Array.isArray(ownedGrades) ? ownedGrades.map(Number) : [];
      if (playSubSkus.length > 0 && window.LernSchatzAnalytics) {
        const newlyAdded = playSubSkus.filter(s => !prevSkus.includes(s));
        if (newlyAdded.length > 0 && sessionStorage.getItem("ls_pending_intro_click") === "1") {
          try { sessionStorage.removeItem("ls_pending_intro_click"); } catch (_) {}
          window.LernSchatzAnalytics.track("intro_purchase_success", { sku: newlyAdded[0] });
        }
      }
      applyReviewGrant(); // keep a valid review grant across Play refreshes
      saveState();
      renderBillingUI();
      applyPlayPrices();
    }
  };

  // Privacy-safe, Families/DSGVO-compliant aggregate analytics (zero child PII)
  (function initAnalytics() {
    const KEY = "ls_analytics_v1";
    const ALLOWED_KEYS = ["section", "kids_count", "grades", "sku", "target"];
    function load() {
      try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) { return {}; }
    }
    function save(obj) {
      try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (_) {}
    }
    function sanitize(params) {
      const clean = {};
      if (!params || typeof params !== "object") return clean;
      for (const k of ALLOWED_KEYS) {
        if (Object.prototype.hasOwnProperty.call(params, k) && params[k] != null) {
          const v = params[k];
          if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
            clean[k] = String(v).slice(0, 64);
          }
        }
      }
      return clean;
    }
    window.LernSchatzAnalytics = {
      track: function (eventName, params) {
        if (!eventName || typeof eventName !== "string") return;
        const clean = sanitize(params);
        if (eventName === "intro_subscribe_click") {
          try { sessionStorage.setItem("ls_pending_intro_click", "1"); } catch (_) {}
        }
        const data = load();
        if (!data.counts) data.counts = {};
        const key = clean.section ? (eventName + ":" + clean.section) : eventName;
        data.counts[eventName] = (data.counts[eventName] || 0) + 1;
        if (key !== eventName) data.counts[key] = (data.counts[key] || 0) + 1;
        data.last = { event: eventName, params: clean, at: new Date().toISOString() };
        save(data);
        try { console.info("[LernSchatzAnalytics]", eventName, clean); } catch (_) {}
        try { if (typeof window.gtag === "function") window.gtag("event", eventName, clean); } catch (_) {}
      },
      getSummary: function () { return load(); },
      reset: function () { try { localStorage.removeItem(KEY); } catch (_) {} }
    };
  })();

  window.renderShop = renderBillingUI;
  document.addEventListener("DOMContentLoaded", () => { renderBillingUI(); applyPlayPrices(); });
})();
