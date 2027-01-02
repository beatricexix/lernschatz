(function () {
  "use strict";
  // LernSchatz v10: Clean 3D Home (zero duplicate menus), Weiterlernen progress card,
  // 4 single-place 3D tiles (Gratis testen, Abo & Klassen, Lern-Erinnerung, Tipps für Eltern) -> each opens its own 3D pop-up modal,
  // and Seasonal New Year 2027 Theme (auto Dec 26 - Jan 10).

  const T = {
    de: {
      nyBanner: "Frohes neues Jahr 2027!", nySub: "Spielerisch lernen im neuen Jahr",
      welcome: "Hallo, {name}!", welcomeGuest: "Willkommen bei LernSchatz!",
      heroSub: "Wähle deine Klasse und entdecke Übungen, Spiele und Wissen.",
      gradeChip: "Kl.",
      continueTitle: "Weiterlernen", continueSub: "Level {lv} • {xp} XP • ⭐ {st} Sterne",
      continueBtn: "▶ Jetzt spielen",
      tileFree: "Kostenlos starten", tileFreeSub: "1 Blatt, 1 Test & 1 Spiel je Fach",
      tileAbo: "Abo & Klassen", tileAboSub: "Alle Klassen 1–4 freischalten",
      tileReminder: "Lern-Erinnerung", tileReminderSub: "Tägliche Uhrzeit einstellen",
      tileParents: "Tipps für Eltern", tileParentsSub: "Hilfreiche Ideen für zu Hause",
      subModalTitle: "Abo für deine Klasse", subModalSub: "Monatlich kündbar über Google Play",
      subFreeBtn: "Kostenlos weitermachen",
      freeModalTitle: "Kostenlos starten", freeModalSub: "Wähle eine Klasse: pro Fach 1 Blatt + Lösung, 1 Check-Test & 1 Spiel (Level 1) gratis!",
      freeBadge: "Gratis", freeSheetBtn: "✏ Blatt & Lösung", freeTestBtn: "📋 Check-Test", freeGameBtn: "🎮 Spiel Lv.1",
      close: "Schließen", unlocked: "Freigeschaltet"
    },
    en: {
      nyBanner: "Happy New Year 2027!", nySub: "Playful learning in the new year",
      welcome: "Hello, {name}!", welcomeGuest: "Welcome to LernSchatz!",
      heroSub: "Pick your grade and explore exercises, games and knowledge.",
      gradeChip: "Gr.",
      continueTitle: "Continue learning", continueSub: "Level {lv} • {xp} XP • ⭐ {st} stars",
      continueBtn: "▶ Play now",
      tileFree: "Start for free", tileFreeSub: "1 sheet, 1 test & 1 game per subject",
      tileAbo: "Plans & Grades", tileAboSub: "Unlock all grades 1–4",
      tileReminder: "Daily Reminder", tileReminderSub: "Set your study time",
      tileParents: "Tips for Parents", tileParentsSub: "Helpful ideas for home",
      subModalTitle: "Subscription for your grade", subModalSub: "Cancel anytime on Google Play",
      subFreeBtn: "Continue for free",
      freeModalTitle: "Start for free", freeModalSub: "Pick a grade: per subject 1 worksheet + solution, 1 check-test & 1 game (Level 1) free!",
      freeBadge: "Free", freeSheetBtn: "✏ Sheet & Solution", freeTestBtn: "📋 Check-Test", freeGameBtn: "🎮 Game Lv.1",
      close: "Close", unlocked: "Unlocked"
    },
    fr: {
      nyBanner: "Bonne année 2027 !", nySub: "Apprendre en s’amusant cette année",
      welcome: "Bonjour, {name} !", welcomeGuest: "Bienvenue sur LernSchatz !",
      heroSub: "Choisis ta classe et découvre exercices, jeux et savoirs.",
      gradeChip: "Cl.",
      continueTitle: "Continuer", continueSub: "Niveau {lv} • {xp} XP • ⭐ {st} étoiles",
      continueBtn: "▶ Jouer",
      tileFree: "Essai gratuit", tileFreeSub: "1 fiche, 1 test et 1 jeu par matière",
      tileAbo: "Abonnements", tileAboSub: "Débloquer les classes 1 à 4",
      tileReminder: "Rappel quotidien", tileReminderSub: "Choisir l’heure d’étude",
      tileParents: "Conseils parents", tileParentsSub: "Idées utiles à la maison",
      subModalTitle: "Abonnement par classe", subModalSub: "Résiliable sur Google Play",
      subFreeBtn: "Continuer gratuitement",
      freeModalTitle: "Essai gratuit", freeModalSub: "Choisis une classe : 1 fiche + corrigé, 1 test et 1 jeu (Niv. 1) gratuits par matière !",
      freeBadge: "Gratuit", freeSheetBtn: "✏ Fiche & Corrigé", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Jeu Niv.1",
      close: "Fermer", unlocked: "Débloqué"
    },
    ro: {
      nyBanner: "La mulți ani 2027!", nySub: "Învățare prin joacă în noul an",
      welcome: "Salut, {name}!", welcomeGuest: "Bun venit la LernSchatz!",
      heroSub: "Alege clasa și descoperă exerciții, jocuri și cunoștințe.",
      gradeChip: "Cls.",
      continueTitle: "Continuă să înveți", continueSub: "Nivel {lv} • {xp} XP • ⭐ {st} stele",
      continueBtn: "▶ Joacă acum",
      tileFree: "Încearcă gratuit", tileFreeSub: "1 fișă, 1 test și 1 joc pe materie",
      tileAbo: "Abonamente", tileAboSub: "Deblochează clasele 1–4",
      tileReminder: "Memento zilnic", tileReminderSub: "Setează ora de învățare",
      tileParents: "Sfaturi părinți", tileParentsSub: "Idei utile pentru acasă",
      subModalTitle: "Abonament pentru clasa ta", subModalSub: "Anulabil oricând în Google Play",
      subFreeBtn: "Continuă gratuit",
      freeModalTitle: "Încearcă gratuit", freeModalSub: "Alege o clasă: pe fiecare materie ai 1 fișă + soluție, 1 test și 1 joc (Nivel 1) gratis!",
      freeBadge: "Gratis", freeSheetBtn: "✏ Fișă & Soluție", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Joc Nv.1",
      close: "Închide", unlocked: "Deblocat"
    },
    tr: {
      nyBanner: "Mutlu Yıllar 2027!", nySub: "Yeni yılda oyunla öğrenme",
      welcome: "Merhaba, {name}!", welcomeGuest: "LernSchatz’a hoş geldin!",
      heroSub: "Sınıfını seç, alıştırmaları ve oyunları keşfet.",
      gradeChip: "Sn.",
      continueTitle: "Öğrenmeye devam", continueSub: "Seviye {lv} • {xp} XP • ⭐ {st} yıldız",
      continueBtn: "▶ Şimdi oyna",
      tileFree: "Ücretsiz dene", tileFreeSub: "Her derste 1 yaprak, 1 test, 1 oyun",
      tileAbo: "Abonelikler", tileAboSub: "1–4. sınıfları aç",
      tileReminder: "Günlük hatırlatıcı", tileReminderSub: "Çalışma saatini ayarla",
      tileParents: "Veli ipuçları", tileParentsSub: "Ev için faydalı öneriler",
      subModalTitle: "Sınıfın için abonelik", subModalSub: "Google Play’den istediğin zaman iptal et",
      subFreeBtn: "Ücretsiz devam et",
      freeModalTitle: "Ücretsiz dene", freeModalSub: "Sınıf seç: her dersten 1 çalışma + çözüm, 1 test ve 1 oyun (Seviye 1) ücretsiz!",
      freeBadge: "Ücretsiz", freeSheetBtn: "✏ Yaprak & Çözüm", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Oyun Sv.1",
      close: "Kapat", unlocked: "Açık"
    },
    pl: {
      nyBanner: "Szczęśliwego Nowego Roku 2027!", nySub: "Nauka przez zabawę w nowym roku",
      welcome: "Cześć, {name}!", welcomeGuest: "Witaj w LernSchatz!",
      heroSub: "Wybierz klasę i odkrywaj ćwiczenia, gry i wiedzę.",
      gradeChip: "Kl.",
      continueTitle: "Kontynuuj naukę", continueSub: "Poziom {lv} • {xp} XP • ⭐ {st} gwiazdek",
      continueBtn: "▶ Zagraj teraz",
      tileFree: "Wypróbuj gratis", tileFreeSub: "1 karta, 1 test i 1 gra na przedmiot",
      tileAbo: "Subskrypcja", tileAboSub: "Odblokuj klasy 1–4",
      tileReminder: "Przypomnienie", tileReminderSub: "Ustaw godzinę nauki",
      tileParents: "Dla rodziców", tileParentsSub: "Pomocne wskazówki",
      subModalTitle: "Subskrypcja dla klasy", subModalSub: "Anuluj w Google Play w dowolnym momencie",
      subFreeBtn: "Kontynuuj za darmo",
      freeModalTitle: "Wypróbuj gratis", freeModalSub: "Wybierz klasę: po 1 karcie z rozwiązaniem, 1 teście i 1 grze (Poz. 1) na przedmiot!",
      freeBadge: "Gratis", freeSheetBtn: "✏ Karta i rozwiązanie", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Gra Poz.1",
      close: "Zamknij", unlocked: "Odblokowane"
    },
    ru: {
      nyBanner: "С Новым 2027 годом!", nySub: "Учимся играя в новом году",
      welcome: "Привет, {name}!", welcomeGuest: "Добро пожаловать в LernSchatz!",
      heroSub: "Выбери класс и открой задания, игры и знания.",
      gradeChip: "Кл.",
      continueTitle: "Продолжить обучение", continueSub: "Уровень {lv} • {xp} XP • ⭐ {st} звёзд",
      continueBtn: "▶ Играть",
      tileFree: "Попробовать бесплатно", tileFreeSub: "1 лист, 1 тест и 1 игра по предмету",
      tileAbo: "Подписка", tileAboSub: "Открыть классы 1–4",
      tileReminder: "Напоминание", tileReminderSub: "Выбери время занятий",
      tileParents: "Советы родителям", tileParentsSub: "Полезные идеи дома",
      subModalTitle: "Подписка для класса", subModalSub: "Отмена в любое время в Google Play",
      subFreeBtn: "Продолжить бесплатно",
      freeModalTitle: "Попробовать бесплатно", freeModalSub: "Выбери класс: по каждому предмету 1 лист с ответом, 1 тест и 1 игра (Ур. 1) бесплатно!",
      freeBadge: "Бесплатно", freeSheetBtn: "✏ Лист и ответ", freeTestBtn: "📋 Тест", freeGameBtn: "🎮 Игра Ур.1",
      close: "Закрыть", unlocked: "Открыто"
    },
    ar: {
      nyBanner: "سنة جديدة سعيدة 2027!", nySub: "تعلّم ممتع في العام الجديد",
      welcome: "مرحباً، {name}!", welcomeGuest: "أهلاً بك في LernSchatz!",
      heroSub: "اختر صفّك واستكشف التمارين والألعاب.",
      gradeChip: "صف",
      continueTitle: "متابعة التعلّم", continueSub: "المستوى {lv} • {xp} XP • ⭐ {st} نجوم",
      continueBtn: "▶ العب الآن",
      tileFree: "جرّب مجاناً", tileFreeSub: "ورقة واختبار ولعبة لكل مادة",
      tileAbo: "الاشتراكات", tileAboSub: "افتح الصفوف 1–4",
      tileReminder: "تذكير يومي", tileReminderSub: "اضبط وقت الدراسة",
      tileParents: "نصائح للوالدين", tileParentsSub: "أفكار مفيدة في المنزل",
      subModalTitle: "اشتراك لصفّك", subModalSub: "يمكن الإلغاء في أي وقت عبر Google Play",
      subFreeBtn: "المتابعة مجاناً",
      freeModalTitle: "جرّب مجاناً", freeModalSub: "اختر صفاً: ورقة مع الحل واختبار ولعبة (مستوى 1) مجاناً لكل مادة!",
      freeBadge: "مجاني", freeSheetBtn: "✏ ورقة والحل", freeTestBtn: "📋 اختبار", freeGameBtn: "🎮 لعبة م.1",
      close: "إغلاق", unlocked: "مفتوح"
    },
    it: {
      nyBanner: "Buon Anno 2027!", nySub: "Imparare giocando nel nuovo anno",
      welcome: "Ciao, {name}!", welcomeGuest: "Benvenuto in LernSchatz!",
      heroSub: "Scegli la classe e scopri esercizi, giochi e sapere.",
      gradeChip: "Cl.",
      continueTitle: "Continua a imparare", continueSub: "Livello {lv} • {xp} XP • ⭐ {st} stelle",
      continueBtn: "▶ Gioca ora",
      tileFree: "Prova gratis", tileFreeSub: "1 scheda, 1 test e 1 gioco per materia",
      tileAbo: "Abbonamenti", tileAboSub: "Sblocca le classi 1–4",
      tileReminder: "Promemoria", tileReminderSub: "Imposta l’orario di studio",
      tileParents: "Consigli genitori", tileParentsSub: "Idee utili a casa",
      subModalTitle: "Abbonamento per classe", subModalSub: "Disdicibile su Google Play",
      subFreeBtn: "Continua gratis",
      freeModalTitle: "Prova gratis", freeModalSub: "Scegli una classe: 1 scheda + soluzione, 1 test e 1 gioco (Lv. 1) gratis per materia!",
      freeBadge: "Gratis", freeSheetBtn: "✏ Scheda", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Gioco Lv.1",
      close: "Chiudi", unlocked: "Sbloccato"
    },
    es: {
      nyBanner: "¡Feliz Año Nuevo 2027!", nySub: "Aprender jugando en el nuevo año",
      welcome: "¡Hola, {name}!", welcomeGuest: "¡Bienvenido a LernSchatz!",
      heroSub: "Elige tu curso y descubre ejercicios, juegos y saber.",
      gradeChip: "Cl.",
      continueTitle: "Seguir aprendiendo", continueSub: "Nivel {lv} • {xp} XP • ⭐ {st} estrellas",
      continueBtn: "▶ Jugar ahora",
      tileFree: "Probar gratis", tileFreeSub: "1 ficha, 1 test y 1 juego por materia",
      tileAbo: "Suscripción", tileAboSub: "Desbloquea los cursos 1–4",
      tileReminder: "Recordatorio", tileReminderSub: "Elige tu hora de estudio",
      tileParents: "Consejos padres", tileParentsSub: "Ideas útiles en casa",
      subModalTitle: "Suscripción por curso", subModalSub: "Cancela en Google Play cuando quieras",
      subFreeBtn: "Continuar gratis",
      freeModalTitle: "Probar gratis", freeModalSub: "Elige un curso: 1 ficha + solución, 1 test y 1 juego (Nv. 1) gratis por materia.",
      freeBadge: "Gratis", freeSheetBtn: "✏ Ficha", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Juego Nv.1",
      close: "Cerrar", unlocked: "Desbloqueado"
    },
    uk: {
      nyBanner: "З Новим 2027 роком!", nySub: "Навчання через гру у новому році",
      welcome: "Привіт, {name}!", welcomeGuest: "Вітаємо у LernSchatz!",
      heroSub: "Обери клас і відкривай завдання, ігри та знання.",
      gradeChip: "Кл.",
      continueTitle: "Продовжити навчання", continueSub: "Рівень {lv} • {xp} XP • ⭐ {st} зірок",
      continueBtn: "▶ Грати зараз",
      tileFree: "Спробувати безкоштовно", tileFreeSub: "1 аркуш, 1 тест і 1 гра з предмета",
      tileAbo: "Підписка", tileAboSub: "Відкрити класи 1–4",
      tileReminder: "Нагадування", tileReminderSub: "Налаштуй час занять",
      tileParents: "Поради батькам", tileParentsSub: "Корисні ідеї вдома",
      subModalTitle: "Підписка для класу", subModalSub: "Скасування в Google Play у будь-який час",
      subFreeBtn: "Продовжити безкоштовно",
      freeModalTitle: "Спробувати безкоштовно", freeModalSub: "Обери клас: 1 аркуш з відповіддю, 1 тест і 1 гра (Рів. 1) безкоштовно з кожного предмета!",
      freeBadge: "Безкоштовно", freeSheetBtn: "✏ Аркуш", freeTestBtn: "📋 Тест", freeGameBtn: "🎮 Гра Рів.1",
      close: "Закрити", unlocked: "Відкрито"
    },
    fa: {
      nyBanner: "سال نو ۲۰۲۷ مبارک!", nySub: "یادگیری شاد در سال جدید",
      welcome: "سلام، {name}!", welcomeGuest: "به LernSchatz خوش آمدی!",
      heroSub: "پایه خود را انتخاب کن و بازی‌ها و تمرین‌ها را ببین.",
      gradeChip: "پایه",
      continueTitle: "ادامه یادگیری", continueSub: "سطح {lv} • {xp} XP • ⭐ {st} ستاره",
      continueBtn: "▶ شروع بازی",
      tileFree: "آزمایش رایگان", tileFreeSub: "۱ برگه، ۱ آزمون و ۱ بازی در هر درس",
      tileAbo: "اشتراک‌ها", tileAboSub: "باز کردن پایه‌های ۱ تا ۴",
      tileReminder: "یادآور روزانه", tileReminderSub: "تنظیم زمان مطالعه",
      tileParents: "نکات والدین", tileParentsSub: "ایده‌های مفید برای خانه",
      subModalTitle: "اشتراک پایه تو", subModalSub: "لغو در هر زمان از Google Play",
      subFreeBtn: "ادامه رایگان",
      freeModalTitle: "آزمایش رایگان", freeModalSub: "پایه را انتخاب کن: برای هر درس ۱ برگه + پاسخ، ۱ آزمون و ۱ بازی (سطح ۱) رایگان!",
      freeBadge: "رایگان", freeSheetBtn: "✏ برگه و پاسخ", freeTestBtn: "📋 آزمون", freeGameBtn: "🎮 بازی سطح ۱",
      close: "بستن", unlocked: "باز شد"
    },
    sr: {
      nyBanner: "Srećna Nova 2027. godina!", nySub: "Učenje kroz igru u novoj godini",
      welcome: "Zdravo, {name}!", welcomeGuest: "Dobrodošli u LernSchatz!",
      heroSub: "Izaberi razred i istraži vežbe, igre i znanje.",
      gradeChip: "Rz.",
      continueTitle: "Nastavi učenje", continueSub: "Nivo {lv} • {xp} XP • ⭐ {st} zvezdica",
      continueBtn: "▶ Igraj sada",
      tileFree: "Probaj besplatno", tileFreeSub: "1 list, 1 test i 1 igra po predmetu",
      tileAbo: "Pretplata", tileAboSub: "Otključaj razrede 1–4",
      tileReminder: "Podsetnik", tileReminderSub: "Podesi vreme učenja",
      tileParents: "Saveti za roditelje", tileParentsSub: "Korisne ideje za kuću",
      subModalTitle: "Pretplata za razred", subModalSub: "Otkaži kad god želiš na Google Play",
      subFreeBtn: "Nastavi besplatno",
      freeModalTitle: "Probaj besplatno", freeModalSub: "Izaberi razred: po predmetu 1 list + rešenje, 1 test i 1 igra (Nivo 1) besplatno!",
      freeBadge: "Besplatno", freeSheetBtn: "✏ List i rešenje", freeTestBtn: "📋 Test", freeGameBtn: "🎮 Igra Nv.1",
      close: "Zatvori", unlocked: "Otključano"
    }
  };

  function lang() {
    // Same language source/fallback as index.html: saved choice, else device language, else German
    let l = "de";
    try { l = localStorage.getItem("ls_lang") || navigator.language.slice(0, 2); } catch (_) {}
    return T[l] ? l : "de";
  }
  function tx(k) { return (T[lang()] || T.de)[k] || T.de[k] || ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // Seasonal New Year window: Dec 26 – Jan 10 (local device date)
  let themeForce = null;
  function isNewYearSeason(d) {
    const dt = d instanceof Date ? d : new Date();
    const m = dt.getMonth() + 1, day = dt.getDate();
    return (m === 12 && day >= 26) || (m === 1 && day <= 10);
  }
  function applyTheme(d) {
    const active = themeForce !== null ? !!themeForce : isNewYearSeason(d);
    document.body.classList.toggle("ny-theme", active);
    const b = document.getElementById("lsNyBanner");
    if (b) b.style.display = active ? "flex" : "none";
    const hb = document.getElementById("lsNyHdrBadge");
    if (hb) hb.style.display = active ? "inline-flex" : "none";
    return active;
  }
  window.LSNewYearTheme = {
    isSeason: isNewYearSeason,
    isActive: function () { return document.body.classList.contains("ny-theme"); },
    setForce: function (v) { themeForce = (v === null || v === undefined) ? null : !!v; return applyTheme(); },
    refresh: applyTheme
  };

  function getGrade() {
    try { const v = Number(localStorage.getItem("ls_spiele_grade")); if (v >= 1 && v <= 4) return v; } catch (_) {}
    return 1;
  }
  function setGrade(g) {
    const n = Math.max(1, Math.min(4, Number(g) || 1));
    try {
      localStorage.setItem("ls_spiele_grade", String(n));
      localStorage.setItem("ls_free_grade_v1", String(n));
    } catch (_) {}
    renderHeroGrades();
    window.dispatchEvent(new CustomEvent("lernschatz:gradechange", { detail: { grade: n } }));
  }
  function hasAccess(g) {
    try { return !!(window.LernSchatzBillingUI && window.LernSchatzBillingUI.hasGradeAccess(g)); } catch (_) { return false; }
  }

  const CSS = [
    ".ls-ny-badge{display:none;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;font-size:.76rem;font-weight:900;color:#451a03;background:linear-gradient(180deg,#fef08a,#f59e0b);box-shadow:0 2px 0 #b45309,0 4px 10px rgba(0,0,0,.22);white-space:nowrap}",
    "body.ny-theme header{background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 52%,#312e81 100%) !important;box-shadow:0 4px 18px rgba(30,27,75,.32);position:relative;overflow:hidden}",
    "body.ny-theme header::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 14% 28%,rgba(253,224,71,.28) 0 18px,transparent 38px),radial-gradient(circle at 86% 24%,rgba(244,114,182,.26) 0 16px,transparent 36px),radial-gradient(circle at 55% 75%,rgba(56,189,248,.22) 0 14px,transparent 34px)}",
    "body.ny-theme{background:linear-gradient(180deg,#f8fafc 0%,#eef2ff 45%,#fefce8 100%) !important}",
    "body.ny-theme .nav{background:linear-gradient(180deg,#ffffff,#eef2ff) !important;border-top:2px solid #c7d2fe !important;box-shadow:0 -4px 16px rgba(49,46,129,.12)}",
    "body.ny-theme .nav button.active{background-color:#fef3c7 !important;color:#78350f !important;box-shadow:0 3px 0 #d97706 !important}",
    "body.ny-theme .sp-hero{background:linear-gradient(135deg,#1e1b4b,#312e81,#0f766e) !important;box-shadow:0 6px 0 #1e1b4b,0 12px 24px rgba(30,27,75,.28) !important}",
    "body.ny-theme .sp-gchip.active{background:linear-gradient(180deg,#fbbf24,#d97706) !important;color:#fff !important;box-shadow:0 4px 0 #92400e !important}",

    "#lsHomeV10{display:flex;flex-direction:column;gap:14px;padding-bottom:14px}",
    ".ls-ny-banner{display:none;align-items:center;justify-content:space-between;gap:10px;padding:12px 15px;border-radius:22px;color:#fff;position:relative;overflow:hidden;background:linear-gradient(135deg,#1e1b4b 0%,#4338ca 52%,#be185d 100%);box-shadow:0 6px 0 #1e1b4b,0 10px 22px rgba(49,46,129,.28)}",
    ".ls-ny-banner strong{display:block;font-size:1.05rem;font-weight:900;color:#fef08a}",
    ".ls-ny-banner span{display:block;font-size:.82rem;color:rgba(255,255,255,.92);margin-top:2px}",
    ".ls-ny-spark{font-size:1.45rem;flex:0 0 auto;animation:lsTwinkle 2.6s ease-in-out infinite}",
    "@keyframes lsTwinkle{0%,100%{transform:scale(1) rotate(0deg);opacity:.95}50%{transform:scale(1.14) rotate(8deg);opacity:1}}",
    "@media(prefers-reduced-motion:reduce){.ls-ny-spark{animation:none !important}}",

    ".ls-hero3d{padding:16px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#0f766e 0%,#0ea5a4 55%,#0284c7 100%);box-shadow:0 7px 0 #0b524c,0 14px 26px rgba(15,118,110,.26),inset 0 1px 0 rgba(255,255,255,.35)}",
    "body.ny-theme .ls-hero3d{background:linear-gradient(135deg,#0f766e 0%,#2563eb 58%,#4f46e5 100%);box-shadow:0 7px 0 #1e3a8a,0 14px 26px rgba(37,99,235,.28),inset 0 1px 0 rgba(255,255,255,.35)}",
    ".ls-hero3d h2{margin:0;font-size:1.28rem;font-weight:900;line-height:1.2}",
    ".ls-hero3d p{margin:5px 0 12px;font-size:.88rem;line-height:1.35;color:rgba(255,255,255,.94)}",
    ".ls-hgrades{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}",
    ".ls-hg{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 4px;border:none;border-radius:16px;cursor:pointer;font-family:inherit;font-weight:800;font-size:.8rem;color:#0f172a;background:linear-gradient(180deg,#ffffff,#e2e8f0);box-shadow:0 4px 0 rgba(15,23,42,.28);transition:transform .08s ease;-webkit-tap-highlight-color:transparent}",
    ".ls-hg:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(15,23,42,.28)}",
    ".ls-hg.active{color:#451a03;background:linear-gradient(180deg,#fef08a,#f59e0b);box-shadow:0 4px 0 #b45309}",
    ".ls-hg b{font-size:1.05rem;line-height:1}",

    ".ls-cont3d{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:22px;background:linear-gradient(180deg,#ffffff,#f0fdfa);border:1.5px solid #99f6e4;box-shadow:0 6px 0 #5eead4,0 10px 18px rgba(15,118,110,.12)}",
    ".ls-cont-l{display:flex;align-items:center;gap:12px;min-width:0;flex:1}",
    ".ls-cont-l img{width:46px;height:46px;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 4px 5px rgba(0,0,0,.16))}",
    ".ls-cont-l strong{display:block;font-size:1rem;font-weight:900;color:#0f172a}",
    ".ls-cont-l span{display:block;font-size:.8rem;font-weight:700;color:#0f766e;margin-top:2px}",
    ".ls-cont-bar{height:8px;border-radius:999px;background:#ccfbf1;overflow:hidden;margin-top:6px;max-width:190px}",
    ".ls-cont-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#14b8a6,#f59e0b)}",
    ".ls-cont-btn{flex:0 0 auto;border:none;border-radius:16px;padding:11px 14px;font-family:inherit;font-size:.88rem;font-weight:900;color:#fff;cursor:pointer;background:linear-gradient(180deg,#14b8a6,#0f766e);box-shadow:0 4px 0 #0b524c;-webkit-tap-highlight-color:transparent}",
    ".ls-cont-btn:active{transform:translateY(2px);box-shadow:0 2px 0 #0b524c}",

    ".ls-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}",
    ".ls-tile{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:16px 10px 14px;border:none;border-radius:22px;cursor:pointer;font-family:inherit;color:#0f172a;transition:transform .08s ease,box-shadow .08s ease;-webkit-tap-highlight-color:transparent}",
    ".ls-tile:active{transform:translateY(3px)}",
    ".ls-tile img{width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(15,23,42,.18))}",
    ".ls-tile strong{font-size:.98rem;font-weight:900;line-height:1.15}",
    ".ls-tile span{font-size:.75rem;line-height:1.25;color:#334155;font-weight:700}",
    ".ls-t-free{background:linear-gradient(180deg,#ffffff,#fce7f3);box-shadow:0 6px 0 #f472b6,0 10px 18px rgba(219,39,119,.14)}",
    ".ls-t-abo{background:linear-gradient(180deg,#ffffff,#fef3c7);box-shadow:0 6px 0 #f59e0b,0 10px 18px rgba(217,119,6,.16)}",
    ".ls-t-rem{background:linear-gradient(180deg,#ffffff,#e0f2fe);box-shadow:0 6px 0 #38bdf8,0 10px 18px rgba(2,132,199,.14)}",
    ".ls-t-par{background:linear-gradient(180deg,#ffffff,#f3e8ff);box-shadow:0 6px 0 #c084fc,0 10px 18px rgba(147,51,234,.14)}",

    ".ls-lang-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-radius:18px;background:#fff;border:1.5px solid #e2e8f0;box-shadow:0 4px 0 #e2e8f0}",
    ".ls-lang-bar select{font-size:.95rem;padding:6px 10px;border-radius:10px;border:1.5px solid #cbd5e1;background:#f8fafc;font-weight:700}",

    ".ls-sub-modal{position:fixed;inset:0;z-index:220;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(15,23,42,.66);backdrop-filter:blur(5px)}",
    ".ls-sub-modal.open{display:flex}",
    ".ls-sub-card{width:100%;max-width:520px;max-height:90vh;display:flex;flex-direction:column;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#ffffff,#f8fafc);box-shadow:0 22px 48px rgba(15,23,42,.38),0 0 0 3px rgba(255,255,255,.78)}",
    ".ls-sub-h{display:flex;align-items:center;gap:11px;padding:13px 14px;color:#fff;background:linear-gradient(135deg,#0f766e,#0284c7)}",
    "body.ny-theme .ls-sub-h{background:linear-gradient(135deg,#1e1b4b,#4338ca,#0f766e)}",
    ".ls-sub-h img{width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.2);padding:5px;object-fit:contain;flex:0 0 auto}",
    ".ls-sub-tt{flex:1;min-width:0}",
    ".ls-sub-tt strong{display:block;font-size:1.05rem;font-weight:900;line-height:1.15}",
    ".ls-sub-tt span{display:block;font-size:.78rem;opacity:.92;margin-top:2px}",
    ".ls-sub-h button{flex:0 0 auto;width:48px;height:48px;border:none;border-radius:15px;font-size:1.4rem;font-weight:900;cursor:pointer;color:#0f172a;background:linear-gradient(180deg,#ffffff,#e2e8f0);box-shadow:0 4px 0 rgba(15,23,42,.28);display:flex;align-items:center;justify-content:center}",
    ".ls-sub-h button:active{transform:translateY(2px)}",
    ".ls-sub-b{padding:14px;overflow-y:auto;-webkit-overflow-scrolling:touch}",
    ".ls-sub-b #subs{display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:10px}",
    ".ls-sub-b #subs .card{border-radius:18px;border:1.5px solid #e2e8f0;background:linear-gradient(180deg,#ffffff,#f8fafc);box-shadow:0 5px 0 #cbd5e1;padding:13px;transition:border-color .15s}",
    ".ls-sub-b #subs .card.ls-sub-hi{border-color:#f59e0b;background:linear-gradient(180deg,#fffbeb,#fef3c7);box-shadow:0 5px 0 #f59e0b}",
    ".ls-sub-b #subs .btn-p{width:100%;min-height:44px;border-radius:14px;font-weight:900;background:linear-gradient(180deg,#14b8a6,#0f766e);box-shadow:0 4px 0 #0b524c}",
    ".ls-sub-free-btn{width:100%;margin-top:12px;min-height:48px;border:none;border-radius:16px;font-family:inherit;font-size:.98rem;font-weight:900;color:#831843;cursor:pointer;background:linear-gradient(180deg,#fdf2f8,#fbcfe8);box-shadow:0 5px 0 #ec4899;display:flex;align-items:center;justify-content:center;gap:8px}",
    ".ls-sub-free-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #ec4899}",
    ".ls-sub-foot{margin-top:12px;padding-top:10px;border-top:1px solid #e2e8f0;font-size:.8rem;color:#475569;text-align:center}",

    ".ls-free-grades{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}",
    ".ls-fg-btn{padding:10px 6px;border:none;border-radius:14px;font-family:inherit;font-weight:900;font-size:.86rem;cursor:pointer;color:#0f172a;background:linear-gradient(180deg,#f8fafc,#e2e8f0);box-shadow:0 4px 0 #cbd5e1}",
    ".ls-fg-btn.active{color:#fff;background:linear-gradient(180deg,#14b8a6,#0f766e);box-shadow:0 4px 0 #0b524c}",
    ".ls-free-subj{padding:12px;border-radius:18px;background:#fff;border:1.5px solid #e2e8f0;box-shadow:0 4px 0 #e2e8f0;margin-bottom:10px}",
    ".ls-free-sh{display:flex;align-items:center;gap:8px;margin-bottom:8px}",
    ".ls-free-sh img{width:30px;height:30px;object-fit:contain}",
    ".ls-free-sh strong{font-size:.96rem;color:#0f172a}",
    ".ls-free-acts{display:flex;flex-wrap:wrap;gap:6px}",
    ".ls-free-act{flex:1 1 95px;padding:9px 8px;border:none;border-radius:13px;font-family:inherit;font-size:.8rem;font-weight:800;cursor:pointer;color:#0f172a;background:linear-gradient(180deg,#f0fdfa,#ccfbf1);box-shadow:0 3px 0 #5eead4}",
    ".ls-free-act:active{transform:translateY(2px)}",

    ".ls-acc-abo-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;border:none;border-radius:16px;font-family:inherit;font-size:.94rem;font-weight:900;color:#451a03;cursor:pointer;background:linear-gradient(180deg,#fef08a,#f59e0b);box-shadow:0 5px 0 #b45309}",
    ".ls-acc-abo-btn img{width:24px;height:24px;object-fit:contain}",
    "#btnFree,#freeList,#freeBox{display:none !important}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById("ls-home-ny-css")) return;
    const s = document.createElement("style");
    s.id = "ls-home-ny-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function ensureHeaderBadge() {
    const badges = document.querySelector("header .badges");
    if (!badges || document.getElementById("lsNyHdrBadge")) return;
    const sp = document.createElement("span");
    sp.id = "lsNyHdrBadge";
    sp.className = "ls-ny-badge";
    sp.textContent = "✨ 2027";
    badges.insertBefore(sp, badges.firstChild);
  }

  function createModal(id, icon, titleKey, subKey) {
    let m = document.getElementById(id);
    if (m) return m;
    m = document.createElement("div");
    m.id = id;
    m.className = "ls-sub-modal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="ls-sub-card">' +
        '<div class="ls-sub-h">' +
          '<img src="' + icon + '" alt="">' +
          '<div class="ls-sub-tt"><strong id="' + id + 'T"></strong><span id="' + id + 'S"></span></div>' +
          '<button type="button" id="' + id + 'X" aria-label="Schließen">✕</button>' +
        '</div>' +
        '<div class="ls-sub-b" id="' + id + 'B"></div>' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) closeModal(id); });
    m.querySelector("#" + id + "X").onclick = function () { closeModal(id); };
    m.dataset.tKey = titleKey || "";
    m.dataset.sKey = subKey || "";
    return m;
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.dir = (lang() === "ar" || lang() === "fa") ? "rtl" : "ltr";
    if (m.dataset.tKey) m.querySelector("#" + id + "T").textContent = tx(m.dataset.tKey);
    if (m.dataset.sKey) m.querySelector("#" + id + "S").textContent = tx(m.dataset.sKey);
    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    if (typeof window.LS_UNLOCK_SCROLL === "function") window.LS_UNLOCK_SCROLL();
    else {
      const any = document.querySelector(".ls-sub-modal.open, .sp-modal.open");
      if (!any) { document.documentElement.classList.remove("sp-lock"); document.body.classList.remove("sp-lock"); }
    }
    return true;
  }

  // ---------------- Subscription Modal (#subModal) ----------------
  function ensureSubModal() {
    const m = createModal("subModal", "img/home/abo.webp", "subModalTitle", "subModalSub");
    const body = m.querySelector("#subModalB");
    const subsEl = document.getElementById("subs");
    if (subsEl && !body.contains(subsEl)) {
      const oldPanel = subsEl.closest(".panel");
      body.appendChild(subsEl);
      const freeBtn = document.createElement("button");
      freeBtn.type = "button";
      freeBtn.id = "lsSubFreeBtn";
      freeBtn.className = "ls-sub-free-btn";
      freeBtn.textContent = tx("subFreeBtn");
      freeBtn.onclick = function () { closeSubModal(); };
      body.appendChild(freeBtn);

      const foot = document.createElement("div");
      foot.className = "ls-sub-foot";
      if (oldPanel) {
        oldPanel.querySelectorAll("p").forEach(function (p) { foot.appendChild(p); });
        oldPanel.style.display = "none";
      }
      body.appendChild(foot);
    }
    return m;
  }

  function openSubModal(highlightGrade) {
    const m = ensureSubModal();
    const fb = document.getElementById("lsSubFreeBtn");
    if (fb) fb.textContent = tx("subFreeBtn");
    const cards = m.querySelectorAll("#subs .card");
    cards.forEach(function (c, i) { c.classList.toggle("ls-sub-hi", Number(highlightGrade) === i + 1); });
    openModal("subModal");
    if (highlightGrade && cards[highlightGrade - 1]) {
      setTimeout(function () { try { cards[highlightGrade - 1].scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {} }, 80);
    }
  }
  function closeSubModal() { return closeModal("subModal"); }
  window.LS_OPEN_SUB_MODAL = openSubModal;
  window.LS_CLOSE_SUB_MODAL = closeSubModal;
  window.LS_SUB_MODAL_OPEN = function () { const m = document.getElementById("subModal"); return !!(m && m.classList.contains("open")); };

  // ---------------- Free Trial Modal (#freeModal) ----------------
  function openFreeModal() {
    const m = createModal("freeModal", "img/home/free.webp", "freeModalTitle", "freeModalSub");
    renderFreeModalBody();
    openModal("freeModal");
  }
  // Subject display name in the current language (EXT.subjects order: Mathe, Deutsch, Englisch, HSU)
  function subjLabel(sj) {
    const order = ["Mathe", "Deutsch", "Englisch", "HSU"];
    const i = order.indexOf(sj);
    const e = (window.LSExt && window.LSExt()) || {};
    return (i >= 0 && e.subjects && e.subjects[i]) ? e.subjects[i] : sj;
  }
  function renderFreeModalBody() {
    const body = document.getElementById("freeModalB");
    if (!body) return;
    const g = getGrade();
    const subjs = ["Deutsch", "Mathe", "HSU", "Englisch"];
    let html = '<div class="ls-free-grades">' + [1, 2, 3, 4].map(function (k) {
      return '<button type="button" class="ls-fg-btn' + (k === g ? " active" : "") + '" data-frg="' + k + '">' + esc(tx("gradeChip")) + ' ' + k + '</button>';
    }).join("") + '</div>';
    subjs.forEach(function (s) {
      html += '<div class="ls-free-subj">' +
        '<div class="ls-free-sh"><img src="img/games/subj-' + s.toLowerCase() + '.webp" alt=""><strong>' + esc(subjLabel(s)) + ' • ' + esc(tx("gradeChip")) + ' ' + g + '</strong></div>' +
        '<div class="ls-free-acts">' +
          '<button type="button" class="ls-free-act" data-fr-act="sheet|' + s + '|' + g + '">' + esc(tx("freeSheetBtn")) + '</button>' +
          '<button type="button" class="ls-free-act" data-fr-act="test|' + s + '|' + g + '">' + esc(tx("freeTestBtn")) + '</button>' +
          '<button type="button" class="ls-free-act" data-fr-act="game|' + s + '|' + g + '">' + esc(tx("freeGameBtn")) + '</button>' +
        '</div></div>';
    });
    body.innerHTML = html;
    body.querySelectorAll("[data-frg]").forEach(function (b) {
      b.onclick = function () { setGrade(Number(b.dataset.frg)); renderFreeModalBody(); };
    });
    body.querySelectorAll("[data-fr-act]").forEach(function (b) {
      b.onclick = function () {
        const parts = b.dataset.frAct.split("|");
        closeModal("freeModal");
        if (typeof window.LS_LAUNCH_FREE === "function") window.LS_LAUNCH_FREE(parts[0], parts[1], Number(parts[2]));
      };
    });
  }
  window.LS_OPEN_FREE_MODAL = openFreeModal;

  // ---------------- Reminder Modal (#remModal) & Parents Modal (#parentsModal) ----------------
  function openRemModal() {
    const m = createModal("remModal", "img/home/reminder.webp", "tileReminder", "tileReminderSub");
    const body = m.querySelector("#remModalB");
    const card = document.getElementById("v7ReminderCard");
    if (card && !body.contains(card)) {
      card.style.display = "block";
      body.appendChild(card);
    }
    openModal("remModal");
  }
  function openParentsModal() {
    const m = createModal("parentsModal", "img/home/parents.webp", "tileParents", "tileParentsSub");
    const body = m.querySelector("#parentsModalB");
    const par = document.getElementById("parents");
    if (par && !body.contains(par)) {
      par.style.display = "block";
      body.appendChild(par);
    }
    openModal("parentsModal");
  }

  // ---------------- Build Clean Home Layout (Zero Duplication!) ----------------
  function renderHeroGrades() {
    const row = document.getElementById("lsHeroGrades");
    if (!row) return;
    const cur = getGrade();
    row.innerHTML = [1, 2, 3, 4].map(function (g) {
      const ok = hasAccess(g);
      return '<button type="button" class="ls-hg' + (cur === g ? " active" : "") + '" data-hg="' + g + '">' +
        '<b>' + g + '</b><span>' + esc(tx("gradeChip")) + ' ' + g + (ok ? " ✓" : "") + '</span></button>';
    }).join("");
    row.querySelectorAll("[data-hg]").forEach(function (b) {
      b.onclick = function () { setGrade(Number(b.dataset.hg)); };
    });
  }

  function updateContinueCard() {
    const st = (window.LSProfile && window.LSProfile.getState) ? window.LSProfile.getState() : { level: 1, xp: 0, stars: 0, pct: 0 };
    const name = (window.LSProfile && window.LSProfile.getDisplayName) ? window.LSProfile.getDisplayName() : "";
    const wt = document.getElementById("lsWelcomeT");
    if (wt) wt.textContent = name ? tx("welcome").replace("{name}", name) : tx("welcomeGuest");
    const ct = document.getElementById("lsContT");
    if (ct) ct.textContent = tx("continueTitle");
    const cs = document.getElementById("lsContS");
    if (cs) cs.textContent = tx("continueSub").replace("{lv}", st.level).replace("{xp}", st.xp).replace("{st}", st.stars);
    const cb = document.getElementById("lsContBar");
    if (cb) cb.style.width = (st.pct || 0) + "%";
    const cbtn = document.getElementById("lsContBtn");
    if (cbtn) cbtn.textContent = tx("continueBtn");
  }
  window.LS_UPDATE_HOME_PROGRESS = updateContinueCard;

  function renderTexts() {
    const nyT = document.getElementById("lsNyT"); if (nyT) nyT.textContent = tx("nyBanner");
    const nyS = document.getElementById("lsNyS"); if (nyS) nyS.textContent = tx("nySub");
    const hs = document.getElementById("lsHeroS"); if (hs) hs.textContent = tx("heroSub");
    [["free", "tileFree", "tileFreeSub"], ["abo", "tileAbo", "tileAboSub"], ["rem", "tileReminder", "tileReminderSub"], ["par", "tileParents", "tileParentsSub"]].forEach(function (r) {
      const a = document.getElementById("lsTileT_" + r[0]); if (a) a.textContent = tx(r[1]);
      const b = document.getElementById("lsTileS_" + r[0]); if (b) b.textContent = tx(r[2]);
    });
    renderHeroGrades();
    updateContinueCard();
  }

  function buildHome() {
    const scroll = document.getElementById("lsHomeScroll");
    if (!scroll || document.getElementById("lsHomeV10")) return;
    ensureSubModal();

    const wrap = document.createElement("div");
    wrap.id = "lsHomeV10";
    wrap.innerHTML =
      '<div class="ls-ny-banner" id="lsNyBanner">' +
        '<span class="ls-ny-spark" aria-hidden="true">🎆</span>' +
        '<div style="flex:1;min-width:0"><strong id="lsNyT"></strong><span id="lsNyS"></span></div>' +
        '<span class="ls-ny-spark" aria-hidden="true">✨</span>' +
      '</div>' +
      '<section class="ls-hero3d">' +
        '<h2 id="lsWelcomeT"></h2>' +
        '<p id="lsHeroS"></p>' +
        '<div class="ls-hgrades" id="lsHeroGrades"></div>' +
      '</section>' +
      '<section class="ls-cont3d" id="lsContCard">' +
        '<div class="ls-cont-l">' +
          '<img src="img/fluffy/home-continue.webp" alt="">' +
          '<div style="min-width:0;flex:1"><strong id="lsContT"></strong><span id="lsContS"></span><div class="ls-cont-bar"><i id="lsContBar" style="width:0%"></i></div></div>' +
        '</div>' +
        '<button type="button" class="ls-cont-btn" id="lsContBtn"></button>' +
      '</section>' +
      '<section class="ls-tiles" aria-label="' + esc(window.LSUI ? window.LSUI.t("menu") : "Menü") + '">' +
        '<button type="button" class="ls-tile ls-t-free" data-htile="free"><img src="img/home/free.webp" alt=""><strong id="lsTileT_free"></strong><span id="lsTileS_free"></span></button>' +
        '<button type="button" class="ls-tile ls-t-abo" data-htile="abo"><img src="img/home/abo.webp" alt=""><strong id="lsTileT_abo"></strong><span id="lsTileS_abo"></span></button>' +
        '<button type="button" class="ls-tile ls-t-rem" data-htile="rem"><img src="img/home/reminder.webp" alt=""><strong id="lsTileT_rem"></strong><span id="lsTileS_rem"></span></button>' +
        '<button type="button" class="ls-tile ls-t-par" data-htile="par"><img src="img/home/parents.webp" alt=""><strong id="lsTileT_par"></strong><span id="lsTileS_par"></span></button>' +
      '</section>';

    // Hide inline panels that belong exclusively in their pop-up modals (zero duplication!)
    const parentsEl = document.getElementById("parents");
    if (parentsEl) parentsEl.style.display = "none";
    const gsiEl = document.getElementById("gsiPanel");
    if (gsiEl) gsiEl.style.display = "none";
    const revEl = document.getElementById("reviewPanel");
    if (revEl) revEl.style.display = "none";

    // Compact language selector bar
    const langSel = document.getElementById("lang");
    if (langSel) {
      const oldLangPanel = langSel.closest(".panel");
      if (oldLangPanel) {
        oldLangPanel.className = "ls-lang-bar";
        wrap.appendChild(oldLangPanel);
      }
    }

    scroll.insertBefore(wrap, scroll.firstChild);

    // Move v7ReminderCard out of inline home scroll as soon as it exists
    function hideInlineRem() {
      const rc = document.getElementById("v7ReminderCard");
      if (rc && !rc.closest("#remModal")) rc.style.display = "none";
    }
    hideInlineRem();
    setTimeout(hideInlineRem, 300);
    setTimeout(hideInlineRem, 1200);

    document.getElementById("lsContBtn").onclick = function () {
      const spBtn = document.querySelector('.nav button[data-t="games"]');
      if (spBtn) spBtn.click();
    };

    wrap.querySelectorAll("[data-htile]").forEach(function (btn) {
      btn.onclick = function () {
        const k = btn.dataset.htile;
        if (k === "free") openFreeModal();
        else if (k === "abo") { if (typeof window.LS_PARENT_GATE === "function") window.LS_PARENT_GATE(function () { openSubModal(); }); else openSubModal(); }
        else if (k === "rem") openRemModal();
        else if (k === "par") openParentsModal();
      };
    });
  }

  function wrapBack() {
    if (window.__lsHomeBackWrapped) return;
    window.__lsHomeBackWrapped = true;
    const prev = window.LernSchatzBack;
    window.LernSchatzBack = function () {
      if (closeModal("freeModal")) return true;
      if (closeModal("remModal")) return true;
      if (closeModal("parentsModal")) return true;
      if (closeSubModal()) return true;
      return typeof prev === "function" ? prev() : false;
    };
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal("freeModal"); closeModal("remModal"); closeModal("parentsModal"); closeSubModal();
      }
    });
  }

  function wrapBillingRefresh() {
    const ui = window.LernSchatzBillingUI;
    if (!ui || ui.__lsHomeWrapped) return;
    ui.__lsHomeWrapped = true;
    const orig = ui.refresh;
    if (typeof orig === "function") {
      ui.refresh = function () {
        const r = orig.apply(this, arguments);
        renderHeroGrades();
        return r;
      };
    }
  }

  function init() {
    injectCss();
    ensureHeaderBadge();
    buildHome();
    renderTexts();
    applyTheme();
    wrapBack();
    wrapBillingRefresh();

    window.addEventListener("lernschatz:langchange", renderTexts);
    window.addEventListener("lernschatz:authchange", updateContinueCard);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
