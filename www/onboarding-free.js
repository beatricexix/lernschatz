(function () {
  "use strict";
  // LernSchatz v10: Google Play Families-compliant Onboarding, Parent Gate, Elternbereich & Free Trial Allowlist.
  // Billing logic, Google Sign-In logic/client IDs, and hasGradeAccess stay 100% untouched.

  const TERMS_KEY = "ls_terms_consent_v1";
  const SETUP_KEY = "ls_profile_setup_v1";
  const LOCAL_PROF_KEY = "ls_local_profile_v1";
  const FREE_GRADE_KEY = "ls_free_grade_v1";

  const AVATARS = [
    { id: "av1", img: "img/home/account.webp", bg: "linear-gradient(135deg,#e0f2fe,#bae6fd)" },
    { id: "av2", img: "img/fluffy/avatar-fox.webp", bg: "linear-gradient(135deg,#fef3c7,#fde68a)" },
    { id: "av3", img: "img/fluffy/avatar-owl.webp", bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)" },
    { id: "av4", img: "img/fluffy/avatar-bear.webp", bg: "linear-gradient(135deg,#fee2e2,#fecaca)" },
    { id: "av5", img: "img/fluffy/avatar-bunny.webp", bg: "linear-gradient(135deg,#dcfce7,#bbf7d0)" },
    { id: "av6", img: "img/fluffy/avatar-dino.webp", bg: "linear-gradient(135deg,#f3e8ff,#e9d5ff)" }
  ];

  const T = {
    de: {
      onbTitle: "Dein Lern-Profil", onbSub: "Wähle einen Spitznamen und deinen 3D-Avatar",
      nameLabel: "Dein Spitzname", namePh: "z. B. Sternchen, Fuchs oder Entdecker",
      privacyHint: "Hinweis: Bitte keinen echten Namen, keine Adresse und keine Schule eingeben. Wird nur lokal auf diesem Gerät gespeichert.",
      pickAv: "Wähle deinen 3D-Avatar", contBtn: "Los geht’s →", saveBtn: "Speichern",
      freeBadge: "🎁 Gratis",
      gateTitle: "Elternbereich", gateSub: "Kurze Rechenaufgabe für Erwachsene",
      gatePrompt: "Bitte löse diese Aufgabe, um fortzufahren:",
      gatePh: "Ergebnis eingeben", gateCheck: "Prüfen", gateWrong: "Nicht ganz richtig – neue Aufgabe!",
      elternTitle: "Elternbereich", elternSub: "Konto, Abo-Verwaltung & Prüfcode",
      signOutBtn: "Abmelden", delProfBtn: "🗑️ Lokales Profil löschen",
      delConfirm: "Lokales Profil, Spitzname und alle lokalen XP/Levels wirklich löschen?",
      delDone: "Lokales Profil gelöscht.", manageSub: "Abo kündigen / verwalten (Google Play)",
      continueFree: "Kostenlos weitermachen",
      autoRenewNote: "Monatliches Abo, verlängert sich automatisch und ist jederzeit in Google Play kündbar. Kauf nur durch Eltern."
    },
    en: {
      onbTitle: "Your Learning Profile", onbSub: "Pick a nickname and your 3D avatar",
      nameLabel: "Your nickname", namePh: "e.g. Star, Fox or Explorer",
      privacyHint: "Note: Please do not enter your real name, address, or school. Stored locally on this device only.",
      pickAv: "Pick your 3D avatar", contBtn: "Let’s go →", saveBtn: "Save",
      freeBadge: "🎁 Free",
      gateTitle: "Parents’ Area", gateSub: "Quick adult check",
      gatePrompt: "Please solve this question to continue:",
      gatePh: "Enter answer", gateCheck: "Verify", gateWrong: "Not quite right – try a new question!",
      elternTitle: "Parents’ Area", elternSub: "Account, Subscription & Review code",
      signOutBtn: "Sign out", delProfBtn: "🗑️ Delete local profile",
      delConfirm: "Delete local profile, nickname, and all local XP/levels?",
      delDone: "Local profile deleted.", manageSub: "Manage / cancel subscription (Google Play)",
      continueFree: "Continue for free",
      autoRenewNote: "Monthly subscription, auto-renews monthly, cancel anytime in Google Play. Purchases for parents only."
    },
    fr: {
      onbTitle: "Ton profil", onbSub: "Choisis un pseudo et ton avatar 3D",
      nameLabel: "Ton pseudo", namePh: "ex. Étoile, Renard",
      privacyHint: "Merci de ne pas saisir ton vrai nom, ton adresse ni ton école. Stocké uniquement sur cet appareil.",
      pickAv: "Choisis ton avatar 3D", contBtn: "C’est parti →", saveBtn: "Enregistrer",
      freeBadge: "🎁 Gratuit",
      gateTitle: "Espace parents", gateSub: "Vérification adulte",
      gatePrompt: "Résous cette opération pour continuer :",
      gatePh: "Réponse", gateCheck: "Vérifier", gateWrong: "Incorrect – nouvelle question !",
      elternTitle: "Espace parents", elternSub: "Compte, abonnement et code",
      signOutBtn: "Déconnexion", delProfBtn: "🗑️ Supprimer le profil local",
      delConfirm: "Supprimer le profil local, le pseudo et tous les XP/niveaux ?",
      delDone: "Profil local supprimé.", manageSub: "Gérer / résilier l’abonnement (Google Play)",
      continueFree: "Continuer gratuitement",
      autoRenewNote: "Abonnement mensuel à renouvellement automatique, résiliable à tout moment sur Google Play."
    },
    ro: {
      onbTitle: "Profilul tău", onbSub: "Alege o poreclă și avatarul tău 3D",
      nameLabel: "Porecla ta", namePh: "ex. Steluță, Vulpiță sau Explorator",
      privacyHint: "Notă: Nu introduce numele real, adresa sau școala. Se salvează doar local pe acest dispozitiv.",
      pickAv: "Alege avatarul tău 3D", contBtn: "Începe →", saveBtn: "Salvează",
      freeBadge: "🎁 Gratis",
      gateTitle: "Zona pentru părinți", gateSub: "Verificare rapidă pentru adulți",
      gatePrompt: "Rezolvă această înmulțire pentru a continua:",
      gatePh: "Introdu rezultatul", gateCheck: "Verifică", gateWrong: "Incorect – întrebare nouă!",
      elternTitle: "Zona pentru părinți", elternSub: "Cont, abonament și cod de verificare",
      signOutBtn: "Deconectare", delProfBtn: "🗑️ Șterge profilul local",
      delConfirm: "Ștergi profilul local, porecla și toate punctele XP/nivelurile?",
      delDone: "Profilul local a fost șters.", manageSub: "Gestionează / anulează abonamentul (Google Play)",
      continueFree: "Continuă gratuit",
      autoRenewNote: "Abonament lunar cu reînnoire automată, anulabil oricând în Google Play. Achiziții doar pentru părinți."
    },
    tr: {
      onbTitle: "Öğrenme Profilin", onbSub: "Bir takma ad ve 3D avatar seç",
      nameLabel: "Takma adın", namePh: "örn. Yıldız, Tilki",
      privacyHint: "Not: Lütfen gerçek ad, adres veya okul yazma. Yalnızca bu cihazda saklanır.",
      pickAv: "3D avatarını seç", contBtn: "Başla →", saveBtn: "Kaydet",
      freeBadge: "🎁 Ücretsiz",
      gateTitle: "Veli Alanı", gateSub: "Yetişkin doğrulaması",
      gatePrompt: "Devam etmek için bu işlemi çöz:",
      gatePh: "Sonucu gir", gateCheck: "Doğrula", gateWrong: "Yanlış – yeni soru!",
      elternTitle: "Veli Alanı", elternSub: "Hesap, abonelik ve inceleme kodu",
      signOutBtn: "Çıkış yap", delProfBtn: "🗑️ Yerel profili sil",
      delConfirm: "Yerel profil, takma ad ve tüm XP/seviyeler silinsin mi?",
      delDone: "Yerel profil silindi.", manageSub: "Aboneliği yönet / iptal et (Google Play)",
      continueFree: "Ücretsiz devam et",
      autoRenewNote: "Aylık otomatik yenilenen abonelik, Google Play’den istediğin zaman iptal edilebilir."
    },
    pl: {
      onbTitle: "Twój profil", onbSub: "Wybierz pseudonim i awatar 3D",
      nameLabel: "Twój pseudonim", namePh: "np. Gwiazdka, Lis",
      privacyHint: "Uwaga: Nie podawaj prawdziwego imienia, adresu ani szkoły. Zapisywane tylko lokalnie.",
      pickAv: "Wybierz awatar 3D", contBtn: "Zaczynamy →", saveBtn: "Zapisz",
      freeBadge: "🎁 Gratis",
      gateTitle: "Strefa rodzica", gateSub: "Szybka weryfikacja dorosłego",
      gatePrompt: "Rozwiąż zadanie, aby kontynuować:",
      gatePh: "Wpisz wynik", gateCheck: "Sprawdź", gateWrong: "Niepoprawnie – nowe pytanie!",
      elternTitle: "Strefa rodzica", elternSub: "Konto, subskrypcja i kod",
      signOutBtn: "Wyloguj", delProfBtn: "🗑️ Usuń profil lokalny",
      delConfirm: "Usunąć profil lokalny, pseudonim i wszystkie XP/poziomy?",
      delDone: "Profil lokalny usunięty.", manageSub: "Zarządzaj / anuluj subskrypcję (Google Play)",
      continueFree: "Kontynuuj za darmo",
      autoRenewNote: "Subskrypcja miesięczna z automatycznym odnawianiem, anuluj w dowolnym momencie w Google Play."
    },
    ru: {
      onbTitle: "Твой профиль", onbSub: "Выбери прозвище и 3D-аватар",
      nameLabel: "Твоё прозвище", namePh: "напр. Звёздочка, Лис",
      privacyHint: "Не вводи настоящее имя, адрес или школу. Сохраняется только локально на устройстве.",
      pickAv: "Выбери 3D-аватар", contBtn: "Начать →", saveBtn: "Сохранить",
      freeBadge: "🎁 Бесплатно",
      gateTitle: "Для родителей", gateSub: "Проверка для взрослых",
      gatePrompt: "Решите задачу, чтобы продолжить:",
      gatePh: "Введите ответ", gateCheck: "Проверить", gateWrong: "Неверно — новая задача!",
      elternTitle: "Для родителей", elternSub: "Аккаунт, подписка и код",
      signOutBtn: "Выйти", delProfBtn: "🗑️ Удалить локальный профиль",
      delConfirm: "Удалить локальный профиль, имя и все XP/уровни?",
      delDone: "Локальный профиль удалён.", manageSub: "Управление / отмена подписки (Google Play)",
      continueFree: "Продолжить бесплатно",
      autoRenewNote: "Ежемесячная подписка с автопродлением, отмена в любое время в Google Play."
    },
    ar: {
      onbTitle: "ملفك التعليمي", onbSub: "اختر لقباً وصورة ثلاثية الأبعاد",
      nameLabel: "لقبك", namePh: "مثال: نجم، مستكشف",
      privacyHint: "ملاحظة: لا تكتب اسمك الحقيقي أو عنوانك أو مدرستك. يُحفظ محلياً فقط.",
      pickAv: "اختر صورتك ثلاثية الأبعاد", contBtn: "ابدأ ←", saveBtn: "حفظ",
      freeBadge: "🎁 مجاني",
      gateTitle: "قسم الوالدين", gateSub: "تحقق سريع للبالغين",
      gatePrompt: "حل هذه المسألة للمتابعة:",
      gatePh: "أدخل الناتج", gateCheck: "تحقق", gateWrong: "غير صحيح – سؤال جديد!",
      elternTitle: "قسم الوالدين", elternSub: "الحساب، الاشتراك ورمز المراجعة",
      signOutBtn: "تسجيل الخروج", delProfBtn: "🗑️ حذف الملف المحلي",
      delConfirm: "هل تريد حذف الملف المحلي واللقب وكل النقاط والمستويات؟",
      delDone: "تم حذف الملف المحلي.", manageSub: "إدارة / إلغاء الاشتراك (Google Play)",
      continueFree: "المتابعة مجاناً",
      autoRenewNote: "اشتراك شهري يتجدد تلقائياً ويمكن إلغاؤه في أي وقت عبر Google Play."
    },
    it: {
      onbTitle: "Il tuo profilo", onbSub: "Scegli un soprannome e un avatar 3D",
      nameLabel: "Il tuo soprannome", namePh: "es. Stella, Volpe",
      privacyHint: "Nota: non inserire nome reale, indirizzo o scuola. Salvato solo su questo dispositivo.",
      pickAv: "Scegli il tuo avatar 3D", contBtn: "Inizia →", saveBtn: "Salva",
      freeBadge: "🎁 Gratis",
      gateTitle: "Area genitori", gateSub: "Verifica adulti",
      gatePrompt: "Risolvi questa operazione per continuare:",
      gatePh: "Risultato", gateCheck: "Verifica", gateWrong: "Non corretto – nuova domanda!",
      elternTitle: "Area genitori", elternSub: "Account, abbonamento e codice",
      signOutBtn: "Esci", delProfBtn: "🗑️ Elimina profilo locale",
      delConfirm: "Eliminare profilo locale, nome e tutti gli XP/livelli?",
      delDone: "Profilo locale eliminato.", manageSub: "Gestisci / disdici abbonamento (Google Play)",
      continueFree: "Continua gratis",
      autoRenewNote: "Abbonamento mensile con rinnovo automatico, disdicibile in qualsiasi momento su Google Play."
    },
    es: {
      onbTitle: "Tu perfil", onbSub: "Elige un apodo y tu avatar 3D",
      nameLabel: "Tu apodo", namePh: "ej. Estrella, Zorro",
      privacyHint: "Aviso: no escribas tu nombre real, dirección ni colegio. Solo se guarda en este dispositivo.",
      pickAv: "Elige tu avatar 3D", contBtn: "¡Vamos! →", saveBtn: "Guardar",
      freeBadge: "🎁 Gratis",
      gateTitle: "Zona para padres", gateSub: "Verificación de adultos",
      gatePrompt: "Resuelve esta multiplicación para continuar:",
      gatePh: "Respuesta", gateCheck: "Comprobar", gateWrong: "Incorrecto – ¡nueva pregunta!",
      elternTitle: "Zona para padres", elternSub: "Cuenta, suscripción y código",
      signOutBtn: "Cerrar sesión", delProfBtn: "🗑️ Borrar perfil local",
      delConfirm: "¿Borrar el perfil local, el apodo y todos los XP/niveles?",
      delDone: "Perfil local borrado.", manageSub: "Gestionar / cancelar suscripción (Google Play)",
      continueFree: "Continuar gratis",
      autoRenewNote: "Suscripción mensual con renovación automática, cancelable en cualquier momento en Google Play."
    },
    uk: {
      onbTitle: "Твій профіль", onbSub: "Обери нікнейм і 3D-аватар",
      nameLabel: "Твій нікнейм", namePh: "напр. Зірочка, Лис",
      privacyHint: "Не вводь справжнє ім’я, адресу чи школу. Зберігається лише локально на пристрої.",
      pickAv: "Обери 3D-аватар", contBtn: "Почати →", saveBtn: "Зберегти",
      freeBadge: "🎁 Безкоштовно",
      gateTitle: "Для батьків", gateSub: "Перевірка для дорослих",
      gatePrompt: "Розв’яжіть задачу, щоб продовжити:",
      gatePh: "Введіть відповідь", gateCheck: "Перевірити", gateWrong: "Неправильно — нове питання!",
      elternTitle: "Для батьків", elternSub: "Акаунт, підписка та код",
      signOutBtn: "Вийти", delProfBtn: "🗑️ Видалити локальний профіль",
      delConfirm: "Видалити локальний профіль, нікнейм і всі XP/рівні?",
      delDone: "Локальний профіль видалено.", manageSub: "Керування / скасування підписки (Google Play)",
      continueFree: "Продовжити безкоштовно",
      autoRenewNote: "Щомісячна підписка з автоподовженням, скасування будь-коли в Google Play."
    },
    fa: {
      onbTitle: "پروفایل آموزشی تو", onbSub: "یک نام مستعار و آواتار سه‌بعدی انتخاب کن",
      nameLabel: "نام مستعار تو", namePh: "مثلاً ستاره، روباه",
      privacyHint: "توجه: نام واقعی، آدرس یا مدرسه را وارد نکن. فقط روی این دستگاه ذخیره می‌شود.",
      pickAv: "آواتار سه‌بعدی را انتخاب کن", contBtn: "شروع", saveBtn: "ذخیره",
      freeBadge: "🎁 رایگان",
      gateTitle: "بخش والدین", gateSub: "تأیید بزرگسالان",
      gatePrompt: "برای ادامه این ضرب را حل کنید:",
      gatePh: "پاسخ را وارد کنید", gateCheck: "بررسی", gateWrong: "نادرست – سؤال جدید!",
      elternTitle: "بخش والدین", elternSub: "حساب، اشتراک و کد بررسی",
      signOutBtn: "خروج", delProfBtn: "🗑️ حذف پروفایل محلی",
      delConfirm: "پروفایل محلی، نام و همه امتیازها حذف شوند؟",
      delDone: "پروفایل محلی حذف شد.", manageSub: "مدیریت / لغو اشتراک (Google Play)",
      continueFree: "ادامه رایگان",
      autoRenewNote: "اشتراک ماهانه با تمدید خودکار، قابل لغو در هر زمان در Google Play."
    },
    sr: {
      onbTitle: "Tvoj profil", onbSub: "Izaberi nadimak i 3D avatar",
      nameLabel: "Tvoj nadimak", namePh: "npr. Zvezdica, Lisica",
      privacyHint: "Napomena: ne unosite pravo ime, adresu ni školu. Čuva se samo lokalno na uređaju.",
      pickAv: "Izaberi 3D avatar", contBtn: "Krenimo →", saveBtn: "Sačuvaj",
      freeBadge: "🎁 Besplatno",
      gateTitle: "Kutak za roditelje", gateSub: "Brza provera za odrasle",
      gatePrompt: "Rešite ovaj zadatak da biste nastavili:",
      gatePh: "Unesite rezultat", gateCheck: "Proveri", gateWrong: "Netačno – novo pitanje!",
      elternTitle: "Kutak za roditelje", elternSub: "Nalog, pretplata i kod",
      signOutBtn: "Odjavi se", delProfBtn: "🗑️ Obriši lokalni profil",
      delConfirm: "Obrisati lokalni profil, nadimak i sve XP/nivoe?",
      delDone: "Lokalni profil je obrisan.", manageSub: "Upravljaj / otkaži pretplatu (Google Play)",
      continueFree: "Nastavi besplatno",
      autoRenewNote: "Mesečna pretplata sa automatskim obnavljanjem, otkažite bilo kada u Google Play."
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
  function allowed(g) { try { return !!(window.LernSchatzBillingUI && window.LernSchatzBillingUI.hasGradeAccess(g)); } catch (_) { return false; } }
  function toast(m) {
    const e = document.getElementById("tst");
    if (!e) return;
    e.textContent = m;
    e.classList.add("show");
    clearTimeout(window.__tt);
    window.__tt = setTimeout(function () { e.classList.remove("show"); }, 2200);
  }
  function getFreeGrade() {
    try {
      const demo = Number(localStorage.getItem("ls_demo_grade_v1"));
      if (demo >= 1 && demo <= 4) return demo;
      const v = Number(localStorage.getItem(FREE_GRADE_KEY) || localStorage.getItem("ls_spiele_grade"));
      if (v >= 1 && v <= 4) return v;
    } catch (_) {}
    return 3;
  }

  function loadLocalProfile() {
    try {
      const raw = localStorage.getItem(LOCAL_PROF_KEY);
      if (raw) {
        const o = JSON.parse(raw);
        if (o && typeof o === "object") return { name: String(o.name || ""), avatar: String(o.avatar || "av1") };
      }
    } catch (_) {}
    return { name: "", avatar: "av1" };
  }
  function saveLocalProfile(p) {
    try {
      localStorage.setItem(LOCAL_PROF_KEY, JSON.stringify(p));
      localStorage.setItem(SETUP_KEY, "1");
    } catch (_) {}
  }
  function avatarObj(id) { return AVATARS.find(function (a) { return a.id === id; }) || AVATARS[0]; }

  window.LSLocalProfile = {
    get: loadLocalProfile,
    save: saveLocalProfile,
    avatarObj: avatarObj,
    avatars: AVATARS,
    openEditor: function () { openOnbProfileModal(true); }
  };

  function unlockScroll() {
    if (!document.querySelector(".ls-sub-modal.open, .sp-modal.open")) {
      document.documentElement.classList.remove("sp-lock");
      document.body.classList.remove("sp-lock");
    }
  }

  // =========================================================================
  // PARENT GATE MODAL (#parentGateModal) — Above-Grade-4 adult challenges
  // =========================================================================
  let gateCallback = null;
  let gateAns = 0;
  let gateWrongCount = 0;
  const GATE_WORDS_DE = [
    ["siebenunddreißig plus achtundzwanzig", 65],
    ["vierundvierzig plus neunundzwanzig", 73],
    ["dreiundfünfzig minus siebzehn", 36],
    ["achtundsechzig minus neunzehn", 49],
    ["sechsunddreißig plus siebenundvierzig", 83],
    ["zweiundsiebzig minus achtundzwanzig", 44],
    ["neunundvierzig plus vierunddreißig", 83],
    ["einundachtzig minus sechsunddreißig", 45],
    ["dreiundsechzig minus achtundzwanzig", 35],
    ["siebenundfünfzig plus sechsundzwanzig", 83]
  ];
  function newGateQuestion() {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      const a = 12 + Math.floor(Math.random() * 8); // 12..19
      const b = 12 + Math.floor(Math.random() * 6); // 12..17
      gateAns = a * b;
      return a + " × " + b + " = ?";
    }
    if (kind === 1) {
      const a = 42 + Math.floor(Math.random() * 48); // 42..89
      const b = 45 + Math.floor(Math.random() * 45); // 45..89
      const c = 14 + Math.floor(Math.random() * 26); // 14..39
      gateAns = a + b - c;
      return a + " + " + b + " − " + c + " = ?";
    }
    const pick = GATE_WORDS_DE[Math.floor(Math.random() * GATE_WORDS_DE.length)];
    gateAns = pick[1];
    return pick[0] + " = ?";
  }

  function openParentGate(onPass) {
    gateCallback = typeof onPass === "function" ? onPass : null;
    let m = document.getElementById("parentGateModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "parentGateModal";
      m.className = "ls-sub-modal";
      m.style.zIndex = "260";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.innerHTML =
        '<div class="ls-sub-card" style="max-width:420px">' +
          '<div class="ls-sub-h">' +
            '<img src="img/fluffy/ui-padlock.webp" alt="">' +
            '<div class="ls-sub-tt"><strong id="pgT"></strong><span id="pgS"></span></div>' +
            '<button type="button" id="pgX" aria-label="Schließen">✕</button>' +
          '</div>' +
          '<div class="ls-sub-b" id="pgB"></div>' +
        '</div>';
      document.body.appendChild(m);
      m.addEventListener("click", function (e) { if (e.target === m) closeParentGate(); });
      m.querySelector("#pgX").onclick = closeParentGate;
    }
    const qText = newGateQuestion();
    m.dir = (lang() === "ar" || lang() === "fa") ? "rtl" : "ltr";
    m.querySelector("#pgT").textContent = tx("gateTitle");
    m.querySelector("#pgS").textContent = tx("gateSub");
    const body = m.querySelector("#pgB");
    body.innerHTML =
      '<p class="ls-pg-prompt">' + esc(tx("gatePrompt")) + '</p>' +
      '<div class="ls-pg-q" id="pgQ">' + esc(qText) + '</div>' +
      '<input id="pgInp" class="ls-onb-inp" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="' + esc(tx("gatePh")) + '" style="text-align:center;font-size:1.3rem">' +
      '<p class="ls-pg-err" id="pgErr" style="display:none"></p>' +
      '<button type="button" class="ls-onb-go" id="pgGo" style="margin-top:12px">' + esc(tx("gateCheck")) + '</button>';

    gateWrongCount = 0;
    function check() {
      const inp = document.getElementById("pgInp");
      const raw = (inp ? inp.value : "").replace(/[^0-9-]/g, "").trim();
      const val = raw ? Number(raw) : NaN;
      if (val === gateAns) {
        gateWrongCount = 0;
        try { if (typeof window.LS_TRACK === "function") window.LS_TRACK("parental_gate_passed", { source: "parent_gate" }); } catch (_) {}
        const cb = gateCallback;
        closeParentGate();
        if (typeof cb === "function") setTimeout(cb, 80);
      } else {
        gateWrongCount++;
        const err = document.getElementById("pgErr");
        if (gateWrongCount >= 2) {
          gateWrongCount = 0;
          const qEl = document.getElementById("pgQ");
          if (qEl) qEl.textContent = newGateQuestion();
          if (err) { err.textContent = "Neue Aufgabe – bitte versuche es noch einmal."; err.style.display = "block"; }
        } else {
          if (err) { err.textContent = "Fast! Bitte versuche es noch einmal."; err.style.display = "block"; }
        }
        if (inp) { inp.value = ""; inp.focus(); }
      }
    }
    body.querySelector("#pgGo").onclick = check;
    body.querySelector("#pgInp").addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }
  function closeParentGate() {
    const m = document.getElementById("parentGateModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    gateCallback = null;
    unlockScroll();
    return true;
  }
  window.LS_PARENT_GATE = openParentGate;

  // =========================================================================
  // ELTERNBEREICH MODAL (#elternModal) — ONLY behind Parent Gate!
  // Contains: Google Sign-In (#gsiPanel), Abmelden, Lokales Profil löschen, Abo verwalten/kündigen, Prüfcode (#reviewPanel)
  // =========================================================================
  function openElternbereich() {
    let m = document.getElementById("elternModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "elternModal";
      m.className = "ls-sub-modal";
      m.style.zIndex = "250";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.innerHTML =
        '<div class="ls-sub-card">' +
          '<div class="ls-sub-h">' +
            '<img src="img/fluffy/ui-parent-gate.webp" alt="">' +
            '<div class="ls-sub-tt"><strong id="eltT"></strong><span id="eltS"></span></div>' +
            '<button type="button" id="eltX" aria-label="Schließen">✕</button>' +
          '</div>' +
          '<div class="ls-sub-b" id="eltB"></div>' +
        '</div>';
      document.body.appendChild(m);
      m.addEventListener("click", function (e) { if (e.target === m) closeElternbereich(); });
      m.querySelector("#eltX").onclick = closeElternbereich;
    }
    m.dir = (lang() === "ar" || lang() === "fa") ? "rtl" : "ltr";
    m.querySelector("#eltT").textContent = tx("elternTitle");
    m.querySelector("#eltS").textContent = tx("elternSub");

    const body = m.querySelector("#eltB");
    // Keep #gsiPanel / #reviewPanel alive: move them out before the body is rebuilt (they are moved back in below)
    ["gsiPanel", "reviewPanel"].forEach(function (id) {
      const p = document.getElementById(id);
      if (p && body.contains(p)) { p.style.display = "none"; document.body.appendChild(p); }
    });
    body.innerHTML =
      '<div id="eltGsiHost"></div>' +
      '<div class="ls-elt-acts">' +
        '<a href="https://play.google.com/store/account/subscriptions?package=com.lernschatz.app" data-ext="1" class="ls-elt-link" id="eltManageSub">⚙️ ' + esc(tx("manageSub")) + '</a>' +
        '<button type="button" class="ls-elt-danger" id="eltDelProf">' + esc(tx("delProfBtn")) + '</button>' +
      '</div>' +
      '<div id="eltRevHost" style="margin-top:12px"></div>';

    // Duplicate Google sign-in removed: the single "Mit Google anmelden" lives in the Cloud-Sync card (#eltCloudSyncHost).
    // #gsiPanel stays alive (hidden) so window.LernSchatzAuth keeps working.
    const gsi = document.getElementById("gsiPanel");
    if (gsi) { gsi.style.display = "none"; if (gsi.parentNode !== document.body) document.body.appendChild(gsi); }
    const rev = document.getElementById("reviewPanel");
    if (rev) { rev.style.display = "block"; body.querySelector("#eltRevHost").appendChild(rev); }

    body.querySelector("#eltDelProf").onclick = function () {
      if (!window.confirm(tx("delConfirm"))) return;
      try {
        localStorage.removeItem(LOCAL_PROF_KEY);
        window.LSAccountProgress.clearAll();
        localStorage.removeItem("ls_xp_v1");
        localStorage.removeItem(SETUP_KEY);
        localStorage.removeItem("lernschatz_review_until_v1");
        localStorage.removeItem("ls_spiele_grade");
        Object.keys(localStorage).filter(function (k) { return k.indexOf("ls_solve_v7_") === 0; }).forEach(function (k) { localStorage.removeItem(k); });
      } catch (_) {}
      if (window.LernSchatzAuth && typeof window.LernSchatzAuth.signOut === "function") {
        try {
          const st = window.LernSchatzAuth.getStatus && window.LernSchatzAuth.getStatus();
          if (st && st.signedIn) window.LernSchatzAuth.signOut();
        } catch (_) {}
      }
      if (window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.refreshReviewAccess === "function") {
        try { window.LernSchatzBillingUI.refreshReviewAccess(); } catch (_) {}
      }
      window.dispatchEvent(new CustomEvent("lernschatz:authchange", { detail: {} }));
      window.dispatchEvent(new CustomEvent("lernschatz:profilechange", { detail: { cleared: true } }));
      if (typeof window.LS_RENDER_GAMES === "function") window.LS_RENDER_GAMES();
      toast(tx("delDone"));
      closeElternbereich();
      // Show the nickname/avatar onboarding right away (no restart needed)
      onbChecked = false;
      maybeRunOnboarding();
    };

    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }
  function closeElternbereich() {
    const m = document.getElementById("elternModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    unlockScroll();
    return true;
  }
  window.LS_OPEN_ELTERN = function () { openParentGate(openElternbereich); };

  // =========================================================================
  // CALM FREE-LIMIT MINI-DIALOG (demo_limit_hit -> Parental Gate -> Paywall)
  // =========================================================================
  const DEMO_LIMIT_COPY = {
    worksheets: {
      title: "Dieser Bereich gehört zu LernSchatz Plus",
      text: "Du hast den Gratis-Bereich schon entdeckt. Möchtest du alle Themen freischalten?"
    },
    wissen: {
      title: "Dieser Bereich gehört zu LernSchatz Plus",
      text: "Du hast den Gratis-Bereich schon entdeckt. Möchtest du alle Themen freischalten?"
    },
    games: {
      title: "Dieser Bereich gehört zu LernSchatz Plus",
      text: "Du hast den Gratis-Bereich schon entdeckt. Möchtest du alle Themen freischalten?"
    },
    tests: {
      title: "Alle Proben & Übertritt-Tests",
      text: "Im Gratis-Bereich gibt es 1 Demo-Test. Mit LernSchatz Plus kannst du alle Proben üben."
    },
    pdf: {
      title: "Unbegrenzter PDF-Druck",
      text: "Die Demo-PDF ist kostenlos. Für alle Arbeitsblätter und Lösungen frag bitte deine Eltern."
    }
  };

  function closeDemoLimitModal() {
    const m = document.getElementById("lsDemoLimitModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    unlockScroll();
    return true;
  }

  function openDemoLimitModal(section, highlightGrade) {
    const sec = DEMO_LIMIT_COPY[section] ? section : "worksheets";
    const copy = DEMO_LIMIT_COPY[sec];
    try {
      if (window.LernSchatzAnalytics && typeof window.LernSchatzAnalytics.track === "function") {
        window.LernSchatzAnalytics.track("demo_limit_hit", { section: sec });
      }
    } catch (_) {}

    let m = document.getElementById("lsDemoLimitModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "lsDemoLimitModal";
      m.className = "ls-sub-modal ls-demo-limit-modal";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.innerHTML =
        '<div class="ls-sub-card ls-dlm-card">' +
          '<div class="ls-dlm-top">' +
            '<span class="ls-dlm-ico" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" width="26" height="26"><rect x="4.5" y="10.5" width="15" height="10" rx="3" fill="#ffe6b0" stroke="#b7791f" stroke-width="1.7"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" fill="none" stroke="#b7791f" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.4" r="1.6" fill="#b7791f"/></svg>' +
            '</span>' +
            '<button type="button" class="ls-dlm-x" id="lsDlmX" aria-label="Schließen">✕</button>' +
          '</div>' +
          '<h3 class="ls-dlm-title" id="lsDlmT"></h3>' +
          '<p class="ls-dlm-text" id="lsDlmP"></p>' +
          '<div class="ls-dlm-actions">' +
            '<button type="button" class="ls-dlm-pri" id="lsDlmPri">Für Eltern freischalten</button>' +
            '<button type="button" class="ls-dlm-sec" id="lsDlmSec">Weiter im Gratis-Bereich</button>' +
          '</div>' +
        '</div>';
      m.addEventListener("click", function (ev) { if (ev.target === m) closeDemoLimitModal(); });
      document.body.appendChild(m);
    }

    m.querySelector("#lsDlmT").textContent = copy.title;
    m.querySelector("#lsDlmP").textContent = copy.text;
    m.querySelector("#lsDlmX").onclick = closeDemoLimitModal;
    m.querySelector("#lsDlmSec").onclick = closeDemoLimitModal;
    m.querySelector("#lsDlmPri").onclick = function () {
      closeDemoLimitModal();
      const proceed = function () {
        if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(highlightGrade);
      };
      openParentGate(function () {
        try {
          if (window.LernSchatzAnalytics) window.LernSchatzAnalytics.track("parental_gate_passed", { target: "paywall" });
        } catch (_) {}
        proceed();
      });
    };

    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }
  window.LS_OPEN_DEMO_LIMIT_MODAL = openDemoLimitModal;
  window.LS_CLOSE_DEMO_LIMIT_MODAL = closeDemoLimitModal;

  // PDF demo limit guard: 1 permanent free demo PDF; 2nd PDF or Lösungen triggers calm PDF mini-dialog
  const DEMO_PDF_KEY = "ls_demo_pdf_used_v1";
  (function wrapPdfDownload() {
    function install() {
      if (window.__lsPdfGuarded || typeof window.LS_DL_PDF !== "function") return;
      const origDlPdf = window.LS_DL_PDF;
      window.LS_DL_PDF = function (sheetId, opts) {
        const sheets = Array.isArray(window.LS_SHEETS) ? window.LS_SHEETS : [];
        const sh = sheets.find(function (w) { return String(w.id) === String(sheetId); });
        const g = sh ? Number(sh.g) : getFreeGrade();
        if (!allowed(g)) {
          let used = "";
          try { used = localStorage.getItem(DEMO_PDF_KEY) || ""; } catch (_) {}
          const wantsSolutions = opts && (opts.solutions || opts.withSolutions);
          if (wantsSolutions || used) {
            openDemoLimitModal("pdf", g);
            return;
          }
          try { localStorage.setItem(DEMO_PDF_KEY, String(sheetId)); } catch (_) {}
        }
        return origDlPdf.apply(this, arguments);
      };
      window.__lsPdfGuarded = true;
    }
    install();
    window.addEventListener("load", install);
  })();

  // =========================================================================
  // GATE ALL PURCHASE BUTTONS ([data-sub]) BEHIND PARENT GATE!
  // Billing logic (window.LernSchatzBilling.purchase) stays 100% untouched!
  // =========================================================================
  let gatePassedSubId = null;
  document.addEventListener("click", function (e) {
    const b = e.target && e.target.closest ? e.target.closest("#subs [data-sub]") : null;
    if (!b) return;
    if (gatePassedSubId === b.dataset.sub) {
      gatePassedSubId = null;
      return; // let original #subs click handler run untouched!
    }
    e.stopPropagation();
    e.preventDefault();
    const subId = b.dataset.sub;
    openParentGate(function () {
      gatePassedSubId = subId;
      b.click();
    });
  }, true);

  // Enhance #subModal footer/button to comply with Google Play Families:
  // - Equally visible "Kostenlos weitermachen" button (closes modal cleanly)
  // - Neutral one-line monthly auto-renewal notice (no pressure copy)
  // - Hide direct "Abo verwalten / kündigen" link from #subModal (it lives behind Parent Gate in Elternbereich!)
  function polishSubModalForFamilies() {
    const subM = document.getElementById("subModal");
    if (subM && subM.classList.contains("lsf-on")) return;
    const fb = document.getElementById("lsSubFreeBtn");
    if (fb) {
      fb.textContent = tx("continueFree");
      fb.onclick = function () {
        if (typeof window.LS_CLOSE_SUB_MODAL === "function") window.LS_CLOSE_SUB_MODAL();
      };
    }
    const foot = document.querySelector("#subModal .ls-sub-foot");
    if (foot) {
      foot.innerHTML = '<p style="margin:0;font-size:.8rem;color:#475569">' + esc(tx("autoRenewNote")) + '</p>';
    }
  }

  // =========================================================================
  // CHILD-SAFE ONBOARDING MODAL (#onbLoginModal) — Spitzname + 3D Avatar ONLY!
  // NO Google Sign-In in onboarding, NO subscription pop-up at launch!
  // =========================================================================
  function openOnbProfileModal(isEdit) {
    let m = document.getElementById("onbLoginModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "onbLoginModal";
      m.className = "ls-sub-modal";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.innerHTML =
        '<div class="ls-sub-card">' +
          '<div class="ls-sub-h">' +
            '<img src="img/home/account.webp" alt="">' +
            '<div class="ls-sub-tt"><strong id="onbLT"></strong><span id="onbLS"></span></div>' +
            '<button type="button" id="onbLX" aria-label="Schließen">✕</button>' +
          '</div>' +
          '<div class="ls-sub-b" id="onbLB"></div>' +
        '</div>';
      document.body.appendChild(m);
    }
    const cur = loadLocalProfile();
    let pickedAv = cur.avatar || "av1";
    m.dir = (lang() === "ar" || lang() === "fa") ? "rtl" : "ltr";
    m.querySelector("#onbLT").textContent = tx("onbTitle");
    m.querySelector("#onbLS").textContent = tx("onbSub");
    const closeBtn = m.querySelector("#onbLX");
    closeBtn.style.display = isEdit ? "flex" : "none";
    closeBtn.onclick = closeOnbProfileModal;

    const body = m.querySelector("#onbLB");
    body.innerHTML =
      '<label class="ls-onb-lbl" for="onbNameInp">' + esc(tx("nameLabel")) + '</label>' +
      '<input id="onbNameInp" class="ls-onb-inp" type="text" maxlength="20" autocomplete="off" placeholder="' + esc(tx("namePh")) + '" value="' + esc(cur.name) + '">' +
      '<p class="ls-priv-hint">🛡️ ' + esc(tx("privacyHint")) + '</p>' +
      '<div class="ls-onb-lbl" style="margin-top:12px">' + esc(tx("pickAv")) + '</div>' +
      '<div class="ls-av-grid" id="onbAvGrid">' +
        AVATARS.map(function (a) {
          return '<button type="button" class="ls-av-pick' + (a.id === pickedAv ? " active" : "") + '" data-av="' + a.id + '" style="background:' + a.bg + '"><img src="' + a.img + '" alt=""></button>';
        }).join("") +
      '</div>' +
      '<button type="button" class="ls-onb-go" id="onbSaveBtn">' + esc(isEdit ? tx("saveBtn") : tx("contBtn")) + '</button>';

    body.querySelectorAll("[data-av]").forEach(function (b) {
      b.onclick = function () {
        pickedAv = b.dataset.av;
        body.querySelectorAll("[data-av]").forEach(function (x) { x.classList.toggle("active", x === b); });
      };
    });

    body.querySelector("#onbSaveBtn").onclick = function () {
      const inp = document.getElementById("onbNameInp");
      const name = (inp ? inp.value.trim() : "") || "Entdecker";
      saveLocalProfile({ name: name, avatar: pickedAv });
      window.dispatchEvent(new CustomEvent("lernschatz:profilechange", { detail: { name: name, avatar: pickedAv } }));
      closeOnbProfileModal();
    };

    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }

  function closeOnbProfileModal() {
    const m = document.getElementById("onbLoginModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    unlockScroll();
    return true;
  }

  // First-launch onboarding: Terms -> Spitzname & Avatar -> Home (NO sub popup at launch!)
  let onbChecked = false;
  function maybeRunOnboarding() {
    if (onbChecked) return;
    let termsOk = false;
    try { termsOk = !!localStorage.getItem(TERMS_KEY); } catch (_) {}
    if (!termsOk || document.getElementById("v7TermsModal") || document.getElementById("v7TermsBlocked")) {
      setTimeout(maybeRunOnboarding, 500);
      return;
    }
    // Wait until the first-run grade selection pop-up (terms-gate.js) is finished.
    if (document.getElementById("lsGradePick") || document.getElementById("lsTermsGate")) {
      setTimeout(maybeRunOnboarding, 400);
      return;
    }
    onbChecked = true;
    let setupDone = false;
    try { setupDone = !!localStorage.getItem(SETUP_KEY); } catch (_) {}
    if (!setupDone) {
      openOnbProfileModal(false);
    }
  }

  // =========================================================================
  // FREE TRIAL ALLOWLIST LAYER (1 worksheet+solution, 1 check-test, 1 game Lv1 per subject; Wissen free)
  // =========================================================================
  function firstSheetId(subj, g) {
    const arr = window.LS_SHEETS || [];
    const hit = arr.find(function (w) { return w.s === subj && Number(w.g) === Number(g); });
    return hit ? hit.id : null;
  }
  function freeSheetIdsFor(g) {
    const set = new Set();
    ["Deutsch", "Mathe", "HSU", "Englisch"].forEach(function (s) {
      const id = firstSheetId(s, g);
      if (id) set.add(id);
    });
    return set;
  }
  function isFreeSheet(id, g) {
    const fg = getFreeGrade();
    return Number(g) === fg && freeSheetIdsFor(fg).has(id);
  }
  function isFreeTestCard(card, g) {
    const fg = getFreeGrade();
    if (Number(g) !== fg) return false;
    const grid = card && card.parentElement;
    return !!(grid && grid.querySelector(".card") === card);
  }
  function isFreeGame(subj, g, title) {
    const fg = getFreeGrade();
    if (Number(g) !== fg) return false;
    const firsts = {
      Deutsch: { 1: "Anlaute", 2: "Der, die, das", 3: "Wortarten", 4: "Die vier Fälle" },
      Mathe: { 1: "Plus", 2: "Plus", 3: "Plus", 4: "Plus" },
      HSU: { 1: "Was gehört dazu?", 2: "Was gehört dazu?", 3: "Was gehört dazu?", 4: "Was gehört dazu?" },
      Englisch: { 1: "Englisch → Deutsch", 2: "Englisch → Deutsch", 3: "Englisch → Deutsch", 4: "Englisch → Deutsch" }
    };
    return !!(firsts[subj] && firsts[subj][fg] === title);
  }

  window.LS_IS_FREE_GAME = isFreeGame;
  window.LS_IS_FREE_ITEM = function (item, g) {
    if (!item) return false;
    const sv = item.dataset.sv || item.dataset.pdf || item.dataset.pv;
    if (sv) return isFreeSheet(sv, g);
    if (item.dataset.tid) return isFreeTestCard(item.closest(".card"), g);
    return false;
  };

  // Localize the worksheet/test filter chips, card pills and the header (German leftovers in other languages).
  // Card pills store the original grade in data-grade; the lock logic reads that attribute.
  const FILTER_TXT = {
    de: { all: "Alle", allGrades: "Alle Klassen", hdr: "Kl. 1–4" },
    en: { all: "All", allGrades: "All grades", hdr: "Grades 1–4" },
    fr: { all: "Tout", allGrades: "Toutes les classes", hdr: "Cl. 1–4" },
    ro: { all: "Toate", allGrades: "Toate clasele", hdr: "Cls. 1–4" },
    tr: { all: "Tümü", allGrades: "Tüm sınıflar", hdr: "1–4. Sınıf" },
    pl: { all: "Wszystkie", allGrades: "Wszystkie klasy", hdr: "Kl. 1–4" },
    ru: { all: "Все", allGrades: "Все классы", hdr: "1–4 класс" },
    ar: { all: "الكل", allGrades: "كل الصفوف", hdr: "الصف 1–4" },
    it: { all: "Tutti", allGrades: "Tutte le classi", hdr: "Cl. 1–4" },
    es: { all: "Todo", allGrades: "Todos los cursos", hdr: "Cursos 1–4" },
    uk: { all: "Усі", allGrades: "Усі класи", hdr: "1–4 клас" },
    fa: { all: "همه", allGrades: "همه کلاس‌ها", hdr: "کلاس 1–4" },
    sr: { all: "Sve", allGrades: "Svi razredi", hdr: "1–4. razred" }
  };
  const SUBJ_ORDER = ["Mathe", "Deutsch", "Englisch", "HSU"];
  function subjLabelLoc(sj) {
    const i = SUBJ_ORDER.indexOf(sj);
    let e = {};
    try { e = (window.LSExt && window.LSExt()) || {}; } catch (_) {}
    return (i >= 0 && e.subjects && e.subjects[i]) ? e.subjects[i] : sj;
  }
  function pillGradeMatch(pill) {
    if (!pill) return null;
    if (pill.dataset.grade) return ["", pill.dataset.grade];
    return pill.textContent.match(/Kl\.\s*(\d)/);
  }
  function pillLabelLoc(p, gradeTxt) {
    if (lang() === "de") return p.dataset.subj + " • Kl." + p.dataset.grade;
    return subjLabelLoc(p.dataset.subj) + " • " + gradeTxt(p.dataset.grade);
  }
  function setTextIfChanged(el, value) {
    if (el.textContent !== value) el.textContent = value;
  }
  function currentGradeTxt(g) {
    let e = {};
    try { e = (window.LSExt && window.LSExt()) || {}; } catch (_) {}
    return e.grade ? e.grade.replace("{k}", g) : "Klasse " + g;
  }
  window.LS_LOCALIZE_GROUP = function (d, cards) {
    try {
      const sum = d.firstElementChild;
      const first = cards && cards[0] && cards[0].querySelector(".pill");
      if (sum && sum.tagName === "SUMMARY" && first && first.dataset.subj && first.dataset.grade)
        setTextIfChanged(sum, pillLabelLoc(first, currentGradeTxt) + " (" + cards.length + ")");
    } catch (_) {}
  };

  function localizeFiltersAndHeader() {
    const f = FILTER_TXT[lang()] || FILTER_TXT.de;
    let e = {};
    try { e = (window.LSExt && window.LSExt()) || {}; } catch (_) {}
    const gradeTxt = function (g) { return e.grade ? e.grade.replace("{k}", g) : "Klasse " + g; };
    document.querySelectorAll("#fSubj [data-fs], #fTestSubj [data-ts]").forEach(function (b) {
      const key = b.dataset.fs || b.dataset.ts;
      const lbl = b.querySelector(".ls-chip-lbl") || b;
      lbl.textContent = key === "Alle" ? f.all : subjLabelLoc(key);
    });
    document.querySelectorAll("#fGrade [data-fg], #fTestGrade [data-tg]").forEach(function (b) {
      const g = Number(b.dataset.fg != null ? b.dataset.fg : b.dataset.tg);
      const lbl = b.querySelector(".ls-chip-lbl") || b;
      lbl.textContent = g === 0 ? f.allGrades : gradeTxt(g);
    });
    document.querySelectorAll("#gSheets .card > .pill, #gTests .card > .pill, #gGames .card > .pill").forEach(function (p) {
      if (!p.dataset.subj) {
        const m0 = p.textContent.match(/^(.*?) • Kl\.\s*(\d)/);
        if (m0 && SUBJ_ORDER.indexOf(m0[1].trim()) >= 0) p.dataset.subj = m0[1].trim();
      }
      const m = pillGradeMatch(p);
      if (m && !p.dataset.grade) p.dataset.grade = m[1];
      if (p.dataset.subj && m) setTextIfChanged(p, pillLabelLoc(p, gradeTxt));
    });
    document.querySelectorAll("#gSheets > details.cat").forEach(function (d) {
      window.LS_LOCALIZE_GROUP(d, d.querySelectorAll(".card"));
    });
    const hdr = document.querySelector("header .hdr strong");
    if (hdr) hdr.innerHTML = '<img class="ls-hdr-ico" src="img/fluffy/ui-star.webp" alt="" style="width:22px;height:22px;object-fit:contain;vertical-align:-4px;margin-right:5px">LernSchatz (' + f.hdr + ')';
  }

  function decorateSheetsAndTests() {
    try { localizeFiltersAndHeader(); } catch (_) {}
    const fg = getFreeGrade();
    const freeSheets = freeSheetIdsFor(fg);
    const gs = document.getElementById("gSheets");
    if (gs) {
      gs.querySelectorAll(".card").forEach(function (card) {
        const pill = card.querySelector(".pill");
        const m = pill && pillGradeMatch(pill);
        if (!m) return;
        const g = Number(m[1]);
        const btn = card.querySelector("[data-sv]");
        const id = btn ? btn.dataset.sv : "";
        const unlocked = allowed(g) || (g === fg && freeSheets.has(id));
        const isFree = !allowed(g) && g === fg && freeSheets.has(id);
        card.classList.toggle("ls-card-locked", !unlocked);
        let b = card.querySelector(".ls-lock-badge");
        if (!unlocked) {
          if (!b) { b = document.createElement("span"); b.className = "ls-lock-badge"; b.innerHTML = '<img src="img/fluffy/ui-padlock.webp" alt="">'; card.appendChild(b); }
        } else if (b) { b.remove(); }
        let fb = card.querySelector(".ls-free-pill");
        if (isFree) {
          if (!fb) { fb = document.createElement("span"); fb.className = "ls-free-pill"; card.appendChild(fb); }
          fb.textContent = tx("freeBadge");
        } else if (fb) { fb.remove(); }
      });
    }
    const gt = document.getElementById("gTests");
    if (gt) {
      gt.querySelectorAll(".card").forEach(function (card, idx) {
        const pill = card.querySelector(".pill");
        const m = pill && pillGradeMatch(pill);
        const g = Number(card.dataset.grade || (m && m[1]) || 0);
        if (!g) return;
        const unlocked = allowed(g) || (g === fg && idx === 0);
        const isFree = !allowed(g) && g === fg && idx === 0;
        card.classList.toggle("ls-card-locked", !unlocked);
        let b = card.querySelector(".ls-lock-badge");
        if (!unlocked) {
          if (!b) { b = document.createElement("span"); b.className = "ls-lock-badge"; b.innerHTML = '<img src="img/fluffy/ui-padlock.webp" alt="">'; card.appendChild(b); }
        } else if (b) { b.remove(); }
        let fb = card.querySelector(".ls-free-pill");
        if (isFree) {
          if (!fb) { fb = document.createElement("span"); fb.className = "ls-free-pill"; card.appendChild(fb); }
          fb.textContent = tx("freeBadge");
        } else if (fb) { fb.remove(); }
      });
    }
  }
  window.LS_DECORATE_LOCKS = decorateSheetsAndTests;

  document.addEventListener("click", function (e) {
    const pv = e.target && e.target.closest ? e.target.closest("[data-pv]") : null;
    if (!pv) return;
    const card = pv.closest(".card");
    const m = card && card.querySelector(".pill") && pillGradeMatch(card.querySelector(".pill"));
    if (!m) return;
    const g = Number(m[1]);
    if (!allowed(g) && !isFreeSheet(pv.dataset.pv, g)) {
      e.stopPropagation();
      e.preventDefault();
      if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") window.LS_OPEN_DEMO_LIMIT_MODAL("pdf", g);
      else if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(g);
    }
  }, true);

  window.LS_LAUNCH_FREE = function (kind, subj, g) {
    try { localStorage.setItem(FREE_GRADE_KEY, String(g)); localStorage.setItem("ls_spiele_grade", String(g)); } catch (_) {}
    if (kind === "sheet") {
      const b = document.querySelector('.nav button[data-t="sheets"]');
      if (b) b.click();
      setTimeout(function () {
        const fs = document.querySelector('#fSubj [data-fs="' + subj + '"]'); if (fs) fs.click();
        const fg = document.querySelector('#fGrade [data-fg="' + g + '"]'); if (fg) fg.click();
        setTimeout(function () {
          const id = firstSheetId(subj, g);
          const sv = id && document.querySelector('#gSheets [data-sv="' + id + '"]');
          if (sv) sv.click();
        }, 120);
      }, 80);
    } else if (kind === "test") {
      if (subj === "Englisch" && (Number(g) === 1 || Number(g) === 2)) {
        hubSubject = "Englisch";
        if (!demoLocked()) { try { localStorage.setItem(DEMO_GRADE_KEY, String(g)); } catch (_) {} }
        openWissenDemo(true);
        return;
      }
      const b = document.querySelector('.nav button[data-t="tests"]');
      if (b) b.click();
      setTimeout(function () {
        const ts = document.querySelector('#fTestSubj [data-ts="' + subj + '"]'); if (ts) ts.click();
        const tg = document.querySelector('#fTestGrade [data-tg="' + g + '"]'); if (tg) tg.click();
        setTimeout(function () {
          const tid = document.querySelector('#gTests .card [data-tid]');
          if (tid) tid.click();
        }, 120);
      }, 80);
    } else if (kind === "game") {
      const b = document.querySelector('.nav button[data-t="games"]');
      if (b) b.click();
      setTimeout(function () {
        if (typeof window.LS_RENDER_GAMES === "function") window.LS_RENDER_GAMES();
        setTimeout(function () {
          const firsts = {
            Deutsch: { 1: "Anlaute", 2: "Der, die, das", 3: "Wortarten", 4: "Die vier Fälle" },
            Mathe: { 1: "Plus", 2: "Plus", 3: "Plus", 4: "Plus" },
            HSU: { 1: "Was gehört dazu?", 2: "Was gehört dazu?", 3: "Was gehört dazu?", 4: "Was gehört dazu?" },
            Englisch: { 1: "Englisch → Deutsch", 2: "Englisch → Deutsch", 3: "Englisch → Deutsch", 4: "Englisch → Deutsch" }
          };
          const title = firsts[subj] && firsts[subj][g];
          const btn = title && document.querySelector('[data-lvgame="' + subj + '|' + g + '|' + title + '"]');
          if (btn) btn.click();
        }, 100);
      }, 80);
    }
  };

  const CSS = [
    ".ls-onb-lbl{display:block;font-size:.88rem;font-weight:900;color:#0f172a;margin-bottom:6px}",
    ".ls-onb-inp{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:2px solid #cbd5e1;font-family:inherit;font-size:1rem;font-weight:700;color:#0f172a;background:#fff}",
    ".ls-onb-inp:focus{outline:none;border-color:#0f766e}",
    ".ls-priv-hint{margin:7px 0 0;font-size:.78rem;line-height:1.35;font-weight:700;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;border-radius:12px;padding:8px 10px}",
    ".ls-av-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:16px}",
    ".ls-av-pick{aspect-ratio:1/1;border:3px solid transparent;border-radius:16px;padding:5px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 0 rgba(15,23,42,.14);transition:transform .08s}",
    ".ls-av-pick img{width:100%;height:100%;object-fit:contain}",
    ".ls-av-pick.active{border-color:#0f766e;transform:scale(1.06);box-shadow:0 4px 0 #0f766e}",
    ".ls-onb-go{width:100%;min-height:50px;border:none;border-radius:16px;font-family:inherit;font-size:1.02rem;font-weight:900;color:#fff;cursor:pointer;background:linear-gradient(180deg,#14b8a6,#0f766e);box-shadow:0 5px 0 #0b524c}",
    ".ls-onb-go:active{transform:translateY(3px);box-shadow:0 2px 0 #0b524c}",

    ".ls-pg-prompt{margin:0 0 10px;font-size:.9rem;font-weight:700;color:#334155;text-align:center}",
    ".ls-pg-q{margin:0 0 12px;padding:14px;border-radius:18px;font-size:1.75rem;font-weight:900;text-align:center;color:#0f172a;background:linear-gradient(180deg,#fefce8,#fef3c7);border:2px solid #fcd34d;box-shadow:0 4px 0 #f59e0b}",
    ".ls-pg-err{margin:8px 0 0;font-size:.84rem;font-weight:800;color:#dc2626;text-align:center}",

    ".ls-elt-acts{display:flex;flex-direction:column;gap:9px;margin-top:12px}",
    ".ls-elt-link{display:flex;align-items:center;justify-content:center;min-height:46px;padding:8px 12px;border-radius:15px;font-size:.9rem;font-weight:800;text-decoration:none;color:#0f172a;background:linear-gradient(180deg,#f8fafc,#e2e8f0);box-shadow:0 4px 0 #cbd5e1}",
    ".ls-elt-danger{width:100%;min-height:46px;border:none;border-radius:15px;font-family:inherit;font-size:.9rem;font-weight:800;color:#991b1b;cursor:pointer;background:linear-gradient(180deg,#fef2f2,#fecaca);box-shadow:0 4px 0 #f87171}",
    ".ls-elt-danger:active{transform:translateY(2px)}",

    "#gSheets .card,#gTests .card{position:relative}",
    ".ls-demo-limit-modal .ls-dlm-card{max-width:380px;padding:20px 18px 18px;border-radius:26px;background:linear-gradient(180deg,#fffdf9 0%,#fdf2f8 100%);border:3px solid #fff;box-shadow:0 22px 54px rgba(15,23,42,.34);text-align:center}",
    ".ls-dlm-top{display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:10px}",
    ".ls-dlm-ico{width:50px;height:50px;border-radius:16px;background:#fef3c7;border:2px solid #fde68a;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(183,121,31,.14)}",
    ".ls-dlm-x{position:absolute;right:0;top:0;width:32px;height:32px;border-radius:50%;border:1.5px solid #e2e8f0;background:#fff;color:#475569;font-size:15px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center}",
    ".ls-dlm-title{margin:0 0 8px;font-size:1.12rem;line-height:1.28;font-weight:900;color:#1e293b}",
    ".ls-dlm-text{margin:0 0 18px;font-size:.92rem;line-height:1.45;color:#475569;font-weight:600}",
    ".ls-dlm-actions{display:flex;flex-direction:column;gap:9px}",
    ".ls-dlm-pri{width:100%;padding:13px 16px;border-radius:16px;border:0;background:linear-gradient(180deg,#25b8a7 0%,#0f8f80 100%);color:#fff;font-size:.98rem;font-weight:900;cursor:pointer;box-shadow:0 5px 0 #0a6b60,0 10px 20px rgba(15,143,128,.25)}",
    ".ls-dlm-sec{width:100%;padding:10px 14px;border-radius:14px;border:1.5px solid #cbd5e1;background:transparent;color:#475569;font-size:.88rem;font-weight:700;cursor:pointer}",
    ".ls-card-locked{opacity:.88;background:linear-gradient(180deg,#f8fafc,#eef2f7) !important;border-color:#cbd5e1 !important}",
    ".ls-lock-badge{position:absolute;top:10px;right:10px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;pointer-events:none}",
    ".ls-lock-badge img{width:30px;height:30px;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.22))}",
    ".ls-free-pill{position:absolute;top:10px;right:10px;padding:3px 9px;border-radius:999px;font-size:.72rem;font-weight:900;color:#14532d;background:linear-gradient(180deg,#dcfce7,#86efac);box-shadow:0 2px 0 #22c55e;pointer-events:none}"
  ].join("\n");

  function wrapBack() {
    const prev = window.LernSchatzBack;
    window.LernSchatzBack = function () {
      if (closeParentGate()) return true;
      if (closeDemoLimitModal()) return true;
      if (closeElternbereich()) return true;
      return typeof prev === "function" ? prev() : false;
    };
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeDemoLimitModal(); closeParentGate(); closeElternbereich(); }
    });
  }

  function init() {
    if (!document.getElementById("ls-onb-free-css")) {
      const s = document.createElement("style");
      s.id = "ls-onb-free-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }

    ["gSheets", "gTests"].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      new MutationObserver(decorateSheetsAndTests).observe(el, { childList: true });
    });
    const gamesRoot = document.getElementById("gGames");
    if (gamesRoot) new MutationObserver(function () { try { localizeFiltersAndHeader(); } catch (_) {} }).observe(gamesRoot, { childList: true });
    decorateSheetsAndTests();
    polishSubModalForFamilies();
    wrapBack();

    // Re-polish #subModal whenever LS_OPEN_SUB_MODAL runs
    if (typeof window.LS_OPEN_SUB_MODAL === "function") {
      const origOpen = window.LS_OPEN_SUB_MODAL;
      window.LS_OPEN_SUB_MODAL = function () {
        const r = origOpen.apply(this, arguments);
        polishSubModalForFamilies();
        return r;
      };
    }

    window.addEventListener("lernschatz:gradechange", decorateSheetsAndTests);
    window.addEventListener("lernschatz:langchange", function () { decorateSheetsAndTests(); polishSubModalForFamilies(); });
    window.addEventListener("lernschatz:authchange", decorateSheetsAndTests);

    setTimeout(maybeRunOnboarding, 550);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // =========================================================================
  // KOSTENLOS STARTEN — Demo-Hub (replaces the old Start-for-free popup)
  // =========================================================================
  const DEMO_GRADE_KEY = "ls_demo_grade_v1";
  const DEMO_LOCK_KEY = "ls_demo_grade_locked_v1";
  const DEMO_TEST_KEY = "ls_demo_test_used_v1";
  const DEMO_GAME_KEY = "ls_demo_game_used_v1";
  const DEMO_PLAN_KEY = "ls_demo_planner_used_v1";
  const DEMO_SHEET_KEY = "ls_demo_sheets_v1";
  const DEMO_PROGRESS_KEY = "ls_demo_progress_v1";

  const HUB_COPY = {
    de: {
      title: "Kostenlos starten",
      sub: "Teste LernSchatz ohne Karte & ohne Zeitlimit:",
      grade: "Kl.",
      caption: "Demo für 1 Klasse · alle weiteren mit Plus",
      subjects: { Deutsch: "Deutsch", Mathe: "Mathe", HSU: "HSU", Englisch: "Englisch" },
      optional: "Optional · spielend entdecken",
      sheet: "Arbeitsblatt-Demo",
      sheetSub: "1 Basis-Thema je Fach · ohne Lösungen",
      wissen: "Wissen-Karten",
      wissenSub: "Erste 2–3 Karten je Fach · inkl. Erklärung für Eltern",
      test: "1 Demo-Test",
      testSub: "Mit Endpunktzahl · weitere Tests 🔒",
      game: "1 Mini-Spiel",
      gameSub: "Kurze Level-1-Runde · weitere Spiele 🔒",
      pdf: "1 Demo-PDF",
      pdfSub: "Inkl. Wasserzeichen · 2. PDF 🔒",
      plan: "Proben-Planer testen (Tag 1 gratis)",
      planSub: "Tag 1 aktiv · Tage 2–5 🔒",
      used: "Genutzt",
      solutions: "Lösungen",
      plusTitle: "In LernSchatz Plus enthalten",
      plusText: "Alle Themen & Klassen · Alle Proben & Übertrittsvorbereitung · Unbegrenzter PDF-Druck mit Lösungen · Eltern-Bericht",
      plusCta: "Alle Inhalte freischalten (-50 %)",
      later: "Später",
      close: "Schließen"
    },
    en: {
      title: "Start for free",
      sub: "Try LernSchatz — no card, no time limit:",
      grade: "Gr.",
      caption: "Demo for 1 grade · all others with Plus",
      subjects: { Deutsch: "German", Mathe: "Maths", HSU: "HSU", Englisch: "English" },
      optional: "Optional · discover through play",
      sheet: "Worksheet demo",
      sheetSub: "1 basic topic per subject · no solutions",
      wissen: "Knowledge cards",
      wissenSub: "First 2–3 cards per subject · incl. explanation for parents",
      test: "1 demo test",
      testSub: "Final score only · more tests 🔒",
      game: "1 mini game",
      gameSub: "Short Level 1 round · more games 🔒",
      pdf: "1 demo PDF",
      pdfSub: "Incl. watermark · 2nd PDF 🔒",
      plan: "Try Proben-Planer (Day 1 free)",
      planSub: "Day 1 active · Days 2–5 🔒",
      used: "Used",
      solutions: "Solutions",
      plusTitle: "Included in LernSchatz Plus",
      plusText: "All topics & grades · All tests & transfer preparation · Unlimited PDF printing with solutions · Parent report",
      plusCta: "Unlock all content (-50%)",
      later: "Later",
      close: "Close"
    }
  };

  function hubLang() {
    let l = "de";
    try { l = localStorage.getItem("ls_lang") || "de"; } catch (_) {}
    l = String(l || "de").slice(0, 2).toLowerCase();
    return l === "en" ? "en" : "de";
  }
  function hubTx() { return HUB_COPY[hubLang()] || HUB_COPY.de; }

  function readFlag(key) {
    try { return localStorage.getItem(key) === "1"; } catch (_) { return false; }
  }
  function writeFlag(key) {
    try { localStorage.setItem(key, "1"); } catch (_) {}
  }
  function demoGrade() {
    try {
      const v = Number(localStorage.getItem(DEMO_GRADE_KEY));
      if (v >= 1 && v <= 4) return v;
    } catch (_) {}
    let g = 3;
    try {
      const cur = Number(localStorage.getItem("ls_spiele_grade") || localStorage.getItem(FREE_GRADE_KEY));
      if (cur >= 1 && cur <= 4) g = cur;
    } catch (_) {}
    try { localStorage.setItem(DEMO_GRADE_KEY, String(g)); } catch (_) {}
    return g;
  }
  function demoLocked() { return readFlag(DEMO_LOCK_KEY); }
  function lockDemoGrade(g) {
    try {
      localStorage.setItem(DEMO_GRADE_KEY, String(g));
      localStorage.setItem(DEMO_LOCK_KEY, "1");
      localStorage.setItem(FREE_GRADE_KEY, String(g));
    } catch (_) {}
  }
  function pdfUsed() {
    try { return !!(localStorage.getItem(DEMO_PDF_KEY) || ""); } catch (_) { return false; }
  }
  function markPdfUsed() {
    try { if (!localStorage.getItem(DEMO_PDF_KEY)) localStorage.setItem(DEMO_PDF_KEY, "demo"); } catch (_) {}
  }
  function sheetsUsed() {
    try { return JSON.parse(localStorage.getItem(DEMO_SHEET_KEY) || "{}") || {}; } catch (_) { return {}; }
  }
  function markSheet(subj) {
    const s = sheetsUsed();
    s[subj] = 1;
    try { localStorage.setItem(DEMO_SHEET_KEY, JSON.stringify(s)); } catch (_) {}
  }
  function saveDemoProgress(kind, subj, g) {
    try {
      const p = JSON.parse(localStorage.getItem(DEMO_PROGRESS_KEY) || "{}") || {};
      p[kind] = { subj: subj || "", grade: g, at: Date.now() };
      localStorage.setItem(DEMO_PROGRESS_KEY, JSON.stringify(p));
    } catch (_) {}
  }

  let hubSubject = "Deutsch";

  function limit(section) {
    openDemoLimitModal(section || "worksheets", demoGrade());
  }

  function closeDemoHub() {
    const m = document.getElementById("freeModal");
    if (m) m.classList.remove("open");
    unlockScroll();
  }

  function gateThenPlus() {
    const g = demoGrade();
    closeDemoHub();
    const proceed = function () {
      if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(g);
    };
    if (window.LSFluffySubGate && typeof window.LSFluffySubGate.openForCallback === "function") {
      window.LSFluffySubGate.openForCallback(proceed);
      return;
    }
    openParentGate(proceed);
  }

  function launchFree(kind, subj, g) {
    if (kind === "test" || kind === "game") window.__lsDemoHubLaunch = { kind: kind, until: Date.now() + 4000 };
    if (kind === "test" && englishDiscovery(subj, g)) { openWissenDemo(true); return; }
    const prev = window.__lsDemoLaunchOrig;
    if (typeof prev === "function") prev(kind, subj, g);
    else if (typeof window.LS_LAUNCH_FREE === "function") window.LS_LAUNCH_FREE(kind, subj, g);
  }

  let wissenOpenTimer = null;
  function openWissenDemo(discovery) {
    clearTimeout(wissenOpenTimer);
    const b = document.querySelector('.nav button[data-t="wissen"]');
    const g = demoGrade();
    const subj = hubSubject || "Deutsch";
    const old = document.getElementById("lsDhEnglishNote");
    if (old) old.remove();
    let navClicked = false;
    let attempts = 0;
    function step() {
      const p = document.getElementById("p-wissen");
      const wg = document.querySelector('#fWzGrade [data-wg="' + g + '"]');
      const ws = document.querySelector('#fWzSubj [data-ws="' + subj + '"]');
      const visible = p && getComputedStyle(p).display !== "none";
      // Navigation animations temporarily ignore further clicks; retry each step.
      if (!visible && b && (!navClicked || attempts % 6 === 0)) {
        navClicked = true;
        b.click();
      } else if (visible && wg && !wg.classList.contains("active")) {
        wg.click();
      } else if (visible && ws && !ws.classList.contains("active")) {
        ws.click();
      } else if (visible) {
        if (!discovery) return;
        const prev = document.getElementById("lsDhEnglishNote");
        if (prev) prev.remove();
        const note = document.createElement("div");
        note.id = "lsDhEnglishNote";
        note.setAttribute("role", "status");
        note.textContent = hubLang() === "en"
          ? "English Gr. 1–2: play and listen only (no written test)"
          : "Englisch Kl. 1–2: nur spielend & zum Anhören (kein schriftlicher Test)";
        const card = p.querySelector("details.wz-card:not(.wz-locked)");
        if (card && card.parentNode) {
          card.parentNode.insertBefore(note, card);
          card.open = true;
          note.scrollIntoView({ block: "center", behavior: "smooth" });
        } else p.prepend(note);
        return;
      }
      attempts++;
      if (attempts < 30) wissenOpenTimer = setTimeout(step, 180);
    }
    step();
  }
  function englishDiscovery(subj, g) {
    return subj === "Englisch" && (Number(g) === 1 || Number(g) === 2);
  }

  const SUBJ_ICON = {
    Deutsch: "img/games/subj-deutsch.webp",
    Mathe: "img/games/subj-mathe.webp",
    HSU: "img/games/subj-hsu.webp",
    Englisch: "img/games/subj-englisch.webp"
  };

  const HUB_LOCK = '<svg class="ls-dh-lock" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';
  function hubHtml(text) {
    return esc(text).replace(/🔒/g, function () { return HUB_LOCK; });
  }

  function rowHtml(id, icon, title, sub, locked) {
    const t = hubTx();
    const subtitle = locked ? sub.split("🔒").join("").trim() : sub;
    const start = id === "sheet" ? '<div role="button" tabindex="0" class="ls-dh-row ls-dh-sheet"' : '<button type="button" class="ls-dh-row' + (locked ? " is-locked" : "") + '"';
    const end = id === "sheet" ? "</div>" : "</button>";
    return start + ' data-dh="' + id + '">' +
      '<span class="ls-dh-ico" aria-hidden="true">' + icon + '</span>' +
      '<span class="ls-dh-txt"><span class="ls-dh-heading"><strong>' + esc(title) + '</strong>' +
      (id === "sheet" ? '<button type="button" class="ls-dh-sol" data-dh="solutions">' + HUB_LOCK + '<span>' + esc(t.solutions) + '</span></button>' : '') +
      '</span><small>' + hubHtml(subtitle) + '</small></span>' +
      (locked ? '<span class="ls-dh-used">' + HUB_LOCK + '<span>' + esc(t.used) + '</span></span>' : '<span class="ls-dh-go" aria-hidden="true">›</span>') +
    end;
  }

  const ICO = {
    sheet: '<svg viewBox="0 0 32 32" width="28" height="28"><rect x="7" y="4" width="18" height="24" rx="3" fill="#fff7e8" stroke="#d9a15c" stroke-width="1.6"/><path d="M11 11h10M11 16h10M11 21h6" stroke="#c9843a" stroke-width="1.6" stroke-linecap="round"/></svg>',
    wissen: '<svg viewBox="0 0 32 32" width="28" height="28"><path d="M6 8c3-1.4 6.2-1.2 10 1.2C19.8 6.8 23 6.6 26 8v16c-3-1.4-6.2-1.2-10 1.2C12.2 22.8 9 22.6 6 24z" fill="#efe4ff" stroke="#8b6bc7" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 9.2v16" stroke="#8b6bc7" stroke-width="1.5"/></svg>',
    test: '<svg viewBox="0 0 32 32" width="28" height="28"><rect x="7" y="5" width="18" height="22" rx="3" fill="#e8fbf6" stroke="#2aa89a" stroke-width="1.6"/><path d="M11 16l3 3 7-7" fill="none" stroke="#0f8f80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    game: '<svg viewBox="0 0 32 32" width="28" height="28"><rect x="4" y="11" width="24" height="13" rx="6" fill="#ffe4ef" stroke="#d46a96" stroke-width="1.6"/><path d="M10 17.5h5M12.5 15v5" stroke="#b44d78" stroke-width="1.6" stroke-linecap="round"/><circle cx="21" cy="16.5" r="1.3" fill="#b44d78"/><circle cx="24" cy="19" r="1.3" fill="#b44d78"/></svg>',
    pdf: '<svg viewBox="0 0 32 32" width="28" height="28"><path d="M9 4h10l6 6v18H9z" fill="#fff1f1" stroke="#d36b6b" stroke-width="1.6" stroke-linejoin="round"/><path d="M19 4v6h6" fill="#ffd6d6" stroke="#d36b6b" stroke-width="1.4"/><path d="M12 20h10" stroke="#c25555" stroke-width="1.6" stroke-linecap="round"/></svg>',
    plan: '<svg viewBox="0 0 32 32" width="28" height="28"><rect x="5" y="7" width="22" height="20" rx="3" fill="#eef6ff" stroke="#5b8ec9" stroke-width="1.6"/><path d="M5 12h22M11 5v4M21 5v4" stroke="#5b8ec9" stroke-width="1.6" stroke-linecap="round"/><path d="M10 18h4v4h-4z" fill="#8eb6e6"/></svg>'
  };

  function renderDemoHub() {
    const m = document.getElementById("freeModal");
    if (!m) return;
    const t = hubTx();
    const g = demoGrade();
    const lockedGrade = demoLocked();
    const testUsed = readFlag(DEMO_TEST_KEY);
    const gameUsed = readFlag(DEMO_GAME_KEY);
    const pdfDone = pdfUsed();
    const title = m.querySelector("#freeModalT");
    const sub = m.querySelector("#freeModalS");
    if (title) title.textContent = t.title;
    if (sub) sub.textContent = t.sub;
    const x = m.querySelector("#freeModalX");
    if (x) x.setAttribute("aria-label", t.close);

    let grades = '<div class="ls-dh-grades" role="tablist">';
    for (let k = 1; k <= 4; k++) {
      const otherLocked = lockedGrade && k !== g;
      grades += '<button type="button" class="ls-dh-grade' + (k === g ? " is-on" : "") + (otherLocked ? " is-locked" : "") + '" data-dh-grade="' + k + '" aria-pressed="' + (k === g ? "true" : "false") + '">' +
        esc(t.grade + " " + k) + (otherLocked ? " " + HUB_LOCK : "") + '</button>';
    }
    grades += '</div><p class="ls-dh-caption">' + esc(t.caption) + '</p>';

    let pills = '<div class="ls-dh-subjects">';
    ["Deutsch", "Mathe", "HSU", "Englisch"].forEach(function (s) {
      const opt = (s === "Englisch" && g <= 2) ? '<em>' + esc(t.optional) + '</em>' : "";
      pills += '<button type="button" class="ls-dh-subj' + (s === hubSubject ? " is-on" : "") + '" data-dh-subj="' + s + '">' +
        '<img src="' + SUBJ_ICON[s] + '" alt="">' +
        '<span>' + esc(t.subjects[s]) + '</span>' + opt +
      '</button>';
    });
    pills += '</div>';

    const body = m.querySelector("#freeModalB");
    if (!body) return;
    body.innerHTML =
      '<div class="ls-dh">' +
        grades + pills +
        '<div class="ls-dh-list">' +
          rowHtml("sheet", ICO.sheet, t.sheet, t.sheetSub, false) +
          rowHtml("wissen", ICO.wissen, t.wissen, t.wissenSub, false) +
          rowHtml("test", ICO.test, t.test, t.testSub, testUsed) +
          rowHtml("game", ICO.game, t.game, t.gameSub, gameUsed) +
          rowHtml("pdf", ICO.pdf, t.pdf, t.pdfSub, pdfDone) +
          rowHtml("plan", ICO.plan, t.plan, t.planSub, false) +
        '</div>' +
        '<div class="ls-dh-plus">' +
          '<strong>' + HUB_LOCK + ' ' + esc(t.plusTitle) + '</strong>' +
          '<p>' + esc(t.plusText) + '</p>' +
          '<button type="button" class="ls-dh-plus-cta" data-dh="plus">' + esc(t.plusCta) + '</button>' +
        '</div>' +
        '<button type="button" class="ls-dh-later" data-dh="later">' + esc(t.later) + '</button>' +
      '</div>';

    body.querySelectorAll("[data-dh-grade]").forEach(function (b) {
      b.onclick = function () {
        const k = Number(b.dataset.dhGrade);
        if (demoLocked() && k !== demoGrade()) { limit("worksheets"); return; }
        try {
          localStorage.setItem(DEMO_GRADE_KEY, String(k));
          localStorage.setItem(FREE_GRADE_KEY, String(k));
          localStorage.setItem("ls_spiele_grade", String(k));
        } catch (_) {}
        renderDemoHub();
      };
    });
    body.querySelectorAll("[data-dh-subj]").forEach(function (b) {
      b.onclick = function () {
        hubSubject = b.dataset.dhSubj;
        renderDemoHub();
      };
    });
    body.querySelectorAll("[data-dh]").forEach(function (b) {
      b.onclick = function (e) {
        if (b.dataset.dh === "solutions") { e.stopPropagation(); e.preventDefault(); limit("pdf"); return; }
        onHubAction(b.dataset.dh);
      };
      if (b.dataset.dh === "sheet") {
        b.onkeydown = function (e) {
          if (e.target === b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); b.click(); }
        };
      }
    });
    if (x) x.onclick = function (e) { e.preventDefault(); closeDemoHub(); };
  }

  function onHubAction(kind) {
    const g = demoGrade();
    const subj = hubSubject || "Deutsch";
    if (kind === "later") { closeDemoHub(); return; }
    if (kind === "plus") { gateThenPlus(); return; }
    if (kind === "sheet") {
      lockDemoGrade(g);
      markSheet(subj);
      saveDemoProgress("sheet", subj, g);
      closeDemoHub();
      launchFree("sheet", subj, g);
      return;
    }
    if (kind === "wissen") {
      lockDemoGrade(g);
      saveDemoProgress("wissen", subj, g);
      closeDemoHub();
      openWissenDemo();
      return;
    }
    if (kind === "test") {
      if (englishDiscovery(subj, g)) {
        lockDemoGrade(g);
        saveDemoProgress("wissen", subj, g);
        closeDemoHub();
        openWissenDemo(true);
        return;
      }
      if (readFlag(DEMO_TEST_KEY)) { limit("tests"); return; }
      writeFlag(DEMO_TEST_KEY);
      lockDemoGrade(g);
      saveDemoProgress("test", subj, g);
      closeDemoHub();
      launchFree("test", subj, g);
      return;
    }
    if (kind === "game") {
      if (readFlag(DEMO_GAME_KEY)) { limit("games"); return; }
      writeFlag(DEMO_GAME_KEY);
      lockDemoGrade(g);
      saveDemoProgress("game", subj, g);
      closeDemoHub();
      launchFree("game", subj, g);
      return;
    }
    if (kind === "pdf") {
      if (pdfUsed()) { limit("pdf"); return; }
      lockDemoGrade(g);
      saveDemoProgress("pdf", subj, g);
      closeDemoHub();
      const id = firstSheetId(subj, g);
      if (id && typeof window.LS_DL_PDF === "function") {
        try { window.LS_DL_PDF(id, { demo: true, watermark: "LernSchatz" }); return; } catch (_) {}
      }
      launchFree("sheet", subj, g);
      return;
    }
    if (kind === "plan") {
      lockDemoGrade(g);
      writeFlag(DEMO_PLAN_KEY);
      saveDemoProgress("planner", subj, g);
      closeDemoHub();
      if (window.LSProbenPlaner && typeof window.LSProbenPlaner.open === "function") window.LSProbenPlaner.open();
      return;
    }
  }

  function openDemoHub() {
    let m = document.getElementById("freeModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "freeModal";
      m.className = "ls-sub-modal";
      m.innerHTML = '<div class="ls-sub-card"><div class="ls-sub-h"><div class="ls-sub-tt"><strong id="freeModalT"></strong><span id="freeModalS"></span></div><button type="button" id="freeModalX">✕</button></div><div class="ls-sub-b" id="freeModalB"></div></div>';
      document.body.appendChild(m);
    }
    demoGrade();
    renderDemoHub();
    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
    const body = m.querySelector("#freeModalB");
    if (body) body.scrollTop = 0;
  }

  function installDemoHub() {
    if (window.__lsDemoHubInstalled) return;
    window.__lsDemoHubInstalled = true;
    if (typeof window.LS_LAUNCH_FREE === "function" && !window.__lsDemoLaunchOrig) {
      window.__lsDemoLaunchOrig = window.LS_LAUNCH_FREE;
    }
    window.LS_OPEN_FREE_MODAL = openDemoHub;
    window.LSDemoHub = {
      open: openDemoHub,
      state: function () {
        return {
          grade: demoGrade(),
          locked: demoLocked(),
          demoTestUsed: readFlag(DEMO_TEST_KEY),
          demoGameUsed: readFlag(DEMO_GAME_KEY),
          demoPdfUsed: pdfUsed(),
          demoPlannerUsed: readFlag(DEMO_PLAN_KEY)
        };
      }
    };
    document.addEventListener("click", function (e) {
      const tile = e.target && e.target.closest ? e.target.closest('[data-htile="free"]') : null;
      if (!tile) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      openDemoHub();
    }, true);

  }

  // =========================================================================
  // CROSS-TAB DEMO GUARDS (Tests / Spiele tabs) + DEMO-PDF WATERMARK
  // Free users: exactly 1 global Demo-Test and 1 global Mini-Spiel, shared with the Demo-Hub.
  // LernSchatz Plus / review access (allowed(g)) stays 100% unrestricted.
  // =========================================================================
  function hubLaunchPass(kind) {
    const p = window.__lsDemoHubLaunch;
    if (p && p.kind === kind && Date.now() < p.until) { window.__lsDemoHubLaunch = null; return true; }
    return false;
  }
  function isPlusUser(g) {
    if (allowed(g)) return true;
    try { if (window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.reviewAccessUntil === "function" && window.LernSchatzBillingUI.reviewAccessUntil() > Date.now()) return true; } catch (_) {}
    return false;
  }
  function gradeOfCard(el, fallback) {
    const card = (el.closest && el.closest(".card")) || el;
    const pill = card.querySelector && card.querySelector(".pill");
    const gm = pill && pillGradeMatch(pill);
    const g = Number((card.dataset && card.dataset.grade) || (pill && pill.dataset && pill.dataset.grade) || (gm && gm[1]) || fallback);
    return g >= 1 && g <= 4 ? g : demoGrade();
  }
  function lockGradeIfOpen(g) {
    if (!demoLocked()) lockDemoGrade(g);
  }

  // Capture on window runs before the document-level handlers in levels-profile.js / index.html.
  // Registered on 'load' so it runs AFTER icon-life.js, which delays & re-dispatches game-button clicks.
  function installCrossTabGuard() {
  if (window.__lsCrossTabGuard) return;
  window.__lsCrossTabGuard = true;
  window.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest) return;
    const tBtn = e.target.closest("#gTests [data-tid]");
    const gBtn = tBtn ? null : e.target.closest("#gGames [data-lvgame], #gGames [data-gp]");
    if (!tBtn && !gBtn) return;
    const kind = tBtn ? "test" : "game";
    let g;
    if (tBtn) {
      g = gradeOfCard(tBtn, demoGrade());
    } else {
      const parts = String(gBtn.dataset.lvgame || gBtn.dataset.gp || "").split("|");
      g = Number(parts[1]) || gradeOfCard(gBtn, demoGrade());
    }
    if (isPlusUser(g)) return;
    if (hubLaunchPass(kind)) return; // the Demo-Hub already counted this launch
    const key = kind === "test" ? DEMO_TEST_KEY : DEMO_GAME_KEY;
    if (readFlag(key)) {
      e.stopPropagation();
      e.preventDefault();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      limit(kind === "test" ? "tests" : "games");
      return;
    }
    // Not yet used: only count launches that will really start (free demo item of the demo grade).
    let willStart = false;
    if (tBtn) {
      willStart = typeof window.LS_IS_FREE_ITEM === "function" ? !!window.LS_IS_FREE_ITEM(tBtn, g) : true;
    } else if (gBtn.dataset.lvgame) {
      const parts = String(gBtn.dataset.lvgame).split("|");
      willStart = typeof window.LS_IS_FREE_GAME === "function" ? !!window.LS_IS_FREE_GAME(parts[0], g, parts.slice(2).join("|")) : true;
    } else {
      willStart = !demoLocked() || Number(g) === demoGrade();
    }
    if (!willStart) return;
    writeFlag(key);
    lockGradeIfOpen(g);
    saveDemoProgress(kind, (tBtn && tBtn.closest(".card") && tBtn.closest(".card").dataset.subj) || "", g);
  }, true);
  }
  if (document.readyState === "complete") installCrossTabGuard(); else window.addEventListener("load", installCrossTabGuard);

  // ---- Demo-PDF watermark -------------------------------------------------
  const DEMO_WM_TEXT = "LernSchatz · Demo-PDF";
  function pdfLatin(str) {
    return String(str == null ? "" : str)
      .replace(/[\u2018\u2019\u2032]/g, "'").replace(/[\u201C\u201D\u2033]/g, '"')
      .replace(/[\u2013\u2014]/g, "-").replace(/\u2026/g, "...").replace(/\u00A0/g, " ")
      .replace(/[\u2192\u2794]/g, "->").replace(/[\u2713\u2714]/g, "v")
      .replace(/\[\[(kreis|dreieck|quadrat|rechteck)\]\]/gi, function (_, k) { return "(" + k.charAt(0).toUpperCase() + k.slice(1) + ")"; })
      .replace(/\[\[[^\]]*\]\]/g, "");
  }
  function pdfEsc(str) {
    let out = "";
    const txt = pdfLatin(str);
    for (let i = 0; i < txt.length; i++) {
      const c = txt.charCodeAt(i);
      const ch = txt[i];
      if (ch === "\\" || ch === "(" || ch === ")") out += "\\" + ch;
      else if (c >= 32 && c <= 126) out += ch;
      else if (c >= 160 && c <= 255) out += "\\" + c.toString(8).padStart(3, "0");
      else out += "?";
    }
    return out;
  }
  function pdfWrap(text, maxChars) {
    const out = [];
    String(text).replace(/\r/g, "").split("\n").forEach(function (para) {
      let cur = "";
      para.split(/\s+/).forEach(function (w) {
        if (!w) return;
        const cand = cur ? cur + " " + w : w;
        if (cand.length <= maxChars) cur = cand;
        else { if (cur) out.push(cur); cur = w; }
      });
      out.push(cur);
    });
    return out;
  }
  function buildDemoPdf(title, subtitle, tasks) {
    const W = 595, H = 842, MX = 42;
    const pages = [];
    let ops = [];
    let y = 0;
    function watermark() {
      // subtle diagonal watermark + footer, muted opacity ~0.22
      ops.push("q /GSwm gs 0.62 0.62 0.66 rg BT /F2 46 Tf 0.7071 0.7071 -0.7071 0.7071 95 250 Tm (" + pdfEsc(DEMO_WM_TEXT) + ") Tj ET Q");
      ops.push("q /GSwm gs 0.45 0.45 0.5 rg BT /F1 9 Tf 1 0 0 1 " + MX + " 22 Tm (" + pdfEsc(DEMO_WM_TEXT) + ") Tj ET Q");
    }
    function startPage(first) {
      ops = [];
      watermark();
      if (first) {
        ops.push("0.059 0.463 0.431 rg 0 774 595 68 re f");
        ops.push("1 1 1 rg BT /F2 15 Tf " + MX + " 814 Td (" + pdfEsc("LernSchatz  -  " + subtitle) + ") Tj ET");
        ops.push("1 1 1 rg BT /F1 11.5 Tf " + MX + " 793 Td (" + pdfEsc(title) + ") Tj ET");
        y = 748;
        ops.push("0.2 0.25 0.33 rg BT /F1 10.5 Tf " + MX + " " + y + " Td (Name: ______________________________     Datum: ________________) Tj ET");
        y -= 26;
      } else {
        ops.push("0.059 0.463 0.431 rg 0 808 595 34 re f");
        ops.push("1 1 1 rg BT /F1 11.5 Tf " + MX + " 820 Td (" + pdfEsc(title) + ") Tj ET");
        y = 786;
      }
    }
    function endPage() {
      ops.push("0.39 0.45 0.55 rg BT /F1 9 Tf " + (W - MX - 70) + " 22 Td (Seite " + (pages.length + 1) + ") Tj ET");
      pages.push(ops.join("\n"));
    }
    startPage(true);
    tasks.forEach(function (task, i) {
      const lines = pdfWrap((i + 1) + ". " + String(task), 88);
      const need = lines.length * 15 + 20;
      if (y - need < 48) { endPage(); startPage(false); }
      lines.forEach(function (ln) {
        ops.push("0.06 0.09 0.16 rg BT /F1 11 Tf " + MX + " " + y + " Td (" + pdfEsc(ln) + ") Tj ET");
        y -= 15;
      });
      y -= 4;
      ops.push("0.8 0.84 0.88 RG 0.8 w " + MX + " " + y + " m " + (W - MX) + " " + y + " l S");
      y -= 16;
    });
    endPage();

    const objs = [];
    const nPages = pages.length;
    const pageIds = pages.map(function (_, i) { return 7 + i * 2; });
    objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objs[2] = "<< /Type /Pages /Kids [" + pageIds.map(function (id) { return id + " 0 R"; }).join(" ") + "] /Count " + nPages + " >>";
    objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
    objs[5] = "<< /Type /ExtGState /ca 0.22 /CA 0.22 >>";
    objs[6] = "<< /Producer (LernSchatz) >>";
    pages.forEach(function (content, i) {
      const pid = pageIds[i];
      objs[pid] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + W + " " + H + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /ExtGState << /GSwm 5 0 R >> >> /Contents " + (pid + 1) + " 0 R >>";
      objs[pid + 1] = "<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream";
    });
    let pdf = "%PDF-1.4\n";
    const offsets = [];
    for (let i = 1; i < objs.length; i++) {
      offsets[i] = pdf.length;
      pdf += i + " 0 obj\n" + objs[i] + "\nendobj\n";
    }
    const xref = pdf.length;
    pdf += "xref\n0 " + objs.length + "\n0000000000 65535 f \n";
    for (let i = 1; i < objs.length; i++) pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    pdf += "trailer\n<< /Size " + objs.length + " /Root 1 0 R /Info 6 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return bytes;
  }
  function demoSheetTasks(w) {
    return Array.isArray(w.tasks) ? w.tasks.map(function (t) { return typeof t === "string" ? t : (t && (t.q || t.text)) || String(t); }) : [];
  }
  function downloadBytes(name, bytes) {
    const b = new Blob([bytes], { type: "application/pdf" });
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 1500);
    toast("\uD83D\uDCC4 " + name);
  }

  // Native app: MainActivity.savePdf draws the PDF itself and JS cannot add opacity there,
  // so the demo copy gets "Demo-PDF" in its header line ("LernSchatz  •  Klasse n  ·  Demo-PDF").
  let demoNativePdf = false;
  (function wrapNativeSavePdf() {
    function install() {
      const b = window.LernSchatzBilling;
      if (!b || typeof b.savePdf !== "function" || b.__lsDemoWm) return;
      const orig = b.savePdf.bind(b);
      b.savePdf = function (fileName, title, subtitle, tasksJson) {
        if (demoNativePdf) {
          demoNativePdf = false;
          subtitle = (subtitle ? subtitle + "  ·  " : "") + "Demo-PDF";
        }
        return orig(fileName, title, subtitle, tasksJson);
      };
      b.__lsDemoWm = true;
    }
    install();
    window.addEventListener("load", install);
  })();

  (function wrapDemoPdfWatermark() {
    function install() {
      if (window.__lsDemoPdfWatermark || typeof window.LS_DL_PDF !== "function") return;
      const prev = window.LS_DL_PDF; // already wrapped by the demo-limit guard above
      window.LS_DL_PDF = function (sheetId, opts) {
        const sheets = Array.isArray(window.LS_SHEETS) ? window.LS_SHEETS : [];
        const sh = sheets.find(function (w) { return String(w.id) === String(sheetId); });
        const g = sh ? Number(sh.g) : getFreeGrade();
        const wantsSolutions = opts && (opts.solutions || opts.withSolutions);
        const native = !!(window.LernSchatzBilling && typeof window.LernSchatzBilling.savePdf === "function");
        if (sh && !isPlusUser(g) && !wantsSolutions) {
          let used = "";
          try { used = localStorage.getItem(DEMO_PDF_KEY) || ""; } catch (_) {}
          // Same rule as the limit guard: allowed only for the first demo PDF (or the same one again).
          if (!used || used === String(sheetId) || used === "demo") {
            if (native) {
              demoNativePdf = true;
              try { return prev.apply(this, arguments); } finally { demoNativePdf = false; }
            }
            try {
              downloadBytes(sh.id + ".pdf", buildDemoPdf(sh.s + " Kl." + sh.g + " - " + sh.topic, "Klasse " + sh.g, demoSheetTasks(sh)));
              if (!used) localStorage.setItem(DEMO_PDF_KEY, String(sheetId));
              return;
            } catch (_) {}
          }
        }
        return prev.apply(this, arguments);
      };
      window.__lsDemoPdfWatermark = true;
    }
    install();
    window.addEventListener("load", install);
  })();

  window.LernSchatzDemo = {
    isPlus: isPlusUser,
    testUsed: function () { return readFlag(DEMO_TEST_KEY); },
    gameUsed: function () { return readFlag(DEMO_GAME_KEY); },
    pdfUsed: pdfUsed,
    buildDemoPdf: buildDemoPdf,
    watermarkText: DEMO_WM_TEXT
  };

  const DEMO_HUB_CSS = [
    "#freeModal .ls-sub-card{max-height:calc(100dvh - 16px);display:flex;flex-direction:column;overflow:hidden}",
    "#freeModal .ls-sub-b{overflow-y:auto;overflow-x:hidden}",
    "#freeModal .ls-dh{display:flex;flex-direction:column;gap:8px;padding:2px 2px 6px}",
    "#freeModal .ls-dh-grades{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}",
    "#freeModal .ls-dh-grade{min-height:36px;border:none;border-radius:12px;font:inherit;font-size:.82rem;font-weight:900;color:#6b4a22;background:#fff7ea;box-shadow:0 2px 0 #efd3ad;cursor:pointer}",
    "#freeModal .ls-dh-grade.is-on{color:#fff;background:linear-gradient(180deg,#2dd4bf,#0f8f80);box-shadow:0 2px 0 #0b5f56}",
    "#freeModal .ls-dh-grade.is-locked{opacity:.78}",
    "#freeModal .ls-dh-caption{margin:0;text-align:center;font-size:.68rem;font-weight:800;color:#8a6230}",
    "#freeModal .ls-dh-subjects{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}",
    "#freeModal .ls-dh-subj{min-width:0;border:none;border-radius:14px;padding:6px 3px 5px;background:#fff;box-shadow:inset 0 0 0 1.5px #f0dcc4;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit}",
    "#freeModal .ls-dh-subj.is-on{box-shadow:inset 0 0 0 2px #14b8a6;background:#f0fffb}",
    "#freeModal .ls-dh-subj img{width:34px;height:34px;object-fit:contain}",
    "#freeModal .ls-dh-subj span{font-size:.72rem;font-weight:900;color:#4a3424;line-height:1.1}",
    "#freeModal .ls-dh-subj em{font-style:normal;font-size:.52rem;line-height:1.15;font-weight:800;color:#0f6b60;text-align:center}",
    "#freeModal .ls-dh-list{display:flex;flex-direction:column;gap:6px}",
    "#freeModal .ls-dh-row{display:flex;align-items:center;gap:8px;width:100%;min-height:48px;padding:6px 8px;border:none;border-radius:14px;background:linear-gradient(180deg,#fff,#fff6ea);box-shadow:0 2px 0 #efd7b8;cursor:pointer;text-align:start;font:inherit}",
    "#freeModal .ls-dh-row.is-locked{background:#f1ece6;box-shadow:0 1px 0 #e5dcd2;opacity:.72}",
    "#freeModal .ls-dh-lock{display:inline-block;width:13px;height:13px;flex:0 0 13px;vertical-align:-2px;color:#9a6a3a}",
    "#freeModal .ls-dh-heading{display:flex;align-items:center;justify-content:space-between;gap:5px;min-width:0}",
    "#freeModal .ls-dh-used{display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;padding:3px 7px;border-radius:999px;background:#e8e0d6;color:#76512e;font-size:.64rem;font-weight:800;white-space:nowrap}",
    "#freeModal [data-dh='pdf'] small{white-space:nowrap}",
    "#freeModal .ls-dh-ico{flex:0 0 32px;display:flex;align-items:center;justify-content:center}",
    "#freeModal .ls-dh-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}",
    "#freeModal .ls-dh-txt strong{font-size:.86rem;font-weight:900;color:#4a2f18}",
    "#freeModal .ls-dh-txt small{font-size:.66rem;line-height:1.25;font-weight:700;color:#8a6844}",
    "#freeModal .ls-dh-go{flex:0 0 auto;font-size:1.05rem;font-weight:900;color:#0f766e}",
    "#freeModal .ls-dh-sol{display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;margin:0;padding:2px 6px;border:0;border-radius:999px;background:#f4e9d9;font:inherit;font-size:.61rem;line-height:1.3;font-weight:800;color:#8a6037;cursor:pointer;white-space:nowrap}",
    "#lsDhEnglishNote{margin:8px 0;padding:9px 12px;border-radius:12px;background:#effaf6;box-shadow:inset 0 0 0 1px #bce5d8;color:#176b5e;font-size:.8rem;font-weight:800;line-height:1.35}",
    "#freeModal .ls-dh-plus{padding:8px 10px;border-radius:14px;background:#f7f3ff;box-shadow:inset 0 0 0 1.5px #e2d4f7}",
    "#freeModal .ls-dh-plus strong{display:block;font-size:.76rem;color:#5b3a86}",
    "#freeModal .ls-dh-plus p{margin:3px 0 6px;font-size:.66rem;line-height:1.3;font-weight:700;color:#6d5a86}",
    "#freeModal .ls-dh-plus-cta{width:100%;min-height:36px;border:1.5px solid #d7c4f2;border-radius:12px;background:#fff;color:#5b3a86;font:inherit;font-size:.78rem;font-weight:900;cursor:pointer}",
    "#freeModal .ls-dh-later{align-self:center;border:none;background:transparent;color:#8a6844;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer;padding:4px 10px}",
    "#freeModal.open ~ #lsDemoLimitModal, body:has(#freeModal.open) #lsDemoLimitModal{align-items:flex-end;padding-bottom:10px;background:rgba(58,38,30,.12);backdrop-filter:none;-webkit-backdrop-filter:none}",
    "#freeModal.open ~ #lsDemoLimitModal .ls-dlm-card, body:has(#freeModal.open) #lsDemoLimitModal .ls-dlm-card{margin-bottom:4px;padding:12px 18px}",
    "body:has(#freeModal.open) #lsDemoLimitModal .ls-dlm-ico{width:36px;height:36px}"
  ].join("");

  function injectDemoHubCss() {
    if (document.getElementById("lsDemoHubCss")) return;
    const st = document.createElement("style");
    st.id = "lsDemoHubCss";
    st.textContent = DEMO_HUB_CSS;
    document.head.appendChild(st);
  }

  function bootDemoHub() {
    injectDemoHubCss();
    installDemoHub();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootDemoHub);
  else bootDemoHub();
  window.addEventListener("load", bootDemoHub);

})();
