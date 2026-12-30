(function () {
  const STORAGE_KEY = "lernschatz_lang";
  const SUPPORTED = ["de", "en", "fr", "ro", "tr", "pl", "ru", "ar", "it", "es", "uk", "fa", "sr"];
  const RTL_LANGS = ["ar", "fa"];

  const TRANSLATIONS = {
    de: {
      langLabel: "Sprache",
      loadApp: "App laden",
      tabSheets: "Blätter",
      tabGames: "Spiele",
      tabTests: "Check-Tests",
      tabRiddles: "Rätsel",
      filterAll: "Alle",
      filterClasses: "Alle Klassen",
      classPrefix: "Klasse",
      parentHint: "Eltern-Tipp: Üben Sie kurz und regelmäßig – die Aufgaben bleiben auf Deutsch."
    },
    en: {
      langLabel: "Language",
      loadApp: "Load app",
      tabSheets: "Worksheets",
      tabGames: "Games",
      tabTests: "Check tests",
      tabRiddles: "Riddles",
      filterAll: "All",
      filterClasses: "All classes",
      classPrefix: "Class",
      parentHint: "Parent tip: Short, regular sessions work best – exercises stay in German."
    },
    fr: {
      langLabel: "Langue",
      loadApp: "App",
      tabSheets: "Fiches",
      tabGames: "Jeux",
      tabTests: "Tests",
      tabRiddles: "Énigmes",
      filterAll: "Tout",
      filterClasses: "Toutes les classes",
      classPrefix: "Classe",
      parentHint: "Conseil parents : de courtes séances régulières suffisent – les exercices restent en allemand."
    },
    ro: {
      langLabel: "Limbă",
      loadApp: "Aplicație",
      tabSheets: "Fișe",
      tabGames: "Jocuri",
      tabTests: "Teste",
      tabRiddles: "Ghicituri",
      filterAll: "Toate",
      filterClasses: "Toate clasele",
      classPrefix: "Clasa",
      parentHint: "Sfat pentru părinți: exersați scurt și constant – cerințele rămân în germană."
    },
    tr: {
      langLabel: "Dil",
      loadApp: "Uygulama",
      tabSheets: "Çalışmalar",
      tabGames: "Oyunlar",
      tabTests: "Testler",
      tabRiddles: "Bilmeceler",
      filterAll: "Tümü",
      filterClasses: "Tüm sınıflar",
      classPrefix: "Sınıf",
      parentHint: "Ebeveyn ipucu: Kısa ve düzenli çalışın – alıştırmalar Almanca kalır."
    },
    pl: {
      langLabel: "Język",
      loadApp: "Aplikacja",
      tabSheets: "Karty pracy",
      tabGames: "Gry",
      tabTests: "Testy",
      tabRiddles: "Zagadki",
      filterAll: "Wszystkie",
      filterClasses: "Wszystkie klasy",
      classPrefix: "Klasa",
      parentHint: "Wskazówka dla rodziców: ćwicz krótko i regularnie – zadania zostają po niemiecku."
    },
    ru: {
      langLabel: "Язык",
      loadApp: "Приложение",
      tabSheets: "Задания",
      tabGames: "Игры",
      tabTests: "Тесты",
      tabRiddles: "Загадки",
      filterAll: "Все",
      filterClasses: "Все классы",
      classPrefix: "Класс",
      parentHint: "Совет родителям: занимайтесь понемногу и регулярно – задания остаются на немецком."
    },
    ar: {
      langLabel: "اللغة",
      loadApp: "التطبيق",
      tabSheets: "أوراق عمل",
      tabGames: "ألعاب",
      tabTests: "اختبارات",
      tabRiddles: "ألغاز",
      filterAll: "الكل",
      filterClasses: "كل الصفوف",
      classPrefix: "الصف",
      parentHint: "نصيحة للأهل: تدريب قصير ومنتظم يكفي – التمارين تبقى بالألمانية."
    },
    it: {
      langLabel: "Lingua",
      loadApp: "App",
      tabSheets: "Schede",
      tabGames: "Giochi",
      tabTests: "Test",
      tabRiddles: "Indovinelli",
      filterAll: "Tutti",
      filterClasses: "Tutte le classi",
      classPrefix: "Classe",
      parentHint: "Consiglio genitori: sessioni brevi e regolari – gli esercizi restano in tedesco."
    },
    es: {
      langLabel: "Idioma",
      loadApp: "App",
      tabSheets: "Fichas",
      tabGames: "Juegos",
      tabTests: "Pruebas",
      tabRiddles: "Adivinanzas",
      filterAll: "Todo",
      filterClasses: "Todas las clases",
      classPrefix: "Clase",
      parentHint: "Consejo para padres: practica poco y a menudo – los ejercicios siguen en alemán."
    },
    uk: {
      langLabel: "Мова",
      loadApp: "Додаток",
      tabSheets: "Завдання",
      tabGames: "Ігри",
      tabTests: "Тести",
      tabRiddles: "Загадки",
      filterAll: "Усі",
      filterClasses: "Усі класи",
      classPrefix: "Клас",
      parentHint: "Порада батькам: займайтеся коротко й регулярно – завдання залишаються німецькою."
    },
    fa: {
      langLabel: "زبان",
      loadApp: "برنامه",
      tabSheets: "برگه‌ها",
      tabGames: "بازی‌ها",
      tabTests: "آزمون‌ها",
      tabRiddles: "چیستان",
      filterAll: "همه",
      filterClasses: "همه پایه‌ها",
      classPrefix: "پایه",
      parentHint: "نکته برای والدین: تمرین کوتاه و منظم کافی است – تمرین‌ها به آلمانی می‌مانند."
    },
    sr: {
      langLabel: "Језик",
      loadApp: "Апликација",
      tabSheets: "Листови",
      tabGames: "Игре",
      tabTests: "Тестови",
      tabRiddles: "Загонетке",
      filterAll: "Све",
      filterClasses: "Сви разреди",
      classPrefix: "Разред",
      parentHint: "Савет за родитеље: вежбајте кратко и редовно – задаци остају на немачком."
    }
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "de").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : "de";
  }

  function t(key, vars = {}) {
    const lang = getLang();
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
    let str = dict[key] ?? TRANSLATIONS.de[key] ?? key;
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replace(`{${k}}`, String(v));
    });
    return str;
  }

  function applyDirection(lang) {
    const isRtl = RTL_LANGS.includes(lang);
    document.querySelectorAll("[data-i18n-dir]").forEach((el) => {
      el.setAttribute("dir", isRtl ? "rtl" : "ltr");
    });
    document.querySelectorAll("[data-keep-ltr]").forEach((el) => {
      el.setAttribute("dir", "ltr");
    });
  }

  function applyTranslations() {
    const lang = getLang();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const n = el.getAttribute("data-i18n-n");
      el.textContent = t(key, n !== null ? { n } : {});
    });
    applyDirection(lang);
    const select = document.getElementById("langSelect");
    if (select) select.value = lang;
  }

  function setLang(lang) {
    const next = SUPPORTED.includes(lang) ? lang : "de";
    localStorage.setItem(STORAGE_KEY, next);
    applyTranslations();
    window.dispatchEvent(new CustomEvent("lernschatz:langchange", { detail: { lang: next } }));
  }

  function mountSelector(containerId = "langSlot") {
    const slot = document.getElementById(containerId);
    if (!slot || document.getElementById("langSelect")) return;

    const select = document.createElement("select");
    select.id = "langSelect";
    select.setAttribute("aria-label", t("langLabel"));
    select.style.cssText = "padding:4px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:#fff;color:#0f172a;font-weight:600;";

    [
      ["de", "DE"],
      ["en", "EN"],
      ["fr", "FR"],
      ["ro", "RO"],
      ["tr", "TR"],
      ["pl", "PL"],
      ["ru", "RU"],
      ["ar", "AR"],
      ["it", "IT"],
      ["es", "ES"],
      ["uk", "UK"],
      ["fa", "FA"],
      ["sr", "SR"]
    ].forEach(([code, label]) => {
      const opt = document.createElement("option");
      opt.value = code;
      opt.textContent = label;
      select.appendChild(opt);
    });

    select.value = getLang();
    select.addEventListener("change", (e) => setLang(e.target.value));
    slot.appendChild(select);
  }

  window.LernSchatzI18n = { t, getLang, setLang, applyTranslations, mountSelector, SUPPORTED };

  document.addEventListener("DOMContentLoaded", () => {
    mountSelector();
    applyTranslations();
  });
})();
