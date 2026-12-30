(function () {
  const GRADES = [
    { g: 1, price: "10,00 € / Monat", sub: "Mathe (ZR 20), Anlaute, First Words, HSU" },
    { g: 2, price: "11,99 € / Monat", sub: "ZR 100, Einmaleins, Artikel, HSU" },
    { g: 3, price: "13,99 € / Monat", sub: "ZR 1000, Zeitformen, English, HSU" },
    { g: 4, price: "15,00 € / Monat", sub: "Große Zahlen, Brüche, Bayern, HSU" }
  ];

  function getBillingState() {
    try {
      if (window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.getState === "function") {
        return window.LernSchatzBillingUI.getState();
      }
      const raw = localStorage.getItem("lernschatz_account_v1");
      return raw ? JSON.parse(raw) : { activeSubs: [], ownedGrades: [], signedIn: false, email: "" };
    } catch (_) {
      return { activeSubs: [], ownedGrades: [], signedIn: false, email: "" };
    }
  }

  function ensureHomePanel() {
    let panel = document.getElementById("p-home");
    if (panel) return panel;

    const wrap = document.querySelector(".wrap");
    if (!wrap) return null;

    panel = document.createElement("div");
    panel.id = "p-home";
    panel.setAttribute("data-keep-ltr", "");

    const tabs = wrap.querySelector(".tabs");
    if (tabs && tabs.nextSibling) {
      wrap.insertBefore(panel, tabs.nextSibling);
    } else {
      wrap.prepend(panel);
    }
    return panel;
  }

  function goTab(tabName) {
    if (typeof window.showTab === "function") {
      window.showTab(tabName);
      return;
    }
    const btn = document.querySelector(`.tabs [data-t="${tabName}"], .nav [data-t="${tabName}"]`);
    if (btn) btn.click();
  }

  function renderHome() {
    const panel = ensureHomePanel();
    if (!panel) return;

    const acc = getBillingState();
    const activeCount = Array.from(new Set([...(acc.activeSubs || []), ...(acc.ownedGrades || [])])).length;

    panel.innerHTML = `
      <div class="panel" style="background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;border:none">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
          <div>
            <span class="pill" style="background:rgba(255,255,255,.22);color:#fff">Grundschule · Kl. 1–4</span>
            <h2 style="margin:8px 0 4px;font-size:1.25rem">Willkommen bei LernSchatz</h2>
            <p style="margin:0;opacity:.92;font-size:.9rem">
              Wähle eine Klasse oder starte direkt mit Arbeitsblättern, Spielen und Check-Tests.
            </p>
          </div>
          <button type="button" class="btn btn-w" data-go-tab="shop">
            👤 ${acc.signedIn && acc.email ? acc.email : "Konto & Abos"} (${activeCount}/4)
          </button>
        </div>
      </div>

      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <strong>Klassen-Übersicht (separates Monats-Abo pro Klasse)</strong>
          <button type="button" class="btn btn-o" data-go-tab="shop">Abos verwalten</button>
        </div>
        <div class="grid">
          ${GRADES.map(item => {
            const hasSub = (acc.activeSubs || []).includes(item.g);
            const hasOne = (acc.ownedGrades || []).includes(item.g);
            const status = hasSub ? "Abo aktiv" : hasOne ? "Einmalig gekauft" : item.price;
            return `
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span class="pill">Klasse ${item.g}</span>
                  <strong style="font-size:.78rem;color:${(hasSub || hasOne) ? "#15803d" : "#0369a1"}">${status}</strong>
                </div>
                <div style="font-size:.84rem;color:#475569">${item.sub}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto">
                  <button type="button" class="btn btn-p" data-open-grade="${item.g}">Blätter öffnen</button>
                  <button type="button" class="btn btn-s" data-go-tab="shop">Abo</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="panel">
        <strong style="display:block;margin-bottom:8px">Direkt-Zugang</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-p" data-go-tab="sheets">📄 Blätter (80)</button>
          <button type="button" class="btn btn-o" data-go-tab="games">🎮 Spiele (40)</button>
          <button type="button" class="btn btn-o" data-go-tab="tests">✅ Check-Tests (32)</button>
          <button type="button" class="btn btn-s" data-go-tab="shop">👤 Konto &amp; Abos</button>
        </div>
      </div>
    `;

    panel.querySelectorAll("[data-go-tab]").forEach(btn => {
      btn.onclick = () => goTab(btn.dataset.goTab);
    });

    panel.querySelectorAll("[data-open-grade]").forEach(btn => {
      btn.onclick = () => {
        const g = Number(btn.dataset.openGrade);
        goTab("sheets");
        const chip = document.querySelector(`#fGrade [data-fg="${g}"]`);
        if (chip) chip.click();
      };
    });
  }

  window.LernSchatzHome = { render: renderHome };
  window.addEventListener("lernschatz:accountchange", renderHome);
  document.addEventListener("DOMContentLoaded", renderHome);
})();
