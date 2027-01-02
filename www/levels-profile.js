(function () {
  "use strict";
  // LernSchatz v10 Extension:
  // A. Google profile photo / initial / default 3D avatar at top-right + Level badge + 3D Profile modal
  // B. Local XP & User Level system (localStorage ls_xp_v1)
  // C. Enhanced Spiele menu: more curriculum-appropriate games + 10 progressive levels per game + 3D padlocks + Level-Up celebration
  // D. Gentle UI tap sounds + Level-Up fanfare (respects ls_game_sound mute)
  // Billing, Google Sign-In logic, hasGradeAccess, worksheets/tests & game-audio stay untouched.

  const XP_KEY = "ls_xp_v1";
  const SOUND_KEY = "ls_game_sound";

  const T = {
    de: {
      correctToast: "Richtig!",
      lv: "Lv.", level: "Level", profile: "Mein Profil", xp: "Punkte (XP)", stars: "Sterne",
      completed: "Spiele-Levels", nextLv: "Noch {n} XP bis Level {l}", explorer: "Lern-Entdecker",
      chooseLv: "Wähle ein Level", passHint: "Ab 70 % wird das nächste Level freigeschaltet",
      lockedMsg: "Schließe zuerst Level {l} ab!", playLv: "Level wählen",
      unlockedBanner: "Level {l} freigeschaltet!", userLvUp: "Neues Profil-Level: Level {l}!",
      nextLevelBtn: "Nächstes Level", levelsBtn: "Alle Levels", again: "Nochmal", close: "Schließen",
      xpEarned: "+{x} XP", tryAgainHint: "Schaffe mindestens 70 %, um das nächste Level freizuschalten.",
      resultLine: "{ok} von {tot} beim ersten Versuch richtig.", toAccount: "Konto & Anmeldung",
      toAbo: "Abo ansehen",
      editProfile: "✏️ Spitzname & Avatar ändern", elternBtn: "🔒 Elternbereich"
    },
    en: {
      correctToast: "Correct!",
      lv: "Lv.", level: "Level", profile: "My Profile", xp: "Points (XP)", stars: "Stars",
      completed: "Game Levels", nextLv: "{n} XP to Level {l}", explorer: "Learning Explorer",
      chooseLv: "Choose a Level", passHint: "Score 70%+ to unlock the next level",
      lockedMsg: "Complete Level {l} first!", playLv: "Levels",
      unlockedBanner: "Level {l} unlocked!", userLvUp: "New Profile Level: Level {l}!",
      nextLevelBtn: "Next Level", levelsBtn: "All Levels", again: "Play again", close: "Close",
      xpEarned: "+{x} XP", tryAgainHint: "Score at least 70% to unlock the next level.",
      resultLine: "{ok} of {tot} right on the first try.", toAccount: "Account & Sign-In",
      toAbo: "View plans",
      editProfile: "✏️ Change nickname & avatar", elternBtn: "🔒 Parents area"
    },
    fr: {
      correctToast: "Correct !",
      lv: "Niv.", level: "Niveau", profile: "Mon profil", xp: "Points (XP)", stars: "Étoiles",
      completed: "Niveaux réussis", nextLv: "Encore {n} XP pour le niveau {l}", explorer: "Explorateur",
      chooseLv: "Choisis un niveau", passHint: "70 % ou plus débloque le niveau suivant",
      lockedMsg: "Termine d’abord le niveau {l} !", playLv: "Niveaux",
      unlockedBanner: "Niveau {l} débloqué !", userLvUp: "Nouveau niveau : Niveau {l} !",
      nextLevelBtn: "Niveau suivant", levelsBtn: "Tous les niveaux", again: "Rejouer", close: "Fermer",
      xpEarned: "+{x} XP", tryAgainHint: "Obtiens au moins 70 % pour débloquer la suite.",
      resultLine: "{ok} sur {tot} juste du premier coup.", toAccount: "Compte & Connexion",
      toAbo: "Voir les offres",
      editProfile: "✏️ Changer le surnom et l’avatar", elternBtn: "🔒 Espace parents"
    },
    ro: {
      correctToast: "Corect!",
      lv: "Nv.", level: "Nivel", profile: "Profilul meu", xp: "Puncte (XP)", stars: "Stele",
      completed: "Niveluri jocuri", nextLv: "Încă {n} XP până la Nivelul {l}", explorer: "Explorator",
      chooseLv: "Alege un nivel", passHint: "Cu minim 70% deblochezi nivelul următor",
      lockedMsg: "Termină mai întâi Nivelul {l}!", playLv: "Niveluri",
      unlockedBanner: "Nivelul {l} deblocat!", userLvUp: "Nivel nou de profil: Nivelul {l}!",
      nextLevelBtn: "Nivelul următor", levelsBtn: "Toate nivelurile", again: "Încă o dată", close: "Închide",
      xpEarned: "+{x} XP", tryAgainHint: "Obține cel puțin 70% ca să deblochezi următorul nivel.",
      resultLine: "{ok} din {tot} corect din prima încercare.", toAccount: "Cont & Autentificare",
      toAbo: "Vezi abonamente",
      editProfile: "✏️ Schimbă porecla și avatarul", elternBtn: "🔒 Zona părinților"
    },
    tr: {
      correctToast: "Doğru!",
      lv: "Sv.", level: "Seviye", profile: "Profilim", xp: "Puan (XP)", stars: "Yıldız",
      completed: "Oyun Seviyeleri", nextLv: "Seviye {l} için {n} XP", explorer: "Öğrenme Kaşifi",
      chooseLv: "Bir seviye seç", passHint: "%70 ve üzeri sonraki seviyeyi açar",
      lockedMsg: "Önce Seviye {l} tamamla!", playLv: "Seviyeler",
      unlockedBanner: "Seviye {l} açıldı!", userLvUp: "Yeni Profil Seviyesi: Seviye {l}!",
      nextLevelBtn: "Sonraki Seviye", levelsBtn: "Tüm Seviyeler", again: "Tekrar", close: "Kapat",
      xpEarned: "+{x} XP", tryAgainHint: "Sonraki seviyeyi açmak için en az %70 yap.",
      resultLine: "{tot} sorudan {ok} tanesi ilk denemede doğru.", toAccount: "Hesap & Giriş",
      toAbo: "Planları gör",
      editProfile: "✏️ Takma adı ve avatarı değiştir", elternBtn: "🔒 Ebeveyn alanı"
    },
    pl: {
      correctToast: "Poprawnie!",
      lv: "Poz.", level: "Poziom", profile: "Mój profil", xp: "Punkty (XP)", stars: "Gwiazdki",
      completed: "Ukończone poziomy", nextLv: "Jeszcze {n} XP do poziomu {l}", explorer: "Odkrywca",
      chooseLv: "Wybierz poziom", passHint: "Co najmniej 70% odblokowuje kolejny poziom",
      lockedMsg: "Najpierw ukończ poziom {l}!", playLv: "Poziomy",
      unlockedBanner: "Poziom {l} odblokowany!", userLvUp: "Nowy poziom profilu: Poziom {l}!",
      nextLevelBtn: "Następny poziom", levelsBtn: "Wszystkie poziomy", again: "Jeszcze raz", close: "Zamknij",
      xpEarned: "+{x} XP", tryAgainHint: "Zdobądź co najmniej 70%, aby odblokować kolejny poziom.",
      resultLine: "{ok} z {tot} poprawnie za pierwszym razem.", toAccount: "Konto i logowanie",
      toAbo: "Zobacz plany",
      editProfile: "✏️ Zmień pseudonim i awatar", elternBtn: "🔒 Strefa rodziców"
    },
    ru: {
      correctToast: "Правильно!",
      lv: "Ур.", level: "Уровень", profile: "Мой профиль", xp: "Очки (XP)", stars: "Звёзды",
      completed: "Уровни игр", nextLv: "Ещё {n} XP до уровня {l}", explorer: "Исследователь",
      chooseLv: "Выбери уровень", passHint: "70% и выше открывает следующий уровень",
      lockedMsg: "Сначала пройди уровень {l}!", playLv: "Уровни",
      unlockedBanner: "Уровень {l} открыт!", userLvUp: "Новый уровень профиля: Уровень {l}!",
      nextLevelBtn: "Следующий уровень", levelsBtn: "Все уровни", again: "Ещё раз", close: "Закрыть",
      xpEarned: "+{x} XP", tryAgainHint: "Набери не менее 70%, чтобы открыть следующий уровень.",
      resultLine: "{ok} из {tot} верно с первой попытки.", toAccount: "Аккаунт и вход",
      toAbo: "Открыть тарифы",
      editProfile: "✏️ Изменить никнейм и аватар", elternBtn: "🔒 Раздел для родителей"
    },
    ar: {
      correctToast: "صحيح!",
      lv: "م.", level: "المستوى", profile: "ملفي الشخصي", xp: "النقاط (XP)", stars: "النجوم",
      completed: "مستويات الألعاب", nextLv: "تبقّى {n} نقطة للمستوى {l}", explorer: "مستكشف التعلّم",
      chooseLv: "اختر مستوى", passHint: "70% فأكثر يفتح المستوى التالي",
      lockedMsg: "أكمل المستوى {l} أولاً!", playLv: "المستويات",
      unlockedBanner: "تم فتح المستوى {l}!", userLvUp: "مستوى جديد: المستوى {l}!",
      nextLevelBtn: "المستوى التالي", levelsBtn: "كل المستويات", again: "مرة أخرى", close: "إغلاق",
      xpEarned: "+{x} XP", tryAgainHint: "احصل على 70% على الأقل لفتح المستوى التالي.",
      resultLine: "{ok} من {tot} صحيح من المحاولة الأولى.", toAccount: "الحساب والدخول",
      toAbo: "عرض الاشتراكات",
      editProfile: "✏️ تغيير الاسم المستعار والصورة الرمزية", elternBtn: "🔒 منطقة الوالدين"
    },
    it: {
      correctToast: "Corretto!",
      lv: "Lv.", level: "Livello", profile: "Il mio profilo", xp: "Punti (XP)", stars: "Stelle",
      completed: "Livelli completati", nextLv: "Ancora {n} XP per il livello {l}", explorer: "Esploratore",
      chooseLv: "Scegli un livello", passHint: "Con almeno il 70% sblocchi il livello successivo",
      lockedMsg: "Completa prima il livello {l}!", playLv: "Livelli",
      unlockedBanner: "Livello {l} sbloccato!", userLvUp: "Nuovo livello profilo: Livello {l}!",
      nextLevelBtn: "Prossimo livello", levelsBtn: "Tutti i livelli", again: "Ancora", close: "Chiudi",
      xpEarned: "+{x} XP", tryAgainHint: "Ottieni almeno il 70% per sbloccare il prossimo livello.",
      resultLine: "{ok} su {tot} giuste al primo tentativo.", toAccount: "Account & Accesso",
      toAbo: "Vedi piani",
      editProfile: "✏️ Cambia soprannome e avatar", elternBtn: "🔒 Area genitori"
    },
    es: {
      correctToast: "¡Correcto!",
      lv: "Nv.", level: "Nivel", profile: "Mi perfil", xp: "Puntos (XP)", stars: "Estrellas",
      completed: "Niveles de juegos", nextLv: "Faltan {n} XP para el nivel {l}", explorer: "Explorador",
      chooseLv: "Elige un nivel", passHint: "Con 70 % o más desbloqueas el siguiente nivel",
      lockedMsg: "¡Completa primero el nivel {l}!", playLv: "Niveles",
      unlockedBanner: "¡Nivel {l} desbloqueado!", userLvUp: "¡Nuevo nivel de perfil: Nivel {l}!",
      nextLevelBtn: "Siguiente nivel", levelsBtn: "Todos los niveles", again: "Otra vez", close: "Cerrar",
      xpEarned: "+{x} XP", tryAgainHint: "Consigue al menos 70 % para desbloquear el siguiente nivel.",
      resultLine: "{ok} de {tot} correctas al primer intento.", toAccount: "Cuenta e inicio",
      toAbo: "Ver planes",
      editProfile: "✏️ Cambiar apodo y avatar", elternBtn: "🔒 Zona de padres"
    },
    uk: {
      correctToast: "Правильно!",
      lv: "Рів.", level: "Рівень", profile: "Мій профіль", xp: "Бали (XP)", stars: "Зірки",
      completed: "Рівні ігор", nextLv: "Ще {n} XP до рівня {l}", explorer: "Дослідник",
      chooseLv: "Обери рівень", passHint: "Від 70% відкриває наступний рівень",
      lockedMsg: "Спочатку пройди рівень {l}!", playLv: "Рівні",
      unlockedBanner: "Рівень {l} відкрито!", userLvUp: "Новий рівень профілю: Рівень {l}!",
      nextLevelBtn: "Наступний рівень", levelsBtn: "Усі рівні", again: "Ще раз", close: "Закрити",
      xpEarned: "+{x} XP", tryAgainHint: "Набери щонайменше 70%, щоб відкрити наступний рівень.",
      resultLine: "{ok} з {tot} правильно з першої спроби.", toAccount: "Акаунт і вхід",
      toAbo: "Переглянути плани",
      editProfile: "✏️ Змінити нікнейм і аватар", elternBtn: "🔒 Розділ для батьків"
    },
    fa: {
      correctToast: "درست است!",
      lv: "سطح", level: "سطح", profile: "پروفایل من", xp: "امتیاز (XP)", stars: "ستاره‌ها",
      completed: "مراحل بازی‌ها", nextLv: "{n} امتیاز تا سطح {l}", explorer: "کاوشگر",
      chooseLv: "یک مرحله انتخاب کن", passHint: "با ۷۰٪ یا بیشتر مرحله بعدی باز می‌شود",
      lockedMsg: "ابتدا مرحله {l} را کامل کن!", playLv: "مراحل",
      unlockedBanner: "مرحله {l} باز شد!", userLvUp: "سطح جدید پروفایل: سطح {l}!",
      nextLevelBtn: "مرحله بعدی", levelsBtn: "همه مراحل", again: "دوباره", close: "بستن",
      xpEarned: "+{x} XP", tryAgainHint: "برای باز کردن مرحله بعد حداقل ۷۰٪ امتیاز بگیر.",
      resultLine: "{ok} از {tot} در تلاش اول درست بود.", toAccount: "حساب و ورود",
      toAbo: "مشاهده اشتراک‌ها",
      editProfile: "✏️ تغییر نام مستعار و آواتار", elternBtn: "🔒 بخش والدین"
    },
    sr: {
      correctToast: "Tačno!",
      lv: "Nv.", level: "Nivo", profile: "Moj profil", xp: "Poeni (XP)", stars: "Zvezdice",
      completed: "Nivoi igara", nextLv: "Još {n} XP do nivoa {l}", explorer: "Istraživač",
      chooseLv: "Izaberi nivo", passHint: "Sa 70% ili više otključava se sledeći nivo",
      lockedMsg: "Prvo završi Nivo {l}!", playLv: "Nivoi",
      unlockedBanner: "Nivo {l} otključan!", userLvUp: "Novi nivo profila: Nivo {l}!",
      nextLevelBtn: "Sledeći nivo", levelsBtn: "Svi nivoi", again: "Ponovo", close: "Zatvori",
      xpEarned: "+{x} XP", tryAgainHint: "Ostvari bar 70% da otključaš sledeći nivo.",
      resultLine: "{ok} od {tot} tačno iz prvog pokušaja.", toAccount: "Nalog i prijava",
      toAbo: "Pogledaj planove",
      editProfile: "✏️ Promeni nadimak i avatar", elternBtn: "🔒 Odeljak za roditelje"
    }
  };

  function lang() {
    // Same language source/fallback as index.html: saved choice, else device language, else German
    let l = "de";
    try { l = localStorage.getItem("ls_lang") || navigator.language.slice(0, 2); } catch (_) {}
    return T[l] ? l : "de";
  }
  function tx(k) { return (T[lang()] || T.de)[k] || T.de[k] || ""; }
  function ext() { try { return (window.LSExt && window.LSExt()) || {}; } catch (_) { return {}; } }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function toast(m) {
    const e = document.getElementById("tst");
    if (!e) return;
    e.textContent = m;
    e.classList.add("show");
    clearTimeout(window.__tt);
    window.__tt = setTimeout(function () { e.classList.remove("show"); }, 2200);
  }
  function allowed(g) {
    try { return !!(window.LernSchatzBillingUI && window.LernSchatzBillingUI.hasGradeAccess(g)); } catch (_) { return false; }
  }

  // =========================================================================
  // D. SOUNDS (respects ls_game_sound mute)
  // =========================================================================
  const sfxPool = {};
  function isMuted() {
    try { return localStorage.getItem(SOUND_KEY) === "off"; } catch (_) { return false; }
  }
  function preloadSfx() {
    [["tap", "audio/tap.mp3"], ["levelup", "audio/levelup.mp3"]].forEach(function (p) {
      try { const a = new Audio(p[1]); a.preload = "auto"; a.load(); sfxPool[p[0]] = a; } catch (_) {}
    });
  }
  function playSfx(name, vol) {
    if (isMuted()) return;
    try {
      const base = sfxPool[name];
      const a = base ? base.cloneNode(true) : new Audio("audio/" + name + ".mp3");
      a.volume = vol || 0.7;
      const pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (_) {}
  }

  // =========================================================================
  // B. XP & LEVEL ENGINE (localStorage ls_xp_v1)
  // =========================================================================
  function loadXP() {
    try {
      const raw = window.LSAccountProgress.get(XP_KEY);
      if (raw) {
        const o = JSON.parse(raw);
        if (o && typeof o === "object") {
          return { xp: Number(o.xp) || 0, levels: o.levels && typeof o.levels === "object" ? o.levels : {} };
        }
      }
    } catch (_) {}
    return { xp: 0, levels: {} };
  }
  function saveXP(st) {
    try { window.LSAccountProgress.set(XP_KEY, JSON.stringify(st)); } catch (_) {}
  }
  function xpStartForLevel(lv) {
    // Lv1=0, Lv2=100, Lv3=220, Lv4=360, Lv5=520...
    return 100 * (lv - 1) + 10 * (lv - 1) * (lv - 2);
  }
  function userLevelInfo(xp) {
    let lv = 1;
    while (xp >= xpStartForLevel(lv + 1) && lv < 99) lv++;
    const curStart = xpStartForLevel(lv);
    const nextStart = xpStartForLevel(lv + 1);
    const pct = Math.max(0, Math.min(100, Math.round(((xp - curStart) / (nextStart - curStart)) * 100)));
    return { level: lv, xp: xp, into: xp - curStart, need: nextStart - curStart, toNext: nextStart - xp, pct: pct };
  }
  function totalStats(st) {
    let stars = 0, completed = 0;
    Object.keys(st.levels).forEach(function (k) {
      const g = st.levels[k];
      if (!g || !g.stars) return;
      Object.keys(g.stars).forEach(function (lv) {
        const s = Number(g.stars[lv]) || 0;
        if (s > 0) { stars += s; completed++; }
      });
    });
    return { stars: stars, completed: completed };
  }
  function getGameProg(key) {
    const st = loadXP();
    const p = st.levels[key];
    return p ? { unlocked: Math.max(1, Math.min(10, Number(p.unlocked) || 1)), stars: p.stars || {} } : { unlocked: 1, stars: {} };
  }
  function addBonusXP(amount) {
    const st = loadXP();
    const before = userLevelInfo(st.xp).level;
    st.xp += amount;
    saveXP(st);
    const after = userLevelInfo(st.xp).level;
    updateHeaderAvatar(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS();
    if (after > before) {
      playSfx("levelup", 0.85);
      toast("🎉 " + tx("userLvUp").replace("{l}", after));
    }
    return { xp: st.xp, leveledUp: after > before, level: after };
  }
  function recordGameLevel(key, levelNum, ok, total) {
    const st = loadXP();
    const prevUserLv = userLevelInfo(st.xp).level;
    const acc = total > 0 ? ok / total : 0;
    const passed = acc >= 0.7;
    const stars = acc >= 0.9 ? 3 : passed ? 2 : 1;
    if (!st.levels[key]) st.levels[key] = { unlocked: 1, stars: {} };
    const gp = st.levels[key];
    if (!gp.stars) gp.stars = {};
    const prevBest = Number(gp.stars[String(levelNum)]) || 0;
    let unlockedNext = false;
    if (passed) {
      if (stars > prevBest) gp.stars[String(levelNum)] = stars;
      if (levelNum < 10 && (Number(gp.unlocked) || 1) <= levelNum) {
        gp.unlocked = levelNum + 1;
        unlockedNext = true;
      }
    }
    const gained = passed ? (20 + stars * 10 + (unlockedNext ? 30 : 0)) : 10;
    st.xp += gained;
    saveXP(st);
    const newUserLv = userLevelInfo(st.xp).level;
    updateHeaderAvatar(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS();
    return {
      passed: passed, stars: stars, gained: gained,
      unlockedNext: unlockedNext, nextLevel: unlockedNext ? levelNum + 1 : null,
      userLeveledUp: newUserLv > prevUserLv, userLevel: newUserLv
    };
  }

  window.LSProfile = {
    getState: function () { const st = loadXP(); return Object.assign({}, userLevelInfo(st.xp), totalStats(st)); },
    getGameProgress: getGameProg,
    addBonusXP: addBonusXP,
    recordGameLevel: recordGameLevel,
    openProfile: openProfileModal,
    getDisplayName: function () {
      const a = getAuthStatus();
      if (a && a.signedIn && (a.name || a.email)) return a.name || a.email;
      const lp = window.LSLocalProfile ? window.LSLocalProfile.get() : null;
      return (lp && lp.name) ? lp.name : "";
    }
  };

  // =========================================================================
  // A. TOP-RIGHT GOOGLE PROFILE AVATAR + LEVEL BADGE + 3D PROFILE MODAL
  // =========================================================================
  function getAuthStatus() {
    try {
      if (window.LernSchatzAuth && typeof window.LernSchatzAuth.getStatus === "function") {
        return window.LernSchatzAuth.getStatus();
      }
    } catch (_) {}
    return { signedIn: false, email: "", name: "", photoUrl: "" };
  }

  function renderAvatarInner(container, auth, big) {
    container.innerHTML = "";
    const sz = big ? 76 : 38;
    if (auth && auth.signedIn && auth.photoUrl) {
      const img = document.createElement("img");
      img.src = auth.photoUrl;
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.style.cssText = "width:" + sz + "px;height:" + sz + "px;border-radius:50%;object-fit:cover;display:block";
      img.onerror = function () { renderAvatarInner(container, Object.assign({}, auth, { photoUrl: "" }), big); };
      container.appendChild(img);
      return;
    }
    if (auth && auth.signedIn) {
      const ch = String(auth.name || auth.email || "U").trim().charAt(0).toUpperCase() || "U";
      const sp = document.createElement("span");
      sp.className = "ls-av-init";
      sp.textContent = ch;
      container.appendChild(sp);
      return;
    }
    const lp = window.LSLocalProfile ? window.LSLocalProfile.get() : null;
    const avObj = (lp && lp.avatar && window.LSLocalProfile) ? window.LSLocalProfile.avatarObj(lp.avatar) : null;
    const img = document.createElement("img");
    img.src = avObj ? avObj.img : "img/home/account.webp";
    img.alt = "";
    img.style.cssText = "width:" + sz + "px;height:" + sz + "px;border-radius:50%;object-fit:contain;display:block";
    container.appendChild(img);
  }

  function ensureHeaderAvatar() {
    const badges = document.querySelector("header .badges");
    if (!badges || document.getElementById("lsHdrAvatar")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "lsHdrAvatar";
    btn.setAttribute("aria-label", tx("profile"));
    btn.innerHTML = '<span class="ls-hav-ring" id="lsHavRing"></span><span class="ls-hav-lv" id="lsHavLv">Lv.1</span>';
    btn.onclick = function () { playSfx("tap", 0.38); openProfileModal(); };
    badges.appendChild(btn);
    updateHeaderAvatar(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS();
  }

  function updateHeaderAvatar() {
    const ring = document.getElementById("lsHavRing");
    const lvEl = document.getElementById("lsHavLv");
    if (!ring || !lvEl) return;
    const auth = getAuthStatus();
    const info = userLevelInfo(loadXP().xp);
    renderAvatarInner(ring, auth, false);
    lvEl.textContent = tx("lv") + info.level;
    const btn = document.getElementById("lsHdrAvatar");
    if (btn) btn.setAttribute("aria-label", tx("profile") + " (" + tx("level") + " " + info.level + ")");
  }

  function ensureProfileModal() {
    let m = document.getElementById("profileModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "profileModal";
    m.className = "ls-sub-modal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="ls-sub-card ls-prof-card">' +
        '<div class="ls-sub-h">' +
          '<img src="img/home/account.webp" alt="">' +
          '<div class="ls-sub-tt"><strong id="profModalT"></strong><span id="profModalS"></span></div>' +
          '<button type="button" id="profModalX" aria-label="Schließen">✕</button>' +
        '</div>' +
        '<div class="ls-sub-b" id="profModalB"></div>' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) closeProfileModal(); });
    m.querySelector("#profModalX").onclick = function () { playSfx("tap", 0.38); closeProfileModal(); };
    return m;
  }

  function openProfileModal() {
    const m = ensureProfileModal();
    const st = loadXP();
    const info = userLevelInfo(st.xp);
    const stats = totalStats(st);
    const auth = getAuthStatus();
    m.dir = (lang() === "ar" || lang() === "fa") ? "rtl" : "ltr";
    m.querySelector("#profModalT").textContent = tx("profile");
    m.querySelector("#profModalS").textContent = tx("level") + " " + info.level + " • " + info.xp + " XP";
    const body = m.querySelector("#profModalB");
    const lp = window.LSLocalProfile ? window.LSLocalProfile.get() : null; const displayName = (auth && auth.signedIn && (auth.name || auth.email)) ? (auth.name || auth.email) : ((lp && lp.name) ? lp.name : tx("explorer"));
    body.innerHTML =
      '<div class="ls-prof-hero">' +
        '<div class="ls-prof-avwrap"><div class="ls-prof-av" id="lsProfAv"></div><span class="ls-prof-lvbadge">' + esc(tx("lv")) + ' ' + info.level + '</span></div>' +
        '<div class="ls-prof-info">' +
          '<strong>' + esc(displayName) + '</strong>' +
          '<div class="ls-prof-lvtxt">🏆 ' + esc(tx("level")) + ' ' + info.level + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ls-xp-box">' +
        '<div class="ls-xp-top"><span>' + info.into + ' / ' + info.need + ' XP</span><span>' + esc(tx("nextLv").replace("{n}", info.toNext).replace("{l}", info.level + 1)) + '</span></div>' +
        '<div class="ls-xp-bar"><i style="width:' + info.pct + '%"></i></div>' +
      '</div>' +
      '<div class="ls-prof-stats">' +
        '<div class="ls-pstat ls-ps1"><span>⭐</span><strong>' + stats.stars + '</strong><em>' + esc(tx("stars")) + '</em></div>' +
        '<div class="ls-pstat ls-ps2"><span>🏆</span><strong>' + stats.completed + '</strong><em>' + esc(tx("completed")) + '</em></div>' +
        '<div class="ls-pstat ls-ps3"><span>⚡</span><strong>' + info.xp + '</strong><em>' + esc(tx("xp")) + '</em></div>' +
      '</div>' +
      '<div class="ls-prof-acts">' +
        '<button type="button" class="ls-prof-btn2" id="profEditBtn">' + esc(tx("editProfile")) + '</button>' +
        '<button type="button" class="ls-acc-abo-btn" id="profElternBtn"><img src="img/fluffy/ui-parent-gate.webp" alt=""><span>' + esc(tx("elternBtn")) + '</span></button>' +
      '</div>';
    renderAvatarInner(body.querySelector("#lsProfAv"), auth, true);
    body.querySelector("#profEditBtn").onclick = function () {
      playSfx("tap", 0.38);
      closeProfileModal();
      if (window.LSLocalProfile) window.LSLocalProfile.openEditor();
    };
    body.querySelector("#profElternBtn").onclick = function () {
      playSfx("tap", 0.38);
      closeProfileModal();
      if (typeof window.LS_OPEN_ELTERN === "function") window.LS_OPEN_ELTERN();
    };
    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }

  function closeProfileModal() {
    const m = document.getElementById("profileModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    unlockScrollIfNone();
    return true;
  }

  function unlockScrollIfNone() {
    const gOpen = typeof window.LS_GAME_OPEN === "function" && window.LS_GAME_OPEN();
    const sOpen = typeof window.LS_SUB_MODAL_OPEN === "function" && window.LS_SUB_MODAL_OPEN();
    const lOpen = !!(document.getElementById("levelModal") && document.getElementById("levelModal").classList.contains("open"));
    const pOpen = !!(document.getElementById("profileModal") && document.getElementById("profileModal").classList.contains("open"));
    if (!gOpen && !sOpen && !lOpen && !pOpen) {
      document.documentElement.classList.remove("sp-lock");
      document.body.classList.remove("sp-lock");
    }
  }

  // =========================================================================
  // C. RICH GAME CATALOG (10 PROGRESSIVE LEVELS PER GAME, GRADES 1–4)
  // =========================================================================
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mix = (a) => { const c = a.slice(); for (let i = c.length - 1; i > 0; i--) { const j = rnd(0, i); const t = c[i]; c[i] = c[j]; c[j] = t; } return c; };
  const numQ = (q, r) => [q, String(r), String(r + 1), String(r > 0 ? r - 1 : r + 2)].join("|");
  function makeUnique(n, fn) {
    const s = new Set();
    for (let t = 0; s.size < n && t < 3000; t++) s.add(fn());
    return Array.from(s);
  }
  function qCountForLevel(lv) { return lv <= 2 ? 5 : lv <= 5 ? 6 : lv <= 8 ? 7 : 8; }
  function pickDeutschLevelSlice(allItems, lv) {
    const cnt = qCountForLevel(lv);
    if (allItems.length >= 65) {
      const starts = [0, 5, 10, 16, 22, 28, 35, 42, 49, 57];
      const st = starts[Math.max(0, Math.min(9, lv - 1))];
      return mix(allItems.slice(st, st + cnt));
    }
    return pickLevelSlice(allItems, lv);
  }
  function pickLevelSlice(allItems, lv) {
    const cnt = qCountForLevel(lv);
    const pool = allItems.slice();
    // Deterministic level-based rotation + shuffle so higher levels introduce later/harder items
    const offset = Math.floor(((lv - 1) / 10) * Math.max(0, pool.length - cnt));
    const windowItems = pool.slice(offset).concat(pool.slice(0, offset));
    return mix(windowItems.slice(0, Math.min(windowItems.length, cnt + 3))).slice(0, Math.min(cnt, pool.length));
  }

  // --- MATHE GENERATORS (scaled by grade 1-4 AND level 1-10, non-repeating across levels & replays) ---
  function numQMathe(q, r) {
    const step = r >= 500 ? 10 : r >= 100 ? 5 : r >= 20 ? 2 : 1;
    const alt = r >= 100 ? 100 : r >= 20 ? 10 : 2;
    const cands = [r + step, r - step, r + alt, r - alt, r + 1, r - 1, r + 2, r + 3, r + 5];
    const dist = [];
    for (let i = 0; i < cands.length && dist.length < 2; i++) {
      const v = cands[i];
      if (v >= 0 && v !== r && dist.indexOf(v) < 0) dist.push(v);
    }
    return [q, String(r), String(dist[0]), String(dist[1])].join("|");
  }

  function matheRng(seed) {
    let s = (seed >>> 0) || 1;
    return function (a, b) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return a + ((s >>> 16) % (b - a + 1));
    };
  }

  function matheShuffleDet(arr, seed) {
    const out = arr.slice(), R = matheRng(seed);
    for (let i = out.length - 1; i > 0; i--) {
      const j = R(0, i), t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  const MATHE_POOL_CACHE = {};
  const MATHE_DECKS = {};

  function buildMathePools(title, g) {
    const ck = g + "|" + title;
    if (MATHE_POOL_CACHE[ck]) return MATHE_POOL_CACHE[ck];
    const pools = [[], [], [], [], [], [], [], [], [], []];
    const used = new Set();
    const addTo = (lvIdx, item) => {
      const qt = item.split("|")[0];
      if (used.has(qt)) return false;
      used.add(qt);
      pools[lvIdx].push(item);
      return true;
    };
    const fillBand = (lvIdx, target, seed, fn) => {
      const R = matheRng(seed);
      for (let t = 0; pools[lvIdx].length < target && t < target * 40 + 400; t++) {
        const it = fn(R, t);
        if (it) addTo(lvIdx, it);
      }
    };

    const M = [20, 100, 1000, 10000][g - 1];
    const loStart = [2, 12, 60, 400][g - 1];
    const bandBounds = (lvIdx) => {
      const hi = Math.max(loStart + 3, Math.round(loStart + ((M - loStart) * (lvIdx + 1)) / 10));
      const lo = lvIdx === 0 ? (g === 1 ? 2 : loStart) : Math.max(2, Math.round(loStart + ((M - loStart) * lvIdx) / 10) + 1);
      return [Math.min(lo, hi), hi];
    };

    if (title === "Plus") {
      if (g === 1) {
        const all = [];
        for (let s = 2; s <= 20; s++) {
          for (let a = 1; a < s; a++) all.push({ s, q: numQMathe(a + " + " + (s - a) + " = ?", s) });
        }
        const bands = [[2, 6], [7, 8], [9, 10], [11, 11], [12, 13], [14, 14], [15, 16], [17, 17], [18, 19], [20, 20]];
        for (let lv = 0; lv < 10; lv++) {
          const [lo, hi] = bands[lv];
          matheShuffleDet(all.filter(x => x.s >= lo && x.s <= hi), 101 + lv * 37).forEach(x => addTo(lv, x.q));
        }
      } else {
        for (let lv = 0; lv < 10; lv++) {
          const [lo, hi] = bandBounds(lv);
          fillBand(lv, 24, 1000 * g + lv * 97 + 1, (R) => {
            const sum = R(lo, hi);
            const a = R(Math.max(1, Math.floor(sum * 0.15)), Math.max(1, sum - 1));
            const b = sum - a;
            return numQMathe(a + " + " + b + " = ?", sum);
          });
        }
      }
    } else if (title === "Minus") {
      if (g === 1) {
        const all = [];
        for (let a = 2; a <= 20; a++) {
          for (let b = 1; b < a; b++) all.push({ a, q: numQMathe(a + " − " + b + " = ?", a - b) });
        }
        const bands = [[2, 6], [7, 8], [9, 10], [11, 11], [12, 13], [14, 14], [15, 16], [17, 17], [18, 19], [20, 20]];
        for (let lv = 0; lv < 10; lv++) {
          const [lo, hi] = bands[lv];
          matheShuffleDet(all.filter(x => x.a >= lo && x.a <= hi), 202 + lv * 41).forEach(x => addTo(lv, x.q));
        }
      } else {
        for (let lv = 0; lv < 10; lv++) {
          const [lo, hi] = bandBounds(lv);
          fillBand(lv, 24, 2000 * g + lv * 97 + 3, (R) => {
            const a = R(lo, hi);
            const b = R(Math.max(1, Math.floor(a * 0.1)), Math.max(1, a - 1));
            return numQMathe(a + " − " + b + " = ?", a - b);
          });
        }
      }
    } else if (title === "Vergleichen") {
      const all = [];
      for (let a = 0; a <= 20; a++) {
        for (let b = 0; b <= 20; b++) {
          const s = a < b ? "<" : a > b ? ">" : "=";
          all.push({ m: Math.max(a, b), q: ["Welches Zeichen? " + a + " ○ " + b, s].concat(["<", ">", "="].filter(x => x !== s)).join("|") });
        }
      }
      const bands = [[0, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 18], [19, 19], [20, 20]];
      for (let lv = 0; lv < 10; lv++) {
        const [lo, hi] = bands[lv];
        matheShuffleDet(all.filter(x => x.m >= lo && x.m <= hi), 303 + lv * 43).forEach(x => addTo(lv, x.q));
      }
    } else if (title === "Ergänzen") {
      const all = [];
      for (let c = 3; c <= 20; c++) {
        for (let a = 1; a < c; a++) all.push({ c, q: numQMathe(a + " + ___ = " + c, c - a) });
      }
      const bands = [[3, 6], [7, 8], [9, 10], [11, 11], [12, 13], [14, 14], [15, 16], [17, 17], [18, 19], [20, 20]];
      for (let lv = 0; lv < 10; lv++) {
        const [lo, hi] = bands[lv];
        matheShuffleDet(all.filter(x => x.c >= lo && x.c <= hi), 404 + lv * 47).forEach(x => addTo(lv, x.q));
      }
    } else if (title === "Einmaleins") {
      if (g === 2) {
        const tiers = [
          [[1, 2], [1, 10]],
          [[5, 10], [1, 10]],
          [[3], [1, 8]],
          [[4], [1, 8]],
          [[6], [1, 7]],
          [[7], [1, 7]],
          [[8], [1, 7]],
          [[9], [1, 7]],
          [[3, 4, 6, 7], [8, 10]],
          [[8, 9], [8, 10]]
        ];
        for (let lv = 0; lv < 10; lv++) {
          const [bs, [aLo, aHi]] = tiers[lv];
          const items = [];
          for (let i = 0; i < bs.length; i++) {
            const b = bs[i];
            for (let a = aLo; a <= aHi; a++) items.push(numQMathe(a + " × " + b + " = ?", a * b));
          }
          if (lv === 9) {
            [[11, 2], [11, 3], [11, 4], [11, 5], [12, 2], [12, 3], [12, 4], [12, 5]].forEach(([a, b]) => items.push(numQMathe(a + " × " + b + " = ?", a * b)));
          }
          matheShuffleDet(items, 505 + lv * 53).forEach(it => addTo(lv, it));
        }
      } else if (g === 3) {
        for (let lv = 0; lv < 10; lv++) {
          fillBand(lv, 24, 5300 + lv * 61, (R) => {
            if (lv <= 2) {
              const a = R(2, 9) * 10, b = R(2, 9);
              return numQMathe(a + " × " + b + " = ?", a * b);
            }
            const aLo = 10 + (lv - 3) * 2, aHi = Math.min(29, aLo + 7);
            const a = R(aLo, aHi), b = R(2, lv >= 7 ? 10 : 8);
            return numQMathe(a + " × " + b + " = ?", a * b);
          });
        }
      } else {
        for (let lv = 0; lv < 10; lv++) {
          fillBand(lv, 24, 5400 + lv * 67, (R) => {
            if (lv <= 2) {
              const a = R(11, 25 + lv * 10), b = R(3, 9);
              return numQMathe(a + " × " + b + " = ?", a * b);
            }
            const a = R(20 + lv * 7, Math.min(99, 35 + lv * 8)), b = R(3, lv >= 7 ? 12 : 9);
            return numQMathe(a + " × " + b + " = ?", a * b);
          });
        }
      }
    } else if (title === "Geteilt") {
      if (g === 2) {
        const divTiers = [
          [[2], [1, 10]],
          [[5, 10], [1, 10]],
          [[3], [1, 8]],
          [[4], [1, 8]],
          [[6], [1, 7]],
          [[7], [1, 7]],
          [[8], [1, 7]],
          [[9], [1, 7]],
          [[3, 4, 6, 7], [8, 10]],
          [[8, 9], [8, 10]]
        ];
        for (let lv = 0; lv < 10; lv++) {
          const [ds, [rLo, rHi]] = divTiers[lv];
          const items = [];
          for (let i = 0; i < ds.length; i++) {
            const b = ds[i];
            for (let r = rLo; r <= rHi; r++) items.push(numQMathe((b * r) + " : " + b + " = ?", r));
          }
          if (lv === 9) {
            [2, 3, 4, 5].forEach(b => [11, 12].forEach(r => items.push(numQMathe((b * r) + " : " + b + " = ?", r))));
          }
          matheShuffleDet(items, 606 + lv * 59).forEach(it => addTo(lv, it));
        }
      } else if (g === 3) {
        for (let lv = 0; lv < 10; lv++) {
          fillBand(lv, 24, 6300 + lv * 71, (R) => {
            const b = R(2, Math.min(10, 4 + lv));
            const r = lv <= 2 ? R(2, 9) * 10 : R(11 + lv * 3, 25 + lv * 5);
            return numQMathe((b * r) + " : " + b + " = ?", r);
          });
        }
      } else {
        for (let lv = 0; lv < 10; lv++) {
          fillBand(lv, 24, 6400 + lv * 73, (R) => {
            const b = R(2, Math.min(10, 4 + lv));
            const r = R(12 + lv * 5, 30 + lv * 8);
            return numQMathe((b * r) + " : " + b + " = ?", r);
          });
        }
      }
    } else if (title === "Verdoppeln & Halbieren") {
      if (g === 1) {
        const g1Pools = [
          [1, 2, 3, 4, 5].map(a => numQMathe("Das Doppelte von " + a + " = ?", a * 2)),
          [2, 4, 6, 8, 10].map(v => numQMathe("Die Hälfte von " + v + " = ?", v / 2)),
          [6, 7, 8, 9, 10].map(a => numQMathe("Das Doppelte von " + a + " = ?", a * 2)).concat([numQMathe("Die Hälfte von 12 = ?", 6)]),
          [14, 16, 18, 20].map(v => numQMathe("Die Hälfte von " + v + " = ?", v / 2)).concat([
            numQMathe("Welche Zahl ergibt verdoppelt 4?", 2),
            numQMathe("Welche Zahl ergibt verdoppelt 6?", 3)
          ]),
          [8, 10, 12, 14, 16, 18].map(v => numQMathe("Welche Zahl ergibt verdoppelt " + v + "?", v / 2)),
          [2, 3, 4, 5, 6, 7, 8].map(v => numQMathe("Welche Zahl ergibt halbiert " + v + "?", v * 2)),
          [2, 3, 4, 5, 6, 7, 8].map(a => numQMathe("Verdopple " + a + " und zähle 1 dazu:", a * 2 + 1)),
          [2, 3, 4, 5, 6, 7, 8].map(a => numQMathe("Verdopple " + a + " und ziehe 1 ab:", a * 2 - 1)),
          [4, 6, 8, 10, 12, 14, 16, 18].map(v => numQMathe("Halbiere " + v + " und zähle 1 dazu:", v / 2 + 1)),
          [
            numQMathe("Mia hat 4 Sticker. Tom hat doppelt so viele. Wie viele hat Tom?", 8),
            numQMathe("Ben hat 18 Murmeln. Er gibt die Hälfte ab. Wie viele bleiben?", 9),
            numQMathe("Zwei Kinder teilen 12 Äpfel gerecht. Wie viele bekommt jedes?", 6),
            numQMathe("Lena hat 7 Bälle. Paul hat doppelt so viele. Wie viele hat Paul?", 14),
            numQMathe("Emma hat 16 Kekse und isst die Hälfte. Wie viele bleiben übrig?", 8),
            numQMathe("Jonas findet 9 Muscheln. Sofie findet doppelt so viele. Wie viele hat Sofie?", 18),
            numQMathe("Zwei Freunde teilen 14 Stifte gerecht. Wie viele bekommt jeder?", 7),
            numQMathe("Klara hat 6 Blumen. Hanna pflückt doppelt so viele. Wie viele hat Hanna?", 12)
          ]
        ];
        for (let lv = 0; lv < 10; lv++) g1Pools[lv].forEach(it => addTo(lv, it));
      } else {
        for (let lv = 0; lv < 10; lv++) {
          const halfLo = 15 + lv * 45, halfHi = Math.min(500, halfLo + 55);
          fillBand(lv, 24, 7000 * g + lv * 79, (R) => {
            const a = R(halfLo, halfHi);
            const mode = R(0, lv >= 6 ? 2 : 1);
            if (mode === 0) return numQMathe("Das Doppelte von " + a + " = ?", a * 2);
            if (mode === 1) return numQMathe("Die Hälfte von " + (a * 2) + " = ?", a);
            return numQMathe("Welche Zahl ergibt verdoppelt " + (a * 2) + "?", a);
          });
        }
      }
    } else if (title === "Nachbarzahlen") {
      const nPools = [
        [1, 3, 5, 7, 9].map(x => numQMathe("Nachfolger von " + x + "?", x + 1)),
        [2, 4, 6, 8, 10].map(x => numQMathe("Vorgänger von " + x + "?", x - 1)),
        [0, 2, 4, 6, 8, 10, 12].map(x => numQMathe("Nachfolger von " + x + "?", x + 1)),
        [1, 3, 5, 7, 9, 11, 13].map(x => numQMathe("Vorgänger von " + x + "?", x - 1)),
        [11, 13, 14, 15, 16, 17, 18, 19].map(x => numQMathe("Nachfolger von " + x + "?", x + 1)),
        [12, 14, 15, 16, 17, 18, 19, 20].map(x => numQMathe("Vorgänger von " + x + "?", x - 1)),
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => numQMathe("Welche Zahl liegt zwischen " + x + " und " + (x + 2) + "?", x + 1)),
        [10, 11, 12, 13, 14, 15, 16, 17, 18].map(x => numQMathe("Welche Zahl liegt zwischen " + x + " und " + (x + 2) + "?", x + 1)),
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(x => numQMathe("Welche Zahl kommt 2 Schritte nach " + x + "?", x + 2)),
        [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(x => numQMathe("Welche Zahl kommt 2 Schritte vor " + x + "?", x - 2))
      ];
      for (let lv = 0; lv < 10; lv++) nPools[lv].forEach(it => addTo(lv, it));
    } else if (title === "Zahlenfolgen") {
      for (let lv = 0; lv < 10; lv++) {
        const [lo, hi] = bandBounds(lv);
        const effHi = g === 2 ? Math.max(28, hi) : hi;
        fillBand(lv, 24, 8000 * g + lv * 83, (R) => {
          const minStep = g === 2 ? Math.min(6, 2 + Math.floor(lv / 2)) : 5 + lv * 10;
          const maxStep = g === 2 ? Math.min(12, 4 + lv) : Math.min(350, 25 + lv * 35);
          const step = R(minStep, Math.max(minStep + 1, maxStep));
          if (lv >= 5 && R(0, 1) === 1) {
            const aLo = Math.max(step * 4 + 1, Math.floor(effHi * 0.4));
            const a = R(Math.min(aLo, effHi), effHi);
            return numQMathe(a + ", " + (a - step) + ", " + (a - 2 * step) + ", ___", a - 3 * step);
          }
          const aLo = lv === 0 ? 1 : Math.max(1, Math.floor(lo * 0.5));
          const aMax = Math.max(aLo + 5, effHi - step * 3);
          const a = R(aLo, aMax);
          return numQMathe(a + ", " + (a + step) + ", " + (a + 2 * step) + ", ___", a + 3 * step);
        });
      }
    } else if (title === "Sachaufgaben") {
      const names = ["Mia", "Ben", "Lena", "Jonas", "Emma", "Paul", "Sofie", "Lukas", "Hanna", "Felix", "Klara", "Leon", "Marie", "Tim", "Lara", "Noah"];
      const things = ["Äpfel", "Bälle", "Sticker", "Murmeln", "Stifte", "Bücher", "Kekse", "Muscheln", "Kastanien", "Blumen", "Karten", "Perlen", "Bauklötze", "Kirschen", "Brötchen", "Puzzleteile"];
      for (let lv = 0; lv < 10; lv++) {
        const [lo, hi] = bandBounds(lv);
        fillBand(lv, 24, 9000 * g + lv * 89, (R) => {
          const nm = names[R(0, names.length - 1)];
          const nm2 = names[(names.indexOf(nm) + R(1, names.length - 1)) % names.length];
          const x = things[R(0, things.length - 1)];
          const mode = lv < 3 ? R(0, 3) : lv < 7 ? R(0, 5) : R(0, 7);
          if (mode === 0) {
            const sum = R(lo, hi), a = R(2, Math.max(3, sum - 2)), b = sum - a;
            return numQMathe(nm + " hat " + a + " " + x + " und bekommt " + b + " dazu. Wie viele sind es?", sum);
          }
          if (mode === 1) {
            const a = R(lo, hi), b = R(2, Math.max(3, a - 1));
            return numQMathe(nm + " hat " + a + " " + x + " und gibt " + b + " ab. Wie viele bleiben?", a - b);
          }
          if (mode === 2) {
            const sum = R(lo, hi), a = R(2, Math.max(3, sum - 2)), b = sum - a;
            return numQMathe(nm + " sammelt " + a + " " + x + " und " + nm2 + " sammelt " + b + ". Wie viele sind es zusammen?", sum);
          }
          if (mode === 3) {
            const p = R(g === 2 ? 4 : g === 3 ? 12 : 40, Math.min(g === 2 ? 50 : g === 3 ? 250 : 900, Math.max(10, Math.floor(hi / 2))));
            const paid = p + R(2, g === 2 ? 30 : g === 3 ? 150 : 500);
            return numQMathe(nm + " bezahlt mit " + paid + " € für ein Spiel, das " + p + " € kostet. Wie viel Euro Rückgeld gibt es?", paid - p);
          }
          if (mode === 4) {
            const k = R(2, g === 2 ? 9 : 10);
            const n = R(2, g === 2 ? 10 : g === 3 ? 35 : 90);
            return numQMathe(nm + " packt " + k + " Kisten mit je " + n + " " + x + ". Wie viele " + x + " sind es insgesamt?", k * n);
          }
          if (mode === 5) {
            const k = R(2, g === 2 ? 9 : 10);
            const r = R(2, g === 2 ? 10 : g === 3 ? 30 : 75);
            return numQMathe((k * r) + " " + x + " werden gerecht auf " + k + " Kinder verteilt. Wie viele bekommt jedes Kind?", r);
          }
          if (mode === 6) {
            const s1 = R(g === 2 ? 10 : g === 3 ? 50 : 250, Math.max(30, Math.floor(hi / 2)));
            const s2 = R(g === 2 ? 5 : g === 3 ? 30 : 150, Math.max(20, Math.floor(hi / 3)));
            const u = g === 2 ? "cm" : "m";
            return numQMathe(nm + " läuft erst " + s1 + " " + u + " und danach noch " + s2 + " " + u + ". Wie weit ist der Weg (" + u + ")?", s1 + s2);
          }
          const a = R(Math.max(10, Math.floor(lo / 2)), Math.max(15, Math.floor(hi / 2)));
          const b = R(4, Math.max(8, Math.floor(hi / 3)));
          const c = R(2, Math.max(4, Math.floor((a + b) / 3)));
          return numQMathe(nm + " hat " + a + " " + x + ", bekommt " + b + " dazu und verschenkt " + c + ". Wie viele bleiben?", a + b - c);
        });
      }
    }

    MATHE_POOL_CACHE[ck] = pools;
    return pools;
  }

  function matheGame(title, g, lv) {
    const cnt = qCountForLevel(lv);
    const pools = buildMathePools(title, g);
    const pool = pools[Math.max(0, Math.min(9, lv - 1))] || [];
    if (!pool.length) return [];
    const dk = g + "|" + title + "|" + lv;
    let deck = MATHE_DECKS[dk];
    if (!deck || deck.length < cnt) {
      const rem = deck ? deck.slice() : [];
      const remSet = new Set(rem);
      const fresh = mix(pool.filter(x => !remSet.has(x)));
      deck = rem.concat(fresh);
      if (deck.length < cnt) deck = deck.concat(mix(pool));
    }
    const out = deck.slice(0, cnt);
    MATHE_DECKS[dk] = deck.slice(cnt);
    return out;
  }

  // --- DEUTSCH QUESTION BANKS ---
  const DE_BANKS = {"Anlaute":["Anlaut-Check: Womit beginnt „Apfel“?|A|E|O","Anlaut-Check: Womit beginnt „Igel“?|I|E|L","Anlaut-Check: Womit beginnt „Sonne“?|S|Z|N","Anlaut-Check: Womit beginnt „Mond“?|M|N|W","Anlaut-Check: Womit beginnt „Fisch“?|F|W|S","Anlaut-Check: Womit beginnt „Esel“?|E|A|I","Anlaut-Check: Womit beginnt „Uhr“?|U|O|A","Anlaut-Check: Womit beginnt „Oma“?|O|U|A","Anlaut-Check: Womit beginnt „Tiger“?|T|D|P","Anlaut-Check: Womit beginnt „Lampe“?|L|R|M","Anlaut-Check: Womit beginnt „Blume“?|B|P|D","Anlaut-Check: Womit beginnt „Katze“?|K|G|T","Anlaut-Check: Womit beginnt „Hund“?|H|K|M","Anlaut-Check: Womit beginnt „Vogel“?|V|W|B","Anlaut-Check: Womit beginnt „Zebra“?|Z|S|C","Anlaut-Check: Womit beginnt „Auto“?|A|O|U","Anlaut-Check: Womit beginnt „Ball“?|B|P|D","Anlaut-Check: Womit beginnt „Dach“?|D|T|B","Anlaut-Check: Womit beginnt „Ente“?|E|I|A","Anlaut-Check: Womit beginnt „Frosch“?|F|V|W","Anlaut-Check: Womit beginnt „Gabel“?|G|K|C","Anlaut-Check: Womit beginnt „Hase“?|H|K|N","Anlaut-Check: Womit beginnt „Insel“?|I|E|U","Anlaut-Check: Womit beginnt „Jacke“?|J|G|I","Anlaut-Check: Womit beginnt „Kanne“?|K|G|T","Anlaut-Check: Womit beginnt „Löwe“?|L|R|M","Anlaut-Check: Womit beginnt „Maus“?|M|N|W","Anlaut-Check: Womit beginnt „Nase“?|N|M|H","Anlaut-Check: Womit beginnt „Ohr“?|O|U|A","Anlaut-Check: Womit beginnt „Pferd“?|P|B|F","Anlaut-Check: Womit beginnt „Qualle“?|Q|K|G","Anlaut-Check: Womit beginnt „Rose“?|R|L|S","Anlaut-Check: Womit beginnt „Sofa“?|S|Z|F","Anlaut-Check: Womit beginnt „Tisch“?|T|D|K","Anlaut-Check: Womit beginnt „Ufer“?|U|O|A","Anlaut-Check: Womit beginnt „Vase“?|V|F|W","Anlaut-Check: Womit beginnt „Wal“?|W|V|M","Anlaut-Check: Womit beginnt „Xylofon“?|X|K|S","Anlaut-Check: Womit beginnt „Yak“?|Y|I|J","Anlaut-Check: Womit beginnt „Zug“?|Z|S|T","Anlaut-Check: Womit beginnt „Ameise“?|A|E|O","Anlaut-Check: Womit beginnt „Birne“?|B|P|D","Anlaut-Check: Womit beginnt „Clown“?|C|K|G","Anlaut-Check: Womit beginnt „Drache“?|D|T|B","Anlaut-Check: Womit beginnt „Elefant“?|E|A|I","Anlaut-Check: Womit beginnt „Feder“?|F|V|W","Anlaut-Check: Womit beginnt „Garten“?|G|K|D","Anlaut-Check: Womit beginnt „Hammer“?|H|K|R","Anlaut-Check: Womit beginnt „Iglu“?|I|E|U","Anlaut-Check: Womit beginnt „Junge“?|J|G|L","Anlaut-Check: Womit beginnt „Kirsche“?|K|G|C","Anlaut-Check: Womit beginnt „Leiter“?|L|R|N","Anlaut-Check: Womit beginnt „Mütze“?|M|N|W","Anlaut-Check: Womit beginnt „Nuss“?|N|M|R","Anlaut-Check: Womit beginnt „Orange“?|O|A|U","Anlaut-Check: Womit beginnt „Pinsel“?|P|B|T","Anlaut-Check: Womit beginnt „Quelle“?|Q|K|W","Anlaut-Check: Womit beginnt „Raupe“?|R|L|N","Anlaut-Check: Womit beginnt „Schaf“?|S|Z|F","Anlaut-Check: Womit beginnt „Trommel“?|T|D|P","Anlaut-Check: Womit beginnt „Umhang“?|U|O|A","Anlaut-Check: Womit beginnt „Vulkan“?|V|F|W","Anlaut-Check: Womit beginnt „Wolke“?|W|V|M","Anlaut-Check: Womit beginnt „Zitrone“?|Z|S|C","Anlaut-Check: Womit beginnt „Öl“?|Ö|O|Ü"],"Silben klatschen":["Silben klatschen: Ball|1|2|3","Silben klatschen: Hund|1|2|3","Silben klatschen: Maus|1|2|3","Silben klatschen: Baum|1|2|3","Silben klatschen: Haus|1|2|3","Silben klatschen: Fisch|1|2|3","Silben klatschen: Brot|1|2|3","Silben klatschen: Buch|1|2|3","Silben klatschen: Kind|1|2|3","Silben klatschen: Mond|1|2|3","Silben klatschen: Sofa|2|1|3","Silben klatschen: Blume|2|1|3","Silben klatschen: Lampe|2|3|1","Silben klatschen: Katze|2|1|3","Silben klatschen: Sonne|2|1|3","Silben klatschen: Apfel|2|1|3","Silben klatschen: Hose|2|1|3","Silben klatschen: Ente|2|1|3","Silben klatschen: Igel|2|1|3","Silben klatschen: Rose|2|1|3","Silben klatschen: Auto|2|1|3","Silben klatschen: Nase|2|1|3","Silben klatschen: Tasse|2|1|3","Silben klatschen: Birne|2|1|3","Silben klatschen: Vogel|2|1|3","Silben klatschen: Garten|2|1|3","Silben klatschen: Schule|2|1|3","Silben klatschen: Jacke|2|1|3","Silben klatschen: Wiese|2|1|3","Silben klatschen: Torte|2|1|3","Silben klatschen: Banane|3|2|4","Silben klatschen: Tomate|3|2|4","Silben klatschen: Kartoffel|3|2|4","Silben klatschen: Elefant|3|2|4","Silben klatschen: Krokodil|3|4|2","Silben klatschen: Feuerwehr|3|2|4","Silben klatschen: Papagei|3|2|4","Silben klatschen: Ameise|3|2|4","Silben klatschen: Zitrone|3|2|4","Silben klatschen: Erdbeere|3|2|4","Silben klatschen: Himbeere|3|2|4","Silben klatschen: Trompete|3|2|4","Silben klatschen: Gitarre|3|2|4","Silben klatschen: Laterne|3|2|4","Silben klatschen: Rakete|3|2|4","Silben klatschen: Pyjama|3|2|4","Silben klatschen: Känguru|3|2|4","Silben klatschen: Pinguin|3|2|4","Silben klatschen: Schmetterling|3|2|4","Silben klatschen: Regenschirm|3|2|4","Silben klatschen: Schokolade|4|3|5","Silben klatschen: Kindergarten|4|3|5","Silben klatschen: Regenbogen|4|3|2","Silben klatschen: Limonade|4|3|5","Silben klatschen: Marmelade|4|3|5","Silben klatschen: Sonnenblume|4|3|5","Silben klatschen: Marienkäfer|5|4|3","Silben klatschen: Badewanne|4|3|5","Silben klatschen: Krankenwagen|4|3|5","Silben klatschen: Polizeiauto|5|4|3","Silben klatschen: Abenteuer|4|3|5","Silben klatschen: Dinosaurier|5|4|3","Silben klatschen: Hubschrauber|3|4|2","Silben klatschen: Geburtstagskuchen|5|4|3","Silben klatschen: Taschenlampe|4|3|5"],"Reime finden":["Reim-Spiel: Was reimt sich auf „Haus“?|Maus|Hund|Baum","Reim-Spiel: Was reimt sich auf „Hose“?|Rose|Jacke|Hase","Reim-Spiel: Was reimt sich auf „Tisch“?|Fisch|Stuhl|Tasse","Reim-Spiel: Was reimt sich auf „Hand“?|Sand|Hund|Fuß","Reim-Spiel: Was reimt sich auf „Baum“?|Traum|Blatt|Ast","Reim-Spiel: Was reimt sich auf „Ball“?|Knall|Tor|Spiel","Reim-Spiel: Was reimt sich auf „Nacht“?|Macht|Tag|Stern","Reim-Spiel: Was reimt sich auf „Boot“?|rot|blau|See","Reim-Spiel: Was reimt sich auf „Kind“?|Wind|Mama|Ball","Reim-Spiel: Was reimt sich auf „Bett“?|nett|Tisch|Kissen","Reim-Spiel: Was reimt sich auf „Buch“?|Tuch|Stift|Heft","Reim-Spiel: Was reimt sich auf „Licht“?|Sicht|Dunkel|Lampe","Reim-Spiel: Was reimt sich auf „Bein“?|Stein|Arm|Fuß","Reim-Spiel: Was reimt sich auf „Hut“?|gut|Mütze|Kopf","Reim-Spiel: Was reimt sich auf „Kopf“?|Topf|Nase|Haar","Reim-Spiel: Was reimt sich auf „Geld“?|Welt|Euro|Bank","Reim-Spiel: Was reimt sich auf „Mond“?|wohnt|Sonne|Stern","Reim-Spiel: Was reimt sich auf „Stern“?|gern|Himmel|Nacht","Reim-Spiel: Was reimt sich auf „Brot“?|Not|Käse|Wurst","Reim-Spiel: Was reimt sich auf „Eis“?|weiß|kalt|süß","Reim-Spiel: Was reimt sich auf „See“?|Schnee|Meer|Fluss","Reim-Spiel: Was reimt sich auf „Wal“?|Tal|Fisch|Meer","Reim-Spiel: Was reimt sich auf „Tor“?|Ohr|Ball|Zaun","Reim-Spiel: Was reimt sich auf „Ohr“?|Chor|Nase|Mund","Reim-Spiel: Was reimt sich auf „Mund“?|Hund|Zahn|Lippe","Reim-Spiel: Was reimt sich auf „Zahn“?|Hahn|Mund|Kamm","Reim-Spiel: Was reimt sich auf „Bär“?|Meer|Wolf|Fuchs","Reim-Spiel: Was reimt sich auf „Kuh“?|Schuh|Pferd|Schaf","Reim-Spiel: Was reimt sich auf „Schaf“?|Schlaf|Wolle|Wiese","Reim-Spiel: Was reimt sich auf „Schwein“?|klein|Kuh|Stall","Reim-Spiel: Was reimt sich auf „Huhn“?|tun|Ei|Nest","Reim-Spiel: Was reimt sich auf „Ente“?|Rente|Gans|Teich","Reim-Spiel: Was reimt sich auf „Dach“?|Bach|Haus|Wand","Reim-Spiel: Was reimt sich auf „Maus“?|Laus|Katze|Käse","Reim-Spiel: Was reimt sich auf „Katze“?|Tatze|Hund|Fell","Reim-Spiel: Was reimt sich auf „Hase“?|Nase|Ohr|Feld","Reim-Spiel: Was reimt sich auf „Biene“?|Schiene|Honig|Blume","Reim-Spiel: Was reimt sich auf „Fliege“?|Ziege|Mücke|Spinne","Reim-Spiel: Was reimt sich auf „Spinne“?|Rinne|Netz|Bein","Reim-Spiel: Was reimt sich auf „Raupe“?|Graupe|Blatt|Falter","Reim-Spiel: Was reimt sich auf „Blume“?|Krume|Stiel|Blatt","Reim-Spiel: Was reimt sich auf „Blatt“?|glatt|Ast|Stamm","Reim-Spiel: Was reimt sich auf „Ast“?|Gast|Zweig|Rinde","Reim-Spiel: Was reimt sich auf „Wald“?|kalt|Baum|Moos","Reim-Spiel: Was reimt sich auf „Berg“?|Zwerg|Tal|Gipfel","Reim-Spiel: Was reimt sich auf „Fluss“?|Nuss|Bach|See","Reim-Spiel: Was reimt sich auf „Meer“?|sehr|Strand|Welle","Reim-Spiel: Was reimt sich auf „Strand“?|Land|Sand|Muschel","Reim-Spiel: Was reimt sich auf „Welle“?|Quelle|Wasser|Schaum","Reim-Spiel: Was reimt sich auf „Wolke“?|Molke|Regen|Himmel","Reim-Spiel: Was reimt sich auf „Regen“?|Segen|Sturm|Wind","Reim-Spiel: Was reimt sich auf „Schnee“?|Klee|Frost|Eis","Reim-Spiel: Was reimt sich auf „Frost“?|Post|Kälte|Winter","Reim-Spiel: Was reimt sich auf „Sturm“?|Turm|Wind|Blitz","Reim-Spiel: Was reimt sich auf „Blitz“?|Witz|Donner|Regen","Reim-Spiel: Was reimt sich auf „Sonne“?|Tonne|Mond|Stern","Reim-Spiel: Was reimt sich auf „Tag“?|lag|Nacht|Morgen","Reim-Spiel: Was reimt sich auf „Jahr“?|klar|Monat|Woche","Reim-Spiel: Was reimt sich auf „Zeit“?|weit|Uhr|Stunde","Reim-Spiel: Was reimt sich auf „Uhr“?|Spur|Zeiger|Zahl","Reim-Spiel: Was reimt sich auf „Zahl“?|Wahl|Eins|Zwei","Reim-Spiel: Was reimt sich auf „Wort“?|Ort|Satz|Buch","Reim-Spiel: Was reimt sich auf „Satz“?|Platz|Wort|Punkt","Reim-Spiel: Was reimt sich auf „Lied“?|Glied|Ton|Musik","Reim-Spiel: Was reimt sich auf „Klang“?|lang|Ton|Laut"],"Buchstabe fehlt":["Buchstabe fehlt: S _ nne (am Himmel)|o|u|i","Buchstabe fehlt: B _ ll (zum Spielen)|a|o|u","Buchstabe fehlt: H _ nd (bellt)|u|o|i","Buchstabe fehlt: M _ us (kleines Tier)|a|i|e","Buchstabe fehlt: N _ st (im Baum)|e|u|o","Buchstabe fehlt: F _ sch (schwimmt)|i|e|a","Buchstabe fehlt: B _ um (im Wald)|a|o|u","Buchstabe fehlt: H _ us (zum Wohnen)|a|e|o","Buchstabe fehlt: T _ sch (Möbel)|i|e|a","Buchstabe fehlt: B _ ch (zum Lesen)|u|o|a","Buchstabe fehlt: L _ mpe (macht Licht)|a|e|o","Buchstabe fehlt: K _ tze (miaut)|a|o|e","Buchstabe fehlt: M _ nd (nachts am Himmel)|o|u|a","Buchstabe fehlt: R _ se (Blume)|o|u|i","Buchstabe fehlt: K _ nd (Mensch)|i|e|o","Buchstabe fehlt: B _ tt (zum Schlafen)|e|a|u","Buchstabe fehlt: H _ t (auf dem Kopf)|u|o|e","Buchstabe fehlt: G _ rten (mit Blumen)|a|o|u","Buchstabe fehlt: W _ ld (viele Bäume)|a|o|u","Buchstabe fehlt: B _ rne (süße Frucht)|i|e|a","Buchstabe fehlt: Bl _ me (wächst im Beet)|u|o|i","Buchstabe fehlt: S _ fa (zum Sitzen)|o|u|a","Buchstabe fehlt: T _ sse (für Kakao)|a|e|o","Buchstabe fehlt: H _ se (Kleidung)|o|u|i","Buchstabe fehlt: E _ te (schwimmt im Teich)|n|m|r","Buchstabe fehlt: I _ el (hat Stacheln)|g|k|t","Buchstabe fehlt: E _ el (graues Tier)|s|r|m","Buchstabe fehlt: Br _ t (zum Essen)|o|u|a","Buchstabe fehlt: B _ ot (fährt auf Wasser)|o|a|u","Buchstabe fehlt: St _ hl (zum Sitzen)|u|o|a","Buchstabe fehlt: N _ se (im Gesicht)|a|e|o","Buchstabe fehlt: A _ ge (zum Sehen)|u|o|i","Buchstabe fehlt: H _ nd (hat fünf Finger)|a|o|i","Buchstabe fehlt: F _ ß (am Bein)|u|o|a","Buchstabe fehlt: B _ in (zum Laufen)|e|a|o","Buchstabe fehlt: A _ fel (rote Frucht)|p|b|t","Buchstabe fehlt: T _ r (beim Fußball)|o|u|a","Buchstabe fehlt: U _ r (zeigt die Zeit)|h|r|l","Buchstabe fehlt: W _ l (riesiges Meerestier)|a|o|u","Buchstabe fehlt: B _ r (starkes Tier)|ä|ö|ü","Buchstabe fehlt: M _ tze (für den Winter)|ü|ö|ä","Buchstabe fehlt: H _ se (lange Ohren)|a|o|u","Buchstabe fehlt: B _ ene (macht Honig)|i|e|a","Buchstabe fehlt: R _ d (am Fahrrad)|a|o|u","Buchstabe fehlt: Z _ g (fährt auf Schienen)|u|o|a","Buchstabe fehlt: V _ gel (kann fliegen)|o|u|a","Buchstabe fehlt: Pf _ rd (reitet man)|e|a|i","Buchstabe fehlt: Sch _ h (am Fuß)|u|o|a","Buchstabe fehlt: T _ r (am Zimmer)|ü|ö|ä","Buchstabe fehlt: Bl _ tt (am Baum)|a|o|u","Buchstabe fehlt: K _ h (gibt Milch)|u|o|a","Buchstabe fehlt: Sch _ ff (auf dem Meer)|i|e|a","Buchstabe fehlt: Br _ ef (im Briefkasten)|i|e|a","Buchstabe fehlt: J _ cke (im Herbst)|a|e|o","Buchstabe fehlt: Kl _ id (Kleidung)|e|a|i","Buchstabe fehlt: St _ ft (zum Malen)|i|e|a","Buchstabe fehlt: W _ ese (grünes Gras)|i|e|a","Buchstabe fehlt: H _ ft (in der Schule)|e|a|i","Buchstabe fehlt: St _ rn (leuchtet nachts)|e|a|i","Buchstabe fehlt: T _ rte (zum Geburtstag)|o|u|a","Buchstabe fehlt: B _ rg (sehr hoch)|e|a|i","Buchstabe fehlt: Gl _ s (für Wasser)|a|o|u","Buchstabe fehlt: Fr _ sch (quakt)|o|u|a","Buchstabe fehlt: K _ rb (zum Tragen)|o|u|a","Buchstabe fehlt: P _ ppe (Spielzeug)|u|o|a"],"Der, die, das":{"1":["Kl.1 Artikel: ___ Haus|das|der|die","Kl.1 Artikel: ___ Hund|der|die|das","Kl.1 Artikel: ___ Blume|die|der|das","Kl.1 Artikel: ___ Kind|das|der|die","Kl.1 Artikel: ___ Tisch|der|die|das","Kl.1 Artikel: ___ Sonne|die|der|das","Kl.1 Artikel: ___ Apfel|der|die|das","Kl.1 Artikel: ___ Schule|die|der|das","Kl.1 Artikel: ___ Auto|das|der|die","Kl.1 Artikel: ___ Ball|der|die|das","Kl.1 Artikel: ___ Katze|die|der|das","Kl.1 Artikel: ___ Buch|das|der|die","Kl.1 Artikel: ___ Baum|der|die|das","Kl.1 Artikel: ___ Maus|die|der|das","Kl.1 Artikel: ___ Brot|das|der|die","Kl.1 Artikel: ___ Fisch|der|die|das","Kl.1 Artikel: ___ Lampe|die|der|das","Kl.1 Artikel: ___ Bett|das|der|die","Kl.1 Artikel: ___ Stuhl|der|die|das","Kl.1 Artikel: ___ Nase|die|der|das","Kl.1 Artikel: ___ Mond|der|die|das","Kl.1 Artikel: ___ Hose|die|der|das","Kl.1 Artikel: ___ Ei|das|der|die","Kl.1 Artikel: ___ Hut|der|die|das","Kl.1 Artikel: ___ Oma|die|der|das","Kl.1 Artikel: ___ Ohr|das|der|die","Kl.1 Artikel: ___ Opa|der|die|das","Kl.1 Artikel: ___ Uhr|die|der|das","Kl.1 Artikel: ___ Tor|das|der|die","Kl.1 Artikel: ___ Bär|der|die|das","Kl.1 Artikel: ___ Ente|die|der|das","Kl.1 Artikel: ___ Nest|das|der|die","Kl.1 Artikel: ___ Igel|der|die|das","Kl.1 Artikel: ___ Rose|die|der|das","Kl.1 Artikel: ___ Boot|das|der|die","Kl.1 Artikel: ___ Esel|der|die|das","Kl.1 Artikel: ___ Dose|die|der|das","Kl.1 Artikel: ___ Sofa|das|der|die","Kl.1 Artikel: ___ Wal|der|die|das","Kl.1 Artikel: ___ Tasse|die|der|das","Kl.1 Artikel: ___ Bein|das|der|die","Kl.1 Artikel: ___ Arm|der|die|das","Kl.1 Artikel: ___ Hand|die|der|das","Kl.1 Artikel: ___ Auge|das|der|die","Kl.1 Artikel: ___ Fuß|der|die|das","Kl.1 Artikel: ___ Mütze|die|der|das","Kl.1 Artikel: ___ Kino|das|der|die","Kl.1 Artikel: ___ Hase|der|die|das","Kl.1 Artikel: ___ Biene|die|der|das","Kl.1 Artikel: ___ Rad|das|der|die","Kl.1 Artikel: ___ Mund|der|die|das","Kl.1 Artikel: ___ Ziege|die|der|das","Kl.1 Artikel: ___ Eis|das|der|die","Kl.1 Artikel: ___ Hahn|der|die|das","Kl.1 Artikel: ___ Gans|die|der|das","Kl.1 Artikel: ___ Schaf|das|der|die","Kl.1 Artikel: ___ Wolf|der|die|das","Kl.1 Artikel: ___ Spinne|die|der|das","Kl.1 Artikel: ___ Huhn|das|der|die","Kl.1 Artikel: ___ Fuchs|der|die|das","Kl.1 Artikel: ___ Wolle|die|der|das","Kl.1 Artikel: ___ Heu|das|der|die","Kl.1 Artikel: ___ Teich|der|die|das","Kl.1 Artikel: ___ Raupe|die|der|das","Kl.1 Artikel: ___ Moos|das|der|die"],"2":["Kl.2 Artikel: ___ Fenster|das|der|die","Kl.2 Artikel: ___ Vogel|der|die|das","Kl.2 Artikel: ___ Brücke|die|der|das","Kl.2 Artikel: ___ Fahrrad|das|der|die","Kl.2 Artikel: ___ Zeitung|die|der|das","Kl.2 Artikel: ___ Garten|der|die|das","Kl.2 Artikel: ___ Birne|die|der|das","Kl.2 Artikel: ___ Pferd|das|der|die","Kl.2 Artikel: ___ Schuh|der|die|das","Kl.2 Artikel: ___ Tür|die|der|das","Kl.2 Artikel: ___ Blatt|das|der|die","Kl.2 Artikel: ___ Zug|der|die|das","Kl.2 Artikel: ___ Kuh|die|der|das","Kl.2 Artikel: ___ Schiff|das|der|die","Kl.2 Artikel: ___ Brief|der|die|das","Kl.2 Artikel: ___ Jacke|die|der|das","Kl.2 Artikel: ___ Kleid|das|der|die","Kl.2 Artikel: ___ Stift|der|die|das","Kl.2 Artikel: ___ Wiese|die|der|das","Kl.2 Artikel: ___ Heft|das|der|die","Kl.2 Artikel: ___ Stern|der|die|das","Kl.2 Artikel: ___ Torte|die|der|das","Kl.2 Artikel: ___ Berg|der|die|das","Kl.2 Artikel: ___ Kanne|die|der|das","Kl.2 Artikel: ___ Glas|das|der|die","Kl.2 Artikel: ___ Frosch|der|die|das","Kl.2 Artikel: ___ Kirsche|die|der|das","Kl.2 Artikel: ___ Korb|der|die|das","Kl.2 Artikel: ___ Puppe|die|der|das","Kl.2 Artikel: ___ Seil|das|der|die","Kl.2 Artikel: ___ Kopf|der|die|das","Kl.2 Artikel: ___ Nuss|die|der|das","Kl.2 Artikel: ___ Feld|das|der|die","Kl.2 Artikel: ___ Turm|der|die|das","Kl.2 Artikel: ___ Suppe|die|der|das","Kl.2 Artikel: ___ Zelt|das|der|die","Kl.2 Artikel: ___ Rock|der|die|das","Kl.2 Artikel: ___ Socke|die|der|das","Kl.2 Artikel: ___ Bild|das|der|die","Kl.2 Artikel: ___ Hammer|der|die|das","Kl.2 Artikel: ___ Decke|die|der|das","Kl.2 Artikel: ___ Lied|das|der|die","Kl.2 Artikel: ___ Kuchen|der|die|das","Kl.2 Artikel: ___ Kerze|die|der|das","Kl.2 Artikel: ___ Tier|das|der|die","Kl.2 Artikel: ___ Teller|der|die|das","Kl.2 Artikel: ___ Gabel|die|der|das","Kl.2 Artikel: ___ Kissen|das|der|die","Kl.2 Artikel: ___ Löffel|der|die|das","Kl.2 Artikel: ___ Fliege|die|der|das","Kl.2 Artikel: ___ Dach|das|der|die","Kl.2 Artikel: ___ Wald|der|die|das","Kl.2 Artikel: ___ Stadt|die|der|das","Kl.2 Artikel: ___ Dorf|das|der|die","Kl.2 Artikel: ___ Fluss|der|die|das","Kl.2 Artikel: ___ Schlüssel|der|die|das","Kl.2 Artikel: ___ Wolke|die|der|das","Kl.2 Artikel: ___ Messer|das|der|die","Kl.2 Artikel: ___ Zahn|der|die|das","Kl.2 Artikel: ___ Straße|die|der|das","Kl.2 Artikel: ___ Zimmer|das|der|die","Kl.2 Artikel: ___ Freund|der|die|das","Kl.2 Artikel: ___ Mutter|die|der|das","Kl.2 Artikel: ___ Geschenk|das|der|die","Kl.2 Artikel: ___ Vater|der|die|das"]},"Gegenteile":{"1":["Gegenteil von „groß“?|klein|lang|breit","Gegenteil von „alt (Haus)“?|neu|groß|kalt","Gegenteil von „kalt“?|warm|nass|hart","Gegenteil von „schnell“?|langsam|leise|kurz","Gegenteil von „hell“?|dunkel|bunt|laut","Gegenteil von „laut“?|leise|hell|schwach","Gegenteil von „voll“?|leer|schwer|offen","Gegenteil von „schwer“?|leicht|klein|dünn","Gegenteil von „nass“?|trocken|warm|sauber","Gegenteil von „hoch“?|tief|flach|nah","Gegenteil von „früh“?|spät|kurz|alt","Gegenteil von „offen“?|zu|leer|weit","Gegenteil von „stark“?|schwach|klein|leise","Gegenteil von „sauber“?|schmutzig|dunkel|nass","Gegenteil von „lang“?|kurz|breit|rund","Gegenteil von „dick“?|dünn|schwer|hart","Gegenteil von „hart“?|weich|glatt|rund","Gegenteil von „neu“?|alt|gut|hell","Gegenteil von „leer“?|voll|offen|weit","Gegenteil von „warm“?|kalt|nass|hart","Gegenteil von „Tag“?|Nacht|Abend|Licht","Gegenteil von „oben“?|unten|links|vorne","Gegenteil von „vorne“?|hinten|oben|rechts","Gegenteil von „links“?|rechts|oben|unten","Gegenteil von „gut“?|schlecht|klein|kurz","Gegenteil von „süß“?|sauer|warm|weich","Gegenteil von „froh“?|traurig|müde|leise","Gegenteil von „lieb“?|böse|klein|laut","Gegenteil von „ja“?|nein|oft|bald","Gegenteil von „viel“?|wenig|kurz|klein","Gegenteil von „nah“?|fern|hoch|breit","Gegenteil von „breit“?|schmal|kurz|tief","Gegenteil von „rund“?|eckig|glatt|weich","Gegenteil von „glatt“?|rau|rund|kalt","Gegenteil von „scharf“?|stumpf|hart|kurz","Gegenteil von „wach“?|müde|leise|kalt","Gegenteil von „reich“?|arm|klein|alt","Gegenteil von „gesund“?|krank|müde|alt","Gegenteil von „richtig“?|falsch|kurz|leer","Gegenteil von „weiß“?|schwarz|bunt|hell","Gegenteil von „innen“?|außen|oben|links","Gegenteil von „hier“?|dort|oben|früh","Gegenteil von „an“?|aus|auf|vor","Gegenteil von „mehr“?|weniger|länger|größer","Gegenteil von „immer“?|nie|oft|bald","Gegenteil von „alle“?|keiner|viele|manche","Gegenteil von „lachen“?|weinen|schlafen|rennen","Gegenteil von „gehen“?|stehen|laufen|springen","Gegenteil von „kommen“?|gehen|sehen|hören","Gegenteil von „geben“?|nehmen|legen|stellen","Gegenteil von „fragen“?|antworten|rufen|singen","Gegenteil von „öffnen“?|schließen|drücken|ziehen","Gegenteil von „finden“?|verlieren|suchen|holen","Gegenteil von „kaufen“?|verkaufen|zahlen|schenken","Gegenteil von „steigen“?|fallen|fliegen|laufen","Gegenteil von „drücken“?|ziehen|heben|tragen","Gegenteil von „werfen“?|fangen|rollen|schießen","Gegenteil von „heiß“?|eiskalt|warm|nass","Gegenteil von „jung“?|alt|klein|neu","Gegenteil von „dunkel“?|hell|bunt|grau","Gegenteil von „kurz“?|lang|dick|hoch","Gegenteil von „klein“?|groß|dick|breit","Gegenteil von „leise“?|laut|hell|schnell","Gegenteil von „langsam“?|schnell|hoch|weit","Gegenteil von „leicht“?|schwer|hart|dick"],"2":["Kl.2 Gegenteil von „freundlich“?|unfreundlich|traurig|müde","Kl.2 Gegenteil von „mutig“?|ängstlich|stark|laut","Kl.2 Gegenteil von „fleißig“?|faul|klug|schnell","Kl.2 Gegenteil von „klug“?|dumm|leise|klein","Kl.2 Gegenteil von „lustig“?|ernst|hell|warm","Kl.2 Gegenteil von „hungrig“?|satt|müde|kalt","Kl.2 Gegenteil von „schön“?|hässlich|dunkel|alt","Kl.2 Gegenteil von „teuer“?|billig|schwer|groß","Kl.2 Gegenteil von „eng“?|weit|kurz|tief","Kl.2 Gegenteil von „flach“?|steil|breit|rund","Kl.2 Gegenteil von „spitz“?|stumpf|glatt|hart","Kl.2 Gegenteil von „krumm“?|gerade|lang|breit","Kl.2 Gegenteil von „still“?|laut|hell|schnell","Kl.2 Gegenteil von „wild“?|zahm|stark|groß","Kl.2 Gegenteil von „bunt“?|grau|hell|klein","Kl.2 Gegenteil von „frisch“?|welk|kalt|nass","Kl.2 Gegenteil von „reif“?|unreif|süß|hart","Kl.2 Gegenteil von „trocken“?|nass|warm|hell","Kl.2 Gegenteil von „dünn“?|dick|lang|hoch","Kl.2 Gegenteil von „weich“?|hart|rund|kalt","Kl.2 Gegenteil von „spät“?|früh|kurz|alt","Kl.2 Gegenteil von „tief“?|flach|breit|nah","Kl.2 Gegenteil von „schwach“?|stark|groß|laut","Kl.2 Gegenteil von „schmutzig“?|sauber|hell|warm","Kl.2 Gegenteil von „traurig“?|fröhlich|müde|leise","Kl.2 Gegenteil von „falsch“?|richtig|kurz|leer","Kl.2 Gegenteil von „krank“?|gesund|stark|wach","Kl.2 Gegenteil von „müde“?|munter|leise|kalt","Kl.2 Gegenteil von „arm“?|reich|groß|alt","Kl.2 Gegenteil von „böse“?|lieb|klein|still","Kl.2 Gegenteil von „rau“?|glatt|hart|kalt","Kl.2 Gegenteil von „eckig“?|rund|breit|flach","Kl.2 Gegenteil von „schmal“?|breit|hoch|lang","Kl.2 Gegenteil von „stumpf“?|scharf|glatt|weich","Kl.2 Gegenteil von „fern“?|nah|hoch|weit","Kl.2 Gegenteil von „sauer“?|süß|heiß|nass","Kl.2 Gegenteil von „schlecht“?|gut|kurz|klein","Kl.2 Gegenteil von „hinten“?|vorne|oben|links","Kl.2 Gegenteil von „unten“?|oben|rechts|vorne","Kl.2 Gegenteil von „rechts“?|links|oben|unten","Kl.2 Gegenteil von „Nacht“?|Tag|Abend|Licht","Kl.2 Gegenteil von „Winter“?|Sommer|Herbst|Frost","Kl.2 Gegenteil von „Anfang“?|Ende|Mitte|Start","Kl.2 Gegenteil von „Freund“?|Feind|Nachbar|Gast","Kl.2 Gegenteil von „Gewinn“?|Verlust|Preis|Lohn","Kl.2 Gegenteil von „Frage“?|Antwort|Wort|Satz","Kl.2 Gegenteil von „Hitze“?|Kälte|Sonne|Feuer","Kl.2 Gegenteil von „Licht“?|Dunkelheit|Farbe|Glanz","Kl.2 Gegenteil von „Lärm“?|Stille|Musik|Ton","Kl.2 Gegenteil von „Wahrheit“?|Lüge|Geschichte|Märchen","Kl.2 Gegenteil von „wecken“?|einschlafen|träumen|ruhen","Kl.2 Gegenteil von „bauen“?|abreißen|malen|kleben","Kl.2 Gegenteil von „beginnen“?|enden|warten|bleiben","Kl.2 Gegenteil von „vergessen“?|erinnern|denken|wissen","Kl.2 Gegenteil von „gewinnen“?|verlieren|spielen|rennen","Kl.2 Gegenteil von „lernen“?|vergessen|lesen|schreiben","Kl.2 Gegenteil von „packen“?|auspacken|tragen|legen","Kl.2 Gegenteil von „binden“?|lösen|ziehen|halten","Kl.2 Gegenteil von „füllen“?|leeren|gießen|schütten","Kl.2 Gegenteil von „heizen“?|kühlen|brennen|wärmen","Kl.2 Gegenteil von „landen“?|starten|fliegen|fahren","Kl.2 Gegenteil von „sinken“?|steigen|schwimmen|tauchen","Kl.2 Gegenteil von „weinen“?|lachen|rufen|flüstern","Kl.2 Gegenteil von „schweigen“?|reden|hören|sehen","Kl.2 Gegenteil von „suchen“?|finden|fragen|zeigen"],"3":["Kl.3 Gegenteil von „pünktlich“?|unpünktlich|schnell|früh","Kl.3 Gegenteil von „ordentlich“?|unordentlich|sauber|klein","Kl.3 Gegenteil von „höflich“?|unhöflich|leise|nett","Kl.3 Gegenteil von „geduldig“?|ungeduldig|ruhig|langsam","Kl.3 Gegenteil von „ehrlich“?|unehrlich|klug|laut","Kl.3 Gegenteil von „vorsichtig“?|unvorsichtig|langsam|still","Kl.3 Gegenteil von „zufrieden“?|unzufrieden|froh|ruhig","Kl.3 Gegenteil von „glücklich“?|unglücklich|müde|hell","Kl.3 Gegenteil von „bekannt“?|unbekannt|groß|alt","Kl.3 Gegenteil von „wichtig“?|unwichtig|lang|schwer","Kl.3 Gegenteil von „möglich“?|unmöglich|leicht|neu","Kl.3 Gegenteil von „sicher“?|unsicher|stark|fest","Kl.3 Gegenteil von „bequem“?|unbequem|weich|warm","Kl.3 Gegenteil von „ruhig“?|unruhig|leise|still","Kl.3 Gegenteil von „klar“?|unklar|hell|glatt","Kl.3 Gegenteil von „gerecht“?|ungerecht|gut|wahr","Kl.3 Gegenteil von „genau“?|ungenau|kurz|klein","Kl.3 Gegenteil von „sichtbar“?|unsichtbar|hell|bunt","Kl.3 Gegenteil von „dankbar“?|undankbar|froh|lieb","Kl.3 Gegenteil von „sparsam“?|verschwenderisch|fleißig|klug","Kl.3 Gegenteil von „hilfsbereit“?|egoistisch|freundlich|stark","Kl.3 Gegenteil von „tapfer“?|feige|groß|laut","Kl.3 Gegenteil von „stolz“?|bescheiden|froh|klug","Kl.3 Gegenteil von „streng“?|mild|laut|hart","Kl.3 Gegenteil von „nett“?|gemein|leise|klein","Kl.3 Gegenteil von „echt“?|unecht|neu|teuer","Kl.3 Gegenteil von „wahr“?|unwahr|klug|lang","Kl.3 Gegenteil von „selten“?|häufig|wenig|kurz","Kl.3 Gegenteil von „oft“?|selten|immer|bald","Kl.3 Gegenteil von „drinnen“?|draußen|oben|hinten","Kl.3 Gegenteil von „bergauf“?|bergab|vorne|links","Kl.3 Gegenteil von „vorwärts“?|rückwärts|oben|rechts","Kl.3 Gegenteil von „aufwärts“?|abwärts|innen|nah","Kl.3 Gegenteil von „erlauben“?|verbieten|bitten|fragen","Kl.3 Gegenteil von „loben“?|tadeln|danken|helfen","Kl.3 Gegenteil von „helfen“?|stören|geben|zeigen","Kl.3 Gegenteil von „erinnern“?|vergessen|denken|lernen","Kl.3 Gegenteil von „lieben“?|hassen|mögen|hoffen","Kl.3 Gegenteil von „flüstern“?|schreien|reden|singen","Kl.3 Gegenteil von „sparen“?|verschwenden|kaufen|zahlen","Kl.3 Gegenteil von „bleiben“?|weggehen|stehen|warten","Kl.3 Gegenteil von „sammeln“?|verstreuen|ordnen|legen","Kl.3 Gegenteil von „verstecken“?|zeigen|suchen|halten","Kl.3 Gegenteil von „anfangen“?|aufhören|warten|bleiben","Kl.3 Gegenteil von „zuverlässig“?|unzuverlässig|fleißig|klug","Kl.3 Gegenteil von „aufmerksam“?|unaufmerksam|wach|ruhig","Kl.3 Gegenteil von „rücksichtsvoll“?|rücksichtslos|nett|still","Kl.3 Gegenteil von „erfolgreich“?|erfolglos|stark|schnell","Kl.3 Gegenteil von „sinnvoll“?|sinnlos|klug|wichtig","Kl.3 Gegenteil von „wertvoll“?|wertlos|teuer|neu","Kl.3 Gegenteil von „friedlich“?|unfriedlich|still|lieb","Kl.3 Gegenteil von „freiwillig“?|unfreiwillig|gern|oft","Kl.3 Gegenteil von „regelmäßig“?|unregelmäßig|oft|pünktlich","Kl.3 Gegenteil von „vollständig“?|unvollständig|ganz|voll","Kl.3 Gegenteil von „persönlich“?|unpersönlich|eigen|nah","Kl.3 Gegenteil von „natürlich“?|künstlich|echt|grün","Kl.3 Gegenteil von „modern“?|altmodisch|neu|bunt","Kl.3 Gegenteil von „aktiv“?|passiv|schnell|wach","Kl.3 Gegenteil von „positiv“?|negativ|gut|hell","Kl.3 Gegenteil von „öffentlich“?|privat|groß|bekannt","Kl.3 Gegenteil von „mündlich“?|schriftlich|laut|klar","Kl.3 Gegenteil von „einzeln“?|gemeinsam|allein|klein","Kl.3 Gegenteil von „plötzlich“?|allmählich|sofort|schnell","Kl.3 Gegenteil von „endlich“?|unendlich|kurz|spät","Kl.3 Gegenteil von „frei“?|gefangen|offen|weit"]},"Mehrzahl":["Mehrzahl: ein Hund, viele …|Hunde|Hunds|Hunden","Mehrzahl: eine Blume, viele …|Blumen|Blumes|Blümer","Mehrzahl: ein Auto, viele …|Autos|Autoen|Auter","Mehrzahl: eine Katze, viele …|Katzen|Katzes|Katzer","Mehrzahl: ein Tisch, viele …|Tische|Tischs|Tischer","Mehrzahl: ein Fisch, viele …|Fische|Fischs|Fischen","Mehrzahl: eine Tasche, viele …|Taschen|Tasches|Täschen","Mehrzahl: ein Stift, viele …|Stifte|Stifts|Stiften","Mehrzahl: eine Schule, viele …|Schulen|Schules|Schüler","Mehrzahl: ein Schuh, viele …|Schuhe|Schuhs|Schuher","Mehrzahl: eine Tür, viele …|Türen|Türs|Türe","Mehrzahl: ein Schiff, viele …|Schiffe|Schiffs|Schiffen","Mehrzahl: ein Brief, viele …|Briefe|Briefs|Briefen","Mehrzahl: eine Jacke, viele …|Jacken|Jackes|Jäcken","Mehrzahl: ein Heft, viele …|Hefte|Hefts|Heften","Mehrzahl: ein Stern, viele …|Sterne|Sterns|Sternen","Mehrzahl: eine Torte, viele …|Torten|Tortes|Törten","Mehrzahl: ein Berg, viele …|Berge|Bergs|Bergen","Mehrzahl: eine Kerze, viele …|Kerzen|Kerzes|Kerze","Mehrzahl: ein Zelt, viele …|Zelte|Zelts|Zelten","Mehrzahl: ein Kind, viele …|Kinder|Kinds|Kinde","Mehrzahl: ein Bild, viele …|Bilder|Bilds|Bilde","Mehrzahl: ein Feld, viele …|Felder|Felds|Felde","Mehrzahl: ein Kleid, viele …|Kleider|Kleids|Kleide","Mehrzahl: ein Lied, viele …|Lieder|Lieds|Liede","Mehrzahl: ein Ei, viele …|Eier|Eis|Eien","Mehrzahl: ein Nest, viele …|Nester|Nests|Neste","Mehrzahl: ein Brett, viele …|Bretter|Bretts|Brette","Mehrzahl: ein Licht, viele …|Lichter|Lichts|Lichte","Mehrzahl: ein Gesicht, viele …|Gesichter|Gesichts|Gesichte","Mehrzahl: ein Baum, viele …|Bäume|Baums|Baumen","Mehrzahl: eine Maus, viele …|Mäuse|Mausen|Mauses","Mehrzahl: ein Buch, viele …|Bücher|Buchen|Buchs","Mehrzahl: ein Haus, viele …|Häuser|Hausen|Hauser","Mehrzahl: ein Apfel, viele …|Äpfel|Apfels|Apfeln","Mehrzahl: ein Vogel, viele …|Vögel|Vogels|Vögeln","Mehrzahl: ein Zahn, viele …|Zähne|Zahns|Zahnen","Mehrzahl: eine Stadt, viele …|Städte|Stadten|Stadts","Mehrzahl: ein Ball, viele …|Bälle|Balls|Ballen","Mehrzahl: eine Hand, viele …|Hände|Hands|Handen","Mehrzahl: ein Fuß, viele …|Füße|Fußs|Fußen","Mehrzahl: ein Hut, viele …|Hüte|Huts|Huten","Mehrzahl: ein Stuhl, viele …|Stühle|Stuhls|Stuhlen","Mehrzahl: ein Rad, viele …|Räder|Rads|Raden","Mehrzahl: ein Garten, viele …|Gärten|Gartens|Gartenen","Mehrzahl: ein Blatt, viele …|Blätter|Blatts|Blatten","Mehrzahl: ein Zug, viele …|Züge|Zugs|Zugen","Mehrzahl: eine Kuh, viele …|Kühe|Kuhs|Kuhen","Mehrzahl: ein Glas, viele …|Gläser|Glass|Glasen","Mehrzahl: ein Frosch, viele …|Frösche|Froschs|Froschen","Mehrzahl: ein Korb, viele …|Körbe|Korbs|Korben","Mehrzahl: ein Kopf, viele …|Köpfe|Kopfs|Kopfen","Mehrzahl: eine Nuss, viele …|Nüsse|Nusss|Nussen","Mehrzahl: ein Turm, viele …|Türme|Turms|Turmen","Mehrzahl: ein Rock, viele …|Röcke|Rocks|Rocken","Mehrzahl: ein Dach, viele …|Dächer|Dachs|Dachen","Mehrzahl: ein Wald, viele …|Wälder|Walds|Walden","Mehrzahl: ein Dorf, viele …|Dörfer|Dorfs|Dorfen","Mehrzahl: ein Fluss, viele …|Flüsse|Flusss|Flussen","Mehrzahl: ein Fahrrad, viele …|Fahrräder|Fahrrads|Fahrraden","Mehrzahl: ein Schrank, viele …|Schränke|Schranks|Schranken","Mehrzahl: eine Bank (Sitz), viele …|Bänke|Banks|Banken","Mehrzahl: eine Nacht, viele …|Nächte|Nachts|Nachten","Mehrzahl: ein Museum, viele …|Museen|Museums|Museume","Mehrzahl: ein Kaktus, viele …|Kakteen|Kaktusse|Kaktusen"],"Nomen finden":["Finde das Nomen: Garten, laufen oder schön?|Garten|laufen|schön","Finde das Nomen: Lampe, hell oder lesen?|Lampe|hell|lesen","Finde das Nomen: Vogel, singen oder bunt?|Vogel|singen|bunt","Finde das Nomen: Schule, schnell oder rufen?|Schule|schnell|rufen","Finde das Nomen: Freude, froh oder lachen?|Freude|froh|lachen","Finde das Nomen: Winter, kalt oder frieren?|Winter|kalt|frieren","Finde das Nomen: Freund, nett oder spielen?|Freund|nett|spielen","Finde das Nomen: Musik, laut oder hören?|Musik|laut|hören","Finde das Nomen: Blume, rot oder wachsen?|Blume|rot|wachsen","Finde das Nomen: Traum, müde oder schlafen?|Traum|müde|schlafen","Finde das Nomen: Wasser, nass oder trinken?|Wasser|nass|trinken","Finde das Nomen: Berg, hoch oder klettern?|Berg|hoch|klettern","Finde das Nomen: Sonne, warm oder scheinen?|Sonne|warm|scheinen","Finde das Nomen: Regen, grau oder tropfen?|Regen|grau|tropfen","Finde das Nomen: Schnee, weiß oder schmelzen?|Schnee|weiß|schmelzen","Finde das Nomen: Wind, stark oder wehen?|Wind|stark|wehen","Finde das Nomen: Stern, klein oder funkeln?|Stern|klein|funkeln","Finde das Nomen: Apfel, süß oder beißen?|Apfel|süß|beißen","Finde das Nomen: Kuchen, lecker oder backen?|Kuchen|lecker|backen","Finde das Nomen: Suppe, heiß oder kochen?|Suppe|heiß|kochen","Finde das Nomen: Brot, frisch oder schneiden?|Brot|frisch|schneiden","Finde das Nomen: Hund, treu oder bellen?|Hund|treu|bellen","Finde das Nomen: Katze, weich oder schnurren?|Katze|weich|schnurren","Finde das Nomen: Pferd, schnell oder reiten?|Pferd|schnell|reiten","Finde das Nomen: Fisch, glatt oder schwimmen?|Fisch|glatt|schwimmen","Finde das Nomen: Frosch, grün oder hüpfen?|Frosch|grün|hüpfen","Finde das Nomen: Biene, fleißig oder summen?|Biene|fleißig|summen","Finde das Nomen: Buch, dick oder blättern?|Buch|dick|blättern","Finde das Nomen: Stift, spitz oder malen?|Stift|spitz|malen","Finde das Nomen: Heft, kariert oder schreiben?|Heft|kariert|schreiben","Finde das Nomen: Tisch, rund oder stehen?|Tisch|rund|stehen","Finde das Nomen: Stuhl, bequem oder sitzen?|Stuhl|bequem|sitzen","Finde das Nomen: Bett, gemütlich oder liegen?|Bett|gemütlich|liegen","Finde das Nomen: Tür, offen oder klopfen?|Tür|offen|klopfen","Finde das Nomen: Fenster, sauber oder putzen?|Fenster|sauber|putzen","Finde das Nomen: Auto, neu oder fahren?|Auto|neu|fahren","Finde das Nomen: Zug, lang oder rollen?|Zug|lang|rollen","Finde das Nomen: Schiff, groß oder segeln?|Schiff|groß|segeln","Finde das Nomen: Fahrrad, blau oder lenken?|Fahrrad|blau|lenken","Finde das Nomen: Brücke, alt oder bauen?|Brücke|alt|bauen","Finde das Nomen: Wald, dicht oder wandern?|Wald|dicht|wandern","Finde das Nomen: Wiese, grün oder mähen?|Wiese|grün|mähen","Finde das Nomen: Fluss, breit oder fließen?|Fluss|breit|fließen","Finde das Nomen: Stadt, lebendig oder besuchen?|Stadt|lebendig|besuchen","Finde das Nomen: Dorf, ruhig oder wohnen?|Dorf|ruhig|wohnen","Finde das Nomen: Kind, mutig oder turnen?|Kind|mutig|turnen","Finde das Nomen: Lehrer, klug oder erklären?|Lehrer|klug|erklären","Finde das Nomen: Bäcker, früh oder kneten?|Bäcker|früh|kneten","Finde das Nomen: Arzt, hilfsbereit oder heilen?|Arzt|hilfsbereit|heilen","Finde das Nomen: Maler, kreativ oder pinseln?|Maler|kreativ|pinseln","Finde das Nomen: Jacke, warm oder anziehen?|Jacke|warm|anziehen","Finde das Nomen: Schuh, fest oder binden?|Schuh|fest|binden","Finde das Nomen: Mütze, gestrickt oder tragen?|Mütze|gestrickt|tragen","Finde das Nomen: Kleid, festlich oder nähen?|Kleid|festlich|nähen","Finde das Nomen: Socke, bunt oder waschen?|Socke|bunt|waschen","Finde das Nomen: Trommel, laut oder schlagen?|Trommel|laut|schlagen","Finde das Nomen: Flöte, zart oder blasen?|Flöte|zart|blasen","Finde das Nomen: Lied, fröhlich oder trällern?|Lied|fröhlich|trällern","Finde das Nomen: Spiel, spannend oder gewinnen?|Spiel|spannend|gewinnen","Finde das Nomen: Rätsel, knifflig oder lösen?|Rätsel|knifflig|lösen","Finde das Nomen: Urlaub, sonnig oder reisen?|Urlaub|sonnig|reisen","Finde das Nomen: Geburtstag, besonders oder feiern?|Geburtstag|besonders|feiern","Finde das Nomen: Geschenk, verpackt oder schenken?|Geschenk|verpackt|schenken","Finde das Nomen: Brief, persönlich oder schicken?|Brief|persönlich|schicken","Finde das Nomen: Gedanke, klug oder denken?|Gedanke|klug|denken"],"Satzzeichen":["Satzzeichen: Wie alt bist du _|?|.|!","Satzzeichen: Ich spiele im Garten _|.|?|!","Satzzeichen: Pass auf _|!|?|,","Satzzeichen: Wo wohnst du _|?|.|!","Satzzeichen: Der Ball ist rot _|.|?|,","Satzzeichen: Komm schnell her _|!|?|.","Satzzeichen: Wann essen wir _|?|.|!","Satzzeichen: Die Sonne scheint _|.|?|!","Satzzeichen: Hilfe _|!|?|.","Satzzeichen: Magst du Äpfel _|?|.|!","Satzzeichen: Halt an _|!|?|.","Satzzeichen: Der Hund schläft _|.|?|!","Satzzeichen: Wer bist du _|?|.|!","Satzzeichen: Heute ist Dienstag _|.|?|!","Satzzeichen: Lauf nicht weg _|!|?|.","Satzzeichen: Was machst du da _|?|.|!","Satzzeichen: Mein Bruder malt _|.|?|!","Satzzeichen: Sei bitte still _|!|?|.","Satzzeichen: Wohin gehst du _|?|.|!","Satzzeichen: Oma backt Kekse _|.|?|!","Satzzeichen: Vorsicht, heiß _|!|?|.","Satzzeichen: Hast du Hunger _|?|.|!","Satzzeichen: Der Vogel fliegt _|.|?|!","Satzzeichen: Räum dein Zimmer auf _|!|?|.","Satzzeichen: Warum weinst du _|?|.|!","Satzzeichen: Im Park blühen Tulpen _|.|?|!","Satzzeichen: Mach das Fenster zu _|!|?|.","Satzzeichen: Wem gehört das Buch _|?|.|!","Satzzeichen: Wir fahren ans Meer _|.|?|!","Satzzeichen: Hör mir gut zu _|!|?|.","Satzzeichen: Kannst du schwimmen _|?|.|!","Satzzeichen: Die Katze jagt eine Maus _|.|?|!","Satzzeichen: Vergiss deinen Schirm nicht _|!|?|.","Satzzeichen: Wie spät ist es _|?|.|!","Satzzeichen: Am Himmel ziehen Wolken _|.|?|!","Satzzeichen: Bleib sofort stehen _|!|?|.","Satzzeichen: Welches Tier magst du _|?|.|!","Satzzeichen: Unser Klassenzimmer ist hell _|.|?|!","Satzzeichen: Schau mal nach oben _|!|?|.","Satzzeichen: Wann fährt der Bus ab _|?|.|!","Satzzeichen: Der Bäcker verkauft Brötchen _|.|?|!","Satzzeichen: Gib mir bitte den Stift _|!|?|.","Satzzeichen: Liest du gerne Comics _|?|.|!","Satzzeichen: Die Blätter fallen im Herbst _|.|?|!","Satzzeichen: Lies den Text laut vor _|!|?|.","Satzzeichen: Wie viele Kinder sind hier _|?|.|!","Satzzeichen: Im Sommer essen wir Eis _|.|?|!","Satzzeichen: Pass gut auf die Stufe auf _|!|?|.","Satzzeichen: Wo liegt dein Radiergummi _|?|.|!","Satzzeichen: Papa repariert das Fahrrad _|.|?|!","Satzzeichen: Steig bitte vorsichtig ein _|!|?|.","Satzzeichen: Warum ist der Himmel blau _|?|.|!","Satzzeichen: Meine Freundin wohnt nebenan _|.|?|!","Satzzeichen: Klopf bitte vor dem Eintreten _|!|?|.","Satzzeichen: Hast du das Lied gehört _|?|.|!","Satzzeichen: Die Feuerwehr kommt sehr schnell _|.|?|!","Satzzeichen: Schreib deinen Namen oben hin _|!|?|.","Satzzeichen: Wer hat die Tafel gewischt _|?|.|!","Satzzeichen: Am Sonntag besuchen wir Opa _|.|?|!","Satzzeichen: Spring nicht ins flache Wasser _|!|?|.","Satzzeichen: Welche Jahreszeit kommt nach dem Winter _|?|.|!","Satzzeichen: Das kleine Kätzchen trinkt Milch _|.|?|!","Satzzeichen: Hol bitte deinen Turnbeutel _|!|?|.","Satzzeichen: Wieso leuchten die Sterne nachts _|?|.|!","Satzzeichen: Alle Kinder freuen sich auf die Pause _|.|?|!"],"Umlaute ä, ö, ü":["Umlaut: ein Baum → viele B _ ume|ä|ö|ü","Umlaut: ein Vogel → viele V _ gel|ö|ä|ü","Umlaut: ein Buch → viele B _ cher|ü|ö|ä","Umlaut: ein Haus → viele H _ user|ä|ü|ö","Umlaut: ein Apfel → viele _ pfel|Ä|Ö|Ü","Umlaut: ein Frosch → viele Fr _ sche|ö|ä|ü","Umlaut: ein Kopf → viele K _ pfe|ö|ü|ä","Umlaut: eine Nuss → viele N _ sse|ü|ö|ä","Umlaut: ein Turm → viele T _ rme|ü|ä|ö","Umlaut: eine Hand → viele H _ nde|ä|ö|ü","Umlaut: ein Zahn → viele Z _ hne|ä|ü|ö","Umlaut: ein Rock → viele R _ cke|ö|ä|ü","Umlaut: eine Maus → viele M _ use|ä|ö|ü","Umlaut: ein Ball → viele B _ lle|ä|ö|ü","Umlaut: ein Hut → viele H _ te|ü|ö|ä","Umlaut: ein Fuß → viele F _ ße|ü|ö|ä","Umlaut: ein Stuhl → viele St _ hle|ü|ö|ä","Umlaut: ein Rad → viele R _ der|ä|ö|ü","Umlaut: ein Garten → viele G _ rten|ä|ö|ü","Umlaut: ein Blatt → viele Bl _ tter|ä|ö|ü","Umlaut: ein Zug → viele Z _ ge|ü|ö|ä","Umlaut: eine Kuh → viele K _ he|ü|ö|ä","Umlaut: ein Glas → viele Gl _ ser|ä|ö|ü","Umlaut: ein Korb → viele K _ rbe|ö|ä|ü","Umlaut: ein Dach → viele D _ cher|ä|ö|ü","Umlaut: ein Wald → viele W _ lder|ä|ö|ü","Umlaut: ein Dorf → viele D _ rfer|ö|ä|ü","Umlaut: ein Fluss → viele Fl _ sse|ü|ö|ä","Umlaut: ein Schrank → viele Schr _ nke|ä|ö|ü","Umlaut: eine Stadt → viele St _ dte|ä|ö|ü","Umlaut: eine Nacht → viele N _ chte|ä|ö|ü","Umlaut: eine Wand → viele W _ nde|ä|ö|ü","Umlaut: ein Land → viele L _ nder|ä|ö|ü","Umlaut: ein Hammer → viele H _ mmer|ä|ö|ü","Umlaut: ein Bruder → viele Br _ der|ü|ö|ä","Umlaut: eine Mutter → viele M _ tter|ü|ö|ä","Umlaut: ein Vater → viele V _ ter|ä|ö|ü","Umlaut: ein Topf → viele T _ pfe|ö|ä|ü","Umlaut: ein Knopf → viele Kn _ pfe|ö|ä|ü","Umlaut: ein Zopf → viele Z _ pfe|ö|ä|ü","Umlaut: ein Wolf → viele W _ lfe|ö|ä|ü","Umlaut: ein Fuchs → viele F _ chse|ü|ö|ä","Umlaut: ein Wurm → viele W _ rmer|ü|ö|ä","Umlaut: ein Sturm → viele St _ rme|ü|ö|ä","Umlaut: ein Traum → viele Tr _ ume|ä|ö|ü","Umlaut: groß → gr _ ßer|ö|ä|ü","Umlaut: alt → _ lter|ä|ö|ü","Umlaut: kalt → k _ lter|ä|ö|ü","Umlaut: warm → w _ rmer|ä|ö|ü","Umlaut: jung → j _ nger|ü|ö|ä","Umlaut: klug → kl _ ger|ü|ö|ä","Umlaut: stark → st _ rker|ä|ö|ü","Umlaut: lang → l _ nger|ä|ö|ü","Umlaut: kurz → k _ rzer|ü|ö|ä","Umlaut: hoch → h _ her|ö|ä|ü","Umlaut: ich fahre → er f _ hrt|ä|ö|ü","Umlaut: ich laufe → er l _ uft|ä|ö|ü","Umlaut: ich schlafe → er schl _ ft|ä|ö|ü","Umlaut: ich trage → er tr _ gt|ä|ö|ü","Umlaut: ich backe → der B _ cker|ä|ö|ü","Umlaut: die Kraft → kr _ ftig|ä|ö|ü","Umlaut: die Gefahr → gef _ hrlich|ä|ö|ü","Umlaut: die Kunst → K _ nstler|ü|ö|ä","Umlaut: die Form → f _ rmig|ö|ä|ü","Umlaut: der Grund → gr _ ndlich|ü|ö|ä"],"Wortarten":["Wortart von „rennen“?|Verb|Nomen|Adjektiv","Wortart von „leise“?|Adjektiv|Verb|Nomen","Wortart von „Fenster“?|Nomen|Verb|Adjektiv","Wortart von „schreiben“?|Verb|Adjektiv|Nomen","Wortart von „mutig“?|Adjektiv|Nomen|Verb","Wortart von „Freundschaft“?|Nomen|Verb|Adjektiv","Wortart von „klettern“?|Verb|Nomen|Adjektiv","Wortart von „sonnig“?|Adjektiv|Verb|Nomen","Wortart von „Brücke“?|Nomen|Adjektiv|Verb","Wortart von „lachen“?|Verb|Nomen|Adjektiv","Wortart von „bunt“?|Adjektiv|Verb|Nomen","Wortart von „Wolke“?|Nomen|Verb|Adjektiv","Wortart von „schwimmen“?|Verb|Nomen|Adjektiv","Wortart von „freundlich“?|Adjektiv|Nomen|Verb","Wortart von „Abenteuer“?|Nomen|Verb|Adjektiv","Wortart von „wandern“?|Verb|Adjektiv|Nomen","Wortart von „gemütlich“?|Adjektiv|Verb|Nomen","Wortart von „Geschenk“?|Nomen|Verb|Adjektiv","Wortart von „flüstern“?|Verb|Nomen|Adjektiv","Wortart von „vorsichtig“?|Adjektiv|Verb|Nomen","Wortart von „Gewitter“?|Nomen|Adjektiv|Verb","Wortart von „beobachten“?|Verb|Nomen|Adjektiv","Wortart von „neugierig“?|Adjektiv|Verb|Nomen","Wortart von „Schlüssel“?|Nomen|Verb|Adjektiv","Wortart von „entdecken“?|Verb|Adjektiv|Nomen","Wortart von „pünktlich“?|Adjektiv|Nomen|Verb","Wortart von „Gebirge“?|Nomen|Verb|Adjektiv","Wortart von „erklären“?|Verb|Nomen|Adjektiv","Wortart von „geduldig“?|Adjektiv|Verb|Nomen","Wortart von „Erlebnis“?|Nomen|Adjektiv|Verb","Wortart von „basteln“?|Verb|Nomen|Adjektiv","Wortart von „fleißig“?|Adjektiv|Verb|Nomen","Wortart von „Küste“?|Nomen|Verb|Adjektiv","Wortart von „träumen“?|Verb|Adjektiv|Nomen","Wortart von „ehrlich“?|Adjektiv|Nomen|Verb","Wortart von „Hoffnung“?|Nomen|Verb|Adjektiv","Wortart von „sammeln“?|Verb|Nomen|Adjektiv","Wortart von „höflich“?|Adjektiv|Verb|Nomen","Wortart von „Wahrheit“?|Nomen|Adjektiv|Verb","Wortart von „rechnen“?|Verb|Nomen|Adjektiv","Wortart von „ordentlich“?|Adjektiv|Verb|Nomen","Wortart von „Möglichkeit“?|Nomen|Verb|Adjektiv","Wortart von „zeichnen“?|Verb|Adjektiv|Nomen","Wortart von „dankbar“?|Adjektiv|Nomen|Verb","Wortart von „Gesundheit“?|Nomen|Verb|Adjektiv","Wortart von „tauschen“?|Verb|Nomen|Adjektiv","Wortart von „tapfer“?|Adjektiv|Verb|Nomen","Wortart von „Freiheit“?|Nomen|Adjektiv|Verb","Wortart von „schleichen“?|Verb|Nomen|Adjektiv","Wortart von „sparsam“?|Adjektiv|Verb|Nomen","Wortart von „Übung“?|Nomen|Verb|Adjektiv","Wortart von „jubeln“?|Verb|Adjektiv|Nomen","Wortart von „hilfsbereit“?|Adjektiv|Nomen|Verb","Wortart von „Dunkelheit“?|Nomen|Verb|Adjektiv","Wortart von „staunen“?|Verb|Nomen|Adjektiv","Wortart von „zuverlässig“?|Adjektiv|Verb|Nomen","Wortart von „Kreativität“?|Nomen|Adjektiv|Verb","Wortart von „erfinden“?|Verb|Nomen|Adjektiv","Wortart von „verantwortlich“?|Adjektiv|Verb|Nomen","Wortart von „Fantasie“?|Nomen|Verb|Adjektiv","Wortart von „er“?|Pronomen|Verb|Adjektiv","Wortart von „wir“?|Pronomen|Nomen|Adjektiv","Wortart von „ihr“?|Pronomen|Artikel|Verb","Wortart von „unsere“?|Pronomen|Verb|Adjektiv","Wortart von „mein“?|Pronomen|Verb|Nomen"],"Vergangenheit":["Präteritum: Heute gehe ich. Gestern … ich.|ging|gehte|gang","Präteritum: Heute sehe ich. Gestern … ich.|sah|sehte|säh","Präteritum: Heute esse ich. Gestern … ich.|aß|esste|isste","Präteritum: Heute komme ich. Gestern … ich.|kam|kommte|käme","Präteritum: Heute laufe ich. Gestern … ich.|lief|laufte|läufte","Präteritum: Heute lese ich. Gestern … ich.|las|leste|lies","Präteritum: Heute trinke ich. Gestern … ich.|trank|trinkte|trunk","Präteritum: Heute singe ich. Gestern … ich.|sang|singte|sung","Präteritum: Heute schlafe ich. Gestern … ich.|schlief|schlafte|schlaf","Präteritum: Heute schreibe ich. Gestern … ich.|schrieb|schreibte|schrub","Präteritum: Heute finde ich. Gestern … ich.|fand|findete|fund","Präteritum: Heute spreche ich. Gestern … ich.|sprach|sprechte|spruche","Präteritum: Heute fahre ich. Gestern … ich.|fuhr|fahrte|fährte","Präteritum: Heute trage ich. Gestern … ich.|trug|tragte|trägte","Präteritum: Heute gebe ich. Gestern … ich.|gab|gebte|gäbte","Präteritum: Heute nehme ich. Gestern … ich.|nahm|nehmte|nimmte","Präteritum: Heute helfe ich. Gestern … ich.|half|helfte|hilfte","Präteritum: Heute werfe ich. Gestern … ich.|warf|werfte|wurfe","Präteritum: Heute treffe ich. Gestern … ich.|traf|treffte|truff","Präteritum: Heute breche ich. Gestern … ich.|brach|brechte|bruch","Präteritum: Heute stehe ich. Gestern … ich.|stand|stehte|stund","Präteritum: Heute liege ich. Gestern … ich.|lag|liegte|lug","Präteritum: Heute sitze ich. Gestern … ich.|saß|sitzte|säß","Präteritum: Heute springe ich. Gestern … ich.|sprang|springte|sprung","Präteritum: Heute schwimme ich. Gestern … ich.|schwamm|schwimmte|schwumm","Präteritum: Heute fliege ich. Gestern … ich.|flog|fliegte|flug","Präteritum: Heute ziehe ich. Gestern … ich.|zog|ziehte|zug","Präteritum: Heute biete ich. Gestern … ich.|bot|bietete|but","Präteritum: Heute gieße ich. Gestern … ich.|goss|gießte|guss","Präteritum: Heute schließe ich. Gestern … ich.|schloss|schließte|schluss","Präteritum: Heute schieße ich. Gestern … ich.|schoss|schießte|schuss","Präteritum: Heute fließe ich. Gestern … ich.|floss|fließte|fluss","Präteritum: Heute rieche ich. Gestern … ich.|roch|riechte|ruch","Präteritum: Heute krieche ich. Gestern … ich.|kroch|kriechte|kruch","Präteritum: Heute friere ich. Gestern … ich.|fror|frierte|frur","Präteritum: Heute verliere ich. Gestern … ich.|verlor|verlierte|verlur","Präteritum: Heute rufe ich. Gestern … ich.|rief|rufte|ruf","Präteritum: Heute halte ich. Gestern … ich.|hielt|haltete|hult","Präteritum: Heute falle ich. Gestern … ich.|fiel|fallte|full","Präteritum: Heute lasse ich. Gestern … ich.|ließ|lasste|lass","Präteritum: Heute schneide ich. Gestern … ich.|schnitt|schneidete|schnatt","Präteritum: Heute leide ich. Gestern … ich.|litt|leidete|latt","Präteritum: Heute reite ich. Gestern … ich.|ritt|reitete|ratt","Präteritum: Heute streite ich. Gestern … ich.|stritt|streitete|stratt","Präteritum: Heute gleite ich. Gestern … ich.|glitt|gleitete|glatt","Präteritum: Heute bleibe ich. Gestern … ich.|blieb|bleibte|blub","Präteritum: Heute treibe ich. Gestern … ich.|trieb|treibte|trub","Präteritum: Heute scheine ich. Gestern … ich.|schien|scheinte|schun","Präteritum: Heute steige ich. Gestern … ich.|stieg|steigte|stug","Präteritum: Heute schweige ich. Gestern … ich.|schwieg|schweigte|schwug","Präteritum: Heute denke ich. Gestern … ich.|dachte|denkte|dunk","Präteritum: Heute bringe ich. Gestern … ich.|brachte|bringte|brung","Präteritum: Heute kenne ich. Gestern … ich.|kannte|kennte|kunnte","Präteritum: Heute nenne ich. Gestern … ich.|nannte|nennte|nunnte","Präteritum: Heute renne ich. Gestern … ich.|rannte|rennte|runnte","Präteritum: Heute brenne ich. Gestern … ich.|brannte|brennte|brunnte","Präteritum: Heute weiß ich. Gestern … ich.|wusste|weißte|wasste","Präteritum: Heute bin ich. Gestern … ich.|war|binte|wese","Präteritum: Heute habe ich. Gestern … ich.|hatte|habte|hätte","Präteritum: Heute werde ich. Gestern … ich.|wurde|werdete|ward","Präteritum: Heute beginne ich. Gestern … ich.|begann|beginnte|begunn","Präteritum: Heute gewinne ich. Gestern … ich.|gewann|gewinnte|gewunn","Präteritum: Heute grabe ich. Gestern … ich.|grub|grabte|grüb","Präteritum: Heute schlage ich. Gestern … ich.|schlug|schlagte|schlüg","Präteritum: Heute wasche ich. Gestern … ich.|wusch|waschte|wüsch"],"ie oder i":["ie oder i? B_ne (Insekt)|ie|i|ih","ie oder i? T_ger (Raubkatze)|i|ie|ih","ie oder i? Br_f (Post)|ie|i|ih","ie oder i? W_se (Gras)|ie|i|ih","ie oder i? K_no (Filme)|i|ie|ih","ie oder i? L_d (Musik)|ie|i|ih","ie oder i? T_r (Lebewesen)|ie|i|ih","ie oder i? Sp_l (Spaß)|ie|i|ih","ie oder i? K_nd (Mensch)|i|ie|ih","ie oder i? F_sch (im Wasser)|i|ie|ih","ie oder i? fl_gen (wie ein Vogel)|ie|i|ih","ie oder i? s_ben (Zahl 7)|ie|i|ih","ie oder i? B_rne (Obst)|i|ie|ih","ie oder i? K_rsche (Obst)|i|ie|ih","ie oder i? Fl_ge (Insekt)|ie|i|ih","ie oder i? K_ssen (auf dem Bett)|i|ie|ih","ie oder i? Sp_gel (zeigt dein Bild)|ie|i|ih","ie oder i? W_nter (kalte Jahreszeit)|i|ie|ih","ie oder i? R_nde (am Baum)|i|ie|ih","ie oder i? Z_ge (Tier)|ie|i|ih","ie oder i? Kn_ (am Bein)|ie|i|ih","ie oder i? R_se (sehr groß)|ie|i|ih","ie oder i? St_fel (Schuh)|ie|i|ih","ie oder i? Z_l (am Ende)|ie|i|ih","ie oder i? D_b (stiehlt)|ie|i|ih","ie oder i? B_ber (baut Dämme)|i|ie|ih","ie oder i? _gel (hat Stacheln)|I|Ie|Ih","ie oder i? P_nsel (zum Malen)|i|ie|ih","ie oder i? R_tter (auf der Burg)|i|ie|ih","ie oder i? Schl_tten (im Schnee)|i|ie|ih","ie oder i? F_ber (wenn man krank ist)|ie|i|ih","ie oder i? Fr_den (kein Krieg)|ie|i|ih","ie oder i? K_fer (Nadelbaum)|ie|i|ih","ie oder i? M_te (für die Wohnung)|ie|i|ih","ie oder i? N_re (im Körper)|ie|i|ih","ie oder i? P_zza (Essen)|i|ie|ih","ie oder i? L_ter (Flüssigkeit)|i|ie|ih","ie oder i? G_raffe (langer Hals)|i|ie|ih","ie oder i? Krokod_l (Reptil)|i|ie|ih","ie oder i? P_nguin (im Eis)|i|ie|ih","ie oder i? V_r (Zahl 4)|ie|i|ih","ie oder i? v_l (große Menge)|ie|i|ih","ie oder i? l_b (nett)|ie|i|ih","ie oder i? t_f (nicht flach)|ie|i|ih","ie oder i? sch_f (nicht gerade)|ie|i|ih","ie oder i? z_hen (nicht drücken)|ie|i|ih","ie oder i? g_ßen (Blumen)|ie|i|ih","ie oder i? schl_ßen (Tür)|ie|i|ih","ie oder i? fr_ren (bei Kälte)|ie|i|ih","ie oder i? verl_ren (nicht gewinnen)|ie|i|ih","ie oder i? b_ten (anbieten)|ie|i|ih","ie oder i? r_chen (mit der Nase)|ie|i|ih","ie oder i? kr_chen (wie eine Raupe)|ie|i|ih","ie oder i? fl_ßen (wie ein Fluss)|ie|i|ih","ie oder i? l_gen (im Bett)|ie|i|ih","ie oder i? w_der (noch einmal)|ie|i|ih","ie oder i? Pr_ma (sehr gut)|i|ie|ih","ie oder i? M_nute (60 Sekunden)|i|ie|ih","ie oder i? K_lometer (1000 Meter)|i|ie|ih","ie oder i? Mus_k (Töne)|i|ie|ih","ie oder i? Pap_r (zum Schreiben)|ie|i|ih","ie oder i? Klav_r (Instrument)|ie|i|ih","ie oder i? Turn_r (Wettkampf)|ie|i|ih","ie oder i? Spaz_rgang (im Park)|ie|i|ih","ie oder i? Prob_ren (testen)|ie|i|ih"],"ck, tz, k oder z":["ck, tz, k oder z? Ba_en (Brot)|ck|k|kk","ck, tz, k oder z? Ka_e (Tier)|tz|z|zz","ck, tz, k oder z? Ja_e (Kleidung)|ck|k|kk","ck, tz, k oder z? Pil_ (im Wald)|z|tz|zz","ck, tz, k oder z? Ban_ (zum Sitzen)|k|ck|kk","ck, tz, k oder z? So_e (am Fuß)|ck|k|kk","ck, tz, k oder z? Mü_e (auf dem Kopf)|tz|z|zz","ck, tz, k oder z? Brü_e (über Fluss)|ck|k|kk","ck, tz, k oder z? Plä_chen (Gebäck)|tz|z|zz","ck, tz, k oder z? Schran_ (Möbel)|k|ck|kk","ck, tz, k oder z? Her_ (schlägt)|z|tz|zz","ck, tz, k oder z? Wol_e (am Himmel)|k|ck|kk","ck, tz, k oder z? De_e (wärmt)|ck|k|kk","ck, tz, k oder z? Bä_er (backt Brot)|ck|k|kk","ck, tz, k oder z? Zu_er (süß)|ck|k|kk","ck, tz, k oder z? Sa_ (Beutel)|ck|k|kk","ck, tz, k oder z? Ro_ (Kleidung)|ck|k|kk","ck, tz, k oder z? Sto_ (aus Holz)|ck|k|kk","ck, tz, k oder z? Glo_e (läutet)|ck|k|kk","ck, tz, k oder z? Flo_e (Schnee)|ck|k|kk","ck, tz, k oder z? Stü_ (Teil)|ck|k|kk","ck, tz, k oder z? Glü_ (Freude)|ck|k|kk","ck, tz, k oder z? Rü_en (Körperteil)|ck|k|kk","ck, tz, k oder z? Drü_en (Knopf)|ck|k|kk","ck, tz, k oder z? Pflü_en (Blumen)|ck|k|kk","ck, tz, k oder z? Schmü_en (Baum)|ck|k|kk","ck, tz, k oder z? Bli_ (schauen)|ck|k|kk","ck, tz, k oder z? Ni_en (Kopf)|ck|k|kk","ck, tz, k oder z? Stri_en (Wolle)|ck|k|kk","ck, tz, k oder z? Fli_en (reparieren)|ck|k|kk","ck, tz, k oder z? Pla_ (Raum)|tz|z|zz","ck, tz, k oder z? Sa_ (Wörter)|tz|z|zz","ck, tz, k oder z? Scha_ (Gold)|tz|z|zz","ck, tz, k oder z? Ne_ (Spinne)|tz|z|zz","ck, tz, k oder z? Wi_ (lustig)|tz|z|zz","ck, tz, k oder z? Bli_ (Gewitter)|tz|z|zz","ck, tz, k oder z? Si_en (auf Stuhl)|tz|z|zz","ck, tz, k oder z? Pu_en (sauber)|tz|z|zz","ck, tz, k oder z? Kra_en (juckt)|tz|z|zz","ck, tz, k oder z? Hi_e (sehr warm)|tz|z|zz","ck, tz, k oder z? Spi_e (scharf)|tz|z|zz","ck, tz, k oder z? Schü_en (helfen)|tz|z|zz","ck, tz, k oder z? Stü_en (halten)|tz|z|zz","ck, tz, k oder z? Nü_lich (hilfreich)|tz|z|zz","ck, tz, k oder z? Plö_lich (auf einmal)|tz|z|zz","ck, tz, k oder z? Tan_en (Musik)|z|tz|zz","ck, tz, k oder z? Pflan_e (grün)|z|tz|zz","ck, tz, k oder z? Gren_e (Linie)|z|tz|zz","ck, tz, k oder z? Ker_e (Licht)|z|tz|zz","ck, tz, k oder z? Schmer_ (tut weh)|z|tz|zz","ck, tz, k oder z? Hol_ (vom Baum)|z|tz|zz","ck, tz, k oder z? Sal_ (Gewürz)|z|tz|zz","ck, tz, k oder z? Stol_ (froh über Leistung)|z|tz|zz","ck, tz, k oder z? Kur_ (nicht lang)|z|tz|zz","ck, tz, k oder z? Schwar_ (Farbe)|z|tz|zz","ck, tz, k oder z? Dan_ (bitte/danke)|k|ck|kk","ck, tz, k oder z? Kran_ (nicht gesund)|k|ck|kk","ck, tz, k oder z? Trin_en (Wasser)|k|ck|kk","ck, tz, k oder z? Den_en (im Kopf)|k|ck|kk","ck, tz, k oder z? Len_en (Fahrrad)|k|ck|kk","ck, tz, k oder z? Star_ (kräftig)|k|ck|kk","ck, tz, k oder z? Mar_t (Einkaufen)|k|ck|kk","ck, tz, k oder z? Wer_zeug (Hammer)|k|ck|kk","ck, tz, k oder z? Par_ (Bäume)|k|ck|kk","ck, tz, k oder z? Pa_et (Postsendung)|k|ck|kk"],"Zusammengesetzte Nomen":{"3":["Kl.3 Nomen verbinden: Haus + Tür = ?|die Haustür|der Haustür|das Haustür","Kl.3 Nomen verbinden: Schule + Bus = ?|der Schulbus|die Schulbus|das Schulbus","Kl.3 Nomen verbinden: Sonne + Blume = ?|die Sonnenblume|der Sonnenblume|das Sonnenblume","Kl.3 Nomen verbinden: Baum + Haus = ?|das Baumhaus|der Baumhaus|die Baumhaus","Kl.3 Nomen verbinden: Zahn + Bürste = ?|die Zahnbürste|der Zahnbürste|das Zahnbürste","Kl.3 Nomen verbinden: Fuß + Ball = ?|der Fußball|die Fußball|das Fußball","Kl.3 Nomen verbinden: Regen + Bogen = ?|der Regenbogen|die Regenbogen|das Regenbogen","Kl.3 Nomen verbinden: Hand + Schuh = ?|der Handschuh|die Handschuh|das Handschuh","Kl.3 Nomen verbinden: Schnee + Mann = ?|der Schneemann|die Schneemann|das Schneemann","Kl.3 Nomen verbinden: Buch + Laden = ?|der Buchladen|die Buchladen|das Buchladen","Kl.3 Nomen verbinden: Apfel + Baum = ?|der Apfelbaum|die Apfelbaum|das Apfelbaum","Kl.3 Nomen verbinden: Blumen + Topf = ?|der Blumentopf|die Blumentopf|das Blumentopf","Kl.3 Nomen verbinden: Kinder + Zimmer = ?|das Kinderzimmer|der Kinderzimmer|die Kinderzimmer","Kl.3 Nomen verbinden: Sonnen + Brille = ?|die Sonnenbrille|der Sonnenbrille|das Sonnenbrille","Kl.3 Nomen verbinden: Regen + Schirm = ?|der Regenschirm|die Regenschirm|das Regenschirm","Kl.3 Nomen verbinden: Schul + Hof = ?|der Schulhof|die Schulhof|das Schulhof","Kl.3 Nomen verbinden: Bade + Wanne = ?|die Badewanne|der Badewanne|das Badewanne","Kl.3 Nomen verbinden: Taschen + Lampe = ?|die Taschenlampe|der Taschenlampe|das Taschenlampe","Kl.3 Nomen verbinden: Spiel + Platz = ?|der Spielplatz|die Spielplatz|das Spielplatz","Kl.3 Nomen verbinden: Koch + Topf = ?|der Kochtopf|die Kochtopf|das Kochtopf","Kl.3 Nomen verbinden: Lese + Buch = ?|das Lesebuch|der Lesebuch|die Lesebuch","Kl.3 Nomen verbinden: Schreib + Tisch = ?|der Schreibtisch|die Schreibtisch|das Schreibtisch","Kl.3 Nomen verbinden: Lauf + Schuh = ?|der Laufschuh|die Laufschuh|das Laufschuh","Kl.3 Nomen verbinden: Mal + Kasten = ?|der Malkasten|die Malkasten|das Malkasten","Kl.3 Nomen verbinden: Frage + Zeichen = ?|das Fragezeichen|der Fragezeichen|die Fragezeichen","Kl.3 Nomen verbinden: Geburtstags + Kuchen = ?|der Geburtstagskuchen|die Geburtstagskuchen|das Geburtstagskuchen","Kl.3 Nomen verbinden: Kranken + Wagen = ?|der Krankenwagen|die Krankenwagen|das Krankenwagen","Kl.3 Nomen verbinden: Polizei + Auto = ?|das Polizeiauto|der Polizeiauto|die Polizeiauto","Kl.3 Nomen verbinden: Feuer + Wehr = ?|die Feuerwehr|der Feuerwehr|das Feuerwehr","Kl.3 Nomen verbinden: Brief + Kasten = ?|der Briefkasten|die Briefkasten|das Briefkasten","Kl.3 Nomen verbinden: Haustür + Schlüssel = ?|der Haustürschlüssel|die Haustürschlüssel|das Haustürschlüssel","Kl.3 Nomen verbinden: Fenster + Brett = ?|das Fensterbrett|der Fensterbrett|die Fensterbrett","Kl.3 Nomen verbinden: Bett + Decke = ?|die Bettdecke|der Bettdecke|das Bettdecke","Kl.3 Nomen verbinden: Kopf + Kissen = ?|das Kopfkissen|der Kopfkissen|die Kopfkissen","Kl.3 Nomen verbinden: Tee + Kanne = ?|die Teekanne|der Teekanne|das Teekanne","Kl.3 Nomen verbinden: Kaffee + Tasse = ?|die Kaffeetasse|der Kaffeetasse|das Kaffeetasse","Kl.3 Nomen verbinden: Suppen + Löffel = ?|der Suppenlöffel|die Suppenlöffel|das Suppenlöffel","Kl.3 Nomen verbinden: Brot + Messer = ?|das Brotmesser|der Brotmesser|die Brotmesser","Kl.3 Nomen verbinden: Tisch + Tuch = ?|das Tischtuch|der Tischtuch|die Tischtuch","Kl.3 Nomen verbinden: Wand + Uhr = ?|die Wanduhr|der Wanduhr|das Wanduhr","Kl.3 Nomen verbinden: Armband + Uhr = ?|die Armbanduhr|der Armbanduhr|das Armbanduhr","Kl.3 Nomen verbinden: Radier + Gummi = ?|der Radiergummi|die Radiergummi|das Radiergummi","Kl.3 Nomen verbinden: Blei + Stift = ?|der Bleistift|die Bleistift|das Bleistift","Kl.3 Nomen verbinden: Bunt + Stift = ?|der Buntstift|die Buntstift|das Buntstift","Kl.3 Nomen verbinden: Füll + Feder = ?|die Füllfeder|der Füllfeder|das Füllfeder","Kl.3 Nomen verbinden: Turn + Beutel = ?|der Turnbeutel|die Turnbeutel|das Turnbeutel","Kl.3 Nomen verbinden: Sport + Halle = ?|die Sporthalle|der Sporthalle|das Sporthalle","Kl.3 Nomen verbinden: Schwimm + Bad = ?|das Schwimmbad|der Schwimmbad|die Schwimmbad","Kl.3 Nomen verbinden: Eis + Bär = ?|der Eisbär|die Eisbär|das Eisbär","Kl.3 Nomen verbinden: Marien + Käfer = ?|der Marienkäfer|die Marienkäfer|das Marienkäfer","Kl.3 Nomen verbinden: Vogel + Haus = ?|das Vogelhaus|der Vogelhaus|die Vogelhaus","Kl.3 Nomen verbinden: Hunde + Hütte = ?|die Hundehütte|der Hundehütte|das Hundehütte","Kl.3 Nomen verbinden: Katzen + Futter = ?|das Katzenfutter|der Katzenfutter|die Katzenfutter","Kl.3 Nomen verbinden: Pferde + Stall = ?|der Pferdestall|die Pferdestall|das Pferdestall","Kl.3 Nomen verbinden: Bienen + Stock = ?|der Bienenstock|die Bienenstock|das Bienenstock","Kl.3 Nomen verbinden: Wald + Weg = ?|der Waldweg|die Waldweg|das Waldweg","Kl.3 Nomen verbinden: Berg + Gipfel = ?|der Berggipfel|die Berggipfel|das Berggipfel","Kl.3 Nomen verbinden: See + Ufer = ?|das Seeufer|der Seeufer|die Seeufer","Kl.3 Nomen verbinden: Sand + Strand = ?|der Sandstrand|die Sandstrand|das Sandstrand","Kl.3 Nomen verbinden: Leucht + Turm = ?|der Leuchtturm|die Leuchtturm|das Leuchtturm","Kl.3 Nomen verbinden: Sommer + Ferien = ?|die Sommerferien|der Sommerferien|das Sommerferien","Kl.3 Nomen verbinden: Winter + Mantel = ?|der Wintermantel|die Wintermantel|das Wintermantel","Kl.3 Nomen verbinden: Herbst + Wind = ?|der Herbstwind|die Herbstwind|das Herbstwind","Kl.3 Nomen verbinden: Frühlings + Blume = ?|die Frühlingsblume|der Frühlingsblume|das Frühlingsblume","Kl.3 Nomen verbinden: Nacht + Himmel = ?|der Nachthimmel|die Nachthimmel|das Nachthimmel"],"4":["Kl.4 Nomen verbinden: Wörter + Buch = ?|das Wörterbuch|der Wörterbuch|die Wörterbuch","Kl.4 Nomen verbinden: Tage + Buch = ?|das Tagebuch|der Tagebuch|die Tagebuch","Kl.4 Nomen verbinden: Koch + Buch = ?|das Kochbuch|der Kochbuch|die Kochbuch","Kl.4 Nomen verbinden: Notiz + Buch = ?|das Notizbuch|der Notizbuch|die Notizbuch","Kl.4 Nomen verbinden: Sach + Text = ?|der Sachtext|die Sachtext|das Sachtext","Kl.4 Nomen verbinden: Zeitungs + Bericht = ?|der Zeitungsbericht|die Zeitungsbericht|das Zeitungsbericht","Kl.4 Nomen verbinden: Erlebnis + Bericht = ?|der Erlebnisbericht|die Erlebnisbericht|das Erlebnisbericht","Kl.4 Nomen verbinden: Wetter + Bericht = ?|der Wetterbericht|die Wetterbericht|das Wetterbericht","Kl.4 Nomen verbinden: Reise + Führer = ?|der Reiseführer|die Reiseführer|das Reiseführer","Kl.4 Nomen verbinden: Stadt + Plan = ?|der Stadtplan|die Stadtplan|das Stadtplan","Kl.4 Nomen verbinden: Land + Karte = ?|die Landkarte|der Landkarte|das Landkarte","Kl.4 Nomen verbinden: Welt + Raum = ?|der Weltraum|die Weltraum|das Weltraum","Kl.4 Nomen verbinden: Sonnen + System = ?|das Sonnensystem|der Sonnensystem|die Sonnensystem","Kl.4 Nomen verbinden: Sternen + Himmel = ?|der Sternenhimmel|die Sternenhimmel|das Sternenhimmel","Kl.4 Nomen verbinden: Mond + Finsternis = ?|die Mondfinsternis|der Mondfinsternis|das Mondfinsternis","Kl.4 Nomen verbinden: Natur + Schutz = ?|der Naturschutz|die Naturschutz|das Naturschutz","Kl.4 Nomen verbinden: Umwelt + Schutz = ?|der Umweltschutz|die Umweltschutz|das Umweltschutz","Kl.4 Nomen verbinden: Wasser + Kraft = ?|die Wasserkraft|der Wasserkraft|das Wasserkraft","Kl.4 Nomen verbinden: Wind + Rad = ?|das Windrad|der Windrad|die Windrad","Kl.4 Nomen verbinden: Solar + Anlage = ?|die Solaranlage|der Solaranlage|das Solaranlage","Kl.4 Nomen verbinden: Strom + Kreis = ?|der Stromkreis|die Stromkreis|das Stromkreis","Kl.4 Nomen verbinden: Magnet + Feld = ?|das Magnetfeld|der Magnetfeld|die Magnetfeld","Kl.4 Nomen verbinden: Schall + Welle = ?|die Schallwelle|der Schallwelle|das Schallwelle","Kl.4 Nomen verbinden: Licht + Strahl = ?|der Lichtstrahl|die Lichtstrahl|das Lichtstrahl","Kl.4 Nomen verbinden: Wärme + Quelle = ?|die Wärmequelle|der Wärmequelle|das Wärmequelle","Kl.4 Nomen verbinden: Rathaus + Platz = ?|der Rathausplatz|die Rathausplatz|das Rathausplatz","Kl.4 Nomen verbinden: Markt + Platz = ?|der Marktplatz|die Marktplatz|das Marktplatz","Kl.4 Nomen verbinden: Bahn + Hof = ?|der Bahnhof|die Bahnhof|das Bahnhof","Kl.4 Nomen verbinden: Flug + Hafen = ?|der Flughafen|die Flughafen|das Flughafen","Kl.4 Nomen verbinden: See + Hafen = ?|der Seehafen|die Seehafen|das Seehafen","Kl.4 Nomen verbinden: Fuß + Weg = ?|der Fußweg|die Fußweg|das Fußweg","Kl.4 Nomen verbinden: Rad + Weg = ?|der Radweg|die Radweg|das Radweg","Kl.4 Nomen verbinden: Zebra + Streifen = ?|der Zebrastreifen|die Zebrastreifen|das Zebrastreifen","Kl.4 Nomen verbinden: Verkehrs + Schild = ?|das Verkehrsschild|der Verkehrsschild|die Verkehrsschild","Kl.4 Nomen verbinden: Kreuzungs + Bereich = ?|der Kreuzungsbereich|die Kreuzungsbereich|das Kreuzungsbereich","Kl.4 Nomen verbinden: Klassen + Fahrt = ?|die Klassenfahrt|der Klassenfahrt|das Klassenfahrt","Kl.4 Nomen verbinden: Klassen + Zimmer = ?|das Klassenzimmer|der Klassenzimmer|die Klassenzimmer","Kl.4 Nomen verbinden: Pausen + Hof = ?|der Pausenhof|die Pausenhof|das Pausenhof","Kl.4 Nomen verbinden: Stunden + Plan = ?|der Stundenplan|die Stundenplan|das Stundenplan","Kl.4 Nomen verbinden: Haus + Aufgabe = ?|die Hausaufgabe|der Hausaufgabe|das Hausaufgabe","Kl.4 Nomen verbinden: Rechtschreib + Regel = ?|die Rechtschreibregel|der Rechtschreibregel|das Rechtschreibregel","Kl.4 Nomen verbinden: Satz + Zeichen = ?|das Satzzeichen|der Satzzeichen|die Satzzeichen","Kl.4 Nomen verbinden: Ausrufe + Zeichen = ?|das Ausrufezeichen|der Ausrufezeichen|die Ausrufezeichen","Kl.4 Nomen verbinden: Anführungs + Zeichen = ?|das Anführungszeichen|der Anführungszeichen|die Anführungszeichen","Kl.4 Nomen verbinden: Wort + Familie = ?|die Wortfamilie|der Wortfamilie|das Wortfamilie","Kl.4 Nomen verbinden: Wort + Stamm = ?|der Wortstamm|die Wortstamm|das Wortstamm","Kl.4 Nomen verbinden: Wort + Feld = ?|das Wortfeld|der Wortfeld|die Wortfeld","Kl.4 Nomen verbinden: Vor + Silbe = ?|die Vorsilbe|der Vorsilbe|das Vorsilbe","Kl.4 Nomen verbinden: Nach + Silbe = ?|die Nachsilbe|der Nachsilbe|das Nachsilbe","Kl.4 Nomen verbinden: Haupt + Satz = ?|der Hauptsatz|die Hauptsatz|das Hauptsatz","Kl.4 Nomen verbinden: Neben + Satz = ?|der Nebensatz|die Nebensatz|das Nebensatz","Kl.4 Nomen verbinden: Zeit + Form = ?|die Zeitform|der Zeitform|das Zeitform","Kl.4 Nomen verbinden: Grund + Form = ?|die Grundform|der Grundform|das Grundform","Kl.4 Nomen verbinden: Orts + Angabe = ?|die Ortsangabe|der Ortsangabe|das Ortsangabe","Kl.4 Nomen verbinden: Zeit + Angabe = ?|die Zeitangabe|der Zeitangabe|das Zeitangabe","Kl.4 Nomen verbinden: Musik + Instrument = ?|das Musikinstrument|der Musikinstrument|die Musikinstrument","Kl.4 Nomen verbinden: Konzert + Saal = ?|der Konzertsaal|die Konzertsaal|das Konzertsaal","Kl.4 Nomen verbinden: Theater + Stück = ?|das Theaterstück|der Theaterstück|die Theaterstück","Kl.4 Nomen verbinden: Kunst + Werk = ?|das Kunstwerk|der Kunstwerk|die Kunstwerk","Kl.4 Nomen verbinden: Bau + Werk = ?|das Bauwerk|der Bauwerk|die Bauwerk","Kl.4 Nomen verbinden: Denk + Mal = ?|das Denkmal|der Denkmal|die Denkmal","Kl.4 Nomen verbinden: Heimat + Museum = ?|das Heimatmuseum|der Heimatmuseum|die Heimatmuseum","Kl.4 Nomen verbinden: Forschungs + Reise = ?|die Forschungsreise|der Forschungsreise|das Forschungsreise","Kl.4 Nomen verbinden: Entdeckungs + Tour = ?|die Entdeckungstour|der Entdeckungstour|das Entdeckungstour","Kl.4 Nomen verbinden: Erfolgs + Erlebnis = ?|das Erfolgserlebnis|der Erfolgserlebnis|die Erfolgserlebnis"]},"Die vier Fälle":["Welcher Fall? „Der Hund“ bellt.|Nominativ|Akkusativ|Dativ","Welcher Fall? Ich sehe „den Ball“.|Akkusativ|Nominativ|Dativ","Welcher Fall? Ich helfe „der Frau“.|Dativ|Akkusativ|Genitiv","Welcher Fall? Das Auto „des Vaters“.|Genitiv|Dativ|Nominativ","Welcher Fall? Er liest „ein Buch“.|Akkusativ|Genitiv|Dativ","Welcher Fall? „Die Sonne“ scheint.|Nominativ|Dativ|Akkusativ","Welcher Fall? Wir danken „dem Lehrer“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Farbe „der Blume“.|Genitiv|Dativ|Akkusativ","Welcher Fall? Sie malt „ein Bild“.|Akkusativ|Nominativ|Genitiv","Welcher Fall? Ich gebe „meinem Freund“ das Heft.|Dativ|Akkusativ|Genitiv","Welcher Fall? „Das Kind“ lacht fröhlich.|Nominativ|Akkusativ|Dativ","Welcher Fall? Ben fängt „den roten Ball“.|Akkusativ|Dativ|Nominativ","Welcher Fall? Mia winkt „ihrer Oma“.|Dativ|Akkusativ|Genitiv","Welcher Fall? Der Hut „des Zauberers“ ist spitz.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Ein bunter Vogel“ singt im Baum.|Nominativ|Akkusativ|Dativ","Welcher Fall? Wir besuchen „unseren Opa“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Der Hund folgt „dem kleinen Jungen“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Das Dach „des Hauses“ ist rot.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Meine Schwester“ spielt Klavier.|Nominativ|Dativ|Akkusativ","Welcher Fall? Papa backt „einen leckeren Kuchen“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Ich gratuliere „meiner Freundin“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Blätter „des Baumes“ sind grün.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Der schnelle Zug“ fährt ab.|Nominativ|Akkusativ|Dativ","Welcher Fall? Lena sucht „ihren blauen Stift“.|Akkusativ|Dativ|Nominativ","Welcher Fall? Das Eis schmeckt „dem Kind“ sehr.|Dativ|Akkusativ|Genitiv","Welcher Fall? Das Fell „der Katze“ ist weich.|Genitiv|Dativ|Nominativ","Welcher Fall? „Die freundliche Ärztin“ hilft uns.|Nominativ|Dativ|Akkusativ","Welcher Fall? Tom trägt „den schweren Rucksack“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Wir glauben „dem ehrlichen Zeugen“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Stimme „des Sängers“ ist klar.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Ein kaltes Gewitter“ zieht auf.|Nominativ|Akkusativ|Dativ","Welcher Fall? Oma gießt „die bunten Blumen“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Die Jacke passt „meinem Bruder“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Der Schlüssel „des Fahrrads“ fehlt.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Der neue Schüler“ stellt sich vor.|Nominativ|Akkusativ|Dativ","Welcher Fall? Ich öffne „das große Fenster“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Der Brief gehört „meiner Tante“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Seiten „des Buches“ sind bunt.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Unsere Klasse“ macht einen Ausflug.|Nominativ|Akkusativ|Dativ","Welcher Fall? Der Bäcker knetet „den frischen Teig“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Ich vertraue „meinem besten Freund“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Der Klang „der Gitarre“ ist schön.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Der hohe Turm“ steht im Zentrum.|Nominativ|Akkusativ|Dativ","Welcher Fall? Sie gewinnt „den ersten Preis“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Wir antworten „der Lehrerin“ höflich.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Spitze „des Berges“ ist verschneit.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Das alte Museum“ öffnet um neun.|Nominativ|Akkusativ|Dativ","Welcher Fall? Er repariert „das kaputte Rad“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Das Geschenk gefällt „dem Mädchen“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Räder „des Wagens“ quietschen.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Der fleißige Gärtner“ pflanzt Rosen.|Nominativ|Akkusativ|Dativ","Welcher Fall? Wir beobachten „einen seltenen Adler“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Die Geschichte nützt „den Kindern“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Das Ende „des Films“ war spannend.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Alle Besucher“ klatschen begeistert.|Nominativ|Akkusativ|Dativ","Welcher Fall? Ich schreibe „eine lange Nachricht“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Sie leiht „ihrem Nachbarn“ ein Buch.|Dativ|Akkusativ|Nominativ","Welcher Fall? Der Duft „des Kuchens“ lockt uns.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Das mutige Mädchen“ klettert hoch.|Nominativ|Akkusativ|Dativ","Welcher Fall? Er kennt „den richtigen Weg“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Wir begegnen „einem alten Bekannten“.|Dativ|Akkusativ|Nominativ","Welcher Fall? Die Fenster „des Rathauses“ glänzen.|Genitiv|Dativ|Akkusativ","Welcher Fall? „Der warme Wind“ weht über das Feld.|Nominativ|Akkusativ|Dativ","Welcher Fall? Sie bestellt „einen warmen Kakao“.|Akkusativ|Dativ|Genitiv","Welcher Fall? Ich schicke „meinem Onkel“ eine Karte.|Dativ|Akkusativ|Nominativ"],"das oder dass":["das oder dass? Ich hoffe, ___ du kommst.|dass|das","das oder dass? ___ Buch ist neu.|Das|Dass","das oder dass? Das Haus, ___ dort steht, ist alt.|das|dass","das oder dass? Er sagt, ___ er müde ist.|dass|das","das oder dass? Ich mag das Bild, ___ du gemalt hast.|das|dass","das oder dass? Ich weiß, ___ heute Freitag ist.|dass|das","das oder dass? ___ Wetter ist schön.|Das|Dass","das oder dass? Es ist toll, ___ wir spielen.|dass|das","das oder dass? Das Kind, ___ dort lacht, heißt Mia.|das|dass","das oder dass? Mama glaubt, ___ es bald regnet.|dass|das","das oder dass? ___ Fahrrad steht im Hof.|Das|Dass","das oder dass? Ich freue mich, ___ du Zeit hast.|dass|das","das oder dass? Gib mir bitte ___ Heft!|das|dass","das oder dass? Sie merkt, ___ die Tür offen ist.|dass|das","das oder dass? ___ Eis schmeckt nach Erdbeere.|Das|Dass","das oder dass? Schön, ___ ihr alle da seid!|dass|das","das oder dass? Das Lied, ___ wir singen, ist lustig.|das|dass","das oder dass? Er meint, ___ der Weg kurz ist.|dass|das","das oder dass? ___ Fenster muss geputzt werden.|Das|Dass","das oder dass? Wir wünschen uns, ___ die Sonne scheint.|dass|das","das oder dass? Das Spiel, ___ wir spielen, macht Spaß.|das|dass","das oder dass? Ich sehe, ___ du fleißig übst.|dass|das","das oder dass? ___ Pferd läuft über die Koppel.|Das|Dass","das oder dass? Es stimmt, ___ Wale Säugetiere sind.|dass|das","das oder dass? Das Kleid, ___ sie trägt, ist blau.|das|dass","das oder dass? Opa erzählt, ___ er früher viel reiste.|dass|das","das oder dass? ___ Brot riecht wunderbar frisch.|Das|Dass","das oder dass? Ich denke, ___ wir pünktlich ankommen.|dass|das","das oder dass? Das Geschenk, ___ ich bekam, ist toll.|das|dass","das oder dass? Sie findet, ___ Lesen spannend ist.|dass|das","das oder dass? ___ Auto bremst vor der Ampel.|Das|Dass","das oder dass? Es freut mich, ___ dir der Kuchen schmeckt.|dass|das","das oder dass? Das Zimmer, ___ oben liegt, ist hell.|das|dass","das oder dass? Wir hoffen, ___ unsere Mannschaft gewinnt.|dass|das","das oder dass? ___ Schiff fährt in den Hafen ein.|Das|Dass","das oder dass? Er verspricht, ___ er bald anruft.|dass|das","das oder dass? Das Tier, ___ dort hüpft, ist ein Hase.|das|dass","das oder dass? Ich merke, ___ es draußen kälter wird.|dass|das","das oder dass? ___ Messer liegt neben dem Teller.|Das|Dass","das oder dass? Es ist wichtig, ___ man genug schläft.|dass|das","das oder dass? Das Buch, ___ auf dem Tisch liegt, gehört mir.|das|dass","das oder dass? Die Lehrerin sagt, ___ wir leise sein sollen.|dass|das","das oder dass? ___ Wasser im See ist glasklar.|Das|Dass","das oder dass? Ich bin sicher, ___ du das schaffst.|dass|das","das oder dass? Das Rätsel, ___ er löst, ist schwer.|das|dass","das oder dass? Er vergisst oft, ___ er aufräumen muss.|dass|das","das oder dass? ___ Museum zeigt alte Ritterrüstungen.|Das|Dass","das oder dass? Wir glauben, ___ der Film spannend wird.|dass|das","das oder dass? Das Dorf, ___ im Tal liegt, ist klein.|das|dass","das oder dass? Sie ruft, ___ das Essen fertig ist.|dass|das","das oder dass? ___ Ergebnis der Rechnung stimmt genau.|Das|Dass","das oder dass? Ich habe gehört, ___ du Klavier spielst.|dass|das","das oder dass? Das Foto, ___ du gemacht hast, ist scharf.|das|dass","das oder dass? Es ist schade, ___ die Ferien vorbei sind.|dass|das","das oder dass? ___ Gewitter zieht langsam vorbei.|Das|Dass","das oder dass? Er beweist, ___ die Antwort richtig ist.|dass|das","das oder dass? Das Gedicht, ___ wir lernen, hat vier Strophen.|das|dass","das oder dass? Wir wissen, ___ Pflanzen Licht brauchen.|dass|das","das oder dass? ___ Werkzeug liegt in der Kiste.|Das|Dass","das oder dass? Sie bemerkt, ___ ihr Schlüssel fehlt.|dass|das","das oder dass? Das Boot, ___ am Ufer liegt, ist grün.|das|dass","das oder dass? Ich finde es gut, ___ du mir hilfst.|dass|das","das oder dass? ___ Geheimnis bleibt unter uns.|Das|Dass","das oder dass? Er erklärt, ___ die Erde eine Kugel ist.|dass|das","das oder dass? Das Konzert, ___ morgen stattfindet, ist ausverkauft.|das|dass"],"Steigerung":["Steigerung: schnell, …, am schnellsten|schneller|schnellster|schnäll","Steigerung: klein, …, am kleinsten|kleiner|kleinster|kläiner","Steigerung: laut, …, am lautesten|lauter|läuter|lautester","Steigerung: leise, …, am leisesten|leiser|leisester|leis","Steigerung: hell, …, am hellsten|heller|hellster|häller","Steigerung: weit, …, am weitesten|weiter|weitester|weitter","Steigerung: schön, …, am schönsten|schöner|schönster|schoner","Steigerung: bunt, …, am buntesten|bunter|bünter|buntester","Steigerung: tief, …, am tiefsten|tiefer|tiefster|tieffer","Steigerung: breit, …, am breitesten|breiter|breitester|breitter","Steigerung: weich, …, am weichsten|weicher|weichster|weichher","Steigerung: leicht, …, am leichtesten|leichter|leichtester|leichtt","Steigerung: schwer, …, am schwersten|schwerer|schwerster|schwärer","Steigerung: neu, …, am neuesten|neuer|neuster|neüer","Steigerung: frisch, …, am frischsten|frischer|frischster|frischher","Steigerung: dünn, …, am dünnsten|dünner|dünnster|dunner","Steigerung: dick, …, am dicksten|dicker|dickster|dücker","Steigerung: froh, …, am frohsten|froher|fröher|frohster","Steigerung: nett, …, am nettesten|netter|nettester|nätter","Steigerung: süß, …, am süßesten|süßer|süßester|susser","Steigerung: glatt, …, am glattesten|glatter|glattester|glatt","Steigerung: sanft, …, am sanftesten|sanfter|sänfter|sanftester","Steigerung: rund, …, am rundesten|runder|ründer|rundester","Steigerung: still, …, am stillsten|stiller|stillster|still","Steigerung: flach, …, am flachsten|flacher|flächer|flachster","Steigerung: kühl, …, am kühlsten|kühler|kühlster|kuhler","Steigerung: fein, …, am feinsten|feiner|feinster|feinner","Steigerung: reich, …, am reichsten|reicher|reichster|reiccher","Steigerung: spät, …, am spätesten|später|spätester|spater","Steigerung: früh, …, am frühesten|früher|frühester|fruher","Steigerung: dunkel, …, am dunkelsten|dunkler|dunkeler|dunkelster","Steigerung: teuer, …, am teuersten|teurer|teuerer|teuerster","Steigerung: sauer, …, am sauersten|saurer|sauerer|sauerster","Steigerung: edel, …, am edelsten|edler|edeler|edelster","Steigerung: sensibel, …, am sensibelsten|sensibler|sensibeler|sensibelster","Steigerung: groß, …, am größten|größer|großer|gröber","Steigerung: alt, …, am ältesten|älter|alter|altiger","Steigerung: kalt, …, am kältesten|kälter|kalter|kält","Steigerung: warm, …, am wärmsten|wärmer|warmer|wärmster","Steigerung: stark, …, am stärksten|stärker|starker|stärk","Steigerung: lang, …, am längsten|länger|langer|längster","Steigerung: kurz, …, am kürzesten|kürzer|kurzer|kürzester","Steigerung: jung, …, am jüngsten|jünger|junger|jüngster","Steigerung: klug, …, am klügsten|klüger|kluger|klügster","Steigerung: hart, …, am härtesten|härter|harter|härtester","Steigerung: arm, …, am ärmsten|ärmer|armer|ärmster","Steigerung: scharf, …, am schärfsten|schärfer|scharfer|schärfster","Steigerung: schwach, …, am schwächsten|schwächer|schwacher|schwächster","Steigerung: krank, …, am kränksten|kränker|kranker|kränkster","Steigerung: dumm, …, am dümmsten|dümmer|dummer|dümmster","Steigerung: rot, …, am rötesten|röter|roter|rötester","Steigerung: grob, …, am gröbsten|gröber|grober|gröbster","Steigerung: krumm, …, am krümmsten|krümmer|krummer|krümmster","Steigerung: schmal, …, am schmalsten|schmaler|schmalster|schmäll","Steigerung: gesund, …, am gesündesten|gesünder|gesunder|gesündester","Steigerung: gut, …, am besten|besser|guter|güter","Steigerung: viel, …, am meisten|mehr|vieler|meister","Steigerung: hoch, …, am höchsten|höher|hocher|höcher","Steigerung: gern, …, am liebsten|lieber|gerner|gerne","Steigerung: nah, …, am nächsten|näher|naher|nächster","Steigerung: bald, …, am ehesten|eher|balder|bälder","Steigerung: oft, …, am häufigsten|öfter|ofter|öftester","Steigerung: wenig, …, am wenigsten|weniger|wenigster|wenig","Steigerung: spannend, …, am spannendsten|spannender|spannendster|spännender","Steigerung: wichtig, …, am wichtigsten|wichtiger|wichtigster|wichtigger"],"Gleiche Bedeutung":["Synonym für „beginnen“?|anfangen|beenden|warten","Synonym für „rasch“?|schnell|langsam|spät","Synonym für „sprechen“?|reden|schweigen|hören","Synonym für „schwierig“?|schwer|leicht|kurz","Synonym für „fröhlich“?|heiter|traurig|müde","Synonym für „mutig“?|tapfer|ängstlich|leise","Synonym für „klug“?|schlau|dumm|langsam","Synonym für „riesig“?|sehr groß|winzig|schmal","Synonym für „leise“?|still|laut|hell","Synonym für „wütend“?|zornig|froh|ruhig","Synonym für „schauen“?|blicken|rufen|laufen","Synonym für „laufen“?|rennen|stehen|sitzen","Synonym für „essen“?|speisen|trinken|schlafen","Synonym für „schlafen“?|ruhen|wachen|turnen","Synonym für „helfen“?|unterstützen|stören|vergessen","Synonym für „beenden“?|aufhören|starten|bleiben","Synonym für „verstecken“?|verbergen|zeigen|finden","Synonym für „entdecken“?|finden|verlieren|suchen","Synonym für „bekommen“?|erhalten|geben|schenken","Synonym für „schenken“?|geben|nehmen|kaufen","Synonym für „antworten“?|erwidern|fragen|schweigen","Synonym für „flüstern“?|tuscheln|brüllen|singen","Synonym für „schreien“?|brüllen|flüstern|murmeln","Synonym für „lachen“?|kichern|weinen|schlafen","Synonym für „weinen“?|schluchzen|lachen|jubeln","Synonym für „hübsch“?|schön|hässlich|alt","Synonym für „winzig“?|sehr klein|riesig|breit","Synonym für „uralt“?|sehr alt|nagelneu|jung","Synonym für „nagelneu“?|ganz neu|uralt|kaputt","Synonym für „eiskalt“?|sehr kalt|glühend|warm","Synonym für „glühend“?|sehr heiß|eiskalt|kühl","Synonym für „blitzschnell“?|sehr schnell|lahm|langsam","Synonym für „steinhart“?|sehr hart|weich|sanft","Synonym für „federleicht“?|sehr leicht|bleischwer|dick","Synonym für „stockdunkel“?|sehr dunkel|hell|sonnig","Synonym für „fleißig“?|eifrig|faul|müde","Synonym für „faul“?|träge|fleißig|aktiv","Synonym für „freundlich“?|nett|gemein|böse","Synonym für „höflich“?|zuvorkommend|unhöflich|frech","Synonym für „ehrlich“?|aufrichtig|verlogen|falsch","Synonym für „vorsichtig“?|behutsam|leichtsinnig|wild","Synonym für „pünktlich“?|rechtzeitig|verspätet|spät","Synonym für „häufig“?|oft|selten|nie","Synonym für „selten“?|rar|oft|immer","Synonym für „sofort“?|gleich|später|nie","Synonym für „plötzlich“?|unerwartet|langsam|allmählich","Synonym für „vielleicht“?|möglicherweise|niemals|sicher","Synonym für „wirklich“?|tatsächlich|erfunden|falsch","Synonym für „genau“?|präzise|ungenau|grob","Synonym für „wichtig“?|bedeutsam|unwichtig|egal","Synonym für „bekannt“?|berühmt|unbekannt|fremd","Synonym für „fremd“?|unbekannt|vertraut|bekannt","Synonym für „ähnlich“?|vergleichbar|völlig anders|gegenteilig","Synonym für „gefährlich“?|riskant|sicher|harmlos","Synonym für „bequem“?|gemütlich|unbequem|hart","Synonym für „sauber“?|rein|schmutzig|dreckig","Synonym für „kaputt“?|defekt|heil|ganz","Synonym für „heil“?|unversehrt|kaputt|zerbrochen","Synonym für „traurig“?|betrübt|fröhlich|lustig","Synonym für „ängstlich“?|furchtsam|mutig|tapfer","Synonym für „stolz“?|selbstbewusst|bescheiden|schüchtern","Synonym für „neugierig“?|wissbegierig|gelangweilt|müde","Synonym für „erstaunt“?|verwundert|gelangweilt|gleichgültig","Synonym für „dankbar“?|erkenntlich|undankbar|wütend","Synonym für „geduldig“?|ausdauernd|ungeduldig|hektisch"],"Satzglieder":["Satzglied: „Mia“ liest ein Buch. Was ist „Mia“?|Subjekt|Prädikat|Objekt","Satzglied: Mia „liest“ ein Buch. Was ist „liest“?|Prädikat|Subjekt|Objekt","Satzglied: Mia liest „ein Buch“. Was ist „ein Buch“?|Akkusativobjekt|Subjekt|Prädikat","Satzglied: „Der Hund“ bellt laut. Was ist „Der Hund“?|Subjekt|Prädikat|Objekt","Satzglied: Der Hund „bellt“ laut. Was ist „bellt“?|Prädikat|Subjekt|Objekt","Satzglied: „Morgen“ fahren wir weg. Was ist „Morgen“?|Zeitangabe|Subjekt|Prädikat","Satzglied: Wir spielen „im Garten“. Was ist „im Garten“?|Ortsangabe|Prädikat|Subjekt","Satzglied: Ben „schenkt“ Oma Blumen. Was ist „schenkt“?|Prädikat|Subjekt|Ortsangabe","Satzglied: „Am Montag“ beginnt die Schule. Was ist „Am Montag“?|Zeitangabe|Ortsangabe|Prädikat","Satzglied: Die Kinder „singen“ ein Lied. Was ist „singen“?|Prädikat|Subjekt|Objekt","Satzglied: „Der kleine Vogel“ baut ein Nest. Was ist „Der kleine Vogel“?|Subjekt|Prädikat|Ortsangabe","Satzglied: Oma backt „einen Apfelkuchen“. Was ist „einen Apfelkuchen“?|Akkusativobjekt|Subjekt|Zeitangabe","Satzglied: Wir helfen „unserem Nachbarn“. Was ist „unserem Nachbarn“?|Dativobjekt|Subjekt|Ortsangabe","Satzglied: „Im Sommer“ gehen wir oft baden. Was ist „Im Sommer“?|Zeitangabe|Ortsangabe|Subjekt","Satzglied: Die Katze schläft „auf dem Sofa“. Was ist „auf dem Sofa“?|Ortsangabe|Zeitangabe|Prädikat","Satzglied: „Unser Lehrer“ erklärt die Aufgabe. Was ist „Unser Lehrer“?|Subjekt|Prädikat|Akkusativobjekt","Satzglied: Lena „schreibt“ einen langen Brief. Was ist „schreibt“?|Prädikat|Subjekt|Zeitangabe","Satzglied: Papa kauft „frische Brötchen“. Was ist „frische Brötchen“?|Akkusativobjekt|Dativobjekt|Subjekt","Satzglied: Das Kind dankt „der freundlichen Frau“. Was ist „der freundlichen Frau“?|Dativobjekt|Akkusativobjekt|Subjekt","Satzglied: „Gestern Abend“ las ich ein Märchen. Was ist „Gestern Abend“?|Zeitangabe|Ortsangabe|Prädikat","Satzglied: Die Schüler lernen „im Klassenzimmer“. Was ist „im Klassenzimmer“?|Ortsangabe|Zeitangabe|Subjekt","Satzglied: „Die helle Sonne“ wärmt das Wasser. Was ist „Die helle Sonne“?|Subjekt|Prädikat|Ortsangabe","Satzglied: Der Zug „fährt“ pünktlich ab. Was ist „fährt“?|Prädikat|Subjekt|Zeitangabe","Satzglied: Max fängt „den schnellen Ball“. Was ist „den schnellen Ball“?|Akkusativobjekt|Dativobjekt|Ortsangabe","Satzglied: Ich leihe „meiner Schwester“ einen Stift. Was ist „meiner Schwester“?|Dativobjekt|Akkusativobjekt|Subjekt","Satzglied: „Nächste Woche“ machen wir einen Ausflug. Was ist „Nächste Woche“?|Zeitangabe|Ortsangabe|Subjekt","Satzglied: Das Boot schwimmt „auf dem blauen See“. Was ist „auf dem blauen See“?|Ortsangabe|Zeitangabe|Akkusativobjekt","Satzglied: „Mein großer Bruder“ spielt Gitarre. Was ist „Mein großer Bruder“?|Subjekt|Prädikat|Dativobjekt","Satzglied: Die Blumen „blühen“ auf der Wiese. Was ist „blühen“?|Prädikat|Subjekt|Ortsangabe","Satzglied: Wir beobachten „einen bunten Schmetterling“. Was ist „einen bunten Schmetterling“?|Akkusativobjekt|Subjekt|Zeitangabe","Satzglied: Der Hund gehorcht „seinem Herrchen“. Was ist „seinem Herrchen“?|Dativobjekt|Akkusativobjekt|Ortsangabe","Satzglied: „Um acht Uhr“ läutet die Schulglocke. Was ist „Um acht Uhr“?|Zeitangabe|Ortsangabe|Prädikat","Satzglied: Die Wanderer rasten „auf dem Berggipfel“. Was ist „auf dem Berggipfel“?|Ortsangabe|Zeitangabe|Subjekt","Satzglied: „Alle Kinder“ freuen sich auf die Ferien. Was ist „Alle Kinder“?|Subjekt|Prädikat|Zeitangabe","Satzglied: Opa „repariert“ das alte Fahrrad. Was ist „repariert“?|Prädikat|Subjekt|Akkusativobjekt","Satzglied: Sie malt „ein buntes Bild“. Was ist „ein buntes Bild“?|Akkusativobjekt|Dativobjekt|Ortsangabe","Satzglied: Wir gratulieren „dem glücklichen Gewinner“. Was ist „dem glücklichen Gewinner“?|Dativobjekt|Akkusativobjekt|Subjekt","Satzglied: „Nach dem Essen“ gehen wir spazieren. Was ist „Nach dem Essen“?|Zeitangabe|Ortsangabe|Subjekt","Satzglied: Der Bäcker arbeitet „in der Backstube“. Was ist „in der Backstube“?|Ortsangabe|Zeitangabe|Prädikat","Satzglied: „Ein starker Wind“ weht durch die Bäume. Was ist „Ein starker Wind“?|Subjekt|Prädikat|Ortsangabe","Satzglied: Wir „haben“ gestern ein Spiel „gewonnen“. Was ist „haben … gewonnen“?|Prädikat|Subjekt|Zeitangabe","Satzglied: Er sucht „seinen verlorenen Schlüssel“. Was ist „seinen verlorenen Schlüssel“?|Akkusativobjekt|Dativobjekt|Subjekt","Satzglied: Das neue Lied gefällt „allen Zuhörern“. Was ist „allen Zuhörern“?|Dativobjekt|Akkusativobjekt|Ortsangabe","Satzglied: „Seit drei Jahren“ lerne ich Englisch. Was ist „Seit drei Jahren“?|Zeitangabe|Ortsangabe|Subjekt","Satzglied: Die Bücher stehen „im hohen Regal“. Was ist „im hohen Regal“?|Ortsangabe|Zeitangabe|Akkusativobjekt","Satzglied: „Die neugierige Klasse“ besucht das Museum. Was ist „Die neugierige Klasse“?|Subjekt|Prädikat|Ortsangabe","Satzglied: Morgen „werden“ wir eine Burg „besichtigen“. Was ist „werden … besichtigen“?|Prädikat|Subjekt|Zeitangabe","Satzglied: Lisa liest „eine spannende Geschichte“. Was ist „eine spannende Geschichte“?|Akkusativobjekt|Dativobjekt|Ortsangabe","Satzglied: Der Arzt hilft „dem kranken Patienten“. Was ist „dem kranken Patienten“?|Dativobjekt|Akkusativobjekt|Subjekt","Satzglied: „In den Herbstferien“ reisen wir ans Meer. Was ist „In den Herbstferien“?|Zeitangabe|Ortsangabe|Prädikat","Satzglied: Die Fische schwimmen „im klaren Bach“. Was ist „im klaren Bach“?|Ortsangabe|Zeitangabe|Subjekt","Satzglied: „Das kleine Eichhörnchen“ sammelt Nüsse. Was ist „Das kleine Eichhörnchen“?|Subjekt|Prädikat|Akkusativobjekt","Satzglied: Am Abend „liest“ Papa uns etwas „vor“. Was ist „liest … vor“?|Prädikat|Subjekt|Zeitangabe","Satzglied: Tim bastelt „eine große Laterne“. Was ist „eine große Laterne“?|Akkusativobjekt|Dativobjekt|Subjekt","Satzglied: Ich vertraue „meinen guten Freunden“. Was ist „meinen guten Freunden“?|Dativobjekt|Akkusativobjekt|Ortsangabe","Satzglied: „Jeden Samstag“ spielen wir Fußball. Was ist „Jeden Samstag“?|Zeitangabe|Ortsangabe|Subjekt","Satzglied: Die Kinder warten „an der Haltestelle“. Was ist „an der Haltestelle“?|Ortsangabe|Zeitangabe|Prädikat","Satzglied: „Die fleißigen Bienen“ sammeln Nektar. Was ist „Die fleißigen Bienen“?|Subjekt|Prädikat|Ortsangabe","Satzglied: Heute „müssen“ wir früh „aufstehen“. Was ist „müssen … aufstehen“?|Prädikat|Subjekt|Zeitangabe","Satzglied: Wir bauen „eine hohe Sandburg“. Was ist „eine hohe Sandburg“?|Akkusativobjekt|Dativobjekt|Ortsangabe","Satzglied: Der Brief nützt „der ganzen Gruppe“. Was ist „der ganzen Gruppe“?|Dativobjekt|Akkusativobjekt|Subjekt","Satzglied: „Vor zwei Tagen“ fiel der erste Schnee. Was ist „Vor zwei Tagen“?|Zeitangabe|Ortsangabe|Subjekt","Satzglied: Der Zug hält „am Hauptbahnhof“. Was ist „am Hauptbahnhof“?|Ortsangabe|Zeitangabe|Prädikat","Satzglied: „Der kluge Fuchs“ schleicht durch den Wald. Was ist „Der kluge Fuchs“?|Subjekt|Prädikat|Ortsangabe","Satzglied: Sie „hat“ das schwierige Rätsel „gelöst“. Was ist „hat … gelöst“?|Prädikat|Subjekt|Akkusativobjekt"]};

  // --- HSU QUESTION BANKS (Germany-wide, curriculum-appropriate) ---
  const HSU_BANKS = {
    "Natur & Jahreszeiten": {
      1: [
        "In welcher Jahreszeit fallen bunte Blätter?|Herbst|Sommer|Frühling",
        "Wann blühen viele neue Blumen?|Frühling|Winter|Herbst",
        "Wann ist es am heißesten?|Sommer|Winter|Herbst",
        "Wann schneit es oft?|Winter|Sommer|Frühling",
        "Wie viele Jahreszeiten gibt es?|4|3|6",
        "Woraus entsteht Eis?|aus gefrorenem Wasser|aus Sand|aus Luft",
        "Was passiert mit Schnee in der warmen Sonne?|Er schmilzt|Er wächst|Er fliegt",
        "Was brauchen Pflanzen zum Wachsen?|Licht und Wasser|nur Steine|nur Dunkelheit",
        "Womit scheint es tagsüber hell am Himmel?|mit der Sonne|mit dem Regen|mit dem Nebel",
        "Was fällt bei Regen vom Himmel?|Wassertropfen|Sandkörner|Blätter",
        "Welcher Monat kommt nach März?|April|Februar|Juni",
        "Welcher Monat kommt nach Dezember?|Januar|November|Oktober",
        "In welcher Jahreszeit bauen Vögel oft Nester?|Frühling|Winter|Herbst",
        "Welche Farbe haben die meisten Blätter im Sommer?|grün|weiß|lila",
        "Was siehst du manchmal am Himmel, wenn Sonne und Regen zusammenkommen?|einen Regenbogen|einen Schneemann|einen Stern",
        "Wie heißt gefrorener Regen in kleinen runden Körnern?|Hagel|Tau|Nebel",
        "Welches Tier schläft im Winter tief in einem Laubhaufen?|der Igel|der Hund|das Pferd",
        "Welches kleine Tier hat einen roten Rücken mit schwarzen Punkten?|der Marienkäfer|die Biene|die Ameise",
        "Womit fliegen Vögel durch die Luft?|mit Flügeln|mit Flossen|mit Hufen",
        "Womit schwimmen Fische im Wasser?|mit Flossen|mit Pfoten|mit Schnäbeln",
        "Was trägt eine Schnecke oft auf dem Rücken?|ein Schneckenhaus|einen Hut|ein Nest",
        "Welches Tier spinnt feine Netze?|die Spinne|der Frosch|der Hase",
        "Woraus wächst eine neue Blume?|aus einem Samen|aus einem Stein|aus einer Feder",
        "Welcher Teil der Blume ist meistens bunt?|die Blüte|die Wurzel|die Rinde",
        "Was bewegt draußen die Äste der Bäume hin und her?|der Wind|der Schatten|der Mond",
        "Wann siehst du am Himmel besonders viele Sterne?|in der Nacht|am Mittag|im Nebel",
        "Was entsteht aus nasser Wäsche an einem warmen, sonnigen Tag?|Sie trocknet|Sie gefriert|Sie wird schwerer",
        "Welche Jahreszeit kommt direkt nach dem Winter?|Frühling|Herbst|Sommer",
        "Welcher Monat liegt mitten im Sommer?|Juli|Januar|November",
        "Welcher Monat gehört zum Winter?|Januar|Juni|August",
        "Welches Tier lebt im Wasser und quakt laut?|der Frosch|der Fuchs|der Spatz",
        "Was fressen Kaninchen am liebsten?|Gras und Gemüse|Steine|Fleisch",
        "Welches Tier sammelt im Herbst Nüsse für den Winter?|das Eichhörnchen|der Fisch|der Regenwurm",
        "Wie nennt man kleine Wassertropfen morgens auf dem Gras?|Tau|Hagel|Schnee",
        "Was hörst du bei einem Gewitter nach dem Blitz?|den Donner|den Tau|den Frost",
        "Welches Tier gräbt lange Gänge unter der Erde und lockert den Boden auf?|der Regenwurm|der Schmetterling|die Taube",
        "Aus welcher kleinen Tierform wird später ein Schmetterling?|aus einer Raupe|aus einer Kaulquappe|aus einem Küken",
        "Welche Frucht wächst an einem Kirschbaum?|Kirschen|Möhren|Kartoffeln",
        "Welches Tier hat ein weiches Fell und lange Ohren?|der Hase|die Ente|der Karpfen",
        "Welche Frucht ist gelb und wächst in warmen Ländern?|die Banane|die Eichel|die Kastanie",
        "Was brauchen wir im Winter, damit wir draußen nicht frieren?|warme Kleidung|Badehose|Sandalen",
        "In welcher Jahreszeit sind die Tage am kürzesten?|im Winter|im Sommer|im Frühling",
        "Wie fühlt sich eine Schneeflocke auf der Hand an?|kalt und nass|heiß und hart|trocken und schwer",
        "Welches Tier gibt uns Milch?|die Kuh|das Huhn|der Fisch",
        "Welches Tier legt Eier im Stall?|das Huhn|das Schaf|das Pferd",
        "Welches Tier liefert Wolle für warme Pullover?|das Schaf|die Katze|der Hund",
        "Womit saugt ein Schmetterling Nektar aus Blüten?|mit dem Rüssel|mit den Krallen|mit den Zähnen",
        "Was passiert im Herbst mit vielen Laubbäumen?|Sie werfen ihre Blätter ab|Sie blühen neu|Sie schmelzen",
        "Welcher Monat kommt direkt vor dem Mai?|April|Juni|Juli",
        "Wie heißt das Tierkind der Kuh?|Kalb|Fohlen|Lamm",
        "Wie heißt das Tierkind des Pferdes?|Fohlen|Küken|Ferkel",
        "Wie heißt das Tierkind des Schafes?|Lamm|Welpe|Kalb",
        "Wie heißt das Tierkind des Schweins?|Ferkel|Kitz|Küken",
        "Wie heißt das Tierkind des Rehs?|Kitz|Fohlen|Lamm",
        "Welches Tier ist nachtaktiv und kann im Dunkeln gut sehen?|die Eule|das Huhn|die Biene",
        "Welche Bäume bleiben mit ihren grünen Nadeln oft den ganzen Winter über grün?|Nadelbäume|Laubbäume|Obstbäume",
        "Woher kommt das Licht des Mondes in der Nacht?|von der Sonne|von den Wolken|vom Meer",
        "Welcher Monat hat meistens nur 28 Tage?|Februar|März|Oktober",
        "Was bildet sich im Winter bei Frost an Fensterscheiben oder Zweigen?|Raureif|Regenbogen|Blütenstaub",
        "Wie nennt man dichte Wolken ganz tief über dem Boden?|Nebel|Hagel|Blitz",
        "Welches Tier hat einen langen Hals und lebt in Afrika?|die Giraffe|der Igel|der Dachs",
        "Was schützt den Baumstamm außen wie eine Haut?|die Rinde|die Blüte|das Blatt",
        "Womit trinkt ein Baum Wasser aus dem Boden?|mit den Wurzeln|mit den Ästen|mit den Früchten",
        "Welcher Monat kommt direkt vor dem Januar?|Dezember|Februar|Oktober",
        "Welche Blume blüht im Frühling oft schon, wenn noch Schnee liegt?|das Schneeglöckchen|die Sonnenblume|die Herbstaster"
      ],
      2: [
        "Welche Tiere leben im Wald?|Fuchs und Reh|Wal und Hai|Pinguin und Robbe",
        "Welches Tier legt Eier?|das Huhn|die Kuh|das Schwein",
        "Was bestäubt viele Blüten?|die Biene|der Regenwurm|der Fisch",
        "Welche Frucht wächst am Baum?|der Apfel|die Kartoffel|die Karotte",
        "Welche Pflanze ist ein Nadelbaum?|die Tanne|die Eiche|die Birke",
        "Was macht das Eichhörnchen im Herbst?|Vorräte sammeln|wegfliegen|schwimmen",
        "Wie viele Beine hat ein Insekt?|6|8|4",
        "Welches Tier ist ein Zugvogel?|der Storch|der Specht|das Huhn",
        "Was wächst unter der Erde?|die Kartoffel|die Kirsche|die Pflaume",
        "Wann sind die Tage am längsten?|im Sommer|im Winter|im Herbst",
        "Wie viele Beine hat ein Marienkäfer?|6|8|4",
        "Welcher Baum trägt im Herbst stachelige Kastanien?|die Rosskastanie|die Fichte|die Kiefer",
        "Welcher Baum trägt Eicheln?|die Eiche|die Tanne|die Birke",
        "Welcher Baum hat eine weiße Rinde?|die Birke|die Fichte|die Kastanie",
        "Wie nennt man Tiere, die das ganze Jahr bei uns bleiben?|Standvögel|Zugvögel|Meerestiere",
        "Welcher Vogel fliegt im Herbst in den warmen Süden?|die Schwalbe|die Taube|die Krähe",
        "Was entsteht aus einer Kaulquappe?|ein Frosch|ein Fisch|ein Vogel",
        "Welche Farbe hat Löwenzahn, wenn er blüht?|gelb|blau|rot",
        "Wie verbreitet die Pusteblume ihre Samen?|mit dem Wind|unter Wasser|durch Eis",
        "Welcher Teil der Pflanze hält sie fest im Boden?|die Wurzel|die Blüte|der Samen",
        "Welches Wetter gehört zu den 3 Aggregatzuständen als fester Zustand?|Eis und Schnee|Regen|Wasserdampf",
        "Wie heißt es, wenn aus flüssigem Wasser unsichtbarer Wasserdampf wird?|Verdunsten|Schmelzen|Gefrieren",
        "Wie heißt es, wenn aus Eis wieder flüssiges Wasser wird?|Schmelzen|Verdunsten|Kondensieren",
        "Wohin fließt Regenwasser aus kleinen Bächen zuerst?|in größere Flüsse|direkt in die Wolken|in die Sonne",
        "Welches Tier gräbt Erdhügel auf der Wiese?|der Maulwurf|der Hase|der Fuchs",
        "Was frisst der Maulwurf unter der Erde?|Regenwürmer und Insekten|Äpfel|Gras",
        "Welches Tier wechselt im Winter sein Fell und wird dicker?|das Reh|der Frosch|die Biene",
        "Welche Tiere leben auf einer Blumenwiese?|Schmetterling und Hummel|Robbe und Wal|Eisbär und Pinguin",
        "Welcher Vogel klopft mit seinem Schnabel an Baumstämme?|der Specht|die Ente|der Schwan",
        "Wie heißt das Zuhause eines Bibers im Wasser?|Biberburg|Vogelnest|Ameisenhaufen",
        "Welches Tier baut aus Erde und Halmen ein Nest an Hauswänden?|die Schwalbe|der Maulwurf|der Igel",
        "Welches Tier hält keinen echten Winterschlaf, sondern Winterruhe?|das Eichhörnchen|der Frosch|der Storch",
        "Welches Tier fällt im Winter in Winterstarre?|der Frosch|der Fuchs|das Reh",
        "Woraus machen Bienen ihren Honig?|aus Blütennektar|aus Baumrinde|aus Regenwasser",
        "Welches Gemüse ist eigentlich eine Wurzel?|die Möhre|der Spinat|der Blumenkohl",
        "Welches Obst hat in der Mitte einen harten einzelnen Stein?|die Kirsche|die Erdbeere|die Banane",
        "Welche Pflanze brennt leicht, wenn man ihre Blätter anfasst?|die Brennnessel|das Gänseblümchen|der Klee",
        "Wie heißt das grüne Kleeblatt mit vier Blättern im Volksmund?|Glücksklee|Waldklee|Winterklee",
        "Wann beginnt kalendarisch der Frühling?|im März|im Januar|im Juni",
        "Wann beginnt kalendarisch der Herbst?|im September|im Juli|im Dezember",
        "Welches Tier hat ein Geweih, das jedes Jahr neu wächst?|der Hirsch|der Fuchs|der Dachs",
        "Welches heimische Tier hat schwarz-weiße Streifen im Gesicht?|der Dachs|der Hase|das Reh",
        "Was machen Ameisen in einem großen Haufen im Wald?|Sie leben und arbeiten zusammen|Sie schwimmen dort|Sie fliegen nach Afrika",
        "Welcher Baum wirft als einziger heimischer Nadelbaum im Herbst seine Nadeln ab?|die Lärche|die Fichte|die Tanne",
        "Wie nennt man den Übergang von Wasserdampf zu kleinen Wassertropfen?|Kondensieren|Schmelzen|Gefrieren",
        "Woher kommt das Wasser in unseren Flüssen ursprünglich?|aus Quellen und Niederschlägen|aus Fabriken|aus dem Meer direkt nach oben",
        "Welches Tier ist ein Säugetier und kann fliegen?|die Fledermaus|der Adler|der Schmetterling",
        "Welche Tiere sind Amphibien und leben im Wasser und an Land?|Frosch und Kröte|Hund und Katze|Amsel und Meise",
        "Was zeigt die Jahresringe eines gefällten Baumstamms an?|das Alter des Baumes|das Gewicht des Baumes|die Farbe der Blätter",
        "Welcher Teil einer Pflanze stellt mithilfe von Sonnenlicht Nährstoffe her?|das grüne Blatt|die Wurzelspitze|die Rinde",
        "Warum tragen Früchte oft süßes Fruchtfleisch um ihre Kerne?|Damit Tiere sie fressen und die Samen verbreiten|Damit sie schwerer sind|Damit sie im Wasser sinken",
        "Was bedeutet es, wenn ein Tier ein „Pflanzenfresser“ ist?|Es frisst nur Pflanzen|Es frisst nur Fleisch|Es frisst Steine",
        "Welches Waldtier ist ein Allesfresser?|das Wildschwein|das Reh|der Feldhase",
        "Wie nennt man das weibliche Schwein auf dem Bauernhof?|Sau|Stute|Stier",
        "Wie nennt man das männliche Schaf?|Widder|Eber|Hengst",
        "Wie nennt man das weibliche Pferd?|Stute|Kuh|Henne",
        "Welcher Planet leuchtet am Himmel nicht selbst, sondern wird von der Sonne angestrahlt?|die Erde|die Sonne|ein Fixstern",
        "Warum haben Enten Schwimmhäute zwischen den Zehen?|um gut im Wasser zu paddeln|um auf Bäume zu klettern|um Löcher zu graben",
        "Wie schützt sich der Igel bei Gefahr vor Feinden?|Er rollt sich zu einer Stachelkugel zusammen|Er fliegt weg|Er taucht ab",
        "Welches Material schwimmt auf Wasser, weil es leichter als Wasser ist?|Kork|Eisen|Marmor",
        "Warum entsteht an einem kalten Glas im Sommer außen Wasser?|Wasserdampf aus der Luft kondensiert daran|Das Glas hat ein Loch|Eis dringt durch das Glas",
        "Was braucht ein Samen neben Wasser und Wärme zum Keimen?|Luft (Sauerstoff)|Seife|Öl",
        "Welche Getreideart wird oft zu Mehl für Brot gemahlen?|Weizen|Klee|Moos",
        "Welches Insekt baut Waben aus Wachs?|die Honigbiene|der Marienkäfer|die Libelle",
        "Warum sind Regenwürmer für Garten und Wald so nützlich?|Sie lockern den Boden und bilden Humus|Sie fressen Bäume|Sie vertreiben Bienen"
      ],
      3: [
        "Welcher Teil der Pflanze nimmt Wasser aus dem Boden auf?|die Wurzel|die Blüte|das Blatt",
        "Was leitet elektrischen Strom gut?|Kupfer|Gummi|Glas",
        "Was ist ein Nichtleiter (Isolator)?|Plastik|Eisen|Aluminium",
        "Wann gefriert Wasser?|bei 0 °C|bei 100 °C|bei 20 °C",
        "Wann kocht Wasser?|bei 100 °C|bei 0 °C|bei 50 °C",
        "Was zeigt ein Kompass an?|Himmelsrichtungen|Uhrzeit|Temperatur",
        "Was gehört zum Wasserkreislauf?|Verdunstung und Regen|nur Wind|nur Steine",
        "Welches Material zieht ein Magnet an?|Eisen|Holz|Glas",
        "Welcher Baum ist ein heimischer Laubbaum?|die Buche|die Fichte|die Kiefer",
        "Welche Himmelsrichtung liegt genau gegenüber von Norden?|Süden|Osten|Westen",
        "Welche Himmelsrichtung liegt zwischen Norden und Westen?|Nordwesten (NW)|Südosten (SO)|Südwesten (SW)",
        "Welche Himmelsrichtung liegt zwischen Süden und Osten?|Südosten (SO)|Nordwesten (NW)|Nordosten (NO)",
        "Wie nennt man die oberste Schicht im Wald?|Baumschicht|Moosschicht|Krautschicht",
        "Wie nennt man die unterste Schicht direkt auf dem Waldboden?|Moosschicht|Strauchschicht|Baumschicht",
        "Welches Tier lebt in der Baumschicht des Waldes?|das Eichhörnchen|der Regenwurm|die Kellerassel",
        "Welches Tier baut kunstvolle Netze zwischen Sträuchern?|die Kreuzspinne|der Maulwurf|der Frosch",
        "Was entsteht im Waldboden aus verrottetem Laub und abgestorbenen Pflanzen?|nährstoffreicher Humus|Sand|Metall",
        "Welche Pilze darf man im Wald niemals einfach essen?|unbekannte oder giftige Pilze|keine, alle sind essbar|nur rote mit weißen Punkten, alle anderen sind sicher",
        "Warum nennt man Bäume wichtige Sauerstoffproduzenten?|Sie geben bei Licht Sauerstoff an die Luft ab|Sie verbrauchen nur Sauerstoff|Sie machen Wind",
        "Welche Aufgabe hat der Stamm eines Baumes?|Er gibt Halt und leitet Wasser nach oben|Er bildet die Blüten|Er wächst unter der Erde",
        "Wie heißt das grüne Blattpigment, mit dem Pflanzen Sonnenlicht nutzen?|Chlorophyll (Blattgrün)|Kalzium|Eisen",
        "Welche Pflanze wächst typischerweise am Rand eines Teiches?|Schilf|Kaktus|Tanne",
        "Wie nennt man die Verwandlung von der Kaulquappe zum Frosch?|Metamorphose|Verdunstung|Fotosynthese",
        "Welches Insekt bestäubt besonders viele Obstbäume im Frühling?|die Honigbiene|der Regenwurm|die Spinne",
        "Was fressen Marienkäfer-Larven auf Pflanzen besonders gern?|Blattläuse|Steine|Baumrinde",
        "Welches Tier ist ein Raubtier im heimischen Wald?|der Fuchs|das Reh|der Feldhase",
        "Was bedeutet der Begriff „Nahrungskette“?|Wer wen in einem Lebensraum frisst|Eine Kette aus Metall|Ein Einkaufszettel",
        "Womit beginnt fast jede Nahrungskette in der Natur?|mit einer grünen Pflanze|mit einem Raubtier|mit einem Stein",
        "Warum schwimmt Eis auf flüssigem Wasser?|Eis hat eine geringere Dichte als Wasser|Eis ist wärmer als Wasser|Eis enthält Luftblasen aus Metall",
        "Was passiert mit einer randvollen Glasflasche Wasser im Gefrierfach?|Sie kann platzen, weil sich Wasser beim Gefrieren ausdehnt|Sie schrumpft|Nichts passiert",
        "Wie nennt man Regen, Schnee und Hagel mit einem Fachbegriff?|Niederschlag|Verdunstung|Grundwasser",
        "Wo sammelt sich Regenwasser tief unter der Erde in Bodenschichten?|als Grundwasser|als Meerwasser|als Wolke",
        "Wie gelangt Grundwasser oft natürlich wieder an die Erdoberfläche?|über eine Quelle|durch einen Blitz|durch Wind",
        "Welche 3 Metalle sind magnetisch?|Eisen, Nickel und Kobalt|Kupfer, Gold und Silber|Aluminium, Zinn und Blei",
        "Was ist der Unterschied zwischen einem Dauermagneten und einem Elektromagneten?|Ein Elektromagnet wirkt nur, solange Strom fließt|Ein Dauermagnet braucht Batterien|Es gibt keinen Unterschied",
        "Wozu nutzt man eine Parallel-Schaltung im Haus statt einer Reihenschaltung?|Fällt eine Lampe aus, leuchten die anderen weiter|Sie braucht keine Kabel|Sie spart den Schalter",
        "Wie heißt das Bauteil, das elektrische Energie in einer Taschenlampe liefert?|die Batterie|der Schalter|der Isolator",
        "Welcher Stoff im Körper eines Menschen leitet elektrischen Strom?|Wasser mit Salzen|nur die Haare|nur die Fingernägel",
        "Warum sind die Pole einer Batterie mit + und − gekennzeichnet?|Sie zeigen die Richtung des elektrischen Stromkreises an|Sie zeigen die Temperatur an|Sie zeigen das Gewicht an",
        "Wie nennt man eine Brücke, die aus einem gebogenen Stein- oder Betonbogen besteht?|Bogenbrücke|Hängebrücke|Balkenbrücke",
        "Wie nennt man eine Brücke, deren Fahrbahn an starken Stahlseilen hängt?|Hängebrücke|Bogenbrücke|Flossbrücke",
        "Warum tragen gerollte Papierrohre oder gefaltete Wellpappe viel mehr Gewicht als ein flaches Blatt?|Die Form verteilt die Kräfte stabiler|Das Papier wird schwerer|Es enthält dann Metall",
        "Welche Tiere gehören zu den Wirbeltieren?|Fische, Amphibien, Reptilien, Vögel und Säugetiere|Insekten und Spinnen|Schnecken und Würmer",
        "Woran erkennt man, dass ein Tier ein Säugetier ist?|Es säugt seine Jungen mit Milch|Es legt immer Eier im Wasser|Es hat sechs Beine",
        "Welches heimische Tier gehört zu den Reptilien?|die Eidechse|der Frosch|der Regenwurm",
        "Welcher Vogel baut keine eigenen Nester, sondern legt seine Eier in fremde Nester?|der Kuckuck|der Specht|die Amsel",
        "Was hilft Pflanzen in trockenen Sommern, weniger Wasser zu verlieren?|eine Wachsschicht auf den Blättern oder tiefe Wurzeln|größere Blüten|mehr Wind",
        "Welche Bedeutung haben Moore für Natur und Klima?|Sie speichern sehr viel Wasser und Kohlenstoff|Sie sind trockene Wüsten|Sie bestehen nur aus Felsen",
        "Woran erkennst du auf einer Wanderkarte einen steilen Berg?|an eng beieinanderliegenden Höhenlinien|an blauen Linien|an grünen Flächen",
        "Wie entsteht ein Gewitter in der Atmosphäre?|Durch starke Aufwinde laden sich Wolkenteilchen elektrisch auf|Durch Magnete im Boden|Durch schmelzendes Eis im Meer",
        "Was breitet sich bei einem Gewitter schneller aus: Licht oder Schall?|das Licht (Blitz)|der Schall (Donner)|beide gleich schnell",
        "Wie schätzt man grob die Entfernung eines Gewitters ab?|Sekunden zwischen Blitz und Donner durch 3 teilen (in km)|Sekunden mal 10 rechnen|Man kann es gar nicht schätzen",
        "Welche Wolkenart bringt oft starke Sommergewitter?|hohe Gewitterwolken (Cumulonimbus)|dünne Schleierwolken|Nebel am Morgen",
        "Was ist der Unterschied zwischen einem Laubwald und einem Nadelwald im Winter?|Laubbäume verlieren meist ihre Blätter, die meisten Nadelbäume bleiben grün|Nadelbäume verlieren alle Nadeln|Laubbäume wachsen nur im Winter",
        "Welches Gas nehmen Pflanzen aus der Luft auf, um zu wachsen?|Kohlenstoffdioxid (CO₂)|Helium|Stickstoff allein",
        "Wie heißt das Verfahren, bei dem Pflanzen aus Licht, Wasser und CO₂ Zucker und Sauerstoff bilden?|Fotosynthese|Kondensation|Magnetismus",
        "Welche Baumart gehört zu den Nadelbäumen mit weichen, nicht stechenden Nadeln?|die Weißtanne|die Eiche|die Kastanie",
        "Welche Eigenschaft haben alle Metalle gemeinsam?|Sie leiten Wärme und elektrischen Strom gut|Sie sind alle magnetisch|Sie schwimmen alle auf Wasser",
        "Warum bildet sich im Winter auf einem zugefrorenen See das Eis oben und nicht am Grund?|Wasser ist bei 4 °C am dichtesten und sinkt nach unten, kälteres Eis schwimmt oben|Fische drücken das Eis nach oben|Der Wind hebt das Eis an",
        "Welches heimische Tier hält keinen Winterschlaf, sondern bleibt den ganzen Winter aktiv?|das Reh|der Igel|das Murmeltier",
        "Was ist der Unterschied zwischen Winterruhe und Winterschlaf?|Bei Winterruhe wacht das Tier öfter auf und frisst Vorräte|Es gibt keinen Unterschied|Winterschlaf dauert nur einen Tag",
        "Welches Tier ist ein Beispiel für einen echten Winterschläfer in den Alpen?|das Murmeltier|der Fuchs|das Wildschwein",
        "Warum sind Hecken und Feldgehölze am Rand von Feldern für Tiere wichtig?|Sie bieten Schutz, Brutplätze und Nahrung|Sie verhindern Regen|Sie machen den Boden hart",
        "Welche Himmelsrichtung zeigt auf einer genordeten Karte nach rechts?|Osten|Westen|Süden",
        "Welche Himmelsrichtung zeigt auf einer genordeten Karte nach links?|Westen|Osten|Norden"
      ],
      4: [
        "Wie viele Bundesländer hat Deutschland?|16|12|14",
        "Wie heißt die Hauptstadt von Deutschland?|Berlin|München|Hamburg",
        "Welcher Fluss ist der längste in Deutschland?|der Rhein|die Elbe|die Weser",
        "Welches Gebirge liegt im Süden Deutschlands?|die Alpen|der Harz|die Eifel",
        "Wie heißt das Meer im Nordwesten Deutschlands?|die Nordsee|das Mittelmeer|das Schwarze Meer",
        "Auf welchem Kontinent liegt Deutschland?|Europa|Asien|Afrika",
        "Welcher Planet ist unserer Sonne am nächsten?|Merkur|Mars|Jupiter",
        "Was umkreist die Erde?|der Mond|die Sonne|der Mars",
        "Welche Energie ist erneuerbar?|Sonnenenergie|Kohle|Erdöl",
        "Wie nennt man den Schutz unserer Umwelt?|Umweltschutz|Verkehr|Handel",
        "Wie heißt das Meer im Nordosten Deutschlands?|die Ostsee|die Nordsee|der Atlantik",
        "Wie viele Nachbarländer hat Deutschland insgesamt?|9|6|12",
        "Welches Nachbarland Deutschlands liegt im Norden?|Dänemark|Österreich|Schweiz",
        "Welches Nachbarland Deutschlands liegt im Osten?|Polen (und Tschechien)|Frankreich|Belgien",
        "Welches ist das kleinste Bundesland Deutschlands?|Bremen|Saarland|Berlin",
        "Welches ist das bevölkerungsreichste Bundesland Deutschlands?|Nordrhein-Westfalen|Bayern|Hessen",
        "Wie nennt man die drei Bundesländer Berlin, Hamburg und Bremen?|Stadtstaaten|Flächenländer|Inselstaaten",
        "Wie heißt die größte Insel Deutschlands?|Rügen|Sylt|Helgoland",
        "In welchem Meer liegt die Insel Rügen?|in der Ostsee|in der Nordsee|im Bodensee",
        "In welchem Meer liegt die Insel Sylt?|in der Nordsee|in der Ostsee|im Mittelmeer",
        "Wie heißt das bekannte Mittelgebirge im Südwesten Deutschlands (Baden-Württemberg)?|der Schwarzwald|der Harz|das Erzgebirge",
        "Wie heißt das bekannte Mittelgebirge in Norddeutschland mit dem Brocken?|der Harz|der Taunus|die Rhön",
        "In welches Meer mündet der Rhein?|in die Nordsee|in die Ostsee|ins Schwarze Meer",
        "In welches Meer mündet die Elbe?|in die Nordsee|in die Ostsee|ins Mittelmeer",
        "Wie viele Planeten gehören zu unserem Sonnensystem?|8|6|12",
        "Welcher Planet ist der größte in unserem Sonnensystem?|Jupiter|Mars|Venus",
        "Welcher Planet ist für seine auffälligen Ringe bekannt?|Saturn|Merkur|Mars",
        "Welcher Planet wird wegen seiner rötlichen Farbe der „Rote Planet“ genannt?|Mars|Neptun|Uranus",
        "Wie lange braucht die Erde für eine vollständige Umdrehung um sich selbst?|24 Stunden (1 Tag)|365 Tage|1 Monat",
        "Wie lange braucht die Erde für einen vollständigen Umlauf um die Sonne?|etwa 365 Tage (1 Jahr)|24 Stunden|28 Tage",
        "Was entsteht durch die Drehung der Erde um ihre eigene Achse?|Tag und Nacht|die Jahreszeiten|die Gezeiten allein",
        "Was ist die Hauptursache für unsere Jahreszeiten auf der Erde?|die schräge Erdachse beim Umlauf um die Sonne|die Entfernung zum Mond|der Wind auf der Erde",
        "Ungefähr wie lange dauert es von einem Vollmond bis zum nächsten Vollmond?|etwa 29,5 Tage (knapp ein Monat)|7 Tage|365 Tage",
        "Wie entsteht Ebbe und Flut (die Gezeiten) an der Nordsee hauptsächlich?|durch die Anziehungskraft des Mondes (und der Sonne)|durch große Schiffe|durch Regen",
        "Was ist der Unterschied zwischen einem Stern (wie der Sonne) und einem Planeten?|Ein Stern leuchtet selbst, ein Planet wird nur angestrahlt|Ein Planet ist immer größer|Sterne kreisen um Planeten",
        "Wie heißt unsere Heimatgalaxie, zu der auch die Sonne gehört?|Milchstraße|Andromeda|Polarstern",
        "Welche Energiequelle nutzt die Wärme tief aus dem Erdinneren?|Geothermie (Erdwärme)|Windkraft|Wasserkraft",
        "Welche Energiequelle entsteht durch Vergärung von Pflanzenresten oder Gülle?|Biogas (Biomasse)|Atomkraft|Steinkohle",
        "Was bedeutet der Begriff „fossile Energieträger“?|Energieträger wie Kohle, Öl und Gas aus vorzeitlichen Pflanzen und Tieren|Energie aus Windrädern|Energie aus Batterien",
        "Warum sind fossile Energieträger endlich?|Sie brauchen Millionen Jahre zur Entstehung und werden viel schneller verbraucht|Sie lösen sich im Regen auf|Sie kommen nur im Winter vor",
        "Welche Aufgabe hat die Ozonschicht hoch in der Atmosphäre?|Sie schützt uns vor schädlicher UV-Strahlung der Sonne|Sie erzeugt Regen|Sie macht die Luft blau",
        "Welches Gas macht den größten Teil unserer Atemluft aus (etwa 78 %)?|Stickstoff|Sauerstoff|Kohlenstoffdioxid",
        "Wie viel Prozent Sauerstoff enthält unsere Atemluft ungefähr?|etwa 21 %|etwa 80 %|etwa 1 %",
        "Wie nennt man den Prozess, bei dem Gletscher und Polareis durch steigende Temperaturen schmelzen?|Gletscherschmelze (Folge der Erderwärmung)|Eiszeit|Kondensation",
        "Welche Auswirkung hat schmelzendes Landeis an Polen und Gletschern auf die Meere?|Der Meeresspiegel steigt an|Die Meere trocknen aus|Das Wasser wird süß",
        "Was bedeutet der „ökologische Fußabdruck“?|Wie viel Fläche und Ressourcen unser Lebensstil auf der Erde verbraucht|Ein Abdruck im Waldboden|Die Schuhgröße eines Menschen",
        "Wie heißt der größte See, an dem Deutschland, Österreich und die Schweiz Anteil haben?|der Bodensee|der Chiemsee|die Müritz",
        "Wie heißt die Hauptstadt des Bundeslandes Nordrhein-Westfalen?|Düsseldorf|Köln|Dortmund",
        "Wie heißt die Hauptstadt des Bundeslandes Baden-Württemberg?|Stuttgart|Karlsruhe|Freiburg",
        "Wie heißt die Hauptstadt des Bundeslandes Hessen?|Wiesbaden|Frankfurt am Main|Kassel",
        "Wie heißt die Hauptstadt des Bundeslandes Sachsen?|Dresden|Leipzig|Chemnitz",
        "Wie heißt die Hauptstadt des Bundeslandes Niedersachsen?|Hannover|Braunschweig|Oldenburg",
        "Wie heißt die Hauptstadt des Bundeslandes Thüringen?|Erfurt|Weimar|Jena",
        "Wie heißt die Hauptstadt des Bundeslandes Schleswig-Holstein?|Kiel|Lübeck|Flensburg",
        "Wie heißt die Hauptstadt des Bundeslandes Rheinland-Pfalz?|Mainz|Koblenz|Trier",
        "Wie heißt die Hauptstadt des Bundeslandes Brandenburg?|Potsdam|Cottbus|Frankfurt (Oder)",
        "Wie heißt die Hauptstadt des Bundeslandes Mecklenburg-Vorpommern?|Schwerin|Rostock|Stralsund",
        "Wie heißt die Hauptstadt des Bundeslandes Sachsen-Anhalt?|Magdeburg|Halle|Dessau",
        "Wie heißt die Hauptstadt des Bundeslandes Saarland?|Saarbrücken|Neunkirchen|Homburg",
        "Welches Gebirge bildet eine natürliche Grenze zwischen Europa und Asien?|der Ural|die Alpen|die Pyrenäen",
        "Welcher Ozean liegt zwischen Europa und Amerika?|der Atlantische Ozean|der Indische Ozean|der Pazifische Ozean",
        "Was ist der Äquator auf dem Globus?|die gedachte Linie genau in der Mitte zwischen Nord- und Südpol|der höchste Berg der Erde|ein großer Fluss",
        "Wie nennt man den Schutz der Vielfalt von Tieren, Pflanzen und Lebensräumen?|Biodiversitätsschutz (Artenschutz)|Wettervorhersage|Landwirtschaft",
        "Welcher europäische Fluss entspringt im Schwarzwald und fließt durch mehrere Länder bis ans Schwarze Meer?|die Donau|die Elbe|die Weser",
        "Wie nennt man große Gebiete mit vielen verschiedenen Pflanzen und Tieren, die besonders geschützt sind?|Nationalpark (Naturschutzgebiet)|Industriegebiet|Innenstadt"
      ]
    },
    "Verkehr & Alltag": {
      1: [
        "Bei welcher Ampelfarbe darfst du gehen?|Grün|Rot|Gelb",
        "Wo überquerst du die Straße sicher?|am Zebrastreifen|mitten in der Kurve|zwischen parkenden Autos",
        "Wohin schaust du vor dem Überqueren?|links, rechts, links|nur nach oben|gar nicht",
        "Was schützt deinen Kopf beim Fahrradfahren?|der Fahrradhelm|eine Stoffmütze|eine Sonnenbrille",
        "Warum ist helle Kleidung im Dunkeln wichtig?|Man wird besser gesehen|Sie ist wärmer|Sie ist leichter",
        "Wie oft putzt du am Tag deine Zähne?|mindestens zweimal|einmal im Monat|gar nicht",
        "Wann wäschst du dir die Hände?|vor dem Essen und nach der Toilette|nie|nur am Sonntag",
        "Was ist ein gesundes Frühstück?|Obst und Vollkornbrot|nur Bonbons|nur Limonade",
        "Welche Nummer rufst du bei Feuer oder Unfall?|112|999|100",
        "Welche Nummer hat die Polizei in Deutschland?|110|120|911",
        "Wo gehst du als Fußgänger sicher entlang?|auf dem Gehweg|mitten auf der Fahrbahn|auf der Autobahn",
        "Auf welcher Seite des Gehwegs gehst du am sichersten?|weg von der Fahrbahn, an der Hausseite|ganz nah am Bordstein|auf dem Fahrradweg",
        "Was machst du, wenn die Ampel auf Rot springt, während du schon mitten auf der Straße bist?|zügig weiter auf die andere Seite gehen|stehen bleiben|zurückrennen",
        "Wer hilft Kindern manchmal morgens sicher über die Straße vor der Schule?|Schülerlotsen|Bäcker|Gärtner",
        "Wie steigst du sicher aus einem Auto aus?|auf der Gehwegseite|zur Fahrbahn hin|während der Fahrt",
        "Was musst du im Auto immer anlegen?|den Sicherheitsgurt im Kindersitz|einen Schal|eine Kappe",
        "Was machst du, wenn dein Ball auf die Straße rollt?|erst anhalten und schauen|sofort hinterherrennen|Augen schließen",
        "Welche Farbe hat ein Zebrastreifen auf der Straße?|weiße Streifen|rote Kreise|grüne Dreiecke",
        "Woran erkennst du, dass ein Auto bald abbiegt?|am Blinker|an den Reifen|am Dach",
        "Was sagst du, wenn dich jemand freundlich begrüßt?|Guten Tag oder Hallo|Gar nichts|Weg da",
        "Was hilft dir, wenn du dich in der Schule nicht gut fühlst?|es der Lehrkraft sagen|weglaufen|es verstecken",
        "Wie viele Stunden Schlaf brauchen Grundschulkinder ungefähr pro Nacht?|etwa 10 Stunden|nur 3 Stunden|20 Stunden",
        "Was gehört in eine gesunde Brotdose?|Brot, Obst und Gemüse|nur Schokolade|nur Lutscher",
        "Wohin wirfst du ein gebrauchtes Taschentuch?|in den Restmüll|auf den Boden|in die Biotonne",
        "Wohin gehört ein Apfelrest?|in die Biotonne|in die Papiertonne|ins Altglas",
        "Wohin gehören alte Zeitungen?|in die Papiertonne|in die Biotonne|ins Altglas",
        "Wie heißt der Tag vor Montag?|Sonntag|Dienstag|Freitag",
        "Wie heißt der Tag nach Mittwoch?|Donnerstag|Dienstag|Samstag",
        "Welche Tage bilden das Wochenende?|Samstag und Sonntag|Montag und Dienstag|Mittwoch und Donnerstag",
        "Wie viele Monate hat ein halbes Jahr?|6|4|8",
        "Welche Mahlzeit isst man mittags?|Mittagessen|Frühstück|Abendessen",
        "Welche Mahlzeit isst man abends?|Abendessen|Frühstück|Mittagessen",
        "Womit trocknest du dir nach dem Händewaschen die Hände ab?|mit einem sauberen Handtuch|an der Wand|gar nicht",
        "Was machst du, wenn du im Zimmer fertig gespielt hast?|aufräumen|alles liegen lassen|auf dem Boden verstreuen",
        "Warum solltest du im Treppenhaus nicht rennen?|Man kann stolpern und stürzen|Die Treppe geht kaputt|Es wird zu hell",
        "Was machst du, wenn ein Feuerwehrauto mit Blaulicht und Sirene kommt?|Platz machen und stehen bleiben|auf die Straße laufen|winken und rennen",
        "Woran erkennst du eine Bushaltestelle?|am gelben Schild mit grünem H|am roten Stoppschild|am blauen P",
        "Wo wartest du sicher auf den Schulbus?|mit Abstand hinter der Bordsteinkante|direkt auf der Straße|hinter dem Bus",
        "Warum darfst du niemals direkt vor oder hinter einem stehenden Bus die Straße überqueren?|Der Fahrer und andere Autos sehen dich nicht|Der Bus wird sonst langsam|Die Straße ist dort glatt",
        "Was solltest du tun, wenn du dich im Kaufhaus verlaufen hast?|an der Kasse um Hilfe bitten|mit Fremden nach draußen gehen|weglaufen",
        "Wie trägst du eine Schere sicher im Klassenzimmer?|mit der Spitze nach unten in der Hand|offen nach vorne|rennend über dem Kopf",
        "Was machst du mit dem Wasserhahn, während du die Hände einseifst?|zudrehen|ganz aufdrehen|heiß laufen lassen",
        "Warum schaltest du das Licht aus, wenn niemand im Zimmer ist?|um Strom zu sparen|damit es kälter wird|damit die Lampe wächst",
        "Was schützt deine Augen im Sommer bei starker Sonne?|eine Sonnenbrille|ein Regenschirm im Haus|Handschuhe",
        "Was machst du, wenn du auf dem Schulweg einen gefährlichen Gegenstand wie Glas findest?|nicht anfassen und Erwachsenen Bescheid sagen|aufheben und werfen|drauftreten",
        "Welche Farbe hat die Lampe an einer Fußgängerampel ganz oben?|Rot|Grün|Blau",
        "Welche Farbe hat die Lampe an einer Fußgängerampel unten?|Grün|Rot|Gelb",
        "Wie heißt ein Weg, auf dem nur Fußgänger gehen dürfen?|Fußweg (Gehweg)|Autobahn|Startbahn",
        "Was zeigt ein blaues rundes Schild mit einer erwachsenen Person und einem Kind?|Gehweg|Radweg|Parkplatz",
        "Was musst du tun, wenn an einem Zebrastreifen ein Auto kommt?|Blickkontakt suchen und warten, bis es steht|einfach losrennen|die Augen schließen",
        "Wie viele Minuten hat eine halbe Stunde?|30 Minuten|15 Minuten|60 Minuten",
        "Wie viele Stunden hat ein ganzer Tag mit Nacht?|24 Stunden|12 Stunden|10 Stunden",
        "Womit misst man im Alltag die Uhrzeit?|mit einer Uhr|mit einem Lineal|mit einer Waage",
        "Wer bringt Briefe und Pakete zu uns nach Hause?|die Postbotin oder der Postbote|der Pilot|der Gärtner",
        "Wer löscht Brände und rettet Menschen in Not?|die Feuerwehr|der Bäcker|der Friseur",
        "Wer backt Brot und Brötchen?|die Bäckerin oder der Bäcker|die Ärztin|der Polizist",
        "Was bedeutet ein rotes Kreuz auf einem Schild oder Kasten?|Erste Hilfe|Spielplatz|Schwimmbad",
        "Was tust du, wenn sich ein Kind auf dem Schulhof verletzt?|sofort eine Lehrkraft holen|auslachen|weggehen",
        "Warum soll man Obst und Gemüse vor dem Essen waschen?|um Schmutz und Keime zu entfernen|damit es süßer wird|damit es härter wird",
        "Wie lange sollte man mindestens die Zähne putzen?|etwa 2 bis 3 Minuten|10 Sekunden|20 Minuten",
        "Was ist bei einem Streit in der Pause richtig?|ruhig reden und eine Lösung suchen|schubsen|schreien",
        "Was solltest du im Winter tragen, damit deine Ohren warm bleiben?|eine Mütze|Sandalen|eine kurze Hose",
        "Welche Adresse solltest du für den Notfall auswendig kennen?|deinen Namen und deine Wohnadresse|die Nummer deines Lieblingsspiels|den Namen aller Autos",
        "Wo spielst du sicher mit Freunden draußen?|auf dem Spielplatz oder im Park|auf der Fahrbahn|auf Parkplätzen zwischen Autos",
        "Was machst du, bevor du an einer Ausfahrt oder Einfahrt vorbeigehst?|aufmerksam schauen, ob ein Auto herausfährt|schnell vorbeirennen|die Augen schließen"
      ],
      2: [
        "Was bedeutet ein rundes Schild mit rotem Rand und Fahrrad?|Verbot für Fahrräder|Radweg|Spielstraße",
        "Was bedeutet ein blaues rundes Schild mit Fahrrad?|Radweg|Parkplatz|Baustelle",
        "Auf welcher Straßenseite fährt man in Deutschland?|rechts|links|in der Mitte",
        "Was gehört an ein verkehrssicheres Fahrrad?|Licht, Klingel und Bremsen|nur eine Klingel|nur bunte Sticker",
        "Wo gehört Papiermüll hin?|Altpapiertonne|Biomüll|Restmüll",
        "Wo gehören Bananenschalen hin?|Biomüll|Glascontainer|Papiermüll",
        "Welche Mahlzeit isst man morgens?|Frühstück|Abendessen|Mittagessen",
        "Was spart Wasser beim Zähneputzen?|Wasserhahn zudrehen|laufen lassen|heißes Wasser",
        "Was bedeutet ein blaues rechteckiges Schild mit weißem „P“?|Parkplatz|Polizei|Post",
        "Was zeigt ein dreieckiges Schild mit rotem Rand meistens an?|eine Gefahr oder Warnung|ein Verbot|einen Parkplatz",
        "Was bedeutet ein dreieckiges Schild mit rotem Rand und zwei laufenden Kindern?|Achtung Kinder|Spielverbot|Fußgängerzone",
        "Was bedeutet ein blaues rechteckiges Schild mit spielenden Kindern, Haus und Auto?|verkehrsberuhigter Bereich (Spielstraße)|Autobahn|Parkhaus",
        "Wie schnell dürfen Autos in einer Spielstraße (verkehrsberuhigter Bereich) fahren?|Schrittgeschwindigkeit|50 km/h|100 km/h",
        "Wo müssen Kinder bis zum vollendeten 8. Lebensjahr mit dem Fahrrad fahren?|auf dem Gehweg|auf der Autobahn|mitten auf der Fahrbahn",
        "Wie viele funktionierende Bremsen braucht ein verkehrssicheres Fahrrad?|2 voneinander unabhängige Bremsen|nur 1 Bremse|gar keine",
        "Welche Farbe hat das Vorderlicht eines Fahrrads?|weiß|rot|blau",
        "Welche Farbe hat das Rücklicht eines Fahrrads?|rot|weiß|grün",
        "Wozu dienen Reflektoren an Speichen und Pedalen?|damit man im Dunkeln gut sichtbar ist|damit das Rad schneller fährt|als Klingel",
        "Wie prüfst du vor dem Losfahren kurz dein Fahrrad?|Bremsen, Licht und Luftdruck testen|nur die Farbe anschauen|nur klingeln",
        "Was gehört in den Altglascontainer?|leere Marmeladengläser und Glasflaschen ohne Pfand|Trinkgläser und Fensterglas|Plastikflaschen",
        "Welche drei Glasfarben werden in getrennten Altglascontainern gesammelt?|Weiß-, Grün- und Braunglas|Rot-, Blau- und Gelbglas|Schwarz- und Grauglas",
        "Was gehört in den Gelben Sack oder die Gelbe Tonne?|saubere Verpackungen aus Plastik, Metall oder Verbundstoff|Essensreste|alte Zeitungen",
        "Was gehört in den Restmüll?|Windeln, Staubsaugerbeutel und kaputtes Porzellan|Altpapier|Apfelschalen",
        "Warum sollte man keinen Müll in die Natur werfen?|Tiere können sich verletzen und der Boden wird verschmutzt|Er verschwindet sofort|Er düngt den Wald",
        "Wie viele Wochen hat ein Jahr ungefähr?|52 Wochen|12 Wochen|20 Wochen",
        "Wie viele Tage hat ein normales Jahr (kein Schaltjahr)?|365 Tage|300 Tage|400 Tage",
        "Wie viele Tage hat ein Schaltjahr?|366 Tage|360 Tage|370 Tage",
        "Alle wie viele Jahre gibt es meistens ein Schaltjahr?|alle 4 Jahre|jedes Jahr|alle 10 Jahre",
        "Welches Messgerät misst, wie schwer ein Gegenstand ist?|eine Waage|ein Thermometer|ein Lineal",
        "Welches Messgerät misst die Länge eines Tisches?|ein Maßband oder Zollstock|eine Waage|eine Uhr",
        "In welcher Einheit misst man die Temperatur in Deutschland?|Grad Celsius (°C)|Kilogramm (kg)|Meter (m)",
        "Bei welcher Temperatur ist es draußen meistens angenehm warm im Sommer?|etwa 25 °C|etwa 0 °C|etwa −10 °C",
        "Welche Zähne bekommen Kinder zuerst?|Milchzähne|Weisheitszähne|Backenzähne der Erwachsenen",
        "Wie heißen die Zähne, die nach den Milchzähnen nachwachsen?|bleibende Zähne|zweite Milchzähne|Ersatzknochen",
        "Was schadet dem Zahnschmelz besonders stark?|häufiger Zucker und süße Getränke|Wasser trinken|Möhren kauen",
        "Wie oft sollte man zur Kontrolle zum Zahnarzt gehen?|etwa zweimal im Jahr|alle zehn Jahre|nie",
        "Warum sind Obst und Gemüse in der Ernährung so wichtig?|Sie liefern Vitamine und Mineralstoffe|Sie enthalten nur Fett|Sie ersetzen Wasser komplett",
        "Welches Lebensmittel liefert besonders viel Kalzium für starke Knochen und Zähne?|Milch, Joghurt und Käse|Limonade|Bonbons",
        "Was hilft gegen Durst beim Sport am besten?|Wasser oder ungesüßter Tee|Limonade|Schokolade",
        "Wozu gehört die Ernährungspyramide?|um eine ausgewogene Ernährung zu zeigen|um Berge zu messen|um Straßen zu planen",
        "Was steht in der Ernährungspyramide ganz unten und sollte man am meisten zu sich nehmen?|Wasser und ungesüßte Getränke|Süßigkeiten|Chips",
        "Was steht in der Ernährungspyramide ganz oben und sollte man nur selten essen?|Süßigkeiten und Knabbereien|Gemüse|Wasser",
        "Welche Aufgabe hat die Feuerwehr neben dem Löschen von Bränden?|Menschen und Tiere aus Notlagen retten|Briefe austragen|Unterricht halten",
        "Was bedeutet ein rundes blaues Schild mit weißem Pfeil nach rechts?|vorgeschriebene Fahrtrichtung rechts|Verbot nach rechts|Parkplatz rechts",
        "Was bedeutet ein roter Kreis mit weißem waagerechtem Balken in der Mitte?|Einfahrt verboten|Vorfahrt|Einbahnstraße",
        "Wo fährt man mit dem Fahrrad, wenn ein blauer Radweg beschildert ist?|auf dem Radweg|auf der linken Straßenseite|auf dem Gehweg",
        "Was tust du, wenn du auf dem Gehweg an Fußgängern vorbeifährst (bis 8 Jahre)?|langsam fahren und Rücksicht nehmen|laut schreien|schnell durchrasen",
        "Wie nennt man den Plan, auf dem alle Straßen und Gebäude einer Stadt von oben gezeichnet sind?|Stadtplan|Stundenplan|Wetterbericht",
        "Welches Zeichen erklärt auf einem Stadtplan die Symbole?|die Legende|der Titel|die Seitenzahl",
        "Welche Farbe hat Wasser (Flüsse, Seen) auf einer Karte meistens?|blau|grün|braun",
        "Welche Farbe haben Wälder und Parks auf einer Karte meistens?|grün|rot|gelb",
        "Was zeigt ein gelbes Schild am Ortseingang mit dem Namen der Stadt?|Ortsschild (Beginn der Ortschaft)|Autobahn|Einbahnstraße",
        "Was bedeutet es, wenn ein weißes Schild mit rotem Rand komplett leer ist?|Verbot für Fahrzeuge aller Art|freie Fahrt|Parkplatz",
        "Warum sollte man beim Einkaufen auf Pfandflaschen achten?|Sie können wiederbefüllt oder gut recycelt werden|Sie sind immer aus Papier|Sie kosten kein Geld",
        "Wohin gehören alte, nicht mehr tragbare Schuhe oder kaputte Spielsachen?|in den Restmüll|in die Biotonne|in die Papiertonne",
        "Wie spart man im Winter beim Lüften im Zimmer am besten Heizenergie?|kurz und kräftig stoßlüften|Fenster den ganzen Tag kippen|Heizung auf höchste Stufe bei offenem Fenster",
        "Wozu dient ein Rauchmelder an der Zimmerdecke?|Er warnt laut bei Rauch und Feuer|Er misst die Uhrzeit|Er macht Licht",
        "Welche Nummer wählst du beim ärztlichen Bereitschaftsdienst (wenn es kein akuter Notfall ist)?|116 117|110|112",
        "Was machst du, wenn du eine Zecke auf der Haut entdeckst?|einem Erwachsenen zeigen, damit sie sicher entfernt wird|mit Öl einreiben|ignorieren",
        "Welche Regel gilt im Schwimmbad am Beckenrand?|nicht rennen wegen Rutschgefahr|andere schubsen|mit Straßenschuhen laufen",
        "Wie heißt ein Weg für Fußgänger und Radfahrer zusammen auf einem blauen runden Schild mit Trennstrich?|getrennter Rad- und Gehweg|Autobahn|Sackgasse",
        "Was bedeutet das Wort „Fairness“ beim Spielen und im Alltag?|alle gerecht behandeln und Regeln einhalten|immer gewinnen wollen|andere ausschließen",
        "Warum ist eine feste Hausaufgabenzeit am Nachmittag hilfreich?|Man vergisst nichts und hat danach entspannt Freizeit|Man muss länger lernen|Man braucht keine Pause",
        "Warum sollten schwere Bücher im Schulranzen nah am Rücken liegen?|damit der Rücken geschont wird und man das Gleichgewicht hält|damit der Ranzen schwerer wird|damit man sie nicht findet",
        "Was machst du im Bus, wenn kein Sitzplatz mehr frei ist?|dich sicher an einer Haltestange festhalten|im Gang herumlaufen|dich auf den Boden setzen"
      ],
      3: [
        "Wer hat bei „rechts vor links“ Vorfahrt?|Wer von rechts kommt|Wer von links kommt|Wer schneller ist",
        "Was bedeutet das achteckige rote Schild?|Stopp – anhalten!|Vorfahrt|Einbahnstraße",
        "Was machst du vor dem Abbiegen mit dem Fahrrad?|Umschauen und Handzeichen geben|einfach fahren|nur klingeln",
        "Wo fährt man mit dem Fahrrad ab 10 Jahren?|auf Radweg oder Straße|immer auf dem Gehweg|auf der Autobahn",
        "Was gehört in den Gelben Sack / die Gelbe Tonne?|Verpackungen aus Plastik|Essensreste|Batterien",
        "Wo entsorgt man alte Batterien?|Sammelbox im Laden|Restmüll|Biomüll",
        "Was zeigt ein Thermometer an?|Temperatur|Gewicht|Länge",
        "Wie heißt der Schutz vor Sonnenbrand?|Sonnencreme und Schatten|Regenschirm|Wollschal",
        "Was ist eine gesunde Pause?|Bewegung und Wasser|nur Chips|nur Fernsehen",
        "Was hilft beim Stromsparen?|Licht ausschalten|alles anlassen|Fenster offen bei Heizung",
        "Wie heißt das Zeichen mit blauem Pfeil auf weißem Grund oder weißem Pfeil auf blauem Schild mit „Einbahnstraße“?|Einbahnstraße (nur in Pfeilrichtung fahren)|Sackgasse|Parkverbot",
        "Was bedeutet ein blaues quadratisches Schild mit weißem „T“ und rotem Balken oben?|Sackgasse|Kreuzung|Autobahn",
        "Was bedeutet ein rundes Schild mit rotem Rand, rotem Schrägbalken und blauem Hintergrund?|eingeschränktes Halteverbot|Parkplatz|Vorfahrt",
        "Was bedeutet ein rundes Schild mit rotem Rand, rotem Kreuz (X) und blauem Hintergrund?|absolutes Halteverbot|Freie Fahrt|Spielstraße",
        "Was bedeutet ein blaues rundes Schild mit Fußgängern und Fahrrädern ohne Trennstrich?|gemeinsamer Geh- und Radweg|Autostraße|Verbot für Radfahrer",
        "Wo dürfen Kinder zwischen 8 und 10 Jahren mit dem Fahrrad fahren?|wahlweise auf dem Gehweg oder auf Radweg/Fahrbahn|nur auf der Autobahn|gar nicht",
        "Wann musst du beim Linksabbiegen mit dem Fahrrad besonders auf den Gegenverkehr achten?|immer – der Gegenverkehr hat Vorfahrt|nie|nur bei Regen",
        "Wie heißt der erste Schritt beim sicheren Linksabbiegen mit dem Fahrrad?|Schulterblick nach hinten links|sofort nach links lenken|die Augen schließen",
        "Was machst du beim Rechtsabbiegen mit dem Fahrrad, wenn Fußgänger die Straße überqueren?|anhalten und die Fußgänger vorlassen|laut klingeln und weiterfahren|vor ihnen durchfahren",
        "Warum müssen Radfahrer an der rechten Fahrbahnseite fahren?|Rechtsfahrgebot im Straßenverkehr|weil es links keine Straße gibt|weil es schneller ist",
        "Was bedeutet ein dreieckiges Schild mit rotem Rand und einem schwarzen Kreuz (X)?|Kreuzung mit rechts vor links|Bahnübergang|Baustelle",
        "Was bedeutet ein rotes Andreaskreuz vor Gleisen?|Schienenfahrzeuge (Züge) haben immer Vorrang|Radweg beginnt|Parkplatz",
        "Wie verhältst du dich an einem geschlossenen Bahnübergang?|hinter der Haltelinie warten, bis Schranken ganz offen und Lichter aus sind|unter der Schranke durchschlüpfen|auf den Gleisen warten",
        "Welche 3 wichtigen Dinge gehören beim Fahrradfahren zur eigenen Sichtbarkeit im Herbst?|funktionierendes Licht, Reflektoren und helle Kleidung|dunkle Kleidung ohne Licht|Kopfhörer",
        "Warum sollst du beim Fahrradfahren keine Kopfhörer mit lauter Musik tragen?|Du hörst wichtige Warnsignale und Autos nicht rechtzeitig|Der Helm passt dann besser|Das Rad wird langsamer",
        "Was zeigt ein Hygrometer an?|die Luftfeuchtigkeit|die Windgeschwindigkeit|das Gewicht",
        "Was misst ein Barometer?|den Luftdruck|die Temperatur|die Regenmenge",
        "Womit misst man die Niederschlagsmenge (Regen)?|mit einem Regenmesser|mit einem Kompass|mit einer Waage",
        "Was bedeutet beim Notruf die erste W-Frage „Wo ist es passiert?“?|genauer Ort mit Straße, Hausnummer oder markantem Punkt|wie das Wetter ist|wann man Geburtstag hat",
        "Warum ist die W-Frage „Was ist passiert?“ für die Leitstelle wichtig?|damit die passenden Einsatzkräfte und Geräte geschickt werden|nur aus Neugier|damit es länger dauert",
        "Was bedeutet „Erste Hilfe leisten“?|schnell und sicher helfen, bis Profis eintreffen|sofort weglaufen|nichts tun",
        "Wie schützt du dich selbst, wenn du jemandem bei einer blutenden Wunde hilfst?|Einmalhandschuhe anziehen oder sauberes Tuch nutzen|Blut mit bloßen Händen abwischen|nicht helfen",
        "Welche Seite einer Rettungsdecke kommt nach außen, wenn man eine unterkühlte Person warmhalten will?|die goldene Seite nach außen (Silber zum Körper)|beide Seiten sind gleich|die rote Seite",
        "Was tust du bei Nasenbluten richtig?|Kopf leicht nach vorne beugen und kühles Tuch in den Nacken legen|Kopf weit in den Nacken legen|heiß baden",
        "Warum solltest du bei einem Brand in einem Gebäude niemals den Aufzug benutzen?|Bei Stromausfall kann man steckenbleiben und Rauch sammelt sich im Schacht|Der Aufzug ist zu schnell|Er fährt nur nach oben",
        "Wie bewegst du dich in einem verrauchten Raum zum Ausgang?|gebückt oder kriechend am Boden, da Rauch nach oben steigt|aufrecht rennend|auf einen Stuhl steigend",
        "Warum gehört Speiseöl oder Frittierfett niemals in den Abfluss?|Es verstopft Rohre und belastet die Kläranlage stark|Es reinigt die Rohre|Es wird zu Trinkwasser",
        "Wie viel Trinkwasser verbraucht eine Person in Deutschland durchschnittlich pro Tag?|etwa 120 bis 130 Liter|etwa 5 Liter|etwa 1000 Liter",
        "Wofür wird im Haushalt am meisten Trinkwasser verbraucht?|für Körperpflege (Duschen/Baden) und Toilettenspülung|zum Kochen allein|zum Blumen gießen allein",
        "Was bedeutet „Stand-by“ bei Fernsehern oder Konsolen?|Das Gerät verbraucht weiter Strom, obwohl es ausgeschaltet wirkt|Es erzeugt Strom|Es lädt die Sonne auf",
        "Wie vermeidest du unnötigen Stand-by-Stromverbrauch?|Geräte ganz ausschalten oder abschaltbare Steckerleiste nutzen|Stecker im Wasser kühlen|Fernseher laut drehen",
        "Wie heißt der Beruf, der Häuser plant und zeichnet?|Architektin oder Architekt|Bäcker|Förster",
        "Welche Aufgabe hat ein Historiker oder eine Historikerin?|die Vergangenheit anhand von Quellen erforschen|das Wetter vorhersagen|Brücken bauen",
        "Was ist eine mündliche Quelle in der Geschichte?|Erzählungen von Zeitzeugen wie Großeltern|ein altes Schwert|ein gedrucktes Gesetz",
        "Was ist eine Bildquelle in der Geschichte?|alte Fotos, Gemälde oder Postkarten|ein altes Tagebuch ohne Bilder|eine Tonaufnahme",
        "Welche Erfindung half Seefahrern früher, auch bei bewölktem Himmel die Richtung zu finden?|der Magnetkompass|das Thermometer|der Briefkasten",
        "Wie nannte man die befestigten Wohnsitze von Rittern im Mittelalter?|Burgen|Fabriken|Hochhäuser",
        "Wie viele Jahre sind ein Jahrhundert?|100 Jahre|10 Jahre|1000 Jahre",
        "Wie viele Jahre sind ein Jahrzehnt?|10 Jahre|100 Jahre|50 Jahre",
        "Wie viele Jahre sind ein Jahrtausend?|1000 Jahre|100 Jahre|500 Jahre",
        "Was bedeutet auf einer Landkarte der Maßstab 1 : 50 000?|1 cm auf der Karte entspricht 500 m in der Wirklichkeit|1 cm entspricht 50 km|1 cm entspricht 5 m",
        "Warum muss ein Fahrradhelm genau waagerecht auf dem Kopf sitzen?|Damit auch die Stirn bei einem Sturz geschützt ist|Damit er im Wind pfeift|Damit man nichts sieht",
        "Welches Schild zeigt in Deutschland eine Kraftfahrstraße an?|blaues Rechteck mit weißem Auto|roter Kreis mit Fahrrad|gelbe Raute",
        "Welches Verkehrsschild zeigt einen Kreisverkehr an?|blaues rundes Schild mit drei weißen Pfeilen im Kreis|gelbes Dreieck|rotes Achteck",
        "Wer hat in einem beschilderten Kreisverkehr in Deutschland Vorfahrt?|Fahrzeuge, die bereits im Kreisverkehr fahren|Fahrzeuge, die einfahren wollen|immer der Größere",
        "Wann blinkt man im Kreisverkehr (oder gibt ein Handzeichen mit dem Fahrrad)?|beim Ausfahren aus dem Kreisverkehr|beim Einfahren in den Kreisverkehr|gar nicht",
        "Was ist der Bremsweg beim Fahrrad auf nasser Straße im Vergleich zu trockener Straße?|er ist deutlich länger|er ist kürzer|er bleibt genau gleich",
        "Welches Gesetz regelt in Deutschland das Verhalten im Straßenverkehr?|die Straßenverkehrs-Ordnung (StVO)|das Schulgesetz|die Hausordnung",
        "Warum gibt es auf Fahrradwegen manchmal rote Farbe an Kreuzungen?|um Autofahrer besonders auf kreuzende Radfahrer aufmerksam zu machen|weil rote Farbe billiger ist|damit man dort parken darf",
        "Was tust du, wenn du im Straßenverkehr einen Fehler machst oder unsicher bist?|anhalten, absteigen und als Fußgänger sicher weitergehen|schneller fahren|einfach weiterrollen",
        "Welche Einrichtung versorgt Städte und Dörfer zuverlässig mit sauberem Trinkwasser?|die Wasserwerke|die Kraftwerke|die Klärwerke allein",
        "Welche Aufgabe hat ein Wertstoffhof in der Gemeinde?|verschiedene Wertstoffe und Sondermüll getrennt annehmen|nur Briefe verschicken|Strom herstellen",
        "Was bedeutet der Begriff „Fair Trade“ auf Lebensmitteln wie Kakao oder Bananen?|Bauern in den Herkunftsländern erhalten gerechtere Bezahlung und bessere Bedingungen|Das Produkt ist kostenlos|Es kommt immer aus Deutschland",
        "Wie heißt der erste Schritt beim sicheren Anfahren vom Fahrbahnrand mit dem Fahrrad?|zurückschauen, Handzeichen links geben und noch einmal schauen|einfach losfahren|nur klingeln",
        "Warum trägt man beim Inlineskaten neben dem Helm auch Handgelenk-, Ellbogen- und Knieschoner?|um Stürze auf hartem Asphalt sicher abzufedern|um schneller zu fahren|als Schmuck"
      ],
      4: [
        "Was bedeutet das gelbe Rautenschild?|Vorfahrtsstraße|Stopp|Sackgasse",
        "Was ist der „tote Winkel“ bei einem Lkw?|Bereich, den der Fahrer nicht sieht|der Kofferraum|die Hupe",
        "Wie verhältst du dich am Lkw an der Kreuzung?|Abstand halten und Blickkontakt suchen|direkt daneben stellen|schnell vorbeifahren",
        "Wer wählt in Deutschland den Bundestag?|die wahlberechtigten Bürgerinnen und Bürger|der König|die Schulen",
        "Welches Recht haben Kinder weltweit?|Recht auf Bildung und Schutz|nur Pflichten|keine Rechte",
        "Was bedeutet Demokratie?|Volksherrschaft|Alleinherrschaft|Zufall",
        "Welches europäische Land grenzt im Westen an Deutschland?|Frankreich|Spanien|Italien",
        "Welches Land grenzt im Süden an Deutschland?|Österreich und die Schweiz|Schweden|Portugal",
        "Welche Währung gibt es in Deutschland?|Euro|Dollar|Pfund",
        "Wie heißt die Gemeinschaft vieler europäischer Länder?|Europäische Union (EU)|UNO|FIFA",
        "Wie viele Mitgliedstaaten hat die Europäische Union (EU) aktuell?|27|16|40",
        "Welche Farben hat die Flagge der Europäischen Union?|Blau mit zwölf goldenen Sternen|Rot und Weiß|Grün und Gelb",
        "Welche drei Farben hat die deutsche Nationalflagge von oben nach unten?|Schwarz, Rot, Gold|Rot, Weiß, Blau|Schwarz, Weiß, Grün",
        "In welcher Stadt tagt der Deutsche Bundestag?|in Berlin (im Reichstagsgebäude)|in München|in Frankfurt",
        "Wie heißt das Staatsoberhaupt der Bundesrepublik Deutschland?|Bundespräsident oder Bundespräsidentin|Bürgermeister|Landrat",
        "Wer leitet die deutsche Bundesregierung?|Bundeskanzler oder Bundeskanzlerin|der Bundestagspräsident|der Bürgermeister",
        "Wie heißt die Verfassung der Bundesrepublik Deutschland?|das Grundgesetz|die Straßenverkehrsordnung|das Schulbuch",
        "In welchem Jahr wurde das Grundgesetz für die Bundesrepublik Deutschland verkündet?|1949|1990|1871",
        "Welches Datum ist in Deutschland der Tag der Deutschen Einheit?|der 3. Oktober|der 1. Mai|der 24. Dezember",
        "In welchem Jahr fiel die Berliner Mauer?|1989|1945|2000",
        "Wer beschließt in einer Gemeinde wichtige örtliche Regeln und den Haushalt?|der Gemeinderat oder Stadtrat|nur eine einzelne Person|die Feuerwehr",
        "Wie nennt man die geheime Abstimmung, bei der Bürger Vertreter wählen?|demokratische Wahl|Verlosung|Umfrage",
        "Warum sind Wahlen in einer Demokratie geheim?|Damit jeder frei und ohne Druck entscheiden kann|Damit niemand weiß, wann Wahltag ist|Weil es keine Stifte gibt",
        "Ab welchem Alter darf man in Deutschland den Bundestag wählen?|ab 18 Jahren|ab 12 Jahren|ab 25 Jahren",
        "Was bedeutet Gewaltenteilung in einem demokratischen Staat?|Macht wird auf Parlament, Regierung und Gerichte verteilt|Jeder darf tun, was er will|Nur die Polizei entscheidet alles",
        "Wer überwacht in Deutschland die Einhaltung von Gesetzen durch unabhängige Urteile?|die Gerichte (Richterinnen und Richter)|die Supermärkte|die Vereine",
        "Was bedeutet „Gleichberechtigung“ im Grundgesetz?|Alle Menschen sind vor dem Gesetz gleich|Nur manche Menschen haben Rechte|Erwachsene haben weniger Rechte",
        "Welches Dokument der Vereinten Nationen schützt seit 1989 die Rechte von Kindern?|die UN-Kinderrechtskonvention|das Wetterbuch|der Stadtplan",
        "Was bedeutet beim Fahrradfahren das Schild „Vorfahrtstraße“ mit einem schwarzen Strich quer durch?|Ende der Vorfahrtstraße|Beginn der Autobahn|Parkverbot",
        "Was bedeutet ein weißes Zusatzschild mit „Radfahrer frei“ unter einem Gehweg-Schild?|Radfahrer dürfen dort in Schrittgeschwindigkeit fahren|Radfahren ist verboten|Autos dürfen dort fahren",
        "Wann darfst du mit dem Fahrrad beim Überholen an einem stehenden Bus vorbeifahren?|nur vorsichtig in Schrittgeschwindigkeit mit Abstand – bei Warnblinker extrem langsam|mit voller Geschwindigkeit|gar nicht, man muss umdrehen",
        "Wie groß muss der seitliche Abstand von Autos beim Überholen von Radfahrern innerorts mindestens sein?|mindestens 1,5 Meter|mindestens 30 Zentimeter|gar kein Abstand",
        "Wie groß muss der seitliche Abstand von Autos beim Überholen von Radfahrern außerorts mindestens sein?|mindestens 2 Meter|mindestens 50 Zentimeter|mindestens 1 Meter",
        "Was prüft die Polizei in der 4. Klasse bei der Radfahrprüfung?|sicheres Verhalten im Verkehr und Beherrschen des Fahrrads|wie schnell man rennen kann|wie teuer das Fahrrad war",
        "Welche 4 Dinge gehören zur vollständigen Licht- und Reflektorausstattung am Fahrrad?|Scheinwerfer, Rücklicht, Reflektoren vorne/hinten/Speichen/Pedale|nur eine Taschenlampe|nur bunte Aufkleber",
        "Wozu dient ein Nabendynamo am Fahrrad?|Er erzeugt während der Fahrt zuverlässig Strom für das Fahrradlicht|Er bremst das Fahrrad|Er pumpt Luft in die Reifen",
        "Was bedeutet „Energieeffizienz“ bei Elektrogeräten?|viel Nutzen mit möglichst wenig Stromverbrauch|möglichst viel Strom verbrauchen|besonders laut arbeiten",
        "Welche Farbe hat auf dem EU-Energielabel die sparsamste Klasse (A)?|dunkelgrün|dunkelrot|schwarz",
        "Was ist der Unterschied zwischen einer Glühlampe und einer LED-Lampe?|Eine LED braucht viel weniger Strom und hält deutlich länger|Eine LED wird viel heißer|Es gibt keinen Unterschied",
        "Warum sollten kaputte Elektrogeräte nicht im Restmüll landen?|Sie enthalten wertvolle Rohstoffe und teilweise Schadstoffe|Sie sind zu leicht|Sie verbrennen zu schnell",
        "Was bedeutet „Kreislaufwirtschaft“?|Produkte werden langlebig gebaut, repariert und Rohstoffe wiederverwertet|Alles wird einmal genutzt und weggeworfen|Müll wird im Kreis gefahren",
        "Was heißt „Datenschutz“ im Internet?|persönliche Daten schützen und nicht unüberlegt weitergeben|alle Passwörter aufschreiben und teilen|keine Bücher lesen",
        "Woran erkennst du ein sicheres Passwort?|lang, mit Buchstaben, Zahlen und Sonderzeichen, nicht leicht zu erraten|dein Vorname|123456",
        "Was solltest du tun, wenn dir im Internet jemand Unbekanntes unangenehme Nachrichten schreibt?|nicht antworten, blockieren und sofort Eltern oder Lehrkräften zeigen|deine Adresse schicken|zurückbeleidigen",
        "Was sind „Fake News“ im Internet oder in sozialen Medien?|absichtlich falsche oder erfundene Nachrichten|echte Wetterberichte|alte Zeitungsartikel",
        "Wie prüfst du, ob eine Nachricht im Internet glaubwürdig ist?|mehrere seriöse Quellen vergleichen und Erwachsene fragen|sofort alles glauben|nur die Überschrift lesen",
        "Welche Erfindung veränderte im 19. Jahrhundert die weltweite Nachrichtenübermittlung durch elektrische Signale?|der Telegraf (und das Telefon)|die Postkutsche|die Steintafel",
        "Wer erfand 1876 eines der ersten brauchbaren Telefone (und ließ es patentieren)?|Alexander Graham Bell|Johannes Gutenberg|Otto Lilienthal",
        "Wer gilt in Deutschland als wichtiger Pionier der Luftfahrt mit Gleitflügen im 19. Jahrhundert?|Otto Lilienthal|Carl Benz|Werner von Siemens",
        "Wer entwickelte im 19. Jahrhundert den elektrischen Dynamo (Stromerzeuger)?|Werner von Siemens|Wilhelm Conrad Röntgen|Johannes Gutenberg",
        "Was bedeutet „Industrialisierung“ im 19. Jahrhundert?|Übergang von Handarbeit in Werkstätten zu Massenproduktion mit Maschinen in Fabriken|Abschaffung aller Maschinen|Rückkehr zur Steinzeit",
        "Warum zogen während der Industrialisierung viele Menschen vom Dorf in die Stadt?|Sie suchten Arbeit in den neuen Fabriken|Auf dem Dorf gab es keinen Boden mehr|In der Stadt gab es keine Häuser",
        "Welcher wichtige Schritt verbesserte die Lage von Kindern im 19. Jahrhundert in Deutschland?|das schrittweise Verbot von Kinderarbeit und die Schulpflicht|längere Arbeitszeiten|Abschaffung der Schulen",
        "Was ist der Unterschied zwischen „Brutto“ und „Netto“ einfach erklärt?|Brutto ist der ganze Lohn, Netto bleibt nach Steuern und Abgaben übrig|Netto ist immer mehr als Brutto|Beides ist genau gleich",
        "Warum ist Taschengeld für Kinder im Alltag sinnvoll?|Man lernt planen, sparen und verantwortungsvoll mit Geld umzugehen|Man muss sofort alles ausgeben|Man braucht nicht mehr rechnen",
        "Welche Aufgabe hat eine Verbraucherzentrale?|Sie informiert und schützt Käufer vor unfairen Angeboten|Sie verkauft Autos|Sie macht Gesetze",
        "Was bedeutet das Siegel „Bio“ auf Lebensmitteln?|Anbau ohne chemisch-synthetische Pflanzenschutzmittel und strengere Tierhaltung|Das Produkt ist immer billiger|Es kommt immer aus dem Ausland",
        "Welche Stadt ist Sitz wichtiger Institutionen der Europäischen Union (z. B. EU-Kommission)?|Brüssel|Rom|Madrid",
        "In welcher Stadt tagt das Europäische Parlament regelmäßig zu seinen Plenarsitzungen?|in Straßburg (und Brüssel)|in Wien|in Lissabon",
        "Wie heißt der gemeinsame Raum in Europa ohne regelmäßige Grenzkontrollen zwischen vielen Ländern?|Schengen-Raum|Alpen-Raum|Nordsee-Raum",
        "Warum zahlen Bürgerinnen und Bürger Steuern an Staat und Gemeinde?|Damit Schulen, Straßen, Polizei, Krankenhäuser und Parks finanziert werden|Als Strafe|Nur für Urlaub",
        "Was ist ein Kompromiss bei einer Entscheidung in der Gruppe?|Jeder gibt ein Stück nach, damit alle mit der Lösung leben können|Einer bestimmt alles allein|Man streitet weiter",
        "Welche Rolle spielt freie, unabhängige Presse in einer Demokratie?|Sie informiert Bürger vielfältig und kontrolliert Politik und Macht|Sie druckt nur Werbung|Sie darf keine Kritik äußern",
        "Wie heißt das europäische Notruf-System, mit dem man in allen EU-Ländern kostenlos Hilfe ruft?|112|999|118",
        "Was bedeutet „Medienkompetenz“ im Alltag mit Smartphone und Computer?|Medien kritisch, sicher und verantwortungsvoll nutzen|so viele Stunden wie möglich am Bildschirm sein|alles ungeprüft weiterleiten"
      ]
    }
  };

  // --- ENGLISCH NEW GAMES (100% English prompts & answers!) ---
  const EN_SENTENCES = {
    1: [
      "The sky is ___.|blue|chair|book",
      "The apple is ___.|red|pen|door",
      "Grass is ___.|green|white|table",
      "The sun is ___.|yellow|black|bag",
      "Snow is ___.|white|pink|ruler",
      "One, two, ___.|three|ten|red",
      "Four, five, ___.|six|two|nine",
      "Seven, eight, ___.|nine|one|five",
      "Two, three, ___.|four|eight|blue",
      "Eight, nine, ___.|ten|three|six",
      "I sit on a ___.|chair|ruler|door",
      "I read a ___.|book|window|pen",
      "Open the ___, please!|door|yellow|six",
      "I write with a ___.|pencil|chair|sky",
      "My books are in my ___.|bag|nose|star",
      "Put your pencil on the ___.|desk|moon|tree",
      "Look out of the ___.|window|apple|hand",
      "The teacher writes on the ___.|board|foot|grass",
      "I draw a line with a ___.|ruler|bell|leaf",
      "I stick paper with ___.|glue|chalk|stone",
      "I rub out mistakes with a ___.|rubber|table|door",
      "Draw a picture on the ___.|paper|chair|eye",
      "I have two ___.|eyes|heads|noses",
      "I smell flowers with my ___.|nose|ear|foot",
      "I listen with my ___.|ears|knees|toes",
      "I clap with my ___.|hands|teeth|eyes",
      "I smile with my ___.|mouth|arm|hair",
      "I kick a ball with my ___.|foot|nose|ear",
      "A ___ is round.|circle|square|line",
      "A ___ has four equal sides.|square|circle|heart",
      "A bright ___ shines at night.|star|chair|ruler",
      "The ___ shines in the night sky.|moon|book|pen",
      "A tall ___ grows in the park.|tree|desk|bag",
      "A pretty ___ blooms in spring.|flower|board|glue",
      "A green ___ falls from the tree.|leaf|stone|bell",
      "Please ___ down on your chair.|sit|red|five",
      "Please ___ up and say hello.|stand|blue|ten",
      "Hello! My ___ is Tom.|name|colour|book",
      "How ___ you today?|are|is|am",
      "I am ___, thank you.|fine|four|green",
      "Good ___, class!|morning|pencil|table",
      "See you ___!|soon|chair|black",
      "One and one is ___.|two|five|nine",
      "Three and two is ___.|five|eight|one",
      "Four and four is ___.|eight|three|ten",
      "Five and two is ___.|seven|four|nine",
      "Six and three is ___.|nine|two|five",
      "Five and five is ___.|ten|six|three",
      "Three and one is ___.|four|seven|two",
      "Night is very ___.|black|yellow|pink",
      "Chocolate is ___.|brown|blue|white",
      "A flamingo is ___.|pink|grey|green",
      "An elephant is ___.|grey|red|yellow",
      "Grapes can be ___.|purple|white|black",
      "Ring the school ___!|bell|leaf|sand",
      "Put the toys in the ___.|box|sky|moon",
      "We play in the soft ___.|sand|chalk|board",
      "I brush my ___ every day.|teeth|ears|knees",
      "I comb my ___ in the morning.|hair|nose|foot",
      "There are five ___ on one hand.|fingers|arms|heads",
      "There are five ___ on one foot.|toes|eyes|legs",
      "Wash your ___ with water.|face|book|ruler",
      "Bend your ___ to jump.|knees|ears|hair",
      "Pick up a heavy ___ from the ground.|stone|star|sky",
      "Draw a red ___ for Mum.|heart|desk|chalk"
    ],
    2: [
      "I drink ___.|water|shoes|hat",
      "I eat an ___.|apple|shirt|wind",
      "It is cold in ___.|winter|summer|sun",
      "It is warm in ___.|summer|snow|winter",
      "The ___ is shining.|sun|egg|carrot",
      "I wear a ___ on my head.|hat|ball|milk",
      "I wear ___ on my feet.|shoes|cheese|rain",
      "I play with a ___.|ball|bread|butter",
      "White ___ falls in winter.|snow|juice|doll",
      "Ten and ten is ___.|twenty|apple|kite",
      "I drink white ___ for breakfast.|milk|boots|snow",
      "I put yellow ___ on my bread.|butter|rain|socks",
      "I eat a sweet yellow ___.|banana|scarf|cloud",
      "Orange ___ juice is tasty.|juice|hat|wind",
      "A hen lays an ___.|egg|coat|ball",
      "Rabbits love to eat a ___.|carrot|shoe|kite",
      "Take an umbrella in the ___.|rain|cake|doll",
      "The ___ blows the leaves away.|wind|cheese|milk",
      "A grey ___ floats in the sky.|cloud|bread|boot",
      "Flowers bloom in ___.|spring|winter|snow",
      "Leaves turn brown in ___.|autumn|summer|sun",
      "Thick ___ makes it hard to see.|fog|honey|pear",
      "Wear a warm ___ in winter.|coat|pear|grape",
      "Put a ___ around your neck.|scarf|lemon|egg",
      "Wear warm ___ on your hands.|gloves|socks|shoes",
      "Put on your ___ before your shoes.|socks|hat|belt",
      "Rain ___ keep your feet dry.|boots|jeans|caps",
      "She wears a pretty blue ___.|dress|apple|wind",
      "He wears a white ___ to school.|shirt|peach|cloud",
      "A ___ keeps your trousers up.|belt|scarf|glove",
      "Wear a ___ on a sunny day.|cap|boot|coat",
      "Put on your warm wool ___.|jumper|carrot|melon",
      "She wears a red ___ and a T-shirt.|skirt|milk|snow",
      "I fly my ___ in the wind.|kite|bread|cheese",
      "My little sister hugs her ___.|teddy|onion|rain",
      "We build a big ___ with 50 pieces.|puzzle|butter|wind",
      "He beats the loud ___ in music class.|drum|pear|scarf",
      "The toy ___ can walk and talk.|robot|lemon|cloud",
      "A ___ is sour and yellow.|lemon|cake|honey",
      "A ___ is small, round and red.|cherry|potato|onion",
      "A juicy green ___ grows on a tree.|pear|pea|coat",
      "A big sweet ___ is great in summer.|melon|scarf|glove",
      "We make chips from a ___.|potato|cherry|plum",
      "A red ___ goes in a salad.|tomato|banana|boot",
      "Cutting an ___ can make you cry.|onion|apple|cake",
      "A tiny green ___ rolls off my plate.|pea|melon|hat",
      "Bees make sweet golden ___.|honey|rain|wind",
      "We eat hot ___ with a spoon.|soup|bread|shoes",
      "We bake a birthday ___.|cake|cloud|skirt",
      "I am ___ because it is my birthday!|happy|angry|tired",
      "She is ___ because she lost her toy.|sad|hungry|sunny",
      "I am ___ and want to sleep.|tired|happy|sweet",
      "I am ___ and want to eat bread.|hungry|thirsty|cold",
      "I am ___ and want some water.|thirsty|tired|sad",
      "He is ___ because his brother broke his toy.|angry|happy|warm",
      "Ten and one is ___.|eleven|twenty|twelve",
      "Ten and five is ___.|fifteen|eleven|twenty",
      "I ___ eight years old.|am|is|are",
      "She ___ my best friend.|is|am|are",
      "We ___ in the classroom.|are|is|am",
      "They ___ playing with a ball.|are|is|am",
      "My mum ___ wearing a blue jacket.|is|are|am",
      "You ___ very kind to me.|are|is|am",
      "The ___ is very sweet in tea.|sugar|onion|fog",
      "A soft sweet ___ has a fuzzy skin.|peach|pea|potato"
    ],
    3: [
      "A ___ can fly.|bird|cow|pig",
      "A ___ can swim in water.|fish|horse|mouse",
      "A ___ gives us milk.|cow|bird|dog",
      "A ___ barks: Woof!|dog|cat|sheep",
      "A ___ says: Meow!|cat|pig|duck",
      "After Monday comes ___.|Tuesday|Friday|January",
      "After Wednesday comes ___.|Thursday|Monday|March",
      "After Friday comes ___.|Saturday|Tuesday|July",
      "The first month is ___.|January|July|Friday",
      "The last month of the year is ___.|December|March|April",
      "I can ___ a book.|read|swim|jump",
      "I can ___ a picture.|draw|sing|run",
      "I can ___ a song.|sing|read|swim",
      "I can ___ very fast in the park.|run|sleep|cook",
      "I can ___ high like a frog.|jump|read|write",
      "I can ___ in the swimming pool.|swim|climb|draw",
      "A ___ has soft white wool.|sheep|fish|snake",
      "A ___ loves to eat carrots.|rabbit|shark|owl",
      "A ___ swims on the pond and quacks.|duck|lion|deer",
      "A green ___ jumps into the pond.|frog|horse|cow",
      "A ___ is pink and lives on a farm.|pig|fox|whale",
      "You can ride on a ___.|horse|mouse|spider",
      "A ___ is called the king of animals.|lion|rabbit|duck",
      "A ___ has orange and black stripes.|tiger|sheep|frog",
      "A ___ climbs trees and eats bananas.|monkey|cow|whale",
      "A ___ has eight legs and spins a web.|spider|bird|horse",
      "A ___ has no legs and slithers.|snake|goat|bear",
      "A ___ is a huge animal in the ocean.|whale|mouse|fox",
      "A ___ hunts at night and says hoot.|owl|duck|pig",
      "A red ___ lives in the forest.|fox|whale|shark",
      "A ___ has big sharp teeth in the sea.|shark|rabbit|sheep",
      "A brown ___ sleeps in winter.|bear|bird|fish",
      "A ___ lives in the woods and has antlers.|deer|cat|frog",
      "A ___ climbs rocks and gives milk.|goat|snake|spider",
      "A tiny ___ likes to eat cheese.|mouse|lion|horse",
      "We eat soup with a ___.|spoon|fork|knife",
      "We cut bread with a ___.|knife|cup|bowl",
      "We eat spaghetti with a ___.|fork|glass|bottle",
      "We put dinner on a ___.|plate|spoon|knife",
      "We drink hot tea from a ___.|cup|plate|fork",
      "We eat cereal from a ___.|bowl|knife|bottle",
      "We pour water from a ___.|bottle|fork|spoon",
      "I ___ my homework after school.|do|go|swim",
      "I ___ my teeth in the morning.|brush|cook|jump",
      "I ___ up at seven o'clock.|get|eat|read",
      "I ___ breakfast with my family.|have|walk|sing",
      "I ___ to bed at eight o'clock.|go|run|draw",
      "I can ___ a tree in the garden.|climb|sleep|laugh",
      "My dad likes to ___ tasty pasta.|cook|swim|fly",
      "She ___ got a brown dog.|has|have|is",
      "We ___ got two rabbits at home.|have|has|are",
      "He ___ play the guitar very well.|can|has|is",
      "A fish ___ walk on land.|can't|can|has",
      "The cat is sleeping ___ the bed.|under|between|next",
      "The book is lying ___ the desk.|on|in|under",
      "Put your pencils ___ the pencil case.|in|on|behind",
      "School starts ___ eight o'clock.|at|in|on",
      "___ is your favourite animal?|What|Where|Who",
      "___ do you live?|Where|When|Who",
      "___ is your birthday?|When|Where|What",
      "___ is your best friend at school?|Who|When|Where",
      "___ books are in your school bag?|How many|Who|Where",
      "I eat ___ apple every day.|an|a|are",
      "There are three ___ in the classroom.|children|childs|child",
      "Two white ___ are running in the barn.|mice|mouses|mouse"
    ],
    4: [
      "We cook food in the ___.|kitchen|garage|street",
      "I sleep in my ___.|bedroom|hospital|station",
      "Flowers grow in the ___.|garden|clock|train",
      "In the morning I eat ___.|breakfast|evening|bridge",
      "My mum is my ___.|mother|brother|father",
      "Children learn at ___.|school|car|plane",
      "A ___ flies in the sky.|plane|train|bike",
      "A ___ drives on tracks.|train|car|boat",
      "You borrow books at the ___.|library|hospital|kitchen",
      "Doctors work in a ___.|hospital|garden|school",
      "We wash our hands in the ___.|bathroom|bedroom|garden",
      "My dad is my ___.|father|sister|mother",
      "My parents' daughter is my ___.|sister|brother|father",
      "My parents' son is my ___.|brother|sister|mother",
      "Rain falls onto the ___ of the house.|roof|carpet|mirror",
      "Walk up the ___ to the second floor.|stairs|street|bridge",
      "We eat ___ at twelve o'clock.|lunch|breakfast|night",
      "We eat ___ with our family at 6 pm.|dinner|morning|clock",
      "A ___ on the wall tells the time.|clock|mirror|shelf",
      "We buy fresh bread at the ___.|bakery|cinema|museum",
      "We watch a new film at the ___.|cinema|bakery|hospital",
      "We see old paintings at the ___.|museum|airport|park",
      "Big planes land at the ___.|airport|station|market",
      "A huge ___ sails across the ocean.|ship|bus|bike",
      "Many children ride to school by ___.|bus|plane|ship",
      "A heavy ___ carries goods on the road.|truck|boat|bike",
      "Cars drive over a ___ across the river.|bridge|roof|carpet",
      "We buy fresh fruit at the ___.|market|library|bedroom",
      "Tourists sleep in a ___ on holiday.|hotel|hospital|school",
      "Wait for the bus at the ___ of the street.|corner|forest|island",
      "I look at myself in the ___.|mirror|carpet|clock",
      "Put your books back on the ___.|shelf|roof|stairs",
      "A soft ___ lies on the living room floor.|carpet|bridge|ticket",
      "Many deer and trees are in the ___.|forest|beach|airport",
      "A long ___ flows into the sea.|river|mountain|valley",
      "We swim in the calm blue ___.|lake|street|corner",
      "An ___ has water all around it.|island|valley|forest",
      "Children build sandcastles on the ___.|beach|roof|market",
      "A high ___ has snow on its peak.|mountain|river|lake",
      "A green ___ lies between two mountains.|valley|ocean|island",
      "A colourful ___ appears after rain and sun.|rainbow|suitcase|passport",
      "Pack your clothes into a ___.|suitcase|ticket|map",
      "You need a ___ to travel to another country.|passport|carpet|mirror",
      "Buy a train ___ before you get on.|ticket|tent|shelf",
      "Use a ___ to find the way in town.|map|clock|roof",
      "We sleep in a ___ when we go camping.|tent|plane|truck",
      "Germany is a ___ in Europe.|country|village|street",
      "Berlin is a very big ___.|city|village|island",
      "A small ___ has only a few houses.|village|city|ocean",
      "He ___ football every afternoon.|plays|play|playing",
      "She ___ to school by bike.|goes|go|going",
      "My cat ___ fish very much.|likes|like|liking",
      "We ___ in a small town.|live|lives|living",
      "Look! The children are ___ in the park.|running|run|runs",
      "Listen! Mia is ___ a song right now.|singing|sing|sings",
      "Tom is ___ his homework at the moment.|doing|do|does",
      "It is ___ outside, take your umbrella!|raining|rain|rains",
      "I ___ like eating spinach.|don't|doesn't|isn't",
      "She ___ play tennis on Mondays.|doesn't|don't|aren't",
      "___ you speak English at school?|Do|Does|Are",
      "___ he live near the station?|Does|Do|Is",
      "It is half ___ six (6:30).|past|to|at",
      "It is quarter ___ eight (7:45).|to|past|in",
      "Turn ___ at the traffic lights.|left|clock|map",
      "Earth is our blue ___.|planet|village|country"
    ]
  };
  const EN_QUIZ = {
    1: [
      "Which one is a colour?|green|chair|book",
      "Which one is a number?|seven|table|pen",
      "Which one is in the classroom?|ruler|blue|ten",
      "What colour is snow?|white|black|green",
      "What colour is night?|black|yellow|white",
      "How many fingers on one hand?|five|two|nine",
      "What comes after nine?|ten|eight|six",
      "Which one can you open?|window|red|three",
      "Which one do you write with?|pencil|door|bag",
      "What colour is the sun?|yellow|blue|grey",
      "What colour is fresh grass?|green|pink|brown",
      "What colour is a ripe strawberry?|red|grey|purple",
      "What colour is a clear sky?|blue|black|brown",
      "What colour is tree bark?|brown|pink|white",
      "What colour is an elephant?|grey|yellow|red",
      "What colour is a piglet?|pink|green|black",
      "What comes after one?|two|four|six",
      "What comes before five?|four|seven|nine",
      "What comes between six and eight?|seven|five|ten",
      "How many eyes do you have?|two|four|six",
      "How many noses do you have?|one|three|five",
      "How many fingers on two hands?|ten|eight|six",
      "Which one do you sit on?|chair|book|ruler",
      "Which one do you read?|book|desk|glue",
      "Which one do you carry books in?|bag|window|door",
      "Which one sticks paper together?|glue|chalk|chair",
      "Which one erases pencil marks?|rubber|pen|table",
      "Which one does the teacher write on?|board|floor|bag",
      "Which shape has no corners?|circle|square|triangle",
      "Which shape has four equal sides?|square|circle|star",
      "Which shape has three sides?|triangle|square|circle",
      "Which one shines in the sky at night?|moon|desk|pencil",
      "Which one grows in a garden?|flower|ruler|board",
      "Which one falls from trees in autumn?|leaf|stone|bell",
      "Which one is very hard on the ground?|stone|paper|grass",
      "Which body part do you see with?|eye|ear|foot",
      "Which body part do you hear with?|ear|nose|hand",
      "Which body part do you smell with?|nose|knee|arm",
      "Which body part do you eat with?|mouth|hair|toe",
      "Which body part is at the top of your body?|head|foot|knee",
      "Which body part is at the end of your leg?|foot|hand|ear",
      "Which body part grows on your head?|hair|tooth|nose",
      "What do you say when you meet someone?|Hello|Goodbye|Good night",
      "What do you say when you leave?|Goodbye|Good morning|Please",
      "What is the polite word when someone helps you?|Thank you|Sorry|No",
      "What do you say before going to sleep?|Good night|Good morning|Hello",
      "What do you say when you wake up?|Good morning|Good night|Bye",
      "What do you say if you bump into someone?|Sorry|Yes|Hello",
      "Which word asks for something politely?|Please|No|Goodbye",
      "Which one is a colour mixed from red and blue?|purple|yellow|white",
      "Which one is a colour mixed from black and white?|grey|green|red",
      "Which one is a shape of love?|heart|box|line",
      "Which one rings when school starts?|bell|leaf|sand",
      "Which one holds toys neatly?|box|sky|moon",
      "Which one is soft on a beach?|sand|chalk|stone",
      "Which one do you draw with on a blackboard?|chalk|glue|rubber",
      "Which one is white and inside your mouth?|tooth|hair|ear",
      "What is two plus three?|five|four|seven",
      "What is four plus two?|six|eight|five",
      "What is three plus five?|eight|seven|nine",
      "What is ten minus one?|nine|eight|seven",
      "What is six minus three?|three|two|four",
      "Which body part bends in the middle of your leg?|knee|finger|nose",
      "Which one is NOT a colour?|ruler|purple|brown",
      "Which one is NOT a number?|table|eight|four"
    ],
    2: [
      "Which one is a fruit?|banana|cheese|shirt",
      "Which one can you drink?|milk|bread|shoes",
      "Which one is weather?|rain|butter|doll",
      "Which one is clothing?|jacket|carrot|cloud",
      "Which one is a toy?|kite|egg|wind",
      "Which one is a vegetable?|carrot|apple|water",
      "Which season is hot?|summer|winter|snow",
      "Which one do you wear on your top half?|shirt|juice|sun",
      "Which one is food?|bread|hat|ball",
      "Which one falls from clouds in winter?|snow|shoes|table",
      "Which fruit is yellow and sour?|lemon|cherry|plum",
      "Which fruit is small, round and red?|cherry|banana|pear",
      "Which fruit grows in bunches?|grape|potato|onion",
      "Which fruit is big and green outside?|melon|cherry|pea",
      "Which vegetable is round and red?|tomato|banana|lemon",
      "Which vegetable grows underground for chips?|potato|apple|peach",
      "Which drink comes from cows?|milk|juice|soup",
      "Which drink is clear and has no taste?|water|milk|honey",
      "Which food comes from hens?|egg|bread|butter",
      "Which sweet food is made by bees?|honey|cheese|onion",
      "Which yellow food is spread on bread?|butter|water|rain",
      "Which hot food do you eat with a spoon?|soup|bread|apple",
      "Which season is the coldest?|winter|summer|spring",
      "Which season comes after winter?|spring|autumn|winter",
      "Which season comes before winter?|autumn|spring|summer",
      "What shines brightly on a warm day?|sun|fog|snow",
      "What blows trees and flies kites?|wind|cloud|sun",
      "What makes the air grey and hard to see through?|fog|sun|honey",
      "Which clothing keeps your hands warm?|gloves|socks|boots",
      "Which clothing goes around your neck?|scarf|belt|cap",
      "Which clothing do you wear inside shoes?|socks|gloves|hat",
      "Which clothing keeps your feet dry in puddles?|boots|shirt|scarf",
      "Which clothing is a warm knitted top?|jumper|skirt|cap",
      "Which clothing holds trousers up?|belt|hat|dress",
      "Which clothing are blue cotton trousers?|jeans|boots|gloves",
      "Which toy can you kick and throw?|ball|puzzle|teddy",
      "Which toy flies high in the wind?|kite|drum|doll",
      "Which toy do you put together from pieces?|puzzle|ball|kite",
      "Which toy makes loud music when you hit it?|drum|teddy|doll",
      "Which toy is soft and looks like a bear?|teddy|robot|kite",
      "Which toy looks like a little person?|doll|drum|ball",
      "Which toy is made like a walking machine?|robot|teddy|puzzle",
      "How do you feel when you smile a lot?|happy|sad|angry",
      "How do you feel when you want to cry?|sad|happy|hungry",
      "How do you feel when you need sleep?|tired|thirsty|angry",
      "How do you feel when your stomach rumbles?|hungry|tired|happy",
      "How do you feel when you need water?|thirsty|hungry|sad",
      "How do you feel when you are very cross?|angry|happy|tired",
      "Which number comes after ten?|eleven|twenty|fifteen",
      "Which number is ten plus ten?|twenty|eleven|twelve",
      "Which vegetable makes eyes water when cut?|onion|carrot|pea",
      "Which tiny green vegetable grows in pods?|pea|potato|tomato",
      "Which purple fruit has a stone inside?|plum|lemon|banana",
      "Which sweet baked treat has candles on birthdays?|cake|soup|cheese",
      "Which white crystals make tea sweet?|sugar|butter|milk",
      "Which one is NOT a fruit?|carrot|pear|peach",
      "Which one is NOT clothing?|cloud|coat|skirt",
      "Which word completes: I ___ happy today.|am|is|are",
      "Which word completes: She ___ ten years old.|is|am|are",
      "Which word completes: They ___ good friends.|are|is|am",
      "Which one is NOT weather?|jumper|rain|wind",
      "Which one is NOT a feeling?|potato|angry|tired",
      "Which one is NOT a toy?|scarf|robot|puzzle",
      "What is fifteen minus four?|eleven|twelve|ten",
      "What is twelve plus eight?|twenty|eighteen|fifteen"
    ],
    3: [
      "Which one is an animal?|rabbit|Monday|July",
      "Which one is a day of the week?|Friday|March|horse",
      "Which one is a month?|March|Tuesday|bird",
      "Which one is an action word (verb)?|jump|dog|January",
      "Which animal says Meow?|cat|cow|pig",
      "Which animal has soft wool?|sheep|fish|mouse",
      "Which day comes after Thursday?|Friday|Monday|Wednesday",
      "Which month is in summer?|July|January|February",
      "Which one is a verb for moving to music?|dance|rabbit|Monday",
      "Which animal is very small?|mouse|horse|cow",
      "Which animal barks and wags its tail?|dog|cat|duck",
      "Which animal gives us milk on a farm?|cow|lion|shark",
      "Which animal can you ride in a stable?|horse|frog|owl",
      "Which animal rolls in mud on a farm?|pig|bird|whale",
      "Which animal has long ears and hops?|rabbit|snake|spider",
      "Which animal quacks on a pond?|duck|fox|deer",
      "Which day is the first school day of the week?|Monday|Saturday|Sunday",
      "Which day comes between Monday and Wednesday?|Tuesday|Thursday|Friday",
      "Which day comes after Tuesday?|Wednesday|Sunday|Monday",
      "Which day comes before Friday?|Thursday|Tuesday|Saturday",
      "Which two days are the weekend?|Saturday and Sunday|Monday and Tuesday|Thursday and Friday",
      "Which day comes after Saturday?|Sunday|Monday|Friday",
      "Which month is the first of the year?|January|March|August",
      "Which month is the shortest of the year?|February|July|October",
      "Which month comes after March?|April|January|December",
      "Which month comes after July?|August|February|April",
      "Which month has Halloween?|October|March|July",
      "Which month has Christmas?|December|August|April",
      "Which wild animal has orange and black stripes?|tiger|lion|bear",
      "Which wild animal is the king of the savannah?|lion|fox|deer",
      "Which animal lives in the sea and is huge?|whale|frog|owl",
      "Which sea animal has sharp fins and teeth?|shark|duck|goat",
      "Which animal spins a silk web?|spider|snake|mouse",
      "Which animal has no legs at all?|snake|rabbit|horse",
      "Which bird hunts at night?|owl|duck|pig",
      "Which verb means moving in water?|swim|climb|draw",
      "Which verb means making pictures with a pencil?|draw|sing|sleep",
      "Which verb means making music with your voice?|sing|read|run",
      "Which verb means looking at words in a book?|read|jump|cook",
      "Which verb means putting words on paper?|write|swim|dance",
      "Which verb means preparing warm food?|cook|sleep|laugh",
      "Which verb means going up a tree?|climb|swim|read",
      "Which tableware do you eat soup with?|spoon|fork|knife",
      "Which tableware do you cut food with?|knife|cup|bowl",
      "Which tableware has prongs for pasta?|fork|spoon|bottle",
      "Which tableware holds hot tea or cocoa?|cup|plate|knife",
      "Which tableware is deep for cereal?|bowl|plate|fork",
      "Which food is made of small white grains?|rice|salad|chicken",
      "Which food is Italian noodles?|pasta|rice|soup",
      "Which word completes: ___ umbrella.|an|a|is",
      "Which word completes: ___ horse.|a|an|are",
      "What is the plural of child?|children|childs|childes",
      "What is the plural of mouse?|mice|mouses|mousen",
      "What is the plural of foot?|feet|foots|feets",
      "What is the plural of tooth?|teeth|tooths|teeths",
      "Which question word asks about a place?|Where|Who|When",
      "Which question word asks about a person?|Who|Where|What",
      "Which question word asks about time?|When|Who|Where",
      "Which question word asks for a reason?|Why|What|Who",
      "Which word completes: A bird ___ fly.|can|can't|has",
      "Which word completes: A fish ___ climb trees.|can't|can|is",
      "Which word completes: She ___ got two cats.|has|have|are",
      "Which word completes: We ___ got a big dog.|have|has|is",
      "Which preposition means 'unter'?|under|behind|between",
      "Which preposition means 'zwischen'?|between|on|in"
    ],
    4: [
      "Which one is a family member?|sister|station|clock",
      "Which one is a room in a house?|bathroom|bridge|plane",
      "Which one is transport?|bike|morning|mother",
      "What tells the time on a wall?|clock|street|garden",
      "Where do trains stop?|station|kitchen|bedroom",
      "What crosses a river for cars and people?|bridge|car|country",
      "When does the sun rise?|morning|evening|night",
      "Who is your parents' son?|brother|sister|mother",
      "Which vehicle has two wheels and pedals?|bike|plane|train",
      "Which one is a building?|church|breakfast|father",
      "In which room do you cook meals?|kitchen|bedroom|bathroom",
      "In which room do you sleep at night?|bedroom|kitchen|garden",
      "Where do flowers and grass grow behind a house?|garden|roof|stairs",
      "What covers the top of a house?|roof|carpet|mirror",
      "What do you walk up to reach the next floor?|stairs|shelf|street",
      "What shows your reflection on the wall?|mirror|clock|ticket",
      "Which meal do you eat in the morning?|breakfast|lunch|dinner",
      "Which meal do you eat around midday?|lunch|breakfast|night",
      "Which meal do you eat in the evening?|dinner|morning|breakfast",
      "When do stars shine in the dark sky?|night|morning|lunch",
      "Which part of the day comes before night?|evening|morning|breakfast",
      "What time is half past seven?|7:30|6:30|7:15",
      "Where do you buy fresh bread rolls?|bakery|cinema|library",
      "Where do you borrow books for free?|library|bakery|airport",
      "Where do doctors and nurses help sick people?|hospital|museum|hotel",
      "Where do you watch films on a big screen?|cinema|station|church",
      "Where do you see ancient artefacts and art?|museum|bakery|park",
      "Where do tourists rent a room on holiday?|hotel|hospital|school",
      "Where do aeroplanes take off and land?|airport|station|market",
      "Which transport sails across deep oceans?|ship|bus|truck",
      "Which transport flies high above the clouds?|plane|train|boat",
      "Which transport runs on steel rails?|train|car|bike",
      "Which transport carries many passengers in town?|bus|boat|bike",
      "Which big vehicle transports heavy boxes by road?|truck|bike|plane",
      "Which small vessel rows across a lake?|boat|train|bus",
      "Which place is full of tall trees and wildlife?|forest|beach|airport",
      "Which body of water flows from mountains to the sea?|river|lake|island",
      "Which land is completely surrounded by water?|island|valley|mountain",
      "Which sandy place is right next to the sea?|beach|forest|city",
      "Which landform is very high with rocky peaks?|mountain|river|lake",
      "Which low green land lies between hills?|valley|ocean|island",
      "Which colourful arc appears after rain and sunshine?|rainbow|weather|planet",
      "What do you pack clothes into for a holiday?|suitcase|passport|ticket",
      "Which booklet proves who you are at borders?|passport|map|tent",
      "What shows roads, rivers and towns on paper?|map|clock|carpet",
      "What do campers sleep inside outdoors?|tent|hotel|bus",
      "What do you buy to board a train or bus?|ticket|mirror|shelf",
      "Which one is larger: a city or a village?|city|village|street",
      "Which planet do humans live on?|Earth|Mars|Moon",
      "What time is quarter past four?|4:15|3:45|4:30",
      "What time is quarter to ten?|9:45|10:15|10:45",
      "Which form is correct: He ___ football.|plays|play|playing",
      "Which form is correct: She ___ to school.|goes|go|going",
      "Which form is correct: They are ___ now.|swimming|swim|swims",
      "Which negation is correct: Tom ___ like peas.|doesn't|don't|isn't",
      "Which negation is correct: We ___ have a boat.|don't|doesn't|aren't",
      "Which question is correct: ___ she live here?|Does|Do|Is",
      "What is the opposite of 'difficult'?|easy|empty|early",
      "What is the opposite of 'full'?|empty|heavy|loud",
      "What is the opposite of 'loud'?|quiet|quick|dark",
      "What is the opposite of 'clean'?|dirty|dry|deep",
      "What is the opposite of 'always'?|never|often|sometimes",
      "What does 'Turn left' mean in German?|Links abbiegen|Rechts abbiegen|Geradeaus gehen",
      "What does 'How much is it?' ask about?|the price|the time|the weather",
      "What is the polite reply to 'Thank you!'?|You're welcome!|Excuse me!|See you!"
    ]
  };

  const EN_VOCAB = {
    1:"red:rot,blue:blau,green:grün,yellow:gelb,black:schwarz,white:weiß,pink:rosa,brown:braun,grey:grau,purple:lila,one:eins,two:zwei,three:drei,four:vier,five:fünf,six:sechs,seven:sieben,eight:acht,nine:neun,ten:zehn,book:Buch,pen:Füller,pencil:Bleistift,ruler:Lineal,bag:Tasche,chair:Stuhl,table:Tisch,door:Tür,window:Fenster,desk:Pult,board:Tafel,paper:Papier,glue:Kleber,rubber:Radiergummi,chalk:Kreide,circle:Kreis,square:Quadrat,star:Stern,heart:Herz,line:Linie,box:Kiste,bell:Glocke,head:Kopf,hand:Hand,foot:Fuß,eye:Auge,ear:Ohr,nose:Nase,mouth:Mund,arm:Arm,leg:Bein,knee:Knie,hair:Haare,tooth:Zahn,face:Gesicht,finger:Finger,toe:Zeh,tree:Baum,flower:Blume,grass:Gras,leaf:Blatt,moon:Mond,sky:Himmel,stone:Stein,sand:Sand",
    2:"apple:Apfel,banana:Banane,bread:Brot,milk:Milch,water:Wasser,cheese:Käse,egg:Ei,juice:Saft,butter:Butter,carrot:Karotte,sun:Sonne,rain:Regen,snow:Schnee,wind:Wind,cloud:Wolke,fog:Nebel,summer:Sommer,winter:Winter,spring:Frühling,autumn:Herbst,shirt:Hemd,shoes:Schuhe,hat:Hut,jacket:Jacke,coat:Mantel,scarf:Schal,socks:Socken,dress:Kleid,skirt:Rock,boots:Stiefel,gloves:Handschuhe,cap:Kappe,jeans:Jeans,jumper:Pullover,belt:Gürtel,doll:Puppe,ball:Ball,kite:Drachen,teddy:Teddybär,puzzle:Puzzle,robot:Roboter,drum:Trommel,pear:Birne,plum:Pflaume,cherry:Kirsche,grape:Traube,lemon:Zitrone,melon:Melone,peach:Pfirsich,tomato:Tomate,potato:Kartoffel,onion:Zwiebel,pea:Erbse,cake:Kuchen,soup:Suppe,honey:Honig,sugar:Zucker,happy:glücklich,sad:traurig,tired:müde,hungry:hungrig,thirsty:durstig,angry:wütend,eleven:elf,twenty:zwanzig",
    3:"dog:Hund,cat:Katze,horse:Pferd,bird:Vogel,fish:Fisch,mouse:Maus,cow:Kuh,pig:Schwein,sheep:Schaf,rabbit:Kaninchen,Monday:Montag,Tuesday:Dienstag,Wednesday:Mittwoch,Thursday:Donnerstag,Friday:Freitag,Saturday:Samstag,Sunday:Sonntag,January:Januar,February:Februar,March:März,April:April,July:Juli,swim:schwimmen,run:rennen,sing:singen,dance:tanzen,read:lesen,draw:zeichnen,jump:springen,write:schreiben,cook:kochen,climb:klettern,sleep:schlafen,walk:gehen,laugh:lachen,duck:Ente,frog:Frosch,bear:Bär,lion:Löwe,tiger:Tiger,fox:Fuchs,goat:Ziege,monkey:Affe,snake:Schlange,spider:Spinne,whale:Wal,shark:Hai,owl:Eule,deer:Reh,plate:Teller,spoon:Löffel,fork:Gabel,knife:Messer,cup:Tasse,bowl:Schüssel,bottle:Flasche,glass:Glas,rice:Reis,pasta:Nudeln,chicken:Hähnchen,salad:Salat,August:August,October:Oktober,December:Dezember,homework:Hausaufgaben",
    4:"mother:Mutter,father:Vater,sister:Schwester,brother:Bruder,house:Haus,kitchen:Küche,bedroom:Schlafzimmer,garden:Garten,bathroom:Badezimmer,roof:Dach,breakfast:Frühstück,lunch:Mittagessen,dinner:Abendessen,morning:Morgen,evening:Abend,night:Nacht,clock:Uhr,school:Schule,church:Kirche,station:Bahnhof,street:Straße,bridge:Brücke,library:Bücherei,hospital:Krankenhaus,car:Auto,train:Zug,bike:Fahrrad,plane:Flugzeug,ship:Schiff,boat:Boot,bus:Bus,truck:Lastwagen,airport:Flughafen,bakery:Bäckerei,cinema:Kino,museum:Museum,hotel:Hotel,park:Park,market:Markt,corner:Ecke,stairs:Treppe,carpet:Teppich,mirror:Spiegel,shelf:Regal,forest:Wald,river:Fluss,lake:See,island:Insel,beach:Strand,country:Land,city:Stadt,village:Dorf,mountain:Berg,valley:Tal,ocean:Ozean,rainbow:Regenbogen,weather:Wetter,suitcase:Koffer,passport:Reisepass,ticket:Fahrkarte,map:Landkarte,tent:Zelt,planet:Planet,windmill:Windmühle,adventure:Abenteuer"
  };
  const HS_GROUPS = {
    1:{"Körperteile":"Arm,Bein,Kopf,Fuß,Hand,Knie,Bauch,Rücken,Schulter,Ellbogen,Stirn,Kinn","Kleidung":"Hose,Jacke,Mütze,Socke,Schal,Pullover,Kleid,Stiefel,Handschuh,T-Shirt,Mantel,Rock","Wochentage":"Montag,Dienstag,Mittwoch,Donnerstag,Freitag,Samstag,Sonntag","Monate":"Januar,Februar,März,April,Mai,Juni,Juli,August,September,Oktober,November,Dezember","Wetterarten":"Sonnenschein,Regen,Schnee,Hagel,Nebel,Gewitter,Sturm,Frost,Tau,Nieselregen,Wind,Schneeregen","Schulsachen":"Bleistift,Radiergummi,Lineal,Heft,Schulranzen,Federmäppchen,Spitzer,Schere,Klebestift,Buntstift,Füller,Tafel,Schwamm"},
    2:{"Waldtiere":"Fuchs,Reh,Wildschwein,Dachs,Eichhörnchen,Hirsch,Specht,Uhu,Baummarder,Igel,Feldhase,Kuckuck","Bauernhoftiere":"Kuh,Schwein,Schaf,Huhn,Pferd,Ziege,Gans,Ente,Truthahn,Esel,Pony,Hahn","Obst":"Apfel,Birne,Banane,Kirsche,Pflaume,Erdbeere,Traube,Orange,Pfirsich,Himbeere,Aprikose,Melone","Gemüse":"Karotte,Kartoffel,Gurke,Tomate,Paprika,Brokkoli,Blumenkohl,Zwiebel,Spinat,Radieschen,Zucchini,Kohlrabi","Werkzeuge":"Hammer,Säge,Zange,Bohrer,Feile,Schraubendreher,Schraubenschlüssel,Hobel,Meißel,Wasserwaage,Zollstock,Pinsel","Verkehrsmittel":"Fahrrad,Bus,Straßenbahn,Zug,Auto,Schiff,Flugzeug,U-Bahn,Fähre,Roller,Lkw,Motorrad"},
    3:{"Laubbäume":"Eiche,Buche,Birke,Ahorn,Linde,Kastanie,Esche,Pappel,Erle,Weide,Ulme,Hainbuche","Nadelbäume":"Fichte,Tanne,Kiefer,Lärche,Eibe,Zypresse,Zeder,Douglasie,Wacholder,Latsche","Stromleiter":"Kupfer,Eisen,Aluminium,Silber,Gold,Zinn,Stahl,Messing,Blei,Zink,Nickel,Graphit","Nichtleiter":"Glas,Gummi,Plastik,trockenes Holz,Porzellan,Papier,Wolle,Keramik,Styropor,Kork,Leder,Stoff","Teile einer Pflanze":"Wurzel,Stängel,Blatt,Blüte,Frucht,Same,Knospe,Stamm,Zweig,Rinde,Krone,Blütenblatt","Insekten":"Biene,Hummel,Marienkäfer,Libelle,Ameise,Schmetterling,Heuschrecke,Maikäfer,Wespe,Glühwürmchen,Grille,Mücke,Fliege,Ohrwurm"},
    4:{"Flüsse in Deutschland":"Rhein,Elbe,Donau,Main,Weser,Isar,Neckar,Mosel,Saale,Inn,Lech,Spree","Große Städte":"Berlin,Hamburg,München,Köln,Frankfurt,Stuttgart,Leipzig,Dresden,Düsseldorf,Dortmund,Hannover,Bremen","Seen in Deutschland":"Bodensee,Müritz,Chiemsee,Starnberger See,Ammersee,Königssee,Tegernsee,Schweriner See,Plauer See,Walchensee,Schluchsee,Edersee","Bundesländer":"Baden-Württemberg,Bayern,Berlin,Brandenburg,Bremen,Hamburg,Hessen,Mecklenburg-Vorpommern,Niedersachsen,Nordrhein-Westfalen,Rheinland-Pfalz,Saarland,Sachsen,Sachsen-Anhalt,Schleswig-Holstein,Thüringen","Gebirge in Deutschland":"Alpen,Harz,Schwarzwald,Bayerischer Wald,Erzgebirge,Taunus,Eifel,Rhön,Fichtelgebirge,Thüringer Wald,Schwäbische Alb,Odenwald","Nachbarländer Deutschlands":"Frankreich,Österreich,Schweiz,Polen,Tschechien,Dänemark,Niederlande,Belgien,Luxemburg","Planeten im Sonnensystem":"Merkur,Venus,Erde,Mars,Jupiter,Saturn,Uranus,Neptun"}
  };

  function enLevelSlice(allItems, lv) { /* EN_LEVEL_SLICE_V2 */
    const cnt = qCountForLevel(lv);
    const pool = allItems.slice();
    let start = 0;
    for (let k = 1; k < lv; k++) start += qCountForLevel(k);
    if (start + cnt <= pool.length) return mix(pool.slice(start, start + cnt));
    return pickLevelSlice(pool, lv);
  }

  function enVocabQuestions(title, g, lv) {
    const v = EN_VOCAB[g].split(",").map(x => x.split(":"));
    const others = (i, k) => mix(v.map(x => x[k]).filter(x => x !== v[i][k])).slice(0, 2);
    const misspell = (e) => {
      const m1 = e + e.slice(-1);
      let m2 = e[0] + e;
      if (m2 === m1 || m2 === e) m2 = e.slice(0, -1) + e.slice(-1) + e.slice(-1);
      return [m1, m2];
    };
    let all = [];
    if (title === "Englisch → Deutsch") all = v.map(([e, d], i) => ["Was heißt „" + e + "“?", d].concat(others(i, 1)).join("|"));
    else if (title === "Deutsch → Englisch") all = v.map(([e, d], i) => ["„" + d + "“ auf Englisch?", e].concat(others(i, 0)).join("|"));
    else if (title === "Richtig schreiben") all = v.map(([e, d]) => { const [m1, m2] = misspell(e); return ["Wie schreibt man „" + d + "“ auf Englisch?", e, m1, m2].join("|"); });
    else if (title === "Buchstabe fehlt") all = v.map(([e, d]) => { const c = e[1]; const dist = mix("aeioulrnthsm".split("").filter(x => x !== c && x !== c.toLowerCase())).slice(0, 2); return [d + ": " + e[0] + " _ " + e.slice(2), c].concat(dist).join("|"); });
    return enLevelSlice(all, lv);
  }

  function pickHsuLevelSlice(allItems, lv) {
    const cnt = qCountForLevel(lv);
    let offset = 0;
    for (let k = 1; k < lv; k++) offset += qCountForLevel(k);
    if (offset + cnt <= allItems.length) {
      return mix(allItems.slice(offset, offset + cnt));
    }
    return pickLevelSlice(allItems, lv);
  }

  function hsuGroupQuestions(title, g, lv) {
    const c = Object.entries(HS_GROUPS[g]).map(([k, s]) => [k, s.split(",")]);
    const roundRobin = (lists) => {
      const res = [];
      const maxLen = Math.max(0, ...lists.map(l => l.length));
      for (let i = 0; i < maxLen; i++) {
        for (let j = 0; j < lists.length; j++) {
          if (i < lists[j].length) res.push(lists[j][i]);
        }
      }
      return res;
    };
    let all = [];
    if (title === "Was gehört dazu?") {
      const byCat = c.map(([k, l]) => {
        const setK = new Set(l);
        const others = c.filter(x => x[0] !== k).flatMap(x => x[1]).filter(x => !setK.has(x));
        return l.map(it => ["Was gehört zu „" + k + "“?", it].concat(mix(others).slice(0, 2)).join("|"));
      });
      all = roundRobin(byCat);
    } else if (title === "Welche Gruppe?") {
      const byCat = c.map(([k, l]) =>
        l.map(it => ["Wozu gehört „" + it + "“?", k].concat(mix(c.map(x => x[0]).filter(x => x !== k)).slice(0, 2)).join("|"))
      );
      all = roundRobin(byCat);
    } else if (title === "Was passt nicht?") {
      const byCat = c.map(([k, l], ci) =>
        l.map((oddItem, ii) => {
          const targetIdx = (ci + 1 + (ii % (c.length - 1))) % c.length;
          const [tk, tl] = c[targetIdx];
          return ["Was passt NICHT zu „" + tk + "“?", oddItem].concat(mix(tl.filter(x => x !== oddItem)).slice(0, 2)).join("|");
        })
      );
      all = roundRobin(byCat);
    }
    return pickHsuLevelSlice(all, lv);
  }

  const ICON_MAP = {
    "Plus":"plus","Minus":"minus","Vergleichen":"game-vergleichen2","Ergänzen":"ergaenzen","Einmaleins":"einmaleins","Geteilt":"geteilt",
    "Verdoppeln & Halbieren":"game-verdoppeln","Nachbarzahlen":"game-nachbarzahlen","Zahlenfolgen":"game-zahlenfolgen","Sachaufgaben":"game-sachaufgaben",
    "Anlaute":"anlaute","Silben klatschen":"silben","Reime finden":"reime","Buchstabe fehlt":"buchstabe","Gegenteile":"game-gegenteile",
    "Der, die, das":"artikel","Mehrzahl":"mehrzahl","Nomen finden":"nomen","Satzzeichen":"satzzeichen","Umlaute ä, ö, ü":"rechtschreibung",
    "Wortarten":"wortarten","Vergangenheit":"vergangenheit","ie oder i":"game-ie-i","ck, tz, k oder z":"game-ck-tz",
    "Zusammengesetzte Nomen":"game-zusammengesetzt","Die vier Fälle":"faelle","das oder dass":"game-das-dass","Steigerung":"steigerung",
    "Gleiche Bedeutung":"game-synonyme","Satzglieder":"game-satzglieder",
    "Was gehört dazu?":"hsu-dazu","Welche Gruppe?":"hsu-gruppe","Was passt nicht?":"hsu-nicht",
    "Natur & Jahreszeiten":"game-natur","Verkehr & Alltag":"game-verkehr",
    "Englisch → Deutsch":"uebersetzen","Deutsch → Englisch":"game-de-en","Richtig schreiben":"schreiben",
    "English Sentences":"dialog","English Quiz":"game-en-quiz"
  };

  function catalogFor(subj, g) {
    var base = [];
    if (subj === "Deutsch") {
      if (g === 1) base = ["Anlaute", "Silben klatschen", "Reime finden", "Buchstabe fehlt", "Der, die, das", "Gegenteile"];
      else if (g === 2) base = ["Der, die, das", "Mehrzahl", "Nomen finden", "Satzzeichen", "Gegenteile", "Umlaute ä, ö, ü"];
      else if (g === 3) base = ["Wortarten", "Vergangenheit", "ie oder i", "ck, tz, k oder z", "Zusammengesetzte Nomen", "Gegenteile"];
      else base = ["Die vier Fälle", "das oder dass", "Steigerung", "Gleiche Bedeutung", "Satzglieder", "Zusammengesetzte Nomen"];
    } else if (subj === "Mathe") {
      if (g === 1) base = ["Plus", "Minus", "Vergleichen", "Ergänzen", "Verdoppeln & Halbieren", "Nachbarzahlen"];
      else if (g === 2) base = ["Plus", "Minus", "Einmaleins", "Geteilt", "Zahlenfolgen", "Sachaufgaben"];
      else if (g === 3) base = ["Plus", "Minus", "Einmaleins", "Geteilt", "Verdoppeln & Halbieren", "Sachaufgaben"];
      else base = ["Plus", "Minus", "Einmaleins", "Geteilt", "Zahlenfolgen", "Sachaufgaben"];
    } else if (subj === "HSU") {
      base = ["Was gehört dazu?", "Welche Gruppe?", "Was passt nicht?", "Natur & Jahreszeiten", "Verkehr & Alltag"];
    } else if (subj === "Englisch") {
      if (g <= 2) base = ["Englisch → Deutsch", "Deutsch → Englisch", "Tap & Listen (Bilder)", "Songs & Gesten", "English Sentences", "English Quiz"];
      else base = ["Englisch → Deutsch", "Deutsch → Englisch", "Richtig schreiben", "Buchstabe fehlt", "English Sentences", "English Quiz"];
    }
    if (window.LSPracticeCurriculum && typeof window.LSPracticeCurriculum.extraGameTitles === "function") {
      var extras = window.LSPracticeCurriculum.extraGameTitles(subj, g) || [];
      extras.forEach(function (t) { if (base.indexOf(t) < 0) base.push(t); });
    }
    return base;
  }

  function questionsFor(subj, g, title, lv) {
    if (window.LSPracticeCurriculum && typeof window.LSPracticeCurriculum.extraGameQuestions === "function") {
      var ex = window.LSPracticeCurriculum.extraGameQuestions(subj, g, title, lv);
      if (ex && ex.length) return ex;
    }
    if (subj === "Mathe") return matheGame(title, g, lv);
    if (subj === "Deutsch") { const raw = DE_BANKS[title]; const bank = Array.isArray(raw) ? raw : ((raw && raw[g]) || []); return pickDeutschLevelSlice(bank, lv); }
    if (subj === "HSU") {
      if (HSU_BANKS[title]) return pickHsuLevelSlice(HSU_BANKS[title][g] || [], lv);
      return hsuGroupQuestions(title, g, lv);
    }
    if (subj === "Englisch") {
      if (title === "English Sentences") return enLevelSlice(EN_SENTENCES[g] || [], lv);
      if (title === "English Quiz") return enLevelSlice(EN_QUIZ[g] || [], lv);
      return enVocabQuestions(title, g, lv);
    }
    return [];
  }

  function iconPath(subj, title) {
    var meta = (window.LSPracticeCurriculum && window.LSPracticeCurriculum.getGameMeta) ? window.LSPracticeCurriculum.getGameMeta(subj, currentGrade, title) : null;
    var _ic = ICON_MAP[title] || (meta && meta.icon) || ("subj-" + subj.toLowerCase());
    return (_ic.indexOf("game-") === 0 ? "img/fluffy/" : "img/games/") + _ic + ".webp";
  }

  // =========================================================================
  // RENDER ENHANCED SPIELE GRID + 10-LEVEL SELECT MODAL + GAME RUNNER
  // =========================================================================
  const SP_ORDER = ["Deutsch", "Mathe", "HSU", "Englisch"];
  let currentGrade = 1;
  let currentSubj = "Mathe";
  const SUBJ_SEL_ORDER = ["Mathe", "Deutsch", "Englisch", "HSU"];
  try { const sv = Number(localStorage.getItem("ls_spiele_grade")); if (sv >= 1 && sv <= 4) currentGrade = sv; } catch (_) {}

  function spText(k, fb) { try { const o = window.LSSpieleText && window.LSSpieleText(); if (o && o[k]) return o[k]; } catch (_) {} return fb; }

  function renderEnhancedGames() {
    try { const sv = Number(localStorage.getItem("ls_spiele_grade")); if (sv >= 1 && sv <= 4) currentGrade = sv; } catch (_) {}
    const e = ext();
    const smap = e.subjects ? { Mathe: e.subjects[0], Deutsch: e.subjects[1], Englisch: e.subjects[2], HSU: e.subjects[3] } : { Mathe: "Mathe", Deutsch: "Deutsch", Englisch: "Englisch", HSU: "HSU" };
    const gradeTxt = (g) => e.grade ? e.grade.replace("{k}", g) : "Klasse " + g;
    const fs = document.getElementById("fGameSubj");
    if (fs) {
      fs.style.display = "";
      fs.innerHTML = SUBJ_SEL_ORDER.map(function (sj) {
        return '<button type="button" class="chip ' + (currentSubj === sj ? "active" : "") + '" data-gs="' + sj + '" aria-pressed="' + (currentSubj === sj) + '"><img src="img/fluffy/test-subj-' + sj.toLowerCase() + '.webp" alt=""><span class="ls-chip-lbl">' + esc(smap[sj] || sj) + '</span></button>';
      }).join("");
      fs.querySelectorAll("[data-gs]").forEach(function (b) {
        b.onclick = function () { playSfx("tap", 0.35); currentSubj = b.dataset.gs; renderEnhancedGames(); };
      });
    }
    const gr = document.getElementById("fGameGrade");
    if (gr) {
      gr.className = "filters";
      gr.innerHTML = [1, 2, 3, 4].map(function (g) {
        return '<button type="button" class="chip ' + (currentGrade === g ? "active" : "") + '" data-gg="' + g + '" aria-pressed="' + (currentGrade === g) + '"><img src="img/fluffy/test-grade-' + g + '.webp" alt=""><span class="ls-chip-lbl">' + esc(gradeTxt(g)) + '</span></button>';
      }).join("");
      gr.querySelectorAll("[data-gg]").forEach(function (b) {
        b.onclick = function () {
          playSfx("tap", 0.35);
          currentGrade = Number(b.dataset.gg);
          try { localStorage.setItem("ls_spiele_grade", String(currentGrade)); localStorage.setItem("ls_free_grade_v1", String(currentGrade)); } catch (_) {}
          renderEnhancedGames();
          try { window.dispatchEvent(new CustomEvent("lernschatz:gradechange", { detail: { grade: currentGrade } })); } catch (_) {}
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
    }

    const locked = !allowed(currentGrade);
    let out = '';

    SP_ORDER.filter(function (s) { return s === currentSubj; }).forEach(function (s) {
      const list = catalogFor(s, currentGrade);
      const key = s.toLowerCase();
      out += '<section class="sp-sec sp-' + key + '"><div class="sp-sec-h"><img src="img/games/subj-' + key + '.webp" alt=""><strong>' + esc(smap[s] || s) + '</strong><span class="sp-count">' + list.length + ' ' + esc(spText("games", "Spiele")) + '</span>' + (locked ? '<span class="sp-seclock">🔒</span>' : '') + '</div><div class="sp-grid">';
      list.forEach(function (title) {
        const gKey = s + "|" + currentGrade + "|" + title;
        const prog = getGameProg(gKey);
        const earnedStars = Object.values(prog.stars).reduce(function (a, b) { return a + (Number(b) || 0); }, 0);
        const isFreeG = locked && typeof window.LS_IS_FREE_GAME === "function" && window.LS_IS_FREE_GAME(s, currentGrade, title);
        const cardLocked = locked && !isFreeG;
        out += '<div class="card sp-card' + (cardLocked ? " sp-locked" : "") + '">' +
          '<span class="pill sp-pill" data-subj="' + esc(s) + '" data-grade="' + currentGrade + '">' + (lang() === "de" ? esc(s) + ' • Kl.' + currentGrade : esc(smap[s] || s) + ' • ' + esc(gradeTxt(currentGrade))) + '</span>' +
          (cardLocked ? '<span class="sp-lock" aria-hidden="true"><img src="img/fluffy/ui-padlock.webp" alt="" style="width:26px;height:26px;object-fit:contain"></span>' : (isFreeG ? '<span class="ls-lv-pill" style="background:#dcfce7;color:#14532d">' + (window.LSUI && window.LSUI.lang() !== "de" ? "🎁 " + esc(window.LSUI.t("free")) + " • " + esc(tx("lv")) + " 1" : "🎁 Gratis • Lv.1") + '</span>' : '<span class="ls-lv-pill">' + esc(tx("lv")) + ' ' + prog.unlocked + '/10 • ⭐' + earnedStars + '</span>')) +
          '<img class="sp-ico" src="' + iconPath(s, title) + '" alt="" loading="lazy">' +
          '<strong class="sp-name">' + esc(title) + '</strong>' +
          (function () {
            var gm = (window.LSPracticeCurriculum && window.LSPracticeCurriculum.getGameMeta) ? window.LSPracticeCurriculum.getGameMeta(s, currentGrade, title) : null;
            return (gm && gm.badge) ? '<span class="ls-cur-badge">' + esc(gm.badge) + '</span>' : '';
          })() +
          '<button type="button" class="btn sp-play" data-lvgame="' + esc(s) + '|' + currentGrade + '|' + esc(title) + '">▶ ' + esc(tx("playLv")) + '</button>' +
          '</div>';
      });
      out += '</div></section>';
    });
    const host = document.getElementById("gGames");
    if (host) host.innerHTML = out;
  }

  // Intercept clicks on our [data-lvgame] buttons (respecting subscription gating!)
  document.addEventListener("click", function (e) {
    const b = e.target && e.target.closest ? e.target.closest("[data-lvgame]") : null;
    if (!b) return;
    e.stopPropagation();
    e.preventDefault();
    const parts = b.dataset.lvgame.split("|");
    const subj = parts[0], g = Number(parts[1]), title = parts.slice(2).join("|");
    playSfx("tap", 0.38);
    const freeOnly = !allowed(g) && typeof window.LS_IS_FREE_GAME === "function" && window.LS_IS_FREE_GAME(subj, g, title);
    if (!allowed(g) && !freeOnly) {
      toast((typeof window.LSt === "function" ? window.LSt(17) : "Abo für Klasse {k} nötig").replace("{k}", g));
      if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") window.LS_OPEN_DEMO_LIMIT_MODAL("games", g); else if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(g);
      return;
    }
    openLevelSelectModal(subj, g, title);
  }, true);

  // ---------------- 3D Level-Select Modal (10 Levels + 3D Padlocks) ----------------
  function ensureLevelModal() {
    let m = document.getElementById("levelModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "levelModal";
    m.className = "ls-sub-modal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="ls-sub-card ls-lv-card">' +
        '<div class="ls-sub-h">' +
          '<img id="lvModalIco" src="img/nav/games.webp" alt="">' +
          '<div class="ls-sub-tt"><strong id="lvModalT"></strong><span id="lvModalS"></span></div>' +
          '<button type="button" id="lvModalX" aria-label="Schließen">✕</button>' +
        '</div>' +
        '<div class="ls-sub-b" id="lvModalB"></div>' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) closeLevelModal(); });
    m.querySelector("#lvModalX").onclick = function () { playSfx("tap", 0.38); closeLevelModal(); };
    return m;
  }

  function openLevelSelectModal(subj, g, title) {
    const m = ensureLevelModal();
    m.querySelector("#lvModalX").setAttribute("aria-label", spText("gameClose", "Schließen"));
    const e = ext();
    const smap = e.subjects ? { Mathe: e.subjects[0], Deutsch: e.subjects[1], Englisch: e.subjects[2], HSU: e.subjects[3] } : {};
    const gTxt = e.grade ? e.grade.replace("{k}", g) : "Klasse " + g;
    const gKey = subj + "|" + g + "|" + title;
    const prog = getGameProg(gKey);
    m.dir = (lang() === "ar" || lang() === "fa") ? "rtl" : "ltr";
    m.querySelector("#lvModalIco").src = iconPath(subj, title);
    m.querySelector("#lvModalT").textContent = title;
    m.querySelector("#lvModalS").textContent = (smap[subj] || subj) + " • " + gTxt;

    const body = m.querySelector("#lvModalB");
    let html = '<p class="ls-lv-hint">' + esc(tx("passHint")) + '</p><div class="ls-lv-grid">';
    const paid = allowed(g);
    const maxUnlocked = paid ? prog.unlocked : 1;
    for (let lv = 1; lv <= 10; lv++) {
      const isUnlocked = lv <= maxUnlocked;
      const stCount = Number(prog.stars[String(lv)]) || 0;
      const isDone = stCount > 0;
      html += '<button type="button" class="ls-lv-btn ' + (isDone ? "done" : isUnlocked ? "open" : "locked") + '" data-pick-lv="' + lv + '">' +
        (isUnlocked
          ? '<span class="ls-lv-num">' + lv + '</span><span class="ls-lv-stars">' + (isDone ? "★".repeat(stCount) + '<i class="off">' + "★".repeat(3 - stCount) + '</i>' : "▶") + '</span>'
          : '<img class="ls-lv-pad" src="img/fluffy/ui-padlock.webp" alt=""><span class="ls-lv-num-l">' + esc(tx("level")) + ' ' + lv + '</span>') +
        '</button>';
    }
    html += '</div>';
    body.innerHTML = html;

    body.querySelectorAll("[data-pick-lv]").forEach(function (btn) {
      btn.onclick = function () {
        const lv = Number(btn.dataset.pickLv);
        if (lv > maxUnlocked) {
          if (!paid) {
            closeLevelModal();
            if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") window.LS_OPEN_DEMO_LIMIT_MODAL("games", g); else if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(g);
            return;
          }
          btn.classList.remove("ls-shake");
          void btn.offsetWidth;
          btn.classList.add("ls-shake");
          toast("🔒 " + tx("lockedMsg").replace("{l}", lv - 1));
          return;
        }
        playSfx("tap", 0.38);
        closeLevelModal();
        startLevelGame(subj, g, title, lv);
      };
    });

    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");
  }

  function closeLevelModal() {
    const m = document.getElementById("levelModal");
    if (!m || !m.classList.contains("open")) return false;
    m.classList.remove("open");
    unlockScrollIfNone();
    return true;
  }

  // ---------------- Play a Specific Game Level inside #spModal ----------------
  function ensureSpModal() {
    let m = document.getElementById("spModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "spModal";
    m.className = "sp-modal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="sp-modal-card"><div class="sp-modal-h"><img id="spModalIco" alt=""><div class="sp-modal-tt"><strong id="spModalT"></strong><span id="spModalS"></span></div><button type="button" id="spModalX" aria-label="Schließen">✕</button></div><div class="sp-modal-b" id="spModalB"></div></div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (ev) { if (ev.target === m && typeof window.LS_CLOSE_GAME === "function") window.LS_CLOSE_GAME(); });
    m.querySelector("#spModalX").setAttribute("aria-label", spText("gameClose", "Schließen"));
    m.querySelector("#spModalX").onclick = function () { if (typeof window.LS_CLOSE_GAME === "function") window.LS_CLOSE_GAME(); };
    return m;
  }

  function startLevelGame(subj, g, title, lv) {
    // Free users may only play level 1 of the free game; higher levels open the subscription offer
    if (!allowed(g) && Number(lv) > 1) {
      if (typeof window.LS_CLOSE_GAME === "function") window.LS_CLOSE_GAME();
      if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") window.LS_OPEN_DEMO_LIMIT_MODAL("games", g); else if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(g);
      return;
    }
    const list = questionsFor(subj, g, title, lv);
    if (!list.length) return;
    const m = ensureSpModal();
    document.getElementById("spModalX").setAttribute("aria-label", spText("gameClose", "Schließen"));
    const box = document.getElementById("spModalB");
    const e = ext();
    const smap = e.subjects ? { Mathe: e.subjects[0], Deutsch: e.subjects[1], Englisch: e.subjects[2], HSU: e.subjects[3] } : {};
    const gTxt = e.grade ? e.grade.replace("{k}", g) : "Klasse " + g;
    const gKey = subj + "|" + g + "|" + title;
    const progressSession = window.LSAccountProgress.session();

    m.dataset.subject = subj;
    m.dataset.grade = String(g);
    m.dataset.title = title;
    document.getElementById("spModalT").textContent = title + " • " + tx("level") + " " + lv;
    document.getElementById("spModalS").textContent = (smap[subj] || subj) + " • " + gTxt;
    document.getElementById("spModalIco").src = iconPath(subj, title);

    let n = 0, ok = 0;
    m.classList.add("open");
    document.documentElement.classList.add("sp-lock");
    document.body.classList.add("sp-lock");

    function show() {
      if (progressSession !== window.LSAccountProgress.session()) return;
      if (n >= list.length) {
        const res = recordGameLevel(gKey, lv, ok, list.length);
        renderEnhancedGames();
        const celebrate = res.unlockedNext || res.userLeveledUp;
        if (celebrate) {
          setTimeout(function () { playSfx("levelup", 0.88); }, 180);
        }
        const banners = [];
        if (res.unlockedNext && allowed(g)) banners.push('<div class="ls-lvup-pill">🔓 ' + esc(tx("unlockedBanner").replace("{l}", res.nextLevel)) + '</div>');
        if (res.userLeveledUp) banners.push('<div class="ls-lvup-pill gold">🚀 ' + esc(tx("userLvUp").replace("{l}", res.userLevel)) + '</div>');

        box.innerHTML =
          '<div class="sp-done' + (celebrate ? " ls-lvup-done" : "") + '">' +
            (celebrate ? '<div class="ls-confetti" aria-hidden="true">🎉 ✨ 🎊 ⭐ 🎉</div>' : '') +
            '<img src="img/games/trophy.webp" alt="">' +
            '<div class="sp-stars">' + "★".repeat(res.stars) + '<span class="sp-star-off">' + "★".repeat(3 - res.stars) + '</span></div>' +
            '<div class="ls-xp-gained">' + esc(tx("xpEarned").replace("{x}", res.gained)) + '</div>' +
            banners.join("") +
            '<strong>' + esc(title) + ' — ' + esc(tx("level")) + ' ' + lv + '</strong>' +
            '<p>' + esc(tx("resultLine").replace("{ok}", ok).replace("{tot}", list.length)) + '</p>' +
            (!res.passed ? '<p class="ls-retry-note">' + esc(tx("tryAgainHint")) + '</p>' : '') +
            '<div class="sp-done-btns">' +
              (res.passed && lv < 10 && allowed(g)
                ? '<button type="button" class="btn sp-play" id="spNextLv">▶ ' + esc(tx("nextLevelBtn")) + ' (' + (lv + 1) + ')</button>'
                : '<button type="button" class="btn sp-play" id="spAgain">▶ ' + esc(tx("again")) + '</button>') +
              '<button type="button" class="btn sp-close2" id="spAllLv">' + esc(tx("levelsBtn")) + '</button>' +
            '</div>' +
          '</div>';

        const nxt = document.getElementById("spNextLv");
        if (nxt) nxt.onclick = function () { playSfx("tap", 0.38); startLevelGame(subj, g, title, lv + 1); };
        const ag = document.getElementById("spAgain");
        if (ag) ag.onclick = function () { playSfx("tap", 0.38); startLevelGame(subj, g, title, lv); };
        const allB = document.getElementById("spAllLv");
        if (allB) allB.onclick = function () {
          playSfx("tap", 0.38);
          if (typeof window.LS_CLOSE_GAME === "function") window.LS_CLOSE_GAME();
          openLevelSelectModal(subj, g, title);
        };
        box.scrollTop = 0;
        return;
      }

      const rawItem = list[n];
      let q, opts, right, itemObj = null;
      if (typeof rawItem === "string") {
        const parts = rawItem.split("|");
        q = parts[0]; opts = parts.slice(1); right = opts[0];
      } else {
        itemObj = rawItem;
        q = rawItem.q;
        opts = (rawItem.opts || []).slice();
        right = opts[rawItem.ans || 0];
      }
      const shuffled = mix(opts);
      let first = true;
      const pct = Math.round((n / list.length) * 100);
      const qTag = itemObj && (itemObj.strategy || itemObj.tier || itemObj.badge);
      const audioAttrs = (itemObj && itemObj.audioText)
        ? ' data-audio-text="' + esc(itemObj.audioText) + '" data-audio-lang="' + esc(itemObj.audioLang || (subj === "Englisch" ? "en-GB" : "de-DE")) + '"'
        : "";
      box.innerHTML =
        '<div class="sp-progress"><span>' + (n + 1) + ' / ' + list.length + '</span><div class="sp-bar"><i style="width:' + pct + '%"></i></div><span class="sp-ok">⭐ ' + ok + '</span></div>' +
        (qTag ? '<div class="ls-q-tag">' + esc(qTag) + '</div>' : "") +
        '<p class="sp-q"' + audioAttrs + '>' + esc(q) + '</p>' +
        '<div class="sp-opts">' + shuffled.map(function (x, i) { return '<button type="button" class="opt sp-opt" data-c="' + i + '">' + esc(x) + '</button>'; }).join("") + '</div>' +
        '<div class="ls-fb-slot" id="lsGameFb"></div>';

      const wrongLabels = {"de":"Falsch!","en":"Wrong!","fr":"Incorrect !","ro":"Greșit!","tr":"Yanlış!","pl":"Niepoprawnie!","ru":"Неправильно!","ar":"خطأ!","it":"Sbagliato!","es":"¡Incorrecto!","uk":"Неправильно!","fa":"نادرست!","sr":"Netačno!"};
      let advanced = false;
      function renderFeedback(correct) {
        const fb = document.getElementById("lsGameFb");
        if (!fb) return;
        const label = correct ? "\u2705 " + tx("correctToast") : "\u274c " + (wrongLabels[lang()] || wrongLabels.de);
        fb.innerHTML =
          '<div class="ls-fb-box' + (correct ? '' : ' ls-fb-wrong') + '" role="status">' +
            '<div class="ls-fb-ans">' + esc(label) + '</div>' +
            '<button type="button" class="btn sp-play ls-fb-next" id="lsFbNext">Weiter \u25b6</button>' +
          '</div>';
        document.getElementById("lsFbNext").onclick = function () {
          if (advanced) return;
          advanced = true;
          box.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; });
          try { if (window.LSGameAudio && window.LSGameAudio.stop) window.LSGameAudio.stop(); } catch (_) {}
          try { if (window.LernSchatzTTS && window.LernSchatzTTS.stop) window.LernSchatzTTS.stop(); } catch (_) {}
          playSfx("tap", 0.35);
          n++;
          show();
        };
      }
      box.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (advanced || b.disabled || b.classList.contains("bad")) return;
          if (shuffled[Number(b.dataset.c)] !== right) {
            first = false;
            b.classList.add("bad");
            renderFeedback(false);
            return;
          }
          if (first) ok++;
          b.classList.add("ok");
          box.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; });
          renderFeedback(true);
        };
      });
      box.scrollTop = 0;
    }
    show();
  }

  // =========================================================================
  // CSS
  // =========================================================================
  const CSS = [
    "#lsHdrAvatar{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:2.5px solid rgba(255,255,255,.92);border-radius:50%;cursor:pointer;background:linear-gradient(180deg,#ffffff,#e0f2fe);box-shadow:0 3px 0 rgba(15,23,42,.28),0 4px 10px rgba(0,0,0,.22);transition:transform .08s ease;-webkit-tap-highlight-color:transparent}",
    "#lsHdrAvatar:active{transform:scale(.94)}",
    ".ls-hav-ring{width:38px;height:38px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center}",
    ".ls-av-init{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.1rem;color:#fff;background:linear-gradient(135deg,#0f766e,#0284c7)}",
    ".ls-hav-lv{position:absolute;bottom:-5px;right:-6px;padding:1px 6px;border-radius:999px;font-size:.66rem;font-weight:900;line-height:1.2;color:#78350f;background:linear-gradient(180deg,#fef08a,#f59e0b);border:1.5px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.25)}",
    ".ls-prof-hero{display:flex;align-items:center;gap:14px;padding:12px;border-radius:20px;background:linear-gradient(135deg,#f0fdfa,#e0f2fe);border:1.5px solid #bae6fd;margin-bottom:12px}",
    ".ls-prof-avwrap{position:relative;flex:0 0 auto}",
    ".ls-prof-av{width:76px;height:76px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;border:3px solid #fff;background:#fff;box-shadow:0 5px 0 #0f766e,0 8px 16px rgba(15,118,110,.25)}",
    ".ls-prof-av .ls-av-init{font-size:2rem}",
    ".ls-prof-lvbadge{position:absolute;bottom:-6px;right:-6px;padding:3px 9px;border-radius:999px;font-size:.78rem;font-weight:900;color:#78350f;background:linear-gradient(180deg,#fef08a,#f59e0b);border:2px solid #fff;box-shadow:0 3px 6px rgba(0,0,0,.2)}",
    ".ls-prof-info strong{display:block;font-size:1.12rem;color:#0f172a;word-break:break-word}",
    ".ls-prof-lvtxt{margin-top:4px;font-size:.9rem;font-weight:800;color:#0f766e}",
    ".ls-xp-box{padding:12px;border-radius:18px;background:#fff;border:1.5px solid #e2e8f0;box-shadow:0 4px 0 #e2e8f0;margin-bottom:12px}",
    ".ls-xp-top{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.82rem;font-weight:800;color:#334155;margin-bottom:7px;flex-wrap:wrap}",
    ".ls-xp-bar{height:14px;border-radius:999px;background:#e2e8f0;overflow:hidden;box-shadow:inset 0 2px 3px rgba(0,0,0,.1)}",
    ".ls-xp-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#14b8a6,#f59e0b);transition:width .35s ease}",
    ".ls-prof-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}",
    ".ls-pstat{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border-radius:18px;text-align:center}",
    ".ls-pstat span{font-size:1.35rem;line-height:1}",
    ".ls-pstat strong{font-size:1.25rem;font-weight:900;color:#0f172a}",
    ".ls-pstat em{font-style:normal;font-size:.72rem;font-weight:800;color:#475569}",
    ".ls-ps1{background:linear-gradient(180deg,#fffbeb,#fef3c7);box-shadow:0 4px 0 #fcd34d}",
    ".ls-ps2{background:linear-gradient(180deg,#f0fdfa,#ccfbf1);box-shadow:0 4px 0 #5eead4}",
    ".ls-ps3{background:linear-gradient(180deg,#eff6ff,#dbeafe);box-shadow:0 4px 0 #93c5fd}",
    ".ls-prof-acts{display:flex;flex-direction:column;gap:8px}",
    ".ls-prof-btn2{width:100%;min-height:46px;border:none;border-radius:15px;font-family:inherit;font-size:.92rem;font-weight:800;color:#0f172a;cursor:pointer;background:linear-gradient(180deg,#f8fafc,#e2e8f0);box-shadow:0 4px 0 #cbd5e1}",
    ".ls-prof-btn2:active{transform:translateY(3px);box-shadow:0 1px 0 #cbd5e1}",
    ".ls-lv-pill{font-size:.72rem;font-weight:900;color:#0f766e;background:#ccfbf1;padding:3px 9px;border-radius:999px;margin-bottom:2px}",
    ".ls-lv-hint{margin:0 0 12px;font-size:.86rem;font-weight:700;color:#475569;text-align:center}",
    ".ls-lv-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
    "@media(min-width:440px){.ls-lv-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}",
    ".ls-lv-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:84px;padding:10px 6px;border:none;border-radius:20px;font-family:inherit;cursor:pointer;transition:transform .08s ease,box-shadow .08s ease;-webkit-tap-highlight-color:transparent}",
    ".ls-lv-btn.open{color:#fff;background:linear-gradient(180deg,#38bdf8,#0284c7);box-shadow:0 5px 0 #075985,0 8px 14px rgba(2,132,199,.25),inset 0 1px 0 rgba(255,255,255,.4)}",
    ".ls-lv-btn.open:active{transform:translateY(3px);box-shadow:0 2px 0 #075985}",
    ".ls-lv-btn.done{color:#14532d;background:linear-gradient(180deg,#fef9c3,#bbf7d0);box-shadow:0 5px 0 #22c55e,0 8px 14px rgba(34,197,94,.2),inset 0 1px 0 #fff}",
    ".ls-lv-btn.done:active{transform:translateY(3px);box-shadow:0 2px 0 #22c55e}",
    ".ls-lv-btn.locked{color:#64748b;background:linear-gradient(180deg,#f1f5f9,#e2e8f0);box-shadow:0 5px 0 #cbd5e1;opacity:.92}",
    ".ls-lv-num{font-size:1.55rem;font-weight:900;line-height:1}",
    ".ls-lv-stars{font-size:.95rem;font-weight:900;letter-spacing:1px;color:#f59e0b}",
    ".ls-lv-btn.open .ls-lv-stars{color:#fff;font-size:.85rem}",
    ".ls-lv-stars i.off{font-style:normal;color:#cbd5e1}",
    ".ls-lv-pad{width:38px;height:38px;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(0,0,0,.18))}",
    ".ls-lv-num-l{font-size:.76rem;font-weight:800;color:#475569}",
    "@keyframes lsShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}",
    ".ls-shake{animation:lsShake .25s ease}",
    ".ls-lvup-done{background:linear-gradient(180deg,#fffbeb,#ffffff);border-radius:20px;padding:10px 6px}",
    ".ls-confetti{font-size:1.5rem;letter-spacing:6px;margin-bottom:4px}",
    ".ls-xp-gained{display:inline-block;margin:6px 0;padding:4px 12px;border-radius:999px;font-size:.9rem;font-weight:900;color:#0f766e;background:#ccfbf1;box-shadow:0 2px 0 #5eead4}",
    ".ls-lvup-pill{margin:6px auto;padding:7px 14px;border-radius:14px;font-size:.92rem;font-weight:900;color:#14532d;background:linear-gradient(180deg,#dcfce7,#86efac);box-shadow:0 3px 0 #22c55e;max-width:300px}",
    ".ls-lvup-pill.gold{color:#78350f;background:linear-gradient(180deg,#fef08a,#f59e0b);box-shadow:0 3px 0 #b45309}",
    ".ls-retry-note{font-size:.82rem;color:#b45309;font-weight:700;margin:4px 0 8px}",
    ".ls-cur-badge{display:inline-block;margin:2px 0 4px;padding:3px 8px;border-radius:999px;font-size:.68rem;font-weight:800;line-height:1.2;color:#0f766e;background:#ccfbf1;border:1px solid #99f6e4;max-width:100%;text-align:center}",
    ".ls-q-tag{display:inline-block;margin:0 auto 6px;padding:3px 10px;border-radius:999px;font-size:.74rem;font-weight:800;color:#4338ca;background:#e0e7ff;border:1px solid #c7d2fe}",
    ".ls-fb-box{margin-top:12px;padding:12px 14px;border-radius:18px;background:linear-gradient(180deg,#ecfdf5,#f0fdfa);border:2px solid #6ee7b7;text-align:left;box-shadow:0 4px 12px rgba(16,185,129,.12)}",
    ".ls-fb-ans{font-size:.92rem;font-weight:800;color:#065f46;margin-bottom:4px}",
    ".ls-fb-exp{font-size:.86rem;line-height:1.4;color:#1e293b;margin-bottom:10px}",
    ".ls-fb-next{width:100%;justify-content:center;padding:10px 14px;font-size:.95rem;margin-top:10px}",
    ".ls-fb-box.ls-fb-wrong{background:linear-gradient(180deg,#fef2f2,#fff1f2);border-color:#fca5a5;box-shadow:0 4px 12px rgba(239,68,68,.10)}",
    ".ls-fb-wrong .ls-fb-ans{color:#991b1b}"
  ].join("\n");

  function injectCss() {
    if (document.getElementById("ls-levels-prof-css")) return;
    const s = document.createElement("style");
    s.id = "ls-levels-prof-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // Gentle UI tap sound on 3D buttons/tiles/nav + bonus XP for checking worksheets/tests
  let lastBonusAt = 0;
  function bindGlobalUi() {
    document.addEventListener("click", function (e) {
      const t = e.target && e.target.closest ? e.target.closest(".ls-tile, .nav button, .ls-hg, #lsAccAboBtn") : null;
      if (t) playSfx("tap", 0.35);

      // Optional small XP bonus when checking a worksheet or finishing a test (no locks!)
      const chk = e.target && e.target.closest ? e.target.closest("#svCheck, .sv-btn-chk, #tEnd, #chkF") : null;
      if (chk && Date.now() - lastBonusAt > 4000) {
        lastBonusAt = Date.now();
        addBonusXP(15);
      }
    }, false);
  }

  function wrapBack() {
    if (window.__lsProfBackWrapped) return;
    window.__lsProfBackWrapped = true;
    const prev = window.LernSchatzBack;
    window.LernSchatzBack = function () {
      if (closeProfileModal()) return true;
      if (closeLevelModal()) return true;
      return typeof prev === "function" ? prev() : false;
    };
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeProfileModal(); closeLevelModal(); }
    });
  }

  function init() {
    injectCss();
    preloadSfx();
    ensureHeaderAvatar();
    bindGlobalUi();
    wrapBack();

    // Override LS_RENDER_GAMES so Spiele uses our 10-level catalog
    window.LS_RENDER_GAMES = renderEnhancedGames;
    renderEnhancedGames();

    window.addEventListener("lernschatz:langchange", function () {
      updateHeaderAvatar(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS();
      renderEnhancedGames();
    });
    window.addEventListener("lernschatz:authchange", function () { updateHeaderAvatar(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS(); });
    window.addEventListener("lernschatz:profilechange", function () { updateHeaderAvatar(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS(); if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS(); });
    window.addEventListener("lernschatz:progressswitch", function () {
      updateHeaderAvatar();
      if (window.LS_UPDATE_HOME_PROGRESS) window.LS_UPDATE_HOME_PROGRESS();
      const pm = document.getElementById("profileModal");
      if (pm) {
        if (pm.classList.contains("open")) openProfileModal();
        else {
          document.getElementById("profModalS").textContent = "";
          document.getElementById("profModalB").innerHTML = "";
        }
      }
    });
    window.addEventListener("lernschatz:gradechange", renderEnhancedGames);

    // Also sync if hero grade chip is clicked on Home
    document.addEventListener("click", function (e) {
      const hg = e.target && e.target.closest ? e.target.closest("[data-hg]") : null;
      if (hg) {
        currentGrade = Number(hg.dataset.hg);
        try { localStorage.setItem("ls_spiele_grade", String(currentGrade)); } catch (_) {}
        renderEnhancedGames();
      }
    }, false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
