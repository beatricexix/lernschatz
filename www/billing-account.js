(function () {
  const STORAGE_KEY = "lernschatz_account_v1";

  const PLANS = [
    { grade: 1, subId: "sub_klasse_1", oneTimeId: "inapp_klasse_1", priceSub: "10,00 € / Monat", priceOne: "29,99 € einmalig" },
    { grade: 2, subId: "sub_klasse_2", oneTimeId: "inapp_klasse_2", priceSub: "11,99 € / Monat", priceOne: "32,99 € einmalig" },
    { grade: 3, subId: "sub_klasse_3", oneTimeId: "inapp_klasse_3", priceSub: "13,99 € / Monat", priceOne: "35,99 € einmalig" },
    { grade: 4, subId: "sub_klasse_4", oneTimeId: "inapp_klasse_4", priceSub: "15,00 € / Monat", priceOne: "39,99 € einmalig" }
  ];

  // Familien-Paket SKUs: any active family subscription unlocks all grades 1-4
  const FAMILY_SUB_IDS = ["sub_familie_2", "sub_familie_3", "sub_familie_4", "sub_familie_5", "sub_familie_6plus"];
  function isFamilySub(x) { return FAMILY_SUB_IDS.indexOf(String(x)) !== -1; }
  // Accepts grade numbers (from MainActivity) and, defensively, family SKU strings.
  function normalizeSubs(list) {
    const out = [];
    let family = false;
    (Array.isArray(list) ? list : []).forEach(x => {
      if (isFamilySub(x)) { family = true; return; }
      const n = Number(x);
      if (n >= 1 && n <= 4 && !out.includes(n)) out.push(n);
    });
    if (family) [1, 2, 3, 4].forEach(g => { if (!out.includes(g)) out.push(g); });
    return out;
  }
  const defaultState = {
    email: "",
    signedIn: false,
    activeSubs: [],     // ex. [1] -> doar Clasa 1
    ownedGrades: []     // cumpărare unică fără abonament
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
  let playOwned = (acc.ownedGrades || []).map(Number);

  function reviewUntil() {
    try {
      const v = Number(localStorage.getItem(REVIEW_UNTIL_KEY) || 0);
      if (v > Date.now()) return v;
      if (v) localStorage.removeItem(REVIEW_UNTIL_KEY); // expired -> drop the grant
    } catch (_) {}
    return 0;
  }

  // acc = Play entitlements (+ local fallback purchases) plus review grades while the review grant is valid
  function applyReviewGrant() {
    const owned = playOwned.slice();
    if (reviewUntil()) REVIEW_GRADES.forEach(g => { if (!owned.includes(g)) owned.push(g); });
    acc.activeSubs = playSubs.slice();
    acc.ownedGrades = owned;
  }
  applyReviewGrant();

  function saveState() {
    try {
      // persist only real entitlements; the review grant lives in its own key
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.assign({}, acc, { activeSubs: playSubs.slice(), ownedGrades: playOwned.slice() })));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("lernschatz:accountchange", { detail: acc }));
  }

  function hasGradeAccess(grade) {
    const g = Number(grade);
    return acc.activeSubs.includes(g) || acc.ownedGrades.includes(g) || acc.activeSubs.some(isFamilySub);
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
      } else {
        acc.activeSubs.push(grade);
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
          Ohne Punkte und ohne Sammel-Abo: Jedes Monats-Abo schaltet <strong>nur die gewählte Klasse</strong> frei.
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

  // Prices from Google Play ProductDetails (productId -> formattedPrice); static text stays as fallback.
  let playPrices = {};
  function applyPlayPrices() {
    try {
      PLANS.forEach(p => {
        const sub = playPrices[p.subId];
        if (typeof sub === "string" && sub) {
          document.querySelectorAll('#subs [data-sub="' + p.subId + '"]').forEach(btn => {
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
    getState: () => Object.assign({}, acc),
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
    setPricesFromPlay: (prices) => {
      if (!prices || typeof prices !== "object") return;
      playPrices = Object.assign({}, playPrices, prices);
      applyPlayPrices();
    },
    setEntitlementsFromPlay: (activeSubs, ownedGrades) => {
      // Not arrays = Play query failed: keep the last known entitlements.
      if (!Array.isArray(activeSubs) || !Array.isArray(ownedGrades)) return;
      playSubs = normalizeSubs(activeSubs);
      playOwned = Array.isArray(ownedGrades) ? ownedGrades.map(Number) : [];
      applyReviewGrant(); // keep a valid review grant across Play refreshes
      saveState();
      renderBillingUI();
      applyPlayPrices();
    }
  };

  window.renderShop = renderBillingUI;
  document.addEventListener("DOMContentLoaded", () => { renderBillingUI(); applyPlayPrices(); });
})();
