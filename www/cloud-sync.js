(function () {
  "use strict";

  // Firebase Auth + Cloud Firestore (europe-west3) sync wrapper & Elternbereich UI.
  // Works seamlessly when signed out or in a plain browser.
  // Strictly separate from Play Billing / 7-day offline grace.

  var SCHEMA_VERSION = 1;
  var MIGRATED_KEY = "ls_cloud_migrated_v1";
  var LAST_UPDATED_KEY = "ls_cloud_updated_at_v1";
  var reqSeq = 0;
  var authPending = {};
  var syncPending = {};
  var pushTimer = null;
  var applyingCloud = false;
  var deleteConfirmStep = false;

  function nextReqId(prefix) {
    reqSeq += 1;
    return (prefix || "req") + "_" + Date.now() + "_" + reqSeq;
  }

  function nativeAuth() {
    var a = window.LernSchatzAuthNative;
    if (a && typeof a.getCurrentUser === "function") return a;
    var w = window.LernSchatzAuth;
    if (w && typeof w.getCurrentUser === "function") return w;
    return null;
  }

  function nativeSync() {
    var s = window.LernSchatzCloudSync;
    return (s && typeof s.pushSnapshot === "function") ? s : null;
  }

  function safeParse(raw, fallback) {
    if (typeof raw !== "string" || !raw) return fallback;
    try { return JSON.parse(raw); } catch (_) { return fallback; }
  }

  function isForbiddenKey(k) {
    if (!k) return true;
    var low = String(k).toLowerCase();
    return low.indexOf("ls_demo_") === 0
      || low === "ls_scan_sets_v1"
      || low.indexOf("ls_scan_") === 0
      || low.indexOf("ls_sub_") === 0
      || low.indexOf("ls_billing_") === 0
      || low.indexOf("ls_grace_") === 0
      || low.indexOf("ls_offline_grace") === 0
      || low.indexOf("billing") !== -1
      || low.indexOf("purchasetoken") !== -1;
  }

  function isTrackedKey(k) {
    if (!k || isForbiddenKey(k)) return false;
    return k === "ls_xp_v1"
      || k.indexOf("ls_solve_v7_") === 0
      || k === "ls_account_progress_v1"
      || k === "ls_proben_planer_v1"
      || k === "ls_local_profile_v1"
      || k === "ls_profile_setup_v1"
      || k === "ls_monsters"
      || k === "ls_badges_v1"
      || k === "ls_lessons_v1"
      || k.indexOf("g_") === 0
      || k.indexOf("e_") === 0;
  }

  function getUser() {
    try {
      var a = nativeAuth();
      if (a) {
        var raw = a.getCurrentUser();
        var u = typeof raw === "string" ? safeParse(raw, null) : raw;
        if (u) return u;
      }
    } catch (_) {}
    return { signedIn: false, uid: "", firebaseUid: "", email: "", name: "", photoUrl: "", configured: false };
  }

  function getSyncState() {
    try {
      var s = nativeSync();
      if (s && typeof s.getSyncState === "function") return String(s.getSyncState() || "signed_out");
    } catch (_) {}
    return "signed_out";
  }

  // One-time safe migration of old keys (g_*, e_*, ls_proben_planer_v1, ls_local_profile_v1, ls_profile_setup_v1, ls_monsters)
  function runOneTimeMigration() {
    try {
      if (localStorage.getItem(MIGRATED_KEY) === "1") return;
      var migratedXp = Number(localStorage.getItem("ls_xp_v1") || 0) || 0;
      var keys = Object.keys(localStorage);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (isForbiddenKey(k)) continue;
        if (k.indexOf("g_") === 0 || k.indexOf("e_") === 0) {
          var obj = safeParse(localStorage.getItem(k), null);
          if (obj && typeof obj === "object") {
            var oxp = Number(obj.xp || obj.ls_xp_v1 || 0) || 0;
            if (oxp > migratedXp) migratedXp = oxp;
          }
        }
      }
      var acctRoot = safeParse(localStorage.getItem("ls_account_progress_v1"), null);
      if (acctRoot && acctRoot.accounts && typeof acctRoot.accounts === "object") {
        Object.keys(acctRoot.accounts).forEach(function (ak) {
          var acc = acctRoot.accounts[ak];
          if (acc && acc.ls_xp_v1) {
            var axp = Number(acc.ls_xp_v1) || 0;
            if (axp > migratedXp) migratedXp = axp;
          }
        });
      }
      if (migratedXp > (Number(localStorage.getItem("ls_xp_v1") || 0) || 0)) {
        localStorage.setItem("ls_xp_v1", String(migratedXp));
      }
      localStorage.setItem(MIGRATED_KEY, "1");
    } catch (_) {}
  }

  function collectSnapshot() {
    runOneTimeMigration();
    var now = Number(localStorage.getItem(LAST_UPDATED_KEY) || 0) || Date.now();
    var xp = Math.max(0, Number(localStorage.getItem("ls_xp_v1") || 0) || 0);
    var solved = {};
    var lessons = [];
    var badges = [];

    try {
      var keys = Object.keys(localStorage);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (isForbiddenKey(k)) continue;
        if (k.indexOf("ls_solve_v7_") === 0) {
          var v = localStorage.getItem(k);
          if (v !== null) {
            solved[k] = safeParse(v, v);
            lessons.push(k);
          }
        }
      }
    } catch (_) {}

    var storedLessons = safeParse(localStorage.getItem("ls_lessons_v1"), []);
    if (Array.isArray(storedLessons)) {
      storedLessons.forEach(function (x) { if (x && lessons.indexOf(String(x)) === -1) lessons.push(String(x)); });
    }
    var storedBadges = safeParse(localStorage.getItem("ls_badges_v1"), []);
    if (Array.isArray(storedBadges)) {
      storedBadges.forEach(function (x) { if (x && badges.indexOf(String(x)) === -1) badges.push(String(x)); });
    }

    var snap = {
      schemaVersion: SCHEMA_VERSION,
      xp: xp,
      lv: Math.max(1, Math.floor(xp / 100) + 1),
      updatedAt: now,
      lessons: lessons,
      badges: badges,
      solved: solved
    };

    var profile = safeParse(localStorage.getItem("ls_local_profile_v1"), null);
    if (profile && typeof profile === "object") {
      profile.updatedAt = Number(profile.updatedAt || now);
      snap.profile = profile;
    }
    var setup = safeParse(localStorage.getItem("ls_profile_setup_v1"), null);
    if (setup && typeof setup === "object") {
      setup.updatedAt = Number(setup.updatedAt || now);
      snap.setup = setup;
    }
    var planer = safeParse(localStorage.getItem("ls_proben_planer_v1"), null);
    if (planer && typeof planer === "object") {
      snap.probenPlaner = { data: planer, updatedAt: Number(planer.updatedAt || now) };
    }
    var monsters = safeParse(localStorage.getItem("ls_monsters"), null);
    if (monsters && typeof monsters === "object") {
      snap.monsters = { data: monsters, updatedAt: now };
    }
    return snap;
  }

  function applyMergedSnapshot(snap) {
    if (!snap || typeof snap !== "object") return;
    applyingCloud = true;
    try {
      var mergedXp = Math.max(0, Number(snap.xp || 0) || 0);
      localStorage.setItem("ls_xp_v1", String(mergedXp));

      if (snap.solved && typeof snap.solved === "object") {
        Object.keys(snap.solved).forEach(function (k) {
          if (!isForbiddenKey(k) && k.indexOf("ls_solve_v7_") === 0) {
            var val = snap.solved[k];
            localStorage.setItem(k, typeof val === "string" ? val : JSON.stringify(val));
          }
        });
      }
      if (Array.isArray(snap.lessons) && snap.lessons.length) {
        localStorage.setItem("ls_lessons_v1", JSON.stringify(snap.lessons));
      }
      if (Array.isArray(snap.badges) && snap.badges.length) {
        localStorage.setItem("ls_badges_v1", JSON.stringify(snap.badges));
      }
      if (snap.profile && typeof snap.profile === "object") {
        localStorage.setItem("ls_local_profile_v1", JSON.stringify(snap.profile));
      }
      if (snap.setup && typeof snap.setup === "object") {
        localStorage.setItem("ls_profile_setup_v1", JSON.stringify(snap.setup));
      }
      if (snap.probenPlaner && snap.probenPlaner.data) {
        localStorage.setItem("ls_proben_planer_v1", JSON.stringify(snap.probenPlaner.data));
      }
      if (snap.monsters && snap.monsters.data) {
        localStorage.setItem("ls_monsters", JSON.stringify(snap.monsters.data));
      }
      if (snap.updatedAt) {
        localStorage.setItem(LAST_UPDATED_KEY, String(snap.updatedAt));
      }
      try { window.dispatchEvent(new CustomEvent("lernschatz:progressswitch")); } catch (_) {}
      try { window.dispatchEvent(new CustomEvent("lernschatz:cloudmerged", { detail: snap })); } catch (_) {}
    } finally {
      applyingCloud = false;
    }
  }

  function schedulePush() {
    if (applyingCloud) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      pushNow();
    }, 1200);
  }

  function pushNow() {
    var s = nativeSync();
    if (!s) return;
    try {
      var snap = collectSnapshot();
      s.pushSnapshot(JSON.stringify(snap));
    } catch (_) {}
  }

  function flushNow() {
    var s = nativeSync();
    if (!s) return;
    try {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
        pushNow();
      }
      if (typeof s.flushNow === "function") s.flushNow();
    } catch (_) {}
  }

  function pullAndMerge() {
    return new Promise(function (resolve) {
      var s = nativeSync();
      if (!s) return resolve({ ok: false, error: "no_native_bridge" });
      var reqId = nextReqId("pull");
      syncPending[reqId] = resolve;
      try {
        // Seed local mirror with current localStorage before pull so guest -> Google merges cleanly
        s.pushSnapshot(JSON.stringify(collectSnapshot()));
        s.pullAndMerge(reqId);
      } catch (e) {
        delete syncPending[reqId];
        resolve({ ok: false, error: String(e) });
      }
    });
  }

  function signIn() {
    return new Promise(function (resolve) {
      var a = nativeAuth();
      if (!a) return resolve({ ok: false, error: "no_native_bridge" });
      var reqId = nextReqId("signin");
      authPending[reqId] = resolve;
      try {
        a.signInWithGoogle(reqId);
      } catch (e) {
        delete authPending[reqId];
        resolve({ ok: false, error: String(e) });
      }
    });
  }

  function signOut() {
    return new Promise(function (resolve) {
      var a = nativeAuth();
      if (!a) return resolve({ ok: false, error: "no_native_bridge" });
      var reqId = nextReqId("signout");
      authPending[reqId] = resolve;
      try {
        a.signOut(reqId);
      } catch (e) {
        delete authPending[reqId];
        resolve({ ok: false, error: String(e) });
      }
    });
  }

  function deleteAccountAndCloudData() {
    return new Promise(function (resolve) {
      var a = nativeAuth();
      if (!a || typeof a.deleteAccountAndCloudData !== "function") {
        return resolve({ ok: false, error: "no_native_bridge" });
      }
      var reqId = nextReqId("del");
      authPending[reqId] = resolve;
      try {
        a.deleteAccountAndCloudData(reqId);
      } catch (e) {
        delete authPending[reqId];
        resolve({ ok: false, error: String(e) });
      }
    });
  }

  // Hook native callbacks
  window.__onAuthEvent = function (rawJson) {
    var ev = typeof rawJson === "string" ? safeParse(rawJson, null) : rawJson;
    if (!ev) return;
    if (ev.reqId && authPending[ev.reqId]) {
      var fn = authPending[ev.reqId];
      delete authPending[ev.reqId];
      fn(ev);
    }
    if (ev.event === "signin" && ev.ok && ev.user && ev.user.signedIn) {
      pullAndMerge();
    }
    if (ev.event === "delete_account" && ev.ok) {
      deleteConfirmStep = false;
    }
    renderElternCloudCard();
  };

  window.__onCloudSyncEvent = function (rawJson) {
    var ev = typeof rawJson === "string" ? safeParse(rawJson, null) : rawJson;
    if (!ev) return;
    if (ev.event === "pull" && ev.ok && ev.snapshot) {
      applyMergedSnapshot(ev.snapshot);
    }
    if (ev.reqId && syncPending[ev.reqId]) {
      var fn = syncPending[ev.reqId];
      delete syncPending[ev.reqId];
      fn(ev);
    }
    renderElternCloudCard();
  };

  // Non-invasive hook on localStorage.setItem to trigger debounced snapshot pushes
  try {
    var origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      origSetItem.call(this, key, value);
      if (this === window.localStorage && !applyingCloud && isTrackedKey(key)) {
        try { origSetItem.call(this, LAST_UPDATED_KEY, String(Date.now())); } catch (_) {}
        schedulePush();
      }
    };
  } catch (_) {}

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") flushNow();
  });
  window.addEventListener("pagehide", flushNow);
  window.addEventListener("online", function () {
    if (getUser().signedIn) pullAndMerge();
    renderElternCloudCard();
  });
  window.addEventListener("offline", renderElternCloudCard);

  // --- Elternbereich UI Card (inside #elternModal -> #eltB, behind Parental Gate) ---
  function stateLabel(st) {
    if (st === "saved") return { text: "Gespeichert", bg: "#e8f7ee", fg: "#1b7a43", dot: "#22c55e" };
    if (st === "syncing") return { text: "Synchronisiert…", bg: "#e8f1ff", fg: "#1d4ed8", dot: "#3b82f6" };
    if (st === "waiting_for_internet") return { text: "Wartet auf Internet", bg: "#fff4e5", fg: "#b45309", dot: "#f59e0b" };
    return { text: "Lokal", bg: "#f1f5f9", fg: "#475569", dot: "#94a3b8" };
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function renderElternCloudCard(msgText, isErr) {
    var host = document.getElementById("eltCloudSyncHost");
    if (!host) return;
    var u = getUser();
    var st = getSyncState();
    var pill = stateLabel(u.signedIn ? st : "signed_out");

    var html = ''
      + '<div style="margin:12px 0;padding:14px;border-radius:16px;background:#f8fafc;border:1px solid #e2e8f0;">'
      + '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">'
      + '    <div style="font-weight:800;font-size:15px;color:#0f172a;">☁️ Google-Konto &amp; Cloud-Sync</div>'
      + '    <span style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;background:' + pill.bg + ';color:' + pill.fg + ';">'
      + '      <span style="width:7px;height:7px;border-radius:50%;background:' + pill.dot + ';"></span>' + esc(pill.text)
      + '    </span>'
      + '  </div>';

    if (u.signedIn) {
      html += ''
        + '  <div style="font-size:13px;color:#334155;margin-bottom:10px;line-height:1.4;">'
        + '    Angemeldet als <strong>' + esc(u.email || u.name || "Google-Konto") + '</strong><br>'
        + '    <span style="font-size:11px;color:#64748b;">Serverstandort: Frankfurt (europe-west3) · Nur Lernfortschritt</span>'
        + '  </div>'
        + '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">'
        + '    <button type="button" id="lsCloudSyncNowBtn" style="padding:8px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;font-size:12px;cursor:pointer;">Jetzt synchronisieren</button>'
        + '    <button type="button" id="lsCloudSignOutBtn" style="padding:8px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-weight:700;font-size:12px;cursor:pointer;">Abmelden</button>'
        + '  </div>'
        + '  <div style="border-top:1px solid #e2e8f0;padding-top:10px;">';

      if (!deleteConfirmStep) {
        html += '    <button type="button" id="lsCloudDeleteStep1Btn" style="padding:8px 12px;border-radius:10px;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;font-weight:700;font-size:12px;cursor:pointer;">Konto &amp; Cloud-Daten löschen</button>';
      } else {
        html += ''
          + '    <div style="font-size:12px;color:#991b1b;background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:10px;margin-bottom:8px;line-height:1.4;">'
          + '      <strong>Endgültig löschen?</strong> Alle in der Cloud gespeicherten Lernstände und das verknüpfte Firebase-Konto werden unwiderruflich entfernt. Das Google-Play-Abo bleibt davon unberührt.'
          + '    </div>'
          + '    <div style="display:flex;gap:8px;flex-wrap:wrap;">'
          + '      <button type="button" id="lsCloudDeleteStep2Btn" style="padding:8px 12px;border-radius:10px;border:none;background:#dc2626;color:#fff;font-weight:800;font-size:12px;cursor:pointer;">Ja, endgültig löschen</button>'
          + '      <button type="button" id="lsCloudDeleteCancelBtn" style="padding:8px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-weight:700;font-size:12px;cursor:pointer;">Abbrechen</button>'
          + '    </div>';
      }
      html += '  </div>';
    } else {
      html += ''
        + '  <div style="font-size:13px;color:#475569;margin-bottom:10px;line-height:1.4;">'
        + '    Optional: Mit Google anmelden, um XP, Lernstände und Proben-Planer sicher in der EU-Cloud (Frankfurt) zu synchronisieren.'
        + '  </div>'
        + '  <button type="button" id="lsCloudSignInBtn" style="padding:9px 14px;border-radius:10px;border:none;background:#2563eb;color:#fff;font-weight:800;font-size:13px;cursor:pointer;">Mit Google anmelden</button>';
    }

    if (msgText) {
      html += '<div style="margin-top:8px;font-size:12px;font-weight:600;color:' + (isErr ? '#b91c1c' : '#15803d') + ';">' + esc(msgText) + '</div>';
    }
    html += '</div>';
    host.innerHTML = html;

    var signInBtn = host.querySelector("#lsCloudSignInBtn");
    if (signInBtn) {
      signInBtn.onclick = function () {
        signInBtn.disabled = true;
        signIn().then(function (r) {
          if (!r || !r.ok) {
            renderElternCloudCard(r && r.error === "cancelled" ? "Anmeldung abgebrochen." : "Anmeldung fehlgeschlagen (" + (r && r.error || "Fehler") + ").", true);
          } else {
            renderElternCloudCard("Angemeldet · Synchronisation gestartet.", false);
          }
        });
      };
    }
    var syncBtn = host.querySelector("#lsCloudSyncNowBtn");
    if (syncBtn) {
      syncBtn.onclick = function () {
        syncBtn.disabled = true;
        pullAndMerge().then(function (r) {
          renderElternCloudCard(r && r.ok ? "Synchronisation abgeschlossen." : "Offline – wird automatisch nachgeholt.", !(r && r.ok));
        });
      };
    }
    var signOutBtn = host.querySelector("#lsCloudSignOutBtn");
    if (signOutBtn) {
      signOutBtn.onclick = function () {
        deleteConfirmStep = false;
        signOut().then(function () {
          renderElternCloudCard("Abgemeldet. Cloud-Daten bleiben gespeichert.", false);
        });
      };
    }
    var del1 = host.querySelector("#lsCloudDeleteStep1Btn");
    if (del1) {
      del1.onclick = function () {
        deleteConfirmStep = true;
        renderElternCloudCard();
      };
    }
    var delCancel = host.querySelector("#lsCloudDeleteCancelBtn");
    if (delCancel) {
      delCancel.onclick = function () {
        deleteConfirmStep = false;
        renderElternCloudCard();
      };
    }
    var del2 = host.querySelector("#lsCloudDeleteStep2Btn");
    if (del2) {
      del2.onclick = function () {
        del2.disabled = true;
        deleteAccountAndCloudData().then(function (r) {
          deleteConfirmStep = false;
          if (r && r.ok) {
            renderElternCloudCard("Konto und Cloud-Daten wurden vollständig gelöscht.", false);
          } else if (r && r.error === "reauth_required") {
            renderElternCloudCard("Bitte kurz abmelden, erneut mit Google anmelden und dann löschen.", true);
          } else {
            renderElternCloudCard("Löschen fehlgeschlagen (" + (r && r.error || "Fehler") + ").", true);
          }
        });
      };
    }
  }

  function injectElternHostIfNeeded() {
    var eltBody = document.getElementById("eltB");
    if (!eltBody || document.getElementById("eltCloudSyncHost")) return;
    var host = document.createElement("div");
    host.id = "eltCloudSyncHost";
    var aiHost = document.getElementById("eltOfflineAiHost");
    var revHost = document.getElementById("eltRevHost");
    if (aiHost && aiHost.parentNode === eltBody) {
      eltBody.insertBefore(host, aiHost);
    } else if (revHost && revHost.parentNode === eltBody) {
      eltBody.insertBefore(host, revHost);
    } else {
      eltBody.appendChild(host);
    }
    renderElternCloudCard();
  }

  function boot() {
    runOneTimeMigration();
    injectElternHostIfNeeded();
    if (getUser().signedIn) {
      pullAndMerge();
    }
    try {
      var obs = new MutationObserver(function () {
        injectElternHostIfNeeded();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  window.LernSchatzCloud = {
    getUser: getUser,
    getSyncState: getSyncState,
    signIn: signIn,
    signOut: signOut,
    deleteAccountAndCloudData: deleteAccountAndCloudData,
    pullAndMerge: pullAndMerge,
    pushNow: pushNow,
    flushNow: flushNow,
    collectSnapshot: collectSnapshot,
    applyMergedSnapshot: applyMergedSnapshot,
    renderElternCloudCard: renderElternCloudCard
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
