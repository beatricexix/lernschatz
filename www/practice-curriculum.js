/* LernSchatz – practice-curriculum.js
   LehrplanPLUS Bayern + deutschlandweite Inhalte (Alle 16 Bundesländer) für Spiele & Tests.
   - Neue Spiele (Mathe, Deutsch, Englisch, HSU, Kl. 1–4) mit strukturierten Aufgaben & Erklärungen
   - Neue Check-Tests (Kl. 1–4) mit Metadaten (Zyklus, Lernbereich, Basis/Extra, Strategie)
   - Universeller Erklärungs-Helfer window.LSPracticeExplain(...) für ALLE Spiele & Tests
*/
(function (root) {
  "use strict";

  function Q(q, opts, ans, explain, extra) {
    var o = { q: q, opts: opts, ans: ans, explain: explain };
    if (extra) {
      Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
    }
    return o;
  }

  // =========================================================================
  // 1. METADATA & BADGES FOR EXISTING + NEW GAMES
  // =========================================================================
  var GAME_META = {
    // Mathe
    "Mathe|1|Verliebte Zahlen & Zahlzerlegung": { badge: "Zyklus 1/2", category: "Zahlen & Operationen", icon: "plus" },
    "Mathe|2|Zehnerübergang & Hundertertafel": { badge: "Zyklus 1/2", category: "Zahlen & Operationen", icon: "game-zahlenfolgen" },
    "Mathe|3|Abziehverfahren mit Entbündeln": { badge: "Zyklus 3/4 · Bayern", category: "Schriftliches Rechnen", icon: "minus" },
    "Mathe|3|Schriftlich Teilen (bis 10 & mit Rest)": { badge: "Fortgeschritten / Ende Klasse 3", category: "Schriftliches Rechnen", icon: "geteilt" },
    "Mathe|4|Abziehverfahren mit Entbündeln": { badge: "Zyklus 3/4 · Bayern", category: "Schriftliches Rechnen", icon: "minus" },
    "Mathe|4|Schriftlich Malnehmen (1- & 2-stellig)": { badge: "Zyklus 3/4", category: "Schriftliches Rechnen", icon: "einmaleins" },
    "Mathe|4|Schriftlich Teilen (bis 10 & mit Rest)": { badge: "Zyklus 3/4", category: "Schriftliches Rechnen", icon: "geteilt" },

    // Deutsch
    "Deutsch|1|Druckschrift → VA & SAS": { badge: "Zyklus 1/2 · Bayern", category: "Schreiben (VA / SAS)", icon: "schreiben" },
    "Deutsch|2|Druckschrift → VA & SAS": { badge: "Zyklus 1/2 · Bayern", category: "Schreiben (VA / SAS)", icon: "schreiben" },
    "Deutsch|3|Grundwortschatz: Strategien": { badge: "Grundwortschatz", category: "Rechtschreib-Strategien", icon: "rechtschreibung" },
    "Deutsch|3|Artikel (der/die/das) & Plural": { badge: "Zyklus 3/4 · DaZ-Fit", category: "Nomen & Artikel", icon: "artikel" },
    "Deutsch|4|Grundwortschatz: Strategien": { badge: "Grundwortschatz", category: "Rechtschreib-Strategien", icon: "rechtschreibung" },
    "Deutsch|4|Zeiten & Satzproben": { badge: "Zyklus 3/4 · Grammatik", category: "Grammatik & Satzglieder", icon: "game-satzglieder" },

    // Englisch
    "Englisch|1|Englisch → Deutsch": { badge: "Optional / Spielend entdecken (Bayern)", category: "Hören & Verstehen" },
    "Englisch|1|Deutsch → Englisch": { badge: "Optional / Spielend entdecken (Bayern)", category: "Hören & Verstehen" },
    "Englisch|1|Tap & Listen (Bilder)": { badge: "Optional / Spielend entdecken (Bayern)", category: "Picture Dictionary", icon: "uebersetzen" },
    "Englisch|1|Songs & Gesten": { badge: "Optional / Spielend entdecken (Bayern)", category: "Spielend entdecken", icon: "dialog" },
    "Englisch|1|English Sentences": { badge: "Optional / Spielend entdecken (Bayern)", category: "Kurze Sätze" },
    "Englisch|1|English Quiz": { badge: "Optional / Spielend entdecken (Bayern)", category: "Spielend entdecken" },

    "Englisch|2|Englisch → Deutsch": { badge: "Optional / Spielend entdecken (Bayern)", category: "Hören & Verstehen" },
    "Englisch|2|Deutsch → Englisch": { badge: "Optional / Spielend entdecken (Bayern)", category: "Hören & Verstehen" },
    "Englisch|2|Tap & Listen (Bilder)": { badge: "Optional / Spielend entdecken (Bayern)", category: "Picture Dictionary", icon: "uebersetzen" },
    "Englisch|2|Songs & Gesten": { badge: "Optional / Spielend entdecken (Bayern)", category: "Spielend entdecken", icon: "dialog" },
    "Englisch|2|English Sentences": { badge: "Optional / Spielend entdecken (Bayern)", category: "Kurze Sätze" },
    "Englisch|2|English Quiz": { badge: "Optional / Spielend entdecken (Bayern)", category: "Spielend entdecken" },

    "Englisch|3|Basis-Wortschatz": { badge: "Basis-Wortschatz (1–2 Std.)", category: "Basis-Wortschatz", icon: "uebersetzen" },
    "Englisch|3|Extra-Wörter": { badge: "Extra-Wörter (2 Std.)", category: "Extra-Wörter", icon: "game-en-quiz" },
    "Englisch|4|Basis-Wortschatz": { badge: "Basis-Wortschatz (1–2 Std.)", category: "Basis-Wortschatz", icon: "uebersetzen" },
    "Englisch|4|Extra-Wörter": { badge: "Extra-Wörter (2 Std.)", category: "Extra-Wörter", icon: "game-en-quiz" },

    // HSU (6 official Lernbereiche)
    "HSU|1|Was gehört dazu?": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|1|Welche Gruppe?": { badge: "Körper & Gesundheit", category: "Körper und Gesundheit" },
    "HSU|1|Was passt nicht?": { badge: "Zeit & Wandel", category: "Zeit und Wandel" },
    "HSU|1|Natur & Jahreszeiten": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|1|Verkehr & Alltag": { badge: "Raum & Mobilität", category: "Raum und Mobilität" },
    "HSU|1|Stoffe & Eigenschaften": { badge: "Technik & Kultur", category: "Technik und Kultur", icon: "hsu-dazu" },

    "HSU|2|Was gehört dazu?": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|2|Welche Gruppe?": { badge: "Technik & Kultur", category: "Technik und Kultur" },
    "HSU|2|Was passt nicht?": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|2|Natur & Jahreszeiten": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|2|Verkehr & Alltag": { badge: "Raum & Mobilität", category: "Raum und Mobilität" },
    "HSU|2|Stoffe & Eigenschaften": { badge: "Technik & Kultur", category: "Technik und Kultur", icon: "hsu-dazu" },

    "HSU|3|Was gehört dazu?": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|3|Welche Gruppe?": { badge: "Technik & Kultur", category: "Technik und Kultur" },
    "HSU|3|Was passt nicht?": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|3|Natur & Jahreszeiten": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|3|Verkehr & Alltag": { badge: "Raum & Mobilität", category: "Raum und Mobilität" },
    "HSU|3|Das Auge": { badge: "Körper & Gesundheit", category: "Körper und Gesundheit", icon: "hsu-gruppe" },
    "HSU|3|Erste Hilfe & Notruf 112": { badge: "Körper & Gesundheit", category: "Körper und Gesundheit", icon: "game-verkehr" },

    "HSU|4|Was gehört dazu?": { badge: "Raum & Mobilität", category: "Raum und Mobilität" },
    "HSU|4|Welche Gruppe?": { badge: "Raum & Mobilität", category: "Raum und Mobilität" },
    "HSU|4|Was passt nicht?": { badge: "Zeit & Wandel", category: "Zeit und Wandel" },
    "HSU|4|Natur & Jahreszeiten": { badge: "Natur & Umwelt", category: "Natur und Umwelt" },
    "HSU|4|Verkehr & Alltag": { badge: "Demokratie & Gesellschaft", category: "Demokratie und Gesellschaft" },
    "HSU|4|Schutz vor Missbrauch": { badge: "Demokratie & Gesellschaft", category: "Demokratie und Gesellschaft", icon: "hsu-gruppe" },
    "HSU|4|Werbung & Medien": { badge: "Technik & Kultur", category: "Technik und Kultur", icon: "hsu-dazu" },
    "HSU|4|Alle 16 Bundesländer": { badge: "Raum & Mobilität", category: "Raum und Mobilität", icon: "game-natur" }
  };

  function getGameMeta(subj, g, title) {
    return GAME_META[subj + "|" + g + "|" + title] || null;
  }

  // =========================================================================
  // 2. NEW CURRICULUM GAMES DATA (10-level sliceable banks / generators)
  // =========================================================================
  function detPick(arr, lv, count) {
    var n = count || (lv <= 2 ? 5 : lv <= 5 ? 6 : lv <= 8 ? 7 : 8);
    if (!arr.length) return [];
    var start = ((lv - 1) * 3) % arr.length;
    var out = [];
    for (var i = 0; i < Math.min(n, arr.length); i++) {
      out.push(arr[(start + i) % arr.length]);
    }
    return out;
  }

  // --- MATHE NEW GAMES ---
  var MATHE_VERLIEBTE = [
    Q("Verliebte Zahlen: 1 + ___ = 10", ["9", "8", "7"], 0, "1 und 9 sind verliebte Zahlen, denn 1 + 9 = 10."),
    Q("Verliebte Zahlen: 2 + ___ = 10", ["8", "7", "9"], 0, "2 und 8 ergeben zusammen genau 10."),
    Q("Verliebte Zahlen: 3 + ___ = 10", ["7", "6", "8"], 0, "3 + 7 = 10 – merke dir das Paar 3 und 7!"),
    Q("Verliebte Zahlen: 4 + ___ = 10", ["6", "5", "7"], 0, "4 und 6 sind verliebte Zahlen: 4 + 6 = 10."),
    Q("Verliebte Zahlen: 5 + ___ = 10", ["5", "4", "6"], 0, "5 + 5 = 10 – zwei Hände haben zusammen 10 Finger!"),
    Q("Verliebte Zahlen: 6 + ___ = 10", ["4", "3", "5"], 0, "6 + 4 = 10, genau wie die Tauschaufgabe 4 + 6 = 10."),
    Q("Verliebte Zahlen: 7 + ___ = 10", ["3", "2", "4"], 0, "7 + 3 = 10 – von 7 bis 10 fehlen genau 3."),
    Q("Verliebte Zahlen: 8 + ___ = 10", ["2", "3", "1"], 0, "8 + 2 = 10 – von 8 bis 10 fehlen 2 Schritte."),
    Q("Verliebte Zahlen: 9 + ___ = 10", ["1", "2", "0"], 0, "9 + 1 = 10 – 10 ist der Nachfolger von 9."),
    Q("Zahlzerlegung: 7 = 4 + ___", ["3", "2", "4"], 0, "Wenn du 7 in 4 und noch einen Teil zerlegst, bleiben 3 übrig."),
    Q("Zahlzerlegung: 8 = 5 + ___", ["3", "4", "2"], 0, "5 + 3 = 8. Du kannst 8 in 5 und 3 zerlegen."),
    Q("Zahlzerlegung: 9 = 6 + ___", ["3", "2", "4"], 0, "6 + 3 = 9. Prüfe mit der Umkehraufgabe: 9 − 6 = 3."),
    Q("Zahlzerlegung: 6 = 2 + ___", ["4", "3", "5"], 0, "2 + 4 = 6. Zusammen ergeben 2 und 4 genau 6."),
    Q("Zehnerübergang: 8 + 5 = ? (erst bis 10!)", ["13", "12", "14"], 0, "Rechne erst 8 + 2 = 10, dann noch + 3 = 13."),
    Q("Zehnerübergang: 7 + 6 = ? (erst bis 10!)", ["13", "14", "12"], 0, "Rechne erst 7 + 3 = 10, dann noch + 3 = 13."),
    Q("Zehnerübergang: 9 + 4 = ? (erst bis 10!)", ["13", "12", "14"], 0, "Rechne erst 9 + 1 = 10, dann noch + 3 = 13."),
    Q("Zehnerübergang: 14 − 6 = ? (erst bis 10!)", ["8", "7", "9"], 0, "Rechne erst 14 − 4 = 10, dann noch − 2 = 8."),
    Q("Zehnerübergang: 13 − 5 = ? (erst bis 10!)", ["8", "9", "7"], 0, "Rechne erst 13 − 3 = 10, dann noch − 2 = 8.")
  ];

  var MATHE_K2_HUNDERT = [
    Q("Hundertertafel: Welche Zahl steht direkt UNTER 34?", ["44", "35", "24"], 0, "Ein Feld nach unten bedeutet immer + 10: 34 + 10 = 44."),
    Q("Hundertertafel: Welche Zahl steht direkt ÜBER 67?", ["57", "77", "66"], 0, "Ein Feld nach oben bedeutet immer − 10: 67 − 10 = 57."),
    Q("Hundertertafel: Welche Zahl steht direkt RECHTS neben 48?", ["49", "58", "47"], 0, "Ein Feld nach rechts bedeutet + 1: 48 + 1 = 49."),
    Q("Hundertertafel: Welche Zahl steht direkt LINKS neben 71?", ["70", "61", "72"], 0, "Ein Feld nach links bedeutet − 1: 71 − 1 = 70."),
    Q("Zehnerübergang bis 100: 38 + 7 = ?", ["45", "44", "46"], 0, "Erst bis zum nächsten Zehner: 38 + 2 = 40, dann 40 + 5 = 45."),
    Q("Zehnerübergang bis 100: 56 + 8 = ?", ["64", "63", "65"], 0, "56 + 4 = 60, und 60 + 4 = 64."),
    Q("Zehnerübergang bis 100: 73 − 6 = ?", ["67", "68", "66"], 0, "Erst bis 70: 73 − 3 = 70, dann 70 − 3 = 67."),
    Q("Zehnerübergang bis 100: 82 − 7 = ?", ["75", "74", "76"], 0, "82 − 2 = 80, dann noch 80 − 5 = 75."),
    Q("Umkehraufgabe zu 6 × 5 = 30 ist …", ["30 : 5 = 6", "30 + 5 = 35", "30 − 5 = 25"], 0, "Malnehmen und Teilen sind Umkehraufgaben: aus 6 × 5 = 30 wird 30 : 5 = 6."),
    Q("Umkehraufgabe zu 45 + 18 = 63 ist …", ["63 − 18 = 45", "63 + 18 = 81", "45 − 18 = 27"], 0, "Plus und Minus sind Umkehraufgaben: 63 − 18 = 45."),
    Q("Zahlenstrahl: Welche Zahl liegt genau in der Mitte von 40 und 50?", ["45", "44", "46"], 0, "Zwischen 40 und 50 liegen 10 Schritte, die Hälfte ist 5 → 45."),
    Q("Kernaufgaben: 7 × 5 = ? (Nutze 5 × 5 + 2 × 5)", ["35", "30", "40"], 0, "5 × 5 = 25 und 2 × 5 = 10. Zusammen: 25 + 10 = 35."),
    Q("Kernaufgaben: 8 × 2 = ?", ["16", "14", "18"], 0, "Mal 2 heißt einfach verdoppeln: 8 + 8 = 16."),
    Q("Kernaufgaben: 9 × 10 = ?", ["90", "19", "99"], 0, "Bei × 10 rückt jede Ziffer eine Stelle nach links: 9 × 10 = 90.")
  ];

  function genEntbuendeln(g, lv) {
    var bank3 = [
      Q("Abziehverfahren mit Entbündeln: 52 − 27 = ?", ["25", "35", "24"], 0, "2 − 7 geht nicht: entbündle 1 Zehner (aus 5 Z werden 4 Z, aus 2 E werden 12 E). 12 − 7 = 5, 4 − 2 = 2 → 25."),
      Q("Abziehverfahren mit Entbündeln: 83 − 46 = ?", ["37", "47", "36"], 0, "Entbündle 1 Zehner: 13 − 6 = 7 Einer, dann 7 − 4 = 3 Zehner → 37."),
      Q("Abziehverfahren mit Entbündeln: 432 − 158 = ?", ["274", "284", "374"], 0, "Entbündle bei den Einern (12 − 8 = 4) und bei den Zehnern (12 − 5 = 7), dann 3 − 1 = 2 → 274."),
      Q("Abziehverfahren mit Entbündeln: 604 − 237 = ?", ["367", "377", "467"], 0, "Entbündle über die Null: aus 60 Z werden 59 Z und 14 E. 14 − 7 = 7, 9 − 3 = 6, 5 − 2 = 3 → 367."),
      Q("Abziehverfahren mit Entbündeln: 751 − 384 = ?", ["367", "377", "467"], 0, "11 − 4 = 7 Einer, 14 − 8 = 6 Zehner, 6 − 3 = 3 Hunderter → 367."),
      Q("Abziehverfahren mit Entbündeln: 500 − 164 = ?", ["336", "346", "436"], 0, "Entbündle 500 zu 4 H, 9 Z, 10 E: 10 − 4 = 6, 9 − 6 = 3, 4 − 1 = 3 → 336."),
      Q("Was machst du beim Entbündeln, wenn oben bei den Einern 3 und unten 8 steht?", ["1 Zehner in 10 Einer umtauschen (13 − 8)", "8 − 3 rechnen", "einfach eine 0 schreiben"], 0, "Beim Abziehverfahren mit Entbündeln tauschst du 1 Zehner in 10 Einer um: aus 3 werden 13 Einer, dann 13 − 8 = 5."),
      Q("Abziehverfahren mit Entbündeln: 820 − 345 = ?", ["475", "485", "575"], 0, "10 − 5 = 5, 11 − 4 = 7, 7 − 3 = 4 → 475."),
      Q("Abziehverfahren mit Entbündeln: 913 − 568 = ?", ["345", "355", "445"], 0, "13 − 8 = 5, 10 − 6 = 4, 8 − 5 = 3 → 345."),
      Q("Abziehverfahren mit Entbündeln: 642 − 279 = ?", ["363", "373", "463"], 0, "12 − 9 = 3, 13 − 7 = 6, 5 − 2 = 3 → 363."),
      Q("Prüfe 520 − 175 = 345 mit der Umkehraufgabe:", ["345 + 175 = 520", "520 + 175 = 695", "345 − 175 = 170"], 0, "Die Umkehraufgabe zur Subtraktion ist immer Plus: 345 + 175 = 520."),
      Q("Abziehverfahren mit Entbündeln: 703 − 458 = ?", ["245", "255", "345"], 0, "Aus 70 Z werden 69 Z und 13 E: 13 − 8 = 5, 9 − 5 = 4, 6 − 4 = 2 → 245.")
    ];
    var bank4 = [
      Q("Abziehverfahren mit Entbündeln: 4.025 − 1.678 = ?", ["2.347", "2.447", "3.347"], 0, "Entbündle Schritt für Schritt von rechts nach links: 15 − 8 = 7, 11 − 7 = 4, 9 − 6 = 3, 3 − 1 = 2 → 2.347."),
      Q("Abziehverfahren mit Entbündeln: 6.000 − 2.435 = ?", ["3.565", "3.665", "4.565"], 0, "Entbündle 6.000 zu 5 T, 9 H, 9 Z, 10 E: 10−5=5, 9−3=6, 9−4=5, 5−2=3 → 3.565."),
      Q("Abziehverfahren mit Entbündeln: 8.314 − 3.769 = ?", ["4.545", "4.645", "5.545"], 0, "14−9=5, 10−6=4, 12−7=5, 7−3=4 → 4.545."),
      Q("Abziehverfahren mit Entbündeln: 12.400 − 5.875 = ?", ["6.525", "6.625", "7.525"], 0, "Entbündle über die Nullen: 10−5=5, 9−7=2, 13−8=5, 11−5=6 → 6.525."),
      Q("Abziehverfahren mit Entbündeln: 50.210 − 18.465 = ?", ["31.745", "31.845", "32.745"], 0, "10−5=5, 10−6=4, 11−4=7, 9−8=1, 4−1=3 → 31.745."),
      Q("Beim Entbündeln über eine 0 (z. B. 5.003 − 1.248): Was wird aus der 0 an der Zehnerstelle?", ["9 (weil 10 geborgt und 1 weitergegeben wird)", "10", "0 bleibt 0"], 0, "Du borgst vom Tausender: die Nullen dazwischen werden zu 9, und ganz rechts bekommst du +10 Einer."),
      Q("Abziehverfahren mit Entbündeln: 9.102 − 4.567 = ?", ["4.535", "4.635", "5.535"], 0, "12−7=5, 9−6=3, 10−5=5, 8−4=4 → 4.535."),
      Q("Abziehverfahren mit Entbündeln: 7.504 − 2.839 = ?", ["4.665", "4.765", "5.665"], 0, "14−9=5, 9−3=6, 14−8=6, 6−2=4 → 4.665."),
      Q("Abziehverfahren mit Entbündeln: 25.000 − 9.342 = ?", ["15.658", "15.758", "16.658"], 0, "Entbündle 25.000 zu 24 T, 9 H, 9 Z, 10 E: 10−2=8, 9−4=5, 9−3=6, 24−9=15 → 15.658."),
      Q("Abziehverfahren mit Entbündeln: 3.412 − 1.856 = ?", ["1.556", "1.656", "2.556"], 0, "12−6=6, 10−5=5, 13−8=5, 2−1=1 → 1.556.")
    ];
    return detPick(g === 3 ? bank3 : bank4, lv);
  }

  var MATHE_K4_MUL = [
    Q("Schriftlich Malnehmen (1-stellig): 234 × 3 = ?", ["702", "692", "712"], 0, "3×4=12 (2, merke 1), 3×3+1=10 (0, merke 1), 3×2+1=7 → 702."),
    Q("Schriftlich Malnehmen (1-stellig): 418 × 6 = ?", ["2.508", "2.498", "2.518"], 0, "6×8=48, 6×1+4=10, 6×4+1=25 → 2.508."),
    Q("Schriftlich Malnehmen (2-stellig): 24 × 13 = ?", ["312", "292", "322"], 0, "Zerlege 13 in 10 und 3: 24×10 = 240, 24×3 = 72. Zusammen: 240 + 72 = 312."),
    Q("Schriftlich Malnehmen (2-stellig): 35 × 14 = ?", ["490", "480", "500"], 0, "Teilprodukte: 35×10 = 350 und 35×4 = 140. Zusammen: 350 + 140 = 490."),
    Q("Schriftlich Malnehmen (2-stellig): 46 × 23 = ?", ["1.058", "1.048", "1.068"], 0, "46×20 = 920 und 46×3 = 138. Addiere beide Teilprodukte: 920 + 138 = 1.058."),
    Q("Schriftlich Malnehmen (2-stellig): 125 × 12 = ?", ["1.500", "1.400", "1.600"], 0, "125×10 = 1.250 und 125×2 = 250. Zusammen: 1.250 + 250 = 1.500."),
    Q("Warum schreibst du bei der zweiten Zeile (Zehner) oft eine 0 hinten an?", ["Weil man mit Zehnern (×10) malnimmt", "Weil die Aufgabe sonst zu kurz ist", "Das ist egal"], 0, "Die Ziffer an der Zehnerstelle hat den 10-fachen Wert – deshalb verschiebt sich das Teilprodukt um eine Stelle nach links (eine 0 bei den Einern)."),
    Q("Schriftlich Malnehmen (2-stellig): 63 × 25 = ?", ["1.575", "1.565", "1.585"], 0, "63×20 = 1.260 und 63×5 = 315. Zusammen: 1.260 + 315 = 1.575."),
    Q("Schriftlich Malnehmen (2-stellig): 312 × 24 = ?", ["7.488", "7.388", "7.588"], 0, "312×20 = 6.240 und 312×4 = 1.248. Zusammen: 6.240 + 1.248 = 7.488."),
    Q("Überschlag für 48 × 21: Was passt am besten?", ["50 × 20 = 1.000", "40 × 10 = 400", "60 × 30 = 1.800"], 0, "Runde 48 auf 50 und 21 auf 20: 50 × 20 = 1.000 (genau: 1.008).")
  ];

  function genDivRest(g, lv) {
    var bank3 = [
      Q("Teilen mit Rest (≤ 10): 25 : 4 = ?", ["6 Rest 1", "6 Rest 2", "5 Rest 5"], 0, "4 × 6 = 24. Bis 25 bleibt genau 1 übrig → 6 Rest 1.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Teilen mit Rest (≤ 10): 38 : 5 = ?", ["7 Rest 3", "7 Rest 2", "6 Rest 8"], 0, "5 × 7 = 35. 38 − 35 = 3 → 7 Rest 3. Der Rest ist immer kleiner als der Teiler!", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Teilen mit Rest (≤ 10): 53 : 7 = ?", ["7 Rest 4", "7 Rest 3", "8 Rest 1"], 0, "7 × 7 = 49. 53 − 49 = 4 → 7 Rest 4.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Teilen mit Rest (≤ 10): 67 : 8 = ?", ["8 Rest 3", "8 Rest 2", "7 Rest 11"], 0, "8 × 8 = 64. 67 − 64 = 3 → 8 Rest 3.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Teilen mit Rest (≤ 10): 50 : 6 = ?", ["8 Rest 2", "8 Rest 1", "7 Rest 8"], 0, "6 × 8 = 48. Bis 50 fehlen noch 2 → 8 Rest 2.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Teilen mit Rest (≤ 10): 85 : 9 = ?", ["9 Rest 4", "9 Rest 3", "8 Rest 13"], 0, "9 × 9 = 81. 85 − 81 = 4 → 9 Rest 4.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Welche Regel gilt IMMER für den Rest beim Teilen?", ["Der Rest muss kleiner sein als der Teiler", "Der Rest muss größer sein als der Teiler", "Der Rest ist immer 1"], 0, "Wäre der Rest größer oder gleich dem Teiler, passt der Teiler noch einmal hinein!", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Schriftlich Teilen: 84 : 4 = ?", ["21", "22", "19"], 0, "Teile Schritt für Schritt: 8 : 4 = 2, dann 4 : 4 = 1 → 21.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Schriftlich Teilen: 96 : 3 = ?", ["32", "33", "31"], 0, "9 : 3 = 3 (Zehner) und 6 : 3 = 2 (Einer) → 32.", { badge: "Fortgeschritten / Ende Klasse 3" }),
      Q("Teilen mit Rest (≤ 10): 73 : 10 = ?", ["7 Rest 3", "7 Rest 1", "6 Rest 13"], 0, "10 × 7 = 70. Bis 73 bleiben 3 übrig → 7 Rest 3.", { badge: "Fortgeschritten / Ende Klasse 3" })
    ];
    var bank4 = [
      Q("Schriftlich Teilen (Teiler ≤ 10): 856 : 4 = ?", ["214", "224", "204"], 0, "8:4=2, nächste Ziffer 5: 5:4=1 (Rest 1), nächste Ziffer 6: 16:4=4 → 214."),
      Q("Schriftlich Teilen (Teiler ≤ 10): 735 : 5 = ?", ["147", "157", "137"], 0, "7:5=1 (R 2), 23:5=4 (R 3), 35:5=7 → 147."),
      Q("Schriftlich Teilen mit Rest: 429 : 4 = ?", ["107 Rest 1", "17 Rest 1", "106 Rest 5"], 0, "4:4=1, 2:4=0 (Null nicht vergessen!), 29:4=7 Rest 1 → 107 Rest 1."),
      Q("Schriftlich Teilen mit Rest: 653 : 6 = ?", ["108 Rest 5", "18 Rest 5", "109 Rest 1"], 0, "6:6=1, 5:6=0, 53:6=8 Rest 5 → 108 Rest 5."),
      Q("Schriftlich Teilen (Teiler ≤ 10): 1.248 : 8 = ?", ["156", "146", "166"], 0, "12:8=1 (R 4), 44:8=5 (R 4), 48:8=6 → 156."),
      Q("Schriftlich Teilen mit Rest: 835 : 7 = ?", ["119 Rest 2", "118 Rest 9", "119 Rest 1"], 0, "8:7=1 (R 1), 13:7=1 (R 6), 65:7=9 Rest 2 → 119 Rest 2."),
      Q("Welche 4 Schritte wiederholst du beim schriftlichen Teilen?", ["Teilen → Malnehmen → Abziehen → nächste Ziffer holen", "Plus → Minus → Runden → fertig", "Von rechts nach links teilen"], 0, "Merksatz: Teilen, malnehmen, abziehen, nächste Ziffer herunterholen – immer von links nach rechts!"),
      Q("Schriftlich Teilen mit Rest: 947 : 9 = ?", ["105 Rest 2", "15 Rest 2", "105 Rest 3"], 0, "9:9=1, 4:9=0, 47:9=5 Rest 2 → 105 Rest 2."),
      Q("Schriftlich Teilen (Teiler ≤ 10): 2.580 : 6 = ?", ["430", "420", "440"], 0, "25:6=4 (R 1), 18:6=3 (R 0), 0:6=0 → 430."),
      Q("Schriftlich Teilen mit Rest: 509 : 10 = ?", ["50 Rest 9", "5 Rest 9", "51 Rest 1"], 0, "50:10=5, 9:10=0 Rest 9 → 50 Rest 9.")
    ];
    return detPick(g === 3 ? bank3 : bank4, lv);
  }

  // --- DEUTSCH NEW GAMES ---
  var DE_VASAS = [
    Q("Welche Schrift lernst du in Klasse 1 zuerst?", ["Druckschrift", "Geheimschrift", "Notenschrift"], 0, "In Klasse 1 startest du mit der Druckschrift, damit du alle Buchstaben klar erkennst."),
    Q("Welche beiden verbundenen Schreibschriften gibt es in Bayern nach der Druckschrift?", ["VA (Vereinfachte Ausgangsschrift) und SAS (Schulausgangsschrift)", "Druckschrift und Zahlenschrift", "Fettschrift und Großschrift"], 0, "Nach der Druckschrift üben Grundschulen in Bayern entweder VA oder SAS."),
    Q("Wofür steht die Abkürzung VA bei der Schreibschrift?", ["Vereinfachte Ausgangsschrift", "Verschnörkelte Alltagsschrift", "Vorlese-Alphabet"], 0, "VA bedeutet Vereinfachte Ausgangsschrift – alle Buchstaben verbinden sich flüssig auf der Mittellinie."),
    Q("Wofür steht die Abkürzung SAS bei der Schreibschrift?", ["Schulausgangsschrift", "Schnelle Anfangsschrift", "Silben-Anlaut-Schrift"], 0, "SAS bedeutet Schulausgangsschrift – sie verbindet Buchstaben mit weichen Schwüngen."),
    Q("Wie schreibst du Buchstaben in der Schreibschrift (VA oder SAS)?", ["flüssig und miteinander verbunden", "jeden Buchstaben einzeln ohne Verbindung", "nur in Großbuchstaben"], 0, "In VA und SAS werden die Buchstaben eines Wortes flüssig miteinander verbunden."),
    Q("Wann setzt du bei VA/SAS i-Punkte und Umlaut-Striche (ä, ö, ü)?", ["erst wenn das Wort fertig geschrieben ist", "vor dem ersten Buchstaben", "gar nicht"], 0, "Schreibe das Wort erst in einem Schwung fertig und setze danach die i-Punkte und Striche."),
    Q("Welches Wort ist ein Nomen (Namenwort) und wird großgeschrieben?", ["der Hund (Plural: die Hunde)", "laufen", "klein"], 0, "Nomen (Namenwörter) haben einen Artikel (der, die, das) und werden immer großgeschrieben: der Hund → die Hunde."),
    Q("Wie erkennst du den Satzanfang?", ["Das erste Wort im Satz wird immer großgeschrieben", "Das erste Wort steht in Klammern", "Am Anfang steht ein Punkt"], 0, "Jeder Satz beginnt mit einem großen Buchstaben und endet mit Punkt (.), Fragezeichen (?) oder Ausrufezeichen (!)."),
    Q("Welche Satzzeichen gehören an das Ende einer Frage?", ["Fragezeichen (?)", "Punkt (.)", "Komma (,)"], 0, "Nach einer Frage wie ‚Wie heißt du?‘ steht immer ein Fragezeichen (?)."),
    Q("Welcher Artikel passt zu „Schule“?", ["die Schule (Plural: die Schulen)", "der Schule", "das Schule"], 0, "Es heißt die Schule (rot = die). In der Mehrzahl sagt man: die Schulen.")
  ];

  var DE_GWS = [
    Q("Strategie-Check: Warum ist „Tomate“ ein Mitsprechwort?", ["Du hörst jede Silbe genau so, wie du sie schreibst (To-ma-te)", "Es hat ein stummes h", "Es kommt aus dem Englischen"], 0, "Mitsprechwörter wie die Tomate (die Tomaten) kannst du deutlich in Silben sprechen und genau so schreiben.", { strategy: "Mitsprechwort" }),
    Q("Strategie-Check (Nachdenkwort – verlängern): „Hun_“ → d oder t?", ["d (weil: der Hund → die Hunde)", "t (weil: Hunte)", "dt"], 0, "Nachdenkwort durch Verlängern: aus ‚der Hund‘ machst du ‚die Hunde‘ – da hörst du das d klar!", { strategy: "Nachdenkwort (verlängern)" }),
    Q("Strategie-Check (Nachdenkwort – ableiten): „B_cker“ → ä oder e?", ["ä (weil es von ‚backen‘ kommt)", "e (weil es von ‚Becken‘ kommt)", "ee"], 0, "Nachdenkwort durch Ableiten: der Bäcker (die Bäcker) kommt von ‚backen‘ mit a → deshalb ä!", { strategy: "Nachdenkwort (ableiten)" }),
    Q("Strategie-Check (Nachdenkwort – ableiten): „Tr_ume“ → äu oder eu?", ["äu (weil es von ‚der Traum‘ kommt)", "eu (weil es von ‚treu‘ kommt)", "au"], 0, "Ableiten: der Traum → die Träume. Aus au wird in der Mehrzahl immer äu!", { strategy: "Nachdenkwort (ableiten)" }),
    Q("Strategie-Check (Nachdenkwort – verlängern): „Zwer_“ → g oder k?", ["g (weil: der Zwerg → die Zwerge)", "k (weil: Zwerke)", "ck"], 0, "Verlängere das Wort: der Zwerg → die Zwerge. Schon hörst du das g!", { strategy: "Nachdenkwort (verlängern)" }),
    Q("Strategie-Check (Merkwort): Welches Wort musst du dir mit V merken?", ["der Vogel (Plural: die Vögel)", "der Fogel", "der Wogel"], 0, "Merkwörter wie der Vogel, der Vater oder viel schreibst du mit v – merke sie dir wie ein Bild!", { strategy: "Merkwort" }),
    Q("Strategie-Check (Merkwort): Wie schreibt man die Zahl 4 richtig?", ["vier (Merkwort mit v und ie)", "fier", "vir"], 0, "‚vier‘ ist ein wichtiges Merkwort aus dem Grundwortschatz: mit v und langem ie.", { strategy: "Merkwort" }),
    Q("Strategie-Check (Nachdenkwort – verlängern): „Kor_“ → b oder p?", ["b (weil: der Korb → die Körbe)", "p (weil: Körpe)", "bb"], 0, "Verlängere ‚der Korb‘ zu ‚die Körbe‘ – am weichen b erkennst du sofort die richtige Schreibung!", { strategy: "Nachdenkwort (verlängern)" }),
    Q("Strategie-Check (Mitsprechwort): Welches Wort ist ein klassisches Mitsprechwort?", ["die Blume (Blu-me, Plural: die Blumen)", "der Fahrrad-Ständer", "das Boot"], 0, "Bei ‚die Blume‘ hörst du jeden Laut beim Silbenschwingen genau so, wie er geschrieben wird.", { strategy: "Mitsprechwort" }),
    Q("Strategie-Check (Merkwort): Welches Wort hat ein Dehnungs-h?", ["fahren (ich fahre)", "faren", "farren"], 0, "‚fahren‘ gehört zu den Merkwörtern mit Dehnungs-h: es macht das a lang.", { strategy: "Merkwort" })
  ];

  var DE_GWS_K4 = [
    Q("Strategie-Check: Warum ist „Melone“ ein Mitsprechwort?", ["Du hörst jede Silbe genau so, wie du sie schreibst (Me-lo-ne)", "Es hat ein Dehnungs-h", "Es hat einen Doppelkonsonanten"], 0, "Melone ist ein Mitsprechwort: Sprich Me-lo-ne in Silben und schreibe die Laute, die du hörst.", {"strategy":"Mitsprechwort"}),
    Q("Strategie-Check (Nachdenkwort – verlängern): „Wal_“ → d oder t?", ["d (weil: der Wald → die Wälder)", "t (weil: Wälter)", "dt"], 0, "Verlängere ‚der Wald‘ zu ‚die Wälder‘: Dort hörst du das d deutlich.", {"strategy":"Nachdenkwort (verlängern)"}),
    Q("Strategie-Check (Nachdenkwort – ableiten): „Gl_ser“ → ä oder e?", ["ä (weil es von ‚Glas‘ kommt)", "e (weil es von ‚lesen‘ kommt)", "ee"], 0, "Leite ‚die Gläser‘ von ‚das Glas‘ ab: Aus a wird ä.", {"strategy":"Nachdenkwort (ableiten)"}),
    Q("Strategie-Check (Nachdenkwort – ableiten): „B_ume“ → äu oder eu?", ["äu (weil es von ‚der Baum‘ kommt)", "eu (weil es von ‚neu‘ kommt)", "au"], 0, "Leite ‚die Bäume‘ von ‚der Baum‘ ab: Aus au wird äu.", {"strategy":"Nachdenkwort (ableiten)"}),
    Q("Strategie-Check (Nachdenkwort – verlängern): „Ber_“ → g oder k?", ["g (weil: der Berg → die Berge)", "k (weil: Berke)", "ck"], 0, "Verlängere ‚der Berg‘ zu ‚die Berge‘ – dann hörst du das g.", {"strategy":"Nachdenkwort (verlängern)"}),
    Q("Strategie-Check (Merkwort): Welches Wort schreibst du mit V am Anfang?", ["der Vater (Plural: die Väter)", "der Fahrradhelm", "das Fenster"], 0, "‚der Vater‘ ist ein Merkwort mit V. Fahrradhelm und Fenster schreibt man mit F.", {"strategy":"Merkwort"}),
    Q("Strategie-Check (Merkwort): Wie schreibt man dieses Wort richtig?", ["vielleicht (Merkwort mit v und ie)", "vileicht", "fielleicht"], 0, "‚vielleicht‘ ist ein Merkwort: Es beginnt mit ‚viel‘, geschrieben mit v und ie.", {"strategy":"Merkwort"}),
    Q("Strategie-Check (Nachdenkwort – verlängern): „Die_“ → b oder p?", ["b (weil: der Dieb → die Diebe)", "p (weil: Diepe)", "pp"], 0, "Verlängere ‚der Dieb‘ zu ‚die Diebe‘ – dann hörst du das b.", {"strategy":"Nachdenkwort (verlängern)"}),
    Q("Strategie-Check (Mitsprechwort): Welches dieser Wörter ist ein klassisches Mitsprechwort?", ["die Rose (Ro-se, Plural: die Rosen)", "das Kohlblatt", "das Haar"], 0, "Bei ‚die Rose‘ hörst du jeden Laut beim Sprechen in Silben genau so, wie er geschrieben wird.", {"strategy":"Mitsprechwort"}),
    Q("Strategie-Check (Merkwort): Welches dieser Wörter wird mit Dehnungs-h geschrieben?", ["wohnen (ich wohne)", "wonen", "wonnen"], 0, "In ‚wohnen‘ macht das h das o lang. Merke dir die Schreibweise von ‚wohnen‘.", {"strategy":"Merkwort"})
  ];

  var DE_ARTIKEL_PLURAL = [
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Apfel“?", ["der Apfel → die Äpfel", "das Apfel → die Apfels", "die Apfel → die Äpfeln"], 0, "Blau = der Apfel, gelb (Plural) = die Äpfel. Aus a wird im Plural ä!"),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Buch“?", ["das Buch → die Bücher", "der Buch → die Buche", "die Buch → die Büchers"], 0, "Grün = das Buch, Plural = die Bücher (mit Umlaut ü + er)."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Blume“?", ["die Blume → die Blumen", "der Blume → die Blüme", "das Blume → die Blumes"], 0, "Rot = die Blume, Plural = die Blumen (einfach -n anhängen)."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Kind“?", ["das Kind → die Kinder", "der Kind → die Kinds", "die Kind → die Kinde"], 0, "Grün = das Kind, Plural = die Kinder."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Baum“?", ["der Baum → die Bäume", "das Baum → die Baums", "die Baum → die Baumen"], 0, "Blau = der Baum, Plural = die Bäume (aus au wird äu!)."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Maus“?", ["die Maus → die Mäuse", "der Maus → die Mausen", "das Maus → die Mauser"], 0, "Rot = die Maus, Plural = die Mäuse (aus au wird äu!)."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Tisch“?", ["der Tisch → die Tische", "das Tisch → die Tischen", "die Tisch → die Tischer"], 0, "Blau = der Tisch, Plural = die Tische."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Fenster“?", ["das Fenster → die Fenster", "der Fenster → die Fenstern", "die Fenster → die Fensters"], 0, "Grün = das Fenster – im Plural bleibt das Wort gleich: die Fenster!"),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Stuhl“?", ["der Stuhl → die Stühle", "das Stuhl → die Stuhls", "die Stuhl → die Stuhlen"], 0, "Blau = der Stuhl, Plural = die Stühle (u wird zu ü)."),
    Q("Artikel + Plural: Welcher Artikel und Plural passen zu „Lampe“?", ["die Lampe → die Lampen", "der Lampe → die Lämpe", "das Lampe → die Lampes"], 0, "Rot = die Lampe, Plural = die Lampen.")
  ];

  var DE_ZEITEN_PROBEN = [
    Q("Umstellprobe: „Heute liest Mia ein Buch.“ – Welche Umstellung ist richtig?", ["Mia liest heute ein Buch.", "Mia heute ein liest Buch.", "Buch ein liest Mia heute."], 0, "Bei der Umstellprobe wandern ganze Satzglieder zusammen, und das Verb (Prädikat) bleibt an Platz 2!"),
    Q("Ersatzprobe: Ersetze das Subjekt in „Der kleine Hund bellt laut.“", ["Er bellt laut.", "Der kleine bellt laut.", "Laut bellt."], 0, "Bei der Ersatzprobe ersetzt du ein ganzes Satzglied (‚Der kleine Hund‘) durch ein Wort (‚Er‘)."),
    Q("Welche Zeitform ist „Morgen werden wir im Park spielen.“?", ["Futur (Zukunft)", "Präsens (Gegenwart)", "Präteritum (Vergangenheit)"], 0, "Das Futur bildest du mit ‚werden‘ + Grundform (Infinitiv) für die Zukunft."),
    Q("Welche Zeitform ist „Gestern bin ich zur Schule gerannt.“?", ["Perfekt (gesprochene Vergangenheit)", "Präsens (Gegenwart)", "Futur (Zukunft)"], 0, "Das Perfekt benutzt die Hilfsverben ‚haben‘ oder ‚sein‘ + Partizip (gerannt)."),
    Q("Welche Zeitform ist „Es regnete den ganzen Tag.“?", ["Präteritum (Erzählvergangenheit)", "Perfekt", "Futur"], 0, "Im Präteritum erzählst du Geschichten mit nur einem Verb (regnete)."),
    Q("Welches Satzglied ist „dem Freund“ in „Lena schenkt dem Freund ein Buch.“?", ["Dativobjekt (Wem?)", "Akkusativobjekt (Wen oder was?)", "Subjekt (Wer oder was?)"], 0, "Frage: Wem schenkt Lena ein Buch? → dem Freund = Dativobjekt."),
    Q("Welches Satzglied ist „ein Buch“ in „Lena schenkt dem Freund ein Buch.“?", ["Akkusativobjekt (Wen oder was?)", "Dativobjekt (Wem?)", "Prädikat"], 0, "Frage: Wen oder was schenkt Lena? → ein Buch = Akkusativobjekt."),
    Q("Wörtliche Rede: Welcher Satz hat die Zeichen richtig?", ["Tom ruft: „Komm schnell her!“", "Tom ruft „Komm schnell her!“", "Tom ruft: Komm schnell her!"], 0, "Nach dem Begleitsatz steht ein Doppelpunkt (:), und die wörtliche Rede steht in Anführungszeichen „…“."),
    Q("Wortstamm / Wortfamilie: Welches Wort gehört NICHT zur Wortfamilie „fahren“?", ["die Farbe", "das Fahrrad", "der Fahrer"], 0, "Zu ‚fahren‘ gehören Wörter mit dem Stamm ‚fahr‘ (Fahrrad, Fahrer, abfahren) – ‚Farbe‘ ist eine andere Familie!"),
    Q("Welcher Fall ist „des Hundes“ in „Der Ball des Hundes ist rot.“?", ["Genitiv (Wessen?)", "Dativ (Wem?)", "Nominativ (Wer oder was?)"], 0, "Frage: Wessen Ball ist rot? → des Hundes = Genitiv (2. Fall).")
  ];

  // --- ENGLISCH NEW GAMES ---
  var EN_K1_TAP = [
    Q("🔊 Listen & match: „red“ 🔴", ["rot", "blau", "gelb"], 0, "‚red‘ heißt rot! Tippe auf 🔊 und sprich ‚red‘ laut nach.", { audioText: "red", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „blue“ 🔵", ["blau", "grün", "schwarz"], 0, "‚blue‘ heißt blau – wie der Himmel (the blue sky)!", { audioText: "blue", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „green“ 🟢", ["grün", "rot", "weiß"], 0, "‚green‘ heißt grün – wie das Gras (green grass)!", { audioText: "green", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „yellow“ 🟡", ["gelb", "lila", "braun"], 0, "‚yellow‘ heißt gelb – wie die Sonne (the yellow sun)!", { audioText: "yellow", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „dog“ 🐶", ["der Hund", "die Katze", "der Fisch"], 0, "‚dog‘ heißt der Hund (Plural: die Hunde)!", { audioText: "dog", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „cat“ 🐱", ["die Katze", "der Hund", "der Vogel"], 0, "‚cat‘ heißt die Katze (Plural: die Katzen)!", { audioText: "cat", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „three“ 3️⃣", ["drei", "zwei", "vier"], 0, "One, two, three – ‚three‘ ist die Zahl 3!", { audioText: "three", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „five“ 5️⃣", ["fünf", "vier", "sechs"], 0, "‚five‘ heißt fünf – High five! ✋", { audioText: "five", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „Hello!“ 👋", ["Hallo!", "Tschüss!", "Danke!"], 0, "Mit ‚Hello!‘ begrüßt du jemanden freundlich und winkst dazu.", { audioText: "Hello!", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „Thank you!“ 🙏", ["Danke!", "Bitte!", "Hallo!"], 0, "‚Thank you!‘ heißt Danke – ein wichtiges höfliches Wort!", { audioText: "Thank you!", audioLang: "en-GB", tier: "Optional" })
  ];

  var EN_K1_SONGS = [
    Q("🎵 Song & Gesture: „Clap your hands!“ 👏", ["In die Hände klatschen", "Aufstehen", "Schlafen"], 0, "‚Clap your hands!‘ bedeutet: Klatsch in die Hände!", { audioText: "Clap your hands!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Song & Gesture: „Stand up!“ 🧍", ["Aufstehen", "Hinsetzen", "Winken"], 0, "‚Stand up!‘ heißt: Steh auf!", { audioText: "Stand up!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Song & Gesture: „Sit down!“ 🪑", ["Hinsetzen", "Springen", "Rennen"], 0, "‚Sit down!‘ heißt: Setz dich hin!", { audioText: "Sit down!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Song & Gesture: „Touch your nose!“ 👃", ["Deine Nase berühren", "Deine Füße berühren", "Augen schließen"], 0, "‚nose‘ ist die Nase – tippe auf deine Nase!", { audioText: "Touch your nose!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Song & Gesture: „Head, shoulders, knees and toes“ – Was ist „head“?", ["der Kopf", "das Knie", "der Fuß"], 0, "‚head‘ ist der Kopf – im Lied zeigst du zuerst auf deinen Kopf!", { audioText: "Head, shoulders, knees and toes", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Greeting: „Good morning!“ ☀️", ["Guten Morgen!", "Gute Nacht!", "Auf Wiedersehen!"], 0, "‚Good morning!‘ sagst du am Morgen, wenn die Sonne aufgeht.", { audioText: "Good morning!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Feeling: „I'm happy!“ 😊", ["Ich bin fröhlich!", "Ich bin müde!", "Ich bin hungrig!"], 0, "‚happy‘ heißt fröhlich oder glücklich – lächle dabei!", { audioText: "I'm happy!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Song & Gesture: „Jump!“ 🦘", ["Springen", "Singen", "Lesen"], 0, "‚Jump!‘ heißt: Spring hoch!", { audioText: "Jump!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Goodbye: „Bye-bye!“ 👋", ["Tschüss!", "Hallo!", "Guten Morgen!"], 0, "‚Bye-bye!‘ sagst du zum Abschied und winkst.", { audioText: "Bye-bye!", audioLang: "en-GB", tier: "Optional" }),
    Q("🎵 Song & Gesture: „Point to the door!“ 🚪", ["Auf die Tür zeigen", "Auf das Buch zeigen", "Auf den Stuhl zeigen"], 0, "‚door‘ ist die Tür – ‚Point to the door!‘ heißt: Zeig auf die Tür!", { audioText: "Point to the door!", audioLang: "en-GB", tier: "Optional" })
  ];

  var EN_K2_TAP = [
    Q("🔊 Listen & match: „apple“ 🍎", ["der Apfel", "die Banane", "das Brot"], 0, "‚apple‘ heißt der Apfel (Plural: die Äpfel). Satz: I like apples!", { audioText: "apple", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „milk“ 🥛", ["die Milch", "das Wasser", "der Saft"], 0, "‚milk‘ heißt die Milch. Satz: I drink milk.", { audioText: "milk", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „It's sunny!“ ☀️", ["Es ist sonnig!", "Es regnet!", "Es schneit!"], 0, "‚sunny‘ kommt von ‚sun‘ (die Sonne) → Es ist sonnig!", { audioText: "It's sunny!", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „It's raining!“ 🌧️", ["Es regnet!", "Es ist windig!", "Es ist heiß!"], 0, "‚rain‘ ist der Regen → ‚It's raining!‘ heißt: Es regnet!", { audioText: "It's raining!", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „shoes“ 👟", ["die Schuhe", "der Hut", "die Jacke"], 0, "‚shoes‘ sind die Schuhe (Einzahl: der Schuh).", { audioText: "shoes", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „jacket“ 🧥", ["die Jacke", "die Hose", "die Socken"], 0, "‚jacket‘ klingt fast wie ‚Jacke‘ – die Jacke!", { audioText: "jacket", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „winter“ ❄️", ["der Winter", "der Sommer", "der Frühling"], 0, "‚winter‘ heißt der Winter – im Winter schneit es (snow)!", { audioText: "winter", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „bread“ 🍞", ["das Brot", "der Käse", "das Ei"], 0, "‚bread‘ heißt das Brot (Plural: die Brote).", { audioText: "bread", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „hat“ 🧢", ["der Hut / die Mütze", "der Schal", "der Rock"], 0, "‚hat‘ ist der Hut (Plural: die Hüte).", { audioText: "hat", audioLang: "en-GB", tier: "Optional" }),
    Q("🔊 Listen & match: „banana“ 🍌", ["die Banane", "die Karotte", "der Apfel"], 0, "‚banana‘ heißt die Banane (Plural: die Bananen).", { audioText: "banana", audioLang: "en-GB", tier: "Optional" })
  ];

  var EN_K3_BASIS = [
    Q("Basis-Wortschatz: „I like ___ .“ (Ich mag Hunde 🐶)", ["dogs", "chairs", "pencils"], 0, "Modell-Satz: ‚I like dogs.‘ (Ich mag Hunde). Nach ‚I like‘ steht bei Tieren meist der Plural mit -s.", { tier: "Basis-Wortschatz", audioText: "I like dogs.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „I have got a ___ .“ (Ich habe eine Katze 🐱)", ["cat", "Monday", "blue"], 0, "Modell-Satz: ‚I have got a cat.‘ (Ich habe eine Katze).", { tier: "Basis-Wortschatz", audioText: "I have got a cat.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „Can I have an ___, please?“ (einen Apfel 🍎)", ["apple", "ruler", "shoe"], 0, "Höflich fragen: ‚Can I have an apple, please?‘ Vor einem Vokal (a, e, i, o, u) nutzt man ‚an‘.", { tier: "Basis-Wortschatz", audioText: "Can I have an apple, please?", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: Welcher Tag kommt nach Monday?", ["Tuesday", "Friday", "Sunday"], 0, "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday!", { tier: "Basis-Wortschatz", audioText: "Tuesday", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „The cat is ___ the table.“ (unter dem Tisch)", ["under", "in", "on"], 0, "in = in, on = auf, under = unter → ‚The cat is under the table.‘", { tier: "Basis-Wortschatz", audioText: "The cat is under the table.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „I can ___ .“ (Ich kann schwimmen 🏊)", ["swim", "book", "green"], 0, "‚swim‘ heißt schwimmen. ‚I can swim!‘", { tier: "Basis-Wortschatz", audioText: "I can swim!", audioLang: "en-GB" }),
    Q("Basis-Wortschatz (guided): Wie heißt ‚Montag‘ richtig?", ["Monday", "Munday", "Mondey"], 0, "Wochentage schreibst du auf Englisch immer groß: Monday!", { tier: "Basis-Wortschatz", audioText: "Monday", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „What is your name?“ – Passende Antwort:", ["My name is Mia.", "I am ten apples.", "It is blue."], 0, "Auf ‚What is your name?‘ antwortest du: ‚My name is …‘ oder ‚I'm …‘.", { tier: "Basis-Wortschatz", audioText: "What is your name? My name is Mia.", audioLang: "en-GB" })
  ];

  var EN_K3_EXTRA = [
    Q("Extra-Wörter: „My favourite ___ is July.“ (Lieblingsmonat)", ["month", "animal", "colour"], 0, "‚month‘ heißt der Monat (die Monate). July ist ein Monat.", { tier: "Extra-Wörter", audioText: "My favourite month is July.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „She ___ got a rabbit.“ (Sie hat ein Kaninchen)", ["has", "have", "are"], 0, "Bei he / she / it heißt es ‚has got‘: She has got a rabbit.", { tier: "Extra-Wörter", audioText: "She has got a rabbit.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „Where is my schoolbag?“ – Was bedeutet ‚Where‘?", ["Wo?", "Wer?", "Wann?"], 0, "Fragewörter: What = Was, Where = Wo, Who = Wer.", { tier: "Extra-Wörter", audioText: "Where is my schoolbag?", audioLang: "en-GB" }),
    Q("Extra-Wörter: „I don't like ___ .“ (Ich mag keine Spinnen 🕷️)", ["spiders", "cakes", "music"], 0, "Mit ‚I don't like …‘ sagst du, was du nicht magst.", { tier: "Extra-Wörter", audioText: "I don't like spiders.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „There are two ___ in the park.“ (zwei Vögel)", ["birds", "bird", "birdes"], 0, "Mehrzahl auf Englisch: meistens einfach -s anhängen → one bird, two birds.", { tier: "Extra-Wörter", audioText: "There are two birds in the park.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „Let's go to the ___ !“ (Spielplatz)", ["playground", "kitchen", "bedroom"], 0, "‚playground‘ heißt der Spielplatz (play = spielen, ground = Platz).", { tier: "Extra-Wörter", audioText: "Let's go to the playground!", audioLang: "en-GB" }),
    Q("Extra-Wörter: „What's the weather like?“ – „It's ___ .“ (windig 💨)", ["windy", "hungry", "thirsty"], 0, "‚windy‘ = windig, ‚sunny‘ = sonnig, ‚cloudy‘ = bewölkt.", { tier: "Extra-Wörter", audioText: "It's windy.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „I get up at seven o'clock.“ – Wann stehst du auf?", ["um 7 Uhr", "um 6 Uhr", "um 8 Uhr"], 0, "‚seven o'clock‘ bedeutet genau 7:00 Uhr.", { tier: "Extra-Wörter", audioText: "I get up at seven o'clock.", audioLang: "en-GB" })
  ];

  var EN_K4_BASIS = [
    Q("Basis-Wortschatz: „It's half past three.“ 🕒 Wie spät ist es?", ["3:30 Uhr (halb vier)", "3:15 Uhr", "4:30 Uhr"], 0, "‚half past three‘ heißt: eine halbe Stunde nach 3 → 3:30 Uhr!", { tier: "Basis-Wortschatz", audioText: "It's half past three.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „Excuse me, where is the ___ ?“ (der Bahnhof 🚉)", ["station", "kitchen", "garden"], 0, "‚station‘ heißt der Bahnhof. Mit ‚Excuse me‘ fragst du höflich nach dem Weg.", { tier: "Basis-Wortschatz", audioText: "Excuse me, where is the station?", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „Turn ___ at the traffic lights.“ (links abbiegen ⬅️)", ["left", "right", "straight"], 0, "left = links, right = rechts, straight on = geradeaus!", { tier: "Basis-Wortschatz", audioText: "Turn left at the traffic lights.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „How much is the ___ ?“ (Wie viel kostet das Brot?)", ["bread", "bridge", "street"], 0, "Mit ‚How much is …?‘ fragst du beim Einkaufen nach dem Preis.", { tier: "Basis-Wortschatz", audioText: "How much is the bread?", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „We eat breakfast in the ___ .“ (in der Küche)", ["kitchen", "hospital", "cinema"], 0, "‚kitchen‘ ist die Küche, ‚breakfast‘ ist das Frühstück.", { tier: "Basis-Wortschatz", audioText: "We eat breakfast in the kitchen.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „I go to school by ___ .“ (mit dem Fahrrad 🚲)", ["bike", "ship", "plane"], 0, "‚by bike‘ heißt mit dem Fahrrad, ‚by bus‘ mit dem Bus.", { tier: "Basis-Wortschatz", audioText: "I go to school by bike.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „He ___ football every Friday.“ (he/she/it + s)", ["plays", "play", "playing"], 0, "Merksatz: He, she, it – das ‚s‘ muss mit! → He plays football.", { tier: "Basis-Wortschatz", audioText: "He plays football every Friday.", audioLang: "en-GB" }),
    Q("Basis-Wortschatz: „Can I help you?“ – Was fragt der Verkäufer?", ["Kann ich dir helfen?", "Wie heißt du?", "Wo wohnst du?"], 0, "‚Can I help you?‘ hörst du oft im Laden: Kann ich dir helfen?", { tier: "Basis-Wortschatz", audioText: "Can I help you?", audioLang: "en-GB" })
  ];

  var EN_K4_EXTRA = [
    Q("Extra-Wörter: „It's a quarter to five.“ 🕔 Wie spät ist es?", ["4:45 Uhr (Viertel vor fünf)", "5:15 Uhr", "4:15 Uhr"], 0, "‚quarter to five‘ = ein Viertel VOR 5 → 4:45 Uhr!", { tier: "Extra-Wörter", audioText: "It's a quarter to five.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „Look! She is ___ a book right now.“ (gerade jetzt)", ["reading", "reads", "read"], 0, "Wenn etwas GERADE JETZT passiert: am/is/are + Verb mit -ing → She is reading.", { tier: "Extra-Wörter", audioText: "She is reading a book right now.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „___ you like pizza?“ (Frage im Simple Present)", ["Do", "Does", "Is"], 0, "Bei ‚you‘ fragst du mit ‚Do‘: Do you like pizza? (Bei he/she/it mit ‚Does‘.)", { tier: "Extra-Wörter", audioText: "Do you like pizza?", audioLang: "en-GB" }),
    Q("Extra-Wörter: „The library is ___ the bakery.“ (neben der Bäckerei)", ["next to", "under", "inside"], 0, "‚next to‘ bedeutet neben, ‚opposite‘ bedeutet gegenüber.", { tier: "Extra-Wörter", audioText: "The library is next to the bakery.", audioLang: "en-GB" }),
    Q("Extra-Wörter: Was ist das Gegenteil von „expensive“ (teuer)?", ["cheap", "fast", "tall"], 0, "expensive = teuer, cheap = günstig / billig.", { tier: "Extra-Wörter", audioText: "expensive and cheap", audioLang: "en-GB" }),
    Q("Extra-Wörter: „We protect the ___ .“ (die Umwelt 🌍)", ["environment", "bedroom", "pocket"], 0, "‚environment‘ heißt die Umwelt – ein wichtiges Wort für Natur & Klima.", { tier: "Extra-Wörter", audioText: "We protect the environment.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „He ___ like spinach.“ (Verneinung bei he/she/it)", ["doesn't", "don't", "isn't"], 0, "Bei he/she/it verneinst du mit ‚doesn't‘ + Grundform: He doesn't like spinach.", { tier: "Extra-Wörter", audioText: "He doesn't like spinach.", audioLang: "en-GB" }),
    Q("Extra-Wörter: „In London, buses are usually ___ .“", ["red", "green", "purple"], 0, "Die berühmten Doppeldecker-Busse in London sind knallrot (red double-decker buses)!", { tier: "Extra-Wörter", audioText: "In London, buses are usually red.", audioLang: "en-GB" })
  ];

  // --- HSU NEW GAMES (6 Lernbereiche + all required topics + 16 Bundesländer) ---
  var HSU_STOFFE = [
    Q("Stoffe & Eigenschaften: Welcher Stoff schwimmt fast immer auf Wasser?", ["Holz (z. B. ein Holzstück)", "Eisen (z. B. ein Schlüssel)", "ein schwerer Stein"], 0, "Holz hat eine geringere Dichte als Wasser – deshalb schwimmt ein Holzstück oben!"),
    Q("Stoffe & Eigenschaften: Welcher Stoff sinkt im Wasser nach unten?", ["Metall (z. B. eine Münze)", "Kork", "trockenes Holz"], 0, "Metall ist dichter (schwerer bei gleicher Größe) als Wasser und sinkt zu Boden."),
    Q("Löslichkeit: Was löst sich in warmem Wasser vollständig auf?", ["Zucker und Salz", "Sand", "kleine Kieselsteine"], 0, "Zucker und Salz sind wasserlöslich – sie verteilen sich unsichtbar im Wasser, Sand dagegen nicht!"),
    Q("Magnetismus: Welches Material wird von einem Magneten angezogen?", ["Eisen (z. B. ein Eisennagel)", "Plastik", "Glas"], 0, "Magnete ziehen Eisen (und Nickel/Kobalt) an – Holz, Glas, Plastik und Papier sind nicht magnetisch."),
    Q("Stoffe & Eigenschaften: Welches Material ist durchsichtig, hart, aber zerbrechlich?", ["Glas", "Papier", "Wolle"], 0, "Glas lässt Licht durch (Fenster, Trinkgläser), zerbricht aber leicht, wenn es hinfällt."),
    Q("Stoffe & Eigenschaften: Welches Material saugt Wasser auf und reißt nass leicht?", ["Papier", "Plastik", "Metall"], 0, "Papier wird aus Holzfasern gemacht, saugt Wasser auf und wird dann weich."),
    Q("Stoffe & Eigenschaften: Warum sind Regenjacken und Brotdosen oft aus Plastik (Kunststoff)?", ["Es ist leicht und wasserdicht", "Es löst sich im Regen auf", "Es ist magnetisch"], 0, "Plastik ist leicht, biegsam und lässt kein Wasser durch – man sollte es aber gut recyceln!"),
    Q("Stoffe & Eigenschaften: Welches Material leitet Wärme sehr gut (z. B. Kochtopf)?", ["Metall", "Holz", "Stoff"], 0, "Metall wird schnell heiß – deshalb sind Topfgriffe oft aus Holz oder Kunststoff als Hitzeschutz."),
    Q("Löslichkeit: Was passiert, wenn du Sand in ein Glas Wasser rührst?", ["Der Sand löst sich NICHT auf und sinkt nach unten", "Der Sand verschwindet komplett", "Das Wasser wird süß"], 0, "Sand ist wasserunlöslich – nach kurzem Warten setzt er sich am Boden ab."),
    Q("Stoffe & Eigenschaften: Woraus wird Papier hergestellt?", ["aus Holz (und Altpapier)", "aus Sand", "aus Eisen"], 0, "Papier entsteht aus Holzfasern. Wenn wir Altpapier sammeln, retten wir viele Bäume!")
  ];

  var HSU_AUGE = [
    Q("Das Auge: Wie heißt das schwarze ‚Fenster‘ in der Mitte, durch das Licht ins Auge fällt?", ["die Pupille", "die Augenbraue", "die Wimper"], 0, "Die Pupille wird im Dunkeln groß (mehr Licht) und bei hellem Licht klein (Schutz!)."),
    Q("Das Auge: Wie heißt der farbige Ring rund um die Pupille (braun, blau, grün)?", ["die Iris (Regenbogenhaut)", "die Netzhaut", "der Sehnerv"], 0, "Die Iris gibt deinem Auge seine Farbe und steuert wie ein Vorhang die Größe der Pupille."),
    Q("Das Auge: Was schützt dein Auge von außen vor Staub, Schweiß und grellem Licht?", ["Augenlider, Wimpern, Augenbrauen und Tränen", "nur die Ohren", "die Zähne"], 0, "Augenlider schließen sich blitzschnell bei Gefahr, Wimpern fangen Staub ab und Tränen spülen das Auge sauber."),
    Q("Das Auge: Welcher Teil im Auge bündelt das Licht, damit wir nah und fern scharf sehen?", ["die Linse", "das Augenlid", "die Tränendrüse"], 0, "Die Augenlinse verformt sich, damit du sowohl ein Buch in der Hand als auch einen Baum weit weg scharf siehst."),
    Q("Das Auge: Wo im hinteren Auge entsteht das Bild (wie auf einer Kino-Leinwand)?", ["auf der Netzhaut", "auf der Wimper", "auf dem Augenlid"], 0, "Auf der Netzhaut sitzen Millionen Sehzellen, die Licht und Farben aufnehmen."),
    Q("Das Auge: Was leitet die Bild-Signale vom Auge weiter ans Gehirn?", ["der Sehnerv", "der Magen", "die Pupille"], 0, "Der Sehnerv schickt die Signale blitzschnell ans Gehirn – erst dort erkennen wir, was wir sehen!"),
    Q("Das Auge: Wie heißt die durchsichtige Schutzschicht ganz vorne über Pupille und Iris?", ["die Hornhaut", "die Netzhaut", "die Linse"], 0, "Die Hornhaut ist wie ein klares Uhrglas ganz vorne am Auge und schützt es."),
    Q("Das Auge: Wie schützt du deine Augen bei starker Sonne im Sommer?", ["Mit einer Sonnenbrille mit UV-Schutz und niemals direkt in die Sonne schauen", "Direkt in die Sonne blinzeln", "Die Augen mit Sand reiben"], 0, "Direktes Sonnenlicht kann die Netzhaut schädigen – eine gute Sonnenbrille schützt deine Augen!")
  ];

  var HSU_NOTRUF = [
    Q("Notruf: Welche kostenlose Nummer rufst du europaweit bei Feuer oder Unfall?", ["112", "999", "118"], 0, "Die 112 gilt in ganz Deutschland und ganz Europa kostenlos für Feuerwehr und Rettungsdienst!"),
    Q("Notruf: Welche Nummer hat die Polizei in Deutschland?", ["110", "112", "115"], 0, "110 = Polizei, 112 = Feuerwehr & Rettungsdienst. Beide Nummern sind immer kostenlos."),
    Q("Die 5 W-Fragen beim Notruf 112: Welche 5 gehören dazu?", ["Wo? Was? Wie viele? Welche Verletzungen? Warten!", "Wer? Wann? Warum? Wohin? Wetter?", "Wie alt? Woher? Welches Hobby?"], 0, "Merke dir die 5 W: Wo ist es passiert? Was ist passiert? Wie viele Verletzte? Welche Verletzungen? Warten auf Rückfragen!"),
    Q("Notruf 112: Warum ist das 5. W („Warten!“) so wichtig?", ["Damit die Leitstelle wichtige Rückfragen stellen kann – erst sie legt auf!", "Damit man Musik hört", "Damit die Nummer Geld kostet"], 0, "Leg niemals einfach auf! Die Leitstelle sagt dir, wann sie alle Infos hat und was du tun kannst."),
    Q("Erste Hilfe: Was tust du als Erstes, wenn du zu einem Unfall kommst?", ["Ruhe bewahren, auf eigene Sicherheit achten und Hilfe holen", "Sofort weglaufen", "Die verletzte Person hochheben"], 0, "Eigenschutz geht immer vor! Dann beruhigen, Erwachsene holen oder 112 rufen."),
    Q("Erste Hilfe: Du hast dich leicht verbrannt (z. B. am Finger). Was hilft sofort?", ["Mit kühlem (nicht eiskaltem) Wasser kühlen", "Butter oder Mehl draufschmieren", "Mit heißem Wasser abspülen"], 0, "Kühles Leitungswasser lindert den Schmerz und kühlt die Haut schonend."),
    Q("Erste Hilfe: Ein Kind hat eine kleine Schürfwunde am Knie. Was ist richtig?", ["Vorsichtig mit klarem Wasser säubern und ein Pflaster aufkleben", "Schmutz drin lassen", "Ein schweres Buch drauflegen"], 0, "Sauber abspülen und ein sauberes Pflaster schützen die Wunde vor Keimen."),
    Q("Erste Hilfe: Eine Person ist bewusstlos, atmet aber noch. Was hilft ihr?", ["Die stabile Seitenlage (und 112 rufen)", "Sie auf den Bauch legen und allein lassen", "Ihr Wasser zu trinken geben"], 0, "In der stabilen Seitenlage bleiben die Atemwege frei, bis der Rettungsdienst da ist.")
  ];

  var HSU_SCHUTZ = [
    Q("Grenzen & NEIN sagen: Wem gehört dein Körper?", ["Mir allein – ich darf Grenzen setzen!", "Jeder darf bestimmen", "Nur älteren Kindern"], 0, "Dein Körper gehört dir! Wenn dir eine Berührung unangenehm ist, darfst du klar ‚NEIN!‘ sagen."),
    Q("Gute & schlechte Geheimnisse: Was ist ein ‚schlechtes Geheimnis‘?", ["Ein Geheimnis, das dir Angst macht, dich traurig macht oder ein komisches Bauchgefühl gibt", "Eine schöne Geburtstagsüberraschung", "Ein lustiger Witz"], 0, "Schlechte Geheimnisse musst du NICHT für dich behalten – erzähle sie sofort einer Vertrauensperson!"),
    Q("Vertrauenspersonen: Wen kannst du um Hilfe bitten, wenn dich etwas bedrückt oder verunsichert?", ["Eltern, Lehrkräfte, Schulsozialarbeit, Großeltern oder andere vertraute Erwachsene", "Niemanden", "Fremde im Internet"], 0, "Du bist nie allein! Suche dir 2–3 Vertrauenspersonen aus, denen du jederzeit alles erzählen kannst."),
    Q("Grenzen achten: Ein Kind sagt deutlich ‚Stopp, ich möchte das nicht!‘ Was tust du?", ["Sofort aufhören und die Grenze respektieren", "Weiterkitzeln, weil es lustig ist", "Darüber lachen"], 0, "Ein ‚Stopp‘ oder ‚Nein‘ gilt immer – für dich selbst und für alle anderen Kinder!"),
    Q("Mutig bleiben: Darfst du auch zu einem Erwachsenen ‚NEIN‘ sagen, wenn dir etwas unangenehm ist?", ["Ja, du darfst immer NEIN sagen und Hilfe holen!", "Nein, niemals", "Nur am Wochenende"], 0, "Auch Erwachsene müssen deine persönlichen Grenzen achten. Hol dir Hilfe, wenn jemand dein NEIN nicht ernst nimmt."),
    Q("Hilfe holen: Wenn dir eine erste Person nicht sofort zuhört oder hilft – was machst du?", ["So lange weitere Vertrauenspersonen ansprechen, bis dir geholfen wird", "Aufgeben und schweigen", "Es für immer geheim halten"], 0, "Es gibt immer Erwachsene, die dir helfen – z. B. auch die kostenlose Nummer gegen Kummer (116 111)."),
    Q("Bauchgefühl: Woran merkst du oft, dass eine Situation nicht gut für dich ist?", ["An einem unangenehmen, mulmigen Gefühl im Bauch – darauf darfst du hören!", "Nur am Wetter", "Daran, wie spät es ist"], 0, "Dein Bauchgefühl ist ein toller innerer Kompass: Wenn sich etwas komisch anfühlt, geh weg und hol Hilfe."),
    Q("Sicherheit im Alltag: Du verläufst dich in einem Kaufhaus. Wen fragst du am besten um Hilfe?", ["Eine Verkäuferin / einen Verkäufer an der Kasse oder eine Familie mit Kindern", "Mit jemandem nach draußen zum Parkplatz gehen", "Allein weglaufen"], 0, "Bleib im Geschäft und wende dich an Mitarbeiter an der Kasse – sie können deine Eltern ausrufen!")
  ];

  var HSU_WERBUNG = [
    Q("Werbung erkennen: Was ist das Hauptziel von Werbung?", ["Sie möchte, dass wir etwas kaufen oder haben wollen", "Sie will uns nur alle Nachteile zeigen", "Sie ist immer ein Schulbuch"], 0, "Werbung zeigt Produkte immer von ihrer allerbesten Seite, damit wir Lust bekommen, sie zu kaufen."),
    Q("Werbetricks für Kinder: Welcher Trick wird oft bei Kinder-Produkten genutzt?", ["Bunte Comicfiguren, coole Musik und kleine Gratis-Spielzeuge in der Packung", "Langweilige graue Verpackungen", "Nur kleine schwarze Schrift"], 0, "Comic-Helden, Überraschungen und Ohrwürmer sollen Kinder neugierig machen – prüfe immer: Brauche ich das wirklich?"),
    Q("Werbung im Internet: Ein Video-Star lobt ein Spielzeug und oben steht ‚Anzeige‘. Was bedeutet das?", ["Das ist bezahlte Werbung", "Das sind echte Nachrichten", "Das Spielzeug ist umsonst"], 0, "Wörter wie ‚Anzeige‘, ‚Werbung‘ oder ‚Sponsored‘ zeigen dir: Dafür hat eine Firma bezahlt!"),
    Q("Kinder als Verbraucher: Bevor du dein Taschengeld ausgibst, hilft welche Frage?", ["Brauche ich das wirklich – und ist es seinen Preis wert?", "Haben alle das in der Werbung?", "Ist die Verpackung bunt?"], 0, "Kurz nachdenken, Preise vergleichen und vielleicht eine Nacht darüber schlafen – das macht kluge Käufer aus!"),
    Q("Sicher im Internet: Welche Daten gehören NIEMALS öffentlich ins Internet?", ["Dein voller Name, deine Adresse, deine Schule, Passwörter und private Fotos", "Dein Lieblingsbuch", "Dein Lieblingstier"], 0, "Schütze deine Privatsphäre: Private Daten und Passwörter bleiben geheim!"),
    Q("Sicher im Internet: In einem Spiel poppt auf ‚Du hast gewonnen – klick hier!‘ Was machst du?", ["Nicht anklicken, schließen und Eltern zeigen", "Sofort Adresse eingeben", "Auf alles klicken"], 0, "Solche Pop-ups sind oft Werbefallen oder Tricks. Frag immer zuerst deine Eltern!"),
    Q("Medien im Alltag: Wie erkennst du gute Kinder-Websites zum Lernen und Suchen?", ["Kindersuchmaschinen wie fragFINN oder Blinde Kuh (von Erwachsenen geprüft)", "Irgendeine Seite ohne Impressum", "Seiten voller blinkender Werbung"], 0, "Kindersuchmaschinen zeigen geprüfte, sichere und verständliche Seiten ohne fiese Fallen."),
    Q("Werbung & Gesundheit: Auf einem sehr süßen Riegel steht ‚Mit viel Milch!‘. Heißt das, er ist automatisch gesund?", ["Nein, man sollte immer auf die Zutaten und den Zucker schauen", "Ja, immer", "Werbung sagt immer die ganze Wahrheit"], 0, "Werbesprüche heben eine gute Zutat hervor, verschweigen aber oft viel Zucker oder Fett.")
  ];

  var HSU_16_BUNDESLAENDER = [
    Q("Wie viele Bundesländer hat Deutschland insgesamt?", ["16 Bundesländer", "12 Bundesländer", "14 Bundesländer"], 0, "Deutschland besteht aus genau 16 Bundesländern – 13 Flächenländer und 3 Stadtstaaten!"),
    Q("Wie heißt die Hauptstadt von Deutschland (und zugleich ein Stadtstaat)?", ["Berlin", "München", "Hamburg"], 0, "Berlin ist die Hauptstadt Deutschlands und eines der 16 Bundesländer."),
    Q("Welche 3 Bundesländer sind die drei Stadtstaaten Deutschlands?", ["Berlin, Hamburg und Bremen", "München, Köln und Frankfurt", "Stuttgart, Dresden und Kiel"], 0, "Berlin, Hamburg und Bremen sind gleichzeitig Stadt und eigenes Bundesland (Stadtstaaten)."),
    Q("Wie heißt die Landeshauptstadt von Bayern?", ["München", "Nürnberg", "Stuttgart"], 0, "München ist die Hauptstadt von Bayern (dem flächenmäßig größten Bundesland)."),
    Q("Wie heißt die Landeshauptstadt von Baden-Württemberg?", ["Stuttgart", "Freiburg", "Mannheim"], 0, "Stuttgart ist die Hauptstadt von Baden-Württemberg im Südwesten Deutschlands."),
    Q("Wie heißt die Landeshauptstadt von Nordrhein-Westfalen (NRW)?", ["Düsseldorf", "Köln", "Dortmund"], 0, "Düsseldorf ist die Hauptstadt von Nordrhein-Westfalen, dem bevölkerungsreichsten Bundesland."),
    Q("Wie heißt die Landeshauptstadt von Niedersachsen?", ["Hannover", "Braunschweig", "Osnabrück"], 0, "Hannover ist die Hauptstadt von Niedersachsen im Nordwesten Deutschlands."),
    Q("Wie heißt die Landeshauptstadt von Hessen?", ["Wiesbaden", "Frankfurt am Main", "Kassel"], 0, "Wiesbaden ist die Hauptstadt von Hessen (Frankfurt ist zwar größer, aber Wiesbaden ist Hauptstadt!)."),
    Q("Wie heißt die Landeshauptstadt von Rheinland-Pfalz?", ["Mainz", "Koblenz", "Trier"], 0, "Mainz liegt am Rhein und ist die Hauptstadt von Rheinland-Pfalz."),
    Q("Wie heißt die Landeshauptstadt vom Saarland?", ["Saarbrücken", "Mainz", "Wiesbaden"], 0, "Saarbrücken ist die Hauptstadt vom Saarland im Südwesten Deutschlands."),
    Q("Wie heißt die Landeshauptstadt von Schleswig-Holstein?", ["Kiel", "Lübeck", "Flensburg"], 0, "Kiel liegt an der Ostsee und ist die Hauptstadt des nördlichsten Bundeslandes Schleswig-Holstein."),
    Q("Wie heißt die Landeshauptstadt von Mecklenburg-Vorpommern?", ["Schwerin", "Rostock", "Stralsund"], 0, "Schwerin mit seinem berühmten Schloss ist die Hauptstadt von Mecklenburg-Vorpommern."),
    Q("Wie heißt die Landeshauptstadt von Brandenburg?", ["Potsdam", "Cottbus", "Berlin"], 0, "Potsdam ist die Hauptstadt von Brandenburg – das Bundesland liegt rund um Berlin!"),
    Q("Wie heißt die Landeshauptstadt von Sachsen-Anhalt?", ["Magdeburg", "Halle", "Dessau"], 0, "Magdeburg an der Elbe ist die Hauptstadt von Sachsen-Anhalt."),
    Q("Wie heißt die Landeshauptstadt von Sachsen?", ["Dresden", "Leipzig", "Chemnitz"], 0, "Dresden an der Elbe ist die Hauptstadt von Sachsen."),
    Q("Wie heißt die Landeshauptstadt von Thüringen?", ["Erfurt", "Weimar", "Jena"], 0, "Erfurt liegt in der Mitte Deutschlands und ist die Hauptstadt von Thüringen.")
  ];

  var EXTRA_GAMES = {
    Mathe: {
      1: [{ title: "Verliebte Zahlen & Zahlzerlegung", get: function (lv) { return detPick(MATHE_VERLIEBTE, lv); } }],
      2: [{ title: "Zehnerübergang & Hundertertafel", get: function (lv) { return detPick(MATHE_K2_HUNDERT, lv); } }],
      3: [
        { title: "Abziehverfahren mit Entbündeln", get: function (lv) { return genEntbuendeln(3, lv); } },
        { title: "Schriftlich Teilen (bis 10 & mit Rest)", get: function (lv) { return genDivRest(3, lv); } }
      ],
      4: [
        { title: "Abziehverfahren mit Entbündeln", get: function (lv) { return genEntbuendeln(4, lv); } },
        { title: "Schriftlich Malnehmen (1- & 2-stellig)", get: function (lv) { return detPick(MATHE_K4_MUL, lv); } },
        { title: "Schriftlich Teilen (bis 10 & mit Rest)", get: function (lv) { return genDivRest(4, lv); } }
      ]
    },
    Deutsch: {
      1: [{ title: "Druckschrift → VA & SAS", get: function (lv) { return detPick(DE_VASAS, lv); } }],
      2: [{ title: "Druckschrift → VA & SAS", get: function (lv) { return detPick(DE_VASAS, lv); } }],
      3: [
        { title: "Grundwortschatz: Strategien", get: function (lv) { return detPick(DE_GWS, lv); } },
        { title: "Artikel (der/die/das) & Plural", get: function (lv) { return detPick(DE_ARTIKEL_PLURAL, lv); } }
      ],
      4: [
        { title: "Grundwortschatz: Strategien", get: function (lv) { return detPick(DE_GWS_K4, lv); } },
        { title: "Zeiten & Satzproben", get: function (lv) { return detPick(DE_ZEITEN_PROBEN, lv); } }
      ]
    },
    Englisch: {
      1: [
        { title: "Tap & Listen (Bilder)", get: function (lv) { return detPick(EN_K1_TAP, lv); } },
        { title: "Songs & Gesten", get: function (lv) { return detPick(EN_K1_SONGS, lv); } }
      ],
      2: [
        { title: "Tap & Listen (Bilder)", get: function (lv) { return detPick(EN_K2_TAP, lv); } },
        { title: "Songs & Gesten", get: function (lv) { return detPick(EN_K1_SONGS, lv); } }
      ],
      3: [
        { title: "Basis-Wortschatz", get: function (lv) { return detPick(EN_K3_BASIS, lv); } },
        { title: "Extra-Wörter", get: function (lv) { return detPick(EN_K3_EXTRA, lv); } }
      ],
      4: [
        { title: "Basis-Wortschatz", get: function (lv) { return detPick(EN_K4_BASIS, lv); } },
        { title: "Extra-Wörter", get: function (lv) { return detPick(EN_K4_EXTRA, lv); } }
      ]
    },
    HSU: {
      1: [{ title: "Stoffe & Eigenschaften", get: function (lv) { return detPick(HSU_STOFFE, lv); } }],
      2: [{ title: "Stoffe & Eigenschaften", get: function (lv) { return detPick(HSU_STOFFE, lv); } }],
      3: [
        { title: "Das Auge", get: function (lv) { return detPick(HSU_AUGE, lv); } },
        { title: "Erste Hilfe & Notruf 112", get: function (lv) { return detPick(HSU_NOTRUF, lv); } }
      ],
      4: [
        { title: "Schutz vor Missbrauch", get: function (lv) { return detPick(HSU_SCHUTZ, lv); } },
        { title: "Werbung & Medien", get: function (lv) { return detPick(HSU_WERBUNG, lv); } },
        { title: "Alle 16 Bundesländer", get: function (lv) { return detPick(HSU_16_BUNDESLAENDER, lv); } }
      ]
    }
  };

  function extraGameTitles(subj, g) {
    var list = (EXTRA_GAMES[subj] && EXTRA_GAMES[subj][g]) || [];
    return list.map(function (x) { return x.title; });
  }

  function extraGameQuestions(subj, g, title, lv) {
    var list = (EXTRA_GAMES[subj] && EXTRA_GAMES[subj][g]) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].title === title) return list[i].get(lv);
    }
    return null;
  }

  // =========================================================================
  // 3. NEW CURRICULUM TESTS (appended cleanly to window.LS_TESTS)
  // =========================================================================
  var EXTRA_TESTS = {
    Mathe: {
      "1": [
        {
          id: "ct-mathe-1-11",
          title: "Mathe Check-Test 1K: Verliebte Zahlen & Zahlzerlegung (Kl. 1)",
          badge: "Zyklus 1/2",
          questions: MATHE_VERLIEBTE.slice(0, 12)
        }
      ],
      "2": [
        {
          id: "ct-mathe-2-11",
          title: "Mathe Check-Test 2K: Zehnerübergang, Hundertertafel & Umkehraufgaben (Kl. 2)",
          badge: "Zyklus 1/2",
          questions: MATHE_K2_HUNDERT.slice(0, 12)
        }
      ],
      "3": [
        {
          id: "ct-mathe-3-11",
          title: "Mathe Check-Test 3K: Abziehverfahren mit Entbündeln (Kl. 3)",
          badge: "Zyklus 3/4 · Bayern",
          questions: genEntbuendeln(3, 1).concat(genEntbuendeln(3, 4)).slice(0, 8).concat([
            Q("Abziehverfahren mit Entbündeln: 431 − 265 = ?", ["166", "176", "266"], 0, "Entbündle bei den Einern (11 − 5 = 6) und bei den Zehnern (12 − 6 = 6), dann 3 − 2 = 1 → 166."),
            Q("Abziehverfahren mit Entbündeln: 902 − 347 = ?", ["555", "565", "655"], 0, "Aus 90 Z werden 89 Z und 12 E: 12 − 7 = 5, 9 − 4 = 5, 8 − 3 = 5 → 555.")
          ])
        },
        {
          id: "ct-mathe-3-12",
          title: "Mathe Check-Test 3L: Schriftlich Teilen (bis 10 & mit Rest) (Kl. 3)",
          badge: "Fortgeschritten / Ende Klasse 3",
          questions: genDivRest(3, 1).concat(genDivRest(3, 4)).slice(0, 6).concat([
            Q("Teilen mit Rest (≤ 10): 29 : 3 = ?", ["9 Rest 2", "9 Rest 1", "8 Rest 5"], 0, "3 × 9 = 27. 29 − 27 = 2 → 9 Rest 2.", {"badge":"Fortgeschritten / Ende Klasse 3"}),
            Q("Teilen mit Rest (≤ 10): 44 : 6 = ?", ["7 Rest 2", "7 Rest 3", "6 Rest 6"], 0, "6 × 7 = 42. 44 − 42 = 2 → 7 Rest 2.", {"badge":"Fortgeschritten / Ende Klasse 3"}),
            Q("Teilen mit Rest (≤ 10): 62 : 7 = ?", ["8 Rest 6", "8 Rest 5", "7 Rest 7"], 0, "7 × 8 = 56. 62 − 56 = 6 → 8 Rest 6.", {"badge":"Fortgeschritten / Ende Klasse 3"}),
            Q("Schriftlich Teilen: 88 : 4 = ?", ["22", "21", "24"], 0, "8 : 4 = 2 (Zehner) und 8 : 4 = 2 (Einer) → 22.", {"badge":"Fortgeschritten / Ende Klasse 3"})
          ])
        }
      ],
      "4": [
        {
          id: "ct-mathe-4-11",
          title: "Mathe Check-Test 4K: Entbündeln & Schriftlich Malnehmen (1- & 2-stellig) (Kl. 4)",
          badge: "Zyklus 3/4 · Bayern",
          questions: genEntbuendeln(4, 1).slice(0, 5).concat(MATHE_K4_MUL.slice(0, 7))
        },
        {
          id: "ct-mathe-4-12",
          title: "Mathe Check-Test 4L: Schriftlich Teilen (Teiler bis 10 & mit Rest) (Kl. 4)",
          badge: "Zyklus 3/4",
          questions: genDivRest(4, 1).concat(genDivRest(4, 4)).slice(0, 6).concat([
            Q("Schriftlich Teilen (Teiler ≤ 10): 936 : 3 = ?", ["312", "302", "322"], 0, "9 : 3 = 3, 3 : 3 = 1, 6 : 3 = 2 → 312."),
            Q("Schriftlich Teilen (Teiler ≤ 10): 864 : 4 = ?", ["216", "206", "226"], 0, "8 : 4 = 2, 6 : 4 = 1 (Rest 2), 24 : 4 = 6 → 216."),
            Q("Schriftlich Teilen mit Rest: 635 : 6 = ?", ["105 Rest 5", "15 Rest 5", "105 Rest 4"], 0, "6 : 6 = 1, 3 : 6 = 0, 35 : 6 = 5 Rest 5 → 105 Rest 5."),
            Q("Schriftlich Teilen mit Rest: 746 : 7 = ?", ["106 Rest 4", "16 Rest 4", "106 Rest 3"], 0, "7 : 7 = 1, 4 : 7 = 0, 46 : 7 = 6 Rest 4 → 106 Rest 4.")
          ])
        }
      ]
    },
    Deutsch: {
      "1": [
        {
          id: "ct-deutsch-1-11",
          title: "Deutsch Check-Test 1K: Druckschrift, VA & SAS + Nomen mit Artikel (Kl. 1)",
          badge: "Zyklus 1/2 · Bayern",
          questions: DE_VASAS.slice(0, 10)
        }
      ],
      "2": [
        {
          id: "ct-deutsch-2-11",
          title: "Deutsch Check-Test 2K: VA & SAS Schreibschrift, Artikel & Plural (Kl. 2)",
          badge: "Zyklus 1/2 · Bayern",
          questions: DE_VASAS.slice(0, 5).concat(DE_ARTIKEL_PLURAL.slice(0, 5))
        }
      ],
      "3": [
        {
          id: "ct-deutsch-3-11",
          title: "Deutsch Check-Test 3K: Grundwortschatz (Mitsprech-, Nachdenk- & Merkwort) (Kl. 3)",
          badge: "Grundwortschatz",
          questions: DE_GWS.slice(0, 10)
        }
      ],
      "4": [
        {
          id: "ct-deutsch-4-11",
          title: "Deutsch Check-Test 4K: Grundwortschatz, Satzproben & Zeiten (Kl. 4)",
          badge: "Zyklus 3/4 · Grammatik",
          questions: DE_ZEITEN_PROBEN.slice(0, 10)
        }
      ]
    },
    Englisch: {
      "1": [
        {
          id: "ct-englisch-1-11",
          title: "English Check-Test 1K: Tap & Listen – Colours, Animals & Songs (Kl. 1)",
          badge: "Optional / Spielend entdecken (Bayern)",
          questions: EN_K1_TAP.slice(0, 6).concat(EN_K1_SONGS.slice(0, 4))
        }
      ],
      "2": [
        {
          id: "ct-englisch-2-11",
          title: "English Check-Test 2K: Tap & Listen – Food, Weather & Clothes (Kl. 2)",
          badge: "Optional / Spielend entdecken (Bayern)",
          questions: EN_K2_TAP.slice(0, 10)
        }
      ],
      "3": [
        {
          id: "ct-englisch-3-11",
          title: "English Check-Test 3K: Basis-Wortschatz & Extra-Wörter (Kl. 3)",
          badge: "Basis & Extra (1–2 Std.)",
          questions: EN_K3_BASIS.slice(0, 6).concat(EN_K3_EXTRA.slice(0, 6))
        }
      ],
      "4": [
        {
          id: "ct-englisch-4-11",
          title: "English Check-Test 4K: Basis-Wortschatz, Extra-Wörter & Alltag (Kl. 4)",
          badge: "Basis & Extra (1–2 Std.)",
          questions: EN_K4_BASIS.slice(0, 6).concat(EN_K4_EXTRA.slice(0, 6))
        }
      ]
    },
    HSU: {
      "1": [
        {
          id: "ct-hsu-1-11",
          title: "HSU Check-Test 1K: Stoffe & ihre Eigenschaften (Kl. 1)",
          badge: "Technik & Kultur",
          lernbereich: "Technik und Kultur",
          questions: HSU_STOFFE.slice(0, 10)
        }
      ],
      "2": [
        {
          id: "ct-hsu-2-11",
          title: "HSU Check-Test 2K: Stoffe, Löslichkeit, Schwimmen & Magnetismus (Kl. 2)",
          badge: "Technik & Kultur",
          lernbereich: "Technik und Kultur",
          questions: HSU_STOFFE.slice(0, 10)
        }
      ],
      "3": [
        {
          id: "ct-hsu-3-11",
          title: "HSU Check-Test 3K: Das Auge & Erste Hilfe / Notruf 112 (Kl. 3)",
          badge: "Körper & Gesundheit",
          lernbereich: "Körper und Gesundheit",
          questions: HSU_AUGE.slice(0, 6).concat(HSU_NOTRUF.slice(0, 6))
        }
      ],
      "4": [
        {
          id: "ct-hsu-4-11",
          title: "HSU Check-Test 4K: Schutz vor Missbrauch, Werbung & Medien (Kl. 4)",
          badge: "Demokratie & Gesellschaft",
          lernbereich: "Demokratie und Gesellschaft",
          questions: HSU_SCHUTZ.slice(0, 6).concat(HSU_WERBUNG.slice(0, 6))
        },
        {
          id: "ct-hsu-4-12",
          title: "HSU Check-Test 4L: Alle 16 Bundesländer & ihre Hauptstädte (Kl. 4)",
          badge: "Raum & Mobilität",
          lernbereich: "Raum und Mobilität",
          questions: HSU_16_BUNDESLAENDER.slice(0, 16)
        }
      ]
    }
  };

  function attachExtraTests(TESTS) {
    if (!TESTS) return;
    Object.keys(EXTRA_TESTS).forEach(function (subj) {
      if (!TESTS[subj]) TESTS[subj] = {};
      Object.keys(EXTRA_TESTS[subj]).forEach(function (g) {
        if (!TESTS[subj][g]) TESTS[subj][g] = [];
        var existing = {};
        TESTS[subj][g].forEach(function (t) { existing[t.id] = true; });
        EXTRA_TESTS[subj][g].forEach(function (t) {
          if (!existing[t.id]) TESTS[subj][g].push(t);
        });
      });
    });
    // Tag Englisch Kl. 1-2 legacy tests as Optional / Spielend entdecken (Bayern)
    ["1", "2"].forEach(function (g) {
      ((TESTS.Englisch && TESTS.Englisch[g]) || []).forEach(function (t) {
        if (!t.badge) t.badge = "Optional / Spielend entdecken (Bayern)";
      });
    });
  }

  // =========================================================================
  // 4. UNIVERSAL EXPLANATION HELPER (for EVERY game & test question!)
  // =========================================================================
  var NOUN_PLURALS = {
    "hund": "der Hund (Plural: die Hunde)",
    "maus": "die Maus (Plural: die Mäuse)",
    "haus": "das Haus (Plural: die Häuser)",
    "ball": "der Ball (Plural: die Bälle)",
    "blume": "die Blume (Plural: die Blumen)",
    "buch": "das Buch (Plural: die Bücher)",
    "baum": "der Baum (Plural: die Bäume)",
    "katze": "die Katze (Plural: die Katzen)",
    "auto": "das Auto (Plural: die Autos)",
    "tisch": "der Tisch (Plural: die Tische)",
    "tasche": "die Tasche (Plural: die Taschen)",
    "kind": "das Kind (Plural: die Kinder)",
    "apfel": "der Apfel (Plural: die Äpfel)",
    "sonne": "die Sonne (Plural: die Sonnen)",
    "brot": "das Brot (Plural: die Brote)",
    "fisch": "der Fisch (Plural: die Fische)",
    "lampe": "die Lampe (Plural: die Lampen)",
    "bett": "das Bett (Plural: die Betten)",
    "stuhl": "der Stuhl (Plural: die Stühle)",
    "nase": "die Nase (Plural: die Nasen)",
    "mond": "der Mond (Plural: die Monde)",
    "hose": "die Hose (Plural: die Hosen)",
    "ei": "das Ei (Plural: die Eier)",
    "hut": "der Hut (Plural: die Hüte)",
    "uhr": "die Uhr (Plural: die Uhren)",
    "schule": "die Schule (Plural: die Schulen)",
    "vogel": "der Vogel (Plural: die Vögel)",
    "garten": "der Garten (Plural: die Gärten)",
    "fenster": "das Fenster (Plural: die Fenster)",
    "tür": "die Tür (Plural: die Türen)",
    "wald": "der Wald (Plural: die Wälder)",
    "korb": "der Korb (Plural: die Körbe)",
    "zwerg": "der Zwerg (Plural: die Zwerge)",
    "hand": "die Hand (Plural: die Hände)",
    "buch": "das Buch (Plural: die Bücher)"
  };

  function findNounInfo(text) {
    var low = String(text || "").toLowerCase();
    var keys = Object.keys(NOUN_PLURALS);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (new RegExp("(^|[^a-zäöüß])" + k + "([^a-zäöüß]|$)", "i").test(low)) {
        return NOUN_PLURALS[k];
      }
    }
    return null;
  }

  function explainQuestion(qObj, subject, grade, title) {
    if (qObj && qObj.explain) return qObj.explain;
    var q = String((qObj && qObj.q) || "");
    var ans = String((qObj && (qObj.correctText != null ? qObj.correctText : (qObj.opts && qObj.opts[qObj.ans]))) || "");
    var subj = String(subject || "");
    var g = Number(grade) || 1;
    var m;

    if (subj === "Mathe") {
      if ((m = q.match(/(\d[\d.]*)\s*\+\s*(\d[\d.]*)/))) {
        return m[1] + " + " + m[2] + " = " + ans + ". Rechne Schritt für Schritt (Einer zu Einern, Zehner zu Zehnern) und prüfe kurz nach!";
      }
      if ((m = q.match(/(\d[\d.]*)\s*[−\-]\s*(\d[\d.]*)/))) {
        if (g >= 3) {
          return m[1] + " − " + m[2] + " = " + ans + ". Nutze beim schriftlichen Rechnen das Abziehverfahren mit Entbündeln – die Umkehraufgabe ist " + ans + " + " + m[2] + " = " + m[1] + ".";
        }
        return m[1] + " − " + m[2] + " = " + ans + ". Ziehe erst bis zum Zehner ab und prüfe mit " + ans + " + " + m[2] + " = " + m[1] + "!";
      }
      if ((m = q.match(/(\d[\d.]*)\s*[×·]\s*(\d[\d.]*)/))) {
        return m[1] + " × " + m[2] + " = " + ans + ". Tipp: Zerlege große Zahlen in Zehner und Einer oder nutze deine Kernaufgaben!";
      }
      if ((m = q.match(/(\d[\d.]*)\s*:\s*(\d[\d.]*)/))) {
        return m[1] + " : " + m[2] + " = " + ans + ". Prüfe mit der Umkehraufgabe (Malnehmen) – so bist du sicher!";
      }
      if (q.indexOf("○") >= 0 || ans === "<" || ans === ">" || ans === "=") {
        return "Merke dir: Das Krokodil schnappt immer nach der größeren Zahl – darum passt „" + ans + "“!";
      }
      if (q.indexOf("___") >= 0 && q.indexOf("+") >= 0) {
        return "Die fehlende Zahl ist " + ans + ". Du findest sie leicht mit der Umkehraufgabe (Minus rechnen)!";
      }
      return "Super! Das richtige Ergebnis ist " + ans + ". Überprüfe solche Aufgaben kurz mit der Umkehraufgabe oder einem Überschlag.";
    }

    if (subj === "Deutsch") {
      var ni = findNounInfo(q + " " + ans);
      if (/^(der|die|das)$/i.test(ans) && ni) {
        return "Richtig ist " + ni + ". Merke dir Nomen immer gleich zusammen mit ihrem Artikel!";
      }
      if (/Silben/i.test(q) || /Silben/i.test(title || "")) {
        return "Klatsche oder schwinge das Wort langsam mit – es hat genau " + ans + " Silben.";
      }
      if (/Anlaut|beginnt/i.test(q)) {
        return "Sprich das Wort ganz langsam am Anfang aus – der erste Laut ist „" + ans + "“.";
      }
      if (/reimt/i.test(q)) {
        return "Reimwörter klingen am Ende gleich – darum passt „" + ans + "“ perfekt!";
      }
      if (/Nominativ/i.test(ans)) return "Der Nominativ (1. Fall) antwortet auf die Frage: Wer oder was?";
      if (/Genitiv/i.test(ans)) return "Der Genitiv (2. Fall) antwortet auf die Frage: Wessen?";
      if (/Dativ/i.test(ans)) return "Der Dativ (3. Fall) antwortet auf die Frage: Wem?";
      if (/Akkusativ/i.test(ans)) return "Der Akkusativ (4. Fall) antwortet auf die Frage: Wen oder was?";
      if (/Subjekt/i.test(ans)) return "Nach dem Subjekt fragst du: Wer oder was tut etwas?";
      if (/Prädikat/i.test(ans)) return "Das Prädikat ist das Verb im Satz – du fragst: Was tut jemand?";
      if (/^(das|dass)$/i.test(ans)) {
        return "Merksatz: Kannst du ‚dieses / jenes / welches‘ einsetzen, schreibt man ‚das‘ – sonst ‚dass‘.";
      }
      if (/verlängern|Auslaut|Endet|ie oder i|ck, tz/i.test(q + " " + (title || ""))) {
        return "Richtig ist „" + ans + "“! Nutze die Rechtschreib-Strategien: Mitsprechen, Verlängern/Ableiten (Nachdenkwort) oder Merkwort." + (ni ? " (" + ni + ")" : "");
      }
      if (ni) {
        return "Richtig ist „" + ans + "“! Merke dir dazu: " + ni + ".";
      }
      return "Richtig ist „" + ans + "“. Lies den Satz oder das Wort einmal laut – so prägt es sich toll ein!";
    }

    if (subj === "Englisch") {
      var niEn = findNounInfo(q + " " + ans);
      return "„" + ans + "“ ist richtig!" + (niEn ? " (" + niEn + ")" : "") + " Tippe auf 🔊 Anhören und sprich das Wort laut nach.";
    }

    if (subj === "HSU") {
      if (/112|Notruf/i.test(q + " " + ans)) {
        return "Merke dir: 112 gilt europaweit kostenlos für Feuerwehr & Rettungsdienst – denk an die 5 W-Fragen!";
      }
      if (/Bundesland|Hauptstadt|Deutschland/i.test(q + " " + ans)) {
        return "Richtig ist „" + ans + "“! Deutschland hat 16 Bundesländer und Berlin ist unsere Hauptstadt.";
      }
      if (/Magnet|Holz|Plastik|Metall|Glas|Papier|schwimm|sink/i.test(q + " " + ans)) {
        return "Richtig ist „" + ans + "“! Jeder Stoff hat eigene Eigenschaften wie Dichte, Löslichkeit oder Magnetismus.";
      }
      return "Richtig ist „" + ans + "“! Gut beobachtet – so entdeckst du die Welt Schritt für Schritt.";
    }

    return "Richtig ist „" + ans + "“! Prima gemacht – weiter so!";
  }

  root.LSPracticeCurriculum = {
    GAME_META: GAME_META,
    EXTRA_GAMES: EXTRA_GAMES,
    EXTRA_TESTS: EXTRA_TESTS,
    getGameMeta: getGameMeta,
    extraGameTitles: extraGameTitles,
    extraGameQuestions: extraGameQuestions,
    attachExtraTests: attachExtraTests,
    explain: explainQuestion
  };
  root.LSPracticeExplain = explainQuestion;

  // Auto-attach if window.LS_TESTS already exists
  if (root.LS_TESTS) {
    attachExtraTests(root.LS_TESTS);
  }
})(typeof window !== "undefined" ? window : globalThis);
