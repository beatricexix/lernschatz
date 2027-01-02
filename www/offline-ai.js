/* =========================================================================
 * LernSchatz Offline Hybrid AI (www/offline-ai.js)
 * - Priority 0: Gemini Nano via ML Kit GenAI / AICore (0 MB download)
 * - Priority 1: Google Gemma 4 E2B / E4B via LiteRT-LM (optional Wi-Fi download)
 * - Fallback:   100% deterministic ML Kit OCR + verified Wissen (works with 0 MB)
 * - Privacy:    100% on-device, zero external inference servers, no stored photos
 * ========================================================================= */
(function () {
  "use strict";

  var CONSENT_KEY = "ls_offline_ai_parent_consent_v1";
  var pendingReqs = {};
  var reqSeq = 0;
  var listeners = [];
  var lastStatus = null;

  function nativeBridge() {
    return (typeof window.LernSchatzOfflineAI === "object" && window.LernSchatzOfflineAI) ? window.LernSchatzOfflineAI : null;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtGb(bytes) {
    var n = Number(bytes || 0);
    if (!n) return "0 GB";
    return (n / (1024 * 1024 * 1024)).toFixed(2).replace(".", ",") + " GB";
  }

  function getStatus() {
    var br = nativeBridge();
    if (!br || typeof br.getDeviceStatus !== "function") {
      lastStatus = {
        ok: false,
        browserFallback: true,
        totalRamGb: 0,
        freeStorageGb: 0,
        isWifi: false,
        aicoreStatus: "UNAVAILABLE",
        aicoreModelName: "",
        recommendedTier: "lightweight_ocr_only",
        ready: false,
        installedModels: [],
        catalog: [],
        downloadState: { modelId: "", state: "idle", percent: 0, downloadedBytes: 0, totalBytes: 0, error: "" }
      };
      return lastStatus;
    }
    try {
      lastStatus = JSON.parse(br.getDeviceStatus());
      return lastStatus;
    } catch (e) {
      return lastStatus || { ok: false, ready: false, recommendedTier: "lightweight_ocr_only", installedModels: [], catalog: [], downloadState: { state: "idle", percent: 0 } };
    }
  }

  function isReady() {
    var st = getStatus();
    return !!(st && st.ready);
  }

  function notifyListeners(evt) {
    var st = getStatus();
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](evt, st); } catch (_) {}
    }
    renderElternCard();
  }

  window.__onOfflineAiEvent = function (evt) {
    notifyListeners(evt || {});
  };

  window.__onOfflineAiResult = function (reqId, payload) {
    var cb = pendingReqs[reqId];
    if (cb) {
      delete pendingReqs[reqId];
      cb(payload || { ok: false, fallback: "deterministic" });
    }
  };

  function explainLocal(opts) {
    return new Promise(function (resolve) {
      var br = nativeBridge();
      if (!br || typeof br.generateLocalExplanation !== "function") {
        resolve({ ok: false, fallback: "deterministic", engine: "none" });
        return;
      }
      var id = "ai_" + (++reqSeq) + "_" + Date.now();
      var timer = setTimeout(function () {
        if (pendingReqs[id]) {
          delete pendingReqs[id];
          resolve({ ok: false, fallback: "deterministic", error: "Zeitüberschreitung" });
        }
      }, 35000);
      pendingReqs[id] = function (res) {
        clearTimeout(timer);
        resolve(res);
      };
      try {
        br.generateLocalExplanation(id, JSON.stringify(opts || {}));
      } catch (e) {
        clearTimeout(timer);
        delete pendingReqs[id];
        resolve({ ok: false, fallback: "deterministic", error: String(e) });
      }
    });
  }

  function ensureStyles() {
    if (document.getElementById("lsOfflineAiCss")) return;
    var st = document.createElement("style");
    st.id = "lsOfflineAiCss";
    st.textContent =
      ".ls-ai-card{margin-top:14px;padding:14px;border-radius:18px;background:linear-gradient(180deg,#f8fafc,#eef6ff);border:2px solid #dbeafe;color:#0f172a;font-size:.86rem;line-height:1.4}" +
      ".ls-ai-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}" +
      ".ls-ai-title{font-weight:800;font-size:.96rem;color:#1e3a8a}" +
      ".ls-ai-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;font-size:.73rem;font-weight:800;background:#dbeafe;color:#1d4ed8}" +
      ".ls-ai-badge.ready{background:#dcfce7;color:#166534}" +
      ".ls-ai-badge.light{background:#fef3c7;color:#92400e}" +
      ".ls-ai-meta{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;font-size:.78rem;color:#334155}" +
      ".ls-ai-pill{background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:3px 8px;font-weight:700}" +
      ".ls-ai-consent{display:flex;align-items:flex-start;gap:8px;margin:10px 0;padding:9px 10px;background:#fff;border:1px solid #cbd5e1;border-radius:12px;font-size:.8rem;cursor:pointer}" +
      ".ls-ai-consent input{margin-top:2px;flex:0 0 auto}" +
      ".ls-ai-sel{width:100%;padding:8px 10px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;font-family:inherit;font-size:.83rem;font-weight:700;margin-bottom:8px}" +
      ".ls-ai-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}" +
      ".ls-ai-btn{flex:1 1 auto;padding:9px 12px;border-radius:12px;border:0;font-family:inherit;font-size:.82rem;font-weight:800;cursor:pointer;background:#2563eb;color:#fff}" +
      ".ls-ai-btn:disabled{opacity:.48;cursor:not-allowed}" +
      ".ls-ai-btn.sec{background:#e2e8f0;color:#1e293b}" +
      ".ls-ai-btn.del{background:#fee2e2;color:#b91c1c}" +
      ".ls-ai-prog{margin-top:10px}" +
      ".ls-ai-bar{height:10px;border-radius:999px;background:#dbeafe;overflow:hidden}" +
      ".ls-ai-bar>i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#10b981);transition:width .25s ease}" +
      ".ls-ai-note{margin-top:8px;font-size:.75rem;color:#475569}" +
      ".ls-ai-err{margin-top:8px;padding:7px 9px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:.78rem;font-weight:700}" +
      ".ls-ai-explain-box{margin-top:10px;padding:10px 12px;border-radius:14px;background:#f0fdf4;border:1.5px solid #bbf7d0;color:#14532d;font-size:.86rem;line-height:1.45;white-space:pre-line}" +
      ".ls-ai-explain-btn{margin-top:10px;width:100%;padding:9px 12px;border-radius:12px;border:1.5px solid #93c5fd;background:linear-gradient(180deg,#eff6ff,#dbeafe);color:#1e40af;font-family:inherit;font-size:.84rem;font-weight:800;cursor:pointer}";
    document.head.appendChild(st);
  }

  function tierLabel(st) {
    if (!st) return "Leichtgewicht: ML Kit OCR + Wissen";
    if (st.recommendedTier === "aicore") return "Gemini Nano (AICore · 0 MB)";
    if (st.recommendedTier === "flagship_e4b") return "Flagship: Gemma 4 E4B / E2B";
    if (st.recommendedTier === "midrange_e2b") return "Empfohlen: Gemma 4 E2B";
    return "Leichtgewicht: ML Kit OCR + Wissen";
  }

  function getSelectedModelId(st) {
    var sel = document.getElementById("lsAiModelSel");
    if (sel && sel.value) return sel.value;
    if (st && st.recommendedTier === "flagship_e4b") return "gemma4_e4b";
    return "gemma4_e2b";
  }

  function renderElternCard() {
    var host = document.getElementById("eltOfflineAiHost");
    if (!host) return;
    ensureStyles();
    var st = getStatus();
    var dl = st.downloadState || {};
    var installed = st.installedModels || [];
    var hasInstalled = installed.length > 0;
    var consentChecked = false;
    try { consentChecked = localStorage.getItem(CONSENT_KEY) === "1"; } catch (_) {}

    var badgeCls = st.ready ? "ready" : (st.recommendedTier === "lightweight_ocr_only" ? "light" : "");
    var badgeTxt = st.ready ? "Aktiv (100 % lokal)" : (st.recommendedTier === "lightweight_ocr_only" ? "Leichtgewicht" : "Optional");

    var html = '<div class="ls-ai-card" id="lsOfflineAiCard">' +
      '<div class="ls-ai-head">' +
        '<div class="ls-ai-title">🤖 Offline-KI (100 % lokal &amp; DSGVO-sicher)</div>' +
        '<span class="ls-ai-badge ' + badgeCls + '">' + esc(badgeTxt) + '</span>' +
      '</div>' +
      '<div>Stufe: <strong>' + esc(tierLabel(st)) + '</strong></div>' +
      '<div class="ls-ai-meta">' +
        '<span class="ls-ai-pill">RAM: ' + esc(st.totalRamGb ? (st.totalRamGb + " GB") : "Browser") + '</span>' +
        '<span class="ls-ai-pill">Frei: ' + esc(st.freeStorageGb ? (st.freeStorageGb + " GB") : "–") + '</span>' +
        '<span class="ls-ai-pill">WLAN: ' + (st.isWifi ? "Verbunden ✓" : "Nicht aktiv") + '</span>' +
        '<span class="ls-ai-pill">AICore: ' + esc(st.aicoreStatus || "UNAVAILABLE") + '</span>' +
      '</div>';

    if (st.browserFallback) {
      html += '<div class="ls-ai-note">Offline-KI-Modelle sind nur in der Android-App verfügbar. Im Browser laufen Foto-Hilfe &amp; Wissen deterministisch.</div></div>';
      host.innerHTML = html;
      return;
    }

    if (st.aicoreStatus === "AVAILABLE") {
      html += '<div class="ls-ai-note">✅ <strong>Gemini Nano (AICore)</strong> ist auf diesem Gerät direkt verfügbar (0 MB Download). Keine zusätzlichen Dateien nötig.</div>';
    } else if (st.recommendedTier === "lightweight_ocr_only" && !hasInstalled) {
      html += '<div class="ls-ai-note">Dieses Gerät nutzt automatisch den schnellen Leichtgewicht-Modus (<strong>ML Kit Texterkennung + geprüfte Mathe-/Wissen-Logik</strong>) ohne großen Modell-Download.</div>';
    } else {
      var canE4b = (st.totalRamGb >= 11.5);
      var curSel = getSelectedModelId(st);
      if (!canE4b && curSel === "gemma4_e4b") curSel = "gemma4_e2b";

      html += '<select id="lsAiModelSel" class="ls-ai-sel" aria-label="Offline-KI-Modell wählen">' +
        '<option value="gemma4_e2b"' + (curSel === "gemma4_e2b" ? " selected" : "") + '>Gemma 4 E2B (~2,48 GB · Empfohlen)</option>' +
        (canE4b ? '<option value="gemma4_e4b"' + (curSel === "gemma4_e4b" ? " selected" : "") + '>Gemma 4 E4B (~3,49 GB · Flagship)</option>' : '') +
      '</select>';

      html += '<label class="ls-ai-consent">' +
        '<input type="checkbox" id="lsAiConsent"' + (consentChecked ? " checked" : "") + '>' +
        '<span>Ich möchte das Offline-KI-Modell lokal über WLAN herunterladen (Apache 2.0, SHA-256-geprüft, jederzeit löschbar).</span>' +
      '</label>';

      var isBusy = dl.state === "downloading" || dl.state === "verifying";
      var isPaused = dl.state === "paused";

      html += '<div class="ls-ai-row">';
      if (!isBusy) {
        html += '<button type="button" class="ls-ai-btn" id="lsAiDlBtn"' + (!consentChecked ? " disabled" : "") + '>' +
          (isPaused ? "▶ Fortsetzen (WLAN)" : "⬇ Herunterladen (nur WLAN)") +
        '</button>';
      } else {
        html += '<button type="button" class="ls-ai-btn sec" id="lsAiPauseBtn">⏸ Pause</button>';
      }
      if (isBusy || isPaused) {
        html += '<button type="button" class="ls-ai-btn sec" id="lsAiCancelBtn">✕ Abbrechen</button>';
      }
      if (hasInstalled) {
        html += '<button type="button" class="ls-ai-btn del" id="lsAiDelBtn">🗑 Modell löschen</button>';
      }
      html += '</div>';

      if (isBusy || isPaused || dl.state === "completed") {
        var statusTxt = dl.state === "verifying"
          ? "SHA-256 Prüfsumme wird verifiziert …"
          : (dl.state === "completed" ? "✅ Verifiziert (SHA-256 OK) &amp; bereit"
            : (dl.state === "paused" ? "Pausiert bei " + (dl.percent || 0) + " %"
              : "Lädt herunter: " + (dl.percent || 0) + " % (" + fmtGb(dl.downloadedBytes) + " / " + fmtGb(dl.totalBytes) + ")"));
        html += '<div class="ls-ai-prog">' +
          '<div style="font-size:.78rem;font-weight:700;margin-bottom:4px">' + statusTxt + '</div>' +
          '<div class="ls-ai-bar"><i style="width:' + Math.max(0, Math.min(100, Number(dl.percent || 0))) + '%"></i></div>' +
        '</div>';
      }
      if (dl.error) {
        html += '<div class="ls-ai-err">⚠ ' + esc(dl.error) + '</div>';
      }
    }

    if (hasInstalled) {
      var names = installed.map(function (m) { return m.displayName + " (" + fmtGb(m.sizeBytes) + ")"; }).join(", ");
      html += '<div class="ls-ai-note">📦 Installiert: <strong>' + esc(names) + '</strong></div>';
    }
    html += '<div class="ls-ai-note">🔒 100 % lokal auf dem Gerät. Mathe-Rechenwege &amp; der/die/das bleiben streng deterministisch; KI hilft nur bei Eltern-Erklärungen (DE/RO/EN/TR) &amp; Foto-Hilfe.</div></div>';

    host.innerHTML = html;

    var consentEl = host.querySelector("#lsAiConsent");
    var dlBtn = host.querySelector("#lsAiDlBtn");
    if (consentEl) {
      consentEl.onchange = function () {
        try { localStorage.setItem(CONSENT_KEY, consentEl.checked ? "1" : "0"); } catch (_) {}
        if (dlBtn) dlBtn.disabled = !consentEl.checked;
      };
    }
    if (dlBtn) {
      dlBtn.onclick = function () {
        var br = nativeBridge();
        if (!br) return;
        br.startDownload(getSelectedModelId(st), true);
        renderElternCard();
      };
    }
    var pauseBtn = host.querySelector("#lsAiPauseBtn");
    if (pauseBtn) pauseBtn.onclick = function () { var br = nativeBridge(); if (br) br.pauseDownload(); };
    var cancelBtn = host.querySelector("#lsAiCancelBtn");
    if (cancelBtn) cancelBtn.onclick = function () { var br = nativeBridge(); if (br) br.cancelDownload(); };
    var delBtn = host.querySelector("#lsAiDelBtn");
    if (delBtn) {
      delBtn.onclick = function () {
        if (!window.confirm("Heruntergeladenes Offline-KI-Modell wirklich löschen und Speicher freigeben?")) return;
        var br = nativeBridge();
        if (!br) return;
        installed.forEach(function (m) { br.deleteModel(m.id); });
        renderElternCard();
      };
    }
  }

  function injectElternHostIfNeeded() {
    var eltBody = document.getElementById("eltB");
    if (!eltBody || document.getElementById("eltOfflineAiHost")) return;
    var host = document.createElement("div");
    host.id = "eltOfflineAiHost";
    var revHost = document.getElementById("eltRevHost");
    if (revHost && revHost.parentNode === eltBody) {
      eltBody.insertBefore(host, revHost);
    } else {
      eltBody.appendChild(host);
    }
    renderElternCard();
  }

  function injectParentExplainButton() {
    var overlay = document.getElementById("lspeOverlay");
    if (!overlay || !isReady()) return;
    var body = overlay.querySelector(".lspe-body");
    if (!body || body.querySelector(".ls-ai-explain-btn")) return;
    ensureStyles();

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ls-ai-explain-btn";
    btn.textContent = "✨ KI-Erklärung (lokal)";
    var box = document.createElement("div");
    box.className = "ls-ai-explain-box";
    box.style.display = "none";

    btn.onclick = function () {
      btn.disabled = true;
      btn.textContent = "✨ Lokale KI denkt nach …";
      var activeLangBtn = overlay.querySelector(".lspe-langs [aria-pressed='true'], .lspe-langs .active, .lspe-langs button.on");
      var lang = (activeLangBtn && activeLangBtn.getAttribute("data-lang")) || "de";
      var titleEl = overlay.querySelector(".lspe-head h2");
      var topic = titleEl ? titleEl.textContent : "";
      var hintText = (body.textContent || "").replace("✨ KI-Erklärung (lokal)", "").trim().slice(0, 700);
      explainLocal({
        mode: "parent_explain",
        lang: lang,
        topic: topic,
        deterministicHint: hintText
      }).then(function (res) {
        btn.disabled = false;
        btn.textContent = "✨ KI-Erklärung (lokal)";
        if (res && res.ok && res.text) {
          box.style.display = "block";
          box.textContent = res.text;
        } else {
          box.style.display = "block";
          box.textContent = "Lokale KI derzeit nicht aktiv – der geprüfte LernSchatz-Hinweis oben bleibt vollständig nutzbar.";
        }
      });
    };
    body.appendChild(btn);
    body.appendChild(box);
  }

  function injectFotoHilfeButton() {
    var modal = document.getElementById("lsScanModal");
    if (!modal || !isReady()) return;
    // Only attach when OCR text or step 2/3 result is visible
    var ta = modal.querySelector("textarea");
    var target = (ta && ta.parentNode) || modal.querySelector(".ls-scan-body, .ls-sc-body");
    if (!target || modal.querySelector(".ls-ai-foto-btn")) return;
    ensureStyles();

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ls-ai-explain-btn ls-ai-foto-btn";
    btn.textContent = "✨ KI-Erklärung für Eltern (lokal · DE/RO/EN/TR)";
    var box = document.createElement("div");
    box.className = "ls-ai-explain-box";
    box.style.display = "none";

    btn.onclick = function () {
      var ocrText = ta ? (ta.value || "") : (modal.textContent || "").slice(0, 600);
      if (!ocrText.trim()) return;
      btn.disabled = true;
      btn.textContent = "✨ Lokale KI erklärt …";
      var lang = "de";
      try { lang = localStorage.getItem("ls_parent_explain_lang") || localStorage.getItem("ls_lang") || "de"; } catch (_) {}
      explainLocal({
        mode: "foto_hilfe",
        lang: lang,
        ocrText: ocrText
      }).then(function (res) {
        btn.disabled = false;
        btn.textContent = "✨ KI-Erklärung für Eltern (lokal · DE/RO/EN/TR)";
        if (res && res.ok && res.text) {
          box.style.display = "block";
          box.textContent = res.text;
        }
      });
    };
    target.appendChild(btn);
    target.appendChild(box);
  }

  function startObservers() {
    var mo = new MutationObserver(function () {
      injectElternHostIfNeeded();
      injectParentExplainButton();
      injectFotoHilfeButton();
    });
    if (document.body) {
      mo.observe(document.body, { childList: true, subtree: true });
    }
    injectElternHostIfNeeded();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObservers);
  } else {
    startObservers();
  }

  window.LernSchatzAI = {
    getStatus: getStatus,
    isReady: isReady,
    startDownload: function (modelId, wifiOnly) {
      var br = nativeBridge();
      return br ? br.startDownload(modelId || "gemma4_e2b", wifiOnly !== false) : false;
    },
    pauseDownload: function () { var br = nativeBridge(); if (br) br.pauseDownload(); },
    cancelDownload: function () { var br = nativeBridge(); if (br) br.cancelDownload(); },
    deleteModel: function (modelId) { var br = nativeBridge(); return br ? br.deleteModel(modelId) : false; },
    explainLocal: explainLocal,
    onChange: function (fn) { if (typeof fn === "function") listeners.push(fn); }
  };
})();
