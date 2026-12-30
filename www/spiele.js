(function () {
  "use strict";
  // Spiele v8: 3D look + i18n texts (keys added only; game logic stays in index.html)
  const T = {
    de: { title: "Spiele", intro: "Wähle eine Klasse und tippe auf ▶ Spielen.", play: "Spielen", games: "Spiele", again: "Nochmal", close: "Schließen", gameClose: "Schließen", correctToast: "Richtig!" },
    en: { title: "Games", intro: "Choose a grade and tap ▶ Play.", play: "Play", games: "games", again: "Play again", close: "Close", gameClose: "Close", correctToast: "Correct!" },
    fr: { title: "Jeux", intro: "Choisis une classe et touche ▶ Jouer.", play: "Jouer", games: "jeux", again: "Rejouer", close: "Fermer", gameClose: "Fermer", correctToast: "Correct !" },
    ro: { title: "Jocuri", intro: "Alege clasa și apasă ▶ Joacă.", play: "Joacă", games: "jocuri", again: "Încă o dată", close: "Închide", gameClose: "Închide", correctToast: "Corect!" },
    tr: { title: "Oyunlar", intro: "Bir sınıf seç ve ▶ Oyna'ya dokun.", play: "Oyna", games: "oyun", again: "Tekrar", close: "Kapat", gameClose: "Kapat", correctToast: "Doğru!" },
    pl: { title: "Gry", intro: "Wybierz klasę i dotknij ▶ Graj.", play: "Graj", games: "gier", again: "Jeszcze raz", close: "Zamknij", gameClose: "Zamknij", correctToast: "Poprawnie!" },
    ru: { title: "Игры", intro: "Выбери класс и нажми ▶ Играть.", play: "Играть", games: "игр", again: "Ещё раз", close: "Закрыть", gameClose: "Закрыть", correctToast: "Правильно!" },
    ar: { title: "الألعاب", intro: "اختر الصف واضغط ▶ العب.", play: "العب", games: "ألعاب", again: "مرة أخرى", close: "إغلاق", gameClose: "إغلاق", correctToast: "صحيح!" },
    it: { title: "Giochi", intro: "Scegli una classe e tocca ▶ Gioca.", play: "Gioca", games: "giochi", again: "Ancora", close: "Chiudi", gameClose: "Chiudi", correctToast: "Corretto!" },
    es: { title: "Juegos", intro: "Elige un curso y toca ▶ Jugar.", play: "Jugar", games: "juegos", again: "Otra vez", close: "Cerrar", gameClose: "Cerrar", correctToast: "¡Correcto!" },
    uk: { title: "Ігри", intro: "Обери клас і натисни ▶ Грати.", play: "Грати", games: "ігор", again: "Ще раз", close: "Закрити", gameClose: "Закрити", correctToast: "Правильно!" },
    fa: { title: "بازی‌ها", intro: "کلاس را انتخاب کن و ▶ بازی را بزن.", play: "بازی", games: "بازی", again: "دوباره", close: "بستن", gameClose: "بستن", correctToast: "درست است!" },
    sr: { title: "Igre", intro: "Izaberi razred i dodirni ▶ Igraj.", play: "Igraj", games: "igara", again: "Ponovo", close: "Zatvori", gameClose: "Zatvori", correctToast: "Tačno!" }
  };
  function lang() { try { const l = localStorage.getItem("ls_lang") || navigator.language.slice(0, 2); return T[l] ? l : "de"; } catch (_) { return "de"; } }
  window.LSSpieleText = function () { return T[lang()] || T.de; };
  window.addEventListener("lernschatz:langchange", function () {
    ["spModalX", "lvModalX"].forEach(function (id) {
      const b = document.getElementById(id);
      if (b) b.setAttribute("aria-label", window.LSSpieleText().gameClose);
    });
  });

  const css = [
    "html.sp-lock,body.sp-lock{overflow:hidden!important}",
    "#p-games{padding-bottom:8px}",
    "#p-games #gameBox{display:none!important}",
    /* hero */
    ".sp-hero{display:flex;align-items:center;gap:12px;margin:2px 0 12px;padding:12px 14px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#14b8a6,#0284c7);box-shadow:0 6px 0 #0f5f78,0 10px 22px rgba(2,132,199,.28)}",
    ".sp-hero img{width:52px;height:52px;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}",
    ".sp-hero strong{display:block;font-size:1.25rem;line-height:1.2}",
    ".sp-hero span{display:block;font-size:.88rem;opacity:.95;margin-top:2px}",
    /* grade chips */
    ".sp-grades{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 14px}",
    ".sp-gchip{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:70px;padding:8px 4px;border:none;border-radius:18px;cursor:pointer;font-family:inherit;font-weight:800;font-size:.8rem;color:#0f766e;background:linear-gradient(180deg,#ffffff,#e6fffa);box-shadow:0 5px 0 #99f6e4,0 8px 14px rgba(15,118,110,.16),inset 0 1px 0 #fff;transition:transform .08s ease,box-shadow .08s ease;position:relative;-webkit-tap-highlight-color:transparent}",
    ".sp-gchip .sp-gnum{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;font-size:1.05rem;color:#fff;background:linear-gradient(180deg,#2dd4bf,#0f766e);box-shadow:0 3px 0 #0b5a54,inset 0 2px 2px rgba(255,255,255,.45)}",
    ".sp-gchip.active{color:#fff;background:linear-gradient(180deg,#38bdf8,#0284c7);box-shadow:0 5px 0 #075985,0 8px 16px rgba(2,132,199,.32),inset 0 1px 0 rgba(255,255,255,.4)}",
    ".sp-gchip.active .sp-gnum{color:#0369a1;background:linear-gradient(180deg,#fff,#e0f2fe);box-shadow:0 3px 0 #bae6fd,inset 0 2px 2px rgba(255,255,255,.8)}",
    ".sp-gchip:active{transform:translateY(4px);box-shadow:0 1px 0 #99f6e4,0 2px 6px rgba(15,118,110,.16)}",
    ".sp-gchip.active:active{box-shadow:0 1px 0 #075985,0 2px 6px rgba(2,132,199,.3)}",
    ".sp-glock{position:absolute;top:4px;right:6px;font-size:.8rem}",
    /* subject sections */
    ".sp-sec{margin:0 0 16px}",
    ".sp-sec-h{display:flex;align-items:center;gap:10px;padding:8px 14px 8px 10px;border-radius:18px;color:#fff;margin-bottom:10px;box-shadow:0 5px 0 rgba(15,23,42,.18),0 8px 16px rgba(15,23,42,.12),inset 0 1px 0 rgba(255,255,255,.35)}",
    ".sp-sec-h img{width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}",
    ".sp-sec-h strong{font-size:1.12rem;letter-spacing:.2px;text-shadow:0 1px 0 rgba(0,0,0,.18)}",
    ".sp-count{margin-left:auto;font-size:.78rem;font-weight:800;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.25)}",
    ".sp-seclock{font-size:1rem}",
    ".sp-deutsch .sp-sec-h{background:linear-gradient(135deg,#60a5fa,#2563eb)}",
    ".sp-mathe .sp-sec-h{background:linear-gradient(135deg,#fb923c,#ea580c)}",
    ".sp-hsu .sp-sec-h{background:linear-gradient(135deg,#4ade80,#16a34a)}",
    ".sp-englisch .sp-sec-h{background:linear-gradient(135deg,#c084fc,#7c3aed)}",
    /* game grid + cards */
    ".sp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}",
    "@media (min-width:640px){.sp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media (min-width:960px){.sp-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}",
    ".sp-card{position:relative;align-items:center;text-align:center;gap:6px;padding:14px 10px 12px;border-radius:22px;border:2px solid transparent;transition:transform .08s ease,box-shadow .08s ease}",
    ".sp-card .sp-pill{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
    ".sp-deutsch .sp-card{background:linear-gradient(180deg,#ffffff,#eff6ff);border-color:#bfdbfe;box-shadow:0 6px 0 #bfdbfe,0 10px 18px rgba(37,99,235,.14)}",
    ".sp-mathe .sp-card{background:linear-gradient(180deg,#ffffff,#fff7ed);border-color:#fed7aa;box-shadow:0 6px 0 #fed7aa,0 10px 18px rgba(234,88,12,.14)}",
    ".sp-hsu .sp-card{background:linear-gradient(180deg,#ffffff,#f0fdf4);border-color:#bbf7d0;box-shadow:0 6px 0 #bbf7d0,0 10px 18px rgba(22,163,74,.14)}",
    ".sp-englisch .sp-card{background:linear-gradient(180deg,#ffffff,#faf5ff);border-color:#e9d5ff;box-shadow:0 6px 0 #e9d5ff,0 10px 18px rgba(124,58,237,.14)}",
    ".sp-card:active{transform:translateY(4px)}",
    ".sp-deutsch .sp-card:active{box-shadow:0 2px 0 #bfdbfe,0 4px 8px rgba(37,99,235,.12)}",
    ".sp-mathe .sp-card:active{box-shadow:0 2px 0 #fed7aa,0 4px 8px rgba(234,88,12,.12)}",
    ".sp-hsu .sp-card:active{box-shadow:0 2px 0 #bbf7d0,0 4px 8px rgba(22,163,74,.12)}",
    ".sp-englisch .sp-card:active{box-shadow:0 2px 0 #e9d5ff,0 4px 8px rgba(124,58,237,.12)}",
    ".sp-ico{width:76px;height:76px;object-fit:contain;filter:drop-shadow(0 5px 4px rgba(15,23,42,.18))}",
    ".sp-name{font-size:1rem;line-height:1.25;color:#0f172a;min-height:2.5em;display:flex;align-items:center;justify-content:center}",
    ".sp-lock{position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.95rem;background:linear-gradient(180deg,#fff,#e2e8f0);box-shadow:0 3px 0 #cbd5e1}",
    ".sp-locked .sp-ico{filter:grayscale(.35) drop-shadow(0 5px 4px rgba(15,23,42,.15));opacity:.85}",
    /* chunky 3D play button */
    ".sp-play{width:100%;justify-content:center;min-height:46px;border:none;border-radius:15px;padding:10px 12px;font-size:1rem;font-weight:900;color:#fff;letter-spacing:.2px;text-shadow:0 1px 0 rgba(0,0,0,.2);background:linear-gradient(180deg,#2dd4bf,#0f766e);box-shadow:0 5px 0 #0b5a54,0 8px 12px rgba(15,118,110,.25),inset 0 2px 0 rgba(255,255,255,.35);transition:transform .07s ease,box-shadow .07s ease}",
    ".sp-play:active{transform:translateY(4px);box-shadow:0 1px 0 #0b5a54,0 2px 4px rgba(15,118,110,.2),inset 0 2px 0 rgba(255,255,255,.25)}",
    ".sp-mathe .sp-play{background:linear-gradient(180deg,#fb923c,#ea580c);box-shadow:0 5px 0 #9a3412,0 8px 12px rgba(234,88,12,.25),inset 0 2px 0 rgba(255,255,255,.35)}",
    ".sp-mathe .sp-play:active{box-shadow:0 1px 0 #9a3412,0 2px 4px rgba(234,88,12,.2)}",
    ".sp-deutsch .sp-play{background:linear-gradient(180deg,#60a5fa,#2563eb);box-shadow:0 5px 0 #1e40af,0 8px 12px rgba(37,99,235,.25),inset 0 2px 0 rgba(255,255,255,.35)}",
    ".sp-deutsch .sp-play:active{box-shadow:0 1px 0 #1e40af,0 2px 4px rgba(37,99,235,.2)}",
    ".sp-englisch .sp-play{background:linear-gradient(180deg,#c084fc,#7c3aed);box-shadow:0 5px 0 #5b21b6,0 8px 12px rgba(124,58,237,.25),inset 0 2px 0 rgba(255,255,255,.35)}",
    ".sp-englisch .sp-play:active{box-shadow:0 1px 0 #5b21b6,0 2px 4px rgba(124,58,237,.2)}",
    ".sp-hsu .sp-play{background:linear-gradient(180deg,#4ade80,#16a34a);box-shadow:0 5px 0 #166534,0 8px 12px rgba(22,163,74,.25),inset 0 2px 0 rgba(255,255,255,.35)}",
    ".sp-hsu .sp-play:active{box-shadow:0 1px 0 #166534,0 2px 4px rgba(22,163,74,.2)}",
    /* modal */
    ".sp-modal{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(15,23,42,.62);backdrop-filter:blur(3px)}",
    ".sp-modal.open{display:flex;animation:spFade .18s ease}",
    "@keyframes spFade{from{opacity:0}to{opacity:1}}",
    ".sp-modal-card{width:100%;max-width:560px;max-height:calc(100dvh - 28px);display:flex;flex-direction:column;overflow:hidden;border-radius:26px;background:linear-gradient(180deg,#ffffff,#f0fdfa);box-shadow:0 10px 0 rgba(15,118,110,.35),0 24px 50px rgba(0,0,0,.35);animation:spPop .2s ease}",
    "@keyframes spPop{from{transform:scale(.92) translateY(10px);opacity:0}to{transform:none;opacity:1}}",
    ".sp-modal-h{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;color:#fff;background:linear-gradient(135deg,#14b8a6,#0284c7);box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}",
    ".sp-modal-h img{width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}",
    ".sp-modal-tt{flex:1;min-width:0}",
    ".sp-modal-tt strong{display:block;font-size:1.15rem;line-height:1.2;overflow-wrap:anywhere}",
    ".sp-modal-tt span{display:block;font-size:.82rem;opacity:.95;margin-top:2px}",
    "#spModalX{flex:0 0 auto;width:52px;height:52px;min-width:48px;min-height:48px;border:none;border-radius:50%;font-size:1.5rem;font-weight:900;line-height:1;color:#0f766e;cursor:pointer;background:linear-gradient(180deg,#ffffff,#e0f2fe);box-shadow:0 4px 0 #7dd3fc,0 6px 10px rgba(0,0,0,.18);transition:transform .07s ease,box-shadow .07s ease}",
    "#spModalX:active{transform:translateY(3px);box-shadow:0 1px 0 #7dd3fc}",
    ".sp-modal-b{padding:14px 16px 18px;overflow-y:auto;-webkit-overflow-scrolling:touch}",
    ".sp-progress{display:flex;align-items:center;gap:10px;font-weight:800;font-size:.88rem;color:#0f766e;margin-bottom:10px}",
    ".sp-bar{flex:1;height:12px;border-radius:999px;background:#e2e8f0;overflow:hidden;box-shadow:inset 0 2px 3px rgba(15,23,42,.12)}",
    ".sp-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#2dd4bf,#0284c7);transition:width .25s ease}",
    ".sp-q{margin:8px 0 14px;padding:14px;border-radius:18px;font-size:1.25rem;font-weight:800;line-height:1.35;text-align:center;color:#0f172a;background:linear-gradient(180deg,#fffbeb,#fef3c7);box-shadow:0 4px 0 #fde68a}",
    ".sp-opt{min-height:56px;padding:12px 16px;margin:10px 0;border-radius:16px;border:2px solid #cbd5e1;font-size:1.12rem;text-align:center;background:linear-gradient(180deg,#ffffff,#f1f5f9);box-shadow:0 5px 0 #cbd5e1,0 7px 12px rgba(15,23,42,.08);transition:transform .07s ease,box-shadow .07s ease}",
    ".sp-opt:active{transform:translateY(4px);box-shadow:0 1px 0 #cbd5e1}",
    ".sp-opt.ok{background:linear-gradient(180deg,#dcfce7,#bbf7d0);border-color:#16a34a;color:#14532d;box-shadow:0 5px 0 #86efac}",
    ".sp-opt.bad{background:linear-gradient(180deg,#fee2e2,#fecaca);border-color:#dc2626;color:#991b1b;box-shadow:0 5px 0 #fca5a5;animation:spShake .3s ease}",
    "@keyframes spShake{0%,100%{transform:none}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}",
    ".sp-opt:disabled{opacity:1}",
    ".sp-done{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:6px 0}",
    ".sp-done img{width:110px;height:110px;object-fit:contain;filter:drop-shadow(0 6px 6px rgba(15,23,42,.2))}",
    ".sp-stars{font-size:2rem;letter-spacing:4px;color:#f59e0b;text-shadow:0 2px 0 #b45309}",
    ".sp-star-off{color:#e2e8f0;text-shadow:none}",
    ".sp-done strong{font-size:1.15rem}",
    ".sp-done p{margin:0;font-size:1rem;color:#334155}",
    ".sp-done-btns{display:flex;gap:10px;width:100%;margin-top:8px}",
    ".sp-done-btns .sp-play{background:linear-gradient(180deg,#2dd4bf,#0f766e);box-shadow:0 5px 0 #0b5a54,0 8px 12px rgba(15,118,110,.25),inset 0 2px 0 rgba(255,255,255,.35)}",
    ".sp-close2{flex:1;justify-content:center;min-height:46px;border:none;border-radius:15px;font-size:1rem;font-weight:900;color:#0f172a;background:linear-gradient(180deg,#ffffff,#e2e8f0);box-shadow:0 5px 0 #cbd5e1,0 8px 12px rgba(15,23,42,.1)}",
    ".sp-close2:active{transform:translateY(4px);box-shadow:0 1px 0 #cbd5e1}",
    ".sp-done-btns .sp-play{flex:1}"
  ].join("\n");

  function inject() {
    if (document.getElementById("sp-styles")) return;
    const s = document.createElement("style");
    s.id = "sp-styles";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function rerender() {
    if (typeof window.LS_RENDER_GAMES === "function") window.LS_RENDER_GAMES();
  }

  function init() {
    inject();
    rerender(); // apply saved grade + lock badges + translated labels
    window.addEventListener("lernschatz:langchange", rerender);
    // refresh lock badges when Play entitlements / review code change access
    const ui = window.LernSchatzBillingUI;
    if (ui && typeof ui.setEntitlementsFromPlay === "function" && !ui.__spWrapped) {
      const orig = ui.setEntitlementsFromPlay;
      ui.setEntitlementsFromPlay = function (a, b) { const r = orig.call(this, a, b); rerender(); return r; };
      ui.__spWrapped = true;
    }
    if (ui && typeof ui.grantReviewAccess === "function" && !ui.__spWrappedR) {
      const origR = ui.grantReviewAccess;
      ui.grantReviewAccess = function (d) { const r = origR.call(this, d); rerender(); return r; };
      ui.__spWrappedR = true;
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && typeof window.LS_CLOSE_GAME === "function") window.LS_CLOSE_GAME();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
