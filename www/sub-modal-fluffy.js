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

  var state = { children: 1, grades: {}, menuOpen: false, inited: false };

  function lang() {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || "de"; } catch (_) {}
    l = String(l).slice(0, 2).toLowerCase();
    return LANGS.indexOf(l) >= 0 ? l : "de";
  }
  function tx() { return T[lang()] || T.de; }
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
    return "€" + n;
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
    if (tEl) setText(tEl, t.title);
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
        '<span class="lsf-dd-ico" aria-hidden="true">👧</span><span class="lsf-dd-txt">' + '<bdi>' + esc(childLabel(state.children)) + '</bdi>' + '</span><span class="lsf-dd-car" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="lsf-menu" id="lsfKidsMenu" role="listbox"' + (state.menuOpen ? "" : " hidden") + '>';
    for (var n = 1; n <= 10; n++) {
      html += '<button type="button" class="lsf-opt" role="option" data-kids="' + n + '" aria-selected="' + (n === state.children ? "true" : "false") + '"><span>' + '<bdi>' + esc(childLabel(n)) + '</bdi>' + '</span>' + (n === state.children ? '<span aria-hidden="true">✓</span>' : "") + '</button>';
    }
    html += '</div>';
    if (state.children === 1 && gs.length >= 2) html += '<p class="lsf-kids-hint">' + '<bdi>' + esc(t.note) + '</bdi>' + '</p>';
    html += '<div class="lsf-kids-deco" aria-hidden="true"><img src="img/fluffy/avatar-bunny.webp" alt=""><img src="img/fluffy/avatar-bear.webp" alt=""><img src="img/fluffy/avatar-fox.webp" alt=""></div>';
    html += '</div>';

    html += '<div class="lsf-col lsf-grades"><div class="lsf-lbl">' + '<bdi>' + esc(t.grades) + '</bdi>' + '</div><div class="lsf-grades-list" role="group" aria-label="' + esc(t.grades) + '">';
    [1, 2, 3, 4].forEach(function (g) {
      var on = !!state.grades[g];
      html += '<button type="button" class="lsf-grade" role="checkbox" aria-checked="' + (on ? "true" : "false") + '" data-grade="' + g + '">' +
        '<span class="lsf-box" aria-hidden="true"><img src="img/fluffy/ui-check.webp" alt=""></span>' +
        '<img src="img/fluffy/test-grade-' + g + '.webp" alt="">' +
        '<span class="lsf-g-name">' + '<bdi>' + esc(t.grade + " " + num(g)) + '</bdi>' + '</span>' +
        '<span class="lsf-g-price">' + '<bdi>' + esc(money(GRADE_PRICE[g])) + '</bdi>' + '</span>' +
      '</button>';
    });
    html += '</div></div></div>';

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
    html += '<div class="lsf-benefits">' + t.ben.map(function (b) { return '<span><i>✓</i>' + '<bdi>' + esc(b) + '</bdi>' + '</span>'; }).join("") + '</div>';
    html += '<div class="lsf-trust">' + t.trust.map(function (b) { return '<span>' + '<bdi>' + esc(b) + '</bdi>' + '</span>'; }).join("") + '</div>';
    html += '<div class="lsf-uebertritt"' + (state.grades[4] ? "" : " hidden") + '>' + '<bdi>' + esc(t.ueber) + '</bdi>' + '</div>';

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
    setHtml(foot, '<p>' + '<bdi>' + esc(t.legal) + '</bdi>' + '</p>');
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
        state.menuOpen = false;
        render();
      };
    });
    subs.querySelectorAll(".lsf-grade").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var g = Number(b.dataset.grade);
        var gs = selectedGrades();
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
