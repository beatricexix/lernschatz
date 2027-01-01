(function () {
  "use strict";

  const TERMS_KEY = "ls_terms_consent_v1";
  const TERMS_VERSION = "2026-12-30";
  const REMINDER_KEY = "ls_daily_reminder_v1";
  const REMINDER_NOTIF_ID = 7001;
  const REMINDER_CHANNEL_ID = "lernschatz-daily";
  const AGB_URL = "https://beatricexix.github.io/lernschatz/agb";
  const PRIVACY_URL = "https://beatricexix.github.io/lernschatz/datenschutz";
  const SUBS_BASE_URL = "https://play.google.com/store/account/subscriptions";
  const PKG = "com.lernschatz.app";

  const V7_I18N = {
    de: {
      termsTitle: "Willkommen bei LernSchatz",
      termsIntro: "Bitte lies und akzeptiere unsere Nutzungsbedingungen (AGB) und die Datenschutzerklärung, um LernSchatz zu verwenden.",
      termsAgb: "Allgemeine Geschäftsbedingungen (AGB)",
      termsPrivacy: "Datenschutzerklärung",
      termsAccept: "Akzeptieren",
      termsDecline: "Ablehnen",
      termsBlockedTitle: "Zustimmung erforderlich",
      termsBlockedBody: "Ohne Zustimmung zu den Nutzungsbedingungen und der Datenschutzerklärung kann LernSchatz nicht verwendet werden.",
      termsShowAgain: "Bedingungen erneut anzeigen",
      termsExitApp: "App schließen",
      termsExitHint: "Bitte schließe die App über dein Gerät.",
      remTitle: "Tägliche Lern-Erinnerung",
      remAsk: "Möchtest du eine tägliche Lern-Erinnerung?",
      remSub: "Eine freundliche Erinnerung hilft beim regelmäßigen Üben. Du kannst sie jederzeit auf der Startseite ändern oder ausschalten.",
      remTimeLabel: "Uhrzeit:",
      remYes: "Ja, erinnern",
      remNo: "Nein, danke",
      remCardTitle: "🔔 Tägliche Lern-Erinnerung",
      remToggleOn: "Erinnerung aktiv",
      remToggleOff: "Erinnerung aus",
      remSavedOn: "Erinnerung täglich um {t} Uhr aktiv",
      remSavedOff: "Tägliche Erinnerung ausgeschaltet",
      remPermDenied: "Benachrichtigungen wurden nicht erlaubt.",
      remNotifTitle: "⭐ Zeit für LernSchatz!",
      remNotifBody: "Schau kurz vorbei – heute warten spannende Aufgaben auf dich!",
      cancelSubBtn: "Abo kündigen / verwalten",
      cancelSubActive: "Aktives Abo: Klasse {k}",
      freeTitle: "🎁 Gratis testen – 4 kostenlose PDFs",
      freeSub: "Wähle eine Klasse (1–4) und öffne je 1 kostenloses PDF für Deutsch, Mathe, HSU und Englisch.",
      freeOpenPdf: "Gratis-PDF öffnen",
      freeGrade: "Klasse {k}"
    },
    en: {
      termsTitle: "Welcome to LernSchatz",
      termsIntro: "Please read and accept our Terms of Service (AGB) and Privacy Policy to use LernSchatz.",
      termsAgb: "Terms of Service (AGB)",
      termsPrivacy: "Privacy Policy",
      termsAccept: "Accept",
      termsDecline: "Decline",
      termsBlockedTitle: "Consent Required",
      termsBlockedBody: "LernSchatz can only be used after accepting the Terms of Service and Privacy Policy.",
      termsShowAgain: "Show terms again",
      termsExitApp: "Close app",
      termsExitHint: "Please close the app using your device.",
      remTitle: "Daily Study Reminder",
      remAsk: "Would you like a daily study reminder?",
      remSub: "A friendly daily reminder helps build a steady learning habit. You can change or turn it off anytime on the Home screen.",
      remTimeLabel: "Time:",
      remYes: "Yes, remind me",
      remNo: "No, thanks",
      remCardTitle: "🔔 Daily Study Reminder",
      remToggleOn: "Reminder on",
      remToggleOff: "Reminder off",
      remSavedOn: "Daily reminder set for {t}",
      remSavedOff: "Daily reminder turned off",
      remPermDenied: "Notification permission was not granted.",
      remNotifTitle: "⭐ Time for LernSchatz!",
      remNotifBody: "Come practice – fun exercises are waiting for you today!",
      cancelSubBtn: "Cancel / manage subscription",
      cancelSubActive: "Active subscription: Grade {k}",
      freeTitle: "🎁 Try for free – 4 free PDFs",
      freeSub: "Choose a grade (1–4) to open 4 free PDF worksheets: 1 German, 1 Maths, 1 HSU, 1 English.",
      freeOpenPdf: "Open free PDF",
      freeGrade: "Grade {k}"
    },
    fr: {
      termsTitle: "Bienvenue sur LernSchatz",
      termsIntro: "Veuillez lire et accepter nos conditions d’utilisation (AGB) et notre politique de confidentialité pour utiliser LernSchatz.",
      termsAgb: "Conditions d’utilisation (AGB)",
      termsPrivacy: "Politique de confidentialité",
      termsAccept: "Accepter",
      termsDecline: "Refuser",
      termsBlockedTitle: "Accord requis",
      termsBlockedBody: "LernSchatz ne peut être utilisé qu’après acceptation des conditions d’utilisation et de la politique de confidentialité.",
      termsShowAgain: "Afficher les conditions",
      termsExitApp: "Fermer l’application",
      termsExitHint: "Veuillez fermer l’application depuis votre appareil.",
      remTitle: "Rappel quotidien",
      remAsk: "Souhaitez-vous un rappel quotidien pour réviser ?",
      remSub: "Un rappel quotidien aide à pratiquer régulièrement. Vous pouvez le modifier à tout moment sur l’accueil.",
      remTimeLabel: "Heure :",
      remYes: "Oui, activer",
      remNo: "Non, merci",
      remCardTitle: "🔔 Rappel quotidien",
      remToggleOn: "Rappel activé",
      remToggleOff: "Rappel désactivé",
      remSavedOn: "Rappel quotidien activé à {t}",
      remSavedOff: "Rappel quotidien désactivé",
      remPermDenied: "Autorisation de notification refusée.",
      remNotifTitle: "⭐ C’est l’heure de LernSchatz !",
      remNotifBody: "Viens t’entraîner – de chouettes exercices t’attendent !",
      cancelSubBtn: "Résilier / gérer l’abonnement",
      cancelSubActive: "Abonnement actif : Classe {k}",
      freeTitle: "🎁 Essai gratuit – 4 PDF gratuits",
      freeSub: "Choisissez une classe (1–4) pour ouvrir 4 fiches PDF gratuites : Allemand, Maths, HSU, Anglais.",
      freeOpenPdf: "Ouvrir le PDF gratuit",
      freeGrade: "Classe {k}"
    },
    ro: {
      termsTitle: "Bine ai venit la LernSchatz",
      termsIntro: "Te rugăm să citești și să accepți Termenii și condițiile (AGB) și Politica de confidențialitate pentru a folosi LernSchatz.",
      termsAgb: "Termeni și condiții (AGB)",
      termsPrivacy: "Politica de confidențialitate",
      termsAccept: "Accept",
      termsDecline: "Refuz",
      termsBlockedTitle: "Acord necesar",
      termsBlockedBody: "LernSchatz poate fi folosit doar după acceptarea termenilor și condițiilor și a politicii de confidențialitate.",
      termsShowAgain: "Afișează termenii din nou",
      termsExitApp: "Închide aplicația",
      termsExitHint: "Te rugăm să închizi aplicația de pe dispozitiv.",
      remTitle: "Reminder zilnic de învățare",
      remAsk: "Dorești un reminder zilnic pentru învățare?",
      remSub: "O notificare prietenoasă ajută la exersarea zilnică. O poți schimba sau opri oricând din pagina Acasă.",
      remTimeLabel: "Ora:",
      remYes: "Da, amintește-mi",
      remNo: "Nu, mulțumesc",
      remCardTitle: "🔔 Reminder zilnic",
      remToggleOn: "Reminder activ",
      remToggleOff: "Reminder oprit",
      remSavedOn: "Reminder zilnic activ la ora {t}",
      remSavedOff: "Reminder zilnic oprit",
      remPermDenied: "Permisiunea pentru notificări nu a fost acordată.",
      remNotifTitle: "⭐ E timpul pentru LernSchatz!",
      remNotifBody: "Hai să exersăm – te așteaptă exerciții frumoase azi!",
      cancelSubBtn: "Anulează / gestionează abonamentul",
      cancelSubActive: "Abonament activ: Clasa {k}",
      freeTitle: "🎁 Încearcă gratuit – 4 PDF-uri gratuite",
      freeSub: "Alege clasa (1–4) și deschide 4 fișe PDF gratuite: Deutsch, Mathe, HSU și Englisch.",
      freeOpenPdf: "Deschide PDF gratuit",
      freeGrade: "Clasa {k}"
    },
    tr: {
      termsTitle: "LernSchatz’a Hoş Geldiniz",
      termsIntro: "LernSchatz’ı kullanmak için lütfen Kullanım Koşulları (AGB) ve Gizlilik Politikasını okuyup kabul edin.",
      termsAgb: "Kullanım Koşulları (AGB)",
      termsPrivacy: "Gizlilik Politikası",
      termsAccept: "Kabul et",
      termsDecline: "Reddet",
      termsBlockedTitle: "Onay Gerekli",
      termsBlockedBody: "Koşulları kabul etmeden LernSchatz kullanılamaz.",
      termsShowAgain: "Koşulları tekrar göster",
      termsExitApp: "Uygulamayı kapat",
      termsExitHint: "Lütfen uygulamayı cihazınızdan kapatın.",
      remTitle: "Günlük Çalışma Hatırlatıcısı",
      remAsk: "Günlük çalışma hatırlatıcısı ister misiniz?",
      remSub: "Düzenli pratik için her gün hatırlatma alabilirsiniz. İstediğiniz zaman kapatabilirsiniz.",
      remTimeLabel: "Saat:",
      remYes: "Evet, hatırlat",
      remNo: "Hayır, teşekkürler",
      remCardTitle: "🔔 Günlük Hatırlatıcı",
      remToggleOn: "Hatırlatıcı açık",
      remToggleOff: "Hatırlatıcı kapalı",
      remSavedOn: "Her gün {t} için hatırlatıcı açık",
      remSavedOff: "Günlük hatırlatıcı kapatıldı",
      remPermDenied: "Bildirim izni verilmedi.",
      remNotifTitle: "⭐ LernSchatz Zamanı!",
      remNotifBody: "Bugün seni harika alıştırmalar bekliyor!",
      cancelSubBtn: "Aboneliği iptal et / yönet",
      cancelSubActive: "Aktif abonelik: {k}. Sınıf",
      freeTitle: "🎁 Ücretsiz dene – 4 ücretsiz PDF",
      freeSub: "Bir sınıf seçin (1–4) ve 4 ücretsiz PDF açın: Almanca, Matematik, HSU, İngilizce.",
      freeOpenPdf: "Ücretsiz PDF aç",
      freeGrade: "{k}. Sınıf"
    },
    pl: {
      termsTitle: "Witamy w LernSchatz",
      termsIntro: "Przeczytaj i zaakceptuj Regulamin (AGB) oraz Politykę prywatności, aby korzystać z LernSchatz.",
      termsAgb: "Regulamin (AGB)",
      termsPrivacy: "Polityka prywatności",
      termsAccept: "Akceptuję",
      termsDecline: "Odrzuć",
      termsBlockedTitle: "Wymagana zgoda",
      termsBlockedBody: "Z aplikacji LernSchatz można korzystać dopiero po zaakceptowaniu regulaminu.",
      termsShowAgain: "Pokaż warunki ponownie",
      termsExitApp: "Zamknij aplikację",
      termsExitHint: "Zamknij aplikację na swoim urządzeniu.",
      remTitle: "Codzienne przypomnienie",
      remAsk: "Czy chcesz otrzymywać codzienne przypomnienie o nauce?",
      remSub: "Możesz je zmienić lub wyłączyć w dowolnym momencie na stronie głównej.",
      remTimeLabel: "Godzina:",
      remYes: "Tak, przypominaj",
      remNo: "Nie, dziękuję",
      remCardTitle: "🔔 Codzienne przypomnienie",
      remToggleOn: "Przypomnienie włączone",
      remToggleOff: "Przypomnienie wyłączone",
      remSavedOn: "Przypomnienie codziennie o {t}",
      remSavedOff: "Przypomnienie wyłączone",
      remPermDenied: "Brak zgody na powiadomienia.",
      remNotifTitle: "⭐ Czas na LernSchatz!",
      remNotifBody: "Czekają na Ciebie ciekawe zadania!",
      cancelSubBtn: "Anuluj / zarządzaj subskrypcją",
      cancelSubActive: "Aktywna subskrypcja: Klasa {k}",
      freeTitle: "🎁 Wypróbuj za darmo – 4 darmowe PDF",
      freeSub: "Wybierz klasę (1–4) i otwórz 4 darmowe arkusze PDF: Niemiecki, Matematyka, HSU, Angielski.",
      freeOpenPdf: "Otwórz darmowy PDF",
      freeGrade: "Klasa {k}"
    },
    ru: {
      termsTitle: "Добро пожаловать в LernSchatz",
      termsIntro: "Пожалуйста, ознакомьтесь и примите Условия использования (AGB) и Политику конфиденциальности.",
      termsAgb: "Условия использования (AGB)",
      termsPrivacy: "Политика конфиденциальности",
      termsAccept: "Принять",
      termsDecline: "Отклонить",
      termsBlockedTitle: "Требуется согласие",
      termsBlockedBody: "Использование LernSchatz возможно только после принятия условий.",
      termsShowAgain: "Показать условия снова",
      termsExitApp: "Закрыть приложение",
      termsExitHint: "Пожалуйста, закройте приложение на устройстве.",
      remTitle: "Ежедневное напоминание",
      remAsk: "Хотите получать ежедневное напоминание об учёбе?",
      remSub: "Вы можете изменить время или отключить его на главном экране.",
      remTimeLabel: "Время:",
      remYes: "Да, напоминать",
      remNo: "Нет, спасибо",
      remCardTitle: "🔔 Ежедневное напоминание",
      remToggleOn: "Напоминание включено",
      remToggleOff: "Напоминание выключено",
      remSavedOn: "Напоминание каждый день в {t}",
      remSavedOff: "Напоминание отключено",
      remPermDenied: "Разрешение на уведомления не получено.",
      remNotifTitle: "⭐ Время для LernSchatz!",
      remNotifBody: "Загляни – сегодня тебя ждут интересные задания!",
      cancelSubBtn: "Отменить / управлять подпиской",
      cancelSubActive: "Активная подписка: {k} класс",
      freeTitle: "🎁 Попробовать бесплатно – 4 PDF",
      freeSub: "Выберите класс (1–4) и откройте 4 бесплатных PDF: Немецкий, Математика, HSU, Английский.",
      freeOpenPdf: "Открыть бесплатный PDF",
      freeGrade: "{k} класс"
    },
    ar: {
      termsTitle: "مرحباً بك في LernSchatz",
      termsIntro: "يرجى قراءة والموافقة على شروط الاستخدام (AGB) وسياسة الخصوصية لاستخدام LernSchatz.",
      termsAgb: "شروط الاستخدام (AGB)",
      termsPrivacy: "سياسة الخصوصية",
      termsAccept: "موافق",
      termsDecline: "رفض",
      termsBlockedTitle: "الموافقة مطلوبة",
      termsBlockedBody: "لا يمكن استخدام LernSchatz إلا بعد الموافقة على الشروط وسياسة الخصوصية.",
      termsShowAgain: "عرض الشروط مجدداً",
      termsExitApp: "إغلاق التطبيق",
      termsExitHint: "يرجى إغلاق التطبيق من جهازك.",
      remTitle: "تذكير يومي للتعلم",
      remAsk: "هل ترغب في تلقي تذكير يومي للتعلم؟",
      remSub: "يمكنك تغييره أو إيقافه في أي وقت من الصفحة الرئيسية.",
      remTimeLabel: "الوقت:",
      remYes: "نعم، ذكّرني",
      remNo: "لا، شكراً",
      remCardTitle: "🔔 التذكير اليومي",
      remToggleOn: "التذكير مفعّل",
      remToggleOff: "التذكير متوقف",
      remSavedOn: "التذكير اليومي مفعّل الساعة {t}",
      remSavedOff: "تم إيقاف التذكير اليومي",
      remPermDenied: "لم يتم منح إذن الإشعارات.",
      remNotifTitle: "⭐ حان وقت LernSchatz!",
      remNotifBody: "هيا نتمرن – تمارين ممتعة بانتظارك اليوم!",
      cancelSubBtn: "إلغاء / إدارة الاشتراك",
      cancelSubActive: "اشتراك نشط: الصف {k}",
      freeTitle: "🎁 جرّب مجاناً – 4 ملفات PDF مجانية",
      freeSub: "اختر الصف (1–4) وافتح 4 أوراق عمل PDF مجانية: الألمانية، الرياضيات، HSU، الإنجليزية.",
      freeOpenPdf: "فتح PDF مجاني",
      freeGrade: "الصف {k}"
    },
    it: {
      termsTitle: "Benvenuto in LernSchatz",
      termsIntro: "Leggi e accetta i Termini di servizio (AGB) e l’Informativa sulla privacy per usare LernSchatz.",
      termsAgb: "Termini di servizio (AGB)",
      termsPrivacy: "Informativa sulla privacy",
      termsAccept: "Accetta",
      termsDecline: "Rifiuta",
      termsBlockedTitle: "Consenso richiesto",
      termsBlockedBody: "LernSchatz può essere utilizzato solo dopo aver accettato i termini e la privacy.",
      termsShowAgain: "Mostra di nuovo i termini",
      termsExitApp: "Chiudi app",
      termsExitHint: "Chiudi l’app dal tuo dispositivo.",
      remTitle: "Promemoria giornaliero",
      remAsk: "Vuoi ricevere un promemoria giornaliero per studiare?",
      remSub: "Puoi modificarlo o disattivarlo in qualsiasi momento dalla Home.",
      remTimeLabel: "Orario:",
      remYes: "Sì, ricordamelo",
      remNo: "No, grazie",
      remCardTitle: "🔔 Promemoria giornaliero",
      remToggleOn: "Promemoria attivo",
      remToggleOff: "Promemoria spento",
      remSavedOn: "Promemoria attivo ogni giorno alle {t}",
      remSavedOff: "Promemoria giornaliero disattivato",
      remPermDenied: "Permesso notifiche non concesso.",
      remNotifTitle: "⭐ È ora di LernSchatz!",
      remNotifBody: "Vieni a esercitarti – oggi ti aspettano nuovi esercizi!",
      cancelSubBtn: "Disdici / gestisci abbonamento",
      cancelSubActive: "Abbonamento attivo: Classe {k}",
      freeTitle: "🎁 Prova gratis – 4 PDF gratuiti",
      freeSub: "Scegli una classe (1–4) e apri 4 schede PDF gratuite: Tedesco, Matematica, HSU, Inglese.",
      freeOpenPdf: "Apri PDF gratuito",
      freeGrade: "Classe {k}"
    },
    es: {
      termsTitle: "Bienvenido a LernSchatz",
      termsIntro: "Lee y acepta nuestros Términos de uso (AGB) y Política de privacidad para usar LernSchatz.",
      termsAgb: "Términos de uso (AGB)",
      termsPrivacy: "Política de privacidad",
      termsAccept: "Aceptar",
      termsDecline: "Rechazar",
      termsBlockedTitle: "Consentimiento necesario",
      termsBlockedBody: "Solo puedes usar LernSchatz después de aceptar los términos y la política de privacidad.",
      termsShowAgain: "Mostrar condiciones de nuevo",
      termsExitApp: "Cerrar aplicación",
      termsExitHint: "Por favor, cierra la aplicación desde tu dispositivo.",
      remTitle: "Recordatorio diario",
      remAsk: "¿Quieres recibir un recordatorio diario de estudio?",
      remSub: "Puedes cambiarlo o desactivarlo en cualquier momento en Inicio.",
      remTimeLabel: "Hora:",
      remYes: "Sí, recuérdamelo",
      remNo: "No, gracias",
      remCardTitle: "🔔 Recordatorio diario",
      remToggleOn: "Recordatorio activo",
      remToggleOff: "Recordatorio desactivado",
      remSavedOn: "Recordatorio diario a las {t}",
      remSavedOff: "Recordatorio diario desactivado",
      remPermDenied: "Permiso de notificaciones denegado.",
      remNotifTitle: "⭐ ¡Hora de LernSchatz!",
      remNotifBody: "¡Ven a practicar – hoy te esperan ejercicios divertidos!",
      cancelSubBtn: "Cancelar / gestionar suscripción",
      cancelSubActive: "Suscripción activa: Curso {k}",
      freeTitle: "🎁 Prueba gratis – 4 PDF gratuitos",
      freeSub: "Elige un curso (1–4) y abre 4 fichas PDF gratis: Alemán, Matemáticas, HSU, Inglés.",
      freeOpenPdf: "Abrir PDF gratis",
      freeGrade: "Curso {k}"
    },
    uk: {
      termsTitle: "Ласкаво просимо до LernSchatz",
      termsIntro: "Будь ласка, прочитайте та прийміть Умови використання (AGB) і Політику конфіденційності.",
      termsAgb: "Умови використання (AGB)",
      termsPrivacy: "Політика конфіденційності",
      termsAccept: "Прийняти",
      termsDecline: "Відхилити",
      termsBlockedTitle: "Потрібна згода",
      termsBlockedBody: "Користуватися LernSchatz можна лише після прийняття умов.",
      termsShowAgain: "Показати умови знову",
      termsExitApp: "Закрити додаток",
      termsExitHint: "Будь ласка, закрийте додаток на пристрої.",
      remTitle: "Щоденне нагадування",
      remAsk: "Бажаєте отримувати щоденне нагадування про навчання?",
      remSub: "Ви можете змінити час або вимкнути його на головному екрані.",
      remTimeLabel: "Час:",
      remYes: "Так, нагадувати",
      remNo: "Ні, дякую",
      remCardTitle: "🔔 Щоденне нагадування",
      remToggleOn: "Нагадування увімкнено",
      remToggleOff: "Нагадування вимкнено",
      remSavedOn: "Нагадування щодня о {t}",
      remSavedOff: "Нагадування вимкнено",
      remPermDenied: "Дозвіл на сповіщення не надано.",
      remNotifTitle: "⭐ Час для LernSchatz!",
      remNotifBody: "Зазирни – сьогодні на тебе чекають цікаві завдання!",
      cancelSubBtn: "Скасувати / керувати підпискою",
      cancelSubActive: "Активна підписка: {k} клас",
      freeTitle: "🎁 Спробувати безкоштовно – 4 PDF",
      freeSub: "Оберіть клас (1–4) і відкрийте 4 безкоштовні PDF: Німецька, Математика, HSU, Англійська.",
      freeOpenPdf: "Відкрити безкоштовний PDF",
      freeGrade: "{k} клас"
    },
    fa: {
      termsTitle: "به LernSchatz خوش آمدید",
      termsIntro: "لطفاً برای استفاده از LernSchatz شرایط استفاده (AGB) و سیاست حفظ حریم خصوصی را بپذیرید.",
      termsAgb: "شرایط استفاده (AGB)",
      termsPrivacy: "حریم خصوصی",
      termsAccept: "قبول",
      termsDecline: "رد",
      termsBlockedTitle: "نیاز به تأیید",
      termsBlockedBody: "استفاده از LernSchatz تنها پس از پذیرش شرایط امکان‌پذیر است.",
      termsShowAgain: "نمایش دوباره شرایط",
      termsExitApp: "بستن برنامه",
      termsExitHint: "لطفاً برنامه را از دستگاه خود ببندید.",
      remTitle: "یادآور روزانه",
      remAsk: "آیا یادآور روزانه مطالعه می‌خواهید؟",
      remSub: "هر زمان می‌توانید آن را در صفحه خانه تغییر دهید یا خاموش کنید.",
      remTimeLabel: "ساعت:",
      remYes: "بله، یادآوری کن",
      remNo: "خیر، ممنون",
      remCardTitle: "🔔 یادآور روزانه",
      remToggleOn: "یادآور روشن",
      remToggleOff: "یادآور خاموش",
      remSavedOn: "یادآور روزانه ساعت {t} فعال است",
      remSavedOff: "یادآور روزانه خاموش شد",
      remPermDenied: "مجوز اعلان داده نشد.",
      remNotifTitle: "⭐ وقت LernSchatz است!",
      remNotifBody: "بیا تمرین کنیم – تمرین‌های جذاب منتظر تو هستند!",
      cancelSubBtn: "لغو / مدیریت اشتراک",
      cancelSubActive: "اشتراک فعال: کلاس {k}",
      freeTitle: "🎁 آزمایش رایگان – ۴ فایل PDF رایگان",
      freeSub: "کلاس (۱ تا ۴) را انتخاب کنید و ۴ کاربرگ PDF رایگان باز کنید: آلمانی، ریاضی، HSU، انگلیسی.",
      freeOpenPdf: "باز کردن PDF رایگان",
      freeGrade: "کلاس {k}"
    },
    sr: {
      termsTitle: "Dobrodošli u LernSchatz",
      termsIntro: "Molimo pročitajte i prihvatite Uslove korišćenja (AGB) i Politiku privatnosti za korišćenje LernSchatz-a.",
      termsAgb: "Uslovi korišćenja (AGB)",
      termsPrivacy: "Politika privatnosti",
      termsAccept: "Prihvati",
      termsDecline: "Odbij",
      termsBlockedTitle: "Potrebna saglasnost",
      termsBlockedBody: "LernSchatz se može koristiti tek nakon prihvatanja uslova korišćenja i politike privatnosti.",
      termsShowAgain: "Prikaži uslove ponovo",
      termsExitApp: "Zatvori aplikaciju",
      termsExitHint: "Molimo zatvorite aplikaciju na svom uređaju.",
      remTitle: "Dnevni podsetnik",
      remAsk: "Da li želite dnevni podsetnik za učenje?",
      remSub: "Možete ga promeniti ili isključiti u bilo kom trenutku na početnoj strani.",
      remTimeLabel: "Vreme:",
      remYes: "Da, podseti me",
      remNo: "Ne, hvala",
      remCardTitle: "🔔 Dnevni podsetnik",
      remToggleOn: "Podsetnik uključen",
      remToggleOff: "Podsetnik isključen",
      remSavedOn: "Dnevni podsetnik aktivan u {t}",
      remSavedOff: "Dnevni podsetnik isključen",
      remPermDenied: "Dozvola za obaveštenja nije odobrena.",
      remNotifTitle: "⭐ Vreme je za LernSchatz!",
      remNotifBody: "Svratite – danas te čekaju zanimljivi zadaci!",
      cancelSubBtn: "Otkaži / upravljaj pretplatom",
      cancelSubActive: "Aktivna pretplata: {k}. razred",
      freeTitle: "🎁 Isprobaj besplatno – 4 besplatna PDF-a",
      freeSub: "Izaberite razred (1–4) i otvorite 4 besplatna PDF lista: Nemački, Matematika, HSU, Engleski.",
      freeOpenPdf: "Otvori besplatan PDF",
      freeGrade: "{k}. razred"
    }
  };

  function curLang() {
    try {
      const l = localStorage.getItem("ls_lang") || navigator.language.slice(0, 2);
      return V7_I18N[l] ? l : "de";
    } catch (_) {
      return "de";
    }
  }

  function t(key) {
    const l = curLang();
    return (V7_I18N[l] && V7_I18N[l][key]) || V7_I18N.de[key] || key;
  }

  function isRtl() {
    const l = curLang();
    return l === "ar" || l === "fa";
  }

  function showToast(msg) {
    const e = document.getElementById("tst");
    if (!e) return;
    e.textContent = msg;
    e.classList.add("show");
    clearTimeout(window.__tt);
    window.__tt = setTimeout(() => e.classList.remove("show"), 2600);
  }

  function openExt(url) {
    if (window.LernSchatzBilling && typeof window.LernSchatzBilling.openExternalUrl === "function") {
      window.LernSchatzBilling.openExternalUrl(url);
    } else {
      window.open(url, "_blank", "noopener");
    }
  }

  // Expose V7 keys helper
  window.LSV7t = t;

  // Inject V7 styles
  function injectStyles() {
    if (document.getElementById("v7-styles")) return;
    const s = document.createElement("style");
    s.id = "v7-styles";
    s.textContent = [
      ".v7-overlay{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px)}",
      ".v7-dialog{background:#fff;border-radius:20px;width:100%;max-width:460px;padding:22px 20px;box-shadow:0 20px 50px rgba(15,23,42,.35);max-height:92vh;overflow-y:auto}",
      ".v7-dialog h2{margin:0 0 10px;font-size:1.25rem;color:#0f172a}",
      ".v7-dialog p{margin:0 0 14px;font-size:.94rem;line-height:1.5;color:#334155}",
      ".v7-links{display:flex;flex-direction:column;gap:8px;margin:12px 0 18px;padding:12px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:12px}",
      ".v7-links a{color:#0f766e;font-weight:700;text-decoration:underline;font-size:.92rem}",
      ".v7-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}",
      ".v7-actions .btn{flex:1 1 130px;justify-content:center;padding:12px 14px;font-size:.95rem;border-radius:12px}",
      ".v7-btn-danger{background:#fff;color:#b91c1c;border:1.5px solid #dc2626}",
      ".v7-time-row{display:flex;align-items:center;gap:10px;margin:10px 0 14px;padding:10px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}",
      ".v7-time-row input[type=time]{font-size:1.05rem;font-weight:700;padding:6px 10px;border:1.5px solid #0f766e;border-radius:9px;color:#0f172a;background:#fff}",
      ".v7-rem-card{display:flex;flex-direction:column;gap:10px}",
      ".v7-rem-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}",
      ".v7-switch{position:relative;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;font-size:.9rem;color:#0f172a}",
      ".v7-switch input{width:20px;height:20px;accent-color:#0f766e;cursor:pointer}",
      ".v7-cancel-wrap{margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}",
      ".v7-cancel-btn{background:#fff;color:#b91c1c;border:1.5px solid #dc2626;border-radius:10px;padding:9px 14px;font-weight:800;font-size:.86rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px}",
      ".v7-cancel-btn:active{background:#fef2f2}",
      ".v7-free-grades{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 12px}",
      ".v7-free-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}",
      ".v7-free-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}",
      ".v7-free-card strong{font-size:.95rem;color:#0f172a}",
      ".v7-free-card .v7-topic{font-size:.82rem;color:#475569;line-height:1.35}"
    ].join("\n");
    document.head.appendChild(s);
  }

  // =========================================================================
  // 1. TERMS CONSENT ON FIRST LAUNCH
  // =========================================================================
  function isConsentAccepted() {
    try {
      // New first-launch Terms gate (terms-gate.js)
      const g = JSON.parse(localStorage.getItem("ls_terms_accepted_v1") || "null");
      if (g && g.accepted === true && g.version === "1.0") return true;
    } catch (_) {}
    try {
      const raw = localStorage.getItem(TERMS_KEY);
      if (!raw) return false;
      const obj = JSON.parse(raw);
      return !!(obj && obj.accepted === true && obj.version === TERMS_VERSION);
    } catch (_) {
      return false;
    }
  }

  function saveConsent() {
    try {
      localStorage.setItem(TERMS_KEY, JSON.stringify({
        accepted: true,
        version: TERMS_VERSION,
        ts: Date.now()
      }));
    } catch (_) {}
  }

  function removeOverlay(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  function showConsentModal(mode) {
    // Replaced by the first-launch Terms gate (terms-gate.js, key ls_terms_accepted_v1).
    if (window.__lsTermsGateInstalled) { removeOverlay("v7ConsentModal"); return; }
    removeOverlay("v7ConsentModal");
    const ov = document.createElement("div");
    ov.id = "v7ConsentModal";
    ov.className = "v7-overlay";
    ov.setAttribute("dir", isRtl() ? "rtl" : "ltr");

    if (mode === "blocked") {
      ov.innerHTML =
        '<div class="v7-dialog">' +
          '<h2>⚠️ ' + t("termsBlockedTitle") + '</h2>' +
          '<p>' + t("termsBlockedBody") + '</p>' +
          '<div class="v7-actions">' +
            '<button type="button" class="btn btn-p" id="v7TermsAgain">' + t("termsShowAgain") + '</button>' +
            '<button type="button" class="btn v7-btn-danger" id="v7TermsExit">' + t("termsExitApp") + '</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(ov);
      document.getElementById("v7TermsAgain").onclick = () => showConsentModal("ask");
      document.getElementById("v7TermsExit").onclick = () => {
        try {
          const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
          if (capApp && typeof capApp.exitApp === "function") {
            capApp.exitApp();
            return;
          }
        } catch (_) {}
        showToast(t("termsExitHint"));
      };
      return;
    }

    ov.innerHTML =
      '<div class="v7-dialog">' +
        '<h2>⭐ ' + t("termsTitle") + '</h2>' +
        '<p>' + t("termsIntro") + '</p>' +
        '<div class="v7-links">' +
          '<a href="' + AGB_URL + '" data-ext="1">📄 ' + t("termsAgb") + '</a>' +
          '<a href="' + PRIVACY_URL + '" data-ext="1">🔒 ' + t("termsPrivacy") + '</a>' +
        '</div>' +
        '<div class="v7-actions">' +
          '<button type="button" class="btn btn-p" id="v7TermsAccept">✅ ' + t("termsAccept") + '</button>' +
          '<button type="button" class="btn v7-btn-danger" id="v7TermsDecline">' + t("termsDecline") + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);

    document.getElementById("v7TermsAccept").onclick = () => {
      saveConsent();
      removeOverlay("v7ConsentModal");
      maybeShowReminderPrompt();
    };
    document.getElementById("v7TermsDecline").onclick = () => {
      showConsentModal("blocked");
    };
  }

  // Block Android Back button while consent modal is open
  const origBack = window.LernSchatzBack;
  window.LernSchatzBack = function () {
    if (!isConsentAccepted() || document.getElementById("v7ConsentModal")) {
      return true;
    }
    if (document.getElementById("v7ReminderModal")) {
      return true;
    }
    return typeof origBack === "function" ? origBack() : false;
  };

  // =========================================================================
  // 2. DAILY REMINDER (Capacitor LocalNotifications + Start Page Card)
  // =========================================================================
  function getReminderState() {
    try {
      const raw = localStorage.getItem(REMINDER_KEY);
      if (raw) {
        const o = JSON.parse(raw);
        return {
          asked: !!o.asked,
          enabled: !!o.enabled,
          time: (typeof o.time === "string" && /^d{2}:d{2}$/.test(o.time)) ? o.time : "16:00"
        };
      }
    } catch (_) {}
    return { asked: false, enabled: false, time: "16:00" };
  }

  function saveReminderState(st) {
    try {
      localStorage.setItem(REMINDER_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  async function applyReminderSchedule(enabled, timeStr) {
    const plugin = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
    if (!plugin) return { ok: true, native: false };
    try {
      await plugin.cancel({ notifications: [{ id: REMINDER_NOTIF_ID }] }).catch(() => {});
      if (!enabled) return { ok: true, native: true };

      if (typeof plugin.checkPermissions === "function") {
        let perm = await plugin.checkPermissions();
        if (perm && perm.display !== "granted" && typeof plugin.requestPermissions === "function") {
          perm = await plugin.requestPermissions();
        }
        if (perm && perm.display !== "granted") {
          return { ok: false, denied: true };
        }
      }

      if (typeof plugin.createChannel === "function") {
        await plugin.createChannel({
          id: REMINDER_CHANNEL_ID,
          name: "LernSchatz Erinnerung",
          description: "Tägliche Lern-Erinnerung",
          importance: 3
        }).catch(() => {});
      }

      const parts = (timeStr || "16:00").split(":");
      const hour = Math.max(0, Math.min(23, Number(parts[0]) || 16));
      const minute = Math.max(0, Math.min(59, Number(parts[1]) || 0));

      await plugin.schedule({
        notifications: [{
          id: REMINDER_NOTIF_ID,
          title: t("remNotifTitle"),
          body: t("remNotifBody"),
          channelId: REMINDER_CHANNEL_ID,
          schedule: {
            on: { hour: hour, minute: minute },
            repeats: true,
            allowWhileIdle: false
          }
        }]
      });
      return { ok: true, native: true };
    } catch (e) {
      return { ok: false, error: String(e) };
    }
  }

  function maybeShowReminderPrompt() {
    if (!isConsentAccepted()) return;
    // Wait until the nickname/avatar onboarding is done, so the reminder never covers it
    try { if (!localStorage.getItem("ls_profile_setup_v1")) return; } catch (_) { return; }
    const st = getReminderState();
    if (st.asked) return;
    removeOverlay("v7ReminderModal");
    const ov = document.createElement("div");
    ov.id = "v7ReminderModal";
    ov.className = "v7-overlay";
    ov.setAttribute("dir", isRtl() ? "rtl" : "ltr");
    ov.innerHTML =
      '<div class="v7-dialog">' +
        '<h2>🔔 ' + t("remTitle") + '</h2>' +
        '<p><strong>' + t("remAsk") + '</strong></p>' +
        '<p style="font-size:.86rem;color:#475569">' + t("remSub") + '</p>' +
        '<div class="v7-time-row">' +
          '<label for="v7RemPromptTime" style="font-weight:700">' + t("remTimeLabel") + '</label>' +
          '<input type="time" id="v7RemPromptTime" value="' + st.time + '">' +
        '</div>' +
        '<div class="v7-actions">' +
          '<button type="button" class="btn btn-p" id="v7RemYes">🔔 ' + t("remYes") + '</button>' +
          '<button type="button" class="btn btn-s" id="v7RemNo">' + t("remNo") + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);

    document.getElementById("v7RemYes").onclick = async () => {
      const timeVal = (document.getElementById("v7RemPromptTime") || {}).value || "16:00";
      const res = await applyReminderSchedule(true, timeVal);
      if (res.denied) {
        saveReminderState({ asked: true, enabled: false, time: timeVal });
        showToast(t("remPermDenied"));
      } else {
        saveReminderState({ asked: true, enabled: true, time: timeVal });
        showToast(t("remSavedOn").replace("{t}", timeVal));
      }
      removeOverlay("v7ReminderModal");
      renderReminderCard();
    };
    document.getElementById("v7RemNo").onclick = async () => {
      const timeVal = (document.getElementById("v7RemPromptTime") || {}).value || "16:00";
      await applyReminderSchedule(false, timeVal);
      saveReminderState({ asked: true, enabled: false, time: timeVal });
      removeOverlay("v7ReminderModal");
      renderReminderCard();
    };
  }

  function renderReminderCard() {
    const scroll = document.getElementById("lsHomeScroll");
    if (!scroll) return;
    let card = document.getElementById("v7ReminderCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "v7ReminderCard";
      card.className = "panel v7-rem-card";
      const parents = document.getElementById("parents");
      if (parents && parents.parentNode === scroll) {
        scroll.insertBefore(card, parents);
      } else {
        scroll.appendChild(card);
      }
    }
    const st = getReminderState();
    card.innerHTML =
      '<div class="v7-rem-top">' +
        '<strong style="font-size:.98rem">' + t("remCardTitle") + '</strong>' +
        '<label class="v7-switch">' +
          '<input type="checkbox" id="v7RemToggle" ' + (st.enabled ? 'checked' : '') + '>' +
          '<span>' + (st.enabled ? t("remToggleOn") : t("remToggleOff")) + '</span>' +
        '</label>' +
      '</div>' +
      '<div class="v7-time-row" style="margin:0">' +
        '<label for="v7RemTime" style="font-weight:700;font-size:.88rem">' + t("remTimeLabel") + '</label>' +
        '<input type="time" id="v7RemTime" value="' + st.time + '">' +
        '<span style="font-size:.82rem;color:#475569;margin-left:auto">' +
          (st.enabled ? t("remSavedOn").replace("{t}", st.time) : t("remSavedOff")) +
        '</span>' +
      '</div>';

    const tog = document.getElementById("v7RemToggle");
    const tm = document.getElementById("v7RemTime");
    const handleChange = async () => {
      const enabled = !!(tog && tog.checked);
      const timeVal = (tm && tm.value) || "16:00";
      const res = await applyReminderSchedule(enabled, timeVal);
      if (enabled && res.denied) {
        saveReminderState({ asked: true, enabled: false, time: timeVal });
        showToast(t("remPermDenied"));
      } else {
        saveReminderState({ asked: true, enabled: enabled, time: timeVal });
        showToast(enabled ? t("remSavedOn").replace("{t}", timeVal) : t("remSavedOff"));
      }
      renderReminderCard();
    };
    if (tog) tog.onchange = handleChange;
    if (tm) tm.onchange = handleChange;
  }

  // =========================================================================
  // 3. CANCEL SUBSCRIPTION BUTTON ("Abo kündigen / verwalten")
  // =========================================================================
  function getActiveSubGrades() {
    try {
      const st = window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.getState === "function"
        ? window.LernSchatzBillingUI.getState()
        : null;
      return (st && Array.isArray(st.activeSubs)) ? st.activeSubs.map(Number).filter(g => g >= 1 && g <= 4) : [];
    } catch (_) {
      return [];
    }
  }

  function getManageSubUrl(grade) {
    const g = grade || getActiveSubGrades()[0];
    if (g) {
      return SUBS_BASE_URL + "?sku=sub_klasse_" + g + "&package=" + PKG;
    }
    return SUBS_BASE_URL + "?package=" + PKG;
  }

  function renderCancelSubUI() {
    const subsEl = document.getElementById("subs");
    if (!subsEl) return;
    const panel = subsEl.closest(".panel");
    if (!panel) return;

    const active = getActiveSubGrades();
    const url = getManageSubUrl();

    const lnk = document.getElementById("lnkManageSub");
    if (lnk) lnk.setAttribute("href", url);

    let wrap = document.getElementById("v7CancelSubWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "v7CancelSubWrap";
      wrap.className = "v7-cancel-wrap";
      panel.appendChild(wrap);
    }

    const badgeHtml = active.length
      ? '<span class="pill" style="background:#dcfce7;color:#166534">✅ ' +
          active.map(g => t("cancelSubActive").replace("{k}", g)).join(", ") +
        '</span>'
      : '';

    wrap.innerHTML =
      badgeHtml +
      '<button type="button" class="v7-cancel-btn" id="btnCancelSub">⚙️ ' + t("cancelSubBtn") + '</button>';

    const btn = document.getElementById("btnCancelSub");
    if (btn) {
      btn.onclick = () => openExt(getManageSubUrl());
    }
  }

  // =========================================================================
  // 4 & 5. TRY FOR FREE: GRADE SELECTOR 1-4 + 4 FREE PDFs (NO CHECK-TESTS)
  // =========================================================================
  const FREE_SUBJS = ["Deutsch", "Mathe", "HSU", "Englisch"];
  const SUBJ_ICO = { Deutsch: "📘", Mathe: "🔢", HSU: "🌿", Englisch: "🇬🇧" };
  let selectedFreeGrade = 1;

  function buildFreeAllowlist() {
    const sheets = window.LS_SHEETS || [];
    const byGrade = { 1: [], 2: [], 3: [], 4: [] };
    const idSet = new Set();
    [1, 2, 3, 4].forEach(g => {
      FREE_SUBJS.forEach(s => {
        const w = sheets.find(x => x.s === s && x.g === g);
        if (w) {
          byGrade[g].push(w);
          idSet.add(w.id);
        }
      });
    });
    return { byGrade, idSet };
  }

  function renderFreePdfs() {
    const list = document.getElementById("freeList");
    const box = document.getElementById("freeBox");
    if (!list) return;
    if (box) { box.style.display = "none"; box.innerHTML = ""; }

    const { byGrade, idSet } = buildFreeAllowlist();
    const ext = (window.LSExt && window.LSExt()) || null;
    const smap = ext && ext.subjects
      ? { Mathe: ext.subjects[0], Deutsch: ext.subjects[1], Englisch: ext.subjects[2], HSU: ext.subjects[3] }
      : { Mathe: "Mathe", Deutsch: "Deutsch", Englisch: "Englisch", HSU: "HSU" };

    const items = byGrade[selectedFreeGrade] || [];
    list.style.display = "block";
    list.innerHTML =
      '<div class="panel">' +
        '<h3 style="margin:0 0 6px">' + t("freeTitle") + '</h3>' +
        '<p style="margin:0 0 10px;font-size:.88rem;color:#475569">' + t("freeSub") + '</p>' +
        '<div class="v7-free-grades">' +
          [1, 2, 3, 4].map(g =>
            '<button type="button" class="chip ' + (selectedFreeGrade === g ? 'active' : '') + '" data-free-grade="' + g + '">' +
              t("freeGrade").replace("{k}", g) +
            '</button>'
          ).join("") +
        '</div>' +
        '<div class="v7-free-grid">' +
          items.map(w =>
            '<div class="v7-free-card">' +
              '<span class="pill">' + (SUBJ_ICO[w.s] || "📄") + ' ' + (smap[w.s] || w.s) + ' • ' + (curLang() !== "de" && ext && ext.grade ? ext.grade.replace("{k}", w.g) : "Kl. " + w.g) + '</span>' +
              '<strong>' + (smap[w.s] || w.s) + '</strong>' +
              '<div class="v7-topic">' + w.topic.replace(/</g, "&lt;") + '</div>' +
              '<button type="button" class="btn btn-p" data-free-pdf="' + w.id + '">📄 ' + t("freeOpenPdf") + '</button>' +
            '</div>'
          ).join("") +
        '</div>' +
      '</div>';

    list.querySelectorAll("[data-free-grade]").forEach(btn => {
      btn.onclick = () => {
        selectedFreeGrade = Number(btn.dataset.freeGrade);
        renderFreePdfs();
      };
    });

    list.querySelectorAll("[data-free-pdf]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.freePdf;
        if (!idSet.has(id)) return;
        if (typeof window.LS_DL_PDF === "function") {
          window.LS_DL_PDF(id);
        }
      };
    });
  }

  function wireTryForFree() {
    const btn = document.getElementById("btnFree");
    const list = document.getElementById("freeList");
    if (list) list.onclick = null;
    if (btn) {
      btn.onclick = () => {
        renderFreePdfs();
        if (list) list.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
    }
  }

  // =========================================================================
  // INIT
  // =========================================================================
  function init() {
    injectStyles();
    wireTryForFree();
    renderReminderCard();
    renderCancelSubUI();

    if (!isConsentAccepted()) {
      showConsentModal("ask");
    } else {
      maybeShowReminderPrompt();
    }

    window.addEventListener("lernschatz:profilechange", () => { maybeShowReminderPrompt(); });
    window.addEventListener("lernschatz:langchange", () => {
      renderReminderCard();
      renderCancelSubUI();
      const fl = document.getElementById("freeList");
      if (fl && fl.style.display !== "none") renderFreePdfs();
      if (document.getElementById("v7ConsentModal")) showConsentModal("ask");
    });

    // Re-sync cancel button when Play entitlements update
    if (window.LernSchatzBillingUI && typeof window.LernSchatzBillingUI.setEntitlementsFromPlay === "function") {
      const origSet = window.LernSchatzBillingUI.setEntitlementsFromPlay;
      window.LernSchatzBillingUI.setEntitlementsFromPlay = function (a, b) {
        const r = origSet.call(this, a, b);
        renderCancelSubUI();
        return r;
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
