(function () {
  "use strict";
  // LernSchatz 100% Offline Modular Photo-to-Exercises Study Agent
  // Native OCR: Google ML Kit Text Recognition v2 (16.0.1) via window.LernSchatzScanner
  // Extensible API: window.LernSchatzOfflineAgent

  var SETS_KEY = "ls_scan_sets_v1";
  var USES_KEY = "ls_scan_uses_v1";
  var FREE_SCAN_LIMIT = 2;

  // ---------------- 13-Language UI Dictionary (matches ui-i18n.js) ----------------
  var I18N = {
    de: {
      tile: "Foto-Hilfe", title: "Foto-Hilfe · Test-Trainer",
      sub: "Fotografiere eine Schulaufgabe – 100 % offline",
      step1: "1. Scannen", step2: "2. Prüfen", step3: "3. Üben",
      camBtn: "Foto machen", camSub: "Kamera öffnen",
      galBtn: "Aus Galerie", galSub: "WhatsApp / Fotos",
      privacy: "100 % offline auf deinem Gerät (ML Kit OCR). Keine Bilder werden hochgeladen.",
      quotaFree: "Kostenlose Scans übrig: {n} von 2",
      quotaPro: "Pro aktiv · Unbegrenzte Scans",
      quotaLimit: "2 Gratis-Scans genutzt · Pro schaltet unbegrenzte Scans frei",
      upgradeBtn: "Pläne ansehen",
      savedTitle: "Gespeicherte Lernsets", savedEmpty: "Noch keine Scans gespeichert. Mach dein erstes Foto!",
      tryDemo: "Beispiel testen:", demoMath: "Mathe-Blatt", demoDe: "Deutsch-Blatt", demoEn: "Englisch-Vokabeln",
      manualBtn: "Text einfügen",
      scanning: "Text wird offline erkannt …",
      detected: "Erkanntes Fach & Klasse",
      extracted: "{n} Aufgaben/Wörter erkannt",
      subjLabel: "Fach (1 Klick zum Ändern)", gradeLabel: "Klasse",
      s_math: "Mathe", s_german: "Deutsch", s_english: "Englisch", s_hsu: "HSU",
      gLabel: "Kl. {g}",
      ocrToggle: "Erkannten Text ansehen / bearbeiten",
      reanalyze: "Neu analysieren",
      startPractice: "Üben starten (9 Aufgaben mit Tipp)",
      startTest: "Mini-Probetest (7 Fragen + Score)",
      backScan: "Neues Foto",
      hintBtn: "💡 Tipp anzeigen",
      checkBtn: "Prüfen",
      nextBtn: "Weiter →", finishBtn: "Auswertung →",
      correctMsg: "Super gemacht! Richtig!",
      wrongMsg: "Fast! Richtige Antwort: {a}",
      readiness: "Test-Bereitschaft",
      xpEarned: "+{x} XP gesammelt!",
      greatReady: "Klasse! Du bist super vorbereitet für den Test!",
      midReady: "Gut! Übe die markierten Aufgaben noch einmal.",
      lowReady: "Weiter üben – mit noch einer Runde schaffst du das!",
      mistakesTitle: "Diese Aufgaben nochmal anschauen:",
      retryMistakes: "Fehler nochmal üben",
      doTestNow: "Jetzt Mini-Probetest machen",
      allDone: "Fertig",
      errNoText: "Kein Text erkannt. Bitte schärferes Foto machen oder Text kurz bearbeiten.",
      errPerm: "Kamera-Berechtigung wurde abgelehnt. Bitte in den Einstellungen erlauben oder Galerie nutzen.",
      inputPh: "Antwort eingeben …",
      practiceTag: "Übung", testTag: "Probetest",
      savedSetMeta: "{s} · Kl. {g} · {n} Aufgaben",
      delConfirm: "Lernset löschen?",
      typeHere: "Text der Schulaufgabe hier einfügen oder tippen …"
    },
    en: {
      tile: "Scan Test", title: "Scan Test · Study Coach",
      sub: "Snap a school worksheet — 100% offline",
      step1: "1. Scan", step2: "2. Review", step3: "3. Study",
      camBtn: "Take Photo", camSub: "Open camera",
      galBtn: "From Gallery", galSub: "Photos / WhatsApp",
      privacy: "100% offline on your device (ML Kit OCR). Photos never leave your phone.",
      quotaFree: "Free scans left: {n} of 2",
      quotaPro: "Pro active · Unlimited scans",
      quotaLimit: "2 free scans used · Upgrade to Pro for unlimited scans",
      upgradeBtn: "View Plans",
      savedTitle: "Saved Study Sets", savedEmpty: "No scans saved yet. Take your first photo!",
      tryDemo: "Try a sample:", demoMath: "Maths sheet", demoDe: "German sheet", demoEn: "English vocab",
      manualBtn: "Paste text",
      scanning: "Reading worksheet offline …",
      detected: "Detected Subject & Grade",
      extracted: "{n} items detected",
      subjLabel: "Subject (tap to change)", gradeLabel: "Grade",
      s_math: "Maths", s_german: "German", s_english: "English", s_hsu: "HSU",
      gLabel: "Gr. {g}",
      ocrToggle: "View / edit recognized text",
      reanalyze: "Re-analyze",
      startPractice: "Start Practice (9 exercises + Hints)",
      startTest: "Mini Mock Test (7 questions + Score)",
      backScan: "New Photo",
      hintBtn: "💡 Show Hint",
      checkBtn: "Check",
      nextBtn: "Next →", finishBtn: "See Results →",
      correctMsg: "Awesome! Correct!",
      wrongMsg: "Almost! Correct answer: {a}",
      readiness: "Test Readiness",
      xpEarned: "+{x} XP earned!",
      greatReady: "Amazing! You are ready for your test!",
      midReady: "Good job! Practice the highlighted items once more.",
      lowReady: "Keep going — one more round and you'll nail it!",
      mistakesTitle: "Review these questions:",
      retryMistakes: "Practice mistakes again",
      doTestNow: "Take Mini Mock Test now",
      allDone: "Done",
      errNoText: "No text detected. Try a sharper photo or edit the text.",
      errPerm: "Camera permission denied. Please enable it in Settings or choose from Gallery.",
      inputPh: "Type your answer …",
      practiceTag: "Practice", testTag: "Mock Test",
      savedSetMeta: "{s} · Gr. {g} · {n} items",
      delConfirm: "Delete study set?",
      typeHere: "Paste or type worksheet text here …"
    },
    ro: {
      tile: "Scanează test", title: "Scanează test · Antrenor",
      sub: "Fă poză la foaie sau test — 100% offline",
      step1: "1. Scanare", step2: "2. Verificare", step3: "3. Exersare",
      camBtn: "Fă poză", camSub: "Deschide camera",
      galBtn: "Din galerie", galSub: "Poze / WhatsApp",
      privacy: "100% offline pe telefon (ML Kit OCR). Pozele nu pleacă niciodată de pe dispozitiv.",
      quotaFree: "Scanări gratuite rămase: {n} din 2",
      quotaPro: "Pro activ · Scanări nelimitate",
      quotaLimit: "Cele 2 scanări gratuite au fost folosite · Pro oferă scanări nelimitate",
      upgradeBtn: "Vezi planuri",
      savedTitle: "Seturi salvate pentru test", savedEmpty: "Nicio scanare salvată încă. Fă prima poză!",
      tryDemo: "Încearcă un exemplu:", demoMath: "Fișă Mate", demoDe: "Fișă Germană", demoEn: "Vocabular Engleză",
      manualBtn: "Lipește text",
      scanning: "Citesc foaia offline …",
      detected: "Materie & Clasă detectate",
      extracted: "{n} elemente extrase",
      subjLabel: "Materie (1 click pt. schimbare)", gradeLabel: "Clasa",
      s_math: "Mate", s_german: "Germană", s_english: "Engleză", s_hsu: "HSU",
      gLabel: "Cls. {g}",
      ocrToggle: "Vezi / editează textul citit",
      reanalyze: "Reanalizează",
      startPractice: "Începe exersarea (9 exerciții cu indicii)",
      startTest: "Mini-test de probă (7 întrebări + Scor)",
      backScan: "Poză nouă",
      hintBtn: "💡 Arată indiciu",
      checkBtn: "Verifică",
      nextBtn: "Următoarea →", finishBtn: "Vezi scorul →",
      correctMsg: "Bravo! Răspuns corect!",
      wrongMsg: "Aproape! Răspuns corect: {a}",
      readiness: "Pregătire test",
      xpEarned: "+{x} XP câștigate!",
      greatReady: "Excelent! Ești pregătit(ă) pentru test!",
      midReady: "Bine! Mai repetă o dată greșelile de mai jos.",
      lowReady: "Continuă — încă o rundă și o să fie ușor!",
      mistakesTitle: "De repetat:",
      retryMistakes: "Exersează greșelile din nou",
      doTestNow: "Fă mini-testul de probă acum",
      allDone: "Gata",
      errNoText: "Nu am detectat text. Încearcă o poză mai clară sau editează textul.",
      errPerm: "Permisiunea camerei a fost refuzată. Activeaz-o din Setări sau alege din Galerie.",
      inputPh: "Scrie răspunsul …",
      practiceTag: "Exersare", testTag: "Mini-test",
      savedSetMeta: "{s} · Cls. {g} · {n} exerciții",
      delConfirm: "Ștergi setul salvat?",
      typeHere: "Lipește sau scrie textul din fișa de lucru …"
    },
    fr: {
      tile: "Scanner", title: "Scanner un contrôle",
      sub: "Prends une fiche en photo — 100 % hors ligne",
      step1: "1. Scanner", step2: "2. Vérifier", step3: "3. Réviser",
      camBtn: "Prendre photo", camSub: "Ouvrir la caméra",
      galBtn: "Galerie", galSub: "Photos / WhatsApp",
      privacy: "100 % hors ligne sur ton appareil (ML Kit OCR). Aucune photo n'est envoyée.",
      quotaFree: "Scans gratuits restants : {n} sur 2",
      quotaPro: "Pro actif · Scans illimités",
      quotaLimit: "2 scans gratuits utilisés · Passe à Pro pour scanner en illimité",
      upgradeBtn: "Voir les offres",
      savedTitle: "Fiches enregistrées", savedEmpty: "Aucun scan enregistré. Prends ta première photo !",
      tryDemo: "Tester un exemple :", demoMath: "Maths", demoDe: "Allemand", demoEn: "Anglais",
      manualBtn: "Coller texte", scanning: "Lecture hors ligne …",
      detected: "Matière et classe détectées", extracted: "{n} éléments détectés",
      subjLabel: "Matière", gradeLabel: "Classe",
      s_math: "Maths", s_german: "Allemand", s_english: "Anglais", s_hsu: "HSU", gLabel: "Cl. {g}",
      ocrToggle: "Voir / modifier le texte reconnu", reanalyze: "Réanalyser",
      startPractice: "S'entraîner (9 exercices + indices)", startTest: "Mini-test (7 questions + score)",
      backScan: "Nouvelle photo", hintBtn: "💡 Indice", checkBtn: "Vérifier",
      nextBtn: "Suivant →", finishBtn: "Résultat →",
      correctMsg: "Bravo ! C'est juste !", wrongMsg: "Presque ! Bonne réponse : {a}",
      readiness: "Prêt pour le test", xpEarned: "+{x} XP gagnés !",
      greatReady: "Super ! Tu es prêt pour ton contrôle !",
      midReady: "Bien ! Révise encore les erreurs ci-dessous.",
      lowReady: "Continue — encore un tour et tu vas réussir !",
      mistakesTitle: "À revoir :", retryMistakes: "Refaire les erreurs",
      doTestNow: "Faire le mini-test", allDone: "Terminé",
      errNoText: "Aucun texte détecté. Essaie une photo plus nette.",
      errPerm: "Accès caméra refusé. Utilise la galerie ou autorise la caméra.",
      inputPh: "Ta réponse …", practiceTag: "Entraînement", testTag: "Mini-test",
      savedSetMeta: "{s} · Cl. {g} · {n} exercices", delConfirm: "Supprimer ?",
      typeHere: "Colle ou écris le texte de la fiche …"
    },
    tr: {
      tile: "Test Tara", title: "Test Tara · Çalışma Koçu",
      sub: "Çalışma kağıdının fotoğrafını çek — %100 çevrimdışı",
      step1: "1. Tara", step2: "2. Kontrol", step3: "3. Çalış",
      camBtn: "Fotoğraf Çek", camSub: "Kamerayı aç",
      galBtn: "Galeriden", galSub: "Fotoğraflar / WhatsApp",
      privacy: "Cihazında %100 çevrimdışı (ML Kit OCR). Fotoğraflar yüklenmez.",
      quotaFree: "Kalan ücretsiz tarama: {n} / 2", quotaPro: "Pro aktif · Sınırsız tarama",
      quotaLimit: "2 ücretsiz tarama kullanıldı · Sınırsız tarama için Pro'ya geç",
      upgradeBtn: "Planları Gör", savedTitle: "Kayıtlı Çalışma Setleri",
      savedEmpty: "Henüz tarama yok. İlk fotoğrafını çek!",
      tryDemo: "Örnek dene:", demoMath: "Matematik", demoDe: "Almanca", demoEn: "İngilizce",
      manualBtn: "Metin yapıştır", scanning: "Çevrimdışı okunuyor …",
      detected: "Algılanan Ders & Sınıf", extracted: "{n} öğe bulundu",
      subjLabel: "Ders", gradeLabel: "Sınıf",
      s_math: "Matematik", s_german: "Almanca", s_english: "İngilizce", s_hsu: "HSU", gLabel: "{g}. Sınıf",
      ocrToggle: "Okunan metni gör / düzenle", reanalyze: "Yeniden analiz et",
      startPractice: "Alıştırmaya Başla (9 soru + İpucu)", startTest: "Mini Deneme (7 soru + Puan)",
      backScan: "Yeni Fotoğraf", hintBtn: "💡 İpucu", checkBtn: "Kontrol et",
      nextBtn: "İleri →", finishBtn: "Sonuçlar →",
      correctMsg: "Harika! Doğru!", wrongMsg: "Az kaldı! Doğru cevap: {a}",
      readiness: "Sınav Hazırlığı", xpEarned: "+{x} XP kazandın!",
      greatReady: "Süper! Sınava hazırsın!", midReady: "İyi! Hatalı soruları tekrar et.",
      lowReady: "Devam et — bir tur daha yaparsan başaracaksın!",
      mistakesTitle: "Tekrar edilecek sorular:", retryMistakes: "Hataları tekrar çöz",
      doTestNow: "Şimdi Mini Deneme yap", allDone: "Bitti",
      errNoText: "Metin bulunamadı. Daha net fotoğraf çek veya metni düzenle.",
      errPerm: "Kamera izni reddedildi. Galeriyi kullanabilirsin.",
      inputPh: "Cevabını yaz …", practiceTag: "Alıştırma", testTag: "Deneme",
      savedSetMeta: "{s} · {g}. Sınıf · {n} soru", delConfirm: "Silinsin mi?",
      typeHere: "Çalışma kağıdı metnini buraya yapıştır …"
    },
    pl: {
      tile: "Skanuj test", title: "Skanuj test · Trener",
      sub: "Zrób zdjęcie kartkówki — 100% offline",
      step1: "1. Skanuj", step2: "2. Sprawdź", step3: "3. Ćwicz",
      camBtn: "Zrób zdjęcie", camSub: "Otwórz aparat",
      galBtn: "Z galerii", galSub: "Zdjęcia / WhatsApp",
      privacy: "100% offline na urządzeniu (ML Kit OCR). Zdjęcia nie są wysyłane.",
      quotaFree: "Darmowe skany: {n} z 2", quotaPro: "Pro aktywne · Bez limitu",
      quotaLimit: "Wykorzystano 2 darmowe skany · Pro daje nielimitowane skany",
      upgradeBtn: "Zobacz plany", savedTitle: "Zapisane zestawy",
      savedEmpty: "Brak zapisanych skanów. Zrób pierwsze zdjęcie!",
      tryDemo: "Przykłady:", demoMath: "Matematyka", demoDe: "Niemiecki", demoEn: "Angielski",
      manualBtn: "Wklej tekst", scanning: "Odczytywanie offline …",
      detected: "Wykryty przedmiot i klasa", extracted: "Wykryto {n} elementów",
      subjLabel: "Przedmiot", gradeLabel: "Klasa",
      s_math: "Matematyka", s_german: "Niemiecki", s_english: "Angielski", s_hsu: "HSU", gLabel: "Kl. {g}",
      ocrToggle: "Pokaż / edytuj rozpoznany tekst", reanalyze: "Analizuj ponownie",
      startPractice: "Ćwiczenia (9 zadań + podpowiedzi)", startTest: "Mini-test (7 pytań + wynik)",
      backScan: "Nowe zdjęcie", hintBtn: "💡 Podpowiedź", checkBtn: "Sprawdź",
      nextBtn: "Dalej →", finishBtn: "Wynik →",
      correctMsg: "Brawo! Poprawnie!", wrongMsg: "Prawie! Poprawna odpowiedź: {a}",
      readiness: "Gotowość do testu", xpEarned: "+{x} XP!",
      greatReady: "Świetnie! Jesteś gotowy na sprawdzian!", midReady: "Dobrze! Powtórz błędy jeszcze raz.",
      lowReady: "Ćwicz dalej — jeszcze jedna runda i dasz radę!",
      mistakesTitle: "Do powtórki:", retryMistakes: "Powtórz błędy",
      doTestNow: "Zrób mini-test teraz", allDone: "Gotowe",
      errNoText: "Nie rozpoznano tekstu. Zrób ostrzejsze zdjęcie.",
      errPerm: "Brak dostępu do aparatu. Wybierz zdjęcie z galerii.",
      inputPh: "Wpisz odpowiedź …", practiceTag: "Ćwiczenia", testTag: "Mini-test",
      savedSetMeta: "{s} · Kl. {g} · {n} zadań", delConfirm: "Usunąć zestaw?",
      typeHere: "Wklej lub wpisz treść zadania …"
    },
    ru: {
      tile: "Скан теста", title: "Скан теста · Тренажёр",
      sub: "Сфотографируй задание — 100% офлайн",
      step1: "1. Скан", step2: "2. Проверка", step3: "3. Тренировка",
      camBtn: "Сделать фото", camSub: "Открыть камеру",
      galBtn: "Из галереи", galSub: "Фото / WhatsApp",
      privacy: "100% офлайн на телефоне (ML Kit OCR). Фото никуда не отправляются.",
      quotaFree: "Бесплатных сканов: {n} из 2", quotaPro: "Pro активен · Безлимит",
      quotaLimit: "2 бесплатных скана использованы · Pro даёт безлимит",
      upgradeBtn: "Открыть тарифы", savedTitle: "Сохранённые наборы",
      savedEmpty: "Пока нет сканов. Сделай первое фото!",
      tryDemo: "Пример:", demoMath: "Математика", demoDe: "Немецкий", demoEn: "Английский",
      manualBtn: "Вставить текст", scanning: "Распознавание офлайн …",
      detected: "Предмет и класс", extracted: "Найдено элементов: {n}",
      subjLabel: "Предмет", gradeLabel: "Класс",
      s_math: "Математика", s_german: "Немецкий", s_english: "Английский", s_hsu: "HSU", gLabel: "{g} кл.",
      ocrToggle: "Показать / изменить текст", reanalyze: "Анализировать снова",
      startPractice: "Тренировка (9 заданий с подсказкой)", startTest: "Мини-тест (7 вопросов + балл)",
      backScan: "Новое фото", hintBtn: "💡 Подсказка", checkBtn: "Проверить",
      nextBtn: "Дальше →", finishBtn: "Итоги →",
      correctMsg: "Молодец! Правильно!", wrongMsg: "Почти! Правильный ответ: {a}",
      readiness: "Готовность к тесту", xpEarned: "+{x} XP!",
      greatReady: "Отлично! Ты готов к контрольной!", midReady: "Хорошо! Повтори ошибки ещё раз.",
      lowReady: "Не сдавайся — ещё один раунд и всё получится!",
      mistakesTitle: "Повтори эти задания:", retryMistakes: "Повторить ошибки",
      doTestNow: "Пройти мини-тест", allDone: "Готово",
      errNoText: "Текст не найден. Сделай фото чётче или введи текст.",
      errPerm: "Нет доступа к камере. Выбери фото из галереи.",
      inputPh: "Введи ответ …", practiceTag: "Тренировка", testTag: "Мини-тест",
      savedSetMeta: "{s} · {g} кл. · {n} заданий", delConfirm: "Удалить набор?",
      typeHere: "Вставь или напиши текст задания …"
    },
    ar: {
      tile: "مسح الاختبار", title: "مسح الاختبار · مدرب الدراسة",
      sub: "صوّر ورقة العمل — 100% بدون إنترنت",
      step1: "1. مسح", step2: "2. مراجعة", step3: "3. تدريب",
      camBtn: "التقاط صورة", camSub: "فتح الكاميرا",
      galBtn: "من المعرض", galSub: "الصور / واتساب",
      privacy: "100% بدون إنترنت على جهازك (ML Kit OCR). لا يتم رفع أي صورة.",
      quotaFree: "عمليات المسح المجانية المتبقية: {n} من 2", quotaPro: "Pro مفعّل · مسح غير محدود",
      quotaLimit: "تم استخدام المسحين المجانيين · اشترك لعمليات غير محدودة",
      upgradeBtn: "عرض الخطط", savedTitle: "المجموعات المحفوظة",
      savedEmpty: "لا توجد أوراق محفوظة بعد. التقط أول صورة!",
      tryDemo: "جرّب مثالاً:", demoMath: "رياضيات", demoDe: "ألمانية", demoEn: "إنجليزية",
      manualBtn: "لصق نص", scanning: "جاري القراءة بدون إنترنت …",
      detected: "المادة والصف المكتشفان", extracted: "تم استخراج {n} عناصر",
      subjLabel: "المادة", gradeLabel: "الصف",
      s_math: "رياضيات", s_german: "ألمانية", s_english: "إنجليزية", s_hsu: "علوم", gLabel: "صف {g}",
      ocrToggle: "عرض / تعديل النص المقروء", reanalyze: "إعادة التحليل",
      startPractice: "ابدأ التدريب (9 تمارين + تلميحات)", startTest: "اختبار تجريبي (7 أسئلة + نتيجة)",
      backScan: "صورة جديدة", hintBtn: "💡 تلميح", checkBtn: "تحقق",
      nextBtn: "التالي ←", finishBtn: "النتيجة ←",
      correctMsg: "أحسنت! إجابة صحيحة!", wrongMsg: "قريب! الإجابة الصحيحة: {a}",
      readiness: "جاهزية الاختبار", xpEarned: "+{x} XP!",
      greatReady: "رائع! أنت مستعد للاختبار!", midReady: "جيد! راجع الأخطاء مرة أخرى.",
      lowReady: "استمر — جولة أخرى وستتقنها!",
      mistakesTitle: "راجع هذه الأسئلة:", retryMistakes: "تدرّب على الأخطاء مجدداً",
      doTestNow: "ابدأ الاختبار التجريبي", allDone: "تم",
      errNoText: "لم يتم العثور على نص. التقط صورة أوضح.",
      errPerm: "تم رفض إذن الكاميرا. يمكنك الاختيار من المعرض.",
      inputPh: "اكتب إجابتك …", practiceTag: "تدريب", testTag: "اختبار",
      savedSetMeta: "{s} · صف {g} · {n} تمارين", delConfirm: "حذف المجموعة؟",
      typeHere: "الصق نص الورقة هنا …"
    },
    it: {
      tile: "Scansiona", title: "Scansiona verifica",
      sub: "Fotografa un foglio di scuola — 100% offline",
      step1: "1. Scansiona", step2: "2. Controlla", step3: "3. Allenati",
      camBtn: "Scatta foto", camSub: "Apri fotocamera",
      galBtn: "Dalla galleria", galSub: "Foto / WhatsApp",
      privacy: "100% offline sul dispositivo (ML Kit OCR). Nessuna foto viene inviata.",
      quotaFree: "Scansioni gratuite rimaste: {n} su 2", quotaPro: "Pro attivo · Illimitato",
      quotaLimit: "2 scansioni gratuite usate · Passa a Pro per scansioni illimitate",
      upgradeBtn: "Vedi piani", savedTitle: "Set salvati",
      savedEmpty: "Nessuna scansione salvata. Scatta la prima foto!",
      tryDemo: "Prova un esempio:", demoMath: "Matematica", demoDe: "Tedesco", demoEn: "Inglese",
      manualBtn: "Incolla testo", scanning: "Lettura offline …",
      detected: "Materia e classe rilevate", extracted: "{n} elementi rilevati",
      subjLabel: "Materia", gradeLabel: "Classe",
      s_math: "Matematica", s_german: "Tedesco", s_english: "Inglese", s_hsu: "HSU", gLabel: "Cl. {g}",
      ocrToggle: "Vedi / modifica testo letto", reanalyze: "Rianalizza",
      startPractice: "Inizia pratica (9 esercizi + aiuti)", startTest: "Mini-test (7 domande + voto)",
      backScan: "Nuova foto", hintBtn: "💡 Suggerimento", checkBtn: "Verifica",
      nextBtn: "Avanti →", finishBtn: "Risultato →",
      correctMsg: "Bravo! Risposta giusta!", wrongMsg: "Quasi! Risposta corretta: {a}",
      readiness: "Prontezza al test", xpEarned: "+{x} XP!",
      greatReady: "Fantastico! Sei pronto per la verifica!", midReady: "Bene! Ripeti gli errori qui sotto.",
      lowReady: "Continua così — un altro giro e ce la fai!",
      mistakesTitle: "Ripassa queste domande:", retryMistakes: "Ripeti gli errori",
      doTestNow: "Fai il mini-test ora", allDone: "Fatto",
      errNoText: "Nessun testo trovato. Fai una foto più nitida.",
      errPerm: "Permesso fotocamera negato. Scegli dalla galleria.",
      inputPh: "Scrivi la risposta …", practiceTag: "Pratica", testTag: "Mini-test",
      savedSetMeta: "{s} · Cl. {g} · {n} esercizi", delConfirm: "Eliminare?",
      typeHere: "Incolla o scrivi il testo del foglio …"
    },
    es: {
      tile: "Escanear", title: "Escanear examen",
      sub: "Haz foto a una ficha escolar — 100% sin conexión",
      step1: "1. Escanear", step2: "2. Revisar", step3: "3. Practicar",
      camBtn: "Hacer foto", camSub: "Abrir cámara",
      galBtn: "De la galería", galSub: "Fotos / WhatsApp",
      privacy: "100% sin conexión en tu móvil (ML Kit OCR). Ninguna foto se sube.",
      quotaFree: "Escaneos gratis restantes: {n} de 2", quotaPro: "Pro activo · Ilimitado",
      quotaLimit: "2 escaneos gratis usados · Pro desbloquea escaneos ilimitados",
      upgradeBtn: "Ver planes", savedTitle: "Sets guardados",
      savedEmpty: "Aún no hay escaneos. ¡Haz tu primera foto!",
      tryDemo: "Probar ejemplo:", demoMath: "Matemáticas", demoDe: "Alemán", demoEn: "Inglés",
      manualBtn: "Pegar texto", scanning: "Leyendo sin conexión …",
      detected: "Materia y curso detectados", extracted: "{n} elementos detectados",
      subjLabel: "Materia", gradeLabel: "Curso",
      s_math: "Mates", s_german: "Alemán", s_english: "Inglés", s_hsu: "HSU", gLabel: "{g}.º",
      ocrToggle: "Ver / editar texto leído", reanalyze: "Reanalizar",
      startPractice: "Practicar (9 ejercicios + pistas)", startTest: "Mini-examen (7 preguntas + nota)",
      backScan: "Nueva foto", hintBtn: "💡 Pista", checkBtn: "Comprobar",
      nextBtn: "Siguiente →", finishBtn: "Resultado →",
      correctMsg: "¡Genial! ¡Correcto!", wrongMsg: "¡Casi! Respuesta correcta: {a}",
      readiness: "Preparación", xpEarned: "+{x} XP!",
      greatReady: "¡Excelente! ¡Estás listo para el examen!", midReady: "¡Bien! Repasa los errores.",
      lowReady: "¡Sigue así — una ronda más y lo logras!",
      mistakesTitle: "Repasar estas preguntas:", retryMistakes: "Practicar errores",
      doTestNow: "Hacer mini-examen", allDone: "Listo",
      errNoText: "No se detectó texto. Haz una foto más nítida.",
      errPerm: "Permiso de cámara denegado. Usa la galería.",
      inputPh: "Escribe tu respuesta …", practiceTag: "Práctica", testTag: "Mini-test",
      savedSetMeta: "{s} · {g}.º · {n} ejercicios", delConfirm: "¿Eliminar?",
      typeHere: "Pega o escribe el texto de la ficha …"
    },
    uk: {
      tile: "Скан тесту", title: "Скан тесту · Тренажер",
      sub: "Сфотографуй завдання — 100% офлайн",
      step1: "1. Скан", step2: "2. Перевірка", step3: "3. Тренування",
      camBtn: "Зробити фото", camSub: "Відкрити камеру",
      galBtn: "З галереї", galSub: "Фото / WhatsApp",
      privacy: "100% офлайн на пристрої (ML Kit OCR). Фото нікуди не завантажуються.",
      quotaFree: "Безкоштовних сканів: {n} з 2", quotaPro: "Pro активний · Безліміт",
      quotaLimit: "2 безкоштовні скани використано · Pro відкриває безліміт",
      upgradeBtn: "Переглянути плани", savedTitle: "Збережені набори",
      savedEmpty: "Ще немає сканів. Зроби перше фото!",
      tryDemo: "Приклад:", demoMath: "Математика", demoDe: "Німецька", demoEn: "Англійська",
      manualBtn: "Вставити текст", scanning: "Розпізнавання офлайн …",
      detected: "Предмет і клас", extracted: "Знайдено елементів: {n}",
      subjLabel: "Предмет", gradeLabel: "Клас",
      s_math: "Математика", s_german: "Німецька", s_english: "Англійська", s_hsu: "HSU", gLabel: "{g} кл.",
      ocrToggle: "Показати / змінити текст", reanalyze: "Аналізувати знову",
      startPractice: "Тренування (9 завдань + підказки)", startTest: "Міні-тест (7 питань + бал)",
      backScan: "Нове фото", hintBtn: "💡 Підказка", checkBtn: "Перевірити",
      nextBtn: "Далі →", finishBtn: "Результат →",
      correctMsg: "Молодець! Правильно!", wrongMsg: "Майже! Правильна відповідь: {a}",
      readiness: "Готовність до тесту", xpEarned: "+{x} XP!",
      greatReady: "Чудово! Ти готовий до контрольної!", midReady: "Добре! Повтори помилки ще раз.",
      lowReady: "Продовжуй — ще один раунд і все вийде!",
      mistakesTitle: "Повтори ці завдання:", retryMistakes: "Повторити помилки",
      doTestNow: "Пройти міні-тест", allDone: "Готово",
      errNoText: "Текст не знайдено. Зроби чіткіше фото.",
      errPerm: "Доступ до камери заборонено. Вибери з галереї.",
      inputPh: "Введи відповідь …", practiceTag: "Тренування", testTag: "Міні-тест",
      savedSetMeta: "{s} · {g} кл. · {n} завдань", delConfirm: "Видалити?",
      typeHere: "Встав або напиши текст завдання …"
    },
    fa: {
      tile: "اسکن آزمون", title: "اسکن آزمون · مربی تمرین",
      sub: "از برگه مدرسه عکس بگیر — ۱۰۰٪ آفلاین",
      step1: "۱. اسکن", step2: "۲. بررسی", step3: "۳. تمرین",
      camBtn: "عکس گرفتن", camSub: "باز کردن دوربین",
      galBtn: "از گالری", galSub: "عکس‌ها / واتساپ",
      privacy: "۱۰۰٪ آفلاین روی گوشی شما (ML Kit OCR). هیچ عکسی ارسال نمی‌شود.",
      quotaFree: "اسکن رایگان باقی‌مانده: {n} از ۲", quotaPro: "Pro فعال · نامحدود",
      quotaLimit: "۲ اسکن رایگان استفاده شد · با Pro نامحدود اسکن کنید",
      upgradeBtn: "مشاهده طرح‌ها", savedTitle: "مجموعه‌های ذخیره‌شده",
      savedEmpty: "هنوز اسکنی ذخیره نشده است. اولین عکس را بگیر!",
      tryDemo: "نمونه:", demoMath: "ریاضی", demoDe: "آلمانی", demoEn: "انگلیسی",
      manualBtn: "چسباندن متن", scanning: "خواندن آفلاین …",
      detected: "درس و پایه تشخیص داده شد", extracted: "{n} مورد شناسایی شد",
      subjLabel: "درس", gradeLabel: "پایه",
      s_math: "ریاضی", s_german: "آلمانی", s_english: "انگلیسی", s_hsu: "علوم", gLabel: "پایه {g}",
      ocrToggle: "مشاهده / ویرایش متن خوانده‌شده", reanalyze: "تحلیل دوباره",
      startPractice: "شروع تمرین (۹ تمرین + راهنما)", startTest: "آزمون کوتاه (۷ سوال + نمره)",
      backScan: "عکس جدید", hintBtn: "💡 راهنما", checkBtn: "بررسی",
      nextBtn: "بعدی ←", finishBtn: "نتیجه ←",
      correctMsg: "آفرین! درست بود!", wrongMsg: "نزدیک بود! پاسخ درست: {a}",
      readiness: "آمادگی آزمون", xpEarned: "+{x} XP!",
      greatReady: "عالی! برای آزمون کاملاً آماده‌ای!", midReady: "خوب است! اشتباه‌ها را دوباره تمرین کن.",
      lowReady: "ادامه بده — یک دور دیگر عالی می‌شوی!",
      mistakesTitle: "مرور این سوال‌ها:", retryMistakes: "تمرین دوباره اشتباه‌ها",
      doTestNow: "شروع آزمون کوتاه", allDone: "پایان",
      errNoText: "متنی پیدا نشد. عکس واضح‌تری بگیر.",
      errPerm: "اجازه دوربین داده نشد. از گالری انتخاب کن.",
      inputPh: "پاسخ را بنویس …", practiceTag: "تمرین", testTag: "آزمون",
      savedSetMeta: "{s} · پایه {g} · {n} تمرین", delConfirm: "حذف شود؟",
      typeHere: "متن برگه را اینجا بچسبان …"
    },
    sr: {
      tile: "Skeniraj", title: "Skeniraj test · Trener",
      sub: "Fotografiši listić iz škole — 100% oflajn",
      step1: "1. Skeniraj", step2: "2. Proveri", step3: "3. Vežbaj",
      camBtn: "Fotografiši", camSub: "Otvori kameru",
      galBtn: "Iz galerije", galSub: "Slike / WhatsApp",
      privacy: "100% oflajn na tvom telefonu (ML Kit OCR). Slike se ne šalju nikuda.",
      quotaFree: "Besplatnih skenova: {n} od 2", quotaPro: "Pro aktivan · Neograničeno",
      quotaLimit: "2 besplatna skena iskorišćena · Pro otključava neograničene skenove",
      upgradeBtn: "Vidi planove", savedTitle: "Sačuvani setovi",
      savedEmpty: "Još nema sačuvanih skenova. Napravi prvu fotografiju!",
      tryDemo: "Probaj primer:", demoMath: "Matematika", demoDe: "Nemački", demoEn: "Engleski",
      manualBtn: "Nalepi tekst", scanning: "Čitanje oflajn …",
      detected: "Prepoznat predmet i razred", extracted: "Pronađeno {n} stavki",
      subjLabel: "Predmet", gradeLabel: "Razred",
      s_math: "Matematika", s_german: "Nemački", s_english: "Engleski", s_hsu: "HSU", gLabel: "{g}. raz.",
      ocrToggle: "Pogledaj / izmeni tekst", reanalyze: "Analiziraj ponovo",
      startPractice: "Započni vežbu (9 zadataka + pomoć)", startTest: "Mini-test (7 pitanja + rezultat)",
      backScan: "Nova slika", hintBtn: "💡 Pomoć", checkBtn: "Proveri",
      nextBtn: "Dalje →", finishBtn: "Rezultat →",
      correctMsg: "Bravo! Tačno!", wrongMsg: "Blizu! Tačan odgovor: {a}",
      readiness: "Spremnost za test", xpEarned: "+{x} XP!",
      greatReady: "Odlično! Spreman si za kontrolni!", midReady: "Dobro! Ponovi greške još jednom.",
      lowReady: "Nastavi — još jedna runda i uspećeš!",
      mistakesTitle: "Ponovi ova pitanja:", retryMistakes: "Vežbaj greške ponovo",
      doTestNow: "Uradi mini-test sada", allDone: "Gotovo",
      errNoText: "Tekst nije prepoznat. Napravi jasniju sliku.",
      errPerm: "Dozvola za kameru odbijena. Izaberi iz galerije.",
      inputPh: "Upiši odgovor …", practiceTag: "Vežba", testTag: "Mini-test",
      savedSetMeta: "{s} · {g}. raz. · {n} zadataka", delConfirm: "Obrisati set?",
      typeHere: "Nalepi ili upiši tekst zadatka …"
    }
  };

  var AUTO_I18N = {
    de: { autoTitle: 'Automatische KI-Analyse', langField: 'Sprache', topicField: 'Thema', subjField: 'Fach', gradeField: 'Klasse', aiNote: 'Fach, Klasse, Thema und Sprache wurden offline automatisch erkannt.', lang_de: 'Deutsch', lang_en: 'Englisch', lang_ro: 'Rumänisch', lang_fr: 'Französisch', lang_tr: 'Türkisch', lang_pl: 'Polnisch', lang_ru: 'Russisch', lang_ar: 'Arabisch', lang_it: 'Italienisch', lang_es: 'Spanisch', lang_uk: 'Ukrainisch', lang_fa: 'Persisch', lang_sr: 'Serbisch', lang_und: 'Nicht eindeutig', sumMath: 'Dieses Blatt übt {topic} für Klasse {g}.', sumGerman: 'Dieses Blatt übt {topic} für Klasse {g}.', sumEnglish: 'Dieses Blatt übt {topic} für Klasse {g}.', sumHsu: 'Dieses Blatt behandelt {topic} für Klasse {g}.' },
    en: { autoTitle: 'Automatic AI analysis', langField: 'Language', topicField: 'Topic', subjField: 'Subject', gradeField: 'Grade', aiNote: 'Subject, grade, topic and language were detected automatically, offline.', lang_de: 'German', lang_en: 'English', lang_ro: 'Romanian', lang_fr: 'French', lang_tr: 'Turkish', lang_pl: 'Polish', lang_ru: 'Russian', lang_ar: 'Arabic', lang_it: 'Italian', lang_es: 'Spanish', lang_uk: 'Ukrainian', lang_fa: 'Persian', lang_sr: 'Serbian', lang_und: 'Unclear', sumMath: 'This sheet practises {topic} for grade {g}.', sumGerman: 'This sheet practises {topic} for grade {g}.', sumEnglish: 'This sheet practises {topic} for grade {g}.', sumHsu: 'This sheet covers {topic} for grade {g}.' },
    ro: { autoTitle: 'Analiză AI automată', langField: 'Limbă', topicField: 'Temă', subjField: 'Materie', gradeField: 'Clasa', aiNote: 'Materia, clasa, tema și limba au fost detectate automat, offline.', lang_de: 'Germană', lang_en: 'Engleză', lang_ro: 'Română', lang_fr: 'Franceză', lang_tr: 'Turcă', lang_pl: 'Poloneză', lang_ru: 'Rusă', lang_ar: 'Arabă', lang_it: 'Italiană', lang_es: 'Spaniolă', lang_uk: 'Ucraineană', lang_fa: 'Persană', lang_sr: 'Sârbă', lang_und: 'Nedeterminată', sumMath: 'Fișa exersează {topic} pentru clasa {g}.', sumGerman: 'Fișa exersează {topic} pentru clasa {g}.', sumEnglish: 'Fișa exersează {topic} pentru clasa {g}.', sumHsu: 'Fișa tratează {topic} pentru clasa {g}.' },
    fr: { autoTitle: 'Analyse IA automatique', langField: 'Langue', topicField: 'Thème', subjField: 'Matière', gradeField: 'Classe', aiNote: 'Matière, classe, thème et langue détectés automatiquement, hors ligne.', lang_de: 'Allemand', lang_en: 'Anglais', lang_ro: 'Roumain', lang_fr: 'Français', lang_und: 'Indéterminée', sumMath: 'Cette fiche travaille {topic} en classe {g}.', sumGerman: 'Cette fiche travaille {topic} en classe {g}.', sumEnglish: 'Cette fiche travaille {topic} en classe {g}.', sumHsu: 'Cette fiche porte sur {topic} en classe {g}.' },
    tr: { autoTitle: 'Otomatik yapay zekâ analizi', langField: 'Dil', topicField: 'Konu', subjField: 'Ders', gradeField: 'Sınıf', aiNote: 'Ders, sınıf, konu ve dil çevrimdışı olarak otomatik algılandı.', lang_de: 'Almanca', lang_en: 'İngilizce', lang_tr: 'Türkçe', lang_und: 'Belirsiz', sumMath: 'Bu kağıt {g}. sınıf için {topic} çalıştırıyor.', sumGerman: 'Bu kağıt {g}. sınıf için {topic} çalıştırıyor.', sumEnglish: 'Bu kağıt {g}. sınıf için {topic} çalıştırıyor.', sumHsu: 'Bu kağıt {g}. sınıf için {topic} konusunu işliyor.' },
    pl: { autoTitle: 'Automatyczna analiza AI', langField: 'Język', topicField: 'Temat', subjField: 'Przedmiot', gradeField: 'Klasa', aiNote: 'Przedmiot, klasa, temat i język zostały wykryte automatycznie, offline.', lang_de: 'Niemiecki', lang_en: 'Angielski', lang_pl: 'Polski', lang_und: 'Nieokreślony', sumMath: 'Ta karta ćwiczy {topic} dla klasy {g}.', sumGerman: 'Ta karta ćwiczy {topic} dla klasy {g}.', sumEnglish: 'Ta karta ćwiczy {topic} dla klasy {g}.', sumHsu: 'Ta karta omawia {topic} dla klasy {g}.' },
    ru: { autoTitle: 'Автоматический ИИ-анализ', langField: 'Язык', topicField: 'Тема', subjField: 'Предмет', gradeField: 'Класс', aiNote: 'Предмет, класс, тема и язык определены автоматически, офлайн.', lang_de: 'Немецкий', lang_en: 'Английский', lang_ru: 'Русский', lang_und: 'Не определён', sumMath: 'Этот лист тренирует {topic} для {g} класса.', sumGerman: 'Этот лист тренирует {topic} для {g} класса.', sumEnglish: 'Этот лист тренирует {topic} для {g} класса.', sumHsu: 'Этот лист посвящён теме {topic} для {g} класса.' },
    ar: { autoTitle: 'تحليل ذكاء اصطناعي تلقائي', langField: 'اللغة', topicField: 'الموضوع', subjField: 'المادة', gradeField: 'الصف', aiNote: 'تم اكتشاف المادة والصف والموضوع واللغة تلقائياً بدون إنترنت.', lang_de: 'الألمانية', lang_en: 'الإنجليزية', lang_ar: 'العربية', lang_und: 'غير محددة', sumMath: 'تتدرب هذه الورقة على {topic} للصف {g}.', sumGerman: 'تتدرب هذه الورقة على {topic} للصف {g}.', sumEnglish: 'تتدرب هذه الورقة على {topic} للصف {g}.', sumHsu: 'تتناول هذه الورقة {topic} للصف {g}.' },
    it: { autoTitle: 'Analisi IA automatica', langField: 'Lingua', topicField: 'Argomento', subjField: 'Materia', gradeField: 'Classe', aiNote: 'Materia, classe, argomento e lingua rilevati automaticamente, offline.', lang_de: 'Tedesco', lang_en: 'Inglese', lang_it: 'Italiano', lang_und: 'Non chiara', sumMath: 'Questo foglio esercita {topic} per la classe {g}.', sumGerman: 'Questo foglio esercita {topic} per la classe {g}.', sumEnglish: 'Questo foglio esercita {topic} per la classe {g}.', sumHsu: 'Questo foglio tratta {topic} per la classe {g}.' },
    es: { autoTitle: 'Análisis IA automático', langField: 'Idioma', topicField: 'Tema', subjField: 'Materia', gradeField: 'Curso', aiNote: 'Materia, curso, tema e idioma detectados automáticamente, sin conexión.', lang_de: 'Alemán', lang_en: 'Inglés', lang_es: 'Español', lang_und: 'No determinado', sumMath: 'Esta ficha practica {topic} para el curso {g}.', sumGerman: 'Esta ficha practica {topic} para el curso {g}.', sumEnglish: 'Esta ficha practica {topic} para el curso {g}.', sumHsu: 'Esta ficha trata {topic} para el curso {g}.' },
    uk: { autoTitle: 'Автоматичний ШІ-аналіз', langField: 'Мова', topicField: 'Тема', subjField: 'Предмет', gradeField: 'Клас', aiNote: 'Предмет, клас, тему й мову визначено автоматично, офлайн.', lang_de: 'Німецька', lang_en: 'Англійська', lang_uk: 'Українська', lang_und: 'Не визначено', sumMath: 'Цей аркуш тренує {topic} для {g} класу.', sumGerman: 'Цей аркуш тренує {topic} для {g} класу.', sumEnglish: 'Цей аркуш тренує {topic} для {g} класу.', sumHsu: 'Цей аркуш присвячено темі {topic} для {g} класу.' },
    fa: { autoTitle: 'تحلیل خودکار هوش مصنوعی', langField: 'زبان', topicField: 'موضوع', subjField: 'درس', gradeField: 'پایه', aiNote: 'درس، پایه، موضوع و زبان به‌صورت خودکار و آفلاین تشخیص داده شد.', lang_de: 'آلمانی', lang_en: 'انگلیسی', lang_fa: 'فارسی', lang_und: 'نامشخص', sumMath: 'این برگه {topic} را برای پایه {g} تمرین می‌کند.', sumGerman: 'این برگه {topic} را برای پایه {g} تمرین می‌کند.', sumEnglish: 'این برگه {topic} را برای پایه {g} تمرین می‌کند.', sumHsu: 'این برگه درباره {topic} برای پایه {g} است.' },
    sr: { autoTitle: 'Automatska AI analiza', langField: 'Jezik', topicField: 'Tema', subjField: 'Predmet', gradeField: 'Razred', aiNote: 'Predmet, razred, tema i jezik prepoznati su automatski, oflajn.', lang_de: 'Nemački', lang_en: 'Engleski', lang_sr: 'Srpski', lang_und: 'Neodređen', sumMath: 'Ovaj list vežba {topic} za {g}. razred.', sumGerman: 'Ovaj list vežba {topic} za {g}. razred.', sumEnglish: 'Ovaj list vežba {topic} za {g}. razred.', sumHsu: 'Ovaj list obrađuje {topic} za {g}. razred.' }
  };

  function getLang() {
    if (window.LSUI && typeof window.LSUI.lang === "function") return window.LSUI.lang();
    var sel = document.getElementById("lang");
    return (sel && sel.value) || localStorage.getItem("ls_lang") || "de";
  }
  function isRtl() { var l = getLang(); return l === "ar" || l === "fa"; }
  function t(key, vars) {
    var l = getLang();
    var dict = I18N[l] || I18N.de;
    var auto = AUTO_I18N[l] || AUTO_I18N.en;
    var s = dict[key] || auto[key] || AUTO_I18N.en[key] || I18N.en[key] || I18N.de[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", String(vars[k])); });
    }
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function uniqChoices(correct, pool, count) {
    var set = [String(correct)];
    shuffle(pool).forEach(function (v) {
      var sv = String(v);
      if (set.length < count && set.indexOf(sv) === -1) set.push(sv);
    });
    return shuffle(set);
  }

  // ---------------- Pro / Quota Management ----------------
  function isProUser() {
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui) {
        if (typeof ui.reviewAccessUntil === "function" && ui.reviewAccessUntil() > Date.now()) return true;
        if (typeof ui.hasGradeAccess === "function" && [1, 2, 3, 4].some(function (g) { return !!ui.hasGradeAccess(g); })) return true;
        if (typeof ui.getState === "function") {
          var st = ui.getState();
          if (st && ((Array.isArray(st.activeSubs) && st.activeSubs.length > 0) || (Array.isArray(st.ownedGrades) && st.ownedGrades.length > 0))) return true;
        }
      }
      if (document.body.classList.contains("ls-pro")) return true;
      var keys = ["ls_entitlements", "ls_pro", "ls_active_subs", "ls_billing_entitlements"];
      for (var i = 0; i < keys.length; i++) {
        var raw = localStorage.getItem(keys[i]);
        if (!raw) continue;
        if (raw === "true" || raw === "1") return true;
        try {
          var parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return true;
          if (parsed && typeof parsed === "object" && Object.keys(parsed).some(function (k) { return !!parsed[k]; })) return true;
        } catch (_) {}
      }
      if (window.LernSchatzBilling && typeof window.LernSchatzBilling.getEntitlements === "function") {
        var ent = JSON.parse(window.LernSchatzBilling.getEntitlements() || "{}");
        if (ent && Object.keys(ent).some(function (k) { return !!ent[k]; })) return true;
      }
    } catch (_) {}
    return false;
  }
  function getScanUses() { return Math.max(0, parseInt(localStorage.getItem(USES_KEY) || "0", 10) || 0); }
  function incScanUses() { localStorage.setItem(USES_KEY, String(getScanUses() + 1)); }
  function remainingFreeScans() { return Math.max(0, FREE_SCAN_LIMIT - getScanUses()); }
  function canScanNew() { return isProUser() || remainingFreeScans() > 0; }

  // ---------------- Saved Study Sets (localStorage) ----------------
  function getSavedSets() {
    try {
      var arr = JSON.parse(localStorage.getItem(SETS_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function saveSet(set) {
    var list = getSavedSets().filter(function (x) { return x.id !== set.id; });
    list.unshift(set);
    if (list.length > 15) list = list.slice(0, 15);
    try { localStorage.setItem(SETS_KEY, JSON.stringify(list)); } catch (_) {}
    return set;
  }
  function deleteSet(id) {
    var list = getSavedSets().filter(function (x) { return x.id !== id; });
    try { localStorage.setItem(SETS_KEY, JSON.stringify(list)); } catch (_) {}
  }

  // ---------------- Knowledge Banks for Offline Generators ----------------
  var DE_ARTICLES = [
    ["der", "Hund"], ["der", "Baum"], ["der", "Tisch"], ["der", "Apfel"], ["der", "Stuhl"], ["der", "Ball"], ["der", "Fisch"], ["der", "Berg"], ["der", "Zug"], ["der", "Wald"], ["der", "Vogel"], ["der", "Lehrer"], ["der", "Bleistift"], ["der", "Schüler"], ["der", "Garten"], ["der", "Mond"], ["der", "Stern"], ["der", "Winter"], ["der", "Sommer"], ["der", "Kuchen"],
    ["die", "Katze"], ["die", "Blume"], ["die", "Schule"], ["die", "Sonne"], ["die", "Maus"], ["die", "Tasse"], ["die", "Tasche"], ["die", "Lampe"], ["die", "Brücke"], ["die", "Straße"], ["die", "Uhr"], ["die", "Wolke"], ["die", "Ente"], ["die", "Birne"], ["die", "Nase"], ["die", "Hand"], ["die", "Stadt"], ["die", "Klasse"], ["die", "Farbe"], ["die", "Wiese"],
    ["das", "Haus"], ["das", "Buch"], ["das", "Auto"], ["das", "Kind"], ["das", "Pferd"], ["das", "Brot"], ["das", "Wasser"], ["das", "Fenster"], ["das", "Bett"], ["das", "Heft"], ["das", "Spiel"], ["das", "Tier"], ["das", "Bild"], ["das", "Fahrrad"], ["das", "Zimmer"], ["das", "Mädchen"], ["das", "Schaf"], ["das", "Blatt"], ["das", "Dorf"], ["das", "Meer"]
  ];
  var DE_SPELLING = [
    { q: "Welches Wort ist richtig geschrieben?", ok: "Biene", bad: ["Bine", "Bihne", "Bienne"], hint: "Langes i wird oft mit „ie“ geschrieben: B-ie-ne." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Spiegel", bad: ["Spigel", "Spihgel", "Spiggel"], hint: "Hör genau hin: langes i → „ie“." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Zucker", bad: ["Zuker", "Zukker", "Zuckker"], hint: "Nach einem kurzen Selbstlaut (u) steht „ck“ statt kk." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Brücke", bad: ["Brüke", "Brükke", "Brüccke"], hint: "Kurzes ü → „ck“ (Brücke)." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Katze", bad: ["Kaze", "Kazze", "Katse"], hint: "Nach kurzem a steht „tz“ statt zz." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Mütze", bad: ["Müze", "Müzze", "Mütse"], hint: "Nach kurzem ü steht „tz“." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Straße", bad: ["Strasse", "Strase", "Sthraße"], hint: "Nach langem a steht „ß“ (Straße)." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Wasser", bad: ["Waßer", "Waser", "Wassser"], hint: "Nach kurzem a steht „ss“ (Wasser)." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Bäume", bad: ["Beume", "Bäuhme", "Beuhme"], hint: "Kommt von „Baum“ → au wird in der Mehrzahl zu äu!" },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Häuser", bad: ["Heuser", "Heußer", "Haeuser"], hint: "Kommt von „Haus“ → au wird zu äu!" },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Vogel", bad: ["Fogel", "Voggel", "Vohgel"], hint: "Merkwort mit V: der Vogel." },
    { q: "Welches Wort ist richtig geschrieben?", ok: "Fahrrad", bad: ["Farad", "Farrad", "Fahrat"], hint: "Zusammengesetzt aus „fahren“ + „Rad“ (mit Dehnungs-h)." }
  ];
  var DE_PLURALS = [
    ["der Baum", "die Bäume"], ["das Haus", "die Häuser"], ["der Hund", "die Hunde"], ["die Blume", "die Blumen"],
    ["das Buch", "die Bücher"], ["die Maus", "die Mäuse"], ["der Apfel", "die Äpfel"], ["das Kind", "die Kinder"],
    ["der Tisch", "die Tische"], ["die Katze", "die Katzen"], ["das Auto", "die Autos"], ["der Vogel", "die Vögel"]
  ];
  var DE_VERBS = [
    { q: "Ich ___ gern Bücher. (lesen)", ok: "lese", bad: ["liest", "lesen", "lest"], hint: "Bei „ich“ endet das Verb im Präsens auf -e." },
    { q: "Du ___ sehr schnell. (laufen)", ok: "läufst", bad: ["laufst", "läuft", "laufen"], hint: "Bei „du“ endet es auf -st und a wird zu ä: läufst." },
    { q: "Er ___ zur Schule. (gehen)", ok: "geht", bad: ["gehe", "gehst", "gehen"], hint: "Bei „er/sie/es“ endet das Verb auf -t." },
    { q: "Wir ___ heute Mathe. (üben)", ok: "üben", bad: ["übt", "übe", "übst"], hint: "Bei „wir“ bleibt die Grundform: üben." },
    { q: "Gestern ___ ich im Park. (sein)", ok: "war", bad: ["bin", "bist", "waren"], hint: "Vergangenheit (Präteritum) von „sein“ bei ich: war." },
    { q: "Sie ___ einen Ball. (haben)", ok: "hat", bad: ["hast", "habe", "haben"], hint: "Bei „er/sie/es“ heißt es: hat." }
  ];
  var EN_BANK = {
    animals: [["Hund","dog"],["Katze","cat"],["Vogel","bird"],["Fisch","fish"],["Pferd","horse"],["Maus","mouse"],["Kaninchen","rabbit"],["Bär","bear"],["Löwe","lion"],["Frosch","frog"]],
    colors: [["rot","red"],["blau","blue"],["grün","green"],["gelb","yellow"],["schwarz","black"],["weiß","white"],["lila","purple"],["orange","orange"],["braun","brown"],["rosa","pink"]],
    school: [["Buch","book"],["Stift","pen"],["Bleistift","pencil"],["Lineal","ruler"],["Schule","school"],["Lehrer","teacher"],["Tasche","bag"],["Heft","notebook"],["Tafel","board"],["Radiergummi","rubber"]],
    numbers: [["eins","one"],["zwei","two"],["drei","three"],["vier","four"],["fünf","five"],["sechs","six"],["sieben","seven"],["acht","eight"],["neun","nine"],["zehn","ten"],["zwölf","twelve"],["zwanzig","twenty"]],
    body: [["Kopf","head"],["Hand","hand"],["Fuß","foot"],["Auge","eye"],["Nase","nose"],["Mund","mouth"],["Ohr","ear"],["Arm","arm"],["Bein","leg"]],
    family: [["Mutter","mother"],["Vater","father"],["Schwester","sister"],["Bruder","brother"],["Oma","grandma"],["Opa","grandpa"],["Freund","friend"]],
    general: [["Haus","house"],["Baum","tree"],["Sonne","sun"],["Wasser","water"],["Apfel","apple"],["Brot","bread"],["Milch","milk"],["Auto","car"],["Fahrrad","bike"],["Blume","flower"]]
  };
  var HSU_BANK = {
    time: [
      { q: "Wie viele Minuten hat eine Stunde?", ok: "60 Minuten", bad: ["30 Minuten","100 Minuten","24 Minuten"], hint: "Der große Zeiger dreht sich in 60 Minuten einmal ganz herum." },
      { q: "Wie viele Stunden hat ein ganzer Tag?", ok: "24 Stunden", bad: ["12 Stunden","48 Stunden","60 Stunden"], hint: "Tag und Nacht zusammen ergeben 24 Stunden." },
      { q: "Es ist halb vier. Welche Uhrzeit ist das?", ok: "3:30 Uhr", bad: ["4:30 Uhr","3:15 Uhr","4:15 Uhr"], hint: "„Halb vier“ bedeutet: die Hälfte bis 4 Uhr ist schon vorbei (3:30)." },
      { q: "Wie viele Minuten hat eine Viertelstunde?", ok: "15 Minuten", bad: ["25 Minuten","30 Minuten","20 Minuten"], hint: "60 geteilt durch 4 ist 15." }
    ],
    calendar: [
      { q: "Wie viele Monate hat ein Jahr?", ok: "12 Monate", bad: ["10 Monate","14 Monate","7 Monate"], hint: "Von Januar bis Dezember sind es 12 Monate." },
      { q: "Welche Jahreszeit kommt nach dem Frühling?", ok: "Sommer", bad: ["Herbst","Winter","Januar"], hint: "Reihenfolge: Frühling → Sommer → Herbst → Winter." },
      { q: "Wie viele Tage hat eine Woche?", ok: "7 Tage", bad: ["5 Tage","6 Tage","10 Tage"], hint: "Montag bis Sonntag sind 7 Tage." },
      { q: "In welcher Jahreszeit fallen die bunten Blätter von den Bäumen?", ok: "Herbst", bad: ["Frühling","Sommer","Winter"], hint: "Im Herbst bereiten sich Laubbäume auf den Winter vor." }
    ],
    traffic: [
      { q: "Was bedeutet eine rote Ampel für Fußgänger?", ok: "Stehen bleiben!", bad: ["Schnell rennen","Langsam gehen","Winken"], hint: "Bei Rot bleibst du immer stehen, bei Grün darfst du gehen." },
      { q: "Wo überquerst du die Straße besonders sicher?", ok: "Am Zebrastreifen oder an der Ampel", bad: ["In einer Kurve","Zwischen parkenden Autos","Mitten auf der Kreuzung"], hint: "Am Zebrastreifen müssen Autos für Fußgänger anhalten." },
      { q: "Was schützt deinen Kopf beim Fahrradfahren?", ok: "Ein Fahrradhelm", bad: ["Eine Mütze","Eine Sonnenbrille","Handschuhe"], hint: "Ein gut sitzender Helm schützt bei einem Sturz." },
      { q: "Welche Form hat das Stoppschild?", ok: "Achteck (rot)", bad: ["Kreis (blau)","Dreieck (gelb)","Quadrat (grün)"], hint: "Das Stoppschild ist das einzige rote Achteck im Straßenverkehr." }
    ],
    nature: [
      { q: "Was brauchen Pflanzen unbedingt zum Wachsen?", ok: "Licht, Wasser und Erde", bad: ["Nur Steine","Dunkelheit und Eis","Nur Wind"], hint: "Mit Sonnenlicht und Wasser bilden Pflanzen ihre Nahrung." },
      { q: "Welches Tier hält im Winter Winterschlaf?", ok: "Der Igel", bad: ["Der Hund","Die Amsel","Das Pferd"], hint: "Igel und Siebenschläfer schlafen den ganzen Winter durch." },
      { q: "Welcher Teil der Pflanze nimmt Wasser aus dem Boden auf?", ok: "Die Wurzeln", bad: ["Die Blüten","Die Früchte","Die Rinde"], hint: "Die Wurzeln halten die Pflanze fest und saugen Wasser auf." },
      { q: "Wie heißt der Kreislauf, bei dem Wasser verdunstet, Wolken bildet und regnet?", ok: "Wasserkreislauf", bad: ["Windkreislauf","Jahreskreis","Sonnenlauf"], hint: "Verdunsten → Wolken → Regen → Fluss → Meer." }
    ],
    germany: [
      { q: "Wie viele Bundesländer hat Deutschland?", ok: "16 Bundesländer", bad: ["12 Bundesländer","14 Bundesländer","20 Bundesländer"], hint: "Deutschland besteht aus 16 Bundesländern, z. B. Bayern." },
      { q: "Wie heißt die Hauptstadt von Deutschland?", ok: "Berlin", bad: ["München","Hamburg","Frankfurt"], hint: "Berlin ist die Hauptstadt und zugleich ein Bundesland." },
      { q: "Wie heißt die Landeshauptstadt von Bayern?", ok: "München", bad: ["Augsburg","Nürnberg","Stuttgart"], hint: "München liegt an der Isar und ist die Hauptstadt von Bayern." }
    ],
    body: [
      { q: "Wie viele Sinne hat der Mensch?", ok: "5 Sinne", bad: ["3 Sinne","7 Sinne","4 Sinne"], hint: "Sehen, Hören, Riechen, Schmecken und Tasten." },
      { q: "Was gehört zu einer gesunden Ernährung?", ok: "Viel Obst, Gemüse und Wasser", bad: ["Nur Süßigkeiten","Nur Limonade","Nur Pommes"], hint: "Obst und Gemüse liefern wichtige Vitamine." },
      { q: "Wie oft solltest du täglich deine Zähne putzen?", ok: "Mindestens 2-mal täglich", bad: ["1-mal pro Woche","Nur am Sonntag","Nie"], hint: "Morgens nach dem Frühstück und abends vor dem Schlafen." }
    ]
  };

  // ---------------- Modular Offline Agent Core ----------------
  var customAnalyzers = [];
  var customGenerators = {};

  function parseMathDetails(text) {
    var eqs = [];
    var nums = [];
    var ops = { add: 0, sub: 0, mul: 0, div: 0, blank: 0, compare: 0, fraction: 0, word: 0 };

    var lines = text.split(/\r?\n/);
    lines.forEach(function (line) {
      var bm1 = line.match(/(?:_{2,}|\?|\.\.\.)\s*([+\-×x*÷:])\s*(\d+)\s*=\s*(\d+)/i);
      if (bm1) {
        ops.blank++;
        nums.push(Number(bm1[2]), Number(bm1[3]));
        eqs.push({ kind: "blank_left", op: bm1[1], b: Number(bm1[2]), c: Number(bm1[3]) });
      }
      var bm2 = line.match(/(\d+)\s*([+\-×x*÷:])\s*(?:_{2,}|\?|\.\.\.)\s*=\s*(\d+)/i);
      if (bm2) {
        ops.blank++;
        nums.push(Number(bm2[1]), Number(bm2[3]));
        eqs.push({ kind: "blank_right", a: Number(bm2[1]), op: bm2[2], c: Number(bm2[3]) });
      }
      var re = /(\d{1,6})\s*([+\-−×x*·÷:])\s*(\d{1,6})/g;
      var m;
      while ((m = re.exec(line)) !== null) {
        var a = Number(m[1]), rawOp = m[2], b = Number(m[3]);
        var op = rawOp === "+" ? "+" : (rawOp === "-" || rawOp === "−") ? "-" : (rawOp === "÷" || rawOp === ":") ? ":" : "×";
        if (op === "+") ops.add++;
        else if (op === "-") ops.sub++;
        else if (op === "×") ops.mul++;
        else if (op === ":") ops.div++;
        nums.push(a, b);
        eqs.push({ kind: "calc", a: a, op: op, b: b });
      }
      if (/\b[1-9]\/(?:2|3|4|5|6|8|10)\b/.test(line)) ops.fraction++;
      if (/[<>]|\b(?:kleiner|größer|vergleiche|compare)\b/i.test(line)) ops.compare++;
    });

    if (/\b(?:euro|€|cent|km|cm|meter|kg|gramm|liter|insgesamt|übrig|kosten|kostet|mehr als|weniger als|sachaufgabe|textaufgabe)\b/i.test(text)) {
      ops.word++;
    }

    var allNums = (text.match(/\b\d{1,6}\b/g) || []).map(Number).filter(function (n) { return n >= 0 && n <= 1000000; });
    nums = nums.concat(allNums);
    var maxN = nums.length ? Math.max.apply(null, nums) : 20;
    var range = maxN <= 10 ? 10 : maxN <= 20 ? 20 : maxN <= 100 ? 100 : maxN <= 1000 ? 1000 : 100000;

    var estGrade = 1;
    if (range > 1000 || ops.fraction > 0) estGrade = 4;
    else if (range > 100 || ops.div > 1) estGrade = 3;
    else if (range > 20 || ops.mul > 0) estGrade = 2;

    var topics = [];
    if (ops.add) topics.push("Addition (+)");
    if (ops.sub) topics.push("Subtraktion (-)");
    if (ops.mul) topics.push("Einmaleins (×)");
    if (ops.div) topics.push("Division (:)");
    if (ops.blank) topics.push("Platzhalter (___)");
    if (ops.compare) topics.push("Vergleichen (< > =)");
    if (ops.fraction) topics.push("Brüche");
    if (ops.word) topics.push("Sachaufgaben");
    if (!topics.length) topics.push("Rechnen bis " + range);

    return { eqs: eqs, ops: ops, range: range, estGrade: estGrade, topics: topics, count: eqs.length };
  }

  function parseVocabPairs(text) {
    var pairs = [];
    text.split(/\r?\n/).forEach(function (line) {
      var m = line.match(/^\s*(?:\d+[.)]\s*)?([A-Za-zÄÖÜäöüß ]{2,24})\s*(?:=|-|–|:|→)\s*([A-Za-zÄÖÜäöüß ]{2,24})\s*$/);
      if (m) {
        var left = m[1].trim(), right = m[2].trim();
        if (left.toLowerCase() !== right.toLowerCase() && !/^\d+$/.test(left) && !/^\d+$/.test(right)) {
          pairs.push([left, right]);
        }
      }
    });
    return pairs;
  }

  function detectLangLocal(text) {
    var lower = String(text || "").toLowerCase();
    var en = (lower.match(/\b(?:the|and|is|are|what|this|that|with|from|have|your|my|english|vocabulary|translate|dog|cat|school|hello)\b/g) || []).length;
    var de = (lower.match(/\b(?:der|die|das|und|ist|ein|eine|nicht|mit|für|klasse|schreibe|setze|deutsch)\b/g) || []).length;
    if (/[äöüß]/.test(lower)) de += 3;
    var ro = (lower.match(/\b(?:și|şi|este|clasa|pentru|scrie)\b/g) || []).length;
    if (ro >= 2 && ro > de && ro > en) return "ro";
    if (en >= 2 && en > de) return "en";
    if (de >= 1) return "de";
    if (en >= 1) return "en";
    return "und";
  }

  function countHits(text, re) {
    var m = String(text || "").match(re);
    return m ? m.length : 0;
  }

  function inferGrade(text, subject, mathD, sentences) {
    var gm = text.match(/(?:klasse|kl\.|grade|clasa|clasă)\s*([1-4])\b|\b([1-4])\.\s*(?:klasse|clasă)|\bgrade\s*([1-4])\b/i);
    if (gm) return Number(gm[1] || gm[2] || gm[3]);
    if (subject === "math") return mathD.estGrade || 2;
    var lens = (sentences || []).map(function (s) { return s.split(/\s+/).length; });
    var avg = lens.length ? lens.reduce(function (a, b) { return a + b; }, 0) / lens.length : String(text || "").split(/\s+/).length;
    var longWords = countHits(text, /[A-Za-zÄÖÜäöüß]{9,}/g);
    if (/\b(?:präteritum|perfekt|satzglieder|passiv|konjunktiv)\b/i.test(text)) return 4;
    if (avg >= 14 || longWords >= 6) return 4;
    if (avg >= 10 || longWords >= 3) return 3;
    if (avg >= 6 || longWords >= 1) return 2;
    return 1;
  }

  function analyzeText(rawText, overrides) {
    var text = String(rawText || "").trim();
    var meta = overrides && typeof overrides === "object" ? overrides : {};
    var lower = text.toLowerCase();
    var scores = { math: 0, german: 0, english: 0, hsu: 0 };
    var detectedLang = String(meta.detectedLang || "").toLowerCase().split("-")[0];
    if (!detectedLang || detectedLang === "und") detectedLang = detectLangLocal(text);

    var mathD = parseMathDetails(text);
    scores.math += mathD.eqs.length * 4 + (mathD.ops.word ? 3 : 0) + (mathD.ops.fraction ? 5 : 0) + (mathD.ops.compare ? 2 : 0);
    if (/\b(?:mathe|mathematik|rechnen|einmaleins|addiere|subtrahiere|multipliziere|dividiere|ergebnis|zahlenraum|sachaufgabe|plus|minus|geteilt)\b/i.test(text)) scores.math += 8;
    if (/\b(?:dreieck|kreis|rechteck|quadrat|würfel|umfang|fläche|geometrie|winkel|symmetrie)\b/i.test(text)) scores.math += 6;
    if (/(?:€|\bcm\b|\bkm\b|\bkg\b|\bliter\b|\bmeter\b)/i.test(text)) scores.math += 2;

    var deTopics = [];
    if (/\b(?:der|die|das)\b.*\b(?:der|die|das)\b/i.test(text) || /\b(?:artikel|begleiter|nomen|hauptwort)\b/i.test(text)) { scores.german += 6; deTopics.push("Artikel (der/die/das)"); }
    if (/\b(?:verb|verben|tunwort|präteritum|perfekt|zeitform|konjugiere|konjugation)\b/i.test(text)) { scores.german += 6; deTopics.push("Verben & Zeiten"); }
    if (/\b(?:mehrzahl|einzahl|plural|singular)\b/i.test(text)) { scores.german += 5; deTopics.push("Einzahl & Mehrzahl"); }
    if (/\b(?:rechtschreibung|diktat|silben|wortarten|adjektiv|satzzeichen|satzglieder|ie\/i|ck\/k|tz\/z|äu\/eu)\b/i.test(text)) { scores.german += 6; deTopics.push("Rechtschreibung"); }
    if (/\bdeutsch\b/i.test(text)) { scores.german += 7; if (!deTopics.length) deTopics.push("Deutsch"); }
    if (/[äöüß]/.test(lower)) scores.german += 2;
    var caps = countHits(text, /\b[A-ZÄÖÜ][a-zäöüß]{2,}/g);
    if (caps >= 4 && detectedLang !== "en") scores.german += 2;

    var enPairs = parseVocabPairs(text);
    var enWords = countHits(lower, /\b(?:english|englisch|vocabulary|translate|colours|colors|animals|hello|what is|my name|monday|tuesday|friday|the|and|is|are)\b/g);
    scores.english += enWords * 2 + enPairs.length * 3;
    if (/\b(?:english|englisch|vocabulary)\b/i.test(text)) scores.english += 8;
    if (detectedLang === "en") scores.english += 8;
    if (/\bvokabeln\b/i.test(text) && (detectedLang === "en" || enPairs.length)) scores.english += 4;
    var enTopics = [];
    if (enPairs.length) enTopics.push("Englisch Vokabeln (" + enPairs.length + " Paare)");
    if (/\b(?:red|blue|green|yellow|purple|color|colour|farbe)\b/i.test(text)) enTopics.push("Colors");
    if (/\b(?:dog|cat|bird|horse|mouse|animal|tier)\b/i.test(text)) enTopics.push("Animals");
    if (/\b(?:book|pen|pencil|ruler|school|teacher|bag)\b/i.test(text)) enTopics.push("School");
    if (!enTopics.length) enTopics.push("Englisch Vokabeln");

    var hsuTopics = [];
    if (/\b(?:uhr|uhrzeit|minute|stunden?|viertel|halb)\b/i.test(text)) { scores.hsu += 5; hsuTopics.push("time"); }
    if (/\b(?:monat|jahreszeit(?:en)?|frühling|sommer|herbst|winter|kalender|wochentag)\b/i.test(text)) { scores.hsu += 5; hsuTopics.push("calendar"); }
    if (/\b(?:verkehr|ampel|zebrastreifen|fahrrad|helm|schild|straße)\b/i.test(text)) { scores.hsu += 6; hsuTopics.push("traffic"); }
    if (/\b(?:pflanze|pflanzen|wurzel|igel|wald|winterschlaf|wasserkreislauf|natur)\b/i.test(text)) { scores.hsu += 5; hsuTopics.push("nature"); }
    if (/\b(?:deutschland|bundesland|bundesländer|bayern|hauptstadt)\b/i.test(text)) { scores.hsu += 6; hsuTopics.push("germany"); }
    if (/\b(?:körper|sinne|zähne|ernährung|gesund|obst|gemüse)\b/i.test(text)) { scores.hsu += 5; hsuTopics.push("body"); }
    if (/\b(?:hsu|sachunterricht|heimat- und sachunterricht|heimat und sachunterricht)\b/i.test(text)) { scores.hsu += 10; if (!hsuTopics.length) hsuTopics.push("nature"); }

    if (scores.hsu >= 6 && mathD.eqs.length === 0) scores.hsu += 3;
    if (scores.math >= 8 && scores.hsu > 0 && mathD.eqs.length >= 2) scores.hsu = Math.max(0, scores.hsu - 4);

    var bestSubj = "german";
    var bestScore = -1;
    ["math", "german", "english", "hsu"].forEach(function (s) {
      if (scores[s] > bestScore) { bestScore = scores[s]; bestSubj = s; }
    });
    if (bestScore <= 0) bestSubj = detectedLang === "en" ? "english" : "german";

    var extractedWords = (text.match(/[A-ZÄÖÜ][a-zäöüß]{2,}/g) || []).filter(function (w, idx, arr) {
      return arr.indexOf(w) === idx;
    });
    var sentences = text.split(/(?<=[.!?])\s+|\r?\n/).map(function (s) { return s.trim(); }).filter(function (s) {
      return s.split(/\s+/).length >= 4 && s.length >= 16 && s.length <= 180;
    });

    var grade = inferGrade(text, bestSubj, mathD, sentences);
    var hsuLabel = { time: "HSU · Uhrzeit", calendar: "HSU · Jahreszeiten & Kalender", traffic: "HSU · Verkehr", nature: "HSU · Tiere & Pflanzen", germany: "HSU · Deutschland & Bundesländer", body: "HSU · Körper & Ernährung" };
    var topics;
    if (bestSubj === "math") {
      var bits = [];
      if (mathD.ops.add) bits.push("Plus");
      if (mathD.ops.sub) bits.push("Minus");
      if (mathD.ops.mul) bits.push("Einmaleins");
      if (mathD.ops.div) bits.push("Division");
      if (mathD.ops.fraction) bits.push("Brüche");
      if (mathD.ops.word) bits.push("Sachaufgaben");
      topics = [bits.length ? bits.join(" & ") + " bis " + mathD.range : "Rechnen bis " + mathD.range];
    } else if (bestSubj === "english") topics = enTopics;
    else if (bestSubj === "hsu") topics = (hsuTopics.length ? hsuTopics : ["nature"]).map(function (k) { return hsuLabel[k] || k; });
    else topics = deTopics.length ? deTopics : ["Deutsch & Lesen"];

    var analysis = {
      subject: bestSubj,
      grade: grade,
      scores: scores,
      detectedLang: detectedLang || "und",
      topics: topics,
      extractedCount: bestSubj === "math" ? Math.max(mathD.count, 1) : bestSubj === "english" ? Math.max(enPairs.length, enWords, 1) : Math.max(extractedWords.length, sentences.length, 1),
      details: { math: mathD, enPairs: enPairs, deTopics: deTopics, hsuTopics: hsuTopics, words: extractedWords, sentences: sentences },
      rawText: text
    };
    analysis.summaryKey = bestSubj === "math" ? "sumMath" : bestSubj === "english" ? "sumEnglish" : bestSubj === "hsu" ? "sumHsu" : "sumGerman";

    customAnalyzers.forEach(function (plg) {
      try {
        var extra = plg.fn(text, analysis);
        if (extra && typeof extra === "object") Object.assign(analysis, extra);
      } catch (_) {}
    });
    return analysis;
  }

  // ---------------- Math Exercise Generator ----------------
  function genMathExercises(analysis, count) {
    var md = analysis.details.math;
    var g = analysis.grade || 2;
    var range = Math.max(md.range || 20, g === 1 ? 20 : g === 2 ? 100 : g === 3 ? 1000 : 1000);
    if (g === 1 && range > 20) range = 20;
    var out = [];

    function makeNumericChoices(ans) {
      var step = ans > 100 ? 10 : ans > 30 ? 2 : 1;
      var cands = [ans + step, Math.max(0, ans - step), ans + step * 2, Math.max(0, ans - step * 2), ans + 10, Math.max(0, ans - 10), ans + 1, Math.max(0, ans - 1)];
      return uniqChoices(ans, cands.filter(function (x) { return x !== ans; }), 4);
    }

    function buildCalc(op) {
      var a, b, ans, q, hint;
      if (op === "+") {
        var cap = Math.min(range, g === 1 ? 20 : g === 2 ? 100 : 1000);
        a = randInt(Math.max(2, Math.floor(cap * 0.12)), Math.floor(cap * 0.65));
        b = randInt(Math.max(2, Math.floor(cap * 0.08)), Math.max(3, cap - a));
        ans = a + b;
        q = a + " + " + b + " = ?";
        var tens = Math.floor(b / 10) * 10, ones = b % 10;
        hint = b >= 10 && ones > 0
          ? "Rechne schrittweise: erst " + a + " + " + tens + " = " + (a + tens) + ", dann + " + ones + "!"
          : "Zähle von " + Math.max(a, b) + " aus " + Math.min(a, b) + " weiter.";
      } else if (op === "-") {
        var capS = Math.min(range, g === 1 ? 20 : g === 2 ? 100 : 1000);
        a = randInt(Math.max(6, Math.floor(capS * 0.25)), capS);
        b = randInt(Math.max(2, Math.floor(a * 0.15)), Math.max(2, a - 1));
        ans = a - b;
        q = a + " - " + b + " = ?";
        hint = "Umkehraufgabe hilft: Was plus " + b + " ergibt " + a + "?";
      } else if (op === "×") {
        a = randInt(2, g >= 3 ? 12 : 10);
        b = randInt(2, 10);
        ans = a * b;
        q = a + " × " + b + " = ?";
        hint = "Denke an die " + b + "er-Reihe: " + (a - 1) + " × " + b + " = " + ((a - 1) * b) + ", plus noch einmal " + b + "!";
      } else {
        b = randInt(2, 10);
        ans = randInt(2, g >= 3 ? 12 : 10);
        a = b * ans;
        q = a + " : " + b + " = ?";
        hint = "Umkehraufgabe: Welche Zahl mal " + b + " ergibt " + a + "?";
      }
      return { prompt: q, answer: String(ans), choices: makeNumericChoices(ans), inputMode: out.length % 3 === 2 ? "text" : "choice", hint: hint };
    }

    var activeOps = [];
    if (md.ops.add) activeOps.push("+");
    if (md.ops.sub) activeOps.push("-");
    if (md.ops.mul) activeOps.push("×");
    if (md.ops.div) activeOps.push(":");
    if (!activeOps.length) activeOps = g === 1 ? ["+", "-"] : g === 2 ? ["+", "-", "×"] : ["+", "-", "×", ":"];

    if (md.ops.blank || md.eqs.some(function (e) { return e.kind !== "calc"; })) {
      for (var bi = 0; bi < 2 && out.length < count; bi++) {
        var capB = Math.min(range, g === 1 ? 20 : 100);
        var x = randInt(3, Math.floor(capB * 0.5));
        var y = randInt(3, Math.floor(capB * 0.45));
        var sum = x + y;
        out.push({
          prompt: "Finde die fehlende Zahl:\n___ + " + y + " = " + sum,
          answer: String(x),
          choices: makeNumericChoices(x),
          inputMode: "choice",
          hint: "Rechne rückwärts: " + sum + " - " + y + "!"
        });
      }
    }

    if (md.ops.compare && out.length < count) {
      var c1 = randInt(5, Math.min(range, 500));
      var c2 = randInt(5, Math.min(range, 500));
      var sym = c1 < c2 ? "<" : c1 > c2 ? ">" : "=";
      out.push({
        prompt: "Welches Zeichen passt?\n" + c1 + "  ___  " + c2,
        answer: sym,
        choices: ["<", ">", "="],
        inputMode: "choice",
        hint: "Das Krokodilmaul (< oder >) öffnet sich immer zur größeren Zahl!"
      });
    }

    if (md.ops.word && out.length < count) {
      var p1 = randInt(4, 15), p2 = randInt(3, 12);
      out.push({
        prompt: "Sachaufgabe:\nMia hat " + p1 + " € und bekommt " + p2 + " € dazu. Wie viel Euro hat sie jetzt insgesamt?",
        answer: String(p1 + p2) + " €",
        choices: uniqChoices((p1 + p2) + " €", [(p1 + p2 + 2) + " €", Math.max(1, p1 + p2 - 2) + " €", (p1 + p2 + 5) + " €"], 4),
        inputMode: "choice",
        hint: "„Insgesamt“ bedeutet Plus rechnen: " + p1 + " + " + p2 + "."
      });
    }

    var guard = 0;
    while (out.length < count && guard < 40) {
      guard++;
      var op = activeOps[out.length % activeOps.length];
      var ex = buildCalc(op);
      if (!out.some(function (o) { return o.prompt === ex.prompt; })) out.push(ex);
    }
    return out.slice(0, count);
  }

  // ---------------- German Exercise Generator ----------------
  function genGermanExercises(analysis, count) {
    var out = [];
    var lower = analysis.rawText.toLowerCase();
    var matchedArticles = DE_ARTICLES.filter(function (pair) {
      return lower.indexOf(pair[1].toLowerCase()) !== -1;
    });
    var artPool = matchedArticles.concat(shuffle(DE_ARTICLES));

    var artCount = analysis.details.deTopics.some(function (x) { return x.indexOf("Artikel") !== -1; }) ? Math.min(4, count) : 2;
    for (var i = 0; i < artCount && i < artPool.length; i++) {
      var pair = artPool[i];
      out.push({
        prompt: "Welcher Artikel passt?\n___ " + pair[1],
        answer: pair[0],
        choices: ["der", "die", "das"],
        inputMode: "choice",
        hint: "Sprich das Wort laut mit der, die, das – was klingt richtig?"
      });
    }

    shuffle(DE_SPELLING).slice(0, 3).forEach(function (sp) {
      if (out.length < count) {
        out.push({ prompt: sp.q, answer: sp.ok, choices: uniqChoices(sp.ok, sp.bad, 4), inputMode: "choice", hint: sp.hint });
      }
    });

    shuffle(DE_PLURALS).slice(0, 2).forEach(function (pl) {
      if (out.length < count) {
        var bad = shuffle(DE_PLURALS.filter(function (x) { return x[1] !== pl[1]; })).slice(0, 3).map(function (x) { return x[1]; });
        out.push({
          prompt: "Wie heißt die Mehrzahl (Plural) von:\n„" + pl[0] + "“?",
          answer: pl[1],
          choices: uniqChoices(pl[1], bad, 4),
          inputMode: "choice",
          hint: "In der Mehrzahl steht immer „die …“ davor."
        });
      }
    });

    shuffle(DE_VERBS).forEach(function (vb) {
      if (out.length < count) {
        out.push({ prompt: vb.q, answer: vb.ok, choices: uniqChoices(vb.ok, vb.bad, 4), inputMode: "choice", hint: vb.hint });
      }
    });

    var cloze = genUniversalCloze(analysis, 3);
    cloze.forEach(function (c) { if (out.length < count) out.push(c); });

    return out.slice(0, count);
  }

  // ---------------- English Exercise Generator ----------------
  function genEnglishExercises(analysis, count) {
    var out = [];
    var pairs = analysis.details.enPairs.slice();
    var lower = analysis.rawText.toLowerCase();

    var bankKeys = [];
    if (/\b(?:red|blue|green|yellow|color|colour|farbe)\b/.test(lower)) bankKeys.push("colors");
    if (/\b(?:dog|cat|bird|animal|tier)\b/.test(lower)) bankKeys.push("animals");
    if (/\b(?:book|pen|pencil|school|teacher)\b/.test(lower)) bankKeys.push("school");
    if (/\b(?:one|two|three|four|five|number|zahl)\b/.test(lower)) bankKeys.push("numbers");
    if (/\b(?:head|hand|eye|nose|body|körper)\b/.test(lower)) bankKeys.push("body");
    if (/\b(?:mother|father|sister|brother|family|familie)\b/.test(lower)) bankKeys.push("family");
    if (!bankKeys.length) bankKeys = ["animals", "colors", "school", "general"];

    var bankPairs = [];
    bankKeys.forEach(function (k) { bankPairs = bankPairs.concat(EN_BANK[k] || []); });
    var allPairs = pairs.concat(shuffle(bankPairs));
    var allRight = allPairs.map(function (p) { return p[1]; });
    var allLeft = allPairs.map(function (p) { return p[0]; });

    for (var i = 0; i < allPairs.length && out.length < count; i++) {
      var p = allPairs[i];
      var reverse = i % 2 === 1;
      if (!reverse) {
        out.push({
          prompt: "Übersetze / Translate:\n„" + p[0] + "“ → ?",
          answer: p[1],
          choices: uniqChoices(p[1], allRight.filter(function (x) { return x !== p[1]; }), 4),
          inputMode: i % 4 === 3 ? "text" : "choice",
          hint: "Anfangsbuchstabe: „" + p[1].charAt(0).toUpperCase() + "…“ (" + p[1].length + " Buchstaben)."
        });
      } else {
        out.push({
          prompt: "Was bedeutet „" + p[1] + "“?",
          answer: p[0],
          choices: uniqChoices(p[0], allLeft.filter(function (x) { return x !== p[0]; }), 4),
          inputMode: "choice",
          hint: "Beginnt mit „" + p[0].charAt(0).toUpperCase() + "…“."
        });
      }
    }
    return out.slice(0, count);
  }

  // ---------------- HSU Exercise Generator ----------------
  function genHsuExercises(analysis, count) {
    var topics = analysis.details.hsuTopics && analysis.details.hsuTopics.length
      ? analysis.details.hsuTopics : ["time", "calendar", "traffic", "nature", "germany", "body"];
    var pool = [];
    topics.forEach(function (tk) { pool = pool.concat(HSU_BANK[tk] || []); });
    Object.keys(HSU_BANK).forEach(function (k) {
      if (topics.indexOf(k) === -1) pool = pool.concat(HSU_BANK[k]);
    });
    var out = shuffle(pool).slice(0, count).map(function (item) {
      return {
        prompt: item.q,
        answer: item.ok,
        choices: uniqChoices(item.ok, item.bad, 4),
        inputMode: "choice",
        hint: item.hint
      };
    });
    var cloze = genUniversalCloze(analysis, 2);
    cloze.forEach(function (c, idx) { if (out.length > idx + 3) out[out.length - 1 - idx] = c; });
    return out.slice(0, count);
  }

  // ---------------- Universal Cloze / Lückentext & Word-Order Fallback ----------------
  function genUniversalCloze(analysis, count) {
    var sents = analysis.details.sentences || [];
    var allWords = (analysis.rawText.match(/[A-Za-zÄÖÜäöüß]{4,}/g) || []).filter(function (w, i, a) { return a.indexOf(w) === i; });
    var out = [];
    for (var i = 0; i < sents.length && out.length < count; i++) {
      var words = sents[i].split(/\s+/);
      var cands = words.filter(function (w) { return /^[A-Za-zÄÖÜäöüß]{4,}$/.test(w); });
      if (!cands.length) continue;
      var target = cands[Math.floor(cands.length / 2)];
      var blanked = sents[i].replace(target, "______");
      var distractors = allWords.filter(function (w) { return w.toLowerCase() !== target.toLowerCase(); });
      if (distractors.length < 3) distractors = distractors.concat(["Schule", "Lernen", "Aufgabe", "Beispiel"]);
      out.push({
        prompt: "Lückentext — Welches Wort fehlt?\n„" + blanked + "“",
        answer: target,
        choices: uniqChoices(target, distractors, 4),
        inputMode: "choice",
        hint: "Das gesuchte Wort beginnt mit „" + target.charAt(0) + "“ und hat " + target.length + " Buchstaben."
      });
    }
    return out;
  }


  function genWordOrder(analysis, count) {
    var sents = (analysis.details && analysis.details.sentences) || [];
    if (!sents.length) {
      sents = String(analysis.rawText || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(function (s) {
        return s.split(/\s+/).length >= 3;
      });
    }
    var out = [];
    for (var i = 0; i < sents.length && out.length < count; i++) {
      var words = sents[i].replace(/[.!?]+$/, "").split(/\s+/).filter(Boolean);
      if (words.length < 3 || words.length > 12) continue;
      var mixed = shuffle(words);
      if (mixed.join(" ") === words.join(" ")) mixed = words.slice().reverse();
      var correct = words.join(" ");
      var alt = shuffle(words).join(" ");
      var alt2 = words.slice().reverse().join(" ");
      out.push({
        prompt: "Wortstellung — Ordne die Wörter richtig:\n" + mixed.join(" / "),
        answer: correct,
        choices: uniqChoices(correct, [alt, alt2, mixed.join(" ")], 3),
        inputMode: "choice",
        hint: "Beginne mit „" + words[0] + "“."
      });
    }
    return out;
  }

  function generateExercises(analysis, count, mode) {

    var subj = analysis.subject || "german";
    var items = [];
    if (customGenerators[subj]) {
      try { items = customGenerators[subj](analysis, count, mode) || []; } catch (_) {}
    }
    if (!items.length) {
      if (subj === "math") items = genMathExercises(analysis, count);
      else if (subj === "german") items = genGermanExercises(analysis, count);
      else if (subj === "english") items = genEnglishExercises(analysis, count);
      else if (subj === "hsu") items = genHsuExercises(analysis, count);
      else items = genUniversalCloze(analysis, count);
    }
    if (items.length < count) {
      var extra = genUniversalCloze(analysis, count - items.length);
      items = items.concat(extra);
    }
    if (items.length < count) {
      items = items.concat(genWordOrder(analysis, count - items.length));
    }
    if (mode === "test") {
      items = items.map(function (it) { return Object.assign({}, it, { inputMode: "choice" }); });
    }
    return items.slice(0, count);
  }

  // ---------------- Sample Worksheets (for Web / Quick Testing) ----------------
  var SAMPLES = {
    math: "Mathematik 2. Klasse – Probe\n1) 24 + 17 = \n2) 53 - 18 = \n3) 6 × 7 = \n4) 48 : 6 = \n5) ___ + 9 = 25\n6) Sachaufgabe: Mia hat 14 Euro und bekommt 8 Euro dazu. Wie viel Euro hat sie insgesamt?",
    german: "Deutsch 3. Klasse – Rechtschreibung & Artikel\nSetze der, die oder das ein:\n___ Hund, ___ Blume, ___ Haus, ___ Apfel, ___ Katze\nSchreibe die Mehrzahl: der Baum, das Buch.\nDie Biene fliegt schnell über die grüne Wiese zur Schule.",
    hsu: "HSU 3. Klasse – Sachunterricht\nDie Uhrzeit: Wie viele Minuten hat eine Stunde?\nDie Jahreszeiten: Frühling, Sommer, Herbst und Winter.\nIm Verkehr: rote Ampel, Zebrastreifen und Fahrradhelm.\n",
    english: "English Vocabulary Test – Grade 3\nHund = dog\nKatze = cat\nVogel = bird\nApfel = apple\nBuch = book\nrot = red\nblau = blue\nSchule = school"
  };

  // ---------------- Modal State & Rendering ----------------
  var state = {
    step: 1,
    loading: false,
    error: "",
    analysis: null,
    ocrOpen: false,
    mode: "practice",
    questions: [],
    qIndex: 0,
    score: 0,
    mistakes: [],
    answered: false,
    showHint: false,
    lastResultOk: false,
    finished: false,
    xpAwarded: 0
  };

  function ensureModal() {
    var m = document.getElementById("lsScanModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "lsScanModal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="lss-sheet">' +
        '<div class="lss-hdr">' +
          '<img class="lss-hdr-ico" src="img/fluffy/home-scan.webp" alt="">' +
          '<div class="lss-hdr-txt"><h3 id="lssTitle"></h3><p id="lssSub"></p></div>' +
          '<button type="button" class="lss-close" id="lssCloseBtn" aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="lss-steps">' +
          '<div class="lss-step" data-s="1" id="lssSt1"></div>' +
          '<div class="lss-step" data-s="2" id="lssSt2"></div>' +
          '<div class="lss-step" data-s="3" id="lssSt3"></div>' +
        '</div>' +
        '<div class="lss-body" id="lssBody"></div>' +
        '<input type="file" id="lssWebFile" accept="image/*" style="display:none">' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) closeModal(); });
    m.querySelector("#lssCloseBtn").addEventListener("click", closeModal);
    m.querySelector("#lssWebFile").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!f) return;
      state.loading = false;
      openWithText(SAMPLES.math, true);
    });
    return m;
  }

  function renderModal() {
    var m = ensureModal();
    m.setAttribute("dir", isRtl() ? "rtl" : "ltr");
    m.querySelector("#lssTitle").textContent = t("title");
    m.querySelector("#lssSub").textContent = t("sub");
    [1, 2, 3].forEach(function (n) {
      var el = m.querySelector("#lssSt" + n);
      el.textContent = t("step" + n);
      el.className = "lss-step" + (state.step === n ? " active" : state.step > n ? " done" : "");
    });

    var body = m.querySelector("#lssBody");
    if (state.loading) {
      body.innerHTML = '<div class="lss-loading"><div class="lss-spinner"></div><strong>' + esc(t("scanning")) + '</strong></div>';
      return;
    }
    if (state.step === 1) renderStep1(body);
    else if (state.step === 2) renderStep2(body);
    else renderStep3(body);
  }

  function renderStep1(body) {
    var pro = isProUser();
    var rem = remainingFreeScans();
    var limitHit = !pro && rem <= 0;
    var sets = getSavedSets();

    var html = '';
    html += '<div class="lss-quota' + (limitHit ? ' limit' : '') + '">';
    html += '<span>' + esc(pro ? t("quotaPro") : (limitHit ? t("quotaLimit") : t("quotaFree", { n: rem }))) + '</span>';
    if (limitHit) {
      html += '<button type="button" class="lss-quota-badge" id="lssUpgradeBtn" style="border:none;cursor:pointer">' + esc(t("upgradeBtn")) + '</button>';
    } else {
      html += '<span class="lss-quota-badge">' + (pro ? 'PRO' : (rem + '/2')) + '</span>';
    }
    html += '</div>';

    if (state.error) {
      html += '<div class="lss-feedback bad" style="margin:0 0 10px">' + esc(state.error) + '</div>';
    }

    html += '<div class="lss-actions">';
    html += '<button type="button" class="lss-big-btn lss-btn-cam" id="lssCamBtn"><span class="lss-ico">📷</span><span>' + esc(t("camBtn")) + '</span><small>' + esc(t("camSub")) + '</small></button>';
    html += '<button type="button" class="lss-big-btn lss-btn-gal" id="lssGalBtn"><span class="lss-ico">🖼️</span><span>' + esc(t("galBtn")) + '</span><small>' + esc(t("galSub")) + '</small></button>';
    html += '</div>';

    html += '<div class="lss-privacy"><span>🔒</span><span>' + esc(t("privacy")) + '</span></div>';

    html += '<div class="lss-quick-row">';
    html += '<span style="font-size:.73rem;font-weight:800;color:#64748b;align-self:center">' + esc(t("tryDemo")) + '</span>';
    html += '<button type="button" class="lss-chip-btn" data-demo="math">🧮 ' + esc(t("demoMath")) + '</button>';
    html += '<button type="button" class="lss-chip-btn" data-demo="german">📖 ' + esc(t("demoDe")) + '</button>';
    html += '<button type="button" class="lss-chip-btn" data-demo="english">🇬🇧 ' + esc(t("demoEn")) + '</button>';
    html += '<button type="button" class="lss-chip-btn" id="lssManualBtn">✏️ ' + esc(t("manualBtn")) + '</button>';
    html += '</div>';

    html += '<div class="lss-sec-title"><span>📚 ' + esc(t("savedTitle")) + '</span><span>' + sets.length + '</span></div>';
    if (!sets.length) {
      html += '<div class="lss-empty">' + esc(t("savedEmpty")) + '</div>';
    } else {
      html += '<div class="lss-saved-list">';
      sets.forEach(function (s) {
        var meta = t("savedSetMeta", { s: t("s_" + s.subject), g: s.grade, n: s.extractedCount || 8 });
        html += '<div class="lss-saved-card">';
        html += '<div class="lss-saved-main" data-open-set="' + esc(s.id) + '"><strong>' + esc(s.title) + '</strong><span>' + esc(meta) + '</span></div>';
        html += '<button type="button" class="lss-saved-del" data-del-set="' + esc(s.id) + '" aria-label="Delete">✕</button>';
        html += '</div>';
      });
      html += '</div>';
    }

    body.innerHTML = html;

    var up = body.querySelector("#lssUpgradeBtn");
    if (up) up.addEventListener("click", function () { closeModal(); if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(); });

    body.querySelector("#lssCamBtn").addEventListener("click", function () { triggerScan("camera"); });
    body.querySelector("#lssGalBtn").addEventListener("click", function () { triggerScan("gallery"); });
    body.querySelector("#lssManualBtn").addEventListener("click", function () {
      state.ocrOpen = true;
      openWithText("", false);
    });
    body.querySelectorAll("[data-demo]").forEach(function (b) {
      b.addEventListener("click", function () { openWithText(SAMPLES[b.getAttribute("data-demo")], false); });
    });
    body.querySelectorAll("[data-open-set]").forEach(function (el) {
      el.addEventListener("click", function () {
        var found = getSavedSets().find(function (x) { return x.id === el.getAttribute("data-open-set"); });
        if (found) {
          state.analysis = analyzeText(found.rawText, { detectedLang: found.detectedLang });
          state.step = 2; state.error = ""; state.ocrOpen = false;
          renderModal();
        }
      });
    });
    body.querySelectorAll("[data-del-set]").forEach(function (b) {
      b.addEventListener("click", function () {
        deleteSet(b.getAttribute("data-del-set"));
        renderModal();
      });
    });
  }

  function subjectEmoji(s) {
    return s === "math" ? "🧮" : s === "english" ? "🇬🇧" : s === "hsu" ? "🌍" : "📖";
  }
  function langName(code) {
    var key = "lang_" + String(code || "und").toLowerCase();
    var name = t(key);
    return name === key ? String(code || "und") : name;
  }

  function renderStep2(body) {
    var a = state.analysis;
    var topic = (a.topics || []).join(", ");
    var summary = t(a.summaryKey || "sumGerman", { topic: topic, g: a.grade });
    var html = "";
    html += '<div class="lss-ai-card">';
    html += '<div class="lss-ai-kicker">✨ ' + esc(t("autoTitle")) + "</div>";
    html += '<div class="lss-ai-grid">';
    html += '<div class="lss-ai-item"><span>' + esc(t("subjField")) + "</span><strong>" + subjectEmoji(a.subject) + " " + esc(t("s_" + a.subject)) + "</strong></div>";
    html += '<div class="lss-ai-item"><span>' + esc(t("gradeField")) + "</span><strong>" + esc(t("gLabel", { g: a.grade })) + "</strong></div>";
    html += '<div class="lss-ai-item lss-ai-wide"><span>' + esc(t("topicField")) + "</span><strong>" + esc(topic) + "</strong></div>";
    html += '<div class="lss-ai-item"><span>' + esc(t("langField")) + "</span><strong>" + esc(langName(a.detectedLang)) + "</strong></div>";
    html += '<div class="lss-ai-item"><span>' + esc(t("extracted", { n: a.extractedCount })) + "</span><strong>" + esc(String(a.extractedCount)) + "</strong></div>";
    html += "</div>";
    html += '<p class="lss-ai-summary">' + esc(summary) + "</p>";
    html += '<p class="lss-ai-note">' + esc(t("aiNote")) + "</p>";
    html += "</div>";

    html += '<button type="button" class="lss-ocr-toggle" id="lssOcrToggle"><span>📝 ' + esc(t("ocrToggle")) + "</span><span>" + (state.ocrOpen ? "▲" : "▼") + "</span></button>";
    html += '<div class="lss-ocr-box' + (state.ocrOpen ? " open" : "") + '" id="lssOcrBox">';
    html += '<textarea id="lssOcrText" placeholder="' + esc(t("typeHere")) + '">' + esc(a.rawText) + "</textarea>";
    html += '<button type="button" class="lss-reanalyze" id="lssReanalyzeBtn">🔄 ' + esc(t("reanalyze")) + "</button>";
    html += "</div>";

    html += '<div class="lss-cta-col">';
    html += '<button type="button" class="lss-cta lss-cta-practice" id="lssStartPractice">🎯 ' + esc(t("startPractice")) + "</button>";
    html += '<button type="button" class="lss-cta lss-cta-test" id="lssStartTest">🏆 ' + esc(t("startTest")) + "</button>";
    html += '<button type="button" class="lss-cta lss-cta-sec" id="lssBackScan">← ' + esc(t("backScan")) + "</button>";
    html += "</div>";

    body.innerHTML = html;

    body.querySelector("#lssOcrToggle").addEventListener("click", function () {
      state.ocrOpen = !state.ocrOpen;
      renderModal();
    });
    body.querySelector("#lssReanalyzeBtn").addEventListener("click", function () {
      var val = body.querySelector("#lssOcrText").value;
      state.analysis = analyzeText(val, { detectedLang: detectLangLocal(val) });
      renderModal();
    });
    body.querySelector("#lssStartPractice").addEventListener("click", function () { startSession("practice"); });
    body.querySelector("#lssStartTest").addEventListener("click", function () { startSession("test"); });
    body.querySelector("#lssBackScan").addEventListener("click", function () { state.step = 1; state.error = ""; renderModal(); });
  }

  function startSession(mode, customQuestions) {
    if (state.analysis && state.analysis.rawText && state.analysis.rawText.trim()) {
      var title = t("s_" + state.analysis.subject) + " · " + (state.analysis.topics[0] || t("gLabel", { g: state.analysis.grade }));
      saveSet({
        id: "set_" + state.analysis.subject + "_" + state.analysis.grade + "_" + Math.abs(hashStr(state.analysis.rawText.slice(0, 80))),
        title: title,
        subject: state.analysis.subject,
        grade: state.analysis.grade,
        extractedCount: state.analysis.extractedCount,
        detectedLang: state.analysis.detectedLang,
        rawText: state.analysis.rawText,
        savedAt: Date.now()
      });
    }
    state.mode = mode;
    state.questions = customQuestions || generateExercises(state.analysis, mode === "test" ? 7 : 9, mode);
    state.qIndex = 0;
    state.score = 0;
    state.mistakes = [];
    state.answered = false;
    state.showHint = false;
    state.finished = false;
    state.xpAwarded = 0;
    state.step = 3;
    renderModal();
  }

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return h;
  }

  function renderStep3(body) {
    if (state.finished) {
      var total = state.questions.length || 1;
      var pct = Math.round((state.score / total) * 100);
      var ringCls = pct >= 80 ? "" : pct >= 55 ? " mid" : " low";
      var msg = pct >= 80 ? t("greatReady") : pct >= 55 ? t("midReady") : t("lowReady");

      var html = '<div class="lss-result">';
      html += '<div class="lss-score-ring' + ringCls + '"><b>' + pct + '%</b><span>' + esc(t("readiness")) + '</span></div>';
      html += '<strong style="display:block;font-size:1rem;margin-bottom:4px">' + esc(msg) + '</strong>';
      html += '<div style="font-size:.82rem;color:#475569;font-weight:700">' + state.score + ' / ' + total + '</div>';
      if (state.xpAwarded > 0) html += '<div class="lss-xp-pill">⭐ ' + esc(t("xpEarned", { x: state.xpAwarded })) + '</div>';

      if (state.mistakes.length) {
        html += '<div class="lss-sec-title"><span>' + esc(t("mistakesTitle")) + '</span></div>';
        html += '<div class="lss-mistakes">';
        state.mistakes.forEach(function (mk) {
          html += '<div class="lss-mistake-item">' + esc(mk.prompt.replace(/\n/g, " ")) + '<br>→ <b>' + esc(mk.answer) + '</b></div>';
        });
        html += '</div>';
      }

      html += '<div class="lss-cta-col">';
      if (state.mistakes.length) {
        html += '<button type="button" class="lss-cta lss-cta-practice" id="lssRetryMistakes">🔁 ' + esc(t("retryMistakes")) + '</button>';
      }
      if (state.mode === "practice") {
        html += '<button type="button" class="lss-cta lss-cta-test" id="lssDoTestNow">🏆 ' + esc(t("doTestNow")) + '</button>';
      }
      html += '<button type="button" class="lss-cta lss-cta-sec" id="lssFinishDone">' + esc(t("allDone")) + '</button>';
      html += '</div></div>';
      body.innerHTML = html;

      var rm = body.querySelector("#lssRetryMistakes");
      if (rm) rm.addEventListener("click", function () { startSession("practice", state.mistakes.slice()); });
      var dt = body.querySelector("#lssDoTestNow");
      if (dt) dt.addEventListener("click", function () { startSession("test"); });
      body.querySelector("#lssFinishDone").addEventListener("click", closeModal);
      return;
    }

    var q = state.questions[state.qIndex];
    var totalQ = state.questions.length;
    var pctBar = Math.round(((state.qIndex + (state.answered ? 1 : 0)) / totalQ) * 100);
    var tag = state.mode === "test" ? t("testTag") : t("practiceTag");

    var html = '';
    html += '<div class="lss-prog-wrap"><div class="lss-prog-bar"><i style="width:' + pctBar + '%"></i></div><span class="lss-prog-txt">' + (state.qIndex + 1) + ' / ' + totalQ + '</span></div>';
    html += '<div class="lss-q-card">';
    html += '<span class="lss-q-tag">' + esc(tag) + ' · ' + esc(t("s_" + state.analysis.subject)) + '</span>';
    html += '<p class="lss-q-prompt">' + esc(q.prompt) + '</p>';

    if (q.inputMode === "text" && !state.answered) {
      html += '<div class="lss-input-row"><input type="text" id="lssAnsInput" autocomplete="off" placeholder="' + esc(t("inputPh")) + '"><button type="button" id="lssCheckBtn">' + esc(t("checkBtn")) + '</button></div>';
    } else {
      var longChoices = q.choices.some(function (c) { return String(c).length > 14; });
      html += '<div class="lss-choices' + (longChoices ? ' single-col' : '') + '">';
      q.choices.forEach(function (ch) {
        var cls = "lss-choice";
        if (state.answered) {
          if (String(ch) === String(q.answer)) cls += " ok";
          else if (String(ch) === String(state.picked)) cls += " bad";
        }
        html += '<button type="button" class="' + cls + '" data-choice="' + esc(ch) + '"' + (state.answered ? ' disabled' : '') + '>' + esc(ch) + '</button>';
      });
      html += '</div>';
    }

    if (state.mode === "practice" && q.hint && !state.answered) {
      if (!state.showHint) {
        html += '<button type="button" class="lss-hint-btn" id="lssHintBtn">' + esc(t("hintBtn")) + '</button>';
      } else {
        html += '<div class="lss-hint-box">💡 ' + esc(q.hint) + '</div>';
      }
    }

    if (state.answered) {
      html += '<div class="lss-feedback ' + (state.lastResultOk ? 'ok' : 'bad') + '">' +
        esc(state.lastResultOk ? t("correctMsg") : t("wrongMsg", { a: q.answer })) + '</div>';
    }
    html += '</div>';

    if (state.answered) {
      var isLast = state.qIndex + 1 >= totalQ;
      html += '<button type="button" class="lss-cta lss-cta-practice" id="lssNextBtn">' + esc(isLast ? t("finishBtn") : t("nextBtn")) + '</button>';
    }

    body.innerHTML = html;

    body.querySelectorAll("[data-choice]").forEach(function (b) {
      b.addEventListener("click", function () { submitAnswer(b.getAttribute("data-choice")); });
    });
    var chk = body.querySelector("#lssCheckBtn");
    var inp = body.querySelector("#lssAnsInput");
    if (chk && inp) {
      chk.addEventListener("click", function () { submitAnswer(inp.value); });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") submitAnswer(inp.value); });
      setTimeout(function () { try { inp.focus(); } catch (_) {} }, 30);
    }
    var hb = body.querySelector("#lssHintBtn");
    if (hb) hb.addEventListener("click", function () { state.showHint = true; renderModal(); });
    var nb = body.querySelector("#lssNextBtn");
    if (nb) nb.addEventListener("click", function () {
      if (state.qIndex + 1 >= totalQ) {
        state.finished = true;
        var xp = Math.max(10, state.score * 5 + (state.mode === "test" ? 15 : 10));
        state.xpAwarded = xp;
        try { if (window.LSProfile && typeof window.LSProfile.addBonusXP === "function") window.LSProfile.addBonusXP(xp); } catch (_) {}
      } else {
        state.qIndex++;
        state.answered = false;
        state.showHint = false;
        state.picked = null;
      }
      renderModal();
    });
  }

  function submitAnswer(val) {
    if (state.answered) return;
    var q = state.questions[state.qIndex];
    var norm = function (s) { return String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " "); };
    var ok = norm(val) === norm(q.answer);
    state.answered = true;
    state.picked = val;
    state.lastResultOk = ok;
    if (ok) state.score++;
    else state.mistakes.push(q);
    renderModal();
  }

  // ---------------- Native ML Kit OCR & Web Fallback ----------------
  function triggerScan(source) {
    state.error = "";
    if (!canScanNew()) {
      closeModal();
      if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL();
      return;
    }
    var native = window.LernSchatzScanner;
    if (native && typeof native.captureAndScan === "function" && typeof native.pickAndScan === "function") {
      state.loading = true;
      renderModal();
      try {
        if (source === "camera") native.captureAndScan();
        else native.pickAndScan();
      } catch (e) {
        state.loading = false;
        state.error = String(e && e.message || e);
        renderModal();
      }
    } else {
      var fi = ensureModal().querySelector("#lssWebFile");
      if (fi) fi.click();
    }
  }

  window.__lsScanNativeResult = function (payload) {
    state.loading = false;
    if (!payload || payload.cancelled) {
      renderModal();
      return;
    }
    if (!payload.ok) {
      state.error = payload.code === "permission_denied" ? t("errPerm") : (payload.error || t("errNoText"));
      renderModal();
      return;
    }
    var txt = String(payload.text || "").trim();
    if (!txt) {
      state.error = t("errNoText");
      renderModal();
      return;
    }
    openWithText(txt, true, payload.detectedLang);
  };

  function openWithText(text, countAgainstQuota, detectedLang) {
    if (countAgainstQuota && !isProUser()) incScanUses();
    state.analysis = analyzeText(text, { detectedLang: detectedLang || detectLangLocal(text) });
    state.step = 2;
    state.error = "";
    renderModal();
  }

  function openModal() {
    state.step = 1;
    state.loading = false;
    state.error = "";
    state.ocrOpen = false;
    var m = ensureModal();
    m.classList.add("open");
    renderModal();
  }

  function closeModal() {
    var m = document.getElementById("lsScanModal");
    if (m) m.classList.remove("open");
  }

  function isModalOpen() {
    var m = document.getElementById("lsScanModal");
    return !!(m && m.classList.contains("open"));
  }

  // ---------------- Home Screen Fluffy Camera Tile Injection ----------------
  function ensureHomeTile() {
    var tiles = document.querySelector(".ls-tiles");
    if (!tiles) return;
    var btn = tiles.querySelector('[data-htile="scan"]');
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ls-tile ls-t-scan";
      btn.setAttribute("data-htile", "scan");
      btn.innerHTML = '<img src="img/fluffy/home-scan.webp" alt=""><strong id="lsTileT_scan"></strong>';
      btn.addEventListener("click", openModal);
      tiles.appendChild(btn);
    }
    var lbl = btn.querySelector("#lsTileT_scan");
    if (lbl) lbl.textContent = t("tile");
  }

  // ---------------- Android Back Button Integration ----------------
  function installBackHook() {
    if (window.__lsScanBackWrapped) return;
    window.__lsScanBackWrapped = true;
    var prev = window.LernSchatzBack;
    window.LernSchatzBack = function () {
      if (isModalOpen()) {
        closeModal();
        return true;
      }
      return typeof prev === "function" ? prev() : false;
    };
  }

  // ---------------- Public Modular Offline Agent API ----------------
  window.LernSchatzOfflineAgent = {
    version: "1.0.0",
    engine: function () {
      if (window.LernSchatzScanner && typeof window.LernSchatzScanner.getEngineInfo === "function") {
        try { return window.LernSchatzScanner.getEngineInfo(); } catch (_) {}
      }
      return "Offline Study Agent v1.0 (Web Fallback)";
    },
    registerAnalyzer: function (name, fn) {
      if (typeof fn === "function") customAnalyzers.push({ name: name, fn: fn });
    },
    registerGenerator: function (subject, fn) {
      if (subject && typeof fn === "function") customGenerators[subject] = fn;
    },
    analyze: analyzeText,
    generatePractice: function (analysis, count) { return generateExercises(analysis, count || 9, "practice"); },
    generateMiniTest: function (analysis, count) { return generateExercises(analysis, count || 7, "test"); },
    getSavedSets: getSavedSets,
    saveSet: saveSet,
    deleteSet: deleteSet,
    open: openModal,
    close: closeModal,
    isOpen: isModalOpen,
    openSample: function (key) { openModal(); openWithText(SAMPLES[key] || SAMPLES.math, false); },
    startSamplePractice: function (key) {
      openModal();
      state.analysis = analyzeText(SAMPLES[key] || SAMPLES.math);
      startSession("practice");
    }
  };

  function init() {
    ensureHomeTile();
    installBackHook();
    [80, 300, 900, 2000].forEach(function (ms) { setTimeout(ensureHomeTile, ms); });
    window.addEventListener("lernschatz:langchange", function () {
      ensureHomeTile();
      if (isModalOpen()) renderModal();
    });
    if (window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (document.querySelector(".ls-tiles") && !document.querySelector('[data-htile="scan"]')) {
          ensureHomeTile();
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
