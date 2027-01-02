/* LernSchatz – Proben-Planer MVP (standalone module, MON-24)
 * Exposes window.LSProbenPlaner. Does not modify other modules; talks to them
 * only through optional global hooks (LS_OPEN_DEMO_LIMIT_MODAL, LernSchatzAnalytics,
 * LernSchatzBillingUI, LSParentExplain, Capacitor LocalNotifications).
 * Stores only grade, subject, topic, dates and progress locally. No personal child data.
 */
(function () {
  "use strict";
  if (window.LSProbenPlaner) return;

  var STORE_KEY = "ls_proben_planer_v1";
  var NOTIF_BASE_ID = 74100; // own id range, separate from the app's daily reminder
  var SUBJECTS = ["Mathe", "Deutsch", "HSU", "Englisch"];

  var TOPICS = {
    Mathe: {
      1: [["verliebte_zahlen", "Verliebte Zahlen"], ["zehneruebergang", "Plus und Minus bis 20"], ["mathe_allgemein", "Zahlen bis 20 & Formen"]],
      2: [["zehneruebergang", "Zehnerübergang"], ["verliebte_zahlen", "Verliebte Zahlen"], ["einmaleins", "Einmaleins"], ["mathe_allgemein", "Plus und Minus bis 100"]],
      3: [["abziehverfahren", "Abziehverfahren mit Entbündeln"], ["schriftlich_malnehmen", "Schriftlich Malnehmen (1-stellig)"], ["schriftlich_teilen", "Schriftlich Teilen bis 10 & mit Rest"], ["einmaleins", "Einmaleins"], ["groessen", "Größen (Geld, Längen, Zeit)"]],
      4: [["abziehverfahren", "Abziehverfahren mit Entbündeln"], ["schriftlich_malnehmen", "Schriftlich Malnehmen (1–2-stellig)"], ["schriftlich_teilen", "Schriftlich Teilen bis 10 & mit Rest"], ["brueche_groessen", "Brüche & Größen"], ["einmaleins", "Einmaleins"]]
    },
    Deutsch: {
      1: [["va_sas", "Druckschrift → VA & SAS"], ["artikel_plural", "Nomen mit Artikel"], ["deutsch_allgemein", "Laute, Silben & erste Wörter"]],
      2: [["va_sas", "VA & SAS – flüssig schreiben"], ["deutsch_wortarten", "Nomen, Verben, Adjektive"], ["artikel_plural", "Artikel der / die / das"], ["ortografie_strategien", "Rechtschreibstrategien"]],
      3: [["ortografie_strategien", "Mitsprechwort, Nachdenkwort & Merkwort"], ["artikel_plural", "Artikel der / die / das + Plural"], ["grammatik_faelle", "4 Fälle & Satzglieder"], ["deutsch_wortarten", "Nomen, Verben, Adjektive"]],
      4: [["ortografie_strategien", "Mitsprechwort, Nachdenkwort & Merkwort"], ["artikel_plural", "Artikel der / die / das + Plural"], ["grammatik_faelle", "4 Fälle & Satzglieder"], ["deutsch_wortarten", "Nomen, Verben, Adjektive"]]
    },
    HSU: {
      1: [["hsu_stoffe", "Stoffe und ihre Eigenschaften"], ["hsu_natur", "Natur & Jahreszeiten"], ["hsu_allgemein", "Ich und meine Familie"]],
      2: [["hsu_stoffe", "Stoffe und ihre Eigenschaften"], ["hsu_natur", "Natur & Jahreszeiten"], ["hsu_allgemein", "Tiere und Pflanzen"]],
      3: [["hsu_auge", "Das Auge"], ["hsu_notruf", "Erste Hilfe & Notruf 112"], ["hsu_schutz", "Schutz vor Missbrauch"], ["hsu_werbung", "Werbung & Medien"], ["hsu_stoffe", "Stoffe und ihre Eigenschaften"]],
      4: [["hsu_bundeslaender", "Deutschland & alle 16 Bundesländer"], ["hsu_notruf", "Erste Hilfe & Notruf 112"], ["hsu_schutz", "Schutz vor Missbrauch"], ["hsu_werbung", "Werbung & Medien"], ["hsu_auge", "Das Auge"]]
    },
    Englisch: {
      1: [["englisch_12", "Englisch – spielend entdecken (optional)"]],
      2: [["englisch_12", "Englisch – spielend entdecken (optional)"]],
      3: [["englisch_34", "Basis-Wortschatz"], ["englisch_34", "Extra-Wörter"]],
      4: [["englisch_34", "Basis-Wortschatz"], ["englisch_34", "Extra-Wörter"]]
    }
  };

  var DAY_DEFS = [
    { day: 1, type: "wissen", tab: "wissen", title: "Methode verstehen", desc: "2–3 kurze Wissen-Karten zur Methode aus der Schule.", free: true },
    { day: 2, type: "worksheet_easy", tab: "sheets", title: "Aufwärmen", desc: "Arbeitsblätter – leichte Übungen zum Einstieg.", free: false },
    { day: 3, type: "worksheet_focus", tab: "sheets", title: "Typische Fehler gezielt üben", desc: "Gezielte Übungen zu häufigen Fehlern.", free: false },
    { day: 4, type: "probe_test", tab: "tests", title: "Lockerer Probe-Test", desc: "Probe-Test ohne Druck: Ergebnis + was noch zu wiederholen ist.", free: false },
    { day: 5, type: "review_pdf", tab: "sheets", title: "Kurz-Wiederholung + PDF mit Lösungen", desc: "Kurz wiederholen und die Übungs-PDF mit Lösungen ausdrucken.", free: false }
  ];

  // ---------- storage ----------
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s && Array.isArray(s.plans)) return s;
    } catch (_) {}
    return { plans: [], activeId: null };
  }
  function save(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (_) {} }

  function track(name, params) {
    try {
      if (window.LernSchatzAnalytics && typeof window.LernSchatzAnalytics.track === "function") {
        window.LernSchatzAnalytics.track(name, params || {});
      }
    } catch (_) {}
  }

  function isPlus(grade) {
    try {
      var b = window.LernSchatzBillingUI;
      if (b && typeof b.hasGradeAccess === "function") return !!b.hasGradeAccess(Number(grade));
    } catch (_) {}
    return false;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isoDate(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function plusDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return isoDate(d); }
  function fmtDate(iso) {
    var p = String(iso || "").split("-");
    return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : "";
  }

  function topicsFor(subject, grade) {
    var s = TOPICS[subject] || TOPICS.Mathe;
    return s[Number(grade)] || s[3];
  }

  // ---------- demo limit / parental gate ----------
  function openLimit(section) {
    var sec = section || "tests";
    try {
      if (typeof window.LSOpenDemoLimit === "function") { window.LSOpenDemoLimit(sec); return; }
      if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") { window.LS_OPEN_DEMO_LIMIT_MODAL(sec); return; }
    } catch (_) {}
    track("demo_limit_hit", { section: sec });
    fallbackLimit(sec);
  }

  function fallbackLimit(sec) {
    var copy = sec === "pdf"
      ? { t: "Unbegrenzter PDF-Druck", x: "Die Demo-PDF ist kostenlos. Für alle Arbeitsblätter und Lösungen frag bitte deine Eltern." }
      : { t: "Alle Proben & Übertritt-Tests", x: "Im Gratis-Bereich gibt es 1 Demo-Plan. Mit LernSchatz Plus kannst du alle Proben üben." };
    var old = document.getElementById("lsppFallback");
    if (old) old.remove();
    var box = document.createElement("div");
    box.id = "lsppFallback";
    box.className = "lspp-fallback";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = '<div class="lspp-fallback-box"><h3>' + esc(copy.t) + '</h3><p>' + esc(copy.x) + '</p>' +
      '<div class="lspp-fallback-actions"><button type="button" class="lspp-primary" data-a="parents" style="margin-top:0">Für Eltern: LernSchatz Plus ansehen</button>' +
      '<button type="button" class="lspp-secondary" data-a="close">Weiter üben</button></div></div>';
    document.body.appendChild(box);
    box.addEventListener("click", function (e) {
      var a = e.target && e.target.getAttribute && e.target.getAttribute("data-a");
      if (e.target === box || a === "close") { box.remove(); return; }
      if (a === "parents") { box.remove(); parentalGate(); }
    });
  }

  function parentalGate() {
    if (typeof window.LS_PARENT_GATE === "function") {
      window.LS_PARENT_GATE(function () {
        track("parental_gate_passed", { target: "paywall" });
        try {
          if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL();
          else if (window.LSFluffySub && typeof window.LSFluffySub.open === "function") window.LSFluffySub.open();
        } catch (_) {}
      });
      return;
    }
    var a = 20 + Math.floor(Math.random() * 30), b = 11 + Math.floor(Math.random() * 25);
    var old = document.getElementById("lsppFallback");
    if (old) old.remove();
    var box = document.createElement("div");
    box.id = "lsppFallback";
    box.className = "lspp-fallback";
    box.setAttribute("role", "dialog");
    box.innerHTML = '<div class="lspp-fallback-box"><h3>Nur für Eltern</h3><p>Bitte löse diese Aufgabe, um fortzufahren.</p>' +
      '<div class="lspp-gate-q">' + a + " + " + b + ' = ?</div><input class="lspp-input" type="number" inputmode="numeric" aria-label="Ergebnis">' +
      '<div class="lspp-err" aria-live="polite"></div>' +
      '<div class="lspp-fallback-actions" style="margin-top:10px"><button type="button" class="lspp-primary" data-a="ok" style="margin-top:0">Weiter</button>' +
      '<button type="button" class="lspp-secondary" data-a="close">Abbrechen</button></div></div>';
    document.body.appendChild(box);
    var inp = box.querySelector("input");
    setTimeout(function () { try { inp.focus(); } catch (_) {} }, 50);
    box.addEventListener("click", function (e) {
      var act = e.target && e.target.getAttribute && e.target.getAttribute("data-a");
      if (e.target === box || act === "close") { box.remove(); return; }
      if (act === "ok") {
        if (Number(inp.value) === a + b) {
          track("parental_gate_passed", { target: "paywall" });
          box.remove();
          try {
            if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL();
            else if (window.LSFluffySub && typeof window.LSFluffySub.open === "function") window.LSFluffySub.open();
          } catch (_) {}
        } else {
          box.querySelector(".lspp-err").textContent = "Das stimmt noch nicht. Bitte noch einmal versuchen.";
        }
      }
    });
  }

  // ---------- reminders ----------
  function notifPlugin() {
    try { return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications) || null; } catch (_) { return null; }
  }
  async function scheduleReminder(plan) {
    var plugin = notifPlugin();
    if (!plugin || !plan) return;
    var id = NOTIF_BASE_ID + (plan.notifSlot || 0);
    try {
      await Promise.resolve(plugin.cancel({ notifications: [{ id: id }] })).catch(function () {});
      if (!plan.reminderEnabled) return;
      if (typeof plugin.checkPermissions === "function") {
        var perm = await plugin.checkPermissions();
        if (perm && perm.display !== "granted" && typeof plugin.requestPermissions === "function") perm = await plugin.requestPermissions();
        if (perm && perm.display !== "granted") return;
      }
      if (typeof plugin.createChannel === "function") {
        await Promise.resolve(plugin.createChannel({ id: "ls_proben_planer", name: "Proben-Planer", description: "Ruhige Erinnerung vor der Probe", importance: 3 })).catch(function () {});
      }
      var parts = String(plan.reminderTime || "16:30").split(":");
      var hour = Math.max(0, Math.min(23, Number(parts[0]) || 16));
      var minute = Math.max(0, Math.min(59, Number(parts[1]) || 0));
      await plugin.schedule({ notifications: [{
        id: id,
        title: "Proben-Planer",
        body: "10 Min. für die " + plan.subject + "-Probe",
        channelId: "ls_proben_planer",
        schedule: { on: { hour: hour, minute: minute }, repeats: true, allowWhileIdle: false }
      }] });
    } catch (_) {}
  }

  // ---------- plan logic ----------
  function createPlan(cfg) {
    cfg = cfg || {};
    var grade = Number(cfg.grade);
    if (!(grade >= 1 && grade <= 4)) grade = 3;
    var subject = SUBJECTS.indexOf(cfg.subject) >= 0 ? cfg.subject : "Mathe";
    var list = topicsFor(subject, grade);
    var topicKey = cfg.topicKey || (list[0] && list[0][0]);
    var topic = cfg.topic || ((list.filter(function (t) { return t[0] === topicKey; })[0] || list[0] || ["", ""])[1]);
    var examDate = /^\d{4}-\d{2}-\d{2}$/.test(cfg.examDate || "") ? cfg.examDate : plusDays(7);
    var s = load();
    var plus = isPlus(grade);
    if (!plus && s.plans.length >= 1) { openLimit("tests"); return null; }
    var slot = 0;
    while (s.plans.some(function (p) { return p.notifSlot === slot; }) && slot < 20) slot++;
    var plan = {
      id: "pp-" + Date.now().toString(36),
      grade: grade,
      subject: subject,
      topicKey: topicKey,
      topic: topic,
      examDate: examDate,
      reminderEnabled: !!cfg.reminderEnabled,
      reminderTime: /^\d{2}:\d{2}$/.test(cfg.reminderTime || "") ? cfg.reminderTime : "16:30",
      notifSlot: slot,
      createdAt: new Date().toISOString(),
      demo: !plus,
      days: DAY_DEFS.map(function (d) { return { day: d.day, type: d.type, title: d.title, done: false, free: d.free }; })
    };
    s.plans.push(plan);
    s.activeId = plan.id;
    save(s);
    track("proben_planer_created", { grade: grade, subject: subject });
    scheduleReminder(plan);
    return plan;
  }

  function getActivePlan() {
    var s = load();
    if (!s.plans.length) return null;
    var p = s.plans.filter(function (x) { return x.id === s.activeId; })[0];
    return p || s.plans[s.plans.length - 1];
  }

  function dayLocked(plan, dayNum) {
    if (Number(dayNum) === 1) return false;
    return !isPlus(plan.grade);
  }

  function completeDay(dayNum) {
    var s = load();
    var plan = s.plans.filter(function (x) { return x.id === s.activeId; })[0] || s.plans[s.plans.length - 1];
    if (!plan) return null;
    var n = Number(dayNum);
    var d = plan.days.filter(function (x) { return x.day === n; })[0];
    if (!d) return null;
    if (dayLocked(plan, n)) { openLimit(n === 5 ? "pdf" : "tests"); return null; }
    if (!d.done) {
      d.done = true;
      save(s);
      track("proben_planer_day_completed", { day_number: n });
    }
    render();
    return plan;
  }

  function goTab(tab) {
    close();
    try {
      var b = document.querySelector('.nav button[data-t="' + tab + '"]');
      if (b) b.click();
    } catch (_) {}
  }

  function startDay(dayNum) {
    var plan = getActivePlan();
    if (!plan) return;
    var n = Number(dayNum);
    if (dayLocked(plan, n)) { openLimit(n === 5 ? "pdf" : "tests"); return; }
    var def = DAY_DEFS[n - 1];
    goTab(def ? def.tab : "wissen");
  }

  function openParentExplain(plan) {
    try {
      if (window.LSParentExplain && typeof window.LSParentExplain.open === "function") {
        window.LSParentExplain.open(plan.topicKey || plan.topic, plan.subject, plan.grade);
      }
    } catch (_) {}
  }

  // ---------- UI ----------
  var view = "auto"; // auto | form | plan
  var draft = null;

  function ensureCss() {
    if (document.getElementById("lsppCss") || document.querySelector('link[href*="proben-planer.css"]')) return;
    var l = document.createElement("link");
    l.id = "lsppCss"; l.rel = "stylesheet"; l.href = "proben-planer.css";
    document.head.appendChild(l);
  }

  function overlay() {
    var o = document.getElementById("lsppOverlay");
    if (o) return o;
    o = document.createElement("div");
    o.id = "lsppOverlay";
    o.className = "lspp-overlay";
    o.innerHTML = '<div class="lspp-sheet" role="dialog" aria-modal="true" aria-labelledby="lsppTitle">' +
      '<div class="lspp-head"><h2 id="lsppTitle">Proben-Planer</h2><button type="button" class="lspp-close" aria-label="Schließen">✕</button></div>' +
      '<div class="lspp-body"></div></div>';
    document.body.appendChild(o);
    o.addEventListener("click", function (e) { if (e.target === o || (e.target.closest && e.target.closest(".lspp-close"))) close(); });
    o.querySelector(".lspp-body").addEventListener("click", onBodyClick);
    o.querySelector(".lspp-body").addEventListener("change", onBodyChange);
    return o;
  }

  function newDraft() {
    return { grade: 3, subject: "Mathe", topicIdx: 0, examDate: plusDays(7), reminderEnabled: false, reminderTime: "16:30" };
  }

  function formHtml() {
    var d = draft;
    var topics = topicsFor(d.subject, d.grade);
    if (d.topicIdx >= topics.length) d.topicIdx = 0;
    var h = '<p class="lspp-note">5 Tage ruhig vorbereiten · ca. 10 Minuten pro Tag. Es werden keine persönlichen Daten des Kindes gespeichert.</p>';
    h += '<span class="lspp-label">Klasse</span><div class="lspp-chips">' + [1, 2, 3, 4].map(function (g) {
      return '<button type="button" class="lspp-chip' + (d.grade === g ? " on" : "") + '" data-grade="' + g + '">Klasse ' + g + "</button>";
    }).join("") + "</div>";
    h += '<span class="lspp-label">Fach</span><div class="lspp-chips">' + SUBJECTS.map(function (s) {
      return '<button type="button" class="lspp-chip' + (d.subject === s ? " on" : "") + '" data-subject="' + s + '">' + s + "</button>";
    }).join("") + "</div>";
    h += '<label class="lspp-label" for="lsppTopic">Thema</label><select id="lsppTopic" class="lspp-select">' + topics.map(function (t, i) {
      return '<option value="' + i + '"' + (i === d.topicIdx ? " selected" : "") + ">" + esc(t[1]) + "</option>";
    }).join("") + "</select>";
    h += '<label class="lspp-label" for="lsppDate">Datum der Probe</label><input id="lsppDate" class="lspp-input" type="date" value="' + esc(d.examDate) + '">';
    h += '<label class="lspp-check"><input id="lsppRem" type="checkbox"' + (d.reminderEnabled ? " checked" : "") + '> Tägliche Erinnerung für Eltern (optional)</label>';
    h += '<div class="lspp-row" style="margin-top:8px"><input id="lsppRemTime" class="lspp-input" type="time" value="' + esc(d.reminderTime) + '"' + (d.reminderEnabled ? "" : " disabled") + ' aria-label="Uhrzeit der Erinnerung"></div>';
    h += '<button type="button" class="lspp-primary" data-act="create">Plan erstellen</button>';
    if (load().plans.length) h += '<div style="text-align:center"><button type="button" class="lspp-link" data-act="showplan">Zurück zum Plan</button></div>';
    return h;
  }

  function planHtml(plan) {
    var plus = isPlus(plan.grade);
    var h = '<div class="lspp-plan-meta"><span class="lspp-tag">Klasse ' + plan.grade + '</span><span class="lspp-tag">' + esc(plan.subject) + '</span><span class="lspp-tag">' + esc(plan.topic) + '</span><span class="lspp-tag">Probe am ' + esc(fmtDate(plan.examDate)) + "</span></div>";
    h += '<p class="lspp-note">' + (plus ? "Alle 5 Tage sind freigeschaltet." : "Gratis-Demo: Tag 1 ist freigeschaltet. Die Tage 2–5 siehst du schon als Vorschau.") + "</p>";
    h += '<ol class="lspp-days">' + plan.days.map(function (d) {
      var def = DAY_DEFS[d.day - 1] || {};
      var locked = dayLocked(plan, d.day);
      var cls = "lspp-day" + (d.done ? " done" : "") + (locked ? " locked" : "");
      var badge = d.day === 1 ? '<span class="lspp-badge free">Gratis</span>' : (locked ? '<span class="lspp-badge plus">🔒 Plus</span>' : "");
      var acts = '<button type="button" class="lspp-secondary" data-act="start" data-day="' + d.day + '">' + (locked ? "🔒 Ansehen" : "Start") + "</button>";
      if (!locked && !d.done) acts += '<button type="button" class="lspp-secondary" data-act="done" data-day="' + d.day + '">Erledigt ✓</button>';
      if (d.day === 1) acts += '<button type="button" class="lspp-secondary" data-act="explain">Erklärung für Eltern</button>';
      return '<li class="' + cls + '"><div class="lspp-daynum">' + (d.done ? "✓" : d.day) + '</div><div class="lspp-daymain">' +
        '<div class="lspp-daytitle">Tag ' + d.day + ": " + esc(d.title) + badge + "</div>" +
        '<div class="lspp-daydesc">' + esc(def.desc || "") + " · ca. 10 Min.</div>" +
        '<div class="lspp-dayacts">' + acts + "</div></div></li>";
    }).join("") + "</ol>";
    if (plan.reminderEnabled) h += '<p class="lspp-note" style="margin-top:10px">Erinnerung für Eltern täglich um ' + esc(plan.reminderTime) + " Uhr.</p>";
    var s = load();
    if (s.plans.length > 1) {
      h += '<div class="lspp-plans"><span class="lspp-label">Deine Pläne</span>' + s.plans.map(function (p) {
        return '<button type="button" class="lspp-planitem' + (p.id === plan.id ? " on" : "") + '" data-act="select" data-id="' + esc(p.id) + '">Klasse ' + p.grade + " · " + esc(p.subject) + " · " + esc(p.topic) + "</button>";
      }).join("") + "</div>";
    }
    h += '<button type="button" class="lspp-primary" data-act="new">Nächste Probe eintragen</button>';
    h += '<div style="text-align:center"><button type="button" class="lspp-link" data-act="delete">Diesen Plan löschen</button></div>';
    return h;
  }

  function render() {
    var o = overlay();
    var body = o.querySelector(".lspp-body");
    var plan = getActivePlan();
    var showForm = view === "form" || !plan;
    o.querySelector("#lsppTitle").textContent = showForm ? "Nächste Probe eintragen" : "Proben-Planer";
    if (showForm) { if (!draft) draft = newDraft(); body.innerHTML = formHtml(); }
    else body.innerHTML = planHtml(plan);
    refreshEntryButtons();
  }

  function onBodyChange(e) {
    var t = e.target;
    if (!draft || !t) return;
    if (t.id === "lsppTopic") draft.topicIdx = Number(t.value) || 0;
    else if (t.id === "lsppDate") draft.examDate = t.value || plusDays(7);
    else if (t.id === "lsppRem") { draft.reminderEnabled = !!t.checked; render(); }
    else if (t.id === "lsppRemTime") draft.reminderTime = t.value || "16:30";
  }

  function onBodyClick(e) {
    var el = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!el) return;
    if (el.hasAttribute("data-grade") && draft) { draft.grade = Number(el.getAttribute("data-grade")); draft.topicIdx = 0; render(); return; }
    if (el.hasAttribute("data-subject") && draft) { draft.subject = el.getAttribute("data-subject"); draft.topicIdx = 0; render(); return; }
    var act = el.getAttribute("data-act");
    if (act === "create" && draft) {
      var topics = topicsFor(draft.subject, draft.grade);
      var tp = topics[draft.topicIdx] || topics[0];
      var p = createPlan({ grade: draft.grade, subject: draft.subject, topicKey: tp[0], topic: tp[1], examDate: draft.examDate, reminderEnabled: draft.reminderEnabled, reminderTime: draft.reminderTime });
      if (p) { draft = null; view = "plan"; render(); }
    } else if (act === "new") {
      var s = load();
      var g = (getActivePlan() || {}).grade || 3;
      if (!isPlus(g) && s.plans.length >= 1) { openLimit("tests"); return; }
      draft = newDraft(); view = "form"; render();
    } else if (act === "showplan") { view = "plan"; render(); }
    else if (act === "start") startDay(el.getAttribute("data-day"));
    else if (act === "done") completeDay(el.getAttribute("data-day"));
    else if (act === "explain") { var pl = getActivePlan(); if (pl) openParentExplain(pl); }
    else if (act === "select") { var st = load(); st.activeId = el.getAttribute("data-id"); save(st); render(); }
    else if (act === "delete") {
      var sd = load();
      var cur = getActivePlan();
      if (!cur) return;
      sd.plans = sd.plans.filter(function (x) { return x.id !== cur.id; });
      sd.activeId = sd.plans.length ? sd.plans[sd.plans.length - 1].id : null;
      save(sd);
      scheduleReminder({ notifSlot: cur.notifSlot, reminderEnabled: false });
      view = "auto"; render();
    }
  }

  function open() {
    ensureCss();
    view = "auto";
    var o = overlay();
    render();
    o.classList.add("open");
  }
  function close() {
    var o = document.getElementById("lsppOverlay");
    if (o) o.classList.remove("open");
  }

  function entryHtml() {
    var plan = getActivePlan();
    var sub = plan
      ? "Klasse " + plan.grade + " · " + esc(plan.subject) + " · Probe am " + esc(fmtDate(plan.examDate))
      : "In 5 Tagen entspannt zur nächsten Probe · ca. 10 Min. pro Tag";
    return '<button type="button" class="lspp-entry" data-lspp-entry="1"><span class="lspp-entry-ico" aria-hidden="true">🗓️</span>' +
      '<span class="lspp-entry-txt"><span class="lspp-entry-title">' + (plan ? "Proben-Planer" : "Nächste Probe eintragen") + '</span><span class="lspp-entry-sub">' + sub + "</span></span>" +
      '<span class="lspp-entry-arrow" aria-hidden="true">›</span></button>';
  }

  function renderEntryButton(container) {
    ensureCss();
    var c = typeof container === "string" ? document.querySelector(container) : container;
    if (!c) return null;
    var holder = c.querySelector(":scope > [data-lspp-holder]");
    if (!holder) {
      holder = document.createElement("div");
      holder.setAttribute("data-lspp-holder", "1");
      holder.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-lspp-entry]")) open(); });
      c.appendChild(holder);
    }
    holder.innerHTML = entryHtml();
    return holder;
  }

  function refreshEntryButtons() {
    try {
      var hs = document.querySelectorAll("[data-lspp-holder]");
      for (var i = 0; i < hs.length; i++) hs[i].innerHTML = entryHtml();
    } catch (_) {}
  }

  window.LSProbenPlaner = {
    open: open,
    close: close,
    renderEntryButton: renderEntryButton,
    getActivePlan: getActivePlan,
    createPlan: createPlan,
    completeDay: completeDay,
    topicsFor: topicsFor
  };
})();
