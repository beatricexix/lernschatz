/* LernSchatz - Grade 1 worksheet fix (Maths, German, English, HSU).
   - Replaces the generic template tasks of the original Grade 1 sheets #1-#5
     (Mathe ws-1..5, Deutsch ws-21..25, Englisch ws-41..45) with topic-specific,
     Klasse-1 exercises incl. answer keys (structured) for Solve.
   - Adds answer keys (structured) to HSU Grade 1 sheets #1-#5 (ws-61..65); tasks unchanged.
   - Adds extra exercises to the new Grade 1 sheets #6-#10 of Mathe, Deutsch, Englisch.
   - Geometry sheets (Mathe #3 ws-3, #8 ws-83) show coloured shapes via tokens
     [[kreis]] [[dreieck]] [[quadrat]] [[rechteck]] (rendered in Preview, Solve and PDF).
   Sheet ids stay unchanged (saved answers keep their keys). */
(function () {
  "use strict";
  var OPEN = { answer: "", type: "open" };
  function A(a, alt) { var o = { answer: String(a) }; if (alt && alt.length) o.alt = alt.map(String); return o; }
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
      var r = blk.items.length > 1 ? "abcdefghijklmn".charAt(ii) + ") " : "";
      for (var p = 0; p < it.parts.length; p++) { r += it.parts[p]; if (p < it.blanks.length) r += "___"; }
      lines.push(r);
    });
    return lines.join("\n");
  }

  var FIX = {};
  var ADD = {};
  var HSU = {};

  /* ======================= MATHE ======================= */
  FIX["ws-1"] = [
    E("Zähle die Punkte. Schreibe die Zahl.", [["●●● → ", A(3)], ["●●●●●● → ", A(6)], ["●●●●●●●●● → ", A(9)], ["●●●●●●●●●●●● → ", A(12)], ["●●●●●●●●●●●●●●● → ", A(15)], ["●●●●●●●●●●●●●●●●●● → ", A(20)]]),
    E("Zähle weiter. Welche Zahl fehlt?", [["6, 7, ", A(8), ", 9, ", A(10)], ["11, 12, ", A(13), ", ", A(14), ", 15"], ["0, 1, 2, ", A(3), ", 4"], ["16, 17, ", A(18), ", 19, ", A(20)]]),
    E("Zähle rückwärts. Welche Zahl fehlt?", [["10, 9, ", A(8), ", 7, ", A(6)], ["20, 19, ", A(18), ", 17"], ["5, 4, ", A(3), ", 2, ", A(1)], ["15, ", A(14), ", 13, ", A(12)]]),
    E("Nachbarzahlen: Welche Zahl kommt vorher? Welche kommt nachher?", [["", A(6), " , 7 , ", A(8)], ["", A(11), " , 12 , ", A(13)], ["", A(0), " , 1 , ", A(2)], ["", A(18), " , 19 , ", A(20)], ["", A(9), " , 10 , ", A(11)]]),
    E("Vergleiche. Setze <, > oder = ein.", [["7 ", A("<"), " 9"], ["12 ", A(">"), " 8"], ["15 ", A("="), " 15"], ["20 ", A(">"), " 19"], ["4 ", A("<"), " 14"], ["18 ", A("="), " 18"]]),
    E("Zerlege die Zahl.", [["5 = 2 + ", A(3)], ["7 = 3 + ", A(4)], ["10 = 6 + ", A(4)], ["8 = 4 + ", A(4)], ["9 = 5 + ", A(4)], ["6 = 1 + ", A(5)]]),
    E("Zerlege die 10.", [["10 = 1 + ", A(9)], ["10 = 2 + ", A(8)], ["10 = 3 + ", A(7)], ["10 = 4 + ", A(6)], ["10 = 5 + ", A(5)], ["10 = 8 + ", A(2)]]),
    E("Verdoppeln und Halbieren.", [["Das Doppelte von 3 → ", A(6)], ["Das Doppelte von 5 → ", A(10)], ["Das Doppelte von 8 → ", A(16)], ["Die Hälfte von 8 → ", A(4)], ["Die Hälfte von 12 → ", A(6)], ["Die Hälfte von 20 → ", A(10)]]),
    E("Schreibe das Zahlwort.", [["4 → ", A("vier")], ["7 → ", A("sieben")], ["11 → ", A("elf")], ["12 → ", A("zwölf")], ["16 → ", A("sechzehn")], ["20 → ", A("zwanzig")]]),
    E("Ordne die Zahlen. Beginne mit der kleinsten.", [["8, 3, 5 → ", A(3), ", ", A(5), ", ", A(8)], ["14, 20, 9 → ", A(9), ", ", A(14), ", ", A(20)], ["17, 2, 11 → ", A(2), ", ", A(11), ", ", A(17)]])
  ];
  FIX["ws-2"] = [
    E("Rechne Plus bis 10.", [["3 + 4 = ", A(7)], ["5 + 2 = ", A(7)], ["6 + 3 = ", A(9)], ["4 + 4 = ", A(8)], ["2 + 8 = ", A(10)], ["7 + 1 = ", A(8)]]),
    E("Rechne Minus bis 10.", [["9 − 4 = ", A(5)], ["7 − 3 = ", A(4)], ["10 − 6 = ", A(4)], ["8 − 5 = ", A(3)], ["6 − 6 = ", A(0)], ["10 − 2 = ", A(8)]]),
    E("Ergänze bis 10.", [["6 + ", A(4), " = 10"], ["3 + ", A(7), " = 10"], ["8 + ", A(2), " = 10"], ["5 + ", A(5), " = 10"], ["9 + ", A(1), " = 10"], ["1 + ", A(9), " = 10"]]),
    E("Rechne Plus bis 20.", [["8 + 5 = ", A(13)], ["9 + 7 = ", A(16)], ["6 + 6 = ", A(12)], ["12 + 5 = ", A(17)], ["7 + 9 = ", A(16)], ["11 + 9 = ", A(20)]]),
    E("Rechne Minus bis 20.", [["15 − 6 = ", A(9)], ["18 − 9 = ", A(9)], ["13 − 5 = ", A(8)], ["20 − 7 = ", A(13)], ["16 − 8 = ", A(8)], ["14 − 6 = ", A(8)]]),
    E("Ergänze bis 20.", [["14 + ", A(6), " = 20"], ["11 + ", A(9), " = 20"], ["17 + ", A(3), " = 20"], ["8 + ", A(12), " = 20"], ["20 − ", A(5), " = 15"], ["20 − ", A(12), " = 8"]]),
    E("Tauschaufgaben: Rechne und tausche.", [["4 + 3 = ", A(7), "   →   3 + 4 = ", A(7)], ["6 + 2 = ", A(8), "   →   2 + 6 = ", A(8)], ["9 + 5 = ", A(14), "   →   5 + 9 = ", A(14)], ["7 + 8 = ", A(15), "   →   8 + 7 = ", A(15)]]),
    E("Umkehraufgaben:", [["5 + 3 = 8   →   8 − 3 = ", A(5)], ["7 + 6 = 13   →   13 − 6 = ", A(7)], ["9 + 8 = 17   →   17 − 8 = ", A(9)], ["12 − 4 = 8   →   8 + 4 = ", A(12)], ["15 − 7 = 8   →   8 + 7 = ", A(15)]]),
    E("Verdoppeln und Halbieren.", [["Das Doppelte von 4 → ", A(8)], ["Das Doppelte von 6 → ", A(12)], ["Das Doppelte von 9 → ", A(18)], ["Das Doppelte von 10 → ", A(20)], ["Die Hälfte von 14 → ", A(7)], ["Die Hälfte von 18 → ", A(9)]]),
    E("Sachaufgaben: Schreibe die Rechnung und das Ergebnis.", [["Mia hat 6 Sticker. Sie bekommt 5 dazu. Wie viele hat sie jetzt? → 6 + 5 = ", A(11)], ["Im Bus sitzen 14 Kinder. 6 steigen aus. Wie viele Kinder sind noch im Bus? → 14 − 6 = ", A(8)], ["Auf dem Baum sitzen 7 Vögel. 8 kommen dazu. Wie viele Vögel sind es? → 7 + 8 = ", A(15)], ["Ben hat 20 Murmeln. Er verschenkt 9. Wie viele hat er noch? → 20 − 9 = ", A(11)]])
  ];
  FIX["ws-3"] = [
    E("Schau dir die Formen an: [[kreis]] Kreis    [[dreieck]] Dreieck    [[quadrat]] Quadrat    [[rechteck]] Rechteck", [["Zeige mit dem Finger auf den Kreis. → ", OPEN]]),
    E("Welches Muster kommt als Nächstes? Schreibe den Namen der Form.", [["[[kreis]] [[quadrat]] [[kreis]] [[quadrat]] ", A("Kreis", ["kreis"])], ["[[dreieck]] [[dreieck]] [[kreis]] [[dreieck]] [[dreieck]] ", A("Kreis", ["kreis"]), ""], ["[[quadrat]] [[dreieck]] [[dreieck]] [[quadrat]] [[dreieck]] [[dreieck]] ", A("Quadrat", ["quadrat"]), ""], ["[[rechteck]] [[kreis]] [[rechteck]] [[kreis]] ", A("Rechteck", ["rechteck"]), ""]]),
    E("Setze das Zahlenmuster fort.", [["2, 4, 6, ", A(8), ", ", A(10)], ["5, 10, 15, ", A(20)], ["1, 3, 5, ", A(7), ", ", A(9)], ["20, 18, 16, ", A(14), ", ", A(12)], ["3, 6, 9, ", A(12), ", ", A(15)]]),
    E("Wie viele Ecken hat die Form?", [["[[dreieck]] Dreieck → ", A(3)], ["[[quadrat]] Quadrat → ", A(4)], ["[[rechteck]] Rechteck → ", A(4)], ["[[kreis]] Kreis → ", A(0)]]),
    E("Wie viele Seiten hat die Form?", [["[[dreieck]] Dreieck → ", A(3)], ["[[quadrat]] Quadrat → ", A(4)], ["[[rechteck]] Rechteck → ", A(4)], ["[[kreis]] Kreis → ", A(0)]]),
    E("Welche Form ist das? Schreibe den Namen.", [["[[kreis]] Sie ist rund und hat keine Ecken. → ", A("Kreis", ["der Kreis"])], ["[[dreieck]] Sie hat 3 Ecken. → ", A("Dreieck", ["das Dreieck"])], ["[[quadrat]] Sie hat 4 gleich lange Seiten. → ", A("Quadrat", ["das Quadrat"])], ["[[rechteck]] Sie hat 4 Ecken, zwei lange und zwei kurze Seiten. → ", A("Rechteck", ["das Rechteck"])]]),
    E("Welche Form hat das Ding? (Kreis, Dreieck, Quadrat, Rechteck)", [["Ein rundes Verkehrsschild → ", A("Kreis")], ["Ein Spielwürfel von vorne [[quadrat]] → ", A("Quadrat")], ["Eine Tür → ", A("Rechteck")], ["Ein Fenster, das länger als breit ist → ", A("Rechteck")]]),
    E("Zähle die Formen.", [["[[dreieck]] [[dreieck]] [[dreieck]] [[kreis]] [[kreis]] Wie viele Formen sind es? → ", A(5)], ["[[quadrat]] [[quadrat]] [[quadrat]] [[quadrat]] [[rechteck]] Wie viele Formen sind es? → ", A(5)], ["[[kreis]] [[kreis]] [[kreis]] [[dreieck]] [[dreieck]] [[dreieck]] [[quadrat]] [[quadrat]] Wie viele Formen sind es? → ", A(8)]]),
    E("Lege die Form mit Stäbchen. Wie viele Stäbchen brauchst du?", [["[[dreieck]] Für 1 Dreieck → ", A(3)], ["[[quadrat]] Für 1 Quadrat → ", A(4)], ["Für 2 Dreiecke → ", A(6)], ["Für 3 Quadrate → ", A(12)]]),
    E("Teile die Fläche. Beantworte die Frage.", [["[[quadrat]] Ein Quadrat hat 4 gleich große Felder. 2 Felder sind rot. Wie viele Felder sind nicht rot? → ", A(2)], ["[[rechteck]] Ein Rechteck hat 6 gleich große Felder. Die Hälfte ist blau. Wie viele Felder sind blau? → ", A(3)], ["[[kreis]] Ein Kreis wird in 2 gleich große Teile geteilt. Wie viele Teile sind es? → ", A(2)]]),
    E("Stimmt das? Schreibe ja oder nein.", [["[[kreis]] Ein Kreis hat keine Ecken. → ", A("ja")], ["[[dreieck]] Ein Dreieck hat 4 Seiten. → ", A("nein")], ["[[quadrat]] Ein Quadrat hat 4 gleich lange Seiten. → ", A("ja")], ["[[rechteck]] Ein Rechteck hat 3 Ecken. → ", A("nein")], ["Ein Muster wiederholt sich immer gleich. → ", A("ja")]])
  ];
  FIX["ws-4"] = [
    E("Welche Münzen gibt es? Ergänze.", [["Die kleinste Cent-Münze hat den Wert ", A(1), " Cent."], ["1 Euro = ", A(100), " Cent"], ["Es gibt Euro-Münzen mit 1 Euro und ", A(2), " Euro."], ["Eine 10-Cent-Münze und eine 10-Cent-Münze sind zusammen ", A(20), " Cent."]]),
    E("Wie viel Geld ist das? Rechne in Cent.", [["10 ct + 5 ct + 2 ct = ", A(17), " ct"], ["5 ct + 5 ct + 5 ct = ", A(15), " ct"], ["10 ct + 10 ct = ", A(20), " ct"], ["2 ct + 2 ct + 1 ct = ", A(5), " ct"], ["5 ct + 2 ct + 1 ct = ", A(8), " ct"], ["10 ct + 5 ct = ", A(15), " ct"]]),
    E("Lege den Betrag. Wie viele Münzen brauchst du?", [["10 Cent mit 5-Cent-Münzen → ", A(2), " Münzen"], ["20 Cent mit 10-Cent-Münzen → ", A(2), " Münzen"], ["6 Cent mit 2-Cent-Münzen → ", A(3), " Münzen"], ["20 Cent mit einer 20-Cent-Münze → ", A(1), " Münze"]]),
    E("Wie viele 1-Euro-Münzen brauchst du?", [["für 3 Euro → ", A(3)], ["für 7 Euro → ", A(7)], ["für 12 Euro → ", A(12)], ["für 20 Euro → ", A(20)]]),
    E("Einkaufen: Wie viel musst du bezahlen?", [["Ein Heft kostet 2 €, ein Stift kostet 3 €. Zusammen: ", A(5), " €"], ["Ein Apfel kostet 1 €, eine Banane kostet 1 €. Zusammen: ", A(2), " €"], ["Ein Ball kostet 8 €, ein Seil kostet 4 €. Zusammen: ", A(12), " €"], ["Ein Buch kostet 9 €, ein Malbuch kostet 6 €. Zusammen: ", A(15), " €"]]),
    E("Rückgeld: Wie viel bekommst du zurück?", [["Du zahlst mit 10 €. Das Heft kostet 6 €. Rückgeld: ", A(4), " €"], ["Du zahlst mit 20 €. Das Spiel kostet 13 €. Rückgeld: ", A(7), " €"], ["Du zahlst mit 5 €. Der Stift kostet 2 €. Rückgeld: ", A(3), " €"], ["Du zahlst mit 20 €. Der Ranzen kostet 20 €. Rückgeld: ", A(0), " €"], ["Du zahlst mit 10 €. Das Eis kostet 3 €. Rückgeld: ", A(7), " €"]]),
    E("Was ist mehr Geld? Schreibe den größeren Betrag.", [["5 € oder 8 € → ", A(8), " €"], ["12 € oder 9 € → ", A(12), " €"], ["20 ct oder 10 ct → ", A(20), " ct"], ["15 € oder 18 € → ", A(18), " €"]]),
    E("Reicht das Geld? Schreibe ja oder nein.", [["Du hast 10 €. Das Buch kostet 7 €. → ", A("ja")], ["Du hast 5 €. Der Ball kostet 8 €. → ", A("nein")], ["Du hast 20 €. Das Spiel kostet 20 €. → ", A("ja")], ["Du hast 6 €. Das Puzzle kostet 9 €. → ", A("nein")]]),
    E("Rechne mit Euro.", [["4 € + 6 € = ", A(10), " €"], ["13 € − 5 € = ", A(8), " €"], ["7 € + 7 € = ", A(14), " €"], ["19 € − 9 € = ", A(10), " €"], ["8 € + 12 € = ", A(20), " €"]]),
    E("Sachaufgaben mit Geld:", [["Lena hat 10 €. Sie kauft ein Heft für 4 € und einen Stift für 3 €. Wie viel Geld hat sie noch? → ", A(3), " €"], ["Tom spart jede Woche 2 €. Wie viel hat er nach 5 Wochen? → ", A(10), " €"], ["Ein Eis kostet 2 €. Wie viel kosten 3 Eis? → ", A(6), " €"]])
  ];


  FIX["ws-5"] = [
    E("Lieblingsobst der Klasse (Strichliste): Apfel |||| ||| = 8, Banane |||| | = 6, Birne |||| = 4, Erdbeere ||| = 3. Beantworte:", [["Wie viele Kinder mögen am liebsten Äpfel? → ", A(8)], ["Wie viele Kinder mögen am liebsten Bananen? → ", A(6)], ["Welches Obst mögen die wenigsten Kinder? → ", A("Erdbeere", ["die Erdbeere", "Erdbeeren"])], ["Wie viele Kinder mögen Birne oder Erdbeere? → ", A(7)], ["Wie viele Kinder wurden insgesamt gefragt? → ", A(21)]]),
    E("Tabelle: Haustiere der Kinder. Hund: 5, Katze: 7, Fisch: 2, Vogel: 3.", [["Wie viele Kinder haben eine Katze? → ", A(7)], ["Wie viele Kinder haben einen Hund? → ", A(5)], ["Welches Tier haben die wenigsten Kinder? → ", A("Fisch", ["der Fisch"])], ["Wie viele Kinder haben einen Hund oder eine Katze? → ", A(12)], ["Wie viele Kinder haben einen Fisch oder einen Vogel? → ", A(5)], ["Wie viele Kinder haben zusammen ein Haustier? → ", A(17)]]),
    E("Tabelle: Kinder in den Sportgruppen. Turnen: 9, Fußball: 8, Schwimmen: 3.", [["Wie viele Kinder turnen? → ", A(9)], ["Wie viele Kinder turnen mehr als schwimmen? → ", A(6)], ["Wie viele Kinder spielen Fußball oder schwimmen? → ", A(11)], ["Wie viele Kinder sind in allen drei Gruppen zusammen? → ", A(20)]]),
    E("Sachaufgabe (Plus):", [["Im Bus sitzen 8 Kinder. An der Haltestelle steigen 5 Kinder ein. Wie viele Kinder sind jetzt im Bus? Rechnung: 8 + 5 = ", A(13)], ["Antwortsatz: Es sind jetzt ", A(13), " Kinder im Bus."]]),
    E("Sachaufgabe (Minus):", [["Auf dem Teller liegen 12 Kekse. Die Kinder essen 4 Kekse. Wie viele Kekse liegen noch auf dem Teller? Rechnung: 12 − 4 = ", A(8)], ["Antwortsatz: Es liegen noch ", A(8), " Kekse auf dem Teller."]]),
    E("Sachaufgabe: Finde die passende Rechnung.", [["Mia hat 7 rote und 6 blaue Luftballons. Wie viele Luftballons hat sie? → 7 + 6 = ", A(13)], ["In der Klasse sind 19 Kinder. 8 Kinder sind krank. Wie viele Kinder sind da? → 19 − 8 = ", A(11)], ["Ben hat 10 Murmeln und gewinnt 10 dazu. Wie viele hat er? → 10 + 10 = ", A(20)], ["Im Regal stehen 16 Bücher. 9 werden ausgeliehen. Wie viele bleiben? → 16 − 9 = ", A(7)]]),
    E("Welche Frage passt? Plus oder Minus? Schreibe + oder −.", [["Lena bekommt 3 Sticker dazu. Wie viele hat sie jetzt? → ", A("+")], ["Tom verschenkt 4 Murmeln. Wie viele hat er noch? → ", A("−", ["-"])], ["5 Vögel fliegen weg. Wie viele bleiben? → ", A("−", ["-"])], ["6 Kinder kommen dazu. Wie viele sind es jetzt? → ", A("+")]]),
    E("Bilddiagramm: Jedes ● ist ein Kind. Fußball: ●●●●●●, Reiten: ●●●, Schwimmen: ●●●●●, Tanzen: ●●●●.", [["Wie viele Kinder spielen Fußball? → ", A(6)], ["Wie viele Kinder reiten? → ", A(3)], ["Welchen Sport machen die meisten Kinder? → ", A("Fußball")], ["Wie viele Kinder schwimmen oder tanzen? → ", A(9)], ["Wie viele Kinder mehr spielen Fußball als reiten? → ", A(3)]]),
    E("Sachaufgaben mit Antwort:", [["Oma backt 9 Plätzchen. Mama backt 7 Plätzchen. Wie viele Plätzchen sind es zusammen? → ", A(16)], ["Im Aquarium sind 18 Fische. 9 werden verkauft. Wie viele Fische bleiben? → ", A(9)], ["Paul hat 5 € und bekommt 6 € dazu. Wie viel Geld hat er? → ", A(11), " €"], ["Eine Packung hat 20 Stifte. 12 Stifte sind schon benutzt. Wie viele sind noch neu? → ", A(8)]])
  ];

  /* ======================= DEUTSCH ======================= */
  FIX["ws-21"] = [
    E("Mit welchem Laut beginnt das Wort? Schreibe den Anlaut.", [["Apfel → ", A("A")], ["Igel → ", A("I")], ["Sonne → ", A("S")], ["Mond → ", A("M")], ["Fisch → ", A("F")], ["Oma → ", A("O")], ["Uhr → ", A("U")], ["Ball → ", A("B")]]),
    E("Mit welchem Laut endet das Wort? Schreibe den Endlaut.", [["Ball → ", A("L", ["l"])], ["Haus → ", A("S", ["s"])], ["Baum → ", A("M", ["m"])], ["Brot → ", A("T", ["t"])], ["Hund → ", A("D", ["d"])]]),
    E("Hörst du den Laut? Schreibe ja oder nein.", [["Hörst du ein M in „Maus“? → ", A("ja")], ["Hörst du ein O in „Sonne“? → ", A("ja")], ["Hörst du ein A in „Hund“? → ", A("nein")], ["Hörst du ein L in „Lampe“? → ", A("ja")], ["Hörst du ein T in „Rose“? → ", A("nein")]]),
    E("Klatsch die Silben. Wie viele Silben hat das Wort?", [["Ball → ", A(1)], ["Blu-me → ", A(2)], ["Ba-na-ne → ", A(3)], ["Scho-ko-la-de → ", A(4)], ["Hund → ", A(1)], ["To-ma-te → ", A(3)]]),
    E("Trenne das Wort in Silben. Schreibe es mit Strichen (z. B. Blu-me).", [["Sonne → ", A("Son-ne")], ["Katze → ", A("Kat-ze")], ["Banane → ", A("Ba-na-ne")], ["Tomate → ", A("To-ma-te")], ["Elefant → ", A("E-le-fant")], ["Schokolade → ", A("Scho-ko-la-de")]]),
    E("Welcher Selbstlaut (A, E, I, O, U) fehlt?", [["S_nne → ", A("o")], ["B_ll → ", A("a")], ["F_sch → ", A("i")], ["H_nd → ", A("u")], ["_sel → ", A("E", ["e"])], ["M_nd → ", A("o")]]),
    E("Welches Wort beginnt mit dem gleichen Laut?", [["Maus – Mond / Baum → ", A("Mond")], ["Sonne – Sofa / Lampe → ", A("Sofa")], ["Fisch – Fahne / Katze → ", A("Fahne")], ["Igel – Insel / Ofen → ", A("Insel")]]),
    E("Reime: Welches Wort reimt sich?", [["Haus – Maus / Hund → ", A("Maus")], ["Hose – Rose / Hase → ", A("Rose")], ["Baum – Traum / Blatt → ", A("Traum")], ["Hand – Sand / Fuß → ", A("Sand")]]),
    E("Welches Wort passt nicht zum Anlaut? Schreibe es auf.", [["Ball, Banane, Sonne → ", A("Sonne")], ["Lampe, Mond, Löwe → ", A("Mond")], ["Tisch, Tasse, Fisch → ", A("Fisch")], ["Affe, Apfel, Igel → ", A("Igel")]]),
    E("Finde selbst ein Wort mit diesem Anlaut:", [["M → ", OPEN], ["S → ", OPEN], ["B → ", OPEN], ["A → ", OPEN]])
  ];
  FIX["ws-22"] = [
    E("Schreibe das Wort in Druckschrift ab:", [["Hund → ", A("Hund")], ["Maus → ", A("Maus")], ["Sonne → ", A("Sonne")], ["Ball → ", A("Ball")], ["Schule → ", A("Schule")], ["Blume → ", A("Blume")]]),
    E("Welches Wort ist richtig geschrieben? Schreibe es ab.", [["Hunt / Hund → ", A("Hund")], ["Sonnne / Sonne → ", A("Sonne")], ["Bal / Ball → ", A("Ball")], ["Kaze / Katze → ", A("Katze")], ["Fichs / Fisch → ", A("Fisch")], ["Maüs / Maus → ", A("Maus")]]),
    E("Groß oder klein? Schreibe das Wort richtig.", [["hund → ", A("Hund")], ["Ball → ", A("Ball")], ["sonne → ", A("Sonne")], ["laufen → ", A("laufen")], ["maus → ", A("Maus")], ["spielen → ", A("spielen")]]),
    E("Welcher Buchstabe fehlt?", [["Hu_d → ", A("n")], ["Ma_s → ", A("u")], ["Ba_m → ", A("u")], ["So_ne → ", A("n")], ["_all (zum Spielen) → ", A("B")], ["F_sch → ", A("i")]]),
    E("Ordne die Buchstaben zu einem Wort:", [["D / H / N / U → ", A("HUND", ["Hund"])], ["A / M / S / U → ", A("MAUS", ["Maus"])], ["A / B / L / L → ", A("BALL", ["Ball"])], ["A / H / S / U → ", A("HAUS", ["Haus"])]]),
    E("Nomen oder Tunwort? Schreibe Nomen oder Tunwort.", [["Katze → ", A("Nomen")], ["rennen → ", A("Tunwort", ["Verb"])], ["Tisch → ", A("Tisch") === "x" ? A("x") : A("Nomen")], ["lachen → ", A("Tunwort", ["Verb"])], ["Apfel → ", A("Nomen")], ["schlafen → ", A("Tunwort", ["Verb"])]]),
    E("Setze den richtigen Artikel ein: der, die oder das.", [["( ? ) Hund → ", A("der")], ["( ? ) Katze → ", A("die")], ["( ? ) Haus → ", A("das")], ["( ? ) Sonne → ", A("die")], ["( ? ) Ball → ", A("der")], ["( ? ) Kind → ", A("das")]]),
    E("Welches Wort passt zum Bild? Schreibe es ab.", [["🐶 (Hund / Katze) → ", A("Hund")], ["🌞 (Sonne / Mond) → ", A("Sonne")], ["🐟 (Fisch / Vogel) → ", A("Fisch")], ["🌳 (Baum / Blume) → ", A("Baum")], ["🚗 (Auto / Bus) → ", A("Auto")]]),
    E("Schreibe das Gegenteil:", [["groß → ", A("klein")], ["kalt → ", A("warm", ["heiß"])], ["schnell → ", A("langsam")], ["hell → ", A("dunkel")], ["laut → ", A("leise")]]),
    E("ABC: Welcher Buchstabe kommt danach?", [["A, B, ", A("C")], ["D, E, ", A("F")], ["M, N, ", A("O")], ["R, S, ", A("T")], ["X, Y, ", A("Z")]])
  ];
  FIX["ws-23"] = [
    E("Ordne die Wörter zu einem Satz. Schreibe den ganzen Satz.", [["spielt. / Der / Hund → ", A("Der Hund spielt.", ["Der Hund spielt"])], ["scheint. / Sonne / Die → ", A("Die Sonne scheint.", ["Die Sonne scheint"])], ["Mia / liest. → ", A("Mia liest.", ["Mia liest"])], ["ist / Der / rot. / Ball → ", A("Der Ball ist rot.", ["Der Ball ist rot"])], ["läuft / Die / schnell. / Katze → ", A("Die Katze läuft schnell.", ["Die Katze läuft schnell"])]]),
    E("Satzanfang groß, Satzende mit Punkt. Schreibe den Satz richtig.", [["der hund bellt → ", A("Der Hund bellt.", ["Der Hund bellt"])], ["die sonne scheint → ", A("Die Sonne scheint.", ["Die Sonne scheint"])], ["ich gehe in die schule → ", A("Ich gehe in die Schule.", ["Ich gehe in die Schule"])], ["das kind lacht → ", A("Das Kind lacht.", ["Das Kind lacht"])]]),
    E("Welches Satzzeichen passt? (. ? !)", [["Wie heißt du ", A("?")], ["Ich lese ein Buch ", A(".")], ["Pass auf ", A("!")], ["Wo ist mein Ball ", A("?")], ["Die Katze schläft ", A(".")], ["Hilfe ", A("!")]]),
    E("Ergänze das passende Wort.", [["Der Hund ", A("bellt", ["läuft", "schläft", "spielt"]), "."], ["Die Sonne ", A("scheint", ["lacht"]), "."], ["Der Vogel ", A("fliegt", ["singt"]), "."], ["Ich ", A("lese", ["schreibe", "male"]), " ein Buch."]]),
    E("Ist das ein ganzer Satz? Schreibe ja oder nein.", [["Der Ball ist rot. → ", A("ja")], ["Hund der → ", A("nein")], ["Die Kinder spielen im Garten. → ", A("ja")], ["schnell läuft → ", A("nein")], ["Meine Mama kocht Suppe. → ", A("ja")]]),
    E("Lies die kleine Geschichte: „Tom hat einen Hund. Der Hund heißt Bello. Bello spielt gern mit dem Ball. Tom wirft den Ball. Bello holt ihn zurück.“", [["Wie heißt der Hund? → ", A("Bello")], ["Womit spielt Bello gern? → ", A("Ball", ["mit dem Ball", "dem Ball"])], ["Wer wirft den Ball? → ", A("Tom")], ["Was macht Bello mit dem Ball? → ", A("Er holt ihn zurück.", ["holt ihn zurück", "Bello holt ihn zurück", "zurückholen", "er holt ihn"])]]),
    E("Lies die Geschichte: „Lena geht in den Garten. Dort blühen bunte Blumen. Lena pflückt eine gelbe Blume für ihre Mama.“", [["Wohin geht Lena? → ", A("in den Garten", ["Garten", "in den garten"])], ["Was blüht im Garten? → ", A("bunte Blumen", ["Blumen"])], ["Welche Farbe hat die Blume für Mama? → ", A("gelb", ["gelbe"])], ["Für wen pflückt Lena die Blume? → ", A("für ihre Mama", ["Mama", "ihre Mama", "für Mama"])]]),
    E("Bringe die Sätze in die richtige Reihenfolge (1, 2, 3).", [["Der Schneemann schmilzt. → ", A(3)], ["Es schneit. → ", A(1)], ["Die Kinder bauen einen Schneemann. → ", A(2)]]),
    E("Schreibe selbst einen Satz mit dem Wort:", [["Hund → ", OPEN], ["Schule → ", OPEN], ["spielen → ", OPEN]]),
    E("Wie geht die Geschichte weiter? Schreibe einen Satz.", [["Der kleine Igel findet einen Apfel. Dann … → ", OPEN]])
  ];
  FIX["ws-24"] = [
    E("Welches Wort passt zum Bild? Schreibe es ab.", [["🐱 (Hund / Katze) → ", A("Katze")], ["🌙 (Sonne / Mond) → ", A("Mond")], ["🐦 (Fisch / Vogel) → ", A("Vogel")], ["🏠 (Haus / Baum) → ", A("Haus")], ["⚽ (Ball / Buch) → ", A("Ball")]]),
    E("Lies das Wort und schreibe den Anfangsbuchstaben.", [["Blume → ", A("B")], ["Tisch → ", A("T")], ["Rose → ", A("R")], ["Lampe → ", A("L")], ["Wolke → ", A("W")]]),
    E("Lies und ergänze das passende Wort (Ball, Buch, Bett, Brot).", [["Ich spiele mit dem ", A("Ball"), "."], ["Ich lese ein ", A("Buch"), "."], ["Ich schlafe im ", A("Bett"), "."], ["Ich esse ein ", A("Brot"), "."]]),
    E("Lies den Satz. Stimmt er? Schreibe ja oder nein.", [["Ein Fisch kann schwimmen. → ", A("ja")], ["Ein Hund kann fliegen. → ", A("nein")], ["Die Sonne ist heiß. → ", A("ja")], ["Schnee ist warm. → ", A("nein")], ["Ein Vogel hat Flügel. → ", A("ja")], ["Ein Elefant ist klein. → ", A("nein")]]),
    E("Lies die Frage und antworte mit ja oder nein.", [["Hat ein Vogel zwei Flügel? → ", A("ja")], ["Ist Eis heiß? → ", A("nein")], ["Kann ein Fisch schwimmen? → ", A("ja")], ["Hat ein Hund Federn? → ", A("nein")], ["Ist die Banane gelb? → ", A("ja")]]),
    E("Lies und verbinde: Welches Wort passt? Schreibe das passende Wort (kalt, nass, süß, rund).", [["Schnee ist ", A("kalt"), "."], ["Regen macht ", A("nass"), "."], ["Zucker ist ", A("süß"), "."], ["Ein Ball ist ", A("rund"), "."]]),
    E("Lies den kurzen Text: „Heute ist Montag. Anna geht in die Schule. Sie hat Sport. Anna freut sich auf das Turnen.“", [["Welcher Tag ist heute? → ", A("Montag")], ["Wohin geht Anna? → ", A("in die Schule", ["Schule", "zur Schule"])], ["Was hat Anna heute? → ", A("Sport")], ["Worauf freut sich Anna? → ", A("auf das Turnen", ["Turnen", "das Turnen", "aufs Turnen"])]]),
    E("Lies und finde das Reimwort.", [["Maus – ", A("Haus", ["Laus", "raus"])], ["Ball – ", A("Fall", ["Stall", "Wall", "Knall", "Schall", "Hall"])], ["Sonne – ", A("Tonne", ["Wonne", "Nonne"])]]),
    E("Welches Wort ist gleich? Schreibe es ab.", [["Hund – Hand / Hund / Hunde → ", A("Hund")], ["Ball – Baum / Ball / Bald → ", A("Ball")], ["Rose – Hose / Rose / Rosi → ", A("Rose")]]),
    E("Lies und schreibe die Antwort.", [["Welche Farbe hat Gras? → ", A("grün")], ["Wie viele Beine hat ein Hund? → ", A(4)], ["Was trinken wir, wenn wir Durst haben? → ", A("Wasser", ["Saft", "Tee", "Milch"])]])
  ];
  FIX["ws-25"] = [
    E("Zuhören und verstehen: Mama sagt: „Räum bitte dein Zimmer auf und putz dir die Zähne.“", [["Was soll das Kind zuerst tun? → ", A("Zimmer aufräumen", ["das Zimmer aufräumen", "sein Zimmer aufräumen", "aufräumen", "Zimmer aufraumen"])], ["Was soll es danach tun? → ", A("Zähne putzen", ["die Zähne putzen", "Zähneputzen"])]]),
    E("Höflich sprechen: Was sagst du?", [["Du möchtest etwas haben. → ", A("bitte", ["Bitte"])], ["Du hast etwas bekommen. → ", A("danke", ["Danke", "Danke schön"])], ["Du triffst morgens die Lehrerin. → ", A("Guten Morgen", ["Hallo", "Guten Morgen!"])], ["Du gehst nach Hause. → ", A("Tschüss", ["Auf Wiedersehen", "Tschüs", "Bis morgen"])]]),
    E("Eine Geschichte nacherzählen: „Ein Frosch sitzt am Teich. Er springt ins Wasser. Dort trifft er einen Fisch.“", [["Wo sitzt der Frosch? → ", A("am Teich", ["Teich"])], ["Wohin springt der Frosch? → ", A("ins Wasser", ["in das Wasser", "Wasser"])], ["Wen trifft er dort? → ", A("einen Fisch", ["Fisch", "einen fisch", "den Fisch"])]]),
    E("Bringe die Geschichte in die richtige Reihenfolge (1, 2, 3).", [["Das Küken schlüpft aus dem Ei. → ", A(2)], ["Die Henne legt ein Ei. → ", A(1)], ["Das Küken läuft zur Henne. → ", A(3)]]),
    E("Fragen stellen: Welches Fragewort passt? (Wer, Wo, Was, Wann)", [["( ? ) ist das? – Das ist mein Bruder. → ", A("Wer")], ["( ? ) liegt der Ball? – Unter dem Tisch. → ", A("Wo")], ["( ? ) machst du? – Ich male. → ", A("Was")], ["( ? ) kommst du? – Um drei Uhr. → ", A("Wann")]]),
    E("Gefühle erzählen: Wie fühlst du dich?", [["Du bekommst ein Geschenk. → ", A("froh", ["glücklich", "fröhlich", "freudig", "gut"])], ["Dein Turm fällt um. → ", A("traurig", ["wütend", "ärgerlich", "sauer", "enttäuscht"])], ["Ein großer Hund bellt dich an. → ", A("ängstlich", ["erschrocken", "ängstlich", "ich habe Angst", "Angst"])]]),
    E("Zuhören: Wer spricht? (Lehrerin, Arzt, Verkäuferin)", [["„Öffnet bitte eure Hefte.“ → ", A("Lehrerin", ["die Lehrerin", "Lehrer"])], ["„Was tut dir weh?“ → ", A("Arzt", ["der Arzt", "Ärztin", "die Ärztin"])], ["„Das kostet 2 Euro.“ → ", A("Verkäuferin", ["die Verkäuferin", "Verkäufer", "der Verkäufer"])]]),
    E("Erzähle von deinem Wochenende. Schreibe einen Satz.", [["Am Wochenende … → ", OPEN]]),
    E("Beschreibe dein Lieblingstier. Schreibe zwei Sätze.", [["Mein Lieblingstier … → ", OPEN]]),
    E("Gesprächsregeln: Stimmt das? Schreibe ja oder nein.", [["Ich höre zu, wenn andere sprechen. → ", A("ja")], ["Ich rufe laut dazwischen. → ", A("nein")], ["Ich melde mich, wenn ich etwas sagen möchte. → ", A("ja")], ["Ich lache andere aus. → ", A("nein")]])
  ];

  /* ======================= ENGLISCH ======================= */
  FIX["ws-41"] = [
    E("Match the greeting. Write the German word. (Hallo / Tschüss / Guten Morgen / Gute Nacht)", [["Hello → ", A("Hallo")], ["Good morning → ", A("Guten Morgen")], ["Goodbye → ", A("Tschüss", ["Tschüs", "Auf Wiedersehen"])], ["Good night → ", A("Gute Nacht")]]),
    E("Complete the dialogue.", [["A: Hello! B: ", A("Hello", ["Hi"]), "!"], ["A: What is your name? B: My name ", A("is"), " Tom."], ["A: How are you? B: I am ", A("fine", ["good", "great", "happy"]), ", thank you."], ["A: Goodbye! B: ", A("Goodbye", ["Bye", "Bye-bye"]), "!"]]),
    E("Classroom instructions: What do you do? Write the German meaning. (Setz dich / Steh auf / Hör zu / Schau her)", [["Sit down → ", A("Setz dich", ["Hinsetzen", "Setzt euch"])], ["Stand up → ", A("Steh auf", ["Aufstehen", "Steht auf"])], ["Listen → ", A("Hör zu", ["Zuhören", "Hört zu"])], ["Look → ", A("Schau her", ["Schau", "Guck", "Schaut"])]]),
    E("Classroom words: Write the English word. (book, pen, pencil, bag, ruler)", [["Buch → ", A("book")], ["Kugelschreiber → ", A("pen")], ["Bleistift → ", A("pencil")], ["Tasche → ", A("bag")], ["Lineal → ", A("ruler")]]),
    E("Polite words: Fill in please, thank you or sorry.", [["Can I have a pen, ", A("please"), "?"], ["Here you are. – ", A("Thank you", ["Thanks"]), "!"], ["Oh, I am ", A("sorry"), "!"]]),
    E("Say hello: Which greeting fits?", [["In the morning: Good ", A("morning")], ["In the afternoon: Good ", A("afternoon")], ["In the evening: Good ", A("evening")]]),
    E("Put the letters in the right order.", [["L / O / L / E / H → ", A("HELLO", ["Hello", "hello"])], ["E / Y / B → ", A("BYE", ["Bye", "bye"])], ["S / E / Y → ", A("YES", ["Yes", "yes"])]]),
    E("Yes or no? Answer.", [["Is 'hello' a greeting? → ", A("yes")], ["Do you say 'goodbye' when you come in? → ", A("no")], ["Is 'book' a classroom word? → ", A("yes")]]),
    E("Write the missing word.", [["My ", A("name"), " is Anna."], ["I am ", A("six", ["seven", "eight", "five"]), " years old."], ["Nice to ", A("meet"), " you."]]),
    E("Introduce yourself. Write two sentences.", [["Hello! My name is … → ", OPEN]])
  ];
  FIX["ws-42"] = [
    E("Colours: Write the English colour.", [["rot → ", A("red")], ["blau → ", A("blue")], ["grün → ", A("green")], ["gelb → ", A("yellow")], ["schwarz → ", A("black")], ["weiß → ", A("white")], ["rosa → ", A("pink")], ["braun → ", A("brown")]]),
    E("What colour is it? Write the English colour.", [["A banana is ", A("yellow"), "."], ["Grass is ", A("green"), "."], ["The sky is ", A("blue"), "."], ["Snow is ", A("white"), "."], ["A tomato is ", A("red"), "."], ["Chocolate is ", A("brown"), "."]]),
    E("Shapes: Write the English shape. (circle, square, triangle, rectangle, star, heart)", [["Kreis → ", A("circle")], ["Quadrat → ", A("square")], ["Dreieck → ", A("triangle")], ["Rechteck → ", A("rectangle")], ["Stern → ", A("star")], ["Herz → ", A("heart")]]),
    E("How many corners? Write the number.", [["A triangle has ", A(3), " corners."], ["A square has ", A(4), " corners."], ["A circle has ", A(0), " corners."], ["A rectangle has ", A(4), " corners."]]),
    E("Colour and shape together: Complete.", [["A stop sign is a red … (in many picture books: a red circle) → a red ", A("circle")], ["The sun is a yellow ", A("circle")], ["A slice of pizza looks like a ", A("triangle")]]),
    E("Mix two colours. What colour do you get?", [["blue + yellow = ", A("green")], ["red + yellow = ", A("orange")], ["red + blue = ", A("purple", ["violet"])], ["black + white = ", A("grey", ["gray"])]]),
    E("Odd one out: Write the word that does not fit.", [["red, blue, dog → ", A("dog")], ["circle, square, green → ", A("green")], ["cat, yellow, black → ", A("cat")]]),
    E("Put the letters in the right order.", [["E / R / D → ", A("RED", ["red", "Red"])], ["U / B / E / L → ", A("BLUE", ["blue", "Blue"])], ["R / T / S / A → ", A("STAR", ["star", "Star"])]]),
    E("Translate into German.", [["green → ", A("grün")], ["black → ", A("schwarz")], ["circle → ", A("Kreis")], ["heart → ", A("Herz")]]),
    E("My favourite colour: Write a sentence.", [["My favourite colour is … → ", OPEN]])
  ];
  FIX["ws-43"] = [
    E("Numbers: Write the English number word.", [["1 → ", A("one")], ["2 → ", A("two")], ["3 → ", A("three")], ["4 → ", A("four")], ["5 → ", A("five")], ["6 → ", A("six")], ["7 → ", A("seven")], ["8 → ", A("eight")], ["9 → ", A("nine")], ["10 → ", A("ten")]]),
    E("Numbers 11–20: Write the English number word.", [["11 → ", A("eleven")], ["12 → ", A("twelve")], ["15 → ", A("fifteen")], ["20 → ", A("twenty")]]),
    E("Write the number.", [["seven → ", A(7)], ["three → ", A(3)], ["ten → ", A(10)], ["twelve → ", A(12)], ["twenty → ", A(20)], ["five → ", A(5)]]),
    E("Count on. Write the next number word.", [["one, two, ", A("three")], ["four, five, ", A("six")], ["eight, nine, ", A("ten")], ["eleven, twelve, ", A("thirteen")], ["nineteen, ", A("twenty")]]),
    E("Count back. Write the number word.", [["ten, nine, ", A("eight")], ["five, four, ", A("three")], ["two, ", A("one")]]),
    E("How many? Count and write the English number word.", [["●●● → ", A("three")], ["●●●●● → ", A("five")], ["●●●●●●● → ", A("seven")], ["●● → ", A("two")], ["●●●●●●●●● → ", A("nine")]]),
    E("Maths in English: Write the answer as a number word.", [["two + three = ", A("five")], ["four + one = ", A("five")], ["six − two = ", A("four")], ["ten − five = ", A("five")], ["three + three = ", A("six")]]),
    E("How old are you? Complete.", [["I am ", A("six", ["seven", "eight", "five"]), " years old."]]),
    E("Put the letters in the right order.", [["E / N / O → ", A("ONE", ["one", "One"])], ["O / W / T → ", A("TWO", ["two", "Two"])], ["N / E / T → ", A("TEN", ["ten", "Ten"])]]),
    E("Odd one out: Write the word that does not fit.", [["one, two, red → ", A("red")], ["cat, five, six → ", A("cat")], ["blue, green, ten → ", A("ten")]])
  ];
  FIX["ws-44"] = [
    E("My schoolbag: Write the English word. (book, pencil, pen, rubber, ruler, scissors, glue, bag)", [["Buch → ", A("book")], ["Bleistift → ", A("pencil")], ["Kugelschreiber → ", A("pen")], ["Radiergummi → ", A("rubber", ["eraser"])], ["Lineal → ", A("ruler")], ["Schere → ", A("scissors")], ["Kleber → ", A("glue")], ["Schultasche → ", A("bag", ["schoolbag", "school bag"])]]),
    E("What is in my schoolbag? Complete with a/an.", [["I have ", A("a"), " book."], ["I have ", A("an"), " eraser."], ["I have ", A("a"), " ruler."], ["I have ", A("an"), " apple."]]),
    E("What do I do with it? Match. (read, write, cut, draw a line)", [["book → I ", A("read")], ["pen → I ", A("write")], ["scissors → I ", A("cut")], ["ruler → I ", A("draw a line", ["draw lines"])]]),
    E("Colours of things: Complete.", [["My pencil is ", A("yellow", ["red", "blue", "green"]), "."], ["The blackboard is ", A("black", ["green"]), "."]]),
    E("Singular or plural? Write the plural.", [["one book, two ", A("books")], ["one pen, three ", A("pens")], ["one ruler, two ", A("rulers")], ["one bag, four ", A("bags")]]),
    E("Classroom things: Write the English word. (table, chair, door, window, board)", [["Tisch → ", A("table", ["desk"])], ["Stuhl → ", A("chair")], ["Tür → ", A("door")], ["Fenster → ", A("window")], ["Tafel → ", A("board", ["blackboard"])]]),
    E("Odd one out: Write the word that does not fit.", [["pen, pencil, dog → ", A("dog")], ["book, cat, rubber → ", A("cat")], ["ruler, glue, apple → ", A("apple")]]),
    E("Put the letters in the right order.", [["K / O / O / B → ", A("BOOK", ["book", "Book"])], ["N / E / P → ", A("PEN", ["pen", "Pen"])], ["G / A / B → ", A("BAG", ["bag", "Bag"])]]),
    E("Translate into German.", [["scissors → ", A("Schere")], ["glue → ", A("Kleber", ["Klebstoff"])], ["rubber → ", A("Radiergummi", ["Radierer"])], ["window → ", A("Fenster")]]),
    E("What is in your schoolbag? Write a sentence.", [["In my schoolbag I have … → ", OPEN]])
  ];
  FIX["ws-45"] = [
    E("Rhymes: Which word rhymes? Write it.", [["cat – hat / dog → ", A("hat")], ["dog – frog / sun → ", A("frog")], ["bee – tree / cat → ", A("tree")], ["mouse – house / ball → ", A("house")], ["cake – snake / fish → ", A("snake")], ["ball – wall / pen → ", A("wall")]]),
    E("Rhyme time: Find a rhyming word. (hen, star, king)", [["pen – ", A("hen", ["ten", "men"])], ["car – ", A("star", ["far"])], ["ring – ", A("king", ["sing"])]]),
    E("Listen and find the first sound. Write the first letter.", [["sun → ", A("s")], ["moon → ", A("m")], ["apple → ", A("a")], ["tiger → ", A("t")], ["fish → ", A("f")]]),
    E("Songs: Complete 'Head, shoulders, knees and toes'.", [["Head, shoulders, knees and ", A("toes")], ["Eyes and ears and mouth and ", A("nose")]]),
    E("Songs: Complete 'Twinkle, twinkle, little star'.", [["Twinkle, twinkle, little ", A("star")], ["How I wonder what you ", A("are")]]),
    E("Old MacDonald: Which sound does the animal make?", [["The cow says ", A("moo", ["moo moo"]), "."], ["The dog says ", A("woof", ["bow wow", "woof woof"]), "."], ["The cat says ", A("meow", ["miaow", "mew"]), "."], ["The duck says ", A("quack", ["quack quack"]), "."]]),
    E("Days of the week song: What comes next?", [["Monday, Tuesday, ", A("Wednesday")], ["Thursday, Friday, ", A("Saturday")], ["Saturday, ", A("Sunday")]]),
    E("Listen: Same first sound? Write yes or no.", [["sun – sock → ", A("yes")], ["cat – dog → ", A("no")], ["ball – book → ", A("yes")], ["fish – moon → ", A("no")]]),
    E("Odd one out: Which word does not rhyme?", [["cat, hat, dog → ", A("dog")], ["bee, tree, sun → ", A("sun")], ["frog, dog, cake → ", A("cake")]]),
    E("Write your own rhyme.", [["A word that rhymes with 'cat': → ", A("hat", ["bat", "mat", "rat", "sat", "fat", "pat"])]])
  ];

  /* ======================= HSU answer keys (#1-#5) ======================= */
  var WEATHER = ["Sonne", "Regen", "Schnee", "Wind", "Wolken", "Nebel", "Gewitter", "Hagel", "bewölkt", "sonnig", "regnerisch"];
  HSU["ws-61"] = [
    [A("Sonne", WEATHER), A("Regen", WEATHER), A("Schnee", WEATHER)],
    [A("Sie gefriert.", ["gefriert", "sie friert", "friert", "sie wird zu Eis", "wird zu Eis", "das Wasser gefriert", "sie wird fest", "Eis", "sie vereist"])],
    [A("Er schmilzt.", ["schmilzt", "er wird zu Wasser", "wird zu Wasser", "er taut", "taut"])],
    [A("zum Trinken", ["trinken", "zum Trinken", "zum Waschen", "waschen", "zum Leben", "zum Wachsen", "gießen", "zum Gießen", "zum Kochen"]), A("zum Waschen", ["trinken", "zum Trinken", "zum Waschen", "waschen", "zum Leben", "zum Wachsen", "gießen", "zum Gießen", "zum Kochen"])],
    [A("Regenjacke", ["Regenjacke", "Gummistiefel", "Regenschirm", "Regenmantel", "Regenhose", "Kapuze"]), A("Gummistiefel", ["Regenjacke", "Gummistiefel", "Regenschirm", "Regenmantel", "Regenhose", "Kapuze"])],
    [A("Mütze", ["Mütze", "Schal", "Handschuhe", "Winterjacke", "Winterstiefel", "dicke Jacke", "Schneehose", "warme Jacke"]), A("Schal", ["Mütze", "Schal", "Handschuhe", "Winterjacke", "Winterstiefel", "dicke Jacke", "Schneehose", "warme Jacke"])],
    [A("Wolken", ["aus den Wolken", "aus Wolken", "Wolke", "von den Wolken"])],
    [A("Sie trocknet.", ["trocknet", "sie wird trocken", "wird trocken"])],
    [A("fest")],
    [A("flüssig")],
    [A("Bäume bewegen sich", ["die Bäume bewegen sich", "Äste bewegen sich", "Blätter fliegen", "es rauscht", "Haare wehen", "Blätter bewegen sich", "Zweige bewegen sich"])],
    [A("Wasserhahn zudrehen", ["den Wasserhahn zudrehen", "duschen statt baden", "Wasserhahn beim Zähneputzen zudrehen", "nicht zu lange duschen", "Regenwasser sammeln", "Hahn zudrehen"])],
    [A("Sonne", ["Sonne", "Regen", "Sonnenlicht", "Sonnenschein"]), A("Regen", ["Sonne", "Regen", "Sonnenlicht", "Sonnenschein"])],
    null,
    null
  ];
  var SINNE = ["Sehen", "Hören", "Riechen", "Schmecken", "Tasten", "Fühlen", "sehen", "hören", "riechen", "schmecken", "tasten", "fühlen", "Sehsinn", "Hörsinn", "Geruchssinn", "Geschmackssinn", "Tastsinn"];
  HSU["ws-62"] = [
    [A("Sehen", SINNE), A("Hören", SINNE), A("Riechen", SINNE), A("Schmecken", SINNE), A("Tasten", SINNE)],
    [A("Ohren", ["Ohren", "die Ohren", "Ohr"]), A("Nase", ["Nase", "die Nase"])],
    [A("vor dem Essen", ["vor dem Essen", "nach der Toilette", "nach dem Toilettengang", "nach dem Spielen draußen", "nach dem Spielen", "nach dem Naseputzen", "wenn sie schmutzig sind"]), A("nach der Toilette", ["vor dem Essen", "nach der Toilette", "nach dem Toilettengang", "nach dem Spielen draußen", "nach dem Spielen", "nach dem Naseputzen", "wenn sie schmutzig sind"])],
    [A("30", ["20", "30 Sekunden", "20 Sekunden"])],
    [A("2", ["zweimal", "2 mal", "zweimal am Tag", "2-mal", "morgens und abends", "3", "dreimal"])],
    [A("Zunge", ["die Zunge", "mit der Zunge"])],
    [null, null, null, null],
    [A("damit wir nicht krank werden", ["damit wir gesund bleiben", "gegen Bakterien", "weil Keime krank machen", "um Keime zu entfernen", "damit keine Keime in den Mund kommen", "gegen Krankheiten"])],
    [A("Zahnbürste", ["Zahnbürste", "Zahnpasta", "Zahnputzbecher", "Wasser", "Zahnseide"]), A("Zahnpasta", ["Zahnbürste", "Zahnpasta", "Zahnputzbecher", "Wasser", "Zahnseide"])],
    [A("Armbeuge", ["Hand", "Ellenbeuge", "den Ärmel", "Ärmel"])],
    [null, null],
    [A("damit die Augen nicht müde werden", ["damit wir gut sehen", "um die Augen zu schonen", "sonst werden die Augen müde", "für gute Sicht", "damit wir alles gut erkennen"])],
    [A("Tastsinn", ["Fühlen", "fühlen", "Tasten", "tasten", "der Tastsinn", "Haut"])],
    null,
    null
  ];
  var JZ = ["Frühling", "Sommer", "Herbst", "Winter"];
  HSU["ws-63"] = [
    [A("Frühling"), A("Sommer"), A("Herbst"), A("Winter")],
    [A("Frühling", ["im Frühling"])],
    [A("Herbst", ["im Herbst"])],
    [A("Mütze", ["Mütze", "Schal", "Handschuhe", "Winterjacke", "Winterstiefel", "dicke Jacke", "Schneehose", "Pullover"]), A("Schal", ["Mütze", "Schal", "Handschuhe", "Winterjacke", "Winterstiefel", "dicke Jacke", "Schneehose", "Pullover"])],
    [A("T-Shirt", ["T-Shirt", "Shorts", "kurze Hose", "Sonnenhut", "Sandale", "Sandalen", "Kleid", "Badehose", "Sommerkleid"]), A("Shorts", ["T-Shirt", "Shorts", "kurze Hose", "Sonnenhut", "Sandale", "Sandalen", "Kleid", "Badehose", "Sommerkleid"])],
    [A("Sommer")],
    [A("Winter", ["im Winter"])],
    [A("Sie füttern die Vögel.", ["Vögel füttern", "füttern", "mit einem Vogelhaus", "Futterhaus aufstellen", "Körner streuen", "sie füttern sie"])],
    [A("Schwalbe", ["Storch", "Kuckuck", "Schwalbe", "Star", "Kranich"])],
    [A("Äpfel", ["Äpfel", "Birnen", "Kürbis", "Kartoffeln", "Trauben", "Pflaumen", "Nüsse", "Kastanien", "Apfel", "Birne"]), A("Birnen", ["Äpfel", "Birnen", "Kürbis", "Kartoffeln", "Trauben", "Pflaumen", "Nüsse", "Kastanien", "Apfel", "Birne"])],
    null,
    [A("Sommer", ["im Sommer"])],
    [A("März"), A("April"), A("Mai")],
    [A("weil es im Herbst oft regnet", ["weil es regnet", "sie schützt vor Regen", "damit man trocken bleibt", "gegen Regen", "weil es nass ist"])],
    null
  ];
  HSU["ws-64"] = [
    null,
    [A("links, rechts, links", ["links und rechts", "nach links und rechts", "links rechts links", "nach links, rechts und links", "in beide Richtungen", "links, rechts und links"])],
    [A("stehen bleiben", ["stehenbleiben", "warten", "ich bleibe stehen", "stehen bleiben und warten", "anhalten"])],
    [A("über die Straße gehen", ["gehen", "hinübergehen", "ich darf gehen", "die Straße überqueren", "rübergehen"])],
    [A("Zebrastreifen", ["Zebrastreifen", "Ampel", "Fußgängerampel", "Unterführung", "Brücke", "an der Ampel"]), A("Ampel", ["Zebrastreifen", "Ampel", "Fußgängerampel", "Unterführung", "Brücke", "an der Ampel"])],
    [A("damit Autofahrer uns sehen", ["damit man uns sieht", "Autofahrer sehen uns besser", "weil sie leuchten", "damit man im Dunkeln gesehen wird", "sie reflektieren das Licht"])],
    [A("nah an den Häusern", ["an den Häusern", "auf der Seite der Häuser", "innen", "weg von der Straße"])],
    null,
    null,
    [A("weil Autofahrer uns nicht sehen", ["Autofahrer sehen uns nicht", "weil Autos plötzlich kommen können", "weil man uns nicht sieht", "weil ein Auto kommen kann"])],
    null,
    [A("Schülerlotse", ["der Schülerlotse", "Lotsin", "Schülerlotsin", "Polizei", "Schulweghelfer", "Schulweghelferin"])],
    [A("Gehweg", ["Fußweg", "Gehweg", "Weg nur für Fußgänger", "Fußgängerweg", "hier dürfen nur Fußgänger gehen"])],
    [A("es ist gesund", ["gesund", "Bewegung ist gesund", "man bewegt sich", "gut für die Umwelt", "umweltfreundlich", "man ist wach"])],
    [A("schauen", ["sehen", "gucken", "erst schauen"]), A("gehen", ["dann gehen", "losgehen"])]
  ];
  var MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  HSU["ws-65"] = [
    [A("Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag", ["Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag"])],
    [A("Samstag"), A("Sonntag")],
    [A("12", ["zwölf"])],
    [A("Donnerstag")],
    null,
    [A("Aufstehen, Schule, Abendessen, Schlafen", ["Aufstehen Schule Abendessen Schlafen"])],
    MON.map(function (x, i) { return i === 0 ? A(x) : x; }).slice(0, 1).concat([]),
    [A("7", ["sieben"])],
    [A("Januar"), A("Dezember")],
    [A("am Tag", ["Tag", "tagsüber"])],
    null,
    [A("Februar")],
    null,
    [A("60", ["sechzig"])],
    null
  ];
  HSU["ws-65"][6] = [A("Januar", MON)];

  /* ============== Extra exercises for new Grade 1 sheets #6-#10 ============== */
  ADD["ws-81"] = [
    E("Male die geraden Zahlen an. Schreibe alle geraden Zahlen bis 20 der Reihe nach:", [["", A("2, 4, 6, 8, 10, 12, 14, 16, 18, 20", ["2 4 6 8 10 12 14 16 18 20", "2,4,6,8,10,12,14,16,18,20"])]]),
    E("Gerade oder ungerade? Rechne zuerst.", [["3 + 4 = ", A(7), " → ", A("ungerade")], ["5 + 5 = ", A(10), " → ", A("gerade")], ["12 − 3 = ", A(9), " → ", A("ungerade")], ["9 + 9 = ", A(18), " → ", A("gerade")]]),
    E("Ergänze den Satz:", [["Eine gerade Zahl kann man gerecht in ", A(2), " gleiche Teile teilen."], ["Bei einer ungeraden Zahl bleibt beim Teilen in Paare ", A(1), " übrig."], ["Die kleinste gerade Zahl größer als 0 ist die ", A(2), "."]])
  ];
  ADD["ws-82"] = [
    E("Vergleiche. Setze <, > oder = ein:", [["5 ", A("<"), " 9"], ["13 ", A(">"), " 11"], ["20 ", A("="), " 20"], ["8 ", A("<"), " 18"], ["17 ", A(">"), " 7"]]),
    E("Zähle rückwärts:", [["20, 19, 18, ", A(17), ", ", A(16)], ["10, 9, ", A(8), ", 7, ", A(6)], ["15, ", A(14), ", 13, ", A(12)]]),
    E("Zahlenstrahl: Welche Zahl liegt genau in der Mitte?", [["zwischen 2 und 4 → ", A(3)], ["zwischen 8 und 10 → ", A(9)], ["zwischen 10 und 20 → ", A(15)], ["zwischen 0 und 10 → ", A(5)], ["zwischen 14 und 16 → ", A(15)]])
  ];
  ADD["ws-83"] = [
    E("Muster fortsetzen: Welche Form kommt als Nächstes? (Kreis, Dreieck, Quadrat)", [["Kreis, Dreieck, Kreis, Dreieck, ", A("Kreis")], ["Quadrat, Quadrat, Kreis, Quadrat, Quadrat, ", A("Kreis")], ["Dreieck, Quadrat, Dreieck, Quadrat, ", A("Dreieck")]]),
    E("Formen im Alltag: Welche Form ist es?", [["Ein Spielwürfel hat Flächen in der Form eines ", A("Quadrats", ["Quadrat"])], ["Ein Rad ist ", A("rund", ["ein Kreis", "Kreis"])], ["Ein Dachgiebel sieht oft aus wie ein ", A("Dreieck")]]),
    E("Zähle die Ecken:", [["3 Dreiecke haben zusammen ", A(9), " Ecken."], ["2 Quadrate haben zusammen ", A(8), " Ecken."], ["1 Rechteck und 1 Dreieck haben zusammen ", A(7), " Ecken."], ["2 Kreise haben zusammen ", A(0), " Ecken."]])
  ];
  ADD["ws-84"] = [
    E("Ordne von kurz nach lang:", [["Lineal (30 cm), Radiergummi (4 cm), Bleistift (17 cm) → ", A("Radiergummi, Bleistift, Lineal", ["Radiergummi Bleistift Lineal"])]]),
    E("Miss mit Würfeln: Wie viele Würfel Unterschied?", [["Ein Stift ist 9 Würfel lang, ein anderer 4 Würfel. Unterschied: ", A(5), " Würfel"], ["Ein Band ist 12 Würfel lang, ein anderes 7 Würfel. Unterschied: ", A(5), " Würfel"], ["Ein Tisch ist 15 Würfel lang, ein Brett 8 Würfel. Unterschied: ", A(7), " Würfel"]]),
    E("Länger, kürzer oder gleich lang? Schreibe das Wort.", [["Ein Zug ist [ ? ] als ein Auto. → ", A("länger")], ["Ein Finger ist [ ? ] als ein Arm. → ", A("kürzer")], ["Zwei gleich lange Stifte sind [ ? ]. → ", A("gleich lang", ["gleich"])], ["Ein Meterstab ist [ ? ] als ein Lineal. → ", A("länger")]])
  ];
  ADD["ws-85"] = [
    E("Links oder rechts? Schreibe links oder rechts.", [["Das Gegenteil von rechts ist ", A("links"), "."], ["Beim Lesen beginnen wir ", A("links"), "."], ["Die meisten Kinder schreiben mit der rechten Hand. Sie schreiben mit der Hand ", A("rechts"), "."]]),
    E("Wo ist das Kind? In einer Reihe stehen 8 Kinder. Tim ist der 3. von vorne.", [["Wie viele Kinder stehen vor Tim? → ", A(2)], ["Wie viele Kinder stehen hinter Tim? → ", A(5)]]),
    E("Wege: Wie viele Schritte?", [["4 Schritte nach vorne und 3 Schritte nach vorne: ", A(7), " Schritte"], ["8 Schritte nach vorne, dann 3 Schritte zurück: ", A(5), " Schritte vom Start"], ["5 Schritte nach links und 5 Schritte nach rechts: ", A(0), " Schritte vom Start"]])
  ];
  ADD["ws-101"] = [
    E("Welches Wort reimt sich nicht? Schreibe es auf.", [["Haus, Maus, Ball → ", A("Ball")], ["Rose, Hose, Sonne → ", A("Sonne")], ["Fisch, Tisch, Hund → ", A("Hund")], ["Baum, Traum, Buch → ", A("Buch")]]),
    E("Bilde ein Reimwort. Tausche den Anlaut.", [["Aus „Haus“ mit M wird ", A("Maus")], ["Aus „Ball“ mit F wird ", A("Fall")], ["Aus „Hand“ mit S wird ", A("Sand")], ["Aus „Rose“ mit H wird ", A("Hose")]]),
    E("Reimen sich die Wörter? Schreibe ja oder nein.", [["Katze – Tatze → ", A("ja")], ["Hund – Mund → ", A("ja")], ["Ball – Buch → ", A("nein")], ["Nase – Hase → ", A("ja")], ["Sonne – Mond → ", A("nein")]])
  ];
  ADD["ws-102"] = [
    E("Welches Wort hat den gleichen Anlaut wie …?", [["Sonne: Suppe / Lampe → ", A("Suppe")], ["Ball: Blume / Katze → ", A("Blume")], ["Fisch: Fahrrad / Maus → ", A("Fahrrad")], ["Mond: Mütze / Rose → ", A("Mütze")]]),
    E("Welches Wort hat den gleichen Endlaut wie „Ball“?", [["Stuhl / Sonne → ", A("Stuhl")], ["Maus / Apfel → ", A("Apfel")], ["Vogel / Hund → ", A("Vogel")]]),
    E("Schreibe den Anlaut und den Endlaut.", [["Maus: Anlaut ", A("M"), ", Endlaut ", A("S", ["s"])], ["Brot: Anlaut ", A("B"), ", Endlaut ", A("T", ["t"])], ["Ofen: Anlaut ", A("O"), ", Endlaut ", A("N", ["n"])], ["Rad: Anlaut ", A("R"), ", Endlaut ", A("D", ["d"])]])
  ];
  ADD["ws-103"] = [
    E("Zähle die Selbstlaute (A, E, I, O, U) im Wort.", [["Banane → ", A(3)], ["Hund → ", A(1)], ["Elefant → ", A(3)], ["Sonne → ", A(2)], ["Auto → ", A(3)]]),
    E("Schreibe alle Selbstlaute der Reihe nach:", [["", A("A, E, I, O, U", ["A E I O U", "AEIOU", "a, e, i, o, u", "a e i o u"])]]),
    E("Selbstlaut oder Mitlaut? Schreibe S oder M.", [["A → ", A("S")], ["B → ", A("M")], ["E → ", A("S")], ["M → ", A("M")], ["U → ", A("S")], ["T → ", A("M")]])
  ];
  ADD["ws-104"] = [
    E("Setze die Wortteile zusammen. Schreibe das neue Wort.", [["Haus + Tür = ", A("Haustür")], ["Hand + Schuh = ", A("Handschuh")], ["Sonnen + Blume = ", A("Sonnenblume")], ["Regen + Schirm = ", A("Regenwurm") === "x" ? A("x") : A("Regenschirm")], ["Fuß + Ball = ", A("Fußball")]]),
    E("Zerlege das zusammengesetzte Wort.", [["Haustür → Haus + ", A("Tür")], ["Schneemann → Schnee + ", A("Mann")], ["Zahnbürste → Zahn + ", A("Bürste")], ["Apfelbaum → Apfel + ", A("Baum")]]),
    E("Wie viele Silben? Schreibe die Zahl.", [["Schmetterling (Schmet-ter-ling) → ", A(3)], ["Igel (I-gel) → ", A(2)], ["Kindergarten (Kin-der-gar-ten) → ", A(4)], ["Brot → ", A(1)]])
  ];
  ADD["ws-105"] = [
    E("Lies und ergänze das fehlende Wort.", [["Die Katze trinkt ", A("Milch", ["Wasser"]), "."], ["Der Vogel sitzt auf dem ", A("Baum", ["Ast", "Dach"]), "."], ["Im Winter fällt ", A("Schnee"), "."]]),
    E("Lies den Satz. Ist er richtig? Schreibe ja oder nein.", [["Ein Apfel ist eine Frucht. → ", A("ja")], ["Im Winter blühen die Blumen im Garten. → ", A("nein")], ["Die Sonne scheint am Tag. → ", A("ja")], ["Fische leben im Wasser. → ", A("ja")]]),
    E("Lies und ordne: Welches Wort passt zu welchem Tier? (bellt, miaut, wiehert)", [["Hund → ", A("bellt")], ["Katze → ", A("miaut")], ["Pferd → ", A("wiehert")]])
  ];
  ADD["ws-121"] = [
    E("Body: Write the English word. (head, hand, foot, eye, ear, nose, mouth, arm, leg)", [["Kopf → ", A("head")], ["Hand → ", A("hand")], ["Fuß → ", A("foot")], ["Auge → ", A("eye")], ["Ohr → ", A("ear")], ["Nase → ", A("nose")], ["Mund → ", A("mouth")], ["Arm → ", A("arm")], ["Bein → ", A("leg")]]),
    E("How many? Write the number.", [["I have ", A(2), " eyes."], ["I have ", A(2), " ears."], ["I have ", A(1), " nose."], ["I have ", A(10), " fingers."], ["I have ", A(2), " legs."]]),
    E("What do you do with it? (see, hear, smell, eat)", [["eyes → I ", A("see")], ["ears → I ", A("hear")], ["nose → I ", A("smell")], ["mouth → I ", A("eat", ["talk", "speak"])]])
  ];
  ADD["ws-122"] = [
    E("My family: Write the English word. (mother, father, sister, brother, grandma, grandpa, baby)", [["Mutter → ", A("mother", ["mum", "mom"])], ["Vater → ", A("father", ["dad"])], ["Schwester → ", A("sister")], ["Bruder → ", A("brother")], ["Oma → ", A("grandma", ["grandmother", "granny"])], ["Opa → ", A("grandpa", ["grandfather", "grandad"])], ["Baby → ", A("baby")]]),
    E("Complete the sentence.", [["My mother's mother is my ", A("grandma", ["grandmother", "granny"]), "."], ["My father's son is my brother or ", A("me", ["I"]), "."], ["My aunt's children are my ", A("cousins", ["cousin"]), "."]]),
    E("Translate into German.", [["sister → ", A("Schwester")], ["brother → ", A("Bruder")], ["father → ", A("Vater", ["Papa"])], ["mother → ", A("Mutter", ["Mama"])]])
  ];
  ADD["ws-123"] = [
    E("Farm animals and pets: Write the English word. (cow, pig, horse, sheep, chicken, dog, cat, rabbit)", [["Kuh → ", A("cow")], ["Schwein → ", A("pig")], ["Pferd → ", A("horse")], ["Schaf → ", A("sheep")], ["Huhn → ", A("chicken", ["hen"])], ["Hund → ", A("dog")], ["Katze → ", A("cat")], ["Kaninchen → ", A("rabbit")]]),
    E("Where does it live? Write farm or home.", [["cow → ", A("farm")], ["dog → ", A("home", ["farm"])], ["pig → ", A("farm")], ["cat → ", A("home")]]),
    E("What does the animal give us? (milk, eggs, wool)", [["cow → ", A("milk")], ["chicken → ", A("eggs")], ["sheep → ", A("wool")]])
  ];
  ADD["ws-124"] = [
    E("Food and drinks: Write the English word. (apple, banana, bread, milk, water, cheese, egg, cake)", [["Apfel → ", A("apple")], ["Banane → ", A("banana")], ["Brot → ", A("bread")], ["Milch → ", A("milk")], ["Wasser → ", A("water")], ["Käse → ", A("cheese")], ["Ei → ", A("egg")], ["Kuchen → ", A("cake")]]),
    E("Food or drink? Write food or drink.", [["milk → ", A("drink")], ["bread → ", A("food")], ["water → ", A("drink")], ["apple → ", A("food")], ["juice → ", A("drink")]]),
    E("Complete with I like or I don't like.", [["Write a sentence about food you like: → ", OPEN]])
  ];
  ADD["ws-125"] = [
    E("Toys: Write the English word. (ball, doll, kite, teddy, puzzle, robot, drum, bike)", [["Ball → ", A("ball")], ["Puppe → ", A("doll")], ["Drachen → ", A("kite")], ["Teddybär → ", A("teddy", ["teddy bear"])], ["Puzzle → ", A("puzzle")], ["Roboter → ", A("robot")], ["Trommel → ", A("drum")], ["Fahrrad → ", A("bike", ["bicycle"])]]),
    E("Can you …? Answer with yes or no.", [["Can a ball jump? → ", A("no", ["yes"])], ["Can you fly a kite? → ", A("yes")], ["Can a teddy bear talk? → ", A("no")]]),
    E("Playtime: Complete.", [["I play with my ", A("ball", ["doll", "teddy", "kite", "robot", "puzzle"]), "."], ["Let's ", A("play"), "!"]])
  ];


  /* ---------- Geometry: coloured shapes for Mathe #8 (ws-83) ---------- */
  var SHAPES = { "Dreieck": "dreieck", "dreiecke": "dreieck", "Dreiecke": "dreieck", "Quadrat": "quadrat", "Quadrate": "quadrat", "Rechteck": "rechteck", "Rechtecke": "rechteck", "Kreis": "kreis", "Kreise": "kreis" };
  function shapeify(text) {
    return String(text).replace(/\[\[(kreis|dreieck|quadrat|rechteck)\]\]\s*/g, "[[$1]] ")
      .replace(/(^|[\s(])(Dreiecke|dreiecke|Dreieck|Quadrate|Quadrat|Rechtecke|Rechteck|Kreise|Kreis)(?![\wäöüß])/g, function (m, pre, word, off, str) {
        var before = str.slice(Math.max(0, off - 14), off + pre.length);
        if (/\[\[(kreis|dreieck|quadrat|rechteck)\]\]\s*$/.test(before)) return m;
        return pre + "[[" + SHAPES[word] + "]] " + word;
      });
  }
  function decorateGeometry(w) {
    var legend = E("Schau dir die Formen an: [[kreis]] Kreis    [[dreieck]] Dreieck    [[quadrat]] Quadrat    [[rechteck]] Rechteck", [["Welche Form ist rund? → ", A("Kreis", ["kreis"])], ["Welche Form hat 3 Ecken? → ", A("Dreieck", ["dreieck"])]]);
    var blocks = [legend].concat(JSON.parse(JSON.stringify(w.structured)));
    blocks.forEach(function (b) {
      b.title = shapeify(b.title);
      b.items.forEach(function (it) { it.parts = it.parts.map(shapeify); });
    });
    // simpler wording
    var simple = {
      "Wie viele Ecken hat die Form?": "Zähle die Ecken. Wie viele Ecken hat die Form?",
      "Wie viele Seiten hat die Form?": "Zähle die Seiten. Wie viele Seiten hat die Form?",
      "Welche Form ist gemeint? Schreibe den Namen:": "Welche Form ist gemeint? Schreibe den Namen.",
      "Zähle die Formen:": "Zähle alle Formen zusammen.",
      "Formen aus Stäbchen legen: Wie viele Stäbchen brauchst du?": "Lege die Form mit Stäbchen. Wie viele Stäbchen brauchst du?",
      "Wahr oder falsch? Schreibe w oder f:": "Stimmt das? Schreibe w für wahr oder f für falsch."
    };
    blocks.forEach(function (b) { var t = b.title.replace(/\[\[\w+\]\]\s*/g, ""); if (simple[t]) b.title = simple[t]; });
    w.structured = blocks;
    w.tasks = blocks.map(taskText);
  }

  function hsuStructured(w, keys) {
    return w.tasks.map(function (taskText0, idx) {
      var n = (taskText0.match(/___+/g) || []).length;
      var k = keys[idx];
      if (n === 0) return { title: "Aufgabe " + (idx + 1), items: [{ parts: [taskText0, ""], blanks: [OPEN] }] };
      var parts = taskText0.split(/___+/g);
      var blanks = [];
      for (var b = 0; b < n; b++) blanks.push(k && k[b] ? k[b] : OPEN);
      return { title: "Aufgabe " + (idx + 1), items: [{ parts: parts, blanks: blanks }] };
    });
  }

  function apply() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.forEach) return false;
    if (!arr.__lsNewSheetsAdded) return false;
    if (arr.__lsGrade1Fixed) return true;
    arr.forEach(function (w) {
      if (Number(w.g) !== 1) return;
      if (FIX[w.id]) {
        w.structured = JSON.parse(JSON.stringify(FIX[w.id]));
        w.tasks = w.structured.map(taskText);
      } else if (HSU[w.id] && !w.structured) {
        w.structured = hsuStructured(w, HSU[w.id]);
      }
      if (ADD[w.id] && w.structured) {
        var extra = JSON.parse(JSON.stringify(ADD[w.id]));
        w.structured = w.structured.concat(extra);
        w.tasks = w.tasks.concat(extra.map(taskText));
      }
      if (w.id === "ws-83" && w.structured) decorateGeometry(w);
    });
    try { Object.defineProperty(arr, "__lsGrade1Fixed", { value: true }); } catch (_) { arr.__lsGrade1Fixed = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!apply()) {
    var n = 0;
    var t = setInterval(function () { if (apply() || ++n > 200) clearInterval(t); }, 50);
  }
  /* ---------- Render coloured shapes wherever a token appears (Preview + Solve) ---------- */
  var SVG = {
    kreis: '<svg viewBox="0 0 40 40" width="30" height="30" aria-label="Kreis" role="img"><circle cx="20" cy="20" r="16" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/></svg>',
    dreieck: '<svg viewBox="0 0 40 40" width="30" height="30" aria-label="Dreieck" role="img"><polygon points="20,4 37,35 3,35" fill="#f97316" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    quadrat: '<svg viewBox="0 0 40 40" width="30" height="30" aria-label="Quadrat" role="img"><rect x="5" y="5" width="30" height="30" rx="2" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/></svg>',
    rechteck: '<svg viewBox="0 0 48 40" width="36" height="30" aria-label="Rechteck" role="img"><rect x="3" y="10" width="42" height="20" rx="2" fill="#a855f7" stroke="#7e22ce" stroke-width="2.5"/></svg>'
  };
  var TOKEN = /\[\[(kreis|dreieck|quadrat|rechteck)\]\]/;
  function paintShapes(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var list = [], n;
    while ((n = walker.nextNode())) {
      if (TOKEN.test(n.nodeValue) && !(n.parentNode && n.parentNode.closest && n.parentNode.closest("textarea,script,style"))) list.push(n);
    }
    list.forEach(function (node) {
      var frag = document.createDocumentFragment();
      var parts = node.nodeValue.split(/(\[\[(?:kreis|dreieck|quadrat|rechteck)\]\])/);
      parts.forEach(function (p) {
        var m = /^\[\[(kreis|dreieck|quadrat|rechteck)\]\]$/.exec(p);
        if (m) {
          var span = document.createElement("span");
          span.className = "ls-shape ls-shape-" + m[1];
          span.innerHTML = SVG[m[1]];
          frag.appendChild(span);
        } else if (p) frag.appendChild(document.createTextNode(p));
      });
      node.parentNode.replaceChild(frag, node);
    });
  }
  function installShapeStyles() {
    if (document.getElementById("ls-shape-css")) return;
    var st = document.createElement("style");
    st.id = "ls-shape-css";
    st.textContent = ".ls-shape{display:inline-flex;vertical-align:middle;margin:0 3px 0 1px;line-height:0}.ls-shape svg{display:block;filter:drop-shadow(0 1px 1px rgba(15,23,42,.25))}";
    document.head.appendChild(st);
  }
  /* ---------- Tap-to-pick shapes for Solve (all grades) ---------- */
  var pickEnglish = { kreis: "circle", dreieck: "triangle", quadrat: "square", rechteck: "rectangle" };
  var pickColors = { kreis: "#2563eb", dreieck: "#ea580c", quadrat: "#16a34a", rechteck: "#9333ea" };
  var pickOrder = ["kreis", "dreieck", "quadrat", "rechteck"];
  var pickWords = {
    kreis: "kreis", dreieck: "dreieck", quadrat: "quadrat", rechteck: "rechteck",
    circle: "kreis", triangle: "dreieck", square: "quadrat", rectangle: "rechteck"
  };
  var pickEmoji = { "🔵": "kreis", "🔴": "kreis", "🔺": "dreieck", "🟩": "quadrat", "🟪": "rechteck" };
  function parsePick(value) {
    if (value === undefined || value === null || typeof value === "object") return null;
    var s = String(value).trim();
    if (!s) return null;
    var re = /\[\[(kreis|dreieck|quadrat|rechteck)\]\](?:[ \t]+(Kreis|Dreieck|Quadrat|Rechteck)(?![a-zA-ZäöüÄÖÜß]))?|((?:der|das|ein|eine|a|an)[ \t]+)?(Kreis|Dreieck|Quadrat|Rechteck|circle|triangle|square|rectangle)|🔵|🔴|🔺|🟩|🟪/gi;
    var items = [], seps = [], m, end = 0;
    while ((m = re.exec(s))) {
      var before = s.slice(end, m.index);
      if (m.index > 0 && /[a-zA-Z0-9äöüÄÖÜß]/.test(s.charAt(m.index - 1)) && !items.length) return null;
      var afterChar = s.charAt(re.lastIndex);
      if (afterChar && /[a-zA-Z0-9äöüÄÖÜß]/.test(afterChar)) return null;
      var word = m[1] || m[4] || m[0];
      var key = pickWords[word.toLowerCase()] || pickEmoji[m[0]];
      if (!key) return null;
      if (m[1] && m[2] && m[2].toLowerCase() !== m[1].toLowerCase()) return null;
      if (items.length) {
        if (!before || !/^\s*(?:,|;|\||→|->|–|—|-|\+)?\s*(?:(?:und|and)\s+)?$/i.test(before)) return null;
        seps.push(before);
      } else if (before) return null;
      var english = ["circle", "triangle", "square", "rectangle"].indexOf(word.toLowerCase()) >= 0;
      items.push({ key: key, english: english, text: m[0] });
      end = re.lastIndex;
    }
    if (!items.length) return null;
    var suffix = s.slice(end);
    if (suffix && !/^[.!?]$/.test(suffix)) return null;
    return { items: items, seps: seps, suffix: suffix };
  }
  function capitalFirst(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pickName(key) { return capitalFirst(key); }
  function formatPick(parsed, keys) {
    var out = "";
    keys.forEach(function (key, i) {
      var ref = parsed.items[Math.min(i, parsed.items.length - 1)];
      var text;
      if (/^\[\[/.test(ref.text)) text = "[[" + key + "]]" + (/\]\]\s+\S/.test(ref.text) ? " " + pickName(key) : "");
      else if (pickEmoji[ref.text]) {
        text = Object.keys(pickEmoji).filter(function (e) { return pickEmoji[e] === key; })[0];
        if (key === "kreis") text = "🔵";
      } else if (ref.english) {
        text = pickEnglish[key];
        var bare = ref.text.replace(/^(a|an)\s+/i, "");
        if (bare.charAt(0) === bare.charAt(0).toUpperCase()) text = capitalFirst(text);
        if (/^(a|an)\s+/i.test(ref.text)) text += ""; 
      } else {
        var base = ref.text.replace(/^(der|das|ein|eine)\s+/i, "");
        text = base === base.toLowerCase() ? key : pickName(key);
        var art = /^(der|das|ein|eine)\s+/i.exec(ref.text);
        if (art) {
          var a = art[1].toLowerCase();
          if (a === "der" || a === "das") a = key === "kreis" ? "der" : "das";
          else a = "ein";
          if (art[1].charAt(0) !== art[1].charAt(0).toLowerCase()) a = capitalFirst(a);
          text = a + " " + text;
        }
      }
      if (i) out += parsed.seps[Math.min(i - 1, parsed.seps.length - 1)] || ", ";
      out += text;
    });
    return out + (keys.length === parsed.items.length ? parsed.suffix : "");
  }
  function normalizePick(s, cs) {
    var v = String(s || "").trim().replace(/\s+/g, " ").replace(/,/g, ".").replace(/ß/g, "ss");
    return cs ? v : v.toLowerCase();
  }
  function pickInfo(sp) {
    if (!sp || (sp.type && sp.type !== "text" && sp.type !== "shape" && sp.type !== "shapes")) return null;
    var accepted = [sp.answer].concat(Array.isArray(sp.alt) ? sp.alt : []).filter(function (v) { return v !== undefined && v !== null; }).map(String);
    var candidates = accepted.map(function (v) { return { value: v, parsed: parsePick(v) }; }).filter(function (c) { return !!c.parsed; });
    if (!candidates.length) return null;
    // Preserve English articles only if they are part of the accepted answer.
    var first = candidates[0];
    var clean = candidates.filter(function (c) {
      return !c.parsed.items.some(function (it) { return /^(a|an)\s+/i.test(it.text); });
    });
    if (!parsePick(sp.answer) && clean.length) first = clean[0];
    else first = candidates.filter(function (c) {
      return c.parsed.items.map(function (it) { return it.key; }).join() === first.parsed.items.map(function (it) { return it.key; }).join() &&
        !c.parsed.items.some(function (it) { return /^(a|an)\s+/i.test(it.text); });
    })[0] || first;
    return {
      parsed: first.parsed,
      count: Math.max.apply(null, candidates.map(function (c) { return c.parsed.items.length; })),
      accepted: accepted,
      candidates: candidates,
      valueFor: function (keys) {
        if (!keys.length) return "";
        var signature = keys.join(",");
        var generated = formatPick(first.parsed, keys);
        var cs = !!sp.caseSensitive;
        if (accepted.some(function (a) { return normalizePick(a, cs) === normalizePick(generated, cs); })) return generated;
        for (var i = 0; i < candidates.length; i++) {
          if (candidates[i].parsed.items.map(function (it) { return it.key; }).join(",") === signature) return candidates[i].value;
        }
        return generated;
      }
    };
  }

  var activePickers = [];
  var pickObserverReady = false;
  function pickText() {
    var l = "de";
    try { l = window.LSUI ? window.LSUI.lang() : (localStorage.getItem("ls_lang") || "de"); } catch (_) {}
    var texts = {
      de: ["Tippe auf eine Form.", "Form auswählen", "Letzte Form entfernen", "Formen entfernen"],
      en: ["Tap a shape.", "Choose a shape", "Remove last shape", "Clear shapes"],
      ro: ["Atinge o formă.", "Alege o formă", "Șterge ultima formă", "Șterge formele"],
      fr: ["Touche une forme.", "Choisir une forme", "Retirer la dernière forme", "Effacer les formes"],
      tr: ["Bir şekle dokun.", "Şekil seç", "Son şekli sil", "Şekilleri sil"],
      pl: ["Dotknij figury.", "Wybierz figurę", "Usuń ostatnią figurę", "Usuń figury"],
      ru: ["Нажми на фигуру.", "Выбери фигуру", "Удалить последнюю фигуру", "Очистить фигуры"],
      ar: ["اضغط على شكل.", "اختر شكلاً", "إزالة آخر شكل", "مسح الأشكال"],
      it: ["Tocca una forma.", "Scegli una forma", "Rimuovi l'ultima forma", "Cancella le forme"],
      es: ["Toca una figura.", "Elige una figura", "Quitar la última figura", "Borrar las figuras"],
      uk: ["Натисни на фігуру.", "Вибери фігуру", "Видалити останню фігуру", "Очистити фігури"],
      fa: ["روی یک شکل بزن.", "یک شکل انتخاب کن", "حذف آخرین شکل", "پاک کردن شکل‌ها"],
      sr: ["Dodirni oblik.", "Izaberi oblik", "Ukloni poslednji oblik", "Obriši oblike"]
    };
    return texts[l] || texts.de;
  }
  function pickLabel(key, english) { return english ? pickEnglish[key] : pickName(key); }
  function installPickerStyles() {
    if (document.getElementById("ls-shape-picker-css")) return;
    var st = document.createElement("style");
    st.id = "ls-shape-picker-css";
    st.textContent = [
      "#mdlB .sv-in.ls-pick-input{display:none!important}",
      "#mdlB .ls-pick{flex:0 0 100%;width:100%;min-width:0;box-sizing:border-box;margin:2px 0 4px;padding:8px 0 10px;border-bottom:1px dashed #e2e8f0}",
      "#mdlB .sv-row:last-child .ls-pick{border-bottom:0;padding-bottom:2px}",
      "#mdlB .ls-pick-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;direction:ltr}",
      "#mdlB button.ls-pick-btn{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:82px;width:100%;margin:0;padding:8px 1px 6px;border:2px solid var(--pick-color);border-radius:16px;background:#fff;color:#1e293b;font-family:inherit;font-size:11px;font-weight:800;line-height:1.2;box-shadow:0 2px 0 var(--pick-color);cursor:pointer;touch-action:manipulation;box-sizing:border-box;-webkit-tap-highlight-color:transparent}",
      "#mdlB .ls-pick-btn svg{display:block;width:42px;max-width:100%;height:42px;pointer-events:none}",
      "#mdlB button.ls-pick-btn.selected{background:var(--pick-soft);box-shadow:0 0 0 3px var(--pick-color),0 3px 0 var(--pick-color);border-width:3px}",
      "#mdlB button.ls-pick-btn:focus-visible{outline:3px solid #0f172a;outline-offset:3px}",
      "#mdlB button.ls-pick-btn:active{transform:translateY(2px)}",
      "#mdlB .ls-pick-btn[aria-pressed=true]::after{content:'✓';position:absolute;top:-6px;right:-4px;width:19px;height:19px;border-radius:50%;background:var(--pick-color);color:#fff;font-size:12px;line-height:19px;text-align:center}",
      "#mdlB .ls-pick-answer{display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px;min-width:76px;min-height:46px;max-width:100%;padding:4px 9px;border:2px dashed #94a3b8;border-radius:13px;background:#fff;box-sizing:border-box;font-weight:800;color:#1e293b;direction:ltr}",
      "#mdlB .ls-pick-answer.filled{border-style:solid;border-color:#64748b}",
      "#mdlB .ls-pick-answer.ok{background:#dcfce7;border:2px solid #16a34a}",
      "#mdlB .ls-pick-answer.bad{background:#fee2e2;border:2px solid #dc2626}",
      "#mdlB .ls-pick-chip{display:inline-flex;align-items:center;gap:4px;line-height:1.2;font-size:.92rem}",
      "#mdlB .ls-pick-chip svg{display:block;width:30px;height:30px;flex:0 0 auto}",
      "#mdlB .ls-pick-tools{display:flex;justify-content:flex-end;gap:6px;margin-top:10px}",
      "#mdlB button.ls-pick-tool{min-width:44px;min-height:40px;padding:4px 12px;border:1.5px solid #cbd5e1;border-radius:12px;background:#fff;color:#334155;font-size:18px;font-weight:800;cursor:pointer;touch-action:manipulation}",
      "#mdlB button.ls-pick-tool:disabled{opacity:.4;cursor:default}",
      "@media(max-width:340px){#mdlB .ls-pick-grid{gap:4px}#mdlB button.ls-pick-btn{font-size:10px}#mdlB .ls-pick-btn svg{height:34px}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function syncPickers() {
    activePickers = activePickers.filter(function (p) { return document.documentElement.contains(p.panel); });
    activePickers.forEach(function (p) { p.sync(); });
  }
  function installPickerEvents() {
    if (pickObserverReady) return;
    pickObserverReady = true;
    var body = document.getElementById("mdlB");
    new MutationObserver(function (records) {
      if (records.some(function (r) { return r.target && r.target.classList && r.target.classList.contains("ls-pick-input"); })) syncPickers();
    }).observe(body, { subtree: true, attributes: true, attributeFilter: ["class"] });
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("#svClr")) syncPickers();
    });
    window.addEventListener("lernschatz:langchange", function () { syncPickers(); });
  }

  function attachPickers(w, specs) {
    var body = document.getElementById("mdlB");
    if (!body) return;
    installPickerStyles();
    installPickerEvents();
    activePickers = activePickers.filter(function (p) { return document.documentElement.contains(p.panel); });
    Array.prototype.forEach.call(body.querySelectorAll(".sv-in"), function (input) {
      if (input.classList.contains("ls-pick-input")) return;
      var info = pickInfo(specs[input.dataset.fid]);
      if (!info) return;
      var row = input.closest(".sv-row");
      if (!row) return;
      var multi = info.count > 1;
      var english = info.parsed.items[0].english;
      var selected = [];
      var initial = parsePick(input.value);
      if (initial) selected = initial.items.map(function (it) { return it.key; });

      input.readOnly = true;
      input.setAttribute("inputmode", "none");
      input.tabIndex = -1;
      input.hidden = true;
      input.classList.add("ls-pick-input");

      var answer = document.createElement("span");
      answer.className = "ls-pick-answer";
      input.insertAdjacentElement("afterend", answer);
      var panel = document.createElement("div");
      panel.className = "ls-pick";
      panel.setAttribute("role", "group");
      var grid = document.createElement("div");
      grid.className = "ls-pick-grid";
      panel.appendChild(grid);
      row.appendChild(panel);

      var siblings = Array.prototype.filter.call(row.querySelectorAll(".sv-in"), function (el) { return !!pickInfo(specs[el.dataset.fid]); });
      if (siblings.length > 1) {
        var index = String(siblings.indexOf(input) + 1) + ".";
        var marker = document.createElement("span");
        marker.className = "ls-pick-marker";
        marker.textContent = index;
        marker.style.cssText = "display:block;font-weight:800;color:#475569;font-size:.85rem";
        panel.insertBefore(marker, grid);
      }

      var buttons = {};
      var soft = { kreis: "#dbeafe", dreieck: "#ffedd5", quadrat: "#dcfce7", rechteck: "#f3e8ff" };
      pickOrder.forEach(function (key) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ls-pick-btn";
        b.dataset.shape = key;
        b.style.setProperty("--pick-color", pickColors[key]);
        b.style.setProperty("--pick-soft", soft[key]);
        b.innerHTML = SVG[key].replace(/ aria-label="[^"]*" role="img"/, ' aria-hidden="true"');
        var label = document.createElement("span");
        label.textContent = pickLabel(key, english);
        b.appendChild(label);
        grid.appendChild(b);
        buttons[key] = b;
        b.addEventListener("click", function () {
          if (multi) {
            if (selected.length >= info.count) return;
            selected.push(key);
          } else selected = [key];
          commit();
        });
      });

      var undo = null, clear = null;
      if (multi) {
        var tools = document.createElement("div");
        tools.className = "ls-pick-tools";
        undo = document.createElement("button");
        undo.type = "button";
        undo.className = "ls-pick-tool ls-pick-undo";
        undo.textContent = "↶";
        clear = document.createElement("button");
        clear.type = "button";
        clear.className = "ls-pick-tool ls-pick-clear";
        clear.textContent = "✕";
        undo.addEventListener("click", function () { selected.pop(); commit(); });
        clear.addEventListener("click", function () { selected = []; commit(); });
        tools.appendChild(undo);
        tools.appendChild(clear);
        panel.appendChild(tools);
      }
      panel.addEventListener("mousedown", function (e) {
        if (e.target.closest("button")) e.preventDefault();
        blurTyping();
      });
      function blurTyping() {
        var active = document.activeElement;
        if (active && active !== document.body && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName) && active.blur) active.blur();
      }
      panel.addEventListener("click", blurTyping);

      var lastRender = null;
      function sync() {
        if (input.value !== committed && input.value === "") selected = [];
        committed = input.value;
        var current = parsePick(input.value);
        if (input.value && current) selected = current.items.map(function (it) { return it.key; });
        if (!input.value) selected = [];

        var t = pickText();
        panel.setAttribute("aria-label", t[1]);
        var legacy = (!current && input.value) ? input.value : "";
        var htmlKey = JSON.stringify([selected, legacy, t[0]]);
        if (htmlKey !== lastRender) {
          lastRender = htmlKey;
          answer.innerHTML = "";
          if (siblings.length > 1) {
            var mk = document.createElement("strong");
            mk.textContent = String(siblings.indexOf(input) + 1) + ":";
            answer.appendChild(mk);
          }
          if (legacy) answer.textContent = legacy;
          else if (!selected.length) {
            answer.textContent = "?";
            answer.setAttribute("aria-label", t[0]);
          } else {
            selected.forEach(function (key) {
              var chip = document.createElement("span");
              chip.className = "ls-pick-chip";
              chip.innerHTML = SVG[key].replace(/ aria-label="[^"]*" role="img"/, ' aria-hidden="true"');
              var name = document.createElement("span");
              name.textContent = pickLabel(key, english);
              chip.appendChild(name);
              answer.appendChild(chip);
            });
            answer.removeAttribute("aria-label");
          }
          if (multi) {
            for (var j = selected.length; j < info.count; j++) {
              var slot = document.createElement("span");
              slot.textContent = "?";
              slot.setAttribute("aria-hidden", "true");
              slot.style.opacity = ".55";
              answer.appendChild(slot);
            }
            if (!selected.length && answer.firstChild) answer.removeChild(answer.childNodes[siblings.length > 1 ? 1 : 0]);
          }
        }
        answer.classList.toggle("filled", !!input.value);
        answer.classList.toggle("ok", input.classList.contains("sv-ok"));
        answer.classList.toggle("bad", input.classList.contains("sv-bad"));
        pickOrder.forEach(function (key) {
          var on = selected.indexOf(key) >= 0;
          buttons[key].classList.toggle("selected", on);
          buttons[key].setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (undo) {
          undo.disabled = clear.disabled = !input.value;
          undo.setAttribute("aria-label", t[2]);
          undo.title = t[2];
          clear.setAttribute("aria-label", t[3]);
          clear.title = t[3];
        }
      }
      var committed = input.value;
      function commit() {
        blurTyping();
        input.value = info.valueFor(selected);
        committed = input.value;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        sync();
      }
      sync();
      activePickers.push({ panel: panel, sync: sync });

      var block = row.closest(".sv-block");
      var title = block && block.querySelector(".sv-block-title");
      if (title) {
        var walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
          var changed = node.nodeValue
            .replace(/Schreibe den Namen der Form\.?/g, "Tippe auf eine Form.")
            .replace(/Schreibe den Namen\.?/g, "Tippe auf eine Form.")
            .replace(/Write the English shape\./g, "Tap the English shape.");
          if (changed !== node.nodeValue) node.nodeValue = changed;
        }
      }
    });
  }
  window.LSShapePicker = { attach: attachPickers };

  function watchModal() {
    var body = document.getElementById("mdlB");
    if (!body) { setTimeout(watchModal, 300); return; }
    installShapeStyles();
    var busy = false;
    var run = function () { if (busy) return; busy = true; try { paintShapes(body); paintShapes(document.getElementById("mdlT")); } finally { busy = false; } };
    new MutationObserver(run).observe(body, { childList: true, subtree: true });
    run();
  }
  if (typeof document !== "undefined") { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchModal); else watchModal(); }

})();
