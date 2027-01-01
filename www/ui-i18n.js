(function () {
  "use strict";
  // Additional interface translations. Worksheet exercises themselves remain in their original language.
  const T = {
  "de": {
    "preview": "Vorschau",
    "solve": "Lösen",
    "pdf": "PDF",
    "save": "Speichern",
    "check": "Prüfen",
    "reset": "Zurücksetzen",
    "name": "Name",
    "date": "Datum",
    "saved": "Gespeichert! ({n} / {total} ausgefüllt)",
    "result": "Ergebnis: {n} von {total} richtig ({pct} %)",
    "correct": "{n}/{total} richtig",
    "cleared": "Eingaben zurückgesetzt",
    "close": "Schließen",
    "menu": "Menü",
    "task": "Aufgabe",
    "own": "Eigene Antwort",
    "on": "EIN",
    "off": "AUS",
    "free": "Gratis"
  },
  "en": {
    "preview": "Preview",
    "solve": "Solve",
    "pdf": "PDF",
    "save": "Save",
    "check": "Check",
    "reset": "Reset",
    "name": "Name",
    "date": "Date",
    "saved": "Saved! ({n} / {total} filled in)",
    "result": "Result: {n} of {total} correct ({pct} %)",
    "correct": "{n}/{total} correct",
    "cleared": "Answers cleared",
    "close": "Close",
    "menu": "Menu",
    "task": "Task",
    "own": "Your own answer",
    "on": "ON",
    "off": "OFF",
    "free": "Free"
  },
  "fr": {
    "preview": "Aperçu",
    "solve": "Résoudre",
    "pdf": "PDF",
    "save": "Enregistrer",
    "check": "Vérifier",
    "reset": "Réinitialiser",
    "name": "Nom",
    "date": "Date",
    "saved": "Enregistré ! ({n} / {total} réponses saisies)",
    "result": "Résultat : {n} sur {total} correctes ({pct} %)",
    "correct": "{n}/{total} correctes",
    "cleared": "Réponses effacées",
    "close": "Fermer",
    "menu": "Menu",
    "task": "Exercice",
    "own": "Réponse personnelle",
    "on": "ACTIVÉS",
    "off": "DÉSACTIVÉS",
    "free": "Gratuit"
  },
  "ro": {
    "preview": "Previzualizare",
    "solve": "Rezolvă",
    "pdf": "PDF",
    "save": "Salvează",
    "check": "Verifică",
    "reset": "Resetează",
    "name": "Nume",
    "date": "Data",
    "saved": "Salvat! ({n} / {total} completate)",
    "result": "Rezultat: {n} din {total} corecte ({pct} %)",
    "correct": "{n}/{total} corecte",
    "cleared": "Răspunsurile au fost șterse",
    "close": "Închide",
    "menu": "Meniu",
    "task": "Exercițiu",
    "own": "Răspuns personal",
    "on": "ACTIVAȚI",
    "off": "DEZACTIVAȚI",
    "free": "Gratis"
  },
  "tr": {
    "preview": "Önizleme",
    "solve": "Çöz",
    "pdf": "PDF",
    "save": "Kaydet",
    "check": "Kontrol et",
    "reset": "Sıfırla",
    "name": "Ad",
    "date": "Tarih",
    "saved": "Kaydedildi! ({n} / {total} dolduruldu)",
    "result": "Sonuç: {total} sorudan {n} doğru (%{pct})",
    "correct": "{n}/{total} doğru",
    "cleared": "Cevaplar sıfırlandı",
    "close": "Kapat",
    "menu": "Menü",
    "task": "Görev",
    "own": "Kendi cevabın",
    "on": "AÇIK",
    "off": "KAPALI",
    "free": "Ücretsiz"
  },
  "pl": {
    "preview": "Podgląd",
    "solve": "Rozwiąż",
    "pdf": "PDF",
    "save": "Zapisz",
    "check": "Sprawdź",
    "reset": "Wyczyść",
    "name": "Imię",
    "date": "Data",
    "saved": "Zapisano! (wypełniono {n} / {total})",
    "result": "Wynik: {n} z {total} poprawnych ({pct} %)",
    "correct": "{n}/{total} poprawnych",
    "cleared": "Odpowiedzi wyczyszczone",
    "close": "Zamknij",
    "menu": "Menu",
    "task": "Zadanie",
    "own": "Twoja odpowiedź",
    "on": "WŁ.",
    "off": "WYŁ.",
    "free": "Gratis"
  },
  "ru": {
    "preview": "Просмотр",
    "solve": "Решить",
    "pdf": "PDF",
    "save": "Сохранить",
    "check": "Проверить",
    "reset": "Сбросить",
    "name": "Имя",
    "date": "Дата",
    "saved": "Сохранено! (заполнено {n} / {total})",
    "result": "Результат: {n} из {total} верно ({pct} %)",
    "correct": "{n}/{total} верно",
    "cleared": "Ответы сброшены",
    "close": "Закрыть",
    "menu": "Меню",
    "task": "Задание",
    "own": "Свой ответ",
    "on": "ВКЛ.",
    "off": "ВЫКЛ.",
    "free": "Бесплатно"
  },
  "ar": {
    "preview": "معاينة",
    "solve": "حل",
    "pdf": "PDF",
    "save": "حفظ",
    "check": "تحقق",
    "reset": "إعادة ضبط",
    "name": "الاسم",
    "date": "التاريخ",
    "saved": "تم الحفظ! ({n} / {total} إجابة)",
    "result": "النتيجة: {n} من {total} صحيحة ({pct} %)",
    "correct": "{n}/{total} صحيحة",
    "cleared": "تمت إعادة ضبط الإجابات",
    "close": "إغلاق",
    "menu": "القائمة",
    "task": "التمرين",
    "own": "إجابتك الخاصة",
    "on": "مفعّلة",
    "off": "متوقفة",
    "free": "مجاني"
  },
  "it": {
    "preview": "Anteprima",
    "solve": "Risolvi",
    "pdf": "PDF",
    "save": "Salva",
    "check": "Verifica",
    "reset": "Azzera",
    "name": "Nome",
    "date": "Data",
    "saved": "Salvato! ({n} / {total} compilate)",
    "result": "Risultato: {n} su {total} corrette ({pct} %)",
    "correct": "{n}/{total} corrette",
    "cleared": "Risposte azzerate",
    "close": "Chiudi",
    "menu": "Menu",
    "task": "Esercizio",
    "own": "Risposta personale",
    "on": "ATTIVI",
    "off": "DISATTIVI",
    "free": "Gratis"
  },
  "es": {
    "preview": "Vista previa",
    "solve": "Resolver",
    "pdf": "PDF",
    "save": "Guardar",
    "check": "Comprobar",
    "reset": "Reiniciar",
    "name": "Nombre",
    "date": "Fecha",
    "saved": "¡Guardado! ({n} / {total} completadas)",
    "result": "Resultado: {n} de {total} correctas ({pct} %)",
    "correct": "{n}/{total} correctas",
    "cleared": "Respuestas reiniciadas",
    "close": "Cerrar",
    "menu": "Menú",
    "task": "Ejercicio",
    "own": "Tu propia respuesta",
    "on": "ACTIVADOS",
    "off": "DESACTIVADOS",
    "free": "Gratis"
  },
  "uk": {
    "preview": "Перегляд",
    "solve": "Розв’язати",
    "pdf": "PDF",
    "save": "Зберегти",
    "check": "Перевірити",
    "reset": "Скинути",
    "name": "Ім’я",
    "date": "Дата",
    "saved": "Збережено! (заповнено {n} / {total})",
    "result": "Результат: {n} з {total} правильно ({pct} %)",
    "correct": "{n}/{total} правильно",
    "cleared": "Відповіді скинуто",
    "close": "Закрити",
    "menu": "Меню",
    "task": "Завдання",
    "own": "Власна відповідь",
    "on": "УВІМК.",
    "off": "ВИМК.",
    "free": "Безкоштовно"
  },
  "fa": {
    "preview": "پیش‌نمایش",
    "solve": "حل کردن",
    "pdf": "PDF",
    "save": "ذخیره",
    "check": "بررسی",
    "reset": "پاک کردن",
    "name": "نام",
    "date": "تاریخ",
    "saved": "ذخیره شد! ({n} از {total} تکمیل شده)",
    "result": "نتیجه: {n} از {total} درست ({pct}٪)",
    "correct": "{n}/{total} درست",
    "cleared": "پاسخ‌ها پاک شدند",
    "close": "بستن",
    "menu": "منو",
    "task": "تمرین",
    "own": "پاسخ خودت",
    "on": "روشن",
    "off": "خاموش",
    "free": "رایگان"
  },
  "sr": {
    "preview": "Pregled",
    "solve": "Reši",
    "pdf": "PDF",
    "save": "Sačuvaj",
    "check": "Proveri",
    "reset": "Resetuj",
    "name": "Ime",
    "date": "Datum",
    "saved": "Sačuvano! (popunjeno {n} / {total})",
    "result": "Rezultat: {n} od {total} tačno ({pct} %)",
    "correct": "{n}/{total} tačno",
    "cleared": "Odgovori su obrisani",
    "close": "Zatvori",
    "menu": "Meni",
    "task": "Zadatak",
    "own": "Sopstveni odgovor",
    "on": "UKLJ.",
    "off": "ISKLJ.",
    "free": "Besplatno"
  }
};
  function lang() {
    const select = document.getElementById("lang");
    if (select && T[select.value]) return select.value;
    let l = "de";
    try { l = localStorage.getItem("ls_lang") || (navigator.language || "de").slice(0, 2); } catch (_) {}
    return T[l] ? l : "de";
  }
  function t(key, vars) {
    let s = (T[lang()] || T.de)[key] ?? T.de[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? String(vars[k]) : m; });
    return s;
  }
  function localizeAux() {
    document.querySelectorAll("#profModalX,#mdlX,#freeModalX,#remModalX,#parentsModalX,#subModalX,#pgX,#eltX,#onbLX").forEach(function (el) {
      const label = t("close");
      if (el.getAttribute("aria-label") !== label) el.setAttribute("aria-label", label);
    });
    document.querySelectorAll(".ls-tiles").forEach(function (el) {
      const label = t("menu");
      if (el.getAttribute("aria-label") !== label) el.setAttribute("aria-label", label);
    });
    document.querySelectorAll("#gSheets [data-pdf]").forEach(function (el) {
      const card = el.closest(".card");
      const topic = card && card.querySelector(".ws-top strong");
      const label = t("pdf") + (topic ? ": " + topic.textContent : "");
      if (el.getAttribute("aria-label") !== label) el.setAttribute("aria-label", label);
    });
  }
  window.LSUI = { t: t, lang: lang, localizeAux: localizeAux };

  function init() {
    localizeAux();
    let pending = false;
    new MutationObserver(function (records) {
      if (pending) return;
      if (!records.some(function (r) { return r.addedNodes.length || r.type === "attributes"; })) return;
      pending = true;
      setTimeout(function () { pending = false; localizeAux(); }, 50);
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.addEventListener("lernschatz:langchange", function () {
    localizeAux();
    const profile = document.getElementById("profileModal");
    if (profile && profile.classList.contains("open") && window.LSProfile && window.LSProfile.openProfile) {
      window.LSProfile.openProfile();
      localizeAux();
    }
  });
})();
