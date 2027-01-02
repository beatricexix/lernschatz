/* LernSchatz — fluffy subscription modal (sub-modal-fluffy)
   Load AFTER home-ny.js and onboarding-free.js:
     <link rel="stylesheet" href="sub-modal-fluffy.css">
     <script src="sub-modal-fluffy.js"></script>

   Hooks:
   - Wraps window.LS_OPEN_SUB_MODAL (created by home-ny.js, already wrapped by
     onboarding-free.js for the Families polish). The original still opens #subModal,
     then this file renders the fluffy configurator inside #subModalB.
   - The purchase button lives INSIDE #subs and carries data-sub="<sku>", so the
     existing parent gate (onboarding-free.js capture listener on "#subs [data-sub]")
     and the existing #subs click handler (index.html -> LernSchatzBilling.purchase(sku, "sub"))
     keep working unchanged.
   - "Kostenlos weitermachen" keeps id="lsSubFreeBtn"; the footer keeps .ls-sub-foot.
*/
(function () {
  "use strict";

  var LANGS = ["de", "en", "fr", "ro", "tr", "pl", "ru", "ar", "it", "es", "uk", "fa", "sr"];
  var LOCALES = { de: "de-DE", en: "en-IE", fr: "fr-FR", ro: "ro-RO", tr: "tr-TR", pl: "pl-PL", ru: "ru-RU", ar: "ar", it: "it-IT", es: "es-ES", uk: "uk-UA", fa: "fa-IR", sr: "sr-Latn-RS" };

  // Approved prices (EUR / month)
  var GRADE_PRICE = { 1: 10.00, 2: 11.99, 3: 13.99, 4: 15.00 };
  var GRADE_SKU = { 1: "sub_klasse_1", 2: "sub_klasse_2", 3: "sub_klasse_3", 4: "sub_klasse_4" };
  // Family tier by "units" = max(children, number of checked grades)
  var FAMILY = {
    2: { price: 19.99, sku: "sub_familie_2" },
    3: { price: 26.99, sku: "sub_familie_3" },
    4: { price: 32.99, sku: "sub_familie_4" },
    5: { price: 38.99, sku: "sub_familie_5" }
  };
  var FAMILY_BIG = { price: 44.99, sku: "sub_familie_6plus" }; // 6–10

  var T = {
    de: { title: "Abo für deine Klasse", sub: "Monatlich kündbar über Google Play", kids: "Wie viele Kinder?", grades: "Klassen wählen (1–4)", grade: "Klasse", child: ["Kind", "Kinder"], single: "Einzel-Abo", family: "Familien-Paket", big: "Großfamilie", covers: "Alle Klassen 1–4 inklusive", coversSel: "Freigeschaltet: {g}", perChild: "nur {p} / Kind", save: "Geschwister-Rabatt {p}", saveGrades: "Familien-Vorteil {p}", note: "2+ Klassen → Familien-Paket", ben: ["Arbeitsblätter", "Spiele", "Tests", "PDF-Druck"], trust: ["🛡️ Ohne Werbung", "🏫 Grundschule & Übertritt", "✨ Jederzeit kündbar"], ueber: "🎯 Ideal für die Übertritt-Vorbereitung in Klasse 4", cta: "Jetzt abonnieren", free: "Kostenlos weitermachen", legal: "Monatliches Abo, verlängert sich automatisch, jederzeit in Google Play kündbar. Kauf nur durch Eltern.", month: "Monat", keepOne: "Mindestens eine Klasse bleibt ausgewählt.", close: "Schließen" },
    en: { title: "Subscription for your grade", sub: "Cancel anytime on Google Play", kids: "How many children?", grades: "Select grades (1–4)", grade: "Grade", child: ["child", "children"], single: "Single plan", family: "Family Pack", big: "Big Family", covers: "All grades 1–4 included", coversSel: "Unlocked: {g}", perChild: "only {p} / child", save: "Sibling discount {p}", saveGrades: "Family saving {p}", note: "2+ grades → Family Pack", ben: ["Worksheets", "Games", "Tests", "PDF print"], trust: ["🛡️ No ads", "🏫 Primary school & transfer", "✨ Cancel anytime"], ueber: "🎯 Ideal for Grade 4 transfer preparation", cta: "Subscribe now", free: "Continue for free", legal: "Monthly subscription, renews automatically, cancel anytime in Google Play. Purchases by parents only.", month: "month", keepOne: "At least one grade stays selected.", close: "Close" },
    fr: { title: "Abonnement par classe", sub: "Résiliable sur Google Play", kids: "Combien d'enfants ?", grades: "Choisir les classes (1–4)", grade: "Classe", child: ["enfant", "enfants"], single: "Abo individuel", family: "Pack Famille", big: "Famille nombreuse", covers: "Toutes les classes 1–4 incluses", coversSel: "Débloqué : {g}", perChild: "seulement {p} / enfant", save: "Réduction fratrie {p}", saveGrades: "Avantage famille {p}", note: "2+ classes → Pack Famille", ben: ["Fiches", "Jeux", "Tests", "PDF"], trust: ["🛡️ Sans publicité", "🏫 École primaire", "✨ Résiliable à tout moment"], ueber: "🎯 Idéal pour préparer le passage en classe supérieure", cta: "S'abonner", free: "Continuer gratuitement", legal: "Abonnement mensuel à renouvellement automatique, résiliable à tout moment sur Google Play. Achat réservé aux parents.", month: "mois", keepOne: "Au moins une classe reste sélectionnée.", close: "Fermer" },
    ro: { title: "Abonament pentru clasa ta", sub: "Anulabil oricând în Google Play", kids: "Câți copii?", grades: "Alege clasele (1–4)", grade: "Clasa", child: ["copil", "copii"], single: "Abonament individual", family: "Pachet Familie", big: "Familie mare", covers: "Toate clasele 1–4 incluse", coversSel: "Deblocate: {g}", perChild: "doar {p} / copil", save: "Reducere frați {p}", saveGrades: "Avantaj familie {p}", note: "2+ clase → Pachet Familie", ben: ["Fișe", "Jocuri", "Teste", "PDF"], trust: ["🛡️ Fără reclame", "🏫 Școala primară", "✨ Anulabil oricând"], ueber: "🎯 Ideal pentru pregătirea trecerii din clasa a 4-a", cta: "Abonează-te acum", free: "Continuă gratuit", legal: "Abonament lunar cu reînnoire automată, anulabil oricând în Google Play. Achiziții doar pentru părinți.", month: "lună", keepOne: "Cel puțin o clasă rămâne selectată.", close: "Închide" },
    tr: { title: "Sınıfın için abonelik", sub: "Google Play’den istediğin zaman iptal et", kids: "Kaç çocuk?", grades: "Sınıfları seç (1–4)", grade: "Sınıf", child: ["çocuk", "çocuk"], single: "Tekli abonelik", family: "Aile Paketi", big: "Kalabalık Aile", covers: "1–4. sınıfların tümü dahil", coversSel: "Açık: {g}", perChild: "çocuk başına sadece {p}", save: "Kardeş indirimi {p}", saveGrades: "Aile avantajı {p}", note: "2+ sınıf → Aile Paketi", ben: ["Çalışma kağıtları", "Oyunlar", "Testler", "PDF"], trust: ["🛡️ Reklamsız", "🏫 İlkokul", "✨ İstediğin zaman iptal"], ueber: "🎯 4. sınıf geçiş sınavına hazırlık için ideal", cta: "Şimdi abone ol", free: "Ücretsiz devam et", legal: "Aylık otomatik yenilenen abonelik, Google Play’den istediğin zaman iptal edilebilir. Satın alma yalnızca veliler içindir.", month: "ay", keepOne: "En az bir sınıf seçili kalır.", close: "Kapat" },
    pl: { title: "Subskrypcja dla klasy", sub: "Anuluj w Google Play w dowolnym momencie", kids: "Ile dzieci?", grades: "Wybierz klasy (1–4)", grade: "Klasa", child: ["dziecko", "dzieci", "dzieci"], single: "Pojedyncza", family: "Pakiet Rodzinny", big: "Duża rodzina", covers: "Wszystkie klasy 1–4 w cenie", coversSel: "Odblokowane: {g}", perChild: "tylko {p} / dziecko", save: "Zniżka dla rodzeństwa {p}", saveGrades: "Korzyść rodzinna {p}", note: "2+ klasy → Pakiet Rodzinny", ben: ["Karty pracy", "Gry", "Testy", "PDF"], trust: ["🛡️ Bez reklam", "🏫 Szkoła podstawowa", "✨ Anuluj w każdej chwili"], ueber: "🎯 Idealne do przygotowania do przejścia po klasie 4", cta: "Subskrybuj teraz", free: "Kontynuuj za darmo", legal: "Subskrypcja miesięczna z automatycznym odnawianiem, anuluj w dowolnym momencie w Google Play. Zakupy tylko dla rodziców.", month: "miesiąc", keepOne: "Co najmniej jedna klasa pozostaje wybrana.", close: "Zamknij" },
    ru: { title: "Подписка для класса", sub: "Отмена в любое время в Google Play", kids: "Сколько детей?", grades: "Выберите классы (1–4)", grade: "Класс", child: ["ребёнок", "ребёнка", "детей"], single: "Одна подписка", family: "Семейный пакет", big: "Большая семья", covers: "Все классы 1–4 включены", coversSel: "Открыто: {g}", perChild: "всего {p} / ребёнок", save: "Скидка для братьев и сестёр {p}", saveGrades: "Семейная выгода {p}", note: "2+ класса → Семейный пакет", ben: ["Листы", "Игры", "Тесты", "PDF"], trust: ["🛡️ Без рекламы", "🏫 Начальная школа", "✨ Отмена в любое время"], ueber: "🎯 Идеально для подготовки к переходу после 4 класса", cta: "Подписаться", free: "Продолжить бесплатно", legal: "Ежемесячная подписка с автопродлением, отмена в любое время в Google Play. Покупки только для родителей.", month: "месяц", keepOne: "Хотя бы один класс остаётся выбранным.", close: "Закрыть" },
    ar: { title: "اشتراك لصفّك", sub: "يمكن الإلغاء في أي وقت عبر Google Play", kids: "كم عدد الأطفال؟", grades: "اختر الصفوف (1–4)", grade: "الصف", child: ["طفل", "طفلان", "أطفال", "طفلاً"], single: "اشتراك فردي", family: "باقة العائلة", big: "عائلة كبيرة", covers: "جميع الصفوف 1–4 مشمولة", coversSel: "مفتوح: {g}", perChild: "فقط {p} / طفل", save: "خصم الإخوة {p}", saveGrades: "ميزة العائلة {p}", note: "صفّان أو أكثر ← باقة العائلة", ben: ["أوراق عمل", "ألعاب", "اختبارات", "PDF"], trust: ["🛡️ بدون إعلانات", "🏫 المدرسة الابتدائية", "✨ إلغاء في أي وقت"], ueber: "🎯 مثالي للتحضير للانتقال بعد الصف الرابع", cta: "اشترك الآن", free: "المتابعة مجاناً", legal: "اشتراك شهري يتجدد تلقائياً ويمكن إلغاؤه في أي وقت عبر Google Play. الشراء للآباء فقط.", month: "شهر", keepOne: "يبقى صف واحد على الأقل محدداً.", close: "إغلاق" },
    it: { title: "Abbonamento per classe", sub: "Disdicibile su Google Play", kids: "Quanti bambini?", grades: "Scegli le classi (1–4)", grade: "Classe", child: ["bambino", "bambini"], single: "Abbonamento singolo", family: "Pacchetto Famiglia", big: "Famiglia numerosa", covers: "Tutte le classi 1–4 incluse", coversSel: "Sbloccate: {g}", perChild: "solo {p} / bambino", save: "Sconto fratelli {p}", saveGrades: "Vantaggio famiglia {p}", note: "2+ classi → Pacchetto Famiglia", ben: ["Schede", "Giochi", "Test", "PDF"], trust: ["🛡️ Senza pubblicità", "🏫 Scuola primaria", "✨ Disdici quando vuoi"], ueber: "🎯 Ideale per preparare il passaggio dopo la classe 4", cta: "Abbonati ora", free: "Continua gratis", legal: "Abbonamento mensile con rinnovo automatico, disdicibile in qualsiasi momento su Google Play. Acquisto riservato ai genitori.", month: "mese", keepOne: "Almeno una classe resta selezionata.", close: "Chiudi" },
    es: { title: "Suscripción por curso", sub: "Cancela en Google Play cuando quieras", kids: "¿Cuántos niños?", grades: "Elige los cursos (1–4)", grade: "Curso", child: ["niño", "niños"], single: "Suscripción individual", family: "Pack Familiar", big: "Familia numerosa", covers: "Todos los cursos 1–4 incluidos", coversSel: "Desbloqueados: {g}", perChild: "solo {p} / niño", save: "Descuento hermanos {p}", saveGrades: "Ventaja familiar {p}", note: "2+ cursos → Pack Familiar", ben: ["Fichas", "Juegos", "Tests", "PDF"], trust: ["🛡️ Sin anuncios", "🏫 Primaria", "✨ Cancela cuando quieras"], ueber: "🎯 Ideal para preparar el paso tras 4.º curso", cta: "Suscribirse ahora", free: "Continuar gratis", legal: "Suscripción mensual con renovación automática, cancelable en cualquier momento en Google Play. Compra solo para padres.", month: "mes", keepOne: "Al menos un curso queda seleccionado.", close: "Cerrar" },
    uk: { title: "Підписка для класу", sub: "Скасування в Google Play у будь-який час", kids: "Скільки дітей?", grades: "Оберіть класи (1–4)", grade: "Клас", child: ["дитина", "дитини", "дітей"], single: "Одна підписка", family: "Сімейний пакет", big: "Велика сім'я", covers: "Усі класи 1–4 включено", coversSel: "Відкрито: {g}", perChild: "лише {p} / дитина", save: "Знижка для братів і сестер {p}", saveGrades: "Сімейна вигода {p}", note: "2+ класи → Сімейний пакет", ben: ["Аркуші", "Ігри", "Тести", "PDF"], trust: ["🛡️ Без реклами", "🏫 Початкова школа", "✨ Скасування будь-коли"], ueber: "🎯 Ідеально для підготовки до переходу після 4 класу", cta: "Підписатися", free: "Продовжити безкоштовно", legal: "Щомісячна підписка з автоподовженням, скасування будь-коли в Google Play. Покупки лише для батьків.", month: "місяць", keepOne: "Принаймні один клас залишається вибраним.", close: "Закрити" },
    fa: { title: "اشتراک پایه تو", sub: "لغو در هر زمان از Google Play", kids: "چند فرزند؟", grades: "انتخاب پایه‌ها (۱–۴)", grade: "پایه", child: ["فرزند", "فرزند"], single: "اشتراک تکی", family: "بسته خانواده", big: "خانواده پرجمعیت", covers: "همه پایه‌های ۱ تا ۴ شامل است", coversSel: "باز شده: {g}", perChild: "فقط {p} / فرزند", save: "تخفیف خواهر و برادر {p}", saveGrades: "مزیت خانواده {p}", note: "۲+ پایه ← بسته خانواده", ben: ["کاربرگ", "بازی", "آزمون", "PDF"], trust: ["🛡️ بدون تبلیغ", "🏫 دبستان", "✨ لغو در هر زمان"], ueber: "🎯 مناسب آمادگی برای انتقال پس از پایه چهارم", cta: "همین حالا مشترک شوید", free: "ادامه رایگان", legal: "اشتراک ماهانه با تمدید خودکار، قابل لغو در هر زمان در Google Play. خرید فقط توسط والدین.", month: "ماه", keepOne: "حداقل یک پایه انتخاب‌شده می‌ماند.", close: "بستن" },
    sr: { title: "Pretplata za razred", sub: "Otkaži kad god želiš na Google Play", kids: "Koliko dece?", grades: "Izaberi razrede (1–4)", grade: "Razred", child: ["dete", "deteta", "dece"], single: "Pojedinačna", family: "Porodični paket", big: "Velika porodica", covers: "Svi razredi 1–4 uključeni", coversSel: "Otključano: {g}", perChild: "samo {p} / dete", save: "Popust za braću i sestre {p}", saveGrades: "Porodična pogodnost {p}", note: "2+ razreda → Porodični paket", ben: ["Radni listovi", "Igre", "Testovi", "PDF"], trust: ["🛡️ Bez reklama", "🏫 Osnovna škola", "✨ Otkaži bilo kada"], ueber: "🎯 Idealno za pripremu prelaska posle 4. razreda", cta: "Pretplati se sada", free: "Nastavi besplatno", legal: "Mesečna pretplata sa automatskim obnavljanjem, otkažite bilo kada u Google Play. Kupovina samo za roditelje.", month: "mesec", keepOne: "Najmanje jedan razred ostaje izabran.", close: "Zatvori" }
  };


// ---- v2 review polish: extra localized strings (13 languages) ----
var X = {
  de: { titleOne: "Abo für dein Kind", titleMany: "Abo für deine Kinder", gradesOne: "Klasse wählen", gradesMany: "Klassen wählen", multiHint: "1–4 Klassen inklusive · Preis für das Familien-Paket", profile: "Jedes Kind: eigenes Profil", sibFrom: "Geschwister-Rabatt ab 2 Kindern", sibOn: "Geschwister-Rabatt aktiv", wissen: "Wissen", trust4: ["Ohne Werbung", "Orientiert am LehrplanPLUS", "Jederzeit kündbar", "PDF-Druck & Offline"], ban1: "Perfekt für den Schulstart: Zahlen bis 20 & erstes Lesen", ban2: "Ideal für Zahlenraum bis 100 & kleines Einmaleins", ban3: "Stark in Aufsätzen, Rechnen bis 1000 & Englisch", ban4: "Ideal für die Übertrittsvorbereitung in Klasse 4", banMany: "Ideal für Grundschule & Übertrittsvorbereitung (Kl. 1–4)", secure: "Sicher über Google Play", vat: "Alle Preise inkl. MwSt.", agb: "AGB", privacy: "Datenschutz", pgTitle: "Eltern-Check", pgSub: "Kauf nur durch Eltern", pgPrompt: "Bitte löse diese Aufgabe, um fortzufahren:", pgPh: "Ergebnis", pgCancel: "Abbrechen", pgGo: "Weiter", pgWrong: "Nicht ganz richtig – neue Aufgabe!" },
  en: { titleOne: "Plan for your child", titleMany: "Plan for your children", gradesOne: "Choose a grade", gradesMany: "Choose grades", multiHint: "Grades 1–4 included · price is for the family pack", profile: "Each child: own profile", sibFrom: "Sibling discount from 2 children", sibOn: "Sibling discount active", wissen: "Knowledge", trust4: ["No ads", "Aligned with LehrplanPLUS", "Cancel anytime", "PDF print & offline"], ban1: "Perfect for starting school: numbers up to 20 & first reading", ban2: "Ideal for numbers up to 100 & the small times tables", ban3: "Strong in writing, arithmetic up to 1000 & English", ban4: "Ideal for Grade 4 transfer preparation", banMany: "Ideal for primary school & transfer preparation (Grades 1–4)", secure: "Secure via Google Play", vat: "All prices incl. VAT", agb: "Terms", privacy: "Privacy", pgTitle: "Parent check", pgSub: "Purchases by parents only", pgPrompt: "Please solve this question to continue:", pgPh: "Answer", pgCancel: "Cancel", pgGo: "Continue", pgWrong: "Not quite right – try a new question!" },
  fr: { titleOne: "Abonnement pour votre enfant", titleMany: "Abonnement pour vos enfants", gradesOne: "Choisir la classe", gradesMany: "Choisir les classes", multiHint: "Classes 1–4 incluses · prix du Pack Famille", profile: "Chaque enfant : son propre profil", sibFrom: "Réduction fratrie dès 2 enfants", sibOn: "Réduction fratrie active", wissen: "Savoir", trust4: ["Sans publicité", "Inspiré du LehrplanPLUS", "Résiliable à tout moment", "PDF & hors ligne"], ban1: "Parfait pour la rentrée : nombres jusqu'à 20 & premières lectures", ban2: "Idéal pour les nombres jusqu'à 100 & les petites tables", ban3: "Fort en rédaction, calcul jusqu'à 1000 & anglais", ban4: "Idéal pour préparer le passage après la classe 4", banMany: "Idéal pour l'école primaire & le passage (classes 1–4)", secure: "Paiement sécurisé via Google Play", vat: "Tous les prix TTC", agb: "CGV", privacy: "Confidentialité", pgTitle: "Vérification parents", pgSub: "Achat réservé aux parents", pgPrompt: "Résous cette opération pour continuer :", pgPh: "Réponse", pgCancel: "Annuler", pgGo: "Continuer", pgWrong: "Incorrect – nouvelle question !" },
  ro: { titleOne: "Abonament pentru copilul tău", titleMany: "Abonament pentru copiii tăi", gradesOne: "Alege clasa", gradesMany: "Alege clasele", multiHint: "Clasele 1–4 incluse · prețul Pachetului Familie", profile: "Fiecare copil: profil propriu", sibFrom: "Reducere frați de la 2 copii", sibOn: "Reducere frați activă", wissen: "Cunoștințe", trust4: ["Fără reclame", "Orientat după LehrplanPLUS", "Anulabil oricând", "PDF & offline"], ban1: "Perfect pentru începutul școlii: numere până la 20 & primele lecturi", ban2: "Ideal pentru numere până la 100 & tabla înmulțirii mică", ban3: "Puternic la compuneri, calcul până la 1000 & engleză", ban4: "Ideal pentru pregătirea trecerii din clasa a 4-a", banMany: "Ideal pentru școala primară & pregătirea trecerii (clasele 1–4)", secure: "Plată sigură prin Google Play", vat: "Toate prețurile includ TVA", agb: "Termeni", privacy: "Confidențialitate", pgTitle: "Verificare părinți", pgSub: "Achiziții doar pentru părinți", pgPrompt: "Rezolvă această operație pentru a continua:", pgPh: "Rezultat", pgCancel: "Anulează", pgGo: "Continuă", pgWrong: "Incorect – întrebare nouă!" },
  tr: { titleOne: "Çocuğun için abonelik", titleMany: "Çocukların için abonelik", gradesOne: "Sınıf seç", gradesMany: "Sınıfları seç", multiHint: "1–4. sınıflar dahil · Aile Paketi fiyatı", profile: "Her çocuk: kendi profili", sibFrom: "2 çocuktan itibaren kardeş indirimi", sibOn: "Kardeş indirimi aktif", wissen: "Bilgi", trust4: ["Reklamsız", "LehrplanPLUS'a yönelik", "İstediğin zaman iptal", "PDF & çevrimdışı"], ban1: "Okula başlangıç için mükemmel: 20'ye kadar sayılar & ilk okuma", ban2: "100'e kadar sayılar & küçük çarpım tablosu için ideal", ban3: "Kompozisyon, 1000'e kadar işlem & İngilizcede güçlü", ban4: "4. sınıf geçiş sınavına hazırlık için ideal", banMany: "İlkokul & geçiş sınavı hazırlığı için ideal (1–4. sınıf)", secure: "Google Play ile güvenli ödeme", vat: "Tüm fiyatlara KDV dahildir", agb: "Koşullar", privacy: "Gizlilik", pgTitle: "Veli kontrolü", pgSub: "Satın alma yalnızca veliler içindir", pgPrompt: "Devam etmek için bu işlemi çöz:", pgPh: "Sonuç", pgCancel: "İptal", pgGo: "Devam", pgWrong: "Yanlış – yeni soru!" },
  pl: { titleOne: "Subskrypcja dla twojego dziecka", titleMany: "Subskrypcja dla twoich dzieci", gradesOne: "Wybierz klasę", gradesMany: "Wybierz klasy", multiHint: "Klasy 1–4 w cenie · cena Pakietu Rodzinnego", profile: "Każde dziecko: własny profil", sibFrom: "Zniżka dla rodzeństwa od 2 dzieci", sibOn: "Zniżka dla rodzeństwa aktywna", wissen: "Wiedza", trust4: ["Bez reklam", "Zgodnie z LehrplanPLUS", "Anuluj w każdej chwili", "PDF & offline"], ban1: "Idealne na start szkoły: liczby do 20 i pierwsze czytanie", ban2: "Idealne dla liczb do 100 i małej tabliczki mnożenia", ban3: "Mocne w wypracowaniach, liczeniu do 1000 i angielskim", ban4: "Idealne do przygotowania do przejścia po klasie 4", banMany: "Idealne dla szkoły podstawowej i przygotowania do przejścia (kl. 1–4)", secure: "Bezpiecznie przez Google Play", vat: "Wszystkie ceny zawierają VAT", agb: "Regulamin", privacy: "Prywatność", pgTitle: "Kontrola rodzica", pgSub: "Zakupy tylko dla rodziców", pgPrompt: "Rozwiąż zadanie, aby kontynuować:", pgPh: "Wynik", pgCancel: "Anuluj", pgGo: "Dalej", pgWrong: "Niepoprawnie – nowe pytanie!" },
  ru: { titleOne: "Подписка для вашего ребёнка", titleMany: "Подписка для ваших детей", gradesOne: "Выберите класс", gradesMany: "Выберите классы", multiHint: "Классы 1–4 включены · цена Семейного пакета", profile: "У каждого ребёнка свой профиль", sibFrom: "Скидка для братьев и сестёр от 2 детей", sibOn: "Скидка для братьев и сестёр активна", wissen: "Знания", trust4: ["Без рекламы", "По программе LehrplanPLUS", "Отмена в любое время", "PDF и офлайн"], ban1: "Отлично для начала школы: числа до 20 и первое чтение", ban2: "Идеально для чисел до 100 и таблицы умножения", ban3: "Сильно в сочинениях, счёте до 1000 и английском", ban4: "Идеально для подготовки к переходу после 4 класса", banMany: "Идеально для начальной школы и подготовки к переходу (1–4 кл.)", secure: "Безопасная оплата через Google Play", vat: "Все цены включают НДС", agb: "Условия", privacy: "Конфиденциальность", pgTitle: "Проверка для родителей", pgSub: "Покупки только для родителей", pgPrompt: "Решите задачу, чтобы продолжить:", pgPh: "Ответ", pgCancel: "Отмена", pgGo: "Далее", pgWrong: "Неверно — новая задача!" },
  ar: { titleOne: "اشتراك لطفلك", titleMany: "اشتراك لأطفالك", gradesOne: "اختر الصف", gradesMany: "اختر الصفوف", multiHint: "الصفوف 1–4 مشمولة · سعر باقة العائلة", profile: "لكل طفل ملفه الخاص", sibFrom: "خصم الإخوة ابتداءً من طفلين", sibOn: "خصم الإخوة مفعّل", wissen: "المعرفة", trust4: ["بدون إعلانات", "وفق منهج LehrplanPLUS", "إلغاء في أي وقت", "PDF وبدون إنترنت"], ban1: "مثالي لبداية المدرسة: الأعداد حتى 20 والقراءة الأولى", ban2: "مثالي للأعداد حتى 100 وجدول الضرب الصغير", ban3: "قوي في التعبير والحساب حتى 1000 والإنجليزية", ban4: "مثالي للتحضير للانتقال بعد الصف الرابع", banMany: "مثالي للمدرسة الابتدائية والتحضير للانتقال (الصفوف 1–4)", secure: "دفع آمن عبر Google Play", vat: "جميع الأسعار شاملة ضريبة القيمة المضافة", agb: "الشروط", privacy: "الخصوصية", pgTitle: "تحقق الوالدين", pgSub: "الشراء للآباء فقط", pgPrompt: "حل هذه المسألة للمتابعة:", pgPh: "الناتج", pgCancel: "إلغاء", pgGo: "متابعة", pgWrong: "غير صحيح – سؤال جديد!" },
  it: { titleOne: "Abbonamento per tuo figlio", titleMany: "Abbonamento per i tuoi figli", gradesOne: "Scegli la classe", gradesMany: "Scegli le classi", multiHint: "Classi 1–4 incluse · prezzo del Pacchetto Famiglia", profile: "Ogni bambino: il proprio profilo", sibFrom: "Sconto fratelli da 2 bambini", sibOn: "Sconto fratelli attivo", wissen: "Sapere", trust4: ["Senza pubblicità", "Orientato al LehrplanPLUS", "Disdici quando vuoi", "PDF & offline"], ban1: "Perfetto per l'inizio della scuola: numeri fino a 20 e prime letture", ban2: "Ideale per i numeri fino a 100 e le tabelline", ban3: "Forte nei temi, nel calcolo fino a 1000 e in inglese", ban4: "Ideale per preparare il passaggio dopo la classe 4", banMany: "Ideale per la scuola primaria e il passaggio (classi 1–4)", secure: "Pagamento sicuro con Google Play", vat: "Tutti i prezzi IVA inclusa", agb: "Termini", privacy: "Privacy", pgTitle: "Verifica genitori", pgSub: "Acquisto riservato ai genitori", pgPrompt: "Risolvi questa operazione per continuare:", pgPh: "Risultato", pgCancel: "Annulla", pgGo: "Continua", pgWrong: "Non corretto – nuova domanda!" },
  es: { titleOne: "Suscripción para tu hijo", titleMany: "Suscripción para tus hijos", gradesOne: "Elige el curso", gradesMany: "Elige los cursos", multiHint: "Cursos 1–4 incluidos · precio del Pack Familiar", profile: "Cada niño: su propio perfil", sibFrom: "Descuento hermanos desde 2 niños", sibOn: "Descuento hermanos activo", wissen: "Saber", trust4: ["Sin anuncios", "Basado en LehrplanPLUS", "Cancela cuando quieras", "PDF y sin conexión"], ban1: "Perfecto para empezar el colegio: números hasta 20 y primeras lecturas", ban2: "Ideal para números hasta 100 y las tablas de multiplicar", ban3: "Fuerte en redacciones, cálculo hasta 1000 e inglés", ban4: "Ideal para preparar el paso tras 4.º curso", banMany: "Ideal para primaria y el paso de etapa (cursos 1–4)", secure: "Pago seguro con Google Play", vat: "Todos los precios incluyen IVA", agb: "Condiciones", privacy: "Privacidad", pgTitle: "Control parental", pgSub: "Compra solo para padres", pgPrompt: "Resuelve esta operación para continuar:", pgPh: "Resultado", pgCancel: "Cancelar", pgGo: "Continuar", pgWrong: "Incorrecto – ¡nueva pregunta!" },
  uk: { titleOne: "Підписка для вашої дитини", titleMany: "Підписка для ваших дітей", gradesOne: "Оберіть клас", gradesMany: "Оберіть класи", multiHint: "Класи 1–4 включено · ціна Сімейного пакета", profile: "У кожної дитини свій профіль", sibFrom: "Знижка для братів і сестер від 2 дітей", sibOn: "Знижка для братів і сестер активна", wissen: "Знання", trust4: ["Без реклами", "За програмою LehrplanPLUS", "Скасування будь-коли", "PDF та офлайн"], ban1: "Чудово для початку школи: числа до 20 і перше читання", ban2: "Ідеально для чисел до 100 і таблиці множення", ban3: "Сильно в творах, лічбі до 1000 та англійській", ban4: "Ідеально для підготовки до переходу після 4 класу", banMany: "Ідеально для початкової школи та підготовки до переходу (1–4 кл.)", secure: "Безпечна оплата через Google Play", vat: "Усі ціни включають ПДВ", agb: "Умови", privacy: "Конфіденційність", pgTitle: "Перевірка для батьків", pgSub: "Покупки лише для батьків", pgPrompt: "Розв’яжіть задачу, щоб продовжити:", pgPh: "Відповідь", pgCancel: "Скасувати", pgGo: "Далі", pgWrong: "Неправильно — нове питання!" },
  fa: { titleOne: "اشتراک برای فرزند شما", titleMany: "اشتراک برای فرزندان شما", gradesOne: "انتخاب پایه", gradesMany: "انتخاب پایه‌ها", multiHint: "پایه‌های ۱ تا ۴ شامل است · قیمت بسته خانواده", profile: "هر فرزند: نمایهٔ خودش", sibFrom: "تخفیف خواهر و برادر از ۲ فرزند", sibOn: "تخفیف خواهر و برادر فعال است", wissen: "دانش", trust4: ["بدون تبلیغ", "بر پایهٔ LehrplanPLUS", "لغو در هر زمان", "PDF و آفلاین"], ban1: "عالی برای شروع مدرسه: اعداد تا ۲۰ و اولین خواندن", ban2: "مناسب برای اعداد تا ۱۰۰ و جدول ضرب کوچک", ban3: "قوی در انشا، محاسبه تا ۱۰۰۰ و انگلیسی", ban4: "مناسب آمادگی برای انتقال پس از پایه چهارم", banMany: "مناسب دبستان و آمادگی انتقال (پایه‌های ۱ تا ۴)", secure: "پرداخت امن از طریق Google Play", vat: "همه قیمت‌ها شامل مالیات بر ارزش افزوده", agb: "شرایط", privacy: "حریم خصوصی", pgTitle: "بررسی والدین", pgSub: "خرید فقط توسط والدین", pgPrompt: "برای ادامه این مسئله را حل کنید:", pgPh: "پاسخ", pgCancel: "لغو", pgGo: "ادامه", pgWrong: "نادرست – سؤال جدید!" },
  sr: { titleOne: "Pretplata za tvoje dete", titleMany: "Pretplata za tvoju decu", gradesOne: "Izaberi razred", gradesMany: "Izaberi razrede", multiHint: "Razredi 1–4 uključeni · cena Porodičnog paketa", profile: "Svako dete: sopstveni profil", sibFrom: "Popust za braću i sestre od 2 deteta", sibOn: "Popust za braću i sestre aktivan", wissen: "Znanje", trust4: ["Bez reklama", "U skladu sa LehrplanPLUS", "Otkaži bilo kada", "PDF i oflajn"], ban1: "Savršeno za polazak u školu: brojevi do 20 i prvo čitanje", ban2: "Idealno za brojeve do 100 i malu tablicu množenja", ban3: "Jako u sastavima, računanju do 1000 i engleskom", ban4: "Idealno za pripremu prelaska posle 4. razreda", banMany: "Idealno za osnovnu školu i pripremu prelaska (raz. 1–4)", secure: "Bezbedno preko Google Play", vat: "Sve cene uključuju PDV", agb: "Uslovi", privacy: "Privatnost", pgTitle: "Provera za roditelje", pgSub: "Kupovina samo za roditelje", pgPrompt: "Rešite ovaj zadatak da biste nastavili:", pgPh: "Rezultat", pgCancel: "Otkaži", pgGo: "Nastavi", pgWrong: "Netačno – novo pitanje!" }
};

  var state = { children: 1, grades: {}, menuOpen: false, inited: false };
  var gate = { open: false, a: 0, b: 0, op: "+", ans: 0, sku: "" };

  function lang() {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || "de"; } catch (_) {}
    l = String(l).slice(0, 2).toLowerCase();
    return LANGS.indexOf(l) >= 0 ? l : "de";
  }
  function tx() {
    var l = lang();
    var base = T[l] || T.de;
    var more = X[l] || X.de;
    var o = {}, k;
    for (k in base) o[k] = base[k];
    for (k in more) o[k] = more[k];
    return o;
  }
  // Like esc(), but keeps each € amount in its own <bdi> so RTL sentences (ar/fa) still show €10,00.
  function escM(s) {
    return String(s).split(/(€\s?[\d.,٫٬]+|[\d.,٫٬]+\s?€)/).map(function (part, i) {
      return i % 2 ? "<bdi>" + esc(part) + "</bdi>" : esc(part);
    }).join("");
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(v) {
    // Prices are shown as approved: €10,00 / €11,99 ... (symbol first)
    var n;
    try { n = new Intl.NumberFormat(LOCALES[lang()] || "de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
    catch (_) { n = v.toFixed(2).replace(".", ","); }
    // European format: amount first, then the € sign ("15,00 €"); English keeps "€15.00".
    return lang() === "en" ? "€" + n : n + "\u00a0€";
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
  function selectedGrades() {
    return [1, 2, 3, 4].filter(function (g) { return !!state.grades[g]; });
  }

  function computePlan() {
    var gs = selectedGrades();
    var kids = state.children;
    var units = Math.max(kids, gs.length);
    var plan = { kids: kids, grades: gs, units: units, family: units >= 2 };
    if (!plan.family) {
      plan.sku = GRADE_SKU[gs[0]];
      plan.price = GRADE_PRICE[gs[0]];
      plan.savings = 0;
    } else {
      var f = units >= 6 ? FAMILY_BIG : FAMILY[units];
      plan.sku = f.sku;
      plan.price = f.price;
      plan.big = units >= 6;
      // Reference: each child would otherwise need its own single-grade subscription.
      var avg = gs.reduce(function (s, g) { return s + GRADE_PRICE[g]; }, 0) / gs.length;
      var ref = kids >= 2 ? kids * avg : gs.reduce(function (s, g) { return s + GRADE_PRICE[g]; }, 0);
      plan.reference = ref;
      plan.savings = Math.max(0, Math.round((ref - plan.price) * 100) / 100);
      plan.perChild = kids >= 2 ? plan.price / kids : 0;
    }
    return plan;
  }

  function gradeNames(gs) {
    var t = tx();
    return gs.map(function (g) { return t.grade + " " + num(g); }).join(", ");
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

    var tEl = m.querySelector("#subModalT"), sEl = m.querySelector("#subModalS");
    if (tEl) setText(tEl, state.children >= 2 ? t.titleMany : t.titleOne);
    if (sEl) setText(sEl, t.sub);
    var x = m.querySelector("#subModalX");
    if (x && x.getAttribute("aria-label") !== t.close) x.setAttribute("aria-label", t.close);
    var icon = m.querySelector(".ls-sub-h img");
    if (icon && icon.getAttribute("src") !== "img/fluffy/home-abo_happy.webp") icon.setAttribute("src", "img/fluffy/home-abo_happy.webp");

    if (subs.parentNode !== body) body.appendChild(subs);
    if (!subs.classList.contains("lsf-root")) subs.classList.add("lsf-root");

    var plan = computePlan();
    var gs = plan.grades;

    var html = "";
    // Configurator
    html += '<div class="lsf-config">';
    html += '<div class="lsf-col lsf-kids">' +
      '<div class="lsf-lbl" id="lsfKidsLbl">' + '<bdi>' + esc(t.kids) + '</bdi>' + '</div>' +
      '<button type="button" class="lsf-dd" id="lsfKidsBtn" aria-haspopup="listbox" aria-expanded="' + (state.menuOpen ? "true" : "false") + '" aria-labelledby="lsfKidsLbl lsfKidsBtn">' +
        '<span class="lsf-dd-ico" aria-hidden="true">' + SVG.child + '</span><span class="lsf-dd-txt">' + '<bdi>' + esc(childLabel(state.children)) + '</bdi>' + '</span><span class="lsf-dd-car" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="lsf-menu" id="lsfKidsMenu" role="listbox"' + (state.menuOpen ? "" : " hidden") + '>';
    for (var n = 1; n <= 10; n++) {
      html += '<button type="button" class="lsf-opt" role="option" data-kids="' + n + '" aria-selected="' + (n === state.children ? "true" : "false") + '"><span>' + '<bdi>' + esc(childLabel(n)) + '</bdi>' + '</span>' + (n === state.children ? '<span aria-hidden="true">✓</span>' : "") + '</button>';
    }
    html += '</div>';
    var multi = state.children >= 2;
    var sibActive = multi || plan.family;
    html += '<div class="lsf-mini' + (sibActive ? " is-active" : "") + '">' +
      '<span class="lsf-mini-a"><bdi>' + esc(t.profile) + '</bdi></span>' +
      '<span class="lsf-mini-b"><bdi>' + esc(sibActive ? t.sibOn : t.sibFrom) + '</bdi></span>' +
    '</div>';
    var activeMascots = state.children === 1 ? 1 : (state.children === 2 ? 2 : 3);
    var mascots = ["avatar-bunny", "avatar-bear", "avatar-fox"];
    html += '<div class="lsf-kids-deco" aria-hidden="true">' + mascots.map(function (mname, mi) {
      return '<img class="' + (mi < activeMascots ? "is-on" : "") + '" src="img/fluffy/' + mname + '.webp" alt="">';
    }).join("") + '</div>';
    html += '</div>';

        var gradesLbl = multi ? t.gradesMany : t.gradesOne;
    html += '<div class="lsf-col lsf-grades"><div class="lsf-lbl">' + '<bdi>' + esc(gradesLbl) + '</bdi>' + '</div><div class="lsf-grades-list' + (multi ? " is-check" : " is-radio") + '" role="' + (multi ? "group" : "radiogroup") + '" aria-label="' + esc(gradesLbl) + '">';
    [1, 2, 3, 4].forEach(function (g) {
      var on = !!state.grades[g];
      html += '<button type="button" class="lsf-grade" role="' + (multi ? "checkbox" : "radio") + '" aria-checked="' + (on ? "true" : "false") + '" data-grade="' + g + '">' +
        '<span class="lsf-box" aria-hidden="true"><img src="img/fluffy/ui-check.webp" alt=""></span>' +
        '<img src="img/fluffy/test-grade-' + g + '.webp" alt="">' +
        '<span class="lsf-g-name">' + '<bdi>' + esc(t.grade + " " + num(g)) + '</bdi>' + '</span>' +
        '<span class="lsf-g-price">' + '<bdi>' + esc(money(GRADE_PRICE[g])) + '</bdi>' + '</span>' +
      '</button>';
    });
    html += '</div>';
    if (multi) html += '<p class="lsf-grades-hint"><bdi>' + esc(t.multiHint) + '</bdi></p>';
    html += '</div></div>';

    // Price card
    var planName;
    if (!plan.family) planName = t.single + " · " + t.grade + " " + num(gs[0]);
    else planName = (plan.big ? t.big : t.family) + " · " + childLabel(plan.units >= 2 && plan.kids === 1 ? 1 : plan.kids);
    if (plan.family && plan.kids === 1) planName = t.family + " · " + num(gs.length) + " " + t.grade;
    html += '<div class="lsf-price">';
    html += '<div class="lsf-price-top"><span class="lsf-plan">' + '<bdi>' + esc(planName) + '</bdi>' + '</span>';
    var saveTxt = "";
    if (plan.family && plan.savings >= 0.01) {
      saveTxt = (plan.kids >= 2 ? t.save : t.saveGrades).replace("{p}", money(plan.savings));
    }
    html += '<span class="lsf-save"' + (saveTxt ? "" : " hidden") + '>' + '<bdi>' + escM(saveTxt) + '</bdi>' + '</span></div>';
    html += '<div class="lsf-price-main"><span class="lsf-amt">' + '<bdi>' + esc(money(plan.price)) + '</bdi>' + '</span><span class="lsf-per">/ ' + '<bdi>' + esc(t.month) + '</bdi>' + '</span>';
    var each = plan.family && plan.kids >= 2 ? t.perChild.replace("{p}", money(Math.round(plan.perChild * 100) / 100)) : "";
    html += '<span class="lsf-each"' + (each ? "" : " hidden") + '>' + '<bdi>' + escM(each) + '</bdi>' + '</span></div>';
    var covers = plan.family ? t.covers : t.coversSel.replace("{g}", gradeNames(gs));
    if (plan.family) covers += " · " + gradeNames(gs);
    html += '<div class="lsf-covers">' + '<bdi>' + esc(covers) + '</bdi>' + '</div>';
    html += '</div>';

    // Benefits + trust
    var ben = [t.ben[0], t.ben[1], t.ben[2], t.wissen];
    html += '<div class="lsf-benefits">' + ben.map(function (b) { return '<span><i>✓</i>' + '<bdi>' + esc(b) + '</bdi>' + '</span>'; }).join("") + '</div>';
    var tIcons = [SVG.shield, SVG.book, SVG.cal, SVG.print];
    html += '<div class="lsf-trust">' + t.trust4.map(function (b, bi) { return '<span>' + tIcons[bi] + '<bdi>' + esc(b) + '</bdi>' + '</span>'; }).join("") + '</div>';
    html += '<div class="lsf-uebertritt"><bdi>' + esc(bannerText(t, gs)) + '</bdi></div>';

    // CTA — inside #subs with data-sub so parent gate + billing handler apply
    html += '<button type="button" class="lsf-cta" id="lsfCta" data-sub="' + esc(plan.sku) + '" data-grades="' + gs.join(",") + '" data-children="' + plan.kids + '">' +
      '<img src="img/fluffy/ui-star.webp" alt=""><span>' + '<bdi>' + esc(t.cta + " · " + money(plan.price) + " / " + t.month) + '</bdi>' + '</span></button>';

    setHtml(subs, html);

    // Free button + footer (reuse existing ids/classes)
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

    var foot = body.querySelector(".ls-sub-foot");
    if (!foot) { foot = document.createElement("div"); foot.className = "ls-sub-foot"; body.appendChild(foot); }
    if (!foot.classList.contains("lsf-foot")) foot.classList.add("lsf-foot");
    setHtml(foot,
      '<p><bdi>' + esc(t.legal) + '</bdi></p>' +
      '<p class="lsf-legal2"><bdi>' + esc(t.secure) + '</bdi> · <bdi>' + esc(t.vat) + '</bdi></p>' +
      '<p class="lsf-links"><a href="https://beatricexix.github.io/lernschatz/agb" data-ext="1" target="_blank" rel="noopener">' + esc(t.agb) + '</a>' +
      ' <span aria-hidden="true">·</span> ' +
      '<a href="https://beatricexix.github.io/lernschatz/datenschutz" data-ext="1" target="_blank" rel="noopener">' + esc(t.privacy) + '</a></p>');
    renderGate();
    if (foot.parentNode !== body || body.lastElementChild !== foot) body.appendChild(foot);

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
        state.children = Math.max(1, Math.min(10, Number(b.dataset.kids) || 1));
        if (state.children === 1 && selectedGrades().length > 1) {
          var keep = selectedGrades();
          var k = keep.indexOf(currentGrade()) >= 0 ? currentGrade() : keep[keep.length - 1];
          state.grades = {};
          state.grades[k] = true;
        }
        state.menuOpen = false;
        render();
      };
    });
    subs.querySelectorAll(".lsf-grade").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var g = Number(b.dataset.grade);
        var gs = selectedGrades();
        if (state.children === 1) { // radio mode: exactly one grade
          state.grades = {};
          state.grades[g] = true;
          state.menuOpen = false;
          render();
          return;
        }
        if (state.grades[g]) {
          if (gs.length <= 1) { toast(tx().keepOne); return; } // keep at least one grade
          state.grades[g] = false;
        } else {
          state.grades[g] = true;
        }
        state.menuOpen = false;
        render();
      };
    });
  }

  function bannerText(t, gs) {
    if (state.children >= 2 || gs.length !== 1) return t.banMany;
    return t["ban" + gs[0]] || t.banMany;
  }

  // ---------- Inline parental gate (before Google Play Billing) ----------
  function newGateQuestion() {
    if (Math.random() < 0.5) {
      gate.a = 23 + Math.floor(Math.random() * 45); // 23..67
      gate.b = 14 + Math.floor(Math.random() * 35); // 14..48
      gate.op = "+";
      gate.ans = gate.a + gate.b;
    } else {
      gate.a = 6 + Math.floor(Math.random() * 4); // 6..9
      gate.b = 6 + Math.floor(Math.random() * 4); // 6..9
      gate.op = "×";
      gate.ans = gate.a * gate.b;
    }
  }
  function gateQuestionText() {
    return num(gate.a) + " " + gate.op + " " + num(gate.b) + " = ?";
  }
  function gateEl() {
    var m = document.getElementById("subModal");
    var card = m && m.querySelector(".ls-sub-card");
    if (!card) return null;
    var el = card.querySelector(".lsf-pg");
    if (!el) {
      el = document.createElement("div");
      el.className = "lsf-pg";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.hidden = true;
      card.appendChild(el);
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
  function renderGate() {
    var el = gateEl();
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
    el.innerHTML =
      '<div class="lsf-pg-box">' +
        '<div class="lsf-pg-head">' + SVG.lock + '<div><strong>' + esc(t.pgTitle) + '</strong><span>' + esc(t.pgSub) + '</span></div></div>' +
        '<p class="lsf-pg-prompt"><bdi>' + esc(t.pgPrompt) + '</bdi></p>' +
        '<div class="lsf-pg-q"><bdi>' + esc(gateQuestionText()) + '</bdi></div>' +
        '<input class="lsf-pg-inp" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="' + esc(t.pgPh) + '" placeholder="' + esc(t.pgPh) + '">' +
        '<p class="lsf-pg-err" role="alert"' + (errShown ? "" : " hidden") + '>' + esc(errShown) + '</p>' +
        '<div class="lsf-pg-actions">' +
          '<button type="button" class="lsf-pg-cancel">' + esc(t.pgCancel) + '</button>' +
          '<button type="button" class="lsf-pg-go">' + esc(t.pgGo) + '</button>' +
        '</div>' +
      '</div>';
    el.querySelector(".lsf-pg-inp").value = keepVal;
    el.querySelector(".lsf-pg-go").onclick = function (e) { e.stopPropagation(); checkGate(); };
    el.hidden = false;
  }
  function openGate(sku) {
    gate.open = true;
    gate.sku = sku;
    newGateQuestion();
    var el = gateEl();
    if (el) { var inp = el.querySelector(".lsf-pg-inp"); if (inp) inp.value = ""; var er = el.querySelector(".lsf-pg-err"); if (er) er.hidden = true; }
    renderGate();
    el = gateEl();
    var i = el && el.querySelector(".lsf-pg-inp");
    if (i) setTimeout(function () { try { i.focus(); } catch (_) {} }, 60);
  }
  function closeGate() {
    gate.open = false;
    gate.sku = "";
    var el = gateEl();
    if (el) el.hidden = true;
  }
  function checkGate() {
    var el = gateEl();
    if (!el) return;
    var inp = el.querySelector(".lsf-pg-inp");
    var raw = String(inp ? inp.value : "").trim()
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    if (raw !== "" && Number(raw) === gate.ans) {
      var sku = gate.sku || computePlan().sku;
      closeGate();
      startPurchase(sku);
    } else {
      var err = el.querySelector(".lsf-pg-err");
      if (err) { err.textContent = tx().pgWrong; err.hidden = false; }
      newGateQuestion();
      var q = el.querySelector(".lsf-pg-q");
      if (q) q.innerHTML = "<bdi>" + esc(gateQuestionText()) + "</bdi>";
      if (inp) { inp.value = ""; try { inp.focus(); } catch (_) {} }
    }
  }
  function startPurchase(sku) {
    var bridge = window.LernSchatzBilling;
    if (bridge && typeof bridge.purchase === "function") { bridge.purchase(sku, "sub"); return; }
    // Browser / no bridge: reuse the existing #subs handler (shows its normal notice).
    var subs = document.getElementById("subs");
    if (!subs) return;
    var tmp = document.createElement("span");
    tmp.setAttribute("data-sub", sku);
    tmp.setAttribute("data-lsf-pass", "1");
    tmp.style.display = "none";
    subs.appendChild(tmp);
    try { tmp.click(); } finally { if (tmp.parentNode) tmp.parentNode.removeChild(tmp); }
  }
  // Intercept the CTA BEFORE the document-level capture gate in onboarding-free.js,
  // so only this inline Eltern-Check is shown; billing is called only after a correct answer.
  window.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("#lsfCta") : null;
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    openGate(b.getAttribute("data-sub"));
  }, true);
  // Android Back closes the inline gate first.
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
    answer: function () { return gate.ans; },
    close: closeGate
  };

  function toast(msg) {
    var m = document.getElementById("subModal");
    if (!m) return;
    var el = m.querySelector(".lsf-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "lsf-toast";
      el.setAttribute("role", "status");
      el.style.cssText = "position:absolute;left:50%;bottom:18px;transform:translateX(-50%);z-index:9;padding:8px 14px;border-radius:999px;background:rgba(59,42,34,.92);color:#fff;font-size:.78rem;font-weight:800;box-shadow:0 6px 14px rgba(0,0,0,.25);white-space:nowrap;pointer-events:none;transition:opacity .2s";
      m.querySelector(".ls-sub-card").appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.style.opacity = "0"; }, 1600);
  }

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
      state.children = 1;
      state.grades = {};
      state.grades[g] = true;
      state.inited = true;
    } else if (highlightGrade && g >= 1 && g <= 4 && state.children === 1 && selectedGrades().length === 1) {
      state.grades = {};
      state.grades[g] = true;
    }
    state.menuOpen = false;
  }

  // Home and other entry points can open #subModal directly, bypassing the wrapper.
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

  function syncModal(records) {
    var m = observedModal;
    if (!m) return;
    var isOpen = m.classList.contains("open");
    if (!isOpen) {
      wasOpen = false;
      if (gate.open) closeGate();
      return;
    }
    // A close and reopen before the observer callback are still a new opening.
    if (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.attributeName === "class" &&
            String(r.oldValue || "").trim().split(/\s+/).indexOf("open") < 0) {
          wasOpen = false;
          break;
        }
      }
    }
    if (!wasOpen || !isFluffy(m)) {
      wasOpen = true;
      try { initSelection(); render(); }
      catch (e) { try { console.warn("fluffy sub modal", e); } catch (_) {} }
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
        // The explicit opening already applied highlightGrade; consume its pending changes.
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
    render: render,
    getPlan: computePlan,
    setState: function (children, grades) {
      state.children = Math.max(1, Math.min(10, Number(children) || 1));
      state.grades = {};
      (grades || []).forEach(function (g) { if (g >= 1 && g <= 4) state.grades[g] = true; });
      if (!selectedGrades().length) state.grades[currentGrade()] = true;
      state.inited = true;
      render();
    }
  };

  window.addEventListener("lernschatz:langchange", function () {
    var m = document.getElementById("subModal");
    if (m && m.classList.contains("open") && m.classList.contains("lsf-on")) setTimeout(render, 0);
  });
  // The language <select> in the app does not always emit langchange; watch it too.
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
