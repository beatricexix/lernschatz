/* LernSchatz — fluffy subscription modal (sub-modal-fluffy, 12-plan tiered model)
   Load AFTER home-ny.js, onboarding-free.js, and billing-account.js:
     <link rel="stylesheet" href="sub-modal-fluffy.css">
     <script src="sub-modal-fluffy.js"></script>
*/
(function () {
  "use strict";

  var LANGS = ["de", "en", "fr", "ro", "tr", "pl", "ru", "ar", "it", "es", "uk", "fa", "sr"];
  var LOCALES = { de: "de-DE", en: "en-IE", fr: "fr-FR", ro: "ro-RO", tr: "tr-TR", pl: "pl-PL", ru: "ru-RU", ar: "ar", it: "it-IT", es: "es-ES", uk: "uk-UA", fa: "fa-IR", sr: "sr-Latn-RS" };
  var AVATARS = ["avatar-bunny", "avatar-bear", "avatar-fox", "avatar-owl", "avatar-dino"];

  // 12-plan integer-cent pricing (zero floating-point errors)
  var SINGLE_PRICE_CENTS = { 1: 899, 2: 1099, 3: 1299, 4: 1499 };
  var FAMILY_BASE_CENTS = { low: 1499, high: 1999 };
  var EXTRA_CHILD_CENTS = 500;

  function formatEuroDE(cents) {
    return (cents / 100).toFixed(2).replace(".", ",") + "\u00A0€";
  }

  function getSubscriptionQuote(grades) {
    var list = Array.isArray(grades) && grades.length ? grades : [1];
    var count = Math.min(Math.max(list.length, 1), 5);
    var activeGrades = list.slice(0, count).map(function (g) {
      var n = Number(g);
      return (n >= 1 && n <= 4) ? n : 1;
    });
    var maxGrade = Math.max.apply(null, activeGrades);

    if (count === 1) {
      var singleCents = SINGLE_PRICE_CENTS[maxGrade];
      return {
        productId: "sub_single_k" + maxGrade,
        isFamily: false,
        childCount: 1,
        grades: activeGrades,
        maxGrade: maxGrade,
        priceCents: singleCents,
        regularTotalCents: singleCents,
        savingsCents: 0,
        savingsPercent: 0,
        perChildCents: singleCents
      };
    }

    var tier = maxGrade <= 2 ? "low" : "high";
    var priceCents = FAMILY_BASE_CENTS[tier] + (count - 2) * EXTRA_CHILD_CENTS;
    var regularTotalCents = activeGrades.reduce(function (sum, g) {
      return sum + SINGLE_PRICE_CENTS[g];
    }, 0);
    var savingsCents = Math.max(0, regularTotalCents - priceCents);
    var savingsPercent = regularTotalCents > 0
      ? Math.round((savingsCents / regularTotalCents) * 100)
      : 0;
    var perChildCents = Math.round(priceCents / count);

    return {
      productId: "sub_family_" + count + "_" + tier,
      isFamily: true,
      tier: tier,
      childCount: count,
      grades: activeGrades,
      maxGrade: maxGrade,
      priceCents: priceCents,
      regularTotalCents: regularTotalCents,
      savingsCents: savingsCents,
      savingsPercent: savingsPercent,
      perChildCents: perChildCents
    };
  }

  // Localized copy across all 13 app languages
  var T = {
    de: {
      titleOne: "LernSchatz Plus – für dein Kind", titleMany: "LernSchatz Plus – für deine Kinder",
      sub: "Alle Inhalte freischalten · monatlich kündbar",
      kids: "Wie viele Kinder?", child: ["Kind", "Kinder"], childSlot: "Kind {i}",
      gradesOne: "Klasse wählen", gradesMany: "Klassen wählen",
      multiHint: "Preis richtet sich nach Kinderanzahl und höchster Klasse.",
      grade: "Klasse", gradeShort: "Kl.",
      profile: "Jedes Kind: eigenes Profil",
      sibFrom: "Geschwister-Rabatt ab 2 Kindern", sibOn: "Geschwister-Rabatt aktiv",
      single: "Einzel-Abo", family: "Familien-Abo",
      promoPill: "1. Monat -50 %",
      saveBadge: "Sparst {p} ({pct} %)",
      perChild: "~{p} / Kind",
      unlockedSingle: "Freigeschaltet: Klasse {g}",
      unlockedFamily: "Freigeschaltet: {list}",
      insteadOf: "statt {p} einzeln",
      introLine: "1.\u00A0Monat nur {intro} {discount}, danach {reg}\u00A0/\u00A0{m}",
      ctaIntro: "Jetzt mit -50 % starten", ctaSub: "1. Monat nur {intro}", ctaAfter: "danach {reg}\u00A0/\u00A0{m} · jederzeit kündbar",
      ben: ["Arbeitsblätter", "Spiele", "Tests", "Wissen"],
      trust4: ["Ohne Werbung", "Orientiert am LehrplanPLUS", "PDF-Druck inklusive", "Jederzeit kündbar"],
      pillGrade1: "Perfekt für den Schulstart in Klasse 1",
      pillGrade2: "Ideal für Zahlenraum bis 100 & Einmaleins",
      pillGrade3: "Stark in Mathe, Deutsch, Englisch & HSU (Klasse 3)",
      pillGrade4: "Ideal für die Übertrittsvorbereitung in Klasse 4",
      pillMultiWith4: "Ideal für Grundschule & Übertrittsvorbereitung",
      pillMultiNo4: "Ideal für die Grundschule (Bayern)",
      pillOther: "Ideal für die Grundschule (Klasse {g})",
      cta: "Jetzt mit -50 % starten", free: "Erst kostenlos reinschauen",
      legal: "Intro-Angebot gilt für den 1. Monat, danach automatische Verlängerung zum regulären Monatspreis. Jederzeit in Google Play kündbar. Kauf nur durch Eltern.",
      upgradeNote: "Beim Wechsel in eine höhere Preisklasse erfolgt eine Anpassung nur nach Zustimmung der Eltern.",
      secure: "Sicher über Google Play", vat: "Alle Preise inkl. MwSt.",
      agb: "AGB", privacy: "Datenschutz", month: "Monat", close: "Schließen",
      pgTitle: "Eltern-Check", pgSub: "Kauf nur durch Eltern",
      pgPrompt: "Bitte löse diese Aufgabe, um fortzufahren:",
      pgWordPrompt: "Tippe als Zahl:",
      pgPh: "Ergebnis", pgCancel: "Abbrechen", pgGo: "Weiter",
      pgWrong: "Nicht ganz richtig – neue Aufgabe!",
      pgWait: "Zu viele falsche Versuche. Bitte warte kurz ({s} s).",
      pgExternal: "Externe Seite öffnen",
      pgUpgrade: "Klassenwechsel bestätigen"
    },
    en: {
      titleOne: "Plan for your child", titleMany: "Plan for your children",
      sub: "Cancel anytime on Google Play",
      kids: "How many children?", child: ["child", "children"], childSlot: "Child {i}",
      gradesOne: "Choose a grade", gradesMany: "Choose grade per child",
      multiHint: "Price depends on number of children and highest grade.",
      grade: "Grade", gradeShort: "Gr.",
      profile: "Each child: own profile",
      sibFrom: "Sibling discount from 2 children", sibOn: "Sibling discount active",
      single: "Single plan", family: "Family Pack",
      saveBadge: "Save {p} ({pct}%)",
      perChild: "~{p} / child",
      unlockedSingle: "Unlocked: Grade {g}",
      unlockedFamily: "Unlocked: {list}",
      insteadOf: "instead of {p} separately",
      introLine: "1st month only {intro} {discount}, then {reg} / {m}",
      ctaIntro: "Subscribe now · 1st month {intro}", ctaAfter: "then {reg} / {m} · cancel anytime",
      ben: ["Worksheets", "Games", "Tests", "Knowledge"],
      trust4: ["No ads", "Aligned with LehrplanPLUS", "Cancel anytime", "PDF print & offline"],
      pillGrade4: "Ideal for Grade 4 transfer preparation",
      pillOther: "Ideal for primary school (Grade {g})",
      cta: "Subscribe now", free: "Continue for free",
      legal: "Monthly subscription, renews automatically, cancel anytime in Google Play. Purchases by parents only.",
      upgradeNote: "Switching to a higher price tier only happens with parent approval.",
      secure: "Secure via Google Play", vat: "All prices incl. VAT",
      agb: "Terms", privacy: "Privacy", month: "month", close: "Close",
      pgTitle: "Parent check", pgSub: "Purchases by parents only",
      pgPrompt: "Please solve this question to continue:",
      pgWordPrompt: "Type as a number:",
      pgPh: "Answer", pgCancel: "Cancel", pgGo: "Continue",
      pgWrong: "Not quite right – try a new question!",
      pgWait: "Too many wrong attempts. Please wait ({s} s).",
      pgExternal: "Open external page",
      pgUpgrade: "Confirm grade upgrade"
    },
    fr: {
      titleOne: "Abonnement pour votre enfant", titleMany: "Abonnement pour vos enfants",
      sub: "Résiliable sur Google Play",
      kids: "Combien d'enfants ?", child: ["enfant", "enfants"], childSlot: "Enfant {i}",
      gradesOne: "Choisir la classe", gradesMany: "Classe par enfant",
      multiHint: "Le prix dépend du nombre d'enfants et de la classe la plus élevée.",
      grade: "Classe", gradeShort: "Cl.",
      profile: "Chaque enfant : son propre profil",
      sibFrom: "Réduction fratrie dès 2 enfants", sibOn: "Réduction fratrie active",
      single: "Abo individuel", family: "Pack Famille",
      saveBadge: "Économisez {p} ({pct} %)",
      perChild: "~{p} / enfant",
      unlockedSingle: "Débloqué : Classe {g}",
      unlockedFamily: "Débloqué : {list}",
      insteadOf: "au lieu de {p} séparément",
      introLine: "1er mois {intro} {discount}, puis {reg} / {m}",
      ctaIntro: "S'abonner · 1er mois {intro}", ctaAfter: "puis {reg} / {m} · résiliable à tout moment",
      ben: ["Fiches", "Jeux", "Tests", "Savoir"],
      trust4: ["Sans publicité", "Inspiré du LehrplanPLUS", "Résiliable à tout moment", "PDF & hors ligne"],
      pillGrade4: "Idéal pour préparer le passage après la classe 4",
      pillOther: "Idéal pour l'école primaire (Classe {g})",
      cta: "S'abonner", free: "Continuer gratuitement",
      legal: "Abonnement mensuel à renouvellement automatique, résiliable à tout moment sur Google Play. Achat réservé aux parents.",
      upgradeNote: "Le passage à un niveau supérieur ne se fait qu'avec l'accord des parents.",
      secure: "Paiement sécurisé via Google Play", vat: "Tous les prix TTC",
      agb: "CGV", privacy: "Confidentialité", month: "mois", close: "Fermer",
      pgTitle: "Vérification parents", pgSub: "Achat réservé aux parents",
      pgPrompt: "Résous cette opération pour continuer :",
      pgWordPrompt: "Écris en chiffres :",
      pgPh: "Réponse", pgCancel: "Annuler", pgGo: "Continuer",
      pgWrong: "Incorrect – nouvelle question !",
      pgWait: "Trop d'essais incorrects. Patientez ({s} s).",
      pgExternal: "Ouvrir la page externe",
      pgUpgrade: "Confirmer le changement de classe"
    },
    ro: {
      titleOne: "Abonament pentru copilul tău", titleMany: "Abonament pentru copiii tăi",
      sub: "Anulabil oricând în Google Play",
      kids: "Câți copii?", child: ["copil", "copii"], childSlot: "Copil {i}",
      gradesOne: "Alege clasa", gradesMany: "Alege clasa fiecărui copil",
      multiHint: "Prețul depinde de numărul de copii și de clasa cea mai mare.",
      grade: "Clasa", gradeShort: "Cl.",
      profile: "Fiecare copil: profil propriu",
      sibFrom: "Reducere frați de la 2 copii", sibOn: "Reducere frați activă",
      single: "Abonament individual", family: "Pachet Familie",
      saveBadge: "Economisești {p} ({pct} %)",
      perChild: "~{p} / copil",
      unlockedSingle: "Deblocat: Clasa {g}",
      unlockedFamily: "Deblocat: {list}",
      insteadOf: "în loc de {p} separat",
      introLine: "Luna 1 doar {intro} {discount}, apoi {reg} / {m}",
      ctaIntro: "Abonează-te · Luna 1: {intro}", ctaAfter: "apoi {reg} / {m} · anulabil oricând",
      ben: ["Fișe", "Jocuri", "Teste", "Cunoștințe"],
      trust4: ["Fără reclame", "Orientat după LehrplanPLUS", "Anulabil oricând", "PDF & offline"],
      pillGrade4: "Ideal pentru pregătirea trecerii din clasa a 4-a",
      pillOther: "Ideal pentru școala primară (Clasa {g})",
      cta: "Abonează-te acum", free: "Continuă gratuit",
      legal: "Abonament lunar cu reînnoire automată, anulabil oricând în Google Play. Achiziții doar pentru părinți.",
      upgradeNote: "Trecerea într-o categorie superioară de preț se face doar cu acordul părinților.",
      secure: "Plată sigură prin Google Play", vat: "Toate prețurile includ TVA",
      agb: "Termeni", privacy: "Confidențialitate", month: "lună", close: "Închide",
      pgTitle: "Verificare părinți", pgSub: "Achiziții doar pentru părinți",
      pgPrompt: "Rezolvă această cerință pentru a continua:",
      pgWordPrompt: "Scrie cu cifre:",
      pgPh: "Rezultat", pgCancel: "Anulează", pgGo: "Continuă",
      pgWrong: "Incorect – întrebare nouă!",
      pgWait: "Prea multe încercări greșite. Așteaptă ({s} s).",
      pgExternal: "Deschide pagina externă",
      pgUpgrade: "Confirmă schimbarea clasei"
    },
    tr: {
      titleOne: "Çocuğun için abonelik", titleMany: "Çocukların için abonelik",
      sub: "Google Play’den istediğin zaman iptal et",
      kids: "Kaç çocuk?", child: ["çocuk", "çocuk"], childSlot: "Çocuk {i}",
      gradesOne: "Sınıf seç", gradesMany: "Her çocuk için sınıf seç",
      multiHint: "Fiyat çocuk sayısına ve en yüksek sınıfa göre belirlenir.",
      grade: "Sınıf", gradeShort: "Snf.",
      profile: "Her çocuk: kendi profili",
      sibFrom: "2 çocuktan itibaren kardeş indirimi", sibOn: "Kardeş indirimi aktif",
      single: "Tekli abonelik", family: "Aile Paketi",
      saveBadge: "{p} tasarruf (%{pct})",
      perChild: "~{p} / çocuk",
      unlockedSingle: "Açık: Sınıf {g}",
      unlockedFamily: "Açık: {list}",
      insteadOf: "ayrı ayrı {p} yerine",
      introLine: "İlk ay sadece {intro} {discount}, sonra {reg} / {m}",
      ctaIntro: "Şimdi abone ol · 1. ay {intro}", ctaAfter: "sonra {reg} / {m} · istediğin zaman iptal",
      ben: ["Çalışma kağıtları", "Oyunlar", "Testler", "Bilgi"],
      trust4: ["Reklamsız", "LehrplanPLUS'a yönelik", "İstediğin zaman iptal", "PDF & çevrimdışı"],
      pillGrade4: "4. sınıf geçiş sınavına hazırlık için ideal",
      pillOther: "İlkokul için ideal (Sınıf {g})",
      cta: "Şimdi abone ol", free: "Ücretsiz devam et",
      legal: "Aylık otomatik yenilenen abonelik, Google Play’den istediğin zaman iptal edilebilir. Satın alma yalnızca veliler içindir.",
      upgradeNote: "Daha yüksek fiyat grubuna geçiş yalnızca veli onayıyla yapılır.",
      secure: "Google Play ile güvenli ödeme", vat: "Tüm fiyatlara KDV dahildir",
      agb: "Koşullar", privacy: "Gizlilik", month: "ay", close: "Kapat",
      pgTitle: "Veli kontrolü", pgSub: "Satın alma yalnızca veliler içindir",
      pgPrompt: "Devam etmek için bu soruyu çöz:",
      pgWordPrompt: "Sayı olarak yaz:",
      pgPh: "Sonuç", pgCancel: "İptal", pgGo: "Devam",
      pgWrong: "Yanlış – yeni soru!",
      pgWait: "Çok fazla yanlış deneme. Lütfen bekle ({s} sn).",
      pgExternal: "Harici sayfayı aç",
      pgUpgrade: "Sınıf değişikliğini onayla"
    },
    pl: {
      titleOne: "Subskrypcja dla twojego dziecka", titleMany: "Subskrypcja dla twoich dzieci",
      sub: "Anuluj w Google Play w dowolnym momencie",
      kids: "Ile dzieci?", child: ["dziecko", "dzieci", "dzieci"], childSlot: "Dziecko {i}",
      gradesOne: "Wybierz klasę", gradesMany: "Wybierz klasę dla każdego dziecka",
      multiHint: "Cena zależy od liczby dzieci i najwyższej klasy.",
      grade: "Klasa", gradeShort: "kl.",
      profile: "Każde dziecko: własny profil",
      sibFrom: "Zniżka dla rodzeństwa od 2 dzieci", sibOn: "Zniżka dla rodzeństwa aktywna",
      single: "Pojedyncza", family: "Pakiet Rodzinny",
      saveBadge: "Oszczędzasz {p} ({pct} %)",
      perChild: "~{p} / dziecko",
      unlockedSingle: "Odblokowane: Klasa {g}",
      unlockedFamily: "Odblokowane: {list}",
      insteadOf: "zamiast {p} osobno",
      introLine: "1. miesiąc tylko {intro} {discount}, potem {reg} / {m}",
      ctaIntro: "Subskrybuj teraz · 1. miesiąc {intro}", ctaAfter: "potem {reg} / {m} · anuluj w każdej chwili",
      ben: ["Karty pracy", "Gry", "Testy", "Wiedza"],
      trust4: ["Bez reklam", "Zgodnie z LehrplanPLUS", "Anuluj w każdej chwili", "PDF & offline"],
      pillGrade4: "Idealne do przygotowania do przejścia po klasie 4",
      pillOther: "Idealne dla szkoły podstawowej (Klasa {g})",
      cta: "Subskrybuj teraz", free: "Kontynuuj za darmo",
      legal: "Subskrypcja miesięczna z automatycznym odnawianiem, anuluj w dowolnym momencie w Google Play. Zakupy tylko dla rodziców.",
      upgradeNote: "Zmiana na wyższy poziom cenowy następuje tylko za zgodą rodziców.",
      secure: "Bezpiecznie przez Google Play", vat: "Wszystkie ceny zawierają VAT",
      agb: "Regulamin", privacy: "Prywatność", month: "miesiąc", close: "Zamknij",
      pgTitle: "Kontrola rodzica", pgSub: "Zakupy tylko dla rodziców",
      pgPrompt: "Rozwiąż zadanie, aby kontynuować:",
      pgWordPrompt: "Wpisz jako liczbę:",
      pgPh: "Wynik", pgCancel: "Anuluj", pgGo: "Dalej",
      pgWrong: "Niepoprawnie – nowe pytanie!",
      pgWait: "Zbyt wiele błędnych prób. Poczekaj ({s} s).",
      pgExternal: "Otwórz stronę zewnętrzną",
      pgUpgrade: "Potwierdź zmianę klasy"
    },
    ru: {
      titleOne: "Подписка для вашего ребёнка", titleMany: "Подписка для ваших детей",
      sub: "Отмена в любое время в Google Play",
      kids: "Сколько детей?", child: ["ребёнок", "ребёнка", "детей"], childSlot: "Ребёнок {i}",
      gradesOne: "Выберите класс", gradesMany: "Класс для каждого ребёнка",
      multiHint: "Цена зависит от числа детей и старшего класса.",
      grade: "Класс", gradeShort: "кл.",
      profile: "У каждого ребёнка свой профиль",
      sibFrom: "Скидка от 2 детей", sibOn: "Семейная скидка активна",
      single: "Одна подписка", family: "Семейный пакет",
      saveBadge: "Экономия {p} ({pct} %)",
      perChild: "~{p} / ребёнок",
      unlockedSingle: "Открыто: Класс {g}",
      unlockedFamily: "Открыто: {list}",
      insteadOf: "вместо {p} отдельно",
      introLine: "1-й месяц {intro} {discount}, далее {reg} / {m}",
      ctaIntro: "Подписаться · 1-й месяц {intro}", ctaAfter: "далее {reg} / {m} · отмена в любое время",
      ben: ["Листы", "Игры", "Тесты", "Знания"],
      trust4: ["Без рекламы", "По программе LehrplanPLUS", "Отмена в любое время", "PDF и офлайн"],
      pillGrade4: "Идеально для подготовки к переходу после 4 класса",
      pillOther: "Идеально для начальной школы (Класс {g})",
      cta: "Подписаться", free: "Продолжить бесплатно",
      legal: "Ежемесячная подписка с автопродлением, отмена в любое время в Google Play. Покупки только для родителей.",
      upgradeNote: "Переход на более высокий тариф происходит только с согласия родителей.",
      secure: "Безопасная оплата через Google Play", vat: "Все цены включают НДС",
      agb: "Условия", privacy: "Конфиденциальность", month: "месяц", close: "Закрыть",
      pgTitle: "Проверка для родителей", pgSub: "Покупки только для родителей",
      pgPrompt: "Решите задачу, чтобы продолжить:",
      pgWordPrompt: "Введите числом:",
      pgPh: "Ответ", pgCancel: "Отмена", pgGo: "Далее",
      pgWrong: "Неверно — новая задача!",
      pgWait: "Слишком много неверных попыток. Подождите ({s} с).",
      pgExternal: "Открыть внешнюю страницу",
      pgUpgrade: "Подтвердить смену класса"
    },
    ar: {
      titleOne: "اشتراك لطفلك", titleMany: "اشتراك لأطفالك",
      sub: "يمكن الإلغاء في أي وقت عبر Google Play",
      kids: "كم عدد الأطفال؟", child: ["طفل", "طفلان", "أطفال", "طفلاً"], childSlot: "طفل {i}",
      gradesOne: "اختر الصف", gradesMany: "اختر الصف لكل طفل",
      multiHint: "يتحدد السعر حسب عدد الأطفال وأعلى صف.",
      grade: "الصف", gradeShort: "الصف",
      profile: "لكل طفل ملفه الخاص",
      sibFrom: "خصم الإخوة ابتداءً من طفلين", sibOn: "خصم الإخوة مفعّل",
      single: "اشتراك فردي", family: "باقة العائلة",
      saveBadge: "وفّر {p} ({pct}%)",
      perChild: "~{p} / طفل",
      unlockedSingle: "مفتوح: الصف {g}",
      unlockedFamily: "مفتوح: {list}",
      insteadOf: "بدلًا من {p} منفردة",
      introLine: "الشهر الأول {intro} {discount} ثم {reg} / {m}",
      ctaIntro: "اشترك الآن · الشهر الأول {intro}", ctaAfter: "ثم {reg} / {m} · إلغاء في أي وقت",
      ben: ["أوراق عمل", "ألعاب", "اختبارات", "المعرفة"],
      trust4: ["بدون إعلانات", "وفق منهج LehrplanPLUS", "إلغاء في أي وقت", "PDF وبدون إنترنت"],
      pillGrade4: "مثالي للتحضير للانتقال بعد الصف الرابع",
      pillOther: "مثالي للمدرسة الابتدائية (الصف {g})",
      cta: "اشترك الآن", free: "المتابعة مجاناً",
      legal: "اشتراك شهري يتجدد تلقائياً ويمكن إلغاؤه في أي وقت عبر Google Play. الشراء للآباء فقط.",
      upgradeNote: "الانتقال إلى فئة سعرية أعلى لا يتم إلا بموافقة الوالدين.",
      secure: "دفع آمن عبر Google Play", vat: "جميع الأسعار شاملة الضريبة",
      agb: "الشروط", privacy: "الخصوصية", month: "شهر", close: "إغلاق",
      pgTitle: "تحقق الوالدين", pgSub: "الشراء للآباء فقط",
      pgPrompt: "حل هذه المسألة للمتابعة:",
      pgWordPrompt: "اكتب بالأرقام:",
      pgPh: "الناتج", pgCancel: "إلغاء", pgGo: "متابعة",
      pgWrong: "غير صحيح – سؤال جديد!",
      pgWait: "محاولات خاطئة كثيرة. يرجى الانتظار ({s} ث).",
      pgExternal: "فتح صفحة خارجية",
      pgUpgrade: "تأكيد تغيير الصف"
    },
    it: {
      titleOne: "Abbonamento per tuo figlio", titleMany: "Abbonamento per i tuoi figli",
      sub: "Disdicibile su Google Play",
      kids: "Quanti bambini?", child: ["bambino", "bambini"], childSlot: "Bambino {i}",
      gradesOne: "Scegli la classe", gradesMany: "Classe per bambino",
      multiHint: "Il prezzo dipende dal numero di bambini e dalla classe più alta.",
      grade: "Classe", gradeShort: "Cl.",
      profile: "Ogni bambino: il proprio profilo",
      sibFrom: "Sconto fratelli da 2 bambini", sibOn: "Sconto fratelli attivo",
      single: "Abbonamento singolo", family: "Pacchetto Famiglia",
      saveBadge: "Risparmi {p} ({pct} %)",
      perChild: "~{p} / bambino",
      unlockedSingle: "Sbloccato: Classe {g}",
      unlockedFamily: "Sbloccato: {list}",
      insteadOf: "invece di {p} singoli",
      introLine: "1° mese {intro} {discount}, poi {reg} / {m}",
      ctaIntro: "Abbonati ora · 1° mese {intro}", ctaAfter: "poi {reg} / {m} · disdici quando vuoi",
      ben: ["Schede", "Giochi", "Test", "Sapere"],
      trust4: ["Senza pubblicità", "Orientato al LehrplanPLUS", "Disdici quando vuoi", "PDF & offline"],
      pillGrade4: "Ideale per preparare il passaggio dopo la classe 4",
      pillOther: "Ideale per la scuola primaria (Classe {g})",
      cta: "Abbonati ora", free: "Continua gratis",
      legal: "Abbonamento mensile con rinnovo automatico, disdicibile in qualsiasi momento su Google Play. Acquisto riservato ai genitori.",
      upgradeNote: "Il passaggio a una fascia superiore avviene solo con il consenso dei genitori.",
      secure: "Pagamento sicuro con Google Play", vat: "Tutti i prezzi IVA inclusa",
      agb: "Termini", privacy: "Privacy", month: "mese", close: "Chiudi",
      pgTitle: "Verifica genitori", pgSub: "Acquisto riservato ai genitori",
      pgPrompt: "Risolvi questa operazione per continuare:",
      pgWordPrompt: "Scrivi in cifre:",
      pgPh: "Risultato", pgCancel: "Annulla", pgGo: "Continua",
      pgWrong: "Non corretto – nuova domanda!",
      pgWait: "Troppi tentativi errati. Attendi ({s} s).",
      pgExternal: "Apri pagina esterna",
      pgUpgrade: "Conferma cambio classe"
    },
    es: {
      titleOne: "Suscripción para tu hijo", titleMany: "Suscripción para tus hijos",
      sub: "Cancela en Google Play cuando quieras",
      kids: "¿Cuántos niños?", child: ["niño", "niños"], childSlot: "Niño {i}",
      gradesOne: "Elige el curso", gradesMany: "Curso por niño",
      multiHint: "El precio depende del número de niños y del curso más alto.",
      grade: "Curso", gradeShort: "Curso",
      profile: "Cada niño: su propio perfil",
      sibFrom: "Descuento hermanos desde 2 niños", sibOn: "Descuento hermanos activo",
      single: "Suscripción individual", family: "Pack Familiar",
      saveBadge: "Ahorras {p} ({pct} %)",
      perChild: "~{p} / niño",
      unlockedSingle: "Desbloqueado: Curso {g}",
      unlockedFamily: "Desbloqueado: {list}",
      insteadOf: "en lugar de {p} por separado",
      introLine: "1.er mes {intro} {discount}, luego {reg} / {m}",
      ctaIntro: "Suscribirse ahora · 1.er mes {intro}", ctaAfter: "luego {reg} / {m} · cancela cuando quieras",
      ben: ["Fichas", "Juegos", "Tests", "Saber"],
      trust4: ["Sin anuncios", "Basado en LehrplanPLUS", "Cancela cuando quieras", "PDF y sin conexión"],
      pillGrade4: "Ideal para preparar el paso tras 4.º curso",
      pillOther: "Ideal para primaria (Curso {g})",
      cta: "Suscribirse ahora", free: "Continuar gratis",
      legal: "Suscripción mensual con renovación automática, cancelable en cualquier momento en Google Play. Compra solo para padres.",
      upgradeNote: "El cambio a una tarifa superior solo se realiza con aprobación de los padres.",
      secure: "Pago seguro con Google Play", vat: "Todos los precios incluyen IVA",
      agb: "Condiciones", privacy: "Privacidad", month: "mes", close: "Cerrar",
      pgTitle: "Control parental", pgSub: "Compra solo para padres",
      pgPrompt: "Resuelve esta operación para continuar:",
      pgWordPrompt: "Escribe en números:",
      pgPh: "Resultado", pgCancel: "Cancelar", pgGo: "Continuar",
      pgWrong: "Incorrecto – ¡nueva pregunta!",
      pgWait: "Demasiados intentos incorrectos. Espera ({s} s).",
      pgExternal: "Abrir página externa",
      pgUpgrade: "Confirmar cambio de curso"
    },
    uk: {
      titleOne: "Підписка для вашої дитини", titleMany: "Підписка для ваших дітей",
      sub: "Скасування в Google Play у будь-який час",
      kids: "Скільки дітей?", child: ["дитина", "дитини", "дітей"], childSlot: "Дитина {i}",
      gradesOne: "Оберіть клас", gradesMany: "Клас для кожної дитини",
      multiHint: "Ціна залежить від кількості дітей і старшого класу.",
      grade: "Клас", gradeShort: "кл.",
      profile: "У кожної дитини свій профіль",
      sibFrom: "Знижка від 2 дітей", sibOn: "Сімейна знижка активна",
      single: "Одна підписка", family: "Сімейний пакет",
      saveBadge: "Економія {p} ({pct} %)",
      perChild: "~{p} / дитина",
      unlockedSingle: "Відкрито: Клас {g}",
      unlockedFamily: "Відкрито: {list}",
      insteadOf: "замість {p} окремо",
      introLine: "1-й місяць {intro} {discount}, далі {reg} / {m}",
      ctaIntro: "Підписатися · 1-й місяць {intro}", ctaAfter: "далі {reg} / {m} · скасування будь-коли",
      ben: ["Аркуші", "Ігри", "Тести", "Знання"],
      trust4: ["Без реклами", "За програмою LehrplanPLUS", "Скасування будь-коли", "PDF та офлайн"],
      pillGrade4: "Ідеально для підготовки до переходу після 4 класу",
      pillOther: "Ідеально для початкової школи (Клас {g})",
      cta: "Підписатися", free: "Продовжити безкоштовно",
      legal: "Щомісячна підписка з автоподовженням, скасування будь-коли в Google Play. Покупки лише для батьків.",
      upgradeNote: "Перехід на вищий тариф відбувається лише за згодою батьків.",
      secure: "Безпечна оплата через Google Play", vat: "Усі ціни включають ПДВ",
      agb: "Умови", privacy: "Конфіденційність", month: "місяць", close: "Закрити",
      pgTitle: "Перевірка для батьків", pgSub: "Покупки лише для батьків",
      pgPrompt: "Розв’яжіть задачу, щоб продовжити:",
      pgWordPrompt: "Введіть числом:",
      pgPh: "Відповідь", pgCancel: "Скасувати", pgGo: "Далі",
      pgWrong: "Неправильно — нове питання!",
      pgWait: "Забагато неправильних спроб. Зачекайте ({s} с).",
      pgExternal: "Відкрити зовнішню сторінку",
      pgUpgrade: "Підтвердити зміну класу"
    },
    fa: {
      titleOne: "اشتراک برای فرزند شما", titleMany: "اشتراک برای فرزندان شما",
      sub: "لغو در هر زمان از Google Play",
      kids: "چند فرزند؟", child: ["فرزند", "فرزند"], childSlot: "فرزند {i}",
      gradesOne: "انتخاب پایه", gradesMany: "پایه هر فرزند را انتخاب کنید",
      multiHint: "قیمت بر اساس تعداد فرزندان و بالاترین پایه تعیین می‌شود.",
      grade: "پایه", gradeShort: "پایه",
      profile: "هر فرزند: نمایهٔ خودش",
      sibFrom: "تخفیف خواهر و برادر از ۲ فرزند", sibOn: "تخفیف خواهر و برادر فعال است",
      single: "اشتراک تکی", family: "بسته خانواده",
      saveBadge: "{p} صرفه‌جویی ({pct}٪)",
      perChild: "~{p} / فرزند",
      unlockedSingle: "باز شده: پایه {g}",
      unlockedFamily: "باز شده: {list}",
      insteadOf: "به جای {p} جداگانه",
      introLine: "ماه اول {intro} {discount}، سپس {reg} / {m}",
      ctaIntro: "همین حالا مشترک شوید · ماه اول {intro}", ctaAfter: "سپس {reg} / {m} · لغو در هر زمان",
      ben: ["کاربرگ", "بازی", "آزمون", "دانش"],
      trust4: ["بدون تبلیغ", "بر پایهٔ LehrplanPLUS", "لغو در هر زمان", "PDF و آفلاین"],
      pillGrade4: "مناسب آمادگی برای انتقال پس از پایه چهارم",
      pillOther: "مناسب دبستان (پایه {g})",
      cta: "همین حالا مشترک شوید", free: "ادامه رایگان",
      legal: "اشتراک ماهانه با تمدید خودکار، قابل لغو در هر زمان در Google Play. خرید فقط توسط والدین.",
      upgradeNote: "تغییر به سطح قیمتی بالاتر فقط با تأیید والدین انجام می‌شود.",
      secure: "پرداخت امن از طریق Google Play", vat: "همه قیمت‌ها شامل مالیات",
      agb: "شرایط", privacy: "حریم خصوصی", month: "ماه", close: "بستن",
      pgTitle: "بررسی والدین", pgSub: "خرید فقط توسط والدین",
      pgPrompt: "برای ادامه این مسئله را حل کنید:",
      pgWordPrompt: "به صورت عدد بنویسید:",
      pgPh: "پاسخ", pgCancel: "لغو", pgGo: "ادامه",
      pgWrong: "نادرست – سؤال جدید!",
      pgWait: "تلاش‌های نادرست زیاد بود. صبر کنید ({s} ثانیه).",
      pgExternal: "باز کردن صفحهٔ خارجی",
      pgUpgrade: "تأیید تغییر پایه"
    },
    sr: {
      titleOne: "Pretplata za tvoje dete", titleMany: "Pretplata za tvoju decu",
      sub: "Otkaži kad god želiš na Google Play",
      kids: "Koliko dece?", child: ["dete", "deteta", "dece"], childSlot: "Dete {i}",
      gradesOne: "Izaberi razred", gradesMany: "Razred po detetu",
      multiHint: "Cena zavisi od broja dece i najvišeg razreda.",
      grade: "Razred", gradeShort: "raz.",
      profile: "Svako dete: sopstveni profil",
      sibFrom: "Popust za braću i sestre od 2 deteta", sibOn: "Popust za braću i sestre aktivan",
      single: "Pojedinačna", family: "Porodični paket",
      saveBadge: "Štediš {p} ({pct} %)",
      perChild: "~{p} / dete",
      unlockedSingle: "Otključano: Razred {g}",
      unlockedFamily: "Otključano: {list}",
      insteadOf: "umesto {p} pojedinačno",
      introLine: "1. mesec samo {intro} {discount}, zatim {reg} / {m}",
      ctaIntro: "Pretplati se sada · 1. mesec {intro}", ctaAfter: "zatim {reg} / {m} · otkaži bilo kada",
      ben: ["Radni listovi", "Igre", "Testovi", "Znanje"],
      trust4: ["Bez reklama", "U skladu sa LehrplanPLUS", "Otkaži bilo kada", "PDF i oflajn"],
      pillGrade4: "Idealno za pripremu prelaska posle 4. razreda",
      pillOther: "Idealno za osnovnu školu (Razred {g})",
      cta: "Pretplati se sada", free: "Nastavi besplatno",
      legal: "Mesečna pretplata sa automatskim obnavljanjem, otkažite bilo kada u Google Play. Kupovina samo za roditelje.",
      upgradeNote: "Prelazak u viši cenovni razred moguć je samo uz saglasnost roditelja.",
      secure: "Bezbedno preko Google Play", vat: "Sve cene uključuju PDV",
      agb: "Uslovi", privacy: "Privatnost", month: "mesec", close: "Zatvori",
      pgTitle: "Provera za roditelje", pgSub: "Kupovina samo za roditelje",
      pgPrompt: "Rešite ovaj zadatak da biste nastavili:",
      pgWordPrompt: "Upišite kao broj:",
      pgPh: "Rezultat", pgCancel: "Otkaži", pgGo: "Nastavi",
      pgWrong: "Netačno – novo pitanje!",
      pgWait: "Previše pogrešnih pokušaja. Sačekajte ({s} s).",
      pgExternal: "Otvori spoljnu stranicu",
      pgUpgrade: "Potvrdi promenu razreda"
    }
  };

  // Four-digit number-word challenges for Type 3 Eltern-Check (13 languages)
  var WORD_CHALLENGES = {
    de: [
      [1384, "eintausenddreihundertvierundachtzig"],
      [2479, "zweitausendvierhundertneunundsiebzig"],
      [3628, "dreitausendsechshundertachtundzwanzig"],
      [4719, "viertausendsiebenhundertneunzehn"],
      [5842, "fünftausendachthundertzweiundvierzig"],
      [6394, "sechstausenddreihundertvierundneunzig"],
      [7563, "siebentausendfünfhundertdreiundsechzig"],
      [8296, "achttausendzweihundertsechsundneunzig"],
      [9417, "neuntausendvierhundertsiebzehn"]
    ],
    en: [
      [1384, "one thousand three hundred eighty-four"],
      [2479, "two thousand four hundred seventy-nine"],
      [3628, "three thousand six hundred twenty-eight"],
      [4719, "four thousand seven hundred nineteen"],
      [5842, "five thousand eight hundred forty-two"],
      [6394, "six thousand three hundred ninety-four"],
      [7563, "seven thousand five hundred sixty-three"],
      [8296, "eight thousand two hundred ninety-six"],
      [9417, "nine thousand four hundred seventeen"]
    ],
    fr: [
      [1384, "mille trois cent quatre-vingt-quatre"],
      [2479, "deux mille quatre cent soixante-dix-neuf"],
      [3628, "trois mille six cent vingt-huit"],
      [4719, "quatre mille sept cent dix-neuf"],
      [5842, "cinq mille huit cent quarante-deux"],
      [6394, "six mille trois cent quatre-vingt-quatorze"],
      [7563, "sept mille cinq cent soixante-trois"],
      [8296, "huit mille deux cent quatre-vingt-seize"],
      [9417, "neuf mille quatre cent dix-sept"]
    ],
    ro: [
      [1384, "o mie trei sute optzeci și patru"],
      [2479, "două mii patru sute șaptezeci și nouă"],
      [3628, "trei mii șase sute douăzeci și opt"],
      [4719, "patru mii șapte sute nouăsprezece"],
      [5842, "cinci mii opt sute patruzeci și doi"],
      [6394, "șase mii trei sute nouăzeci și patru"],
      [7563, "șapte mii cinci sute șaizeci și trei"],
      [8296, "opt mii două sute nouăzeci și șase"],
      [9417, "nouă mii patru sute șaptesprezece"]
    ],
    tr: [
      [1384, "bin üç yüz seksen dört"],
      [2479, "iki bin dört yüz yetmiş dokuz"],
      [3628, "üç bin altı yüz yirmi sekiz"],
      [4719, "dört bin yedi yüz on dokuz"],
      [5842, "beş bin sekiz yüz kırk iki"],
      [6394, "altı bin üç yüz doksan dört"],
      [7563, "yedi bin beş yüz altmış üç"],
      [8296, "sekiz bin iki yüz doksan altı"],
      [9417, "dokuz bin dört yüz on yedi"]
    ],
    pl: [
      [1384, "tysiąc trzysta osiemdziesiąt cztery"],
      [2479, "dwa tysiące czterysta siedemdziesiąt dziewięć"],
      [3628, "trzy tysiące sześćset dwadzieścia osiem"],
      [4719, "cztery tysiące siedemset dziewiętnaście"],
      [5842, "pięć tysięcy osiemset czterdzieści dwa"],
      [6394, "sześć tysięcy trzysta dziewięćdziesiąt cztery"],
      [7563, "siedem tysięcy pięćset sześćdziesiąt trzy"],
      [8296, "osiem tysięcy dwieście dziewięćdziesiąt sześć"],
      [9417, "dziewięć tysięcy czterysta siedemnaście"]
    ],
    ru: [
      [1384, "одна тысяча триста восемьдесят четыре"],
      [2479, "две тысячи четыреста семьдесят девять"],
      [3628, "три тысячи шестьсот двадцать восемь"],
      [4719, "четыре тысячи семьсот девятнадцать"],
      [5842, "пять тысяч восемьсот сорок два"],
      [6394, "шесть тысяч триста девяносто четыре"],
      [7563, "семь тысяч пятьсот шестьдесят три"],
      [8296, "восемь тысяч двести девяносто шесть"],
      [9417, "девять тысяч четыреста семнадцать"]
    ],
    ar: [
      [1384, "ألف وثلاثمئة وأربعة وثمانون"],
      [2479, "ألفان وأربعمئة وتسعة وسبعون"],
      [3628, "ثلاثة آلاف وستمئة وثمانية وعشرون"],
      [4719, "أربعة آلاف وسبعمئة وتسعة عشر"],
      [5842, "خمسة آلاف وثمانمئة واثنان وأربعون"],
      [6394, "ستة آلاف وثلاثمئة وأربعة وتسعون"],
      [7563, "سبعة آلاف وخمسمئة وثلاثة وستون"],
      [8296, "ثمانية آلاف ومئتان وستة وتسعون"],
      [9417, "تسعة آلاف وأربعمئة وسبعة عشر"]
    ],
    it: [
      [1384, "mille trecento ottantaquattro"],
      [2479, "duemila quattrocento settantanove"],
      [3628, "tremila seicento ventotto"],
      [4719, "quattromila settecento diciannove"],
      [5842, "cinquemila ottocento quarantadue"],
      [6394, "seimila trecento novantaquattro"],
      [7563, "settemila cinquecento sessantatré"],
      [8296, "ottomila duecento novantasei"],
      [9417, "novemila quattrocento diciassette"]
    ],
    es: [
      [1384, "mil trescientos ochenta y cuatro"],
      [2479, "dos mil cuatrocientos setenta y nueve"],
      [3628, "tres mil seiscientos veintiocho"],
      [4719, "cuatro mil setecientos diecinueve"],
      [5842, "cinco mil ochocientos cuarenta y dos"],
      [6394, "seis mil trescientos noventa y cuatro"],
      [7563, "siete mil quinientos sesenta y tres"],
      [8296, "ocho mil doscientos noventa y seis"],
      [9417, "nueve mil cuatrocientos diecisiete"]
    ],
    uk: [
      [1384, "одна тисяча триста вісімдесят чотири"],
      [2479, "дві тисячі чотириста сімдесят дев’ять"],
      [3628, "три тисячі шістсот двадцять вісім"],
      [4719, "чотири тисячі сімсот дев’ятнадцять"],
      [5842, "п’ять тисяч вісімсот сорок два"],
      [6394, "шість тисяч триста дев’яносто чотири"],
      [7563, "сім тисяч п’ятсот шістдесят три"],
      [8296, "вісім тисяч двісті дев’яносто шість"],
      [9417, "дев’ять тисяч чотириста сімнадцять"]
    ],
    fa: [
      [1384, "هزار و سیصد و هشتاد و چهار"],
      [2479, "دو هزار و چهارصد و هفتاد و نه"],
      [3628, "سه هزار و ششصد و بیست و هشت"],
      [4719, "چهار هزار و هفتصد و نوزده"],
      [5842, "پنج هزار و هشتصد و چهل و دو"],
      [6394, "شش هزار و سیصد و نود و چهار"],
      [7563, "هفت هزار و پانصد و شصت و سه"],
      [8296, "هشت هزار و دویست و نود و شش"],
      [9417, "نه هزار و چهارصد و هفده"]
    ],
    sr: [
      [1384, "hiljadu trista osamdeset četiri"],
      [2479, "dve hiljade četiristo sedamdeset devet"],
      [3628, "tri hiljade šeststo dvadeset osam"],
      [4719, "četiri hiljade sedamsto devetnaest"],
      [5842, "pet hiljada osamsto četrdeset dva"],
      [6394, "šest hiljada trista devedeset četiri"],
      [7563, "sedam hiljada petsto šezdeset tri"],
      [8296, "osam hiljada dvesta devedeset šest"],
      [9417, "devet hiljada četiristo sedamnaest"]
    ]
  };
  var GATE_LABELS = {"de": {"parents": "Nur für Eltern", "number": "Zahl eingeben"}, "en": {"parents": "Parents only", "number": "Enter number"}, "fr": {"parents": "Réservé aux parents", "number": "Saisissez le nombre"}, "ro": {"parents": "Doar pentru părinți", "number": "Introdu numărul"}, "tr": {"parents": "Yalnızca veliler için", "number": "Sayıyı girin"}, "pl": {"parents": "Tylko dla rodziców", "number": "Wpisz liczbę"}, "ru": {"parents": "Только для родителей", "number": "Введите число"}, "ar": {"parents": "للآباء فقط", "number": "أدخل الرقم"}, "it": {"parents": "Solo per genitori", "number": "Inserisci il numero"}, "es": {"parents": "Solo para padres", "number": "Introduce el número"}, "uk": {"parents": "Лише для батьків", "number": "Введіть число"}, "fa": {"parents": "فقط برای والدین", "number": "عدد را وارد کنید"}, "sr": {"parents": "Samo za roditelje", "number": "Unesite broj"}};
  function gatePlaceholder() { return gate.type === 'words' ? (GATE_LABELS[lang()] || GATE_LABELS.de).number : tx().pgPh; }

  var state = { children: 1, childGrades: [4, 2, 1, 3, 4], menuOpen: false, inited: false };
  var gate = { open: false, type: "mul", key: "", text: "", prompt: "", ans: 0, sku: "", url: "", cb: null, wrong: 0, until: 0, timer: null };

  function lang() {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || "de"; } catch (_) {}
    l = String(l).slice(0, 2).toLowerCase();
    return LANGS.indexOf(l) >= 0 ? l : "de";
  }
  function tx() { return T[lang()] || T.de; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function escM(s) {
    return String(s).split(/(€s?[d.,٫٬]+|[d.,٫٬]+s?€)/).map(function (part, i) {
      return i % 2 ? "<bdi>" + esc(part) + "</bdi>" : esc(part);
    }).join("");
  }
  function moneyCents(cents) {
    var l = lang();
    if (l === "en") return "€" + (cents / 100).toFixed(2);
    if (l === "de") return formatEuroDE(cents);
    try {
      var n = new Intl.NumberFormat(LOCALES[l] || "de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100);
      return n + " €";
    } catch (_) {
      return formatEuroDE(cents);
    }
  }
  function num(v) {
    try { return new Intl.NumberFormat(LOCALES[lang()] || "de-DE").format(v); } catch (_) { return String(v); }
  }
  function pluralIdx(n) {
    var l = lang();
    if (l === "ar") { if (n === 1) return 0; if (n === 2) return 1; if (n <= 10) return 2; return 3; }
    if (l === "ru" || l === "uk" || l === "sr" || l === "pl") {
      var m10 = n % 10, m100 = n % 100;
      if (m10 === 1 && m100 !== 11) return 0;
      if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 1;
      return 2;
    }
    return n === 1 ? 0 : 1;
  }
  function childLabel(n) {
    var forms = tx().child;
    var w = forms[Math.min(pluralIdx(n), forms.length - 1)];
    return num(n) + " " + w;
  }
  function currentGrade() {
    try { var v = Number(localStorage.getItem("ls_spiele_grade")); if (v >= 1 && v <= 4) return v; } catch (_) {}
    return 1;
  }
  function activeGrades() {
    return state.childGrades.slice(0, state.children);
  }
  function computePlan() {
    return getSubscriptionQuote(activeGrades());
  }
  function playPriceFor(productId, fallbackCents) {
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui && typeof ui.getPlayPrices === "function") {
        var p = ui.getPlayPrices()[productId];
        if (typeof p === "string" && p.trim()) return p.trim();
      }
    } catch (_) {}
    return moneyCents(fallbackCents);
  }
  function playIntroFor(productId, fallbackRegularCents) {
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui && typeof ui.getPlayOffers === "function") {
        var o = ui.getPlayOffers()[productId];
        if (o && typeof o.introPrice === "string" && o.introPrice.trim()) return o.introPrice.trim();
      }
    } catch (_) {}
    // Outside Android Play Billing (browser preview), compute 50% intro preview from catalog cents
    if (!window.LernSchatzBilling && typeof fallbackRegularCents === "number" && fallbackRegularCents > 0) {
      return moneyCents(Math.floor(fallbackRegularCents / 2));
    }
    return "";
  }

  function introDiscount(productId, introPrice, regularPrice) {
    function parse(v) {
      if (typeof v !== "string") return NaN;
      var x = v.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
        .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
      var mt = x.match(/[0-9](?:[0-9.,٫٬'\s\u00A0\u202F]*[0-9])?/);
      if (!mt) return NaN;
      var n = mt[0].replace(/[\s\u00A0\u202F']/g, "").replace(/٬/g, ",").replace(/٫/g, ",");
      var last = Math.max(n.lastIndexOf(","), n.lastIndexOf("."));
      if (last >= 0 && n.length - last - 1 <= 2) {
        n = n.slice(0, last).replace(/[.,]/g, "") + "." + n.slice(last + 1);
      } else {
        n = n.replace(/[.,]/g, "");
      }
      return Math.round(Number(n) * 100);
    }
    var pct = 50;
    try {
      var ui = window.LernSchatzBillingUI;
      var o = (ui && typeof ui.getPlayOffers === "function" && ui.getPlayOffers()[productId]) || {};
      var introC = typeof o.introCents === "number" ? o.introCents : parse(introPrice);
      var regC = typeof o.regularCents === "number" ? o.regularCents : parse(o.regularPrice || regularPrice);
      if (isFinite(introC) && isFinite(regC) && regC > 0 && introC >= 0 && introC < regC) {
        pct = Math.round((regC - introC) * 100 / regC);
      }
    } catch (_) {}
    return pct;
  }

  var SVG = {
    child: '<svg class="lsf-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.2" fill="#f7b7cf" stroke="#c2557f" stroke-width="1.6"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" fill="#fbd3e2" stroke="#c2557f" stroke-width="1.6" stroke-linecap="round"/></svg>',
    shield: '<svg class="lsf-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l7.5 2.8v5.6c0 4.6-3.1 8.3-7.5 9.9-4.4-1.6-7.5-5.3-7.5-9.9V5.6z" fill="#bfeee4" stroke="#0f8f80" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.6 12.2l2.3 2.3 4.6-4.8" fill="none" stroke="#0f8f80" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book: '<svg class="lsf-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.2c2.8-1 5.6-.8 8.5 1 2.9-1.8 5.7-2 8.5-1v13.3c-2.8-1-5.6-.8-8.5 1-2.9-1.8-5.7-2-8.5-1z" fill="#e6d6fb" stroke="#7c55b8" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 6.2v13.3" stroke="#7c55b8" stroke-width="1.6"/></svg>',
    cal: '<svg class="lsf-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="#ffe6b0" stroke="#c98a1c" stroke-width="1.7"/><path d="M3.5 9.6h17M8 3.2v3.4M16 3.2v3.4" stroke="#c98a1c" stroke-width="1.7" stroke-linecap="round"/><path d="M8.4 14.8l2.4 2.3 4.8-4.8" fill="none" stroke="#0f8f80" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    print: '<svg class="lsf-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V3.8h10V8" fill="#fff" stroke="#4f7fb8" stroke-width="1.7" stroke-linejoin="round"/><rect x="3.2" y="8" width="17.6" height="8.6" rx="2.4" fill="#cfe3f8" stroke="#4f7fb8" stroke-width="1.7"/><rect x="7" y="13.4" width="10" height="6.8" rx="1.2" fill="#fff" stroke="#4f7fb8" stroke-width="1.6"/><circle cx="17.3" cy="11" r="1" fill="#4f7fb8"/></svg>',
    lock: '<svg class="lsf-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="3" fill="#ffe6b0" stroke="#b7791f" stroke-width="1.7"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" fill="none" stroke="#b7791f" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.4" r="1.6" fill="#b7791f"/></svg>'
  };

  var rendering = false;
  function setText(el, value) {
    if (el.textContent !== value || el.childElementCount) el.textContent = value;
  }
  function setHtml(el, value) {
    if (el._lsfSourceHtml !== value || el._lsfRenderedHtml !== el.innerHTML) {
      el.innerHTML = value;
      el._lsfSourceHtml = value;
      el._lsfRenderedHtml = el.innerHTML;
    }
  }
  function render() {
    if (rendering) return;
    rendering = true;
    try { renderFluffy(); } finally { rendering = false; }
  }

  function pillText(t, quote) {
    var uniq = [];
    quote.grades.slice().sort(function (a, b) { return a - b; }).forEach(function (g) {
      if (uniq.indexOf(g) < 0) uniq.push(g);
    });
    if (uniq.length > 1) {
      if (uniq.indexOf(4) >= 0) return t.pillMultiWith4 || t.pillGrade4;
      return t.pillMultiNo4 || t.pillOther.replace("{g}", uniq.map(num).join(", "));
    }
    var g = uniq[0] || quote.maxGrade || 1;
    if (g === 1 && t.pillGrade1) return t.pillGrade1;
    if (g === 2 && t.pillGrade2) return t.pillGrade2;
    if (g === 3 && t.pillGrade3) return t.pillGrade3;
    if (g === 4) return t.pillGrade4;
    return t.pillOther.replace("{g}", num(g));
  }

  function renderFluffy() {
    var m = document.getElementById("subModal");
    if (!m) return;
    var body = m.querySelector("#subModalB");
    var subs = document.getElementById("subs");
    if (!body || !subs) return;
    if (!m.classList.contains("lsf-on")) m.classList.add("lsf-on");
    var l = lang();
    var dir = (l === "ar" || l === "fa") ? "rtl" : "ltr";
    if (m.dir !== dir) m.dir = dir;
    var t = tx();

    var multi = state.children >= 2;
    var tEl = m.querySelector("#subModalT"), sEl = m.querySelector("#subModalS");
    if (tEl) setText(tEl, multi ? t.titleMany : t.titleOne);
    if (sEl) setText(sEl, t.sub);
    var x = m.querySelector("#subModalX");
    if (x && x.getAttribute("aria-label") !== t.close) x.setAttribute("aria-label", t.close);
    var icon = m.querySelector(".ls-sub-h img");
    if (icon && icon.getAttribute("src") !== "img/fluffy/home-abo_happy.webp") icon.setAttribute("src", "img/fluffy/home-abo_happy.webp");

    if (subs.parentNode !== body) body.appendChild(subs);
    if (!subs.classList.contains("lsf-root")) subs.classList.add("lsf-root");

    var quote = computePlan();
    var displayPrice = playPriceFor(quote.productId, quote.priceCents);
    var introPrice = playIntroFor(quote.productId, quote.priceCents);
    var introDiscountPct = introPrice ? introDiscount(quote.productId, introPrice, displayPrice) : 50;
    var introText = introPrice ? t.introLine.replace("{discount}", "(-" + num(introDiscountPct) + "\u00A0%)").replace("{intro}", introPrice).replace("{reg}", displayPrice).replace("{m}", t.month) : "";

    var html = "";
    // Configurator (two columns)
    html += '<div class="lsf-config">';
    // Left column: Wie viele Kinder? + mini card + 5 plush avatars
    html += '<div class="lsf-col lsf-kids">' +
      '<div class="lsf-lbl" id="lsfKidsLbl"><bdi>' + esc(t.kids) + '</bdi></div>' +
      '<button type="button" class="lsf-dd" id="lsfKidsBtn" aria-haspopup="listbox" aria-expanded="' + (state.menuOpen ? "true" : "false") + '" aria-labelledby="lsfKidsLbl lsfKidsBtn">' +
        '<span class="lsf-dd-ico" aria-hidden="true">' + SVG.child + '</span>' +
        '<span class="lsf-dd-txt"><bdi>' + esc(childLabel(state.children)) + '</bdi></span>' +
        '<span class="lsf-dd-car" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="lsf-menu" id="lsfKidsMenu" role="listbox"' + (state.menuOpen ? "" : " hidden") + '>';
    for (var n = 1; n <= 5; n++) {
      html += '<button type="button" class="lsf-opt" role="option" data-kids="' + n + '" aria-selected="' + (n === state.children ? "true" : "false") + '"><span><bdi>' + esc(childLabel(n)) + '</bdi></span>' + (n === state.children ? '<span aria-hidden="true">✓</span>' : "") + '</button>';
    }
    html += '</div>';
    html += '<div class="lsf-mini' + (multi ? " is-active" : "") + '">' +
      '<span class="lsf-mini-a"><bdi>' + esc(t.profile) + '</bdi></span>' +
      '<span class="lsf-mini-b"><bdi>' + esc(multi ? t.sibOn : t.sibFrom) + '</bdi></span>' +
    '</div>';
    html += '<div class="lsf-kids-deco lsf-deco-5" aria-hidden="true">' + AVATARS.map(function (av, idx) {
      return '<img class="' + (idx < state.children ? "is-on" : "") + '" src="img/fluffy/' + av + '.webp" alt="">';
    }).join("") + '</div>';
    html += '</div>';

    // Right column: single-child radio rows OR per-child grade rows (2-5 children, supports twins)
    var gradesLbl = multi ? t.gradesMany : t.gradesOne;
    html += '<div class="lsf-col lsf-grades"><div class="lsf-lbl"><bdi>' + esc(gradesLbl) + '</bdi></div>';
    if (!multi) {
      html += '<div class="lsf-grades-list is-radio" role="radiogroup" aria-label="' + esc(gradesLbl) + '">';
      [1, 2, 3, 4].forEach(function (g) {
        var on = state.childGrades[0] === g;
        var gPrice = playPriceFor("sub_single_k" + g, SINGLE_PRICE_CENTS[g]);
        html += '<button type="button" class="lsf-grade" role="radio" aria-checked="' + (on ? "true" : "false") + '" data-grade="' + g + '">' +
          '<span class="lsf-box" aria-hidden="true"></span>' +
          '<img src="img/fluffy/test-grade-' + g + '.webp" alt="">' +
          '<span class="lsf-g-name"><bdi>' + esc(t.grade + " " + num(g)) + '</bdi></span>' +
          '<span class="lsf-g-price"><bdi>' + esc(gPrice) + '</bdi></span>' +
        '</button>';
      });
      html += '</div>';
    } else {
      html += '<div class="lsf-child-rows" role="group" aria-label="' + esc(gradesLbl) + '">';
      for (var ci = 0; ci < state.children; ci++) {
        var cg = state.childGrades[ci] || 1;
        var cLbl = t.childSlot.replace("{i}", num(ci + 1));
        html += '<div class="lsf-child-row">' +
          '<img class="lsf-child-av" src="img/fluffy/' + AVATARS[ci % AVATARS.length] + '.webp" alt="">' +
          '<span class="lsf-child-lbl"><bdi>' + esc(cLbl) + '</bdi></span>' +
          '<select class="lsf-child-sel" data-child-idx="' + ci + '" aria-label="' + esc(cLbl + " – " + t.grade) + '">';
        for (var optG = 1; optG <= 4; optG++) {
          html += '<option value="' + optG + '"' + (optG === cg ? " selected" : "") + '>' + esc(t.grade + " " + num(optG)) + '</option>';
        }
        html += '</select></div>';
      }
      html += '</div>';
      html += '<p class="lsf-grades-hint"><bdi>' + esc(t.multiHint) + '</bdi></p>';
    }
    html += '</div></div>';

    // Yellow summary card
    var planName = quote.isFamily
      ? (t.family + " · " + childLabel(quote.childCount))
      : (t.single + " · " + t.grade + " " + num(quote.grades[0]));
    var saveTxt = (quote.isFamily && quote.savingsCents > 0)
      ? t.saveBadge.replace("{p}", moneyCents(quote.savingsCents)).replace("{pct}", num(quote.savingsPercent))
      : "";
    var eachTxt = quote.isFamily
      ? t.perChild.replace("{p}", moneyCents(quote.perChildCents))
      : "";
    var unlockedTxt;
    if (!quote.isFamily) {
      unlockedTxt = t.unlockedSingle.replace("{g}", num(quote.grades[0]));
    } else {
      var slotList = quote.grades.map(function (g, idx) {
        var seg = (t.childSlot.replace("{i}", num(idx + 1)) + ": " + t.gradeShort + " " + num(g)).replace(/ /g, "\u00A0");
        return '<span class="smf-child-seg" style="white-space:nowrap">' + esc(seg) + '</span>';
      }).join(" · ");
      unlockedTxt = t.unlockedFamily.split("{list}").map(escM).join(slotList);
    }

    var promoTxt = t.promoPill || ("1. Monat -" + num(introDiscountPct) + " %");
    html += '<div class="lsf-price">';
    html += '<div class="lsf-price-top"><span class="lsf-plan"><bdi>' + esc(planName) + '</bdi></span>' +
      (introPrice ? '<span class="lsf-promo-pill"><bdi>' + escM(promoTxt) + '</bdi></span>' : '') +
      '<span class="lsf-save"' + (saveTxt ? "" : " hidden") + '><bdi>' + escM(saveTxt) + '</bdi></span></div>';
    if (introText) {
      html += '<div class="lsf-intro-hero"><bdi>' + escM(introText).replace(/(\d+[,.]\d+[\s\u00A0]*€(?:[\s\u00A0]*\/[\s\u00A0]*[^\s,<·]+)?)/g, '<span class="lsf-nowrap">$1</span>') + '</bdi></div>';
    } else {
      html += '<div class="lsf-price-main"><span class="lsf-amt lsf-nowrap"><bdi>' + esc(String(displayPrice).replace(/s+/g, "\u00A0")) + '</bdi></span>' +
        '<span class="lsf-per">/ <bdi>' + esc(t.month) + '</bdi></span>' +
        '<span class="lsf-each"' + (eachTxt ? "" : " hidden") + '><bdi>' + escM(eachTxt) + '</bdi></span></div>';
    }
    html += '<div class="lsf-covers"><bdi>' + (quote.isFamily ? unlockedTxt : escM(unlockedTxt)) + '</bdi></div>';
    if (quote.isFamily && eachTxt) {
      html += '<div class="smf-sum-regular"><bdi>' + escM(eachTxt) + ' · ' + escM(t.insteadOf.replace("{p}", moneyCents(quote.regularTotalCents))) + '</bdi></div>';
    }
    html += '</div>';

    // Benefits strip + 2x2 SVG trust badges + purple highlight pill
    html += '<div class="lsf-benefits">' + t.ben.map(function (b) { return '<span><i>✓</i><bdi>' + esc(b) + '</bdi></span>'; }).join("") + '</div>';
    var tIcons = [SVG.shield, SVG.book, SVG.print, SVG.cal];
    html += '<div class="lsf-trust">' + t.trust4.map(function (b, bi) { return '<span>' + tIcons[bi] + '<bdi>' + esc(b) + '</bdi></span>'; }).join("") + '</div>';
    html += '<div class="lsf-uebertritt"><bdi>' + esc(pillText(t, quote)) + '</bdi></div>';

    // Primary CTA (main label + small sub-line inside button)
    var ctaMain = introPrice ? (t.ctaIntro ? t.ctaIntro.replace("{intro}", introPrice) : t.cta) : (t.cta + " · " + displayPrice + " / " + t.month);
    var ctaSub = introPrice && t.ctaSub ? t.ctaSub.replace("{intro}", introPrice) : "";
    html += '<button type="button" class="lsf-cta" id="lsfCta" data-sub="' + esc(quote.productId) + '" data-grades="' + quote.grades.join(",") + '" data-children="' + quote.childCount + '">' +
      '<img src="img/fluffy/ui-star.webp" alt="">' +
      '<span class="lsf-cta-txt"><span class="lsf-cta-main"><bdi>' + escM(ctaMain) + '</bdi></span>' +
      (ctaSub ? '<span class="lsf-cta-sub"><bdi>' + escM(ctaSub) + '</bdi></span>' : '') +
      '</span></button>';

    setHtml(subs, html);

    // Secondary button ("Kostenlos weitermachen")
    var fb = document.getElementById("lsSubFreeBtn");
    if (!fb) {
      fb = document.createElement("button");
      fb.type = "button";
      fb.id = "lsSubFreeBtn";
      body.appendChild(fb);
    }
    if (fb.className !== "ls-sub-free-btn lsf-free") fb.className = "ls-sub-free-btn lsf-free";
    setText(fb, t.free);
    fb.onclick = function () { if (typeof window.LS_CLOSE_SUB_MODAL === "function") window.LS_CLOSE_SUB_MODAL(); };
    if (fb.parentNode !== body || fb.previousSibling !== subs) body.appendChild(fb);

    // Footer
    var foot = body.querySelector(".ls-sub-foot");
    if (!foot) { foot = document.createElement("div"); foot.className = "ls-sub-foot"; body.appendChild(foot); }
    if (!foot.classList.contains("lsf-foot")) foot.classList.add("lsf-foot");
    setHtml(foot,
      '<p><bdi>' + esc(t.legal) + '</bdi></p>' +
      '<p class="lsf-upgrade-note"><bdi>' + esc(t.upgradeNote) + '</bdi></p>' +
      '<p class="lsf-legal2"><bdi>' + esc(t.secure) + '</bdi> · <bdi>' + esc(t.vat) + '</bdi></p>' +
      '<p class="lsf-links"><a href="https://beatricexix.github.io/lernschatz/agb" data-ext="1" target="_blank" rel="noopener">' + esc(t.agb) + '</a>' +
      ' <span aria-hidden="true">·</span> ' +
      '<a href="https://beatricexix.github.io/lernschatz/datenschutz" data-ext="1" target="_blank" rel="noopener">' + esc(t.privacy) + '</a></p>');

    renderGate();
    bind(subs);
  }

  function bind(subs) {
    var dd = subs.querySelector("#lsfKidsBtn");
    if (dd) dd.onclick = function (e) {
      e.stopPropagation();
      state.menuOpen = !state.menuOpen;
      render();
    };
    subs.querySelectorAll(".lsf-opt").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        state.children = Math.max(1, Math.min(5, Number(b.dataset.kids) || 1));
        state.menuOpen = false;
        render();
      };
    });
    subs.querySelectorAll(".lsf-grade").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var g = Number(b.dataset.grade);
        if (g >= 1 && g <= 4) state.childGrades[0] = g;
        state.menuOpen = false;
        render();
      };
    });
    subs.querySelectorAll(".lsf-child-sel").forEach(function (sel) {
      sel.onchange = function (e) {
        e.stopPropagation();
        var idx = Number(sel.dataset.childIdx);
        var g = Number(sel.value);
        if (idx >= 0 && idx < 5 && g >= 1 && g <= 4) {
          state.childGrades[idx] = g;
          render();
        }
      };
    });
  }

  // ---------- Hardened 3-type Eltern-Check ----------
  var MUL_CHALLENGES = [
    [14, 7], [16, 6], [19, 8], [17, 6], [18, 7],
    [13, 8], [15, 9], [17, 8], [16, 9], [19, 7]
  ];
  var TWOSTEP_CHALLENGES = [
    [8, 7, "+", 19], [9, 6, "-", 17], [7, 9, "+", 28], [8, 9, "-", 25],
    [6, 8, "+", 27], [9, 7, "-", 18], [7, 8, "+", 29], [9, 8, "-", 26]
  ];

  function newGateQuestion(forcedType) {
    var types = ["mul", "twostep", "words"];
    var type = forcedType && types.indexOf(forcedType) >= 0
      ? forcedType
      : types[Math.floor(Math.random() * types.length)];
    var t = tx();
    var tries = 0;
    while (tries < 12) {
      tries++;
      var key = "", text = "", prompt = t.pgPrompt, ans = 0;
      if (type === "mul") {
        var pair = MUL_CHALLENGES[Math.floor(Math.random() * MUL_CHALLENGES.length)];
        key = "mul:" + pair[0] + "x" + pair[1];
        text = num(pair[0]) + " × " + num(pair[1]) + " = ?";
        ans = pair[0] * pair[1];
      } else if (type === "twostep") {
        var ts = TWOSTEP_CHALLENGES[Math.floor(Math.random() * TWOSTEP_CHALLENGES.length)];
        key = "ts:" + ts.join(",");
        text = num(ts[0]) + " × " + num(ts[1]) + " " + ts[2] + " " + num(ts[3]) + " = ?";
        ans = ts[2] === "+" ? (ts[0] * ts[1] + ts[3]) : (ts[0] * ts[1] - ts[3]);
      } else {
        var pool = WORD_CHALLENGES[lang()] || WORD_CHALLENGES.de;
        var wc = pool[Math.floor(Math.random() * pool.length)];
        key = "word:" + wc[0];
        prompt = t.pgWordPrompt;
        text = wc[1];
        ans = wc[0];
      }
      if (key !== gate.key || tries >= 10) {
        gate.type = type;
        gate.key = key;
        gate.prompt = prompt;
        gate.text = text;
        gate.ans = ans;
        return;
      }
    }
  }

  function cooldownLeft() {
    return Math.max(0, Math.ceil((gate.until - Date.now()) / 1000));
  }
  function normalizeGateInput(value) {
    return String(value || "")
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/[\s.,'\u00A0]/g, "");
  }

  function updateGoEnabled(el) {
    if (!el) return;
    var go = el.querySelector(".lsf-pg-go");
    var inp = el.querySelector(".lsf-pg-inp");
    if (!go) return;
    var left = cooldownLeft();
    var hasVal = !!(inp && normalizeGateInput(inp.value).length > 0);
    go.disabled = left > 0 || !hasVal;
  }
  function syncCooldown() {
    var el = gateEl(false);
    if (!el) return;
    var left = cooldownLeft();
    var inp = el.querySelector(".lsf-pg-inp");
    var err = el.querySelector(".lsf-pg-err");
    if (inp) inp.readOnly = left > 0;
    updateGoEnabled(el);
    if (left > 0 && err) {
      err.textContent = tx().pgWait.replace("{s}", num(left));
      err.hidden = false;
    }
  }
  function startCooldown() {
    gate.until = Date.now() + 10000; // 10-second cooldown after 3 consecutive failed attempts
    clearInterval(gate.timer);
    syncCooldown();
    gate.timer = setInterval(function () {
      if (cooldownLeft() > 0) { syncCooldown(); return; }
      clearInterval(gate.timer);
      gate.timer = null;
      gate.until = 0;
      syncCooldown();
      var el = gateEl(false);
      if (!gate.open || !el) return;
      var err = el.querySelector(".lsf-pg-err");
      if (err) { err.textContent = ""; err.hidden = true; }
      var inp = el.querySelector(".lsf-pg-inp");
      if (inp) { try { inp.focus({ preventScroll: true }); } catch (_) {} }
    }, 200);
  }

  function gateEl(create) {
    var m = document.getElementById("subModal");
    var card = m && m.querySelector(".ls-sub-card");
    var host = (m && m.classList.contains("open") && card) ? card : document.body;
    if (!host) return null;
    var el = host.querySelector(":scope > .lsf-pg") || document.querySelector(".lsf-pg");
    if (el && el.parentNode !== host && create !== false) {
      host.appendChild(el);
      el.classList.toggle("is-fixed", host === document.body);
    }
    if (!el && create !== false) {
      el = document.createElement("div");
      el.className = "lsf-pg" + (host === document.body ? " is-fixed" : "");
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.hidden = true;
      host.appendChild(el);
      el.addEventListener("click", function (e) {
        if (e.target === el || (e.target.closest && e.target.closest(".lsf-pg-cancel"))) { e.stopPropagation(); closeGate(); }
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); checkGate(); }
        if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeGate(); }
      });
    }
    return el;
  }

  function gateQuestionHtml() {
    var text = esc(gate.text);
    if (gate.type !== "words") return "<bdi>" + text + "</bdi>";
    if (lang() === "de") text = text.replace(/^(.*?tausend)/, "$1\u00AD").replace(/(hundert)(.+)$/, "$1\u00AD$2");
    else if (lang() === "it") text = text.replace(/^(.*?mila)([^ <])/, "$1<wbr>$2");
    return "<bdi>" + text + "</bdi>";
  }

  function renderGate() {
    var el = gateEl(gate.open);
    if (!el) return;
    if (!gate.open) { el.hidden = true; return; }
    var t = tx();
    var l = lang();
    el.dir = (l === "ar" || l === "fa") ? "rtl" : "ltr";
    var keepVal = "";
    var oldInp = el.querySelector(".lsf-pg-inp");
    if (oldInp) keepVal = oldInp.value;
    var oldErr = el.querySelector(".lsf-pg-err");
    var errShown = oldErr && !oldErr.hidden ? oldErr.textContent : "";
    var subNotice = gate.url
      ? (t.pgExternal + ": " + (gate.url.indexOf("/datenschutz") >= 0 ? t.privacy : t.agb))
      : (gate.cb ? t.pgUpgrade : "");
    var isWord = gate.type === "words";
    if (isWord) {
      var localized = (WORD_CHALLENGES[l] || WORD_CHALLENGES.de).filter(function (w) { return w[0] === gate.ans; });
      if (localized.length) gate.text = localized[0][1];
      gate.prompt = t.pgWordPrompt;
    } else {
      gate.prompt = t.pgPrompt;
    }
    el.innerHTML =
      '<div class="lsf-pg-box">' +
        '<div class="lsf-pg-head">' + SVG.lock + '<div><strong>' + esc(t.pgTitle) + '</strong><span>' + esc(gate.url ? (GATE_LABELS[l] || GATE_LABELS.de).parents : t.pgSub) + '</span></div></div>' +
        (subNotice ? '<p class="lsf-pg-context"><bdi>' + esc(subNotice) + '</bdi></p>' : '') +
        '<p class="lsf-pg-prompt"><bdi>' + esc(gate.prompt || t.pgPrompt) + '</bdi></p>' +
        '<div class="lsf-pg-q' + (isWord ? " is-word" : "") + '">' + gateQuestionHtml() + '</div>' +
        '<input class="lsf-pg-inp" type="tel" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" autocomplete="off" maxlength="6" aria-label="' + esc(gatePlaceholder()) + '" placeholder="' + esc(gatePlaceholder()) + '">' +
        '<p class="lsf-pg-err" role="alert"' + (errShown ? "" : " hidden") + '>' + esc(errShown) + '</p>' +
        '<div class="lsf-pg-actions">' +
          '<button type="button" class="lsf-pg-cancel">' + esc(t.pgCancel) + '</button>' +
          '<button type="button" class="lsf-pg-go" disabled>' + esc(t.pgGo) + '</button>' +
        '</div>' +
      '</div>';
    var inp = el.querySelector(".lsf-pg-inp");
    inp.value = keepVal;
    inp.addEventListener("input", function () { updateGoEnabled(el); });
    el.querySelector(".lsf-pg-go").onclick = function (e) { e.stopPropagation(); checkGate(); };
    el.hidden = false;
    syncCooldown();
  }

  function openGate(sku, url, cb, forcedType) {
    gate.open = true;
    gate.sku = sku || "";
    gate.url = url || "";
    gate.cb = typeof cb === "function" ? cb : null;
    newGateQuestion(forcedType);
    var el = gateEl(true);
    if (el) {
      var inp = el.querySelector(".lsf-pg-inp"); if (inp) inp.value = "";
      var er = el.querySelector(".lsf-pg-err"); if (er) er.hidden = true;
    }
    renderGate();
    el = gateEl(false);
    var i = el && el.querySelector(".lsf-pg-inp");
    if (i) {
      try { if (!i.readOnly) i.focus({ preventScroll: true }); } catch (_) { try { i.focus(); } catch (__) {} }
      setTimeout(function () {
        if (gate.open && document.activeElement !== i && !i.readOnly) {
          try { i.focus({ preventScroll: true }); } catch (_) {}
        }
      }, 60);
    }
  }

  function closeGate() {
    gate.open = false;
    gate.sku = "";
    gate.url = "";
    gate.cb = null;
    var el = gateEl(false);
    if (el) el.hidden = true;
  }

  function openLegalUrl(url) {
    try {
      if (window.LernSchatzBilling && typeof window.LernSchatzBilling.openExternalUrl === "function") {
        window.LernSchatzBilling.openExternalUrl(url);
        return;
      }
    } catch (_) {}
    try { window.open(url, "_blank", "noopener"); } catch (_) {}
  }

  function checkGate() {
    var el = gateEl(false);
    if (!el || !gate.open) return;
    if (cooldownLeft() > 0) { syncCooldown(); return; }
    var inp = el.querySelector(".lsf-pg-inp");
    var raw = normalizeGateInput(inp ? inp.value : "");
    if (!raw) { updateGoEnabled(el); return; }
    if (/^[0-9]+$/.test(raw) && Number(raw) === gate.ans) {
      var sku = gate.sku || computePlan().productId;
      var url = gate.url;
      var cb = gate.cb;
      gate.wrong = 0;
      try {
        if (window.LernSchatzAnalytics) {
          window.LernSchatzAnalytics.track("parental_gate_passed", { target: cb ? "paywall" : (url ? "legal" : sku) });
        }
      } catch (_) {}
      closeGate();
      if (cb) { cb(); return; }
      if (url) { openLegalUrl(url); return; }
      startPurchase(sku);
    } else {
      gate.wrong += 1;
      var err = el.querySelector(".lsf-pg-err");
      if (err) { err.textContent = tx().pgWrong; err.hidden = false; }
      newGateQuestion();
      var pEl = el.querySelector(".lsf-pg-prompt");
      if (pEl) pEl.innerHTML = "<bdi>" + esc(gate.prompt || tx().pgPrompt) + "</bdi>";
      var qEl = el.querySelector(".lsf-pg-q");
      if (qEl) {
        qEl.classList.toggle("is-word", gate.type === "words");
        qEl.innerHTML = gateQuestionHtml();
      }
      if (inp) {
        inp.value = "";
        inp.placeholder = gatePlaceholder();
        inp.setAttribute("aria-label", gatePlaceholder());
      }
      updateGoEnabled(el);
      if (gate.wrong >= 3) {
        gate.wrong = 0;
        startCooldown();
      } else if (inp) {
        try { inp.focus({ preventScroll: true }); } catch (_) {}
      }
    }
  }

  function startPurchase(sku) {
    // Save per-child assigned grades for strict entitlement scoping
    try {
      if (window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.setAssignedGrades === "function") {
        window.LernSchatzBillingUI.setAssignedGrades(activeGrades());
      } else {
        localStorage.setItem("ls_sub_assigned_grades_v1", JSON.stringify(activeGrades()));
      }
    } catch (_) {}
    var bridge = window.LernSchatzBilling;
    if (bridge && typeof bridge.purchase === "function") { bridge.purchase(sku, "sub"); return; }
    var subs = document.getElementById("subs");
    if (!subs) return;
    var tmp = document.createElement("span");
    tmp.setAttribute("data-sub", sku);
    tmp.setAttribute("data-lsf-pass", "1");
    tmp.style.display = "none";
    subs.appendChild(tmp);
    try { tmp.click(); } finally { if (tmp.parentNode) tmp.parentNode.removeChild(tmp); }
  }

  // Intercept CTA + legal links before onboarding-free.js so only this hardened Eltern-Check runs
  window.addEventListener("click", function (e) {
    var legal = e.target && e.target.closest ? e.target.closest("#subModal.lsf-on .lsf-foot .lsf-links a") : null;
    if (legal) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      openGate("", legal.getAttribute("href"));
      return;
    }
    var b = e.target && e.target.closest ? e.target.closest("#lsfCta") : null;
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    try {
      if (window.LernSchatzAnalytics) {
        window.LernSchatzAnalytics.track("intro_subscribe_click", {
          sku: b.getAttribute("data-sub") || "",
          kids_count: Number(b.getAttribute("data-children") || state.children || 1),
          grades: b.getAttribute("data-grades") || ""
        });
      }
    } catch (_) {}
    openGate(b.getAttribute("data-sub"));
  }, true);

  window.addEventListener("auxclick", function (e) {
    var legal = e.target && e.target.closest ? e.target.closest("#subModal.lsf-on .lsf-foot .lsf-links a") : null;
    if (!legal) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (e.button === 1) openGate("", legal.getAttribute("href"));
  }, true);

  (function wrapBack() {
    function install() {
      if (window.__lsfGateBackWrapped || typeof window.LernSchatzBack !== "function") return;
      var prev = window.LernSchatzBack;
      window.LernSchatzBack = function () {
        if (gate.open) { closeGate(); return true; }
        return prev.apply(this, arguments);
      };
      window.__lsfGateBackWrapped = true;
    }
    install();
    window.addEventListener("load", install);
    document.addEventListener("DOMContentLoaded", install);
  })();

  window.LSFluffySubGate = {
    isOpen: function () { return gate.open; },
    type: function () { return gate.type; },
    answer: function () { return gate.ans; },
    openForCallback: function (cb, forcedType) { openGate("", "", cb, forcedType); },
    openWithType: function (forcedType) { openGate(computePlan().productId, "", null, forcedType); },
    close: closeGate
  };

  document.addEventListener("click", function (e) {
    if (!state.menuOpen) return;
    if (e.target && e.target.closest && e.target.closest("#lsfKidsMenu, #lsfKidsBtn")) return;
    state.menuOpen = false;
    render();
  }, true);

  function initSelection(highlightGrade) {
    var g = Number(highlightGrade);
    if (!(g >= 1 && g <= 4)) g = currentGrade();
    if (!state.inited) {
      var saved = [];
      try {
        if (window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.getAssignedGrades === "function") {
          saved = window.LernSchatzBillingUI.getAssignedGrades();
        }
      } catch (_) {}
      if (saved && saved.length) {
        state.children = Math.max(1, Math.min(5, saved.length));
        for (var i = 0; i < saved.length && i < 5; i++) state.childGrades[i] = saved[i];
      } else {
        state.children = 1;
        state.childGrades[0] = g;
      }
      state.inited = true;
    } else if (highlightGrade && g >= 1 && g <= 4 && state.children === 1) {
      state.childGrades[0] = g;
    }
    state.menuOpen = false;
  }

  // Observe #subModal openings even if opened directly
  var observedModal = null;
  var modalObserver = null;
  var discoveryObserver = null;
  var wasOpen = false;

  function isFluffy(m) {
    var body = m.querySelector("#subModalB");
    var subs = body && body.querySelector("#subs");
    return m.classList.contains("lsf-on") && !!subs &&
      !!subs.querySelector(".lsf-config") && !!subs.querySelector("#lsfCta");
  }

  function resetModalScroll(m) {
    m = m || document.getElementById("subModal");
    if (!m) return;
    m.scrollTop = 0;
    var card = m.querySelector(".ls-sub-card");
    if (card) card.scrollTop = 0;
    var bodies = m.querySelectorAll("#subModalB, .ls-sub-b");
    for (var i = 0; i < bodies.length; i++) bodies[i].scrollTop = 0;
  }

  function resetModalScrollOnOpen(m) {
    m = m || document.getElementById("subModal");
    resetModalScroll(m);
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(function () { resetModalScroll(m); });
    }
  }

  function syncModal(records) {
    var m = observedModal;
    if (!m) return;
    var isOpen = m.classList.contains("open");
    if (!isOpen) {
      wasOpen = false;
      if (gate.open && !gate.cb) closeGate();
      return;
    }
    if (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.attributeName === "class" &&
            String(r.oldValue || "").trim().split(/s+/).indexOf("open") < 0) {
          wasOpen = false;
          break;
        }
      }
    }
    if (!wasOpen || !isFluffy(m)) {
      var opening = !wasOpen;
      wasOpen = true;
      try { initSelection(); render(); }
      catch (e) { try { console.warn("fluffy sub modal", e); } catch (_) {} }
      if (opening) {
        resetModalScrollOnOpen(m);
        try {
          if (window.LernSchatzAnalytics) {
            var qv = computePlan();
            window.LernSchatzAnalytics.track("paywall_view", { kids_count: qv.childCount, grades: qv.grades.join(",") });
          }
        } catch (_) {}
      }
    }
  }

  function watchModal() {
    if (observedModal || typeof window.MutationObserver !== "function") return;
    var m = document.getElementById("subModal");
    if (m) {
      if (discoveryObserver) {
        discoveryObserver.disconnect();
        discoveryObserver = null;
      }
      observedModal = m;
      wasOpen = false;
      modalObserver = new MutationObserver(syncModal);
      modalObserver.observe(m, {
        attributes: true,
        attributeFilter: ["class", "style"],
        attributeOldValue: true
      });
      syncModal();
      return;
    }
    if (document.body && !discoveryObserver) {
      discoveryObserver = new MutationObserver(function () {
        if (document.getElementById("subModal")) watchModal();
      });
      discoveryObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  function hook() {
    if (window.__lsFluffySubHooked) return;
    if (typeof window.LS_OPEN_SUB_MODAL !== "function") return;
    var orig = window.LS_OPEN_SUB_MODAL;
    window.LS_OPEN_SUB_MODAL = function (highlightGrade) {
      watchModal();
      var r = orig.apply(this, arguments);
      try {
        watchModal();
        initSelection(highlightGrade);
        render();
        resetModalScrollOnOpen(document.getElementById("subModal"));
        if (observedModal && modalObserver) {
          wasOpen = observedModal.classList.contains("open");
          modalObserver.takeRecords();
        }
      } catch (e) { try { console.warn("fluffy sub modal", e); } catch (_) {} }
      return r;
    };
    window.__lsFluffySubHooked = true;
  }

  window.LSFluffySub = {
    openGate: openGate,
    SINGLE_PRICE_CENTS: SINGLE_PRICE_CENTS,
    FAMILY_BASE_CENTS: FAMILY_BASE_CENTS,
    EXTRA_CHILD_CENTS: EXTRA_CHILD_CENTS,
    formatEuroDE: formatEuroDE,
    getSubscriptionQuote: getSubscriptionQuote,
    render: render,
    getPlan: computePlan,
    setGrades: function (grades) {
      var list = Array.isArray(grades) && grades.length ? grades : [currentGrade()];
      state.children = Math.max(1, Math.min(5, list.length));
      for (var i = 0; i < state.children; i++) {
        var g = Number(list[i]);
        state.childGrades[i] = (g >= 1 && g <= 4) ? g : 1;
      }
      state.inited = true;
      render();
    },
    setState: function (children, grades) {
      state.children = Math.max(1, Math.min(5, Number(children) || 1));
      if (Array.isArray(grades) && grades.length) {
        for (var i = 0; i < state.children; i++) {
          var g = Number(grades[i] != null ? grades[i] : grades[grades.length - 1]);
          state.childGrades[i] = (g >= 1 && g <= 4) ? g : 1;
        }
      }
      state.inited = true;
      render();
    }
  };

  window.addEventListener("lernschatz:langchange", function () {
    var m = document.getElementById("subModal");
    if (m && m.classList.contains("open") && m.classList.contains("lsf-on")) setTimeout(render, 0);
  });
  window.addEventListener("lernschatz:priceschange", function () {
    var m = document.getElementById("subModal");
    if (m && m.classList.contains("open") && m.classList.contains("lsf-on")) setTimeout(render, 0);
  });
  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "lang") {
      var m = document.getElementById("subModal");
      if (m && m.classList.contains("open") && m.classList.contains("lsf-on")) setTimeout(render, 0);
    }
  }, true);

  function start() {
    hook();
    watchModal();
  }
  watchModal();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.addEventListener("load", start);
})();
