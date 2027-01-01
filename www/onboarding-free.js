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
      const v = Number(localStorage.getItem(FREE_GRADE_KEY) || localStorage.getItem("ls_spiele_grade"));
      if (v >= 1 && v <= 4) return v;
    } catch (_) {}
    return 1;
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
  // PARENT GATE MODAL (#parentGateModal) — Random multiplication every time!
  // =========================================================================
  let gateCallback = null;
  let gateAns = 0;
  function newGateQuestion() {
    const a = 6 + Math.floor(Math.random() * 6); // 6..11
    const b = 6 + Math.floor(Math.random() * 6); // 6..11
    gateAns = a * b;
    return a + " × " + b + " = ?";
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
      '<input id="pgInp" class="ls-onb-inp" type="number" inputmode="numeric" autocomplete="off" placeholder="' + esc(tx("gatePh")) + '" style="text-align:center;font-size:1.3rem">' +
      '<p class="ls-pg-err" id="pgErr" style="display:none"></p>' +
      '<button type="button" class="ls-onb-go" id="pgGo" style="margin-top:12px">' + esc(tx("gateCheck")) + '</button>';

    function check() {
      const inp = document.getElementById("pgInp");
      const val = Number((inp ? inp.value : "").trim());
      if (val === gateAns) {
        const cb = gateCallback;
        closeParentGate();
        if (typeof cb === "function") setTimeout(cb, 80);
      } else {
        const err = document.getElementById("pgErr");
        if (err) { err.textContent = tx("gateWrong"); err.style.display = "block"; }
        const qEl = document.getElementById("pgQ");
        if (qEl) qEl.textContent = newGateQuestion();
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

    const gsi = document.getElementById("gsiPanel");
    if (gsi) { gsi.style.display = "block"; body.querySelector("#eltGsiHost").appendChild(gsi); }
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
        if (!m) return;
        const g = Number(m[1]);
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
      if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(g);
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
    ".ls-card-locked{opacity:.88;background:linear-gradient(180deg,#f8fafc,#eef2f7) !important;border-color:#cbd5e1 !important}",
    ".ls-lock-badge{position:absolute;top:10px;right:10px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;pointer-events:none}",
    ".ls-lock-badge img{width:30px;height:30px;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.22))}",
    ".ls-free-pill{position:absolute;top:10px;right:10px;padding:3px 9px;border-radius:999px;font-size:.72rem;font-weight:900;color:#14532d;background:linear-gradient(180deg,#dcfce7,#86efac);box-shadow:0 2px 0 #22c55e;pointer-events:none}"
  ].join("\n");

  function wrapBack() {
    const prev = window.LernSchatzBack;
    window.LernSchatzBack = function () {
      if (closeParentGate()) return true;
      if (closeElternbereich()) return true;
      return typeof prev === "function" ? prev() : false;
    };
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeParentGate(); closeElternbereich(); }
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
})();
