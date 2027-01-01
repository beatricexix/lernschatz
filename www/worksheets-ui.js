(function () {
  "use strict";
  var colors = {
    Mathe: ["#f97316", "#ea580c", "#ffedd5"],
    Deutsch: ["#2563eb", "#1d4ed8", "#dbeafe"],
    Englisch: ["#9333ea", "#7e22ce", "#f3e8ff"],
    HSU: ["#16a34a", "#15803d", "#dcfce7"]
  };
  var css = [
    "#p-sheets{padding:4px 0 24px}",
    "#fSubj,#fGrade{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0;padding:0}",
    "#fSubj{background:linear-gradient(145deg,rgba(255,255,255,.95),#fff7ed);border:2px solid #fff;border-radius:26px 26px 0 0;padding:12px 10px 8px;box-shadow:0 -2px 0 rgba(255,255,255,.7)}",
    "#fGrade{background:linear-gradient(180deg,#fffaf5,#eff6ff);border:2px solid #fff;border-top:0;border-radius:0 0 26px 26px;padding:6px 10px 12px;margin-bottom:16px;box-shadow:0 5px 0 rgba(148,163,184,.28),0 10px 22px rgba(15,23,42,.08)}",
    "#fSubj .chip,#fGrade .chip{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;padding:8px 3px 7px;border-radius:20px;font-size:.76rem;line-height:1.2;font-weight:800;text-align:center;overflow-wrap:anywhere;white-space:normal;background:linear-gradient(180deg,#fff,#f1f5f9);border:2px solid #e8edf3;color:#334155;box-shadow:0 4px 0 #d5deE8,inset 0 2px 0 #fff;cursor:pointer;transition:transform .16s ease,box-shadow .16s ease}",
    "#fSubj .chip img,#fSubj .chip .ls-life{width:48px!important;height:48px!important;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 3px 3px rgba(15,23,42,.16))}",
    "#fGrade .chip img,#fGrade .chip .ls-life{width:36px!important;height:36px!important;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 3px 3px rgba(15,23,42,.16))}",
    "#fSubj .chip img,#fGrade .chip img,#mdl img{pointer-events:none}",
    "#fSubj .chip .ls-life,#fGrade .chip .ls-life{filter:none}",
    "#fSubj .chip.active,#fGrade .chip.active{background:linear-gradient(160deg,#14b8a6,#0f766e);border-color:#0d9488;color:#fff;box-shadow:0 4px 0 #115e59,inset 0 2px 0 rgba(255,255,255,.35)}",
    "#fSubj .chip:active,#fGrade .chip:active,#gSheets .btn:active,#mdl .btn:active{transform:translateY(2px)}",
    "#gSheets{display:grid;grid-template-columns:1fr;gap:13px}",
    "#gSheets .ws-card{position:relative;display:flex;flex-direction:column;gap:12px;margin:0;padding:14px;border:2px solid #fff;border-radius:24px;background:linear-gradient(135deg,#fff 0%,var(--ws-soft) 160%);box-shadow:0 5px 0 rgba(148,163,184,.27),0 10px 20px rgba(15,23,42,.08);cursor:pointer}",
    "#gSheets .ws-card>.pill{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;padding:0;border:0}",
    "#gSheets .ws-top{display:flex;align-items:center;gap:12px;padding-right:66px;min-height:46px}",
    "#gSheets .ws-num{display:flex;align-items:center;justify-content:center;flex:0 0 auto;width:46px;height:46px;border-radius:16px;background:linear-gradient(145deg,var(--ws-a),var(--ws-b));color:#fff;font-size:1.35rem;font-weight:900;box-shadow:0 4px 0 rgba(15,23,42,.16),inset 0 2px 0 rgba(255,255,255,.4);text-shadow:0 1px 2px rgba(0,0,0,.18)}",
    "#gSheets .ws-card strong{font-size:1rem;line-height:1.3;color:#1e293b;overflow-wrap:anywhere}",
    "#gSheets .ws-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,.8fr);gap:8px}",
    "#gSheets .ws-actions .btn,#mdl .ws-modal-actions .btn{min-width:0;overflow-wrap:anywhere;white-space:normal;hyphens:auto}",
    "#gSheets .ws-actions [data-pdf]{direction:ltr}",
    "#gSheets .ws-actions{grid-template-columns:minmax(0,1.2fr) minmax(0,1.15fr) minmax(0,.7fr);gap:6px}",
    "#gSheets .ws-actions .btn{padding-left:3px;padding-right:3px;gap:3px}",
    "#gSheets .ws-actions .btn,#mdl .ws-modal-actions .btn{display:flex;align-items:center;justify-content:center;gap:4px;min-height:42px;padding:8px 6px;border-radius:15px;font-weight:800;font-size:.83rem;text-align:center;line-height:1.2;border:1.5px solid transparent;box-shadow:0 3px 0 rgba(15,23,42,.13);cursor:pointer}",
    "#gSheets [data-pv]{background:#f1f5f9;color:#334155}",
    "#gSheets [data-sv],#mdl #svCheck{background:linear-gradient(180deg,#14b8a6,#0f766e);color:#fff;box-shadow:0 3px 0 #115e59}",
    "#gSheets [data-pdf]{background:#fff;color:#0f766e;border-color:#99f6e4}",
    "#gSheets .ls-free-pill,#gSheets .ls-lock-badge{top:12px;right:12px}",
    "#gSheets .ls-card-locked [data-sv]{background:linear-gradient(180deg,#94a3b8,#64748b);box-shadow:0 3px 0 #475569}",

    "#mdl{padding:12px;background:rgba(15,23,42,.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}",
    "#mdl .modal-box{width:100%;max-width:560px;max-height:92vh;background:linear-gradient(180deg,#fff7ed 0%,#fdf2f8 45%,#eff6ff 100%);border:3px solid #fff;border-radius:30px;box-sizing:border-box;box-shadow:0 24px 60px rgba(15,23,42,.38);animation:wsPop .24s cubic-bezier(.34,1.35,.64,1)}",
    "@keyframes wsPop{0%{opacity:0;transform:scale(.94) translateY(12px)}100%{opacity:1;transform:none}}",
    "#mdl .modal-h{flex-wrap:nowrap;justify-content:space-between;gap:10px;padding:14px 16px;border:0;color:#fff;background:linear-gradient(135deg,var(--ws-a,#2563eb),var(--ws-b,#1d4ed8))}",
    "#mdlT{flex:1;min-width:0;font-size:1rem;line-height:1.3;overflow-wrap:anywhere;text-shadow:0 1px 0 rgba(0,0,0,.15)}",
    "#mdl .ws-modal-ico{width:44px;height:44px;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 3px 6px rgba(0,0,0,.22))}",
    "#mdlA{flex:0 0 auto}",
    "#mdl #mdlX{width:44px;height:44px;min-width:44px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 3px 0 rgba(0,0,0,.18);display:inline-flex;align-items:center;justify-content:center}",
    "#mdl #mdlX img{width:29px;height:29px;object-fit:contain}",
    "#mdlB{padding:12px 12px 16px;color:#1e293b}",
    "#mdlB>.hint{border-radius:18px!important;padding:10px 12px!important;margin-bottom:12px;line-height:1.4}",
    "#mdlB .sv-block{background:rgba(255,255,255,.94);border:1.5px solid #fff;border-radius:20px;padding:13px;margin:12px 0;box-shadow:0 3px 0 rgba(148,163,184,.2)}",
    "#mdlB .sv-block-title{font-size:.98rem;font-weight:900;color:var(--ws-b,#0f766e);margin-bottom:10px}",
    "#mdlB .sv-row{gap:8px;margin:10px 0;font-size:.98rem;line-height:1.6}",
    "#mdlB .sv-in{width:110px;min-height:40px;padding:8px 10px;border:2px solid #dbe3ee;border-radius:13px;background:#fff;box-sizing:border-box;outline:none;font-weight:700}",
    "#mdlB .sv-in-wide{width:100%;max-width:100%}",
    "#mdlB .sv-in:focus{border-color:#14b8a6;box-shadow:0 0 0 3px rgba(20,184,166,.18)}",
    "#mdlB .sv-in.sv-ok{background:#dcfce7;border-color:#16a34a}",
    "#mdlB .sv-in.sv-bad{background:#fee2e2;border-color:#dc2626}",
    "#mdlB .ws-modal-actions{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px!important;margin-top:14px}",
    "#mdl #svSave{background:#fff;color:#1d4ed8;border-color:#bfdbfe!important}",
    "#mdl #svClr{background:#fff;color:#475569;border-color:#e2e8f0!important}",
    "#mdlB #svScoreTop{background:#fff;border:2px solid #5eead4;border-radius:18px}",
    "#mdlB .sv-score:empty{display:none}",
    "#mdlB #svScoreBot{background:#fff;border-radius:18px}",
    "#mdlB>ol{list-style:none;counter-reset:ws;padding:0;margin:12px 0 0}",
    "#mdlB>ol>li{counter-increment:ws;position:relative;background:rgba(255,255,255,.94);border-radius:18px;padding:12px 12px 12px 50px;margin:10px 0!important;box-shadow:0 3px 0 rgba(148,163,184,.2)}",
    "#mdlB>ol>li::before{content:counter(ws);position:absolute;left:12px;top:13px;width:28px;height:28px;border-radius:10px;background:var(--ws-b,#2563eb);color:#fff;text-align:center;font-weight:900;line-height:28px}",
    "@media(min-width:768px){#gSheets{grid-template-columns:repeat(2,minmax(0,1fr))}#fSubj .chip,#fGrade .chip{font-size:.9rem}}",
    "@media(prefers-reduced-motion:reduce){#mdl .modal-box{animation:none}}"
  ].join("\n");

  function setColors(el, subj) {
    var c = colors[subj] || colors.Mathe;
    el.style.setProperty("--ws-a", c[0]);
    el.style.setProperty("--ws-b", c[1]);
    el.style.setProperty("--ws-soft", c[2]);
  }

  function decorateModal(subj) {
    var m = document.getElementById("mdl");
    if (!m) return;
    setColors(m, subj);
    var h = m.querySelector(".modal-h");
    var icon = h.querySelector(".ws-modal-ico");
    if (!icon) {
      icon = document.createElement("img");
      icon.className = "ws-modal-ico";
      icon.alt = "";
      h.insertBefore(icon, h.firstChild);
    }
    icon.src = "img/fluffy/test-subj-" + String(subj || "Mathe").toLowerCase() + ".webp";
    var close = document.getElementById("mdlX");
    if (close) {
      var closeLabels = {de:"Schließen",en:"Close",fr:"Fermer",ro:"Închide",tr:"Kapat",pl:"Zamknij",ru:"Закрыть",ar:"إغلاق",it:"Chiudi",es:"Cerrar",uk:"Закрити",fa:"بستن",sr:"Zatvori"};
    close.setAttribute("aria-label", closeLabels[window.LSUI ? window.LSUI.lang() : (localStorageSafe("ls_lang") || "de")] || "Close");
      close.innerHTML = '<img src="img/fluffy/ui-close.webp" alt="">';
    }
    var save = document.getElementById("svSave");
    if (save && save.parentElement) save.parentElement.classList.add("ws-modal-actions");
    var body = document.getElementById("mdlB");
    if (body) body.scrollTop = 0;
    if (window.LSIconLife && window.LSIconLife.scan) window.LSIconLife.scan();
  }
  function localStorageSafe(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }

  function cards() {
    document.querySelectorAll("#gSheets .ws-card").forEach(function (c) {
      var p = c.querySelector(".pill");
      if (p) setColors(c, p.dataset.subj);
    });
  }
  window.LSWorksheetsUI = { decorateModal: decorateModal, cards: cards };

  var s = document.createElement("style");
  s.id = "ls-worksheets-ui-css";
  s.textContent = css;
  document.head.appendChild(s);
  cards();

  // Replay the existing icon reaction after selecting a filter rerenders the buttons.
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#fSubj [data-fs], #fGrade [data-fg]");
    if (!b) return;
    var sel = b.hasAttribute("data-fs") ? '#fSubj [data-fs="' + b.dataset.fs + '"]' : '#fGrade [data-fg="' + b.dataset.fg + '"]';
    setTimeout(function () {
      var current = document.querySelector(sel);
      var img = current && current.querySelector("img");
      if (!img || !window.LSIconLife || !window.LSIconLife.react) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var wrapped = img.closest(".ls-life");
      if (!wrapped || !wrapped.className.match(/ls-rx-|ls-happy-/)) window.LSIconLife.react(current);
    }, 60);
  });
})();
