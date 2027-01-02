/* LernSchatz – 7-day offline subscription grace (Variante 2).
 * Native side: OfflineGraceStore.java (signed, no-backup) exposed as window.LernSchatzBilling.getOfflineGraceStatus().
 * Days 1-4 offline: silent. Days 5-7 offline: subtle parent banner. After day 7 / clock tampered: Demo, progress kept.
 * Only subscription entitlements (activeSubs / activeSubSkus) are revoked; one-time purchases, review access,
 * child progress, stars, levels and saved sheets are never touched. */
(function () {
  "use strict";
  if (window.__lsOfflineGraceInstalled) return;
  window.__lsOfflineGraceInstalled = true;

  var ACCOUNT_KEY = "lernschatz_account_v1";
  var NOTE = "Offline bis zu 7 Tage nutzbar; danach kurze Internetverbindung zur Abo-Bestätigung nötig.";

  var T = {
    de: {
      warn: "Bitte kurz mit dem Internet verbinden, um dein Abo zu bestätigen.",
      expiredTitle: "Abo-Bestätigung erforderlich",
      expired: "Die 7 Tage Offline-Nutzung deines Abos sind vorbei. LernSchatz läuft jetzt im kostenlosen Demo-Bereich. Der gesamte Lernfortschritt ist sicher gespeichert. Verbinde dich kurz mit dem Internet, um dein Abo zu bestätigen.",
      clockTitle: "Bitte Uhrzeit prüfen",
      clock: "Die Uhrzeit des Geräts scheint zurückgestellt worden zu sein. Bitte verbinde dich kurz mit dem Internet, um dein Abo zu bestätigen. Der gesamte Lernfortschritt ist sicher gespeichert.",
      check: "Jetzt prüfen",
      close: "Schließen",
      later: "Später"
    },
    ro: {
      warn: "Te rog conectează-te puțin la internet pentru a confirma abonamentul.",
      expiredTitle: "Este necesară confirmarea abonamentului",
      expired: "Cele 7 zile de utilizare offline a abonamentului s-au încheiat. LernSchatz funcționează acum în zona demo gratuită. Tot progresul de învățare este salvat în siguranță. Conectează-te puțin la internet pentru a confirma abonamentul.",
      clockTitle: "Te rog verifică ora",
      clock: "Ora dispozitivului pare să fi fost dată înapoi. Conectează-te puțin la internet pentru a confirma abonamentul. Tot progresul de învățare este salvat în siguranță.",
      check: "Verifică acum",
      close: "Închide",
      later: "Mai târziu"
    },
    en: {
      warn: "Please connect to the internet briefly to confirm your subscription.",
      expiredTitle: "Subscription confirmation needed",
      expired: "The 7 days of offline use of your subscription are over. LernSchatz now runs in the free demo area. All learning progress is safely saved. Connect to the internet briefly to confirm your subscription.",
      clockTitle: "Please check the time",
      clock: "The device clock seems to have been set back. Please connect to the internet briefly to confirm your subscription. All learning progress is safely saved.",
      check: "Check now",
      close: "Close",
      later: "Later"
    },
    tr: {
      warn: "Aboneliğini onaylamak için lütfen kısa süre internete bağlan.",
      expiredTitle: "Abonelik onayı gerekli",
      expired: "Aboneliğinin 7 günlük çevrimdışı kullanım süresi doldu. LernSchatz şimdi ücretsiz demo alanında çalışıyor. Tüm öğrenme ilerlemesi güvenle kaydedildi. Aboneliğini onaylamak için kısa süre internete bağlan.",
      clockTitle: "Lütfen saati kontrol et",
      clock: "Cihazın saati geri alınmış görünüyor. Aboneliğini onaylamak için lütfen kısa süre internete bağlan. Tüm öğrenme ilerlemesi güvenle kaydedildi.",
      check: "Şimdi kontrol et",
      close: "Kapat",
      later: "Sonra"
    }
  };

  function lang() {
    var l = "de";
    try {
      if (window.LSUI && typeof window.LSUI.lang === "function") l = window.LSUI.lang() || l;
      else l = localStorage.getItem("ls_lang") || (document.getElementById("lang") || {}).value || "de";
    } catch (_) {}
    l = String(l || "de").toLowerCase().slice(0, 2);
    return T[l] ? l : "de";
  }
  function t(k) { return T[lang()][k] || T.de[k]; }

  function bridge() {
    try {
      var b = window.LernSchatzBilling;
      if (b && typeof b.getOfflineGraceStatus === "function") return b;
    } catch (_) {}
    return null;
  }

  function readAccount() {
    try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "{}") || {}; } catch (_) { return {}; }
  }

  var revoked = false;
  var lastStatus = null;
  var warnDismissed = false;
  var noticeDismissedFor = null;

  /** Remove only subscription entitlements; keep one-time purchases and ALL learning progress. */
  function revokeSubscriptionsToDemo() {
    var acc = readAccount();
    var owned = Array.isArray(acc.ownedGrades) ? acc.ownedGrades.map(Number) : [];
    var hadSubs = (Array.isArray(acc.activeSubs) && acc.activeSubs.length > 0) ||
                  (Array.isArray(acc.activeSubSkus) && acc.activeSubSkus.length > 0);
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui && typeof ui.setEntitlementsFromPlay === "function") {
        ui.setEntitlementsFromPlay([], owned, []);
      } else {
        acc.activeSubs = [];
        acc.activeSubSkus = [];
        localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc));
        window.dispatchEvent(new CustomEvent("lernschatz:accountchange", { detail: acc }));
      }
    } catch (_) {}
    revoked = true;
    return hadSubs;
  }

  /** Grace still valid but the WebView cache lost the subscription: restore from the signed native state. */
  function restoreSubscriptions(skus) {
    if (!Array.isArray(skus) || !skus.length) return;
    var acc = readAccount();
    var has = Array.isArray(acc.activeSubSkus) && acc.activeSubSkus.length > 0;
    if (has) return;
    var owned = Array.isArray(acc.ownedGrades) ? acc.ownedGrades.map(Number) : [];
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui && typeof ui.setEntitlementsFromPlay === "function") ui.setEntitlementsFromPlay([], owned, skus);
    } catch (_) {}
  }

  function ensureStyle() {
    if (document.getElementById("ls-grace-style")) return;
    var s = document.createElement("style");
    s.id = "ls-grace-style";
    s.textContent =
      "#ls-grace-banner{position:fixed;left:8px;right:8px;bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:99990;" +
      "background:#fff8e1;color:#5d4037;border:1px solid #ffe082;border-radius:12px;padding:10px 12px;font-size:14px;" +
      "box-shadow:0 2px 10px rgba(0,0,0,.12);display:flex;gap:8px;align-items:center}" +
      "#ls-grace-banner button{background:transparent;border:0;font-size:18px;color:#5d4037;padding:0 4px}" +
      "#ls-grace-notice{position:fixed;inset:0;z-index:99991;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:16px}" +
      "#ls-grace-notice .box{background:#fff;color:#263238;border-radius:16px;max-width:420px;width:100%;padding:18px;box-shadow:0 6px 24px rgba(0,0,0,.2)}" +
      "#ls-grace-notice h3{margin:0 0 8px;font-size:18px}#ls-grace-notice p{margin:0 0 14px;line-height:1.45}" +
      "#ls-grace-notice .row{display:flex;gap:8px;justify-content:flex-end}" +
      "#ls-grace-notice button{border-radius:10px;padding:8px 14px;border:1px solid #cfd8dc;background:#f5f5f5}" +
      "#ls-grace-notice button.primary{background:#4f7cff;color:#fff;border-color:#4f7cff}";
    document.head.appendChild(s);
  }

  function removeEl(id) { var e = document.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); }

  function showBanner() {
    if (warnDismissed) return;
    ensureStyle();
    var b = document.getElementById("ls-grace-banner");
    if (!b) {
      b = document.createElement("div");
      b.id = "ls-grace-banner";
      b.setAttribute("role", "status");
      b.innerHTML = '<span class="txt"></span><button type="button" aria-label="' + t("close") + '">×</button>';
      b.querySelector("button").onclick = function () { warnDismissed = true; removeEl("ls-grace-banner"); };
      document.body.appendChild(b);
    }
    b.querySelector(".txt").textContent = t("warn");
  }

  function showNotice(kind) {
    if (noticeDismissedFor === kind) return;
    ensureStyle();
    removeEl("ls-grace-notice");
    var clock = kind === "CLOCK_TAMPERED";
    var n = document.createElement("div");
    n.id = "ls-grace-notice";
    n.setAttribute("role", "dialog");
    n.innerHTML = '<div class="box"><h3></h3><p></p><div class="row"><button type="button" class="later"></button><button type="button" class="primary"></button></div></div>';
    n.querySelector("h3").textContent = t(clock ? "clockTitle" : "expiredTitle");
    n.querySelector("p").textContent = t(clock ? "clock" : "expired");
    n.querySelector(".later").textContent = t("later");
    n.querySelector(".primary").textContent = t("check");
    n.querySelector(".later").onclick = function () { noticeDismissedFor = kind; removeEl("ls-grace-notice"); };
    n.querySelector(".primary").onclick = function () {
      noticeDismissedFor = kind;
      removeEl("ls-grace-notice");
      try {
        var b = bridge();
        if (b && typeof b.recheckOfflineGrace === "function") b.recheckOfflineGrace();
      } catch (_) {}
      setTimeout(check, 2500);
    };
    document.body.appendChild(n);
  }

  function apply(st) {
    if (!st || !st.status) return;
    lastStatus = st;
    var s = st.status;
    if (s === "ACTIVE" || s === "GRACE_WARNING") {
      revoked = false;
      noticeDismissedFor = null;
      restoreSubscriptions(st.skus);
    }
    if (s === "GRACE_WARNING") {
      showBanner();
    } else {
      removeEl("ls-grace-banner");
      if (s === "ACTIVE") warnDismissed = false;
    }
    if (s === "EXPIRED_OFFLINE" || s === "CLOCK_TAMPERED" || s === "FREE") {
      var hadSubs = revokeSubscriptionsToDemo();
      if ((s === "EXPIRED_OFFLINE" || s === "CLOCK_TAMPERED") && (hadSubs || noticeDismissedFor !== s)) {
        if (hadSubs) showNotice(s);
      }
    } else {
      removeEl("ls-grace-notice");
    }
    try { window.dispatchEvent(new CustomEvent("lernschatz:offlinegrace", { detail: st })); } catch (_) {}
  }

  function check() {
    var b = bridge();
    if (!b) return null;
    try {
      var st = JSON.parse(b.getOfflineGraceStatus() || "{}");
      apply(st);
      return st;
    } catch (_) { return null; }
  }

  // Native pushes fresh results here (startup query, resume, reconnect, purchase updates).
  window.__lsOnOfflineGrace = function (st) {
    try { apply(typeof st === "string" ? JSON.parse(st) : st); } catch (_) {}
  };
  // Native tells the WebView that Play confirmed online: zero active subscriptions.
  window.__lsOnGraceRevoked = function () {
    try { revokeSubscriptionsToDemo(); removeEl("ls-grace-banner"); } catch (_) {}
  };

  window.LernSchatzOfflineGrace = {
    check: check,
    status: function () { return lastStatus; },
    note: NOTE
  };

  function start() {
    check();
    // Re-check periodically so day 5 / day 7 transitions appear while the app stays open.
    setInterval(check, 60 * 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  document.addEventListener("resume", check);
  window.addEventListener("online", function () { setTimeout(check, 1500); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
})();
