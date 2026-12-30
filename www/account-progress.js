(function () {
  "use strict";
  // Learning progress is saved automatically on this device, separately for each Google account.
  var ROOT = "ls_account_progress_v1";
  var session = 0;
  var K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  function sha256(s) {
    var bin = unescape(encodeURIComponent(s)), bytes = [], i, j;
    for (i = 0; i < bin.length; i++) bytes.push(bin.charCodeAt(i));
    var bits = bytes.length * 8;
    bytes.push(128);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push(Math.floor(bits / Math.pow(256, i)) & 255);
    var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    function r(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (j = 0; j < bytes.length; j += 64) {
      var w = [];
      for (i = 0; i < 16; i++) w[i] = (bytes[j+i*4] << 24) | (bytes[j+i*4+1] << 16) | (bytes[j+i*4+2] << 8) | bytes[j+i*4+3];
      for (i = 16; i < 64; i++) {
        var s0 = r(w[i-15],7) ^ r(w[i-15],18) ^ (w[i-15] >>> 3);
        var s1 = r(w[i-2],17) ^ r(w[i-2],19) ^ (w[i-2] >>> 10);
        w[i] = (w[i-16] + s0 + w[i-7] + s1) | 0;
      }
      var a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
      for (i = 0; i < 64; i++) {
        var t1 = (hh + (r(e,6)^r(e,11)^r(e,25)) + ((e&f)^(~e&g)) + K[i] + w[i]) | 0;
        var t2 = ((r(a,2)^r(a,13)^r(a,22)) + ((a&b)^(a&c)^(b&c))) | 0;
        hh=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
      }
      [a,b,c,d,e,f,g,hh].forEach(function (v, n) { h[n] = (h[n] + v) | 0; });
    }
    return h.map(function (v) { return ("00000000" + (v >>> 0).toString(16)).slice(-8); }).join("");
  }

  function legacyKeys() {
    return Object.keys(localStorage).filter(function (k) { return k === "ls_xp_v1" || k.indexOf("ls_solve_v7_") === 0; });
  }
  function read() {
    var raw = localStorage.getItem(ROOT);
    return raw ? JSON.parse(raw) : null;
  }
  function write(data) { localStorage.setItem(ROOT, JSON.stringify(data)); }

  function identity() {
    var n = window.LernSchatzAuthNative;
    if (!n || typeof n.getStatus !== "function") n = window.LernSchatzAuth;
    if (!n || typeof n.getStatus !== "function") return "guest";
    var o = n.getStatus();
    if (typeof o === "string") o = JSON.parse(o);
    if (!o || !o.signedIn) return "guest";
    var prefix, id;
    if (o.sub) { prefix = "g_"; id = String(o.sub); }
    else {
      id = String(o.email || "").trim().toLowerCase();
      prefix = "e_";
      if (!id) return "unknown";
    }
    return prefix + sha256(id);
  }

  function safe(fn) { try { fn(); } catch (_) {} }
  function byId(id) { return document.getElementById(id); }

  function refresh() {
    safe(function () {
      if (window.LS_GAME_OPEN && window.LS_GAME_OPEN() && window.LS_CLOSE_GAME) window.LS_CLOSE_GAME();
      var game = byId("spModalB"); if (game) game.innerHTML = "";
      var lv = byId("levelModal");
      if (lv) {
        lv.classList.remove("open");
        if (byId("lvModalB")) byId("lvModalB").innerHTML = "";
      }
      var sheet = byId("mdlB");
      if (sheet && sheet.querySelector("#svSave")) {
        sheet.innerHTML = "";
        if (byId("mdlA")) byId("mdlA").innerHTML = "";
        if (byId("mdlT")) byId("mdlT").textContent = "";
        if (byId("mdl")) byId("mdl").classList.remove("open");
      }
      var test = byId("lsTestModal");
      if (test && test.classList.contains("open") && byId("lstCloseBtn")) byId("lstCloseBtn").click();
      if (test && byId("lstBody")) byId("lstBody").innerHTML = "";
    });
    safe(function () { window.dispatchEvent(new CustomEvent("lernschatz:progressswitch")); });
    safe(function () { if (window.LS_RENDER_GAMES) window.LS_RENDER_GAMES(); });
    safe(function () {
      var remaining = document.querySelector("#elternModal.open, #parentGateModal.open, #profileModal.open, #subModal.open, #mdl.open");
      var locked = !!remaining;
      if (!document.querySelector("#onbLoginModal.open, #v7TermsModal")) {
        document.documentElement.classList.toggle("sp-lock", locked);
        document.body.classList.toggle("sp-lock", locked);
      }
    });
  }

  var started = false;
  function sync() {
    var who;
    try { who = identity(); } catch (_) { return; }
    var changed = false;
    try {
      var data = read();
      if (!data) {
        if (who === "guest") return;
        var keys = legacyKeys(), legacy = {};
        keys.forEach(function (k) { legacy[k] = localStorage.getItem(k); });
        data = { active: who, profiles: {} };
        data.profiles[who] = legacy;
        write(data); // single atomic write; the root key also marks the one-time migration as done
        keys.forEach(function (k) { localStorage.removeItem(k); });
        changed = true;
      } else if (data.active !== who) {
        data.active = who;
        write(data);
        changed = true;
      }
    } catch (e) {
      throw e;
    }
    if (changed) {
      session++;
      if (started) refresh();
    }
  }

  function get(key) {
    sync();
    var data = read();
    if (!data) return localStorage.getItem(key);
    var p = data.profiles[data.active];
    return p && Object.prototype.hasOwnProperty.call(p, key) ? p[key] : null;
  }
  function set(key, value) {
    sync();
    var data = read();
    if (!data) { localStorage.setItem(key, value); return; }
    if (!data.profiles[data.active]) data.profiles[data.active] = {};
    data.profiles[data.active][key] = String(value);
    write(data);
  }
  function remove(key) {
    sync();
    var data = read();
    if (!data) { localStorage.removeItem(key); return; }
    if (data.profiles[data.active]) {
      delete data.profiles[data.active][key];
      write(data);
    }
  }
  function clearAll() {
    session++;
    var data = read();
    // The confirmation says that all local XP/levels will be deleted.
    if (data) write({ active: data.active, profiles: {} });
    legacyKeys().forEach(function (k) { localStorage.removeItem(k); });
  }

  window.LSAccountProgress = {
    get: get,
    set: set,
    remove: remove,
    clearAll: clearAll,
    session: function () { safe(sync); return session; }
  };

  safe(function () {
    sync();
    if (read()) legacyKeys().forEach(function (k) { localStorage.removeItem(k); });
  });
  started = true;

  // Switch before the existing auth callback updates any part of the UI.
  var authResult = window.__lsAuthResult;
  if (typeof authResult === "function") {
    window.__lsAuthResult = function () {
      safe(sync);
      return authResult.apply(this, arguments);
    };
  }
  window.addEventListener("lernschatz:authchange", function () { safe(sync); });

  // Native sign-out clears the account immediately; its callback arrives later.
  var auth = window.LernSchatzAuth;
  if (auth && typeof auth.signOut === "function") {
    var signOut = auth.signOut;
    auth.signOut = function () {
      var result = signOut.apply(this, arguments);
      if (result) {
        safe(sync);

      }
      return result;
    };
  }
  window.addEventListener("pageshow", function () { safe(sync); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) safe(sync); });
})();
