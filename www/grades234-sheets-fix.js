/* LernSchatz - Grades 2, 3 and 4 worksheet fix (Mathe, Deutsch, Englisch, HSU), LehrplanPLUS Bayern.
   - Replaces the repeated generic template of the original sheets #1-#5 of Mathe, Deutsch and
     Englisch (Grade 2: ws-6..10 / ws-26..30 / ws-46..50, Grade 3: ws-11..15 / ws-31..35 / ws-51..55,
     Grade 4: ws-16..20 / ws-36..40 / ws-56..60) with topic-specific, grade-appropriate exercises
     incl. answer keys (structured) for Solve.
   - Adds answer keys (structured) to HSU sheets #1-#5 (ws-66..80); tasks stay unchanged.
   - Adds extra exercises to the 6-task sheets #6-#10 of Mathe, Deutsch and Englisch so each has 9-10.
   - Only grades 2-4 are touched; Grade 1 and all sheet ids stay unchanged.
   - Not wired yet: include AFTER grade1-sheets-fix.js with <script src="grades234-sheets-fix.js"><\/script>. */
(function () {
  "use strict";
  var OPEN = { answer: "", type: "open" };
  function A(a, alt) { var o = { answer: String(a) }; if (alt && alt.length) o.alt = alt.map(String); return o; }
  function CS(a, alt) { var o = A(a, alt); o.caseSensitive = true; return o; }
  function KW(word, alts) { return { answer: word, type: "containsWord", word: word }; }
  function P(list) { return list.map(function (x) { return Array.isArray(x) ? A(x[0], x.slice(1)) : A(x); }); }
  function R(arr) {
    var parts = [], blanks = [], buf = "";
    arr.forEach(function (c) {
      if (typeof c === "string") buf += c;
      else { parts.push(buf); buf = ""; blanks.push(c); }
    });
    parts.push(buf);
    return { parts: parts, blanks: blanks };
  }
  function E(title, rows) { return { title: title, items: rows.map(R) }; }
  function taskText(blk) {
    var lines = [blk.title];
    blk.items.forEach(function (it, ii) {
      var r = blk.items.length > 1 ? "abcdefghijklmnop".charAt(ii) + ") " : "";
      for (var p = 0; p < it.parts.length; p++) { r += it.parts[p]; if (p < it.blanks.length) r += "___"; }
      lines.push(r);
    });
    return lines.join("\n");
  }
  var FIX = {};
  var ADD = {};
  var HSU = {};

  /* ======================= MATHE KLASSE 2 ======================= */
  FIX["ws-6"] = [
    E("Zerlege in Zehner und Einer.", [["34 = ", A(3), " Z ", A(4), " E"], ["57 = ", A(5), " Z ", A(7), " E"], ["80 = ", A(8), " Z ", A(0), " E"], ["9 = ", A(0), " Z ", A(9), " E"], ["100 = ", A(10), " Z ", A(0), " E"], ["62 = ", A(6), " Z ", A(2), " E"]]),
    E("Setze zusammen.", [["4 Z 5 E = ", A(45)], ["7 Z 0 E = ", A(70)], ["2 Z 8 E = ", A(28)], ["9 Z 9 E = ", A(99)], ["6 Z 3 E = ", A(63)], ["1 Z 1 E = ", A(11)]]),
    E("Schreibe das Zahlwort.", [["14 → ", A("vierzehn")], ["27 → ", A("siebenundzwanzig")], ["40 → ", A("vierzig")], ["56 → ", A("sechsundfünfzig")], ["81 → ", A("einundachtzig")], ["100 → ", A("hundert", ["einhundert"])]]),
    E("Hundertertafel: Welche Zahl fehlt?", [["23, 24, ", A(25), ", 26"], ["38, 39, ", A(40), ", 41"], ["59, ", A(60), ", 61, 62"], ["76, 77, 78, ", A(79)], ["97, 98, 99, ", A(100)]]),
    E("Hundertertafel: Eine Zeile tiefer bedeutet +10. Welche Zahl steht darunter?", [["unter 34 steht ", A(44)], ["unter 57 steht ", A(67)], ["unter 8 steht ", A(18)], ["unter 81 steht ", A(91)], ["über 65 steht ", A(55)], ["über 40 steht ", A(30)]]),
    E("Zahlenstrahl: Welche Zahl fehlt?", [["10, 20, ", A(30), ", 40, ", A(50)], ["5, 15, ", A(25), ", 35, ", A(45)], ["60, 70, ", A(80), ", ", A(90), ", 100"], ["44, 45, ", A(46), ", 47"], ["90, 92, ", A(94), ", 96"]]),
    E("Vergleiche. Setze <, > oder = ein.", [["45 ", A("<"), " 54"], ["78 ", A(">"), " 69"], ["60 ", A("="), " 60"], ["99 ", A("<"), " 100"], ["37 ", A(">"), " 35"], ["82 ", A("="), " 82"]]),
    E("Ordne die Zahlen. Beginne mit der kleinsten.", [["56, 23, 41 → ", A(23), ", ", A(41), ", ", A(56)], ["90, 19, 91 → ", A(19), ", ", A(90), ", ", A(91)], ["7, 70, 17 → ", A(7), ", ", A(17), ", ", A(70)], ["64, 46, 66 → ", A(46), ", ", A(64), ", ", A(66)]]),
    E("Nachbarzehner: Zwischen welchen Zehnern liegt die Zahl?", [["", A(30), " < 34 < ", A(40)], ["", A(60), " < 67 < ", A(70)], ["", A(10), " < 12 < ", A(20)], ["", A(80), " < 85 < ", A(90)], ["", A(50), " < 59 < ", A(60)]]),
    E("Gerade oder ungerade? Schreibe gerade oder ungerade.", [["24 → ", A("gerade")], ["37 → ", A("ungerade")], ["50 → ", A("gerade")], ["63 → ", A("ungerade")], ["88 → ", A("gerade")], ["91 → ", A("ungerade")]])
  ];
  FIX["ws-7"] = [
    E("Rechne die Malaufgaben.", [["2 · 6 = ", A(12)], ["5 · 7 = ", A(35)], ["10 · 4 = ", A(40)], ["3 · 8 = ", A(24)], ["4 · 6 = ", A(24)], ["1 · 9 = ", A(9)]]),
    E("Kernaufgaben: die 1er-, 2er-, 5er- und 10er-Reihe.", [["2 · 9 = ", A(18)], ["5 · 8 = ", A(40)], ["10 · 7 = ", A(70)], ["1 · 6 = ", A(6)], ["5 · 5 = ", A(25)], ["2 · 7 = ", A(14)]]),
    E("Tauschaufgaben: Ergänze.", [["3 · 4 = 4 · ", A(3), " = 12"], ["6 · 2 = 2 · ", A(6), " = 12"], ["5 · 9 = 9 · ", A(5), " = 45"], ["7 · 8 = 8 · ", A(7), " = 56"]]),
    E("Teile gerecht.", [["12 : 3 = ", A(4)], ["20 : 5 = ", A(4)], ["18 : 2 = ", A(9)], ["40 : 10 = ", A(4)], ["24 : 6 = ", A(4)], ["35 : 7 = ", A(5)]]),
    E("Umkehraufgaben: Zur Malaufgabe gehört die Teilaufgabe.", [["4 · 5 = 20, also 20 : 5 = ", A(4)], ["3 · 6 = 18, also 18 : 3 = ", A(6)], ["7 · 2 = 14, also 14 : 7 = ", A(2)], ["8 · 5 = 40, also 40 : 8 = ", A(5)], ["9 · 3 = 27, also 27 : 9 = ", A(3)]]),
    E("Ergänze den fehlenden Faktor.", [["", A(4), " · 6 = 24"], ["3 · ", A(7), " = 21"], ["", A(8), " · 5 = 40"], ["9 · ", A(4), " = 36"], ["", A(6), " · 6 = 36"]]),
    E("Teilen mit Rest. Schreibe Ergebnis und Rest.", [["7 : 2 = ", A(3), " Rest ", A(1)], ["10 : 3 = ", A(3), " Rest ", A(1)], ["17 : 5 = ", A(3), " Rest ", A(2)], ["13 : 4 = ", A(3), " Rest ", A(1)], ["20 : 6 = ", A(3), " Rest ", A(2)]]),
    E("Nachbaraufgaben: Nutze die Aufgabe davor.", [["5 · 4 = 20, also 6 · 4 = ", A(24)], ["2 · 7 = 14, also 3 · 7 = ", A(21)], ["10 · 6 = 60, also 9 · 6 = ", A(54)], ["5 · 8 = 40, also 4 · 8 = ", A(32)]]),
    E("Plus und Minus bis 100.", [["34 + 25 = ", A(59)], ["67 − 23 = ", A(44)], ["48 + 7 = ", A(55)], ["72 − 6 = ", A(66)], ["56 + 28 = ", A(84)], ["83 − 47 = ", A(36)]]),
    E("Sachaufgaben zum Einmaleins und Teilen.", [["In 3 Reihen sitzen je 4 Kinder. Wie viele Kinder sind es? → ", A(12)], ["20 Bonbons werden an 5 Kinder verteilt. Jedes Kind bekommt → ", A(4)], ["6 Tische haben je 4 Beine. Wie viele Beine sind es? → ", A(24)], ["15 Äpfel werden in Tüten zu je 2 Äpfeln gepackt. Volle Tüten: ", A(7), ", übrig: ", A(1)]])
  ];
  FIX["ws-8"] = [
    E("Wie viele Minuten und Stunden?", [["1 Stunde = ", A(60), " Minuten"], ["Eine halbe Stunde = ", A(30), " Minuten"], ["Eine Viertelstunde = ", A(15), " Minuten"], ["Eine Dreiviertelstunde = ", A(45), " Minuten"], ["1 Tag = ", A(24), " Stunden"], ["1 Woche = ", A(7), " Tage"]]),
    E("Wie spät ist es? Schreibe die Uhrzeit mit Worten (volle Stunde, halb, Viertel nach, Viertel vor).", [["Der große Zeiger steht auf der 12, der kleine auf der 3 → ", A("3 Uhr", ["drei Uhr"])], ["Der große Zeiger steht auf der 6, der kleine zwischen 4 und 5 → ", A("halb 5", ["halb fünf"])], ["Der große Zeiger steht auf der 3, der kleine zwischen 7 und 8 → ", A("Viertel nach 7", ["viertel nach sieben", "Viertel nach sieben"])], ["Der große Zeiger steht auf der 9, der kleine zwischen 1 und 2 → ", A("Viertel vor 2", ["viertel vor zwei", "Viertel vor zwei"])], ["Der große Zeiger steht auf der 6, der kleine zwischen 9 und 10 → ", A("halb 10", ["halb zehn"])]]),
    E("Schreibe die Uhrzeit mit Zahlen, z. B. 7:30.", [["4 Uhr → ", A("4:00", ["4.00", "04:00"])], ["halb 6 → ", A("5:30", ["5.30", "05:30"])], ["Viertel nach 8 → ", A("8:15", ["8.15", "08:15"])], ["Viertel vor 10 → ", A("9:45", ["9.45", "09:45"])], ["halb 2 → ", A("1:30", ["1.30", "01:30"])], ["Viertel vor 1 → ", A("12:45", ["12.45"])]]),
    E("Schreibe die Uhrzeit mit Worten.", [["6:00 → ", A("6 Uhr", ["sechs Uhr"])], ["2:30 → ", A("halb 3", ["halb drei"])], ["4:15 → ", A("Viertel nach 4", ["viertel nach vier", "Viertel nach vier"])], ["7:45 → ", A("Viertel vor 8", ["viertel vor acht", "Viertel vor acht"])], ["11:30 → ", A("halb 12", ["halb zwölf"])]]),
    E("Wie lange dauert es?", [["Von 8:00 Uhr bis 8:30 Uhr → ", A(30), " Minuten"], ["Von 9:15 Uhr bis 10:00 Uhr → ", A(45), " Minuten"], ["Von 10:00 Uhr bis 11:00 Uhr → ", A(60), " Minuten"], ["Von 14:30 Uhr bis 15:00 Uhr → ", A(30), " Minuten"], ["Von 7:45 Uhr bis 8:00 Uhr → ", A(15), " Minuten"]]),
    E("Wie spät ist es dann?", [["Es ist 8:00 Uhr. In einer halben Stunde ist es ", A("8:30", ["8.30", "halb 9"]), " Uhr."], ["Es ist 9:15 Uhr. In einer Viertelstunde ist es ", A("9:30", ["9.30", "halb 10"]), " Uhr."], ["Es ist 10:30 Uhr. In einer Stunde ist es ", A("11:30", ["11.30", "halb 12"]), " Uhr."], ["Es ist 13:45 Uhr. In einer Viertelstunde ist es ", A("14:00", ["14.00", "14 Uhr"]), " Uhr."]]),
    E("Vormittag oder Nachmittag? Die Uhr zeigt 3 Uhr. Schreibe 3 Uhr oder 15 Uhr.", [["Am Nachmittag nach der Schule → ", A("15 Uhr", ["15:00"])], ["In der Nacht, wenn du schläfst → ", A("3 Uhr", ["3:00"])], ["Am Nachmittag beim Fußballtraining → ", A("15 Uhr", ["15:00"])]]),
    E("Der Tagesablauf von Mia.", [["Mia steht um 7:00 Uhr auf und geht um 7:30 Uhr los. Sie braucht → ", A(30), " Minuten."], ["Die Schule beginnt um 8:00 Uhr und die erste Pause ist um 9:30 Uhr. Bis zur Pause sind es → ", A(90), " Minuten."], ["Mia isst um 13:00 Uhr zu Mittag. In Worten: ", A("13 Uhr", ["1 Uhr", "ein Uhr"])]]),
    E("Kalender und Zeit.", [["Eine Woche hat ", A(7), " Tage."], ["Ein Jahr hat ", A(12), " Monate."], ["Der Monat nach März heißt ", A("April"), "."], ["Der Tag vor Sonntag heißt ", A("Samstag"), "."]]),
    E("Sachaufgaben zur Zeit.", [["Der Film beginnt um 15:00 Uhr und dauert eine Stunde. Er endet um ", A("16:00", ["16.00", "16"]), " Uhr."], ["Tom liest von 17:30 Uhr bis 18:00 Uhr. Er liest ", A(30), " Minuten."], ["Das Training dauert von 16:15 Uhr bis 17:15 Uhr. Es dauert ", A(60), " Minuten."]])
  ];
  FIX["ws-9"] = [
    E("Wie heißt die Form? Schreibe Kreis, Dreieck, Quadrat oder Rechteck.", [["Die Form ist rund und hat keine Ecken. → ", A("Kreis")], ["Die Form hat 3 Ecken und 3 Seiten. → ", A("Dreieck")], ["Die Form hat 4 gleich lange Seiten. → ", A("Quadrat")], ["Die Form hat 4 Ecken, 2 lange und 2 kurze Seiten. → ", A("Rechteck")]]),
    E("Wie heißt der Körper? Schreibe Würfel, Quader, Kugel oder Zylinder.", [["Ein Spielwürfel hat die Form: ", A("Würfel")], ["Ein Fußball hat die Form: ", A("Kugel")], ["Eine Schuhschachtel hat die Form: ", A("Quader")], ["Eine Getränkedose hat die Form: ", A("Zylinder")], ["Eine Orange hat die Form: ", A("Kugel")], ["Ein Buch hat die Form: ", A("Quader")]]),
    E("Flächen und Ecken zählen.", [["Ein Dreieck hat ", A(3), " Ecken."], ["Ein Quadrat hat ", A(4), " Ecken."], ["Ein Kreis hat ", A(0), " Ecken."], ["Ein Rechteck hat ", A(4), " Seiten."]]),
    E("Körper untersuchen.", [["Ein Würfel hat ", A(6), " Flächen."], ["Ein Würfel hat ", A(8), " Ecken."], ["Ein Würfel hat ", A(12), " Kanten."], ["Ein Quader hat ", A(6), " Flächen."], ["Eine Kugel hat ", A(0), " Ecken."]]),
    E("Kann der Körper rollen? Schreibe ja oder nein.", [["Kugel → ", A("ja")], ["Würfel → ", A("nein")], ["Zylinder → ", A("ja")], ["Quader → ", A("nein")]]),
    E("Symmetrie: Wie viele Spiegelachsen hat die Form?", [["Quadrat → ", A(4)], ["Rechteck (nicht quadratisch) → ", A(2)], ["gleichseitiges Dreieck → ", A(3)], ["Kreis → ", A("unendlich viele", ["unendlich", "sehr viele"])]]),
    E("Ist das Bild symmetrisch? Schreibe ja oder nein.", [["Ein Schmetterling mit gleichen Flügeln → ", A("ja")], ["Der Buchstabe A → ", A("ja")], ["Der Buchstabe F → ", A("nein")], ["Ein Herz → ", A("ja")], ["Der Buchstabe R → ", A("nein")]]),
    E("Mit dem Lineal messen.", [["1 m = ", A(100), " cm"], ["Eine Strecke von 0 cm bis 7 cm ist ", A(7), " cm lang."], ["Eine Strecke von 3 cm bis 9 cm ist ", A(6), " cm lang."], ["Eine Strecke von 2 cm bis 10 cm ist ", A(8), " cm lang."]]),
    E("Rechts, links, oben, unten.", [["Schreibe oben oder unten: Der Himmel ist ", A("oben"), "."], ["Der Keller ist im Haus ", A("unten"), "."], ["Beim Schreiben beginnen wir links. Das Gegenteil von links ist ", A("rechts"), "."]]),
    E("Muster fortsetzen. Schreibe die nächste Form.", [["Kreis, Quadrat, Kreis, Quadrat, ", A("Kreis")], ["Dreieck, Dreieck, Kreis, Dreieck, Dreieck, ", A("Kreis")], ["Quadrat, Dreieck, Dreieck, Quadrat, Dreieck, Dreieck, ", A("Quadrat")]])
  ];
  FIX["ws-10"] = [
    E("Sachaufgaben: Lies genau und rechne.", [["Lena hat 36 Sticker. Sie bekommt 25 dazu. Wie viele hat sie jetzt? → ", A(61)], ["Im Bus sitzen 48 Kinder. An der Haltestelle steigen 19 aus. Wie viele bleiben? → ", A(29)], ["Tom hat 50 €. Er kauft ein Spiel für 32 €. Wie viel Geld hat er noch? → ", A(18), " €"], ["In der Bücherei stehen 27 Bücher im ersten Regal und 34 im zweiten. Wie viele sind es zusammen? → ", A(61)]]),
    E("Frage, Rechnung, Antwort. Schreibe nur das Ergebnis.", [["Eine Klasse hat 24 Kinder. 9 sind krank. Wie viele Kinder sind da? → ", A(15)], ["Ein Bauer hat 8 Hühner. Jedes Huhn legt 1 Ei am Tag. Wie viele Eier sind es in 3 Tagen? → ", A(24)], ["4 Kinder teilen sich 20 Nüsse gerecht. Jedes Kind bekommt → ", A(5), " Nüsse."]]),
    E("Tabelle lesen: Lieblingsfarbe der Klasse. Rot 8, Blau 6, Grün 4, Gelb 2.", [["Wie viele Kinder mögen Rot? → ", A(8)], ["Welche Farbe mögen die wenigsten Kinder? → ", A("Gelb")], ["Wie viele Kinder mögen Blau und Grün zusammen? → ", A(10)], ["Wie viele Kinder wurden insgesamt gefragt? → ", A(20)]]),
    E("Strichliste: Wie viele Striche?", [["|||| ||| → ", A(8)], ["|||| |||| || → ", A(12)], ["|||| | → ", A(6)], ["|||| |||| |||| → ", A(15)]]),
    E("Sicher, möglich oder unmöglich?", [["Aus einem Beutel mit nur roten Kugeln ziehst du eine rote Kugel. → ", A("sicher")], ["Du würfelst eine 7. → ", A("unmöglich")], ["Du wirfst eine Münze und es kommt Kopf. → ", A("möglich")], ["Morgen geht die Sonne auf. → ", A("sicher")], ["Ein Hund kann fliegen. → ", A("unmöglich")]]),
    E("Rechenweg: Rechne geschickt über den Zehner.", [["38 + 5: Erst bis 40, also 38 + 2 = 40, dann + ", A(3), " = ", A(43)], ["46 + 7: Erst bis 50, also 46 + 4 = 50, dann + ", A(3), " = ", A(53)], ["63 − 8: Erst bis 60, also 63 − 3 = 60, dann − ", A(5), " = ", A(55)]]),
    E("Finde die passende Frage. Schreibe die Frage zu Ende.", [["Anna hat 12 Murmeln und verliert 5. Frage: Wie viele Murmeln hat Anna ", A("noch", ["jetzt", "übrig"]), "?"], ["In 3 Schachteln sind je 6 Stifte. Frage: Wie viele Stifte sind es ", A("zusammen", ["insgesamt"]), "?"]]),
    E("Geld in Sachsituationen.", [["Ein Heft kostet 3 €, ein Stift 2 €. Beides zusammen kostet ", A(5), " €."], ["Du bezahlst 8 € mit einem 10-€-Schein. Du bekommst ", A(2), " € zurück."], ["Ein Ball kostet 12 €. Du hast 9 €. Dir fehlen ", A(3), " €."]]),
    E("Plus und Minus bis 100 im Kopf.", [["45 + 30 = ", A(75)], ["90 − 40 = ", A(50)], ["28 + 14 = ", A(42)], ["71 − 35 = ", A(36)], ["63 + 19 = ", A(82)], ["100 − 26 = ", A(74)]]),
    E("Zweischrittige Sachaufgaben.", [["Im Korb sind 20 Äpfel. Mama legt 15 dazu und nimmt dann 8 heraus. Wie viele Äpfel sind im Korb? → ", A(27)], ["Ein Bus hat 40 Plätze. 18 Kinder steigen ein, dann noch 12. Wie viele Plätze sind frei? → ", A(10)]])
  ];

  /* ======================= MATHE KLASSE 3 ======================= */
  FIX["ws-11"] = [
    E("Zerlege in Hunderter, Zehner und Einer.", [["345 = ", A(3), " H ", A(4), " Z ", A(5), " E"], ["708 = ", A(7), " H ", A(0), " Z ", A(8), " E"], ["560 = ", A(5), " H ", A(6), " Z ", A(0), " E"], ["999 = ", A(9), " H ", A(9), " Z ", A(9), " E"], ["1000 = ", A(10), " H ", A(0), " Z ", A(0), " E"]]),
    E("Setze zusammen.", [["2 H 3 Z 4 E = ", A(234)], ["6 H 0 Z 9 E = ", A(609)], ["4 H 5 Z 0 E = ", A(450)], ["9 H 9 Z 9 E = ", A(999)], ["1 H 0 Z 0 E = ", A(100)]]),
    E("Stellenwert: Was ist die Ziffer wert?", [["In 472 ist die 7 wert: ", A(70)], ["In 835 ist die 8 wert: ", A(800)], ["In 296 ist die 6 wert: ", A(6)], ["In 514 ist die 1 wert: ", A(10)], ["In 960 ist die 9 wert: ", A(900)]]),
    E("Schreibe das Zahlwort.", [["205 → ", A("zweihundertfünf", ["zweihundertfuenf"])], ["340 → ", A("dreihundertvierzig")], ["617 → ", A("sechshundertsiebzehn")], ["1000 → ", A("tausend", ["eintausend"])]]),
    E("Vergleiche. Setze <, > oder = ein.", [["456 ", A("<"), " 465"], ["890 ", A(">"), " 809"], ["700 ", A("="), " 700"], ["999 ", A("<"), " 1000"], ["312 ", A(">"), " 299"]]),
    E("Ordne die Zahlen. Beginne mit der kleinsten.", [["512, 125, 251 → ", A(125), ", ", A(251), ", ", A(512)], ["903, 390, 309 → ", A(309), ", ", A(390), ", ", A(903)], ["640, 604, 460 → ", A(460), ", ", A(604), ", ", A(640)]]),
    E("Runde auf Zehner.", [["34 ≈ ", A(30)], ["67 ≈ ", A(70)], ["85 ≈ ", A(90, ["80"])], ["152 ≈ ", A(150)], ["478 ≈ ", A(480)], ["995 ≈ ", A(1000, ["990"])]]),
    E("Runde auf Hunderter.", [["234 ≈ ", A(200)], ["367 ≈ ", A(400)], ["450 ≈ ", A(500, ["400"])], ["712 ≈ ", A(700)], ["849 ≈ ", A(800)], ["951 ≈ ", A(1000)]]),
    E("Nachbarzahlen und Nachbarzehner.", [["", A(399), " , 400 , ", A(401)], ["", A(998), " , 999 , ", A(1000)], ["", A(250), " < 256 < ", A(260)], ["", A(780), " < 783 < ", A(790)]]),
    E("Zähle in Schritten.", [["100, 200, ", A(300), ", ", A(400), ", 500"], ["250, 300, ", A(350), ", 400"], ["900, 920, ", A(940), ", 960"], ["1000, 900, ", A(800), ", 700"], ["615, 620, ", A(625), ", 630"]])
  ];
  FIX["ws-12"] = [
    E("Halbschriftlich addieren: Rechne in Schritten.", [["345 + 200 = ", A(545)], ["345 + 230 = ", A(575)], ["345 + 234 = ", A(579)], ["268 + 100 = ", A(368)], ["268 + 150 = ", A(418)], ["268 + 157 = ", A(425)]]),
    E("Halbschriftlich subtrahieren: Rechne in Schritten.", [["678 − 300 = ", A(378)], ["678 − 340 = ", A(338)], ["678 − 345 = ", A(333)], ["524 − 200 = ", A(324)], ["524 − 220 = ", A(304)], ["524 − 226 = ", A(298)]]),
    E("Addiere im Kopf.", [["430 + 250 = ", A(680)], ["375 + 125 = ", A(500)], ["199 + 1 = ", A(200)], ["560 + 340 = ", A(900)], ["287 + 46 = ", A(333)]]),
    E("Subtrahiere im Kopf.", [["800 − 350 = ", A(450)], ["640 − 270 = ", A(370)], ["1000 − 450 = ", A(550)], ["503 − 8 = ", A(495)], ["721 − 199 = ", A(522)]]),
    E("Ergänze.", [["350 + ", A(150), " = 500"], ["", A(400), " + 275 = 675"], ["900 − ", A(320), " = 580"], ["", A(250), " − 80 = 170"]]),
    E("Schriftlich addieren mit Übertrag.", [["456 + 278 = ", A(734)], ["389 + 245 = ", A(634)], ["567 + 364 = ", A(931)], ["198 + 207 = ", A(405)]]),
    E("Schriftlich subtrahieren mit Entbündeln.", [["734 − 278 = ", A(456)], ["602 − 357 = ", A(245)], ["800 − 465 = ", A(335)], ["1000 − 384 = ", A(616)]]),
    E("Mache die Probe.", [["734 − 278 = 456, Probe: 456 + ", A(278), " = 734"], ["500 − 125 = 375, Probe: 375 + ", A(125), " = 500"], ["268 + 157 = 425, Probe: 425 − ", A(157), " = 268"]]),
    E("Überschlage zuerst.", [["398 + 205 ≈ ", A(600)], ["712 − 295 ≈ ", A(400)], ["489 + 312 ≈ ", A(800)], ["903 − 498 ≈ ", A(400)]]),
    E("Sachaufgaben.", [["In einer Schule sind 368 Kinder. 145 kommen dazu. Wie viele Kinder sind es jetzt? → ", A(513)], ["Ein Buch hat 240 Seiten. Ben hat 175 Seiten gelesen. Wie viele Seiten fehlen noch? → ", A(65)], ["Auf dem Parkplatz stehen 287 Autos. 139 fahren weg. Wie viele bleiben? → ", A(148)]])
  ];
  FIX["ws-13"] = [
    E("Längen umwandeln.", [["1 m = ", A(100), " cm"], ["1 cm = ", A(10), " mm"], ["1 km = ", A(1000), " m"], ["1 m = ", A(1000), " mm"], ["3 m = ", A(300), " cm"], ["500 cm = ", A(5), " m"]]),
    E("Meter und Zentimeter.", [["2 m 30 cm = ", A(230), " cm"], ["4 m 5 cm = ", A(405), " cm"], ["175 cm = 1 m ", A(75), " cm"], ["3 m 50 cm = ", A(350), " cm"], ["608 cm = ", A(6), " m ", A(8), " cm"]]),
    E("Welche Einheit passt? Schreibe mm, cm, m oder km.", [["Ein Heft ist etwa 2 ", A("mm"), " dick."], ["Ein Tisch ist etwa 75 ", A("cm"), " hoch."], ["Ein Baum ist etwa 15 ", A("m"), " hoch."], ["Von München nach Augsburg sind es etwa 60 ", A("km"), "."], ["Ein Finger ist etwa 1 ", A("cm"), " breit."]]),
    E("Gewichte umwandeln.", [["1 kg = ", A(1000), " g"], ["2 kg = ", A(2000), " g"], ["3000 g = ", A(3), " kg"], ["1 kg 500 g = ", A(1500), " g"], ["2500 g = ", A(2), " kg ", A(500), " g"], ["Ein halbes Kilogramm = ", A(500), " g"]]),
    E("Welche Einheit passt? Schreibe g oder kg.", [["Ein Apfel wiegt etwa 150 ", A("g")], ["Ein Kind wiegt etwa 30 ", A("kg")], ["Eine Tafel Schokolade wiegt etwa 100 ", A("g")], ["Ein Auto wiegt etwa 950 ", A("kg")]]),
    E("Hohlmaße umwandeln.", [["1 l = ", A(1000), " ml"], ["2 l = ", A(2000), " ml"], ["500 ml = ", A("ein halber", ["halb", "0,5", "1/2"]), " Liter"], ["3000 ml = ", A(3), " l"], ["1 l 250 ml = ", A(1250), " ml"]]),
    E("Welche Einheit passt? Schreibe ml oder l.", [["Ein Teelöffel fasst etwa 5 ", A("ml")], ["Ein Eimer fasst etwa 10 ", A("l")], ["Eine Trinkflasche fasst etwa 500 ", A("ml")], ["Eine Badewanne fasst etwa 150 ", A("l")]]),
    E("Rechne mit Größen.", [["35 cm + 48 cm = ", A(83), " cm"], ["2 m − 75 cm = ", A(125), " cm"], ["1 kg − 250 g = ", A(750), " g"], ["750 ml + 250 ml = ", A(1), " l"], ["500 m + 450 m = ", A(950), " m"]]),
    E("Vergleiche. Setze <, > oder = ein.", [["1 m ", A(">"), " 90 cm"], ["500 g ", A("<"), " 1 kg"], ["2 l ", A("="), " 2000 ml"], ["1 km ", A(">"), " 900 m"], ["30 mm ", A("="), " 3 cm"]]),
    E("Sachaufgaben mit Größen.", [["Ein Seil ist 5 m lang. Es werden 180 cm abgeschnitten. Wie viel bleibt übrig? → ", A(320), " cm"], ["Eine Packung Mehl wiegt 1 kg. Lisa braucht 350 g. Wie viel bleibt übrig? → ", A(650), " g"], ["In einer Flasche sind 750 ml Saft. Tim trinkt 250 ml. Wie viel bleibt übrig? → ", A(500), " ml"]])
  ];
  FIX["ws-14"] = [
    E("Umfang: Addiere alle Seiten.", [["Quadrat mit 4 cm Seitenlänge: Umfang = ", A(16), " cm"], ["Rechteck 6 cm lang, 3 cm breit: Umfang = ", A(18), " cm"], ["Dreieck mit den Seiten 3 cm, 4 cm, 5 cm: Umfang = ", A(12), " cm"], ["Rechteck 8 cm lang, 2 cm breit: Umfang = ", A(20), " cm"], ["Quadrat mit 7 cm Seitenlänge: Umfang = ", A(28), " cm"]]),
    E("Umfang vom Quadrat und Rechteck.", [["Quadrat: Umfang 20 cm. Eine Seite ist ", A(5), " cm lang."], ["Quadrat: Umfang 36 cm. Eine Seite ist ", A(9), " cm lang."], ["Rechteck: Umfang 24 cm, Länge 8 cm. Die Breite ist ", A(4), " cm."], ["Rechteck: Umfang 30 cm, Breite 5 cm. Die Länge ist ", A(10), " cm."]]),
    E("Winkel: Wie viel Grad hat ein rechter Winkel?", [["Ein rechter Winkel hat ", A(90), " Grad."], ["Ein rechter Winkel ist so groß wie die Ecke eines ", A("Quadrats", ["Rechtecks", "Quadrat", "Rechteck"]), "."], ["Ein gestreckter Winkel (gerade Linie) hat ", A(180), " Grad."]]),
    E("Spitzer, rechter oder stumpfer Winkel?", [["Kleiner als ein rechter Winkel → ", A("spitzer Winkel", ["spitz", "spitzer"])], ["Genau so groß wie die Ecke eines Blattes → ", A("rechter Winkel", ["rechter", "recht"])], ["Größer als ein rechter Winkel, aber kleiner als 180° → ", A("stumpfer Winkel", ["stumpf", "stumpfer"])]]),
    E("Rechte Winkel zählen.", [["Ein Quadrat hat ", A(4), " rechte Winkel."], ["Ein Rechteck hat ", A(4), " rechte Winkel."], ["Ein Kreis hat ", A(0), " rechte Winkel."], ["Ein Dreieck kann höchstens ", A(1), " rechten Winkel haben."]]),
    E("Parallel oder senkrecht?", [["Zwei Linien, die sich nie treffen und immer gleich weit auseinander sind, heißen ", A("parallel")], ["Zwei Linien, die einen rechten Winkel bilden, stehen ", A("senkrecht", ["senkrecht zueinander"]), " zueinander."], ["Die gegenüberliegenden Seiten eines Rechtecks sind ", A("parallel"), "."], ["Die benachbarten Seiten eines Rechtecks stehen ", A("senkrecht"), " zueinander."], ["Eisenbahnschienen sind ", A("parallel"), "."]]),
    E("Achsensymmetrie.", [["Eine Figur ist achsensymmetrisch, wenn man sie so falten kann, dass beide Hälften genau ", A("aufeinander passen", ["aufeinanderpassen", "deckungsgleich sind", "gleich sind"]), "."], ["Ein Quadrat hat ", A(4), " Symmetrieachsen."], ["Ein Rechteck hat ", A(2), " Symmetrieachsen."], ["Der Buchstabe H hat ", A(2), " Symmetrieachsen."]]),
    E("Mit dem Geodreieck.", [["Mit dem Geodreieck kann man Längen messen und ", A("Winkel", ["rechte Winkel"]), " zeichnen."], ["Die längste Seite des Geodreiecks ist meist ", A(15, ["16"]), " cm lang."], ["Zum Zeichnen eines rechten Winkels legt man das Geodreieck an die ", A("Grundlinie", ["Linie"]), " an."]]),
    E("Körper und Würfelnetze.", [["Ein Würfelnetz besteht aus ", A(6), " Quadraten."], ["Ein Würfel hat ", A(12), " Kanten."], ["Ein Quader hat ", A(8), " Ecken."], ["Ein Würfelnetz lässt sich zu einem ", A("Würfel"), " falten."]]),
    E("Sachaufgaben zum Umfang.", [["Ein Garten ist 12 m lang und 8 m breit. Wie lang ist der Zaun rundherum? → ", A(40), " m"], ["Ein quadratisches Beet hat 5 m Seitenlänge. Wie lang ist die Umrandung? → ", A(20), " m"], ["Ein Bilderrahmen ist 30 cm lang und 20 cm breit. Wie lang ist der Rahmen insgesamt? → ", A(100), " cm"]])
  ];
  FIX["ws-15"] = [
    E("Tabelle lesen: Haustiere der Klasse. Hund 7, Katze 9, Hamster 4, Fisch 3.", [["Wie viele Kinder haben eine Katze? → ", A(9)], ["Welches Tier haben die wenigsten Kinder? → ", A("Fisch")], ["Wie viele Kinder haben einen Hund oder einen Hamster? → ", A(11)], ["Wie viele Kinder wurden gefragt? → ", A(23)], ["Wie viele Kinder haben mehr Katzen als Hunde? Unterschied: ", A(2)]]),
    E("Balkendiagramm lesen: Lieblingssport. Fußball 12, Schwimmen 8, Turnen 5, Reiten 3.", [["Wie viele Stimmen hat Fußball? → ", A(12)], ["Welcher Sport hat die meisten Stimmen? → ", A("Fußball")], ["Wie viele Stimmen haben Schwimmen und Turnen zusammen? → ", A(13)], ["Wie viele Stimmen wurden insgesamt abgegeben? → ", A(28)]]),
    E("Strichliste und Häufigkeit.", [["|||| |||| | → ", A(11)], ["|||| |||| |||| ||| → ", A(18)], ["Eine Strichliste zeigt 4 Fünfergruppen und 2 einzelne Striche. Das sind ", A(22), " Striche."], ["Wie schreibt man 5 als Strichliste? Vier Striche und ein ", A("Querstrich", ["schräger Strich", "Strich quer"])]]),
    E("Mehrschrittige Sachaufgaben.", [["Mia kauft 3 Hefte zu je 2 € und einen Stift für 1 €. Sie bezahlt mit 10 €. Wie viel bekommt sie zurück? → ", A(3), " €"], ["In einem Bus sind 45 Personen. An der ersten Haltestelle steigen 12 aus und 7 ein. Wie viele Personen sind jetzt im Bus? → ", A(40)], ["Eine Bäckerei backt 120 Brötchen. Am Vormittag werden 75 verkauft, am Nachmittag 28. Wie viele bleiben übrig? → ", A(17)]]),
    E("Sachaufgaben mit Mal und Geteilt.", [["6 Packungen haben je 8 Stifte. Wie viele Stifte sind es? → ", A(48)], ["54 Kinder werden auf 6 Gruppen verteilt. Jede Gruppe hat → ", A(9), " Kinder."], ["Ein Karton hat 4 Reihen mit je 6 Eiern. Wie viele Eier sind in 3 Kartons? → ", A(72)]]),
    E("Kombinatorik: Wie viele Möglichkeiten?", [["Eis mit 3 Sorten (Schoko, Vanille, Erdbeere) und 2 Soßen (Schoko, Karamell). Wie viele Kombinationen gibt es? → ", A(6)], ["Du hast 3 T-Shirts und 2 Hosen. Wie viele Kombinationen gibt es? → ", A(6)], ["Wie viele zweistellige Zahlen kannst du aus den Ziffern 1, 2 und 3 bilden, wenn jede Ziffer nur einmal vorkommt? → ", A(6)], ["4 Kinder geben sich zur Begrüßung die Hand. Wie viele Handschläge gibt es? → ", A(6)]]),
    E("Wahrscheinlichkeit: sicher, möglich oder unmöglich?", [["Du ziehst aus einem Beutel mit 5 roten Kugeln eine rote Kugel. → ", A("sicher")], ["Du würfelst eine Zahl größer als 6. → ", A("unmöglich")], ["Du würfelst eine gerade Zahl. → ", A("möglich")], ["Du ziehst aus einem Beutel mit 3 blauen und 3 gelben Kugeln eine blaue Kugel. → ", A("möglich")], ["Aus einem Beutel mit nur gelben Kugeln ziehst du eine blaue Kugel. → ", A("unmöglich")]]),
    E("Wahrscheinlichkeit vergleichen.", [["In einem Beutel sind 8 rote und 2 blaue Kugeln. Welche Farbe ziehst du wahrscheinlicher? → ", A("rot")], ["In einem Beutel sind 1 grüne und 9 gelbe Kugeln. Welche Farbe ziehst du wahrscheinlicher? → ", A("gelb")], ["Beim Würfeln: Ist eine gerade Zahl oder eine 6 wahrscheinlicher? → ", A("gerade Zahl", ["gerade"])]]),
    E("Daten aus dem Alltag.", [["Eine Woche hat 7 Tage. Wie viele Tage haben 4 Wochen? → ", A(28)], ["Ein Kind liest an 3 Tagen 12, 15 und 18 Seiten. Wie viele Seiten sind es zusammen? → ", A(45)], ["Im Januar regnete es an 9 Tagen, im Februar an 6 Tagen. Wie viele Regentage waren es zusammen? → ", A(15)]]),
    E("Fragen zu Daten stellen.", [["Tabelle: Bücher gelesen. Anna 5, Ben 8, Cem 5. Wer hat die meisten Bücher gelesen? → ", A("Ben")], ["Wie viele Bücher haben Anna und Cem zusammen gelesen? → ", A(10)], ["Wie viele Bücher haben alle drei zusammen gelesen? → ", A(18)]])
  ];

  /* ======================= MATHE KLASSE 4 ======================= */
  FIX["ws-16"] = [
    E("Stellenwerttafel: Zerlege die Zahl.", [["345.678 = ", A(3), " HT ", A(4), " ZT ", A(5), " T ", A(6), " H ", A(7), " Z ", A(8), " E"], ["70.205 = ", A(7), " ZT ", A(0), " T ", A(2), " H ", A(0), " Z ", A(5), " E"], ["1.000.000 = 1 ", A("M", ["Million"])]]),
    E("Setze zusammen.", [["4 HT 2 ZT 0 T 5 H 3 Z 1 E = ", A(420531, ["420.531"])], ["6 ZT 7 T 0 H 0 Z 9 E = ", A(67009, ["67.009"])], ["9 HT 9 ZT 9 T 9 H 9 Z 9 E = ", A(999999, ["999.999"])], ["1 M = ", A(1000000, ["1.000.000"])]]),
    E("Stellenwert: Was ist die Ziffer wert?", [["In 456.789 ist die 5 wert: ", A(50000, ["50.000"])], ["In 234.567 ist die 2 wert: ", A(200000, ["200.000"])], ["In 781.234 ist die 1 wert: ", A(1000, ["1.000"])], ["In 908.070 ist die 9 wert: ", A(900000, ["900.000"])]]),
    E("Schreibe die Zahl mit Punkten (Tausenderpunkt).", [["345678 → ", A("345.678")], ["120.000 → ", A("120.000")], ["45009 → ", A("45.009")], ["1000000 → ", A("1.000.000")]]),
    E("Vergleiche. Setze <, > oder = ein.", [["345.678 ", A("<"), " 354.678"], ["1.000.000 ", A(">"), " 999.999"], ["78.500 ", A("="), " 78500"], ["620.000 ", A(">"), " 602.000"], ["99.999 ", A("<"), " 100.000"]]),
    E("Ordne die Zahlen. Beginne mit der kleinsten.", [["45.600, 4.560, 456.000 → ", A("4.560", ["4560"]), ", ", A("45.600", ["45600"]), ", ", A("456.000", ["456000"])], ["120.300, 102.300, 120.030 → ", A("102.300", ["102300"]), ", ", A("120.030", ["120030"]), ", ", A("120.300", ["120300"])]]),
    E("Runde auf Tausender.", [["34.567 ≈ ", A(35000, ["35.000"])], ["12.499 ≈ ", A(12000, ["12.000"])], ["78.500 ≈ ", A(79000, ["78.000", "79.000"])], ["456.789 ≈ ", A(457000, ["457.000"])]]),
    E("Runde auf Zehntausender.", [["34.567 ≈ ", A(30000, ["30.000"])], ["125.000 ≈ ", A(130000, ["120.000", "130.000"])], ["876.543 ≈ ", A(880000, ["880.000"])], ["49.999 ≈ ", A(50000, ["50.000"])]]),
    E("Überschlage.", [["34.567 + 12.345 ≈ ", A(47000, ["46.000", "47.000"])], ["78.900 − 21.100 ≈ ", A(58000, ["58.000"])], ["456.000 + 321.000 ≈ ", A(777000, ["777.000"])]]),
    E("Große Zahlen im Alltag.", [["In einer Stadt leben 750.000 Menschen, in einer anderen 250.000. Zusammen sind es ", A(1000000, ["1.000.000"]), " Menschen."], ["Die Erde ist etwa 12.756 km breit. Gerundet auf Tausender: ", A(13000, ["13.000"]), " km."], ["Ein Jahr hat 365 Tage. Wie viele Tage haben 1000 Jahre (ohne Schaltjahre)? → ", A(365000, ["365.000"])], ["Vorgänger von 1.000.000: ", A(999999, ["999.999"])]])
  ];
  FIX["ws-17"] = [
    E("Multipliziere schriftlich mit einer einstelligen Zahl.", [["234 · 3 = ", A(702)], ["456 · 4 = ", A(1824, ["1.824"])], ["1.234 · 5 = ", A(6170, ["6.170"])], ["2.345 · 6 = ", A(14070, ["14.070"])], ["3.456 · 7 = ", A(24192, ["24.192"])]]),
    E("Multipliziere schriftlich mit einer zweistelligen Zahl.", [["234 · 12 = ", A(2808, ["2.808"])], ["345 · 23 = ", A(7935, ["7.935"])], ["456 · 34 = ", A(15504, ["15.504"])], ["123 · 45 = ", A(5535, ["5.535"])], ["567 · 21 = ", A(11907, ["11.907"])]]),
    E("Multipliziere mit Zehnerzahlen.", [["234 · 10 = ", A(2340, ["2.340"])], ["456 · 20 = ", A(9120, ["9.120"])], ["123 · 30 = ", A(3690, ["3.690"])], ["345 · 40 = ", A(13800, ["13.800"])]]),
    E("Dividiere schriftlich.", [["864 : 4 = ", A(216)], ["975 : 5 = ", A(195)], ["1.248 : 6 = ", A(208)], ["2.436 : 3 = ", A(812)], ["4.536 : 7 = ", A(648)]]),
    E("Dividiere schriftlich mit Rest.", [["100 : 6 = ", A(16), " Rest ", A(4)], ["250 : 7 = ", A(35), " Rest ", A(5)], ["1.000 : 9 = ", A(111), " Rest ", A(1)], ["845 : 8 = ", A(105), " Rest ", A(5)]]),
    E("Dividiere durch eine zweistellige Zahl.", [["288 : 12 = ", A(24)], ["575 : 25 = ", A(23)], ["936 : 24 = ", A(39)], ["1.344 : 32 = ", A(42)]]),
    E("Mache die Probe.", [["864 : 4 = 216, Probe: 216 · ", A(4), " = 864"], ["234 · 12 = 2.808, Probe: 2.808 : ", A(12), " = 234"], ["575 : 25 = 23, Probe: 23 · ", A(25), " = 575"]]),
    E("Punkt vor Strich und Klammern.", [["3 + 4 · 5 = ", A(23)], ["20 − 6 : 2 = ", A(17)], ["(3 + 4) · 5 = ", A(35)], ["(20 − 6) : 2 = ", A(7)], ["2 · 3 + 4 · 5 = ", A(26)], ["100 : (5 + 5) = ", A(10)]]),
    E("Überschlage.", [["312 · 4 ≈ ", A(1200, ["1.200"])], ["489 · 3 ≈ ", A(1500, ["1.500"])], ["2.436 : 3 ≈ ", A(800)], ["705 · 6 ≈ ", A(4200, ["4.200"])]]),
    E("Sachaufgaben.", [["In einem Kino gibt es 24 Reihen mit je 36 Plätzen. Wie viele Plätze sind es? → ", A(864)], ["Ein Karton enthält 48 Bücher. Wie viele Bücher sind in 25 Kartons? → ", A(1200, ["1.200"])], ["960 Äpfel werden in Kisten zu je 8 Äpfeln gepackt. Wie viele Kisten braucht man? → ", A(120)], ["Eine Schule kauft 15 Computer zu je 480 €. Wie viel kostet das? → ", A(7200, ["7.200"]), " €"]])
  ];
  FIX["ws-18"] = [
    E("Schreibe den Bruch.", [["Ein halb → ", A("1/2", ["½"])], ["Ein Viertel → ", A("1/4", ["¼"])], ["Drei Viertel → ", A("3/4", ["¾"])], ["Ein Drittel → ", A("1/3", ["⅓"])], ["Zwei Drittel → ", A("2/3", ["⅔"])], ["Ein Fünftel → ", A("1/5", ["⅕"])]]),
    E("Welcher Bruch ist dargestellt?", [["Ein Kuchen ist in 4 gleiche Teile geteilt. 1 Teil ist gegessen. → ", A("1/4", ["¼"])], ["Eine Pizza ist in 2 gleiche Teile geteilt. 1 Teil ist gegessen. → ", A("1/2", ["½"])], ["Ein Schokoriegel hat 4 Stücke. 3 Stücke sind gegessen. → ", A("3/4", ["¾"])], ["Ein Kreis ist in 8 gleiche Teile geteilt. 5 Teile sind gefärbt. → ", A("5/8")]]),
    E("Bruchteile von Mengen.", [["1/2 von 20 = ", A(10)], ["1/4 von 20 = ", A(5)], ["3/4 von 20 = ", A(15)], ["1/3 von 12 = ", A(4)], ["1/5 von 30 = ", A(6)], ["2/3 von 12 = ", A(8)]]),
    E("Bruchteile von Größen.", [["1/2 von 1 m = ", A(50), " cm"], ["1/4 von 1 kg = ", A(250), " g"], ["3/4 von 1 l = ", A(750), " ml"], ["1/2 von 1 Stunde = ", A(30), " Minuten"], ["1/4 von 1 Stunde = ", A(15), " Minuten"], ["3/4 von 1 Stunde = ", A(45), " Minuten"]]),
    E("Vergleiche Brüche. Setze <, > oder = ein.", [["1/2 ", A(">"), " 1/4"], ["3/4 ", A(">"), " 1/2"], ["1/4 ", A("<"), " 3/4"], ["2/4 ", A("="), " 1/2"], ["1/3 ", A(">"), " 1/4"]]),
    E("Brüche addieren mit gleichem Nenner.", [["1/4 + 1/4 = ", A("2/4", ["1/2", "½"])], ["1/4 + 2/4 = ", A("3/4", ["¾"])], ["1/8 + 3/8 = ", A("4/8", ["1/2", "½"])], ["2/5 + 1/5 = ", A("3/5")]]),
    E("Brüche und ganze Zahlen.", [["1/2 + 1/2 = ", A(1)], ["1/4 + 3/4 = ", A(1)], ["2/2 = ", A(1)], ["4/4 = ", A(1)], ["3/3 = ", A(1)]]),
    E("Brüche im Alltag.", [["Eine Pizza wird gerecht an 4 Kinder verteilt. Jedes Kind bekommt ", A("1/4", ["¼"]), " der Pizza."], ["Ein Kuchen wird gerecht an 8 Kinder verteilt. Jedes Kind bekommt ", A("1/8"), "."], ["Von 24 Kindern sind 1/3 krank. Wie viele Kinder sind krank? → ", A(8)]]),
    E("Brüche und Kommazahlen.", [["1/2 = ", A("0,5", ["0.5"])], ["1/4 = ", A("0,25", ["0.25"])], ["3/4 = ", A("0,75", ["0.75"])], ["1/10 = ", A("0,1", ["0.1"])]]),
    E("Sachaufgaben mit Brüchen.", [["Ein Band ist 80 cm lang. Lisa schneidet 1/4 davon ab. Wie lang ist das abgeschnittene Stück? → ", A(20), " cm"], ["In einer Klasse sind 28 Kinder. 1/4 trägt eine Brille. Wie viele Kinder tragen eine Brille? → ", A(7)], ["Tom hat 12 €. Er gibt die Hälfte aus. Wie viel Geld hat er noch? → ", A(6), " €"]])
  ];
  FIX["ws-19"] = [
    E("Flächeninhalt vom Rechteck und Quadrat (Länge · Breite).", [["Rechteck 6 cm lang, 4 cm breit: Flächeninhalt = ", A(24), " cm²"], ["Quadrat mit 5 cm Seitenlänge: Flächeninhalt = ", A(25), " cm²"], ["Rechteck 8 cm lang, 3 cm breit: Flächeninhalt = ", A(24), " cm²"], ["Quadrat mit 9 cm Seitenlänge: Flächeninhalt = ", A(81), " cm²"], ["Rechteck 12 cm lang, 5 cm breit: Flächeninhalt = ", A(60), " cm²"]]),
    E("Umfang vom Rechteck und Quadrat.", [["Rechteck 6 cm lang, 4 cm breit: Umfang = ", A(20), " cm"], ["Quadrat mit 5 cm Seitenlänge: Umfang = ", A(20), " cm"], ["Rechteck 8 cm lang, 3 cm breit: Umfang = ", A(22), " cm"], ["Quadrat mit 9 cm Seitenlänge: Umfang = ", A(36), " cm"]]),
    E("Flächeninhalt oder Umfang? Schreibe Flächeninhalt oder Umfang.", [["Wie groß ist die Fläche eines Zimmers? → ", A("Flächeninhalt")], ["Wie lang ist der Zaun um einen Garten? → ", A("Umfang")], ["Wie viel Teppich braucht man für ein Zimmer? → ", A("Flächeninhalt")], ["Wie lang ist ein Bilderrahmen? → ", A("Umfang")]]),
    E("Flächeneinheiten.", [["1 cm² ist ein Quadrat mit ", A(1), " cm Seitenlänge."], ["1 m² = ", A(10000, ["10.000"]), " cm²"], ["1 dm² = ", A(100), " cm²"], ["1 m² = ", A(100), " dm²"]]),
    E("Winkel messen und benennen.", [["Ein rechter Winkel hat ", A(90), " Grad."], ["Ein spitzer Winkel ist kleiner als ", A(90), " Grad."], ["Ein stumpfer Winkel ist größer als 90 Grad und kleiner als ", A(180), " Grad."], ["Ein Vollwinkel (ganzer Kreis) hat ", A(360), " Grad."], ["Mit welchem Gerät misst man Winkel? → ", A("Geodreieck", ["Winkelmesser"])]]),
    E("Der Kreis.", [["Die Strecke vom Mittelpunkt zum Rand heißt ", A("Radius")], ["Die Strecke durch den Mittelpunkt von Rand zu Rand heißt ", A("Durchmesser")], ["Der Durchmesser ist ", A("doppelt", ["zweimal"]), " so lang wie der Radius."], ["Ein Kreis mit Radius 3 cm hat einen Durchmesser von ", A(6), " cm."], ["Ein Kreis mit Durchmesser 10 cm hat einen Radius von ", A(5), " cm."], ["Mit welchem Gerät zeichnet man Kreise? → ", A("Zirkel")]]),
    E("Symmetrie.", [["Ein Quadrat hat ", A(4), " Symmetrieachsen."], ["Ein Rechteck hat ", A(2), " Symmetrieachsen."], ["Ein Kreis hat ", A("unendlich viele", ["unendlich", "sehr viele"]), " Symmetrieachsen."], ["Ein gleichseitiges Dreieck hat ", A(3), " Symmetrieachsen."]]),
    E("Rauminhalt (Volumen) – Würfel zählen.", [["Ein Würfelgebäude hat 2 Schichten mit je 6 Würfeln. Wie viele Würfel sind es? → ", A(12)], ["Ein großer Würfel besteht aus 3 · 3 · 3 kleinen Würfeln. Wie viele sind es? → ", A(27)], ["Ein Quader ist 4 Würfel lang, 2 Würfel breit und 3 Würfel hoch. Wie viele Würfel sind es? → ", A(24)], ["Ein Würfel mit 1 cm Kantenlänge hat ein Volumen von ", A(1), " cm³."]]),
    E("Körper.", [["Ein Würfel hat ", A(6), " Flächen."], ["Ein Quader hat ", A(12), " Kanten."], ["Ein Würfelnetz besteht aus ", A(6), " Quadraten."], ["Eine Kugel hat ", A(0), " Ecken."]]),
    E("Sachaufgaben zu Flächen.", [["Ein Zimmer ist 5 m lang und 4 m breit. Wie groß ist der Flächeninhalt? → ", A(20), " m²"], ["Ein Garten ist 12 m lang und 8 m breit. Wie lang ist der Zaun rundherum? → ", A(40), " m"], ["Ein quadratisches Beet hat 6 m Seitenlänge. Wie groß ist seine Fläche? → ", A(36), " m²"]])
  ];
  FIX["ws-20"] = [
    E("Überschlage zuerst.", [["3.456 + 2.789 ≈ ", A(6200, ["6.200", "6300", "6.300"])], ["8.123 − 3.987 ≈ ", A(4100, ["4.100", "4000", "4.000"])], ["498 · 6 ≈ ", A(3000, ["3.000"])], ["6.012 : 3 ≈ ", A(2000, ["2.000"])]]),
    E("Sachaufgaben mit großen Zahlen.", [["In einer Stadt leben 245.678 Menschen, in einer anderen 178.945. Wie viele Menschen leben in beiden Städten zusammen? → ", A(424623, ["424.623"])], ["Ein Stadion hat 75.000 Plätze. 58.642 Plätze sind besetzt. Wie viele Plätze sind frei? → ", A(16358, ["16.358"])], ["Eine Fabrik stellt an einem Tag 1.250 Autos her. Wie viele Autos sind es in 6 Tagen? → ", A(7500, ["7.500"])]]),
    E("Mehrschrittige Sachaufgaben.", [["Mia kauft 3 Bücher zu je 12,50 € und bezahlt mit 50 €. Wie viel bekommt sie zurück? → ", A("12,50", ["12.50"]), " €"], ["Ein Bus fährt 3-mal am Tag eine Strecke von 45 km. Wie viele km fährt er in 5 Tagen? → ", A(675)], ["In einem Kino sind 18 Reihen mit je 24 Plätzen. 356 Plätze sind besetzt. Wie viele Plätze sind frei? → ", A(76)]]),
    E("Sachaufgaben mit Geld.", [["Ein Fahrrad kostet 249 €. Tom hat 180 € gespart. Wie viel fehlt ihm noch? → ", A(69), " €"], ["5 Hefte kosten zusammen 7,50 €. Wie viel kostet ein Heft? → ", A("1,50", ["1.50"]), " €"], ["Eine Familie zahlt für 4 Eintrittskarten zusammen 38 €. Wie viel kostet eine Karte? → ", A("9,50", ["9.50"]), " €"]]),
    E("Sachaufgaben mit Größen.", [["Ein Läufer läuft 3 Runden zu je 400 m. Wie viele km läuft er? → ", A("1,2", ["1.2"]), " km"], ["Ein Brett ist 2 m 40 cm lang. Es wird in 4 gleich lange Teile gesägt. Wie lang ist ein Teil? → ", A(60), " cm"], ["Eine Kiste wiegt 12 kg 500 g. Wie viel wiegen 3 solche Kisten? → ", A("37,5", ["37.5"]), " kg"]]),
    E("Sachaufgaben mit Zeit.", [["Ein Zug fährt um 8:45 Uhr ab und kommt um 11:15 Uhr an. Wie lange dauert die Fahrt? → ", A(150), " Minuten"], ["Ein Film beginnt um 19:30 Uhr und dauert 1 Stunde 45 Minuten. Wann endet er? → ", A("21:15", ["21.15"]), " Uhr"], ["Der Unterricht beginnt um 8:00 Uhr und endet um 13:00 Uhr. Wie viele Stunden sind das? → ", A(5)]]),
    E("Ist die Lösung sinnvoll? Schreibe ja oder nein.", [["Ein Kind rechnet: Ein Apfel kostet 1 €, 5 Äpfel kosten 50 €. → ", A("nein")], ["Ein Kind rechnet: Ein Heft kostet 2 €, 5 Hefte kosten 10 €. → ", A("ja")], ["Ein Kind rechnet: Ein Auto fährt 900 km in einer Stunde. → ", A("nein")]]),
    E("Tabellen lesen: Preise im Schulkiosk.", [["Heft 1,20 €, Stift 0,80 €, Radiergummi 0,50 €. Wie viel kosten ein Heft und ein Stift zusammen? → ", A("2,00", ["2", "2.00"]), " €"], ["Wie viel kosten 3 Radiergummis? → ", A("1,50", ["1.50"]), " €"], ["Du bezahlst 2 Stifte mit 5 €. Wie viel bekommst du zurück? → ", A("3,40", ["3.40"]), " €"]]),
    E("Diagramme lesen: Bücher pro Monat. Januar 12, Februar 9, März 15, April 6.", [["In welchem Monat wurden die meisten Bücher gelesen? → ", A("März")], ["Wie viele Bücher wurden im Januar und Februar zusammen gelesen? → ", A(21)], ["Wie viele Bücher wurden insgesamt gelesen? → ", A(42)], ["Wie viele Bücher wurden im Durchschnitt pro Monat gelesen? → ", A("10,5", ["10.5"])]]),
    E("Rechnen mit allen vier Rechenarten.", [["Punkt vor Strich: 5 + 3 · 6 = ", A(23)], ["Klammern zuerst: (5 + 3) · 6 = ", A(48)], ["Schriftlich: 4.567 + 3.289 = ", A(7856, ["7.856"])], ["Schriftlich: 9.000 − 4.321 = ", A(4679, ["4.679"])], ["Schriftlich: 345 · 27 = ", A(9315, ["9.315"])], ["Schriftlich: 1.728 : 12 = ", A(144)]])
  ];

  /* ======================= DEUTSCH KLASSE 2 ======================= */
  FIX["ws-26"] = [
    E("Setze den richtigen Artikel ein: der, die oder das.", [["", A("der"), " Hund"], ["", A("die"), " Katze"], ["", A("das"), " Pferd"], ["", A("der"), " Baum"], ["", A("die"), " Blume"], ["", A("das"), " Haus"]]),
    E("Setze ein oder eine ein.", [["", A("ein"), " Ball"], ["", A("eine"), " Maus"], ["", A("ein"), " Kind"], ["", A("eine"), " Schule"], ["", A("ein"), " Apfel"], ["", A("eine"), " Tasche"]]),
    E("Nomen schreibt man groß. Schreibe das Wort richtig.", [["hund → ", CS("Hund")], ["blume → ", CS("Blume")], ["schule → ", CS("Schule")], ["kind → ", CS("Kind")], ["tisch → ", CS("Tisch")], ["wasser → ", CS("Wasser")]]),
    E("Bilde die Mehrzahl (Plural).", [["der Hund → die ", A("Hunde")], ["die Katze → die ", A("Katzen")], ["das Kind → die ", A("Kinder")], ["der Baum → die ", A("Bäume")], ["das Buch → die ", A("Bücher")], ["die Blume → die ", A("Blumen")]]),
    E("Einzahl oder Mehrzahl? Schreibe Einzahl oder Mehrzahl.", [["die Hunde → ", A("Mehrzahl")], ["der Ball → ", A("Einzahl")], ["die Kinder → ", A("Mehrzahl")], ["das Haus → ", A("Einzahl")], ["die Blumen → ", A("Mehrzahl")]]),
    E("Welches Wort ist ein Nomen? Schreibe es auf.", [["laufen, Hund, schnell → ", A("Hund")], ["Blume, rot, singen → ", A("Blume")], ["spielen, groß, Schule → ", A("Schule")], ["lesen, Buch, laut → ", A("Buch")]]),
    E("Nomen mit Begleiter: Schreibe Artikel und Nomen.", [["Ein Hund ist ein Tier. Der Begleiter von Hund ist ", A("Ein", ["ein"]), "."], ["Die Katze schläft. Der Begleiter von Katze ist ", A("Die", ["die"]), "."], ["Das Kind spielt. Der Begleiter von Kind ist ", A("Das", ["das"]), "."]]),
    E("Bilde die Einzahl.", [["die Bäume → der ", A("Baum")], ["die Kinder → das ", A("Kind")], ["die Mäuse → die ", A("Maus")], ["die Bücher → das ", A("Buch")], ["die Hände → die ", A("Hand")]]),
    E("Ordne die Nomen: Mensch, Tier oder Pflanze?", [["Lehrerin → ", A("Mensch")], ["Katze → ", A("Tier")], ["Rose → ", A("Pflanze")], ["Bäcker → ", A("Mensch")], ["Pferd → ", A("Tier")], ["Tulpe → ", A("Pflanze")]]),
    E("Setze das passende Nomen ein.", [["Der ", A("Hund", ["Welpe"]), " bellt laut."], ["Die ", A("Sonne"), " scheint am Himmel."], ["Das ", A("Kind", ["Baby"]), " spielt im Garten."], ["Die ", A("Kinder"), " gehen in die Schule."]])
  ];
  FIX["ws-27"] = [
    E("Setze das richtige Satzzeichen ein: . ? oder !", [["Heute scheint die Sonne ", A(".")], ["Wie heißt du ", A("?")], ["Komm sofort her ", A("!")], ["Ich gehe in die Schule ", A(".")], ["Wo ist mein Ranzen ", A("?")], ["Pass auf ", A("!")]]),
    E("Aussagesatz, Fragesatz oder Ausrufesatz?", [["Ich spiele im Garten. → ", A("Aussagesatz")], ["Kommst du mit? → ", A("Fragesatz")], ["Sei leise! → ", A("Ausrufesatz", ["Aufforderungssatz"])], ["Der Hund bellt laut. → ", A("Aussagesatz")], ["Wo wohnst du? → ", A("Fragesatz")]]),
    E("Jeder Satz beginnt mit einem großen Buchstaben. Schreibe den Satz richtig ab.", [["der hund bellt. → ", CS("Der Hund bellt.")], ["wir gehen nach hause. → ", CS("Wir gehen nach Hause.", ["Wir gehen nach hause."])], ["heute ist es warm. → ", CS("Heute ist es warm.")]]),
    E("Wörtliche Rede: Setze die Anführungszeichen. Schreibe den Satz ab.", [["Mia sagt: Ich habe Hunger. → ", A("Mia sagt: „Ich habe Hunger.“", ["Mia sagt: \"Ich habe Hunger.\"", "Mia sagt: »Ich habe Hunger.«"])], ["Tom fragt: Wo ist mein Ball? → ", A("Tom fragt: „Wo ist mein Ball?“", ["Tom fragt: \"Wo ist mein Ball?\"", "Tom fragt: »Wo ist mein Ball?«"])], ["Die Lehrerin ruft: Kommt bitte her! → ", A("Die Lehrerin ruft: „Kommt bitte her!“", ["Die Lehrerin ruft: \"Kommt bitte her!\"", "Die Lehrerin ruft: »Kommt bitte her!«"])]]),
    E("Wörtliche Rede: Wer spricht? Schreibe den Namen.", [["„Ich habe Hunger“, sagt Mia. → ", A("Mia")], ["Tom fragt: „Wo ist mein Ball?“ → ", A("Tom")], ["„Kommt bitte her!“, ruft die Lehrerin. → ", A("Lehrerin", ["die Lehrerin"])]]),
    E("Welches Satzzeichen steht am Ende der wörtlichen Rede?", [["Mia sagt: „Ich habe Hunger", A("."), "“"], ["Tom fragt: „Wo ist mein Ball", A("?"), "“"], ["Die Lehrerin ruft: „Kommt bitte her", A("!"), "“"]]),
    E("Verwandle den Satz in eine Frage.", [["Du kommst mit. → ", A("Kommst du mit?", ["kommst du mit?"])], ["Du heißt Lena. → ", A("Heißt du Lena?", ["heißt du Lena?", "Wie heißt du?"])], ["Der Hund schläft. → ", A("Schläft der Hund?", ["schläft der Hund?"])]]),
    E("Verwandle den Satz in einen Ausruf.", [["Du passt auf. → ", A("Pass auf!", ["pass auf!"])], ["Du bist leise. → ", A("Sei leise!", ["sei leise!"])], ["Du kommst her. → ", A("Komm her!", ["komm her!"])]]),
    E("Wie viele Sätze sind das? Zähle die Satzschlusszeichen.", [["Ich gehe nach Hause. Du bleibst hier. → ", A(2), " Sätze"], ["Wo bist du? Ich suche dich! Komm her! → ", A(3), " Sätze"], ["Die Sonne scheint. → ", A(1), " Satz"]]),
    E("Schreibe einen eigenen Satz. Achte auf das Satzzeichen.", [["Schreibe einen Aussagesatz über dein Lieblingstier: ", OPEN], ["Schreibe eine Frage an deine Freundin oder deinen Freund: ", OPEN], ["Schreibe einen Ausrufesatz: ", OPEN]])
  ];
  FIX["ws-28"] = [
    E("Zerlege das Wort in Silben. Schreibe mit Strichen, z. B. Gar-ten.", [["Blume → ", A("Blu-me")], ["Schule → ", A("Schu-le")], ["Banane → ", A("Ba-na-ne")], ["Tomate → ", A("To-ma-te")], ["Elefant → ", A("E-le-fant")], ["Computer → ", A("Com-pu-ter")]]),
    E("Wie viele Silben hat das Wort?", [["Haus → ", A(1)], ["Garten → ", A(2)], ["Banane → ", A(3)], ["Schokolade → ", A(4)], ["Sonne → ", A(2)], ["Elefant → ", A(3)]]),
    E("Selbstlaute (Vokale) oder Mitlaute (Konsonanten)?", [["a, e, i, o, u sind ", A("Selbstlaute", ["Vokale"])], ["b, m, t, s sind ", A("Mitlaute", ["Konsonanten"])], ["In jeder Silbe ist mindestens ein ", A("Selbstlaut", ["Vokal"]), "."]]),
    E("Selbstlaute in Wörtern: Schreibe die Selbstlaute heraus.", [["Blume → ", A("u, e", ["ue"])], ["Garten → ", A("a, e", ["ae"])], ["Schule → ", A("u, e", ["ue"])], ["Elefant → ", A("e, e, a", ["eea"])]]),
    E("Doppelte Mitlaute: Setze den fehlenden Buchstaben ein.", [["Ka__e (Tier) → ", A("tz", ["Katze"]), "  (Katze)"], ["Mu__er → ", A("tt", ["Mutter"]), "  (Mutter)"], ["So__e → ", A("nn", ["Sonne"]), "  (Sonne)"], ["Ba__", " → ", A("ll", ["Ball"]), "  (Ball)"], ["Ro__e → ", A("ll", ["Rolle"]), "  (Rolle)"]]),
    E("ck oder k? Schreibe das Wort richtig.", [["Zu_er → ", A("Zucker")], ["de_en → ", A("decken")], ["Ba_en → ", A("Backen", ["backen"])], ["Hexe → Hexe hat ein ", A("x")], ["Ku_en → ", A("Kuchen")]]),
    E("Wo trennt man das Wort? Schreibe die Trennung.", [["Mutter → ", A("Mut-ter")], ["Sonne → ", A("Son-ne")], ["Wasser → ", A("Was-ser")], ["kommen → ", A("kom-men")], ["rollen → ", A("rol-len")]]),
    E("Silbentrennung bei ck: ck bleibt zusammen. Schreibe die Trennung.", [["Zucker → ", A("Zu-cker")], ["Decke → ", A("De-cke")], ["backen → ", A("ba-cken")], ["Mücke → ", A("Mü-cke")]]),
    E("Welches Wort ist richtig geschrieben? Schreibe es ab.", [["Hauss / Haus → ", A("Haus")], ["Muter / Mutter → ", A("Mutter")], ["Sonne / Sone → ", A("Sonne")], ["Bal / Ball → ", A("Ball")], ["Kaze / Katze → ", A("Katze")]]),
    E("Wörter nach Silben klatschen: Schreibe die Anzahl der Silben.", [["Kindergarten → ", A(4)], ["Fußball → ", A(2)], ["Schmetterling → ", A(3)], ["Auto → ", A(2)], ["Eis → ", A(1)]])
  ];
  FIX["ws-29"] = [
    E("Lies den Text: Mia hat einen Hund. Er heißt Bello. Bello ist braun und sehr verspielt. Jeden Morgen geht Mia mit Bello spazieren.", [["Wie heißt Mias Hund? → ", A("Bello")], ["Welche Farbe hat Bello? → ", A("braun")], ["Wann geht Mia mit Bello spazieren? → ", A("jeden Morgen", ["morgens", "am Morgen"])], ["Wie ist Bello? → ", A("verspielt", ["sehr verspielt"])]]),
    E("Lies den Text: Im Winter schneit es. Die Kinder bauen einen Schneemann. Sie setzen ihm eine Karotte als Nase auf. Dann trinken sie warmen Tee.", [["Welche Jahreszeit ist es? → ", A("Winter")], ["Was bauen die Kinder? → ", A("Schneemann", ["einen Schneemann"])], ["Was ist die Nase des Schneemanns? → ", A("Karotte", ["eine Karotte"])], ["Was trinken die Kinder? → ", A("Tee", ["warmen Tee"])]]),
    E("Richtig oder falsch? Lies den Text oben über den Winter noch einmal.", [["Es ist Sommer. → ", A("falsch")], ["Die Kinder bauen einen Schneemann. → ", A("richtig")], ["Die Nase ist eine Banane. → ", A("falsch")], ["Die Kinder trinken warmen Tee. → ", A("richtig")]]),
    E("Textsorte erkennen: Märchen, Gedicht, Sachtext oder Brief?", [["Es war einmal eine Königin ... → ", A("Märchen")], ["Ein Text mit Reimen und Versen → ", A("Gedicht")], ["Ein Text, der erklärt, wie Bienen Honig machen → ", A("Sachtext")], ["Liebe Oma, ich wünsche dir alles Gute ... → ", A("Brief")]]),
    E("Lies das Gedicht: Der Frühling kommt, die Sonne lacht, die Blumen sind nun aufgewacht.", [["Welche Jahreszeit wird beschrieben? → ", A("Frühling")], ["Was macht die Sonne? → ", A("lacht", ["sie lacht"])], ["Welches Wort reimt sich auf lacht? → ", A("aufgewacht")]]),
    E("Lies den Sachtext: Die Biene sammelt Nektar aus Blüten. Daraus macht sie Honig. Bienen leben in einem Bienenstock.", [["Was sammelt die Biene? → ", A("Nektar")], ["Was macht die Biene aus dem Nektar? → ", A("Honig")], ["Wo leben Bienen? → ", A("Bienenstock", ["im Bienenstock", "in einem Bienenstock"])]]),
    E("Bringe die Sätze in die richtige Reihenfolge. Nummeriere 1, 2, 3.", [["Dann isst er sein Frühstück. → ", A(2)], ["Zuerst steht Tom auf. → ", A(1)], ["Danach geht er in die Schule. → ", A(3)]]),
    E("Lies den Text: Lena geht in die Bücherei. Sie leiht sich ein Buch über Pferde aus. Zu Hause liest sie es ihrer kleinen Schwester vor.", [["Wohin geht Lena? → ", A("Bücherei", ["in die Bücherei"])], ["Worüber ist das Buch? → ", A("Pferde", ["über Pferde"])], ["Wem liest Lena das Buch vor? → ", A("ihrer Schwester", ["Schwester", "ihrer kleinen Schwester"])]]),
    E("Überschrift finden. Welche Überschrift passt zum Text über Bello?", [["Schreibe eine passende Überschrift: ", A("Mias Hund Bello", ["Bello", "Der Hund Bello", "Mein Hund"])]]),
    E("Schreibe selbst.", [["Schreibe zwei Sätze über dein Lieblingsbuch: ", OPEN], ["Schreibe eine Überschrift für eine Geschichte über einen Ausflug: ", OPEN]])
  ];
  FIX["ws-30"] = [
    E("Das Alphabet: Welcher Buchstabe fehlt?", [["a, b, ", A("c"), ", d"], ["f, g, ", A("h"), ", i"], ["m, ", A("n"), ", o"], ["r, s, ", A("t"), ", u"], ["w, x, ", A("y"), ", z"]]),
    E("Welcher Buchstabe kommt vorher? Welcher kommt nachher?", [["", A("d"), " , e , ", A("f")], ["", A("k"), " , l , ", A("m")], ["", A("s"), " , t , ", A("u")], ["", A("w"), " , x , ", A("y")]]),
    E("Ordne die Wörter nach dem ABC.", [["Hund, Affe, Katze → ", A("Affe"), ", ", A("Hund"), ", ", A("Katze")], ["Ball, Apfel, Sonne → ", A("Apfel"), ", ", A("Ball"), ", ", A("Sonne")], ["Zebra, Maus, Esel → ", A("Esel"), ", ", A("Maus"), ", ", A("Zebra")]]),
    E("Ordne nach dem zweiten Buchstaben.", [["Blume, Ball, Boot → ", A("Ball"), ", ", A("Blume"), ", ", A("Boot")], ["Haus, Hund, Heft → ", A("Haus"), ", ", A("Heft"), ", ", A("Hund")], ["Maus, Mond, Milch → ", A("Maus"), ", ", A("Milch"), ", ", A("Mond")]]),
    E("Welches Wort steht im Wörterbuch vorne?", [["Baum oder Blume? → ", A("Baum")], ["Katze oder Hund? → ", A("Hund")], ["Sonne oder Mond? → ", A("Mond")], ["Apfel oder Birne? → ", A("Apfel")]]),
    E("Wo findest du das Wort im Wörterbuch? Am Anfang, in der Mitte oder am Ende?", [["Affe → ", A("Anfang", ["am Anfang"])], ["Maus → ", A("Mitte", ["in der Mitte"])], ["Zebra → ", A("Ende", ["am Ende"])], ["Bär → ", A("Anfang", ["am Anfang"])]]),
    E("Nachschlagewort: Im Wörterbuch steht das Verb in der Grundform. Schreibe die Grundform.", [["läuft → ", A("laufen")], ["ging → ", A("gehen")], ["spielte → ", A("spielen")], ["las → ", A("lesen")]]),
    E("Nachschlagewort: Beim Nomen steht die Einzahl im Wörterbuch. Schreibe die Einzahl.", [["Bäume → ", A("Baum")], ["Kinder → ", A("Kind")], ["Mäuse → ", A("Maus")], ["Bücher → ", A("Buch")]]),
    E("Großbuchstaben und Kleinbuchstaben.", [["Schreibe den Großbuchstaben zu a: ", CS("A")], ["Schreibe den Kleinbuchstaben zu M: ", CS("m")], ["Schreibe den Großbuchstaben zu f: ", CS("F")], ["Schreibe den Kleinbuchstaben zu T: ", CS("t")]]),
    E("Umlaute im ABC. ä, ö, ü stehen bei a, o, u.", [["Ordne: Bär, Ball, Boot → ", A("Ball"), ", ", A("Bär"), ", ", A("Boot")], ["Ordne: Öl, Ofen, Oma → ", A("Ofen"), ", ", A("Öl"), ", ", A("Oma")]])
  ];

  /* ======================= DEUTSCH KLASSE 3 ======================= */
  FIX["ws-31"] = [
    E("Schreibe die Grundform (Infinitiv) des Verbs.", [["er läuft → ", A("laufen")], ["wir gingen → ", A("gehen")], ["du liest → ", A("lesen")], ["sie spielte → ", A("spielen")], ["ihr esst → ", A("essen")]]),
    E("Setze das Verb im Präsens (Gegenwart) ein.", [["ich (spielen) → ich ", A("spiele")], ["du (lesen) → du ", A("liest")], ["er (fahren) → er ", A("fährt")], ["wir (laufen) → wir ", A("laufen")], ["ihr (singen) → ihr ", A("singt")]]),
    E("Setze das Verb im Präteritum (1. Vergangenheit) ein.", [["ich spiele → ich ", A("spielte")], ["du gehst → du ", A("gingst")], ["er läuft → er ", A("lief")], ["wir lesen → wir ", A("lasen")], ["sie kommt → sie ", A("kam")]]),
    E("Setze das Verb im Perfekt (2. Vergangenheit) ein.", [["ich spiele → ich habe ", A("gespielt")], ["du gehst → du bist ", A("gegangen")], ["er läuft → er ist ", A("gelaufen")], ["wir lesen → wir haben ", A("gelesen")], ["sie kommt → sie ist ", A("gekommen")]]),
    E("haben oder sein im Perfekt?", [["ich ", A("habe"), " gespielt"], ["du ", A("bist"), " gegangen"], ["er ", A("ist"), " gelaufen"], ["wir ", A("haben"), " gelesen"], ["sie ", A("ist"), " gekommen"]]),
    E("Welche Zeitform ist das? Schreibe Präsens, Präteritum oder Perfekt.", [["ich spiele → ", A("Präsens", ["Gegenwart"])], ["ich spielte → ", A("Präteritum", ["1. Vergangenheit"])], ["ich habe gespielt → ", A("Perfekt", ["2. Vergangenheit"])], ["wir gingen → ", A("Präteritum", ["1. Vergangenheit"])], ["sie ist gelaufen → ", A("Perfekt", ["2. Vergangenheit"])]]),
    E("Setze das passende Personalpronomen ein: ich, du, er, sie, es, wir, ihr, sie.", [["", A("ich"), " spiele (ich selbst)"], ["", A("du"), " liest (eine Person, die ich anspreche)"], ["", A("er"), " läuft (ein Junge)"], ["", A("wir"), " singen (ich und andere)"], ["", A("ihr"), " kommt (mehrere Angesprochene)"], ["Das Kind spielt. ", A("Es"), " lacht."]]),
    E("Ersetze das Nomen durch ein Personalpronomen.", [["Der Hund bellt. → ", A("Er"), " bellt."], ["Die Katze schläft. → ", A("Sie"), " schläft."], ["Das Kind lacht. → ", A("Es"), " lacht."], ["Die Kinder spielen. → ", A("Sie"), " spielen."], ["Mia und ich gehen. → ", A("Wir"), " gehen."]]),
    E("Bilde das Partizip II.", [["spielen → ", A("gespielt")], ["gehen → ", A("gegangen")], ["lesen → ", A("gelesen")], ["laufen → ", A("gelaufen")], ["essen → ", A("gegessen")], ["kommen → ", A("gekommen")]]),
    E("Setze den Satz in die Vergangenheit.", [["Heute spiele ich Fußball. Gestern ", A("spielte", ["habe ich gespielt"]), " ich Fußball."], ["Heute gehe ich in die Schule. Gestern ", A("ging", ["bin ich gegangen"]), " ich in die Schule."], ["Heute liest Mia ein Buch. Gestern ", A("las", ["hat Mia gelesen", "hat sie gelesen"]), " Mia ein Buch."]])
  ];
  FIX["ws-32"] = [
    E("ie oder i? Schreibe das Wort richtig.", [["B_ne → ", A("Biene")], ["K_nd → ", A("Kind")], ["W_se → ", A("Wiese")], ["T_sch → ", A("Tisch")], ["Sp_gel → ", A("Spiegel")], ["F_sch → ", A("Fisch")]]),
    E("ck oder k? Schreibe das Wort richtig.", [["Zu_er → ", A("Zucker")], ["de_en → ", A("decken")], ["Wol_e → ", A("Wolke")], ["Ba_en → ", A("backen")], ["star_ → ", A("stark")], ["Brü_e → ", A("Brücke")]]),
    E("tz oder z? Schreibe das Wort richtig.", [["Ka_e → ", A("Katze")], ["M_e → ", A("Mütze")], ["Ker_e → ", A("Kerze")], ["Si_ → ", A("Sitz")], ["Bre_el → ", A("Brezel")], ["Pla_ → ", A("Platz")]]),
    E("Verlängere das Wort: d oder t?", [["Hun_ (die Hunde) → ", A("Hund")], ["Bro_ (die Brote) → ", A("Brot")], ["Wal_ (die Wälder) → ", A("Wald")], ["Bil_ (die Bilder) → ", A("Bild")], ["Kin_ (die Kinder) → ", A("Kind")]]),
    E("Verlängere das Wort: g oder k?", [["Ber_ (die Berge) → ", A("Berg")], ["Wer_ (die Werke) → ", A("Werk")], ["Ta_ (die Tage) → ", A("Tag")], ["star_ (stärker) → ", A("stark")], ["Zu_ (die Züge) → ", A("Zug")]]),
    E("Verlängere das Wort: b oder p?", [["Kor_ (die Körbe) → ", A("Korb")], ["gel_ (gelber) → ", A("gelb")], ["lie_ (lieber) → ", A("lieb")], ["Die_ (die Diebe) → ", A("Dieb")]]),
    E("Dehnungs-h: Setze das h ein.", [["Za_n → ", A("Zahn")], ["Fa_ne → ", A("Fahne")], ["U_r → ", A("Uhr")], ["O_r → ", A("Ohr")], ["So_n → ", A("Sohn")]]),
    E("ß oder ss? Schreibe das Wort richtig.", [["Stra_e → ", A("Straße")], ["Wa_er → ", A("Wasser")], ["Fu_ → ", A("Fuß")], ["mü_en → ", A("müssen")], ["gro_ → ", A("groß")], ["Kü_e (Kuss) → ", A("Küsse")]]),
    E("ä oder e? Leite das Wort ab.", [["B_ume (Baum) → ", A("Bäume")], ["H_nde (Hand) → ", A("Hände")], ["l_uft (laufen) → ", A("läuft")], ["G_rten (Garten) → ", A("Gärten")], ["W_lder (Wald) → ", A("Wälder")]]),
    E("äu oder eu? Leite das Wort ab.", [["H_ser (Haus) → ", A("Häuser")], ["M_se (Maus) → ", A("Mäuse")], ["tr_men (Traum) → ", A("träumen")], ["L_chte (leuchten) → ", A("Leuchte")], ["Fr_nde (Freund) → ", A("Freunde")]])
  ];
  FIX["ws-33"] = [
    E("Bestimme das Subjekt (Satzgegenstand). Frage: Wer oder was?", [["Der Hund bellt laut. → ", A("Der Hund", ["Hund"])], ["Mia liest ein Buch. → ", A("Mia")], ["Die Kinder spielen im Garten. → ", A("Die Kinder", ["Kinder"])], ["Das Auto fährt schnell. → ", A("Das Auto", ["Auto"])]]),
    E("Bestimme das Prädikat (Satzaussage). Frage: Was tut jemand?", [["Der Hund bellt laut. → ", A("bellt")], ["Mia liest ein Buch. → ", A("liest")], ["Die Kinder spielen im Garten. → ", A("spielen")], ["Das Auto fährt schnell. → ", A("fährt")]]),
    E("Satzart bestimmen: Aussagesatz, Fragesatz oder Aufforderungssatz?", [["Wir gehen in den Park. → ", A("Aussagesatz")], ["Gehst du mit? → ", A("Fragesatz")], ["Räum bitte dein Zimmer auf! → ", A("Aufforderungssatz", ["Ausrufesatz"])], ["Die Sonne scheint. → ", A("Aussagesatz")], ["Wo ist mein Heft? → ", A("Fragesatz")]]),
    E("Setze das richtige Satzzeichen.", [["Heute ist es kalt ", A(".")], ["Kommst du morgen ", A("?")], ["Sei vorsichtig ", A("!")], ["Wann beginnt der Film ", A("?")], ["Ich mag Eis ", A(".")]]),
    E("Umstellprobe: Stelle den Satz um. Beginne mit dem unterstrichenen Teil.", [["Der Hund bellt laut. → Laut ", A("bellt der Hund", ["bellt der Hund."]), "."], ["Mia liest ein Buch. → Ein Buch ", A("liest Mia", ["liest Mia."]), "."], ["Die Kinder spielen im Garten. → Im Garten ", A("spielen die Kinder", ["spielen die Kinder."]), "."]]),
    E("Satzglieder erkennen: Wie viele Satzglieder hat der Satz? Nutze die Umstellprobe.", [["Der Hund / bellt / laut. → ", A(3)], ["Mia / liest / ein Buch. → ", A(3)], ["Die Kinder / spielen / im Garten / am Nachmittag. → ", A(4)], ["Tom / schläft. → ", A(2)]]),
    E("Frageprobe: Welche Frage passt zum Satzglied?", [["Wer oder was? → ", A("Subjekt", ["Satzgegenstand"])], ["Was tut jemand? → ", A("Prädikat", ["Satzaussage"])], ["Wo? → ", A("Ortsangabe", ["Ortsbestimmung", "Angabe des Ortes"])], ["Wann? → ", A("Zeitangabe", ["Zeitbestimmung", "Angabe der Zeit"])]]),
    E("Ergänze das fehlende Satzglied.", [["Der Hund ", A("bellt", ["schläft", "läuft"]), " laut."], ["", A("Mia", ["Tom", "Das Kind"]), " liest ein Buch."], ["Die Kinder spielen ", A("im Garten", ["draußen"]), "."]]),
    E("Bilde aus den Wörtern einen Satz. Schreibe ihn auf.", [["bellt / Hund / der → ", A("Der Hund bellt.", ["der Hund bellt."])], ["Buch / liest / Mia / ein → ", A("Mia liest ein Buch.", ["mia liest ein buch."])], ["spielen / Kinder / die / draußen → ", A("Die Kinder spielen draußen.", ["Draußen spielen die Kinder."])]]),
    E("Wort- oder Satzgrenze? Schreibe die Anzahl der Wörter.", [["Der Hund bellt laut. → ", A(4), " Wörter"], ["Mia liest ein Buch. → ", A(4), " Wörter"], ["Die Kinder spielen im Garten. → ", A(5), " Wörter"]])
  ];
  FIX["ws-34"] = [
    E("Einen Text planen: Bringe die Schritte in die richtige Reihenfolge (1–4).", [["Den Text schreiben. → ", A(3)], ["Ideen sammeln. → ", A(1)], ["Den Text überarbeiten. → ", A(4)], ["Die Ideen ordnen. → ", A(2)]]),
    E("Textsorte erkennen: Erzählung, Beschreibung, Einladung oder Brief?", [["Gestern war ich im Zoo. Zuerst sah ich die Elefanten ... → ", A("Erzählung")], ["Mein Hund ist klein. Er hat braunes Fell und lange Ohren. → ", A("Beschreibung")], ["Liebe Mia, ich lade dich zu meinem Geburtstag ein. → ", A("Einladung")], ["Lieber Opa, wie geht es dir? → ", A("Brief")]]),
    E("Eine Erzählung: Was gehört dazu?", [["Am Anfang einer Erzählung steht oft die ", A("Einleitung", ["Überschrift"])], ["In der Mitte steht der ", A("Hauptteil")], ["Am Ende steht der ", A("Schluss")], ["Eine Erzählung hat eine ", A("Überschrift", ["Einleitung"]), "."]]),
    E("Zeitwörter für eine Erzählung. Setze ein passendes Wort ein.", [["", A("Zuerst", ["zuerst", "Am Anfang"]), " stand ich auf."], ["", A("Dann", ["dann", "Danach"]), " frühstückte ich."], ["", A("Danach", ["danach", "Dann"]), " ging ich zur Schule."], ["", A("Schließlich", ["schließlich", "Am Ende", "Zuletzt"]), " kam ich zu Hause an."]]),
    E("Eine Einladung schreiben. Was darf nicht fehlen?", [["Wer eingeladen wird: die ", A("Anrede")], ["Wann die Feier ist: ", A("Datum", ["Uhrzeit", "Tag", "Datum und Uhrzeit"]), " und Uhrzeit"], ["Wo die Feier ist: der ", A("Ort")], ["Wer einlädt: der ", A("Absender", ["Name", "Einladende"])]]),
    E("Eine Beschreibung: Welche Fragen beantwortet sie?", [["Wie sieht das Tier aus? → ", A("Aussehen")], ["Wie groß ist es? → ", A("Größe")], ["Welche Farbe hat es? → ", A("Farbe")], ["Was frisst es? → ", A("Nahrung", ["Futter"])]]),
    E("Einen Text überarbeiten: Finde den Fehler und schreibe das Wort richtig.", [["Ich gehe in die schule. → ", CS("Schule")], ["der Hund bellt. → ", CS("Der")], ["Wir spielen im garten. → ", CS("Garten")], ["Mia hat ein neues fahrrad. → ", CS("Fahrrad")]]),
    E("Satzanfänge abwechslungsreich gestalten. Beginne mit dem Wort in Klammern.", [["Ich gehe in den Park. (Morgen) → ", A("Morgen gehe ich in den Park.", ["morgen gehe ich in den park."])], ["Wir spielen Fußball. (Heute) → ", A("Heute spielen wir Fußball.", ["heute spielen wir fußball."])], ["Die Kinder lachen. (Plötzlich) → ", A("Plötzlich lachen die Kinder.", ["plötzlich lachen die kinder."])]]),
    E("Wörtliche Rede in Erzählungen.", [["Mia sagt: „Ich komme mit.“ Das Satzzeichen am Ende der wörtlichen Rede ist hier ein ", A("Punkt", ["."])], ["Tom fragt: „Kommst du mit?“ Das Satzzeichen ist hier ein ", A("Fragezeichen", ["?"])], ["Die wörtliche Rede steht zwischen ", A("Anführungszeichen", ["Anführungszeichen."]), "."]]),
    E("Schreibe selbst.", [["Schreibe eine kurze Einladung zu deinem Geburtstag: ", OPEN], ["Schreibe drei Sätze über einen schönen Tag: ", OPEN], ["Beschreibe dein Lieblingstier in zwei Sätzen: ", OPEN]])
  ];
  FIX["ws-35"] = [
    E("Lies den Sachtext: Der Igel ist ein nachtaktives Tier. Tagsüber schläft er in einem Nest aus Blättern. Nachts sucht er nach Nahrung. Er frisst Insekten, Würmer und Schnecken. Im Winter hält der Igel Winterschlaf.", [["Wann ist der Igel aktiv? → ", A("nachts", ["in der Nacht", "Nacht"])], ["Wo schläft der Igel tagsüber? → ", A("Nest", ["in einem Nest", "in einem Nest aus Blättern", "Nest aus Blättern"])], ["Was frisst der Igel? Nenne zwei Dinge: ", A("Insekten", ["Würmer", "Schnecken"]), ", ", A("Würmer", ["Insekten", "Schnecken"])], ["Was macht der Igel im Winter? → ", A("Winterschlaf", ["er hält Winterschlaf", "hält Winterschlaf"])]]),
    E("Lies den Sachtext: Die Honigbiene lebt in einem Bienenstock. Ein Volk besteht aus einer Königin, vielen Arbeiterinnen und Drohnen. Die Bienen sammeln Nektar und stellen daraus Honig her. Dabei bestäuben sie Blüten.", [["Wo lebt die Honigbiene? → ", A("Bienenstock", ["im Bienenstock", "in einem Bienenstock"])], ["Wer gehört zu einem Bienenvolk? Nenne zwei: ", A("Königin", ["Arbeiterinnen", "Drohnen"]), ", ", A("Arbeiterinnen", ["Königin", "Drohnen"])], ["Was stellen die Bienen aus Nektar her? → ", A("Honig")], ["Was bestäuben die Bienen? → ", A("Blüten")]]),
    E("Richtig oder falsch? (Text über den Igel)", [["Der Igel ist tagaktiv. → ", A("falsch")], ["Der Igel frisst Schnecken. → ", A("richtig")], ["Der Igel hält Winterschlaf. → ", A("richtig")], ["Der Igel schläft in einer Höhle aus Steinen. → ", A("falsch")]]),
    E("Schlüsselwörter finden.", [["Welches Wort im Igel-Text sagt, wann der Igel aktiv ist? → ", A("nachtaktiv", ["nachts"])], ["Welches Wort im Bienen-Text nennt das Zuhause der Bienen? → ", A("Bienenstock")]]),
    E("Überschrift und Abschnitte.", [["Welche Überschrift passt zum Text über den Igel? → ", A("Der Igel", ["Der Igel – ein nachtaktives Tier", "Ein nachtaktives Tier"])], ["Ein längerer Sachtext ist in ", A("Abschnitte", ["Absätzen", "Abschnitte."]), " gegliedert."]]),
    E("Informationen aus einer Tabelle: Tiere und ihre Nahrung. Igel: Insekten. Reh: Gräser. Fuchs: Mäuse.", [["Was frisst das Reh? → ", A("Gräser", ["Gras"])], ["Welches Tier frisst Mäuse? → ", A("Fuchs")], ["Welches Tier frisst Insekten? → ", A("Igel")]]),
    E("Fragen zum Text beantworten: Der Wasserkreislauf. Die Sonne erwärmt das Wasser. Es verdunstet und steigt auf. In der Höhe bilden sich Wolken. Aus den Wolken fällt Regen.", [["Was erwärmt das Wasser? → ", A("Sonne", ["die Sonne"])], ["Was bilden sich in der Höhe? → ", A("Wolken")], ["Was fällt aus den Wolken? → ", A("Regen")]]),
    E("W-Fragen stellen. Welche Frage passt zur Antwort?", [["Antwort: Der Igel frisst Insekten. Frage: ", A("Was frisst der Igel?", ["was frisst der igel?"])], ["Antwort: Der Igel schläft in einem Nest. Frage: ", A("Wo schläft der Igel?", ["wo schläft der igel?"])], ["Antwort: Der Igel ist nachts aktiv. Frage: ", A("Wann ist der Igel aktiv?", ["wann ist der igel aktiv?"])]]),
    E("Sachtext oder Erzählung?", [["Ein Text, der Wissen über Tiere vermittelt → ", A("Sachtext")], ["Eine erfundene Geschichte mit Figuren → ", A("Erzählung", ["Geschichte"])], ["Ein Text in einem Lexikon → ", A("Sachtext")]]),
    E("Schreibe selbst.", [["Schreibe in zwei Sätzen, was du über den Igel gelernt hast: ", OPEN], ["Schreibe eine Frage, die du noch zu Bienen hast: ", OPEN]])
  ];

  /* ======================= DEUTSCH KLASSE 4 ======================= */
  FIX["ws-36"] = [
    E("Steigere das Adjektiv: Grundstufe, Komparativ, Superlativ.", [["schnell → ", A("schneller"), " → am ", A("schnellsten")], ["klein → ", A("kleiner"), " → am ", A("kleinsten")], ["laut → ", A("lauter"), " → am ", A("lautesten")], ["schön → ", A("schöner"), " → am ", A("schönsten")]]),
    E("Steigerung mit Umlaut.", [["groß → ", A("größer"), " → am ", A("größten")], ["alt → ", A("älter"), " → am ", A("ältesten")], ["jung → ", A("jünger"), " → am ", A("jüngsten")], ["warm → ", A("wärmer"), " → am ", A("wärmsten")]]),
    E("Besondere Steigerung.", [["gut → ", A("besser"), " → am ", A("besten")], ["viel → ", A("mehr"), " → am ", A("meisten")], ["gern → ", A("lieber"), " → am ", A("liebsten")], ["hoch → ", A("höher"), " → am ", A("höchsten")]]),
    E("Welche Steigerungsstufe ist das?", [["schnell → ", A("Grundstufe", ["Positiv"])], ["schneller → ", A("Komparativ", ["Höherstufe", "Mehrstufe"])], ["am schnellsten → ", A("Superlativ", ["Höchststufe", "Meiststufe"])], ["am besten → ", A("Superlativ", ["Höchststufe", "Meiststufe"])]]),
    E("Vergleiche mit wie oder als.", [["Mia ist so groß ", A("wie"), " Tom."], ["Mia ist größer ", A("als"), " Tom."], ["Der Hund läuft schneller ", A("als"), " die Katze."], ["Das Eis ist so kalt ", A("wie"), " Schnee."]]),
    E("Setze die richtige Steigerungsform ein.", [["Ein Elefant ist ", A("größer"), " als eine Maus. (groß)"], ["Der Gepard ist das ", A("schnellste", ["am schnellsten"]), " Tier an Land. (schnell)"], ["Im Winter ist es ", A("kälter"), " als im Sommer. (kalt)"]]),
    E("Wortfeld gehen: Welches Verb passt?", [["langsam und gemütlich gehen → ", A("schlendern", ["spazieren", "bummeln"])], ["schnell gehen → ", A("eilen", ["rennen", "laufen", "hasten"])], ["leise gehen → ", A("schleichen")], ["mit großen Schritten gehen → ", A("stapfen", ["marschieren"])]]),
    E("Wortfeld sagen: Welches Verb passt?", [["sehr laut sagen → ", A("schreien", ["rufen", "brüllen"])], ["sehr leise sagen → ", A("flüstern")], ["eine Frage stellen → ", A("fragen")], ["etwas antworten → ", A("antworten", ["erwidern"])]]),
    E("Gegenteile (Antonyme).", [["groß ↔ ", A("klein")], ["schnell ↔ ", A("langsam")], ["laut ↔ ", A("leise")], ["hell ↔ ", A("dunkel")], ["warm ↔ ", A("kalt")], ["alt ↔ ", A("jung", ["neu"])]]),
    E("Adjektive erkennen.", [["Welches Wort ist ein Adjektiv? Hund, schnell, laufen → ", A("schnell")], ["Welches Wort ist ein Adjektiv? Blume, rot, blühen → ", A("rot")], ["Adjektive beschreiben, ", A("wie", ["wie etwas ist"]), " etwas ist."]])
  ];
  FIX["ws-37"] = [
    E("Die vier Fälle: Wie heißt der Fall?", [["1. Fall: Wer oder was? → ", A("Nominativ")], ["2. Fall: Wessen? → ", A("Genitiv")], ["3. Fall: Wem? → ", A("Dativ")], ["4. Fall: Wen oder was? → ", A("Akkusativ")]]),
    E("Bestimme den Fall des unterstrichenen Nomens.", [["„Der Hund“ bellt. → ", A("Nominativ", ["1. Fall"])], ["Ich sehe „den Hund“. → ", A("Akkusativ", ["4. Fall"])], ["Ich helfe „dem Hund“. → ", A("Dativ", ["3. Fall"])], ["Das ist das Spielzeug „des Hundes“. → ", A("Genitiv", ["2. Fall"])]]),
    E("Setze den Artikel im Nominativ ein.", [["", A("der"), " Mann kommt."], ["", A("die"), " Frau lacht."], ["", A("das"), " Kind spielt."], ["", A("die"), " Kinder singen."]]),
    E("Setze den Artikel im Akkusativ ein.", [["Ich sehe ", A("den"), " Mann."], ["Ich sehe ", A("die"), " Frau."], ["Ich sehe ", A("das"), " Kind."], ["Ich sehe ", A("die"), " Kinder."]]),
    E("Setze den Artikel im Dativ ein.", [["Ich helfe ", A("dem"), " Mann."], ["Ich helfe ", A("der"), " Frau."], ["Ich helfe ", A("dem"), " Kind."], ["Ich helfe ", A("den"), " Kindern."]]),
    E("Setze den Artikel im Genitiv ein.", [["Das Auto ", A("des"), " Mannes ist rot."], ["Die Tasche ", A("der"), " Frau ist blau."], ["Das Spielzeug ", A("des"), " Kindes ist neu."], ["Der Ball ", A("der"), " Kinder ist weg."]]),
    E("Frage nach dem Fall.", [["Wen oder was sehe ich? → ", A("Akkusativ", ["4. Fall"])], ["Wem helfe ich? → ", A("Dativ", ["3. Fall"])], ["Wer kommt? → ", A("Nominativ", ["1. Fall"])], ["Wessen Tasche ist das? → ", A("Genitiv", ["2. Fall"])]]),
    E("Welcher Fall ändert sich nur beim männlichen Artikel?", [["Nur der männliche Artikel ändert sich im ", A("Akkusativ", ["4. Fall"]), " (der → den)."], ["Im Dativ Plural bekommt das Nomen oft ein ", A("n", ["-n"]), " am Ende (den Kindern)."]]),
    E("Bestimme den Fall.", [["Die Katze fängt die Maus. „die Maus“ steht im ", A("Akkusativ", ["4. Fall"])], ["Der Lehrer gibt dem Schüler das Heft. „dem Schüler“ steht im ", A("Dativ", ["3. Fall"])], ["Der Lehrer gibt dem Schüler das Heft. „das Heft“ steht im ", A("Akkusativ", ["4. Fall"])], ["Die Mutter des Kindes lacht. „des Kindes“ steht im ", A("Genitiv", ["2. Fall"])]]),
    E("Setze das Nomen im richtigen Fall ein.", [["Ich füttere (der Hund) → Ich füttere ", A("den Hund"), "."], ["Ich gebe (die Katze) Milch → Ich gebe ", A("der Katze"), " Milch."], ["(Das Kind) spielt. → ", A("Das Kind"), " spielt."]])
  ];
  FIX["ws-38"] = [
    E("Fremdwörter: Schreibe das Fremdwort richtig.", [["Ein elektronisches Gerät zum Rechnen und Schreiben, aus dem Englischen → ", A("Computer")], ["Ein kleines tragbares Telefon mit Bildschirm, aus dem Englischen → ", A("Handy")], ["Ein italienisches Gericht aus Teig, Tomaten und Käse → ", A("Pizza")], ["Ein Heißgetränk aus Bohnen, mit doppeltem f → ", A("Kaffee")]]),
    E("Fremdwörter erkennen. Welches Wort ist ein Fremdwort?", [["Haus, Auto, Baum → ", A("Auto")], ["Computer, Tisch, Stuhl → ", A("Computer")], ["Pizza, Brot, Käse → ", A("Pizza")], ["Schule, Handy, Heft → ", A("Handy")]]),
    E("Wie schreibt man das Fremdwort? Wähle die richtige Schreibweise.", [["Kompjuter / Computer → ", A("Computer")], ["Schofför / Chauffeur → ", A("Chauffeur", ["Schofför", "Chauffeur"])], ["Kaffee / Kafee → ", A("Kaffee")], ["Telefon / Telefonn → ", A("Telefon")]]),
    E("Zeichensetzung: Setze das richtige Satzzeichen.", [["Wie heißt du ", A("?")], ["Komm bitte her ", A("!")], ["Ich gehe nach Hause ", A(".")], ["Vorsicht ", A("!")], ["Wo ist mein Buch ", A("?")]]),
    E("Komma bei Aufzählungen.", [["Ich kaufe Äpfel", A(","), " Birnen und Bananen."], ["Wir spielen Fußball", A(","), " Tennis", A(","), " Handball und Volleyball."], ["Im Zoo sehe ich Löwen", A(","), " Tiger und Elefanten."]]),
    E("Komma vor aber, denn, sondern.", [["Ich möchte spielen", A(","), " aber ich muss lernen."], ["Wir bleiben zu Hause", A(","), " denn es regnet."], ["Das ist kein Hund", A(","), " sondern eine Katze."]]),
    E("Komma vor dem Nebensatz.", [["Ich weiß", A(","), " dass du kommst."], ["Wenn es regnet", A(","), " bleiben wir drinnen."], ["Mia sagt", A(","), " dass sie Hunger hat."]]),
    E("Wörtliche Rede: Setze die Satzzeichen.", [["Mia sagt", A(":"), " „Ich habe Hunger", A("."), "“"], ["Tom fragt", A(":"), " „Wo ist mein Ball", A("?"), "“"], ["„Komm her", A("!"), "“, ruft die Mutter."]]),
    E("Doppelpunkt bei Aufzählungen und wörtlicher Rede.", [["Ich brauche folgende Dinge", A(":"), " Heft, Stift und Lineal."], ["Der Lehrer sagt", A(":"), " „Öffnet eure Bücher.“"]]),
    E("Rechtschreibcheck: Welches Wort ist richtig geschrieben?", [["Fahrrad / Farrad → ", A("Fahrrad")], ["vieleicht / vielleicht → ", A("vielleicht")], ["wider / wieder (noch einmal) → ", A("wieder")], ["seit / seid (ihr seid) → ", A("seid")], ["dass / das (Ich weiß, ___ du kommst.) → ", A("dass")]])
  ];
  FIX["ws-39"] = [
    E("Lies den Text: Am Samstag fuhr die Klasse 4b in den Zoo. Zuerst besuchten die Kinder die Elefanten. Danach sahen sie die Affen, die lustig durch ihr Gehege kletterten. Zur Mittagszeit machten alle ein Picknick auf der Wiese. Am Nachmittag beobachteten sie die Pinguine beim Schwimmen. Um 16 Uhr fuhren sie müde, aber glücklich nach Hause.", [["Wann fuhr die Klasse in den Zoo? → ", A("am Samstag", ["Samstag"])], ["Welche Tiere besuchten die Kinder zuerst? → ", A("Elefanten", ["die Elefanten"])], ["Wo machten die Kinder ein Picknick? → ", A("Wiese", ["auf der Wiese"])], ["Was beobachteten die Kinder am Nachmittag? → ", A("Pinguine", ["die Pinguine", "Pinguine beim Schwimmen"])], ["Wann fuhren sie nach Hause? → ", A("um 16 Uhr", ["16 Uhr"])], ["Wie fühlten sich die Kinder am Ende? → ", A("müde, aber glücklich", ["müde aber glücklich", "glücklich", "müde"])]]),
    E("Textbelege finden: Schreibe die Stelle aus dem Text, die die Antwort belegt.", [["Welche Tiere kletterten lustig durch ihr Gehege? → ", A("Affen", ["die Affen"])], ["Wo steht im Text, dass die Kinder zuerst die Elefanten besuchten? Schreibe das Wort, das die Reihenfolge zeigt: ", A("Zuerst", ["zuerst"])]]),
    E("Richtig oder falsch?", [["Die Klasse fuhr am Sonntag in den Zoo. → ", A("falsch")], ["Die Kinder machten ein Picknick. → ", A("richtig")], ["Die Pinguine kletterten durch ihr Gehege. → ", A("falsch")], ["Die Kinder fuhren um 16 Uhr nach Hause. → ", A("richtig")]]),
    E("Lies den Text: Lena möchte ein Haustier. Ihre Mutter sagt, dass ein Haustier viel Arbeit macht. Lena verspricht, sich jeden Tag um das Tier zu kümmern. Am Ende schenkt ihre Mutter ihr einen Hamster.", [["Was möchte Lena? → ", A("ein Haustier", ["Haustier"])], ["Was sagt die Mutter über ein Haustier? → ", A("Es macht viel Arbeit.", ["viel Arbeit", "macht viel Arbeit"])], ["Was verspricht Lena? → ", A("sich jeden Tag um das Tier zu kümmern", ["jeden Tag kümmern", "sich zu kümmern"])], ["Welches Tier bekommt Lena? → ", A("Hamster", ["einen Hamster"])]]),
    E("Meinung und Begründung.", [["Lena möchte ein Haustier. Welche Begründung könnte sie nennen? → ", A("Sie kümmert sich gern um Tiere.", ["weil sie Tiere mag", "sie mag Tiere"])], ["Eine Meinung beginnt oft mit: Ich ", A("finde", ["denke", "meine"]), ", dass ..."]]),
    E("Hauptgedanke finden.", [["Worum geht es im Text über die Klasse 4b hauptsächlich? → ", A("um einen Zoobesuch", ["Zoobesuch", "einen Ausflug in den Zoo"])], ["Worum geht es im Text über Lena hauptsächlich? → ", A("Lena möchte ein Haustier", ["um ein Haustier", "Lena und der Hamster"])]]),
    E("Bringe die Ereignisse in die richtige Reihenfolge (1–4).", [["Die Kinder sahen die Affen. → ", A(2)], ["Die Klasse fuhr in den Zoo. → ", A(1)], ["Die Kinder fuhren nach Hause. → ", A(4)], ["Die Kinder machten ein Picknick. → ", A(3)]]),
    E("Unbekannte Wörter erschließen.", [["Im Text steht: Die Affen kletterten durch ihr Gehege. Was ist ein Gehege? → ", A("ein eingezäunter Bereich für Tiere", ["eingezäunter Bereich", "Käfig"])], ["Was hilft dir, ein unbekanntes Wort zu verstehen? → ", A("der Zusammenhang", ["Zusammenhang", "Kontext", "den Satz lesen"])]]),
    E("Textsorte erkennen.", [["Ein Text, der eine Geschichte erzählt → ", A("Erzählung", ["Geschichte"])], ["Ein Text, der Wissen vermittelt → ", A("Sachtext")], ["Ein Text mit Reimen → ", A("Gedicht")]]),
    E("Schreibe selbst.", [["Schreibe deine Meinung: Sollten Kinder ein Haustier haben? Begründe: ", OPEN], ["Fasse den Text über den Zooausflug in zwei Sätzen zusammen: ", OPEN]])
  ];
  FIX["ws-40"] = [
    E("Wortarten bestimmen: Nomen, Verb oder Adjektiv?", [["Hund → ", A("Nomen")], ["laufen → ", A("Verb")], ["schnell → ", A("Adjektiv")], ["Schule → ", A("Nomen")], ["lesen → ", A("Verb")], ["bunt → ", A("Adjektiv")]]),
    E("Zeitformen bestimmen.", [["ich spiele → ", A("Präsens", ["Gegenwart"])], ["ich spielte → ", A("Präteritum", ["1. Vergangenheit"])], ["ich habe gespielt → ", A("Perfekt", ["2. Vergangenheit"])], ["ich werde spielen → ", A("Futur", ["Zukunft"])]]),
    E("Satzglieder bestimmen.", [["„Der Hund“ bellt laut. → ", A("Subjekt")], ["Der Hund „bellt“ laut. → ", A("Prädikat")], ["Mia liest „ein Buch“. → ", A("Akkusativobjekt", ["Akkusativergänzung"])], ["Ich helfe „meiner Mutter“. → ", A("Dativobjekt", ["Dativergänzung"])], ["Wir spielen „im Garten“. → ", A("Ortsangabe", ["adverbiale Bestimmung des Ortes"])]]),
    E("Fälle bestimmen.", [["Der Hund bellt. → ", A("Nominativ", ["1. Fall"])], ["Ich sehe den Hund. → ", A("Akkusativ", ["4. Fall"])], ["Ich helfe dem Hund. → ", A("Dativ", ["3. Fall"])], ["Das Futter des Hundes ist leer. → ", A("Genitiv", ["2. Fall"])]]),
    E("Rechtschreibung: d oder t, g oder k?", [["Hun_ → ", A("Hund")], ["Ber_ → ", A("Berg")], ["Bro_ → ", A("Brot")], ["Wer_ → ", A("Werk")], ["Wal_ → ", A("Wald")]]),
    E("Rechtschreibung: Doppelte Mitlaute.", [["Mu_er → ", A("Mutter")], ["So_e → ", A("Sonne")], ["schw_men → ", A("schwimmen")], ["Ka_e → ", A("Katze")], ["Wa_er → ", A("Wasser")]]),
    E("Rechtschreibung: s, ss oder ß?", [["Stra_e → ", A("Straße")], ["Wa_er → ", A("Wasser")], ["Fu_ → ", A("Fuß")], ["mü_en → ", A("müssen")], ["gro_ → ", A("groß")]]),
    E("Wörtliche Rede.", [["Mia sagt: „Ich komme mit.“ Die wörtliche Rede steht zwischen ", A("Anführungszeichen"), "."], ["Vor der wörtlichen Rede steht meist ein ", A("Doppelpunkt", [":"])], ["Tom fragt: „Kommst du mit?“ Am Ende steht ein ", A("Fragezeichen", ["?"])]]),
    E("Wörterbuch benutzen.", [["In welcher Form steht ein Verb im Wörterbuch? → ", A("Grundform", ["Infinitiv", "Nennform"])], ["In welcher Form steht ein Nomen im Wörterbuch? → ", A("Einzahl", ["Singular"])], ["Die Wörter im Wörterbuch sind nach dem ", A("ABC", ["Alphabet"]), " geordnet."]]),
    E("Satzverbindungen: Welche Konjunktion passt?", [["Ich bleibe zu Hause, ", A("weil", ["denn"]), " ich krank bin."], ["Ich möchte spielen, ", A("aber"), " ich muss lernen."], ["Wir gehen spazieren ", A("und"), " spielen im Park."], ["Möchtest du Tee ", A("oder"), " Saft?"]])
  ];

  /* ======================= ENGLISCH KLASSE 2 (introductiv, spielerisch) ======================= */
  FIX["ws-46"] = [
    E("Write the number word (1–10).", [["1 → ", A("one")], ["2 → ", A("two")], ["3 → ", A("three")], ["4 → ", A("four")], ["5 → ", A("five")], ["6 → ", A("six")], ["7 → ", A("seven")], ["8 → ", A("eight")], ["9 → ", A("nine")], ["10 → ", A("ten")]]),
    E("Write the number word (11–20).", [["11 → ", A("eleven")], ["12 → ", A("twelve")], ["13 → ", A("thirteen")], ["15 → ", A("fifteen")], ["18 → ", A("eighteen")], ["20 → ", A("twenty")]]),
    E("Count on. Which number is missing?", [["one, two, ", A("three"), ", four"], ["five, six, ", A("seven"), ", eight"], ["ten, eleven, ", A("twelve"), ", thirteen"], ["eighteen, nineteen, ", A("twenty")]]),
    E("Write the number.", [["seven → ", A(7)], ["twelve → ", A(12)], ["twenty → ", A(20)], ["fifteen → ", A(15)], ["three → ", A(3)]]),
    E("How old are you? Match the answer.", [["How old are you? – I'm seven. → ", A(7)], ["How old are you? – I'm nine. → ", A(9)], ["How old are you? – I'm eight. → ", A(8)]]),
    E("Complete the dialogue.", [["A: How old are you? B: I'm ", A("eight", ["seven", "nine", "six", "ten"]), "."], ["A: What's your name? B: My name ", A("is"), " Tom."], ["A: Hello! B: ", A("Hello", ["Hi"]), "!"]]),
    E("Count the stars. Write the number word.", [["★ ★ ★ → ", A("three")], ["★ ★ ★ ★ ★ → ", A("five")], ["★ ★ ★ ★ ★ ★ ★ → ", A("seven")], ["★ ★ → ", A("two")]]),
    E("Tens. Write the number word.", [["30 → ", A("thirty")], ["40 → ", A("forty")], ["50 → ", A("fifty")], ["100 → ", A("one hundred", ["a hundred", "hundred"])]]),
    E("Odd one out. Write the word that does not fit.", [["one, two, cat → ", A("cat")], ["red, five, six → ", A("red")], ["dog, ten, twenty → ", A("dog")]]),
    E("Say and write.", [["Write your age in English: I'm ", OPEN], ["Count from one to ten and write the words: ", OPEN]])
  ];
  FIX["ws-47"] = [
    E("Wortschatz: Übersetze ins Deutsche.", [["apple → ", A("Apfel")], ["milk → ", A("Milch")], ["bread → ", A("Brot")], ["cheese → ", A("Käse")], ["egg → ", A("Ei")], ["water → ", A("Wasser")]]),
    E("Wortschatz: Übersetze ins Englische.", [["Banane → ", A("banana")], ["Saft → ", A("juice")], ["Butter → ", A("butter")], ["Kuchen → ", A("cake")], ["Tee → ", A("tea")], ["Orange → ", A("orange")]]),
    E("Food or drink? Write food or drink.", [["apple → ", A("food")], ["milk → ", A("drink")], ["bread → ", A("food")], ["juice → ", A("drink")], ["water → ", A("drink")], ["cheese → ", A("food")]]),
    E("Breakfast. What do you eat for breakfast? Write the English word.", [["Brot mit Butter → ", A("bread", ["bread and butter"])], ["ein Ei → ", A("egg", ["an egg"])], ["Milch → ", A("milk")], ["ein Apfel → ", A("apple", ["an apple"])]]),
    E("Complete: I like ... / I don't like ...", [["I ", A("like"), " apples."], ["I don't ", A("like"), " milk."], ["I like ", A("bananas", ["banana", "apples", "cake"]), "."]]),
    E("Complete the dialogue.", [["A: Do you like cheese? B: Yes, I ", A("do"), "."], ["A: Do you like milk? B: No, I ", A("don't", ["do not"]), "."], ["A: Can I have some water, please? B: Here you ", A("are"), "."]]),
    E("Colours of food.", [["A banana is ", A("yellow"), "."], ["An apple can be ", A("red", ["green"]), "."], ["Milk is ", A("white"), "."], ["A carrot is ", A("orange"), "."]]),
    E("Missing letter.", [["a_ple → ", A("p", ["apple"])], ["mi_k → ", A("l", ["milk"])], ["br_ad → ", A("e", ["bread"])], ["ju_ce → ", A("i", ["juice"])]]),
    E("Odd one out.", [["apple, banana, milk → ", A("milk")], ["juice, water, bread → ", A("bread")], ["cake, cheese, tea → ", A("tea")]]),
    E("Say and write.", [["Write two things you like for breakfast: ", OPEN], ["Write one drink you like: ", OPEN]])
  ];
  FIX["ws-48"] = [
    E("Weather. Translate into German.", [["sunny → ", A("sonnig")], ["rainy → ", A("regnerisch", ["Regen"])], ["cloudy → ", A("bewölkt", ["wolkig"])], ["windy → ", A("windig")], ["snowy → ", A("verschneit", ["Schnee"])]]),
    E("What's the weather like? Complete.", [["The sun is shining. It's ", A("sunny"), "."], ["It's raining. It's ", A("rainy"), "."], ["There are clouds. It's ", A("cloudy"), "."], ["The wind is blowing. It's ", A("windy"), "."], ["It's snowing. It's ", A("snowy"), "."]]),
    E("Seasons. Translate into English.", [["Frühling → ", A("spring")], ["Sommer → ", A("summer")], ["Herbst → ", A("autumn", ["fall"])], ["Winter → ", A("winter")]]),
    E("Which season?", [["It's hot and sunny. We go swimming. → ", A("summer")], ["It's cold and snowy. → ", A("winter")], ["Leaves fall from the trees. → ", A("autumn", ["fall"])], ["Flowers grow and birds sing. → ", A("spring")]]),
    E("Clothes. Translate into German.", [["T-shirt → ", A("T-Shirt", ["T-shirt"])], ["trousers → ", A("Hose")], ["jacket → ", A("Jacke")], ["shoes → ", A("Schuhe")], ["hat → ", A("Hut", ["Mütze"])], ["scarf → ", A("Schal")]]),
    E("What do you wear?", [["In winter I wear a ", A("jacket", ["coat", "scarf", "hat"]), "."], ["In summer I wear a ", A("T-shirt", ["t-shirt", "dress", "shorts"]), "."], ["On my feet I wear ", A("shoes", ["socks", "boots"]), "."], ["When it rains I wear a ", A("raincoat", ["jacket", "coat"]), "."]]),
    E("Complete the dialogue.", [["A: What's the weather like today? B: It's ", A("sunny", ["rainy", "cloudy", "windy", "snowy"]), "."], ["A: What colour is your jacket? B: It's ", A("blue", ["red", "green", "black", "yellow"]), "."]]),
    E("Colours.", [["red → ", A("rot")], ["blue → ", A("blau")], ["green → ", A("grün")], ["yellow → ", A("gelb")], ["black → ", A("schwarz")], ["white → ", A("weiß", ["weiss"])]]),
    E("Missing letter.", [["s_nny → ", A("u", ["sunny"])], ["w_nter → ", A("i", ["winter"])], ["jac_et → ", A("k", ["jacket"])], ["sh_es → ", A("o", ["shoes"])]]),
    E("Say and write.", [["Write what the weather is like today: ", OPEN], ["Write two clothes you wear in winter: ", OPEN]])
  ];
  FIX["ws-49"] = [
    E("Toys. Translate into German.", [["ball → ", A("Ball")], ["doll → ", A("Puppe")], ["teddy → ", A("Teddy", ["Teddybär"])], ["kite → ", A("Drachen")], ["puzzle → ", A("Puzzle")], ["car → ", A("Auto")]]),
    E("Toys. Translate into English.", [["Ball → ", A("ball")], ["Puppe → ", A("doll")], ["Drachen → ", A("kite")], ["Spielzeugauto → ", A("car", ["toy car"])], ["Bauklötze → ", A("blocks", ["building blocks"])]]),
    E("Action verbs. Translate into German.", [["jump → ", A("springen", ["hüpfen"])], ["run → ", A("rennen", ["laufen"])], ["swim → ", A("schwimmen")], ["sing → ", A("singen")], ["dance → ", A("tanzen")], ["play → ", A("spielen")]]),
    E("Action verbs. Translate into English.", [["springen → ", A("jump")], ["schwimmen → ", A("swim")], ["singen → ", A("sing")], ["lesen → ", A("read")], ["malen → ", A("draw", ["paint"])]]),
    E("I can ... Complete.", [["A fish can ", A("swim"), "."], ["A bird can ", A("fly"), "."], ["I can ", A("jump", ["run", "sing", "dance", "swim"]), "."], ["A kangaroo can ", A("jump"), "."]]),
    E("Can you ...? Answer.", [["Can you swim? – Yes, I ", A("can"), "."], ["Can you fly? – No, I ", A("can't", ["cannot", "can not"]), "."], ["Can a dog sing? – No, it ", A("can't", ["cannot", "can not"]), "."]]),
    E("Classroom commands. Translate into German.", [["Stand up! → ", A("Steh auf!", ["Steht auf!", "Aufstehen", "steh auf"])], ["Sit down! → ", A("Setz dich!", ["Setzt euch!", "Hinsetzen", "setz dich"])], ["Listen! → ", A("Hör zu!", ["Hört zu!", "zuhören", "hör zu"])], ["Look! → ", A("Schau!", ["Schaut!", "Sieh!", "schau"])]]),
    E("Missing letter.", [["b_ll → ", A("a", ["ball"])], ["d_ll → ", A("o", ["doll"])], ["j_mp → ", A("u", ["jump"])], ["sw_m → ", A("i", ["swim"])]]),
    E("Odd one out.", [["ball, doll, swim → ", A("swim")], ["jump, run, kite → ", A("kite")], ["teddy, sing, dance → ", A("teddy")]]),
    E("Say and write.", [["Write two toys you like: ", OPEN], ["Write one thing you can do: I can ", OPEN]])
  ];
  FIX["ws-50"] = [
    E("Greetings. Complete.", [["A: Hello! B: ", A("Hello", ["Hi"]), "!"], ["A: Good morning! B: Good ", A("morning"), "!"], ["A: Goodbye! B: ", A("Goodbye", ["Bye", "Bye-bye"]), "!"]]),
    E("How are you? Complete the dialogue.", [["A: How are you? B: I'm ", A("fine", ["good", "great"]), ", thank you."], ["A: How are you? B: I'm fine, ", A("thank", ["thanks"]), " you."], ["A: And you? B: I'm ", A("fine", ["good", "great", "happy"]), "."]]),
    E("What's your name? Complete.", [["A: What's your name? B: My ", A("name"), " is Lily."], ["A: What's your name? B: ", A("I'm", ["I am", "My name is"]), " Tom."], ["A: Nice to meet you. B: Nice to ", A("meet"), " you too."]]),
    E("What colour is it? Complete.", [["A: What colour is it? B: It's ", A("red", ["blue", "green", "yellow"]), "."], ["A: What colour is the sky? B: It's ", A("blue"), "."], ["A: What colour is the grass? B: It's ", A("green"), "."]]),
    E("Match the question to the answer. Write the letter.", [["How are you? → a) I'm fine. → ", A("a")], ["What's your name? → b) My name is Ben. → ", A("b")], ["What colour is it? → c) It's blue. → ", A("c")], ["How old are you? → d) I'm eight. → ", A("d")]]),
    E("Please and thank you.", [["Can I have a pencil, ", A("please"), "?"], ["Here you are. – ", A("Thank", ["Thanks"]), " you."], ["Thank you. – You're ", A("welcome"), "."]]),
    E("In the classroom.", [["A: What's this? B: It's a ", A("pencil", ["book", "ruler", "bag"]), "."], ["A: Stand up, please. B: (You stand up.) ", A("OK", ["Okay", "Yes"]), "."]]),
    E("Translate the dialogue.", [["Hello! → ", A("Hallo!", ["Hallo"])], ["How are you? → ", A("Wie geht es dir?", ["Wie geht's?", "Wie geht es dir", "Wie geht's"])], ["I'm fine. → ", A("Mir geht es gut.", ["Gut.", "Mir geht's gut.", "Mir geht es gut", "Gut"])], ["Goodbye! → ", A("Tschüss!", ["Auf Wiedersehen!", "Tschüss", "Auf Wiedersehen"])]]),
    E("Put the dialogue in order (1–3).", [["I'm fine, thank you. → ", A(3)], ["Hello! → ", A(1)], ["How are you? → ", A(2)]]),
    E("Roleplay. Write your own answers.", [["What's your name? – ", OPEN], ["How are you? – ", OPEN], ["How old are you? – ", OPEN]])
  ];

  /* ======================= ENGLISCH KLASSE 3 ======================= */
  FIX["ws-51"] = [
    E("Animals. Translate into German.", [["dog → ", A("Hund")], ["cat → ", A("Katze")], ["horse → ", A("Pferd")], ["cow → ", A("Kuh")], ["sheep → ", A("Schaf")], ["pig → ", A("Schwein")]]),
    E("Wild animals. Translate into English.", [["Löwe → ", A("lion")], ["Elefant → ", A("elephant")], ["Affe → ", A("monkey")], ["Tiger → ", A("tiger")], ["Bär → ", A("bear")], ["Schlange → ", A("snake")]]),
    E("Habitats. Where does the animal live?", [["A fish lives in the ", A("water", ["sea", "river", "pond"]), "."], ["A monkey lives in the ", A("jungle", ["forest", "tree", "trees"]), "."], ["A cow lives on a ", A("farm"), "."], ["A camel lives in the ", A("desert"), "."], ["A polar bear lives in the ", A("Arctic", ["arctic", "snow", "ice"]), "."]]),
    E("Pets or wild animals? Write pet or wild.", [["dog → ", A("pet")], ["lion → ", A("wild")], ["cat → ", A("pet")], ["tiger → ", A("wild")], ["hamster → ", A("pet")], ["elephant → ", A("wild")]]),
    E("What can the animal do?", [["A bird can ", A("fly"), "."], ["A fish can ", A("swim"), "."], ["A kangaroo can ", A("jump"), "."], ["A cheetah can ", A("run"), "."]]),
    E("There is / There are.", [["", A("There is", ["There's"]), " a dog in the garden."], ["", A("There are"), " three cats on the farm."], ["", A("There is", ["There's"]), " an elephant at the zoo."], ["", A("There are"), " five monkeys in the tree."]]),
    E("I have got ...", [["I ", A("have"), " got a dog."], ["She ", A("has"), " got a cat."], ["Have you ", A("got"), " a pet?"], ["I have got two ", A("hamsters", ["cats", "dogs", "rabbits", "fish"]), "."]]),
    E("Read and answer: Tom has got a dog. The dog is brown. It likes to run in the park. Tom's sister has got a cat. The cat is black and likes to sleep.", [["What has Tom got? → ", A("a dog", ["dog"])], ["What colour is the dog? → ", A("brown")], ["Where does the dog like to run? → ", A("in the park", ["park"])], ["What colour is the cat? → ", A("black")], ["What does the cat like to do? → ", A("sleep", ["to sleep"])]]),
    E("Plurals.", [["one dog, two ", A("dogs")], ["one cat, three ", A("cats")], ["one fish, four ", A("fish")], ["one mouse, two ", A("mice")], ["one sheep, five ", A("sheep")]]),
    E("Write about animals.", [["Write two animals that live on a farm: ", OPEN], ["Write about your favourite animal: ", OPEN]])
  ];
  FIX["ws-52"] = [
    E("Days of the week. Write the English word.", [["Montag → ", A("Monday")], ["Dienstag → ", A("Tuesday")], ["Mittwoch → ", A("Wednesday")], ["Donnerstag → ", A("Thursday")], ["Freitag → ", A("Friday")], ["Samstag → ", A("Saturday")], ["Sonntag → ", A("Sunday")]]),
    E("Which day comes next?", [["Monday, Tuesday, ", A("Wednesday")], ["Thursday, Friday, ", A("Saturday")], ["Saturday, Sunday, ", A("Monday")], ["Wednesday, Thursday, ", A("Friday")]]),
    E("Months. Write the English word.", [["Januar → ", A("January")], ["März → ", A("March")], ["Mai → ", A("May")], ["Juli → ", A("July")], ["Oktober → ", A("October")], ["Dezember → ", A("December")]]),
    E("Months. Translate into German.", [["February → ", A("Februar")], ["April → ", A("April")], ["June → ", A("Juni")], ["August → ", A("August")], ["September → ", A("September")], ["November → ", A("November")]]),
    E("Which month comes next?", [["January, February, ", A("March")], ["June, July, ", A("August")], ["November, December, ", A("January")], ["April, May, ", A("June")]]),
    E("Days and months start with a capital letter. Write the word correctly.", [["monday → ", CS("Monday")], ["friday → ", CS("Friday")], ["january → ", CS("January")], ["august → ", CS("August")]]),
    E("Complete the sentences.", [["There are ", A("seven", ["7"]), " days in a week."], ["There are ", A("twelve", ["12"]), " months in a year."], ["The first day of the school week is ", A("Monday"), "."], ["Christmas is in ", A("December"), "."]]),
    E("Seasons and months.", [["December, January and February are in ", A("winter"), "."], ["June, July and August are in ", A("summer"), "."], ["March, April and May are in ", A("spring"), "."], ["September, October and November are in ", A("autumn", ["fall"])]]),
    E("Questions and answers.", [["What day is it today? – It's ", A("Monday", ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]), "."], ["When is your birthday? – It's in ", A("May", ["January", "February", "March", "April", "June", "July", "August", "September", "October", "November", "December"]), "."]]),
    E("Write about you.", [["Write your favourite day of the week: ", OPEN], ["Write the month of your birthday: ", OPEN]])
  ];
  FIX["ws-53"] = [
    E("Hobbies. Translate into German.", [["reading → ", A("Lesen", ["lesen"])], ["swimming → ", A("Schwimmen", ["schwimmen"])], ["dancing → ", A("Tanzen", ["tanzen"])], ["singing → ", A("Singen", ["singen"])], ["drawing → ", A("Zeichnen", ["zeichnen", "Malen"])], ["cooking → ", A("Kochen", ["kochen"])]]),
    E("Sports. Translate into English.", [["Fußball → ", A("football", ["soccer"])], ["Tennis → ", A("tennis")], ["Basketball → ", A("basketball")], ["Reiten → ", A("riding", ["horse riding", "horseback riding"])], ["Radfahren → ", A("cycling", ["biking"])]]),
    E("I like / I don't like.", [["I ", A("like"), " swimming."], ["I ", A("don't", ["do not"]), " like dancing."], ["I like ", A("reading", ["swimming", "football", "drawing"]), "."]]),
    E("Do you like ...? Answer.", [["Do you like football? – Yes, I ", A("do"), "."], ["Do you like tennis? – No, I ", A("don't", ["do not"]), "."], ["Does she like dancing? – Yes, she ", A("does"), "."], ["Does he like reading? – No, he ", A("doesn't", ["does not"]), "."]]),
    E("Free time activities. Complete.", [["I play ", A("football", ["tennis", "basketball", "the piano", "games"]), " with my friends."], ["I ride my ", A("bike"), " in the park."], ["I listen to ", A("music"), "."], ["I watch ", A("TV", ["television", "films", "movies"]), "."]]),
    E("Can / can't.", [["I ", A("can"), " swim."], ["I ", A("can't", ["cannot"]), " fly."], ["", A("Can"), " you play tennis?"]]),
    E("Read and answer: At the weekend, Lily plays football on Saturday. On Sunday she reads books and rides her bike. She doesn't like watching TV.", [["What does Lily do on Saturday? → ", A("plays football", ["play football", "football", "she plays football"])], ["What does she do on Sunday? → ", A("reads books and rides her bike", ["reads books", "rides her bike", "reading and cycling"])], ["Does Lily like watching TV? → ", A("no", ["No", "No, she doesn't"])]]),
    E("The weekend.", [["Saturday and Sunday are the ", A("weekend"), "."], ["On Saturday I ", A("play", ["go", "visit", "read"]), " with my friends."]]),
    E("Missing letter.", [["sw_mming → ", A("i", ["swimming"])], ["footb_ll → ", A("a", ["football"])], ["d_ncing → ", A("a", ["dancing"])], ["r_ading → ", A("e", ["reading"])]]),
    E("Write about you.", [["Write two hobbies you like: ", OPEN], ["Write what you do at the weekend: ", OPEN]])
  ];
  FIX["ws-54"] = [
    E("Do or does?", [["", A("Do"), " you like apples?"], ["", A("Does"), " she like milk?"], ["", A("Do"), " they play football?"], ["", A("Does"), " he read books?"], ["", A("Do"), " we go to school?"]]),
    E("Short answers.", [["Do you like cats? – Yes, I ", A("do"), "."], ["Do you like snakes? – No, I ", A("don't", ["do not"]), "."], ["Does Tom play football? – Yes, he ", A("does"), "."], ["Does Mia like fish? – No, she ", A("doesn't", ["does not"]), "."]]),
    E("Make a question with Do or Does.", [["You like pizza. → ", A("Do you like pizza?", ["do you like pizza?"])], ["She likes dogs. → ", A("Does she like dogs?", ["does she like dogs?"])], ["They play tennis. → ", A("Do they play tennis?", ["do they play tennis?"])], ["He swims. → ", A("Does he swim?", ["does he swim?"])]]),
    E("Can ...? Questions.", [["", A("Can"), " you swim?"], ["Can you dance? – Yes, I ", A("can"), "."], ["Can a dog fly? – No, it ", A("can't", ["cannot"]), "."], ["", A("Can"), " she ride a bike?"]]),
    E("Wh- questions. Which question word?", [["", A("What"), " is your name?"], ["", A("Where"), " do you live?"], ["", A("How"), " old are you?"], ["", A("Who"), " is your teacher?"], ["", A("When"), " is your birthday?"]]),
    E("Answer the question.", [["What is your favourite colour? – My favourite colour is ", A("blue", ["red", "green", "yellow", "black", "pink", "orange", "purple"]), "."], ["Where do you live? – I live in ", A("Germany", ["Augsburg", "Munich", "Bavaria", "a town", "a village", "a city"]), "."], ["Who is your teacher? – My teacher is ", OPEN]]),
    E("He, she, it: add -s.", [["I like apples. → She ", A("likes"), " apples."], ["I play football. → He ", A("plays"), " football."], ["I go to school. → It ", A("goes"), " to school."], ["I watch TV. → She ", A("watches"), " TV."]]),
    E("Put the words in order.", [["you / Do / like / cats → ", A("Do you like cats?", ["do you like cats?"])], ["can / swim / you → ", A("Can you swim?", ["can you swim?"])], ["name / your / What / is → ", A("What is your name?", ["what is your name?", "What's your name?"])]]),
    E("Match question and answer.", [["Can you swim? → Yes, I can. Write yes or no: ", A("yes")], ["Do you like milk? → No, I don't. Write yes or no: ", A("no")], ["Does he play tennis? → Yes, he does. Write yes or no: ", A("yes")]]),
    E("Write your own questions.", [["Write a question with Do you ...?: ", OPEN], ["Write a question with Can you ...?: ", OPEN]])
  ];
  FIX["ws-55"] = [
    E("Read: This is Ben. Ben is nine years old. He has got a sister. Her name is Anna. Ben likes football and pizza. He doesn't like milk.", [["How old is Ben? → ", A("nine", ["9", "nine years old"])], ["What is his sister's name? → ", A("Anna")], ["What does Ben like? → ", A("football and pizza", ["football", "pizza"])], ["Does Ben like milk? → ", A("no", ["No", "No, he doesn't"])]]),
    E("Read: Look at the picture. There is a house with a red door. In the garden there are two trees and a dog. The dog is brown. A girl is playing with a ball.", [["What colour is the door? → ", A("red")], ["How many trees are in the garden? → ", A("two", ["2"])], ["What colour is the dog? → ", A("brown")], ["What is the girl playing with? → ", A("a ball", ["ball"])]]),
    E("Read: It's Monday morning. Mia gets up at seven o'clock. She eats bread and drinks milk. Then she goes to school by bike.", [["What day is it? → ", A("Monday")], ["When does Mia get up? → ", A("at seven o'clock", ["seven o'clock", "7 o'clock", "seven", "7"])], ["What does she eat? → ", A("bread")], ["How does she go to school? → ", A("by bike", ["bike"])]]),
    E("True or false? (Text about Ben)", [["Ben is ten years old. → ", A("false")], ["Ben has got a sister. → ", A("true")], ["Ben likes milk. → ", A("false")], ["Ben likes football. → ", A("true")]]),
    E("Match the sentence to the picture. Write the number.", [["A dog is sleeping. → picture 1 → ", A(1)], ["Two children are playing football. → picture 2 → ", A(2)], ["A cat is sitting on a tree. → picture 3 → ", A(3)]]),
    E("Find the word in the texts.", [["Ben's sister is called ", A("Anna"), "."], ["The door of the house is ", A("red"), "."], ["Mia goes to school by ", A("bike"), "."]]),
    E("Answer with a full sentence.", [["How old is Ben? → ", A("Ben is nine years old.", ["He is nine years old.", "Ben is nine.", "He is nine."])], ["What colour is the dog in the garden? → ", A("The dog is brown.", ["It is brown.", "It's brown."])]]),
    E("Put the sentences in order (1–3). (Text about Mia)", [["She goes to school by bike. → ", A(3)], ["Mia gets up at seven o'clock. → ", A(1)], ["She eats bread and drinks milk. → ", A(2)]]),
    E("Wortschatz: Übersetze ins Deutsche.", [["He has got a sister. → ", A("Er hat eine Schwester.", ["Er hat eine Schwester"])], ["The dog is brown. → ", A("Der Hund ist braun.", ["Der Hund ist braun"])], ["She goes to school by bike. → ", A("Sie fährt mit dem Fahrrad zur Schule.", ["Sie fährt mit dem Fahrrad zur Schule", "Sie geht mit dem Fahrrad zur Schule.", "Sie fährt mit dem Rad zur Schule."])]]),
    E("Write about the texts.", [["Write two sentences about Ben: ", OPEN], ["Draw the picture of the house and write one sentence about it: ", OPEN]])
  ];

  /* ======================= ENGLISCH KLASSE 4 ======================= */
  FIX["ws-56"] = [
    E("Family. Translate into German.", [["mother → ", A("Mutter", ["Mama"])], ["father → ", A("Vater", ["Papa"])], ["sister → ", A("Schwester")], ["brother → ", A("Bruder")], ["grandmother → ", A("Großmutter", ["Oma"])], ["grandfather → ", A("Großvater", ["Opa"])]]),
    E("Rooms. Translate into English.", [["Küche → ", A("kitchen")], ["Badezimmer → ", A("bathroom")], ["Schlafzimmer → ", A("bedroom")], ["Wohnzimmer → ", A("living room")], ["Garten → ", A("garden")], ["Flur → ", A("hall", ["hallway", "corridor"])]]),
    E("Furniture. Where is it? Write the room.", [["A bed is in the ", A("bedroom"), "."], ["A cooker is in the ", A("kitchen"), "."], ["A sofa is in the ", A("living room"), "."], ["A bath is in the ", A("bathroom"), "."]]),
    E("Prepositions: in, on, under, next to.", [["The cat is ", A("under"), " the table. (unter)"], ["The book is ", A("on"), " the table. (auf)"], ["The milk is ", A("in"), " the fridge. (in)"], ["The chair is ", A("next to"), " the bed. (neben)"]]),
    E("There is / There are.", [["", A("There is", ["There's"]), " a sofa in the living room."], ["", A("There are"), " two beds in the bedroom."], ["", A("There are"), " three chairs in the kitchen."]]),
    E("Read and answer: This is my family. My mum's name is Sarah and my dad's name is Paul. I have got one brother and one sister. We live in a house with a garden. My bedroom is next to the bathroom.", [["What is the mum's name? → ", A("Sarah")], ["How many brothers has the child got? → ", A("one", ["1"])], ["Where do they live? → ", A("in a house with a garden", ["a house with a garden", "house with a garden", "in a house"])], ["Which room is next to the bathroom? → ", A("bedroom", ["my bedroom", "the bedroom"])]]),
    E("Possessive pronouns.", [["I → ", A("my"), " family"], ["you → ", A("your"), " house"], ["he → ", A("his"), " brother"], ["she → ", A("her"), " sister"], ["we → ", A("our"), " garden"]]),
    E("Questions about family.", [["Have you got a sister? – Yes, I ", A("have"), "."], ["Have you got a brother? – No, I ", A("haven't", ["have not"]), "."], ["How many people are in your family? – There are ", A("four", ["three", "five", "six", "two"]), "."]]),
    E("Plurals.", [["one child, two ", A("children")], ["one baby, two ", A("babies")], ["one room, three ", A("rooms")], ["one family, two ", A("families")]]),
    E("Write about your family and home.", [["Write three sentences about your family: ", OPEN], ["Write two sentences about your room: ", OPEN]])
  ];
  FIX["ws-57"] = [
    E("Daily routine. Translate into German.", [["get up → ", A("aufstehen")], ["have breakfast → ", A("frühstücken")], ["go to school → ", A("zur Schule gehen", ["in die Schule gehen"])], ["have lunch → ", A("zu Mittag essen", ["Mittag essen"])], ["do homework → ", A("Hausaufgaben machen")], ["go to bed → ", A("ins Bett gehen", ["schlafen gehen"])]]),
    E("The time: o'clock, half past, quarter past, quarter to.", [["3:00 → ", A("three o'clock", ["three o clock"])], ["4:30 → ", A("half past four")], ["5:15 → ", A("quarter past five")], ["6:45 → ", A("quarter to seven")], ["8:30 → ", A("half past eight")], ["9:15 → ", A("quarter past nine")]]),
    E("Write the time in numbers.", [["seven o'clock → ", A("7:00", ["7.00", "7"])], ["half past two → ", A("2:30", ["2.30"])], ["quarter past ten → ", A("10:15", ["10.15"])], ["quarter to six → ", A("5:45", ["5.45"])]]),
    E("He, she, it: add -s.", [["I get up at seven. → She ", A("gets"), " up at seven."], ["I go to school. → He ", A("goes"), " to school."], ["I have breakfast. → She ", A("has"), " breakfast."], ["I watch TV. → He ", A("watches"), " TV."], ["I do my homework. → She ", A("does"), " her homework."]]),
    E("Read and answer: On school days, Tom gets up at half past six. He has breakfast at seven o'clock. School starts at quarter past eight. After school he does his homework and plays football. He goes to bed at quarter past eight in the evening.", [["When does Tom get up? → ", A("at half past six", ["half past six", "6:30", "6.30"])], ["When does school start? → ", A("at quarter past eight", ["quarter past eight", "8:15", "8.15"])], ["What does Tom do after school? → ", A("does his homework and plays football", ["homework and football", "plays football", "does his homework"])], ["When does Tom go to bed? → ", A("at quarter past eight", ["quarter past eight", "8:15", "8.15"])]]),
    E("Hobbies and free time.", [["I like ", A("swimming", ["reading", "dancing", "football"]), "."], ["At the weekend I play ", A("football", ["games", "tennis", "with my friends"]), "."], ["My favourite hobby is ", OPEN]]),
    E("Days of the week.", [["Monday → ", A("Montag")], ["Wednesday → ", A("Mittwoch")], ["Friday → ", A("Freitag")], ["Sunday → ", A("Sonntag")]]),
    E("Questions about routines.", [["When do you get up? – I get up at ", A("seven o'clock", ["half past six", "six o'clock", "half past seven", "quarter past six", "quarter to seven"]), "."], ["What do you do after school? – I ", A("do my homework", ["play football", "play with my friends", "read"]), "."]]),
    E("Put the routine in order (1–4).", [["I go to school. → ", A(3)], ["I get up. → ", A(1)], ["I go to bed. → ", A(4)], ["I have breakfast. → ", A(2)]]),
    E("Write about your day.", [["Write three sentences about your daily routine: ", OPEN]])
  ];
  FIX["ws-58"] = [
    E("In town. Translate into German.", [["school → ", A("Schule")], ["supermarket → ", A("Supermarkt")], ["bakery → ", A("Bäckerei")], ["hospital → ", A("Krankenhaus")], ["park → ", A("Park")], ["station → ", A("Bahnhof")]]),
    E("In town. Translate into English.", [["Rathaus → ", A("town hall")], ["Bibliothek → ", A("library")], ["Kino → ", A("cinema")], ["Kirche → ", A("church")], ["Schwimmbad → ", A("swimming pool", ["pool"])], ["Post → ", A("post office")]]),
    E("Directions.", [["Turn ", A("left"), ". (links)"], ["Turn ", A("right"), ". (rechts)"], ["Go ", A("straight on", ["straight", "straight ahead"]), ". (geradeaus)"], ["It's ", A("next to"), " the bank. (neben)"], ["It's ", A("opposite"), " the park. (gegenüber)"]]),
    E("Transport. Translate into English.", [["Bus → ", A("bus")], ["Zug → ", A("train")], ["Auto → ", A("car")], ["Fahrrad → ", A("bike", ["bicycle"])], ["Flugzeug → ", A("plane", ["aeroplane", "airplane"])], ["zu Fuß → ", A("on foot", ["walk"])]]),
    E("Asking the way. Complete the dialogue.", [["A: Excuse me, where is the station? B: Go straight on and turn ", A("left", ["right"]), "."], ["A: Is there a supermarket near here? B: Yes, it's ", A("next to", ["opposite", "near"]), " the bakery."], ["A: Thank you. B: You're ", A("welcome"), "."]]),
    E("Read and answer: The library is next to the school. The cinema is opposite the park. The bakery is between the bank and the post office.", [["Where is the library? → ", A("next to the school", ["beside the school"])], ["Where is the cinema? → ", A("opposite the park")], ["Where is the bakery? → ", A("between the bank and the post office", ["between the bank and post office"])]]),
    E("Prepositions of place.", [["The cat is ", A("under"), " the chair. (unter)"], ["The book is ", A("on"), " the desk. (auf)"], ["The dog is ", A("in"), " the garden. (in)"], ["The shop is ", A("next to"), " the school. (neben)"]]),
    E("How do you get to school?", [["I go to school ", A("by bus", ["by bike", "on foot", "by car", "by train"]), "."], ["I walk to school. I go ", A("on foot"), "."]]),
    E("Where can you ...?", [["You can buy bread at the ", A("bakery"), "."], ["You can borrow books at the ", A("library"), "."], ["You can watch a film at the ", A("cinema"), "."], ["You can catch a train at the ", A("station"), "."]]),
    E("Write about your town.", [["Write three places in your town: ", OPEN], ["Write how you get to school: ", OPEN]])
  ];
  FIX["ws-59"] = [
    E("Countries. Translate into English.", [["England → ", A("England")], ["Großbritannien → ", A("Great Britain", ["the UK", "United Kingdom", "Britain"])], ["USA → ", A("the USA", ["USA", "United States", "America"])], ["Deutschland → ", A("Germany")], ["Irland → ", A("Ireland")], ["Schottland → ", A("Scotland")]]),
    E("Capitals.", [["The capital of England is ", A("London"), "."], ["The capital of the USA is ", A("Washington", ["Washington D.C.", "Washington DC"]), "."], ["The capital of Germany is ", A("Berlin"), "."], ["The capital of Scotland is ", A("Edinburgh"), "."]]),
    E("London. Read: London is the capital of England. The River Thames flows through London. Famous places are Big Ben, the Tower Bridge and Buckingham Palace. People travel on red double-decker buses.", [["What is the capital of England? → ", A("London")], ["Which river flows through London? → ", A("Thames", ["the Thames", "River Thames", "the River Thames"])], ["Name one famous place in London: ", A("Big Ben", ["Tower Bridge", "Buckingham Palace"])], ["What colour are the double-decker buses? → ", A("red")]]),
    E("Festivals and traditions.", [["Halloween is on 31 October. Children dress up and say: ", A("Trick or treat", ["trick or treat!"]), "!"], ["On Thanksgiving, families in the USA eat ", A("turkey"), "."], ["At Christmas, children in England hang up a ", A("stocking", ["Christmas stocking"]), "."], ["Easter eggs are a tradition at ", A("Easter"), "."]]),
    E("Languages.", [["In England people speak ", A("English"), "."], ["In Germany people speak ", A("German"), "."], ["In France people speak ", A("French"), "."], ["In Spain people speak ", A("Spanish"), "."]]),
    E("Flags and symbols.", [["The flag of the UK is called the Union ", A("Jack", ["jack"])], ["The flag of the USA has ", A("stars and stripes", ["stars", "stripes"]), "."], ["The German flag is black, red and ", A("gold", ["yellow"]), "."]]),
    E("Culture quiz.", [["Which city has Big Ben? → ", A("London")], ["Which country celebrates Thanksgiving in November? → ", A("the USA", ["USA", "United States", "America"])], ["Which country is famous for kilts? → ", A("Scotland")]]),
    E("Compare.", [["In England children wear a school ", A("uniform"), "."], ["In Germany children often get a Schultüte on their first day of ", A("school"), "."]]),
    E("Questions about countries.", [["Where are you from? – I'm from ", A("Germany", ["Bavaria", "England", "Augsburg"]), "."], ["What language do you speak? – I speak ", A("German", ["English"]), "."]]),
    E("Write about culture.", [["Write two things you know about London: ", OPEN], ["Write about a festival you celebrate: ", OPEN]])
  ];
  FIX["ws-60"] = [
    E("Read the letter: Dear Tom, I'm on holiday in London with my family. Yesterday we saw Big Ben and the Tower Bridge. Today we are going to the zoo. The weather is sunny. See you soon! Your friend, Lucy", [["Who writes the letter? → ", A("Lucy")], ["Who is the letter for? → ", A("Tom")], ["Where is Lucy? → ", A("London", ["in London"])], ["What did Lucy see yesterday? → ", A("Big Ben and the Tower Bridge", ["Big Ben", "the Tower Bridge", "Tower Bridge"])], ["Where are they going today? → ", A("to the zoo", ["zoo", "the zoo"])], ["What's the weather like? → ", A("sunny", ["It's sunny", "it is sunny"])]]),
    E("Parts of a letter.", [["A letter often starts with ", A("Dear", ["dear"]), " and the name."], ["At the end you write ", A("Your friend", ["Love", "Best wishes", "Yours"]), " and your name."], ["A letter from holiday is called a ", A("postcard", ["letter"]), "."]]),
    E("True or false? (Lucy's letter)", [["Lucy is in New York. → ", A("false")], ["Lucy is with her family. → ", A("true")], ["The weather is rainy. → ", A("false")], ["Lucy saw Big Ben. → ", A("true")]]),
    E("Read the dialogue: A: Hello, can I help you? B: Yes, please. I want a postcard. A: Here you are. That's one pound. B: Thank you. Goodbye!", [["What does B want? → ", A("a postcard", ["postcard"])], ["How much is the postcard? → ", A("one pound", ["1 pound", "£1", "a pound"])], ["What does B say at the end? → ", A("Thank you. Goodbye!", ["Goodbye", "Thank you", "goodbye"])]]),
    E("Put the letter in order (1–4).", [["See you soon! → ", A(3)], ["Dear Tom, → ", A(1)], ["I'm on holiday in London. → ", A(2)], ["Your friend, Lucy → ", A(4)]]),
    E("Wh- questions about the letter.", [["Who writes the letter? → ", A("Lucy")], ["Where is Lucy? → ", A("in London", ["London"])], ["What is the weather like? → ", A("sunny")]]),
    E("Wortschatz: Übersetze ins Deutsche.", [["I'm on holiday in London. → ", A("Ich bin im Urlaub in London.", ["Ich bin im Urlaub in London", "Ich mache Urlaub in London.", "Ich bin in den Ferien in London."])], ["See you soon! → ", A("Bis bald!", ["Bis bald", "Bis bald."])], ["Your friend, Lucy → ", A("Deine Freundin Lucy", ["Deine Freundin, Lucy"])]]),
    E("Complete the postcard.", [["", A("Dear"), " Grandma,"], ["I'm on holiday in ", A("London", ["Italy", "Spain", "France", "England", "Bavaria"]), "."], ["The weather is ", A("sunny", ["rainy", "cloudy", "hot", "warm"]), "."], ["See you ", A("soon"), "!"], ["Your ", A("friend", ["granddaughter", "grandson"]), ", Mia"]]),
    E("Spelling. Write the letters.", [["How do you spell London? → ", A("L-O-N-D-O-N", ["LONDON", "London"])], ["How do you spell friend? → ", A("F-R-I-E-N-D", ["FRIEND", "friend"])], ["How do you spell holiday? → ", A("H-O-L-I-D-A-Y", ["HOLIDAY", "holiday"])]]),
    E("Write your own postcard.", [["Write a short postcard to a friend from your holiday: ", OPEN]])
  ];

  /* ============== Extra exercises for the 6-task sheets #6-#10 ============== */
  /* Mathe 2 */
  ADD["ws-86"] = [
    E("Welche Münzen und Scheine gibt es? Schreibe den Betrag in Cent.", [["Eine 2-€-Münze = ", A(200), " ct"], ["Eine 50-ct-Münze = ", A(50), " ct"], ["Ein 5-€-Schein = ", A(500), " ct"], ["Eine 20-ct-Münze = ", A(20), " ct"]]),
    E("Lege den Betrag mit möglichst wenigen Münzen. Wie viele Münzen brauchst du mindestens?", [["4 € mit 2-€-Münzen → ", A(2), " Münzen"], ["10 € mit 5-€-Scheinen → ", A(2), " Scheine"], ["3 € mit 1-€-Münzen → ", A(3), " Münzen"], ["100 ct mit 50-ct-Münzen → ", A(2), " Münzen"]]),
    E("Rechne mit Euro bis 100 €.", [["25 € + 30 € = ", A(55), " €"], ["80 € − 45 € = ", A(35), " €"], ["60 € + 40 € = ", A(100), " €"], ["100 € − 65 € = ", A(35), " €"]]),
    E("Sachaufgaben mit Rückgeld.", [["Lina kauft ein Buch für 14 € und bezahlt mit 20 €. Wie viel bekommt sie zurück? → ", A(6), " €"], ["Ben kauft 3 Hefte zu je 2 € und bezahlt mit 10 €. Wie viel bekommt er zurück? → ", A(4), " €"], ["Ein Eis kostet 1,20 €. Du bezahlst mit 2 €. Wie viel bekommst du zurück? → ", A("0,80", ["0.80", "0,8"]), " €"]])
  ];
  ADD["ws-87"] = [
    E("Miss mit dem Lineal.", [["Eine Strecke von 0 cm bis 8 cm ist ", A(8), " cm lang."], ["Eine Strecke von 2 cm bis 9 cm ist ", A(7), " cm lang."], ["Eine Strecke von 5 cm bis 12 cm ist ", A(7), " cm lang."], ["Eine Strecke von 1 cm bis 11 cm ist ", A(10), " cm lang."]]),
    E("Schätze die Länge.", [["Eine Tür ist etwa 2 ", A("m"), " hoch."], ["Ein Handy ist etwa 14 ", A("cm"), " lang."], ["Ein Fußballfeld ist etwa 100 ", A("m"), " lang."], ["Ein Lineal ist meist 30 ", A("cm"), " lang."]]),
    E("Ordne die Längen. Beginne mit der kürzesten.", [["3 m, 50 cm, 120 cm → ", A("50 cm"), ", ", A("120 cm"), ", ", A("3 m")], ["200 cm, 1 m, 150 cm → ", A("1 m"), ", ", A("150 cm"), ", ", A("200 cm")]]),
    E("Sachaufgaben mit Längen.", [["Ein Weg ist 90 m lang. Tom ist schon 35 m gegangen. Wie weit muss er noch gehen? → ", A(55), " m"], ["Ein Band ist 1 m lang. Es werden 40 cm abgeschnitten. Wie lang ist das Band noch? → ", A(60), " cm"], ["Lena ist 128 cm groß. Ihr Bruder ist 9 cm größer. Wie groß ist ihr Bruder? → ", A(137), " cm"]])
  ];
  ADD["ws-88"] = [
    E("Umkehraufgaben zum Einmaleins.", [["3 · 7 = 21, also 21 : 3 = ", A(7)], ["4 · 6 = 24, also 24 : 4 = ", A(6)], ["5 · 8 = 40, also 40 : 5 = ", A(8)], ["9 · 2 = 18, also 18 : 9 = ", A(2)]]),
    E("Teile gerecht.", [["16 : 2 = ", A(8)], ["30 : 5 = ", A(6)], ["27 : 3 = ", A(9)], ["50 : 10 = ", A(5)], ["36 : 6 = ", A(6)], ["28 : 4 = ", A(7)]]),
    E("Die 1er- und 2er-Reihe.", [["1 · 8 = ", A(8)], ["2 · 8 = ", A(16)], ["1 · 10 = ", A(10)], ["2 · 10 = ", A(20)], ["2 · 6 = ", A(12)], ["1 · 7 = ", A(7)]]),
    E("Einmaleins-Tabelle: Welche Zahl fehlt?", [["In der 4er-Reihe: 4, 8, ", A(12), ", 16, ", A(20)], ["In der 3er-Reihe: 3, 6, ", A(9), ", 12, ", A(15)], ["In der 6er-Reihe: 6, 12, ", A(18), ", 24, ", A(30)], ["In der 7er-Reihe: 7, 14, ", A(21), ", 28, ", A(35)]])
  ];
  ADD["ws-89"] = [
    E("Teile mit Rest.", [["9 : 4 = ", A(2), " Rest ", A(1)], ["14 : 3 = ", A(4), " Rest ", A(2)], ["25 : 6 = ", A(4), " Rest ", A(1)], ["29 : 5 = ", A(5), " Rest ", A(4)]]),
    E("Kann der Rest so groß sein? Schreibe ja oder nein.", [["Beim Teilen durch 3: Rest 3 → ", A("nein")], ["Beim Teilen durch 3: Rest 2 → ", A("ja")], ["Beim Teilen durch 5: Rest 5 → ", A("nein")], ["Beim Teilen durch 4: Rest 1 → ", A("ja")]]),
    E("Umkehraufgaben: Malnehmen und Teilen.", [["6 · 4 = 24, also 24 : 6 = ", A(4)], ["7 · 3 = 21, also 21 : 7 = ", A(3)], ["8 · 5 = 40, also 40 : 8 = ", A(5)], ["9 · 4 = 36, also 36 : 9 = ", A(4)]]),
    E("Sachaufgaben mit Rest.", [["23 Kinder fahren mit Booten. In jedes Boot passen 4 Kinder. Wie viele Boote braucht man? → ", A(6), " Boote"], ["19 Bonbons werden an 5 Kinder verteilt. Jedes Kind bekommt ", A(3), " Bonbons, ", A(4), " bleiben übrig."], ["30 Eier werden in Kartons zu je 6 Eiern gelegt. Wie viele Kartons braucht man? → ", A(5)]])
  ];
  ADD["ws-90"] = [
    E("Die Jahreszeiten und ihre Monate.", [["Der Dezember gehört zum ", A("Winter"), "."], ["Der Juli gehört zum ", A("Sommer"), "."], ["Der April gehört zum ", A("Frühling"), "."], ["Der Oktober gehört zum ", A("Herbst"), "."]]),
    E("Wie viele Tage hat der Monat? Februar hat 28 Tage (kein Schaltjahr).", [["Februar → ", A(28), " Tage"], ["März → ", A(31), " Tage"], ["Mai → ", A(31), " Tage"], ["August → ", A(31), " Tage"]]),
    E("Vom Kalender zur Uhr.", [["1 Stunde = ", A(60), " Minuten"], ["1 Tag = ", A(24), " Stunden"], ["2 Tage = ", A(48), " Stunden"], ["Eine halbe Stunde = ", A(30), " Minuten"]]),
    E("Sachaufgaben zum Kalender.", [["Die Ferien beginnen am Montag und dauern 2 Wochen. Wie viele Tage sind das? → ", A(14), " Tage"], ["Heute ist der 5. Mai. Welches Datum ist in einer Woche? → ", A("12. Mai", ["12.Mai", "der 12. Mai"])], ["Ein Kind hat am 3. Juni Geburtstag. Der 3. Juni ist ein Freitag. Welcher Tag ist der 4. Juni? → ", A("Samstag")]])
  ];
  /* Mathe 3 */
  ADD["ws-91"] = [
    E("Überschlage die Summe.", [["398 + 205 ≈ ", A(600)], ["512 + 289 ≈ ", A(800)], ["147 + 356 ≈ ", A(500)], ["623 + 178 ≈ ", A(800)]]),
    E("Addiere schriftlich mit Übertrag.", [["378 + 456 = ", A(834)], ["289 + 373 = ", A(662)], ["445 + 388 = ", A(833)], ["396 + 247 = ", A(643)]]),
    E("Halbschriftlich addieren.", [["456 + 300 = ", A(756)], ["456 + 320 = ", A(776)], ["456 + 327 = ", A(783)], ["238 + 145 = ", A(383)]]),
    E("Mache die Probe mit der Umkehraufgabe.", [["345 + 278 = 623, Probe: 623 − ", A(278), " = 345"], ["456 + 387 = 843, Probe: 843 − ", A(387), " = 456"], ["529 + 164 = 693, Probe: 693 − ", A(164), " = 529"]])
  ];
  ADD["ws-92"] = [
    E("Überschlage die Differenz.", [["712 − 295 ≈ ", A(400)], ["803 − 498 ≈ ", A(300)], ["621 − 215 ≈ ", A(400)], ["956 − 349 ≈ ", A(600)]]),
    E("Subtrahiere schriftlich mit Entbündeln über mehrere Stellen.", [["1.000 − 456 = ", A(544)], ["934 − 567 = ", A(367)], ["900 − 375 = ", A(525)], ["802 − 348 = ", A(454)]]),
    E("Halbschriftlich subtrahieren.", [["678 − 200 = ", A(478)], ["678 − 240 = ", A(438)], ["678 − 245 = ", A(433)], ["845 − 327 = ", A(518)]]),
    E("Ergänze die fehlende Zahl.", [["", A(400), " − 150 = 250"], ["700 − ", A(250), " = 450"], ["", A(900), " − 375 = 525"]])
  ];
  ADD["ws-93"] = [
    E("Schreibe als römische Zahl.", [["50 → ", A("L")], ["100 → ", A("C")], ["60 → ", A("LX")], ["90 → ", A("XC")], ["45 → ", A("XLV")], ["34 → ", A("XXXIV")]]),
    E("Schreibe als normale Zahl.", [["LX → ", A(60)], ["XC → ", A(90)], ["XLV → ", A(45)], ["XXXIV → ", A(34)], ["LXX → ", A(70)], ["XLIV → ", A(44)]]),
    E("Richtig oder falsch? Schreibe richtig oder falsch.", [["IIII ist die richtige Schreibweise für 4. → ", A("falsch")], ["IV ist die richtige Schreibweise für 4. → ", A("richtig")], ["VX bedeutet 5. → ", A("falsch")], ["IX bedeutet 9. → ", A("richtig")]]),
    E("Vergleiche römische Zahlen. Setze <, > oder = ein.", [["VII ", A(">"), " V"], ["IX ", A("<"), " XI"], ["XX ", A("="), " XX"], ["XIV ", A("<"), " XVI"], ["XL ", A(">"), " XXX"]])
  ];
  ADD["ws-94"] = [
    E("Uhrzeit auf die Minute genau. Schreibe z. B. 7:35.", [["Es ist 7 Uhr und 35 Minuten → ", A("7:35", ["7.35"])], ["Es ist 10 Uhr und 5 Minuten → ", A("10:05", ["10.05"])], ["Es ist 14 Uhr und 50 Minuten → ", A("14:50", ["14.50"])], ["Es ist 18 Uhr und 22 Minuten → ", A("18:22", ["18.22"])]]),
    E("Schreibe die Uhrzeit mit Worten.", [["7:35 → ", A("5 Minuten vor halb 8", ["35 Minuten nach 7", "sieben Uhr fünfunddreißig"])], ["10:05 → ", A("5 Minuten nach 10", ["zehn Uhr fünf", "10 Uhr 5"])], ["14:50 → ", A("10 Minuten vor 15", ["zehn vor drei", "14 Uhr 50", "zehn vor 15"])]]),
    E("Zeitspannen auf die Minute genau.", [["Von 8:10 Uhr bis 8:45 Uhr → ", A(35), " Minuten"], ["Von 9:25 Uhr bis 10:05 Uhr → ", A(40), " Minuten"], ["Von 13:40 Uhr bis 14:15 Uhr → ", A(35), " Minuten"], ["Von 16:05 Uhr bis 17:00 Uhr → ", A(55), " Minuten"]]),
    E("Sekunden, Minuten, Stunden.", [["1 Minute = ", A(60), " Sekunden"], ["1 Stunde = ", A(60), " Minuten"], ["2 Minuten = ", A(120), " Sekunden"], ["90 Sekunden = 1 Minute und ", A(30), " Sekunden"]])
  ];
  ADD["ws-95"] = [
    E("Würfelnetze.", [["Ein Würfelnetz besteht aus ", A(6), " Quadraten."], ["Ein Würfelnetz kann man zu einem ", A("Würfel"), " falten."], ["Liegen in einem Netz zwei Quadrate direkt übereinander in einer Reihe von vier, liegen sie am Würfel ", A("gegenüber", ["nebeneinander"]), "."]]),
    E("Baupläne und Würfelgebäude.", [["Ein Bauplan zeigt, wie viele Würfel ", A("übereinander", ["aufeinander"]), " liegen."], ["Ein Würfelgebäude hat 3 Reihen mit je 2 Würfeln in einer Schicht und 2 Schichten. Wie viele Würfel sind es? → ", A(12)], ["Ein Würfelgebäude besteht aus 4 Würfeln in einer Reihe und 2 Würfeln darauf. Wie viele Würfel sind es? → ", A(6)]]),
    E("Flächen, Kanten und Ecken.", [["Ein Würfel hat ", A(6), " Flächen, ", A(12), " Kanten und ", A(8), " Ecken."], ["Ein Quader hat ", A(6), " Flächen, ", A(12), " Kanten und ", A(8), " Ecken."], ["Eine Kugel hat ", A(0), " Flächen mit Kanten."], ["Ein Zylinder hat ", A(2), " kreisförmige Flächen."]]),
    E("Kegel und Pyramide.", [["Ein Kegel hat eine Spitze und eine ", A("kreisrunde", ["kreisförmige", "runde"]), " Grundfläche."], ["Eine Pyramide hat eine Spitze und meist eine ", A("quadratische", ["eckige"]), " Grundfläche."], ["Eine Eiswaffel hat die Form eines ", A("Kegels", ["Kegel"])], ["Die ägyptischen Pyramiden haben die Form einer ", A("Pyramide")]])
  ];
  /* Mathe 4 */
  ADD["ws-96"] = [
    E("Runde auf Tausender.", [["345.678 ≈ ", A(346000, ["346.000"])], ["128.499 ≈ ", A(128000, ["128.000"])], ["998.500 ≈ ", A(999000, ["998.000", "999.000"])], ["54.321 ≈ ", A(54000, ["54.000"])]]),
    E("Addiere schriftlich mit mehreren Summanden.", [["123.456 + 234.567 + 111.111 = ", A(469134, ["469.134"])], ["45.678 + 32.145 + 12.177 = ", A(90000, ["90.000"])], ["200.500 + 300.250 + 100.250 = ", A(601000, ["601.000"])]]),
    E("Subtrahiere schriftlich mit Nullen.", [["1.000.000 − 456.789 = ", A(543211, ["543.211"])], ["500.000 − 123.456 = ", A(376544, ["376.544"])], ["700.003 − 250.008 = ", A(449995, ["449.995"])]]),
    E("Stellenwert bestimmen.", [["In 654.321 ist die 5 wert: ", A(50000, ["50.000"])], ["In 987.654 ist die 9 wert: ", A(900000, ["900.000"])], ["In 123.456 ist die 4 wert: ", A(400, ["400"])], ["In 1.000.000 ist die 1 wert: ", A(1000000, ["1.000.000"])]])
  ];
  ADD["ws-97"] = [
    E("Dividiere schriftlich.", [["864 : 4 = ", A(216)], ["975 : 5 = ", A(195)], ["1.248 : 6 = ", A(208)], ["2.436 : 3 = ", A(812)], ["4.536 : 7 = ", A(648)]]),
    E("Dividiere schriftlich mit Rest.", [["100 : 6 = ", A(16), " Rest ", A(4)], ["250 : 7 = ", A(35), " Rest ", A(5)], ["1.000 : 9 = ", A(111), " Rest ", A(1)], ["845 : 8 = ", A(105), " Rest ", A(5)]]),
    E("Dividiere durch eine zweistellige Zahl.", [["288 : 12 = ", A(24)], ["575 : 25 = ", A(23)], ["936 : 24 = ", A(39)], ["1.344 : 32 = ", A(42)]]),
    E("Mache die Probe.", [["864 : 4 = 216, Probe: 216 · ", A(4), " = 864"], ["234 · 12 = 2.808, Probe: 2.808 : ", A(12), " = 234"], ["575 : 25 = 23, Probe: 23 · ", A(25), " = 575"]])
  ];
  ADD["ws-98"] = [
    E("Kommazahlen vergleichen. Setze <, > oder = ein.", [["0,7 ", A(">"), " 0,65"], ["1,05 ", A("<"), " 1,5"], ["3,40 ", A("="), " 3,4"], ["12,09 ", A("<"), " 12,9"]]),
    E("Kommazahlen und Brüche.", [["0,5 € = ", A("1/2", ["½"]), " €"], ["0,25 € = ", A("1/4", ["¼"]), " €"], ["0,75 € = ", A("3/4", ["¾"]), " €"], ["1/2 von 3,00 € = ", A("1,50", ["1.50", "1,5"]), " €"]]),
    E("Runde Geldbeträge auf volle Euro.", [["3,49 € ≈ ", A(3), " €"], ["7,50 € ≈ ", A(8, ["7"]), " €"], ["12,95 € ≈ ", A(13), " €"], ["0,45 € ≈ ", A(0), " €"]]),
    E("Rechne mit Kommazahlen.", [["4,25 € + 3,80 € = ", A("8,05", ["8.05"]), " €"], ["10,00 € − 6,45 € = ", A("3,55", ["3.55"]), " €"], ["3 · 2,35 € = ", A("7,05", ["7.05"]), " €"], ["9,60 € : 4 = ", A("2,40", ["2.40", "2,4"]), " €"]])
  ];
  ADD["ws-99"] = [
    E("Ist die Zahl durch 3 teilbar? Rechne die Quersumme.", [["231 → Quersumme ", A(6), ", durch 3 teilbar: ", A("ja")], ["415 → Quersumme ", A(10), ", durch 3 teilbar: ", A("nein")], ["729 → Quersumme ", A(18), ", durch 3 teilbar: ", A("ja")]]),
    E("Ist die Zahl durch 4 teilbar? Die letzten zwei Ziffern müssen durch 4 teilbar sein.", [["124 → ", A("ja")], ["130 → ", A("nein")], ["316 → ", A("ja")], ["422 → ", A("nein")]]),
    E("Ist die Zahl durch 9 teilbar? Die Quersumme muss durch 9 teilbar sein.", [["729 → ", A("ja")], ["123 → ", A("nein")], ["981 → ", A("ja")], ["245 → ", A("nein")]]),
    E("Teilbarkeit anwenden.", [["Kann man 96 Bonbons gerecht an 4 Kinder verteilen? → ", A("ja")], ["Kann man 125 € gerecht auf 10 Kinder verteilen? → ", A("nein")], ["Welche Zahl zwischen 20 und 30 ist durch 2, 5 und 10 teilbar? → ", A(20, ["30"])]])
  ];
  ADD["ws-100"] = [
    E("Diagramme lesen: Bücher pro Monat. Januar 12, Februar 9, März 15, April 6.", [["In welchem Monat wurden die meisten Bücher gelesen? → ", A("März")], ["Wie viele Bücher wurden im Januar und April zusammen gelesen? → ", A(18)], ["Wie viele Bücher wurden insgesamt gelesen? → ", A(42)]]),
    E("Durchschnitt berechnen.", [["6, 8, 10 → Durchschnitt ", A(8)], ["12, 15, 18 → Durchschnitt ", A(15)], ["20, 30, 40, 50 → Durchschnitt ", A(35)], ["5, 5, 5, 9 → Durchschnitt ", A(6)]]),
    E("Wahrscheinlichkeit: sicher, möglich, unmöglich.", [["Du würfelst eine Zahl kleiner als 7. → ", A("sicher")], ["Du ziehst aus einem Beutel mit nur blauen Kugeln eine rote Kugel. → ", A("unmöglich")], ["Du wirfst eine Münze und es kommt Zahl. → ", A("möglich")]]),
    E("Tabellen ergänzen: Punkte im Sportfest. Mia 12, Tom 15, Lea ?", [["Mia und Tom haben zusammen ", A(27), " Punkte."], ["Alle drei haben zusammen 42 Punkte. Lea hat ", A(15), " Punkte."], ["Der Durchschnitt von Mia, Tom und Lea ist ", A(14), "."]])
  ];
  /* Deutsch 2 */
  ADD["ws-106"] = [
    E("Finde weitere Wörter aus der Wortfamilie.", [["fahr-: Schreibe ein Wort aus der Wortfamilie: ", A("fahren", ["Fahrer", "Fahrrad", "Fahrt", "Abfahrt"])], ["spiel-: Schreibe ein Wort aus der Wortfamilie: ", A("spielen", ["Spieler", "Spiel", "Spielplatz"])], ["lern-: Schreibe ein Wort aus der Wortfamilie: ", A("lernen", ["Lehrer", "gelernt", "Lernbuch"])]]),
    E("Wortstamm mit Umlaut.", [["Baum, Bäume → Wortstamm: ", A("baum", ["Baum"])], ["Haus, Häuser → Wortstamm: ", A("haus", ["Haus"])], ["fahren, Fähre → Wortstamm: ", A("fahr", ["Fahr"])]]),
    E("Ordne die Wörter nach Wortfamilien. Schreibe das Wort, das nicht passt.", [["malen, Maler, Gemälde, Maus → ", A("Maus")], ["wohnen, Wohnung, Bewohner, Woche → ", A("Woche")], ["lesen, Leser, Lesebuch, Leder → ", A("Leder")]]),
    E("Bilde zusammengesetzte Wörter mit dem Wortstamm.", [["fahr + Rad → ", A("Fahrrad")], ["spiel + Platz → ", A("Spielplatz")], ["les + Buch → ", A("Lesebuch")], ["wohn + Zimmer → ", A("Wohnzimmer")]])
  ];
  ADD["ws-107"] = [
    E("Finde das zusammengesetzte Nomen.", [["die Blume + der Topf → der ", A("Blumentopf")], ["der Schnee + der Mann → der ", A("Schneemann")], ["das Haus + die Tür → die ", A("Haustür")], ["die Hand + der Schuh → der ", A("Handschuh")]]),
    E("Bilde die Mehrzahl zusammengesetzter Nomen.", [["der Handschuh → die ", A("Handschuhe")], ["die Haustür → die ", A("Haustüren")], ["das Schulbuch → die ", A("Schulbücher")], ["der Fußball → die ", A("Fußbälle")]]),
    E("Zusammengesetzte Nomen mit Fugen-s oder Fugen-n.", [["Liebe + Brief → der ", A("Liebesbrief")], ["Blume + Topf → der ", A("Blumentopf")], ["Geburtstag + Kind → das ", A("Geburtstagskind")], ["Sonne + Blume → die ", A("Sonnenblume")]]),
    E("Was bedeutet das zusammengesetzte Nomen?", [["Ein Handschuh ist ein Schuh für die ", A("Hand"), "."], ["Ein Schulbuch ist ein Buch für die ", A("Schule"), "."], ["Ein Apfelsaft ist ein Saft aus ", A("Äpfeln", ["Apfel", "Äpfel"]), "."]])
  ];
  ADD["ws-108"] = [
    E("Verben im Präsens: besondere Formen.", [["du (essen) → du ", A("isst")], ["er (essen) → er ", A("isst")], ["du (geben) → du ", A("gibst")], ["er (geben) → er ", A("gibt")], ["du (sehen) → du ", A("siehst")], ["er (sehen) → er ", A("sieht")]]),
    E("Tunwörter erkennen. Was tun die Kinder? Schreibe das Verb.", [["Mia ", A("malt", ["zeichnet"]), " ein Bild."], ["Tom ", A("liest"), " ein Buch."], ["Die Kinder ", A("spielen"), " im Garten."], ["Der Hund ", A("bellt", ["läuft"]), "."]]),
    E("Setze das Verb in der richtigen Form ein.", [["Wir ", A("gehen"), " in die Schule. (gehen)"], ["Ihr ", A("spielt"), " Fußball. (spielen)"], ["Du ", A("schreibst"), " einen Brief. (schreiben)"], ["Sie ", A("singt"), " ein Lied. (singen)"]]),
    E("Personalformen zuordnen.", [["Welche Form passt zu „wir“? spielen: ", A("spielen", ["wir spielen"])], ["Welche Form passt zu „du“? spielen: ", A("spielst", ["du spielst"])], ["Welche Form passt zu „ihr“? spielen: ", A("spielt", ["ihr spielt"])], ["Welche Form passt zu „ich“? spielen: ", A("spiele", ["ich spiele"])]])
  ];
  ADD["ws-109"] = [
    E("Verlängere und schreibe richtig: d oder t.", [["Gel_ (das Geldstück) → ", A("Geld")], ["Pfer_ (die Pferde) → ", A("Pferd")], ["Hun_ (die Hunde) → ", A("Hund")], ["bun_ (bunte) → ", A("bunt")]]),
    E("Verlängere und schreibe richtig: g oder k.", [["Ber_ (die Berge) → ", A("Berg")], ["star_ (stärker) → ", A("stark")], ["We_ (die Wege) → ", A("Weg")], ["Wer_ (die Werke) → ", A("Werk")]]),
    E("Auslaut bei Verben.", [["er ren_ (rennen) → er ", A("rennt")], ["er le_ (leben) → er ", A("lebt")], ["er sa_ (sagen) → er ", A("sagt")], ["er lie_ (lieben) → er ", A("liebt")]]),
    E("Finde die Verlängerung.", [["Korb → die ", A("Körbe")], ["Dieb → die ", A("Diebe")], ["Kalb → die ", A("Kälber")], ["gelb → ", A("gelber", ["gelbe"])]])
  ];
  ADD["ws-110"] = [
    E("Doppelte Vokale. Schreibe das Wort richtig.", [["H_r (Körperteil) → ", A("Haar")], ["S_l → ", A("Saal")], ["B_t → ", A("Boot")], ["M_s → ", A("Moos")], ["Sch_ → ", A("Schnee")], ["S_ → ", A("See")]]),
    E("ie, Dehnungs-h oder doppelter Vokal?", [["L_d (singen) → ", A("Lied")], ["Za_l → ", A("Zahl")], ["H_r → ", A("Haar")], ["W_se → ", A("Wiese")], ["U_r → ", A("Uhr")], ["B_t → ", A("Boot")]]),
    E("Welches Wort ist richtig geschrieben?", [["Biene / Bine → ", A("Biene")], ["Farad / Fahrrad → ", A("Fahrrad")], ["Schneh / Schnee → ", A("Schnee")], ["Uhr / Ur → ", A("Uhr")], ["Vil / Viel → ", A("Viel", ["viel"])]]),
    E("Langer oder kurzer Vokal? Schreibe lang oder kurz.", [["Biene → ", A("lang")], ["Kind → ", A("kurz")], ["Zahn → ", A("lang")], ["Ball → ", A("kurz")], ["Boot → ", A("lang")], ["Sonne → ", A("kurz")]])
  ];
  /* Deutsch 3 */
  ADD["ws-111"] = [
    E("Bilde das Perfekt mit haben oder sein.", [["ich laufe → ich ", A("bin"), " ", A("gelaufen")], ["du liest → du ", A("hast"), " ", A("gelesen")], ["er kommt → er ", A("ist"), " ", A("gekommen")], ["wir spielen → wir ", A("haben"), " ", A("gespielt")]]),
    E("Setze den Satz ins Perfekt.", [["Ich spiele Fußball. → Ich ", A("habe Fußball gespielt", ["habe gespielt"]), "."], ["Mia geht nach Hause. → Mia ", A("ist nach Hause gegangen", ["ist gegangen"]), "."], ["Wir lesen ein Buch. → Wir ", A("haben ein Buch gelesen", ["haben gelesen"]), "."]]),
    E("Partizip II mit ge- und ohne ge-.", [["spielen → ", A("gespielt")], ["verkaufen → ", A("verkauft")], ["erzählen → ", A("erzählt")], ["besuchen → ", A("besucht")], ["lachen → ", A("gelacht")]]),
    E("Welche Zeitform? Präsens, Präteritum oder Perfekt.", [["wir gehen → ", A("Präsens", ["Gegenwart"])], ["wir gingen → ", A("Präteritum", ["1. Vergangenheit"])], ["wir sind gegangen → ", A("Perfekt", ["2. Vergangenheit"])], ["sie hat gelacht → ", A("Perfekt", ["2. Vergangenheit"])]])
  ];
  ADD["ws-112"] = [
    E("Ordne die Wörter: Nomen, Verb oder Adjektiv.", [["Tisch → ", A("Nomen")], ["springen → ", A("Verb")], ["klein → ", A("Adjektiv")], ["Blume → ", A("Nomen")], ["singen → ", A("Verb")], ["schnell → ", A("Adjektiv")]]),
    E("Nomen erkennt man am Artikel. Schreibe den Artikel.", [["", A("der"), " Tisch"], ["", A("die"), " Blume"], ["", A("das"), " Kind"], ["", A("der"), " Hund"]]),
    E("Verben in der Grundform.", [["er läuft → ", A("laufen")], ["sie singt → ", A("singen")], ["wir spielen → ", A("spielen")], ["du liest → ", A("lesen")]]),
    E("Adjektive steigern.", [["schnell → ", A("schneller"), " → am ", A("schnellsten")], ["groß → ", A("größer"), " → am ", A("größten")], ["klein → ", A("kleiner"), " → am ", A("kleinsten")]])
  ];
  ADD["ws-113"] = [
    E("Doppelte Mitlaute nach kurzem Vokal.", [["Ka__e → ", A("tz", ["Katze"]), " (Katze)"], ["Mu__er → ", A("tt", ["Mutter"]), " (Mutter)"], ["So__e → ", A("nn", ["Sonne"]), " (Sonne)"], ["schw__en → ", A("imm", ["schwimmen"]), " (schwimmen)"], ["Wa__er → ", A("ss", ["Wasser"]), " (Wasser)"]]),
    E("Welches Wort hat einen kurzen Vokal? Schreibe es auf.", [["Sonne, Sohn → ", A("Sonne")], ["Biene, Bitte → ", A("Bitte")], ["Mutter, Mut → ", A("Mutter")], ["Ofen, offen → ", A("offen")]]),
    E("ck oder k nach kurzem Vokal?", [["Zu__er → ", A("ck", ["Zucker"]), " (Zucker)"], ["de__en → ", A("ck", ["decken"]), " (decken)"], ["Wol__e → ", A("k", ["Wolke"]), " (Wolke)"], ["Brü__e → ", A("ck", ["Brücke"]), " (Brücke)"]]),
    E("Schreibe das Wort richtig.", [["Kaze / Katze → ", A("Katze")], ["Muter / Mutter → ", A("Mutter")], ["Sone / Sonne → ", A("Sonne")], ["Waser / Wasser → ", A("Wasser")], ["komen / kommen → ", A("kommen")]])
  ];
  ADD["ws-114"] = [
    E("Wörtliche Rede: Begleitsatz vorne. Setze die Satzzeichen.", [["Mia sagt", A(":"), " ", A("„"), "Ich habe Hunger.", A("“")], ["Tom fragt", A(":"), " ", A("„"), "Wo ist mein Ball?", A("“")]]),
    E("Wörtliche Rede: Begleitsatz hinten.", [["„Ich habe Hunger“", A(","), " sagt Mia."], ["„Wo ist mein Ball?“", A(","), " fragt Tom."], ["„Komm her!“", A(","), " ruft die Mutter."]]),
    E("Schreibe den Satz mit richtiger Zeichensetzung ab.", [["Mia sagt ich habe Hunger → ", A("Mia sagt: „Ich habe Hunger.“", ["Mia sagt: \"Ich habe Hunger.\""])], ["Tom fragt wo ist mein Ball → ", A("Tom fragt: „Wo ist mein Ball?“", ["Tom fragt: \"Wo ist mein Ball?\""])], ["Komm her ruft die Mutter → ", A("„Komm her!“, ruft die Mutter.", ["\"Komm her!\", ruft die Mutter."])]]),
    E("Wer spricht? Schreibe den Namen.", [["„Ich habe Hunger“, sagt Mia. → ", A("Mia")], ["Tom fragt: „Wo ist mein Ball?“ → ", A("Tom")], ["„Komm her!“, ruft die Mutter. → ", A("Mutter", ["die Mutter"])]])
  ];
  ADD["ws-115"] = [
    E("ä oder e? Leite ab.", [["B_ume (Baum) → ", A("Bäume")], ["H_nde (Hand) → ", A("Hände")], ["l_uft (laufen) → ", A("läuft")], ["G_rten (Garten) → ", A("Gärten")], ["W_lder (Wald) → ", A("Wälder")], ["k_lt (kalt) → ", A("kälter")]]),
    E("äu oder eu? Leite ab.", [["H_ser (Haus) → ", A("Häuser")], ["M_se (Maus) → ", A("Mäuse")], ["tr_men (Traum) → ", A("träumen")], ["L_chte (leuchten) → ", A("Leuchte")], ["Fr_nde (Freund) → ", A("Freunde")], ["B_me (Baum) → ", A("Bäume")]]),
    E("Schreibe die Ableitung, die dir hilft.", [["Bäume → der ", A("Baum")], ["Häuser → das ", A("Haus")], ["Mäuse → die ", A("Maus")], ["läuft → ", A("laufen")], ["träumen → der ", A("Traum")]]),
    E("Welches Wort ist richtig geschrieben?", [["Beume / Bäume → ", A("Bäume")], ["Heuser / Häuser → ", A("Häuser")], ["Meuse / Mäuse → ", A("Mäuse")], ["leuft / läuft → ", A("läuft")], ["Freunde / Fründe → ", A("Freunde")]])
  ];
  /* Deutsch 4 */
  ADD["ws-116"] = [
    E("Bilde das Futur mit werden.", [["ich spiele → ich ", A("werde"), " spielen"], ["du liest → du ", A("wirst"), " lesen"], ["er läuft → er ", A("wird"), " laufen"], ["wir gehen → wir ", A("werden"), " gehen"], ["ihr singt → ihr ", A("werdet"), " singen"], ["sie kommen → sie ", A("werden"), " kommen"]]),
    E("Setze den Satz ins Futur.", [["Ich spiele Fußball. → Ich ", A("werde Fußball spielen", ["werde spielen"]), "."], ["Mia liest ein Buch. → Mia ", A("wird ein Buch lesen", ["wird lesen"]), "."], ["Wir gehen in den Zoo. → Wir ", A("werden in den Zoo gehen", ["werden gehen"]), "."]]),
    E("Welche Zeitform ist das?", [["ich spiele → ", A("Präsens", ["Gegenwart"])], ["ich spielte → ", A("Präteritum", ["1. Vergangenheit"])], ["ich habe gespielt → ", A("Perfekt", ["2. Vergangenheit"])], ["ich werde spielen → ", A("Futur", ["Zukunft"])]]),
    E("Signalwörter für die Zukunft.", [["", A("Morgen", ["Bald", "Später"]), " werde ich meine Oma besuchen."], ["", A("Nächstes Jahr", ["Bald", "Später", "Morgen"]), " werden wir nach Berlin fahren."], ["Das Futur bildet man mit einer Form von ", A("werden"), " und der Grundform."]])
  ];
  ADD["ws-117"] = [
    E("Bestimme das Satzglied.", [["„Der Hund“ bellt laut. → ", A("Subjekt")], ["Der Hund „bellt“ laut. → ", A("Prädikat")], ["Mia liest „ein Buch“. → ", A("Akkusativobjekt", ["Akkusativergänzung"])], ["Ich helfe „meiner Mutter“. → ", A("Dativobjekt", ["Dativergänzung"])], ["Wir spielen „im Garten“. → ", A("Ortsangabe", ["adverbiale Bestimmung des Ortes"])], ["Wir spielen „am Nachmittag“. → ", A("Zeitangabe", ["adverbiale Bestimmung der Zeit"])]]),
    E("Frage nach dem Satzglied.", [["Wer oder was? → ", A("Subjekt")], ["Wen oder was? → ", A("Akkusativobjekt", ["Akkusativergänzung"])], ["Wem? → ", A("Dativobjekt", ["Dativergänzung"])], ["Wo? → ", A("Ortsangabe", ["adverbiale Bestimmung des Ortes"])], ["Wann? → ", A("Zeitangabe", ["adverbiale Bestimmung der Zeit"])]]),
    E("Ersatzprobe: Ersetze das Satzglied durch ein Pronomen.", [["Der Hund bellt. → ", A("Er"), " bellt."], ["Mia liest das Buch. → Mia liest ", A("es"), "."], ["Ich helfe meiner Mutter. → Ich helfe ", A("ihr"), "."], ["Die Kinder spielen im Garten. → ", A("Sie"), " spielen im Garten."]]),
    E("Umstellprobe: Wie viele Satzglieder hat der Satz?", [["Der Hund / bellt / laut. → ", A(3)], ["Mia / liest / ein Buch / am Abend. → ", A(4)], ["Tom / schläft. → ", A(2)], ["Die Kinder / spielen / im Garten / am Nachmittag / fröhlich. → ", A(5)]])
  ];
  ADD["ws-118"] = [
    E("Aktiv oder Passiv im Präteritum?", [["Der Hund fraß den Knochen. → ", A("Aktiv")], ["Der Knochen wurde gefressen. → ", A("Passiv")], ["Das Haus wurde gebaut. → ", A("Passiv")], ["Die Arbeiter bauten das Haus. → ", A("Aktiv")]]),
    E("Setze ins Passiv (Präteritum).", [["Der Hund fraß den Knochen. → Der Knochen ", A("wurde"), " vom Hund gefressen."], ["Mia las das Buch. → Das Buch ", A("wurde"), " von Mia gelesen."], ["Die Arbeiter bauten das Haus. → Das Haus ", A("wurde"), " von den Arbeitern gebaut."]]),
    E("Passiv im Perfekt.", [["Das Haus ist gebaut ", A("worden"), "."], ["Das Buch ist gelesen ", A("worden"), "."], ["Die Fenster sind geputzt ", A("worden"), "."]]),
    E("Warum benutzt man das Passiv?", [["Im Passiv ist wichtig, was ", A("geschieht", ["passiert"]), ", nicht wer es tut."], ["Im Aktiv ist wichtig, ", A("wer", ["wer handelt"]), " handelt."], ["Das Passiv bildet man mit einer Form von ", A("werden"), " und dem Partizip II."]])
  ];
  ADD["ws-119"] = [
    E("Komma bei Aufzählungen: Setze die Kommas und schreibe den Satz ab.", [["Ich mag Hunde Katzen und Pferde. → ", A("Ich mag Hunde, Katzen und Pferde.")], ["Wir kaufen Brot Milch Käse und Butter. → ", A("Wir kaufen Brot, Milch, Käse und Butter.")], ["Im Garten blühen Rosen Tulpen und Narzissen. → ", A("Im Garten blühen Rosen, Tulpen und Narzissen.")]]),
    E("Komma in Satzreihen.", [["Ich gehe nach Hause", A(","), " und mein Bruder bleibt hier."], ["Mia liest", A(","), " und Ben malt."], ["Ich gehe nach Hause und mache Hausaufgaben. (gleiches Subjekt) Braucht der Satz ein Komma? → ", A("nein")]]),
    E("Komma vor Konjunktionen.", [["Ich möchte spielen", A(","), " aber ich muss lernen."], ["Wir bleiben zu Hause", A(","), " denn es regnet."], ["Das ist kein Hund", A(","), " sondern eine Katze."], ["Ich weiß", A(","), " dass du kommst."]]),
    E("Wie viele Kommas fehlen?", [["Ich mag Hunde Katzen und Pferde. → ", A(1)], ["Wir kaufen Brot Milch Käse und Butter. → ", A(2)], ["Ich möchte spielen aber ich muss lernen. → ", A(1)], ["Ich gehe nach Hause und mache Hausaufgaben. → ", A(0)]])
  ];
  ADD["ws-120"] = [
    E("Vorsilben erkennen.", [["Welche Vorsilbe hat „verkaufen“? → ", A("ver")], ["Welche Vorsilbe hat „besuchen“? → ", A("be")], ["Welche Vorsilbe hat „entdecken“? → ", A("ent")], ["Welche Vorsilbe hat „zerreißen“? → ", A("zer")]]),
    E("Nachsilben erkennen.", [["Welche Nachsilbe hat „Freiheit“? → ", A("heit")], ["Welche Nachsilbe hat „Freundschaft“? → ", A("schaft")], ["Welche Nachsilbe hat „Wohnung“? → ", A("ung")], ["Welche Nachsilbe hat „sonnig“? → ", A("ig")]]),
    E("Bilde neue Wörter mit Vorsilben.", [["laufen → mit weg-: ", A("weglaufen")], ["schreiben → mit auf-: ", A("aufschreiben")], ["machen → mit zu-: ", A("zumachen")], ["kommen → mit an-: ", A("ankommen")]]),
    E("Was bedeutet die Vorsilbe un-?", [["Die Vorsilbe un- bildet das ", A("Gegenteil", ["Gegenteil."])], ["glücklich → ", A("unglücklich")], ["möglich → ", A("unmöglich")], ["freundlich → ", A("unfreundlich")]])
  ];
  /* Englisch 2 */
  ADD["ws-126"] = [
    E("Body parts. Translate into German.", [["head → ", A("Kopf")], ["hand → ", A("Hand")], ["foot → ", A("Fuß")], ["eye → ", A("Auge")], ["nose → ", A("Nase")], ["mouth → ", A("Mund")]]),
    E("Body parts. Translate into English.", [["Arm → ", A("arm")], ["Bein → ", A("leg")], ["Ohr → ", A("ear")], ["Haar → ", A("hair")], ["Finger → ", A("finger")]]),
    E("Simon says. Match the command.", [["Touch your nose! → ", A("Nase", ["die Nase"])], ["Touch your head! → ", A("Kopf", ["den Kopf"])], ["Clap your hands! → ", A("Hände", ["die Hände"])], ["Stamp your feet! → ", A("Füße", ["die Füße"])]]),
    E("Clothes and body.", [["I wear a hat on my ", A("head"), "."], ["I wear shoes on my ", A("feet"), "."], ["I wear gloves on my ", A("hands"), "."], ["I wear a scarf around my ", A("neck"), "."]])
  ];
  ADD["ws-127"] = [
    E("Pets. Translate into English.", [["Hund → ", A("dog")], ["Katze → ", A("cat")], ["Hamster → ", A("hamster")], ["Kaninchen → ", A("rabbit")], ["Fisch → ", A("fish")], ["Vogel → ", A("bird")]]),
    E("Farm animals.", [["cow → ", A("Kuh")], ["horse → ", A("Pferd")], ["pig → ", A("Schwein")], ["sheep → ", A("Schaf")], ["chicken → ", A("Huhn", ["Hähnchen"])]]),
    E("What can the animal do?", [["A bird can ", A("fly"), "."], ["A fish can ", A("swim"), "."], ["A rabbit can ", A("jump", ["hop"]), "."], ["A dog can ", A("run", ["bark"]), "."]]),
    E("I have got a pet.", [["I have got a ", A("dog", ["cat", "hamster", "rabbit", "fish", "bird"]), "."], ["My pet is ", A("small", ["big", "brown", "black", "cute"]), "."], ["Write about your pet or a pet you like: ", OPEN]])
  ];
  ADD["ws-128"] = [
    E("Rooms. Translate into German.", [["kitchen → ", A("Küche")], ["bathroom → ", A("Badezimmer", ["Bad"])], ["bedroom → ", A("Schlafzimmer")], ["living room → ", A("Wohnzimmer")], ["garden → ", A("Garten")]]),
    E("Furniture.", [["bed → ", A("Bett")], ["table → ", A("Tisch")], ["chair → ", A("Stuhl")], ["sofa → ", A("Sofa")], ["door → ", A("Tür")], ["window → ", A("Fenster")]]),
    E("Where is it?", [["The bed is in the ", A("bedroom"), "."], ["The cooker is in the ", A("kitchen"), "."], ["The sofa is in the ", A("living room"), "."], ["Flowers grow in the ", A("garden"), "."]]),
    E("My home.", [["I live in a ", A("house", ["flat", "apartment"]), "."], ["My favourite room is the ", A("bedroom", ["kitchen", "living room", "bathroom"]), "."], ["Draw your room and write two words about it: ", OPEN]])
  ];
  ADD["ws-129"] = [
    E("Feelings. Translate into German.", [["happy → ", A("glücklich", ["froh"])], ["sad → ", A("traurig")], ["angry → ", A("wütend", ["sauer", "böse"])], ["tired → ", A("müde")], ["scared → ", A("ängstlich", ["verängstigt"])], ["hungry → ", A("hungrig")]]),
    E("How are you?", [["How are you? – I'm ", A("fine", ["happy", "good"]), ", thank you."], ["I'm ", A("happy", ["fine", "good"]), " today."], ["I'm tired. I want to ", A("sleep", ["rest"]), "."]]),
    E("Match the feeling.", [["You get a present. You are ", A("happy"), "."], ["Your toy is broken. You are ", A("sad"), "."], ["You didn't sleep well. You are ", A("tired"), "."], ["You want to eat. You are ", A("hungry"), "."]]),
    E("Feelings and faces.", [["A smiling face is ", A("happy"), "."], ["A crying face is ", A("sad"), "."], ["Draw a happy face and write the word: ", OPEN]])
  ];
  ADD["ws-130"] = [
    E("School things. Translate into German.", [["pencil → ", A("Bleistift", ["Stift"])], ["book → ", A("Buch")], ["ruler → ", A("Lineal")], ["bag → ", A("Tasche", ["Schultasche", "Ranzen"])], ["rubber → ", A("Radiergummi")], ["scissors → ", A("Schere")]]),
    E("School things. Translate into English.", [["Heft → ", A("exercise book", ["notebook"])], ["Stift → ", A("pen", ["pencil"])], ["Tafel → ", A("board", ["blackboard"])], ["Stuhl → ", A("chair")], ["Tisch → ", A("table", ["desk"])]]),
    E("Classroom commands.", [["Stand up! → ", A("Steh auf!", ["Steht auf!", "steh auf", "Aufstehen"])], ["Sit down! → ", A("Setz dich!", ["Setzt euch!", "setz dich", "Hinsetzen"])], ["Open your book! → ", A("Öffne dein Buch!", ["Öffnet eure Bücher!", "öffne dein Buch"])], ["Listen! → ", A("Hör zu!", ["Hört zu!", "hör zu"])]]),
    E("In the classroom.", [["What's this? – It's a ", A("pencil", ["book", "ruler", "bag"]), "."], ["Can I have a ruler, please? – Here you ", A("are"), "."], ["Write two things in your schoolbag: ", OPEN]])
  ];
  /* Englisch 3 */
  ADD["ws-131"] = [
    E("Meals.", [["breakfast → ", A("Frühstück")], ["lunch → ", A("Mittagessen")], ["dinner → ", A("Abendessen", ["Abendbrot"])], ["snack → ", A("Snack", ["Zwischenmahlzeit", "Imbiss"])]]),
    E("Food and drinks.", [["apple → ", A("Apfel")], ["bread → ", A("Brot")], ["cheese → ", A("Käse")], ["milk → ", A("Milch")], ["water → ", A("Wasser")], ["juice → ", A("Saft")]]),
    E("Can I have ...?", [["Can I have some water, ", A("please"), "?"], ["Here you ", A("are"), "."], ["Thank you. – You're ", A("welcome"), "."], ["Would you like some cake? – Yes, ", A("please"), "."]]),
    E("I like / I don't like.", [["I ", A("like"), " pizza."], ["I ", A("don't", ["do not"]), " like fish."], ["Do you like apples? – Yes, I ", A("do"), "."], ["Write two foods you like: ", OPEN]])
  ];
  ADD["ws-132"] = [
    E("Clothes. Translate into German.", [["shirt → ", A("Hemd")], ["trousers → ", A("Hose")], ["dress → ", A("Kleid")], ["skirt → ", A("Rock")], ["jumper → ", A("Pullover", ["Pulli"])], ["coat → ", A("Mantel")]]),
    E("Shopping.", [["How much is it? → ", A("Wie viel kostet es?", ["Wie viel kostet das?", "Wie viel kostet es", "Wie viel kostet das"])], ["It's five pounds. → ", A("Es kostet fünf Pfund.", ["Es kostet fünf Pfund", "5 Pfund"])], ["Can I help you? → ", A("Kann ich Ihnen helfen?", ["Kann ich dir helfen?", "Kann ich Ihnen helfen", "Kann ich dir helfen"])]]),
    E("Colours and clothes.", [["I've got a ", A("red", ["blue", "green", "black"]), " T-shirt."], ["My shoes are ", A("black", ["brown", "white", "blue"]), "."], ["I'm wearing a ", A("dress", ["shirt", "jumper", "coat", "skirt"]), "."]]),
    E("Plurals.", [["one shoe, two ", A("shoes")], ["one dress, two ", A("dresses")], ["one sock, two ", A("socks")], ["one shirt, three ", A("shirts")]])
  ];
  ADD["ws-133"] = [
    E("Body. Translate into German.", [["head → ", A("Kopf")], ["arm → ", A("Arm")], ["leg → ", A("Bein")], ["hand → ", A("Hand")], ["foot → ", A("Fuß")], ["stomach → ", A("Bauch", ["Magen"])]]),
    E("Feeling ill.", [["I've got a headache. → ", A("Ich habe Kopfschmerzen.", ["Ich habe Kopfschmerzen"])], ["I've got a cold. → ", A("Ich bin erkältet.", ["Ich habe eine Erkältung.", "Ich bin erkältet", "Ich habe eine Erkältung"])], ["I've got a stomachache. → ", A("Ich habe Bauchschmerzen.", ["Ich habe Bauchschmerzen"])], ["I'm ill. → ", A("Ich bin krank.", ["Ich bin krank"])]]),
    E("What's the matter?", [["What's the matter? – I've got a ", A("headache", ["cold", "stomachache", "toothache"]), "."], ["Are you OK? – No, I'm ", A("ill", ["sick", "not well"]), "."]]),
    E("Plurals of body parts.", [["one foot, two ", A("feet")], ["one tooth, two ", A("teeth")], ["one hand, two ", A("hands")], ["one eye, two ", A("eyes")]])
  ];
  ADD["ws-134"] = [
    E("Rooms. Translate into English.", [["Küche → ", A("kitchen")], ["Badezimmer → ", A("bathroom")], ["Schlafzimmer → ", A("bedroom")], ["Wohnzimmer → ", A("living room")], ["Garten → ", A("garden")]]),
    E("Furniture.", [["bed → ", A("Bett")], ["table → ", A("Tisch")], ["chair → ", A("Stuhl")], ["sofa → ", A("Sofa")], ["lamp → ", A("Lampe")], ["cupboard → ", A("Schrank")]]),
    E("Prepositions: in, on, under, next to.", [["The cat is ", A("under"), " the table. (unter)"], ["The book is ", A("on"), " the table. (auf)"], ["The milk is ", A("in"), " the fridge. (in)"], ["The chair is ", A("next to"), " the bed. (neben)"]]),
    E("There is / There are.", [["", A("There is", ["There's"]), " a bed in my bedroom."], ["", A("There are"), " two chairs in the kitchen."], ["", A("There is", ["There's"]), " a sofa in the living room."], ["", A("There are"), " four windows in the house."]])
  ];
  ADD["ws-135"] = [
    E("Hobbies. Translate into German.", [["reading → ", A("Lesen", ["lesen"])], ["swimming → ", A("Schwimmen", ["schwimmen"])], ["dancing → ", A("Tanzen", ["tanzen"])], ["singing → ", A("Singen", ["singen"])], ["drawing → ", A("Zeichnen", ["zeichnen"])]]),
    E("The weekend.", [["Saturday → ", A("Samstag")], ["Sunday → ", A("Sonntag")], ["Saturday and Sunday are the ", A("weekend"), "."], ["At the weekend I ", A("play", ["sleep", "read", "visit"]), " with my friends."]]),
    E("Free time.", [["I play ", A("football", ["tennis", "games", "basketball"]), "."], ["I ride my ", A("bike"), "."], ["I listen to ", A("music"), "."], ["I watch ", A("TV", ["television", "films"]), "."]]),
    E("Do you like ...?", [["Do you like swimming? – Yes, I ", A("do"), "."], ["Do you like dancing? – No, I ", A("don't", ["do not"]), "."], ["Write two things you do at the weekend: ", OPEN]])
  ];
  /* Englisch 4 */
  ADD["ws-136"] = [
    E("Jobs. Translate into German.", [["teacher → ", A("Lehrer", ["Lehrerin"])], ["doctor → ", A("Arzt", ["Ärztin"])], ["police officer → ", A("Polizist", ["Polizistin"])], ["firefighter → ", A("Feuerwehrmann", ["Feuerwehrfrau", "Feuerwehr"])], ["nurse → ", A("Krankenpfleger", ["Krankenschwester", "Pfleger"])], ["farmer → ", A("Bauer", ["Landwirt", "Bäuerin"])]]),
    E("Jobs. Translate into English.", [["Bäcker → ", A("baker")], ["Verkäufer → ", A("shop assistant", ["salesperson", "shopkeeper"])], ["Busfahrer → ", A("bus driver")], ["Tierarzt → ", A("vet", ["veterinarian"])], ["Koch → ", A("cook", ["chef"])]]),
    E("People who help us.", [["A ", A("doctor"), " helps sick people."], ["A ", A("firefighter"), " puts out fires."], ["A ", A("police officer", ["policeman"]), " keeps us safe."], ["A ", A("teacher"), " helps us learn."], ["A ", A("vet", ["veterinarian"]), " helps sick animals."]]),
    E("What do you want to be?", [["What do you want to be? – I want to be a ", A("teacher", ["doctor", "vet", "farmer", "baker", "police officer"]), "."], ["He is a ", A("doctor", ["teacher", "farmer"]), "."], ["Write about a job you like: ", OPEN]])
  ];
  ADD["ws-137"] = [
    E("Nature. Translate into German.", [["tree → ", A("Baum")], ["flower → ", A("Blume")], ["river → ", A("Fluss")], ["mountain → ", A("Berg")], ["forest → ", A("Wald")], ["lake → ", A("See")]]),
    E("Animals and habitats.", [["A fish lives in the ", A("water", ["sea", "river"]), "."], ["A monkey lives in the ", A("jungle", ["forest"]), "."], ["A camel lives in the ", A("desert"), "."], ["A cow lives on a ", A("farm"), "."]]),
    E("Seasons.", [["spring → ", A("Frühling")], ["summer → ", A("Sommer")], ["autumn → ", A("Herbst")], ["winter → ", A("Winter")]]),
    E("Weather and seasons.", [["In winter it is ", A("cold", ["snowy"]), "."], ["In summer it is ", A("hot", ["sunny", "warm"]), "."], ["In autumn the leaves ", A("fall", ["fall down"]), "."], ["In spring the flowers ", A("grow", ["bloom"]), "."]])
  ];
  ADD["ws-138"] = [
    E("Shopping. Translate into German.", [["shop → ", A("Geschäft", ["Laden"])], ["money → ", A("Geld")], ["price → ", A("Preis")], ["cheap → ", A("billig", ["günstig"])], ["expensive → ", A("teuer")], ["present → ", A("Geschenk")]]),
    E("Prices.", [["How much is it? – It's two ", A("pounds", ["euros", "pound"]), "."], ["How much are the shoes? – They are ten ", A("pounds", ["euros"]), "."], ["It's cheap. → ", A("Es ist billig.", ["Es ist günstig.", "Es ist billig", "Es ist günstig"])]]),
    E("Clothes and shopping.", [["I'd like a ", A("T-shirt", ["shirt", "dress", "jumper"]), ", please."], ["What colour? – ", A("Blue", ["Red", "Green", "Black"]), ", please."], ["Can I help you? – Yes, please. I'm looking for a ", A("present", ["shirt", "book", "dress"]), "."]]),
    E("Presents.", [["Happy birthday! Here is a ", A("present", ["gift"]), " for you."], ["Thank you! – You're ", A("welcome"), "."], ["Write what present you would like: ", OPEN]])
  ];
  ADD["ws-139"] = [
    E("Holidays and festivals.", [["Christmas → ", A("Weihnachten")], ["Easter → ", A("Ostern")], ["birthday → ", A("Geburtstag")], ["Halloween → ", A("Halloween")], ["New Year → ", A("Neujahr", ["Silvester"])]]),
    E("Celebrations.", [["At Christmas we decorate a Christmas ", A("tree"), "."], ["On my birthday I get ", A("presents", ["a present", "gifts"]), "."], ["At Easter children look for Easter ", A("eggs"), "."], ["At Halloween children say: ", A("Trick or treat", ["trick or treat!"]), "!"]]),
    E("Months and festivals.", [["Christmas is in ", A("December"), "."], ["Halloween is in ", A("October"), "."], ["New Year is in ", A("January", ["December"]), "."]]),
    E("Holidays.", [["I'm on ", A("holiday", ["vacation"]), "."], ["We go to the ", A("beach", ["mountains", "sea", "lake"]), " on holiday."], ["Write about a holiday or festival you like: ", OPEN]])
  ];
  ADD["ws-140"] = [
    E("Parts of a letter.", [["A letter starts with ", A("Dear", ["dear"]), " and the name."], ["At the end you write ", A("Your friend", ["Love", "Best wishes"]), " and your name."], ["A holiday card is called a ", A("postcard"), "."]]),
    E("Read: Dear Anna, thank you for your letter. I am fine. I have got a new dog. His name is Max. He is brown and very playful. Please write back soon. Your friend, Ben", [["Who writes the letter? → ", A("Ben")], ["Who is the letter for? → ", A("Anna")], ["What is the dog's name? → ", A("Max")], ["What colour is Max? → ", A("brown")], ["How is Max? → ", A("playful", ["very playful"])]]),
    E("Complete the letter.", [["", A("Dear"), " Ben,"], ["Thank you for your ", A("letter"), "."], ["I am ", A("fine", ["good", "happy"]), "."], ["Please write ", A("back", ["soon"]), " soon."], ["Your ", A("friend"), ", Anna"]]),
    E("Spelling.", [["How do you spell letter? → ", A("L-E-T-T-E-R", ["LETTER", "letter"])], ["How do you spell friend? → ", A("F-R-I-E-N-D", ["FRIEND", "friend"])], ["How do you spell thank you? → ", A("T-H-A-N-K Y-O-U", ["THANK YOU", "thank you", "T-H-A-N-K-Y-O-U"])]])
  ];

  /* ======================= HSU answer keys (#1-#5) ======================= */
  function POOL(list) { return list.map(function (x) { return A(x, list.filter(function (y) { return y !== x; })); }); }
  function K(word, alts) { var o = { answer: word, type: "containsWord", word: word }; if (alts) o.alts = alts; return o; }
  /* HSU 2 */
  HSU["ws-66"] = [
    POOL(["Holz", "Glas", "Metall", "Plastik", "Papier", "Stoff", "Stein", "Kunststoff"]),
    [A("Glas"), A("Metall", ["Stahl", "Eisen"])],
    POOL(["Holz", "Kork", "Blatt", "Boot", "Ball", "Stein", "Münze", "Nagel", "Schlüssel", "Löffel"]),
    [A("Hammer", ["einen Hammer", "der Hammer"])],
    [A("Schere", ["eine Schere", "die Schere"])],
    [K("Holz", ["Plastik"])],
    [K("stabil", ["fest", "halten", "schwer", "Stabilität", "stabiler"])],
    POOL(["Tisch", "Stuhl", "Schrank", "Bett", "Tür", "Regal", "Brett", "Holzspielzeug", "Bleistift", "Bank", "Kommode", "Zaun"]),
    [K("weich", ["nass", "wellt", "reißt", "auf", "wellig", "durchweicht"])],
    [A("Metalllöffel", ["Metall", "der Metalllöffel", "ein Metalllöffel"])],
    [K("Griff", ["geschlossen", "zu", "vorsichtig"])],
    POOL(["Nagel", "Büroklammer", "Schraube", "Nadel", "Schere", "Münze", "Schlüssel", "Eisen", "Stecknadel", "Messer", "Löffel aus Metall"]),
    [A("Holz", ["Baum", "Bäume", "aus Holz"])],
    [OPEN],
    [K("Rohstoffe", ["Umwelt", "wiederverwenden", "recyceln", "Müll", "Energie", "sparen", "neu"])]
  ];
  HSU["ws-67"] = [
    POOL(["Reh", "Fuchs", "Wildschwein", "Eichhörnchen", "Hirsch", "Dachs", "Specht", "Eule", "Hase", "Igel", "Wolf", "Luchs", "Maus", "Vogel", "Eichelhäher"]),
    POOL(["Biene", "Schmetterling", "Grashüpfer", "Heuschrecke", "Marienkäfer", "Hummel", "Ameise", "Käfer", "Maulwurf", "Feldhase", "Spinne", "Libelle", "Regenwurm"]),
    POOL(["Wurzel", "Stängel", "Blatt", "Blüte", "Blätter", "Stengel"]),
    POOL(["Wasser", "Licht", "Sonne", "Luft", "Nährstoffe", "Erde", "Wärme", "Boden"]),
    [A("Igel", ["Fledermaus", "Murmeltier", "Siebenschläfer", "Hamster", "der Igel"])],
    [K("Nadeln", ["Blätter", "Laub", "Nadel", "Blatt"])],
    POOL(["Buche", "Eiche", "Ahorn", "Birke", "Linde", "Kastanie", "Esche", "Ulme", "Pappel", "Erle", "Weide"]),
    POOL(["Fichte", "Tanne", "Kiefer", "Lärche", "Douglasie", "Eibe"]),
    [K("bestäuben", ["Bestäubung", "bestäubt", "bestäuben", "Pollen"])],
    [K("Wind", ["Schirmchen", "fliegen", "Fallschirm", "Pusteblume"])],
    [A("Biber", ["der Biber"])],
    POOL(["Nüsse", "Eicheln", "Samen", "Zapfen", "Bucheckern", "Haselnüsse", "Walnüsse", "Kastanien"]),
    [K("Tiere", ["Umwelt", "Natur", "verschmutzt", "gefährlich", "Wald", "Pflanzen"])],
    [OPEN],
    [A("Schneeglöckchen", ["Krokus", "Märzenbecher", "Huflattich", "Buschwindröschen", "Primel", "Schlüsselblume", "Tulpe", "Osterglocke"])]
  ];
  HSU["ws-68"] = [
    [A("Milchzähne", ["die Milchzähne"])],
    [K("Karies", ["Löcher", "Bakterien", "Säure", "schadet", "kaputt", "angreifen", "Loch"])],
    POOL(["Apfel", "Karotte", "Brot", "Käse", "Banane", "Gurke", "Joghurt", "Birne", "Nüsse", "Vollkornbrot", "Paprika", "Tomate", "Obst", "Gemüse", "Möhre"]),
    POOL(["Schokolade", "Bonbons", "Gummibärchen", "Lutscher", "Cola", "Kuchen", "Kekse", "Zuckerwatte", "Eis", "Süßigkeiten"]),
    [A("Wasser", ["Getränke", "Wasser und ungesüßte Getränke"])],
    [A(20, ["zwanzig"])],
    POOL(["Fußball", "Schwimmen", "Turnen", "Radfahren", "Laufen", "Tanzen", "Klettern", "Springen", "Reiten", "Tennis", "Handball", "Basketball", "Fangen", "Seilspringen", "Wandern", "Skifahren"]),
    [K("Bakterien", ["Keime", "Schmutz", "dreckig", "sauber", "Krankheitserreger", "Bazillen", "Spritzmittel", "gewaschen"])],
    [A("Es ist rosa und blutet nicht.", ["rosa", "hellrosa", "blutet nicht", "fest", "gesund", "nicht rot", "schmerzfrei"])],
    [A("Zähne putzen", ["Zähneputzen", "die Zähne putzen", "Zähne putzen", "Wasser trinken", "Mund ausspülen"])],
    [A("Wasser", ["Leitungswasser", "Mineralwasser", "ungesüßter Tee"])],
    [A("Apfel, Karotte", ["Apfel", "Karotte", "Karotte, Apfel"]), A("Cola")],
    [K("erholen", ["Energie", "ausruhen", "wach", "konzentrieren", "Kraft", "fit", "ausgeruht", "Gehirn"])],
    POOL(["Brot", "Vollkornbrot", "Milch", "Käse", "Obst", "Apfel", "Joghurt", "Müsli", "Banane", "Ei", "Gemüse", "Tee", "Wasser", "Haferflocken", "Quark", "Brötchen"]),
    [A("Zahnarzt", ["Zahnärztin", "der Zahnarzt", "die Zahnärztin"])]
  ];
  HSU["ws-69"] = [
    POOL(["fest", "flüssig", "gasförmig"]),
    [A("Eis", ["Schnee", "Hagel", "Eiswürfel"]), A("Wasser", ["Regen", "Leitungswasser"]), A("Wasserdampf", ["Dampf"])],
    [A("Es gefriert.", ["gefriert", "es wird zu Eis", "wird zu Eis", "es wird fest", "gefrieren", "es friert"])],
    [A("Sie schmelzen.", ["schmelzen", "sie werden zu Wasser", "werden flüssig", "schmilzt", "sie tauen", "tauen"])],
    [A("Es kocht und verdampft.", ["kocht", "verdampft", "es verdampft", "es siedet", "siedet", "wird zu Wasserdampf", "es kocht"])],
    [A("Verdunstung", ["verdunsten", "Verdunsten", "die Verdunstung"])],
    [K("Wasserdampf", ["kondensiert", "Kondensation", "Wasser", "abkühlt", "Tropfen", "feucht"])],
    [A("fest"), A("flüssig"), A("gasförmig")],
    [A("Er trocknet.", ["trocknet", "das Wasser verdunstet", "verdunstet", "er wird trocken", "wird trocken"])],
    [A("Es schwimmt.", ["schwimmt", "schwimmen", "es schwimmt oben"])],
    [A("Aus dem Grundwasser", ["Grundwasser", "Quellen", "aus Quellen", "Wasserwerk", "aus Seen", "Talsperren", "aus dem Wasserwerk"])],
    POOL(["Trinken", "Waschen", "Kochen", "Duschen", "Zähneputzen", "Putzen", "Gießen", "Baden", "Spülen", "Wäsche waschen", "zum Trinken", "zum Waschen", "zum Kochen"]),
    [K("abdrehen", ["ausmachen", "zudrehen", "ausschalten", "weniger", "zu", "abstellen", "sparsam", "Wasserhahn"])],
    [OPEN],
    [K("Leben", ["trinken", "überleben", "brauchen", "lebenswichtig", "Durst", "ohne Wasser"])]
  ];
  HSU["ws-70"] = [
    POOL(["Schule", "Bäckerei", "Park", "Rathaus", "Kirche", "Spielplatz", "Supermarkt", "Bahnhof", "Bücherei", "Krankenhaus", "Feuerwehr", "Schwimmbad", "Post", "Apotheke", "Kindergarten", "Marktplatz"]),
    [A("Bushaltestelle", ["Haltestelle", "eine Bushaltestelle", "Bus"])],
    [A("rund und rot", ["rund", "rot", "kreisförmig und rot", "runder roter Rand", "rot umrandet", "rot und rund"])],
    [K("Zeichen", ["Symbole", "erklärt", "Bedeutung", "erklären", "Symbol"])],
    [A("blau")],
    [A("grün")],
    POOL(["Bus", "Bahn", "Straßenbahn", "U-Bahn", "S-Bahn", "Zug", "Tram"]),
    [K("Abgase", ["Umwelt", "weniger Autos", "Luft", "CO2", "sauberer", "umweltfreundlich", "Klima"])],
    [A("Papiertonne", ["Altpapier", "Papiermüll", "blaue Tonne", "Papier"]), A("Biotonne", ["Biomüll", "Kompost", "braune Tonne", "Bio"]), A("Gelber Sack", ["gelbe Tonne", "Gelbe Tonne", "gelber Sack", "Wertstofftonne"])],
    [K("giftig", ["Schadstoffe", "Umwelt", "Sondermüll", "gefährlich", "recyceln", "Schwermetalle", "verschmutzen"])],
    [A("blau", ["blaue Tonne"]), A("braun", ["braune Tonne", "grün"])],
    [A("Feuerwehr", ["Rettungsdienst", "die Feuerwehr", "den Rettungsdienst", "Notarzt"])],
    [K("schauen", ["warten", "Autos", "anhalten", "stehen bleiben", "links und rechts", "umsehen", "achten", "Verkehr"])],
    [OPEN],
    [OPEN]
  ];
  /* HSU 3 */
  HSU["ws-71"] = [
    [A("Bodenschicht", ["Boden", "Wurzelschicht", "Moosschicht"]), A("Krautschicht"), A("Strauchschicht"), A("Baumschicht", ["Kronenschicht"])],
    POOL(["Regenwurm", "Assel", "Ameise", "Käfer", "Tausendfüßer", "Schnecke", "Spinne", "Maulwurf", "Springschwanz", "Milbe", "Ohrwurm"]),
    [K("Fuchs", ["Eule", "Marder", "Wolf", "Luchs", "Habicht", "Igel", "Spinne", "Vogel", "Schlange", "Wiesel", "Frosch"])],
    POOL(["Fisch", "Frosch", "Ente", "Libelle", "Molch", "Biber", "Wasserschnecke", "Krebs", "Schwan", "Wasserläufer", "Reiher", "Kröte", "Eisvogel"]),
    [K("Sauerstoff", ["Luft", "CO2", "Kohlendioxid", "sauber"])],
    [K("selbst", ["herstellen", "fressen", "frisst", "Nahrung", "produziert", "Sonnenlicht", "ernährt"])],
    [K("Lebensraum", ["Nährstoffe", "Tiere", "Insekten", "Boden", "Pilze", "Käfer", "zersetzt", "Nahrung", "wohnen", "leben"])],
    POOL(["Umweltverschmutzung", "Abholzung", "Müll", "Klimawandel", "Bebauung", "Straßenbau", "Luftverschmutzung", "Pestizide", "Versiegelung", "Monokulturen", "Trockenheit", "Lärm"]),
    [K("tarnen", ["Tarnung", "verstecken", "fliehen", "wegschwimmen", "Farbe", "schnell", "Flucht", "verbergen", "anpassen"])],
    [K("schützen", ["Schutz", "Arten", "Aussterben", "erhalten", "Tiere", "Pflanzen", "bedrohte"])],
    POOL(["Gänseblümchen", "Löwenzahn", "Klee", "Mohn", "Margerite", "Kornblume", "Wiesenschaumkraut", "Glockenblume", "Wegerich", "Schafgarbe", "Butterblume", "Hahnenfuß", "Gräser", "Gras"]),
    [K("krank", ["ungesund", "schadet", "schädlich", "Wasser", "verdauen", "nicht gut", "sterben", "Brot"])],
    [K("Nahrungsketten", ["vernetzt", "verbunden", "mehrere", "viele", "zusammenhängen", "Netz"])],
    [K("Müll", ["schützen", "nicht", "Pflanzen", "achten", "Wege", "Tiere", "respektieren", "pflanzen", "ruhig"])],
    [OPEN]
  ];
  HSU["ws-72"] = [
    POOL(["Batterie", "Kabel", "Lampe", "Glühlampe", "Stromquelle", "Lämpchen", "Birne", "Schalter"]),
    [A("Sie leuchtet nicht.", ["leuchtet nicht", "geht aus", "sie geht aus", "sie ist aus", "aus", "sie brennt nicht", "nichts"])],
    POOL(["Kupfer", "Metall", "Eisen", "Aluminium", "Silber", "Gold", "Wasser", "Messing", "Stahl", "Metalle"]),
    POOL(["Plastik", "Kunststoff", "Holz", "Glas", "Gummi", "Porzellan", "Keramik", "Papier", "Stoff", "Luft"]),
    [A("Nordpol"), A("Südpol")],
    [A("Sie stoßen sich ab.", ["stoßen sich ab", "abstoßen", "sie stoßen sich ab", "abgestoßen", "gehen auseinander"])],
    [A("Sie ziehen sich an.", ["ziehen sich an", "anziehen", "sie ziehen sich an", "angezogen", "haften zusammen"])],
    POOL(["Kühlschrank", "Fernseher", "Lampe", "Herd", "Waschmaschine", "Computer", "Staubsauger", "Mikrowelle", "Toaster", "Wasserkocher", "Handy", "Radio", "Spülmaschine", "Backofen", "Föhn", "Licht"]),
    [K("Stromschlag", ["Strom", "gefährlich", "lebensgefährlich", "Schlag", "verletzt", "sterben", "tödlich", "Elektroschock"])],
    POOL(["Bogenbrücke", "Balkenbrücke", "Hängebrücke", "Schrägseilbrücke", "Fachwerkbrücke", "Zugbrücke", "Steinbrücke", "Holzbrücke", "Stahlbrücke"]),
    [A("Dreieck", ["das Dreieck", "Dreiecke"])],
    [OPEN],
    POOL(["Licht ausschalten", "Licht ausmachen", "Geräte ausschalten", "Stand-by vermeiden", "Energiesparlampen", "LED", "Kühlschranktür schließen", "kürzer duschen", "Stecker ziehen", "Fernseher ausschalten", "Computer ausschalten", "Heizung runterdrehen", "nicht unnötig laufen lassen"]),
    [K("Magnet", ["Erdmagnetfeld", "Norden", "Magnetfeld", "magnetisch", "Nordpol"])],
    POOL(["Kühlschrank", "Kühlschrankmagnet", "Kompass", "Magnettafel", "Magnetverschluss", "Tasche", "Lautsprecher", "Magnetspiel", "Magnetbuchstaben", "Schrank", "Magnetwand", "Whiteboard"]),
  ];
  HSU["ws-73"] = [
    [A("Norden", ["Nord"]), A("Osten", ["Ost"]), A("Süden", ["Süd"]), A("Westen", ["West"])],
    [A("Nordosten", ["Nordost"]), A("Südosten", ["Südost"]), A("Südwesten", ["Südwest"]), A("Nordwesten", ["Nordwest"])],
    [A("Norden", ["Nord"])],
    [A("Osten", ["Ost", "im Osten"])],
    [A("Süden", ["Süd", "im Süden"])],
    [A("Westen", ["West", "im Westen"])],
    [A("Nicht ohne Seife waschen", ["Nie ohne Seife waschen", "Nicht ohne Seife waschen!", "Nie ohne Seife waschen!"])],
    [A("100 cm", ["1 m", "einen Meter", "100 cm in echt", "1 Meter"])],
    [A("Norden", ["nach Norden", "Nord"])],
    [K("Zeichen", ["Symbole", "erklärt", "Bedeutung", "erklären", "Symbol", "erläutert"])],
    [K("Höhe", ["Tiefland", "Gebirge", "hoch", "tief", "Höhen", "Berge", "Ebene", "Flachland"])],
    [A("Lech", ["der Lech", "Wertach", "die Wertach"])],
    [A("Osten", ["Ost"])],
    [OPEN],
    [A("Am Sonnenstand", ["Sonne", "Sonnenstand", "Moos an Bäumen", "mit der Sonne", "an der Sonne", "Moos", "Kirchturm", "Sterne", "Polarstern"])]
  ];
  HSU["ws-74"] = [
    [K("Zeit", ["Reihenfolge", "Ereignisse", "ordnen", "Überblick", "zeitlich", "wann", "Geschichte", "Epochen"])],
    [A("Steinzeit, Römerzeit, Mittelalter, Heute", ["Steinzeit Römerzeit Mittelalter Heute", "Steinzeit, Römerzeit, Mittelalter, heute"])],
    POOL(["Computer", "Internet", "Handy", "Tablet", "Smartboard", "Beamer", "elektrisches Licht", "Heizung", "Kugelschreiber", "Füller", "Schultaschen", "Turnhalle", "Zentralheizung", "Strom"]),
    [A("Jagen und Sammeln", ["durch Jagen und Sammeln", "jagen und sammeln", "sie jagten und sammelten", "Jäger und Sammler", "durch die Jagd"])],
    [OPEN],
    [K("geschrieben", ["Gegenstand", "Schrift", "Text", "Ding", "Briefe", "Urkunden", "Werkzeug", "schriftlich"])],
    [A("Mit Griffel und Schiefertafel", ["Griffel", "Schiefertafel", "mit dem Griffel", "Feder", "mit Feder und Tinte", "Federkiel", "Tinte und Feder"])],
    [K("Vergangenheit", ["früher", "Geschichte", "zeigen", "erfahren", "Informationen", "Leben", "Zeitzeugen", "Quellen", "erzählen"])],
    POOL(["Schmied", "Schuster", "Wagner", "Küfer", "Böttcher", "Schneider", "Gerber", "Müller", "Seiler", "Töpfer", "Sattler", "Zimmermann", "Bäcker", "Weber", "Schreiner", "Stellmacher"]),
    [A("Mit der Kutsche", ["Kutsche", "Pferdekutsche", "zu Fuß", "mit dem Pferd", "Pferd", "Eisenbahn", "mit der Eisenbahn", "Zug", "mit dem Zug", "Schiff", "mit dem Schiff", "Postkutsche"])],
    [OPEN],
    POOL(["Mauern", "Burgmauern", "Graben", "Wassergraben", "Burggraben", "Zugbrücke", "Türme", "Wachtürme", "Stadtmauer", "Tore", "Burgtor", "Wall", "Zinnen", "Wachen", "Ritter"]),
    [K("Generation", ["Eltern", "Großeltern", "Altersgruppe", "Menschen", "geboren", "Familie", "gleichaltrig", "Nachkommen", "Vorfahren"])],
    [OPEN],
    [K("erhalten", ["Geschichte", "schützen", "bewahren", "Denkmalschutz", "Vergangenheit", "Kultur", "wertvoll", "zerstört", "Erinnerung"])]
  ];
  HSU["ws-75"] = [
    [A("112")],
    [A("110")],
    [A("Wo ist es passiert?", ["Wo?", "Wo"]), A("Was ist passiert?", ["Was?", "Was"]), A("Wie viele Verletzte?", ["Wie viele?", "Wie viele", "Wie viele Verletzte"]), A("Welche Verletzungen?", ["Welche?", "Welche", "Welche Verletzungen"]), A("Warten auf Rückfragen", ["Warten", "Warten!", "Warten auf Rückfragen!"])],
    [K("Rückfragen", ["auflegen", "Leitstelle", "nachfragen", "Fragen", "warten", "weitere", "Hilfe"])],
    [K("reinigen", ["säubern", "waschen", "Pflaster", "trösten", "desinfizieren", "Verband", "sauber", "kühlen", "Erwachsene"])],
    POOL(["Pflaster", "Verband", "Mullbinde", "Desinfektionsmittel", "Schere", "Verbandpäckchen", "Dreiecktuch", "Rettungsdecke", "Handschuhe", "Wundkompresse", "Heftpflaster", "Verbandtuch", "Kompresse"]),
    [A("Mit kaltem Wasser kühlen.", ["kühlen", "mit Wasser kühlen", "kaltes Wasser", "unter kaltes Wasser halten", "mit kaltem Wasser kühlen", "Wasser"])],
    [K("helfen", ["klar denken", "ruhig", "überlegen", "richtig", "Panik", "beruhigen", "nachdenken", "konzentrieren"])],
    [A("Wenn die Person bewusstlos ist, aber atmet.", ["bewusstlos", "bewusstlos aber atmet", "wenn jemand bewusstlos ist", "bei Bewusstlosigkeit", "ohnmächtig", "bewusstlos und atmet"])],
    POOL(["Sonnencreme", "Kopfbedeckung", "Hut", "Mütze", "Schatten", "viel trinken", "Wasser trinken", "Sonnenbrille", "leichte Kleidung", "Sonnenschutz", "Kappe", "nicht in die Mittagssonne"]),
    [A("Nein sagen und weglaufen.", ["weglaufen", "nein sagen", "Hilfe holen", "laut schreien", "zu Erwachsenen gehen", "nicht mitgehen", "Nein", "schreien", "weggehen", "Eltern erzählen"])],
    POOL(["nicht allein schwimmen", "nicht ins Wasser springen wenn man überhitzt ist", "nicht zu weit hinausschwimmen", "aufpassen", "nicht schubsen", "Regeln beachten", "Badeaufsicht", "nicht mit vollem Magen schwimmen", "nur schwimmen wenn man schwimmen kann", "nie ohne Aufsicht", "nicht untertauchen", "langsam ins Wasser gehen", "Schwimmflügel", "nicht kopfüber springen"]),
    [K("schwitzen", ["Flüssigkeit", "Wasser", "Durst", "verliert", "austrocknen", "ausgleichen", "trinken"])],
    [A("Das Haus verlassen und die Feuerwehr rufen.", ["Haus verlassen", "rausgehen", "nach draußen gehen", "Erwachsene wecken", "Feuerwehr rufen", "112 anrufen", "nach draußen", "raus", "Eltern wecken", "Wohnung verlassen"])],
    [OPEN]
  ];
  /* HSU 4 */
  HSU["ws-76"] = [
    [A("Bürgermeister", ["Bürgermeisterin", "der Bürgermeister", "die Bürgermeisterin", "Oberbürgermeister"])],
    [K("niemand", ["keiner", "geheim", "sieht", "weiß", "erfährt", "anonym", "unbeobachtet"])],
    POOL(["Recht auf Bildung", "Recht auf Schutz", "Recht auf Gesundheit", "Recht auf Spiel", "Recht auf Meinungsfreiheit", "Recht auf Familie", "Recht auf Nahrung", "Recht auf Gleichheit", "Recht auf Privatsphäre", "Recht auf Freizeit", "Bildung", "Schutz", "Gesundheit", "Spiel", "Meinungsfreiheit", "Freizeit"]),
    [K("einigen", ["Einigung", "nachgeben", "beide", "Lösung", "Kompromiss", "entgegenkommen", "Mittelweg", "einigt"])],
    [A("Klassensprecher wählen", ["Klassensprecher", "Klassenrat", "Schülersprecher", "durch Wahlen", "Schülermitverwaltung", "SMV", "Klassensprecherwahl", "Kinderkonferenz"])],
    POOL(["Schulen", "Straßen", "Feuerwehr", "Kindergärten", "Müllabfuhr", "Wasserversorgung", "Bücherei", "Schwimmbad", "Spielplätze", "Straßenbau", "Öffentlicher Nahverkehr", "Parks", "Kanalisation", "Bibliothek"]),
    [K("freiwillig", ["ohne Bezahlung", "unbezahlt", "ehrenamtlich", "kostenlos", "Freizeit", "Feuerwehr", "Verein", "helfen"])],
    [A("Glascontainer", ["Altglas", "Glas", "Glascontainer."]), A("Biotonne", ["Biomüll", "Kompost", "Bio"]), A("Papiertonne", ["Altpapier", "Papier", "blaue Tonne"])],
    POOL(["Plastikverpackungen", "Joghurtbecher", "Dosen", "Getränkekartons", "Plastik", "Folien", "Tetra Pak", "Konservendosen", "Plastiktüten", "Verpackungen", "Milchverpackung", "Shampooflasche", "Aluschalen"]),
    [K("recyceln", ["Rohstoffe", "wiederverwerten", "Umwelt", "Recycling", "wiederverwenden", "Energie", "Ressourcen", "Müll"])],
    [A("Wertstoffhof", ["Recyclinghof", "beim Wertstoffhof", "Schadstoffmobil", "Sperrmüllabholung", "Sammelstelle", "Recyclinghof."])],
    [K("Sicherheit", ["sehen", "gesehen", "bremsen", "sicher", "Unfall", "dunkel", "sichtbar", "Schutz"])],
    [A("Umschauen", ["nach hinten schauen", "umsehen", "Schulterblick", "nach hinten sehen"]), A("Handzeichen geben", ["Handzeichen", "links anzeigen", "Arm ausstrecken", "Zeichen geben", "einordnen", "links einordnen"])],
    [K("Gemeinschaft", ["zusammen", "Freunde", "gemeinsam", "treffen", "Zusammenhalt", "miteinander", "Gemeinschaft."])],
    [OPEN]
  ];
  HSU["ws-77"] = [
    [A("München")],
    [A(7, ["sieben"])],
    [A("Schwaben", ["Regierungsbezirk Schwaben"])],
    POOL(["Donau", "Main", "Isar", "Lech", "Inn", "Iller", "Salzach", "Wertach", "Altmühl", "Naab", "Regen", "Amper", "Loisach", "Pegnitz", "Regnitz"]),
    [A("Zugspitze", ["die Zugspitze"])],
    POOL(["Chiemsee", "Starnberger See", "Ammersee", "Bodensee", "Tegernsee", "Königssee", "Walchensee", "Eibsee", "Staffelsee", "Forggensee", "Kochelsee", "Wörthsee", "Schliersee"]),
    POOL(["Österreich", "Tschechien", "Schweiz", "Baden-Württemberg", "Hessen", "Thüringen", "Sachsen"]),
    [A("weiß und blau", ["blau und weiß", "weiß-blau", "blau-weiß", "blau, weiß"])],
    POOL(["Nürnberg", "Augsburg", "Regensburg", "Würzburg", "Ingolstadt", "Fürth", "Erlangen", "Bamberg", "Bayreuth", "Passau", "Rosenheim", "Landshut", "Kempten", "Schweinfurt", "Aschaffenburg", "Straubing"]),
    [A("Bayerischer Wald", ["der Bayerische Wald", "Bayerische Wald"])],
    [A("Schwarzes Meer", ["ins Schwarze Meer", "in das Schwarze Meer"])],
    [A("Schloss Neuschwanstein", ["Neuschwanstein", "Schloss Nymphenburg", "Nymphenburg", "Schloss Linderhof", "Residenz", "Walhalla", "Schloss Herrenchiemsee", "Frauenkirche"])],
    POOL(["Wandern", "Skifahren", "Natur", "Berge", "Aussicht", "Landschaft", "Wintersport", "Klettern", "frische Luft", "Seen", "Schlösser", "Erholung", "Rodeln", "Bergsteigen", "schöne Landschaft", "Urlaub"]),
    [OPEN],
    [A("Oktoberfest", ["Maibaum", "Almabtrieb", "Leonhardifahrt", "Schäfflertanz", "Kirchweih", "Tracht", "Volksfest", "Christkindlesmarkt", "Fasching"])]
  ];
  HSU["ws-78"] = [
    [A("Verdunstung", ["verdunsten", "Sonne"]), A("Wolkenbildung", ["Kondensation", "Wolken"]), A("Niederschlag", ["Regen", "Schnee"]), A("Versickerung", ["Sammlung", "Grundwasser", "Abfluss", "zurück ins Meer", "Sammeln"])],
    [K("fest", ["flüssig", "gasförmig"])],
    [A("0 °C", ["0", "null Grad", "0 Grad"]), A("100 °C", ["100", "hundert Grad", "100 Grad"])],
    [K("flüssig", ["Wassertropfen", "Wasser", "Tropfen", "kondensiert", "Wolken", "abkühlt", "verflüssigt"])],
    [K("Wetter", ["Klima", "langfristig", "lange", "Zeitraum", "kurzfristig", "Jahre", "30"])],
    [K("Wasserdampf", ["Dampf", "gasförmig", "aufsteigt", "verdunstet", "Luft", "steigt"])],
    POOL(["Sonne", "Sonnenenergie", "Wind", "Windenergie", "Wasser", "Wasserkraft", "Biomasse", "Erdwärme", "Geothermie", "Solarenergie"]),
    POOL(["Treibhausgase", "CO2", "Kohlendioxid", "Abgase", "Verbrennung", "fossile Brennstoffe", "Kohle", "Erdöl", "Abholzung", "Industrie", "Verkehr", "Methan", "Viehzucht", "Treibhauseffekt"]),
    POOL(["Gletscher schmelzen", "Meeresspiegel steigt", "Überschwemmungen", "Dürren", "Hitzewellen", "Unwetter", "Artensterben", "Extremwetter", "Stürme", "Waldbrände", "Ernteausfälle", "Trockenheit", "Eis schmilzt", "Hochwasser"]),
    POOL(["Müll trennen", "Fahrrad fahren", "Energie sparen", "Wasser sparen", "recyceln", "weniger Plastik", "Bus fahren", "zu Fuß gehen", "regional kaufen", "saisonal kaufen", "Licht ausschalten", "Strom sparen", "Reparieren", "Mehrweg", "Stoffbeutel", "weniger Fleisch", "Recycling"]),
    [K("wiederverwerten", ["wiederverwerten.", "wiederverwertet", "Rohstoffe", "wiederverwenden", "neu", "Recycling", "Müll", "aufbereiten", "Wertstoffe"])],
    [K("gereinigt", ["reinigen", "geklärt", "sauber", "Reinigung", "gefiltert", "Klärung", "Schmutz", "klären"])],
    [K("Leben", ["knapp", "wenig", "trinken", "lebenswichtig", "begrenzt", "nicht unendlich", "brauchen", "wertvoll", "sauber"])],
    [A("fest"), A("gasförmig", ["flüssig"]), A("flüssig")],
    [OPEN]
  ];
  HSU["ws-79"] = [
    POOL(["Lichtenergie", "Wärmeenergie", "Bewegungsenergie", "elektrische Energie", "chemische Energie", "Schallenergie", "Sonnenenergie", "Kernenergie", "Lageenergie", "Windenergie", "Strom"]),
    [K("erneuerbar", ["erneuern", "aufgebraucht", "endlich", "unendlich", "nachwachsen", "Kohle", "Sonne", "fossile", "regenerativ", "begrenzt", "unbegrenzt"])],
    POOL(["Kohle", "Erdöl", "Erdgas", "Braunkohle", "Steinkohle", "Öl", "Torf"]),
    [A("Sie wird in elektrische Energie umgewandelt.", ["umgewandelt", "Strom", "in Strom umgewandelt", "elektrische Energie", "in elektrische Energie", "Strom erzeugen", "wird zu Strom", "elektrisch"])],
    POOL(["Buchdruck", "Dampfmaschine", "Telefon", "Auto", "Glühbirne", "Rad", "Flugzeug", "Computer", "Internet", "Eisenbahn", "Fernsehen", "Elektrizität", "Schrift", "Feuer"]),
    [A("Mit Briefen", ["Briefe", "per Brief", "Boten", "mit Boten", "Post", "Brieftauben", "Rauchzeichen", "Telegramm", "per Post", "reitende Boten", "Postkutsche"])],
    [A("Johannes Gutenberg", ["Gutenberg"])],
    [K("Vorteil", ["Nachteil", "erreichbar", "kommunizieren", "schnell", "süchtig", "ablenkt", "Informationen", "Kontakt", "Fotos", "abhängig"])],
    POOL(["Licht ausschalten", "Heizung runterdrehen", "Stoßlüften", "Geräte ausschalten", "Stand-by vermeiden", "Pullover anziehen", "Fenster schließen", "LED", "Stecker ziehen", "nicht kippen", "Energiesparen", "Computer ausschalten"]),
    [K("digital", ["Computer", "digitale", "Technik", "elektronisch", "Internet", "Tablets", "umgestellt", "Digitalisierung."])],
    [K("isoliert", ["Isolierung", "Stromschlag", "schützt", "Schutz", "Nichtleiter", "Sicherheit", "Strom", "Isolator", "gefährlich"])],
    [A("Buchdruck", ["Auto", "MP3", "Röntgen", "Aspirin", "Dieselmotor", "Ottomotor", "Computer", "Luftschiff", "Zeppelin", "Telefon", "Kühlschrank", "Fax", "Draisine", "Laufrad", "Taschenrechner", "Jeans"])],
    [K("Licht", ["undurchsichtig", "blockiert", "verdeckt", "dahinter", "Schatten", "aufhält", "abhält", "dunkel"])],
    [OPEN],
    [OPEN]
  ];
  HSU["ws-80"] = [
    POOL(["Strom", "elektrisches Licht", "Auto", "Autos", "Flugzeug", "Flugzeuge", "Internet", "Computer", "Telefon", "Waschmaschine", "Kühlschrank", "Fernsehen", "Handy", "Eisenbahn", "Heizung", "Medizin", "Maschinen"]),
    [A("Mit Kerzen", ["Kerzen", "Öllampen", "Petroleumlampen", "Gaslampen", "mit Öllampen", "Fackeln", "Ki span", "Kienspan", "Petroleum", "Öl"])],
    POOL(["Einlegen", "Räuchern", "Trocknen", "Pökeln", "Einkochen", "Einmachen", "Salzen", "Dörren", "Einsalzen", "Eiskeller", "Keller", "Fermentieren", "Einwecken"]),
    POOL(["früher Schiefertafel", "heute Computer", "früher Prügelstrafe", "heute freundlicher", "früher weniger Fächer", "früher andere Kleidung", "heute Tablets", "früher Griffel", "früher getrennt nach Jungen und Mädchen", "heute Smartboard", "früher streng", "heute mehr Rechte", "früher Rohrstock", "heute Internet", "früher Frontalunterricht", "Schiefertafel", "Computer", "Tablets"]),
    [K("schneller", ["leichter", "Maschinen", "weniger Menschen", "effizienter", "Traktor", "mehr", "erleichtert", "weniger Arbeit", "ersetzt"])],
    POOL(["Fangen", "Verstecken", "Murmeln", "Hüpfspiele", "Kreisel", "Reifentreiben", "Seilspringen", "Ballspiele", "Puppen", "Brettspiele", "Himmel und Hölle", "Draußen spielen", "Blindekuh", "Gummitwist", "Kreisspiele", "Holzpferde", "Murmelspiel", "Fangspiele"]),
    POOL(["Schmied", "Schuster", "Wagner", "Küfer", "Schneider", "Gerber", "Müller", "Seiler", "Töpfer", "Sattler", "Zimmermann", "Bäcker", "Weber", "Schreiner", "Stellmacher", "Böttcher"]),
    [K("heute", ["früher", "Kutsche", "Auto", "Pferd", "Flugzeug", "Zug", "Eisenbahn", "zu Fuß", "Fahrrad"])],
    [K("Vergangenheit", ["Geschichte", "früher", "zeigen", "bewahren", "erhalten", "Erinnerung", "Leben", "Gegenstände", "lernen"])],
    [A("Mit der Hand", ["von Hand", "am Bach", "im Fluss", "mit Waschbrett", "Waschbrett", "im Waschzuber", "mit Seife und Waschbrett", "per Hand", "am Brunnen", "Waschtag"])],
    [K("Römer", ["römisch", "Augusta", "Fugger", "Fuggerei", "gegründet", "Augsburg", "Handel", "Weber", "Reichsstadt", "1548", "15 v. Chr"])],
    [K("Hand", ["Maschine", "Maschinen", "Fabrik", "Massenproduktion", "einzeln", "handgemacht", "Serie", "viele", "Fließband"])],
    [A("Vorteil: moderne Medizin", ["Medizin", "Technik", "Strom", "Internet", "Komfort", "Maschinen", "Bildung", "Reisen", "Kommunikation"]), A("Nachteil: Umweltverschmutzung", ["Umweltverschmutzung", "Stress", "Klimawandel", "Müll", "Hektik", "Abgase", "Medienkonsum", "weniger Natur", "Lärm", "Plastik"])],
    [OPEN],
    [OPEN]
  ];

  function hsuStructured(w, keys) {
    return w.tasks.map(function (t, idx) {
      var n = (t.match(/___+/g) || []).length;
      var k = keys[idx] || [];
      if (n === 0) return { title: "Aufgabe " + (idx + 1), items: [{ parts: [t, ""], blanks: [k[0] || OPEN] }] };
      var parts = t.split(/___+/g);
      var blanks = [];
      for (var b = 0; b < n; b++) blanks.push(k[b] || OPEN);
      return { title: "Aufgabe " + (idx + 1), items: [{ parts: parts, blanks: blanks }] };
    });
  }
  var RENAME = {
    "Translate into German:": "Wortschatz: Übersetze ins Deutsche.",
    "Translate into English:": "Wortschatz: Übersetze ins Englische.",
    "Missing letter:": "Wortschatz: Setze den fehlenden Buchstaben ein.",
    "Put the letters in order:": "Wortschatz: Bringe die Buchstaben in die richtige Reihenfolge.",
    "Finish the word:": "Wortschatz: Ergänze das Wort.",
    "Copy the word:": "Wortschatz: Schreibe das Wort ab.",
    "Write the correct word:": "Wortschatz: Schreibe das richtig geschriebene Wort.",
    "Count the letters:": "Wortschatz: Wie viele Buchstaben hat das Wort?",
    "Say it and write it twice:": "Wortschatz: Sprich das Wort und schreibe es zweimal.",
    "First and last letter:": "Wortschatz: Schreibe den ersten und den letzten Buchstaben."
  };
  function renameGenericTitles(w) {
    (w.structured || []).forEach(function (b, i) {
      var t = String(b.title || "").trim();
      if (RENAME[t]) {
        b.title = RENAME[t];
        if (w.tasks && w.tasks[i] != null) w.tasks[i] = String(w.tasks[i]).replace(t, RENAME[t]);
      }
    });
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  /* Large numbers: accept the answer with or without the German thousands dot (624.134 = 624134). */
  function addThousandAlts(w) {
    (w.structured || []).forEach(function (b) {
      (b.items || []).forEach(function (it) {
        (it.blanks || []).forEach(function (bl) {
          if (!bl || bl.type === "open" || bl.answer == null) return;
          var a = String(bl.answer), extra = null;
          if (/^\d{4,}$/.test(a)) extra = a.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
          else if (/^\d{1,3}(\.\d{3})+$/.test(a)) extra = a.replace(/\./g, "");
          if (extra && extra !== a) { bl.alt = bl.alt || []; if (bl.alt.indexOf(extra) < 0) bl.alt.push(extra); }
        });
      });
    });
  }
  function apply() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsNewSheetsAdded) return false;
    if (arr.__lsGrades234Fixed) return true;
    arr.forEach(function (w) {
      var g = Number(w.g);
      if (!(g >= 2 && g <= 4)) return;
      if (FIX[w.id]) {
        w.structured = clone(FIX[w.id]);
        w.tasks = w.structured.map(taskText);
      } else if (HSU[w.id] && w.s === "HSU") {
        w.structured = hsuStructured(w, HSU[w.id]);
      }
      if (ADD[w.id] && w.structured) {
        var extra = clone(ADD[w.id]);
        w.structured = w.structured.concat(extra);
        w.tasks = (w.tasks || []).concat(extra.map(taskText));
      }
      if (w.id === "ws-96" && w.structured) {
        /* Existing task used 1.234.567, above the Grade 4 range up to 1.000.000. */
        w.structured.forEach(function (b) { b.items.forEach(function (it) { it.parts = it.parts.map(function (p) { return p.replace("Ein Land hat 1234567 Einwohner. 234567 ziehen weg. Wie viele Einwohner bleiben?", "Ein Land hat 987654 Einwohner. 234567 ziehen weg. Wie viele Einwohner bleiben?"); }); it.blanks.forEach(function (bl) { if (String(bl.answer) === "1000000" && it.parts.join(" ").indexOf("987654") >= 0) { bl.answer = "753087"; bl.alt = ["753.087"]; } }); }); });
        w.tasks = w.structured.map(taskText);
      }
      renameGenericTitles(w);
      addThousandAlts(w);
    });
    try { Object.defineProperty(arr, "__lsGrades234Fixed", { value: true }); } catch (_) { arr.__lsGrades234Fixed = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!apply()) {
    var n = 0;
    var t = setInterval(function () { if (apply() || ++n > 200) clearInterval(t); }, 50);
  }
  window.LS_GRADES234_FIX = { FIX: FIX, ADD: ADD, HSU: HSU };

  /* ===== ATH-9 audit fixes: remove repeated exercises (within a sheet and across sheets) ===== */
  function lsAuditPatch() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsGrade1Fixed || !arr.__lsGrades234Fixed) return false;
    if (arr.__lsAuditPatched) return true;
    var byId = {};
    arr.forEach(function (w) { byId[w.id] = w; });
    var touched = {};
    function rep(id, at, parts, answers, alts) {
      var w = byId[id];
      if (!w || !w.structured) return;
      var p = at.split("."), b = w.structured[+p[0] - 1];
      if (!b || !b.items[+p[1] - 1]) return;
      var it = b.items[+p[1] - 1];
      it.parts = parts.slice();
      it.blanks = answers.map(function (a, i) { var o = { answer: String(a) }; if (alts && alts[i] && alts[i].length) o.alt = alts[i].slice(); return o; });
      touched[id] = true;
    }
    function title(id, bi, t) { var w = byId[id]; if (w && w.structured[bi - 1]) { w.structured[bi - 1].title = t; touched[id] = true; } }
    var AR = " \u2192 ", A3 = [" \u2192 ", "", ""];
    function one(id, at, text, ans, alt) { rep(id, at, [text + AR, ""], [ans], alt ? [alt] : null); }

    /* ---------- Mathe ---------- */
    one("ws-85", "7.1", "Das Gegenteil von oben ist", "unten");
    one("ws-93", "7.1", "20", "XX");
    one("ws-93", "7.2", "70", "LXX");
    rep("ws-94", "2.1", ["Von 8:10 Uhr bis 8:35 Uhr" + AR, " Minuten"], ["25"]);
    rep("ws-94", "2.2", ["Von 9:20 Uhr bis 10:05 Uhr" + AR, " Minuten"], ["45"]);
    rep("ws-94", "2.3", ["Von 10:10 Uhr bis 11:25 Uhr" + AR, " Minuten"], ["75"]);
    rep("ws-94", "2.5", ["Von 7:35 Uhr bis 8:00 Uhr" + AR, " Minuten"], ["25"]);
    rep("ws-94", "10.2", ["4 Stunden = ", " Minuten"], ["240"]);
    title("ws-97", 7, "Multipliziere schriftlich: weitere Aufgaben mit einstelliger Zahl.");
    rep("ws-97", "7.1", ["789 \u00b7 6 = ", ""], ["4734"], [["4.734"]]);
    rep("ws-97", "7.2", ["654 \u00b7 8 = ", ""], ["5232"], [["5.232"]]);
    rep("ws-97", "7.3", ["907 \u00b7 4 = ", ""], ["3628"], [["3.628"]]);
    rep("ws-97", "7.4", ["518 \u00b7 9 = ", ""], ["4662"], [["4.662"]]);
    rep("ws-97", "7.5", ["376 \u00b7 5 = ", ""], ["1880"], [["1.880"]]);
    title("ws-97", 8, "Multipliziere schriftlich: weitere Aufgaben mit zweistelliger Zahl.");
    rep("ws-97", "8.1", ["312 \u00b7 14 = ", ""], ["4368"], [["4.368"]]);
    rep("ws-97", "8.2", ["425 \u00b7 16 = ", ""], ["6800"], [["6.800"]]);
    rep("ws-97", "8.3", ["508 \u00b7 23 = ", ""], ["11684"], [["11.684"]]);
    rep("ws-97", "8.4", ["617 \u00b7 25 = ", ""], ["15425"], [["15.425"]]);
    title("ws-97", 9, "Multipliziere mit Zehnerzahlen: weitere Aufgaben.");
    rep("ws-97", "9.1", ["246 \u00b7 30 = ", ""], ["7380"], [["7.380"]]);
    rep("ws-97", "9.2", ["315 \u00b7 40 = ", ""], ["12600"], [["12.600"]]);
    rep("ws-97", "9.3", ["428 \u00b7 50 = ", ""], ["21400"], [["21.400"]]);
    rep("ws-97", "9.4", ["509 \u00b7 70 = ", ""], ["35630"], [["35.630"]]);
    title("ws-97", 10, "Mache die Probe zur Malaufgabe.");
    rep("ws-97", "10.1", ["789 \u00b7 6 = 4.734, Probe: 4.734 : ", " = 789"], ["6"]);
    rep("ws-97", "10.2", ["425 \u00b7 16 = 6.800, Probe: 6.800 : ", " = 425"], ["16"]);
    rep("ws-97", "10.3", ["315 \u00b7 40 = 12.600, Probe: 12.600 : ", " = 315"], ["40"]);
    title("ws-100", 7, "Diagramme lesen: B\u00fccher pro Monat. Mai 8, Juni 14, Juli 11, August 5.");
    one("ws-100", "7.1", "In welchem Monat wurden die meisten B\u00fccher gelesen?", "Juni");
    one("ws-100", "7.2", "Wie viele B\u00fccher wurden im Mai und August zusammen gelesen?", "13");
    one("ws-100", "7.3", "Wie viele B\u00fccher wurden insgesamt gelesen?", "38");

    /* ---------- Deutsch ---------- */
        rep("ws-26", "1.1", ["", " Tisch"], ["der"]);
    rep("ws-26", "1.2", ["", " Lampe"], ["die"]);
    rep("ws-26", "1.6", ["", " Buch"], ["das"]);
    one("ws-28", "9.4", "Hant / Hand", "Hand");
    one("ws-28", "9.5", "Hunt / Hund", "Hund");
    one("ws-32", "2.1", "Ja_e", "Jacke");
    one("ws-32", "2.2", "De_e", "Decke");
    one("ws-32", "2.4", "Pa_en", "Packen", ["packen"]);
    one("ws-109", "6.1", "Hant / Hand", "Hand");
    one("ws-113", "5.3", "Schif / Schiff", "Schiff");
    one("ws-101", "9.5", "Baum \u2013 Traum", "ja");
    one("ws-103", "7.1", "Banane", "3");
    one("ws-103", "7.1", "Tomate", "3");
    one("ws-103", "7.2", "Blume", "2");
    one("ws-103", "7.3", "Elefant", "3");
    one("ws-103", "7.3", "Schmetterling", "3");
    one("ws-103", "7.5", "Auto", "3");
    one("ws-103", "7.5", "Igel", "2");
    rep("ws-107", "9.2", ["Sonne + Blume " + AR + " die ", ""], ["Sonnenblume"]);
    rep("ws-109", "5.1", ["Tag " + AR + " die ", ""], ["Tage"]);
        rep("ws-109", "5.2", ["Land " + AR + " die ", ""], ["L\u00e4nder"]);
    rep("ws-109", "5.3", ["Pferd " + AR + " die ", ""], ["Pferde"]);
    rep("ws-109", "5.4", ["Rad " + AR + " die ", ""], ["R\u00e4der"]);
    rep("ws-109", "5.6", ["Lied " + AR + " die ", ""], ["Lieder"]);
    rep("ws-109", "5.7", ["Sieb " + AR + " die ", ""], ["Siebe"]);
        rep("ws-109", "5.8", ["Kalb " + AR + " die ", ""], ["K\u00e4lber"]);
        rep("ws-109", "10.1", ["Hand " + AR + " die ", ""], ["H\u00e4nde"]);
    one("ws-109", "7.2", "Pfer_", "Pferd");
    one("ws-109", "7.2", "Ra_ (die R\u00e4der)", "Rad");
    one("ws-109", "7.3", "Hun_", "Hund");
    one("ws-109", "7.3", "Hem_ (die Hemden)", "Hemd");
    one("ws-109", "8.1", "Ber_", "Berg");
    one("ws-109", "8.1", "K\u00f6ni_ (die K\u00f6nige)", "K\u00f6nig");
    one("ws-109", "8.2", "star_", "stark");
    one("ws-109", "8.2", "kran_ (kr\u00e4nker)", "krank");
    one("ws-109", "8.3", "We_", "Weg");
    one("ws-109", "8.3", "Ber_", "Berg");
    one("ws-109", "8.3", "Zwe_ (die Zweige)", "Zweig");
    one("ws-109", "8.4", "Wer_", "Werk");
    one("ws-109", "8.4", "Rin_ (die Ringe)", "Ring");
    one("ws-110", "8.6", "B_t", "Boot");
    one("ws-110", "8.6", "S__l", "Saal", ["Saal"]);
    one("ws-110", "9.1", "Biene / Bine", "Biene");
    one("ws-110", "9.1", "vier / fier", "vier");
    one("ws-110", "9.4", "Uhr / Ur", "Uhr");
    one("ws-110", "9.4", "fahren / faren", "fahren");
    one("ws-111", "9.1", "spielen", "gespielt");
    one("ws-111", "9.1", "machen", "gemacht");
    one("ws-111", "9.5", "lachen", "gelacht");
    one("ws-111", "9.5", "kochen", "gekocht");
    one("ws-112", "7.4", "Blume", "Nomen");
    one("ws-112", "7.4", "Schule", "Nomen");
    one("ws-112", "7.6", "schnell", "Adjektiv");
    one("ws-112", "7.6", "langsam", "Adjektiv");
    one("ws-113", "10.1", "Kaze / Katze", "Katze");
    one("ws-113", "10.1", "Schif / Schiff", "Schiff");
    one("ws-113", "10.4", "Waser / Wasser", "Wasser");
    one("ws-113", "10.4", "Role / Rolle", "Rolle");
    rep("ws-115", "9.1", ["B\u00e4ume " + AR + " der ", ""], ["Baum"]);
    rep("ws-115", "9.1", ["B\u00e4cker " + AR + " ", ""], ["backen"]);
    rep("ws-115", "9.2", ["H\u00e4user " + AR + " das ", ""], ["Haus"]);
    rep("ws-115", "9.2", ["L\u00e4nder " + AR + " das ", ""], ["Land"]);
    rep("ws-115", "9.3", ["M\u00e4use " + AR + " die ", ""], ["Maus"]);
    rep("ws-115", "9.3", ["Tr\u00e4ume " + AR + " der ", ""], ["Traum"]);
    one("ws-116", "9.1", "ich spiele", "Pr\u00e4sens", ["Gegenwart"]);
    one("ws-116", "9.1", "du lachst", "Pr\u00e4sens", ["Gegenwart"]);
    one("ws-116", "9.2", "ich spielte", "Pr\u00e4teritum", ["1. Vergangenheit"]);
    one("ws-116", "9.2", "wir gingen", "Pr\u00e4teritum", ["1. Vergangenheit"]);
    one("ws-116", "9.3", "ich habe gespielt", "Perfekt", ["2. Vergangenheit"]);
    one("ws-116", "9.3", "sie hat gelacht", "Perfekt", ["2. Vergangenheit"]);
    one("ws-116", "9.4", "ich werde spielen", "Futur", ["Zukunft"]);
    one("ws-116", "9.4", "wir werden kommen", "Futur", ["Zukunft"]);
    one("ws-117", "7.1", "\u201eDer Hund\u201c bellt laut.", "Subjekt");
    one("ws-117", "7.1", "\u201eDie Katze\u201c schl\u00e4ft.", "Subjekt");
    one("ws-117", "7.2", "Der Hund \u201ebellt\u201c laut.", "Pr\u00e4dikat");
    one("ws-117", "7.2", "Die Katze \u201eschl\u00e4ft\u201c.", "Pr\u00e4dikat");
    one("ws-119", "10.1", "Ich mag Hunde Katzen und Pferde.", "1");
    one("ws-119", "10.1", "Im Garten wachsen Rosen Tulpen und Nelken.", "2");
    one("ws-120", "10.2", "gl\u00fccklich", "ungl\u00fccklich");
    one("ws-120", "10.2", "geduldig", "ungeduldig");
    one("ws-120", "10.3", "m\u00f6glich", "unm\u00f6glich");
    one("ws-120", "10.3", "ordentlich", "unordentlich");
    one("ws-120", "10.4", "freundlich", "unfreundlich");
    one("ws-120", "10.4", "ruhig", "unruhig");

    /* ---------- Englisch ---------- */
    rep("ws-46", "4.1", ["seven" + AR, ""], ["7"]);
    rep("ws-46", "4.1", ["eight" + AR, ""], ["8"]);
    rep("ws-46", "4.2", ["twelve" + AR, ""], ["12"]);
    rep("ws-46", "4.2", ["eleven" + AR, ""], ["11"]);
    rep("ws-46", "4.3", ["twenty" + AR, ""], ["20"]);
    rep("ws-46", "4.3", ["sixteen" + AR, ""], ["16"]);
    rep("ws-46", "4.5", ["three" + AR, ""], ["3"]);
    rep("ws-46", "4.5", ["nineteen" + AR, ""], ["19"]);
    rep("ws-46", "6.3", ["A: Hello! B: ", "!"], ["Hello"], [["Hi"]]);
    rep("ws-46", "6.3", ["A: Good morning! B: Good ", "!"], ["morning"]);
    one("ws-47", "3.1", "apple", "food");
    one("ws-47", "3.1", "banana", "food");
    one("ws-47", "3.2", "milk", "drink");
    one("ws-47", "3.2", "tea", "drink");
    one("ws-47", "3.3", "bread", "food");
    one("ws-47", "3.3", "cake", "food");
    one("ws-47", "3.4", "juice", "drink");
    one("ws-47", "3.4", "orange juice", "drink");
    one("ws-47", "3.5", "water", "drink");
    one("ws-47", "3.5", "egg", "food");
    rep("ws-51", "5.1", ["A bird can ", "."], ["fly"]);
    rep("ws-51", "5.2", ["A fish can ", "."], ["swim"]);
    rep("ws-51", "5.1", ["A horse can ", "."], ["run"]);
    rep("ws-51", "5.2", ["A monkey can ", "."], ["climb"]);
    one("ws-56", "2.1", "K\u00fcche", "kitchen");
    one("ws-56", "2.1", "Kinderzimmer", "children's room", ["kids' room", "nursery"]);
    one("ws-56", "2.2", "Badezimmer", "bathroom");
    one("ws-56", "2.2", "Flur", "hall", ["hallway", "corridor"]);
    one("ws-56", "2.3", "Schlafzimmer", "bedroom");
    one("ws-56", "2.3", "Esszimmer", "dining room");
    one("ws-56", "2.4", "Wohnzimmer", "living room");
    one("ws-56", "2.4", "Keller", "cellar", ["basement"]);
    one("ws-56", "2.5", "Garten", "garden");
    one("ws-56", "2.5", "Dachboden", "attic", ["loft"]);
    rep("ws-56", "4.1", ["The cat is ", " the table. (unter)"], ["under"]);
    rep("ws-56", "4.1", ["The ball is ", " the chair. (unter)"], ["under"]);
    rep("ws-56", "4.2", ["The book is ", " the table. (auf)"], ["on"]);
    rep("ws-56", "4.2", ["The lamp is ", " the desk. (auf)"], ["on"]);
    rep("ws-56", "4.3", ["The milk is ", " the fridge. (in)"], ["in"]);
    rep("ws-56", "4.3", ["The dog is ", " the garden. (in)"], ["in"]);
    rep("ws-56", "4.4", ["The chair is ", " the bed. (neben)"], ["next to"]);
    rep("ws-56", "4.4", ["The sofa is ", " the window. (neben)"], ["next to"]);
    rep("ws-56", "5.1", ["", " a sofa in the living room."], ["There is"], [["There's"]]);
    rep("ws-56", "5.1", ["", " a lamp on the desk."], ["There is"], [["There's"]]);
    one("ws-60", "6.1", "Who writes the letter?", "Lucy");
    one("ws-60", "6.1", "Where are they going today?", "to the zoo", ["zoo", "the zoo"]);
    one("ws-121", "7.9", "Bein", "leg");
    one("ws-121", "7.9", "Fu\u00df", "foot");
    one("ws-122", "9.1", "sister", "Schwester");
    one("ws-122", "9.1", "grandma", "Oma", ["Gro\u00dfmutter"]);
    one("ws-122", "9.2", "brother", "Bruder");
    one("ws-122", "9.2", "grandpa", "Opa", ["Gro\u00dfvater"]);
    one("ws-122", "9.3", "father", "Vater", ["Papa"]);
    one("ws-122", "9.3", "mum", "Mama", ["Mutter"]);
    one("ws-122", "9.4", "mother", "Mutter", ["Mama"]);
    one("ws-122", "9.4", "dad", "Papa", ["Vater"]);
    one("ws-123", "7.8", "Kaninchen", "rabbit");
    one("ws-123", "7.8", "Pferd", "horse");
    one("ws-123", "8.1", "cow", "farm");
    one("ws-123", "8.1", "horse", "farm");
    one("ws-123", "8.3", "pig", "farm");
    one("ws-123", "8.3", "sheep", "farm");
    one("ws-124", "8.1", "milk", "drink");
    one("ws-124", "8.1", "tea", "drink");
    one("ws-124", "8.2", "bread", "food");
    one("ws-124", "8.2", "banana", "food");
    one("ws-124", "8.3", "water", "drink");
    one("ws-124", "8.3", "cheese", "food");
    one("ws-124", "8.4", "apple", "food");
    one("ws-124", "8.4", "cake", "food");
    one("ws-124", "8.5", "juice", "drink");
    one("ws-124", "8.5", "egg", "food");
    one("ws-125", "7.2", "Puppe", "doll");
    one("ws-125", "7.2", "Boot", "boat");
    one("ws-125", "7.3", "Drachen", "kite");
    one("ws-125", "7.3", "Ballon", "balloon");
    one("ws-125", "7.6", "Roboter", "robot");
    one("ws-125", "7.6", "Bausteine", "blocks", ["building blocks"]);
    one("ws-127", "6.4", "one mouse, two ", "mice");
    rep("ws-127", "6.4", ["one mouse, two ", ""], ["mice"]);
    rep("ws-127", "6.4", ["one child, two ", ""], ["children"]);
    one("ws-128", "7.1", "kitchen", "K\u00fcche");
    one("ws-128", "7.1", "hall", "Flur");
    one("ws-128", "7.2", "bathroom", "Badezimmer", ["Bad"]);
    one("ws-128", "7.2", "cellar", "Keller");
    one("ws-128", "7.3", "bedroom", "Schlafzimmer");
    one("ws-128", "7.3", "attic", "Dachboden");
    one("ws-128", "7.4", "living room", "Wohnzimmer");
    one("ws-128", "7.4", "dining room", "Esszimmer");
    one("ws-128", "7.5", "garden", "Garten");
    one("ws-128", "7.5", "stairs", "Treppe");
    one("ws-128", "8.4", "Sofa", "sofa");
    one("ws-128", "8.4", "Lampe", "lamp");
    one("ws-128", "8.5", "door", "T\u00fcr");
    one("ws-128", "8.5", "shelf", "Regal");
    one("ws-128", "8.6", "window", "Fenster");
    one("ws-128", "8.6", "cupboard", "Schrank");
    one("ws-129", "7.1", "happy", "gl\u00fccklich", ["froh"]);
    one("ws-129", "7.1", "scared", "ver\u00e4ngstigt", ["\u00e4ngstlich", "erschrocken"]);
    one("ws-129", "7.2", "sad", "traurig");
    one("ws-129", "7.2", "thirsty", "durstig");
    one("ws-129", "7.3", "angry", "w\u00fctend", ["sauer", "b\u00f6se"]);
    one("ws-129", "7.3", "bored", "gelangweilt");
    one("ws-129", "7.4", "tired", "m\u00fcde");
    one("ws-129", "7.4", "excited", "aufgeregt");
    one("ws-129", "7.6", "hungry", "hungrig");
    one("ws-129", "7.6", "proud", "stolz");
    one("ws-130", "7.1", "pencil", "Bleistift", ["Stift"]);
    one("ws-130", "7.1", "pen", "Kugelschreiber", ["Stift", "F\u00fcller"]);
    one("ws-130", "7.2", "book", "Buch");
    one("ws-130", "7.2", "exercise book", "Heft");
    one("ws-130", "7.3", "ruler", "Lineal");
    one("ws-130", "7.3", "scissors", "Schere");
    one("ws-130", "7.4", "bag", "Tasche", ["Schultasche", "Ranzen"]);
    one("ws-130", "7.4", "pencil case", "Federmappe", ["M\u00e4ppchen", "Federm\u00e4ppchen"]);
    one("ws-130", "7.5", "rubber", "Radiergummi");
    one("ws-130", "7.5", "glue", "Kleber", ["Klebstoff"]);
    one("ws-131", "7.1", "breakfast", "Fr\u00fchst\u00fcck");
    one("ws-131", "7.1", "soup", "Suppe");
    one("ws-131", "7.2", "lunch", "Mittagessen");
    one("ws-131", "7.2", "salad", "Salat");
    one("ws-131", "7.3", "dinner", "Abendessen", ["Abendbrot"]);
    one("ws-131", "7.3", "sandwich", "Sandwich", ["belegtes Brot"]);
    one("ws-132", "7.2", "trousers", "Hose");
    one("ws-132", "7.2", "skirt", "Rock");
    one("ws-134", "8.1", "bed", "Bett");
    one("ws-134", "8.1", "lamp", "Lampe");
    one("ws-134", "8.2", "table", "Tisch");
    one("ws-134", "8.2", "shelf", "Regal");
    one("ws-134", "8.3", "chair", "Stuhl");
    one("ws-134", "8.3", "cupboard", "Schrank");
    one("ws-134", "8.4", "sofa", "Sofa");
    one("ws-134", "8.4", "carpet", "Teppich");
    one("ws-135", "7.1", "reading", "Lesen", ["lesen"]);
    one("ws-135", "7.1", "riding", "Reiten", ["reiten"]);
    one("ws-135", "7.2", "swimming", "Schwimmen", ["schwimmen"]);
    one("ws-135", "7.2", "cooking", "Kochen", ["kochen"]);
    one("ws-135", "7.3", "dancing", "Tanzen", ["tanzen"]);
    one("ws-135", "7.3", "painting", "Malen", ["malen"]);
    one("ws-135", "7.5", "drawing", "Zeichnen", ["zeichnen"]);
    one("ws-135", "7.5", "running", "Rennen", ["rennen", "Laufen", "laufen"]);
    rep("ws-135", "8.3", ["Saturday and Sunday are the ", "."], ["weekend"]);
    rep("ws-135", "8.3", ["Monday is the ", " day of the school week."], ["first"], [["1st"]]);
    one("ws-136", "1.1", "doctor", "Arzt", ["\u00c4rztin"]);
    one("ws-136", "1.1", "nurse", "Krankenschwester", ["Krankenpfleger", "Pflegerin"]);
    one("ws-136", "1.3", "teacher", "Lehrer", ["Lehrerin"]);
    one("ws-136", "1.3", "vet", "Tierarzt", ["Tier\u00e4rztin"]);
    one("ws-136", "7.1", "teacher", "Lehrer", ["Lehrerin"]);
    one("ws-136", "7.1", "pilot", "Pilot", ["Pilotin"]);
    one("ws-136", "7.2", "doctor", "Arzt", ["\u00c4rztin"]);
    one("ws-136", "7.2", "dentist", "Zahnarzt", ["Zahn\u00e4rztin"]);
    one("ws-136", "7.3", "police officer", "Polizist", ["Polizistin"]);
    one("ws-136", "7.3", "baker", "B\u00e4cker", ["B\u00e4ckerin"]);
    one("ws-136", "7.4", "firefighter", "Feuerwehrmann", ["Feuerwehrfrau", "Feuerwehr"]);
    one("ws-136", "7.4", "driver", "Fahrer", ["Fahrerin"]);
    one("ws-136", "7.6", "farmer", "Bauer", ["Landwirt", "B\u00e4uerin"]);
    one("ws-136", "7.6", "singer", "S\u00e4nger", ["S\u00e4ngerin"]);
    one("ws-136", "8.2", "Verk\u00e4ufer", "shop assistant", ["salesperson", "shopkeeper"]);
    one("ws-136", "8.2", "Kellner", "waiter", ["waitress"]);
    one("ws-136", "8.3", "Busfahrer", "bus driver");
    one("ws-136", "8.3", "Brieftr\u00e4ger", "postman", ["postwoman", "mail carrier"]);
    one("ws-136", "8.5", "Koch", "cook", ["chef"]);
    one("ws-136", "8.5", "Maler", "painter");
    one("ws-137", "4.4", "one mouse, two ", "mice");
    rep("ws-137", "4.4", ["one mouse, two ", ""], ["mice"]);
    rep("ws-137", "4.4", ["one foot, two ", ""], ["feet"]);
    one("ws-137", "7.1", "tree", "Baum");
    one("ws-137", "7.1", "grass", "Gras");
    one("ws-137", "7.2", "flower", "Blume");
    one("ws-137", "7.2", "leaf", "Blatt");
    one("ws-137", "7.3", "river", "Fluss");
    one("ws-137", "7.3", "sea", "Meer", ["See"]);
    one("ws-137", "7.4", "mountain", "Berg");
    one("ws-137", "7.4", "hill", "H\u00fcgel");
    one("ws-137", "7.5", "forest", "Wald");
    one("ws-137", "7.5", "sky", "Himmel");
    one("ws-137", "7.6", "lake", "See");
    one("ws-137", "7.6", "beach", "Strand");
    one("ws-138", "2.5", "bezahlen", "pay");
    one("ws-138", "2.5", "Geld", "money");
    one("ws-138", "2.8", "Kasse", "till", ["checkout", "cash desk"]);
    one("ws-138", "2.8", "Einkaufswagen", "shopping trolley", ["trolley", "shopping cart", "cart"]);
    one("ws-138", "7.6", "present", "Geschenk");
    one("ws-138", "7.6", "customer", "Kunde", ["Kundin"]);
    one("ws-139", "7.1", "Christmas", "Weihnachten");
    one("ws-139", "7.1", "birthday cake", "Geburtstagskuchen", ["Geburtstagstorte"]);
    one("ws-139", "7.2", "Easter", "Ostern");
    one("ws-139", "7.2", "present", "Geschenk");
    one("ws-139", "7.4", "Halloween", "Halloween");
    one("ws-139", "7.4", "fireworks", "Feuerwerk");
    rep("ws-139", "9.1", ["Christmas is in ", "."], ["December"]);
    rep("ws-139", "9.1", ["Easter is in ", " or April."], ["March"]);
    rep("ws-139", "9.2", ["Halloween is in ", "."], ["October"]);
    rep("ws-139", "9.2", ["New Year's Day is in ", "."], ["January"]);
    rep("ws-140", "7.2", ["At the end you write ", " and your name."], ["Your friend"], [["Love", "Best wishes"]]);
    rep("ws-140", "7.2", ["At the beginning of a letter you write ", " and the name."], ["Dear"], [["dear"]]);

    Object.keys(touched).forEach(function (id) {
      var w = byId[id];
      w.tasks = w.structured.map(taskText);
    });
    try { Object.defineProperty(arr, "__lsAuditPatched", { value: true }); } catch (_) { arr.__lsAuditPatched = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!lsAuditPatch()) {
    var pn = 0;
    var pt = setInterval(function () { if (lsAuditPatch() || ++pn > 300) clearInterval(pt); }, 50);
  }

  /* ===== ATH-9 audit fixes, pass 2 ===== */
  function lsAuditPatch2() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsAuditPatched) return false;
    if (arr.__lsAuditPatched2) return true;
    var byId = {};
    arr.forEach(function (w) { byId[w.id] = w; });
    var touched = {};
    function rep(id, at, parts, answers, alts) {
      var w = byId[id]; if (!w || !w.structured) return;
      var p = at.split("."), b = w.structured[+p[0] - 1]; if (!b || !b.items[+p[1] - 1]) return;
      var it = b.items[+p[1] - 1];
      it.parts = parts.slice();
      it.blanks = answers.map(function (a, i) { var o = { answer: String(a) }; if (alts && alts[i] && alts[i].length) o.alt = alts[i].slice(); return o; });
      touched[id] = true;
    }
    var AR = " \u2192 ";
    function one(id, at, text, ans, alt) { rep(id, at, [text + AR, ""], [ans], alt ? [alt] : null); }
    one("ws-28", "9.5", "Hunt / Hund", "Hund");
    one("ws-28", "9.5", "Fichs / Fisch", "Fisch");
    one("ws-103", "7.1", "Orange", "3");
    one("ws-103", "7.2", "Hase", "2");
    one("ws-103", "7.5", "Oma", "2");
    rep("ws-107", "9.2", ["Arbeit + Platz " + AR + " der ", ""], ["Arbeitsplatz"]);
    rep("ws-109", "5.1", ["Hemd " + AR + " die ", ""], ["Hemden"]);
    rep("ws-109", "5.8", ["Dieb " + AR + " die ", ""], ["Diebe"]);
    one("ws-111", "9.1", "kaufen", "gekauft");
    one("ws-113", "5.3", "Schif / Schiff", "Schiff");
    one("ws-113", "5.3", "Fichs / Fisch", "Fisch");
    one("ws-113", "10.1", "Schif / Schiff", "Schiff");
    one("ws-113", "10.1", "Balle / B\u00e4lle", "B\u00e4lle");
    rep("ws-115", "9.3", ["Tr\u00e4ume " + AR + " der ", ""], ["Traum"]);
    rep("ws-115", "9.3", ["L\u00e4den " + AR + " der ", ""], ["Laden"]);
    one("ws-120", "10.3", "ordentlich", "unordentlich");
    one("ws-120", "10.3", "sichtbar", "unsichtbar");
    one("ws-120", "10.4", "ruhig", "unruhig");
    one("ws-120", "10.4", "sicher", "unsicher");
    one("ws-121", "7.9", "Fu\u00df", "foot");
    one("ws-121", "7.9", "Nase", "nose");
    one("ws-122", "9.1", "grandma", "Oma", ["Gro\u00dfmutter"]);
    one("ws-122", "9.1", "aunt", "Tante");
    one("ws-122", "9.2", "grandpa", "Opa", ["Gro\u00dfvater"]);
    one("ws-122", "9.2", "uncle", "Onkel");
    one("ws-123", "7.8", "Pferd", "horse");
    one("ws-123", "7.8", "Huhn", "chicken", ["hen"]);
    one("ws-123", "8.3", "sheep", "farm");
    one("ws-123", "8.3", "goat", "farm");
    one("ws-124", "8.1", "tea", "drink");
    one("ws-124", "8.1", "lemonade", "drink");
    one("ws-124", "8.2", "banana", "food");
    one("ws-124", "8.2", "pizza", "food");
    one("ws-124", "8.3", "cheese", "food");
    one("ws-124", "8.3", "soup", "food");
    one("ws-124", "8.4", "cake", "food");
    one("ws-124", "8.4", "tomato", "food");
    one("ws-124", "8.5", "egg", "food");
    one("ws-124", "8.5", "orange juice", "drink");
    one("ws-125", "7.2", "Boot", "boat");
    one("ws-125", "7.2", "Spielzeugauto", "toy car", ["car"]);
    one("ws-125", "7.3", "Ballon", "balloon");
    one("ws-125", "7.3", "Zug", "train");
    one("ws-125", "7.6", "Bausteine", "blocks", ["building blocks"]);
    one("ws-125", "7.6", "Spiel", "game");
    one("ws-128", "8.4", "Lampe", "lamp");
    one("ws-128", "8.4", "Teppich", "carpet", ["rug"]);
    one("ws-129", "7.1", "scared", "ver\u00e4ngstigt", ["\u00e4ngstlich", "erschrocken"]);
    one("ws-129", "7.1", "surprised", "\u00fcberrascht");
    one("ws-129", "7.2", "thirsty", "durstig");
    one("ws-129", "7.2", "nervous", "nerv\u00f6s", ["aufgeregt"]);
    one("ws-130", "7.3", "scissors", "Schere");
    one("ws-130", "7.3", "blackboard", "Tafel");
    one("ws-131", "7.3", "sandwich", "Sandwich", ["belegtes Brot"]);
    one("ws-131", "7.3", "rice", "Reis");
    one("ws-132", "7.2", "skirt", "Rock");
    one("ws-132", "7.2", "jacket", "Jacke");
    one("ws-134", "8.1", "lamp", "Lampe");
    one("ws-134", "8.1", "mirror", "Spiegel");
    one("ws-134", "8.2", "shelf", "Regal");
    one("ws-134", "8.2", "clock", "Uhr");
    one("ws-134", "8.3", "cupboard", "Schrank");
    one("ws-134", "8.3", "armchair", "Sessel");
    one("ws-134", "8.4", "carpet", "Teppich");
    one("ws-134", "8.4", "picture", "Bild");
    one("ws-135", "7.2", "cooking", "Kochen", ["kochen"]);
    one("ws-135", "7.2", "cycling", "Radfahren", ["radfahren", "Rad fahren"]);
    one("ws-135", "7.4", "singing", "Singen", ["singen"]);
    one("ws-135", "7.4", "fishing", "Angeln", ["angeln"]);
    one("ws-56", "2.2", "Flur", "hall", ["hallway", "corridor"]);
    one("ws-56", "2.2", "Garage", "garage");
    one("ws-60", "6.1", "Where are they going today?", "to the zoo", ["zoo", "the zoo"]);
    one("ws-60", "6.1", "Who is on holiday with Lucy?", "her family", ["family", "Lucy's family"]);
    one("ws-136", "1.1", "nurse", "Krankenschwester", ["Krankenpfleger", "Pflegerin"]);
    one("ws-136", "1.1", "farmer", "Bauer", ["Landwirt", "B\u00e4uerin"]);
    one("ws-136", "1.3", "vet", "Tierarzt", ["Tier\u00e4rztin"]);
    one("ws-136", "1.3", "singer", "S\u00e4nger", ["S\u00e4ngerin"]);
    one("ws-136", "7.3", "baker", "B\u00e4cker", ["B\u00e4ckerin"]);
    one("ws-136", "7.3", "pilot", "Pilot", ["Pilotin"]);
    one("ws-136", "7.6", "singer", "S\u00e4nger", ["S\u00e4ngerin"]);
    one("ws-136", "7.6", "artist", "K\u00fcnstler", ["K\u00fcnstlerin", "Maler"]);
    one("ws-136", "2.4", "Zahnarzt", "dentist");
    one("ws-136", "2.4", "Polizist", "police officer", ["policeman", "policewoman"]);
    one("ws-136", "8.3", "Brieftr\u00e4ger", "postman", ["postwoman", "mail carrier"]);
    one("ws-136", "8.3", "Verk\u00e4uferin", "shop assistant", ["saleswoman", "salesperson"]);
    rep("ws-137", "4.4", ["one foot, two ", ""], ["feet"]);
    rep("ws-137", "4.4", ["one tooth, two ", ""], ["teeth"]);
    rep("ws-127", "6.4", ["one child, two ", ""], ["children"]);
    rep("ws-127", "6.4", ["one sheep, two ", ""], ["sheep"]);
    one("ws-137", "7.1", "grass", "Gras");
    one("ws-137", "7.1", "cloud", "Wolke");
    one("ws-137", "7.2", "leaf", "Blatt");
    one("ws-137", "7.2", "stone", "Stein");
    rep("ws-139", "9.2", ["New Year's Day is in ", "."], ["January"]);
    rep("ws-139", "9.2", ["Valentine's Day is in ", "."], ["February"]);
    Object.keys(touched).forEach(function (id) { var w = byId[id]; w.tasks = w.structured.map(taskText); });
    try { Object.defineProperty(arr, "__lsAuditPatched2", { value: true }); } catch (_) { arr.__lsAuditPatched2 = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!lsAuditPatch2()) {
    var pn2 = 0;
    var pt2 = setInterval(function () { if (lsAuditPatch2() || ++pn2 > 300) clearInterval(pt2); }, 50);
  }

  /* ===== ATH-9 audit fixes, pass 3 ===== */
  function lsAuditPatch3() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsAuditPatched2) return false;
    if (arr.__lsAuditPatched3) return true;
    var byId = {};
    arr.forEach(function (w) { byId[w.id] = w; });
    var touched = {};
    function rep(id, at, parts, answers, alts) {
      var w = byId[id]; if (!w || !w.structured) return;
      var p = at.split("."), b = w.structured[+p[0] - 1]; if (!b || !b.items[+p[1] - 1]) return;
      var it = b.items[+p[1] - 1];
      it.parts = parts.slice();
      it.blanks = answers.map(function (a, i) { var o = { answer: String(a) }; if (alts && alts[i] && alts[i].length) o.alt = alts[i].slice(); return o; });
      touched[id] = true;
    }
    var AR = " \u2192 ";
    function one(id, at, text, ans, alt) { rep(id, at, [text + AR, ""], [ans], alt ? [alt] : null); }
    one("ws-28", "9.5", "Lampe / Lanpe", "Lampe");
    one("ws-113", "5.3", "Balle / B\u00e4lle", "B\u00e4lle");
    rep("ws-137", "4.4", ["one goose, two ", ""], ["geese"]);
    one("ws-121", "7.9", "Mund", "mouth");
    one("ws-123", "7.8", "Katze", "cat");
    one("ws-47", "3.4", "cola", "drink", ["coke", "lemonade"]);
    one("ws-132", "7.2", "scarf", "Schal", ["Schal"]);
    one("ws-134", "8.6", "desk", "Schreibtisch");
    one("ws-138", "2.8", "Laden", "shop", ["store"]);
    one("ws-136", "1.1", "cook", "Koch", ["K\u00f6chin"]);
    one("ws-136", "7.3", "waiter", "Kellner", ["Kellnerin"]);
    rep("ws-109", "5.8", ["Hand " + AR + " die ", ""], ["H\u00e4nde"]);
    one("ws-111", "9.1", "lernen", "gelernt");
    one("ws-125", "7.6", "Teddyb\u00e4r", "teddy", ["teddy bear"]);
    one("ws-135", "7.4", "playing", "Spielen", ["spielen"]);
    Object.keys(touched).forEach(function (id) { var w = byId[id]; w.tasks = w.structured.map(taskText); });
    try { Object.defineProperty(arr, "__lsAuditPatched3", { value: true }); } catch (_) { arr.__lsAuditPatched3 = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!lsAuditPatch3()) {
    var pn3 = 0;
    var pt3 = setInterval(function () { if (lsAuditPatch3() || ++pn3 > 300) clearInterval(pt3); }, 50);
  }

  /* ===== ATH-9 audit fixes, pass 4 ===== */
  function lsAuditPatch4() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsAuditPatched3) return false;
    if (arr.__lsAuditPatched4) return true;
    var byId = {};
    arr.forEach(function (w) { byId[w.id] = w; });
    var touched = {};
    function one(id, at, text, ans, alt) {
      var w = byId[id]; if (!w || !w.structured) return;
      var p = at.split('.'), b = w.structured[+p[0] - 1]; if (!b || !b.items[+p[1] - 1]) return;
      var it = b.items[+p[1] - 1];
      it.parts = [text + ' \u2192 ', ''];
      var o = { answer: String(ans) }; if (alt && alt.length) o.alt = alt.slice();
      it.blanks = [o];
      touched[id] = true;
    }
    (function () { var w = byId['ws-109']; var it = w.structured[4].items[7]; it.parts = ['Brief  \u2192  die ', '']; it.blanks = [{ answer: 'Briefe' }]; touched['ws-109'] = true; })();
    one('ws-111', '9.1', 'tanzen', 'getanzt');
    one('ws-113', '5.3', 'Schwimen / Schwimmen', 'Schwimmen');
    one('ws-121', '7.9', 'Zeh', 'toe');
    one('ws-123', '7.8', 'Ente', 'duck');
    one('ws-125', '7.6', 'Puppenhaus', 'dollhouse', ['doll\'s house']);
    one('ws-134', '8.1', 'sofa', 'Sofa');
    one('ws-134', '8.6', 'bench', 'Bank');
    one('ws-132', '7.2', 'boots', 'Stiefel');
    Object.keys(touched).forEach(function (id) { var w = byId[id]; w.tasks = w.structured.map(taskText); });
    try { Object.defineProperty(arr, '__lsAuditPatched4', { value: true }); } catch (_) { arr.__lsAuditPatched4 = true; }
    if (typeof window.LS_RENDER_SHEETS === 'function') { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!lsAuditPatch4()) {
    var pn4 = 0;
    var pt4 = setInterval(function () { if (lsAuditPatch4() || ++pn4 > 300) clearInterval(pt4); }, 50);
  }
  /* ===== ATH-10: paper-only Solve prompts -> screen-solvable prompts ===== */
  function lsPaperFix() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsAuditPatched4) return false;
    if (arr.__lsPaperFixed) return true;
    var byId = {};
    arr.forEach(function (w) { byId[w.id] = w; });
    var touched = {};
    function blk(id, bi) { var w = byId[id]; return w && w.structured ? w.structured[bi - 1] : null; }
    function setTitle(id, bi, t) { var b = blk(id, bi); if (b && b.title !== t) { b.title = t; touched[id] = true; } }
    function setItem(id, bi, ii, text, answer, alt) {
      var b = blk(id, bi);
      if (!b || !b.items[ii - 1]) return;
      var it = b.items[ii - 1];
      it.parts = [text, ""];
      if (answer === null) it.blanks = [{ answer: "", type: "open" }];
      else { var o = { answer: String(answer) }; if (alt && alt.length) o.alt = alt.slice(); it.blanks = [o]; }
      touched[id] = true;
    }
    /* Mathe 1 */
    setItem("ws-3", 1, 1, "Tippe auf den Kreis. \u2192 ", "Kreis", ["kreis"]);
    setTitle("ws-81", 7, "Welche Zahlen bis 20 sind gerade? Schreibe alle geraden Zahlen bis 20 der Reihe nach:");
    /* Deutsch 1 + 2: Silben */
    setTitle("ws-21", 4, "Wie viele Silben hat das Wort?");
    setTitle("ws-104", 1, "Wie viele Silben hat das Wort? Schreibe die Anzahl:");
    setTitle("ws-28", 10, "Wie viele Silben hat das Wort? Schreibe die Anzahl der Silben.");
    setTitle("ws-24", 6, "Welches Wort passt? Schreibe das passende Wort (kalt, nass, s\u00fc\u00df, rund).");
    /* Englisch: Draw ... */
    setItem("ws-128", 10, 3, "Write two things in your room: ", null);
    setItem("ws-129", 10, 3, "Write the English word for a smiling face: ", "happy");
    setItem("ws-55", 10, 2, "Write one sentence about a house: ", null);
    /* HSU: Zeichne ... in dein Heft */
    setItem("ws-61", 14, 1, "Bei welchem Wetter brauchst du einen Regenschirm? Schreibe es auf: ", "Regen", ["bei Regen", "Regenwetter"]);
    setItem("ws-62", 14, 1, "Mit welchem Sinn f\u00fchlst du, ob etwas weich oder rau ist? Schreibe ihn auf: ", "Tastsinn", ["F\u00fchlen", "Tasten", "der Tastsinn", "Haut"]);
    setItem("ws-63", 11, 1, "Welches Symbol passt zum Winter: eine Schneeflocke oder eine Bl\u00fcte? Schreibe es auf: ", "Schneeflocke", ["eine Schneeflocke", "die Schneeflocke"]);
    setItem("ws-64", 11, 1, "Welche Notrufnummer rufst du an, wenn auf dem Schulweg ein Unfall passiert? Schreibe sie auf: ", "112", ["110"]);
    setItem("ws-66", 14, 1, "Wo muss ein Turm aus Bausteinen breit sein, damit er stabil steht: unten oder oben? Schreibe es auf: ", "unten");
    setItem("ws-67", 14, 1, "Welcher Teil einer Blume nimmt Wasser aus der Erde auf? Schreibe ihn auf: ", "Wurzel", ["die Wurzel"]);
    setItem("ws-69", 14, 1, "Was f\u00e4llt aus den Wolken wieder auf die Erde? Schreibe es auf: ", "Regen", ["Schnee", "Niederschlag"]);
    setItem("ws-70", 14, 1, "Nenne 3 Dinge, die ein Kartensymbol zeigen kann (zum Beispiel Kirche, Wald oder Br\u00fccke): ", null);
    setItem("ws-71", 15, 1, "Was frisst ein Reh im Wald? Schreibe es auf: ", "Pflanzen", ["Gr\u00e4ser", "Bl\u00e4tter", "Gras", "Kr\u00e4uter"]);
    setItem("ws-72", 12, 1, "Wie muss ein Stromkreis sein, damit die Lampe leuchtet: geschlossen oder unterbrochen? Schreibe es auf: ", "geschlossen");
    setItem("ws-73", 14, 1, "Wie viele Himmelsrichtungen zeigt eine Windrose mit Haupt- und Nebenrichtungen zusammen? Schreibe die Zahl: ", "8", ["acht"]);
    setItem("ws-74", 11, 1, "Schreibe 3 wichtige Ereignisse aus deinem Leben auf: ", null);
    setItem("ws-74", 14, 1, "Welches Spiel spielst du gern? Schreibe es auf: ", null);
    setItem("ws-77", 14, 1, "In welchem Regierungsbezirk liegt die Landeshauptstadt M\u00fcnchen? Schreibe ihn auf: ", "Oberbayern", ["Regierungsbezirk Oberbayern"]);
    setItem("ws-79", 14, 1, "Welche Energie nutzt eine Solarzelle auf dem Hausdach, um Strom zu erzeugen? Schreibe sie auf: ", "Sonnenenergie", ["Sonnenlicht", "Lichtenergie", "Sonne", "Solarenergie"]);
    setItem("ws-80", 14, 1, "Womit beleuchteten die Menschen um 1920 ihre Wohnungen, bevor es \u00fcberall elektrischen Strom gab? Schreibe es auf: ", "Petroleumlampe", ["Kerze", "Kerzen", "Gaslampe", "\u00d6llampe", "mit Kerzen"]);
    Object.keys(touched).forEach(function (id) { var w = byId[id]; w.tasks = w.structured.map(taskText); });
    try { Object.defineProperty(arr, "__lsPaperFixed", { value: true }); } catch (_) { arr.__lsPaperFixed = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!lsPaperFix()) {
    var pnP = 0;
    var ptP = setInterval(function () { if (lsPaperFix() || ++pnP > 400) clearInterval(ptP); }, 50);
  }
})();
