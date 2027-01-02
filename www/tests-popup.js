(function () {
  "use strict";
  // LernSchatz v14: Single-question Test Pop-up with plush controls and 13-language i18n.
  // Reuses index.html's existing TESTS data, locking, and evaluateTest() scoring logic.

  var I18N = {
    de: { start: "Starten", next: "Weiter", back: "Zurück", evaluate: "Auswerten", retry: "Nochmal", close: "Schließen", result: "Ergebnis", correct: "Richtig!", wrong: "Falsch", unanswered: "Nicht beantwortet", rightAnswer: "Richtig:", review: "Alle Antworten", great: "Super gemacht!", good: "Gut gemacht!", keepTrying: "Weiter üben, du schaffst das!", of: "von" },
    en: { start: "Start", next: "Next", back: "Back", evaluate: "Evaluate", retry: "Try again", close: "Close", result: "Result", correct: "Correct!", wrong: "Wrong", unanswered: "Not answered", rightAnswer: "Correct:", review: "All answers", great: "Awesome job!", good: "Well done!", keepTrying: "Keep practicing, you've got this!", of: "of" },
    fr: { start: "Démarrer", next: "Suivant", back: "Retour", evaluate: "Évaluer", retry: "Recommencer", close: "Fermer", result: "Résultat", correct: "Correct !", wrong: "Faux", unanswered: "Sans réponse", rightAnswer: "Réponse :", review: "Toutes les réponses", great: "Bravo !", good: "Bien joué !", keepTrying: "Continue de t'entraîner !", of: "sur" },
    ro: { start: "Începe", next: "Următoarea", back: "Înapoi", evaluate: "Evaluează", retry: "Din nou", close: "Închide", result: "Rezultat", correct: "Corect!", wrong: "Greșit", unanswered: "Fără răspuns", rightAnswer: "Corect:", review: "Toate răspunsurile", great: "Excelent!", good: "Bine făcut!", keepTrying: "Mai exersează, vei reuși!", of: "din" },
    tr: { start: "Başla", next: "İleri", back: "Geri", evaluate: "Değerlendir", retry: "Tekrar", close: "Kapat", result: "Sonuç", correct: "Doğru!", wrong: "Yanlış", unanswered: "Cevaplanmadı", rightAnswer: "Doğru:", review: "Tüm cevaplar", great: "Harika!", good: "Aferin!", keepTrying: "Pratik yapmaya devam et!", of: "/" },
    pl: { start: "Start", next: "Dalej", back: "Wstecz", evaluate: "Sprawdź", retry: "Jeszcze raz", close: "Zamknij", result: "Wynik", correct: "Dobrze!", wrong: "Źle", unanswered: "Brak odpowiedzi", rightAnswer: "Poprawna:", review: "Wszystkie odpowiedzi", great: "Świetna robota!", good: "Dobra robota!", keepTrying: "Ćwicz dalej, dasz radę!", of: "z" },
    ru: { start: "Начать", next: "Далее", back: "Назад", evaluate: "Проверить", retry: "Ещё раз", close: "Закрыть", result: "Результат", correct: "Верно!", wrong: "Неверно", unanswered: "Нет ответа", rightAnswer: "Верно:", review: "Все ответы", great: "Отлично!", good: "Хорошая работа!", keepTrying: "Продолжай тренироваться!", of: "из" },
    ar: { start: "ابدأ", next: "التالي", back: "السابق", evaluate: "تقييم", retry: "مرة أخرى", close: "إغلاق", result: "النتيجة", correct: "صحيح!", wrong: "خطأ", unanswered: "بدون إجابة", rightAnswer: "الصحيح:", review: "كل الإجابات", great: "عمل رائع!", good: "أحسنت!", keepTrying: "واصل التدريب!", of: "من" },
    it: { start: "Inizia", next: "Avanti", back: "Indietro", evaluate: "Valuta", retry: "Riprova", close: "Chiudi", result: "Risultato", correct: "Corretto!", wrong: "Sbagliato", unanswered: "Senza risposta", rightAnswer: "Corretto:", review: "Tutte le risposte", great: "Fantastico!", good: "Ben fatto!", keepTrying: "Continua ad esercitarti!", of: "di" },
    es: { start: "Empezar", next: "Siguiente", back: "Atrás", evaluate: "Evaluar", retry: "Otra vez", close: "Cerrar", result: "Resultado", correct: "¡Correcto!", wrong: "Incorrecto", unanswered: "Sin respuesta", rightAnswer: "Correcto:", review: "Todas las respuestas", great: "¡Excelente!", good: "¡Bien hecho!", keepTrying: "¡Sigue practicando!", of: "de" },
    uk: { start: "Почати", next: "Далі", back: "Назад", evaluate: "Перевірити", retry: "Ще раз", close: "Закрити", result: "Результат", correct: "Правильно!", wrong: "Неправильно", unanswered: "Без відповіді", rightAnswer: "Правильно:", review: "Усі відповіді", great: "Чудово!", good: "Гарна робота!", keepTrying: "Продовжуй тренуватися!", of: "з" },
    fa: { start: "شروع", next: "بعدی", back: "قبلی", evaluate: "ارزیابی", retry: "دوباره", close: "بستن", result: "نتیجه", correct: "درست!", wrong: "نادرست", unanswered: "بدون پاسخ", rightAnswer: "درست:", review: "همه پاسخ‌ها", great: "آفرین!", good: "عالی بود!", keepTrying: "به تمرین ادامه بده!", of: "از" },
    sr: { start: "Počni", next: "Dalje", back: "Nazad", evaluate: "Oceni", retry: "Ponovo", close: "Zatvori", result: "Rezultat", correct: "Tačno!", wrong: "Netačno", unanswered: "Bez odgovora", rightAnswer: "Tačno:", review: "Svi odgovori", great: "Odlično!", good: "Dobro urađeno!", keepTrying: "Nastavi da vežbaš!", of: "od" }
  };

  function lang() {
    try { return window.LSUI ? window.LSUI.lang() : (localStorage.getItem("ls_lang") || "de"); } catch (_) { return "de"; }
  }
  function t(k) {
    var l = lang();
    return (I18N[l] && I18N[l][k]) || I18N.de[k] || k;
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var SUBJ_GRAD = {
    Mathe: "linear-gradient(135deg,#f97316,#ea580c)",
    Deutsch: "linear-gradient(135deg,#2563eb,#1d4ed8)",
    Englisch: "linear-gradient(135deg,#9333ea,#7e22ce)",
    HSU: "linear-gradient(135deg,#16a34a,#15803d)"
  };

  var css = [
    /* Tests menu plush chips */
    "#fTestSubj,#fTestGrade{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}",
    "#fTestSubj .chip,#fTestGrade .chip{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:16px;font-weight:700;background:#fff;border:2px solid #e2e8f0;color:#1e293b;box-shadow:0 3px 0 #cbd5e1;transition:transform .16s ease,box-shadow .16s ease}",
    "#fTestSubj .chip.active,#fTestGrade .chip.active{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff;border-color:#0f766e;box-shadow:0 3px 0 #115e59}",
    "#fTestSubj .chip img,#fTestGrade .chip img,#fTestSubj .chip .ls-life,#fTestGrade .chip .ls-life{width:28px !important;height:28px !important;object-fit:contain;flex:0 0 auto}",
    "#gTests .btn-p{display:inline-flex;align-items:center;justify-content:center;gap:8px}",
    "#gTests .btn-p img.ls-btn-ico,#gTests .btn-p .ls-life{width:22px !important;height:22px !important;object-fit:contain;flex:0 0 auto}",
    /* Test Pop-up Modal */
    "#lsTestModal{position:fixed;inset:0;z-index:10020;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(15,23,42,.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}",
    "#lsTestModal.open{display:flex}",
    ".lst-card{width:100%;max-width:520px;max-height:92vh;background:linear-gradient(180deg,#fff7ed 0%,#fdf2f8 45%,#eff6ff 100%);border:3px solid #fff;border-radius:30px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(15,23,42,.38);animation:lstPop .24s cubic-bezier(.34,1.35,.64,1)}",
    "@keyframes lstPop{0%{opacity:0;transform:scale(.92) translateY(14px)}100%{opacity:1;transform:scale(1) translateY(0)}}",
    ".lst-h{display:flex;align-items:center;gap:10px;padding:14px 16px;color:#fff;background:linear-gradient(135deg,#2563eb,#1d4ed8)}",
    ".lst-h-ico{width:44px;height:44px;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 3px 6px rgba(0,0,0,.22))}",
    ".lst-h-tt{flex:1;min-width:0}",
    ".lst-h-tt strong{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:1.02rem;line-height:1.25;white-space:normal;overflow-wrap:anywhere;text-shadow:0 1px 0 rgba(0,0,0,.15)}",
    ".lst-prog-pill{display:none !important}",
    ".lst-h-sub{display:flex;align-items:center;gap:8px;margin-top:3px;font-size:.82rem;opacity:.95;font-weight:700}",
    ".lst-prog-pill{background:rgba(255,255,255,.24);padding:2px 9px;border-radius:999px;font-weight:800;letter-spacing:.02em}",
    ".lst-close{flex:0 0 auto;width:44px;height:44px;border:none;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 3px 0 rgba(0,0,0,.18);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
    ".lst-close img{width:28px;height:28px;object-fit:contain}",
    ".lst-bar{height:7px;background:#e2e8f0;width:100%;flex:0 0 auto}",
    ".lst-bar-fill{height:100%;width:0%;background:linear-gradient(90deg,#14b8a6,#22c55e,#eab308);transition:width .28s ease;border-radius:0 6px 6px 0}",
    ".lst-b{padding:18px 18px 14px;overflow-y:auto;flex:1;-webkit-overflow-scrolling:touch}",
    ".lst-qnum{display:inline-block;padding:3px 11px;border-radius:999px;background:#fff;box-shadow:0 2px 0 #fbcfe8;font-size:.8rem;font-weight:800;color:#be185d;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px}",
    ".lst-qtxt{font-size:1.18rem;font-weight:800;color:#0f172a;line-height:1.38;margin-bottom:14px}",
    ".lst-opts{display:flex;flex-direction:column;gap:10px}",
    ".lst-opt{width:100%;text-align:left;padding:14px 18px;border-radius:20px;border:3px solid #fbcfe8;background:#fff;color:#0f172a;font-size:1.06rem;font-weight:800;cursor:pointer;transition:transform .14s ease,border-color .14s ease,background .14s ease;box-shadow:0 5px 0 #f9a8d4,0 8px 14px rgba(190,24,93,.08)}",
    ".lst-opt:nth-child(4n+2){border-color:#bfdbfe;box-shadow:0 5px 0 #93c5fd,0 8px 14px rgba(37,99,235,.08)}",
    ".lst-opt:nth-child(4n+3){border-color:#fde68a;box-shadow:0 5px 0 #fcd34d,0 8px 14px rgba(217,119,6,.08)}",
    ".lst-opt:nth-child(4n+4){border-color:#bbf7d0;box-shadow:0 5px 0 #86efac,0 8px 14px rgba(22,163,74,.08)}",
    ".lst-opt:active{transform:translateY(3px);box-shadow:0 2px 0 #f9a8d4}",
    ".lst-opt.sel,.lst-opt.sel:nth-child(n){border-color:#14b8a6;background:linear-gradient(135deg,#ccfbf1,#99f6e4);color:#115e59;box-shadow:0 5px 0 #0f766e}",
    ".lst-f{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:8px 22px 12px;border-top:2px dashed #fbcfe8;background:rgba(255,255,255,.55);flex:0 0 auto}",
    ".lst-f.lst-f-res{align-items:center;padding:12px 16px 16px}",
    ".lst-navbtn{display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;padding:2px 6px;border-radius:18px;border:none;background:transparent;box-shadow:none;font-family:inherit;font-size:.8rem;font-weight:900;color:#334155;cursor:pointer;min-width:84px;transition:transform .14s ease,opacity .14s ease}",
    ".lst-f-res .lst-navbtn{flex-direction:row;gap:8px;padding:10px 18px;min-height:50px;font-size:.98rem;border-radius:18px;box-shadow:0 4px 0 rgba(0,0,0,.15)}",
    ".lst-navbtn:active{transform:translateY(2px) scale(.96)}",
    ".lst-navbtn img,.lst-navbtn .ls-life{width:64px !important;height:64px !important;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 4px 6px rgba(15,23,42,.22))}",
    ".lst-navbtn .ls-life img{width:100% !important;height:100% !important}",
    ".lst-navbtn span{line-height:1.15;text-align:center}",
    ".lst-f-res .lst-navbtn img,.lst-f-res .lst-navbtn .ls-life{width:28px !important;height:28px !important}",
    ".lst-navbtn.lst-back{color:#0369a1}",
    ".lst-f-res .lst-navbtn.lst-back{background:#e0f2fe;box-shadow:0 4px 0 #7dd3fc}",
    ".lst-navbtn.lst-back:disabled{opacity:.35;cursor:default;box-shadow:none}",
    ".lst-navbtn.lst-next{color:#0f766e;margin-left:auto}",
    ".lst-f-res .lst-navbtn.lst-next{background:linear-gradient(135deg,#14b8a6,#0f766e);color:#fff;box-shadow:0 4px 0 #115e59}",
    ".lst-navbtn.lst-eval{color:#15803d;margin-left:auto}",
    /* Result view */
    ".lst-res{text-align:center;padding:4px 0 8px}",
    ".lst-res-medal{width:92px;height:92px;object-fit:contain;margin:0 auto 6px;display:block}",
    ".lst-res-stars{display:flex;justify-content:center;gap:6px;margin:4px 0 8px}",
    ".lst-res-stars img{width:34px;height:34px;object-fit:contain}",
    ".lst-res-stars img.dim{opacity:.25;filter:grayscale(1)}",
    ".lst-res-score{font-size:1.55rem;font-weight:900;color:#0f172a;margin:2px 0}",
    ".lst-res-msg{font-size:1rem;font-weight:700;color:#0f766e;margin-bottom:12px}",
    ".lst-rev-h{text-align:left;font-size:.86rem;font-weight:800;color:#475569;margin:10px 0 6px;text-transform:uppercase;letter-spacing:.04em}",
    ".lst-rev-list{display:flex;flex-direction:column;gap:7px;text-align:left}",
    ".lst-rev-item{padding:9px 12px;border-radius:12px;font-size:.88rem;line-height:1.35;border:1.5px solid #e2e8f0;background:#f8fafc}",
    ".lst-rev-item.ok{border-color:#86efac;background:#f0fdf4}",
    ".lst-rev-item.bad{border-color:#fca5a5;background:#fef2f2}",
    ".lst-rev-q{font-weight:700;color:#0f172a}",
    ".lst-rev-a{margin-top:2px;font-weight:700}",
    ".lst-rev-item.ok .lst-rev-a{color:#15803d}",
    ".lst-rev-item.bad .lst-rev-a{color:#b91c1c}",
    ".lst-q-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:10px}",
    ".lst-q-head .lst-qtxt{margin:0;flex:1}",
    ".lst-listen-btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:8px 12px;border:none;border-radius:14px;font-weight:800;font-size:.82rem;color:#fff;background:linear-gradient(135deg,#0284c7,#0ea5e9);box-shadow:0 3px 0 #0369a1;cursor:pointer}",
    ".lst-listen-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #0369a1}",
    ".lst-opt-row{display:flex;align-items:stretch;gap:8px}",
    ".lst-opt-row .lst-opt{flex:1}",
    ".lst-opt-spk{flex:0 0 auto;width:44px;border:2px solid #bae6fd;border-radius:14px;background:#f0f9ff;font-size:1.05rem;cursor:pointer;display:flex;align-items:center;justify-content:center}",
    ".lst-q-tag{display:inline-block;margin:0 0 8px;padding:3px 10px;border-radius:999px;font-size:.74rem;font-weight:800;color:#4338ca;background:#e0e7ff;border:1px solid #c7d2fe}",
    ".lst-demo-lock{margin:14px auto 4px;max-width:340px;padding:14px 14px 12px;border-radius:18px;border:1.5px solid #e9d8fd;background:linear-gradient(180deg,#fdfaff,#f6efff);text-align:center}",
    ".lst-demo-lock-ico{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:12px;background:#fff;border:1.5px solid #e9d8fd;color:#7c5bb5;margin-bottom:6px}",
    ".lst-demo-lock p{margin:0 0 10px;font-size:.86rem;line-height:1.4;font-weight:700;color:#5b3a86}",
    ".lst-demo-lock button{min-height:40px;padding:8px 16px;border:none;border-radius:14px;font:inherit;font-size:.88rem;font-weight:900;color:#fff;background:linear-gradient(180deg,#a78bfa,#7c5bb5);box-shadow:0 3px 0 #5b3a86;cursor:pointer}",
    ".lst-rev-exp{margin-top:5px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:.82rem;line-height:1.38;color:#334155}",
    ".lst-card-badge{display:inline-block;margin:3px 0 4px;padding:2px 8px;border-radius:999px;font-size:.7rem;font-weight:800;color:#0f766e;background:#ccfbf1;border:1px solid #99f6e4}",
    "@media(prefers-reduced-motion:reduce){.lst-card{animation:none !important}}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById("ls-test-popup-css")) return;
    var s = document.createElement("style");
    s.id = "ls-test-popup-css";
    s.textContent = css;
    document.head.appendChild(s);
  }

  var state = null;
  var lastNavAt = 0;
  // ~300 ms debounce so a double tap on next/back cannot skip a question
  function navTooSoon() { var now = Date.now(); if (now - lastNavAt < 300) return true; lastNavAt = now; return false; }

  function ensureModal() {
    injectCss();
    var m = document.getElementById("lsTestModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "lsTestModal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="lst-card">' +
        '<div class="lst-h" id="lstHead">' +
          '<img class="lst-h-ico ls-ui-ico" id="lstSubjIco" src="img/fluffy/test-subj-mathe.webp" alt="">' +
          '<div class="lst-h-tt"><strong id="lstTitle"></strong></div>' +
          '<button type="button" class="lst-close" id="lstCloseBtn" aria-label="Close"><img class="ls-ui-ico" src="img/fluffy/ui-close.webp" alt=""></button>' +
        '</div>' +
        '<div class="lst-bar"><div class="lst-bar-fill" id="lstBarFill"></div></div>' +
        '<div class="lst-b" id="lstBody"></div>' +
        '<div class="lst-f" id="lstFoot"></div>' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) close(); });
    m.querySelector("#lstCloseBtn").addEventListener("click", function () { close(); });
    return m;
  }

  function renderStep() {
    if (!state) return;
    var test = state.test;
    var total = test.questions.length;
    var idx = state.idx;
    var q = test.questions[idx];
    var prog = document.getElementById("lstProg");
    var bar = document.getElementById("lstBarFill");
    var body = document.getElementById("lstBody");
    var foot = document.getElementById("lstFoot");
    if (prog) prog.textContent = (idx + 1) + "/" + total;
    if (bar) bar.style.width = Math.round(((idx + 1) / total) * 100) + "%";

    function stopTts() { try { if (window.LernSchatzTTS && window.LernSchatzTTS.stop) window.LernSchatzTTS.stop(); } catch (_) {} }
    function cleanForSpeech(txt, subj) {
      var s = String(txt || "").replace(/<[^>]*>/g, " ").replace(/[0-9#*]️?⃣/g, " ");
      try { s = s.replace(/[\p{Extended_Pictographic}︎️‍]/gu, " "); } catch (_) {}
      if (subj === "Mathe") {
        s = s.replace(/≤/g, " kleiner oder gleich ").replace(/≥/g, " größer oder gleich ").replace(/\+/g, " plus ").replace(/[−–]/g, " minus ").replace(/[×·]/g, " mal ").replace(/÷/g, " geteilt durch ").replace(/(\d)\s*:\s*(\d)/g, "$1 geteilt durch $2").replace(/_{2,}|[▢□]/g, " wie viel ").replace(/=\s*\?/g, " ist gleich?").replace(/=/g, " ist gleich ");
      } else {
        s = s.replace(/_{2,}|[▢□]/g, subj === "Englisch" ? " blank " : " Lücke ");
      }
      return s.replace(/\s+/g, " ").trim();
    }
    function speakNow(txt, lang, btn) {
      // no pre-stop here: LernSchatzTTS.speak stops previous speech itself, and a second tap
      // on the same speaking Anhören button toggles it to Stop.
      if (window.LernSchatzTTS && typeof window.LernSchatzTTS.speak === "function") {
        window.LernSchatzTTS.speak(txt, lang, 0.9, btn || null);
      }
    }
    var isEn = state.subj === "Englisch";
    var isDeToEnQ = isEn && /auf Englisch|ins Englische/i.test(q.q || "");
    var isEnToDeQ = isEn && /auf Deutsch|Was bedeutet|Welche Zahl/i.test(q.q || "");
    var quotedEn = (q.q || "").match(/„([^“]+)“/);
    var qLang = q.audioLang || (isEn ? (isDeToEnQ ? "de-DE" : "en-GB") : "de-DE");
    var qSpeak = q.audioText || (isEn ? (isDeToEnQ ? cleanForSpeech(q.q, "Deutsch") : ((quotedEn && quotedEn[1]) || cleanForSpeech(q.q, state.subj))) : cleanForSpeech(q.q, state.subj));
    var qTag = q.strategy || q.tier || q.badge || "";
    var chosen = state.pick[idx];
    body.innerHTML =
      '<div class="lst-qnum">' + (idx + 1) + ' ' + esc(t("of")) + ' ' + total + '</div>' +
      (qTag ? '<div class="lst-q-tag">' + esc(qTag) + '</div>' : '') +
      '<div class="lst-q-head">' +
        '<div class="lst-qtxt">' + (idx + 1) + '. ' + esc(q.q) + '</div>' +
        '<button type="button" class="lst-listen-btn" id="lstListenBtn" aria-label="Anhören">🔊 Anhören</button>' +
      '</div>' +
      '<div class="lst-opts">' +
        q.opts.map(function (o, oi) {
          var btnHtml = '<button type="button" class="lst-opt' + (chosen === oi ? ' sel' : '') + '" data-oi="' + oi + '">' + esc(o) + '</button>';
          if (isEn) {
            return '<div class="lst-opt-row">' + btnHtml + '<button type="button" class="lst-opt-spk" data-spk-opt="' + oi + '" aria-label="Anhören">🔊</button></div>';
          }
          return btnHtml;
        }).join("") +
      '</div>';
    var lBtn = document.getElementById("lstListenBtn");
    if (lBtn) lBtn.addEventListener("click", function () { speakNow(qSpeak, qLang, lBtn); });
    body.querySelectorAll("[data-spk-opt]").forEach(function (sb) {
      sb.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var oi = Number(sb.dataset.spkOpt);
        var optTxt = String(q.opts[oi] || ""); var optLang = (isEnToDeQ || /\bUhr\b|[äöüßÄÖÜ]/.test(optTxt)) ? "de-DE" : "en-GB"; speakNow(optTxt, optLang, sb);
      });
    });

    body.querySelectorAll(".lst-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var oi = Number(btn.dataset.oi);
        state.pick[idx] = oi;
        body.querySelectorAll(".lst-opt").forEach(function (x) { x.classList.remove("sel"); });
        btn.classList.add("sel");
        try { if (window.LSHaptics) window.LSHaptics.tap(); } catch (_) {}
      });
    });

    var isLast = idx >= total - 1;
    foot.classList.remove("lst-f-res");
    foot.innerHTML =
      '<button type="button" class="lst-navbtn lst-back" id="lstBackBtn"' + (idx === 0 ? ' disabled' : '') + '>' +
        '<img class="ls-ui-ico" src="img/fluffy/ui-back.webp" alt=""><span>' + esc(t("back")) + '</span>' +
      '</button>' +
      (isLast
        ? '<button type="button" class="lst-navbtn lst-eval" id="lstEvalBtn">' +
            '<img class="ls-ui-ico" src="img/fluffy/ui-check.webp" alt=""><span>' + esc(t("evaluate")) + '</span>' +
          '</button>'
        : '<button type="button" class="lst-navbtn lst-next" id="lstNextBtn">' +
            '<img class="ls-ui-ico" src="img/fluffy/ui-next.webp" alt=""><span>' + esc(t("next")) + '</span>' +
          '</button>');

    var backBtn = document.getElementById("lstBackBtn");
    if (backBtn) backBtn.addEventListener("click", function () {
      if (navTooSoon()) return;
      stopTts();
      if (state && state.idx > 0) { state.idx--; renderStep(); }
    });
    var nextBtn = document.getElementById("lstNextBtn");
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (navTooSoon()) return;
      stopTts();
      if (state && state.idx < total - 1) { state.idx++; renderStep(); }
    });
    var evalBtn = document.getElementById("lstEvalBtn");
    if (evalBtn) evalBtn.addEventListener("click", function () {
      if (navTooSoon()) return;
      stopTts();
      renderResult();
    });
    body.scrollTop = 0;
    try { if (window.LSIconLife && window.LSIconLife.scan) window.LSIconLife.scan(); } catch (_) {}
  }

  // Free demo users see only the final score; the detailed Eltern-Bericht is part of LernSchatz Plus.
  function demoReportLocked() {
    if (!state) return false;
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui && typeof ui.hasGradeAccess === "function" && ui.hasGradeAccess(Number(state.grade))) return false;
      if (ui && typeof ui.reviewAccessUntil === "function" && ui.reviewAccessUntil() > Date.now()) return false;
    } catch (_) {}
    return true;
  }
  function demoLockCardHtml() {
    var lock = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';
    return '<div class="lst-demo-lock" id="lstDemoLock"><span class="lst-demo-lock-ico">' + lock + '</span><p>Ausf\u00fchrlicher Eltern-Bericht &amp; alle L\u00f6sungen mit LernSchatz Plus</p><button type="button" id="lstDemoLockBtn">F\u00fcr Eltern freischalten</button></div>';
  }

  function renderResult() {
    if (!state) return;
    // Same small 15 XP bonus as finishing a test elsewhere (levels-profile.js), once per attempt, only if something was answered
    if (!state.xpAwarded && Object.keys(state.pick).length > 0) {
      state.xpAwarded = true;
      try { if (window.LSProfile && typeof window.LSProfile.addBonusXP === "function") window.LSProfile.addBonusXP(15); } catch (_) {}
    }
    var test = state.test;
    var res = state.helpers.evaluateTest(test, state.pick);
    var stars = res.pct >= 85 ? 3 : (res.pct >= 55 ? 2 : (res.ok > 0 ? 1 : 0));
    var msg = res.pct >= 80 ? t("great") : (res.pct >= 50 ? t("good") : t("keepTrying"));

    var prog = document.getElementById("lstProg");
    var bar = document.getElementById("lstBarFill");
    var body = document.getElementById("lstBody");
    var foot = document.getElementById("lstFoot");
    if (prog) prog.textContent = res.ok + "/" + res.total;
    if (bar) bar.style.width = "100%";

    var starHtml = "";
    for (var s = 1; s <= 3; s++) {
      starHtml += '<img class="ls-ui-ico' + (s > stars ? ' dim' : '') + '" src="img/fluffy/ui-star.webp" alt="">';
    }

    body.innerHTML =
      '<div class="lst-res">' +
        '<img class="lst-res-medal ls-ui-ico" src="img/fluffy/ui-trophy-test.webp" alt="">' +
        '<div class="lst-res-stars">' + starHtml + '</div>' +
        '<div class="lst-res-score">' + esc(t("result")) + ': ' + res.ok + ' / ' + res.total + ' (' + res.pct + ' %)</div>' +
        '<div class="lst-res-msg">' + esc(msg) + '</div>' +
        (demoReportLocked() ? demoLockCardHtml() : ('<div class="lst-rev-h">' + esc(t("review")) + '</div>' +
        '<div class="lst-rev-list">' +
          res.items.map(function (it, i) {
            var expTxt = it.explain || (window.LSPracticeExplain ? window.LSPracticeExplain({ q: it.q, correctText: it.correctText }, state.subj, state.grade, test.title) : "");
            return '<div class="lst-rev-item ' + (it.isCorrect ? 'ok' : 'bad') + '">' +
              '<div class="lst-rev-q">' + (i + 1) + '. ' + esc(it.q) + '</div>' +
              '<div class="lst-rev-a">' +
                (it.isCorrect
                  ? '✓ ' + esc(t("correct")) + ' — ' + esc(t("rightAnswer")) + ' ' + esc(it.correctText)
                  : '✗ ' + esc(it.chosen === undefined ? t("unanswered") : t("wrong")) + ' — ' + esc(t("rightAnswer")) + ' ' + esc(it.correctText)) +
              '</div>' +
              (expTxt ? '<div class="lst-rev-exp">💡 ' + esc(expTxt) + '</div>' : '') +
            '</div>';
          }).join("") +
        '</div>')) +
      '</div>';

    foot.classList.add("lst-f-res");
    foot.innerHTML =
      '<button type="button" class="lst-navbtn lst-back" id="lstRetryBtn">' +
        '<img class="ls-ui-ico" src="img/fluffy/ui-retry.webp" alt=""><span>' + esc(t("retry")) + '</span>' +
      '</button>' +
      '<button type="button" class="lst-navbtn lst-next" id="lstDoneBtn">' +
        '<span>' + esc(t("close")) + '</span>' +
      '</button>';

    document.getElementById("lstRetryBtn").addEventListener("click", function () {
      if (!state) return;
      state.idx = 0;
      state.pick = {};
      state.xpAwarded = false;
      renderStep();
    });
    var demoLockBtn = document.getElementById("lstDemoLockBtn");
    if (demoLockBtn) demoLockBtn.addEventListener("click", function () {
      if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") window.LS_OPEN_DEMO_LIMIT_MODAL("tests", state ? state.grade : undefined);
      else if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(state ? state.grade : undefined);
    });
    document.getElementById("lstDoneBtn").addEventListener("click", function () { close(); });
    body.scrollTop = 0;
    try { if (window.LSHaptics) window.LSHaptics.win(); } catch (_) {}
    try { if (window.LSIconLife && window.LSIconLife.scan) window.LSIconLife.scan(); } catch (_) {}
  }

  function open(test, subj, grade, helpers) {
    var m = ensureModal();
    var l = lang();
    m.dir = (l === "ar" || l === "fa") ? "rtl" : "ltr";
    var head = document.getElementById("lstHead");
    if (head) head.style.background = SUBJ_GRAD[subj] || SUBJ_GRAD.Deutsch;
    var ico = document.getElementById("lstSubjIco");
    if (ico) ico.src = "img/fluffy/test-subj-" + String(subj || "deutsch").toLowerCase() + ".webp";
    var tt = document.getElementById("lstTitle");
    if (tt) tt.textContent = test.title || "";
    var cb = document.getElementById("lstCloseBtn");
    if (cb) cb.setAttribute("aria-label", t("close"));

    state = { test: test, subj: subj, grade: grade, idx: 0, pick: {}, helpers: helpers };
    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
    renderStep();
    try { window.dispatchEvent(new CustomEvent("lernschatz:modalchange")); } catch (_) {}
  }

  function close() {
    try { if (window.LernSchatzTTS && window.LernSchatzTTS.stop) window.LernSchatzTTS.stop(); } catch (_) {}
    var m = document.getElementById("lsTestModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    state = null;
    if (typeof window.LS_UNLOCK_SCROLL === "function") window.LS_UNLOCK_SCROLL();
    else {
      document.documentElement.classList.remove("sp-lock");
      document.body.classList.remove("sp-lock");
    }
    try { window.dispatchEvent(new CustomEvent("lernschatz:modalchange")); } catch (_) {}
    return true;
  }

  function isOpen() {
    var m = document.getElementById("lsTestModal");
    return !!(m && m.classList.contains("open"));
  }

  function startLabel() { return t("start"); }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) close();
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectCss); else injectCss();
  window.LSTestPopup = { open: open, close: close, isOpen: isOpen, t: t, startLabel: startLabel };
  // Tests are initially rendered before this script loads.
  if (typeof window.LS_RENDER_TESTS === "function") window.LS_RENDER_TESTS();
})();
