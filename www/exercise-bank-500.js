/* LernSchatz – exercise-bank-500.js
   Übungsbank: >= 500 Aufgaben je Fach (Mathe, Deutsch, Englisch, HSU), Klasse 1–4 (>= 125 je Fach und Klasse).
   Angelehnt an LehrplanPLUS Grundschule Bayern. Deterministisch erzeugt aus geprüften Daten + Generatoren.
   Eigenständig: ändert keine bestehende Logik. Stellt window.LS_EXERCISE_BANK bereit. */
(function (root) {
  "use strict";

  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(arr, seed) { var r = rng(seed), a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniq(arr) { var out = []; arr.forEach(function (x) { x = String(x); if (out.indexOf(x) < 0) out.push(x); }); return out; }
  function uniqN(arr) { var out = [], seen = []; arr.forEach(function (x) { x = String(x); if (seen.indexOf(norm(x)) < 0) { seen.push(norm(x)); out.push(x); } }); return out; }
  function norm(s) { return String(s).toLowerCase().replace(/\s+/g, " ").trim(); }

  var SUBS = ["mathe", "deutsch", "englisch", "hsu"];
  var BANK = { mathe: { 1: [], 2: [], 3: [], 4: [] }, deutsch: { 1: [], 2: [], 3: [], 4: [] }, englisch: { 1: [], 2: [], 3: [], 4: [] }, hsu: { 1: [], 2: [], 3: [], 4: [] } };
  var SEEN = { mathe: {}, deutsch: {}, englisch: {}, hsu: {} };
  var REJECT = [];

  function numDistr(ans) {
    var c = [], d = [1, -1, 2, -2, 10, -10, 3, -3, 5, -5, 4, -4, 20, -20, 100, -100, 6, -6, 7, -7, 8, 9];
    for (var i = 0; i < d.length; i++) { var v = ans + d[i]; if (v >= 0 && v !== ans && c.indexOf(v) < 0) c.push(v); if (c.length >= 3) break; }
    return c.map(String);
  }
  function add(subject, grade, topic, q, answer, distractors, hint, accepted) {
    answer = String(answer);
    var caseSensitive = subject === "deutsch" && /Großschreibung/.test(topic);
    var ds = (caseSensitive ? uniq(distractors || []) : uniqN(distractors || [])).filter(function (x) { return caseSensitive ? x !== answer : norm(x) !== norm(answer); });
    if (ds.length < 3) { REJECT.push([subject, grade, q, "distractors", (distractors || []).join("|")]); return false; }
    var key = norm(q);
    if (SEEN[subject][key]) { REJECT.push([subject, grade, q, "dup"]); return false; }
    SEEN[subject][key] = 1;
    var id = subject + "-k" + grade + "-" + (BANK[subject][grade].length + 1);
    var options = shuffle([answer].concat(ds.slice(0, 3)), hash(id + q));
    BANK[subject][grade].push({ id: id, grade: grade, subject: subject, topic: topic, q: q, options: options, answer: answer, accepted: uniq([answer].concat(accepted || [])), hint: hint || "" });
    return true;
  }
  function addNum(subject, grade, topic, q, answer, hint) {
    return add(subject, grade, topic, q, String(answer), numDistr(Number(answer)), hint);
  }
  function addTxt(subject, grade, topic, q, answer, pool, hint, accepted) {
    var cand = shuffle(uniq(pool).filter(function (x) { return norm(x) !== norm(answer); }), hash(q));
    return add(subject, grade, topic, q, answer, cand, hint, accepted);
  }

  /* ======================= MATHE ======================= */
  function mathe1() {
    var g = 1, S = "mathe", a, b;
    for (a = 1; a <= 19; a++) for (b = 1; b <= 20 - a; b++) {
      if ((a * 7 + b * 3) % 5 !== 0) continue;
      addNum(S, g, "Plus bis 20", "Rechne: " + a + " + " + b + " = ?", a + b, a + " und " + b + " zusammenzählen. Zähle von " + a + " um " + b + " weiter.");
    }
    for (a = 2; a <= 20; a++) for (b = 1; b < a; b++) {
      if ((a * 5 + b * 2) % 6 !== 0) continue;
      addNum(S, g, "Minus bis 20", "Rechne: " + a + " − " + b + " = ?", a - b, "Zähle von " + a + " um " + b + " zurück.");
    }
    for (a = 0; a <= 10; a++) addNum(S, g, "Verliebte Zahlen (bis 10)", "Ergänze: " + a + " + ▢ = 10. Welche Zahl fehlt?", 10 - a, "Die verliebten Zahlen ergeben zusammen 10. Rechne 10 − " + a + ".");
    for (a = 1; a <= 19; a++) if (a % 2 === 1) addNum(S, g, "Ergänzen bis 20", "Ergänze: " + a + " + ▢ = 20. Welche Zahl fehlt?", 20 - a, "Rechne 20 − " + a + ".");
    for (a = 1; a <= 19; a++) {
      addNum(S, g, "Nachbarzahlen", "Welche Zahl ist der Nachfolger von " + a + "?", a + 1, "Der Nachfolger ist die nächste Zahl: " + a + " + 1.");
      if (a % 2 === 0) addNum(S, g, "Nachbarzahlen", "Welche Zahl ist der Vorgänger von " + a + "?", a - 1, "Der Vorgänger ist die Zahl davor: " + a + " − 1.");
    }
    for (a = 0; a <= 20; a++) for (b = 0; b <= 20; b++) {
      if (a === b ? (a % 4 !== 0) : ((a * 3 + b * 5) % 11 !== 0)) continue;
      var ans = a < b ? "<" : a > b ? ">" : "=";
      add(S, g, "Vergleichen (<, >, =)", "Setze das richtige Zeichen ein: " + a + " ▢ " + b, ans, ["<", ">", "=", "≠"].filter(function (x) { return x !== ans; }), "Die offene Seite zeigt immer zur größeren Zahl. Sind beide gleich, schreibst du =.");
    }
    for (a = 1; a <= 10; a++) addNum(S, g, "Verdoppeln", "Verdopple die Zahl " + a + ".", 2 * a, "Doppelt heißt: " + a + " + " + a + ".");
    for (a = 1; a <= 10; a++) addNum(S, g, "Halbieren", "Halbiere die Zahl " + (2 * a) + ".", a, "Die Hälfte heißt: gerecht in zwei gleich große Teile teilen.");
    for (a = 3; a <= 10; a++) for (b = 1; b < a; b++) if ((a + b) % 3 === 0) addNum(S, g, "Zahlzerlegung", "Zerlege die " + a + ": " + a + " = " + b + " + ▢. Welche Zahl fehlt?", a - b, "Rechne " + a + " − " + b + ".");
    var shapes = [["Kreis", "rund"], ["Dreieck", "dreieckig und hat drei Ecken"], ["Quadrat", "viereckig mit vier gleich langen Seiten"], ["Rechteck", "länglich mit vier Ecken, gegenüberliegende Seiten gleich lang"]];
    shapes.forEach(function (s) {
      addTxt(S, g, "Formen", "Welche Form ist " + s[1] + "?", s[0], ["Kreis", "Dreieck", "Quadrat", "Rechteck"], "Schau dir Ecken und Seiten genau an.");
    });
    addNum(S, g, "Formen", "Wie viele Ecken hat ein Dreieck?", 3, "Ein Dreieck hat 3 Ecken und 3 Seiten.");
    addNum(S, g, "Formen", "Wie viele Ecken hat ein Quadrat?", 4, "Ein Quadrat hat 4 Ecken.");
    addNum(S, g, "Formen", "Wie viele Seiten hat ein Rechteck?", 4, "Ein Rechteck hat 4 Seiten.");
    addNum(S, g, "Formen", "Wie viele Ecken hat ein Kreis?", 0, "Ein Kreis ist rund und hat keine Ecken.");
    addNum(S, g, "Formen", "Wie viele Seiten hat ein Dreieck?", 3, "Ein Dreieck hat 3 Seiten.");
    addTxt(S, g, "Formen", "Welche Form hat vier gleich lange Seiten und vier Ecken?", "Quadrat", ["Kreis", "Dreieck", "Rechteck", "Quadrat"], "Beim Quadrat sind alle vier Seiten gleich lang.");
    addTxt(S, g, "Formen", "Welche Form hat keine Ecken?", "Kreis", ["Kreis", "Dreieck", "Quadrat", "Rechteck"], "Der Kreis ist rund.");
    addTxt(S, g, "Formen", "Ein Fenster ist länger als hoch und hat vier Ecken. Welche Form hat es?", "Rechteck", ["Kreis", "Dreieck", "Quadrat", "Rechteck"], "Länger als hoch mit vier Ecken: ein Rechteck.");
    addTxt(S, g, "Formen", "Ein Verkehrsschild „Vorfahrt gewähren“ sieht aus wie welche Form?", "Dreieck", ["Kreis", "Dreieck", "Quadrat", "Rechteck"], "Es hat drei Ecken.");
    [["links", "rechts"], ["rechts", "links"], ["oben", "unten"], ["unten", "oben"], ["vorne", "hinten"], ["hinten", "vorne"]].forEach(function (p) {
      addTxt(S, g, "Lage im Raum", "Was ist das Gegenteil von „" + p[0] + "“?", p[1], ["links", "rechts", "oben", "unten", "vorne", "hinten"], "Überlege, welche Richtung genau andersherum ist.");
    });
    [[2, 50], [1, 20], [3, 10], [5, 50], [4, 5], [10, 50], [2, 5], [6, 20], [1, 5], [7, 50], [8, 10], [3, 20]].forEach(function (m) {
      var ct = m[0] * 100 + m[1];
      add(S, g, "Geld (Euro und Cent)", "Wie viele Cent sind " + m[0] + " € und " + m[1] + " ct zusammen?", ct + " ct", numDistr(ct).map(function (x) { return x + " ct"; }), "1 € = 100 ct. Also " + m[0] + " € = " + (m[0] * 100) + " ct, plus " + m[1] + " ct.");
    });
    [[5, 2], [10, 3], [10, 7], [20, 12], [20, 5], [10, 4], [5, 3], [20, 16], [10, 6], [5, 1], [20, 9], [10, 8]].forEach(function (m) {
      add(S, g, "Geld (Euro und Cent)", "Du bezahlst mit " + m[0] + " €. Die Sache kostet " + m[1] + " €. Wie viel Geld bekommst du zurück?", (m[0] - m[1]) + " €", numDistr(m[0] - m[1]).map(function (x) { return x + " €"; }), "Rückgeld = bezahlt − Preis: " + m[0] + " − " + m[1] + ".");
    });
    add(S, g, "Geld (Euro und Cent)", "Wie viele Cent hat 1 Euro?", "100 ct", ["10 ct", "50 ct", "20 ct"], "1 € = 100 ct.");
    add(S, g, "Geld (Euro und Cent)", "Wie viele 50-Cent-Münzen ergeben zusammen 1 Euro?", "2", ["1", "3", "5"], "50 ct + 50 ct = 100 ct = 1 €.");
    add(S, g, "Geld (Euro und Cent)", "Wie viele 10-Cent-Münzen ergeben zusammen 1 Euro?", "10", ["5", "20", "2"], "10 · 10 ct = 100 ct = 1 €.");
    for (a = 1; a <= 12; a++) add(S, g, "Uhrzeit (volle Stunden)", "Der große Zeiger steht auf der 12, der kleine Zeiger auf der " + a + ". Wie spät ist es?", a + " Uhr", [((a % 12) + 1) + " Uhr", ((a + 10) % 12 + 1) + " Uhr", ((a + 4) % 12 + 1) + " Uhr"], "Der große Zeiger auf der 12 heißt: volle Stunde. Der kleine Zeiger zeigt die Stunde.");
    [[1, 1], [2, 2], [5, 5], [10, 10], [3, 3], [2, 1], [4, 2], [1, 2], [20, -2], [15, -5], [10, -1], [18, -3]].forEach(function (p) {
      var seq = [p[0], p[0] + p[1], p[0] + 2 * p[1], p[0] + 3 * p[1]], nx = p[0] + 4 * p[1];
      if (seq.some(function (x) { return x < 0; }) || nx < 0 || nx > 20) return;
      addNum(S, g, "Muster fortsetzen", "Setze das Muster fort: " + seq.join(", ") + ", ▢", nx, p[1] > 0 ? "Jede Zahl wird um " + p[1] + " größer." : "Jede Zahl wird um " + (-p[1]) + " kleiner.");
    });
    [["rot", "blau"], ["Dreieck", "Kreis"], ["Stern", "Mond"], ["grün", "gelb"]].forEach(function (p) {
      addTxt(S, g, "Muster fortsetzen", "Setze das Muster fort: " + p[0] + ", " + p[1] + ", " + p[0] + ", " + p[1] + ", " + p[0] + ", ▢", p[1], [p[0], p[1], "schwarz", "orange", "Quadrat"], "Die Zeichen wechseln sich immer ab.");
    });
  }

  function mathe2() {
    var g = 2, S = "mathe", a, b;
    for (a = 11; a <= 95; a++) for (b = 3; b <= 99 - a; b++) {
      if ((a * 3 + b * 7) % 23 !== 0) continue;
      addNum(S, g, "Plus bis 100", "Rechne: " + a + " + " + b + " = ?", a + b, "Rechne zuerst die Zehner, dann die Einer.");
    }
    for (a = 20; a <= 100; a++) for (b = 3; b < a; b++) {
      if ((a * 7 + b * 3) % 29 !== 0) continue;
      addNum(S, g, "Minus bis 100", "Rechne: " + a + " − " + b + " = ?", a - b, "Ziehe zuerst die Zehner ab, dann die Einer.");
    }
    for (a = 1; a <= 10; a++) for (b = 1; b <= 10; b++) {
      if ((a + b) % 2 === 0 || a === 1 || b === 1) addNum(S, g, "Einmaleins", "Rechne: " + a + " · " + b + " = ?", a * b, a + " · " + b + " heißt: " + b + " mal die " + a + " zusammenzählen.");
    }
    for (a = 2; a <= 10; a++) for (b = 1; b <= 10; b++) {
      if ((a + b) % 2 === 1 && b % 3 !== 0) continue;
      addNum(S, g, "Geteilt (Umkehraufgabe)", "Rechne: " + (a * b) + " : " + a + " = ?", b, "Denke an das Einmaleins: " + a + " · ▢ = " + (a * b) + ".");
    }
    for (a = 10; a <= 99; a++) {
      if (a % 4 !== 0) continue;
      var z = Math.floor(a / 10), e = a % 10;
      addTxt(S, g, "Zehner und Einer", "Welche Zerlegung passt zur Zahl " + a + "?", z + " Z " + e + " E", [z + " Z " + e + " E", e + " Z " + z + " E", z + " Z " + ((e + 1) % 10) + " E", ((z % 9) + 1) + " Z " + e + " E", (z + 1) + " Z " + e + " E"], "Die erste Ziffer sind die Zehner (Z), die zweite die Einer (E).");
    }
    for (a = 12; a <= 98; a += 3) {
      if (a % 10 === 0) continue;
      var nb = Math.round(a / 10) * 10;
      addNum(S, g, "Nachbarzehner", "Welcher Zehner liegt am nächsten bei " + a + "?", nb, "Schau auf die Einerstelle: ab 5 wird aufgerundet, darunter abgerundet.");
    }
    for (a = 0; a <= 80; a += 10) addNum(S, g, "Hundertertafel", "Welche Zahl steht in der Hundertertafel genau unter der " + (a + 5) + "?", a + 15, "Eine Reihe tiefer heißt: 10 mehr.");
    var bodies = [["Würfel", "6 gleich große quadratische Flächen, 8 Ecken und 12 Kanten"], ["Quader", "6 Flächen, gegenüberliegende Flächen gleich groß, 8 Ecken und 12 Kanten, aber nicht alle Flächen quadratisch"], ["Kugel", "eine runde Form, rollt in alle Richtungen, keine Ecken"], ["Zylinder", "2 Kreisflächen, kann rollen, keine Ecken"], ["Kegel", "1 Kreisfläche und eine Spitze"], ["Pyramide", "eine eckige Grundfläche und Seitenflächen, die in einer Spitze zusammenlaufen"]];
    var bn = bodies.map(function (y) { return y[0]; });
    bodies.forEach(function (x) { addTxt(S, g, "Körper", "Welcher Körper hat " + x[1] + "?", x[0], bn, "Vergleiche Flächen, Ecken und Spitzen."); });
    [["Würfel", "Ein Spielwürfel"], ["Kugel", "Ein Fußball"], ["Zylinder", "Eine Getränkedose"], ["Kegel", "Eine spitze Eiswaffel"], ["Quader", "Ein Schuhkarton"], ["Pyramide", "Die großen Bauwerke in Ägypten"]].forEach(function (x) {
      addTxt(S, g, "Körper", x[1] + " hat die Form eines Körpers. Welcher Körper ist das?", x[0], bn, "Überlege: Ist der Gegenstand rund, eckig, hat er eine Spitze?");
    });
    addNum(S, g, "Körper", "Wie viele Ecken hat ein Würfel?", 8, "Ein Würfel hat 8 Ecken.");
    addNum(S, g, "Körper", "Wie viele Flächen hat ein Würfel?", 6, "Ein Würfel hat 6 Flächen.");
    addNum(S, g, "Körper", "Wie viele Kanten hat ein Würfel?", 12, "Ein Würfel hat 12 Kanten.");
    addNum(S, g, "Körper", "Wie viele Ecken hat eine Kugel?", 0, "Eine Kugel ist ganz rund und hat keine Ecken.");
    [[1, 0], [2, 0], [3, 50], [1, 25], [4, 0], [2, 30], [5, 0], [1, 5]].forEach(function (m) {
      var cm = m[0] * 100 + m[1];
      add(S, g, "Längen (cm und m)", "Wie viele Zentimeter sind " + m[0] + " m" + (m[1] ? " " + m[1] + " cm" : "") + "?", cm + " cm", numDistr(cm).map(function (x) { return x + " cm"; }), "1 m = 100 cm.");
    });
    [150, 200, 320, 405, 100, 250].forEach(function (v) {
      var m = Math.floor(v / 100), c = v % 100;
      var s = m + " m " + c + " cm";
      addTxt(S, g, "Längen (cm und m)", "Wie viele Meter und Zentimeter sind " + v + " cm?", s, [s, (m + 1) + " m " + c + " cm", m + " m " + (c + 10) + " cm", c + " m " + m + " cm", m + " m " + (c + 5) + " cm"], "100 cm = 1 m.");
    });
    for (a = 1; a <= 12; a++) {
      var nx = a % 12 + 1;
      addTxt(S, g, "Uhrzeit (halb und viertel)", "Der große Zeiger steht auf der 6, es ist nach " + a + " Uhr. Wie spät ist es?", "halb " + nx, ["halb " + nx, "halb " + a, "viertel nach " + a, "viertel vor " + nx], "Großer Zeiger auf der 6: halb. Man sagt die nächste Stunde.");
      if (a % 2 === 0) addTxt(S, g, "Uhrzeit (halb und viertel)", "Der große Zeiger steht auf der 3, es ist nach " + a + " Uhr. Wie spät ist es?", "viertel nach " + a, ["viertel nach " + a, "viertel vor " + a, "halb " + a, "viertel nach " + nx], "Großer Zeiger auf der 3: viertel nach.");
      if (a % 2 === 1) addTxt(S, g, "Uhrzeit (halb und viertel)", "Der große Zeiger steht auf der 9, gleich ist es " + nx + " Uhr. Wie spät ist es?", "viertel vor " + nx, ["viertel vor " + nx, "viertel nach " + a, "halb " + nx, "viertel vor " + a], "Großer Zeiger auf der 9: viertel vor der nächsten Stunde.");
    }
    [["Quadrat", "4"], ["Rechteck", "2"], ["gleichseitiges Dreieck", "3"], ["Kreis", "unendlich viele"], ["Buchstabe A (Druckschrift)", "1"], ["Buchstabe H", "2"], ["Buchstabe O", "2"]].forEach(function (x) {
      addTxt(S, g, "Symmetrie", "Wie viele Spiegelachsen hat: " + x[0] + "?", x[1], ["0", "1", "2", "3", "4", "unendlich viele"], "Eine Spiegelachse teilt die Figur in zwei gleiche Hälften, die aufeinander passen.");
    });
  }
  function dec(n) { return String(Math.round(n * 1000) / 1000).replace(".", ","); }
  function mathe3() {
    var g = 3, S = "mathe", a, b;
    for (a = 105; a <= 900; a++) for (b = 23; b <= 999 - a; b++) {
      if ((a * 11 + b * 5) % 1400 !== 0) continue;
      addNum(S, g, "Plus bis 1000", "Rechne: " + a + " + " + b + " = ?", a + b, "Rechne schriftlich: Einer, Zehner, Hunderter – mit Übertrag.");
    }
    for (a = 200; a <= 1000; a++) for (b = 23; b < a; b++) {
      if ((a * 13 + b * 7) % 1600 !== 0) continue;
      addNum(S, g, "Minus bis 1000", "Rechne: " + a + " − " + b + " = ?", a - b, "Rechne schriftlich Stelle für Stelle. Prüfe mit der Umkehraufgabe.");
    }
    for (a = 12; a <= 99; a++) for (b = 3; b <= 9; b++) {
      if ((a * 7 + b * 11) % 37 !== 0) continue;
      addNum(S, g, "Malnehmen", "Rechne: " + a + " · " + b + " = ?", a * b, "Zerlege: " + (Math.floor(a / 10) * 10) + " · " + b + " und " + (a % 10) + " · " + b + ", dann zusammenzählen.");
    }
    for (a = 3; a <= 9; a++) for (b = 11; b <= 60; b++) {
      if ((a * 5 + b * 3) % 17 !== 0) continue;
      var q = Math.floor(b / a), r = b % a;
      if (r === 0) addNum(S, g, "Teilen", "Rechne: " + b + " : " + a + " = ?", q, "Denke an das Einmaleins: " + a + " · ▢ = " + b + ".");
      else {
        var r2 = r + 1 < a ? r + 1 : r - 1;
        addTxt(S, g, "Teilen mit Rest", "Rechne: " + b + " : " + a + " = ? (mit Rest)", q + " Rest " + r, [q + " Rest " + r, q + " Rest " + r2, (q + 1) + " Rest " + r, (q > 0 ? q - 1 : q + 2) + " Rest " + r, q + " Rest 0"], a + " · " + q + " = " + (a * q) + ", bis " + b + " fehlen noch " + r + ".");
      }
    }
    for (a = 2; a <= 12; a++) {
      add(S, g, "Umfang", "Ein Quadrat hat die Seitenlänge " + a + " cm. Wie groß ist sein Umfang?", (4 * a) + " cm", numDistr(4 * a).map(function (x) { return x + " cm"; }), "Umfang = alle Seiten zusammen: 4 · " + a + " cm.");
      for (b = a + 1; b <= a + 6; b++) if ((a + b) % 3 === 0) add(S, g, "Umfang", "Ein Rechteck ist " + b + " cm lang und " + a + " cm breit. Wie groß ist sein Umfang?", (2 * (a + b)) + " cm", numDistr(2 * (a + b)).map(function (x) { return x + " cm"; }), "Umfang = 2 · Länge + 2 · Breite.");
    }
    [[1, "m", "cm", 100], [3, "m", "cm", 100], [5, "m", "cm", 100], [2, "cm", "mm", 10], [7, "cm", "mm", 10], [12, "cm", "mm", 10], [1, "km", "m", 1000], [4, "km", "m", 1000], [2, "km", "m", 1000], [1, "kg", "g", 1000], [3, "kg", "g", 1000], [6, "kg", "g", 1000]].forEach(function (u) {
      var v = u[0] * u[3];
      add(S, g, "Größen umwandeln", "Wie viele " + u[2] + " sind " + u[0] + " " + u[1] + "?", v + " " + u[2], numDistr(v).map(function (x) { return x + " " + u[2]; }), "1 " + u[1] + " = " + u[3] + " " + u[2] + ".");
    });
    [[250, "cm", "m", 100], [400, "cm", "m", 100], [80, "mm", "cm", 10], [150, "mm", "cm", 10], [3000, "m", "km", 1000], [5000, "g", "kg", 1000], [2000, "g", "kg", 1000], [7000, "m", "km", 1000]].forEach(function (u) {
      var v = u[0] / u[3];
      add(S, g, "Größen umwandeln", "Wie viele " + u[2] + " sind " + u[0] + " " + u[1] + "?", dec(v) + " " + u[2], [dec(v * 10) + " " + u[2], dec(v / 10) + " " + u[2], dec(v + 1) + " " + u[2]], u[3] + " " + u[1] + " = 1 " + u[2] + ".");
    });
    function mm(x) { return (x < 10 ? "0" : "") + x; }
    for (a = 1; a <= 12; a++) [[5, 1], [10, 2], [20, 4], [25, 5], [35, 7], [40, 8], [50, 10], [55, 11]].forEach(function (m, i) {
      if ((a + i) % 3 !== 0) return;
      var nx = a % 12 + 1;
      var s = a + ":" + mm(m[0]) + " Uhr";
      addTxt(S, g, "Uhrzeit (Minuten)", "Der kleine Zeiger steht zwischen der " + a + " und der " + nx + ", der große Zeiger auf der " + m[1] + ". Wie spät ist es?", s, [s, a + ":" + mm((m[0] + 5) % 60) + " Uhr", nx + ":" + mm(m[0]) + " Uhr", a + ":" + mm((m[0] + 30) % 60) + " Uhr", a + ":" + mm((m[0] + 55) % 60) + " Uhr"], "Jede Zahl auf der Uhr steht für 5 Minuten. Großer Zeiger auf der " + m[1] + " = " + m[0] + " Minuten.");
    });
    addNum(S, g, "Uhrzeit (Minuten)", "Wie viele Minuten hat eine Stunde?", 60, "1 Stunde = 60 Minuten.");
    addNum(S, g, "Uhrzeit (Minuten)", "Wie viele Sekunden hat eine Minute?", 60, "1 Minute = 60 Sekunden.");
    addNum(S, g, "Uhrzeit (Minuten)", "Wie viele Stunden hat ein Tag?", 24, "Ein Tag hat 24 Stunden.");
    addNum(S, g, "Uhrzeit (Minuten)", "Wie viele Minuten sind 2 Stunden?", 120, "2 · 60 Minuten.");
    addNum(S, g, "Uhrzeit (Minuten)", "Wie viele Minuten sind eine halbe Stunde?", 30, "Die Hälfte von 60 Minuten.");
    addNum(S, g, "Uhrzeit (Minuten)", "Wie viele Minuten sind eine Viertelstunde?", 15, "Ein Viertel von 60 Minuten.");
    addNum(S, g, "Würfelnetze", "Aus wie vielen Quadraten besteht ein Würfelnetz?", 6, "Ein Würfel hat 6 Flächen, also hat sein Netz 6 Quadrate.");
    addTxt(S, g, "Würfelnetze", "Welche Form haben die Flächen eines Würfelnetzes?", "Quadrat", ["Quadrat", "Dreieck", "Kreis", "Raute"], "Alle 6 Flächen eines Würfels sind gleich große Quadrate.");
    addTxt(S, g, "Würfelnetze", "Kann man aus jedem Netz mit 6 Quadraten einen Würfel falten?", "Nein, nur aus bestimmten Anordnungen", ["Nein, nur aus bestimmten Anordnungen", "Ja, aus jedem", "Nur wenn die Quadrate bunt sind", "Nur aus 4 Quadraten"], "Nur bestimmte Anordnungen von 6 Quadraten ergeben einen Würfel.");
    addNum(S, g, "Würfelnetze", "Wie viele verschiedene Würfelnetze gibt es?", 11, "Es gibt genau 11 Würfelnetze.");
    addTxt(S, g, "Würfelnetze", "Vier Quadrate liegen in einer Reihe, am zweiten Quadrat hängt oben und unten je ein Quadrat. Ist das ein Würfelnetz?", "Ja", ["Ja", "Nein, es sind nur 5 Quadrate", "Nein, es sind 7 Quadrate", "Nein, Quadrate dürfen nicht oben hängen"], "Zähle: 4 + 1 + 1 = 6 Quadrate. Es ist ein Würfelnetz.");
    addTxt(S, g, "Würfelnetze", "Sechs Quadrate liegen alle in einer einzigen Reihe. Ist das ein Würfelnetz?", "Nein", ["Nein", "Ja", "Nur bei großen Würfeln", "Ja, wenn man es dreht"], "Beim Falten würden sich Flächen überdecken. Höchstens 4 Quadrate dürfen in einer Reihe liegen.");
    for (a = 101; a <= 999; a += 7) {
      var h = Math.floor(a / 100), z = Math.floor(a / 10) % 10, e = a % 10;
      addTxt(S, g, "Hunderter, Zehner, Einer", "Welche Zerlegung passt zur Zahl " + a + "?", h + " H " + z + " Z " + e + " E", [h + " H " + z + " Z " + e + " E", h + " H " + e + " Z " + z + " E", z + " H " + h + " Z " + e + " E", h + " H " + z + " Z " + ((e + 1) % 10) + " E", h + " H " + ((z + 1) % 10) + " Z " + e + " E"], "Hunderter – Zehner – Einer: die Ziffern der Reihe nach.");
    }
    for (a = 101; a <= 999; a += 13) { if (a % 100 === 0) continue; var nh = Math.round(a / 100) * 100; addNum(S, g, "Runden", "Runde " + a + " auf Hunderter.", nh, "Schau auf die Zehnerstelle: ab 5 aufrunden, darunter abrunden."); }
  }

  function mathe4() {
    var g = 4, S = "mathe", a, b;
    for (a = 1200; a <= 900000; a = Math.floor(a * 1.37) + 11) for (b = 345; b <= 999999 - a; b = Math.floor(b * 1.9) + 17) {
      addNum(S, g, "Schriftlich addieren", "Rechne schriftlich: " + a + " + " + b + " = ?", a + b, "Schreibe die Zahlen stellengerecht untereinander und addiere von rechts, mit Übertrag.");
    }
    for (a = 5000; a <= 999999; a = Math.floor(a * 1.41) + 13) {
      b = Math.floor(a * 0.37) + 29; if (b >= a) continue;
      addNum(S, g, "Schriftlich subtrahieren", "Rechne schriftlich: " + a + " − " + b + " = ?", a - b, "Subtrahiere stellengerecht von rechts. Prüfe mit der Umkehraufgabe.");
    }
    for (a = 23; a <= 987; a = a + 37) for (b = 12; b <= 48; b = b + 9) {
      addNum(S, g, "Schriftlich multiplizieren", "Rechne schriftlich: " + a + " · " + b + " = ?", a * b, "Multipliziere " + a + " mit den Einern und mit den Zehnern von " + b + " (eine Stelle nach links versetzt), dann addieren.");
    }
    for (b = 3; b <= 24; b++) for (a = 2; a <= 9; a++) {
      if ((a + b) % 3 !== 0) continue;
      var q = b * 11 + a, n = a * q;
      addNum(S, g, "Schriftlich dividieren", "Rechne schriftlich: " + n + " : " + a + " = ?", q, "Teile von links nach rechts: Wie oft passt " + a + " hinein?");
    }
    for (b = 6; b <= 25; b++) {
      if (b % 2) continue;
      var n2 = b * 37 + 3, r = n2 % b, qq = Math.floor(n2 / b);
      var rr = r + 1 < b ? r + 1 : r - 1;
      addTxt(S, g, "Dividieren mit Rest", "Rechne: " + n2 + " : " + b + " = ? (mit Rest)", qq + " Rest " + r, [qq + " Rest " + r, qq + " Rest " + rr, (qq + 1) + " Rest " + r, qq + " Rest 0"], b + " · " + qq + " = " + (b * qq) + ". Der Rest ist " + n2 + " − " + (b * qq) + ".");
    }
    for (a = 2; a <= 9; a++) for (b = 2; b <= 9; b++) {
      if ((a * b) % 4 !== 1) continue;
      var c = 3 + ((a + b) % 7);
      addNum(S, g, "Punkt vor Strich", "Rechne: " + c + " + " + a + " · " + b + " = ?", c + a * b, "Punkt vor Strich: zuerst " + a + " · " + b + ", dann + " + c + ".");
      addNum(S, g, "Klammern zuerst", "Rechne: (" + c + " + " + a + ") · " + b + " = ?", (c + a) * b, "Zuerst die Klammer: " + c + " + " + a + ", dann · " + b + ".");
      addNum(S, g, "Punkt vor Strich", "Rechne: " + (a * b + 10) + " − " + a + " · " + b + " = ?", 10, "Zuerst die Malaufgabe " + a + " · " + b + ", dann abziehen.");
    }
    for (a = 2; a <= 15; a++) {
      add(S, g, "Flächeninhalt", "Ein Quadrat hat die Seitenlänge " + a + " cm. Wie groß ist sein Flächeninhalt?", (a * a) + " cm²", numDistr(a * a).map(function (x) { return x + " cm²"; }).concat([(4 * a) + " cm²"]), "Flächeninhalt Quadrat = Seite · Seite: " + a + " · " + a + ".");
      for (b = a + 1; b <= a + 5; b++) if ((a + b) % 2 === 0) add(S, g, "Flächeninhalt", "Ein Rechteck ist " + b + " cm lang und " + a + " cm breit. Wie groß ist sein Flächeninhalt?", (a * b) + " cm²", [(2 * (a + b)) + " cm²", (a * b + a) + " cm²", (a * b - b) + " cm²", (a + b) + " cm²"], "Flächeninhalt Rechteck = Länge · Breite: " + b + " · " + a + ".");
    }
    [[3, "km", "m", 1000], [7, "km", "m", 1000], [45, "cm", "mm", 10], [6, "m", "dm", 10], [9, "dm", "cm", 10], [4, "t", "kg", 1000], [2, "kg", "g", 1000], [5, "l", "ml", 1000], [3, "min", "s", 60], [2, "h", "min", 60], [3, "d", "h", 24]].forEach(function (u) {
      var v = u[0] * u[3];
      add(S, g, "Größen umwandeln", "Wie viele " + u[2] + " sind " + u[0] + " " + u[1] + "?", v + " " + u[2], numDistr(v).map(function (x) { return x + " " + u[2]; }), "1 " + u[1] + " = " + u[3] + " " + u[2] + ".");
    });
    [[1.5, 2.3], [0.7, 0.8], [3.25, 1.5], [4.6, 2.75], [12.4, 3.6], [0.9, 0.35], [7.5, 2.5], [10.1, 0.9], [5.05, 1.2], [6.3, 3.7]].forEach(function (p) {
      var s = p[0] + p[1];
      add(S, g, "Kommazahlen", "Rechne: " + dec(p[0]) + " + " + dec(p[1]) + " = ?", dec(s), [dec(s + 0.1), dec(s - 0.1), dec(s + 1), dec(s * 10)], "Schreibe Komma unter Komma und rechne wie gewohnt.");
    });
    [[5.5, 2.3], [4.8, 1.9], [10.0, 3.5], [7.25, 2.5], [9.6, 4.8], [3.4, 0.7], [12.3, 5.6], [6.0, 2.25]].forEach(function (p) {
      var s = p[0] - p[1];
      add(S, g, "Kommazahlen", "Rechne: " + dec(p[0]) + " − " + dec(p[1]) + " = ?", dec(s), [dec(s + 0.1), dec(Math.abs(s - 0.1)), dec(s + 1), dec(s + 0.2)], "Schreibe Komma unter Komma und ziehe ab.");
    });
    [[1.5, 3], [2.5, 4], [0.5, 7], [1.2, 5], [0.25, 4], [3.5, 2], [2.2, 3], [0.75, 4]].forEach(function (p) {
      var s = p[0] * p[1];
      add(S, g, "Kommazahlen", "Rechne: " + dec(p[0]) + " · " + p[1] + " = ?", dec(s), [dec(s + 0.5), dec(s * 10), dec(Math.abs(s - 1)), dec(s + 1)], "Rechne zuerst ohne Komma und setze das Komma am Ende richtig.");
    });
    [[1, 2, 8], [1, 4, 8], [3, 4, 12], [1, 2, 10], [1, 4, 20], [3, 4, 20], [1, 2, 6], [1, 4, 12], [3, 4, 8], [1, 2, 20], [1, 4, 16], [3, 4, 16]].forEach(function (f) {
      var v = f[0] / f[1] * f[2];
      addNum(S, g, "Brüche", "Wie viel ist " + f[0] + "/" + f[1] + " von " + f[2] + "?", v, "Teile " + f[2] + " durch " + f[1] + (f[0] > 1 ? " und nimm davon " + f[0] + " Teile" : "") + ".");
    });
    [["1/2", "2/4"], ["1/4", "2/8"], ["3/4", "6/8"], ["1/2", "4/8"], ["1/2", "5/10"], ["3/4", "9/12"], ["1/4", "3/12"], ["1/2", "3/6"]].forEach(function (f) {
      addTxt(S, g, "Brüche", "Welcher Bruch ist genauso groß wie " + f[0] + "?", f[1], [f[1], "1/3", "2/3", "1/5", "5/8", "2/5", "3/5", "7/8"], "Erweitern: Zähler und Nenner mit derselben Zahl malnehmen.");
    });
    [[100, 3], [100, 5], [50, 4], [50, 6], [1000, 2], [1000, 7], [200, 5], [500, 3], [25000, 4], [100, 12]].forEach(function (m) {
      var real = m[0] * m[1];
      function unit(cm) { return cm >= 100000 ? dec(cm / 100000) + " km" : cm >= 100 ? dec(cm / 100) + " m" : cm + " cm"; }
      var txt = unit(real);
      addTxt(S, g, "Maßstab", "Auf einer Karte im Maßstab 1 : " + m[0] + " ist eine Strecke " + m[1] + " cm lang. Wie lang ist sie in Wirklichkeit?", txt, [txt, unit(real / 10), unit(real * 10), (m[0] + m[1]) + " cm", unit(real * 2)], "Maßstab 1 : " + m[0] + " heißt: 1 cm auf der Karte = " + m[0] + " cm in Wirklichkeit.");
    });
    for (a = 10000; a <= 999999; a = Math.floor(a * 1.6) + 7) {
      if (a % 1000 === 0) continue;
      addNum(S, g, "Runden", "Runde " + a + " auf Tausender.", Math.round(a / 1000) * 1000, "Schau auf die Hunderterstelle: ab 5 aufrunden, darunter abrunden.");
    }
    for (a = 100000; a <= 999999; a = Math.floor(a * 1.3) + 1234) {
      addNum(S, g, "Stellenwerte", "Welche Ziffer steht in der Zahl " + a + " an der Zehntausenderstelle?", Math.floor(a / 10000) % 10, "Von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender.");
    }
  }

  /* ======================= DEUTSCH ======================= */
  var W1 = [["Mama", "M", 2], ["Oma", "O", 2], ["Ball", "B", 1], ["Sonne", "S", 2], ["Banane", "B", 3], ["Hund", "H", 1], ["Katze", "K", 2], ["Apfel", "A", 2], ["Igel", "I", 2], ["Elefant", "E", 3],
    ["Uhu", "U", 2], ["Fisch", "F", 1], ["Schule", "Sch", 2], ["Tomate", "T", 3], ["Nase", "N", 2], ["Lampe", "L", 2], ["Rose", "R", 2], ["Mond", "M", 1], ["Auto", "Au", 2], ["Vogel", "V", 2],
    ["Wurst", "W", 1], ["Zug", "Z", 1], ["Garten", "G", 2], ["Drachen", "D", 2], ["Pinguin", "P", 2], ["Hase", "H", 2], ["Kinder", "K", 2], ["Jacke", "J", 2], ["Baum", "B", 1], ["Maus", "M", 1],
    ["Ofen", "O", 2], ["Insel", "I", 2], ["Esel", "E", 2], ["Puppe", "P", 2], ["Tisch", "T", 1], ["Schmetterling", "Sch", 3], ["Blume", "B", 2], ["Regen", "R", 2], ["Wolke", "W", 2], ["Affe", "A", 2],
    ["Löwe", "L", 2], ["Tiger", "T", 2], ["Ente", "E", 2], ["Iglu", "I", 2], ["Orange", "O", 3], ["Uhr", "U", 1], ["Fahrrad", "F", 2], ["Giraffe", "G", 3], ["Nuss", "N", 1], ["Salami", "S", 3]];
  var LETTERS = ["M", "B", "S", "A", "O", "I", "E", "U", "H", "K", "F", "T", "N", "L", "R", "W", "G", "D", "P", "Sch", "Au", "V", "Z", "J"];
  function deutsch1() {
    var g = 1, S = "deutsch";
    W1.forEach(function (w) {
      addTxt(S, g, "Anlaute", "Mit welchem Anlaut beginnt das Wort „" + w[0] + "“?", w[1], LETTERS, "Sprich das Wort langsam. Der Anlaut ist der erste Laut, den du hörst.");
      addTxt(S, g, "Silben", "Wie viele Silben hat das Wort „" + w[0] + "“?", String(w[2]), ["1", "2", "3", "4"], "Sprich das Wort langsam und klatsche bei jeder Silbe.");
    });
    ["A", "E", "I", "O", "U"].forEach(function (v) { addTxt(S, g, "Selbstlaute und Mitlaute", "Ist der Buchstabe " + v + " ein Selbstlaut oder ein Mitlaut?", "Selbstlaut", ["Selbstlaut", "Mitlaut", "Silbe", "Satzzeichen"], "Selbstlaute (A, E, I, O, U) kann man lange singen."); });
    ["M", "B", "S", "T", "N", "L", "R", "K", "F", "P", "D", "G", "H", "W"].forEach(function (c) { addTxt(S, g, "Selbstlaute und Mitlaute", "Ist der Buchstabe " + c + " ein Selbstlaut oder ein Mitlaut?", "Mitlaut", ["Selbstlaut", "Mitlaut", "Silbe", "Satzzeichen"], "Mitlaute spricht man zusammen mit einem Selbstlaut. Nur A, E, I, O, U (und Ä, Ö, Ü) sind Selbstlaute."); });
    [["Hund", "der"], ["Katze", "die"], ["Kind", "das"], ["Ball", "der"], ["Sonne", "die"], ["Haus", "das"], ["Apfel", "der"], ["Blume", "die"], ["Buch", "das"], ["Tisch", "der"], ["Lampe", "die"], ["Bett", "das"], ["Baum", "der"], ["Maus", "die"], ["Auto", "das"], ["Fisch", "der"], ["Schule", "die"], ["Pferd", "das"], ["Mond", "der"], ["Ente", "die"], ["Fenster", "das"], ["Stuhl", "der"], ["Nase", "die"], ["Brot", "das"]].forEach(function (n) {
      addTxt(S, g, "Begleiter (der, die, das)", "Welcher Begleiter passt? ▢ " + n[0], n[1], ["der", "die", "das", "den"], "Sprich das Wort mit seinem Begleiter. Lerne jedes Nomen mit seinem Begleiter.");
    });
    [["Der Hund bellt", "."], ["Kommst du mit", "?"], ["Wie heißt du", "?"], ["Ich lese ein Buch", "."], ["Wo ist mein Ball", "?"], ["Die Sonne scheint", "."], ["Wir spielen im Garten", "."], ["Hast du Hunger", "?"], ["Mama kocht Suppe", "."], ["Gehst du zur Schule", "?"]].forEach(function (s) {
      addTxt(S, g, "Satz und Satzzeichen", "Welches Satzzeichen fehlt am Ende? " + s[0] + " ▢", s[1], [".", "?", "!", ","], "Erzählt der Satz etwas, steht ein Punkt. Fragt der Satz etwas, steht ein Fragezeichen.");
    });
    [["Hund", "Nomen"], ["Katze", "Nomen"], ["laufen", "Tunwort (Verb)"], ["spielen", "Tunwort (Verb)"], ["Ball", "Nomen"], ["lesen", "Tunwort (Verb)"], ["lachen", "Tunwort (Verb)"], ["Baum", "Nomen"], ["springen", "Tunwort (Verb)"], ["Blume", "Nomen"], ["malen", "Tunwort (Verb)"], ["singen", "Tunwort (Verb)"]].forEach(function (p) {
      addTxt(S, g, "Nomen und Tunwörter", "Ist „" + p[0] + "“ ein Nomen oder ein Tunwort (Verb)?", p[1], ["Nomen", "Tunwort (Verb)", "Begleiter", "Satzzeichen"], "Nomen sind Namen für Menschen, Tiere und Dinge (großgeschrieben). Tunwörter sagen, was jemand tut.");
    });
    [["hund", "Hund"], ["katze", "Katze"], ["ball", "Ball"], ["schule", "Schule"], ["mama", "Mama"], ["baum", "Baum"], ["apfel", "Apfel"], ["haus", "Haus"]].forEach(function (c) {
      addTxt(S, g, "Großschreibung", "Wie schreibt man das Nomen „" + c[0] + "“ richtig?", c[1], [c[1], c[0], c[0].toUpperCase(), c[1] + "e"], "Nomen schreibt man groß.");
    });
    [["Haus", "Maus", ["Baum", "Hund", "Ball"]], ["Ball", "Fall", ["Buch", "Sonne", "Tisch"]], ["Sonne", "Tonne", ["Sofa", "Lampe", "Rose"]], ["Hand", "Wand", ["Hose", "Hut", "Hase"]], ["Katze", "Tatze", ["Kanne", "Kerze", "Kiste"]], ["Nase", "Hase", ["Nest", "Nadel", "Nuss"]]].forEach(function (r) {
      addTxt(S, g, "Reime", "Welches Wort reimt sich auf „" + r[0] + "“?", r[1], [r[1]].concat(r[2]), "Reimwörter klingen am Ende gleich.");
    });
  }

  var NOUNS2 = [["Hund", "der", "Hunde"], ["Katze", "die", "Katzen"], ["Kind", "das", "Kinder"], ["Ball", "der", "Bälle"], ["Blume", "die", "Blumen"], ["Haus", "das", "Häuser"], ["Baum", "der", "Bäume"], ["Maus", "die", "Mäuse"], ["Buch", "das", "Bücher"], ["Tisch", "der", "Tische"],
    ["Lampe", "die", "Lampen"], ["Auto", "das", "Autos"], ["Apfel", "der", "Äpfel"], ["Schule", "die", "Schulen"], ["Pferd", "das", "Pferde"], ["Vogel", "der", "Vögel"], ["Hand", "die", "Hände"], ["Bild", "das", "Bilder"], ["Stuhl", "der", "Stühle"], ["Tür", "die", "Türen"],
    ["Ei", "das", "Eier"], ["Fisch", "der", "Fische"], ["Kuh", "die", "Kühe"], ["Lied", "das", "Lieder"], ["Fuß", "der", "Füße"], ["Stadt", "die", "Städte"], ["Fahrrad", "das", "Fahrräder"], ["Mann", "der", "Männer"], ["Frau", "die", "Frauen"], ["Glas", "das", "Gläser"],
    ["Löffel", "der", "Löffel"], ["Gabel", "die", "Gabeln"], ["Messer", "das", "Messer"], ["Teller", "der", "Teller"], ["Hose", "die", "Hosen"], ["Hemd", "das", "Hemden"], ["Schuh", "der", "Schuhe"], ["Wolke", "die", "Wolken"], ["Blatt", "das", "Blätter"], ["Wald", "der", "Wälder"]];
  function deutsch2() {
    var g = 2, S = "deutsch";
    NOUNS2.forEach(function (n) {
      addTxt(S, g, "Artikel: der, die, das", "Welcher Artikel passt? ▢ " + n[0], n[1], ["der", "die", "das", "den"], "Sprich das Nomen mit seinem Artikel: der, die oder das?");
      addTxt(S, g, "Einzahl und Mehrzahl", "Wie heißt die Mehrzahl von „" + n[1] + " " + n[0] + "“?", "die " + n[2], ["die " + n[2], "die " + n[0], "der " + n[2], "die " + n[0] + "s", "die " + n[0] + "en", "die " + n[0] + "er", "die " + n[0] + "n"], "In der Mehrzahl steht immer der Artikel „die“.");
      addTxt(S, g, "Wortarten", "Welche Wortart ist „" + n[0] + "“?", "Nomen", ["Nomen", "Verb", "Adjektiv", "Artikel"], "Nomen kann man mit der, die oder das verbinden. Sie werden großgeschrieben.");
    });
    ["laufen", "spielen", "lesen", "springen", "singen", "malen", "kochen", "schwimmen", "lachen", "schlafen", "trinken", "essen", "fahren", "schreiben", "rechnen", "tanzen", "klettern", "basteln"].forEach(function (v) {
      addTxt(S, g, "Wortarten", "Welche Wortart ist „" + v + "“?", "Verb", ["Nomen", "Verb", "Adjektiv", "Artikel"], "Verben sind Tunwörter. Sie sagen, was jemand tut.");
    });
    ["groß", "klein", "schnell", "langsam", "bunt", "laut", "leise", "kalt", "warm", "süß", "sauer", "rund", "weich", "hart", "fröhlich", "traurig", "hell", "dunkel"].forEach(function (a) {
      addTxt(S, g, "Wortarten", "Welche Wortart ist „" + a + "“?", "Adjektiv", ["Nomen", "Verb", "Adjektiv", "Artikel"], "Adjektive sind Wiewörter. Sie beschreiben, wie etwas ist.");
    });
    [["Heute scheint die Sonne", "."], ["Kommst du morgen mit", "?"], ["Wo ist meine Jacke", "?"], ["Pass auf", "!"], ["Wir gehen in den Park", "."], ["Wie alt bist du", "?"], ["Sei leise", "!"], ["Mein Bruder spielt Fußball", "."], ["Hast du die Hausaufgabe", "?"], ["Hilfe", "!"], ["Der Zug fährt um acht Uhr", "."], ["Wann beginnt die Schule", "?"], ["Lauf schnell", "!"], ["Die Katze schläft", "."]].forEach(function (s) {
      addTxt(S, g, "Satzzeichen (. ? !)", "Welches Satzzeichen fehlt? " + s[0] + " ▢", s[1], [".", "?", "!", ","], "Aussagesatz → Punkt. Fragesatz → Fragezeichen. Ausruf oder Aufforderung → Ausrufezeichen.");
    });
    [["Affe", "Banane", "Clown"], ["Drachen", "Elefant", "Fisch"], ["Garten", "Haus", "Igel"], ["Jacke", "Katze", "Lampe"], ["Maus", "Nase", "Ofen"], ["Puppe", "Rose", "Sonne"], ["Tiger", "Uhr", "Vogel"], ["Wald", "Zebra", "Affe"], ["Ball", "Baum", "Bein"], ["Sonne", "Sofa", "Suppe"], ["Lampe", "Land", "Lama"], ["Hand", "Haus", "Hof"], ["Kanne", "Kerze", "Kind"], ["Mond", "Mund", "Mutter"]].forEach(function (t) {
      var sorted = t.slice().sort(function (x, y) { return x.localeCompare(y, "de"); });
      addTxt(S, g, "Alphabet", "Welches Wort steht im Wörterbuch (ABC) an erster Stelle: " + t.join(", ") + "?", sorted[0], t.concat(["keines der Wörter"]), "Ordne nach dem Alphabet. Bei gleichem Anfangsbuchstaben entscheidet der zweite Buchstabe.");
      addTxt(S, g, "Alphabet", "Welches Wort steht im Wörterbuch (ABC) an letzter Stelle: " + t.join(", ") + "?", sorted[2], t.concat(["keines der Wörter"]), "Ordne nach dem Alphabet. Bei gleichem Anfangsbuchstaben entscheidet der zweite Buchstabe.");
    });
    var alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (var i = 1; i < 25; i++) addTxt(S, g, "Alphabet", "Welcher Buchstabe kommt im Alphabet direkt nach " + alpha[i] + "?", alpha[i + 1], alpha.split(""), "Sag das Alphabet leise auf.");
    [["Ball", "ein"], ["Katze", "eine"], ["Kind", "ein"], ["Hund", "ein"], ["Blume", "eine"], ["Haus", "ein"], ["Maus", "eine"], ["Auto", "ein"], ["Lampe", "eine"], ["Buch", "ein"]].forEach(function (n) {
      addTxt(S, g, "Artikel: ein, eine", "Welcher unbestimmte Artikel passt? ▢ " + n[0], n[1], ["ein", "eine", "einen", "einem"], "der/das → ein, die → eine.");
    });
  }

  var VERBS3 = [["gehen", "geht", "ging", "gegangen", "ist"], ["kommen", "kommt", "kam", "gekommen", "ist"], ["laufen", "läuft", "lief", "gelaufen", "ist"], ["sehen", "sieht", "sah", "gesehen", "hat"], ["essen", "isst", "aß", "gegessen", "hat"],
    ["trinken", "trinkt", "trank", "getrunken", "hat"], ["fahren", "fährt", "fuhr", "gefahren", "ist"], ["lesen", "liest", "las", "gelesen", "hat"], ["schreiben", "schreibt", "schrieb", "geschrieben", "hat"], ["singen", "singt", "sang", "gesungen", "hat"],
    ["schwimmen", "schwimmt", "schwamm", "geschwommen", "ist"], ["spielen", "spielt", "spielte", "gespielt", "hat"], ["machen", "macht", "machte", "gemacht", "hat"], ["lachen", "lacht", "lachte", "gelacht", "hat"], ["schlafen", "schläft", "schlief", "geschlafen", "hat"],
    ["sprechen", "spricht", "sprach", "gesprochen", "hat"], ["nehmen", "nimmt", "nahm", "genommen", "hat"], ["geben", "gibt", "gab", "gegeben", "hat"], ["finden", "findet", "fand", "gefunden", "hat"], ["fliegen", "fliegt", "flog", "geflogen", "ist"],
    ["springen", "springt", "sprang", "gesprungen", "ist"], ["tragen", "trägt", "trug", "getragen", "hat"], ["waschen", "wäscht", "wusch", "gewaschen", "hat"], ["helfen", "hilft", "half", "geholfen", "hat"], ["rufen", "ruft", "rief", "gerufen", "hat"],
    ["bleiben", "bleibt", "blieb", "geblieben", "ist"], ["stehen", "steht", "stand", "gestanden", "hat"], ["sitzen", "sitzt", "saß", "gesessen", "hat"], ["liegen", "liegt", "lag", "gelegen", "hat"], ["fallen", "fällt", "fiel", "gefallen", "ist"],
    ["werfen", "wirft", "warf", "geworfen", "hat"], ["treffen", "trifft", "traf", "getroffen", "hat"], ["ziehen", "zieht", "zog", "gezogen", "hat"], ["beginnen", "beginnt", "begann", "begonnen", "hat"], ["bringen", "bringt", "brachte", "gebracht", "hat"],
    ["denken", "denkt", "dachte", "gedacht", "hat"], ["kennen", "kennt", "kannte", "gekannt", "hat"], ["wissen", "weiß", "wusste", "gewusst", "hat"], ["rennen", "rennt", "rannte", "gerannt", "ist"], ["reiten", "reitet", "ritt", "geritten", "ist"]];
  function deutsch3() {
    var g = 3, S = "deutsch";
    VERBS3.forEach(function (v) {
      addTxt(S, g, "Präsens", "Setze ins Präsens: er/sie/es ▢ (" + v[0] + ")", v[1], [v[1], v[0], v[2], v[3], v[0].replace(/en$/, "t")], "Präsens ist die Gegenwartsform.");
      addTxt(S, g, "Präteritum", "Setze ins Präteritum: er/sie/es ▢ (" + v[0] + ")", v[2], [v[2], v[1], v[3], v[0], v[0].replace(/en$/, "te")], "Präteritum ist eine Vergangenheitsform, die man oft in Geschichten schreibt.");
      addTxt(S, g, "Perfekt", "Setze ins Perfekt: er/sie/es ▢ (" + v[0] + ")", v[4] + " " + v[3], [v[4] + " " + v[3], (v[4] === "hat" ? "ist" : "hat") + " " + v[3], "hat " + v[2], v[4] + " " + v[0], "hat " + v[0]], "Perfekt = haben oder sein + Partizip. Das Partizip endet oft auf -t oder -en.");
      addTxt(S, g, "Zeitformen erkennen", "In welcher Zeitform steht „" + v[2] + "“?", "Präteritum", ["Präsens", "Präteritum", "Perfekt", "Futur"], "Präteritum erzählt von früher, oft in Geschichten.");
      addTxt(S, g, "Zeitformen erkennen", "In welcher Zeitform steht „" + v[4] + " " + v[3] + "“?", "Perfekt", ["Präsens", "Präteritum", "Perfekt", "Futur"], "Perfekt besteht aus zwei Teilen: haben/sein + Partizip.");
    });
    [["fahren", ["Fahrer", "Fahrrad", "Abfahrt", "Fahrt"], ["fragen", "Farbe", "Feder"]], ["spielen", ["Spiel", "Spieler", "Spielplatz", "verspielen"], ["Spiegel", "Spinne", "spät"]], ["wohnen", ["Wohnung", "bewohnen", "Wohnzimmer", "Einwohner"], ["Woche", "Wolke", "wollen"]], ["backen", ["Bäcker", "Bäckerei", "Gebäck", "Backofen"], ["Bach", "Bank", "Bauch"]], ["lesen", ["Leser", "Lesebuch", "vorlesen", "Lesung"], ["leise", "Leiter", "Leder"]],
     ["malen", ["Maler", "Gemälde", "ausmalen", "Malstift"], ["Mehl", "Leim", "Milch"]], ["helfen", ["Hilfe", "Helfer", "behilflich", "hilfreich"], ["Held", "hell", "Hals"]], ["laufen", ["Läufer", "Lauf", "Wettlauf", "verlaufen"], ["Laub", "laut", "Laune"]], ["kaufen", ["Käufer", "Kaufhaus", "Verkauf", "einkaufen"], ["kauen", "Käfig", "kaum"]], ["Schule", ["Schüler", "Schulhof", "Schulweg", "Vorschule"], ["Schuh", "Schüssel", "Schulter"]]].forEach(function (f) {
      f[1].forEach(function (m) { addTxt(S, g, "Wortfamilien", "Welches Wort gehört zur Wortfamilie von „" + f[0] + "“?", m, f[2], "Wörter einer Wortfamilie haben denselben Wortstamm und eine ähnliche Bedeutung."); });
      addTxt(S, g, "Wortfamilien", "Welches Wort gehört NICHT zur Wortfamilie von „" + f[0] + "“?", f[2][0], f[1].concat([f[2][0]]), "Achte auf den Wortstamm.");
    });
    [["klein", "kleiner", "am kleinsten"], ["groß", "größer", "am größten"], ["schnell", "schneller", "am schnellsten"], ["langsam", "langsamer", "am langsamsten"], ["alt", "älter", "am ältesten"], ["jung", "jünger", "am jüngsten"], ["kalt", "kälter", "am kältesten"], ["warm", "wärmer", "am wärmsten"], ["lang", "länger", "am längsten"], ["kurz", "kürzer", "am kürzesten"],
     ["hoch", "höher", "am höchsten"], ["gut", "besser", "am besten"], ["viel", "mehr", "am meisten"], ["gern", "lieber", "am liebsten"], ["stark", "stärker", "am stärksten"], ["schwach", "schwächer", "am schwächsten"], ["klug", "klüger", "am klügsten"], ["laut", "lauter", "am lautesten"], ["schön", "schöner", "am schönsten"], ["hell", "heller", "am hellsten"]].forEach(function (a) {
      addTxt(S, g, "Steigerung", "Wie heißt die Vergleichsstufe (Komparativ) von „" + a[0] + "“?", a[1], [a[1], a[0], a[2].replace("am ", ""), a[0] + "er", a[0] + "ste", "mehr " + a[0]], "Grundstufe – Vergleichsstufe – Höchststufe: z. B. klein – kleiner – am kleinsten.");
      addTxt(S, g, "Steigerung", "Wie heißt die Höchststufe (Superlativ) von „" + a[0] + "“?", a[2], [a[2], a[1], "am " + a[0] + "sten", a[0], "am " + a[1], "am " + a[0] + "sten"], "Die Höchststufe beginnt mit „am“ und endet meist auf -sten.");
    });
    [["Der Hund bellt laut.", "Der Hund", "bellt"], ["Die Kinder spielen im Garten.", "Die Kinder", "spielen"], ["Meine Schwester liest ein Buch.", "Meine Schwester", "liest"], ["Der Vogel singt am Morgen.", "Der Vogel", "singt"], ["Die Sonne scheint heute.", "Die Sonne", "scheint"],
     ["Wir fahren in den Urlaub.", "Wir", "fahren"], ["Der Lehrer erklärt die Aufgabe.", "Der Lehrer", "erklärt"], ["Die Katze schläft auf dem Sofa.", "Die Katze", "schläft"], ["Tom und Lisa backen einen Kuchen.", "Tom und Lisa", "backen"], ["Das Baby lacht.", "Das Baby", "lacht"],
     ["Die Blumen blühen im Frühling.", "Die Blumen", "blühen"], ["Ich male ein Bild.", "Ich", "male"], ["Der Bus hält an der Schule.", "Der Bus", "hält"], ["Die Maus frisst Käse.", "Die Maus", "frisst"]].forEach(function (s) {
      var parts = s[0].replace(".", "").split(" ");
      addTxt(S, g, "Satzglieder: Subjekt", "Welches Satzglied ist das Subjekt? " + s[0], s[1], [s[1]].concat(parts.filter(function (p) { return s[1].split(" ").indexOf(p) < 0; })).concat([s[2]]), "Frage: Wer oder was tut etwas?");
      addTxt(S, g, "Satzglieder: Prädikat", "Welches Wort ist das Prädikat? " + s[0], s[2], [s[2]].concat(parts.filter(function (p) { return p !== s[2]; })), "Frage: Was tut das Subjekt? Das Prädikat ist immer ein Verb.");
    });
    [["Zu__er", "ck", "Zucker"], ["Ba__en", "ck", "Backen"], ["Brü__e", "ck", "Brücke"], ["De__e", "ck", "Decke"], ["E__e", "ck", "Ecke"], ["Ja__e", "ck", "Jacke"], ["Ka__e", "tz", "Katze"], ["Müt__e", "tz", "Mütze"], ["Sit__", "tz", "Sitz"], ["Pfüt__e", "tz", "Pfütze"], ["Wa__er", "ss", "Wasser"], ["Flu__", "ss", "Fluss"], ["Ka__e (Geld)", "ss", "Kasse"], ["Kü__en", "ss", "Kissen"], ["Fu__", "ß", "Fuß"], ["Stra__e", "ß", "Straße"], ["gro__", "ß", "groß"], ["Grü__e", "ß", "Grüße"],
     ["L__d", "ie", "Lied"], ["T__r", "ie", "Tier"], ["Br__f", "ie", "Brief"], ["sp__len", "ie", "spielen"], ["v__l", "ie", "viel"], ["W__se", "ie", "Wiese"], ["Z__l", "ie", "Ziel"], ["U__r", "h", "Uhr"], ["fa__ren", "h", "fahren"], ["Ja__r", "h", "Jahr"], ["Le__rer", "h", "Lehrer"], ["So__n", "h", "Sohn"], ["O__r", "h", "Ohr"], ["Zä__ne", "h", "Zähne"], ["Ka__n", "h", "Kahn"], ["St__l", "uh", "Stuhl"]].forEach(function (s) {
      addTxt(S, g, "Rechtschreibung", "Welcher Baustein fehlt? " + s[0] + "  (Lösungswort: " + s[2] + ")", s[1], ["ck", "tz", "ss", "ß", "ie", "h", "k", "z", "i", "uh"], "Sprich das Wort deutlich. Nach kurzem Vokal steht oft ck, tz oder ss; nach langem Vokal oft ß, ie oder h.");
    });
  }

  var NOUNS4 = [["der Hund", "des Hundes", "dem Hund", "den Hund"], ["die Katze", "der Katze", "der Katze", "die Katze"], ["das Kind", "des Kindes", "dem Kind", "das Kind"], ["der Mann", "des Mannes", "dem Mann", "den Mann"], ["die Frau", "der Frau", "der Frau", "die Frau"],
    ["das Haus", "des Hauses", "dem Haus", "das Haus"], ["der Baum", "des Baumes", "dem Baum", "den Baum"], ["die Blume", "der Blume", "der Blume", "die Blume"], ["das Auto", "des Autos", "dem Auto", "das Auto"], ["der Lehrer", "des Lehrers", "dem Lehrer", "den Lehrer"],
    ["die Schule", "der Schule", "der Schule", "die Schule"], ["das Buch", "des Buches", "dem Buch", "das Buch"], ["der Vater", "des Vaters", "dem Vater", "den Vater"], ["die Mutter", "der Mutter", "der Mutter", "die Mutter"], ["das Pferd", "des Pferdes", "dem Pferd", "das Pferd"],
    ["der Ball", "des Balles", "dem Ball", "den Ball"], ["die Stadt", "der Stadt", "der Stadt", "die Stadt"], ["das Mädchen", "des Mädchens", "dem Mädchen", "das Mädchen"], ["der Vogel", "des Vogels", "dem Vogel", "den Vogel"], ["die Maus", "der Maus", "der Maus", "die Maus"]];
  var CASES = ["Nominativ", "Genitiv", "Dativ", "Akkusativ"];
  var CASE_Q = ["Wer oder was?", "Wessen?", "Wem?", "Wen oder was?"];
  function deutsch4() {
    var g = 4, S = "deutsch";
    NOUNS4.forEach(function (n) {
      var w = n[0].split(" ")[1];
      for (var c = 0; c < 4; c++) {
        addTxt(S, g, "Die 4 Fälle", "Wie heißt „" + n[0] + "“ im " + CASES[c] + "? (Frage: " + CASE_Q[c] + ")", n[c], [n[0], n[1], n[2], n[3], "dem " + w + "s", "den " + w, "des " + w, "die " + w], "Nominativ: Wer oder was? Genitiv: Wessen? Dativ: Wem? Akkusativ: Wen oder was?");
      }
    });
    [["Der Hund bellt.", "Der Hund", "Nominativ"], ["Ich sehe den Hund.", "den Hund", "Akkusativ"], ["Ich gebe dem Hund einen Knochen.", "dem Hund", "Dativ"], ["Das ist das Spielzeug des Hundes.", "des Hundes", "Genitiv"],
     ["Die Katze schläft.", "Die Katze", "Nominativ"], ["Wir streicheln die Katze.", "die Katze", "Akkusativ"], ["Das Futter gehört der Katze.", "der Katze", "Dativ"], ["Die Farbe der Katze ist schwarz.", "der Katze", "Genitiv"],
     ["Das Kind lacht.", "Das Kind", "Nominativ"], ["Die Mutter ruft das Kind.", "das Kind", "Akkusativ"], ["Der Vater hilft dem Kind.", "dem Kind", "Dativ"], ["Die Tasche des Kindes ist rot.", "des Kindes", "Genitiv"],
     ["Der Lehrer erklärt die Aufgabe.", "die Aufgabe", "Akkusativ"], ["Die Schüler danken dem Lehrer.", "dem Lehrer", "Dativ"], ["Das Auto des Lehrers ist blau.", "des Lehrers", "Genitiv"], ["Der Lehrer kommt.", "Der Lehrer", "Nominativ"],
     ["Wir besuchen die Stadt.", "die Stadt", "Akkusativ"], ["Wir wohnen in der Stadt.", "der Stadt", "Dativ"], ["Der Park der Stadt ist groß.", "der Stadt", "Genitiv"], ["Die Stadt liegt am Fluss.", "Die Stadt", "Nominativ"]].forEach(function (s) {
      addTxt(S, g, "Die 4 Fälle bestimmen", "In welchem Fall steht „" + s[1] + "“? " + s[0], s[2], CASES, "Frage nach dem Satzglied: Wer oder was? (Nom.) – Wessen? (Gen.) – Wem? (Dat.) – Wen oder was? (Akk.)");
    });
    var GL = ["Subjekt (wer?)", "Zeit (wann?)", "Ort (wo?)", "Ort (wohin?)", "Art und Weise (wie?)", "Art und Weise (womit?)", "Dativobjekt (wem?)", "Akkusativobjekt (wen oder was?)"];
    [["Am Morgen singt der Vogel im Baum.", "Am Morgen", "Zeit (wann?)"], ["Am Morgen singt der Vogel im Baum.", "der Vogel", "Subjekt (wer?)"], ["Am Morgen singt der Vogel im Baum.", "im Baum", "Ort (wo?)"],
     ["Heute spielt Lisa mit dem Ball im Garten.", "Heute", "Zeit (wann?)"], ["Heute spielt Lisa mit dem Ball im Garten.", "Lisa", "Subjekt (wer?)"], ["Heute spielt Lisa mit dem Ball im Garten.", "im Garten", "Ort (wo?)"], ["Heute spielt Lisa mit dem Ball im Garten.", "mit dem Ball", "Art und Weise (womit?)"],
     ["Der Hund läuft schnell über die Wiese.", "Der Hund", "Subjekt (wer?)"], ["Der Hund läuft schnell über die Wiese.", "schnell", "Art und Weise (wie?)"], ["Der Hund läuft schnell über die Wiese.", "über die Wiese", "Ort (wo?)"],
     ["Im Winter fahren wir in die Berge.", "Im Winter", "Zeit (wann?)"], ["Im Winter fahren wir in die Berge.", "wir", "Subjekt (wer?)"], ["Im Winter fahren wir in die Berge.", "in die Berge", "Ort (wohin?)"],
     ["Die Kinder lesen am Nachmittag ein Buch.", "Die Kinder", "Subjekt (wer?)"], ["Die Kinder lesen am Nachmittag ein Buch.", "am Nachmittag", "Zeit (wann?)"], ["Die Kinder lesen am Nachmittag ein Buch.", "ein Buch", "Akkusativobjekt (wen oder was?)"],
     ["Der Vater schenkt der Mutter Blumen.", "Der Vater", "Subjekt (wer?)"], ["Der Vater schenkt der Mutter Blumen.", "der Mutter", "Dativobjekt (wem?)"], ["Der Vater schenkt der Mutter Blumen.", "Blumen", "Akkusativobjekt (wen oder was?)"],
     ["Nach der Schule gehen die Kinder nach Hause.", "Nach der Schule", "Zeit (wann?)"], ["Nach der Schule gehen die Kinder nach Hause.", "die Kinder", "Subjekt (wer?)"], ["Nach der Schule gehen die Kinder nach Hause.", "nach Hause", "Ort (wohin?)"]].forEach(function (x) {
      addTxt(S, g, "Satzglieder", "Was für ein Satzglied ist „" + x[1] + "“? " + x[0], x[2], GL, "Frage nach dem Satzglied. Mit der Umstellprobe erkennst du, dass ein Satzglied immer ganz wandert.");
    });
    ["gehen", "spielen", "lesen", "kommen", "fahren", "lernen", "schreiben", "sehen", "helfen", "singen", "schwimmen", "kochen"].forEach(function (f) {
      addTxt(S, g, "Futur", "Setze ins Futur: er/sie/es ▢ (" + f + ")", "wird " + f, ["wird " + f, f, "wird " + f.replace(/en$/, "t"), "wurde " + f, "hat " + f], "Futur = werden + Grundform: er wird " + f + ".");
      addTxt(S, g, "Futur", "Setze ins Futur: ich ▢ (" + f + ")", "werde " + f, ["werde " + f, "wird " + f, "wirst " + f, "wurde " + f], "Futur = werden + Grundform: ich werde " + f + ".");
      addTxt(S, g, "Futur", "Setze ins Futur: du ▢ (" + f + ")", "wirst " + f, ["wirst " + f, "werde " + f, "wird " + f, "werdet " + f], "Futur = werden + Grundform: du wirst " + f + ".");
    });
    [["Hun_", "d", "Hunde"], ["Wal_", "d", "Wälder"], ["Kin_", "d", "Kinder"], ["Bil_", "d", "Bilder"], ["Gel_", "d", "Gelder"], ["Pfer_", "d", "Pferde"], ["Ra_", "d", "Räder"], ["Lie_", "d", "Lieder"], ["Lan_", "d", "Länder"], ["Freun_", "d", "Freunde"], ["Aben_", "d", "Abende"], ["Win_", "d", "Winde"], ["Mun_", "d", "Münder"], ["Ran_", "d", "Ränder"],
     ["Ber_", "g", "Berge"], ["We_", "g", "Wege"], ["Ta_", "g", "Tage"], ["Zu_", "g", "Züge"], ["Flu_", "g", "Flüge"], ["Sie_", "g", "Siege"], ["klu_", "g", "kluge"], ["Rin_", "g", "Ringe"], ["Anfan_", "g", "Anfänge"], ["Zwei_", "g", "Zweige"], ["Sar_", "g", "Särge"],
     ["kal_", "t", "kalte"], ["bun_", "t", "bunte"], ["Wel_", "t", "Welten"], ["Bro_", "t", "Brote"], ["Hu_", "t", "Hüte"], ["Blu_", "t", "Blutes"], ["Wor_", "t", "Wörter"], ["Or_", "t", "Orte"],
     ["Wer_", "k", "Werke"], ["Vol_", "k", "Völker"], ["star_", "k", "starke"], ["Ban_", "k", "Bänke"], ["Par_", "k", "Parks"],
     ["Kor_", "b", "Körbe"], ["Die_", "b", "Diebe"], ["Lo_", "b", "Lob"], ["gel_", "b", "gelbe"], ["Urla_", "b", "Urlaube"], ["hal_", "b", "halbe"], ["Sie_", "b", "Siebe"]].forEach(function (a) {
      var ans = a[1];
      var pool = ans === "d" ? ["t", "dt", "th"] : ans === "t" ? ["d", "dt", "tt"] : ans === "g" ? ["k", "ch", "ck"] : ans === "k" ? ["g", "ck", "ch"] : ["p", "bb", "d"];
      var q = "Welcher Buchstabe fehlt am Ende? " + a[0] + "  (Verlängere: " + a[2] + ")";
      if (a[0] === "Lo_") q = "Welcher Buchstabe fehlt am Ende? Lo_  (Verlängere: loben)";
      addTxt(S, g, "Auslautverhärtung (d/t, g/k, b/p)", q, ans, pool, "Verlängere das Wort. Dort hörst du, ob man d oder t, g oder k, b oder p schreibt.");
    });
    [["Komm her", "rief die Mutter", "!"], ["Wo bist du", "fragte Tom", "?"], ["Ich habe Hunger", "sagte Lisa", "."], ["Pass auf", "schrie der Trainer", "!"], ["Das ist mein Buch", "sagte Anna", "."], ["Gehst du mit", "fragte Papa", "?"], ["Hilfe", "rief das Kind", "!"], ["Wir fahren morgen weg", "erzählte Oma", "."], ["Wie spät ist es", "fragte der Lehrer", "?"], ["Sei leise", "flüsterte Mama", "!"]].forEach(function (w) {
      var correct = "„" + w[0] + (w[2] === "." ? "" : w[2]) + "“, " + w[1] + ".";
      addTxt(S, g, "Wörtliche Rede", "Wie schreibt man die wörtliche Rede richtig? " + w[1].charAt(0).toUpperCase() + w[1].slice(1) + ": „" + w[0] + "“", correct, ["„" + w[0] + "“ " + w[1] + ".", w[0] + ", " + w[1] + ".", "„" + w[0] + "“, " + w[1] + (w[2] === "." ? "!" : "."), "„" + w[0] + "“," + w[1]], "Die wörtliche Rede steht in Anführungszeichen. Vor dem Begleitsatz steht ein Komma, am Ende steht ein Punkt.");
    });
  }

  /* ======================= ENGLISCH ======================= */
  var VOC = {
    colours: [["red", "rot"], ["blue", "blau"], ["green", "grün"], ["yellow", "gelb"], ["black", "schwarz"], ["white", "weiß"], ["orange", "orange"], ["pink", "rosa"], ["brown", "braun"], ["purple", "lila"], ["grey", "grau"]],
    animals: [["dog", "Hund"], ["cat", "Katze"], ["mouse", "Maus"], ["horse", "Pferd"], ["cow", "Kuh"], ["pig", "Schwein"], ["bird", "Vogel"], ["fish", "Fisch"], ["rabbit", "Kaninchen"], ["duck", "Ente"], ["bear", "Bär"], ["lion", "Löwe"], ["elephant", "Elefant"], ["monkey", "Affe"], ["sheep", "Schaf"], ["frog", "Frosch"], ["snake", "Schlange"], ["tiger", "Tiger"], ["hen", "Huhn"], ["fox", "Fuchs"]],
    numbers: [["one", "1"], ["two", "2"], ["three", "3"], ["four", "4"], ["five", "5"], ["six", "6"], ["seven", "7"], ["eight", "8"], ["nine", "9"], ["ten", "10"], ["eleven", "11"], ["twelve", "12"], ["thirteen", "13"], ["fourteen", "14"], ["fifteen", "15"], ["sixteen", "16"], ["seventeen", "17"], ["eighteen", "18"], ["nineteen", "19"], ["twenty", "20"]],
    family: [["mother", "Mutter"], ["father", "Vater"], ["sister", "Schwester"], ["brother", "Bruder"], ["grandmother", "Oma"], ["grandfather", "Opa"], ["baby", "Baby"], ["family", "Familie"], ["aunt", "Tante"], ["uncle", "Onkel"]],
    body: [["head", "Kopf"], ["hand", "Hand"], ["foot", "Fuß"], ["eye", "Auge"], ["ear", "Ohr"], ["nose", "Nase"], ["mouth", "Mund"], ["arm", "Arm"], ["leg", "Bein"], ["hair", "Haare"], ["finger", "Finger"], ["knee", "Knie"]],
    school: [["book", "Buch"], ["pencil", "Bleistift"], ["pen", "Stift"], ["bag", "Tasche"], ["ruler", "Lineal"], ["rubber", "Radiergummi"], ["school", "Schule"], ["teacher", "Lehrer/Lehrerin"], ["chair", "Stuhl"], ["table", "Tisch"], ["scissors", "Schere"], ["crayon", "Buntstift"]],
    food: [["apple", "Apfel"], ["banana", "Banane"], ["bread", "Brot"], ["milk", "Milch"], ["water", "Wasser"], ["cheese", "Käse"], ["egg", "Ei"], ["cake", "Kuchen"], ["ice cream", "Eis"], ["juice", "Saft"], ["pizza", "Pizza"], ["carrot", "Karotte"]],
    weather: [["sunny", "sonnig"], ["rainy", "regnerisch"], ["cloudy", "bewölkt"], ["windy", "windig"], ["snowy", "verschneit"], ["hot", "heiß"], ["cold", "kalt"], ["foggy", "neblig"]],
    greetings: [["Hello!", "Hallo!"], ["Goodbye!", "Tschüss!"], ["Good morning!", "Guten Morgen!"], ["Good night!", "Gute Nacht!"], ["Thank you!", "Danke!"], ["Please", "Bitte"], ["What's your name?", "Wie heißt du?"], ["My name is Tom.", "Ich heiße Tom."], ["How are you?", "Wie geht es dir?"], ["I'm fine.", "Mir geht es gut."], ["See you!", "Bis bald!"], ["Sorry!", "Entschuldigung!"]],
    classroom: [["Stand up!", "Steh auf!"], ["Sit down!", "Setz dich!"], ["Listen!", "Hör zu!"], ["Look!", "Schau!"], ["Be quiet!", "Sei leise!"], ["Come here!", "Komm her!"], ["Open your book!", "Öffne dein Buch!"], ["Close your book!", "Schließ dein Buch!"]]
  };
  function engVocab(g, cat, topic, bothDirs, limit) {
    var list = VOC[cat], S = "englisch";
    var en = list.map(function (x) { return x[0]; }), de = list.map(function (x) { return x[1]; });
    list.forEach(function (x, i) {
      if (limit && i >= limit) return;
      addTxt(S, g, topic, "Wie heißt „" + x[1] + "“ auf Englisch?", x[0], en, "Überlege, wie das Wort auf Englisch klingt.");
      if (bothDirs) addTxt(S, g, topic, "Was heißt „" + x[0] + "“ auf Deutsch?", x[1], de, "Übersetze das englische Wort ins Deutsche.");
    });
  }
  function englisch1() {
    var g = 1;
    engVocab(g, "greetings", "Greetings (Begrüßung)", true);
    engVocab(g, "colours", "Colours (Farben)", true);
    engVocab(g, "numbers", "Numbers 1–10", true, 10);
    engVocab(g, "animals", "Animals (Tiere)", true, 14);
    engVocab(g, "body", "My body (Körper)", true, 8);
    engVocab(g, "classroom", "Classroom commands", true);
    engVocab(g, "family", "Family (Familie)", true, 6);
    var sounds = ["woof", "meow", "moo", "quack", "oink", "cock-a-doodle-doo", "baa", "buzz"];
    [["A dog says", "woof"], ["A cat says", "meow"], ["A cow says", "moo"], ["A duck says", "quack"], ["A pig says", "oink"], ["A rooster says", "cock-a-doodle-doo"], ["A sheep says", "baa"], ["A bee says", "buzz"]].forEach(function (x) {
      addTxt("englisch", g, "Animals (Tiere)", x[0] + " …?", x[1], sounds, "Welches Geräusch macht das Tier?");
    });
    [["The sun is", "yellow"], ["Grass is", "green"], ["The sky is", "blue"], ["Snow is", "white"], ["A banana is", "yellow"], ["A tomato is", "red"], ["Chocolate is", "brown"], ["An orange is", "orange"]].forEach(function (x) {
      addTxt("englisch", g, "Colours (Farben)", x[0] + " … What colour?", x[1], VOC.colours.map(function (c) { return c[0]; }), "Welche Farbe hat das?");
    });
  }
  function englisch2() {
    var g = 2;
    engVocab(g, "numbers", "Numbers 1–20", true);
    engVocab(g, "family", "Family (Familie)", true);
    engVocab(g, "school", "School things (Schulsachen)", true);
    engVocab(g, "food", "Food and drinks (Essen)", true);
    engVocab(g, "weather", "Weather (Wetter)", true);
    engVocab(g, "body", "My body (Körper)", true);
    engVocab(g, "animals", "Animals (Tiere)", false);
    var days = [["Monday", "Montag"], ["Tuesday", "Dienstag"], ["Wednesday", "Mittwoch"], ["Thursday", "Donnerstag"], ["Friday", "Freitag"], ["Saturday", "Samstag"], ["Sunday", "Sonntag"]];
    days.forEach(function (x) {
      addTxt("englisch", g, "Days of the week", "Wie heißt „" + x[1] + "“ auf Englisch?", x[0], days.map(function (d) { return d[0]; }), "Die Wochentage enden auf Englisch alle auf -day.");
    });
    var ss = [["I like apples.", "Ich mag Äpfel."], ["I have a dog.", "Ich habe einen Hund."], ["This is my sister.", "Das ist meine Schwester."], ["I am seven years old.", "Ich bin sieben Jahre alt."], ["It's sunny today.", "Heute ist es sonnig."], ["Can I have a pencil, please?", "Kann ich bitte einen Bleistift haben?"], ["Let's play!", "Lass uns spielen!"], ["Happy birthday!", "Alles Gute zum Geburtstag!"]];
    ss.forEach(function (x) {
      addTxt("englisch", g, "Short sentences", "Was heißt „" + x[0] + "“ auf Deutsch?", x[1], ss.map(function (y) { return y[1]; }), "Lies den Satz Wort für Wort.");
    });
    [["one", "two", "three"], ["four", "five", "six"], ["seven", "eight", "nine"], ["ten", "eleven", "twelve"], ["two", "four", "six"], ["five", "ten", "fifteen"], ["twelve", "thirteen", "fourteen"], ["seventeen", "eighteen", "nineteen"]].forEach(function (t) {
      addTxt("englisch", g, "Numbers 1–20", "Count on: " + t[0] + ", " + t[1] + ", …?", t[2], VOC.numbers.map(function (n) { return n[0]; }), "Zähle auf Englisch weiter.");
    });
  }
  var VERBS_E = [["play", "plays"], ["like", "likes"], ["go", "goes"], ["have", "has"], ["do", "does"], ["watch", "watches"], ["read", "reads"], ["eat", "eats"], ["drink", "drinks"], ["live", "lives"], ["work", "works"], ["swim", "swims"], ["run", "runs"], ["sing", "sings"], ["sleep", "sleeps"], ["wash", "washes"], ["study", "studies"], ["fly", "flies"], ["teach", "teaches"], ["come", "comes"]];
  var TIMES = ["three o'clock", "six o'clock", "nine o'clock", "twelve o'clock", "half past three", "half past seven", "quarter past four", "quarter past eight", "quarter to six", "quarter to eleven", "one o'clock", "half past two", "quarter past three", "half past six"];
  function englisch3() {
    var g = 3, S = "englisch";
    ["apples", "bananas", "pizza", "ice cream", "dogs", "cats", "football", "music", "books", "milk"].forEach(function (x) {
      addTxt(S, g, "I like / I don't like", "I ___ " + x + ". (mögen)", "like", ["like", "likes", "liking", "liked"], "Bei I, you, we, they heißt es „like“.");
      addTxt(S, g, "I like / I don't like", "She ___ " + x + ". (mögen)", "likes", ["likes", "like", "liking", "is like"], "Bei he, she, it kommt ein -s dazu: likes.");
    });
    [["a dog", "I"], ["a cat", "I"], ["a brother", "I"], ["a sister", "I"], ["a bike", "I"], ["a red bag", "I"], ["a dog", "He"], ["a cat", "She"], ["a brother", "He"], ["a bike", "She"], ["a new book", "He"], ["a pet", "She"]].forEach(function (x) {
      var third = x[1] === "He" || x[1] === "She";
      addTxt(S, g, "have got / has got", x[1] + " ___ got " + x[0] + ".", third ? "has" : "have", ["have", "has", "is", "are"], "I/you/we/they have got – he/she/it has got.");
    });
    [["a book on the table", "is"], ["two cats in the garden", "are"], ["a dog in the house", "is"], ["three apples on the table", "are"], ["a pencil in my bag", "is"], ["five birds in the tree", "are"], ["an elephant in the zoo", "is"], ["four chairs in the room", "are"]].forEach(function (x) {
      addTxt(S, g, "There is / There are", "There ___ " + x[0] + ".", x[1], ["is", "are", "am", "be"], "Einzahl: There is. Mehrzahl: There are.");
    });
    VERBS_E.forEach(function (v) {
      addTxt(S, g, "Simple present: he/she/it + s", "She ___ every day. (" + v[0] + ")", v[1], [v[1], v[0], "to " + v[0], "will " + v[0], "can " + v[0]], "Bei he, she, it bekommt das Verb im Simple Present ein -s.");
    });
    [["you like pizza", "Do", "Yes, I do."], ["you have a dog", "Do", "Yes, I do."], ["you play football", "Do", "Yes, I do."], ["she like cats", "Does", "Yes, she does."], ["he play tennis", "Does", "Yes, he does."], ["they live here", "Do", "Yes, they do."], ["you speak English", "Do", "Yes, I do."], ["it rain", "Does", "Yes, it does."]].forEach(function (x) {
      addTxt(S, g, "Questions: Do / Does", "___ " + x[0] + "? – " + x[2], x[1], ["Do", "Does", "Is", "Are"], "I/you/we/they → Do. He/she/it → Does.");
    });
    [["___ is your name? – My name is Tom.", "What"], ["___ are you? – I'm fine.", "How"], ["___ do you live? – In Munich.", "Where"], ["___ old are you? – I'm eight.", "How"], ["___ is your birthday? – In May.", "When"], ["___ is that? – It's my sister.", "Who"], ["___ colour is your bag? – Blue.", "What"], ["___ do you go to school? – By bus.", "How"]].forEach(function (x) {
      addTxt(S, g, "Wh- questions", x[0], x[1], ["What", "How", "Where", "When", "Who", "Why"], "What = was, How = wie, Where = wo, When = wann, Who = wer, Why = warum.");
    });
    [["The cat is ___ the box. (in)", "in"], ["The book is ___ the table. (auf)", "on"], ["The ball is ___ the chair. (unter)", "under"], ["The dog is ___ the door. (hinter)", "behind"], ["The cat is ___ the dog and the rabbit. (zwischen)", "between"], ["The school is ___ the park. (neben)", "next to"], ["The bird is ___ the tree. (in)", "in"], ["The shoes are ___ the bed. (unter)", "under"]].forEach(function (p) {
      addTxt(S, g, "Prepositions (Präpositionen)", p[0], p[1], ["in", "on", "under", "behind", "between", "next to", "in front of"], "Überlege, wo sich das Ding befindet.");
    });
    [["3:00", "three o'clock"], ["6:00", "six o'clock"], ["9:00", "nine o'clock"], ["12:00", "twelve o'clock"], ["3:30", "half past three"], ["7:30", "half past seven"], ["4:15", "quarter past four"], ["8:15", "quarter past eight"], ["5:45", "quarter to six"], ["10:45", "quarter to eleven"], ["1:00", "one o'clock"], ["2:30", "half past two"]].forEach(function (t) {
      addTxt(S, g, "Time (Uhrzeit)", "What time is it? " + t[0], t[1], TIMES, "o'clock = volle Stunde, half past = halb, quarter past = Viertel nach, quarter to = Viertel vor.");
    });
    [["cat", "cats"], ["dog", "dogs"], ["book", "books"], ["box", "boxes"], ["baby", "babies"], ["bus", "buses"], ["apple", "apples"], ["city", "cities"], ["pencil", "pencils"], ["watch", "watches"], ["child", "children"], ["man", "men"], ["woman", "women"], ["foot", "feet"], ["tooth", "teeth"], ["mouse", "mice"]].forEach(function (p) {
      addTxt(S, g, "Plural", "What is the plural of „" + p[0] + "“?", p[1], [p[1], p[0], p[0] + "s", p[0] + "es", p[0] + "ies", p[0] + "en"], "Meist hängt man -s an. Nach s, x, ch, sh kommt -es. Manche Mehrzahlformen sind unregelmäßig.");
    });
    [["Wie heißt „Haus“ auf Englisch?", "house", ["horse", "mouse", "home"]],
     ["Wie heißt „Schule“ auf Englisch?", "school", ["shop", "street", "shoe"]],
     ["Wie heißt „Freund“ auf Englisch?", "friend", ["family", "father", "Friday"]],
     ["Wie heißt „Lehrerin“ auf Englisch?", "teacher", ["doctor", "driver", "farmer"]],
     ["Wie heißt „Geburtstag“ auf Englisch?", "birthday", ["holiday", "Sunday", "breakfast"]],
     ["Wie heißt „Frühstück“ auf Englisch?", "breakfast", ["lunch", "dinner", "birthday"]],
     ["Wie heißt „Mittagessen“ auf Englisch?", "lunch", ["breakfast", "dinner", "snack"]],
     ["Wie heißt „Abendessen“ auf Englisch?", "dinner", ["lunch", "breakfast", "supper time"]],
     ["Was heißt „I like football.“ auf Deutsch?", "Ich mag Fußball.", ["Ich habe Fußball.", "Ich spiele nicht.", "Ich sehe Fußball."]],
     ["Was heißt „She likes cats.“ auf Deutsch?", "Sie mag Katzen.", ["Sie hat Katzen.", "Sie sieht Katzen.", "Sie ist eine Katze."]],
     ["Was heißt „I have got a dog.“ auf Deutsch?", "Ich habe einen Hund.", ["Ich mag einen Hund.", "Ich sehe einen Hund.", "Ich bin ein Hund."]],
     ["Was heißt „There is a book on the table.“ auf Deutsch?", "Es liegt ein Buch auf dem Tisch.", ["Es sind zwei Bücher.", "Das Buch ist unter dem Tisch.", "Ich lese ein Buch."]],
     ["Was heißt „There are two cats.“ auf Deutsch?", "Es gibt zwei Katzen.", ["Es gibt eine Katze.", "Es gibt drei Katzen.", "Die Katze schläft."]],
     ["Complete: He ___ football. (spielen)", "plays", ["play", "playing", "played"]],
     ["Complete: She ___ to school. (gehen)", "goes", ["go", "going", "gone"]],
     ["Complete: It ___ . (regnen)", "rains", ["rain", "raining", "rained"]],
     ["Complete: ___ you like apples?", "Do", ["Does", "Is", "Are"]],
     ["Complete: ___ she like music?", "Does", ["Do", "Is", "Are"]],
     ["Complete: Where ___ you live?", "do", ["does", "is", "are"]],
     ["Complete: What ___ he like?", "does", ["do", "is", "are"]],
     ["The ball is ___ the table. (unter)", "under", ["on", "in", "behind"]],
     ["The cat is ___ the box. (in)", "in", ["on", "under", "behind"]],
     ["What time is it? 7:00", "seven o'clock", ["half past seven", "quarter past seven", "seven thirty"]],
     ["What time is it? 2:30", "half past two", ["two o'clock", "quarter past two", "quarter to two"]]].forEach(function (x) {
      addTxt(S, g, "Grade 3 practice", x[0], x[1], x[2], "Lies die Frage genau und wähle die passende englische Form.");
    });

  }

  function englisch4() {
    var g = 4, S = "englisch";
    [["My home (Wohnen)", [["kitchen", "Küche"], ["bathroom", "Badezimmer"], ["bedroom", "Schlafzimmer"], ["living room", "Wohnzimmer"], ["garden", "Garten"], ["hall", "Flur"], ["cellar", "Keller"], ["garage", "Garage"]]],
     ["In town (Stadt)", [["supermarket", "Supermarkt"], ["hospital", "Krankenhaus"], ["library", "Bibliothek"], ["station", "Bahnhof"], ["cinema", "Kino"], ["park", "Park"], ["post office", "Post"], ["bakery", "Bäckerei"], ["swimming pool", "Schwimmbad"], ["town hall", "Rathaus"]]],
     ["Clothes (Kleidung)", [["shirt", "Hemd"], ["trousers", "Hose"], ["dress", "Kleid"], ["shoes", "Schuhe"], ["jacket", "Jacke"], ["hat", "Hut"], ["socks", "Socken"], ["skirt", "Rock"], ["jumper", "Pullover"], ["coat", "Mantel"]]],
     ["Hobbies", [["swimming", "Schwimmen"], ["reading", "Lesen"], ["dancing", "Tanzen"], ["riding a bike", "Radfahren"], ["playing football", "Fußball spielen"], ["singing", "Singen"], ["drawing", "Zeichnen"], ["cooking", "Kochen"]]],
     ["Directions (Wegbeschreibung)", [["left", "links"], ["right", "rechts"], ["straight on", "geradeaus"], ["turn left", "bieg links ab"], ["turn right", "bieg rechts ab"], ["opposite", "gegenüber"], ["next to", "neben"], ["between", "zwischen"]]]].forEach(function (c) {
      var en = c[1].map(function (x) { return x[0]; }), de = c[1].map(function (x) { return x[1]; });
      c[1].forEach(function (x) {
        addTxt(S, g, c[0], "Wie heißt „" + x[1] + "“ auf Englisch?", x[0], en, "Überlege, wie das Wort auf Englisch heißt.");
        addTxt(S, g, c[0], "Was heißt „" + x[0] + "“ auf Deutsch?", x[1], de, "Übersetze ins Deutsche.");
      });
    });
    VERBS_E.forEach(function (v) {
      addTxt(S, g, "Simple present: he/she/it + s", "My brother ___ every day. (" + v[0] + ")", v[1], [v[1], v[0], "to " + v[0], "will " + v[0], "can " + v[0]], "Bei he, she, it bekommt das Verb ein -s.");
      addTxt(S, g, "Simple present: he/she/it + s", "They ___ every day. (" + v[0] + ")", v[0], [v[0], v[1], "to " + v[0], "is " + v[0]], "Bei I, you, we, they bleibt das Verb in der Grundform.");
    });
    [["play", "played"], ["watch", "watched"], ["visit", "visited"], ["go", "went"], ["see", "saw"], ["eat", "ate"], ["have", "had"], ["come", "came"], ["make", "made"], ["take", "took"], ["buy", "bought"], ["drink", "drank"], ["swim", "swam"], ["write", "wrote"], ["read", "read"], ["run", "ran"], ["sing", "sang"], ["get", "got"], ["sleep", "slept"], ["find", "found"]].forEach(function (p) {
      addTxt(S, g, "Past tense (Vergangenheit)", "Yesterday I ___. (" + p[0] + ")", p[1], [p[1], p[0], p[0] + "s", "will " + p[0], "to " + p[0]], "Vergangenheit: regelmäßige Verben bekommen -ed, unregelmäßige muss man lernen.");
    });
    [["you like ice cream", "Do"], ["she like ice cream", "Does"], ["they live in London", "Do"], ["he play the guitar", "Does"], ["we go by bus", "Do"], ["it work", "Does"], ["you speak German", "Do"], ["your sister read books", "Does"], ["you want some tea", "Do"], ["he have a pet", "Does"]].forEach(function (x) {
      addTxt(S, g, "Questions: Do / Does", "___ " + x[0] + "?", x[1], ["Do", "Does", "Is", "Are"], "I/you/we/they → Do. He/she/it → Does.");
    });
    [["___ is the cinema? – Next to the bank.", "Where"], ["___ much is it? – Five pounds.", "How"], ["___ do you get up? – At seven o'clock.", "When"], ["___ is your favourite colour? – Green.", "What"], ["___ is your best friend? – Lucy.", "Who"], ["___ are you sad? – Because I lost my bag.", "Why"], ["___ do you go to school? – By bike.", "How"], ["___ old is your brother? – Ten.", "How"], ["___ is the party? – On Saturday.", "When"], ["___ do you live? – In London.", "Where"]].forEach(function (x) {
      addTxt(S, g, "Wh- questions", x[0], x[1], ["What", "How", "Where", "When", "Who", "Why"], "What = was, How = wie, Where = wo, When = wann, Who = wer, Why = warum.");
    });
    [["London is the capital of", "England"], ["Big Ben is in", "London"], ["The USA is short for the United States of", "America"], ["The flag of the USA has stars and", "stripes"], ["Halloween is on", "31 October"], ["Thanksgiving is a holiday in the", "USA"], ["The King lives in", "Buckingham Palace"], ["New York is a big city in the", "USA"], ["People in England speak", "English"], ["Fish and chips is a famous dish from", "England"]].forEach(function (x) {
      addTxt(S, g, "UK and USA (Landeskunde)", x[0] + " …?", x[1], ["England", "London", "America", "stripes", "31 October", "USA", "Buckingham Palace", "Germany", "French", "1 January"], "Denke an das, was du über England und die USA weißt.");
    });
    [["£5", "five pounds"], ["£1", "one pound"], ["$10", "ten dollars"], ["50p", "fifty pence"], ["€2", "two euros"], ["£20", "twenty pounds"]].forEach(function (m) {
      addTxt(S, g, "Shopping (Einkaufen)", "How do you say " + m[0] + " in English?", m[1], ["five pounds", "one pound", "ten dollars", "fifty pence", "two euros", "twenty pounds", "five dollars"], "£ = pounds, p = pence, $ = dollars.");
    });
    [["The dog is ___ the table. (unter)", "under"], ["The lamp is ___ the table. (auf)", "on"], ["The milk is ___ the fridge. (in)", "in"], ["The cinema is ___ the bank. (neben)", "next to"], ["The cat sits ___ the two boxes. (zwischen)", "between"], ["The car is ___ the house. (vor)", "in front of"], ["The garden is ___ the house. (hinter)", "behind"], ["The school is ___ the church. (gegenüber)", "opposite"]].forEach(function (p) {
      addTxt(S, g, "Prepositions (Präpositionen)", p[0], p[1], ["in", "on", "under", "behind", "between", "next to", "in front of", "opposite"], "Überlege, wo sich das Ding befindet.");
    });
    [["21", "twenty-one"], ["30", "thirty"], ["35", "thirty-five"], ["40", "forty"], ["50", "fifty"], ["60", "sixty"], ["70", "seventy"], ["80", "eighty"], ["90", "ninety"], ["100", "one hundred"], ["42", "forty-two"], ["66", "sixty-six"]].forEach(function (n) {
      addTxt(S, g, "Numbers up to 100", "How do you write " + n[0] + " in English?", n[1], ["twenty-one", "thirty", "thirty-five", "forty", "fifty", "fifty-five", "sixty", "seventy", "eighty", "ninety", "one hundred", "forty-two", "sixty-six", "thirteen"], "Zehner: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety.");
    });
  }

  /* ======================= HSU ======================= */
  var HSU = {
    1: [
      ["Wie viele Sinne hat der Mensch?", "5", ["3", "4", "6"], "Sinne", "Sehen, Hören, Riechen, Schmecken, Tasten."],
      ["Mit welchem Körperteil siehst du?", "Augen", ["Ohren", "Nase", "Zunge"], "Sinne", "Mit den Augen siehst du."],
      ["Mit welchem Körperteil hörst du?", "Ohren", ["Augen", "Nase", "Haut"], "Sinne", "Mit den Ohren hörst du."],
      ["Mit welchem Körperteil riechst du?", "Nase", ["Zunge", "Ohren", "Augen"], "Sinne", "Mit der Nase riechst du."],
      ["Mit welchem Körperteil schmeckst du?", "Zunge", ["Nase", "Ohren", "Finger"], "Sinne", "Mit der Zunge schmeckst du."],
      ["Womit tastest du?", "Haut (Hände)", ["Augen", "Ohren", "Nase"], "Sinne", "Mit der Haut, besonders mit den Händen, tastest du."],
      ["Welcher Sinn gehört zu den Augen?", "Sehen", ["Hören", "Riechen", "Schmecken"], "Sinne", "Mit den Augen siehst du."],
      ["Welcher Sinn gehört zu den Ohren?", "Hören", ["Sehen", "Riechen", "Tasten"], "Sinne", "Mit den Ohren hörst du."],
      ["Welcher Sinn gehört zur Nase?", "Riechen", ["Sehen", "Hören", "Schmecken"], "Sinne", "Mit der Nase riechst du."],
      ["Welcher Sinn gehört zur Zunge?", "Schmecken", ["Sehen", "Hören", "Riechen"], "Sinne", "Mit der Zunge schmeckst du."],
      ["Wie oft am Tag solltest du dir die Zähne putzen?", "zweimal", ["einmal in der Woche", "einmal im Monat", "nie"], "Zähne", "Morgens und abends Zähne putzen."],
      ["Womit putzt du deine Zähne?", "Zahnbürste und Zahnpasta", ["Kamm und Seife", "Handtuch", "Löffel"], "Zähne", "Zahnbürste und Zahnpasta gehören zum Zähneputzen."],
      ["Wer hilft dir, wenn du Zahnschmerzen hast?", "Zahnarzt", ["Bäcker", "Busfahrer", "Gärtner"], "Zähne", "Der Zahnarzt untersucht und behandelt die Zähne."],
      ["Was ist gesund für die Zähne?", "Obst und Gemüse", ["viele Bonbons", "viel Limonade", "viel Schokolade"], "Zähne", "Zucker schadet den Zähnen. Obst und Gemüse sind gesund."],
      ["Was schadet den Zähnen?", "viel Zucker", ["Wasser", "Käse", "Karotten"], "Zähne", "Zucker greift die Zähne an."],
      ["Wann wäschst du dir die Hände?", "vor dem Essen und nach der Toilette", ["nur am Sonntag", "nie", "nur im Winter"], "Hygiene", "Saubere Hände schützen vor Krankheiten."],
      ["Womit wäschst du dir die Hände?", "mit Wasser und Seife", ["mit Sand", "mit Öl", "mit Zucker"], "Hygiene", "Wasser und Seife machen die Hände sauber."],
      ["Welches Lebensmittel ist gesund?", "Apfel", ["Bonbon", "Chips", "Lutscher"], "Ernährung", "Obst und Gemüse sind gesund."],
      ["Was gehört zu einem gesunden Frühstück?", "Vollkornbrot und Obst", ["nur Gummibärchen", "nur Cola", "nur Schokolade"], "Ernährung", "Vollkornbrot, Obst und Milch sind ein gutes Frühstück."],
      ["Was solltest du jeden Tag genug trinken?", "Wasser", ["Limonade", "Cola", "Energydrink"], "Ernährung", "Wasser ist der beste Durstlöscher."],
      ["Welches Lebensmittel gehört zum Gemüse?", "Karotte", ["Apfel", "Brot", "Käse"], "Ernährung", "Karotten sind Gemüse."],
      ["Welches Lebensmittel gehört zum Obst?", "Birne", ["Kartoffel", "Gurke", "Nudeln"], "Ernährung", "Birnen sind Obst."],
      ["Wie viele Jahreszeiten gibt es?", "4", ["2", "3", "5"], "Jahreszeiten", "Frühling, Sommer, Herbst und Winter."],
      ["Welche Jahreszeit kommt nach dem Winter?", "Frühling", ["Sommer", "Herbst", "Winter"], "Jahreszeiten", "Winter → Frühling → Sommer → Herbst."],
      ["Welche Jahreszeit kommt nach dem Frühling?", "Sommer", ["Herbst", "Winter", "Frühling"], "Jahreszeiten", "Im Sommer ist es warm."],
      ["Welche Jahreszeit kommt nach dem Sommer?", "Herbst", ["Winter", "Frühling", "Sommer"], "Jahreszeiten", "Im Herbst fallen die Blätter."],
      ["Welche Jahreszeit kommt nach dem Herbst?", "Winter", ["Frühling", "Sommer", "Herbst"], "Jahreszeiten", "Im Winter schneit es oft."],
      ["In welcher Jahreszeit fallen die Blätter von den Bäumen?", "Herbst", ["Frühling", "Sommer", "Winter"], "Jahreszeiten", "Im Herbst werden die Blätter bunt und fallen ab."],
      ["In welcher Jahreszeit schneit es oft?", "Winter", ["Sommer", "Frühling", "Herbst"], "Jahreszeiten", "Im Winter ist es kalt."],
      ["In welcher Jahreszeit blühen viele Blumen und die Bäume bekommen neue Blätter?", "Frühling", ["Herbst", "Winter", "Sommer"], "Jahreszeiten", "Im Frühling erwacht die Natur."],
      ["In welcher Jahreszeit ist es meistens am wärmsten?", "Sommer", ["Winter", "Herbst", "Frühling"], "Jahreszeiten", "Im Sommer ist es warm und die Tage sind lang."],
      ["Welches Tier hält Winterschlaf?", "Igel", ["Reh", "Fuchs", "Eichhörnchen"], "Tiere", "Der Igel schläft im Winter."],
      ["Was sammelt das Eichhörnchen im Herbst?", "Nüsse", ["Steine", "Muscheln", "Sand"], "Tiere", "Das Eichhörnchen sammelt Nüsse als Vorrat."],
      ["Welcher Vogel bleibt im Winter bei uns?", "Amsel", ["Schwalbe", "Kuckuck", "Storch"], "Tiere", "Standvögel wie die Amsel bleiben im Winter hier. Zugvögel fliegen in den Süden."],
      ["Welcher Vogel fliegt im Winter in den Süden?", "Schwalbe", ["Amsel", "Meise", "Spatz"], "Tiere", "Die Schwalbe ist ein Zugvogel."],
      ["Was braucht eine Pflanze zum Wachsen?", "Wasser, Licht und Erde", ["nur Steine", "nur Dunkelheit", "nur Sand"], "Pflanzen", "Pflanzen brauchen Wasser, Licht und Nährstoffe aus der Erde."],
      ["Woraus wächst eine neue Pflanze?", "aus einem Samen", ["aus einem Stein", "aus Papier", "aus Glas"], "Pflanzen", "Aus Samen wachsen Pflanzen."],
      ["Wie heißt das Wetter, wenn Wasser vom Himmel fällt?", "Regen", ["Sonne", "Wind", "Nebel"], "Wetter", "Bei Regen fallen Wassertropfen vom Himmel."],
      ["Was siehst du manchmal am Himmel, wenn es regnet und die Sonne scheint?", "Regenbogen", ["Mond", "Sterne", "Wolkenkratzer"], "Wetter", "Ein Regenbogen hat viele Farben."],
      ["Was ziehst du an, wenn es regnet?", "Regenjacke", ["Badehose", "Sonnenbrille", "kurze Hose"], "Wetter", "Die Regenjacke hält dich trocken."],
      ["Was trägst du im Winter, damit dir nicht kalt ist?", "Mütze und Schal", ["Sonnenhut", "Badeanzug", "Sandalen"], "Wetter", "Mütze und Schal halten warm."],
      ["Wie viele Tage hat eine Woche?", "7", ["5", "6", "12"], "Zeit", "Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag."],
      ["Welcher Tag kommt nach dem Montag?", "Dienstag", ["Sonntag", "Mittwoch", "Freitag"], "Zeit", "Montag, Dienstag, Mittwoch …"],
      ["Welcher Tag kommt nach dem Freitag?", "Samstag", ["Donnerstag", "Sonntag", "Montag"], "Zeit", "Freitag, Samstag, Sonntag."],
      ["Welcher Tag kommt vor dem Montag?", "Sonntag", ["Dienstag", "Samstag", "Freitag"], "Zeit", "Sonntag ist der Tag vor Montag."],
      ["Wie viele Monate hat ein Jahr?", "12", ["7", "10", "24"], "Zeit", "Januar bis Dezember sind 12 Monate."],
      ["Welcher Monat ist der erste im Jahr?", "Januar", ["Dezember", "März", "Juni"], "Zeit", "Das Jahr beginnt mit dem Januar."],
      ["Welcher Monat ist der letzte im Jahr?", "Dezember", ["Januar", "November", "Juli"], "Zeit", "Das Jahr endet mit dem Dezember."],
      ["Welche Tageszeit kommt nach dem Morgen?", "Mittag", ["Nacht", "Abend", "Morgen"], "Zeit", "Morgen → Mittag → Nachmittag → Abend → Nacht."],
      ["Wann schlafen die meisten Kinder?", "in der Nacht", ["am Mittag", "am Vormittag", "am Nachmittag"], "Zeit", "In der Nacht ist es dunkel und Zeit zum Schlafen."],
      ["Welche Farbe hat die Ampel, bei der du stehen bleiben musst?", "Rot", ["Grün", "Blau", "Gelb"], "Schulweg", "Bei Rot bleibst du stehen."],
      ["Welche Farbe hat die Ampel, bei der du gehen darfst?", "Grün", ["Rot", "Gelb", "Schwarz"], "Schulweg", "Bei Grün darfst du gehen – aber schau trotzdem nach links und rechts."],
      ["Wo gehst du sicher über die Straße?", "am Zebrastreifen oder an der Ampel", ["zwischen parkenden Autos", "mitten in einer Kurve", "irgendwo, ohne zu schauen"], "Schulweg", "Am Zebrastreifen und an der Ampel bist du am sichersten."],
      ["Was machst du, bevor du über die Straße gehst?", "nach links und rechts schauen", ["die Augen schließen", "rennen", "auf das Handy schauen"], "Schulweg", "Erst schauen, dann gehen."],
      ["Welche Kleidung macht dich im Dunkeln besser sichtbar?", "helle Kleidung mit Reflektoren", ["schwarze Kleidung", "dunkle Kleidung", "graue Kleidung"], "Schulweg", "Helle Farben und Reflektoren leuchten im Licht der Autos."],
      ["Auf welcher Seite der Straße gehst du zu Fuß?", "auf dem Gehweg", ["auf der Fahrbahn", "auf den Gleisen", "in der Mitte der Straße"], "Schulweg", "Der Gehweg ist für Fußgänger."],
      ["Wie fühlst du dich, wenn du ein Geschenk bekommst?", "froh", ["traurig", "wütend", "ängstlich"], "Gefühle", "Geschenke machen die meisten Kinder froh."],
      ["Wie fühlst du dich, wenn dir jemand etwas wegnimmt?", "wütend oder traurig", ["froh", "stolz", "glücklich"], "Gefühle", "Gefühle darf man zeigen und darüber sprechen."],
      ["Was ist ein guter Freund?", "jemand, der mit dir spielt und dir hilft", ["jemand, der dich auslacht", "jemand, der dich schubst", "jemand, der dich ärgert"], "Freundschaft", "Freunde sind füreinander da."],
      ["Was machst du, wenn ein Kind traurig ist?", "trösten und fragen, was los ist", ["auslachen", "weglaufen", "ärgern"], "Freundschaft", "Trösten hilft."],
      ["Wer gehört zu deiner Familie?", "Eltern und Geschwister", ["nur der Busfahrer", "nur der Nachbarshund", "nur die Lehrerin"], "Familie", "Zur Familie gehören zum Beispiel Eltern, Geschwister, Großeltern."],
      ["Wie heißt die Mutter deiner Mutter?", "Oma", ["Tante", "Schwester", "Cousine"], "Familie", "Die Mutter der Mutter ist die Großmutter, die Oma."],
      ["Was ist eine Klassenregel?", "Wir hören einander zu.", ["Wir schreien alle durcheinander.", "Wir nehmen anderen Sachen weg.", "Wir rennen im Klassenzimmer."], "Schule", "Klassenregeln helfen, dass alle gut miteinander lernen können."],
      ["Was machst du, wenn du im Unterricht etwas sagen möchtest?", "Ich melde mich.", ["Ich schreie laut.", "Ich werfe etwas.", "Ich gehe hinaus."], "Schule", "Melden zeigt, dass du etwas sagen möchtest."],
      ["Wer unterrichtet dich in der Schule?", "die Lehrerin oder der Lehrer", ["der Bäcker", "der Pilot", "der Koch"], "Schule", "Lehrerinnen und Lehrer unterrichten die Kinder."],
      ["Was brauchst du zum Schreiben in der Schule?", "einen Stift", ["einen Löffel", "einen Ball", "eine Gabel"], "Schule", "Mit dem Stift schreibst du."],
      ["Wo bewahrst du deine Schulsachen auf?", "im Schulranzen", ["im Kühlschrank", "in der Badewanne", "im Backofen"], "Schule", "Der Schulranzen ist für Hefte, Bücher und Stifte."],
      ["Was gehört in die Biotonne?", "Obstschalen", ["Glasflaschen", "Plastik", "Papier"], "Umwelt", "Essensreste und Obstschalen kommen in die Biotonne."],
      ["Was machst du mit Müll auf dem Schulhof?", "in den Mülleimer werfen", ["liegen lassen", "verstecken", "in den Busch werfen"], "Umwelt", "Müll gehört in den Mülleimer."],
      ["Welches Tier legt Eier?", "Huhn", ["Kuh", "Hund", "Katze"], "Tiere", "Hühner legen Eier."],
      ["Welches Tier gibt uns Milch?", "Kuh", ["Huhn", "Fisch", "Biene"], "Tiere", "Kühe geben Milch."],
      ["Welches Tier gibt uns Honig?", "Biene", ["Kuh", "Hund", "Maus"], "Tiere", "Bienen machen Honig."],
      ["Wo lebt ein Fisch?", "im Wasser", ["in der Luft", "unter der Erde", "im Baum"], "Tiere", "Fische leben im Wasser."],
      ["Wo lebt ein Vogel meistens?", "in einem Nest", ["im Wasser", "in einer Höhle unter Wasser", "in einem Glas"], "Tiere", "Viele Vögel bauen Nester."],
      ["Welcher Körperteil hilft dir beim Laufen?", "Beine", ["Ohren", "Nase", "Haare"], "Körper", "Mit den Beinen läufst du."],
      ["Womit greifst du etwas?", "Hände", ["Füße", "Ohren", "Nase"], "Körper", "Mit den Händen greifst du."],
      ["Was solltest du tun, wenn du müde bist?", "schlafen und dich ausruhen", ["die ganze Nacht spielen", "nichts trinken", "sehr laut sein"], "Gesundheit", "Schlaf macht den Körper wieder fit."],
      ["Was hilft, wenn du dich verletzt hast?", "einem Erwachsenen Bescheid sagen", ["nichts sagen", "weglaufen", "weiter toben"], "Gesundheit", "Erwachsene können helfen und die Wunde versorgen."],
      ["Welche Nummer rufst du bei einem Notfall an?", "112", ["123", "999", "100"], "Sicherheit", "In Deutschland und Europa ist 112 die Notrufnummer."],
      ["Was machst du, wenn es brennt?", "einen Erwachsenen holen und hinausgehen", ["dich verstecken", "das Feuer anfassen", "weiterspielen"], "Sicherheit", "Bei Feuer: rausgehen und Hilfe holen."],
      ["Wer löscht Brände?", "die Feuerwehr", ["die Bäckerei", "die Post", "der Zoo"], "Sicherheit", "Die Feuerwehr löscht Brände und hilft bei Notfällen."],
      ["Wer hilft dir, wenn du dich auf der Straße verlaufen hast?", "die Polizei oder ein Geschäft", ["ein fremdes Auto, in das du einsteigst", "niemand", "ein fremder Hund"], "Sicherheit", "Polizei oder Menschen in einem Geschäft können helfen. Steig nie zu Fremden ins Auto."],
      ["Was ist ein Verkehrsschild für Fußgänger?", "ein Schild mit einem Zebrastreifen", ["ein Schild mit einer Pizza", "ein Schild mit einem Buch", "ein Schild mit einer Blume"], "Schulweg", "Verkehrszeichen zeigen, wo man sicher gehen darf."],
      ["Wann ist es draußen hell?", "am Tag", ["in der Nacht", "um Mitternacht", "nie"], "Zeit", "Am Tag scheint die Sonne."],
      ["Was siehst du nachts am Himmel?", "Mond und Sterne", ["nur die Sonne", "Regenbögen", "Wolkenkratzer"], "Zeit", "Nachts sieht man Mond und Sterne."],
      ["Welche Farbe haben die meisten Blätter im Sommer?", "grün", ["blau", "schwarz", "rosa"], "Pflanzen", "Blätter sind im Sommer meist grün."],
      ["Was wächst an einem Apfelbaum?", "Äpfel", ["Birnen", "Kirschen", "Nüsse"], "Pflanzen", "Am Apfelbaum wachsen Äpfel."],
      ["Welches Tier krabbelt und hat ein stacheliges Kleid?", "Igel", ["Hase", "Vogel", "Fisch"], "Tiere", "Der Igel hat Stacheln."],
      ["Was frisst ein Hase gern?", "Karotten und Gras", ["Fleisch", "Steine", "Papier"], "Tiere", "Hasen fressen Pflanzen."],
      ["Wo wohnt ein Vogel im Winter, wenn er ein Zugvogel ist?", "im warmen Süden", ["im Schnee", "im Kühlschrank", "unter dem Eis"], "Tiere", "Zugvögel fliegen im Winter in warme Länder."],
      ["Was ist ein Gefühl?", "Freude", ["Tisch", "Stein", "Heft"], "Gefühle", "Freude, Trauer, Wut und Angst sind Gefühle."],
      ["Was machst du, wenn du wütend bist?", "tief durchatmen und darüber sprechen", ["jemanden schlagen", "Sachen kaputt machen", "schreien und treten"], "Gefühle", "Über Gefühle sprechen hilft."],
      ["Wie begrüßt du jemanden am Morgen?", "Guten Morgen", ["Gute Nacht", "Auf Wiedersehen", "Tschüss"], "Miteinander", "Am Morgen sagt man Guten Morgen."],
      ["Was sagst du, wenn dir jemand hilft?", "Danke", ["Nein", "Geh weg", "Nichts"], "Miteinander", "Danke sagen zeigt, dass du dich freust."],
      ["Was sagst du, wenn du etwas haben möchtest?", "Bitte", ["Sofort!", "Gib her!", "Nichts"], "Miteinander", "Bitte ist höflich."],
      ["Welcher Tag ist ein Wochenende?", "Sonntag", ["Montag", "Dienstag", "Mittwoch"], "Zeit", "Samstag und Sonntag sind das Wochenende."],
      ["An welchem Tag gehst du normalerweise nicht zur Schule?", "Sonntag", ["Montag", "Mittwoch", "Freitag"], "Zeit", "Am Wochenende ist keine Schule."],
      ["Was ziehst du an, wenn die Sonne scheint und es heiß ist?", "leichte Kleidung und einen Sonnenhut", ["einen dicken Wintermantel", "Handschuhe", "eine Mütze aus Wolle"], "Wetter", "Bei Hitze trägt man leichte Kleidung."],
      ["Was brauchst du bei Schnee draußen?", "warme Jacke, Mütze und Handschuhe", ["Badehose", "Sandalen", "Sonnenbrille nur"], "Wetter", "Warme Kleidung schützt vor Kälte."],
      ["Welches Wetter macht Pfützen?", "Regen", ["Sonne", "Frost ohne Wasser", "Wind"], "Wetter", "Regen füllt Pfützen."],
      ["Was bewegt die Blätter an den Bäumen?", "der Wind", ["der Mond", "die Sterne", "der Schatten"], "Wetter", "Wind bewegt die Blätter."],
      ["Wo wächst Gemüse oft?", "im Garten oder auf dem Feld", ["im Meer", "in der Wüste aus Sand", "im Kühlschrank"], "Pflanzen", "Gemüse wächst im Garten oder auf dem Feld."],
      ["Was ist die Wurzel einer Pflanze?", "der Teil unter der Erde", ["die Blüte", "das Blatt", "die Frucht"], "Pflanzen", "Die Wurzel ist unter der Erde und nimmt Wasser auf."],
      ["Welcher Teil der Pflanze ist bunt und duftet oft?", "die Blüte", ["die Wurzel", "der Stängel", "die Erde"], "Pflanzen", "Blüten sind oft bunt."],
      ["Was machen Bienen an Blüten?", "Nektar sammeln", ["schlafen", "schwimmen", "lesen"], "Tiere", "Bienen sammeln Nektar und bestäuben Blüten."],
      ["Welches Tier hat Federn?", "Vogel", ["Hund", "Fisch", "Katze"], "Tiere", "Vögel haben Federn."],
      ["Welches Tier hat ein Fell?", "Hund", ["Fisch", "Frosch", "Schnecke"], "Tiere", "Hunde haben Fell."],
      ["Wie viele Beine hat ein Hund?", "4", ["2", "6", "8"], "Tiere", "Hunde haben vier Beine."],
      ["Wie viele Beine hat eine Spinne?", "8", ["4", "6", "2"], "Tiere", "Spinnen haben acht Beine."],
      ["Wie viele Beine hat ein Käfer?", "6", ["4", "8", "2"], "Tiere", "Käfer sind Insekten und haben sechs Beine."],
      ["Was ist gesund für deinen Körper?", "Bewegung und Spielen draußen", ["den ganzen Tag nur sitzen", "nur Süßigkeiten essen", "nie schlafen"], "Gesundheit", "Bewegung hält den Körper gesund."],
      ["Wann putzt du dir die Zähne?", "morgens und abends", ["nur zu Weihnachten", "nur im Urlaub", "nie"], "Zähne", "Zweimal am Tag Zähne putzen."],
      ["Was gehört nicht auf den Schulweg als Spiel?", "auf der Fahrbahn spielen", ["auf dem Gehweg gehen", "an der Ampel warten", "am Zebrastreifen schauen"], "Schulweg", "Auf der Fahrbahn spielen ist gefährlich."],
      ["Wer darf dich von der Schule abholen?", "deine Eltern oder eine Person, die deine Eltern kennen", ["jeder Fremde", "ein fremdes Auto", "niemand, du gehst mit jedem mit"], "Sicherheit", "Geh nur mit Menschen mit, die deine Eltern kennen."],
      ["Was machst du mit einer gefundenen Geldbörse?", "einem Erwachsenen oder der Polizei geben", ["behalten", "wegwerfen", "verstecken"], "Miteinander", "Gefundene Sachen gibt man ab."],
      ["Wie heißt der Raum, in dem du in der Schule lernst?", "Klassenzimmer", ["Küche", "Badezimmer", "Garage"], "Schule", "Im Klassenzimmer lernen die Kinder."],
      ["Was machst du in der Pause?", "spielen, essen und dich erholen", ["weiter still sitzen und eine Probe schreiben", "schlafen im Unterricht", "Hausaufgaben der anderen wegnehmen"], "Schule", "Die Pause ist zum Erholen da."],
      ["Welches Fest feiern viele Familien im Dezember?", "Weihnachten", ["Ostern", "Halloween im Sommer", "den ersten Schultag"], "Feste", "Weihnachten ist im Dezember."],
      ["Welches Fest ist im Frühling und hat Eier und Hasen?", "Ostern", ["Weihnachten", "Silvester", "Nikolaustag"], "Feste", "Zu Ostern gehören Ostereier."],
      ["Wer bringt am 6. Dezember oft kleine Geschenke?", "Nikolaus", ["Osterhase", "Weihnachtsmann im Juli", "der Schneemann im Sommer"], "Feste", "Der Nikolaustag ist am 6. Dezember."],
      ["Was ist ein Kalender?", "eine Übersicht über Tage und Monate", ["ein Spielzeugauto", "ein Teller", "ein Schuh"], "Zeit", "Im Kalender siehst du Tage, Wochen und Monate."],
      ["Wie viele Stunden ungefähr schläft ein Kind in der Nacht?", "etwa 10 Stunden", ["1 Stunde", "20 Minuten", "gar nicht"], "Gesundheit", "Kinder brauchen viel Schlaf."],
      ["Was trinkst du, wenn du Durst hast und es gesund sein soll?", "Wasser", ["Limonade", "Cola", "Eistee mit viel Zucker"], "Ernährung", "Wasser ist gesund."],
      ["Welches Obst ist gelb und krumm?", "Banane", ["Apfel", "Erdbeere", "Kirsche"], "Ernährung", "Bananen sind gelb und krumm."],
      ["Welches Gemüse ist orange und gut für die Augen?", "Karotte", ["Gurke", "Salat", "Kartoffel"], "Ernährung", "Karotten sind orange."],
      ["Wo kaufst du Lebensmittel?", "im Supermarkt oder auf dem Markt", ["in der Schule", "im Schwimmbad", "in der Bücherei"], "Ernährung", "Lebensmittel kauft man im Geschäft oder auf dem Markt."],
      ["Was machst du mit Papier, das du nicht mehr brauchst?", "in die Papiertonne werfen", ["in die Biotonne werfen", "auf die Straße werfen", "verbrennen"], "Umwelt", "Papier gehört in die Papiertonne."],
      ["Warum trennen wir Müll?", "damit man Dinge wiederverwenden kann", ["damit es mehr Müll gibt", "damit es schmutziger wird", "ohne Grund"], "Umwelt", "Mülltrennung hilft der Umwelt."],
      ["Welches Tier lebt auf dem Bauernhof und macht muh?", "Kuh", ["Hund", "Katze", "Huhn"], "Tiere", "Die Kuh macht muh."],
      ["Welches Tier macht miau?", "Katze", ["Hund", "Kuh", "Ente"], "Tiere", "Die Katze macht miau."],
      ["Welches Tier macht wau?", "Hund", ["Katze", "Kuh", "Schaf"], "Tiere", "Der Hund bellt wau."],
      ["Was ist ein Schulweg?", "der Weg von zu Hause zur Schule", ["der Weg zum Schwimmbad im Urlaub", "der Weg zum Mond", "der Weg in den Zoo"], "Schulweg", "Der Schulweg führt von zu Hause zur Schule."],
      ["Was trägst du auf dem Schulweg, damit man dich sieht?", "helle Kleidung", ["nur schwarze Kleidung", "eine Decke über dem Kopf", "nichts Sichtbares"], "Schulweg", "Helle Kleidung macht dich sichtbar."],
      ["Wann darfst du über die Straße gehen, wenn eine Ampel da ist?", "wenn die Ampel grün ist", ["wenn die Ampel rot ist", "immer sofort", "wenn Autos schnell fahren"], "Schulweg", "Bei Grün gehen, aber trotzdem schauen."],
      ["Was ist links von dir, wenn du nach vorne schaust?", "die linke Seite", ["die rechte Seite", "oben", "hinten"], "Orientierung", "Links und rechts sind Seiten."],
      ["Wo ist der Himmel?", "oben", ["unten", "unter der Erde", "im Keller"], "Orientierung", "Der Himmel ist oben."],
      ["Wo ist der Boden?", "unten", ["oben", "am Himmel", "in den Wolken"], "Orientierung", "Der Boden ist unten."],
      ["Was machst du, wenn ein Kind neu in die Klasse kommt?", "freundlich sein und es einladen mitzuspielen", ["es auslachen", "es ignorieren", "ihm Sachen wegnehmen"], "Miteinander", "Neue Kinder freuen sich über Freundlichkeit."],
      ["Was ist eine Regel in der Klasse?", "Wir sind leise, wenn jemand spricht.", ["Wir schreien immer.", "Wir laufen auf den Tischen.", "Wir werfen Stifte."], "Schule", "Regeln helfen allen."],
      ["Wer arbeitet in der Schule und passt auf das Gebäude auf?", "der Hausmeister", ["der Pilot", "der Kapitän", "der Astronaut"], "Schule", "Der Hausmeister kümmert sich um das Schulhaus."],
      ["Was brauchst du zum Malen?", "Stifte oder Farben", ["einen Hammer", "eine Säge", "einen Löffel"], "Schule", "Mit Stiften und Farben malst du."],
      ["Welches Körperteil brauchst du zum Atmen?", "Lunge", ["Haare", "Nägel", "Augenbrauen"], "Körper", "Mit der Lunge atmest du."],
      ["Was atmest du ein?", "Luft", ["Wasser", "Sand", "Milch"], "Körper", "Wir atmen Luft."],
      ["Was passiert mit Wasser, wenn es sehr kalt wird?", "Es wird zu Eis.", ["Es wird zu Stein.", "Es wird zu Holz.", "Es verschwindet für immer."], "Wetter", "Bei Kälte gefriert Wasser zu Eis."],
      ["Was passiert mit Schnee, wenn es warm wird?", "Er schmilzt.", ["Er wird härter.", "Er wird zu Sand.", "Er wird blau."], "Wetter", "Schnee schmilzt, wenn es warm wird."],
      ["Welche Jahreszeit hat oft Schnee?", "Winter", ["Sommer", "Frühling", "Herbst"], "Jahreszeiten", "Im Winter kann es schneien."],
      ["In welcher Jahreszeit baden viele Kinder draußen im See?", "Sommer", ["Winter", "Herbst", "tiefer Winter"], "Jahreszeiten", "Im Sommer ist es warm genug zum Baden."],
      ["Was sammelst du im Herbst oft?", "bunte Blätter und Kastanien", ["Schneebälle", "Ostereier", "Sandburgen"], "Jahreszeiten", "Im Herbst gibt es bunte Blätter und Kastanien."],
      ["Welches Tier wacht im Frühling aus dem Winterschlaf auf?", "Igel", ["Fisch", "Vogel im Nest", "Regenwurm"], "Tiere", "Der Igel hält Winterschlaf und wacht im Frühling auf."],
      ["Was frisst der Igel gern?", "Insekten und Würmer", ["Brot mit Marmelade", "Schokolade", "Pizza"], "Tiere", "Igel fressen Insekten, Würmer und Schnecken. Gib ihnen keine Milch."],
      ["Warum füttern Menschen Vögel im Winter?", "weil sie schwer Futter finden", ["weil Vögel Schokolade brauchen", "weil Vögel spielen wollen", "ohne Grund"], "Tiere", "Im Winter finden Vögel weniger Futter."],
      ["Was gehört in ein Vogelhäuschen im Winter?", "Körner", ["Schokolade", "Salz", "Brot mit Butter"], "Tiere", "Körner sind gutes Vogelfutter."],
      ["Wie heißt ein junger Hund?", "Welpe", ["Kalb", "Fohlen", "Küken"], "Tiere", "Ein junger Hund heißt Welpe."],
      ["Wie heißt ein junges Pferd?", "Fohlen", ["Welpe", "Kalb", "Küken"], "Tiere", "Ein junges Pferd heißt Fohlen."],
      ["Wie heißt ein junges Huhn?", "Küken", ["Welpe", "Fohlen", "Kalb"], "Tiere", "Ein junges Huhn heißt Küken."],
      ["Wie heißt ein junges Rind?", "Kalb", ["Welpe", "Fohlen", "Küken"], "Tiere", "Ein junges Rind heißt Kalb."],
      ["Was ist Familie?", "Menschen, die zusammengehören und füreinander sorgen", ["nur Spielzeug", "nur Möbel", "nur Autos"], "Familie", "Familien sorgen füreinander."],
      ["Wie heißt der Bruder deiner Mutter?", "Onkel", ["Tante", "Opa", "Cousin"], "Familie", "Der Bruder der Mutter ist der Onkel."],
      ["Wie heißt die Schwester deines Vaters?", "Tante", ["Onkel", "Oma", "Cousine"], "Familie", "Die Schwester des Vaters ist die Tante."],
      ["Was machst du, bevor du ins Bett gehst?", "Zähne putzen", ["Schuhe anziehen für den Sport", "den Schulranzen packen für den Ausflug", "draußen Fußball spielen"], "Hygiene", "Abends Zähne putzen."],
      ["Womit kämmst du deine Haare?", "mit einem Kamm oder einer Bürste", ["mit einer Gabel", "mit einem Löffel", "mit einem Stift"], "Hygiene", "Kamm oder Bürste sind für die Haare."],
      ["Was ziehst du an, bevor du nach draußen gehst?", "Kleidung und Schuhe", ["nur einen Schlafanzug im Schnee", "nichts", "nur Socken"], "Alltag", "Draußen trägst du passende Kleidung."],
      ["Welcher Beruf hilft kranken Menschen?", "Ärztin oder Arzt", ["Bäcker", "Maler", "Busfahrer"], "Berufe", "Ärztinnen und Ärzte helfen kranken Menschen."],
      ["Welcher Beruf backt Brot?", "Bäckerin oder Bäcker", ["Ärztin", "Polizist", "Lehrer"], "Berufe", "Bäcker backen Brot."],
      ["Welcher Beruf fährt den Bus?", "Busfahrerin oder Busfahrer", ["Bäcker", "Zahnarzt", "Gärtner"], "Berufe", "Busfahrer fahren den Bus."],
      ["Was ist ein Spielplatz?", "ein Ort, an dem Kinder spielen können", ["ein Ort für Autos", "ein Büro", "ein Bahnhof"], "Schule", "Auf dem Spielplatz spielen Kinder."],
      ["Was machst du, wenn du etwas nicht verstehst?", "fragen", ["einfach raten und nichts sagen", "weinen und weglaufen", "das Heft wegwerfen"], "Schule", "Fragen hilft beim Lernen."],
      ["Wie viele Finger hast du an einer Hand?", "5", ["4", "6", "10"], "Körper", "An einer Hand sind 5 Finger."],
      ["Wie viele Finger hast du an beiden Händen zusammen?", "10", ["5", "8", "12"], "Körper", "5 + 5 = 10 Finger."],
      ["Was schützt deinen Kopf beim Fahrradfahren?", "ein Helm", ["eine Mütze aus Papier", "eine Sonnenbrille", "ein Schal"], "Sicherheit", "Der Helm schützt den Kopf."],
      ["Darfst du allein über eine rote Ampel gehen?", "Nein", ["Ja", "Nur wenn es regnet", "Nur am Sonntag"], "Schulweg", "Bei Rot bleibst du stehen."],
      ["Was ist ein Zebrastreifen?", "weiße Streifen auf der Straße zum Überqueren", ["ein Tier im Zoo", "ein Muster auf dem Heft", "ein Spiel"], "Schulweg", "Am Zebrastreifen überquerst du die Straße. Autos sollen dort halten."],
      ["Welche Farbe hat ein Stoppschild meistens?", "Rot", ["Grün", "Blau", "Gelb"], "Schulweg", "Stoppschilder sind rot."],
      ["Was bedeutet ein lautes Hupen?", "Achtung, Gefahr", ["alles ist gut", "Zeit zum Schlafen", "es regnet"], "Sicherheit", "Hupen warnt."],
      ["Wo ist dein Platz im Auto?", "angeschnallt auf dem Kindersitz oder Rücksitz", ["auf dem Schoß ohne Gurt", "stehend", "im Kofferraum"], "Sicherheit", "Kinder sitzen angeschnallt und gesichert."],
      ["Was machst du mit einer Schere?", "vorsichtig schneiden", ["damit herumrennen", "damit auf andere zeigen", "damit werfen"], "Sicherheit", "Scheren sind spitz. Sei vorsichtig."],
      ["Darfst du mit Streichhölzern spielen?", "Nein", ["Ja", "Nur allein", "Nur im Bett"], "Sicherheit", "Feuer ist gefährlich."],
      ["Was ist Wasser für den Menschen?", "lebenswichtig", ["unnötig", "gefährlich zum Trinken", "nur zum Spielen"], "Gesundheit", "Ohne Wasser kann der Mensch nicht leben."],
      ["Welches Getränk ist am besten gegen Durst?", "Wasser", ["Cola", "Limonade", "Kakao mit viel Zucker"], "Ernährung", "Wasser löscht Durst am besten."],
      ["Was isst du, wenn du Hunger hast und es gesund sein soll?", "Obst, Gemüse oder Brot", ["nur Bonbons", "nur Chips", "nur Schokolade"], "Ernährung", "Gesunde Lebensmittel geben Kraft."],
      ["Welche Mahlzeit isst du am Morgen?", "Frühstück", ["Mittagessen", "Abendessen", "Nachtisch um Mitternacht"], "Ernährung", "Am Morgen frühstückt man."],
      ["Welche Mahlzeit isst du am Mittag?", "Mittagessen", ["Frühstück", "Abendessen", "Frühstück um Mitternacht"], "Ernährung", "Am Mittag isst man Mittagessen."],
      ["Welche Mahlzeit isst du am Abend?", "Abendessen", ["Frühstück", "Mittagessen", "Pausenbrot am Morgen"], "Ernährung", "Am Abend isst man Abendessen."],
      ["Was ist ein Pausenbrot?", "etwas zu essen für die Pause", ["ein Spielzeug", "ein Stift", "ein Schuh"], "Schule", "Das Pausenbrot isst man in der Pause."],
      ["Wo lernst du lesen und schreiben?", "in der Schule", ["im Schwimmbad", "im Kino", "im Zoo"], "Schule", "In der Schule lernst du lesen und schreiben."],
      ["Was ist ein Heft?", "ein Buch mit leeren Seiten zum Schreiben", ["ein Ball", "ein Teller", "ein Schuh"], "Schule", "Ins Heft schreibst du."],
      ["Womit radierst du etwas Geschriebenes weg?", "mit einem Radiergummi", ["mit einem Lineal", "mit einem Spitzer", "mit einer Schere"], "Schule", "Der Radiergummi radiert."],
      ["Womit spitzt du einen Bleistift?", "mit einem Spitzer", ["mit einem Radiergummi", "mit einem Lineal", "mit einer Schere"], "Schule", "Der Spitzer spitzt den Stift."],
      ["Womit ziehst du eine gerade Linie?", "mit einem Lineal", ["mit einem Radiergummi", "mit einem Spitzer", "mit einem Schwamm"], "Schule", "Das Lineal hilft, gerade Linien zu ziehen."],
      ["Was ist ein Freund?", "jemand, mit dem du gern zusammen bist", ["jemand, der dich ärgert", "jemand, der dich schlägt", "jemand, der dich auslacht"], "Freundschaft", "Freunde sind nett zueinander."],
      ["Was machst du, wenn du jemandem wehgetan hast?", "Entschuldigung sagen", ["weglaufen und lachen", "noch einmal wehtun", "nichts sagen"], "Miteinander", "Entschuldigung sagen ist fair."],
      ["Wie fühlst du dich, wenn du etwas gut geschafft hast?", "stolz", ["traurig", "ängstlich", "wütend"], "Gefühle", "Wenn etwas gelingt, ist man oft stolz."],
      ["Wie fühlst du dich, wenn es dunkel ist und du Angst hast?", "ängstlich", ["stolz", "froh", "glücklich"], "Gefühle", "Angst ist ein Gefühl. Man darf darüber sprechen."],
      ["Was hilft gegen Angst?", "mit einem Erwachsenen sprechen", ["allein bleiben und nichts sagen", "sich verstecken", "niemandem vertrauen"], "Gefühle", "Sprechen hilft."],
      ["Welcher Monat kommt nach dem Januar?", "Februar", ["März", "Dezember", "Juni"], "Zeit", "Januar, Februar, März."],
      ["Welcher Monat kommt vor dem März?", "Februar", ["April", "Januar", "Mai"], "Zeit", "Februar kommt vor März."],
      ["In welchem Monat ist oft Weihnachten?", "Dezember", ["Juli", "März", "September"], "Zeit", "Weihnachten ist im Dezember."],
      ["In welchem Monat beginnt oft der Sommer?", "Juni", ["Dezember", "Januar", "November"], "Zeit", "Der Sommer beginnt im Juni."],
      ["Was zeigt eine Uhr?", "die Uhrzeit", ["das Wetter von morgen", "die Hausnummer", "den Preis"], "Zeit", "Die Uhr zeigt die Uhrzeit."],
      ["Wann geht die Sonne auf?", "am Morgen", ["am Abend", "in der Nacht", "um Mitternacht"], "Zeit", "Am Morgen geht die Sonne auf."],
      ["Wann geht die Sonne unter?", "am Abend", ["am Morgen", "am Mittag", "beim Frühstück"], "Zeit", "Am Abend geht die Sonne unter."],
      ["Was ist ein Schulranzen?", "eine Tasche für die Schule", ["ein Hut", "ein Schuh", "ein Teller"], "Schule", "Im Schulranzen sind die Schulsachen."],
      ["Was machst du mit deinen Spielsachen nach dem Spielen?", "aufräumen", ["liegen lassen", "kaputt machen", "verstecken unter dem Teppich für immer"], "Alltag", "Aufräumen hält Ordnung."],
      ["Warum waschen wir Obst vor dem Essen?", "damit es sauber ist", ["damit es süßer wird", "damit es größer wird", "damit es blau wird"], "Hygiene", "Gewaschenes Obst ist sauberer."],
      ["Was ist Müll?", "Dinge, die wir nicht mehr brauchen", ["frisches Obst", "neue Bücher", "sauberes Wasser"], "Umwelt", "Müll sind Abfälle."],
      ["Wohin gehört Müll?", "in den Mülleimer", ["auf den Boden", "in den Bach", "in den Wald"], "Umwelt", "Müll gehört in den Mülleimer."],
      ["Was ist ein Baum?", "eine große Pflanze mit Stamm, Ästen und Blättern", ["ein Tier", "ein Stein", "ein Auto"], "Pflanzen", "Bäume sind Pflanzen."],
      ["Was ist eine Blume?", "eine Pflanze, die oft blüht", ["ein Tier", "ein Stein", "ein Auto"], "Pflanzen", "Blumen sind Pflanzen."],
      ["Was brauchen Tiere zum Leben?", "Futter und Wasser", ["nur Spielzeug", "nur Steine", "nur Papier"], "Tiere", "Tiere brauchen Futter und Wasser."],
      ["Darfst du wilde Tiere im Wald einfach anfassen?", "Nein, lieber beobachten", ["Ja, immer", "Ja, wenn sie schlafen", "Ja, wenn sie klein sind"], "Tiere", "Wilde Tiere lässt man in Ruhe."],
      ["Was machst du im Wald?", "leise sein und die Natur beobachten", ["Müll liegen lassen", "Pflanzen ausreißen", "Tiere jagen"], "Umwelt", "Im Wald sind wir Gäste."],
      ["Welche Farbe hat die Sonne am Himmel oft?", "gelb", ["blau", "grün", "schwarz"], "Wetter", "Die Sonne sieht gelb aus."],
      ["Welche Farbe hat der Himmel bei schönem Wetter oft?", "blau", ["grün", "schwarz", "braun"], "Wetter", "Bei schönem Wetter ist der Himmel blau."],
      ["Was sind Wolken?", "viele kleine Wassertröpfchen am Himmel", ["Steine", "Vögel", "Rauch aus dem Schornstein immer"], "Wetter", "Wolken bestehen aus Wassertröpfchen."],
      ["Was fällt im Winter manchmal vom Himmel?", "Schnee", ["Blätter im Sommer", "Sand", "Blumen"], "Wetter", "Im Winter kann Schnee fallen."],
      ["Was ist ein Regenschirm?", "ein Schutz gegen Regen", ["ein Hut gegen Sonne nur", "ein Schuh", "ein Teller"], "Wetter", "Der Regenschirm hält trocken."],
      ["Wer hilft Kindern, den Schulweg zu üben?", "Eltern und die Schule", ["niemand", "nur fremde Autos", "nur der Fernseher"], "Schulweg", "Den Schulweg übt man gemeinsam."],
      ["Was machst du an einer Straße ohne Ampel?", "stehen bleiben, schauen, dann gehen", ["einfach rennen", "die Augen zumachen", "rückwärts gehen"], "Schulweg", "Erst schauen, dann gehen."],
      ["Welche Seite ist die rechte Seite?", "die Seite, die nicht links ist", ["die linke Seite", "oben", "unten"], "Orientierung", "Rechts ist die andere Seite von links."],
      ["Was ist vor dir?", "das, was du vorne siehst", ["das, was hinter dir ist", "das, was unter dir ist", "das, was oben ist"], "Orientierung", "Vorne ist vor dir."],
      ["Was ist hinter dir?", "das, was du im Rücken hast", ["das, was vor dir ist", "das, was oben ist", "das, was links ist"], "Orientierung", "Hinten ist hinter dir."],
      ["Wie heißt das Gebäude, in dem Kinder lernen?", "Schule", ["Bahnhof", "Krankenhaus", "Supermarkt"], "Schule", "In der Schule lernen Kinder."],
      ["Was ist eine Pause?", "eine Zeit zum Ausruhen zwischen dem Unterricht", ["eine Prüfung", "eine Hausaufgabe", "ein Schultag ohne Ende"], "Schule", "In der Pause erholst du dich."],
      ["Was packst du am Abend für den nächsten Schultag?", "den Schulranzen", ["den Koffer für den Urlaub", "die Badehose für den Winter", "den Schlitten für den Sommer"], "Schule", "Am Abend packst du den Schulranzen."],
      ["Was ist wichtig, bevor du zur Schule gehst?", "frühstücken", ["nichts essen", "nur Süßigkeiten", "nur fernsehen"], "Gesundheit", "Das Frühstück gibt Kraft für den Tag."],
      ["Warum ist Schlaf wichtig?", "damit der Körper sich erholt", ["damit man nichts lernt", "damit man krank wird", "ohne Grund"], "Gesundheit", "Im Schlaf erholt sich der Körper."],
      ["Was machst du, wenn du krank bist?", "zu Hause bleiben und dich ausruhen", ["trotzdem in die Schule gehen und andere anstecken", "draußen im Regen spielen", "nichts trinken"], "Gesundheit", "Kranke Kinder ruhen sich zu Hause aus."],
      ["Wer hilft, wenn du krank bist?", "Ärztin oder Arzt und deine Eltern", ["nur der Busfahrer", "nur der Bäcker", "niemand"], "Gesundheit", "Eltern und Ärzte helfen."],
      ["Was ist ein Pflaster?", "etwas, das eine kleine Wunde schützt", ["ein Spielzeug", "ein Stift", "ein Schuh"], "Gesundheit", "Ein Pflaster schützt kleine Wunden."],
      ["Was machst du mit einer kleinen Wunde?", "sauber machen und ein Pflaster drauf", ["schmutzig lassen", "Sand drauf", "nichts"], "Gesundheit", "Wunden werden sauber gemacht."],
      ["Welche Nummer ist der Notruf der Feuerwehr und des Rettungsdienstes?", "112", ["110 nur für die Bäckerei", "115", "118"], "Sicherheit", "112 ist der Notruf."],
      ["Welche Nummer ist der Notruf der Polizei?", "110", ["112 für die Polizei", "115", "118"], "Sicherheit", "110 ist der Polizei-Notruf."],
      ["Was sagst du am Telefon beim Notruf?", "was passiert ist und wo du bist", ["nur deinen Lieblingsfilm", "nichts", "einen Witz"], "Sicherheit", "Beim Notruf sagst du, was passiert ist und wo."],
      ["Darfst du mit dem Notruf spielen?", "Nein", ["Ja", "Nur nachts", "Nur am Wochenende"], "Sicherheit", "Der Notruf ist nur für echte Notfälle."],
      ["Was ist ein Gefühl von Freude?", "wenn du dich freust", ["wenn du traurig bist", "wenn du wütend bist", "wenn du Angst hast"], "Gefühle", "Freude heißt, sich freuen."],
      ["Was ist Trauer?", "wenn du traurig bist", ["wenn du dich freust", "wenn du lachst", "wenn du stolz bist"], "Gefühle", "Trauer ist ein Gefühl."],
      ["Was teilen Freunde oft?", "Spielsachen und Zeit miteinander", ["Streit", "Ärger", "Schläge"], "Freundschaft", "Freunde teilen gern."],
      ["Was ist fair?", "wenn alle drankommen", ["wenn nur einer alles bekommt", "wenn einer ausgeschlossen wird", "wenn einer schummelt"], "Miteinander", "Fair heißt gerecht."],
      ["Was machst du, wenn zwei Kinder streiten?", "helfen, eine Lösung zu finden, oder einen Erwachsenen holen", ["mitstreiten", "auslachen", "wegschauen und anfeuern"], "Miteinander", "Streit kann man lösen."],
      ["Wie heißt der erste Schultag oft?", "Einschulung", ["Abschluss", "Ferienbeginn", "Zeugnisausgabe"], "Schule", "Am ersten Schultag ist die Einschulung."],
      ["Was bekommen viele Kinder zur Einschulung?", "eine Schultüte", ["einen Führerschein", "einen Reisepass", "ein Auto"], "Schule", "Zur Einschulung gibt es oft eine Schultüte."],
      ["Was lernst du in der ersten Klasse?", "lesen, schreiben und rechnen", ["Auto fahren", "kochen im Restaurant", "fliegen"], "Schule", "In der ersten Klasse lernst du lesen, schreiben und rechnen."],
      ["Was ist ein Buchstabe?", "ein Zeichen zum Schreiben", ["eine Zahl", "ein Tier", "ein Ton ohne Zeichen"], "Schule", "Mit Buchstaben schreibt man Wörter."],
      ["Was ist eine Zahl?", "ein Zeichen zum Zählen und Rechnen", ["ein Buchstabe", "ein Bild", "ein Ton"], "Schule", "Zahlen braucht man zum Rechnen."],
      ["Wo bewahrst du Bücher in der Schule auf?", "im Regal oder im Schulranzen", ["im Kühlschrank", "in der Badewanne", "im Backofen"], "Schule", "Bücher gehören an einen trockenen Platz."],
      ["Was machst du mit einem Buch?", "vorsichtig umblättern", ["Seiten herausreißen", "darauf malen, wenn es der Bücherei gehört", "es nass machen"], "Schule", "Mit Büchern geht man sorgsam um."],
      ["Was ist die Bücherei?", "ein Ort, an dem man Bücher ausleihen kann", ["ein Ort für Autos", "ein Schwimmbad", "ein Bahnhof"], "Schule", "In der Bücherei leiht man Bücher aus."],
      ["Was machst du, wenn du ein Buch ausgeliehen hast?", "rechtzeitig zurückbringen", ["behalten", "verlieren", "wegwerfen"], "Schule", "Ausgeliehene Bücher bringt man zurück."],
      ["Welches Tier baut einen Damm im Wasser?", "Biber", ["Hase", "Igel", "Vogel"], "Tiere", "Der Biber baut Dämme."],
      ["Welches Tier trägt sein Haus auf dem Rücken?", "Schnecke", ["Hund", "Katze", "Pferd"], "Tiere", "Die Schnecke trägt ihr Haus."],
      ["Welches Tier kann fliegen?", "Vogel", ["Fisch", "Hund", "Schnecke"], "Tiere", "Vögel können fliegen."],
      ["Welches Tier kann schwimmen und lebt im Wasser?", "Fisch", ["Huhn", "Katze", "Igel"], "Tiere", "Fische schwimmen im Wasser."],
      ["Was ist ein Nest?", "ein Zuhause für Vögel", ["ein Zuhause für Fische", "ein Auto", "ein Schuh"], "Tiere", "Vögel bauen Nester."],
      ["Was ist eine Höhle für manche Tiere?", "ein geschützter Platz", ["ein Spielplatz", "ein Klassenzimmer", "ein Supermarkt"], "Tiere", "Manche Tiere leben in Höhlen."],
      ["Was frisst eine Kuh?", "Gras", ["Fleisch", "Fisch", "Brot mit Wurst"], "Tiere", "Kühe fressen Gras."],
      ["Was frisst eine Katze gern?", "Fleisch und Katzenfutter", ["nur Gras", "nur Blätter", "nur Heu"], "Tiere", "Katzen fressen Fleisch."],
      ["Was ist ein Haustier?", "ein Tier, das bei Menschen lebt", ["ein wildes Tier im Wald", "ein Stein", "eine Pflanze"], "Tiere", "Hund und Katze sind oft Haustiere."],
      ["Was braucht ein Haustier?", "Futter, Wasser und Pflege", ["nur Spielzeug", "nichts", "nur Fernsehen"], "Tiere", "Haustiere brauchen Pflege."],
      ["Darfst du ein Tier quälen?", "Nein", ["Ja", "Nur kleine Tiere", "Nur wenn niemand schaut"], "Tiere", "Tiere muss man gut behandeln."],
      ["Was ist Natur?", "Pflanzen, Tiere, Wasser, Luft und Erde", ["nur Häuser", "nur Autos", "nur Handys"], "Umwelt", "Zur Natur gehören Pflanzen, Tiere, Wasser und Luft."],
      ["Warum schützen wir die Natur?", "damit Pflanzen und Tiere leben können", ["damit alles kaputt geht", "damit es mehr Müll gibt", "ohne Grund"], "Umwelt", "Natur schützen heißt Leben schützen."],
      ["Was machst du mit einer leeren Plastikflasche?", "in die richtige Tonne werfen", ["in den Wald werfen", "in den Bach werfen", "liegen lassen"], "Umwelt", "Plastik gehört in die richtige Tonne."],
      ["Was ist Recycling?", "aus alten Dingen neue machen", ["Müll in den Wald werfen", "alles wegwerfen", "nichts wiederverwenden"], "Umwelt", "Recycling heißt wiederverwerten."],
      ["Welche Farbe hat oft die Biotonne?", "braun oder grün", ["nur blau", "nur gelb", "nur rot"], "Umwelt", "Die Biotonne ist oft braun oder grün."],
      ["Was gehört in den Glascontainer?", "leere Glasflaschen", ["Papier", "Obstschalen", "Plastik"], "Umwelt", "Glas kommt in den Glascontainer."],
      ["Was gehört zum Altpapier?", "Zeitungen und Kartons", ["Glas", "Essensreste", "Batterien"], "Umwelt", "Papier und Karton kommen zum Altpapier."],
      ["Warum soll man kein Papier verschwenden?", "weil Papier aus Holz gemacht wird", ["weil Papier aus Glas ist", "weil Papier aus Metall ist", "ohne Grund"], "Umwelt", "Papier wird aus Holz gemacht. Bäume sind wichtig."],
      ["Was ist ein Wald?", "viele Bäume zusammen", ["viele Autos", "viele Häuser", "viele Straßen"], "Pflanzen", "Ein Wald besteht aus vielen Bäumen."],
      ["Was ist eine Wiese?", "eine Fläche mit Gras und Blumen", ["eine Straße", "ein Haus", "ein See"], "Pflanzen", "Auf der Wiese wachsen Gras und Blumen."],
      ["Was ist ein See?", "eine große Wasserfläche", ["ein Berg", "ein Wald", "eine Straße"], "Umwelt", "Ein See ist voller Wasser."],
      ["Was ist ein Bach?", "ein kleines fließendes Gewässer", ["ein Berg", "ein Haus", "ein Baum"], "Umwelt", "Ein Bach ist kleiner als ein Fluss."],
      ["Was ist ein Berg?", "eine hohe Erhebung", ["ein See", "ein Tal", "ein Fluss"], "Umwelt", "Berge sind hoch."],
      ["Wo lernst du lesen, schreiben und rechnen?", "in der Schule", ["im Schwimmbad", "im Zoo", "im Kino"], "Schule", "In der Schule lernst du lesen, schreiben und rechnen."],
      ["Wie heißt der Raum, in dem deine Klasse lernt?", "Klassenzimmer", ["Küche", "Badezimmer", "Garage"], "Schule", "Die Klasse lernt im Klassenzimmer."],
      ["Wie heißt die Hauptstadt von Deutschland?", "Berlin", ["München", "Hamburg", "Köln"], "Heimat", "Berlin ist die Hauptstadt von Deutschland."],
      ["Welche Farben hat die Flagge von Deutschland?", "Schwarz, Rot, Gold", ["Blau, Weiß, Rot", "Grün, Weiß", "Rot, Blau"], "Heimat", "Die deutsche Flagge ist schwarz-rot-gold."],
      ["Was läutet in der Schule zum Stundenbeginn?", "die Schulglocke", ["das Telefon", "der Wecker", "die Türklingel"], "Schule", "Die Schulglocke zeigt an, dass der Unterricht beginnt."],
      ["Was ist dein Zuhause?", "der Ort, an dem du wohnst", ["nur die Schule", "nur der Bahnhof", "nur der Supermarkt"], "Heimat", "Zuhause ist, wo du wohnst."],
      ["Was ist eine Adresse?", "Straße, Hausnummer und Ort", ["nur ein Vorname", "nur eine Farbe", "nur ein Datum"], "Heimat", "Die Adresse sagt, wo jemand wohnt."],
      ["Warum ist es gut, seine Adresse zu kennen?", "damit man nach Hause findet oder Hilfe holen kann", ["damit man sie vergisst", "ohne Grund", "damit man sich verläuft"], "Sicherheit", "Die eigene Adresse zu kennen hilft."],
      ["Was machst du, wenn du dich verlaufen hast?", "zu einem sicheren Erwachsenen gehen, zum Beispiel zur Polizei oder in ein Geschäft", ["mit einem Fremden mitgehen", "in ein fremdes Auto steigen", "allein weiterlaufen ohne zu fragen"], "Sicherheit", "Sichere Hilfe findest du bei der Polizei oder in Geschäften."],
      ["Darfst du mit einem Fremden mitgehen?", "Nein", ["Ja", "Ja, wenn er nett ist", "Ja, wenn er Süßigkeiten anbietet"], "Sicherheit", "Geh nicht mit Fremden mit."],
      ["Was ist ein sicherer Ort?", "zu Hause, in der Schule oder bei bekannten Menschen", ["eine dunkle fremde Straße allein", "ein fremdes Auto", "ein Ort, den du nicht kennst"], "Sicherheit", "Sichere Orte sind bekannte Orte mit vertrauten Menschen."],
      ["Was machst du, wenn dir etwas Angst macht?", "einem Erwachsenen erzählen, dem du vertraust", ["es für dich behalten", "weglaufen ohne Hilfe", "niemandem etwas sagen"], "Gefühle", "Vertraute Erwachsene können helfen."],
      ["Wer kann dir in der Schule helfen?", "die Lehrerin oder der Lehrer", ["niemand", "nur ein fremdes Kind", "nur der Fernseher"], "Schule", "Lehrerinnen und Lehrer helfen."],
      ["Was ist eine Hausaufgabe?", "eine Aufgabe, die du zu Hause machst", ["eine Pause", "ein Spiel im Hof", "ein Ausflug"], "Schule", "Hausaufgaben üben, was du gelernt hast."],
      ["Was brauchst du für die Hausaufgaben?", "Ruhe und deine Schulsachen", ["lauter Lärm", "nur den Fernseher", "nur Spielsachen"], "Schule", "Bei Ruhe kannst du dich besser konzentrieren."],
      ["Was ist ein Stundenplan?", "eine Übersicht, welches Fach wann ist", ["ein Speiseplan", "ein Fahrplan für Züge nur", "ein Kalender für Geburtstage nur"], "Schule", "Der Stundenplan zeigt die Fächer."],
      ["Welches Fach ist Rechnen?", "Mathe", ["Deutsch", "Sport", "Musik"], "Schule", "In Mathe rechnest du."],
      ["Welches Fach ist Lesen und Schreiben?", "Deutsch", ["Mathe", "Sport", "Kunst"], "Schule", "In Deutsch lernst du lesen und schreiben."],
      ["Welches Fach ist Bewegung und Spiele?", "Sport", ["Mathe", "Deutsch", "Sachunterricht"], "Schule", "Im Sport bewegst du dich."],
      ["Welches Fach ist Singen?", "Musik", ["Mathe", "Sport", "Deutsch"], "Schule", "In Musik singst du."],
      ["Welches Fach ist Malen und Gestalten?", "Kunst", ["Mathe", "Sport", "Deutsch"], "Schule", "In Kunst malst und gestaltest du."],
      ["Wie heißt das Fach, in dem du die Welt um dich herum kennenlernst?", "HSU", ["Mathe", "Sport", "Musik"], "Schule", "HSU heißt Heimat- und Sachunterricht."],
      ["Was bedeutet HSU?", "Heimat- und Sachunterricht", ["Hausaufgaben und Sport", "Hefte und Stifte", "Hören und Singen"], "Schule", "HSU ist Heimat- und Sachunterricht."],
      ["Was lernst du in HSU?", "dich selbst, die Natur und deine Umgebung kennen", ["nur rechnen", "nur englische Grammatik", "nur Auto fahren"], "Schule", "In HSU lernst du dich, die Natur und deine Umgebung kennen."],
      ["Was ist ein Experiment?", "etwas ausprobieren und beobachten", ["etwas kaputt machen", "etwas verstecken", "etwas vergessen"], "Forschen", "Beim Experimentieren beobachtest du genau."],
      ["Was machst du, wenn du etwas beobachtest?", "genau hinschauen", ["wegschauen", "die Augen schließen", "weglaufen"], "Forschen", "Beobachten heißt genau hinschauen."],
      ["Was ist eine Frage?", "etwas, das du wissen möchtest", ["eine Antwort", "ein Befehl", "ein Ausruf"], "Forschen", "Fragen helfen beim Lernen."],
      ["Was ist eine Antwort?", "das, was eine Frage beantwortet", ["eine neue Frage", "ein Befehl", "ein Ausruf"], "Forschen", "Die Antwort passt zur Frage."],
      ["Was machst du mit Pflanzen im Klassenzimmer?", "gießen und pflegen", ["austrocknen lassen", "ausreißen", "zertreten"], "Pflanzen", "Pflanzen brauchen Wasser."],
      ["Was passiert mit einer Pflanze ohne Wasser?", "sie welkt", ["sie wächst schneller", "sie wird größer", "sie blüht mehr"], "Pflanzen", "Ohne Wasser welken Pflanzen."],
      ["Was passiert mit einer Pflanze ohne Licht?", "sie wächst schlecht", ["sie wird stärker", "sie blüht mehr", "nichts"], "Pflanzen", "Pflanzen brauchen Licht."],
      ["Woher kommt das Licht am Tag?", "von der Sonne", ["vom Mond", "von den Sternen", "von der Erde"], "Wetter", "Die Sonne gibt Licht und Wärme."],
      ["Was gibt die Sonne außer Licht?", "Wärme", ["Kälte", "Schnee", "Regen"], "Wetter", "Die Sonne wärmt."],
      ["Was ist Schatten?", "ein dunkler Bereich, wo das Licht nicht hinkommt", ["ein heller Fleck", "ein Regenbogen", "eine Wolke"], "Wetter", "Schatten entsteht, wenn etwas das Licht verdeckt."],
      ["Wann ist dein Schatten lang?", "wenn die Sonne tief steht", ["wenn die Sonne genau oben steht", "in der Nacht ohne Licht", "unter der Erde"], "Wetter", "Bei tief stehender Sonne ist der Schatten lang."],
      ["Was ist ein Thermometer?", "ein Gerät, das die Temperatur misst", ["ein Gerät, das die Uhrzeit misst", "ein Gerät, das wiegt", "ein Gerät, das misst, wie lang etwas ist"], "Wetter", "Das Thermometer misst, wie warm oder kalt es ist."],
      ["Was bedeutet es, wenn das Thermometer unter 0 Grad zeigt?", "es ist frostig kalt", ["es ist sehr heiß", "es ist warm", "es ist Sommer"], "Wetter", "Unter 0 Grad kann Wasser gefrieren."],
      ["Was ziehst du an, wenn es friert?", "warme Winterkleidung", ["kurze Hose", "Sandalen", "Badeanzug"], "Wetter", "Bei Frost braucht man warme Kleidung."],
      ["Was ist Eis?", "gefrorenes Wasser", ["gefrorener Sand", "gefrorenes Holz", "gefrorene Luft"], "Wetter", "Eis ist gefrorenes Wasser."],
      ["Was ist Dampf?", "Wasser, das zu Gas geworden ist", ["gefrorenes Wasser", "Sand", "Stein"], "Wetter", "Wenn Wasser kocht, steigt Dampf auf."],
      ["Wo findest du Wasser in der Natur?", "in Bächen, Seen und im Regen", ["nur in Steinen", "nur in Holz", "nur in Sand"], "Umwelt", "Wasser gibt es in Bächen, Seen und als Regen."],
      ["Darfst du Wasser aus einem Bach einfach trinken?", "Nein, lieber nicht", ["Ja, immer", "Ja, wenn es kalt ist", "Ja, wenn es klar aussieht"], "Gesundheit", "Bachwasser kann schmutzig sein."],
      ["Was ist sauberes Trinkwasser?", "Wasser, das man trinken darf", ["Wasser aus dem Bach", "schmutziges Wasser", "Wasser mit Seife"], "Gesundheit", "Trinkwasser ist sauber."],
      ["Warum sparen wir Wasser?", "weil sauberes Wasser kostbar ist", ["weil Wasser nichts wert ist", "damit es mehr Schmutz gibt", "ohne Grund"], "Umwelt", "Wasser sparen schützt die Umwelt."],
      ["Was machst du mit dem Wasserhahn nach dem Händewaschen?", "zudrehen", ["laufen lassen", "aufdrehen", "offen lassen"], "Umwelt", "Den Wasserhahn zudrehen spart Wasser."],
      ["Was machst du mit dem Licht, wenn du den Raum verlässt?", "ausschalten", ["anlassen", "heller machen", "nichts"], "Umwelt", "Licht ausschalten spart Strom."],
      ["Was ist Strom?", "Energie, mit der Lampen und Geräte funktionieren", ["Wasser", "Luft", "Sand"], "Umwelt", "Strom lässt Lampen leuchten."],
      ["Darfst du an Steckdosen spielen?", "Nein", ["Ja", "Nur mit nassen Händen", "Nur mit einem Stift"], "Sicherheit", "Steckdosen sind gefährlich."],
      ["Was ist gefährlich in der Küche?", "heiße Herdplatten", ["ein kaltes Glas Wasser", "ein Löffel", "ein Teller"], "Sicherheit", "Heiße Herdplatten können verbrennen."],
      ["Was machst du, wenn du dich verbrannt hast?", "einem Erwachsenen Bescheid sagen und kühlen", ["nichts sagen", "weiter anfassen", "weglaufen"], "Sicherheit", "Erwachsene helfen und kühlen die Stelle."],
      ["Was ist ein Verband?", "etwas, das eine Wunde schützt", ["ein Spielzeug", "ein Stift", "ein Schuh"], "Gesundheit", "Ein Verband schützt Wunden."],
      ["Wer kommt mit dem Krankenwagen?", "der Rettungsdienst", ["die Bäckerei", "die Post", "der Zoo"], "Sicherheit", "Der Rettungsdienst hilft bei Notfällen."],
      ["Was ist ein Krankenwagen?", "ein Auto, das kranke oder verletzte Menschen ins Krankenhaus bringt", ["ein Bus", "ein Zug", "ein Fahrrad"], "Sicherheit", "Der Krankenwagen bringt Menschen ins Krankenhaus."],
      ["Wo werden kranke Menschen behandelt?", "im Krankenhaus oder beim Arzt", ["im Supermarkt", "im Kino", "im Zoo"], "Gesundheit", "Im Krankenhaus und beim Arzt werden Kranke behandelt."],
      ["Was ist eine Apotheke?", "ein Geschäft für Medikamente", ["eine Bäckerei", "ein Spielzeugladen", "ein Bahnhof"], "Gesundheit", "In der Apotheke gibt es Medikamente."],
      ["Darfst du Medikamente allein nehmen?", "Nein, nur mit einem Erwachsenen", ["Ja", "Ja, viele auf einmal", "Ja, wenn sie bunt sind"], "Gesundheit", "Medikamente nimmt man nur mit Erwachsenen."],
      ["Was ist gesund für die Augen?", "genug Licht beim Lesen und Pausen", ["im Dunkeln lesen", "sehr nah am Bildschirm sitzen", "nie blinzeln"], "Gesundheit", "Gutes Licht und Pausen schonen die Augen."],
      ["Was ist laut?", "ein Geräusch, das die Ohren anstrengt", ["ein leises Flüstern", "Stille", "ein sanftes Geräusch"], "Sinne", "Laute Geräusche können den Ohren schaden."],
      ["Was schützt deine Ohren bei sehr lautem Lärm?", "Abstand oder Gehörschutz", ["nichts", "noch lauter machen", "die Ohren zuhalten mit spitzen Dingen"], "Sinne", "Bei Lärm Abstand halten."],
      ["Welcher Sinn hilft dir, Musik zu hören?", "Hören", ["Sehen", "Riechen", "Schmecken"], "Sinne", "Musik hörst du mit den Ohren."],
      ["Welcher Sinn hilft dir, ein Bild anzuschauen?", "Sehen", ["Hören", "Riechen", "Schmecken"], "Sinne", "Bilder siehst du mit den Augen."],
      ["Welcher Sinn hilft dir, eine Blume zu riechen?", "Riechen", ["Sehen", "Hören", "Tasten"], "Sinne", "Du riechst mit der Nase."],
      ["Welcher Sinn hilft dir, zu merken, ob etwas süß ist?", "Schmecken", ["Sehen", "Hören", "Riechen"], "Sinne", "Du schmeckst mit der Zunge."],
      ["Welcher Sinn hilft dir, zu merken, ob etwas weich ist?", "Tasten", ["Sehen", "Hören", "Schmecken"], "Sinne", "Du tastest mit der Haut."],
      ["Was ist weich?", "ein Kissen", ["ein Stein", "ein Tisch", "ein Glas"], "Sinne", "Ein Kissen ist weich."],
      ["Was ist hart?", "ein Stein", ["ein Kissen", "Watte", "ein Schwamm"], "Sinne", "Ein Stein ist hart."],
      ["Was ist kalt?", "Eis", ["heißer Tee", "eine warme Suppe", "ein warmer Ofen"], "Sinne", "Eis ist kalt."],
      ["Was ist heiß?", "kochendes Wasser", ["Eis", "Schnee", "kaltes Wasser"], "Sinne", "Kochendes Wasser ist heiß."],
      ["Was ist süß?", "Honig", ["Zitrone", "Salz", "Essig"], "Sinne", "Honig schmeckt süß."],
      ["Was ist sauer?", "Zitrone", ["Honig", "Zucker", "Schokolade"], "Sinne", "Zitronen schmecken sauer."],
      ["Was ist salzig?", "Salz", ["Zucker", "Honig", "Zitrone"], "Sinne", "Salz schmeckt salzig."],
      ["Welche Form hat ein Ball?", "rund wie eine Kugel", ["eckig", "dreieckig", "flach wie ein Blatt"], "Formen", "Ein Ball ist rund."],
      ["Was ist ein Würfel?", "ein Körper mit sechs quadratischen Flächen", ["eine Kugel", "ein Kreis", "ein Dreieck"], "Formen", "Ein Spielwürfel ist ein Würfel."],
      ["Wo findest du einen Kreis?", "bei einem runden Teller", ["bei einem Buch", "bei einem Fenster", "bei einem Blatt Papier"], "Formen", "Ein Teller ist oft rund."],
      ["Was ist links und rechts?", "zwei Seiten", ["zwei Farben", "zwei Zahlen", "zwei Tiere"], "Orientierung", "Links und rechts sind Richtungen."],
      ["Wenn du die rechte Hand hebst, welche Hand ist das?", "die rechte Hand", ["die linke Hand", "beide Füße", "keine Hand"], "Orientierung", "Die rechte Hand ist auf der rechten Seite."],
      ["Was ist oben auf einem Blatt?", "der obere Rand", ["der untere Rand", "die Mitte", "die Rückseite"], "Orientierung", "Oben ist der obere Rand."],
      ["Was ist unten auf einem Blatt?", "der untere Rand", ["der obere Rand", "die Mitte", "die Rückseite"], "Orientierung", "Unten ist der untere Rand."],
      ["Was ist die Mitte?", "der Punkt in der Mitte", ["der Rand", "die Ecke", "die Rückseite"], "Orientierung", "Die Mitte ist in der Mitte."],
      ["Wie viele Ecken hat ein Blatt Papier meistens?", "4", ["3", "0", "5"], "Formen", "Ein Blatt Papier ist meist ein Rechteck mit 4 Ecken."],
      ["Was ist ein Dreieck?", "eine Form mit drei Ecken", ["eine Form mit vier Ecken", "eine runde Form", "eine Form ohne Ecken"], "Formen", "Ein Dreieck hat drei Ecken."],
      ["Was ist ein Quadrat?", "eine Form mit vier gleich langen Seiten", ["eine Form mit drei Ecken", "eine runde Form", "eine Form mit fünf Ecken"], "Formen", "Beim Quadrat sind alle Seiten gleich lang."],
      ["Was ist ein Rechteck?", "eine Form mit vier Ecken, die länger als hoch sein kann", ["eine Form mit drei Ecken", "eine runde Form", "eine Form ohne Ecken"], "Formen", "Ein Rechteck hat vier Ecken."],
      ["Was ist ein Kreis?", "eine runde Form ohne Ecken", ["eine Form mit drei Ecken", "eine Form mit vier Ecken", "eine Form mit fünf Ecken"], "Formen", "Ein Kreis ist rund."],
      ["Was machen Kinder im Winter oft draußen?", "Schlitten fahren oder einen Schneemann bauen", ["im See baden", "barfuß laufen", "Sandburgen bauen"], "Jahreszeiten", "Im Winter gibt es oft Schnee."],
      ["Was machen Kinder im Sommer oft?", "draußen spielen und baden", ["Schlitten fahren", "einen Schneemann bauen", "Schneebälle werfen"], "Jahreszeiten", "Im Sommer ist es warm."],
      ["Was ist ein Schneemann?", "eine Figur aus Schnee", ["eine Figur aus Sand", "eine Figur aus Holz", "eine Figur aus Papier"], "Jahreszeiten", "Einen Schneemann baut man aus Schnee."],
      ["Was brauchst du zum Schlittenfahren?", "Schnee und einen Schlitten", ["Wasser und ein Boot", "Sand und einen Eimer", "Gras und einen Ball"], "Jahreszeiten", "Schlitten fährt man im Schnee."],
      ["Was ist ein Regenbogen?", "ein Bogen mit vielen Farben am Himmel", ["ein grauer Himmel", "eine dunkle Wolke", "ein Stern"], "Wetter", "Ein Regenbogen hat viele Farben."],
      ["Wie viele Farben hat ein Regenbogen ungefähr?", "7", ["2", "3", "12"], "Wetter", "Man nennt oft sieben Farben."],
      ["Was ist Wind?", "bewegte Luft", ["stehendes Wasser", "fester Stein", "Sand"], "Wetter", "Wind ist bewegte Luft."],
      ["Was dreht sich im Wind?", "ein Windrad", ["ein Stein", "ein Tisch", "ein Buch"], "Wetter", "Windräder drehen sich im Wind."],
      ["Was ist eine Wettervorhersage?", "eine Vorhersage, wie das Wetter wird", ["eine Geschichte", "ein Lied", "ein Rezept"], "Wetter", "Die Wettervorhersage sagt, wie das Wetter wird."],
      ["Was bedeutet eine Sonne im Wetterbericht?", "sonniges Wetter", ["Regen", "Schnee", "Gewitter"], "Wetter", "Die Sonne steht für sonniges Wetter."],
      ["Was bedeutet eine Wolke mit Tropfen im Wetterbericht?", "Regen", ["Sonne", "Schnee", "Nebel"], "Wetter", "Tropfen stehen für Regen."],
      ["Was bedeutet eine Wolke mit Flocken im Wetterbericht?", "Schnee", ["Sonne", "Regen", "Hitze"], "Wetter", "Flocken stehen für Schnee."],
      ["Was ist Nebel?", "viele kleine Wassertröpfchen in der Luft, durch die man schlecht sieht", ["klarer Himmel", "Sonnenschein", "starker Wind"], "Wetter", "Bei Nebel sieht man schlecht."],
      ["Was ist ein Gewitter?", "Wetter mit Blitz und Donner", ["sonniges Wetter", "Nebel", "leichter Wind"], "Wetter", "Beim Gewitter gibt es Blitz und Donner."],
      ["Was machst du bei einem Gewitter?", "ins Haus gehen", ["unter einen Baum stellen", "im See schwimmen", "draußen bleiben"], "Sicherheit", "Bei Gewitter gehst du ins Haus."],
      ["Darfst du bei Gewitter unter einem Baum stehen?", "Nein", ["Ja", "Ja, wenn es regnet", "Ja, wenn der Baum groß ist"], "Sicherheit", "Unter Bäumen ist es bei Gewitter gefährlich."],
      ["Was hörst du bei einem Gewitter?", "Donner", ["Vogelgezwitscher nur", "Stille", "Musik"], "Wetter", "Donner hört man beim Gewitter."],
      ["Was siehst du bei einem Gewitter am Himmel?", "Blitze", ["Regenbögen nur", "Sterne nur", "Schneeflocken nur"], "Wetter", "Blitze sieht man beim Gewitter."],
      ["Was ist ein Kalendertag?", "ein Tag im Kalender", ["eine Stunde", "eine Minute", "ein Jahr"], "Zeit", "Ein Tag ist ein Kalendertag."],
      ["Wie viele Tage hat ungefähr ein Monat?", "etwa 30", ["7", "12", "365"], "Zeit", "Ein Monat hat etwa 30 Tage. Manche haben 28, 30 oder 31."],
      ["Wie viele Tage hat ungefähr ein Jahr?", "365", ["30", "12", "7"], "Zeit", "Ein Jahr hat 365 Tage."],
      ["Was ist ein Geburtstag?", "der Tag, an dem du geboren wurdest", ["der erste Schultag", "Weihnachten", "ein Wochentag"], "Zeit", "Am Geburtstag feierst du, dass du ein Jahr älter wirst."],
      ["Was wünschst du jemandem zum Geburtstag?", "Alles Gute zum Geburtstag", ["Gute Nacht", "Guten Appetit", "Auf Wiedersehen"], "Miteinander", "Zum Geburtstag wünscht man alles Gute."],
      ["Was ist ein Geschenk?", "etwas, das man jemandem schenkt", ["etwas, das man wegnimmt", "etwas, das man wegwirft", "etwas, das man versteckt"], "Miteinander", "Geschenke machen Freude."],
      ["Was sagst du, wenn du ein Geschenk bekommst?", "Danke", ["Nein", "Gib mehr", "Nichts"], "Miteinander", "Danke sagen ist höflich."],
      ["Was ist Höflichkeit?", "freundlich und rücksichtsvoll sein", ["schreien", "drängeln", "auslachen"], "Miteinander", "Höflichkeit heißt freundlich sein."],
      ["Was machst du, wenn du jemanden anrempelst?", "Entschuldigung sagen", ["weiterlaufen", "schimpfen", "lachen"], "Miteinander", "Entschuldigung sagen ist höflich."],
      ["Was ist Rücksicht?", "auf andere achten", ["nur an sich denken", "andere schubsen", "andere auslachen"], "Miteinander", "Rücksicht heißt, auf andere zu achten."],
      ["Was machst du, wenn ein Kind nicht mitspielen darf?", "es einladen mitzuspielen", ["es auslachen", "es wegschicken", "es ärgern"], "Freundschaft", "Alle dürfen mitspielen."],
      ["Was ist Ausgrenzung?", "wenn jemand nicht mitmachen darf", ["wenn alle mitspielen", "wenn alle teilen", "wenn alle lachen"], "Freundschaft", "Ausgrenzung tut weh."],
      ["Was hilft gegen Streit?", "miteinander reden", ["schlagen", "schreien", "Sachen kaputt machen"], "Miteinander", "Reden hilft, Streit zu lösen."],
      ["Was ist eine Entschuldigung?", "wenn man sagt, dass einem etwas leidtut", ["wenn man lacht", "wenn man wegläuft", "wenn man schimpft"], "Miteinander", "Eine Entschuldigung zeigt, dass es einem leidtut."],
      ["Was ist ein Kompliment?", "etwas Nettes, das man jemandem sagt", ["etwas Gemeines", "eine Beleidigung", "ein Schimpfwort"], "Miteinander", "Komplimente machen Freude."],
      ["Was machst du, wenn jemand traurig ist?", "fragen, ob du helfen kannst", ["auslachen", "weggehen", "ärgern"], "Gefühle", "Fragen und zuhören hilft."],
      ["Was ist Zuhören?", "aufmerksam hören, was jemand sagt", ["dazwischenreden", "weghören", "laut sein"], "Miteinander", "Zuhören zeigt Respekt."],
      ["Was ist Respekt?", "andere so behandeln, wie man selbst behandelt werden möchte", ["andere auslachen", "andere schubsen", "andere ärgern"], "Miteinander", "Respekt heißt, andere gut zu behandeln."],
      ["Was machst du in der Schule mit fremden Sachen?", "fragen, bevor du sie nimmst", ["einfach nehmen", "verstecken", "kaputt machen"], "Schule", "Fremde Sachen nimmt man nicht ohne zu fragen."],
      ["Was ist Eigentum?", "etwas, das jemandem gehört", ["etwas, das niemandem gehört", "etwas, das man wegwirft", "etwas, das man findet und behält"], "Miteinander", "Eigentum gehört jemandem."],
      ["Was machst du, wenn du etwas findest, das dir nicht gehört?", "abgeben", ["behalten", "wegwerfen", "verstecken"], "Miteinander", "Gefundene Sachen gibt man ab."],
      ["Wo gibst du gefundene Sachen in der Schule ab?", "bei der Lehrerin, dem Lehrer oder im Sekretariat", ["im Mülleimer", "zu Hause behalten", "auf dem Schulhof liegen lassen"], "Schule", "Fundsachen gibt man ab."],
      ["Was ist das Sekretariat?", "das Büro der Schule", ["das Klassenzimmer", "die Turnhalle", "der Schulhof"], "Schule", "Im Sekretariat arbeitet die Schulverwaltung."],
      ["Was ist die Turnhalle?", "ein Raum für Sport", ["ein Raum zum Schlafen", "eine Küche", "ein Büro"], "Schule", "In der Turnhalle macht man Sport."],
      ["Was ist der Schulhof?", "der Platz draußen an der Schule", ["das Klassenzimmer", "die Küche", "das Büro"], "Schule", "Auf dem Schulhof spielen Kinder in der Pause."],
      ["Was machst du auf dem Schulhof?", "spielen und dich bewegen", ["Autos fahren", "kochen", "schlafen"], "Schule", "Der Schulhof ist zum Spielen da."],
      ["Was ist eine Schulglocke?", "ein Zeichen, dass der Unterricht beginnt oder endet", ["ein Spielzeug", "eine Uhr zum Mitnehmen", "ein Musikinstrument für zu Hause"], "Schule", "Die Schulglocke zeigt Beginn und Ende."],
      ["Was machst du, wenn die Schulglocke zum Unterricht läutet?", "ins Klassenzimmer gehen", ["weiter draußen spielen", "nach Hause gehen", "weglaufen"], "Schule", "Wenn es läutet, beginnt der Unterricht."],
      ["Was ist ein Zeugnis?", "ein Blatt, auf dem steht, was du gelernt hast", ["ein Stundenplan", "ein Pausenbrot", "ein Schulranzen"], "Schule", "Das Zeugnis zeigt deine Leistungen."],
      ["Wann gibt es oft Zeugnisse?", "am Ende eines Schulhalbjahres oder Schuljahres", ["jeden Morgen", "jede Pause", "jeden Montag"], "Schule", "Zeugnisse gibt es am Ende eines Halbjahres oder Schuljahres."],
      ["Was sind Ferien?", "freie Tage ohne Schule", ["Schultage", "Prüfungstage", "Hausaufgabentage"], "Schule", "In den Ferien ist keine Schule."],
      ["Was machst du in den Ferien?", "dich erholen und spielen", ["jeden Tag zur Schule gehen", "Prüfungen schreiben", "Hausaufgaben den ganzen Tag"], "Schule", "Ferien sind zum Erholen da."],
      ["Welche Ferien sind im Sommer?", "Sommerferien", ["Weihnachtsferien", "Osterferien", "Herbstferien"], "Schule", "Im Sommer sind die Sommerferien."],
      ["Welche Ferien sind um Weihnachten?", "Weihnachtsferien", ["Sommerferien", "Osterferien", "Pfingstferien"], "Schule", "Um Weihnachten sind die Weihnachtsferien."],
      ["Was ist ein Wochenende?", "Samstag und Sonntag", ["Montag und Dienstag", "Mittwoch und Donnerstag", "nur Freitag"], "Zeit", "Das Wochenende ist Samstag und Sonntag."],
      ["An welchen Tagen ist normalerweise Schule?", "Montag bis Freitag", ["nur Samstag", "nur Sonntag", "nur am Wochenende"], "Zeit", "Schule ist meist von Montag bis Freitag."],
      ["Was ist ein Schultag?", "ein Tag, an dem du zur Schule gehst", ["ein Ferientag", "ein Feiertag", "ein Wochenendtag"], "Schule", "An Schultagen gehst du zur Schule."],
      ["Was ist ein Feiertag?", "ein besonderer freier Tag", ["ein normaler Schultag", "ein Wochentag mit Unterricht", "ein Montag"], "Zeit", "An Feiertagen ist oft frei."],
      ["Welcher Feiertag ist am 1. Januar?", "Neujahr", ["Weihnachten", "Ostern", "Nikolaus"], "Zeit", "Am 1. Januar ist Neujahr."],
      ["Welcher Tag ist am 24. Dezember?", "Heiligabend", ["Neujahr", "Ostern", "Nikolaus"], "Feste", "Am 24. Dezember ist Heiligabend."],
      ["Welcher Tag ist am 6. Dezember?", "Nikolaustag", ["Heiligabend", "Neujahr", "Ostern"], "Feste", "Am 6. Dezember ist Nikolaustag."],
      ["Was stellen Kinder am Nikolaustag oft vor die Tür?", "einen Stiefel oder Schuh", ["einen Teller mit Suppe", "einen Schulranzen", "einen Regenschirm"], "Feste", "Viele Kinder stellen einen Stiefel hin."],
      ["Was ist ein Adventskalender?", "ein Kalender mit 24 Türchen bis Weihnachten", ["ein Kalender für den Sommer", "ein Stundenplan", "ein Fahrplan"], "Feste", "Der Adventskalender zählt die Tage bis Weihnachten."],
      ["Wie viele Türchen hat ein Adventskalender oft?", "24", ["12", "7", "31"], "Feste", "Oft hat er 24 Türchen."],
      ["Was ist ein Adventskranz?", "ein Kranz mit vier Kerzen", ["ein Kranz ohne Kerzen", "ein Hut", "ein Teller"], "Feste", "Der Adventskranz hat vier Kerzen."],
      ["Wie viele Kerzen hat ein Adventskranz?", "4", ["1", "2", "12"], "Feste", "Ein Adventskranz hat vier Kerzen."],
      ["Was ist ein Weihnachtsbaum?", "ein geschmückter Baum zu Weihnachten", ["ein Baum im Sommer", "ein Busch ohne Schmuck", "ein Strauch"], "Feste", "Zu Weihnachten schmückt man oft einen Baum."],
      ["Was hängt man oft an den Weihnachtsbaum?", "Kugeln und Lichter", ["Schuhe", "Teller", "Bücher"], "Feste", "Weihnachtskugeln und Lichter schmücken den Baum."],
      ["Was ist Ostern?", "ein Fest im Frühling", ["ein Fest im Winter", "ein Fest im Herbst", "ein Fest im Hochsommer"], "Feste", "Ostern ist im Frühling."],
      ["Wer bringt zu Ostern oft Eier?", "der Osterhase", ["der Nikolaus", "der Weihnachtsmann", "der Schneemann"], "Feste", "Der Osterhase bringt zu Ostern Eier."],
      ["Was sucht man zu Ostern oft?", "Ostereier", ["Weihnachtskugeln", "Nikolausstiefel", "Schneebälle"], "Feste", "Zu Ostern sucht man Ostereier."],
      ["Was ist ein Laternenumzug?", "ein Umzug mit Laternen, oft im Herbst", ["ein Umzug im Sommer mit Badehose", "ein Umzug im Schnee ohne Licht", "ein Sportfest"], "Feste", "Bei einem Laternenumzug tragen Kinder Laternen."],
      ["Wann ist oft ein Laternenumzug?", "im Herbst, um den Martinstag", ["im Hochsommer", "zu Ostern", "im Januar"], "Feste", "Laternenumzüge sind oft im November."],
      ["Was ist Fasching?", "eine fröhliche Zeit mit Verkleidung", ["eine Zeit mit Prüfungen", "eine Zeit ohne Spiele", "eine Zeit mit Schnee nur"], "Feste", "Im Fasching verkleiden sich viele Kinder."],
      ["Was machen Kinder im Fasching oft?", "sich verkleiden", ["Zeugnisse bekommen", "einschulen", "Schlitten nur"], "Feste", "Im Fasching verkleidet man sich."],
      ["Was ist ein Geburtstagskuchen?", "ein Kuchen zum Geburtstag", ["ein Brot", "eine Suppe", "ein Salat"], "Feste", "Zum Geburtstag gibt es oft Kuchen."],
      ["Wie viele Kerzen sind auf dem Kuchen, wenn ein Kind 7 Jahre alt wird?", "7", ["6", "8", "1"], "Feste", "So viele Kerzen wie Lebensjahre."],
      ["Was pustet man auf dem Geburtstagskuchen aus?", "die Kerzen", ["die Luftballons", "die Lichter im Zimmer", "die Sonne"], "Feste", "Man pustet die Kerzen aus und wünscht sich etwas."],
      ["Was ist ein Luftballon?", "eine bunte Hülle, die man aufblasen kann", ["ein Stein", "ein Buch", "ein Schuh"], "Feste", "Luftballons sind oft bei Festen."],
      ["Was ist Musik?", "Töne, die zusammenklingen", ["nur Stille", "nur Bilder", "nur Zahlen"], "Sinne", "Musik hört man."],
      ["Womit hörst du Musik?", "mit den Ohren", ["mit den Augen", "mit der Nase", "mit den Füßen"], "Sinne", "Musik hörst du mit den Ohren."],
      ["Was ist ein Lied?", "Musik mit Text zum Singen", ["ein Bild", "eine Zahl", "ein Stein"], "Sinne", "Ein Lied singt man."],
      ["Was ist ein Tanz?", "Bewegung zur Musik", ["Sitzen", "Schlafen", "Lesen"], "Sinne", "Beim Tanzen bewegt man sich zur Musik."],
      ["Was ist Sport?", "Bewegung und Spiele", ["nur Sitzen", "nur Schlafen", "nur Lesen"], "Gesundheit", "Sport ist Bewegung."],
      ["Warum ist Bewegung gesund?", "weil sie den Körper stark macht", ["weil sie krank macht", "weil sie müde für immer macht", "ohne Grund"], "Gesundheit", "Bewegung hält fit."],
      ["Was machst du nach dem Sport?", "trinken und dich ausruhen", ["nichts trinken", "weiter ohne Pause", "sofort schlafen ohne Trinken"], "Gesundheit", "Nach dem Sport trinkt man etwas."],
      ["Was ist Schwimmen?", "sich im Wasser bewegen", ["laufen auf der Straße", "Rad fahren", "klettern"], "Gesundheit", "Schwimmen ist Bewegung im Wasser."],
      ["Darfst du allein an einem See baden?", "Nein, nur mit Erwachsenen und wenn es erlaubt ist", ["Ja", "Ja, wenn es warm ist", "Ja, wenn niemand schaut"], "Sicherheit", "Kinder baden nur mit Aufsicht."],
      ["Was trägst du beim Schwimmen?", "Badekleidung", ["Wintermantel", "Schuluniform", "Stiefel"], "Gesundheit", "Beim Schwimmen trägt man Badekleidung."],
      ["Was schützt dich in der Sonne?", "Sonnencreme, Hut und Schatten", ["nichts", "nur dunkle Kleidung im Winter", "nur Handschuhe"], "Gesundheit", "Sonnenschutz schützt die Haut."],
      ["Warum ist Sonnencreme wichtig?", "weil sie die Haut vor Sonnenbrand schützt", ["weil sie die Haut kalt macht", "weil sie die Haut färbt", "ohne Grund"], "Gesundheit", "Sonnencreme schützt vor Sonnenbrand."],
      ["Was ist ein Sonnenbrand?", "wenn die Haut von der Sonne rot und schmerzhaft wird", ["wenn die Haut kalt wird", "wenn die Haut nass wird", "wenn die Haut sauber wird"], "Gesundheit", "Zu viel Sonne kann Sonnenbrand machen."],
      ["Was trinkst du an heißen Tagen besonders?", "genug Wasser", ["nichts", "nur Limonade", "nur Cola"], "Gesundheit", "An heißen Tagen braucht der Körper viel Wasser."],
      ["Was ist Durst?", "wenn der Körper Wasser braucht", ["wenn der Körper schlafen will", "wenn der Körper spielen will", "wenn der Körper friert"], "Gesundheit", "Durst zeigt, dass du trinken solltest."],
      ["Was ist Hunger?", "wenn der Körper Essen braucht", ["wenn der Körper schlafen will", "wenn der Körper friert", "wenn der Körper spielen will"], "Gesundheit", "Hunger zeigt, dass du essen solltest."],
      ["Was ist Müdigkeit?", "wenn der Körper Ruhe braucht", ["wenn der Körper Hunger hat", "wenn der Körper Durst hat", "wenn der Körper spielen will"], "Gesundheit", "Müdigkeit zeigt, dass du Ruhe brauchst."],
      ["Was machst du, wenn du Hunger hast?", "etwas essen", ["schlafen ohne Essen", "nichts", "nur spielen"], "Gesundheit", "Bei Hunger isst man etwas."],
      ["Was machst du, wenn du Durst hast?", "etwas trinken", ["etwas essen nur", "schlafen", "nichts"], "Gesundheit", "Bei Durst trinkt man etwas."],
      ["Was machst du, wenn du müde bist?", "dich ausruhen oder schlafen", ["die ganze Nacht spielen", "nichts trinken", "laut sein"], "Gesundheit", "Bei Müdigkeit ruht man sich aus."],
      ["Was ist ein gesunder Snack?", "ein Apfel oder eine Karotte", ["eine Tüte Chips", "Bonbons", "Schokolade"], "Ernährung", "Obst und Gemüse sind gesunde Snacks."],
      ["Was ist ungesund, wenn man sehr viel davon isst?", "Süßigkeiten", ["Obst", "Gemüse", "Vollkornbrot"], "Ernährung", "Zu viele Süßigkeiten sind ungesund."],
      ["Was gehört zu Milchprodukten?", "Käse und Joghurt", ["Brot", "Apfel", "Karotte"], "Ernährung", "Käse und Joghurt sind Milchprodukte."],
      ["Was ist Vollkornbrot?", "Brot aus vollem Korn, das sättigt", ["ein Kuchen", "ein Bonbon", "eine Limonade"], "Ernährung", "Vollkornbrot ist gesund."],
      ["Was ist ein Getreide?", "zum Beispiel Weizen oder Hafer", ["ein Apfel", "eine Karotte", "Milch"], "Ernährung", "Getreide sind Pflanzen wie Weizen."],
      ["Woraus wird Brot gemacht?", "aus Mehl, Wasser und oft Hefe oder Sauerteig", ["aus Zucker allein", "aus Milch allein", "aus Obst allein"], "Ernährung", "Brot wird aus Mehl gebacken."],
      ["Woraus wird Mehl gemacht?", "aus Getreide", ["aus Milch", "aus Obst", "aus Fleisch"], "Ernährung", "Mehl wird aus Getreide gemahlen."],
      ["Wo wächst Getreide?", "auf dem Feld", ["im Meer", "im Kühlschrank", "im Keller"], "Pflanzen", "Getreide wächst auf dem Feld."],
      ["Wer arbeitet auf dem Feld?", "die Bäuerin oder der Bauer", ["die Ärztin", "der Pilot", "die Lehrerin"], "Berufe", "Bauern arbeiten auf dem Feld."],
      ["Was macht ein Bauer?", "Pflanzen anbauen und Tiere versorgen", ["Flugzeuge fliegen", "Häuser bauen", "Autos reparieren"], "Berufe", "Bauern bauen Pflanzen an und versorgen Tiere."],
      ["Was ist ein Bauernhof?", "ein Ort mit Tieren und Feldern", ["ein Büro", "ein Bahnhof", "ein Kino"], "Berufe", "Auf dem Bauernhof leben oft Tiere."],
      ["Welches Tier lebt oft auf dem Bauernhof?", "Kuh", ["Löwe", "Elefant", "Pinguin"], "Tiere", "Kühe leben oft auf dem Bauernhof."],
      ["Welches Tier lebt im Zoo und ist sehr groß?", "Elefant", ["Maus", "Huhn", "Katze"], "Tiere", "Elefanten sind sehr groß."],
      ["Welches Tier hat einen langen Hals?", "Giraffe", ["Maus", "Igel", "Frosch"], "Tiere", "Giraffen haben einen langen Hals."],
      ["Welches Tier hat einen Rüssel?", "Elefant", ["Giraffe", "Löwe", "Affe"], "Tiere", "Elefanten haben einen Rüssel."],
      ["Welches Tier klettert gern und frisst Bananen?", "Affe", ["Fisch", "Kuh", "Huhn"], "Tiere", "Affen klettern gern."],
      ["Welches Tier ist schwarz-weiß und lebt in kalten Gegenden?", "Pinguin", ["Löwe", "Elefant", "Giraffe"], "Tiere", "Pinguine sind schwarz-weiß."],
      ["Welches Tier brüllt und wird König der Tiere genannt?", "Löwe", ["Maus", "Hase", "Schaf"], "Tiere", "Der Löwe wird oft König der Tiere genannt."],
      ["Welches Tier hat Streifen?", "Zebra", ["Elefant", "Giraffe", "Löwe"], "Tiere", "Zebras haben Streifen."],
      ["Welches Tier springt und hat einen Beutel?", "Känguru", ["Hund", "Katze", "Kuh"], "Tiere", "Kängurus haben einen Beutel."],
      ["Welches Tier ist langsam und trägt ein Haus?", "Schnecke", ["Hase", "Pferd", "Hund"], "Tiere", "Schnecken sind langsam."],
      ["Welches Tier hoppelt?", "Hase", ["Schnecke", "Fisch", "Vogel"], "Tiere", "Hasen hoppeln."],
      ["Welches Tier fliegt und sammelt Nektar?", "Biene", ["Fisch", "Hund", "Kuh"], "Tiere", "Bienen sammeln Nektar."],
      ["Welches Tier spinnt ein Netz?", "Spinne", ["Biene", "Ameise", "Käfer"], "Tiere", "Spinnen spinnen Netze."],
      ["Welches Tier ist fleißig und lebt in einem Ameisenhaufen?", "Ameise", ["Biene", "Spinne", "Käfer"], "Tiere", "Ameisen leben in einem Ameisenhaufen."],
      ["Was ist ein Insekt?", "ein kleines Tier mit sechs Beinen", ["ein Tier mit acht Beinen", "ein Tier mit vier Beinen", "ein Tier ohne Beine"], "Tiere", "Insekten haben sechs Beine."],
      ["Welches Tier ist ein Insekt?", "Biene", ["Spinne", "Hund", "Fisch"], "Tiere", "Bienen sind Insekten. Spinnen sind keine Insekten."],
      ["Ist eine Spinne ein Insekt?", "Nein", ["Ja", "Manchmal", "Nur im Sommer"], "Tiere", "Spinnen haben acht Beine und sind keine Insekten."],
      ["Was ist ein Säugetier?", "ein Tier, das seine Jungen mit Milch säugt", ["ein Tier, das Eier legt und Federn hat", "ein Fisch", "ein Insekt"], "Tiere", "Säugetiere säugen ihre Jungen."],
      ["Welches Tier ist ein Säugetier?", "Hund", ["Huhn", "Fisch", "Frosch"], "Tiere", "Hunde sind Säugetiere."],
      ["Welches Tier ist ein Vogel?", "Amsel", ["Hund", "Fisch", "Frosch"], "Tiere", "Die Amsel ist ein Vogel."],
      ["Was haben Vögel?", "Federn und einen Schnabel", ["Fell und Pfoten", "Schuppen und Flossen", "ein Haus auf dem Rücken"], "Tiere", "Vögel haben Federn und einen Schnabel."],
      ["Was haben Fische?", "Flossen und Schuppen", ["Federn", "Fell", "Flügel"], "Tiere", "Fische haben Flossen."],
      ["Womit atmen Fische?", "mit Kiemen", ["mit Lungen wie wir", "mit der Nase", "mit den Flossen"], "Tiere", "Fische atmen mit Kiemen."],
      ["Was ist ein Frosch?", "ein Tier, das im Wasser und an Land lebt", ["ein Vogel", "ein Fisch", "ein Insekt"], "Tiere", "Frösche leben im Wasser und an Land."],
      ["Was macht ein Frosch?", "quaken und springen", ["bellen", "miauen", "wiehern"], "Tiere", "Frösche quaken."],
      ["Was macht ein Pferd?", "wiehern", ["bellen", "miauen", "quaken"], "Tiere", "Pferde wiehern."],
      ["Was macht ein Schaf?", "mähen", ["bellen", "miauen", "wiehern"], "Tiere", "Schafe mähen."],
      ["Was macht eine Ente?", "quaken", ["bellen", "miauen", "wiehern"], "Tiere", "Enten quaken."],
      ["Was macht ein Hahn?", "krähen", ["bellen", "miauen", "wiehern"], "Tiere", "Der Hahn kräht."],
      ["Wann kräht der Hahn oft?", "am Morgen", ["um Mitternacht nur", "am Abend nur", "nie"], "Tiere", "Der Hahn kräht oft am Morgen."],
      ["Was ist ein Stall?", "ein Gebäude für Tiere", ["ein Klassenzimmer", "ein Büro", "ein Kino"], "Tiere", "Im Stall leben Tiere."],
      ["Was ist eine Weide?", "eine Wiese, auf der Tiere grasen", ["ein Stall", "ein Haus", "eine Straße"], "Tiere", "Auf der Weide grasen Tiere."],
      ["Was frisst ein Pferd?", "Heu und Gras", ["Fleisch", "Fisch", "Brot mit Wurst"], "Tiere", "Pferde fressen Heu und Gras."],
      ["Was ist Heu?", "getrocknetes Gras", ["frisches Fleisch", "Fisch", "Brot"], "Tiere", "Heu ist getrocknetes Gras."],
      ["Wann wird Heu gemacht?", "im Sommer", ["im tiefen Winter", "nur im Schnee", "nie"], "Pflanzen", "Im Sommer wird Gras zu Heu getrocknet."],
      ["Was ist eine Ernte?", "wenn reife Pflanzen eingesammelt werden", ["wenn man sät", "wenn man gießt", "wenn man pflanzt"], "Pflanzen", "Bei der Ernte sammelt man reife Pflanzen."],
      ["Wann ist oft Erntezeit?", "im Spätsommer und Herbst", ["im tiefen Winter", "nur im Schnee", "im Januar"], "Pflanzen", "Im Herbst wird viel geerntet."],
      ["Was erntet man im Herbst oft?", "Äpfel, Kartoffeln und Kürbisse", ["Schneeglöckchen", "Ostereier", "Schneebälle"], "Pflanzen", "Im Herbst erntet man Äpfel, Kartoffeln und Kürbisse."],
      ["Was ist ein Kürbis?", "eine große Frucht, oft orange", ["ein Tier", "ein Stein", "ein Werkzeug"], "Pflanzen", "Kürbisse sind oft orange."],
      ["Was ist eine Kartoffel?", "ein Gemüse, das unter der Erde wächst", ["ein Obst am Baum", "ein Tier", "ein Stein"], "Pflanzen", "Kartoffeln wachsen unter der Erde."],
      ["Was ist eine Zwiebel?", "ein Gemüse, das unter der Erde wächst", ["ein Obst am Baum", "ein Tier", "ein Stein"], "Pflanzen", "Zwiebeln wachsen unter der Erde."],
      ["Was ist eine Erdbeere?", "eine rote Frucht", ["ein Gemüse unter der Erde", "ein Tier", "ein Stein"], "Pflanzen", "Erdbeeren sind rot."],
      ["Was ist eine Kirsche?", "eine kleine rote Frucht mit Kern", ["ein Gemüse", "ein Tier", "ein Stein"], "Pflanzen", "Kirschen sind klein und rot."],
      ["Was ist eine Traube?", "eine Frucht, die in einer Rispe wächst", ["ein Gemüse", "ein Tier", "ein Stein"], "Pflanzen", "Trauben wachsen in Rispen."],
      ["Woraus macht man Saft?", "aus Obst", ["aus Steinen", "aus Sand", "aus Holz"], "Ernährung", "Saft macht man aus Obst."],
      ["Woraus macht man Butter?", "aus Milch", ["aus Obst", "aus Getreide", "aus Fleisch"], "Ernährung", "Butter wird aus Milch gemacht."],
      ["Woraus macht man Käse?", "aus Milch", ["aus Obst", "aus Getreide", "aus Fleisch"], "Ernährung", "Käse wird aus Milch gemacht."],
      ["Woher kommt Milch?", "von der Kuh", ["vom Huhn", "vom Fisch", "von der Biene"], "Tiere", "Kühe geben Milch."],
      ["Woher kommen Eier?", "vom Huhn", ["von der Kuh", "vom Fisch", "von der Biene"], "Tiere", "Hühner legen Eier."],
      ["Woher kommt Honig?", "von der Biene", ["von der Kuh", "vom Huhn", "vom Fisch"], "Tiere", "Bienen machen Honig."],
      ["Woher kommt Wolle?", "vom Schaf", ["von der Kuh", "vom Huhn", "vom Fisch"], "Tiere", "Schafe geben Wolle."],
      ["Was macht man aus Wolle?", "warme Kleidung", ["Glas", "Metall", "Stein"], "Tiere", "Aus Wolle macht man Pullover und Mützen."],
      ["Was ist ein Pullover?", "ein warmes Kleidungsstück", ["ein Schuh", "ein Hut", "eine Hose"], "Alltag", "Ein Pullover hält warm."],
      ["Was ziehst du an die Füße?", "Schuhe und Socken", ["Handschuhe", "eine Mütze", "einen Schal"], "Alltag", "Schuhe und Socken kommen an die Füße."],
      ["Was ziehst du an die Hände, wenn es kalt ist?", "Handschuhe", ["Schuhe", "Socken", "eine Hose"], "Alltag", "Handschuhe halten die Hände warm."],
      ["Was setzt du auf den Kopf, wenn es kalt ist?", "eine Mütze", ["Schuhe", "Handschuhe", "Socken"], "Alltag", "Eine Mütze hält den Kopf warm."],
      ["Was wickelst du um den Hals, wenn es kalt ist?", "einen Schal", ["Schuhe", "Handschuhe", "Socken"], "Alltag", "Ein Schal hält den Hals warm."],
      ["Was ziehst du an, wenn es regnet?", "eine Regenjacke und Gummistiefel", ["Sandalen", "kurze Hose", "Badeanzug"], "Wetter", "Regenjacke und Gummistiefel halten trocken."],
      ["Was sind Gummistiefel?", "wasserdichte Stiefel", ["leichte Sandalen", "Hausschuhe", "Sportschuhe"], "Wetter", "Gummistiefel sind wasserdicht."],
      ["Was ist ein Regenschirm?", "ein Schirm gegen Regen", ["ein Hut", "ein Schuh", "eine Jacke"], "Wetter", "Der Regenschirm schützt vor Regen."],
      ["Was ist eine Pfütze?", "eine kleine Wasserlache nach dem Regen", ["ein See", "ein Meer", "ein Fluss"], "Wetter", "Pfützen entstehen nach dem Regen."],
      ["Was machst du mit nassen Kleidern?", "zum Trocknen aufhängen", ["nass lassen", "in den Schrank legen", "anziehen und so lassen"], "Alltag", "Nasse Kleider hängt man zum Trocknen auf."],
      ["Was ist Wäsche?", "Kleidung, die gewaschen wird", ["Geschirr", "Bücher", "Spielzeug"], "Alltag", "Wäsche ist Kleidung zum Waschen."],
      ["Womit wäscht man Wäsche?", "mit einer Waschmaschine", ["mit einem Staubsauger", "mit einem Kühlschrank", "mit einem Herd"], "Alltag", "Die Waschmaschine wäscht Wäsche."],
      ["Womit saugt man Staub?", "mit einem Staubsauger", ["mit einer Waschmaschine", "mit einem Kühlschrank", "mit einem Herd"], "Alltag", "Der Staubsauger saugt Staub."],
      ["Womit hält man Lebensmittel kalt?", "mit einem Kühlschrank", ["mit einem Herd", "mit einem Staubsauger", "mit einer Waschmaschine"], "Alltag", "Der Kühlschrank hält Lebensmittel kalt."],
      ["Womit kocht man Essen?", "mit einem Herd", ["mit einem Kühlschrank", "mit einem Staubsauger", "mit einer Waschmaschine"], "Alltag", "Auf dem Herd kocht man."],
      ["Was ist gefährlich am Herd?", "die Hitze", ["die Farbe", "die Form", "der Griff aus Plastik wenn er kalt ist"], "Sicherheit", "Der Herd kann sehr heiß werden."],
      ["Was machst du, wenn etwas heiß ist?", "nicht anfassen und einen Erwachsenen fragen", ["sofort anfassen", "daran lecken", "es werfen"], "Sicherheit", "Heiße Dinge nicht anfassen."],
      ["Was ist ein Messer?", "ein Werkzeug zum Schneiden", ["ein Löffel", "eine Gabel", "ein Teller"], "Sicherheit", "Messer sind scharf. Kinder benutzen sie vorsichtig mit Erwachsenen."],
      ["Darfst du mit einem scharfen Messer allein spielen?", "Nein", ["Ja", "Ja, wenn es klein ist", "Ja, wenn niemand schaut"], "Sicherheit", "Scharfe Messer sind gefährlich."],
      ["Was ist eine Gabel?", "ein Besteck zum Aufspießen", ["ein Messer", "ein Löffel", "ein Teller"], "Alltag", "Mit der Gabel spießt man Essen auf."],
      ["Was ist ein Löffel?", "ein Besteck zum Essen von Suppe", ["ein Messer", "eine Gabel", "ein Teller"], "Alltag", "Mit dem Löffel isst man Suppe."],
      ["Was ist ein Teller?", "Geschirr, auf dem Essen liegt", ["ein Becher", "eine Gabel", "ein Löffel"], "Alltag", "Auf dem Teller liegt das Essen."],
      ["Was ist ein Becher?", "ein Gefäß zum Trinken", ["ein Teller", "eine Gabel", "ein Löffel"], "Alltag", "Aus dem Becher trinkt man."],
      ["Was machst du nach dem Essen mit dem Geschirr?", "abräumen und spülen", ["stehen lassen", "auf den Boden stellen", "wegwerfen"], "Alltag", "Geschirr wird abgeräumt und gespült."],
      ["Was ist Ordnung?", "wenn Dinge an ihrem Platz sind", ["wenn alles durcheinander liegt", "wenn alles auf dem Boden liegt", "wenn nichts aufgeräumt ist"], "Alltag", "Ordnung heißt, Dinge haben ihren Platz."],
      ["Warum ist Ordnung gut?", "weil man Dinge wiederfindet", ["weil man Dinge verliert", "weil es unordentlich wird", "ohne Grund"], "Alltag", "In Ordnung findet man Dinge wieder."],
      ["Was machst du mit deinem Zimmer?", "aufräumen", ["alles liegen lassen", "Sachen werfen", "nichts"], "Alltag", "Das Zimmer räumt man auf."],
      ["Was ist ein Regal?", "ein Möbelstück für Bücher und Dinge", ["ein Stuhl", "ein Bett", "ein Tisch"], "Alltag", "Im Regal stehen Bücher und Dinge."],
      ["Was ist ein Bett?", "ein Möbelstück zum Schlafen", ["ein Stuhl", "ein Tisch", "ein Regal"], "Alltag", "Im Bett schläft man."],
      ["Was ist ein Stuhl?", "ein Möbelstück zum Sitzen", ["ein Bett", "ein Tisch", "ein Regal"], "Alltag", "Auf dem Stuhl sitzt man."],
      ["Was ist ein Tisch?", "ein Möbelstück, an dem man isst oder arbeitet", ["ein Bett", "ein Stuhl", "ein Regal"], "Alltag", "Am Tisch isst oder arbeitet man."],
      ["Was ist ein Fenster?", "eine Öffnung mit Glas, durch die Licht kommt", ["eine Tür", "eine Wand", "ein Boden"], "Alltag", "Durch das Fenster kommt Licht."],
      ["Was ist eine Tür?", "eine Öffnung, durch die man geht", ["ein Fenster", "eine Wand", "ein Boden"], "Alltag", "Durch die Tür geht man."],
      ["Was machst du mit der Tür, wenn es kalt ist?", "schließen", ["offen lassen", "aufreißen", "nichts"], "Alltag", "Die Tür schließt man, damit es warm bleibt."],
      ["Was machst du mit dem Fenster, um frische Luft zu bekommen?", "öffnen und lüften", ["geschlossen lassen", "zukleben", "nichts"], "Gesundheit", "Lüften bringt frische Luft."],
      ["Warum lüftet man?", "damit frische Luft hereinkommt", ["damit es stickig wird", "damit es staubig wird", "ohne Grund"], "Gesundheit", "Frische Luft ist gesund."],
      ["Was ist frische Luft?", "saubere Luft von draußen", ["verbrauchte Luft", "Rauch", "Staub"], "Gesundheit", "Frische Luft ist gut zum Atmen."],
      ["Was ist Rauch?", "etwas, das beim Brennen entsteht und ungesund ist", ["frische Luft", "Wasser", "Dampf aus sauberem Wasser nur"], "Gesundheit", "Rauch ist ungesund."],
      ["Was machst du, wenn es raucht?", "hinausgehen und einen Erwachsenen holen", ["einatmen", "bleiben", "spielen"], "Sicherheit", "Bei Rauch geht man hinaus."],
      ["Was ist ein Rauchmelder?", "ein Gerät, das bei Rauch Alarm gibt", ["eine Uhr", "ein Thermometer", "eine Lampe"], "Sicherheit", "Der Rauchmelder warnt bei Rauch."],
      ["Was machst du, wenn der Rauchmelder piept?", "einem Erwachsenen Bescheid sagen und hinausgehen", ["ihn ausschalten und weiterschlafen", "dich verstecken", "weiterspielen"], "Sicherheit", "Bei Alarm geht man hinaus."],
      ["Wer hilft bei einem Brand?", "die Feuerwehr", ["die Post", "die Bäckerei", "der Zoo"], "Sicherheit", "Die Feuerwehr hilft bei Bränden."],
      ["Welche Farbe hat ein Feuerwehrauto oft?", "Rot", ["Blau", "Grün", "Gelb"], "Sicherheit", "Feuerwehrautos sind oft rot."],
      ["Welche Farbe hat ein Polizeiauto oft?", "Blau und Silber oder Grün und Weiß", ["nur Rot", "nur Gelb", "nur Rosa"], "Sicherheit", "Polizeiautos sind oft blau oder grün."],
      ["Was ist ein Martinshorn?", "das laute Signal von Feuerwehr, Polizei oder Rettungsdienst", ["ein Musikinstrument", "eine Türklingel", "ein Wecker"], "Sicherheit", "Das Martinshorn zeigt, dass Hilfe unterwegs ist."],
      ["Was machst du, wenn ein Einsatzfahrzeug mit Martinshorn kommt?", "Platz machen und vorsichtig sein", ["davor laufen", "stehen bleiben auf der Straße", "hinterherlaufen"], "Sicherheit", "Einsatzfahrzeuge brauchen freie Bahn."],
      ["Was ist die Polizei?", "Menschen, die für Sicherheit sorgen", ["Menschen, die Brot backen", "Menschen, die Bus fahren", "Menschen, die Häuser bauen"], "Sicherheit", "Die Polizei sorgt für Sicherheit."],
      ["Was ist ein Polizist?", "jemand, der bei der Polizei arbeitet", ["ein Bäcker", "ein Busfahrer", "ein Lehrer"], "Sicherheit", "Polizisten arbeiten bei der Polizei."],
      ["Wann rufst du die Polizei?", "wenn etwas Gefährliches passiert oder jemand Hilfe braucht", ["zum Spielen", "zum Plaudern", "aus Langeweile"], "Sicherheit", "Die Polizei ruft man bei Gefahr."],
      ["Was ist ein Notfall?", "wenn schnell Hilfe gebraucht wird", ["wenn man spielt", "wenn man isst", "wenn man schläft"], "Sicherheit", "Im Notfall braucht man schnell Hilfe."],
      ["Was sagst du beim Notruf zuerst?", "was passiert ist und wo", ["deinen Lieblingsfilm", "einen Witz", "nichts"], "Sicherheit", "Beim Notruf sagst du, was passiert ist und wo."],
      ["Legst du beim Notruf sofort auf?", "Nein, du wartest, bis man dir sagt, dass du auflegen darfst", ["Ja", "Ja, sofort", "Ja, nach einem Wort"], "Sicherheit", "Beim Notruf wartest du auf Fragen."],
      ["Was ist wichtig, wenn du Hilfe holst?", "ruhig bleiben und genau sagen, was los ist", ["schreien und weglaufen", "nichts sagen", "lachen"], "Sicherheit", "Ruhig und genau erklären hilft."],
      ["Wer ist ein Erwachsener, dem du vertrauen kannst?", "Eltern, Lehrer oder andere bekannte Erwachsene", ["jeder Fremde", "jemand, den du nicht kennst", "niemand"], "Sicherheit", "Vertraute Erwachsene können helfen."],
      ["Was machst du, wenn ein Fremder dich anspricht und du unsicher bist?", "Nein sagen und zu einem vertrauten Erwachsenen gehen", ["mitgehen", "einsteigen", "mitkommen"], "Sicherheit", "Du darfst Nein sagen."],
      ["Darfst du Nein sagen, wenn dir etwas unangenehm ist?", "Ja", ["Nein", "Nur manchmal", "Nur zu Hause"], "Sicherheit", "Du darfst Nein sagen."],
      ["Was ist dein Körper?", "er gehört dir", ["er gehört anderen", "er gehört niemandem", "er gehört Fremden"], "Körper", "Dein Körper gehört dir."],
      ["Was machst du, wenn dich jemand anfasst und du das nicht möchtest?", "Nein sagen und einem vertrauten Erwachsenen erzählen", ["nichts sagen", "es geheim halten", "wegschauen"], "Körper", "Du darfst Nein sagen und Hilfe holen."],
      ["Was ist ein Geheimnis, das wehtut?", "etwas, das du einem vertrauten Erwachsenen erzählen solltest", ["etwas, das du immer für dich behalten musst", "etwas Gutes", "ein Spiel"], "Körper", "Geheimnisse, die wehtun, darf man erzählen."],
      ["Wer kann dir helfen, wenn du ein Problem hast?", "Eltern, Lehrer oder andere vertraute Erwachsene", ["niemand", "nur Fremde", "nur der Fernseher"], "Miteinander", "Vertraute Erwachsene helfen."],
      ["Was ist Vertrauen?", "wenn du dich auf jemanden verlassen kannst", ["wenn du Angst hast", "wenn du misstrauisch bist", "wenn du allein bist"], "Miteinander", "Vertrauen heißt, sich auf jemanden verlassen."],
      ["Was ist Hilfe?", "wenn jemand dir beisteht", ["wenn jemand dich allein lässt", "wenn jemand dich ärgert", "wenn jemand weggeht"], "Miteinander", "Hilfe heißt beistehen."],
      ["Was machst du, wenn jemand Hilfe braucht?", "helfen oder einen Erwachsenen holen", ["wegschauen", "auslachen", "weglaufen"], "Miteinander", "Helfen ist gut."],
      ["Was ist Teilen?", "etwas mit anderen gemeinsam nutzen", ["alles für sich behalten", "etwas wegnehmen", "etwas verstecken"], "Miteinander", "Teilen heißt gemeinsam nutzen."],
      ["Was ist Zusammenarbeiten?", "gemeinsam etwas schaffen", ["allein alles machen und andere ausschließen", "streiten", "gegeneinander arbeiten"], "Miteinander", "Zusammenarbeiten heißt gemeinsam etwas schaffen."],
      ["Was ist eine Gruppe?", "mehrere Menschen zusammen", ["nur ein Mensch", "ein Gegenstand", "ein Tier allein"], "Miteinander", "Eine Gruppe sind mehrere Menschen."],
      ["Was ist eine Klasse?", "die Kinder, die zusammen lernen", ["nur ein Kind", "nur die Lehrerin", "nur der Schulhof"], "Schule", "Die Klasse sind die Kinder, die zusammen lernen."],
      ["Was ist ein Klassenkamerad?", "ein Kind aus deiner Klasse", ["ein Lehrer", "ein Elternteil", "ein Fremder"], "Schule", "Klassenkameraden lernen mit dir."],
      ["Was machst du mit einem Klassenkameraden?", "zusammen lernen und spielen", ["ihn ausgrenzen", "ihn ärgern", "ihn auslachen"], "Schule", "Klassenkameraden lernen und spielen zusammen."],
      ["Was ist ein Pausenspiel?", "ein Spiel in der Pause", ["eine Hausaufgabe", "eine Prüfung", "ein Unterricht"], "Schule", "In der Pause kann man spielen."],
      ["Was ist Fangen?", "ein Spiel, bei dem man einander fängt", ["ein Spiel mit Karten nur", "ein Spiel mit Würfeln nur", "ein Spiel am Tisch nur"], "Schule", "Fangen ist ein Laufspiel."],
      ["Was ist Verstecken?", "ein Spiel, bei dem man sich versteckt", ["ein Spiel mit Karten", "ein Spiel mit Würfeln", "ein Spiel am Tisch"], "Schule", "Beim Verstecken sucht man die anderen."],
      ["Was ist ein Ballspiel?", "ein Spiel mit einem Ball", ["ein Spiel ohne Ball", "ein Spiel mit Karten", "ein Spiel mit Würfeln"], "Schule", "Beim Ballspiel spielt man mit einem Ball."],
      ["Was ist fair spielen?", "sich an die Regeln halten", ["schummeln", "andere ausschließen", "die Regeln brechen"], "Miteinander", "Fair spielen heißt, sich an die Regeln halten."],
      ["Was ist Schummeln?", "gegen die Regeln spielen", ["fair spielen", "die Regeln einhalten", "ehrlich sein"], "Miteinander", "Schummeln ist unfair."],
      ["Was machst du, wenn du ein Spiel verlierst?", "dem anderen gratulieren und es sportlich nehmen", ["wütend werden und schreien", "das Spiel kaputt machen", "beleidigt weggehen und schimpfen"], "Miteinander", "Verlieren gehört zum Spielen."],
      ["Was machst du, wenn du ein Spiel gewinnst?", "dich freuen und fair bleiben", ["andere auslachen", "angeben und ärgern", "den anderen beleidigen"], "Miteinander", "Auch beim Gewinnen bleibt man fair."],
      ["Was ist Gewinnen?", "wenn man ein Spiel gewinnt", ["wenn man verliert", "wenn man aufhört", "wenn man nicht mitspielt"], "Miteinander", "Gewinnen heißt, das Spiel zu gewinnen."],
      ["Was ist Verlieren?", "wenn man ein Spiel nicht gewinnt", ["wenn man gewinnt", "wenn man aufhört", "wenn man nicht mitspielt"], "Miteinander", "Verlieren gehört dazu."],
      ["Was ist ein Spielregel?", "eine Regel, wie man spielt", ["eine Hausaufgabe", "ein Pausenbrot", "ein Stundenplan"], "Miteinander", "Spielregeln sagen, wie man spielt."],
      ["Warum gibt es Regeln?", "damit alle gut miteinander auskommen", ["damit es Streit gibt", "damit einer alles darf", "ohne Grund"], "Miteinander", "Regeln helfen allen."],
      ["Was ist eine Klassenregel?", "eine Regel für die Klasse", ["eine Spielregel nur zu Hause", "eine Verkehrsregel nur", "eine Kochregel"], "Schule", "Klassenregeln gelten in der Klasse."],
      ["Was machst du, wenn du eine Regel nicht kennst?", "fragen", ["einfach machen, was du willst", "die Regel brechen", "nichts sagen und raten"], "Schule", "Fragen hilft."],
      ["Was ist ein Versprechen?", "wenn man sagt, dass man etwas tun wird", ["wenn man etwas vergisst", "wenn man etwas bricht", "wenn man etwas versteckt"], "Miteinander", "Ein Versprechen hält man."],
      ["Was machst du mit einem Versprechen?", "es halten", ["es brechen", "es vergessen", "es nicht ernst nehmen"], "Miteinander", "Versprechen hält man."],
      ["Was ist Ehrlichkeit?", "die Wahrheit sagen", ["lügen", "schummeln", "etwas verheimlichen"], "Miteinander", "Ehrlich sein heißt, die Wahrheit sagen."],
      ["Was ist eine Lüge?", "wenn man nicht die Wahrheit sagt", ["wenn man ehrlich ist", "wenn man die Wahrheit sagt", "wenn man fair ist"], "Miteinander", "Eine Lüge ist nicht die Wahrheit."],
      ["Warum ist Ehrlichkeit wichtig?", "weil andere dir dann vertrauen", ["weil andere dir dann nicht vertrauen", "weil es Streit gibt", "ohne Grund"], "Miteinander", "Ehrlichkeit schafft Vertrauen."],
      ["Was ist Mut?", "wenn man etwas tut, obwohl man Angst hat", ["wenn man wegläuft", "wenn man sich versteckt", "wenn man nichts tut"], "Gefühle", "Mut heißt, etwas zu tun, auch wenn man Angst hat."],
      ["Was ist Geduld?", "wenn man warten kann", ["wenn man drängelt", "wenn man schreit", "wenn man sofort alles will"], "Miteinander", "Geduld heißt warten können."],
      ["Was machst du, wenn du warten musst?", "geduldig sein", ["drängeln", "schreien", "vordrängeln"], "Miteinander", "Warten gehört manchmal dazu."],
      ["Was ist Drängeln?", "sich vorschieben", ["warten", "hinten anstellen", "geduldig sein"], "Miteinander", "Drängeln ist unfair."],
      ["Was machst du in einer Schlange?", "hinten anstellen und warten", ["vordrängeln", "schubsen", "sich vorschieben"], "Miteinander", "In der Schlange stellt man sich hinten an."],
      ["Was ist eine Schlange beim Warten?", "Menschen, die hintereinander warten", ["ein Tier nur", "ein Spiel", "ein Tanz"], "Miteinander", "In einer Schlange wartet man hintereinander."],
      ["Was sagst du, wenn du an der Reihe bist?", "Danke, wenn jemand dich vorlässt", ["nichts", "Geh weg", "Schneller"], "Miteinander", "Höflichkeit hilft."],
      ["Was ist bitte?", "ein höfliches Wort, wenn man etwas möchte", ["ein Schimpfwort", "ein Befehl", "ein Ausruf"], "Miteinander", "Bitte ist höflich."],
      ["Was ist danke?", "ein höfliches Wort, wenn man etwas bekommen hat", ["ein Schimpfwort", "ein Befehl", "ein Ausruf"], "Miteinander", "Danke ist höflich."],
      ["Was ist Entschuldigung?", "ein Wort, wenn einem etwas leidtut", ["ein Schimpfwort", "ein Befehl", "ein Ausruf"], "Miteinander", "Entschuldigung sagt man, wenn einem etwas leidtut."],
      ["Was ist Guten Morgen?", "eine Begrüßung am Morgen", ["eine Verabschiedung", "ein Wunsch zum Schlafen", "ein Dank"], "Miteinander", "Guten Morgen sagt man am Morgen."],
      ["Was ist Gute Nacht?", "ein Wunsch vor dem Schlafen", ["eine Begrüßung am Morgen", "ein Dank", "ein Bitte"], "Miteinander", "Gute Nacht sagt man vor dem Schlafen."],
      ["Was ist Auf Wiedersehen?", "eine Verabschiedung", ["eine Begrüßung", "ein Dank", "ein Bitte"], "Miteinander", "Auf Wiedersehen sagt man beim Gehen."],
      ["Was ist Hallo?", "eine Begrüßung", ["eine Verabschiedung", "ein Dank", "ein Bitte"], "Miteinander", "Hallo ist eine Begrüßung."],
      ["Was ist Tschüss?", "eine Verabschiedung", ["eine Begrüßung", "ein Dank", "ein Bitte"], "Miteinander", "Tschüss sagt man beim Gehen."],
      ["Wie begrüßt du jemanden am Abend?", "Guten Abend", ["Guten Morgen", "Gute Nacht", "Auf Wiedersehen"], "Miteinander", "Am Abend sagt man Guten Abend."],
      ["Wie begrüßt du jemanden am Tag?", "Guten Tag", ["Gute Nacht", "Auf Wiedersehen", "Tschüss"], "Miteinander", "Am Tag sagt man Guten Tag."],
      ["Was ist ein Name?", "wie jemand heißt", ["wo jemand wohnt", "wie alt jemand ist", "was jemand isst"], "Ich", "Der Name sagt, wie jemand heißt."],
      ["Was fragst du, wenn du wissen willst, wie jemand heißt?", "Wie heißt du?", ["Wie alt bist du?", "Wo wohnst du?", "Was isst du?"], "Ich", "Wie heißt du? fragt nach dem Namen."],
      ["Was antwortest du auf „Wie heißt du?“", "Ich heiße …", ["Ich bin … Jahre alt.", "Ich wohne …", "Ich esse …"], "Ich", "Man sagt seinen Namen."],
      ["Was fragst du, wenn du wissen willst, wie alt jemand ist?", "Wie alt bist du?", ["Wie heißt du?", "Wo wohnst du?", "Was isst du?"], "Ich", "Wie alt bist du? fragt nach dem Alter."],
      ["Was ist dein Alter?", "wie viele Jahre du alt bist", ["wie du heißt", "wo du wohnst", "was du isst"], "Ich", "Das Alter sagt, wie viele Jahre man alt ist."],
      ["Was ist dein Wohnort?", "der Ort, an dem du wohnst", ["dein Name", "dein Alter", "dein Lieblingsessen"], "Ich", "Der Wohnort ist, wo du wohnst."],
      ["Was ist ein Lieblingsessen?", "das Essen, das du am liebsten magst", ["das Essen, das du nicht magst", "ein Getränk nur", "ein Spiel"], "Ich", "Das Lieblingsessen mag man am liebsten."],
      ["Was ist ein Hobby?", "etwas, das du gern in deiner Freizeit machst", ["eine Hausaufgabe", "eine Pflicht", "eine Strafe"], "Ich", "Ein Hobby macht man gern."],
      ["Was ist Freizeit?", "Zeit, in der du tun kannst, was dir Freude macht", ["Unterricht", "Hausaufgaben", "Schlaf"], "Ich", "Freizeit ist freie Zeit."],
      ["Was machst du gern in deiner Freizeit?", "spielen, lesen oder Sport", ["nur Hausaufgaben", "nur Prüfungen", "nur aufräumen"], "Ich", "In der Freizeit macht man, was Freude macht."],
      ["Was ist Lesen?", "Buchstaben und Wörter verstehen", ["nur Bilder anschauen", "nur schreiben", "nur rechnen"], "Schule", "Beim Lesen versteht man Wörter."],
      ["Was ist Schreiben?", "Buchstaben und Wörter aufschreiben", ["nur lesen", "nur rechnen", "nur malen"], "Schule", "Beim Schreiben schreibt man Wörter."],
      ["Was ist Rechnen?", "mit Zahlen arbeiten", ["nur lesen", "nur schreiben", "nur malen"], "Schule", "Beim Rechnen arbeitet man mit Zahlen."],
      ["Was ist Malen?", "mit Farben Bilder machen", ["nur lesen", "nur rechnen", "nur schreiben"], "Schule", "Beim Malen macht man Bilder."],
      ["Was ist Singen?", "mit der Stimme Musik machen", ["nur lesen", "nur rechnen", "nur schreiben"], "Schule", "Beim Singen macht man Musik mit der Stimme."],
      ["Was ist Turnen?", "Bewegung und Übungen", ["nur sitzen", "nur lesen", "nur schreiben"], "Schule", "Beim Turnen bewegt man sich."],
      ["Was ist Basteln?", "etwas mit Papier, Kleber und Material gestalten", ["nur lesen", "nur rechnen", "nur schreiben"], "Schule", "Beim Basteln gestaltet man etwas."],
      ["Was brauchst du zum Basteln?", "Papier, Schere und Kleber", ["nur einen Ball", "nur einen Löffel", "nur einen Schuh"], "Schule", "Zum Basteln braucht man Material."],
      ["Was ist Kleber?", "etwas, das Dinge zusammenhält", ["etwas, das Dinge trennt", "etwas, das Dinge färbt", "etwas, das Dinge schneidet"], "Schule", "Kleber hält Dinge zusammen."],
      ["Was ist eine Schere?", "ein Werkzeug zum Schneiden", ["ein Kleber", "ein Stift", "ein Lineal"], "Schule", "Mit der Schere schneidet man."],
      ["Wie gibst du eine Schere weiter?", "mit dem Griff zuerst", ["mit der Spitze zuerst", "werfen", "fallen lassen"], "Sicherheit", "Eine Schere gibt man mit dem Griff weiter."],
      ["Was machst du mit einer Schere beim Gehen?", "sie geschlossen tragen", ["offen tragen", "damit herumfuchteln", "damit rennen"], "Sicherheit", "Eine Schere trägt man geschlossen."],
      ["Was ist Papier?", "ein Material zum Schreiben und Basteln", ["ein Metall", "ein Glas", "ein Stein"], "Schule", "Auf Papier schreibt man."],
      ["Woraus wird Papier gemacht?", "aus Holz", ["aus Glas", "aus Metall", "aus Stein"], "Umwelt", "Papier wird aus Holz gemacht."],
      ["Warum soll man Papier sparen?", "weil dafür Bäume gebraucht werden", ["weil Papier aus Glas ist", "weil Papier nichts wert ist", "ohne Grund"], "Umwelt", "Papier sparen schützt Bäume."],
      ["Was ist ein Baum für die Umwelt?", "wichtig, weil er Sauerstoff gibt", ["unnötig", "schädlich", "nur Dekoration"], "Umwelt", "Bäume geben Sauerstoff."],
      ["Was geben Bäume an die Luft ab?", "Sauerstoff", ["Rauch", "Staub", "Abgas"], "Umwelt", "Bäume geben Sauerstoff ab."],
      ["Was brauchen Menschen zum Atmen?", "Sauerstoff", ["Rauch", "Staub", "Abgas"], "Körper", "Menschen brauchen Sauerstoff."],
      ["Was ist Sauerstoff?", "ein Teil der Luft, den wir zum Atmen brauchen", ["Wasser", "Sand", "Stein"], "Körper", "Sauerstoff ist in der Luft."],
      ["Was ist Luft?", "das, was wir atmen", ["Wasser", "Sand", "Stein"], "Körper", "Wir atmen Luft."],
      ["Kann man Luft sehen?", "Nein, meistens nicht", ["Ja, immer", "Ja, wenn sie blau ist", "Ja, wenn sie warm ist"], "Umwelt", "Luft kann man meistens nicht sehen."],
      ["Kann man Wind spüren?", "Ja", ["Nein", "Nur im Wasser", "Nur unter der Erde"], "Wetter", "Wind kann man spüren."],
      ["Was bewegt der Wind?", "Blätter, Wolken und Windräder", ["Steine", "Häuser", "Berge"], "Wetter", "Wind bewegt leichte Dinge."],
      ["Was ist eine Wolke?", "viele kleine Wassertröpfchen am Himmel", ["ein Stein", "ein Vogel", "Rauch"], "Wetter", "Wolken bestehen aus Wassertröpfchen."],
      ["Was fällt aus Wolken?", "Regen oder Schnee", ["Steine", "Sand", "Blätter"], "Wetter", "Aus Wolken kann Regen oder Schnee fallen."],
      ["Was ist Regen?", "Wasser, das aus Wolken fällt", ["Schnee", "Hagel", "Nebel"], "Wetter", "Regen ist Wasser aus Wolken."],
      ["Was ist Schnee?", "gefrorenes Wasser, das als Flocken fällt", ["Regen", "Hagel", "Nebel"], "Wetter", "Schnee fällt als Flocken."],
      ["Was ist Hagel?", "Eiskörner, die vom Himmel fallen", ["Regen", "Schnee", "Nebel"], "Wetter", "Hagel sind Eiskörner."],
      ["Was ist Tau?", "Wassertropfen am Morgen auf Pflanzen", ["Schnee", "Hagel", "Nebel"], "Wetter", "Tau sind Tropfen am Morgen."],
      ["Was ist Frost?", "wenn es so kalt ist, dass Wasser gefriert", ["wenn es heiß ist", "wenn es regnet", "wenn es windig ist"], "Wetter", "Bei Frost gefriert Wasser."],
      ["Was ist Hitze?", "wenn es sehr warm ist", ["wenn es kalt ist", "wenn es friert", "wenn es schneit"], "Wetter", "Hitze heißt sehr warm."],
      ["Was ist Kälte?", "wenn es kalt ist", ["wenn es heiß ist", "wenn es warm ist", "wenn die Sonne brennt"], "Wetter", "Kälte heißt kalt."],
      ["Was misst ein Thermometer?", "die Temperatur", ["die Uhrzeit", "das Gewicht", "die Länge"], "Wetter", "Das Thermometer misst die Temperatur."],
      ["Was misst eine Uhr?", "die Zeit", ["die Temperatur", "das Gewicht", "die Länge"], "Zeit", "Die Uhr misst die Zeit."],
      ["Was misst eine Waage?", "das Gewicht", ["die Zeit", "die Temperatur", "die Länge"], "Alltag", "Die Waage misst das Gewicht."],
      ["Was misst ein Lineal?", "die Länge", ["die Zeit", "die Temperatur", "das Gewicht"], "Alltag", "Das Lineal misst die Länge."],
      ["Was ist ein Meter?", "eine Einheit für die Länge", ["eine Einheit für die Zeit", "eine Einheit für das Gewicht", "eine Einheit für die Temperatur"], "Alltag", "Meter misst Länge."],
      ["Was ist ein Kilogramm?", "eine Einheit für das Gewicht", ["eine Einheit für die Länge", "eine Einheit für die Zeit", "eine Einheit für die Temperatur"], "Alltag", "Kilogramm misst Gewicht."],
      ["Was ist eine Stunde?", "eine Einheit für die Zeit", ["eine Einheit für die Länge", "eine Einheit für das Gewicht", "eine Einheit für die Temperatur"], "Zeit", "Stunde misst Zeit."],
      ["Wann frühstückst du meistens?", "am Morgen", ["in der Nacht", "am Abend", "am Mittag"], "Zeit", "Das Frühstück isst man am Morgen."],
      ["Wann gehst du meistens schlafen?", "am Abend", ["am Morgen", "am Vormittag", "am Mittag"], "Zeit", "Am Abend ist es Zeit zum Schlafen."],
      ["Wann isst du meistens zu Mittag?", "am Mittag", ["in der Nacht", "am Morgen", "am Abend"], "Zeit", "Das Mittagessen isst man am Mittag."],
      ["Wie viele Tage hat eine Woche?", "7", ["5", "12", "30"], "Zeit", "Eine Woche hat 7 Tage."],
      ["Wie viele Monate hat ein Jahr?", "12", ["7", "10", "24"], "Zeit", "Ein Jahr hat 12 Monate."],
      ["Welcher Wochentag kommt nach dem Dienstag?", "Mittwoch", ["Montag", "Donnerstag", "Freitag"], "Zeit", "Dienstag, Mittwoch, Donnerstag."],
      ["Welcher Wochentag kommt nach dem Mittwoch?", "Donnerstag", ["Dienstag", "Freitag", "Samstag"], "Zeit", "Mittwoch, Donnerstag, Freitag."],
      ["Welcher Wochentag kommt nach dem Donnerstag?", "Freitag", ["Mittwoch", "Samstag", "Sonntag"], "Zeit", "Donnerstag, Freitag, Samstag."],
      ["Welcher Wochentag kommt nach dem Samstag?", "Sonntag", ["Freitag", "Montag", "Dienstag"], "Zeit", "Samstag, Sonntag, Montag."],
      ["Welcher Wochentag kommt nach dem Sonntag?", "Montag", ["Samstag", "Dienstag", "Freitag"], "Zeit", "Sonntag, Montag, Dienstag."],
      ["Welcher Wochentag kommt vor dem Dienstag?", "Montag", ["Mittwoch", "Sonntag", "Freitag"], "Zeit", "Montag kommt vor Dienstag."],
      ["Welcher Wochentag kommt vor dem Freitag?", "Donnerstag", ["Samstag", "Mittwoch", "Sonntag"], "Zeit", "Donnerstag kommt vor Freitag."],
      ["Welcher Monat kommt nach dem Februar?", "März", ["Januar", "April", "Mai"], "Zeit", "Februar, März, April."],
      ["Welcher Monat kommt nach dem März?", "April", ["Februar", "Mai", "Juni"], "Zeit", "März, April, Mai."],
      ["Welcher Monat kommt nach dem April?", "Mai", ["März", "Juni", "Juli"], "Zeit", "April, Mai, Juni."],
      ["Welcher Monat kommt nach dem Mai?", "Juni", ["April", "Juli", "August"], "Zeit", "Mai, Juni, Juli."],
      ["Welcher Monat kommt nach dem Juni?", "Juli", ["Mai", "August", "September"], "Zeit", "Juni, Juli, August."],
      ["Welcher Monat kommt nach dem Juli?", "August", ["Juni", "September", "Oktober"], "Zeit", "Juli, August, September."],
      ["Welcher Monat kommt nach dem August?", "September", ["Juli", "Oktober", "November"], "Zeit", "August, September, Oktober."],
      ["Welcher Monat kommt nach dem September?", "Oktober", ["August", "November", "Dezember"], "Zeit", "September, Oktober, November."],
      ["Welcher Monat kommt nach dem Oktober?", "November", ["September", "Dezember", "Januar"], "Zeit", "Oktober, November, Dezember."],
      ["Welcher Monat kommt nach dem November?", "Dezember", ["Oktober", "Januar", "Februar"], "Zeit", "November, Dezember, Januar."],
      ["Welcher Monat kommt nach dem Dezember?", "Januar", ["November", "Februar", "März"], "Zeit", "Nach Dezember beginnt das neue Jahr mit Januar."],
      ["In welchem Monat ist oft der Frühling?", "April", ["Dezember", "Januar", "November"], "Jahreszeiten", "Im April ist Frühling."],
      ["In welchem Monat ist oft der Sommer?", "Juli", ["Dezember", "Januar", "Februar"], "Jahreszeiten", "Im Juli ist Sommer."],
      ["In welchem Monat ist oft der Herbst?", "Oktober", ["Juli", "Januar", "Mai"], "Jahreszeiten", "Im Oktober ist Herbst."],
      ["In welchem Monat ist oft der Winter?", "Januar", ["Juli", "August", "Juni"], "Jahreszeiten", "Im Januar ist Winter."],
      ["Welche Jahreszeit hat die längsten Tage?", "Sommer", ["Winter", "Herbst", "Frühling"], "Jahreszeiten", "Im Sommer sind die Tage lang."],
      ["Welche Jahreszeit hat die kürzesten Tage?", "Winter", ["Sommer", "Herbst", "Frühling"], "Jahreszeiten", "Im Winter sind die Tage kurz."],
      ["Was ist ein Tag?", "die Zeit von einem Morgen zum nächsten", ["eine Stunde", "eine Minute", "eine Woche"], "Zeit", "Ein Tag hat 24 Stunden."],
      ["Was ist eine Nacht?", "die dunkle Zeit des Tages", ["die helle Zeit", "der Mittag", "der Vormittag"], "Zeit", "In der Nacht ist es dunkel."],
      ["Was ist der Morgen?", "der Beginn des Tages", ["das Ende des Tages", "die Nacht", "der Abend"], "Zeit", "Am Morgen beginnt der Tag."],
      ["Was ist der Abend?", "das Ende des Tages", ["der Beginn des Tages", "der Morgen", "der Mittag"], "Zeit", "Am Abend endet der Tag."],
      ["Was ist der Mittag?", "die Mitte des Tages", ["der Morgen", "der Abend", "die Nacht"], "Zeit", "Am Mittag ist die Mitte des Tages."],
      ["Was isst man am Mittag?", "Mittagessen", ["Frühstück", "Abendessen", "Nachtisch um Mitternacht"], "Ernährung", "Am Mittag isst man Mittagessen."],
      ["Was trinkt man zum Frühstück oft?", "Milch, Tee oder Wasser", ["nur Limonade", "nur Cola", "nur Saft mit viel Zucker"], "Ernährung", "Zum Frühstück trinkt man oft Milch, Tee oder Wasser."],
      ["Was ist ein gesundes Getränk?", "Wasser", ["Cola", "Limonade", "Energydrink"], "Ernährung", "Wasser ist gesund."],
      ["Was ist ein ungesundes Getränk, wenn man viel davon trinkt?", "Limonade", ["Wasser", "ungesüßter Tee", "Milch"], "Ernährung", "Limonade hat viel Zucker."],
      ["Was ist Zucker?", "etwas Süßes", ["etwas Saures", "etwas Salziges", "etwas Bitteres"], "Ernährung", "Zucker schmeckt süß."],
      ["Was ist Salz?", "etwas Salziges", ["etwas Süßes", "etwas Saures", "etwas Bitteres"], "Ernährung", "Salz schmeckt salzig."],
      ["Was ist eine Zitrone?", "eine saure Frucht", ["eine süße Frucht", "ein salziges Gemüse", "ein bitteres Brot"], "Ernährung", "Zitronen sind sauer."],
      ["Was ist Schokolade?", "eine Süßigkeit", ["ein Gemüse", "ein Getreide", "ein Getränk"], "Ernährung", "Schokolade ist süß."],
      ["Was ist ein Bonbon?", "eine Süßigkeit", ["ein Gemüse", "ein Obst", "ein Getreide"], "Ernährung", "Bonbons sind süß."],
      ["Was ist besser für die Zähne: ein Apfel oder ein Bonbon?", "ein Apfel", ["ein Bonbon", "beides gleich", "keins"], "Zähne", "Ein Apfel ist besser für die Zähne als ein Bonbon."],
      ["Was machst du nach dem Essen von Süßigkeiten?", "Zähne putzen", ["nichts", "noch mehr Süßigkeiten essen", "nur den Mund ausspülen mit Limonade"], "Zähne", "Nach Süßigkeiten Zähne putzen."],
      ["Wie lange putzt man die Zähne ungefähr?", "etwa 2 bis 3 Minuten", ["5 Sekunden", "eine Stunde", "gar nicht"], "Zähne", "Zähne putzt man einige Minuten."],
      ["Was ist Zahnpasta?", "eine Paste zum Zähneputzen", ["eine Seife", "ein Shampoo", "eine Creme für die Hände"], "Zähne", "Zahnpasta ist zum Zähneputzen."],
      ["Was ist eine Zahnbürste?", "eine Bürste zum Zähneputzen", ["eine Haarbürste", "eine Kleiderbürste", "ein Kamm"], "Zähne", "Mit der Zahnbürste putzt man die Zähne."],
      ["Was ist Seife?", "etwas zum Waschen", ["etwas zum Essen", "etwas zum Trinken", "etwas zum Schreiben"], "Hygiene", "Mit Seife wäscht man sich."],
      ["Was ist ein Handtuch?", "ein Tuch zum Abtrocknen", ["ein Tuch zum Putzen der Zähne", "ein Tuch zum Schreiben", "ein Tuch zum Malen"], "Hygiene", "Mit dem Handtuch trocknet man sich ab."],
      ["Was ist Shampoo?", "etwas zum Haarewaschen", ["etwas zum Zähneputzen", "etwas zum Essen", "etwas zum Trinken"], "Hygiene", "Mit Shampoo wäscht man die Haare."],
      ["Wann duschst oder badest du?", "regelmäßig, damit du sauber bist", ["nie", "einmal im Jahr", "nur im Sommer"], "Hygiene", "Regelmäßiges Waschen hält sauber."],
      ["Was sind saubere Hände?", "Hände ohne Schmutz und Keime", ["schmutzige Hände", "klebrige Hände", "nasse Hände mit Sand"], "Hygiene", "Saubere Hände schützen vor Krankheiten."],
      ["Wann wäschst du dir die Hände nach dem Spielen draußen?", "wenn sie schmutzig sind und vor dem Essen", ["nie", "nur am Sonntag", "nur im Winter"], "Hygiene", "Nach dem Spielen und vor dem Essen Hände waschen."],
      ["Was ist ein Keim?", "etwas sehr Kleines, das krank machen kann", ["ein Spielzeug", "ein Stift", "ein Stein"], "Hygiene", "Keime kann man nicht sehen. Händewaschen hilft."],
      ["Was hilft gegen Keime an den Händen?", "Hände waschen mit Seife", ["Hände an der Hose abwischen", "nichts", "Hände in Sand stecken"], "Hygiene", "Seife hilft gegen Keime."],
      ["Was machst du, wenn du hustest oder niest?", "in die Armbeuge husten oder niesen", ["in die Hand und dann anderen die Hand geben", "anderen ins Gesicht", "nichts"], "Hygiene", "In die Armbeuge husten schützt andere."],
      ["Was ist ein Taschentuch?", "ein Tuch für die Nase", ["ein Tuch für die Hände", "ein Tuch für den Tisch", "ein Tuch für den Boden"], "Hygiene", "Ein Taschentuch ist für die Nase."],
      ["Wohin wirfst du ein benutztes Taschentuch?", "in den Mülleimer", ["auf den Boden", "in die Tasche für immer", "auf den Tisch"], "Hygiene", "Benutzte Taschentücher gehören in den Mülleimer."],
      ["Was machst du, wenn du krank bist und hustest?", "zu Hause bleiben", ["in die Schule gehen", "andere anhusten", "draußen spielen"], "Gesundheit", "Kranke Kinder bleiben zu Hause."],
      ["Was ist Fieber?", "wenn der Körper zu warm ist", ["wenn der Körper zu kalt ist", "wenn man Hunger hat", "wenn man Durst hat"], "Gesundheit", "Fieber heißt, der Körper ist zu warm."],
      ["Was misst man bei Fieber?", "die Temperatur", ["die Uhrzeit", "das Gewicht", "die Länge"], "Gesundheit", "Bei Fieber misst man die Temperatur."],
      ["Wer misst bei dir Fieber?", "ein Erwachsener", ["du allein mit einem Lineal", "niemand", "ein anderes Kind"], "Gesundheit", "Ein Erwachsener misst Fieber."],
      ["Was ist ein Arzt?", "jemand, der kranke Menschen behandelt", ["jemand, der Brot backt", "jemand, der Bus fährt", "jemand, der unterrichtet"], "Gesundheit", "Ärzte behandeln Kranke."],
      ["Was ist eine Ärztin?", "eine Frau, die kranke Menschen behandelt", ["eine Bäckerin", "eine Busfahrerin", "eine Lehrerin"], "Gesundheit", "Ärztinnen behandeln Kranke."],
      ["Was ist eine Praxis?", "ein Ort, an dem ein Arzt arbeitet", ["eine Bäckerei", "ein Bus", "eine Schule"], "Gesundheit", "In der Praxis arbeitet der Arzt."],
      ["Was ist ein Krankenhaus?", "ein Ort, an dem kranke Menschen behandelt werden", ["ein Supermarkt", "ein Kino", "ein Zoo"], "Gesundheit", "Im Krankenhaus werden Kranke behandelt."],
      ["Was ist eine Krankenschwester oder ein Pfleger?", "jemand, der im Krankenhaus hilft", ["ein Bäcker", "ein Busfahrer", "ein Lehrer"], "Gesundheit", "Pflegekräfte helfen im Krankenhaus."],
      ["Was ist ein Rezept vom Arzt?", "ein Zettel für Medikamente", ["ein Kochrezept", "ein Stundenplan", "ein Fahrplan"], "Gesundheit", "Mit dem Rezept holt man Medikamente."],
      ["Wo holt man Medikamente?", "in der Apotheke", ["in der Bäckerei", "im Spielzeugladen", "im Kino"], "Gesundheit", "Medikamente gibt es in der Apotheke."],
      ["Was ist ein Medikament?", "etwas, das bei Krankheit helfen kann", ["eine Süßigkeit", "ein Spielzeug", "ein Getränk"], "Gesundheit", "Medikamente können helfen, sind aber kein Spielzeug."],
      ["Darfst du Medikamente wie Bonbons essen?", "Nein", ["Ja", "Ja, wenn sie süß sind", "Ja, wenn sie bunt sind"], "Gesundheit", "Medikamente sind keine Bonbons."],
      ["Was ist gesund für den Körper?", "ausgewogen essen, sich bewegen und schlafen", ["nur Süßigkeiten", "nur sitzen", "nie schlafen"], "Gesundheit", "Gesund leben heißt ausgewogen essen, sich bewegen und schlafen."],
      ["Was ist ausgewogen essen?", "von allem etwas Gesundes essen", ["nur Süßigkeiten", "nur Chips", "nur Fleisch"], "Gesundheit", "Ausgewogen heißt, verschiedene gesunde Lebensmittel essen."],
      ["Was gehört zu einer gesunden Ernährung?", "Obst, Gemüse, Vollkorn und Wasser", ["nur Süßigkeiten", "nur Chips", "nur Limonade"], "Ernährung", "Obst, Gemüse, Vollkorn und Wasser sind gesund."],
      ["Was ist Obst?", "Früchte wie Apfel, Birne und Banane", ["Gemüse wie Karotte", "Brot", "Käse"], "Ernährung", "Obst sind Früchte."],
      ["Was ist Gemüse?", "Pflanzen wie Karotte, Gurke und Salat", ["Obst wie Apfel", "Brot", "Käse"], "Ernährung", "Gemüse sind Pflanzen wie Karotten."],
      ["Was ist eine Gurke?", "ein Gemüse", ["ein Obst", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Gurken sind Gemüse."],
      ["Was ist ein Salat?", "ein Gemüse", ["ein Obst", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Salat ist Gemüse."],
      ["Was ist eine Tomate?", "ein Gemüse", ["ein Getreide", "ein Milchprodukt", "ein Fleisch"], "Ernährung", "Tomaten zählt man zum Gemüse."],
      ["Was ist eine Paprika?", "ein Gemüse", ["ein Obst", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Paprika ist Gemüse."],
      ["Was ist ein Apfel?", "ein Obst", ["ein Gemüse", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Äpfel sind Obst."],
      ["Was ist eine Birne?", "ein Obst", ["ein Gemüse", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Birnen sind Obst."],
      ["Was ist eine Banane?", "ein Obst", ["ein Gemüse", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Bananen sind Obst."],
      ["Was ist eine Orange?", "ein Obst", ["ein Gemüse", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Orangen sind Obst."],
      ["Was ist eine Erdbeere?", "ein Obst", ["ein Gemüse", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Erdbeeren sind Obst."],
      ["Was ist Brot?", "ein Lebensmittel aus Mehl", ["ein Obst", "ein Gemüse", "ein Getränk"], "Ernährung", "Brot wird aus Mehl gebacken."],
      ["Was ist Käse?", "ein Milchprodukt", ["ein Obst", "ein Gemüse", "ein Getreide"], "Ernährung", "Käse wird aus Milch gemacht."],
      ["Was ist Joghurt?", "ein Milchprodukt", ["ein Obst", "ein Gemüse", "ein Getreide"], "Ernährung", "Joghurt wird aus Milch gemacht."],
      ["Was ist Milch?", "ein Getränk von der Kuh", ["ein Obst", "ein Gemüse", "ein Getreide"], "Ernährung", "Milch kommt von der Kuh."],
      ["Was ist Wasser?", "ein gesundes Getränk", ["ein Obst", "ein Gemüse", "ein Getreide"], "Ernährung", "Wasser ist gesund."],
      ["Was ist Tee?", "ein Getränk aus Blättern oder Kräutern", ["ein Obst", "ein Gemüse", "ein Getreide"], "Ernährung", "Tee wird aus Blättern oder Kräutern gemacht."],
      ["Was ist Saft?", "ein Getränk aus Obst", ["ein Gemüse", "ein Getreide", "ein Milchprodukt"], "Ernährung", "Saft wird aus Obst gemacht."],
      ["Was ist besser: Wasser oder Limonade?", "Wasser", ["Limonade", "beides gleich", "keins"], "Ernährung", "Wasser ist gesünder als Limonade."],
      ["Was ist ein Frühstück?", "die erste Mahlzeit am Tag", ["die Mahlzeit am Mittag", "die Mahlzeit am Abend", "ein Snack um Mitternacht"], "Ernährung", "Das Frühstück ist die erste Mahlzeit."],
      ["Was ist ein Mittagessen?", "die Mahlzeit am Mittag", ["die erste Mahlzeit", "die Mahlzeit am Abend", "ein Snack"], "Ernährung", "Das Mittagessen ist am Mittag."],
      ["Was ist ein Abendessen?", "die Mahlzeit am Abend", ["die erste Mahlzeit", "die Mahlzeit am Mittag", "ein Snack"], "Ernährung", "Das Abendessen ist am Abend."],
      ["Was ist eine Mahlzeit?", "eine Zeit, zu der man isst", ["eine Zeit zum Schlafen", "eine Zeit zum Spielen", "eine Zeit zum Lernen"], "Ernährung", "Eine Mahlzeit ist eine Essenszeit."],
      ["Was ist ein Snack?", "eine kleine Zwischenmahlzeit", ["eine große Mahlzeit", "ein Getränk nur", "ein Spiel"], "Ernährung", "Ein Snack ist eine kleine Zwischenmahlzeit."],
      ["Was ist ein gesunder Snack?", "Obst oder Gemüse", ["Chips", "Bonbons", "Schokolade"], "Ernährung", "Obst und Gemüse sind gesunde Snacks."],
      ["Was ist ein ungesunder Snack, wenn man viel davon isst?", "Chips", ["Apfel", "Karotte", "Gurke"], "Ernährung", "Chips sind nicht so gesund."],
      ["Was ist Hunger?", "das Gefühl, dass man essen möchte", ["das Gefühl, dass man trinken möchte", "das Gefühl, dass man schlafen möchte", "das Gefühl, dass man spielen möchte"], "Gesundheit", "Hunger heißt, man möchte essen."],
      ["Was ist Durst?", "das Gefühl, dass man trinken möchte", ["das Gefühl, dass man essen möchte", "das Gefühl, dass man schlafen möchte", "das Gefühl, dass man spielen möchte"], "Gesundheit", "Durst heißt, man möchte trinken."],
      ["Was ist satt?", "wenn man genug gegessen hat", ["wenn man Hunger hat", "wenn man Durst hat", "wenn man müde ist"], "Gesundheit", "Satt heißt, man hat genug gegessen."],
      ["Was machst du, wenn du satt bist?", "aufhören zu essen", ["weiter essen", "noch mehr essen", "alles aufessen, auch wenn es zu viel ist"], "Gesundheit", "Wenn man satt ist, hört man auf zu essen."],
      ["Was ist ein Bauchgefühl?", "wenn der Bauch dir etwas sagt, zum Beispiel Hunger", ["ein Gefühl in den Füßen", "ein Gefühl in den Haaren", "ein Gefühl in den Ohren"], "Körper", "Der Bauch kann Hunger oder ein komisches Gefühl zeigen."],
      ["Was machst du, wenn dir schlecht ist?", "einem Erwachsenen Bescheid sagen", ["nichts sagen", "weiter essen", "draußen rennen"], "Gesundheit", "Wenn dir schlecht ist, sag einem Erwachsenen Bescheid."],
      ["Was ist Übelkeit?", "wenn einem schlecht ist", ["wenn man Hunger hat", "wenn man Durst hat", "wenn man fröhlich ist"], "Gesundheit", "Übelkeit heißt, einem ist schlecht."],
      ["Was machst du, wenn du Bauchschmerzen hast?", "einem Erwachsenen Bescheid sagen", ["nichts sagen", "weiter toben", "Süßigkeiten essen"], "Gesundheit", "Bei Bauchschmerzen sag einem Erwachsenen Bescheid."],
      ["Was machst du, wenn du Kopfschmerzen hast?", "einem Erwachsenen Bescheid sagen und dich ausruhen", ["nichts sagen", "laut spielen", "draußen rennen"], "Gesundheit", "Bei Kopfschmerzen sag einem Erwachsenen Bescheid."],
      ["Was ist Ruhe?", "wenn es leise ist und man sich entspannt", ["wenn es laut ist", "wenn man rennt", "wenn man schreit"], "Gesundheit", "Ruhe hilft beim Erholen."],
      ["Was ist Entspannung?", "wenn der Körper zur Ruhe kommt", ["wenn der Körper rennt", "wenn der Körper schreit", "wenn der Körper tobt"], "Gesundheit", "Entspannung tut gut."],
      ["Was hilft beim Einschlafen?", "Ruhe und ein ruhiges Abendritual", ["lauter Lärm", "viel Bildschirm", "viel Toben"], "Gesundheit", "Ruhe hilft beim Einschlafen."],
      ["Was ist ein Abendritual?", "etwas, das man jeden Abend vor dem Schlafen macht", ["etwas, das man am Morgen macht", "etwas, das man in der Pause macht", "etwas, das man im Unterricht macht"], "Gesundheit", "Ein Abendritual kann Zähneputzen und eine Geschichte sein."],
      ["Was gehört zu einem guten Abendritual?", "Zähne putzen und eine Geschichte", ["laut toben", "viel fernsehen", "Süßigkeiten essen"], "Gesundheit", "Zähneputzen und eine Geschichte helfen beim Einschlafen."],
      ["Was ist eine Gutenachtgeschichte?", "eine Geschichte vor dem Schlafen", ["eine Geschichte am Morgen", "eine Geschichte in der Pause", "eine Geschichte im Unterricht"], "Gesundheit", "Eine Gutenachtgeschichte hört man vor dem Schlafen."],
      ["Was ist Schlaf?", "wenn der Körper ruht", ["wenn der Körper rennt", "wenn der Körper spielt", "wenn der Körper lernt"], "Gesundheit", "Im Schlaf ruht der Körper."],
      ["Warum brauchen Kinder Schlaf?", "damit sie wachsen und sich erholen", ["damit sie nichts lernen", "damit sie krank werden", "ohne Grund"], "Gesundheit", "Schlaf ist wichtig zum Wachsen und Erholen."],
      ["Was passiert, wenn man zu wenig schläft?", "man ist müde und kann sich schlechter konzentrieren", ["man ist fitter", "man lernt besser", "man ist fröhlicher"], "Gesundheit", "Zu wenig Schlaf macht müde."],
      ["Was ist Konzentration?", "wenn man seine Aufmerksamkeit auf etwas richtet", ["wenn man abgelenkt ist", "wenn man träumt", "wenn man schläft"], "Schule", "Konzentration heißt aufmerksam sein."],
      ["Was hilft beim Konzentrieren?", "Ruhe und genug Schlaf", ["Lärm", "Müdigkeit", "Ablenkung"], "Schule", "Ruhe und Schlaf helfen beim Konzentrieren."],
      ["Was ist Aufmerksamkeit?", "wenn man genau zuhört und hinschaut", ["wenn man weghört", "wenn man wegschaut", "wenn man abgelenkt ist"], "Schule", "Aufmerksamkeit heißt genau zuhören und hinschauen."],
      ["Was machst du, wenn die Lehrerin etwas erklärt?", "zuhören", ["dazwischenreden", "spielen", "weghören"], "Schule", "Zuhören hilft beim Lernen."],
      ["Was machst du, wenn du etwas nicht verstanden hast?", "nachfragen", ["nichts sagen", "raten", "aufgeben"], "Schule", "Nachfragen hilft."],
      ["Was ist eine Frage?", "etwas, das man wissen möchte", ["eine Antwort", "ein Befehl", "ein Ausruf"], "Schule", "Eine Frage möchte etwas wissen."],
      ["Was ist eine Antwort?", "das, was eine Frage beantwortet", ["eine neue Frage", "ein Befehl", "ein Ausruf"], "Schule", "Eine Antwort beantwortet eine Frage."],
      ["Was ist Lernen?", "neues Wissen und Können erwerben", ["etwas vergessen", "etwas verlieren", "etwas wegwerfen"], "Schule", "Lernen heißt, Neues zu erfahren und zu können."],
      ["Was ist Üben?", "etwas wiederholen, damit man es besser kann", ["etwas vergessen", "etwas aufgeben", "etwas weglegen"], "Schule", "Üben macht besser."],
      ["Warum ist Üben wichtig?", "weil man dadurch besser wird", ["weil man dadurch schlechter wird", "weil man dadurch vergisst", "ohne Grund"], "Schule", "Übung macht den Meister."],
      ["Was ist ein Fehler?", "etwas, das nicht richtig ist", ["etwas, das richtig ist", "etwas, das fertig ist", "etwas, das gut ist"], "Schule", "Aus Fehlern kann man lernen."],
      ["Was machst du mit einem Fehler?", "daraus lernen und es noch einmal versuchen", ["aufgeben", "das Heft wegwerfen", "traurig sein und nichts mehr tun"], "Schule", "Fehler helfen beim Lernen."],
      ["Was ist Mut beim Lernen?", "etwas Neues ausprobieren", ["nichts Neues versuchen", "aufgeben", "weglaufen"], "Schule", "Mut heißt, Neues auszuprobieren."],
      ["Was ist Stolz?", "wenn man sich über etwas freut, das man geschafft hat", ["wenn man traurig ist", "wenn man wütend ist", "wenn man Angst hat"], "Gefühle", "Stolz ist ein gutes Gefühl nach einer Leistung."],
      ["Was ist Freude?", "wenn man sich freut", ["wenn man traurig ist", "wenn man wütend ist", "wenn man Angst hat"], "Gefühle", "Freude ist ein schönes Gefühl."],
      ["Was ist Traurigkeit?", "wenn man traurig ist", ["wenn man sich freut", "wenn man lacht", "wenn man stolz ist"], "Gefühle", "Traurigkeit ist ein Gefühl."],
      ["Was ist Wut?", "wenn man sehr ärgerlich ist", ["wenn man sich freut", "wenn man traurig ist", "wenn man Angst hat"], "Gefühle", "Wut ist ein starkes Gefühl."],
      ["Was ist Angst?", "wenn man sich fürchtet", ["wenn man sich freut", "wenn man stolz ist", "wenn man lacht"], "Gefühle", "Angst ist ein Gefühl."],
      ["Was machst du mit Gefühlen?", "sie wahrnehmen und darüber sprechen", ["sie verstecken und nichts sagen", "andere schlagen", "weglaufen"], "Gefühle", "Über Gefühle sprechen hilft."],
      ["Darf man traurig sein?", "Ja, das ist in Ordnung", ["Nein", "Nur Erwachsene", "Nur am Wochenende"], "Gefühle", "Alle Gefühle dürfen sein."],
      ["Darf man wütend sein?", "Ja, aber man darf anderen nicht wehtun", ["Ja, und man darf schlagen", "Nein", "Nur wenn man schreit"], "Gefühle", "Wütend sein ist erlaubt, wehtun nicht."],
      ["Was machst du, wenn du wütend bist?", "durchatmen und darüber sprechen", ["schlagen", "treten", "Sachen kaputt machen"], "Gefühle", "Durchatmen und sprechen hilft."],
      ["Was ist Durchatmen?", "langsam ein- und ausatmen", ["schnell rennen", "schreien", "die Luft anhalten für immer"], "Gefühle", "Langsames Atmen beruhigt."],
      ["Was hilft, wenn du aufgeregt bist?", "ruhig atmen", ["noch aufgeregter werden", "schreien", "rennen"], "Gefühle", "Ruhiges Atmen hilft."],
      ["Was ist Aufregung?", "wenn man sehr gespannt oder nervös ist", ["wenn man ruhig ist", "wenn man schläft", "wenn man gelangweilt ist"], "Gefühle", "Aufregung ist ein Gefühl vor etwas Besonderem."],
      ["Was ist Langeweile?", "wenn man nichts Interessantes zu tun hat", ["wenn man viel Spaß hat", "wenn man aufgeregt ist", "wenn man fröhlich ist"], "Gefühle", "Langeweile heißt, man weiß nicht, was man tun soll."],
      ["Was machst du, wenn dir langweilig ist?", "dir etwas Schönes überlegen, zum Beispiel lesen oder spielen", ["andere ärgern", "Sachen kaputt machen", "nichts und schimpfen"], "Gefühle", "Man kann sich etwas Schönes überlegen."],
      ["Was ist ein Spiel?", "etwas, das man zum Spaß macht", ["eine Strafe", "eine Pflicht", "eine Prüfung"], "Freizeit", "Ein Spiel macht Spaß."],
      ["Was ist ein Buch?", "etwas zum Lesen", ["etwas zum Essen", "etwas zum Trinken", "etwas zum Anziehen"], "Freizeit", "Ein Buch liest man."],
      ["Was ist ein Bilderbuch?", "ein Buch mit vielen Bildern", ["ein Buch ohne Bilder", "ein Heft", "ein Block"], "Freizeit", "Ein Bilderbuch hat viele Bilder."],
      ["Was ist eine Geschichte?", "etwas, das erzählt wird", ["eine Zahl", "ein Bild ohne Worte", "ein Lied ohne Worte"], "Freizeit", "Eine Geschichte wird erzählt."],
      ["Was ist ein Märchen?", "eine erfundene Geschichte", ["eine Nachricht", "ein Bericht", "eine Anleitung"], "Freizeit", "Märchen sind erfundene Geschichten."],
      ["Was ist ein Lied?", "Musik mit Text", ["ein Bild", "eine Zahl", "ein Stein"], "Freizeit", "Ein Lied singt man."],
      ["Was ist ein Instrument?", "etwas, mit dem man Musik macht", ["etwas, mit dem man isst", "etwas, mit dem man schreibt", "etwas, mit dem man schläft"], "Freizeit", "Mit einem Instrument macht man Musik."],
      ["Was ist eine Trommel?", "ein Instrument, auf das man schlägt", ["ein Instrument, das man bläst", "ein Instrument mit Saiten", "ein Instrument mit Tasten"], "Freizeit", "Auf die Trommel schlägt man."],
      ["Was ist eine Flöte?", "ein Instrument, das man bläst", ["ein Instrument, auf das man schlägt", "ein Instrument mit Saiten", "ein Instrument mit Tasten"], "Freizeit", "Die Flöte bläst man."],
      ["Was ist ein Klavier?", "ein Instrument mit Tasten", ["ein Instrument, auf das man schlägt", "ein Instrument, das man bläst", "ein Instrument mit Saiten nur"], "Freizeit", "Das Klavier hat Tasten."],
      ["Was ist eine Gitarre?", "ein Instrument mit Saiten", ["ein Instrument, auf das man schlägt", "ein Instrument, das man bläst", "ein Instrument mit Tasten"], "Freizeit", "Die Gitarre hat Saiten."],
      ["Was ist Musik?", "Töne, die zusammenklingen", ["nur Stille", "nur Bilder", "nur Zahlen"], "Freizeit", "Musik besteht aus Tönen."],
      ["Was ist ein Ton?", "ein Klang", ["eine Farbe", "eine Zahl", "ein Geruch"], "Sinne", "Ein Ton ist ein Klang."],
      ["Was ist laut?", "wenn etwas stark klingt", ["wenn etwas leise ist", "wenn etwas still ist", "wenn nichts zu hören ist"], "Sinne", "Laut ist das Gegenteil von leise."],
      ["Was ist leise?", "wenn etwas schwach klingt", ["wenn etwas laut ist", "wenn etwas schreit", "wenn etwas dröhnt"], "Sinne", "Leise ist das Gegenteil von laut."],
      ["Was ist Stille?", "wenn nichts zu hören ist", ["wenn es laut ist", "wenn Musik spielt", "wenn jemand spricht"], "Sinne", "Stille heißt, es ist nichts zu hören."],
      ["Was ist ein Geräusch?", "etwas, das man hört", ["etwas, das man sieht", "etwas, das man riecht", "etwas, das man schmeckt"], "Sinne", "Ein Geräusch hört man."],
      ["Was ist ein Geruch?", "etwas, das man riecht", ["etwas, das man hört", "etwas, das man sieht", "etwas, das man schmeckt"], "Sinne", "Einen Geruch riecht man."],
      ["Was ist ein Geschmack?", "etwas, das man schmeckt", ["etwas, das man hört", "etwas, das man sieht", "etwas, das man riecht"], "Sinne", "Einen Geschmack schmeckt man."],
      ["Was ist eine Farbe?", "etwas, das man sieht", ["etwas, das man hört", "etwas, das man riecht", "etwas, das man schmeckt"], "Sinne", "Farben sieht man."],
      ["Welche Farbe hat Gras?", "grün", ["blau", "rot", "gelb"], "Sinne", "Gras ist grün."],
      ["Welche Farbe hat der Himmel bei schönem Wetter?", "blau", ["grün", "rot", "schwarz"], "Sinne", "Der Himmel ist oft blau."],
      ["Welche Farbe hat eine Tomate?", "rot", ["blau", "grün", "schwarz"], "Sinne", "Tomaten sind rot."],
      ["Welche Farbe hat eine Banane?", "gelb", ["blau", "rot", "schwarz"], "Sinne", "Bananen sind gelb."],
      ["Welche Farbe hat Schnee?", "weiß", ["schwarz", "grün", "rot"], "Sinne", "Schnee ist weiß."],
      ["Welche Farbe hat Kohle?", "schwarz", ["weiß", "gelb", "rosa"], "Sinne", "Kohle ist schwarz."],
      ["Welche Farbe hat eine Orange?", "orange", ["blau", "grün", "schwarz"], "Sinne", "Orangen sind orange."],
      ["Welche Farbe hat eine Zitrone?", "gelb", ["blau", "rot", "schwarz"], "Sinne", "Zitronen sind gelb."],
      ["Welche Farbe hat eine Gurke?", "grün", ["rot", "gelb", "blau"], "Sinne", "Gurken sind grün."],
      ["Welche Farbe hat eine Erdbeere?", "rot", ["blau", "grün", "gelb"], "Sinne", "Erdbeeren sind rot."],
      ["Welche Farbe hat Schokolade oft?", "braun", ["blau", "grün", "rosa"], "Sinne", "Schokolade ist oft braun."],
      ["Welche Farbe hat Milch?", "weiß", ["braun", "grün", "rot"], "Sinne", "Milch ist weiß."],
      ["Was ist hell?", "wenn viel Licht da ist", ["wenn es dunkel ist", "wenn es schwarz ist", "wenn kein Licht da ist"], "Sinne", "Hell ist das Gegenteil von dunkel."],
      ["Was ist dunkel?", "wenn wenig Licht da ist", ["wenn es hell ist", "wenn die Sonne scheint", "wenn Licht da ist"], "Sinne", "Dunkel ist das Gegenteil von hell."],
      ["Was macht eine Lampe?", "Licht", ["Dunkelheit", "Schatten nur", "Kälte"], "Alltag", "Eine Lampe macht Licht."],
      ["Was machst du mit dem Licht, wenn du schlafen gehst?", "ausschalten", ["anlassen", "heller machen", "nichts"], "Alltag", "Zum Schlafen schaltet man das Licht aus."],
      ["Was ist eine Taschenlampe?", "eine Lampe, die man mitnehmen kann", ["eine Lampe an der Decke", "eine Straßenlaterne", "ein Scheinwerfer"], "Alltag", "Eine Taschenlampe kann man mitnehmen."],
      ["Was ist eine Straßenlaterne?", "eine Lampe an der Straße", ["eine Taschenlampe", "eine Lampe im Zimmer", "eine Kerze"], "Alltag", "Straßenlaternen beleuchten die Straße."],
      ["Wann brennen Straßenlaternen?", "wenn es dunkel ist", ["wenn die Sonne scheint", "am Mittag", "nie"], "Alltag", "Straßenlaternen brennen, wenn es dunkel ist."],
      ["Was ist ein Schatten?", "ein dunkler Bereich", ["ein heller Bereich", "ein Licht", "eine Lampe"], "Sinne", "Ein Schatten ist dunkel."],
      ["Wann siehst du deinen Schatten?", "wenn Licht auf dich fällt", ["in völliger Dunkelheit", "unter der Erde", "nie"], "Sinne", "Schatten entsteht durch Licht."],
      ["Was ist ein Spiegel?", "etwas, in dem man sich sehen kann", ["etwas, durch das man nicht sehen kann", "etwas zum Essen", "etwas zum Trinken"], "Alltag", "Im Spiegel sieht man sich."],
      ["Was siehst du im Spiegel?", "dich selbst", ["jemand anderen immer", "nichts", "nur die Wand"], "Alltag", "Im Spiegel siehst du dich selbst."],
      ["Was ist ein Bild?", "etwas, das man anschaut", ["etwas, das man isst", "etwas, das man trinkt", "etwas, das man anzieht"], "Alltag", "Ein Bild schaut man an."],
      ["Was ist ein Foto?", "ein Bild, das mit einer Kamera gemacht wurde", ["ein gemaltes Bild nur", "ein geschriebenes Wort", "eine Zahl"], "Alltag", "Ein Foto macht man mit einer Kamera."],
      ["Was ist eine Kamera?", "ein Gerät, mit dem man Fotos macht", ["ein Gerät, mit dem man kocht", "ein Gerät, mit dem man wäscht", "ein Gerät, mit dem man saugt"], "Alltag", "Mit der Kamera macht man Fotos."],
      ["Was ist ein Handy?", "ein kleines Telefon", ["ein Fernseher", "ein Radio", "ein Computer nur"], "Medien", "Ein Handy ist ein kleines Telefon."],
      ["Darfst du allein lange am Handy spielen?", "Nein, nur mit Erlaubnis und nicht zu lange", ["Ja, den ganzen Tag", "Ja, die ganze Nacht", "Ja, immer"], "Medien", "Bildschirmzeit sollte begrenzt sein."],
      ["Was ist besser als den ganzen Tag Bildschirm?", "draußen spielen und sich bewegen", ["noch mehr Bildschirm", "die ganze Nacht spielen", "nichts tun"], "Medien", "Bewegung ist gesünder als zu viel Bildschirm."],
      ["Was ist ein Fernseher?", "ein Gerät, auf dem man Filme sehen kann", ["ein Radio", "ein Telefon", "eine Lampe"], "Medien", "Auf dem Fernseher sieht man Filme."],
      ["Was ist ein Radio?", "ein Gerät, mit dem man Musik und Nachrichten hört", ["ein Fernseher", "ein Telefon", "eine Lampe"], "Medien", "Mit dem Radio hört man Musik und Nachrichten."],
      ["Was ist ein Computer?", "ein Gerät zum Arbeiten, Lernen und Spielen", ["ein Herd", "ein Kühlschrank", "eine Waschmaschine"], "Medien", "Mit dem Computer kann man lernen und arbeiten."],
      ["Was ist das Internet?", "ein Netz, über das Computer verbunden sind", ["ein Stromkabel", "ein Wasserrohr", "eine Straße"], "Medien", "Das Internet verbindet Computer."],
      ["Darfst du im Internet Fremden deine Adresse geben?", "Nein", ["Ja", "Ja, wenn sie nett sind", "Ja, wenn sie fragen"], "Medien", "Persönliche Daten gibt man nicht an Fremde."],
      ["Wen fragst du, bevor du etwas im Internet machst?", "deine Eltern oder einen Erwachsenen", ["niemanden", "einen Fremden", "ein anderes Kind nur"], "Medien", "Erwachsene helfen bei der Nutzung."],
      ["Was ist ein Passwort?", "ein geheimes Wort", ["ein öffentliches Wort", "ein Name", "eine Adresse"], "Medien", "Ein Passwort ist geheim."],
      ["Darfst du dein Passwort anderen Kindern geben?", "Nein", ["Ja", "Ja, wenn sie Freunde sind", "Ja, wenn sie fragen"], "Medien", "Passwörter bleiben geheim."],
      ["Was ist Werbung?", "etwas, das etwas verkaufen möchte", ["eine Nachricht", "eine Geschichte", "ein Lied"], "Medien", "Werbung möchte etwas verkaufen."],
      ["Muss man alles kaufen, was in der Werbung gezeigt wird?", "Nein", ["Ja", "Ja, immer", "Ja, wenn es bunt ist"], "Medien", "Werbung muss man nicht glauben."],
      ["Was ist Geld?", "etwas, mit dem man bezahlt", ["etwas, das man isst", "etwas, das man trinkt", "etwas, das man anzieht"], "Alltag", "Mit Geld bezahlt man."],
      ["Was ist eine Münze?", "Geld aus Metall", ["Geld aus Papier", "ein Spielzeug", "ein Knopf"], "Alltag", "Münzen sind aus Metall."],
      ["Was ist ein Geldschein?", "Geld aus Papier", ["Geld aus Metall", "ein Spielzeug", "ein Zettel zum Schreiben"], "Alltag", "Geldscheine sind aus Papier."],
      ["Womit bezahlt man im Geschäft?", "mit Geld", ["mit Steinen", "mit Blättern", "mit Sand"], "Alltag", "Im Geschäft bezahlt man mit Geld."],
      ["Was ist ein Geschäft?", "ein Ort, an dem man etwas kauft", ["ein Ort, an dem man schläft", "ein Ort, an dem man lernt", "ein Ort, an dem man spielt"], "Alltag", "Im Geschäft kauft man etwas."],
      ["Was ist ein Supermarkt?", "ein großes Geschäft für Lebensmittel", ["eine Schule", "ein Krankenhaus", "ein Bahnhof"], "Alltag", "Im Supermarkt kauft man Lebensmittel."],
      ["Was ist eine Bäckerei?", "ein Geschäft für Brot und Brötchen", ["eine Apotheke", "ein Krankenhaus", "ein Bahnhof"], "Alltag", "In der Bäckerei gibt es Brot."],
      ["Was ist eine Apotheke?", "ein Geschäft für Medikamente", ["eine Bäckerei", "ein Spielzeugladen", "ein Bahnhof"], "Gesundheit", "In der Apotheke gibt es Medikamente."],
      ["Was ist ein Markt?", "ein Ort, an dem Händler Waren verkaufen", ["eine Schule", "ein Krankenhaus", "ein Bahnhof"], "Alltag", "Auf dem Markt verkauft man Waren."],
      ["Was ist ein Bahnhof?", "ein Ort, an dem Züge halten", ["ein Ort für Busse nur", "ein Flughafen", "ein Hafen"], "Alltag", "Am Bahnhof halten Züge."],
      ["Was ist ein Zug?", "ein Fahrzeug auf Schienen", ["ein Bus", "ein Auto", "ein Fahrrad"], "Alltag", "Züge fahren auf Schienen."],
      ["Was ist ein Bus?", "ein großes Fahrzeug für viele Menschen", ["ein Zug", "ein Fahrrad", "ein Boot"], "Alltag", "Ein Bus fährt viele Menschen."],
      ["Was ist ein Auto?", "ein Fahrzeug auf der Straße", ["ein Zug", "ein Boot", "ein Flugzeug"], "Alltag", "Autos fahren auf der Straße."],
      ["Was ist ein Fahrrad?", "ein Fahrzeug mit zwei Rädern", ["ein Auto", "ein Bus", "ein Zug"], "Alltag", "Ein Fahrrad hat zwei Räder."],
      ["Was ist ein Flugzeug?", "ein Fahrzeug, das fliegt", ["ein Auto", "ein Zug", "ein Boot"], "Alltag", "Flugzeuge fliegen."],
      ["Was ist ein Schiff?", "ein Fahrzeug auf dem Wasser", ["ein Auto", "ein Zug", "ein Flugzeug"], "Alltag", "Schiffe fahren auf dem Wasser."],
      ["Was ist ein Boot?", "ein kleines Fahrzeug auf dem Wasser", ["ein Auto", "ein Zug", "ein Flugzeug"], "Alltag", "Boote fahren auf dem Wasser."],
      ["Wo fährt ein Zug?", "auf Schienen", ["auf der Straße", "im Wasser", "in der Luft"], "Alltag", "Züge fahren auf Schienen."],
      ["Wo fährt ein Auto?", "auf der Straße", ["auf Schienen", "im Wasser", "in der Luft"], "Alltag", "Autos fahren auf der Straße."],
      ["Wo fährt ein Schiff?", "auf dem Wasser", ["auf der Straße", "auf Schienen", "in der Luft"], "Alltag", "Schiffe fahren auf dem Wasser."],
      ["Wo fliegt ein Flugzeug?", "in der Luft", ["auf der Straße", "auf Schienen", "im Wasser"], "Alltag", "Flugzeuge fliegen in der Luft."],
      ["Was ist eine Straße?", "ein Weg für Fahrzeuge", ["ein Weg nur für Züge", "ein Weg nur für Schiffe", "ein Weg nur für Flugzeuge"], "Schulweg", "Auf der Straße fahren Fahrzeuge."],
      ["Was ist ein Gehweg?", "ein Weg für Fußgänger", ["ein Weg für Autos", "ein Weg für Züge", "ein Weg für Schiffe"], "Schulweg", "Auf dem Gehweg gehen Fußgänger."],
      ["Was ist ein Fußgänger?", "jemand, der zu Fuß geht", ["jemand, der Auto fährt", "jemand, der Rad fährt", "jemand, der Bus fährt"], "Schulweg", "Ein Fußgänger geht zu Fuß."],
      ["Was ist ein Radfahrer?", "jemand, der Fahrrad fährt", ["jemand, der zu Fuß geht", "jemand, der Auto fährt", "jemand, der Bus fährt"], "Schulweg", "Ein Radfahrer fährt Fahrrad."],
      ["Was ist eine Ampel?", "ein Signal mit Farben für den Verkehr", ["eine Lampe im Zimmer", "eine Taschenlampe", "eine Kerze"], "Schulweg", "Die Ampel regelt den Verkehr."],
      ["Welche Farben hat eine Ampel?", "Rot, Gelb und Grün", ["Blau, Weiß und Schwarz", "nur Rot", "nur Grün"], "Schulweg", "Eine Ampel hat Rot, Gelb und Grün."],
      ["Was bedeutet Rot an der Ampel?", "stehen bleiben", ["gehen", "rennen", "fahren ohne zu schauen"], "Schulweg", "Bei Rot bleibt man stehen."],
      ["Was bedeutet Grün an der Ampel?", "gehen, aber trotzdem schauen", ["stehen bleiben", "warten", "umkehren"], "Schulweg", "Bei Grün darf man gehen, aber man schaut trotzdem."],
      ["Was bedeutet Gelb an der Ampel?", "Achtung", ["gehen", "rennen", "stehen bleiben für immer"], "Schulweg", "Gelb heißt Achtung."],
      ["Was ist ein Zebrastreifen?", "weiße Streifen zum Überqueren der Straße", ["ein Tier", "ein Muster", "ein Spiel"], "Schulweg", "Am Zebrastreifen überquert man die Straße."],
      ["Was machen Autos am Zebrastreifen?", "sie sollen halten und Fußgänger gehen lassen", ["sie sollen schneller fahren", "sie sollen hupen und weiterfahren", "sie sollen nicht halten"], "Schulweg", "Am Zebrastreifen sollen Autos halten."],
      ["Was machst du am Zebrastreifen?", "schauen und dann gehen", ["rennen ohne zu schauen", "spielen", "stehen bleiben für immer"], "Schulweg", "Am Zebrastreifen schaut man und geht dann."],
      ["Was ist ein Schulweg?", "der Weg zur Schule", ["der Weg zum Urlaub", "der Weg zum Mond", "der Weg in den Zoo"], "Schulweg", "Der Schulweg führt zur Schule."],
      ["Mit wem übst du den Schulweg?", "mit deinen Eltern", ["allein", "mit Fremden", "mit niemandem"], "Schulweg", "Den Schulweg übt man mit den Eltern."],
      ["Was ist wichtig auf dem Schulweg?", "aufmerksam sein", ["träumen", "rennen", "spielen auf der Fahrbahn"], "Schulweg", "Auf dem Schulweg ist man aufmerksam."],
      ["Darfst du auf dem Schulweg auf der Fahrbahn spielen?", "Nein", ["Ja", "Ja, wenn keine Autos kommen", "Ja, wenn es Spaß macht"], "Schulweg", "Auf der Fahrbahn spielt man nicht."],
      ["Was ist die Fahrbahn?", "der Teil der Straße für Fahrzeuge", ["der Gehweg", "der Radweg", "der Schulhof"], "Schulweg", "Auf der Fahrbahn fahren Fahrzeuge."],
      ["Was ist ein Radweg?", "ein Weg für Fahrräder", ["ein Weg für Autos", "ein Weg für Fußgänger", "ein Weg für Züge"], "Schulweg", "Auf dem Radweg fahren Fahrräder."],
      ["Was trägst du beim Radfahren?", "einen Helm", ["eine Mütze aus Papier", "nichts", "einen Schal nur"], "Sicherheit", "Beim Radfahren trägt man einen Helm."],
      ["Warum trägt man einen Helm?", "weil er den Kopf schützt", ["weil er schön aussieht nur", "weil er warm hält nur", "ohne Grund"], "Sicherheit", "Der Helm schützt den Kopf."],
      ["Was ist ein Helm?", "ein Schutz für den Kopf", ["ein Schutz für die Füße", "ein Schutz für die Hände", "ein Schutz für die Knie nur"], "Sicherheit", "Der Helm schützt den Kopf."],
      ["Was sind Knieschoner?", "ein Schutz für die Knie", ["ein Schutz für den Kopf", "ein Schutz für die Hände", "ein Schutz für die Füße"], "Sicherheit", "Knieschoner schützen die Knie."],
      ["Was ist Sicherheit?", "wenn keine Gefahr droht", ["wenn Gefahr droht", "wenn etwas gefährlich ist", "wenn etwas kaputt ist"], "Sicherheit", "Sicherheit heißt, dass keine Gefahr droht."],
      ["Was ist Gefahr?", "wenn etwas gefährlich ist", ["wenn etwas sicher ist", "wenn alles gut ist", "wenn nichts passiert"], "Sicherheit", "Gefahr heißt, etwas ist gefährlich."],
      ["Was machst du, wenn du eine Gefahr siehst?", "Abstand halten und einem Erwachsenen Bescheid sagen", ["hingehen", "anfassen", "spielen"], "Sicherheit", "Bei Gefahr Abstand halten und Hilfe holen."],
      ["Was ist Abstand?", "wenn man weit genug weg ist", ["wenn man nah dran ist", "wenn man etwas anfasst", "wenn man davor steht"], "Sicherheit", "Abstand heißt, weit genug weg zu sein."],
      ["Was ist Vorsicht?", "wenn man aufpasst", ["wenn man unachtsam ist", "wenn man rennt", "wenn man spielt ohne zu schauen"], "Sicherheit", "Vorsicht heißt aufpassen."],
      ["Was bedeutet „Vorsicht“?", "Pass auf!", ["Mach weiter!", "Renn!", "Spiel!"], "Sicherheit", "Vorsicht heißt: Pass auf!"],
      ["Was ist ein Warnschild?", "ein Schild, das vor Gefahr warnt", ["ein Schild, das etwas verkauft", "ein Schild mit einem Namen", "ein Schild mit einer Uhrzeit"], "Sicherheit", "Warnschilder warnen vor Gefahr."],
      ["Welche Form hat ein Warnschild oft?", "Dreieck", ["Kreis", "Quadrat", "Rechteck"], "Sicherheit", "Viele Warnschilder sind dreieckig."],
      ["Welche Farbe hat ein Stoppschild?", "Rot", ["Grün", "Blau", "Gelb"], "Schulweg", "Stoppschilder sind rot."],
      ["Was bedeutet ein Stoppschild?", "anhalten", ["weiterfahren", "schneller fahren", "abbiegen ohne zu schauen"], "Schulweg", "Am Stoppschild hält man an."],
      ["Was ist ein Verkehrsschild?", "ein Schild, das Regeln im Verkehr zeigt", ["ein Schild mit einem Namen", "ein Schild mit einer Uhrzeit", "ein Schild mit einem Preis"], "Schulweg", "Verkehrsschilder zeigen Regeln."],
      ["Was ist Verkehr?", "Fahrzeuge und Menschen, die unterwegs sind", ["nur Häuser", "nur Bäume", "nur Tiere"], "Schulweg", "Verkehr sind Fahrzeuge und Menschen unterwegs."],
      ["Was ist eine Kreuzung?", "ein Ort, an dem sich Straßen treffen", ["ein Ort, an dem Straßen enden", "ein Platz", "ein Park"], "Schulweg", "An einer Kreuzung treffen sich Straßen."],
      ["Was machst du an einer Kreuzung?", "besonders aufpassen", ["rennen", "spielen", "träumen"], "Schulweg", "An Kreuzungen passt man besonders auf."],
      ["Was ist eine Kurve?", "eine Biegung der Straße", ["eine gerade Straße", "eine Kreuzung", "ein Platz"], "Schulweg", "Eine Kurve ist eine Biegung."],
      ["Warum ist eine Kurve gefährlich?", "weil man nicht weit sehen kann", ["weil sie gerade ist", "weil sie breit ist", "weil sie hell ist"], "Schulweg", "In Kurven sieht man nicht weit."],
      ["Was machst du, wenn du die Straße überquerst?", "schauen und zügig gehen", ["rennen ohne zu schauen", "spielen", "stehen bleiben in der Mitte"], "Schulweg", "Beim Überqueren schaut man und geht zügig."],
      ["Schaust du beim Überqueren zuerst nach links oder nach rechts?", "zuerst nach links, dann nach rechts, dann noch einmal nach links", ["nur nach rechts", "nur nach hinten", "gar nicht"], "Schulweg", "Zuerst links, dann rechts, dann noch einmal links."],
      ["Warum schaut man zuerst nach links?", "weil von links die nächsten Autos kommen", ["weil von rechts die nächsten Autos kommen", "weil man hinten schauen muss", "ohne Grund"], "Schulweg", "Von links kommen die nächsten Autos."],
      ["Was ist ein Bürgersteig?", "der Gehweg neben der Straße", ["die Fahrbahn", "der Radweg", "die Schienen"], "Schulweg", "Der Bürgersteig ist für Fußgänger."],
      ["Wo gehst du als Fußgänger?", "auf dem Gehweg", ["auf der Fahrbahn", "auf den Schienen", "in der Mitte der Straße"], "Schulweg", "Fußgänger gehen auf dem Gehweg."],
      ["Was machst du, wenn kein Gehweg da ist?", "am Rand gehen und aufpassen", ["in der Mitte gehen", "rennen", "spielen"], "Schulweg", "Ohne Gehweg geht man am Rand."],
      ["Auf welcher Seite geht man, wenn kein Gehweg da ist?", "links, damit man den Verkehr sieht", ["rechts", "in der Mitte", "egal"], "Schulweg", "Ohne Gehweg geht man links, um den Verkehr zu sehen."],
      ["Was ist ein Schulbus?", "ein Bus, der Kinder zur Schule bringt", ["ein Zug", "ein Auto", "ein Fahrrad"], "Schulweg", "Der Schulbus bringt Kinder zur Schule."],
      ["Was machst du im Bus?", "sitzen oder dich festhalten", ["herumlaufen", "stehen ohne Halt", "spielen"], "Sicherheit", "Im Bus sitzt man oder hält sich fest."],
      ["Was machst du, bevor du aus dem Bus steigst?", "warten, bis der Bus hält", ["während der Fahrt aussteigen", "springen", "rennen"], "Sicherheit", "Man steigt erst aus, wenn der Bus hält."],
      ["Gehst du vor oder hinter dem Bus über die Straße?", "warten, bis der Bus weg ist, und dann schauen", ["direkt vor dem Bus", "direkt hinter dem Bus", "ohne zu schauen"], "Sicherheit", "Vor oder hinter dem Bus sieht man den Verkehr schlecht."],
      ["Was ist ein Sicherheitsgurt?", "ein Gurt, der dich im Auto schützt", ["ein Gürtel für die Hose", "ein Band", "ein Seil"], "Sicherheit", "Der Sicherheitsgurt schützt im Auto."],
      ["Was machst du im Auto?", "dich anschnallen", ["ohne Gurt sitzen", "stehen", "herumlaufen"], "Sicherheit", "Im Auto schnallt man sich an."],
      ["Wo sitzen Kinder im Auto?", "angeschnallt und gesichert", ["auf dem Schoß ohne Gurt", "stehend", "im Kofferraum"], "Sicherheit", "Kinder sitzen angeschnallt."],
      ["Was ist ein Kindersitz?", "ein Sitz, der Kinder im Auto schützt", ["ein Stuhl zu Hause", "ein Sitz im Bus", "ein Sitz im Zug"], "Sicherheit", "Der Kindersitz schützt Kinder im Auto."],
      ["Darfst du während der Fahrt den Gurt öffnen?", "Nein", ["Ja", "Ja, wenn es kurz ist", "Ja, wenn niemand schaut"], "Sicherheit", "Während der Fahrt bleibt der Gurt zu."],
      ["Was ist ein Airbag?", "ein Luftkissen, das bei einem Unfall schützt", ["ein Kissen zum Schlafen", "ein Ball", "ein Luftballon"], "Sicherheit", "Der Airbag schützt bei einem Unfall."],
      ["Was ist ein Unfall?", "wenn etwas passiert und jemand verletzt werden kann", ["ein Spiel", "ein Fest", "ein Ausflug"], "Sicherheit", "Bei einem Unfall kann jemand verletzt werden."],
      ["Was machst du nach einem Unfall?", "Hilfe holen", ["weglaufen", "nichts tun", "weiterspielen"], "Sicherheit", "Nach einem Unfall holt man Hilfe."],
      ["Wen rufst du bei einem Unfall?", "den Notruf 112", ["einen Freund", "niemanden", "die Auskunft"], "Sicherheit", "Bei einem Unfall ruft man 112."],
      ["Was ist 112?", "die Notrufnummer", ["eine Hausnummer", "eine Telefonnummer zum Spielen", "eine Postleitzahl"], "Sicherheit", "112 ist die Notrufnummer."],
      ["Was ist 110?", "der Notruf der Polizei", ["der Notruf der Feuerwehr", "eine Hausnummer", "eine Postleitzahl"], "Sicherheit", "110 ist der Notruf der Polizei."],
      ["Wann rufst du 112?", "bei Feuer oder wenn jemand schwer verletzt ist", ["zum Spielen", "zum Plaudern", "aus Langeweile"], "Sicherheit", "112 ruft man bei Notfällen."],
      ["Wann rufst du 110?", "wenn die Polizei gebraucht wird", ["zum Spielen", "zum Plaudern", "aus Langeweile"], "Sicherheit", "110 ruft man, wenn die Polizei gebraucht wird."],
      ["Was sagst du beim Notruf?", "was passiert ist und wo", ["deinen Lieblingsfilm", "einen Witz", "nichts"], "Sicherheit", "Beim Notruf sagst du, was passiert ist und wo."],
      ["Was ist ein Notfall?", "wenn schnell Hilfe gebraucht wird", ["wenn man spielt", "wenn man isst", "wenn man schläft"], "Sicherheit", "Im Notfall braucht man schnell Hilfe."],
      ["Was ist Hilfe?", "wenn jemand beisteht", ["wenn jemand weggeht", "wenn jemand ärgert", "wenn jemand allein lässt"], "Miteinander", "Hilfe heißt beistehen."],
      ["Wer kann dir helfen?", "Erwachsene, denen du vertraust", ["Fremde", "niemand", "nur der Fernseher"], "Sicherheit", "Vertraute Erwachsene helfen."],
      ["Was ist Vertrauen?", "wenn man sich auf jemanden verlassen kann", ["wenn man Angst hat", "wenn man misstrauisch ist", "wenn man allein ist"], "Miteinander", "Vertrauen heißt, sich verlassen können."],
      ["Was ist ein Geheimnis?", "etwas, das man nicht jedem erzählt", ["etwas, das alle wissen", "etwas Öffentliches", "eine Nachricht"], "Miteinander", "Ein Geheimnis erzählt man nicht jedem."],
      ["Was machst du mit einem Geheimnis, das dir Angst macht?", "einem vertrauten Erwachsenen erzählen", ["es für dich behalten", "es niemandem sagen", "es vergessen"], "Sicherheit", "Geheimnisse, die Angst machen, darf man erzählen."],
      ["Darfst du Nein sagen?", "Ja", ["Nein", "Nur manchmal", "Nur zu Hause"], "Sicherheit", "Du darfst Nein sagen."],
      ["Was ist dein Körper?", "er gehört dir", ["er gehört anderen", "er gehört niemandem", "er gehört Fremden"], "Körper", "Dein Körper gehört dir."],
      ["Was machst du, wenn dich jemand berührt und du das nicht willst?", "Nein sagen und Hilfe holen", ["nichts sagen", "es geheim halten", "wegschauen"], "Körper", "Du darfst Nein sagen und Hilfe holen."],
      ["Wer darf deinen Körper anfassen, wenn du es nicht willst?", "niemand", ["jeder", "Fremde", "andere Kinder"], "Körper", "Niemand darf dich anfassen, wenn du es nicht willst."],
      ["Was ist eine Grenze?", "etwas, das zeigt, was du möchtest und was nicht", ["eine Linie auf dem Papier nur", "ein Zaun nur", "eine Mauer nur"], "Körper", "Grenzen zeigen, was man möchte und was nicht."],
      ["Was machst du, wenn jemand deine Grenze nicht achtet?", "Nein sagen und einem vertrauten Erwachsenen erzählen", ["nichts sagen", "es geheim halten", "wegschauen"], "Körper", "Wenn Grenzen nicht geachtet werden, holt man Hilfe."],
      ["Was ist Respekt?", "andere achten", ["andere auslachen", "andere schubsen", "andere ärgern"], "Miteinander", "Respekt heißt, andere zu achten."],
      ["Was ist Rücksicht?", "auf andere achten", ["nur an sich denken", "andere schubsen", "andere auslachen"], "Miteinander", "Rücksicht heißt, auf andere zu achten."],
      ["Was ist Freundlichkeit?", "nett zu anderen sein", ["gemein sein", "auslachen", "ärgern"], "Miteinander", "Freundlichkeit heißt nett sein."],
      ["Was ist Höflichkeit?", "freundlich und rücksichtsvoll sein", ["schreien", "drängeln", "auslachen"], "Miteinander", "Höflichkeit heißt freundlich sein."],
      ["Was sagst du, wenn du etwas möchtest?", "Bitte", ["Sofort!", "Gib her!", "Nichts"], "Miteinander", "Bitte ist höflich."],
      ["Was sagst du, wenn du etwas bekommen hast?", "Danke", ["Nein", "Mehr", "Nichts"], "Miteinander", "Danke ist höflich."],
      ["Was sagst du, wenn dir etwas leidtut?", "Entschuldigung", ["Egal", "Nichts", "Pech"], "Miteinander", "Entschuldigung sagt man, wenn einem etwas leidtut."],
      ["Was ist ein Kompliment?", "etwas Nettes sagen", ["etwas Gemeines sagen", "beleidigen", "auslachen"], "Miteinander", "Ein Kompliment ist etwas Nettes."],
      ["Was ist ein Streit?", "wenn Menschen unterschiedlicher Meinung sind und sich ärgern", ["wenn alle einig sind", "wenn alle lachen", "wenn alle spielen"], "Miteinander", "Streit entsteht bei Ärger."],
      ["Was hilft bei Streit?", "miteinander reden", ["schlagen", "schreien", "Sachen kaputt machen"], "Miteinander", "Reden hilft bei Streit."],
      ["Was ist eine Lösung?", "ein Weg, ein Problem zu klären", ["ein neues Problem", "ein Streit", "ein Ärger"], "Miteinander", "Eine Lösung klärt ein Problem."],
      ["Was ist ein Problem?", "etwas, das schwierig ist", ["etwas, das leicht ist", "etwas, das fertig ist", "etwas, das gut ist"], "Miteinander", "Ein Problem ist schwierig."],
      ["Was machst du mit einem Problem?", "darüber nachdenken und Hilfe holen", ["es ignorieren", "aufgeben", "weglaufen"], "Miteinander", "Probleme kann man lösen."],
      ["Was ist eine Idee?", "ein Gedanke, wie man etwas machen kann", ["ein Gegenstand", "ein Tier", "eine Zahl"], "Forschen", "Eine Idee ist ein Gedanke."],
      ["Was ist eine Frage?", "etwas, das man wissen möchte", ["eine Antwort", "ein Befehl", "ein Ausruf"], "Forschen", "Eine Frage möchte etwas wissen."],
      ["Was ist Forschen?", "etwas genau untersuchen", ["etwas ignorieren", "etwas vergessen", "etwas wegwerfen"], "Forschen", "Forschen heißt genau untersuchen."],
      ["Was ist Beobachten?", "genau hinschauen", ["wegschauen", "die Augen schließen", "weglaufen"], "Forschen", "Beobachten heißt genau hinschauen."],
      ["Was ist ein Experiment?", "etwas ausprobieren und beobachten", ["etwas kaputt machen", "etwas verstecken", "etwas vergessen"], "Forschen", "Beim Experiment probiert man etwas aus."],
      ["Was ist eine Vermutung?", "eine Idee, was passieren könnte", ["eine sichere Antwort", "ein Beweis", "eine Tatsache"], "Forschen", "Eine Vermutung ist eine Idee."],
      ["Was ist ein Ergebnis?", "das, was am Ende herauskommt", ["der Anfang", "die Frage", "die Vermutung"], "Forschen", "Das Ergebnis kommt am Ende."],
      ["Was ist eine Lupe?", "ein Glas, das Dinge größer zeigt", ["ein Glas, das Dinge kleiner zeigt", "ein Spiegel", "ein Fenster"], "Forschen", "Eine Lupe vergrößert."],
      ["Was macht eine Lupe?", "sie zeigt Dinge größer", ["sie zeigt Dinge kleiner", "sie macht Dinge bunt", "sie macht Dinge laut"], "Forschen", "Eine Lupe vergrößert."],
      ["Was ist ein Mikroskop?", "ein Gerät, das sehr kleine Dinge zeigt", ["ein Gerät, das weit entfernte Dinge zeigt", "ein Fernseher", "ein Radio"], "Forschen", "Ein Mikroskop zeigt sehr kleine Dinge."],
      ["Was ist ein Fernglas?", "ein Gerät, mit dem man weit sehen kann", ["ein Gerät, das kleine Dinge zeigt", "ein Fernseher", "ein Radio"], "Forschen", "Mit dem Fernglas sieht man weit."],
      ["Was ist ein Teleskop?", "ein Gerät, mit dem man Sterne beobachten kann", ["ein Gerät, das kleine Dinge zeigt", "ein Fernseher", "ein Radio"], "Forschen", "Mit dem Teleskop beobachtet man Sterne."],
      ["Was sieht man nachts am Himmel?", "Sterne und oft den Mond", ["nur die Sonne", "nur Wolken", "nur Vögel"], "Natur", "Nachts sieht man Sterne und den Mond."],
      ["Was ist der Mond?", "ein Himmelskörper, der nachts leuchtet", ["ein Stern", "die Sonne", "eine Wolke"], "Natur", "Der Mond leuchtet nachts."],
      ["Was ist die Sonne?", "ein Stern, der Licht und Wärme gibt", ["der Mond", "ein Planet", "eine Wolke"], "Natur", "Die Sonne gibt Licht und Wärme."],
      ["Was ist ein Stern?", "ein leuchtender Himmelskörper", ["der Mond", "eine Wolke", "ein Planet"], "Natur", "Sterne leuchten."],
      ["Was ist die Erde?", "der Planet, auf dem wir leben", ["der Mond", "die Sonne", "ein Stern"], "Natur", "Wir leben auf der Erde."],
      ["Was ist ein Planet?", "ein Himmelskörper, der um einen Stern kreist", ["ein Stern", "eine Wolke", "der Mond"], "Natur", "Planeten kreisen um einen Stern."],
      ["Wie heißt unser Planet?", "Erde", ["Mond", "Sonne", "Mars"], "Natur", "Unser Planet heißt Erde."],
      ["Was ist der Mars?", "ein Planet", ["ein Stern", "der Mond", "eine Wolke"], "Natur", "Der Mars ist ein Planet."],
      ["Was ist die Milchstraße?", "die Galaxie, in der unsere Sonne ist", ["ein Fluss", "ein See", "ein Berg"], "Natur", "Die Milchstraße ist unsere Galaxie."],
      ["Was ist eine Galaxie?", "eine riesige Ansammlung von Sternen", ["ein Planet", "ein Mond", "eine Wolke"], "Natur", "Eine Galaxie hat sehr viele Sterne."],
      ["Was ist der Weltraum?", "der Raum außerhalb der Erde", ["die Erde", "das Meer", "der Himmel nur"], "Natur", "Der Weltraum ist außerhalb der Erde."],
      ["Wer fliegt in den Weltraum?", "Astronauten", ["Piloten nur", "Kapitäne", "Busfahrer"], "Natur", "Astronauten fliegen in den Weltraum."],
      ["Was ist ein Astronaut?", "jemand, der in den Weltraum fliegt", ["jemand, der Flugzeuge fliegt", "jemand, der Schiffe fährt", "jemand, der Bus fährt"], "Natur", "Astronauten fliegen in den Weltraum."],
      ["Was ist eine Rakete?", "ein Fahrzeug, das in den Weltraum fliegen kann", ["ein Auto", "ein Zug", "ein Boot"], "Natur", "Raketen können in den Weltraum fliegen."],
      ["Was ist ein Satellit?", "ein Gerät, das um die Erde kreist", ["ein Flugzeug", "ein Vogel", "eine Wolke"], "Natur", "Satelliten kreisen um die Erde."],
      ["Was ist die Erde?", "unser Planet", ["der Mond", "die Sonne", "ein Stern"], "Natur", "Die Erde ist unser Planet."],
      ["Welche Form hat die Erde?", "rund wie eine Kugel", ["flach", "eckig", "dreieckig"], "Natur", "Die Erde ist rund wie eine Kugel."],
      ["Was bedeckt einen großen Teil der Erde?", "Wasser", ["Sand", "Eis nur", "Wald nur"], "Natur", "Ein großer Teil der Erde ist mit Wasser bedeckt."],
      ["Was ist ein Ozean?", "ein sehr großes Meer", ["ein See", "ein Bach", "ein Fluss"], "Natur", "Ein Ozean ist ein sehr großes Meer."],
      ["Was ist ein Meer?", "eine große Wasserfläche", ["ein See", "ein Bach", "ein Teich"], "Natur", "Ein Meer ist eine große Wasserfläche."],
      ["Was ist ein Fluss?", "ein fließendes Gewässer", ["ein See", "ein Meer", "ein Teich"], "Natur", "Ein Fluss fließt."],
      ["Was ist ein See?", "eine Wasserfläche, die von Land umgeben ist", ["ein Fluss", "ein Meer", "ein Bach"], "Natur", "Ein See ist von Land umgeben."],
      ["Was ist ein Bach?", "ein kleines fließendes Gewässer", ["ein Meer", "ein Ozean", "ein See"], "Natur", "Ein Bach ist klein."],
      ["Was ist eine Quelle?", "der Anfang eines Baches oder Flusses", ["das Ende", "die Mitte", "die Mündung"], "Natur", "Eine Quelle ist der Anfang."],
      ["Was ist eine Mündung?", "wo ein Fluss in ein anderes Gewässer fließt", ["der Anfang", "die Quelle", "die Mitte"], "Natur", "Die Mündung ist das Ende eines Flusses."],
      ["Was ist ein Berg?", "eine hohe Erhebung", ["ein Tal", "ein See", "ein Fluss"], "Natur", "Berge sind hoch."],
      ["Was ist ein Tal?", "eine Senke zwischen Bergen", ["ein Berg", "ein Gipfel", "ein Hügel"], "Natur", "Ein Tal liegt zwischen Bergen."],
      ["Was ist ein Hügel?", "eine kleine Erhebung", ["ein hoher Berg", "ein Tal", "ein See"], "Natur", "Ein Hügel ist kleiner als ein Berg."],
      ["Was ist ein Wald?", "viele Bäume zusammen", ["viele Häuser", "viele Straßen", "viele Autos"], "Natur", "Ein Wald hat viele Bäume."],
      ["Was ist eine Wiese?", "eine Fläche mit Gras", ["ein Wald", "ein See", "eine Straße"], "Natur", "Auf der Wiese wächst Gras."],
      ["Was ist ein Feld?", "eine Fläche, auf der Pflanzen angebaut werden", ["ein Wald", "ein See", "eine Straße"], "Natur", "Auf dem Feld werden Pflanzen angebaut."],
      ["Was ist ein Garten?", "ein Stück Land mit Pflanzen", ["ein Wald", "ein See", "eine Straße"], "Natur", "Im Garten wachsen Pflanzen."],
      ["Was ist ein Park?", "eine Grünfläche in der Stadt", ["ein Wald", "ein See", "eine Straße"], "Natur", "Ein Park ist eine Grünfläche."],
      ["Was ist eine Stadt?", "ein großer Ort mit vielen Häusern", ["ein Dorf", "ein Wald", "ein See"], "Heimat", "Eine Stadt hat viele Häuser."],
      ["Was ist ein Dorf?", "ein kleiner Ort", ["eine große Stadt", "ein Wald", "ein See"], "Heimat", "Ein Dorf ist kleiner als eine Stadt."],
      ["Was ist ein Ort?", "eine Stadt oder ein Dorf", ["ein Wald", "ein See", "ein Berg"], "Heimat", "Ein Ort ist eine Stadt oder ein Dorf."],
      ["Was ist ein Land?", "ein Gebiet mit Grenzen", ["eine Stadt", "ein Dorf", "ein Haus"], "Heimat", "Ein Land hat Grenzen."],
      ["Wie heißt unser Land?", "Deutschland", ["Frankreich", "Italien", "Spanien"], "Heimat", "Wir leben in Deutschland."],
      ["Wie heißt dein Weg zur Schule?", "Schulweg", ["Urlaubsweg", "Wasserweg", "Luftweg"], "Sicherheit", "Der Weg zur Schule heißt Schulweg."],
      ["Wie heißt die Hauptstadt von Deutschland?", "Berlin", ["München", "Hamburg", "Köln"], "Heimat", "Berlin ist die Hauptstadt von Deutschland."],
      ["Mit welcher Farbe zeigt die Ampel: Halt, bleib stehen?", "Rot", ["Grün", "Blau", "Gelb"], "Sicherheit", "Bei Rot bleibst du stehen."],
      ["Welche Farben hat die deutsche Flagge?", "Schwarz, Rot, Gold", ["Blau, Weiß", "Rot, Weiß", "Grün, Weiß"], "Heimat", "Die deutsche Flagge ist schwarz-rot-gold."],
      ["Welche Farben hat die bayerische Flagge?", "Weiß und Blau", ["Schwarz, Rot, Gold", "Rot und Gelb", "Grün und Weiß"], "Heimat", "Die bayerische Flagge ist weiß-blau."],
      ["Was ist eine Flagge?", "ein Tuch mit Farben und Zeichen eines Landes", ["ein Schild", "ein Wappen nur", "eine Karte"], "Heimat", "Eine Flagge zeigt ein Land."],
      ["Was ist ein Wappen?", "ein Zeichen eines Landes oder einer Stadt", ["eine Flagge", "eine Karte", "ein Schild"], "Heimat", "Ein Wappen ist ein Zeichen."],
      ["Was ist eine Karte?", "ein Bild von einem Gebiet", ["ein Foto", "ein Gemälde", "ein Buch"], "Heimat", "Eine Karte zeigt ein Gebiet."],
      ["Womit putzt du dir die Zähne?", "mit der Zahnbürste", ["mit dem Kamm", "mit dem Löffel", "mit dem Stift"], "Gesundheit", "Die Zähne putzt man mit der Zahnbürste."],
      ["Womit wäschst du dir die Hände?", "mit Wasser und Seife", ["mit Sand", "mit Farbe", "mit Öl"], "Gesundheit", "Hände wäscht man mit Wasser und Seife."],
      ["Wie oft am Tag solltest du dir die Zähne putzen?", "zweimal", ["einmal im Monat", "nie", "einmal im Jahr"], "Gesundheit", "Morgens und abends Zähne putzen."],
      ["Was gehört zu einem gesunden Frühstück?", "Vollkornbrot und Obst", ["nur Bonbons", "nur Chips", "nur Limonade"], "Gesundheit", "Vollkornbrot und Obst sind gesund."],
      ["Wann wird es draußen hell?", "am Morgen", ["in der Nacht", "am Abend", "um Mitternacht"], "Zeit", "Am Morgen geht die Sonne auf und es wird hell."],
      ["Wann wird es draußen dunkel?", "am Abend", ["am Morgen", "am Vormittag", "am Mittag"], "Zeit", "Am Abend geht die Sonne unter und es wird dunkel."],
      ["Welche Jahreszeit kommt nach dem Winter?", "Frühling", ["Sommer", "Herbst", "Winter"], "Jahreszeiten", "Nach dem Winter kommt der Frühling."],
      ["Welche Jahreszeit kommt nach dem Frühling?", "Sommer", ["Herbst", "Winter", "Frühling"], "Jahreszeiten", "Nach dem Frühling kommt der Sommer."],
      ["Welche Jahreszeit kommt nach dem Sommer?", "Herbst", ["Winter", "Frühling", "Sommer"], "Jahreszeiten", "Nach dem Sommer kommt der Herbst."],
      ["Welche Jahreszeit kommt nach dem Herbst?", "Winter", ["Frühling", "Sommer", "Herbst"], "Jahreszeiten", "Nach dem Herbst kommt der Winter."],
      ["In welcher Jahreszeit bauen wir einen Schneemann?", "im Winter", ["im Sommer", "im Frühling", "im Herbst"], "Jahreszeiten", "Im Winter liegt Schnee."],
      ["In welcher Jahreszeit baden wir gern im See?", "im Sommer", ["im Winter", "im Herbst", "im Frühling"], "Jahreszeiten", "Im Sommer ist es warm."],
      ["In welcher Jahreszeit fallen die Blätter von den Bäumen?", "im Herbst", ["im Sommer", "im Winter", "im Frühling"], "Jahreszeiten", "Im Herbst fallen die Blätter."],
      ["In welcher Jahreszeit blühen die ersten Blumen?", "im Frühling", ["im Winter", "im Herbst", "im Sommer"], "Jahreszeiten", "Im Frühling blühen die Blumen."],
      ["Was trägst du im Winter, damit dir nicht kalt ist?", "eine warme Jacke", ["eine Badehose", "ein T-Shirt", "Sandalen"], "Jahreszeiten", "Im Winter trägt man warme Kleidung."],
      ["Was ziehst du bei Regen an, damit du trocken bleibst?", "eine Regenjacke", ["eine Badehose", "kurze Hosen", "ein Unterhemd"], "Jahreszeiten", "Eine Regenjacke hält dich trocken."],
      ["Welches Tier hält im Winter Winterschlaf?", "der Igel", ["die Amsel", "der Hund", "die Katze"], "Tiere", "Der Igel hält Winterschlaf."],
      ["Was ist Orientierung?", "wenn man weiß, wo man ist und wohin man geht", ["wenn man sich verlaufen hat", "wenn man nichts weiß", "wenn man verloren ist"], "Heimat", "Orientierung heißt, sich zurechtzufinden."],
      ["Was hilft dir, sicher über die Straße zu kommen?", "der Zebrastreifen", ["ein Ball", "ein Buch", "ein Stift"], "Sicherheit", "Am Zebrastreifen gehst du sicher über die Straße."],
      ["Wer bringt die Kinder mit dem Bus zur Schule?", "der Busfahrer", ["der Bäcker", "der Arzt", "der Koch"], "Berufe", "Der Busfahrer fährt den Bus."],
      ["Wer hilft dir in der Schule beim Lernen?", "die Lehrerin oder der Lehrer", ["der Bäcker", "der Busfahrer", "der Koch"], "Schule", "Die Lehrerin oder der Lehrer hilft beim Lernen."],
      ["Was brauchst du in der Schule zum Schreiben?", "einen Stift", ["einen Löffel", "einen Ball", "eine Gabel"], "Schule", "Zum Schreiben brauchst du einen Stift."],
      ["Was brauchst du in der Schule zum Malen?", "Buntstifte", ["einen Löffel", "eine Zahnbürste", "einen Kamm"], "Schule", "Zum Malen brauchst du Buntstifte."],
      ["Was machst du, bevor du über die Straße gehst?", "Ich schaue nach links und rechts", ["Ich renne los", "Ich schließe die Augen", "Ich spiele"], "Sicherheit", "Vor dem Überqueren schaust du nach links und rechts."],
      ["Wo wartest du, bevor du über die Straße gehst?", "am Straßenrand", ["mitten auf der Straße", "auf dem Fahrradweg", "im Gebüsch"], "Sicherheit", "Du wartest am Straßenrand."],
      ["Mit wem gehst du am besten über eine große Straße?", "mit einem Erwachsenen", ["allein mit geschlossenen Augen", "mit einem Ball", "mit einem Hund ohne Leine"], "Sicherheit", "Ein Erwachsener hilft dir beim Überqueren."],
      ["Was trägst du im Dunkeln, damit dich Autofahrer sehen?", "helle Kleidung oder Reflektoren", ["dunkle Kleidung", "eine Sonnenbrille", "nichts"], "Sicherheit", "Helle Kleidung und Reflektoren machen dich sichtbar."],
      ["Wo gehst du auf dem Schulweg, wenn es einen gibt?", "auf dem Gehweg", ["auf der Fahrbahn", "auf den Gleisen", "auf der Autobahn"], "Sicherheit", "Auf dem Gehweg bist du sicher."],
      ["Was machst du in der Pause auf dem Schulhof?", "Ich spiele mit Freunden", ["Ich schlafe", "Ich koche", "Ich fahre Auto"], "Schule", "In der Pause spielt man mit Freunden."],
      ["Was tust du, wenn ein Kind traurig ist?", "Ich tröste es", ["Ich lache es aus", "Ich gehe weg", "Ich schubse es"], "Zusammenleben", "Freunde trösten einander."],
      ["Was sagst du, wenn dir jemand hilft?", "Danke", ["Gar nichts", "Hau ab", "Nein"], "Zusammenleben", "Wenn dir jemand hilft, sagst du Danke."],
      ["Was sagst du, wenn du etwas haben möchtest?", "Bitte", ["Sofort", "Gib her", "Nie"], "Zusammenleben", "Wenn du etwas möchtest, sagst du bitte."],
      ["Was machst du, wenn du in der Klasse etwas sagen möchtest?", "Ich melde mich", ["Ich schreie", "Ich renne raus", "Ich klopfe auf den Tisch"], "Schule", "In der Klasse meldest du dich."],
      ["Wie fühlst du dich, wenn du ein Geschenk bekommst?", "froh", ["traurig", "wütend", "ängstlich"], "Gefühle", "Ein Geschenk macht meistens froh."],
      ["Wie fühlst du dich, wenn dein Lieblingsspielzeug kaputt geht?", "traurig", ["froh", "stolz", "lustig"], "Gefühle", "Wenn etwas kaputt geht, ist man oft traurig."]
    ],
    2: [
      ["Aus welchem Teil eines Samens wächst die neue Pflanze?", "aus dem Keim", ["aus der Blüte", "aus der Frucht", "aus dem Blatt"], "Pflanzen", "Im Samen steckt der Keim."],
      ["Welcher Teil der Pflanze nimmt Wasser aus der Erde auf?", "die Wurzel", ["die Blüte", "das Blatt", "die Frucht"], "Pflanzen", "Die Wurzel nimmt Wasser und Nährstoffe auf."],
      ["Welcher Teil der Pflanze trägt die Blätter und Blüten?", "der Stängel", ["die Wurzel", "der Samen", "die Erde"], "Pflanzen", "Der Stängel trägt Blätter und Blüten."],
      ["Wo bildet die Pflanze oft ihre Samen?", "in der Frucht", ["in der Wurzel", "im Stängel", "in der Erde"], "Pflanzen", "In der Frucht sind oft die Samen."],
      ["Was braucht eine Bohne zum Keimen?", "Wasser und Wärme", ["nur Dunkelheit", "nur Kälte", "nur Sand ohne Wasser"], "Pflanzen", "Samen keimen mit Wasser und Wärme."],
      ["In welcher Reihenfolge entwickelt sich eine Bohne?", "Samen → Keimling → Pflanze → Blüte → Frucht", ["Blüte → Samen → Frucht → Keimling", "Frucht → Blüte → Samen", "Pflanze → Samen → Keimling"], "Pflanzen", "Zuerst der Samen, zuletzt die Frucht mit neuen Samen."],
      ["Was entsteht aus der Blüte einer Pflanze oft?", "eine Frucht", ["eine Wurzel", "ein Stängel", "ein Blatt"], "Pflanzen", "Aus der Blüte wird oft eine Frucht."],
      ["Welcher Baum hat Nadeln statt Blätter?", "Fichte", ["Buche", "Eiche", "Ahorn"], "Pflanzen", "Nadelbäume wie die Fichte haben Nadeln."],
      ["Welcher Baum hat Blätter und keine Nadeln?", "Buche", ["Fichte", "Tanne", "Kiefer"], "Pflanzen", "Laubbäume wie die Buche haben Blätter."],
      ["Wie heißt die Frucht der Eiche?", "Eichel", ["Buchecker", "Kastanie", "Zapfen"], "Pflanzen", "Die Frucht der Eiche ist die Eichel."],
      ["Wie heißt die Frucht der Buche?", "Buchecker", ["Eichel", "Kastanie", "Zapfen"], "Pflanzen", "Die Frucht der Buche ist die Buchecker."],
      ["Was tragen Nadelbäume als Früchte?", "Zapfen", ["Eicheln", "Äpfel", "Bucheckern"], "Pflanzen", "Nadelbäume tragen Zapfen."],
      ["Welches Tier ist ein Säugetier?", "Igel", ["Amsel", "Forelle", "Frosch"], "Tiere", "Säugetiere säugen ihre Jungen mit Milch."],
      ["Welches Tier ist ein Vogel?", "Amsel", ["Igel", "Forelle", "Frosch"], "Tiere", "Vögel haben Federn und legen Eier."],
      ["Welches Tier ist ein Fisch?", "Forelle", ["Igel", "Amsel", "Frosch"], "Tiere", "Fische leben im Wasser und atmen mit Kiemen."],
      ["Welches Tier ist ein Amphibium?", "Frosch", ["Igel", "Amsel", "Forelle"], "Tiere", "Frösche leben im Wasser und an Land."],
      ["Wie heißt die Entwicklung vom Ei zum Frosch?", "Frosch → Laich → Kaulquappe → Frosch", ["Ei → Küken → Huhn", "Raupe → Puppe → Schmetterling", "Larve → Käfer"], "Tiere", "Aus dem Laich schlüpfen Kaulquappen, daraus werden Frösche."],
      ["Wie entwickelt sich ein Schmetterling?", "Ei → Raupe → Puppe → Schmetterling", ["Ei → Kaulquappe → Frosch", "Ei → Küken → Huhn", "Samen → Keimling"], "Tiere", "Der Schmetterling verpuppt sich, bevor er schlüpft."],
      ["Was frisst eine Raupe?", "Blätter", ["Fleisch", "Fisch", "Brot"], "Tiere", "Raupen fressen Blätter."],
      ["Was frisst ein Fuchs?", "Mäuse und andere kleine Tiere", ["nur Gras", "nur Blätter", "nur Heu"], "Tiere", "Der Fuchs ist ein Fleischfresser."],
      ["Was frisst ein Reh?", "Gräser, Kräuter und Blätter", ["Mäuse", "Fleisch", "Fische"], "Tiere", "Das Reh ist ein Pflanzenfresser."],
      ["Welches Tier ist ein Pflanzenfresser?", "Reh", ["Fuchs", "Katze", "Hund"], "Tiere", "Pflanzenfresser fressen Pflanzen."],
      ["Welches Tier ist ein Fleischfresser?", "Fuchs", ["Reh", "Kuh", "Hase"], "Tiere", "Fleischfresser fressen andere Tiere."],
      ["Was ist ein Allesfresser?", "ein Tier, das Pflanzen und Fleisch frisst", ["ein Tier, das nur Pflanzen frisst", "ein Tier, das nur Fleisch frisst", "ein Tier, das nichts frisst"], "Tiere", "Schweine und Menschen sind Allesfresser."],
      ["Wo lebt der Maulwurf?", "unter der Erde", ["im Wasser", "im Nest auf dem Baum", "in der Luft"], "Tiere", "Der Maulwurf gräbt Gänge unter der Erde."],
      ["Wo lebt der Biber?", "am Wasser", ["in der Wüste", "auf dem Berg", "in der Luft"], "Tiere", "Der Biber baut Burgen am Wasser."],
      ["Welches Tier baut eine Burg aus Ästen im Wasser?", "Biber", ["Maulwurf", "Igel", "Fuchs"], "Tiere", "Der Biber baut Burgen."],
      ["Was macht der Specht?", "er klopft mit dem Schnabel an Bäume", ["er schwimmt", "er gräbt Höhlen unter Wasser", "er baut Dämme"], "Tiere", "Der Specht sucht Insekten im Holz."],
      ["Wohin gehört eine Bananenschale?", "in die Biotonne", ["in den Glascontainer", "in die Papiertonne", "in den Restmüll immer"], "Mülltrennung", "Obst- und Gemüsereste kommen in die Biotonne."],
      ["Wohin gehört eine Zeitung?", "in die Papiertonne", ["in die Biotonne", "in den Glascontainer", "in den Gelben Sack"], "Mülltrennung", "Papier kommt in die Papiertonne."],
      ["Wohin gehört eine leere Glasflasche?", "in den Glascontainer", ["in die Biotonne", "in die Papiertonne", "in den Restmüll"], "Mülltrennung", "Glas kommt in den Glascontainer."],
      ["Wohin gehört ein Joghurtbecher aus Plastik?", "in den Gelben Sack oder die Gelbe Tonne", ["in die Biotonne", "in die Papiertonne", "in den Glascontainer"], "Mülltrennung", "Verpackungen aus Plastik kommen in den Gelben Sack."],
      ["Wohin gehören Batterien?", "zur Sammelstelle für Batterien", ["in die Biotonne", "in die Papiertonne", "in den Glascontainer"], "Mülltrennung", "Batterien sind Sondermüll und gehören zur Sammelstelle."],
      ["Warum trennen wir Müll?", "damit Rohstoffe wiederverwendet werden können", ["damit es mehr Müll gibt", "damit alles verbrannt wird", "ohne Grund"], "Mülltrennung", "Mülltrennung ermöglicht Recycling."],
      ["Was bedeutet Recycling?", "aus alten Stoffen neue Produkte herstellen", ["Müll in den Wald werfen", "alles wegwerfen", "Müll vergraben"], "Mülltrennung", "Recycling heißt wiederverwerten."],
      ["Was kann man aus Altpapier herstellen?", "neues Papier", ["Glas", "Metall", "Sand"], "Mülltrennung", "Aus Altpapier wird neues Papier."],
      ["Was kann man aus Altglas herstellen?", "neues Glas", ["Papier", "Holz", "Stoff"], "Mülltrennung", "Glas kann eingeschmolzen und neu geformt werden."],
      ["Was ist Kompost?", "Erde, die aus verrotteten Pflanzenresten entsteht", ["Plastik", "Glas", "Metall"], "Mülltrennung", "Kompost ist guter Dünger für Pflanzen."],
      ["Wie viele Monate hat ein Jahr?", "12", ["7", "10", "24"], "Kalender", "Ein Jahr hat 12 Monate."],
      ["Wie viele Tage hat eine Woche?", "7", ["5", "6", "12"], "Kalender", "Eine Woche hat 7 Tage."],
      ["Wie viele Tage hat der Februar in einem normalen Jahr?", "28", ["30", "31", "29"], "Kalender", "Der Februar hat 28 Tage, im Schaltjahr 29."],
      ["Wie viele Tage hat der Februar in einem Schaltjahr?", "29", ["28", "30", "31"], "Kalender", "Im Schaltjahr hat der Februar 29 Tage."],
      ["Wie viele Tage hat der April?", "30", ["28", "31", "29"], "Kalender", "April, Juni, September und November haben 30 Tage."],
      ["Wie viele Tage hat der Januar?", "31", ["30", "28", "29"], "Kalender", "Januar hat 31 Tage."],
      ["Wie viele Tage hat ein Jahr?", "365", ["360", "366 immer", "300"], "Kalender", "Ein Jahr hat 365 Tage, im Schaltjahr 366."],
      ["Wie oft gibt es ein Schaltjahr?", "alle 4 Jahre", ["jedes Jahr", "alle 2 Jahre", "alle 10 Jahre"], "Kalender", "Alle 4 Jahre ist ein Schaltjahr."],
      ["Welcher Monat hat 28 oder 29 Tage?", "Februar", ["Januar", "März", "April"], "Kalender", "Nur der Februar hat 28 oder 29 Tage."],
      ["Welche Jahreszeit beginnt im März?", "Frühling", ["Sommer", "Herbst", "Winter"], "Kalender", "Der Frühling beginnt im März."],
      ["Welche Jahreszeit beginnt im Juni?", "Sommer", ["Frühling", "Herbst", "Winter"], "Kalender", "Der Sommer beginnt im Juni."],
      ["Welche Jahreszeit beginnt im September?", "Herbst", ["Frühling", "Sommer", "Winter"], "Kalender", "Der Herbst beginnt im September."],
      ["Welche Jahreszeit beginnt im Dezember?", "Winter", ["Frühling", "Sommer", "Herbst"], "Kalender", "Der Winter beginnt im Dezember."],
      ["Was zieht ein Magnet an?", "Gegenstände aus Eisen", ["Holz", "Glas", "Papier"], "Magnet", "Magnete ziehen Eisen an."],
      ["Zieht ein Magnet Holz an?", "Nein", ["Ja", "Nur im Winter", "Nur wenn es nass ist"], "Magnet", "Holz wird nicht vom Magneten angezogen."],
      ["Wie viele Pole hat ein Magnet?", "2", ["1", "3", "4"], "Magnet", "Ein Magnet hat einen Nordpol und einen Südpol."],
      ["Wie heißen die Enden eines Magneten?", "Nordpol und Südpol", ["Ostpol und Westpol", "Pluspol und Minuspol nur", "Anfang und Ende"], "Magnet", "Magnete haben Nordpol und Südpol."],
      ["Was passiert, wenn sich zwei gleiche Pole treffen?", "sie stoßen sich ab", ["sie ziehen sich an", "nichts", "sie kleben zusammen"], "Magnet", "Gleiche Pole stoßen sich ab, ungleiche ziehen sich an."],
      ["Was passiert, wenn sich Nordpol und Südpol treffen?", "sie ziehen sich an", ["sie stoßen sich ab", "nichts", "sie werden warm"], "Magnet", "Ungleiche Pole ziehen sich an."],
      ["Wozu benutzt man einen Kompass?", "um die Himmelsrichtungen zu bestimmen", ["um die Uhrzeit zu messen", "um zu wiegen", "um die Temperatur zu messen"], "Magnet", "Die Kompassnadel ist magnetisch und zeigt nach Norden."],
      ["Wohin zeigt die Nadel eines Kompasses?", "nach Norden", ["nach Süden", "nach Osten", "nach Westen"], "Magnet", "Die Kompassnadel zeigt nach Norden."],
      ["Welche drei Zustände kann Wasser haben?", "fest, flüssig und gasförmig", ["nur flüssig", "nur fest", "heiß und kalt"], "Wasser", "Eis ist fest, Wasser flüssig, Wasserdampf gasförmig."],
      ["Was ist Eis?", "gefrorenes Wasser", ["flüssiges Wasser", "Wasserdampf", "Schnee aus Sand"], "Wasser", "Eis ist Wasser im festen Zustand."],
      ["Bei welcher Temperatur gefriert Wasser?", "bei 0 °C", ["bei 10 °C", "bei 100 °C", "bei 50 °C"], "Wasser", "Bei 0 °C wird Wasser zu Eis."],
      ["Bei welcher Temperatur kocht Wasser?", "bei 100 °C", ["bei 0 °C", "bei 50 °C", "bei 10 °C"], "Wasser", "Bei 100 °C kocht Wasser."],
      ["Was passiert, wenn Eis warm wird?", "es schmilzt", ["es gefriert", "es wird härter", "es wird zu Sand"], "Wasser", "Eis schmilzt zu Wasser."],
      ["Was passiert, wenn Wasser kocht?", "es verdampft", ["es gefriert", "es wird zu Eis", "es wird fest"], "Wasser", "Beim Kochen wird Wasser zu Wasserdampf."],
      ["Was ist Wasserdampf?", "Wasser im gasförmigen Zustand", ["Wasser im festen Zustand", "Eis", "Schnee"], "Wasser", "Wasserdampf ist gasförmig."],
      ["Was passiert mit Wasserdampf an einer kalten Scheibe?", "er wird wieder zu Wasser", ["er wird zu Eis sofort", "er verschwindet für immer", "er wird zu Sand"], "Wasser", "Wasserdampf kondensiert an kalten Flächen zu Wasser."],
      ["Schwimmt Holz auf dem Wasser?", "Ja", ["Nein", "Nur im Winter", "Nur wenn es schwer ist"], "Wasser", "Holz schwimmt."],
      ["Was passiert mit einem Stein im Wasser?", "er sinkt", ["er schwimmt", "er fliegt", "er löst sich auf"], "Wasser", "Steine sinken."],
      ["Was löst sich in Wasser auf?", "Salz", ["Sand", "ein Stein", "Holz"], "Wasser", "Salz löst sich in Wasser auf."],
      ["Was löst sich nicht in Wasser auf?", "Sand", ["Salz", "Zucker", "Brausetablette"], "Wasser", "Sand löst sich nicht auf."],
      ["Woraus besteht Luft?", "aus verschiedenen Gasen, zum Beispiel Sauerstoff", ["aus Wasser", "aus Sand", "aus Stein"], "Luft", "Luft ist ein Gemisch aus Gasen."],
      ["Welches Gas aus der Luft brauchen wir zum Atmen?", "Sauerstoff", ["Stickstoff nur", "Kohlendioxid", "Wasserdampf"], "Luft", "Wir brauchen Sauerstoff zum Atmen."],
      ["Kann man Luft sehen?", "Nein", ["Ja", "Nur nachts", "Nur im Winter"], "Luft", "Luft ist unsichtbar."],
      ["Was ist Wind?", "bewegte Luft", ["stehendes Wasser", "Sand", "Rauch"], "Luft", "Wind ist bewegte Luft."],
      ["Was zeigt, dass Luft Raum einnimmt?", "ein aufgeblasener Luftballon", ["ein leerer Teller", "ein Stein", "ein Buch"], "Luft", "Ein Luftballon ist mit Luft gefüllt."],
      ["Was passiert mit einem Luftballon unter Wasser, wenn man ihn öffnet?", "Luftblasen steigen auf", ["nichts", "er wird schwerer", "er sinkt mit Wasser"], "Luft", "Luft steigt im Wasser als Blasen auf."],
      ["Was ist ein Klassenrat?", "eine Besprechung der Klasse über gemeinsame Themen", ["eine Prüfung", "eine Pause", "ein Ausflug"], "Zusammenleben", "Im Klassenrat besprechen Kinder gemeinsam Anliegen."],
      ["Was ist ein Klassensprecher?", "ein Kind, das die Klasse vertritt", ["die Lehrerin", "der Hausmeister", "ein Elternteil"], "Zusammenleben", "Klassensprecher werden von der Klasse gewählt."],
      ["Wie wird ein Klassensprecher bestimmt?", "durch eine Wahl", ["durch Los ohne Wahl immer", "vom Hausmeister", "vom Busfahrer"], "Zusammenleben", "Die Klasse wählt ihre Klassensprecher."],
      ["Was ist eine Wahl?", "wenn mehrere Menschen abstimmen", ["wenn einer allein entscheidet", "ein Spiel", "eine Prüfung"], "Zusammenleben", "Bei einer Wahl stimmt man ab."],
      ["Was ist ein Klassenplan?", "eine Übersicht über Aufgaben und Dienste in der Klasse", ["ein Stundenplan für Züge", "ein Speiseplan", "ein Fahrplan"], "Zusammenleben", "Im Klassenplan stehen Klassendienste."],
      ["Was ist ein Klassendienst?", "eine Aufgabe, die Kinder für die Klasse übernehmen", ["eine Hausaufgabe", "eine Prüfung", "eine Strafe"], "Zusammenleben", "Zum Beispiel Tafeldienst oder Blumendienst."],
      ["Was macht der Tafeldienst?", "er wischt die Tafel", ["er kocht", "er fährt Bus", "er putzt die Fenster von außen"], "Zusammenleben", "Der Tafeldienst wischt die Tafel."],
      ["Was macht der Blumendienst?", "er gießt die Pflanzen", ["er wischt die Tafel", "er kehrt den Hof", "er verteilt Hefte"], "Zusammenleben", "Der Blumendienst gießt die Pflanzen."],
      ["Warum gibt es Regeln in der Klasse?", "damit alle gut zusammen lernen und leben können", ["damit es Streit gibt", "damit einer alles darf", "ohne Grund"], "Zusammenleben", "Regeln helfen allen."],
      ["Was ist ein Streit?", "wenn Menschen sich nicht einig sind und ärgern", ["wenn alle lachen", "wenn alle spielen", "wenn alle einig sind"], "Zusammenleben", "Streit kann man mit Reden lösen."],
      ["Was hilft, einen Streit zu lösen?", "miteinander sprechen und zuhören", ["schlagen", "schreien", "weglaufen"], "Zusammenleben", "Sprechen und Zuhören helfen."],
      ["Was ist ein Kompromiss?", "wenn beide Seiten etwas nachgeben", ["wenn einer alles bekommt", "wenn niemand nachgibt", "wenn man streitet"], "Zusammenleben", "Beim Kompromiss geben beide etwas nach."],
      ["Wie viele Beine hat ein Insekt?", "6", ["4", "8", "2"], "Tiere", "Insekten haben sechs Beine."],
      ["Wie viele Beine hat eine Spinne?", "8", ["6", "4", "2"], "Tiere", "Spinnen haben acht Beine."],
      ["Ist eine Spinne ein Insekt?", "Nein", ["Ja", "Nur im Sommer", "Nur wenn sie klein ist"], "Tiere", "Spinnen haben acht Beine und sind keine Insekten."],
      ["Welches Tier ist ein Insekt?", "Biene", ["Spinne", "Hund", "Forelle"], "Tiere", "Bienen sind Insekten."],
      ["Was sammeln Bienen?", "Nektar und Pollen", ["Nüsse", "Steine", "Blätter"], "Tiere", "Bienen sammeln Nektar und Pollen."],
      ["Warum sind Bienen wichtig für Pflanzen?", "sie bestäuben die Blüten", ["sie fressen die Wurzeln", "sie trinken das Wasser", "sie fällen Bäume"], "Tiere", "Ohne Bestäubung entstehen weniger Früchte."],
      ["Was machen Bienen aus Nektar?", "Honig", ["Milch", "Butter", "Käse"], "Tiere", "Bienen machen Honig."],
      ["Wo leben Bienen?", "im Bienenstock", ["im Wasser", "unter der Erde nur", "im Nest auf dem Wasser"], "Tiere", "Bienen leben im Bienenstock."],
      ["Wie heißt die Königin im Bienenvolk?", "Bienenkönigin", ["Arbeiterin", "Drohne", "Ameise"], "Tiere", "Die Bienenkönigin legt die Eier."],
      ["Was ist ein Ameisenhaufen?", "das Zuhause von Ameisen", ["das Zuhause von Bienen", "das Zuhause von Vögeln", "das Zuhause von Fischen"], "Tiere", "Ameisen leben im Ameisenhaufen."],
      ["Was tragen Ameisen?", "schwere Lasten im Verhältnis zu ihrer Größe", ["nichts", "nur Wasser", "nur Steine so groß wie Häuser"], "Tiere", "Ameisen sind sehr stark."],
      ["Welcher Vogel kann nicht fliegen?", "Pinguin", ["Amsel", "Spatz", "Adler"], "Tiere", "Pinguine können nicht fliegen, aber gut schwimmen."],
      ["Welcher Vogel ist nachtaktiv?", "Eule", ["Amsel", "Spatz", "Schwalbe"], "Tiere", "Eulen jagen in der Nacht."],
      ["Was frisst eine Eule?", "Mäuse", ["Gras", "Blätter", "Nektar"], "Tiere", "Eulen fressen Mäuse."],
      ["Welcher Vogel baut sein Nest oft unter dem Dach?", "Schwalbe", ["Pinguin", "Ente", "Strauß"], "Tiere", "Schwalben bauen Nester unter Dächern."],
      ["Was ist ein Zugvogel?", "ein Vogel, der im Winter in wärmere Länder fliegt", ["ein Vogel, der im Winter bleibt", "ein Vogel, der nicht fliegt", "ein Vogel, der im Wasser lebt"], "Tiere", "Zugvögel ziehen im Winter weg."],
      ["Was ist ein Standvogel?", "ein Vogel, der auch im Winter bei uns bleibt", ["ein Vogel, der wegzieht", "ein Vogel, der nicht fliegt", "ein Fisch"], "Tiere", "Standvögel bleiben im Winter hier."],
      ["Welcher Vogel ist ein Zugvogel?", "Storch", ["Amsel", "Meise", "Spatz"], "Tiere", "Der Storch zieht im Winter in den Süden."],
      ["Welcher Vogel ist ein Standvogel?", "Meise", ["Storch", "Schwalbe", "Kuckuck"], "Tiere", "Meisen bleiben im Winter bei uns."],
      ["Was fressen Meisen im Winter gern?", "Körner und Samen", ["Schokolade", "Salz", "Brot mit Butter"], "Tiere", "Körner sind gutes Vogelfutter."],
      ["Warum soll man Vögel im Winter nicht mit Brot füttern?", "weil Brot ihnen schadet", ["weil Brot zu teuer ist", "weil Vögel Brot nicht sehen", "ohne Grund"], "Tiere", "Brot ist kein gutes Vogelfutter."],
      ["Was ist ein Futterhäuschen?", "ein Platz, an dem Vögel im Winter Futter finden", ["ein Nest", "ein Stall", "ein Käfig"], "Tiere", "Im Futterhäuschen finden Vögel Futter."],
      ["Wann bauen viele Vögel ihre Nester?", "im Frühling", ["im Winter", "im Herbst", "nie"], "Tiere", "Im Frühling brüten viele Vögel."],
      ["Was legen Vögel?", "Eier", ["Samen", "Milch", "Nüsse"], "Tiere", "Vögel legen Eier."],
      ["Was schlüpft aus einem Vogelei?", "ein Küken", ["eine Kaulquappe", "eine Raupe", "ein Welpe"], "Tiere", "Aus dem Ei schlüpft ein Küken."],
      ["Wie heißt ein junger Hund?", "Welpe", ["Küken", "Fohlen", "Kalb"], "Tiere", "Ein junger Hund ist ein Welpe."],
      ["Wie heißt ein junges Pferd?", "Fohlen", ["Welpe", "Küken", "Kalb"], "Tiere", "Ein junges Pferd ist ein Fohlen."],
      ["Wie heißt ein junges Rind?", "Kalb", ["Welpe", "Fohlen", "Küken"], "Tiere", "Ein junges Rind ist ein Kalb."],
      ["Wie heißt ein junges Schaf?", "Lamm", ["Welpe", "Fohlen", "Kalb"], "Tiere", "Ein junges Schaf ist ein Lamm."],
      ["Wie heißt ein junges Schwein?", "Ferkel", ["Lamm", "Kalb", "Welpe"], "Tiere", "Ein junges Schwein ist ein Ferkel."],
      ["Wie heißt ein junges Huhn?", "Küken", ["Lamm", "Ferkel", "Kalb"], "Tiere", "Ein junges Huhn ist ein Küken."],
      ["Was gibt das Schaf?", "Wolle", ["Milch nur", "Eier", "Honig"], "Tiere", "Schafe geben Wolle."],
      ["Was gibt die Kuh?", "Milch", ["Wolle", "Eier", "Honig"], "Tiere", "Kühe geben Milch."],
      ["Was gibt das Huhn?", "Eier", ["Milch", "Wolle", "Honig"], "Tiere", "Hühner legen Eier."],
      ["Was gibt die Biene?", "Honig", ["Milch", "Wolle", "Eier"], "Tiere", "Bienen machen Honig."],
      ["Wo lebt ein Fisch?", "im Wasser", ["in der Luft", "unter der Erde", "auf dem Baum"], "Tiere", "Fische leben im Wasser."],
      ["Womit atmet ein Fisch?", "mit Kiemen", ["mit Lungen", "mit der Haut nur", "mit der Nase"], "Tiere", "Fische atmen mit Kiemen."],
      ["Womit bewegt sich ein Fisch?", "mit Flossen", ["mit Beinen", "mit Flügeln", "mit Pfoten"], "Tiere", "Fische bewegen sich mit Flossen."],
      ["Was bedeckt den Körper vieler Fische?", "Schuppen", ["Federn", "Fell", "Haare"], "Tiere", "Viele Fische haben Schuppen."],
      ["Was bedeckt den Körper eines Vogels?", "Federn", ["Schuppen", "Fell", "Stacheln"], "Tiere", "Vögel haben Federn."],
      ["Was bedeckt den Körper eines Hundes?", "Fell", ["Federn", "Schuppen", "Stacheln"], "Tiere", "Hunde haben Fell."],
      ["Was hat der Igel auf dem Rücken?", "Stacheln", ["Federn", "Schuppen", "Wolle"], "Tiere", "Der Igel hat Stacheln."],
      ["Was macht der Igel im Winter?", "er hält Winterschlaf", ["er zieht in den Süden", "er baut ein Nest im Baum", "er schwimmt"], "Tiere", "Der Igel hält Winterschlaf."],
      ["Was macht das Eichhörnchen im Herbst?", "es sammelt Vorräte", ["es hält Winterschlaf", "es zieht in den Süden", "es legt Eier"], "Tiere", "Eichhörnchen sammeln Nüsse."],
      ["Hält das Eichhörnchen Winterschlaf?", "Nein, es hält Winterruhe", ["Ja", "Nur im Sommer", "Nur im Frühling"], "Tiere", "Eichhörnchen halten Winterruhe und wachen zwischendurch auf."],
      ["Welches Tier hält Winterruhe?", "Eichhörnchen", ["Igel", "Fledermaus", "Murmeltier"], "Tiere", "Das Eichhörnchen hält Winterruhe."],
      ["Welches Tier hält Winterschlaf?", "Igel", ["Eichhörnchen", "Reh", "Fuchs"], "Tiere", "Der Igel hält Winterschlaf."],
      ["Was ist Winterschlaf?", "ein tiefer Schlaf über den Winter", ["ein kurzer Schlaf", "ein Flug in den Süden", "ein Spiel"], "Tiere", "Beim Winterschlaf schlafen Tiere lange."],
      ["Was frisst der Igel?", "Insekten, Würmer und Schnecken", ["Milch", "Brot", "Schokolade"], "Tiere", "Igel fressen Insekten. Milch ist schlecht für sie."],
      ["Darf man einem Igel Milch geben?", "Nein", ["Ja", "Ja, im Winter", "Ja, wenn sie warm ist"], "Tiere", "Milch ist schlecht für Igel."],
      ["Was ist ein Lebensraum?", "der Ort, an dem ein Tier oder eine Pflanze lebt", ["ein Spielplatz", "ein Klassenzimmer", "ein Geschäft"], "Lebensräume", "Jeder Lebensraum bietet bestimmte Bedingungen."],
      ["Welcher Lebensraum ist ein Teich?", "ein Lebensraum im und am Wasser", ["ein Lebensraum in der Wüste", "ein Lebensraum im Gebirge", "ein Lebensraum in der Stadt nur"], "Lebensräume", "Im Teich leben viele Tiere und Pflanzen."],
      ["Welches Tier lebt im Teich?", "Frosch", ["Fuchs", "Reh", "Eichhörnchen"], "Lebensräume", "Frösche leben am und im Teich."],
      ["Welche Pflanze wächst im Teich?", "Seerose", ["Eiche", "Buche", "Tanne"], "Lebensräume", "Seerosen wachsen im Wasser."],
      ["Welches Tier lebt im Wald?", "Reh", ["Forelle", "Frosch nur", "Wal"], "Lebensräume", "Rehe leben im Wald."],
      ["Was ist eine Wiese?", "ein Lebensraum mit Gras und Blumen", ["ein Wald", "ein Teich", "eine Straße"], "Lebensräume", "Auf der Wiese leben viele Insekten."],
      ["Welches Tier lebt auf der Wiese?", "Schmetterling", ["Forelle", "Biber", "Wal"], "Lebensräume", "Schmetterlinge leben auf Wiesen."],
      ["Was ist ein Wald?", "ein Lebensraum mit vielen Bäumen", ["eine Wiese", "ein Teich", "eine Straße"], "Lebensräume", "Im Wald stehen viele Bäume."],
      ["Welche Stockwerke hat der Wald?", "Bodenschicht, Krautschicht, Strauchschicht und Baumschicht", ["nur eine Schicht", "zwei Schichten", "keine Schichten"], "Lebensräume", "Der Wald hat mehrere Stockwerke."],
      ["Was ist die Baumschicht?", "die oberste Schicht des Waldes mit den Baumkronen", ["die Bodenschicht", "die Krautschicht", "die Strauchschicht"], "Lebensräume", "Die Baumschicht ist oben."],
      ["Was ist die Bodenschicht?", "der Waldboden mit Laub und Moos", ["die Baumschicht", "die Strauchschicht", "die Krautschicht"], "Lebensräume", "Die Bodenschicht ist unten."],
      ["Was ist Moos?", "eine kleine Pflanze, die feuchte Stellen mag", ["ein Tier", "ein Stein", "ein Pilz"], "Pflanzen", "Moos wächst an feuchten Stellen."],
      ["Ist ein Pilz eine Pflanze?", "Nein, Pilze sind eine eigene Gruppe", ["Ja", "Ja, ein Baum", "Ja, ein Moos"], "Pflanzen", "Pilze sind weder Pflanzen noch Tiere."],
      ["Welcher Pilz ist giftig?", "Fliegenpilz", ["Champignon", "Steinpilz", "Pfifferling"], "Pflanzen", "Der Fliegenpilz ist giftig."],
      ["Darf man unbekannte Pilze essen?", "Nein", ["Ja", "Ja, wenn sie schön sind", "Ja, wenn sie klein sind"], "Pflanzen", "Unbekannte Pilze können giftig sein."],
      ["Was ist ein Champignon?", "ein essbarer Pilz", ["ein giftiger Pilz", "eine Blume", "ein Baum"], "Pflanzen", "Champignons kann man essen."],
      ["Was ist ein Steinpilz?", "ein essbarer Pilz", ["ein giftiger Pilz", "eine Blume", "ein Baum"], "Pflanzen", "Steinpilze sind essbar."],
      ["Was ist ein Pfifferling?", "ein essbarer Pilz", ["ein giftiger Pilz", "eine Blume", "ein Baum"], "Pflanzen", "Pfifferlinge sind essbar."],
      ["Wo wachsen viele Pilze?", "im Wald", ["in der Wüste", "im Meer", "auf der Straße"], "Pflanzen", "Viele Pilze wachsen im Wald."],
      ["Was ist ein Blatt?", "ein Teil der Pflanze, der oft grün ist", ["ein Teil der Wurzel", "ein Samen", "eine Frucht"], "Pflanzen", "Blätter sind oft grün."],
      ["Warum sind Blätter grün?", "wegen des Blattgrüns", ["wegen des Wassers", "wegen der Erde", "wegen der Sonne allein"], "Pflanzen", "Das Blattgrün färbt die Blätter grün."],
      ["Was machen Blätter mit Sonnenlicht?", "sie nutzen es, um Nahrung herzustellen", ["sie werfen es weg", "sie speichern es als Wasser", "sie machen daraus Sand"], "Pflanzen", "Pflanzen stellen mit Licht Nahrung her."],
      ["Was geben Pflanzen an die Luft ab?", "Sauerstoff", ["Rauch", "Staub", "Abgas"], "Pflanzen", "Pflanzen geben Sauerstoff ab."],
      ["Was nehmen Pflanzen aus der Luft auf?", "Kohlendioxid", ["Sauerstoff nur", "Rauch", "Staub"], "Pflanzen", "Pflanzen nehmen Kohlendioxid auf."],
      ["Was ist eine Knospe?", "eine noch geschlossene Blüte oder ein junges Blatt", ["eine Frucht", "eine Wurzel", "ein Samen"], "Pflanzen", "Aus Knospen werden Blüten oder Blätter."],
      ["Wann öffnen sich viele Knospen?", "im Frühling", ["im Winter", "im Herbst", "nie"], "Pflanzen", "Im Frühling öffnen sich Knospen."],
      ["Was ist eine Zwiebel als Pflanzenteil?", "ein Speicherorgan unter der Erde", ["eine Blüte", "ein Blatt", "eine Frucht"], "Pflanzen", "Zwiebeln speichern Nährstoffe."],
      ["Was ist eine Kartoffel?", "eine Knolle unter der Erde", ["eine Frucht am Baum", "eine Blüte", "ein Blatt"], "Pflanzen", "Kartoffeln sind Knollen."],
      ["Was ist eine Karotte?", "eine Wurzel, die wir essen", ["eine Frucht am Baum", "eine Blüte", "ein Blatt"], "Pflanzen", "Karotten sind Wurzeln."],
      ["Was ist ein Apfel?", "eine Frucht", ["eine Wurzel", "ein Blatt", "ein Stängel"], "Pflanzen", "Äpfel sind Früchte."],
      ["Was ist eine Kirsche?", "eine Frucht", ["eine Wurzel", "ein Blatt", "ein Stängel"], "Pflanzen", "Kirschen sind Früchte."],
      ["Was ist eine Nuss?", "eine Frucht mit harter Schale", ["eine Wurzel", "ein Blatt", "eine Blüte"], "Pflanzen", "Nüsse haben eine harte Schale."],
      ["Welches Tier sammelt Nüsse?", "Eichhörnchen", ["Fisch", "Frosch", "Biene"], "Tiere", "Eichhörnchen sammeln Nüsse."],
      ["Was ist ein Vorrat?", "etwas, das man für später aufbewahrt", ["etwas, das man sofort wegwirft", "etwas, das man verliert", "etwas, das man vergisst"], "Tiere", "Vorräte helfen über den Winter."],
      ["Welches Tier legt Wintervorräte an?", "Eichhörnchen", ["Igel", "Frosch", "Schwalbe"], "Tiere", "Eichhörnchen legen Vorräte an."],
      ["Was ist ein Nest?", "ein Zuhause für Vögel", ["ein Zuhause für Fische", "ein Stall", "ein Bau"], "Tiere", "Vögel bauen Nester."],
      ["Was ist ein Bau?", "ein Zuhause von Tieren unter der Erde", ["ein Nest", "ein Stall", "ein Teich"], "Tiere", "Füchse leben in einem Bau."],
      ["Wo lebt der Fuchs?", "in einem Bau", ["in einem Nest", "im Wasser", "im Bienenstock"], "Tiere", "Der Fuchs lebt in einem Bau."],
      ["Wo lebt die Maus oft?", "in einem Loch oder Bau", ["im Nest auf dem Wasser", "im Bienenstock", "im Meer"], "Tiere", "Mäuse leben in Löchern."],
      ["Was frisst die Katze gern?", "Mäuse", ["Gras", "Blätter", "Heu"], "Tiere", "Katzen jagen Mäuse."],
      ["Was ist ein Haustier?", "ein Tier, das bei Menschen lebt", ["ein wildes Tier", "eine Pflanze", "ein Stein"], "Tiere", "Hunde und Katzen sind Haustiere."],
      ["Was braucht ein Haustier?", "Futter, Wasser, Pflege und Zuwendung", ["nichts", "nur Spielzeug", "nur Fernsehen"], "Tiere", "Haustiere brauchen Pflege."],
      ["Was ist artgerecht?", "wenn ein Tier so leben kann, wie es seine Art braucht", ["wenn ein Tier eingesperrt ist", "wenn ein Tier hungert", "wenn ein Tier allein ist"], "Tiere", "Tiere sollen artgerecht leben."],
      ["Darf man Tiere quälen?", "Nein", ["Ja", "Nur kleine", "Nur wenn niemand schaut"], "Tiere", "Tiere muss man gut behandeln."],
      ["Was ist Tierschutz?", "der Schutz von Tieren", ["das Quälen von Tieren", "das Jagen von Tieren", "das Einsperren von Tieren"], "Tiere", "Tierschutz schützt Tiere."],
      ["Was ist Naturschutz?", "der Schutz der Natur", ["das Zerstören der Natur", "das Verschmutzen", "das Wegwerfen"], "Umwelt", "Naturschutz schützt die Natur."],
      ["Was ist ein Naturschutzgebiet?", "ein Gebiet, in dem die Natur besonders geschützt wird", ["ein Parkplatz", "eine Fabrik", "eine Straße"], "Umwelt", "In Naturschutzgebieten ist die Natur geschützt."],
      ["Was darf man im Naturschutzgebiet nicht?", "Pflanzen ausreißen und Tiere stören", ["leise beobachten", "auf Wegen gehen", "Vögel beobachten"], "Umwelt", "Im Naturschutzgebiet schützt man Pflanzen und Tiere."],
      ["Was ist Müll?", "Dinge, die weggeworfen werden", ["frisches Obst", "neue Bücher", "sauberes Wasser"], "Mülltrennung", "Müll sind Abfälle."],
      ["Was ist Restmüll?", "Müll, der in keine andere Tonne gehört", ["Papier", "Glas", "Bioabfall"], "Mülltrennung", "Restmüll kommt in die Restmülltonne."],
      ["Welche Farbe hat die Restmülltonne oft?", "grau oder schwarz", ["blau", "gelb", "grün"], "Mülltrennung", "Die Restmülltonne ist oft grau oder schwarz."],
      ["Welche Farbe hat die Papiertonne oft?", "blau", ["gelb", "braun", "schwarz"], "Mülltrennung", "Die Papiertonne ist oft blau."],
      ["Welche Farbe hat der Gelbe Sack?", "gelb", ["blau", "braun", "schwarz"], "Mülltrennung", "Der Gelbe Sack ist gelb."],
      ["Welche Farbe hat die Biotonne oft?", "braun oder grün", ["blau", "gelb", "rot"], "Mülltrennung", "Die Biotonne ist oft braun oder grün."],
      ["Was gehört in den Gelben Sack?", "Verpackungen aus Plastik und Metall", ["Papier", "Glas", "Obstschalen"], "Mülltrennung", "Verpackungen kommen in den Gelben Sack."],
      ["Was gehört nicht in die Biotonne?", "Plastik", ["Obstschalen", "Gemüsereste", "Kaffeesatz"], "Mülltrennung", "Plastik gehört nicht in die Biotonne."],
      ["Was gehört nicht in die Papiertonne?", "Glas", ["Zeitung", "Karton", "Papier"], "Mülltrennung", "Glas gehört in den Glascontainer."],
      ["Was ist Sperrmüll?", "große Dinge wie alte Möbel", ["Papier", "Glas", "Obstschalen"], "Mülltrennung", "Sperrmüll sind große Abfälle."],
      ["Was ist Sondermüll?", "gefährlicher Müll wie Batterien und Farben", ["Papier", "Obstschalen", "Karton"], "Mülltrennung", "Sondermüll muss besonders entsorgt werden."],
      ["Wohin gehören alte Batterien?", "zur Sammelstelle", ["in die Biotonne", "in die Papiertonne", "in den Restmüll"], "Mülltrennung", "Batterien gehören zur Sammelstelle."],
      ["Was ist ein Wertstoffhof?", "ein Ort, an dem man Müll abgeben und trennen kann", ["ein Supermarkt", "eine Schule", "ein Bahnhof"], "Mülltrennung", "Am Wertstoffhof gibt man Abfälle ab."],
      ["Warum ist Müll im Wald schädlich?", "weil er Tiere und Pflanzen gefährdet", ["weil er schön aussieht", "weil er nützlich ist", "ohne Grund"], "Umwelt", "Müll im Wald schadet der Natur."],
      ["Was machst du mit Müll im Wald?", "mitnehmen und richtig entsorgen", ["liegen lassen", "vergraben", "verbrennen"], "Umwelt", "Müll nimmt man mit."],
      ["Was ist Umweltschutz?", "die Umwelt schützen", ["die Umwelt verschmutzen", "Müll wegwerfen", "Wasser verschwenden"], "Umwelt", "Umweltschutz schützt die Umwelt."],
      ["Wie kann man Wasser sparen?", "den Wasserhahn zudrehen", ["das Wasser laufen lassen", "lange duschen", "den Hahn offen lassen"], "Umwelt", "Wasserhahn zudrehen spart Wasser."],
      ["Wie kann man Strom sparen?", "das Licht ausschalten, wenn man den Raum verlässt", ["das Licht anlassen", "alle Geräte laufen lassen", "den Fernseher anlassen"], "Umwelt", "Licht ausschalten spart Strom."],
      ["Was ist Strom?", "Energie für Lampen und Geräte", ["Wasser", "Luft", "Sand"], "Umwelt", "Strom lässt Geräte funktionieren."],
      ["Was ist Energie?", "etwas, das Bewegung, Licht oder Wärme ermöglicht", ["ein Gegenstand", "ein Tier", "eine Pflanze"], "Umwelt", "Energie braucht man für vieles."],
      ["Woher kommt Sonnenenergie?", "von der Sonne", ["vom Mond", "von den Sternen", "aus der Erde"], "Umwelt", "Die Sonne liefert Energie."],
      ["Was ist eine Solaranlage?", "eine Anlage, die Sonnenlicht in Strom oder Wärme umwandelt", ["ein Windrad", "ein Wasserkraftwerk", "eine Lampe"], "Umwelt", "Solaranlagen nutzen die Sonne."],
      ["Was ist ein Windrad?", "eine Anlage, die Wind in Strom umwandelt", ["eine Solaranlage", "ein Wasserkraftwerk", "eine Lampe"], "Umwelt", "Windräder nutzen den Wind."],
      ["Was ist erneuerbare Energie?", "Energie aus Sonne, Wind oder Wasser", ["Energie aus Kohle", "Energie aus Öl", "Energie aus Gas"], "Umwelt", "Erneuerbare Energien gehen nicht zur Neige."],
      ["Was ist keine erneuerbare Energie?", "Kohle", ["Sonne", "Wind", "Wasser"], "Umwelt", "Kohle ist ein fossiler Brennstoff."],
      ["Warum sind erneuerbare Energien gut für die Umwelt?", "weil sie weniger schädliche Abgase verursachen", ["weil sie mehr Abgase verursachen", "weil sie die Luft verschmutzen", "ohne Grund"], "Umwelt", "Erneuerbare Energien sind umweltfreundlicher."],
      ["Was ist Wetter?", "der Zustand der Luft zu einer bestimmten Zeit", ["die Jahreszeit", "das Klima über viele Jahre", "die Uhrzeit"], "Wetter", "Wetter beschreibt, wie es gerade draußen ist."],
      ["Was misst ein Thermometer?", "die Temperatur", ["die Uhrzeit", "das Gewicht", "die Länge"], "Wetter", "Das Thermometer misst die Temperatur."],
      ["Was misst ein Regenmesser?", "die Regenmenge", ["die Temperatur", "den Wind", "die Uhrzeit"], "Wetter", "Der Regenmesser misst, wie viel Regen gefallen ist."],
      ["Was zeigt eine Windfahne?", "die Windrichtung", ["die Temperatur", "die Regenmenge", "die Uhrzeit"], "Wetter", "Die Windfahne zeigt, woher der Wind weht."],
      ["Was ist eine Wetterbeobachtung?", "wenn man das Wetter genau beobachtet und notiert", ["wenn man schläft", "wenn man spielt", "wenn man isst"], "Wetter", "Bei der Wetterbeobachtung notiert man das Wetter."],
      ["Was ist bewölkt?", "wenn viele Wolken am Himmel sind", ["wenn die Sonne scheint", "wenn es schneit", "wenn es windstill ist"], "Wetter", "Bewölkt heißt, es gibt viele Wolken."],
      ["Was ist sonnig?", "wenn die Sonne scheint", ["wenn es regnet", "wenn es schneit", "wenn es bewölkt ist"], "Wetter", "Sonnig heißt, die Sonne scheint."],
      ["Was ist windig?", "wenn der Wind stark weht", ["wenn es windstill ist", "wenn es regnet", "wenn es schneit"], "Wetter", "Windig heißt, der Wind weht."],
      ["Was ist neblig?", "wenn Nebel die Sicht erschwert", ["wenn die Sonne scheint", "wenn es windstill ist", "wenn es heiß ist"], "Wetter", "Bei Nebel sieht man schlecht."],
      ["Was ist ein Gewitter?", "Wetter mit Blitz und Donner", ["sonniges Wetter", "Nebel", "leichter Wind"], "Wetter", "Beim Gewitter gibt es Blitz und Donner."],
      ["Was machst du bei Gewitter?", "ins Haus gehen", ["unter einen Baum stellen", "im See schwimmen", "draußen bleiben"], "Wetter", "Bei Gewitter geht man ins Haus."],
      ["Was ist Hagel?", "Eiskörner, die vom Himmel fallen", ["Regen", "Schnee", "Nebel"], "Wetter", "Hagel sind Eiskörner."],
      ["Was ist Tau?", "Wassertropfen am Morgen auf Pflanzen", ["Schnee", "Hagel", "Nebel"], "Wetter", "Tau sind Tropfen am Morgen."],
      ["Was ist Reif?", "gefrorener Tau", ["Regen", "Nebel", "Hagel"], "Wetter", "Reif ist gefrorener Tau."],
      ["Was ist Frost?", "wenn es so kalt ist, dass Wasser gefriert", ["wenn es heiß ist", "wenn es regnet", "wenn es windig ist"], "Wetter", "Bei Frost gefriert Wasser."],
      ["Was ist ein Kalender?", "eine Übersicht über Tage, Wochen und Monate", ["eine Uhr", "ein Thermometer", "ein Lineal"], "Kalender", "Der Kalender zeigt Tage und Monate."],
      ["Was ist ein Datum?", "die Angabe von Tag, Monat und Jahr", ["die Uhrzeit", "die Temperatur", "das Gewicht"], "Kalender", "Ein Datum nennt Tag, Monat und Jahr."],
      ["Was ist ein Wochentag?", "ein Tag der Woche", ["ein Monat", "ein Jahr", "eine Stunde"], "Kalender", "Montag bis Sonntag sind Wochentage."],
      ["Welcher Tag ist der erste Tag der Woche im Kalender?", "Montag", ["Sonntag", "Samstag", "Freitag"], "Kalender", "Im deutschen Kalender beginnt die Woche am Montag."],
      ["Welcher Tag ist der letzte Tag der Woche im Kalender?", "Sonntag", ["Montag", "Samstag", "Freitag"], "Kalender", "Die Woche endet am Sonntag."],
      ["Was ist ein Monat?", "ein Teil des Jahres", ["ein Tag", "eine Woche", "eine Stunde"], "Kalender", "Ein Jahr hat 12 Monate."],
      ["Was ist ein Jahr?", "die Zeit, in der die Erde einmal um die Sonne läuft", ["ein Monat", "eine Woche", "ein Tag"], "Kalender", "Ein Jahr hat 12 Monate."],
      ["Wie viele Jahreszeiten hat ein Jahr?", "4", ["2", "3", "12"], "Kalender", "Frühling, Sommer, Herbst, Winter."],
      ["Welche Jahreszeit kommt nach dem Winter?", "Frühling", ["Sommer", "Herbst", "Winter"], "Kalender", "Nach dem Winter kommt der Frühling."],
      ["Welche Jahreszeit kommt nach dem Frühling?", "Sommer", ["Herbst", "Winter", "Frühling"], "Kalender", "Nach dem Frühling kommt der Sommer."],
      ["Welche Jahreszeit kommt nach dem Sommer?", "Herbst", ["Winter", "Frühling", "Sommer"], "Kalender", "Nach dem Sommer kommt der Herbst."],
      ["Welche Jahreszeit kommt nach dem Herbst?", "Winter", ["Frühling", "Sommer", "Herbst"], "Kalender", "Nach dem Herbst kommt der Winter."],
      ["Was passiert im Frühling mit den Pflanzen?", "sie wachsen und blühen", ["sie sterben", "sie verlieren alle Blätter", "sie schlafen"], "Jahreszeiten", "Im Frühling wachsen Pflanzen."],
      ["Was passiert im Herbst mit vielen Bäumen?", "sie verlieren ihre Blätter", ["sie bekommen neue Blätter", "sie blühen", "sie wachsen stark"], "Jahreszeiten", "Im Herbst fallen die Blätter."],
      ["Was passiert im Winter mit vielen Tieren?", "einige halten Winterschlaf", ["alle ziehen weg", "alle legen Eier", "alle blühen"], "Jahreszeiten", "Einige Tiere halten Winterschlaf."],
      ["Was passiert im Sommer?", "es ist warm und die Tage sind lang", ["es ist kalt", "es schneit", "die Tage sind kurz"], "Jahreszeiten", "Im Sommer ist es warm."],
      ["Wann sind die Tage am längsten?", "im Sommer", ["im Winter", "im Herbst", "im Frühling"], "Jahreszeiten", "Im Sommer sind die Tage lang."],
      ["Wann sind die Tage am kürzesten?", "im Winter", ["im Sommer", "im Herbst", "im Frühling"], "Jahreszeiten", "Im Winter sind die Tage kurz."],
      ["Was ist ein Schaltjahr?", "ein Jahr mit 366 Tagen", ["ein Jahr mit 365 Tagen", "ein Jahr mit 364 Tagen", "ein Jahr mit 360 Tagen"], "Kalender", "Im Schaltjahr hat der Februar 29 Tage."],
      ["Wie viele Tage hat ein Schaltjahr?", "366", ["365", "364", "360"], "Kalender", "Ein Schaltjahr hat 366 Tage."],
      ["Wie viele Wochen hat ungefähr ein Jahr?", "52", ["12", "24", "365"], "Kalender", "Ein Jahr hat etwa 52 Wochen."],
      ["Welcher Tag kommt nach dem Montag?", "Dienstag", ["Mittwoch", "Sonntag", "Freitag"], "Kalender", "Nach Montag kommt Dienstag."],
      ["Welcher Tag kommt nach dem Freitag?", "Samstag", ["Sonntag", "Montag", "Donnerstag"], "Kalender", "Nach Freitag kommt Samstag."],
      ["Welcher Monat kommt nach dem Januar?", "Februar", ["März", "Dezember", "Mai"], "Kalender", "Nach Januar kommt Februar."],
      ["Was zeigt eine Uhr?", "die Uhrzeit", ["das Datum", "die Temperatur", "das Gewicht"], "Kalender", "Die Uhr zeigt die Uhrzeit."],
      ["Was zeigt ein Kalender?", "Tage, Wochen und Monate", ["die Uhrzeit", "die Temperatur", "das Gewicht"], "Kalender", "Der Kalender zeigt Tage und Monate."],
      ["Was ist ein Feiertag?", "ein besonderer freier Tag", ["ein Schultag", "ein Arbeitstag", "ein Wochentag mit Unterricht"], "Kalender", "An Feiertagen ist oft frei."],
      ["Was ist ein Ferientag?", "ein freier Tag in den Ferien", ["ein Schultag", "ein Prüfungstag", "ein Arbeitstag"], "Kalender", "In den Ferien ist keine Schule."],
      ["Was ist ein Schultag?", "ein Tag, an dem Schule ist", ["ein Ferientag", "ein Feiertag", "ein Wochenendtag"], "Kalender", "An Schultagen ist Schule."],
      ["Was ist ein Wochenende?", "Samstag und Sonntag", ["Montag und Dienstag", "Mittwoch und Donnerstag", "nur Freitag"], "Kalender", "Das Wochenende ist Samstag und Sonntag."],
      ["An welchen Tagen ist normalerweise Schule?", "Montag bis Freitag", ["nur Samstag", "nur Sonntag", "nur am Wochenende"], "Kalender", "Schule ist meist von Montag bis Freitag."],
      ["Was ist ein Stundenplan?", "eine Übersicht, welches Fach wann ist", ["ein Speiseplan", "ein Fahrplan", "ein Kalender"], "Zusammenleben", "Der Stundenplan zeigt die Fächer."],
      ["Was ist ein Klassenzimmer?", "der Raum, in dem die Klasse lernt", ["die Turnhalle", "der Schulhof", "das Sekretariat"], "Zusammenleben", "Im Klassenzimmer lernt die Klasse."],
      ["Was ist die Turnhalle?", "ein Raum für Sport", ["ein Klassenzimmer", "das Sekretariat", "die Küche"], "Zusammenleben", "In der Turnhalle macht man Sport."],
      ["Was ist der Schulhof?", "der Platz draußen an der Schule", ["das Klassenzimmer", "die Turnhalle", "das Sekretariat"], "Zusammenleben", "Auf dem Schulhof spielen Kinder."],
      ["Was ist das Sekretariat?", "das Büro der Schule", ["das Klassenzimmer", "die Turnhalle", "der Schulhof"], "Zusammenleben", "Im Sekretariat arbeitet die Schulverwaltung."],
      ["Wer leitet eine Schule?", "die Schulleiterin oder der Schulleiter", ["der Hausmeister", "der Busfahrer", "der Klassensprecher"], "Zusammenleben", "Die Schulleitung leitet die Schule."],
      ["Wer kümmert sich um das Schulgebäude?", "der Hausmeister", ["der Klassensprecher", "der Busfahrer", "die Schulleitung nur"], "Zusammenleben", "Der Hausmeister kümmert sich um das Gebäude."],
      ["Was ist eine Schulordnung?", "Regeln für das Zusammenleben in der Schule", ["ein Stundenplan", "ein Speiseplan", "ein Fahrplan"], "Zusammenleben", "Die Schulordnung enthält Regeln."],
      ["Warum gibt es eine Schulordnung?", "damit alle sicher und gut zusammenleben können", ["damit es Streit gibt", "damit einer alles darf", "ohne Grund"], "Zusammenleben", "Regeln helfen allen."],
      ["Was ist Respekt?", "andere achten", ["andere auslachen", "andere schubsen", "andere ärgern"], "Zusammenleben", "Respekt heißt, andere zu achten."],
      ["Was ist Rücksicht?", "auf andere achten", ["nur an sich denken", "andere schubsen", "andere auslachen"], "Zusammenleben", "Rücksicht heißt, auf andere zu achten."],
      ["Was ist Fairness?", "gerecht und ehrlich sein", ["schummeln", "andere ausschließen", "lügen"], "Zusammenleben", "Fairness heißt gerecht sein."],
      ["Was ist ein Kompromiss?", "eine Lösung, bei der beide nachgeben", ["wenn einer gewinnt und der andere verliert", "ein Streit", "ein Befehl"], "Zusammenleben", "Beim Kompromiss geben beide nach."],
      ["Was ist eine Meinung?", "was jemand denkt", ["was jemand isst", "was jemand trägt", "wo jemand wohnt"], "Zusammenleben", "Jeder darf eine Meinung haben."],
      ["Darf man eine andere Meinung haben?", "Ja", ["Nein", "Nur Erwachsene", "Nur Lehrer"], "Zusammenleben", "Jeder darf eine eigene Meinung haben."],
      ["Was ist Zuhören?", "aufmerksam hören, was jemand sagt", ["dazwischenreden", "weghören", "laut sein"], "Zusammenleben", "Zuhören zeigt Respekt."],
      ["Was ist Ausreden lassen?", "jemanden zu Ende sprechen lassen", ["dazwischenreden", "unterbrechen", "weghören"], "Zusammenleben", "Man lässt andere ausreden."],
      ["Was ist eine Abstimmung?", "wenn man seine Stimme abgibt", ["eine Prüfung", "ein Spiel", "eine Pause"], "Zusammenleben", "Bei einer Abstimmung gibt man seine Stimme ab."],
      ["Was ist Mehrheit?", "mehr als die Hälfte", ["weniger als die Hälfte", "genau die Hälfte", "niemand"], "Zusammenleben", "Die Mehrheit ist mehr als die Hälfte."],
      ["Was ist Minderheit?", "weniger als die Hälfte", ["mehr als die Hälfte", "alle", "niemand"], "Zusammenleben", "Die Minderheit ist weniger als die Hälfte."],
      ["Warum sind Klassenregeln wichtig?", "damit alle gut zusammen lernen können", ["damit niemand spielen darf", "damit es laut ist", "damit alle streiten"], "Zusammenleben", "Klassenregeln helfen, dass alle gut zusammen lernen."],
      ["Was ist eine Klassensprecherwahl?", "wenn die Klasse ihre Sprecher wählt", ["eine Prüfung", "ein Spiel", "eine Pause"], "Zusammenleben", "Die Klasse wählt ihre Sprecher."],
      ["Was macht ein Klassensprecher?", "er vertritt die Klasse", ["er unterrichtet", "er putzt", "er kocht"], "Zusammenleben", "Klassensprecher vertreten die Klasse."],
      ["Was ist ein Klassenrat?", "eine Runde, in der die Klasse Themen bespricht", ["eine Prüfung", "eine Pause", "ein Ausflug"], "Zusammenleben", "Im Klassenrat bespricht die Klasse Themen."],
      ["Was ist ein Protokoll?", "eine schriftliche Zusammenfassung einer Besprechung", ["ein Spiel", "ein Lied", "ein Bild"], "Zusammenleben", "Im Protokoll steht, was besprochen wurde."],
      ["Was ist eine Aufgabe im Klassendienst?", "zum Beispiel die Tafel wischen", ["eine Prüfung schreiben", "nach Hause gehen", "schlafen"], "Zusammenleben", "Klassendienste sind Aufgaben für die Klasse."],
      ["Was ist Verantwortung?", "wenn man für etwas zuständig ist", ["wenn man nichts tun muss", "wenn man wegschaut", "wenn man vergisst"], "Zusammenleben", "Verantwortung heißt, für etwas zuständig zu sein."],
      ["Was ist Zuverlässigkeit?", "wenn man Aufgaben erledigt, auf die sich andere verlassen", ["wenn man Aufgaben vergisst", "wenn man unpünktlich ist", "wenn man nichts tut"], "Zusammenleben", "Zuverlässig heißt, man kann sich darauf verlassen."],
      ["Was ist Pünktlichkeit?", "wenn man zur vereinbarten Zeit da ist", ["wenn man zu spät kommt", "wenn man zu früh geht", "wenn man fehlt"], "Zusammenleben", "Pünktlich heißt, zur richtigen Zeit da zu sein."],
      ["Was ist Ordnung?", "wenn Dinge an ihrem Platz sind", ["wenn alles durcheinander ist", "wenn alles auf dem Boden liegt", "wenn nichts aufgeräumt ist"], "Zusammenleben", "Ordnung heißt, Dinge haben ihren Platz."],
      ["Was ist Sauberkeit?", "wenn etwas sauber ist", ["wenn etwas schmutzig ist", "wenn etwas kaputt ist", "wenn etwas alt ist"], "Zusammenleben", "Sauberkeit heißt, etwas ist sauber."],
      ["Was ist Mülltrennung in der Klasse?", "Müll in die richtige Tonne werfen", ["alles in eine Tonne werfen", "Müll liegen lassen", "Müll verstecken"], "Mülltrennung", "Auch in der Klasse trennt man Müll."],
      ["Was gehört in die Klasse zum Papiermüll?", "Papier", ["Obst", "Glas", "Plastik"], "Mülltrennung", "Papier kommt zum Papiermüll."],
      ["Was ist ein Papierkorb?", "ein Behälter für Papier", ["ein Behälter für Obst", "ein Behälter für Glas", "ein Behälter für Wasser"], "Mülltrennung", "In den Papierkorb kommt Papier."],
      ["Was ist ein Mülleimer?", "ein Behälter für Müll", ["ein Behälter für Wasser", "ein Behälter für Bücher", "ein Behälter für Stifte"], "Mülltrennung", "In den Mülleimer kommt Müll."],
      ["Was machst du, wenn der Mülleimer voll ist?", "Bescheid sagen oder ihn leeren lassen", ["Müll daneben werfen", "Müll liegen lassen", "nichts"], "Mülltrennung", "Volle Mülleimer werden geleert."],
      ["Was ist Recyclingpapier?", "Papier aus Altpapier", ["Papier aus Glas", "Papier aus Metall", "Papier aus Plastik"], "Mülltrennung", "Recyclingpapier wird aus Altpapier hergestellt."],
      ["Warum ist Recyclingpapier gut?", "weil weniger Bäume gebraucht werden", ["weil mehr Bäume gebraucht werden", "weil es teurer ist", "ohne Grund"], "Mülltrennung", "Recyclingpapier schont Bäume."],
      ["Was ist ein Baum für Papier?", "ein Rohstoff", ["ein Abfall", "ein Tier", "ein Stein"], "Umwelt", "Papier wird aus Holz gemacht."],
      ["Was ist Holz?", "das Material von Bäumen", ["ein Metall", "ein Glas", "ein Plastik"], "Pflanzen", "Holz kommt von Bäumen."],
      ["Was ist ein Stamm?", "der dicke Teil eines Baumes", ["ein Blatt", "eine Wurzel", "eine Blüte"], "Pflanzen", "Der Stamm trägt die Krone."],
      ["Was ist die Krone eines Baumes?", "die Äste und Blätter oben", ["die Wurzel", "der Stamm unten", "die Rinde"], "Pflanzen", "Die Krone ist oben."],
      ["Was ist die Rinde?", "die äußere Schicht des Stammes", ["das Blatt", "die Wurzel", "die Blüte"], "Pflanzen", "Die Rinde schützt den Stamm."],
      ["Was ist die Wurzel?", "der Teil unter der Erde", ["die Krone", "das Blatt", "die Blüte"], "Pflanzen", "Die Wurzel ist unter der Erde."],
      ["Was ist ein Ast?", "ein Teil der Krone", ["die Wurzel", "der Stamm", "die Rinde"], "Pflanzen", "Äste gehören zur Krone."],
      ["Was ist ein Zweig?", "ein kleiner Ast", ["eine Wurzel", "ein Stamm", "eine Rinde"], "Pflanzen", "Zweige sind kleine Äste."],
      ["Was ist ein Jahresring?", "ein Ring im Stamm, der ein Jahr Wachstum zeigt", ["ein Blatt", "eine Wurzel", "eine Blüte"], "Pflanzen", "An Jahresringen kann man das Alter eines Baumes erkennen."],
      ["Was zeigen Jahresringe?", "das Alter eines Baumes", ["die Farbe", "die Höhe", "das Gewicht"], "Pflanzen", "Jahresringe zeigen das Alter."],
      ["Wie kann man das Alter eines gefällten Baumes erkennen?", "an den Jahresringen", ["an den Blättern", "an der Rinde", "an den Wurzeln"], "Pflanzen", "Jeder Jahresring steht für ein Jahr."],
      ["Was ist ein Laubbaum?", "ein Baum mit Blättern", ["ein Baum mit Nadeln", "ein Strauch", "eine Blume"], "Pflanzen", "Laubbäume haben Blätter."],
      ["Was ist ein Nadelbaum?", "ein Baum mit Nadeln", ["ein Baum mit Blättern", "ein Strauch", "eine Blume"], "Pflanzen", "Nadelbäume haben Nadeln."],
      ["Welcher Baum ist ein Nadelbaum?", "Tanne", ["Buche", "Eiche", "Ahorn"], "Pflanzen", "Die Tanne ist ein Nadelbaum."],
      ["Welcher Baum ist ein Laubbaum?", "Ahorn", ["Tanne", "Fichte", "Kiefer"], "Pflanzen", "Der Ahorn ist ein Laubbaum."],
      ["Was ist ein Ahornblatt?", "ein Blatt mit mehreren Spitzen", ["eine Nadel", "ein Zapfen", "eine Eichel"], "Pflanzen", "Ahornblätter haben mehrere Spitzen."],
      ["Was ist eine Kastanie?", "die Frucht des Kastanienbaums", ["die Frucht der Eiche", "die Frucht der Buche", "ein Zapfen"], "Pflanzen", "Kastanien sind die Früchte des Kastanienbaums."],
      ["Was ist eine Eichel?", "die Frucht der Eiche", ["die Frucht der Buche", "die Frucht der Kastanie", "ein Zapfen"], "Pflanzen", "Eicheln sind die Früchte der Eiche."],
      ["Was ist ein Zapfen?", "die Frucht eines Nadelbaums", ["die Frucht der Eiche", "die Frucht der Buche", "eine Kastanie"], "Pflanzen", "Nadelbäume tragen Zapfen."],
      ["Was ist ein Strauch?", "eine Pflanze mit mehreren holzigen Stämmen", ["ein Baum mit einem Stamm", "eine Blume", "ein Gras"], "Pflanzen", "Sträucher haben mehrere Stämme."],
      ["Was ist ein Busch?", "ein Strauch", ["ein Baum", "eine Blume", "ein Gras"], "Pflanzen", "Ein Busch ist ein Strauch."],
      ["Was ist Gras?", "eine Pflanze mit schmalen Blättern", ["ein Baum", "ein Strauch", "ein Pilz"], "Pflanzen", "Gras wächst auf Wiesen."],
      ["Was ist eine Blume?", "eine Pflanze, die blüht", ["ein Baum", "ein Pilz", "ein Stein"], "Pflanzen", "Blumen blühen."],
      ["Was ist eine Blüte?", "der Teil der Pflanze, aus dem oft eine Frucht wird", ["die Wurzel", "der Stängel", "das Blatt"], "Pflanzen", "Aus der Blüte wird oft eine Frucht."],
      ["Was ist ein Samen?", "der Teil, aus dem eine neue Pflanze wächst", ["die Blüte", "das Blatt", "die Wurzel"], "Pflanzen", "Aus Samen wachsen neue Pflanzen."],
      ["Was ist eine Frucht?", "der Teil der Pflanze, der Samen enthält", ["die Wurzel", "der Stängel", "das Blatt"], "Pflanzen", "Früchte enthalten Samen."],
      ["Was ist ein Keimling?", "eine junge Pflanze", ["ein Samen", "eine Frucht", "eine Blüte"], "Pflanzen", "Der Keimling ist die junge Pflanze."],
      ["Was ist Keimen?", "wenn aus einem Samen eine junge Pflanze wächst", ["wenn eine Pflanze stirbt", "wenn Blätter fallen", "wenn Früchte reifen"], "Pflanzen", "Beim Keimen wächst der Samen."],
      ["Was braucht ein Samen zum Keimen?", "Wasser und Wärme", ["nur Kälte", "nur Dunkelheit", "nur Trockenheit"], "Pflanzen", "Samen brauchen Wasser und Wärme."],
      ["Was ist Wachstum?", "wenn etwas größer wird", ["wenn etwas kleiner wird", "wenn etwas stirbt", "wenn etwas verschwindet"], "Pflanzen", "Wachstum heißt größer werden."],
      ["Was ist eine Pflanze?", "ein Lebewesen, das wächst und meist grün ist", ["ein Tier", "ein Stein", "ein Pilz"], "Pflanzen", "Pflanzen sind Lebewesen."],
      ["Was ist ein Lebewesen?", "etwas, das lebt", ["ein Stein", "ein Tisch", "ein Auto"], "Pflanzen", "Pflanzen, Tiere und Menschen sind Lebewesen."],
      ["Was brauchen Lebewesen?", "Nahrung, Wasser und Luft", ["nichts", "nur Spielzeug", "nur Steine"], "Pflanzen", "Lebewesen brauchen Nahrung, Wasser und Luft."],
      ["Was ist Nahrung?", "etwas, das Lebewesen zum Leben brauchen", ["etwas, das man wegwirft", "etwas, das man nicht braucht", "ein Spielzeug"], "Ernährung", "Nahrung gibt Kraft."],
      ["Was ist Wasser für Lebewesen?", "lebensnotwendig", ["unnötig", "schädlich", "nur zum Spielen"], "Wasser", "Ohne Wasser kein Leben."],
      ["Was ist Luft für Lebewesen?", "lebensnotwendig", ["unnötig", "schädlich", "nur zum Spielen"], "Luft", "Ohne Luft kein Leben."],
      ["Was atmen Menschen ein?", "Luft", ["Wasser", "Sand", "Erde"], "Luft", "Menschen atmen Luft."],
      ["Was atmen Menschen aus?", "Luft mit mehr Kohlendioxid", ["Wasser", "Sand", "Sauerstoff nur"], "Luft", "Beim Ausatmen geben wir Kohlendioxid ab."],
      ["Was ist Sauerstoff?", "ein Gas, das wir zum Atmen brauchen", ["ein Gas, das wir nicht brauchen", "Wasser", "Sand"], "Luft", "Sauerstoff brauchen wir zum Atmen."],
      ["Was ist Kohlendioxid?", "ein Gas, das wir ausatmen und Pflanzen aufnehmen", ["Sauerstoff", "Wasser", "Sand"], "Luft", "Pflanzen nehmen Kohlendioxid auf."],
      ["Was ist ein Gas?", "ein Stoff, der sich in der Luft befindet", ["ein fester Stoff", "eine Flüssigkeit", "ein Stein"], "Luft", "Gase sind nicht fest."],
      ["Was ist eine Flüssigkeit?", "ein Stoff wie Wasser", ["ein fester Stoff", "ein Gas", "ein Stein"], "Wasser", "Wasser ist eine Flüssigkeit."],
      ["Was ist ein fester Stoff?", "ein Stoff wie Eis oder Stein", ["eine Flüssigkeit", "ein Gas", "Wasser"], "Wasser", "Eis ist fest."],
      ["Was ist schmelzen?", "wenn ein fester Stoff flüssig wird", ["wenn ein flüssiger Stoff fest wird", "wenn ein Gas fest wird", "wenn Wasser gefriert"], "Wasser", "Eis schmilzt zu Wasser."],
      ["Was ist gefrieren?", "wenn eine Flüssigkeit fest wird", ["wenn ein fester Stoff flüssig wird", "wenn Wasser verdampft", "wenn Eis schmilzt"], "Wasser", "Wasser gefriert zu Eis."],
      ["Was ist verdampfen?", "wenn eine Flüssigkeit gasförmig wird", ["wenn ein Gas flüssig wird", "wenn Wasser gefriert", "wenn Eis schmilzt"], "Wasser", "Wasser verdampft zu Wasserdampf."],
      ["Was ist kondensieren?", "wenn ein Gas flüssig wird", ["wenn eine Flüssigkeit gasförmig wird", "wenn Wasser gefriert", "wenn Eis schmilzt"], "Wasser", "Wasserdampf kondensiert zu Wasser."],
      ["Was ist der Wasserkreislauf?", "der Weg des Wassers zwischen Erde und Himmel", ["ein Fluss", "ein See", "ein Meer"], "Wasser", "Wasser verdunstet, bildet Wolken und fällt als Regen zurück."],
      ["Was ist verdunsten?", "wenn Wasser langsam zu Wasserdampf wird", ["wenn Wasser gefriert", "wenn Eis schmilzt", "wenn es regnet"], "Wasser", "Wasser verdunstet."],
      ["Was bildet sich aus Wasserdampf am Himmel?", "Wolken", ["Steine", "Sand", "Blätter"], "Wasser", "Aus Wasserdampf entstehen Wolken."],
      ["Was fällt aus Wolken?", "Regen oder Schnee", ["Steine", "Sand", "Blätter"], "Wasser", "Aus Wolken fällt Niederschlag."],
      ["Was ist Niederschlag?", "Regen, Schnee oder Hagel", ["Sonne", "Wind", "Nebel nur"], "Wasser", "Niederschlag fällt aus Wolken."],
      ["Wohin fließt Regenwasser?", "in Bäche, Flüsse und ins Grundwasser", ["in den Himmel zurück sofort", "in Steine", "in Sand ohne weiterzufließen"], "Wasser", "Regenwasser fließt in Gewässer und versickert."],
      ["Was ist Grundwasser?", "Wasser unter der Erde", ["Wasser in Wolken", "Wasser im Meer", "Wasser im Glas"], "Wasser", "Grundwasser ist unter der Erde."],
      ["Woher kommt unser Trinkwasser oft?", "aus Grundwasser oder Quellen", ["aus dem Meer", "aus Pfützen", "aus Regenwasser ungefiltert"], "Wasser", "Trinkwasser kommt oft aus Grundwasser."],
      ["Was ist Trinkwasser?", "Wasser, das man trinken darf", ["schmutziges Wasser", "Meerwasser", "Bachwasser"], "Wasser", "Trinkwasser ist sauber."],
      ["Darf man Meerwasser trinken?", "Nein, es ist salzig", ["Ja", "Ja, wenn es kalt ist", "Ja, wenn es klar ist"], "Wasser", "Meerwasser ist salzig."],
      ["Warum ist Meerwasser salzig?", "weil Salz darin gelöst ist", ["weil Zucker darin ist", "weil Sand darin ist", "weil es warm ist"], "Wasser", "Im Meerwasser ist Salz gelöst."],
      ["Was ist ein Magnet?", "ein Gegenstand, der Eisen anzieht", ["ein Gegenstand, der Holz anzieht", "ein Gegenstand, der Glas anzieht", "ein Gegenstand, der Papier anzieht"], "Magnet", "Magnete ziehen Eisen an."],
      ["Was ist magnetisch?", "etwas, das von einem Magneten angezogen wird", ["etwas, das nicht angezogen wird", "Holz", "Glas"], "Magnet", "Eisen ist magnetisch."],
      ["Ist Aluminium magnetisch?", "Nein", ["Ja", "Nur im Winter", "Nur wenn es nass ist"], "Magnet", "Aluminium wird nicht vom Magneten angezogen."],
      ["Ist Eisen magnetisch?", "Ja", ["Nein", "Nur im Sommer", "Nur wenn es warm ist"], "Magnet", "Eisen wird vom Magneten angezogen."],
      ["Was ist ein Hufeisenmagnet?", "ein Magnet in Form eines Hufeisens", ["ein Stabmagnet", "ein Kühlschrankmagnet", "ein Kompass"], "Magnet", "Ein Hufeisenmagnet sieht aus wie ein Hufeisen."],
      ["Was ist ein Stabmagnet?", "ein Magnet in Form eines Stabes", ["ein Hufeisenmagnet", "ein Kühlschrankmagnet", "ein Kompass"], "Magnet", "Ein Stabmagnet ist stabförmig."],
      ["Wo wirken Magnete am stärksten?", "an den Polen", ["in der Mitte", "nirgends", "überall gleich"], "Magnet", "An den Polen ist die Magnetkraft am stärksten."],
      ["Kann ein Magnet durch Papier wirken?", "Ja", ["Nein", "Nur durch Metall", "Nur durch Glas nicht"], "Magnet", "Magnetkraft wirkt auch durch Papier."],
      ["Was ist ein Kühlschrankmagnet?", "ein Magnet, der an der Kühlschranktür hält", ["ein Stabmagnet", "ein Hufeisenmagnet", "ein Kompass"], "Magnet", "Kühlschrankmagnete halten an der Tür."],
      ["Warum hält ein Kühlschrankmagnet?", "weil die Tür aus magnetischem Metall ist", ["weil die Tür aus Holz ist", "weil die Tür aus Glas ist", "weil die Tür aus Plastik ist"], "Magnet", "Die Tür ist aus Metall, das der Magnet anzieht."],
      ["Was ist ein Kompass?", "ein Gerät mit einer magnetischen Nadel", ["eine Uhr", "ein Thermometer", "eine Waage"], "Magnet", "Der Kompass hat eine magnetische Nadel."],
      ["Was zeigt die Kompassnadel?", "nach Norden", ["nach Süden", "nach Osten", "nach Westen"], "Magnet", "Die Kompassnadel zeigt nach Norden."],
      ["Wie viele Himmelsrichtungen gibt es?", "4", ["2", "3", "8"], "Magnet", "Norden, Osten, Süden, Westen."],
      ["Welche Himmelsrichtungen gibt es?", "Norden, Osten, Süden, Westen", ["oben, unten, links, rechts", "vorne, hinten", "innen, außen"], "Magnet", "Die vier Himmelsrichtungen sind Norden, Osten, Süden und Westen."],
      ["Wo geht die Sonne auf?", "im Osten", ["im Westen", "im Norden", "im Süden"], "Magnet", "Die Sonne geht im Osten auf."],
      ["Wo geht die Sonne unter?", "im Westen", ["im Osten", "im Norden", "im Süden"], "Magnet", "Die Sonne geht im Westen unter."],
      ["Was ist das Gegenteil von Norden?", "Süden", ["Osten", "Westen", "Norden"], "Magnet", "Süden liegt gegenüber von Norden."],
      ["Was ist das Gegenteil von Osten?", "Westen", ["Norden", "Süden", "Osten"], "Magnet", "Westen liegt gegenüber von Osten."],
      ["Was ist eine Himmelsrichtung?", "eine Richtung wie Norden", ["eine Farbe", "eine Zahl", "ein Tier"], "Magnet", "Himmelsrichtungen helfen bei der Orientierung."],
      ["Was ist Orientierung?", "sich zurechtfinden", ["sich verlaufen", "nichts wissen", "verloren sein"], "Magnet", "Orientierung heißt, sich zurechtzufinden."],
      ["Was hilft bei der Orientierung draußen?", "ein Kompass", ["ein Löffel", "ein Schuh", "ein Stift"], "Magnet", "Der Kompass hilft bei der Orientierung."],
      ["Was ist eine Karte?", "ein verkleinertes Bild eines Gebiets", ["ein Foto", "ein Gemälde", "ein Buch"], "Magnet", "Eine Karte zeigt ein Gebiet."],
      ["Was ist ein Plan?", "eine einfache Karte", ["ein Foto", "ein Gemälde", "ein Buch"], "Magnet", "Ein Plan ist eine einfache Karte."],
      ["Was ist ein Schulwegplan?", "ein Plan, der den Weg zur Schule zeigt", ["ein Stundenplan", "ein Speiseplan", "ein Fahrplan"], "Zusammenleben", "Der Schulwegplan zeigt den Schulweg."],
      ["Was ist ein Stundenplan?", "eine Übersicht der Unterrichtsfächer", ["ein Schulwegplan", "ein Speiseplan", "ein Fahrplan"], "Zusammenleben", "Der Stundenplan zeigt die Fächer."],
      ["Was ist ein Speiseplan?", "eine Übersicht, was es zu essen gibt", ["ein Stundenplan", "ein Schulwegplan", "ein Fahrplan"], "Zusammenleben", "Der Speiseplan zeigt das Essen."],
      ["Was ist ein Fahrplan?", "eine Übersicht, wann Busse oder Züge fahren", ["ein Stundenplan", "ein Speiseplan", "ein Schulwegplan"], "Zusammenleben", "Der Fahrplan zeigt Abfahrtszeiten."],
      ["Was ist ein Bus?", "ein Fahrzeug für viele Menschen", ["ein Zug", "ein Fahrrad", "ein Boot"], "Zusammenleben", "Busse befördern viele Menschen."],
      ["Was ist ein Zug?", "ein Fahrzeug auf Schienen", ["ein Bus", "ein Auto", "ein Fahrrad"], "Zusammenleben", "Züge fahren auf Schienen."],
      ["Was ist eine Haltestelle?", "ein Ort, an dem Busse halten", ["ein Bahnhof nur für Züge", "ein Flughafen", "ein Hafen"], "Zusammenleben", "An der Haltestelle halten Busse."],
      ["Was ist ein Bahnhof?", "ein Ort, an dem Züge halten", ["eine Bushaltestelle", "ein Flughafen", "ein Hafen"], "Zusammenleben", "Am Bahnhof halten Züge."],
      ["Was ist ein Flughafen?", "ein Ort, an dem Flugzeuge starten und landen", ["ein Bahnhof", "ein Hafen", "eine Bushaltestelle"], "Zusammenleben", "Am Flughafen starten und landen Flugzeuge."],
      ["Was ist ein Hafen?", "ein Ort, an dem Schiffe anlegen", ["ein Bahnhof", "ein Flughafen", "eine Bushaltestelle"], "Zusammenleben", "Im Hafen legen Schiffe an."],
      ["Was ist ein Schiff?", "ein Fahrzeug auf dem Wasser", ["ein Auto", "ein Zug", "ein Flugzeug"], "Zusammenleben", "Schiffe fahren auf dem Wasser."],
      ["Was ist ein Flugzeug?", "ein Fahrzeug, das fliegt", ["ein Auto", "ein Zug", "ein Schiff"], "Zusammenleben", "Flugzeuge fliegen."],
      ["Was ist ein Fahrrad?", "ein Fahrzeug mit zwei Rädern", ["ein Auto", "ein Bus", "ein Zug"], "Zusammenleben", "Ein Fahrrad hat zwei Räder."],
      ["Was ist ein Auto?", "ein Fahrzeug auf der Straße", ["ein Zug", "ein Schiff", "ein Flugzeug"], "Zusammenleben", "Autos fahren auf der Straße."],
      ["Was ist Verkehr?", "Fahrzeuge und Menschen unterwegs", ["nur Häuser", "nur Bäume", "nur Tiere"], "Zusammenleben", "Verkehr sind Fahrzeuge und Menschen."],
      ["Was ist eine Straße?", "ein Weg für Fahrzeuge", ["ein Weg nur für Züge", "ein Weg nur für Schiffe", "ein Weg nur für Flugzeuge"], "Zusammenleben", "Auf der Straße fahren Fahrzeuge."],
      ["Was ist ein Gehweg?", "ein Weg für Fußgänger", ["ein Weg für Autos", "ein Weg für Züge", "ein Weg für Schiffe"], "Zusammenleben", "Auf dem Gehweg gehen Fußgänger."],
      ["Was ist ein Radweg?", "ein Weg für Fahrräder", ["ein Weg für Autos", "ein Weg für Fußgänger", "ein Weg für Züge"], "Zusammenleben", "Auf dem Radweg fahren Fahrräder."],
      ["Was ist eine Ampel?", "ein Signal für den Verkehr", ["eine Lampe im Zimmer", "eine Taschenlampe", "eine Kerze"], "Zusammenleben", "Die Ampel regelt den Verkehr."],
      ["Was bedeutet Rot an der Ampel?", "stehen bleiben", ["gehen", "rennen", "fahren"], "Zusammenleben", "Bei Rot bleibt man stehen."],
      ["Was bedeutet Grün an der Ampel?", "gehen, aber trotzdem schauen", ["stehen bleiben", "warten", "umkehren"], "Zusammenleben", "Bei Grün darf man gehen."],
      ["Was ist ein Zebrastreifen?", "weiße Streifen zum Überqueren der Straße", ["ein Tier", "ein Muster", "ein Spiel"], "Zusammenleben", "Am Zebrastreifen überquert man die Straße."],
      ["Was ist ein Helm?", "ein Schutz für den Kopf", ["ein Schutz für die Füße", "ein Schutz für die Hände", "ein Schutz für die Knie"], "Zusammenleben", "Der Helm schützt den Kopf."],
      ["Warum trägt man beim Radfahren einen Helm?", "weil er den Kopf schützt", ["weil er schön ist", "weil er warm hält", "ohne Grund"], "Zusammenleben", "Der Helm schützt den Kopf."],
      ["Was ist ein Sicherheitsgurt?", "ein Gurt, der im Auto schützt", ["ein Gürtel", "ein Band", "ein Seil"], "Zusammenleben", "Der Gurt schützt im Auto."],
      ["Was machst du im Auto?", "dich anschnallen", ["ohne Gurt sitzen", "stehen", "herumlaufen"], "Zusammenleben", "Im Auto schnallt man sich an."],
      ["Was ist die Polizei?", "Menschen, die für Sicherheit sorgen", ["Menschen, die Brot backen", "Menschen, die Bus fahren", "Menschen, die Häuser bauen"], "Zusammenleben", "Die Polizei sorgt für Sicherheit."],
      ["Was ist die Feuerwehr?", "Menschen, die Brände löschen und helfen", ["Menschen, die Brot backen", "Menschen, die Bus fahren", "Menschen, die unterrichten"], "Zusammenleben", "Die Feuerwehr löscht Brände."],
      ["Was ist der Rettungsdienst?", "Menschen, die Verletzten und Kranken helfen", ["Menschen, die Brot backen", "Menschen, die Bus fahren", "Menschen, die unterrichten"], "Zusammenleben", "Der Rettungsdienst hilft bei Notfällen."],
      ["Welche Nummer ist der Notruf?", "112", ["110 für Feuerwehr", "115", "118"], "Zusammenleben", "112 ist der Notruf."],
      ["Welche Nummer ist der Notruf der Polizei?", "110", ["112", "115", "118"], "Zusammenleben", "110 ist der Polizei-Notruf."],
      ["Was sagst du beim Notruf?", "was passiert ist und wo", ["einen Witz", "nichts", "deinen Lieblingsfilm"], "Zusammenleben", "Beim Notruf sagst du, was passiert ist und wo."],
      ["Darfst du mit dem Notruf spielen?", "Nein", ["Ja", "Nur nachts", "Nur am Wochenende"], "Zusammenleben", "Der Notruf ist nur für echte Notfälle."]
    ],
    3: [
      ["Wie heißt der Ort, an dem du wohnst?", "Wohnort", ["Urlaubsort", "Geburtsort nur", "Schulort nur"], "Heimatort", "Der Wohnort ist der Ort, an dem man wohnt."],
      ["Was ist ein Heimatort?", "der Ort, an dem man lebt und sich zu Hause fühlt", ["ein Ort im Urlaub", "ein Ort auf der Karte nur", "ein fremder Ort"], "Heimatort", "Der Heimatort ist der Ort, an dem man zu Hause ist."],
      ["Was ist ein Rathaus?", "das Gebäude, in dem die Gemeinde verwaltet wird", ["eine Schule", "ein Krankenhaus", "ein Bahnhof"], "Heimatort", "Im Rathaus arbeitet die Gemeindeverwaltung."],
      ["Wer leitet eine Gemeinde?", "die Bürgermeisterin oder der Bürgermeister", ["die Schulleitung", "der Hausmeister", "der Pfarrer"], "Heimatort", "Der Bürgermeister leitet die Gemeinde."],
      ["Was ist eine Gemeinde?", "ein Ort mit eigener Verwaltung", ["ein einzelnes Haus", "eine Straße", "ein Geschäft"], "Heimatort", "Eine Gemeinde ist ein Ort mit Verwaltung."],
      ["Was ist ein Wahrzeichen?", "ein bekanntes Bauwerk eines Ortes", ["ein unbekanntes Haus", "eine Straße", "ein Geschäft"], "Heimatort", "Wahrzeichen sind bekannte Bauwerke."],
      ["Was ist ein Denkmal?", "ein Bauwerk zur Erinnerung", ["ein Geschäft", "eine Straße", "ein Wohnhaus"], "Heimatort", "Denkmäler erinnern an etwas."],
      ["Was ist eine Kirche?", "ein Gebäude für Gottesdienste", ["ein Rathaus", "eine Schule", "ein Bahnhof"], "Heimatort", "In der Kirche finden Gottesdienste statt."],
      ["Was ist ein Museum?", "ein Ort, an dem Gegenstände ausgestellt werden", ["ein Geschäft", "eine Schule", "ein Bahnhof"], "Heimatort", "Im Museum sieht man Ausstellungsstücke."],
      ["Was ist eine Bücherei?", "ein Ort, an dem man Bücher ausleihen kann", ["ein Geschäft", "eine Schule", "ein Bahnhof"], "Heimatort", "In der Bücherei leiht man Bücher aus."],
      ["Was ist ein Stadtplan?", "eine Karte einer Stadt", ["eine Weltkarte", "ein Globus", "ein Atlas"], "Karten", "Ein Stadtplan zeigt eine Stadt."],
      ["Was ist eine Karte?", "ein verkleinertes Bild eines Gebiets von oben", ["ein Foto von der Seite", "ein Gemälde", "ein Buch"], "Karten", "Karten zeigen Gebiete von oben."],
      ["Was ist eine Legende auf einer Karte?", "die Erklärung der Zeichen", ["ein Märchen", "eine Geschichte", "ein Lied"], "Karten", "Die Legende erklärt die Zeichen."],
      ["Welche Farbe steht auf Karten oft für Wasser?", "Blau", ["Grün", "Braun", "Rot"], "Karten", "Blau steht oft für Wasser."],
      ["Welche Farbe steht auf Karten oft für Wald?", "Grün", ["Blau", "Braun", "Rot"], "Karten", "Grün steht oft für Wald."],
      ["Welche Farbe steht auf Karten oft für Berge?", "Braun", ["Blau", "Grün", "Gelb"], "Karten", "Braun steht oft für Berge."],
      ["Wo ist Norden auf den meisten Karten?", "oben", ["unten", "links", "rechts"], "Karten", "Norden ist meist oben."],
      ["Wo ist Süden auf den meisten Karten?", "unten", ["oben", "links", "rechts"], "Karten", "Süden ist meist unten."],
      ["Wo ist Osten auf den meisten Karten?", "rechts", ["links", "oben", "unten"], "Karten", "Osten ist meist rechts."],
      ["Wo ist Westen auf den meisten Karten?", "links", ["rechts", "oben", "unten"], "Karten", "Westen ist meist links."],
      ["Wie viele Haupthimmelsrichtungen gibt es?", "4", ["2", "3", "8"], "Himmelsrichtungen", "Norden, Osten, Süden, Westen."],
      ["Welche sind die vier Haupthimmelsrichtungen?", "Norden, Osten, Süden, Westen", ["oben, unten, links, rechts", "vorne, hinten, innen, außen", "Nordosten, Südosten, Südwesten, Nordwesten"], "Himmelsrichtungen", "Die Haupthimmelsrichtungen sind Norden, Osten, Süden und Westen."],
      ["Wo geht die Sonne auf?", "im Osten", ["im Westen", "im Norden", "im Süden"], "Himmelsrichtungen", "Die Sonne geht im Osten auf."],
      ["Wo geht die Sonne unter?", "im Westen", ["im Osten", "im Norden", "im Süden"], "Himmelsrichtungen", "Die Sonne geht im Westen unter."],
      ["Wo steht die Sonne mittags ungefähr?", "im Süden", ["im Norden", "im Osten", "im Westen"], "Himmelsrichtungen", "Mittags steht die Sonne im Süden."],
      ["Was ist das Gegenteil von Norden?", "Süden", ["Osten", "Westen", "Nordosten"], "Himmelsrichtungen", "Süden liegt gegenüber von Norden."],
      ["Was ist das Gegenteil von Osten?", "Westen", ["Norden", "Süden", "Südosten"], "Himmelsrichtungen", "Westen liegt gegenüber von Osten."],
      ["Was liegt zwischen Norden und Osten?", "Nordosten", ["Südosten", "Südwesten", "Nordwesten"], "Himmelsrichtungen", "Zwischen Norden und Osten liegt Nordosten."],
      ["Was liegt zwischen Süden und Westen?", "Südwesten", ["Nordosten", "Südosten", "Nordwesten"], "Himmelsrichtungen", "Zwischen Süden und Westen liegt Südwesten."],
      ["Was ist ein Kompass?", "ein Gerät, das die Himmelsrichtungen zeigt", ["eine Uhr", "ein Thermometer", "eine Waage"], "Kompass", "Der Kompass zeigt die Himmelsrichtungen."],
      ["Wohin zeigt die Kompassnadel?", "nach Norden", ["nach Süden", "nach Osten", "nach Westen"], "Kompass", "Die Kompassnadel zeigt nach Norden."],
      ["Warum zeigt die Kompassnadel nach Norden?", "weil sie magnetisch ist und sich am Erdmagnetfeld ausrichtet", ["weil sie schwer ist", "weil sie leicht ist", "weil sie bunt ist"], "Kompass", "Die Nadel ist magnetisch."],
      ["Was ist ein Wald?", "ein Lebensraum mit vielen Bäumen", ["eine Wiese", "ein See", "eine Stadt"], "Wald", "Im Wald stehen viele Bäume."],
      ["Welche Stockwerke hat der Wald?", "Baumschicht, Strauchschicht, Krautschicht und Bodenschicht", ["nur Baumschicht", "nur Bodenschicht", "zwei Schichten"], "Wald", "Der Wald hat vier Stockwerke."],
      ["Was ist die Baumschicht?", "die Kronen der großen Bäume", ["der Waldboden", "die Sträucher", "die Kräuter"], "Wald", "Die Baumschicht ist oben."],
      ["Was ist die Strauchschicht?", "die Schicht mit Sträuchern", ["die Baumschicht", "die Bodenschicht", "die Krautschicht"], "Wald", "In der Strauchschicht wachsen Sträucher."],
      ["Was ist die Krautschicht?", "die Schicht mit Kräutern, Gräsern und jungen Pflanzen", ["die Baumschicht", "die Strauchschicht", "die Bodenschicht"], "Wald", "In der Krautschicht wachsen Kräuter."],
      ["Was ist die Bodenschicht?", "der Waldboden mit Laub, Moos und Bodenlebewesen", ["die Baumschicht", "die Strauchschicht", "die Krautschicht"], "Wald", "Die Bodenschicht ist unten."],
      ["Was ist ein Laubbaum?", "ein Baum mit Blättern", ["ein Baum mit Nadeln", "ein Strauch", "ein Kraut"], "Wald", "Laubbäume haben Blätter."],
      ["Was ist ein Nadelbaum?", "ein Baum mit Nadeln", ["ein Baum mit Blättern", "ein Strauch", "ein Kraut"], "Wald", "Nadelbäume haben Nadeln."],
      ["Welcher Baum ist ein Laubbaum?", "Eiche", ["Fichte", "Tanne", "Kiefer"], "Wald", "Die Eiche ist ein Laubbaum."],
      ["Welcher Baum ist ein Nadelbaum?", "Fichte", ["Eiche", "Buche", "Ahorn"], "Wald", "Die Fichte ist ein Nadelbaum."],
      ["Was ist ein Mischwald?", "ein Wald mit Laub- und Nadelbäumen", ["ein Wald nur mit Laubbäumen", "ein Wald nur mit Nadelbäumen", "eine Wiese"], "Wald", "Im Mischwald wachsen Laub- und Nadelbäume."],
      ["Was ist ein Laubwald?", "ein Wald mit überwiegend Laubbäumen", ["ein Wald mit Nadelbäumen", "ein Mischwald", "eine Wiese"], "Wald", "Im Laubwald stehen vor allem Laubbäume."],
      ["Was ist ein Nadelwald?", "ein Wald mit überwiegend Nadelbäumen", ["ein Wald mit Laubbäumen", "ein Mischwald", "eine Wiese"], "Wald", "Im Nadelwald stehen vor allem Nadelbäume."],
      ["Welches Tier lebt im Wald?", "Reh", ["Forelle", "Wal", "Delfin"], "Wald", "Rehe leben im Wald."],
      ["Welches Tier lebt im Wald und ist ein Raubtier?", "Fuchs", ["Reh", "Hase", "Eichhörnchen"], "Wald", "Der Fuchs ist ein Raubtier."],
      ["Was ist ein Förster?", "jemand, der sich um den Wald kümmert", ["jemand, der Fische fängt", "jemand, der Brot backt", "jemand, der Bus fährt"], "Wald", "Förster pflegen den Wald."],
      ["Warum ist der Wald wichtig?", "weil er Sauerstoff liefert und Lebensraum bietet", ["weil er unwichtig ist", "weil er nur Holz liefert", "ohne Grund"], "Wald", "Der Wald ist Lebensraum und liefert Sauerstoff."],
      ["Was ist ein Wasserkreislauf?", "der Weg des Wassers zwischen Erde und Himmel", ["ein Fluss", "ein See", "ein Meer"], "Wasserkreislauf", "Wasser verdunstet, bildet Wolken und fällt als Niederschlag zurück."],
      ["Was ist Verdunstung?", "wenn Wasser zu Wasserdampf wird", ["wenn Wasser gefriert", "wenn Eis schmilzt", "wenn es regnet"], "Wasserkreislauf", "Bei der Verdunstung wird Wasser zu Wasserdampf."],
      ["Was entsteht aus Wasserdampf in der Höhe?", "Wolken", ["Steine", "Sand", "Blätter"], "Wasserkreislauf", "Wasserdampf bildet Wolken."],
      ["Was ist Niederschlag?", "Regen, Schnee oder Hagel", ["Sonne", "Wind", "Nebel"], "Wasserkreislauf", "Niederschlag fällt aus Wolken."],
      ["Wohin gelangt Regenwasser?", "in Bäche, Flüsse, Seen und ins Grundwasser", ["nur in den Himmel", "nur in Steine", "nirgendwohin"], "Wasserkreislauf", "Regenwasser fließt in Gewässer und versickert."],
      ["Was ist Grundwasser?", "Wasser unter der Erde", ["Wasser in Wolken", "Wasser im Glas", "Meerwasser"], "Wasserkreislauf", "Grundwasser befindet sich unter der Erde."],
      ["Was ist eine Quelle?", "ein Ort, an dem Grundwasser austritt", ["das Ende eines Flusses", "ein See", "ein Meer"], "Wasserkreislauf", "An einer Quelle tritt Wasser aus dem Boden."],
      ["Was ist eine Mündung?", "die Stelle, an der ein Fluss in ein anderes Gewässer fließt", ["die Quelle", "die Mitte", "der Anfang"], "Wasserkreislauf", "An der Mündung endet ein Fluss."],
      ["Was ist ein Nebenfluss?", "ein Fluss, der in einen anderen Fluss mündet", ["ein See", "ein Meer", "ein Bach ohne Verbindung"], "Wasserkreislauf", "Nebenflüsse münden in größere Flüsse."],
      ["Welcher Fluss fließt durch Bayern und mündet in die Donau?", "Isar", ["Rhein", "Elbe", "Main mündet nicht"], "Wasserkreislauf", "Die Isar fließt durch München und mündet in die Donau."],
      ["Welcher Fluss fließt durch München?", "Isar", ["Rhein", "Elbe", "Oder"], "Wasserkreislauf", "Die Isar fließt durch München."],
      ["Welcher große Fluss fließt durch Bayern und weiter nach Osten?", "Donau", ["Rhein", "Elbe", "Weser"], "Wasserkreislauf", "Die Donau fließt durch Bayern."],
      ["Was ist ein Stromkreis?", "ein geschlossener Weg, durch den Strom fließen kann", ["ein offener Weg", "ein Wasserkreislauf", "ein Kreislauf des Blutes"], "Stromkreis", "Strom fließt nur in einem geschlossenen Stromkreis."],
      ["Was braucht ein einfacher Stromkreis?", "eine Stromquelle, Leitungen und einen Verbraucher", ["nur eine Lampe", "nur einen Schalter", "nur ein Kabel"], "Stromkreis", "Ein Stromkreis braucht Stromquelle, Leitungen und Verbraucher."],
      ["Was ist eine Stromquelle?", "etwas, das Strom liefert, zum Beispiel eine Batterie", ["eine Lampe", "ein Schalter", "ein Kabel"], "Stromkreis", "Die Batterie ist eine Stromquelle."],
      ["Was ist ein Verbraucher im Stromkreis?", "etwas, das Strom nutzt, zum Beispiel eine Lampe", ["eine Batterie", "ein Kabel", "ein Schalter"], "Stromkreis", "Die Lampe ist ein Verbraucher."],
      ["Was ist ein Schalter?", "ein Bauteil, das den Stromkreis öffnet oder schließt", ["eine Batterie", "eine Lampe", "ein Kabel"], "Stromkreis", "Der Schalter öffnet oder schließt den Stromkreis."],
      ["Was passiert, wenn der Stromkreis unterbrochen ist?", "die Lampe leuchtet nicht", ["die Lampe leuchtet heller", "die Lampe leuchtet", "nichts ändert sich"], "Stromkreis", "Ohne geschlossenen Stromkreis fließt kein Strom."],
      ["Was leitet Strom gut?", "Metall", ["Holz", "Glas", "Plastik"], "Stromkreis", "Metalle leiten Strom gut."],
      ["Was leitet Strom nicht gut?", "Plastik", ["Metall", "Kupfer", "Eisen"], "Stromkreis", "Plastik ist ein Isolator."],
      ["Was ist ein Leiter?", "ein Stoff, der Strom gut leitet", ["ein Stoff, der Strom nicht leitet", "ein Isolator", "ein Schalter"], "Stromkreis", "Leiter leiten Strom."],
      ["Was ist ein Isolator?", "ein Stoff, der Strom nicht leitet", ["ein Stoff, der Strom leitet", "ein Leiter", "ein Metall"], "Stromkreis", "Isolatoren leiten Strom nicht."],
      ["Warum sind Kabel mit Plastik ummantelt?", "weil Plastik isoliert und vor Strom schützt", ["weil Plastik Strom leitet", "weil Plastik schön ist", "ohne Grund"], "Stromkreis", "Die Isolierung schützt vor Strom."],
      ["Darf man an Steckdosen spielen?", "Nein", ["Ja", "Nur mit nassen Händen", "Nur mit einem Stift"], "Stromkreis", "Steckdosen sind gefährlich."],
      ["Was ist ein Kurzschluss?", "wenn Strom einen ungewollten kurzen Weg nimmt", ["wenn der Stromkreis richtig funktioniert", "wenn die Lampe leuchtet", "wenn der Schalter aus ist"], "Stromkreis", "Ein Kurzschluss kann gefährlich sein."],
      ["Was ist eine Batterie?", "eine Stromquelle", ["ein Verbraucher", "ein Schalter", "ein Kabel"], "Stromkreis", "Batterien liefern Strom."],
      ["Was ist Erste Hilfe?", "Hilfe, die man leistet, bevor Fachleute kommen", ["Hilfe vom Arzt im Krankenhaus nur", "keine Hilfe", "Hilfe nach Tagen"], "Erste Hilfe", "Erste Hilfe ist die erste Hilfe am Unfallort."],
      ["Welche Nummer rufst du bei einem Notfall?", "112", ["110 für Feuerwehr", "115", "118"], "Erste Hilfe", "112 ist der Notruf."],
      ["Was sagst du beim Notruf?", "wo es passiert ist, was passiert ist, wie viele verletzt sind und wer anruft", ["einen Witz", "nichts", "deinen Lieblingsfilm"], "Erste Hilfe", "Die fünf W-Fragen helfen beim Notruf."],
      ["Was machst du bei einer kleinen Schürfwunde?", "reinigen und ein Pflaster darauf", ["schmutzig lassen", "Sand darauf", "nichts"], "Erste Hilfe", "Kleine Wunden werden gereinigt und abgedeckt."],
      ["Was machst du bei einer Verbrennung?", "mit lauwarmem Wasser kühlen und Hilfe holen", ["Eis direkt darauf", "Butter darauf", "nichts"], "Erste Hilfe", "Verbrennungen kühlt man mit lauwarmem Wasser."],
      ["Was ist ein Verband?", "Material, das eine Wunde schützt", ["ein Spielzeug", "ein Stift", "ein Schuh"], "Erste Hilfe", "Ein Verband schützt Wunden."],
      ["Was ist ein Pflaster?", "ein kleiner Verband für kleine Wunden", ["ein großer Verband", "ein Spielzeug", "ein Stift"], "Erste Hilfe", "Pflaster schützen kleine Wunden."],
      ["Was ist die stabile Seitenlage?", "eine Lage, in der eine bewusstlose Person sicher liegt", ["eine Lage auf dem Rücken", "eine Lage auf dem Bauch", "eine sitzende Lage"], "Erste Hilfe", "Die stabile Seitenlage hält die Atemwege frei."],
      ["Was machst du, wenn jemand bewusstlos ist?", "Notruf wählen und helfen", ["weggehen", "nichts tun", "die Person allein lassen"], "Erste Hilfe", "Bei Bewusstlosigkeit ruft man den Notruf."],
      ["Was ist ein Notruf?", "ein Anruf, wenn schnell Hilfe gebraucht wird", ["ein Anruf zum Spielen", "ein Anruf zum Plaudern", "ein Anruf aus Langeweile"], "Erste Hilfe", "Den Notruf wählt man im Notfall."],
      ["Wer kommt mit dem Krankenwagen?", "der Rettungsdienst", ["die Bäckerei", "die Post", "der Zoo"], "Erste Hilfe", "Der Rettungsdienst kommt mit dem Krankenwagen."],
      ["Was ist ein Verbandskasten?", "ein Kasten mit Material für Erste Hilfe", ["ein Werkzeugkasten", "ein Spielzeugkasten", "ein Brotkasten"], "Erste Hilfe", "Im Verbandskasten ist Erste-Hilfe-Material."],
      ["Wo findet man im Auto einen Verbandskasten?", "im Auto", ["im Kühlschrank", "im Schulranzen immer", "im Garten"], "Erste Hilfe", "Im Auto gibt es einen Verbandskasten."],
      ["Was machst du, wenn sich jemand verschluckt hat und nicht atmen kann?", "Hilfe holen und Notruf wählen", ["nichts tun", "weggehen", "warten"], "Erste Hilfe", "Wenn jemand nicht atmen kann, holt man sofort Hilfe."],
      ["Was ist ein Unfall?", "ein plötzliches Ereignis, bei dem jemand verletzt werden kann", ["ein Spiel", "ein Fest", "ein Ausflug"], "Erste Hilfe", "Bei einem Unfall kann jemand verletzt werden."],
      ["Was machst du zuerst an einem Unfallort?", "auf die eigene Sicherheit achten", ["sofort losrennen", "nichts beachten", "spielen"], "Erste Hilfe", "Zuerst auf die eigene Sicherheit achten."],
      ["Was ist eine Rettungsgasse?", "eine freie Spur für Rettungsfahrzeuge", ["eine Spur für alle", "ein Parkplatz", "ein Gehweg"], "Erste Hilfe", "Die Rettungsgasse lässt Rettungsfahrzeuge durch."],
      ["Was machst du, wenn ein Rettungswagen mit Martinshorn kommt?", "Platz machen", ["davor laufen", "stehen bleiben", "hinterherlaufen"], "Erste Hilfe", "Rettungsfahrzeuge brauchen freie Bahn."],
      ["Was ist ein Martinshorn?", "das Warnsignal von Einsatzfahrzeugen", ["ein Musikinstrument", "eine Türklingel", "ein Wecker"], "Erste Hilfe", "Das Martinshorn warnt."],
      ["Was ist die Feuerwehr?", "eine Organisation, die Brände löscht und hilft", ["eine Bäckerei", "eine Post", "ein Zoo"], "Erste Hilfe", "Die Feuerwehr hilft bei Bränden und Notfällen."],
      ["Was ist die Polizei?", "eine Organisation, die für Sicherheit sorgt", ["eine Bäckerei", "eine Post", "ein Zoo"], "Erste Hilfe", "Die Polizei sorgt für Sicherheit."],
      ["Welche Nummer ist der Polizei-Notruf?", "110", ["112", "115", "118"], "Erste Hilfe", "110 ist der Polizei-Notruf."],
      ["Was ist ein Bundesland?", "ein Teil von Deutschland", ["ein Land außerhalb", "eine Stadt", "ein Dorf"], "Heimatort", "Deutschland hat 16 Bundesländer."],
      ["Wie viele Bundesländer hat Deutschland?", "16", ["12", "10", "20"], "Heimatort", "Deutschland hat 16 Bundesländer."],
      ["In welchem Bundesland liegt München?", "Bayern", ["Berlin", "Hamburg", "Sachsen"], "Heimatort", "München liegt in Bayern."],
      ["Wie heißt die Hauptstadt von Bayern?", "München", ["Nürnberg", "Augsburg", "Regensburg"], "Heimatort", "München ist die Hauptstadt von Bayern."],
      ["Wie heißt die Hauptstadt von Deutschland?", "Berlin", ["München", "Hamburg", "Köln"], "Heimatort", "Berlin ist die Hauptstadt von Deutschland."],
      ["Welche Farben hat die bayerische Flagge?", "Weiß und Blau", ["Schwarz, Rot, Gold", "Rot und Gelb", "Grün und Weiß"], "Heimatort", "Die bayerische Flagge ist weiß-blau."],
      ["Welche Farben hat die deutsche Flagge?", "Schwarz, Rot, Gold", ["Weiß und Blau", "Rot und Weiß", "Grün und Weiß"], "Heimatort", "Die deutsche Flagge ist schwarz-rot-gold."],
      ["Was ist ein Gebirge?", "eine Gruppe von Bergen", ["ein einzelner Hügel", "ein Tal", "ein See"], "Heimatort", "Ein Gebirge besteht aus vielen Bergen."],
      ["Wie heißt das Gebirge im Süden von Bayern?", "Alpen", ["Harz", "Schwarzwald", "Erzgebirge"], "Heimatort", "Die Alpen liegen im Süden Bayerns."],
      ["Wie heißt der höchste Berg Deutschlands?", "Zugspitze", ["Brocken", "Feldberg", "Watzmann"], "Heimatort", "Die Zugspitze ist der höchste Berg Deutschlands."],
      ["In welchem Gebirge liegt die Zugspitze?", "Alpen", ["Harz", "Schwarzwald", "Erzgebirge"], "Heimatort", "Die Zugspitze liegt in den Alpen."],
      ["Was ist ein See?", "eine Wasserfläche, die von Land umgeben ist", ["ein Fluss", "ein Meer", "ein Bach"], "Heimatort", "Ein See ist von Land umgeben."],
      ["Wie heißt ein großer See in Bayern?", "Chiemsee", ["Bodensee nur", "Müritz", "Steinhuder Meer"], "Heimatort", "Der Chiemsee liegt in Bayern."],
      ["Was ist ein Fluss?", "ein fließendes Gewässer", ["ein See", "ein Meer", "ein Teich"], "Heimatort", "Ein Fluss fließt."],
      ["Was ist die Donau?", "ein großer Fluss", ["ein See", "ein Berg", "eine Stadt"], "Heimatort", "Die Donau ist ein großer Fluss."],
      ["Was ist der Main?", "ein Fluss", ["ein See", "ein Berg", "eine Stadt"], "Heimatort", "Der Main ist ein Fluss."],
      ["Was ist die Isar?", "ein Fluss", ["ein See", "ein Berg", "eine Stadt"], "Heimatort", "Die Isar ist ein Fluss."],
      ["Was ist ein Tal?", "eine Senke zwischen Bergen", ["ein Berg", "ein Gipfel", "ein Hügel"], "Heimatort", "Ein Tal liegt zwischen Bergen."],
      ["Was ist ein Gipfel?", "der höchste Punkt eines Berges", ["der Fuß des Berges", "ein Tal", "ein See"], "Heimatort", "Der Gipfel ist oben."],
      ["Was ist eine Landschaft?", "ein Gebiet mit bestimmten natürlichen Merkmalen", ["ein einzelnes Haus", "eine Straße", "ein Zimmer"], "Heimatort", "Landschaften unterscheiden sich."],
      ["Was ist eine Stadt?", "ein großer Ort mit vielen Einwohnern", ["ein Dorf", "ein Wald", "ein See"], "Heimatort", "Städte haben viele Einwohner."],
      ["Was ist ein Dorf?", "ein kleiner Ort", ["eine große Stadt", "ein Wald", "ein See"], "Heimatort", "Dörfer sind kleiner als Städte."],
      ["Was ist ein Landkreis?", "ein Gebiet mit mehreren Gemeinden", ["eine einzelne Straße", "ein Haus", "ein Geschäft"], "Heimatort", "Ein Landkreis umfasst mehrere Gemeinden."],
      ["Was ist ein Regierungsbezirk?", "ein Teil eines Bundeslandes", ["ein ganzes Land", "eine Stadt", "ein Dorf"], "Heimatort", "Bayern hat Regierungsbezirke."],
      ["Wie viele Regierungsbezirke hat Bayern?", "7", ["5", "6", "8"], "Heimatort", "Bayern hat sieben Regierungsbezirke."],
      ["Welcher Regierungsbezirk hat München als Hauptstadt?", "Oberbayern", ["Niederbayern", "Schwaben", "Franken"], "Heimatort", "München ist die Hauptstadt von Oberbayern."],
      ["Was ist Oberbayern?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Oberbayern ist ein Regierungsbezirk."],
      ["Was ist Niederbayern?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Niederbayern ist ein Regierungsbezirk."],
      ["Was ist die Oberpfalz?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Die Oberpfalz ist ein Regierungsbezirk."],
      ["Was ist Oberfranken?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Oberfranken ist ein Regierungsbezirk."],
      ["Was ist Mittelfranken?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Mittelfranken ist ein Regierungsbezirk."],
      ["Was ist Unterfranken?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Unterfranken ist ein Regierungsbezirk."],
      ["Was ist Schwaben?", "ein Regierungsbezirk in Bayern", ["ein Bundesland", "ein Land", "eine Stadt"], "Heimatort", "Schwaben ist ein Regierungsbezirk in Bayern."],
      ["Welche Stadt ist die Hauptstadt von Mittelfranken?", "Ansbach", ["München", "Nürnberg nur", "Würzburg"], "Heimatort", "Ansbach ist die Hauptstadt von Mittelfranken."],
      ["Welche Stadt ist die Hauptstadt von Unterfranken?", "Würzburg", ["München", "Ansbach", "Bayreuth"], "Heimatort", "Würzburg ist die Hauptstadt von Unterfranken."],
      ["Welche Stadt ist die Hauptstadt von Oberfranken?", "Bayreuth", ["München", "Würzburg", "Ansbach"], "Heimatort", "Bayreuth ist die Hauptstadt von Oberfranken."],
      ["Welche Stadt ist die Hauptstadt der Oberpfalz?", "Regensburg", ["München", "Würzburg", "Bayreuth"], "Heimatort", "Regensburg ist die Hauptstadt der Oberpfalz."],
      ["Welche Stadt ist die Hauptstadt von Niederbayern?", "Landshut", ["München", "Regensburg", "Passau"], "Heimatort", "Landshut ist die Hauptstadt von Niederbayern."],
      ["Welche Stadt ist die Hauptstadt von Schwaben?", "Augsburg", ["München", "Landshut", "Regensburg"], "Heimatort", "Augsburg ist die Hauptstadt von Schwaben."],
      ["Welche Stadt ist die Hauptstadt von Oberbayern?", "München", ["Augsburg", "Landshut", "Regensburg"], "Heimatort", "München ist die Hauptstadt von Oberbayern."],
      ["Was ist Nürnberg?", "eine große Stadt in Bayern", ["ein Fluss", "ein Berg", "ein See"], "Heimatort", "Nürnberg liegt in Bayern."],
      ["Was ist Augsburg?", "eine Stadt in Bayern", ["ein Fluss", "ein Berg", "ein See"], "Heimatort", "Augsburg liegt in Bayern."],
      ["Was ist Regensburg?", "eine Stadt in Bayern", ["ein Fluss", "ein Berg", "ein See"], "Heimatort", "Regensburg liegt in Bayern."],
      ["Was ist Würzburg?", "eine Stadt in Bayern", ["ein Fluss", "ein Berg", "ein See"], "Heimatort", "Würzburg liegt in Bayern."],
      ["Was ist Passau?", "eine Stadt in Bayern an Donau, Inn und Ilz", ["ein Fluss", "ein Berg", "ein See"], "Heimatort", "Passau liegt an drei Flüssen."],
      ["Welche drei Flüsse treffen sich in Passau?", "Donau, Inn und Ilz", ["Rhein, Main und Neckar", "Elbe, Weser und Oder", "Isar, Lech und Wertach"], "Heimatort", "In Passau treffen sich Donau, Inn und Ilz."],
      ["Was ist ein Wappen?", "ein Zeichen einer Stadt oder eines Landes", ["eine Flagge", "eine Karte", "ein Gebäude"], "Heimatort", "Wappen sind Zeichen."],
      ["Was ist eine Flagge?", "ein Tuch mit Farben eines Landes", ["ein Wappen", "eine Karte", "ein Gebäude"], "Heimatort", "Flaggen zeigen Länder."],
      ["Was ist ein Dialekt?", "eine regionale Sprachform", ["eine Fremdsprache", "eine Schrift", "ein Lied"], "Heimatort", "In Bayern spricht man oft Dialekt."],
      ["Was ist eine Tracht?", "traditionelle Kleidung einer Region", ["moderne Sportkleidung", "eine Uniform der Polizei", "Arbeitskleidung"], "Heimatort", "Trachten sind traditionelle Kleidung."],
      ["Was ist ein Brauch?", "eine traditionelle Gewohnheit", ["eine neue Mode", "ein Gesetz", "eine Regel im Sport"], "Heimatort", "Bräuche werden überliefert."],
      ["Was ist ein Fest?", "eine Feier", ["ein Arbeitstag", "ein Schultag", "ein Alltag"], "Heimatort", "Feste werden gefeiert."],
      ["Was ist die Wiesn?", "das Oktoberfest in München", ["ein Fest in Berlin", "ein Fest in Hamburg", "ein Fest in Köln"], "Heimatort", "Die Wiesn ist das Oktoberfest."],
      ["In welchem Monat ist das Oktoberfest?", "September und Oktober", ["Januar", "Mai", "Dezember"], "Heimatort", "Das Oktoberfest beginnt im September."],
      ["Was ist ein Schloss?", "ein großes herrschaftliches Gebäude", ["eine Hütte", "ein Zelt", "eine Garage"], "Heimatort", "Schlösser sind große Gebäude."],
      ["Wie heißt ein berühmtes Schloss in Bayern?", "Neuschwanstein", ["Sanssouci", "Wartburg", "Heidelberg"], "Heimatort", "Schloss Neuschwanstein liegt in Bayern."],
      ["Wer ließ Schloss Neuschwanstein bauen?", "König Ludwig II.", ["Kaiser Karl", "König Otto", "Fürst Bismarck"], "Heimatort", "König Ludwig II. ließ Neuschwanstein bauen."],
      ["Was ist eine Burg?", "eine befestigte Anlage aus dem Mittelalter", ["ein modernes Haus", "ein Zelt", "eine Garage"], "Heimatort", "Burgen stammen aus dem Mittelalter."],
      ["Was ist ein Kloster?", "ein Ort, an dem Mönche oder Nonnen leben", ["ein Schloss", "eine Burg", "ein Rathaus"], "Heimatort", "In Klöstern leben Mönche oder Nonnen."],
      ["Was ist ein Marktplatz?", "ein Platz, auf dem Markt gehalten wird", ["ein Parkplatz", "ein Spielplatz", "ein Bahnhof"], "Heimatort", "Auf dem Marktplatz findet der Markt statt."],
      ["Was ist ein Markt?", "ein Ort, an dem Waren verkauft werden", ["eine Schule", "ein Krankenhaus", "ein Bahnhof"], "Heimatort", "Auf dem Markt verkauft man Waren."],
      ["Was ist ein Geschäft?", "ein Ort, an dem man etwas kauft", ["eine Schule", "ein Krankenhaus", "ein Bahnhof"], "Heimatort", "Im Geschäft kauft man etwas."],
      ["Was ist ein Handwerk?", "eine Arbeit, die oft mit den Händen und Werkzeug gemacht wird", ["eine Arbeit nur am Computer", "eine Arbeit nur im Büro", "keine Arbeit"], "Heimatort", "Handwerker arbeiten mit Werkzeug."],
      ["Wer backt Brot?", "Bäckerin oder Bäcker", ["Metzger", "Schreiner", "Maurer"], "Heimatort", "Bäcker backen Brot."],
      ["Wer arbeitet mit Holz und baut Möbel?", "Schreinerin oder Schreiner", ["Bäcker", "Metzger", "Maurer"], "Heimatort", "Schreiner arbeiten mit Holz."],
      ["Wer baut Mauern?", "Maurerin oder Maurer", ["Bäcker", "Schreiner", "Metzger"], "Heimatort", "Maurer bauen Mauern."],
      ["Wer verkauft Fleisch?", "Metzgerin oder Metzger", ["Bäcker", "Schreiner", "Maurer"], "Heimatort", "Metzger verkaufen Fleisch."],
      ["Wer repariert Autos?", "Kfz-Mechatronikerin oder Kfz-Mechatroniker", ["Bäcker", "Schreiner", "Maurer"], "Heimatort", "Kfz-Mechatroniker reparieren Autos."],
      ["Was ist Landwirtschaft?", "der Anbau von Pflanzen und die Haltung von Tieren", ["die Arbeit in einer Fabrik", "die Arbeit im Büro", "die Arbeit im Geschäft"], "Heimatort", "Landwirtschaft umfasst Ackerbau und Tierhaltung."],
      ["Wer arbeitet in der Landwirtschaft?", "Bäuerin oder Bauer", ["Bäcker", "Lehrer", "Arzt"], "Heimatort", "Bauern arbeiten in der Landwirtschaft."],
      ["Was ist ein Acker?", "ein Feld, auf dem Pflanzen angebaut werden", ["eine Wiese nur", "ein Wald", "ein See"], "Heimatort", "Auf dem Acker werden Pflanzen angebaut."],
      ["Was ist eine Ernte?", "das Einsammeln reifer Pflanzen", ["das Säen", "das Gießen", "das Pflanzen"], "Heimatort", "Bei der Ernte sammelt man reife Pflanzen."],
      ["Was ist eine Aussaat?", "das Ausbringen von Samen", ["die Ernte", "das Dreschen", "das Mahlen"], "Heimatort", "Bei der Aussaat bringt man Samen aus."],
      ["Was ist Getreide?", "Pflanzen wie Weizen, Roggen und Gerste", ["Obst", "Gemüse", "Blumen"], "Heimatort", "Getreide sind Pflanzen wie Weizen."],
      ["Woraus wird Mehl gemacht?", "aus Getreide", ["aus Obst", "aus Milch", "aus Fleisch"], "Heimatort", "Mehl wird aus Getreide gemahlen."],
      ["Was ist eine Mühle?", "ein Ort, an dem Getreide zu Mehl gemahlen wird", ["eine Bäckerei", "ein Bauernhof", "ein Geschäft"], "Heimatort", "In der Mühle wird Getreide gemahlen."],
      ["Was ist eine Bäckerei?", "ein Betrieb, der Brot backt", ["eine Mühle", "ein Bauernhof", "eine Metzgerei"], "Heimatort", "In der Bäckerei wird Brot gebacken."],
      ["Was ist ein Bauernhof?", "ein Betrieb mit Feldern und oft Tieren", ["eine Fabrik", "ein Büro", "ein Geschäft"], "Heimatort", "Auf dem Bauernhof gibt es Felder und Tiere."],
      ["Was ist ein Stall?", "ein Gebäude für Tiere", ["ein Wohnhaus", "eine Scheune", "eine Garage"], "Heimatort", "Im Stall leben Tiere."],
      ["Was ist eine Scheune?", "ein Gebäude zum Lagern von Ernte und Geräten", ["ein Stall", "ein Wohnhaus", "eine Garage"], "Heimatort", "In der Scheune lagert man die Ernte."],
      ["Was ist Heu?", "getrocknetes Gras", ["frisches Gras", "Stroh", "Getreide"], "Heimatort", "Heu ist getrocknetes Gras."],
      ["Was ist Stroh?", "getrocknete Halme von Getreide", ["Heu", "Gras", "Mehl"], "Heimatort", "Stroh sind getrocknete Halme."],
      ["Was fressen Kühe?", "Gras und Heu", ["Fleisch", "Fisch", "Brot"], "Wald", "Kühe fressen Gras und Heu."],
      ["Was ist ein Säugetier?", "ein Tier, das seine Jungen mit Milch säugt", ["ein Vogel", "ein Fisch", "ein Insekt"], "Wald", "Säugetiere säugen ihre Jungen."],
      ["Welches Tier ist ein Säugetier?", "Reh", ["Amsel", "Forelle", "Frosch"], "Wald", "Rehe sind Säugetiere."],
      ["Was ist ein Raubtier?", "ein Tier, das andere Tiere jagt", ["ein Pflanzenfresser", "ein Vogel", "ein Fisch"], "Wald", "Raubtiere jagen andere Tiere."],
      ["Welches Tier ist ein Raubtier?", "Fuchs", ["Reh", "Hase", "Eichhörnchen"], "Wald", "Der Fuchs ist ein Raubtier."],
      ["Was ist eine Nahrungskette?", "eine Reihe, die zeigt, wer wen frisst", ["eine Kette aus Metall", "ein Schmuck", "ein Spiel"], "Wald", "Nahrungsketten zeigen Fressbeziehungen."],
      ["Was steht am Anfang einer Nahrungskette oft?", "eine Pflanze", ["ein Raubtier", "ein Mensch", "ein Pilz"], "Wald", "Pflanzen stehen oft am Anfang."],
      ["Was frisst ein Hase?", "Pflanzen", ["Mäuse", "Fleisch", "Fische"], "Wald", "Hasen fressen Pflanzen."],
      ["Was frisst ein Fuchs?", "Mäuse und andere kleine Tiere", ["nur Gras", "nur Blätter", "nur Heu"], "Wald", "Füchse fressen kleine Tiere."],
      ["Was ist ein Zersetzer?", "ein Lebewesen, das tote Pflanzen und Tiere zersetzt", ["ein Raubtier", "eine Pflanze", "ein Vogel"], "Wald", "Zersetzer bauen tote Stoffe ab."],
      ["Welches Tier ist ein Zersetzer im Boden?", "Regenwurm", ["Fuchs", "Reh", "Adler"], "Wald", "Regenwürmer zersetzen organisches Material."],
      ["Was ist Humus?", "fruchtbarer Boden aus zersetzten Pflanzenresten", ["Sand", "Stein", "Lehm nur"], "Wald", "Humus ist fruchtbar."],
      ["Was ist Boden?", "die oberste Schicht der Erde", ["die Luft", "das Wasser", "der Himmel"], "Wald", "Boden ist die oberste Erdschicht."],
      ["Was lebt im Boden?", "Regenwürmer und andere Bodenlebewesen", ["nur Vögel", "nur Fische", "nur Rehe"], "Wald", "Im Boden leben viele kleine Lebewesen."],
      ["Was ist ein Regenwurm?", "ein Tier, das im Boden lebt", ["ein Vogel", "ein Fisch", "ein Säugetier"], "Wald", "Regenwürmer leben im Boden."],
      ["Warum sind Regenwürmer nützlich?", "weil sie den Boden lockern und fruchtbar machen", ["weil sie Pflanzen fressen", "weil sie schaden", "ohne Grund"], "Wald", "Regenwürmer verbessern den Boden."],
      ["Was ist ein Pilz?", "ein Lebewesen, das weder Pflanze noch Tier ist", ["eine Pflanze", "ein Tier", "ein Stein"], "Wald", "Pilze bilden eine eigene Gruppe."],
      ["Welcher Pilz ist giftig?", "Fliegenpilz", ["Steinpilz", "Pfifferling", "Champignon"], "Wald", "Der Fliegenpilz ist giftig."],
      ["Darf man unbekannte Pilze essen?", "Nein", ["Ja", "Ja, wenn sie schön sind", "Ja, wenn sie klein sind"], "Wald", "Unbekannte Pilze können giftig sein."],
      ["Was ist Moos?", "eine kleine Pflanze an feuchten Stellen", ["ein Pilz", "ein Tier", "ein Stein"], "Wald", "Moos wächst an feuchten Stellen."],
      ["Was ist ein Farn?", "eine Pflanze ohne Blüten", ["ein Pilz", "ein Tier", "ein Moos"], "Wald", "Farne haben keine Blüten."],
      ["Was ist eine Lichtung?", "eine freie Stelle im Wald", ["ein dichter Wald", "ein See", "ein Berg"], "Wald", "Auf einer Lichtung stehen keine oder wenige Bäume."],
      ["Was ist ein Waldrand?", "der Rand des Waldes", ["die Mitte des Waldes", "eine Lichtung", "ein See"], "Wald", "Der Waldrand ist der Übergang zum offenen Land."],
      ["Was ist Totholz?", "abgestorbenes Holz", ["lebendes Holz", "frisches Holz", "grünes Holz"], "Wald", "Totholz ist Lebensraum für viele Tiere."],
      ["Warum ist Totholz wichtig?", "weil viele Tiere darin leben", ["weil es nutzlos ist", "weil es schadet", "ohne Grund"], "Wald", "Totholz ist Lebensraum."],
      ["Was ist ein Specht?", "ein Vogel, der an Bäume klopft", ["ein Säugetier", "ein Fisch", "ein Insekt"], "Wald", "Spechte klopfen an Bäume."],
      ["Was ist eine Eule?", "ein nachtaktiver Vogel", ["ein tagaktiver Vogel nur", "ein Säugetier", "ein Fisch"], "Wald", "Eulen jagen nachts."],
      ["Was ist ein Eichhörnchen?", "ein Säugetier, das Nüsse sammelt", ["ein Vogel", "ein Fisch", "ein Insekt"], "Wald", "Eichhörnchen sammeln Nüsse."],
      ["Was ist ein Wildschwein?", "ein wild lebendes Schwein", ["ein Haustier", "ein Vogel", "ein Fisch"], "Wald", "Wildschweine leben wild."],
      ["Was ist ein Hirsch?", "ein großes Waldtier mit Geweih", ["ein Vogel", "ein Fisch", "ein Insekt"], "Wald", "Hirsche haben ein Geweih."],
      ["Was ist ein Geweih?", "der Kopfschmuck von Hirschen", ["ein Horn", "ein Geweih aus Holz", "eine Feder"], "Wald", "Hirsche tragen ein Geweih."],
      ["Was ist ein Reh?", "ein Waldtier, kleiner als ein Hirsch", ["ein Vogel", "ein Fisch", "ein Insekt"], "Wald", "Rehe sind kleiner als Hirsche."],
      ["Was ist ein Dachs?", "ein Säugetier, das in einem Bau lebt", ["ein Vogel", "ein Fisch", "ein Insekt"], "Wald", "Dachse leben in Bauen."],
      ["Was ist ein Bau?", "ein unterirdisches Zuhause von Tieren", ["ein Nest", "ein Stall", "ein Teich"], "Wald", "Ein Bau ist unter der Erde."],
      ["Was ist ein Nest?", "ein Zuhause von Vögeln", ["ein Bau", "ein Stall", "ein Teich"], "Wald", "Vögel bauen Nester."],
      ["Was ist eine Höhle?", "ein Hohlraum, in dem manche Tiere leben", ["ein Nest", "ein Stall", "ein Teich"], "Wald", "Manche Tiere leben in Höhlen."],
      ["Was ist ein Lebensraum?", "der Ort, an dem Tiere und Pflanzen leben", ["ein Spielplatz", "ein Klassenzimmer", "ein Geschäft"], "Wald", "Lebensräume bieten bestimmte Bedingungen."],
      ["Was ist ein Ökosystem?", "das Zusammenspiel von Lebewesen und ihrer Umwelt", ["ein einzelnes Tier", "eine einzelne Pflanze", "ein Stein"], "Wald", "Im Ökosystem hängen Lebewesen zusammen."],
      ["Was ist Naturschutz?", "der Schutz der Natur", ["die Zerstörung der Natur", "die Verschmutzung", "das Wegwerfen"], "Wald", "Naturschutz schützt die Natur."],
      ["Was ist ein Naturschutzgebiet?", "ein Gebiet, in dem die Natur besonders geschützt ist", ["ein Parkplatz", "eine Fabrik", "eine Straße"], "Wald", "Naturschutzgebiete schützen die Natur."],
      ["Was darf man im Wald nicht?", "Müll liegen lassen", ["leise gehen", "Tiere beobachten", "auf Wegen bleiben"], "Wald", "Müll gehört nicht in den Wald."],
      ["Was ist ein Waldbrand?", "ein Brand im Wald", ["ein Feuer im Haus", "ein Lagerfeuer erlaubt", "ein Kamin"], "Wald", "Waldbrände sind gefährlich."],
      ["Darf man im Wald Feuer machen?", "Nein, außer an erlaubten Stellen", ["Ja, überall", "Ja, immer", "Ja, bei Trockenheit"], "Wald", "Feuer im Wald ist gefährlich."],
      ["Was ist ein Stromkreis mit zwei Lampen in Reihe?", "ein Stromkreis, in dem der Strom durch beide Lampen nacheinander fließt", ["ein Stromkreis mit einer Lampe", "ein offener Stromkreis", "ein Wasserkreislauf"], "Stromkreis", "In der Reihenschaltung fließt der Strom nacheinander durch beide Lampen."],
      ["Was passiert in einer Reihenschaltung, wenn eine Lampe kaputt ist?", "auch die andere Lampe leuchtet nicht", ["die andere leuchtet weiter", "beide leuchten heller", "nichts"], "Stromkreis", "In der Reihenschaltung ist der Stromkreis unterbrochen."],
      ["Was ist eine Parallelschaltung?", "eine Schaltung, in der Lampen eigene Wege haben", ["eine Reihenschaltung", "ein offener Stromkreis", "ein Wasserkreislauf"], "Stromkreis", "In der Parallelschaltung kann eine Lampe weiterleuchten."],
      ["Was ist Kupfer?", "ein Metall, das Strom gut leitet", ["ein Isolator", "ein Plastik", "ein Holz"], "Stromkreis", "Kupfer leitet Strom gut."],
      ["Was ist Gummi?", "ein Stoff, der Strom schlecht leitet", ["ein Leiter", "ein Metall", "Kupfer"], "Stromkreis", "Gummi ist ein Isolator."],
      ["Was ist eine Glühlampe?", "eine Lampe mit einem Glühdraht", ["eine Batterie", "ein Schalter", "ein Kabel"], "Stromkreis", "In der Glühlampe glüht ein Draht."],
      ["Was ist eine LED?", "eine Lampe, die wenig Strom braucht", ["eine Batterie", "ein Schalter", "ein Kabel"], "Stromkreis", "LEDs brauchen wenig Strom."],
      ["Was ist ein Pluspol?", "ein Pol einer Batterie", ["ein Minuspol", "ein Schalter", "ein Kabel"], "Stromkreis", "Batterien haben Pluspol und Minuspol."],
      ["Was ist ein Minuspol?", "ein Pol einer Batterie", ["ein Pluspol", "ein Schalter", "ein Kabel"], "Stromkreis", "Batterien haben Pluspol und Minuspol."],
      ["Was muss verbunden sein, damit eine Lampe leuchtet?", "der Stromkreis muss geschlossen sein", ["der Stromkreis muss offen sein", "der Schalter muss aus sein", "die Batterie muss fehlen"], "Stromkreis", "Nur im geschlossenen Stromkreis fließt Strom."],
      ["Was ist ein Kabel?", "eine Leitung für Strom", ["eine Lampe", "eine Batterie", "ein Schalter"], "Stromkreis", "Kabel leiten Strom."],
      ["Woraus besteht ein Kabel innen oft?", "aus Metall", ["aus Plastik", "aus Holz", "aus Glas"], "Stromkreis", "Innen ist oft Kupfer."],
      ["Woraus besteht die Hülle eines Kabels?", "aus Plastik oder Gummi", ["aus Metall", "aus Kupfer", "aus Eisen"], "Stromkreis", "Die Hülle isoliert."],
      ["Was ist gefährlich bei Strom?", "Stromschläge", ["nichts", "nur Licht", "nur Wärme"], "Stromkreis", "Strom kann gefährlich sein."],
      ["Darf man elektrische Geräte mit nassen Händen anfassen?", "Nein", ["Ja", "Nur im Sommer", "Nur wenn sie aus sind nicht"], "Stromkreis", "Wasser und Strom sind gefährlich zusammen."],
      ["Was ist ein Blitz?", "eine elektrische Entladung", ["ein Regenbogen", "eine Wolke", "ein Wind"], "Stromkreis", "Ein Blitz ist eine elektrische Entladung."],
      ["Was ist Donner?", "das Geräusch nach einem Blitz", ["das Licht", "der Regen", "der Wind"], "Wasserkreislauf", "Donner hört man nach dem Blitz."],
      ["Was ist ein Gewitter?", "Wetter mit Blitz und Donner", ["sonniges Wetter", "Nebel", "Windstille"], "Wasserkreislauf", "Beim Gewitter gibt es Blitz und Donner."],
      ["Was machst du bei Gewitter?", "ins Haus gehen", ["unter einen Baum stellen", "schwimmen", "draußen bleiben"], "Wasserkreislauf", "Bei Gewitter geht man ins Haus."],
      ["Was ist Verdunstung im Wasserkreislauf?", "Wasser wird zu Wasserdampf", ["Wasser gefriert", "Eis schmilzt", "es regnet"], "Wasserkreislauf", "Verdunstung macht Wasserdampf."],
      ["Was ist Kondensation?", "Wasserdampf wird zu Wassertröpfchen", ["Wasser verdunstet", "Wasser gefriert", "Eis schmilzt"], "Wasserkreislauf", "Bei der Kondensation entstehen Tröpfchen."],
      ["Was ist eine Wolke?", "viele kleine Wassertröpfchen oder Eiskristalle", ["Rauch", "Staub", "Nebel am Boden nur"], "Wasserkreislauf", "Wolken bestehen aus Tröpfchen oder Eiskristallen."],
      ["Was ist Regen?", "flüssiger Niederschlag", ["Schnee", "Hagel", "Nebel"], "Wasserkreislauf", "Regen ist flüssiger Niederschlag."],
      ["Was ist Schnee?", "Niederschlag aus Eiskristallen", ["Regen", "Hagel", "Nebel"], "Wasserkreislauf", "Schnee besteht aus Eiskristallen."],
      ["Was ist Hagel?", "Niederschlag aus Eiskörnern", ["Regen", "Schnee", "Nebel"], "Wasserkreislauf", "Hagel sind Eiskörner."],
      ["Was ist ein Fluss?", "ein fließendes Gewässer", ["ein See", "ein Meer", "ein Teich"], "Wasserkreislauf", "Flüsse fließen."],
      ["Was ist ein Bach?", "ein kleines fließendes Gewässer", ["ein Meer", "ein Ozean", "ein See"], "Wasserkreislauf", "Bäche sind klein."],
      ["Was ist ein See?", "ein stehendes Gewässer", ["ein Fluss", "ein Bach", "ein Meer"], "Wasserkreislauf", "Seen sind stehende Gewässer."],
      ["Was ist ein Meer?", "eine große Salzwasserfläche", ["ein See", "ein Fluss", "ein Bach"], "Wasserkreislauf", "Meere sind groß und salzig."],
      ["Was ist ein Ozean?", "ein sehr großes Meer", ["ein See", "ein Fluss", "ein Bach"], "Wasserkreislauf", "Ozeane sind sehr große Meere."],
      ["Was ist die Nordsee?", "ein Meer nördlich von Deutschland", ["ein See", "ein Fluss", "ein Gebirge"], "Wasserkreislauf", "Die Nordsee liegt im Norden."],
      ["Was ist die Ostsee?", "ein Meer im Nordosten von Deutschland", ["ein See", "ein Fluss", "ein Gebirge"], "Wasserkreislauf", "Die Ostsee liegt im Nordosten."],
      ["Hat Bayern Zugang zum Meer?", "Nein", ["Ja", "Ja, zur Nordsee", "Ja, zur Ostsee"], "Heimatort", "Bayern liegt nicht am Meer."],
      ["Was ist ein Binnenland?", "ein Land oder Gebiet ohne Zugang zum Meer", ["ein Land am Meer", "eine Insel", "eine Küste"], "Heimatort", "Bayern ist ein Binnenland."],
      ["Was ist eine Küste?", "der Übergang vom Land zum Meer", ["ein Berg", "ein Tal", "ein See"], "Heimatort", "Die Küste liegt am Meer."],
      ["Was ist eine Insel?", "ein Stück Land, das von Wasser umgeben ist", ["eine Halbinsel", "ein Festland", "ein Berg"], "Heimatort", "Inseln sind von Wasser umgeben."],
      ["Was ist eine Halbinsel?", "ein Stück Land, das auf drei Seiten von Wasser umgeben ist", ["eine Insel", "ein Festland", "ein Berg"], "Heimatort", "Halbinseln sind auf drei Seiten von Wasser umgeben."],
      ["Was ist ein Kontinent?", "ein großer Erdteil", ["ein Land", "eine Stadt", "ein Dorf"], "Karten", "Europa ist ein Kontinent."],
      ["Auf welchem Kontinent liegt Deutschland?", "Europa", ["Asien", "Afrika", "Amerika"], "Karten", "Deutschland liegt in Europa."],
      ["Was ist Europa?", "ein Kontinent", ["ein Land", "eine Stadt", "ein Fluss"], "Karten", "Europa ist ein Kontinent."],
      ["Was ist ein Globus?", "eine kugelförmige Darstellung der Erde", ["eine flache Karte", "ein Ball", "ein Planet"], "Karten", "Ein Globus zeigt die Erde als Kugel."],
      ["Welche Form hat die Erde?", "annähernd eine Kugel", ["flach", "eckig", "scheibenförmig"], "Karten", "Die Erde ist annähernd kugelförmig."],
      ["Was ist der Äquator?", "die gedachte Linie um die Mitte der Erde", ["ein Längengrad", "ein Pol", "ein Kontinent"], "Karten", "Der Äquator teilt die Erde in Nord- und Südhalbkugel."],
      ["Was ist der Nordpol?", "der nördlichste Punkt der Erde", ["der Südpol", "der Äquator", "ein Kontinent"], "Karten", "Der Nordpol liegt im Norden."],
      ["Was ist der Südpol?", "der südlichste Punkt der Erde", ["der Nordpol", "der Äquator", "ein Kontinent"], "Karten", "Der Südpol liegt im Süden."],
      ["Was ist eine Weltkarte?", "eine Karte der ganzen Erde", ["ein Stadtplan", "ein Schulwegplan", "ein Globus"], "Karten", "Eine Weltkarte zeigt die Erde."],
      ["Was ist ein Atlas?", "ein Buch mit Karten", ["ein Buch mit Geschichten", "ein Buch mit Rezepten", "ein Buch mit Liedern"], "Karten", "Ein Atlas enthält Karten."],
      ["Was ist ein Maßstab auf einer Karte?", "das Verhältnis zwischen Karte und Wirklichkeit", ["eine Farbe", "ein Zeichen", "eine Legende"], "Karten", "Der Maßstab sagt, wie stark verkleinert ist."],
      ["Was bedeutet der Maßstab 1 : 100?", "1 cm auf der Karte entspricht 100 cm in Wirklichkeit", ["1 cm entspricht 1 cm", "1 cm entspricht 10 cm", "1 cm entspricht 1000 cm"], "Karten", "1 : 100 heißt: 1 cm auf der Karte = 100 cm in Wirklichkeit."],
      ["Was ist ein Symbol auf einer Karte?", "ein Zeichen, das für etwas steht", ["ein Foto", "ein Bild", "ein Text"], "Karten", "Symbole stehen für Dinge."],
      ["Was erklärt die Legende?", "die Bedeutung der Zeichen", ["die Farben des Himmels", "die Uhrzeit", "das Wetter"], "Karten", "Die Legende erklärt Zeichen."],
      ["Was ist eine Himmelsrichtung?", "eine Richtung wie Norden", ["eine Farbe", "eine Zahl", "ein Tier"], "Himmelsrichtungen", "Himmelsrichtungen helfen bei der Orientierung."],
      ["Was ist Orientierung?", "sich zurechtfinden", ["sich verlaufen", "nichts wissen", "verloren sein"], "Himmelsrichtungen", "Orientierung heißt, sich zurechtzufinden."],
      ["Was hilft bei der Orientierung?", "Kompass und Karte", ["ein Löffel", "ein Schuh", "ein Stift"], "Kompass", "Kompass und Karte helfen."],
      ["Was ist ein Stadtplan?", "eine Karte einer Stadt", ["eine Weltkarte", "ein Globus", "ein Atlas"], "Karten", "Ein Stadtplan zeigt eine Stadt."],
      ["Was ist ein Schulwegplan?", "ein Plan des Weges zur Schule", ["ein Stundenplan", "ein Speiseplan", "ein Fahrplan"], "Karten", "Der Schulwegplan zeigt den Schulweg."],
      ["Was ist ein Stundenplan?", "eine Übersicht der Fächer", ["ein Schulwegplan", "ein Speiseplan", "ein Fahrplan"], "Heimatort", "Der Stundenplan zeigt die Fächer."],
      ["Was ist Erste Hilfe bei Nasenbluten?", "Kopf leicht nach vorne beugen und Nasenflügel zusammendrücken", ["Kopf in den Nacken legen", "hinlegen auf den Rücken", "nichts tun"], "Erste Hilfe", "Bei Nasenbluten beugt man den Kopf nach vorne."],
      ["Was ist ein Kühlpack?", "etwas Kaltes zum Kühlen einer Verletzung", ["etwas Heißes", "ein Verband", "ein Pflaster"], "Erste Hilfe", "Ein Kühlpack kühlt."],
      ["Was machst du bei einem Insektenstich?", "kühlen und beobachten", ["kratzen", "aufstechen", "nichts"], "Erste Hilfe", "Insektenstiche kühlt man."],
      ["Was ist ein Notruf?", "ein Anruf bei Gefahr", ["ein Anruf zum Spielen", "ein Anruf zum Plaudern", "ein Anruf aus Langeweile"], "Erste Hilfe", "Den Notruf wählt man bei Gefahr."],
      ["Was ist ein Rettungswagen?", "ein Fahrzeug des Rettungsdienstes", ["ein Bus", "ein Zug", "ein Taxi"], "Erste Hilfe", "Der Rettungswagen bringt Verletzte ins Krankenhaus."],
      ["Was ist ein Krankenhaus?", "ein Ort, an dem Kranke und Verletzte behandelt werden", ["eine Schule", "ein Geschäft", "ein Bahnhof"], "Erste Hilfe", "Im Krankenhaus werden Kranke behandelt."],
      ["Was ist ein Arzt?", "jemand, der Kranke behandelt", ["ein Bäcker", "ein Lehrer", "ein Busfahrer"], "Erste Hilfe", "Ärzte behandeln Kranke."],
      ["Was ist eine Apotheke?", "ein Geschäft für Medikamente", ["eine Bäckerei", "ein Spielzeugladen", "ein Bahnhof"], "Erste Hilfe", "In der Apotheke gibt es Medikamente."],
      ["Darfst du Medikamente allein nehmen?", "Nein, nur mit Erwachsenen", ["Ja", "Ja, viele", "Ja, wenn sie bunt sind"], "Erste Hilfe", "Medikamente nimmt man nur mit Erwachsenen."],
      ["Was ist ein Verband?", "Material zum Schutz einer Wunde", ["ein Spielzeug", "ein Stift", "ein Schuh"], "Erste Hilfe", "Verbände schützen Wunden."],
      ["Was ist eine Wunde?", "eine Verletzung der Haut", ["eine Krankheit ohne Verletzung", "ein blauer Fleck nur innen", "ein Schmerz ohne Ursache"], "Erste Hilfe", "Eine Wunde ist eine Verletzung der Haut."],
      ["Was ist ein blauer Fleck?", "eine Verletzung unter der Haut", ["eine offene Wunde", "eine Verbrennung", "ein Schnitt"], "Erste Hilfe", "Ein blauer Fleck entsteht durch einen Stoß."],
      ["Was machst du bei einem blauen Fleck?", "kühlen", ["wärmen", "reiben", "nichts"], "Erste Hilfe", "Blaue Flecken kühlt man."],
      ["Was ist eine Prellung?", "eine Verletzung durch einen Stoß", ["ein Schnitt", "eine Verbrennung", "ein Bruch"], "Erste Hilfe", "Prellungen entstehen durch Stöße."],
      ["Was ist ein Knochenbruch?", "wenn ein Knochen gebrochen ist", ["eine Prellung", "ein blauer Fleck", "eine Schürfwunde"], "Erste Hilfe", "Bei einem Bruch ist ein Knochen gebrochen."],
      ["Was machst du bei Verdacht auf einen Knochenbruch?", "ruhig halten und Hilfe holen", ["bewegen", "belasten", "weiterlaufen"], "Erste Hilfe", "Einen Bruch soll man ruhig halten."],
      ["Was ist eine Schürfwunde?", "eine oberflächliche Hautverletzung", ["ein Knochenbruch", "eine Verbrennung", "eine Prellung"], "Erste Hilfe", "Schürfwunden sind oberflächlich."],
      ["Was ist eine Schnittwunde?", "eine Wunde durch Schneiden", ["eine Schürfwunde", "eine Prellung", "eine Verbrennung"], "Erste Hilfe", "Schnittwunden entstehen durch Schneiden."],
      ["Was ist eine Verbrennung?", "eine Verletzung durch Hitze", ["eine Schürfwunde", "eine Prellung", "ein Schnitt"], "Erste Hilfe", "Verbrennungen entstehen durch Hitze."],
      ["Was ist Unterkühlung?", "wenn der Körper zu stark auskühlt", ["wenn der Körper zu warm ist", "wenn man Fieber hat", "wenn man schwitzt"], "Erste Hilfe", "Unterkühlung ist gefährlich."],
      ["Was ist ein Hitzschlag?", "wenn der Körper durch Hitze überlastet ist", ["wenn der Körper auskühlt", "wenn man friert", "wenn man unterkühlt ist"], "Erste Hilfe", "Ein Hitzschlag entsteht durch große Hitze."],
      ["Was machst du bei großer Hitze?", "trinken und Schatten suchen", ["in der Sonne bleiben", "nichts trinken", "sich anstrengen"], "Erste Hilfe", "Bei Hitze trinkt man und sucht Schatten."],
      ["Was ist ein Sonnenstich?", "eine Erkrankung durch starke Sonne auf Kopf und Nacken", ["eine Unterkühlung", "ein Knochenbruch", "eine Schürfwunde"], "Erste Hilfe", "Ein Sonnenstich entsteht durch Sonne auf Kopf und Nacken."],
      ["Was schützt vor Sonnenstich?", "eine Kopfbedeckung", ["nichts", "dunkle Kleidung ohne Hut", "keine Pause"], "Erste Hilfe", "Eine Kopfbedeckung schützt."],
      ["Was ist Sonnenschutz?", "Schutz vor zu viel Sonne", ["Schutz vor Kälte", "Schutz vor Regen", "Schutz vor Wind"], "Erste Hilfe", "Sonnenschutz schützt die Haut."],
      ["Was ist Sonnencreme?", "eine Creme, die die Haut vor Sonne schützt", ["eine Creme gegen Kälte", "eine Creme gegen Regen", "eine Creme gegen Wind"], "Erste Hilfe", "Sonnencreme schützt die Haut."],
      ["Was ist ein Sonnenbrand?", "wenn die Haut durch Sonne rot und schmerzhaft wird", ["wenn die Haut kalt wird", "wenn die Haut nass wird", "wenn die Haut sauber wird"], "Erste Hilfe", "Zu viel Sonne kann Sonnenbrand verursachen."],
      ["Was machst du bei Sonnenbrand?", "kühlen und aus der Sonne gehen", ["weiter in der Sonne bleiben", "reiben", "nichts"], "Erste Hilfe", "Sonnenbrand kühlt man."],
      ["Was ist Erste Hilfe?", "sofortige Hilfe bei Verletzung oder Krankheit", ["Hilfe nach Tagen", "keine Hilfe", "Hilfe nur im Krankenhaus"], "Erste Hilfe", "Erste Hilfe leistet man sofort."]
    ],
    4: [
      ["Wie viele Bundesländer hat Deutschland?", "16", ["12", "14", "18"], "Deutschland", "Deutschland hat 16 Bundesländer."],
      ["Wie heißt die Hauptstadt von Deutschland?", "Berlin", ["München", "Hamburg", "Bonn"], "Deutschland", "Berlin ist die Hauptstadt von Deutschland."],
      ["Wie heißt die Hauptstadt von Bayern?", "München", ["Nürnberg", "Augsburg", "Berlin"], "Bayern", "München ist die Hauptstadt von Bayern."],
      ["Welches Bundesland ist das größte nach Fläche?", "Bayern", ["Berlin", "Hamburg", "Saarland"], "Deutschland", "Bayern ist das flächengrößte Bundesland."],
      ["Welche Stadt ist ein Stadtstaat?", "Hamburg", ["München", "Köln", "Stuttgart"], "Deutschland", "Berlin, Hamburg und Bremen sind Stadtstaaten."],
      ["Welche Farben hat die deutsche Flagge?", "Schwarz, Rot, Gold", ["Weiß und Blau", "Rot und Weiß", "Grün und Weiß"], "Deutschland", "Die deutsche Flagge ist schwarz-rot-gold."],
      ["Welche Farben hat die bayerische Flagge?", "Weiß und Blau", ["Schwarz, Rot, Gold", "Rot und Gelb", "Grün und Weiß"], "Bayern", "Die bayerische Flagge ist weiß-blau."],
      ["Welcher Fluss fließt durch München?", "Isar", ["Rhein", "Elbe", "Oder"], "Bayern", "Die Isar fließt durch München."],
      ["Welcher Fluss fließt durch Bayern und weiter nach Osten?", "Donau", ["Rhein", "Elbe", "Weser"], "Bayern", "Die Donau fließt durch Bayern."],
      ["Wie heißt das Gebirge im Süden Bayerns?", "Alpen", ["Harz", "Schwarzwald", "Erzgebirge"], "Bayern", "Die Alpen liegen im Süden Bayerns."],
      ["Wie heißt der höchste Berg Deutschlands?", "Zugspitze", ["Brocken", "Feldberg", "Watzmann"], "Bayern", "Die Zugspitze ist der höchste Berg Deutschlands."],
      ["Wie viele Regierungsbezirke hat Bayern?", "7", ["5", "6", "8"], "Bayern", "Bayern hat sieben Regierungsbezirke."],
      ["Welches Land grenzt im Süden an Bayern?", "Österreich", ["Dänemark", "Niederlande", "Polen"], "Bayern", "Österreich grenzt im Süden an Bayern."],
      ["Welches Land grenzt im Osten an Bayern?", "Tschechien", ["Frankreich", "Dänemark", "Niederlande"], "Bayern", "Tschechien grenzt im Osten an Bayern."],
      ["Welches Land grenzt im Norden an Deutschland?", "Dänemark", ["Österreich", "Schweiz", "Italien"], "Deutschland", "Dänemark grenzt im Norden an Deutschland."],
      ["Welches Land grenzt im Westen an Deutschland?", "Frankreich", ["Polen", "Tschechien", "Österreich"], "Deutschland", "Frankreich grenzt im Westen an Deutschland."],
      ["Welches Land grenzt im Osten an Deutschland?", "Polen", ["Frankreich", "Niederlande", "Belgien"], "Deutschland", "Polen grenzt im Osten an Deutschland."],
      ["Welches Land grenzt im Süden an Deutschland?", "Österreich", ["Dänemark", "Niederlande", "Polen"], "Deutschland", "Österreich und die Schweiz grenzen im Süden an Deutschland."],
      ["Wie viele Nachbarländer hat Deutschland?", "9", ["5", "7", "11"], "Deutschland", "Deutschland hat neun Nachbarländer."],
      ["Welches Meer liegt im Norden von Deutschland?", "Nordsee", ["Mittelmeer", "Schwarzes Meer", "Bodensee"], "Deutschland", "Die Nordsee liegt im Norden."],
      ["Welches Meer liegt im Nordosten von Deutschland?", "Ostsee", ["Nordsee", "Mittelmeer", "Schwarzes Meer"], "Deutschland", "Die Ostsee liegt im Nordosten."],
      ["Was ist ein Kontinent?", "ein großer Erdteil", ["ein Land", "eine Stadt", "ein Fluss"], "Europa", "Europa ist ein Kontinent."],
      ["Auf welchem Kontinent liegt Deutschland?", "Europa", ["Asien", "Afrika", "Amerika"], "Europa", "Deutschland liegt in Europa."],
      ["Was ist die Europäische Union?", "ein Zusammenschluss europäischer Staaten", ["ein einzelnes Land", "eine Stadt", "ein Verein"], "Europa", "Die EU ist ein Zusammenschluss von Staaten."],
      ["Welche Währung gilt in Deutschland?", "Euro", ["Dollar", "Pfund", "Franken"], "Europa", "In Deutschland gilt der Euro."],
      ["Was ist ein Maßstab?", "das Verhältnis zwischen Karte und Wirklichkeit", ["eine Farbe", "ein Zeichen", "eine Legende"], "Maßstab", "Der Maßstab sagt, wie stark eine Karte verkleinert ist."],
      ["Was bedeutet der Maßstab 1 : 25 000?", "1 cm auf der Karte entspricht 25 000 cm in Wirklichkeit", ["1 cm entspricht 25 cm", "1 cm entspricht 250 cm", "1 cm entspricht 2 500 cm"], "Maßstab", "1 : 25 000 heißt: 1 cm = 25 000 cm = 250 m."],
      ["Was ist eine Legende auf einer Karte?", "die Erklärung der Zeichen", ["ein Märchen", "eine Geschichte", "ein Lied"], "Maßstab", "Die Legende erklärt die Zeichen."],
      ["Was ist die Steinzeit?", "eine frühe Zeit, in der Menschen Werkzeuge aus Stein benutzten", ["das Mittelalter", "die Römerzeit", "die Neuzeit"], "Steinzeit", "In der Steinzeit nutzten Menschen Werkzeuge aus Stein."],
      ["Woraus machten Menschen in der Steinzeit viele Werkzeuge?", "aus Stein", ["aus Eisen", "aus Plastik", "aus Glas"], "Steinzeit", "Werkzeuge waren oft aus Stein."],
      ["Wie lebten die Menschen in der Altsteinzeit?", "als Jäger und Sammler", ["als Bauern in Städten", "als Ritter", "als Fabrikarbeiter"], "Steinzeit", "In der Altsteinzeit jagten und sammelten die Menschen."],
      ["Was änderte sich in der Jungsteinzeit?", "die Menschen wurden sesshaft und betrieben Ackerbau", ["die Menschen zogen nur umher", "die Menschen bauten Fabriken", "die Menschen flogen"], "Steinzeit", "In der Jungsteinzeit wurden Menschen sesshaft."],
      ["Was bedeutet sesshaft?", "an einem festen Ort leben", ["ständig umherziehen", "reisen", "wandern"], "Steinzeit", "Sesshaft heißt, an einem Ort zu bleiben."],
      ["Wo wohnten Menschen in der Steinzeit oft?", "in Höhlen oder einfachen Hütten", ["in Hochhäusern", "in Schlössern", "in Burgen"], "Steinzeit", "Frühe Menschen lebten in Höhlen oder Hütten."],
      ["Was ist eine Höhlenmalerei?", "ein Bild an einer Höhlenwand", ["ein Foto", "ein Buch", "eine Karte"], "Steinzeit", "Steinzeitmenschen malten in Höhlen."],
      ["Was ist ein Faustkeil?", "ein Werkzeug aus der Steinzeit", ["ein Werkzeug aus der Neuzeit", "ein Computer", "ein Auto"], "Steinzeit", "Der Faustkeil ist ein Steinwerkzeug."],
      ["Wie machten Steinzeitmenschen Feuer?", "durch Reiben oder Schlagen von Steinen", ["mit einem Feuerzeug", "mit Streichhölzern", "mit einem Schalter"], "Steinzeit", "Feuer wurde durch Reiben oder Schlagen erzeugt."],
      ["Was ist die Bronzezeit?", "eine Zeit nach der Steinzeit, in der Bronze genutzt wurde", ["die Steinzeit", "das Mittelalter", "die Neuzeit"], "Steinzeit", "In der Bronzezeit nutzte man Bronze."],
      ["Was ist Bronze?", "eine Mischung aus Kupfer und Zinn", ["reines Eisen", "Stein", "Holz"], "Steinzeit", "Bronze ist eine Legierung."],
      ["Was ist die Eisenzeit?", "eine Zeit, in der Eisen genutzt wurde", ["die Steinzeit", "die Bronzezeit", "das Mittelalter"], "Steinzeit", "In der Eisenzeit nutzte man Eisen."],
      ["Wer waren die Römer?", "ein Volk aus Italien, das ein großes Reich hatte", ["ein Volk aus Amerika", "ein Volk aus Australien", "ein Volk aus Afrika"], "Römer", "Die Römer kamen aus Italien."],
      ["Wie heißt die Hauptstadt des Römischen Reiches?", "Rom", ["Athen", "Berlin", "Paris"], "Römer", "Rom war die Hauptstadt."],
      ["Was bauten die Römer?", "Straßen, Städte und Kastelle", ["Wolkenkratzer", "Fabriken", "Eisenbahnen"], "Römer", "Die Römer bauten Straßen und Kastelle."],
      ["Was ist ein Kastell?", "ein römisches Lager oder eine Festung", ["ein Schloss aus dem Mittelalter", "eine Burg", "ein Kloster"], "Römer", "Kastelle waren römische Lager."],
      ["Was ist der Limes?", "die Grenze des Römischen Reiches", ["eine Straße", "ein Fluss", "eine Stadt"], "Römer", "Der Limes war die römische Grenze."],
      ["Welche Sprache sprachen die Römer?", "Latein", ["Deutsch", "Englisch", "Französisch"], "Römer", "Die Römer sprachen Latein."],
      ["Was ist ein Amphitheater?", "ein römisches Theater", ["ein modernes Kino", "eine Burg", "ein Kloster"], "Römer", "Amphitheater waren römische Theater."],
      ["Was ist eine Therme?", "ein römisches Bad", ["eine Burg", "ein Kloster", "ein Schloss"], "Römer", "Thermen waren römische Bäder."],
      ["Was ist ein Legionär?", "ein römischer Soldat", ["ein Ritter", "ein Bauer", "ein Mönch"], "Römer", "Legionäre waren römische Soldaten."],
      ["Welche Stadt in Bayern geht auf die römische Stadt Augusta Vindelicum zurück?", "Augsburg", ["München", "Nürnberg", "Würzburg"], "Römer", "Augsburg geht auf Augusta Vindelicum zurück."],
      ["Welche Stadt in Bayern hat römische Wurzeln und liegt an der Donau?", "Regensburg", ["München", "Nürnberg", "Würzburg"], "Römer", "Regensburg hat römische Wurzeln."],
      ["Was ist das Mittelalter?", "eine Zeit zwischen Altertum und Neuzeit", ["die Steinzeit", "die Römerzeit", "die Gegenwart"], "Mittelalter", "Das Mittelalter liegt zwischen Altertum und Neuzeit."],
      ["Wer lebte im Mittelalter auf Burgen?", "Ritter und Adlige", ["Steinzeitmenschen", "Römer", "Fabrikarbeiter"], "Mittelalter", "Ritter lebten auf Burgen."],
      ["Was ist eine Burg?", "eine befestigte Wohnanlage", ["ein modernes Haus", "ein Zelt", "eine Fabrik"], "Mittelalter", "Burgen waren befestigt."],
      ["Was ist ein Ritter?", "ein berittener Kämpfer im Mittelalter", ["ein Bauer", "ein Mönch", "ein Händler"], "Mittelalter", "Ritter kämpften zu Pferd."],
      ["Was ist eine Rüstung?", "ein Schutz aus Metall für den Kampf", ["eine Alltagskleidung", "ein Kleid", "ein Mantel"], "Mittelalter", "Ritter trugen Rüstungen."],
      ["Wer arbeitete im Mittelalter auf dem Feld?", "Bauern", ["Ritter", "Könige", "Mönche"], "Mittelalter", "Bauern arbeiteten auf dem Feld."],
      ["Was ist ein Kloster?", "ein Ort, an dem Mönche oder Nonnen leben", ["eine Burg", "ein Schloss", "ein Rathaus"], "Mittelalter", "In Klöstern leben Mönche oder Nonnen."],
      ["Wer erfand den Buchdruck mit beweglichen Lettern in Europa?", "Johannes Gutenberg", ["Martin Luther", "Karl der Große", "Christoph Kolumbus"], "Mittelalter", "Gutenberg erfand den Buchdruck mit beweglichen Lettern."],
      ["Was ist ein Ritterturnier?", "ein Wettkampf von Rittern", ["ein Fußballspiel", "ein Wettrennen", "ein Konzert"], "Mittelalter", "Bei Turnieren kämpften Ritter."],
      ["Was ist ein Burggraben?", "ein Graben um eine Burg", ["eine Mauer", "ein Turm", "eine Brücke"], "Mittelalter", "Der Burggraben schützte die Burg."],
      ["Was ist eine Zugbrücke?", "eine Brücke, die hochgezogen werden kann", ["eine feste Brücke", "eine Straße", "ein Tor"], "Mittelalter", "Zugbrücken konnten hochgezogen werden."],
      ["Was ist ein Bergfried?", "der Hauptturm einer Burg", ["der Burggraben", "die Zugbrücke", "die Mauer"], "Mittelalter", "Der Bergfried ist der Hauptturm."],
      ["Was ist ein Knappe?", "ein Junge, der zum Ritter ausgebildet wurde", ["ein Ritter", "ein Bauer", "ein Mönch"], "Mittelalter", "Knappen wurden zu Rittern ausgebildet."],
      ["Was ist eine Stadtmauer?", "eine Mauer um eine Stadt", ["eine Burg", "ein Graben", "ein Turm"], "Mittelalter", "Stadtmauern schützten Städte."],
      ["Was ist eine Zunft?", "ein Zusammenschluss von Handwerkern", ["ein Ritterorden", "ein Kloster", "eine Burg"], "Mittelalter", "Zünfte waren Zusammenschlüsse von Handwerkern."],
      ["Warum war der Buchdruck wichtig?", "weil Bücher schneller und in größerer Zahl hergestellt werden konnten", ["weil Bücher verschwanden", "weil niemand lesen konnte", "ohne Grund"], "Mittelalter", "Der Buchdruck verbreitete Wissen."],
      ["Was ist erneuerbare Energie?", "Energie aus Sonne, Wind, Wasser oder Biomasse", ["Energie aus Kohle", "Energie aus Erdöl", "Energie aus Erdgas"], "Energie", "Erneuerbare Energien gehen nicht zur Neige."],
      ["Was ist fossile Energie?", "Energie aus Kohle, Erdöl oder Erdgas", ["Energie aus Sonne", "Energie aus Wind", "Energie aus Wasser"], "Energie", "Fossile Energien sind begrenzt."],
      ["Welche Energie ist erneuerbar?", "Sonnenenergie", ["Kohle", "Erdöl", "Erdgas"], "Energie", "Sonnenenergie ist erneuerbar."],
      ["Welche Energie ist fossil?", "Kohle", ["Sonne", "Wind", "Wasser"], "Energie", "Kohle ist fossil."],
      ["Was ist eine Solaranlage?", "eine Anlage, die Sonnenenergie nutzt", ["ein Windrad", "ein Kohlekraftwerk", "eine Ölheizung"], "Energie", "Solaranlagen nutzen die Sonne."],
      ["Was ist ein Windrad?", "eine Anlage, die Wind in Strom umwandelt", ["eine Solaranlage", "ein Kohlekraftwerk", "eine Ölheizung"], "Energie", "Windräder nutzen Wind."],
      ["Was ist ein Wasserkraftwerk?", "eine Anlage, die Wasserkraft in Strom umwandelt", ["ein Windrad", "eine Solaranlage", "ein Kohlekraftwerk"], "Energie", "Wasserkraftwerke nutzen Wasser."],
      ["Was ist Biomasse?", "organisches Material, das als Energie genutzt wird", ["Kohle", "Erdöl", "Erdgas"], "Energie", "Biomasse stammt von Pflanzen oder Tieren."],
      ["Was ist Geothermie?", "Energie aus der Wärme der Erde", ["Energie aus Kohle", "Energie aus Öl", "Energie aus Gas"], "Energie", "Geothermie nutzt Erdwärme."],
      ["Warum sind erneuerbare Energien wichtig?", "weil sie die Umwelt weniger belasten und nicht zur Neige gehen", ["weil sie mehr Abgase erzeugen", "weil sie schädlicher sind", "ohne Grund"], "Energie", "Erneuerbare Energien sind umweltfreundlicher."],
      ["Was ist der Klimawandel?", "die langfristige Veränderung des Klimas", ["das Wetter von heute", "eine Jahreszeit", "ein Tag"], "Energie", "Der Klimawandel verändert das Klima langfristig."],
      ["Was verstärkt den Klimawandel?", "Treibhausgase wie Kohlendioxid", ["Sauerstoff", "Stickstoff", "Helium"], "Energie", "Treibhausgase verstärken den Klimawandel."],
      ["Was entsteht beim Verbrennen von Kohle?", "Kohlendioxid", ["nur Sauerstoff", "nur Wasser", "nichts"], "Energie", "Beim Verbrennen entsteht Kohlendioxid."],
      ["Was ist ein Treibhausgas?", "ein Gas, das zur Erwärmung der Erde beiträgt", ["Sauerstoff", "Stickstoff", "Helium"], "Energie", "Treibhausgase tragen zur Erwärmung bei."],
      ["Was kann jeder zum Klimaschutz beitragen?", "Energie sparen", ["Energie verschwenden", "Müll wegwerfen", "Wasser verschwenden"], "Energie", "Energiesparen hilft dem Klima."],
      ["Was ist Umweltschutz?", "der Schutz der Umwelt", ["die Verschmutzung", "das Wegwerfen", "die Zerstörung"], "Energie", "Umweltschutz schützt die Umwelt."],
      ["Was ist Recycling?", "die Wiederverwertung von Stoffen", ["das Wegwerfen", "das Verbrennen", "das Vergraben"], "Energie", "Recycling verwertet Stoffe wieder."],
      ["Was braucht Feuer?", "Brennstoff, Sauerstoff und Wärme", ["nur Wasser", "nur Sand", "nur Kälte"], "Feuer", "Feuer braucht Brennstoff, Sauerstoff und Wärme."],
      ["Was löscht Feuer oft?", "Wasser oder das Ersticken der Flammen", ["mehr Sauerstoff", "mehr Brennstoff", "Wind"], "Feuer", "Wasser kühlt und löscht."],
      ["Wer löscht Brände?", "die Feuerwehr", ["die Polizei", "der Rettungsdienst", "die Post"], "Feuer", "Die Feuerwehr löscht Brände."],
      ["Welche Nummer rufst du bei einem Brand?", "112", ["110", "115", "118"], "Feuer", "112 ist der Notruf für Feuerwehr und Rettungsdienst."],
      ["Was machst du, wenn es brennt?", "hinausgehen und den Notruf wählen lassen", ["dich verstecken", "das Feuer anfassen", "weiterspielen"], "Feuer", "Bei Feuer geht man hinaus und holt Hilfe."],
      ["Was ist ein Rauchmelder?", "ein Gerät, das bei Rauch Alarm gibt", ["eine Uhr", "ein Thermometer", "eine Lampe"], "Feuer", "Rauchmelder warnen bei Rauch."],
      ["Darfst du mit Streichhölzern spielen?", "Nein", ["Ja", "Nur allein", "Nur im Bett"], "Feuer", "Feuer ist gefährlich."],
      ["Was ist ein Feuerlöscher?", "ein Gerät zum Löschen von Feuer", ["ein Gerät zum Anzünden", "eine Lampe", "ein Ofen"], "Feuer", "Feuerlöscher löschen Feuer."],
      ["Was ist ein Fluchtweg?", "ein Weg, um ein Gebäude im Notfall zu verlassen", ["ein Weg zum Spielen", "ein Weg zum Einkaufen", "ein Weg zur Schule"], "Feuer", "Fluchtwege führen ins Freie."],
      ["Was ist ein Sammelplatz?", "ein Ort, an dem sich Menschen im Notfall treffen", ["ein Spielplatz", "ein Parkplatz", "ein Marktplatz"], "Feuer", "Am Sammelplatz trifft man sich im Notfall."],
      ["Was ist ein Brennstoff?", "ein Stoff, der brennen kann", ["Wasser", "Sand", "Stein"], "Feuer", "Brennstoffe können brennen."],
      ["Was ist die Pubertät?", "die Zeit, in der Kinder zu Jugendlichen werden und sich der Körper verändert", ["die Kindergartenzeit", "das Babyalter", "das Erwachsenenalter"], "Körper", "In der Pubertät verändert sich der Körper."],
      ["Was sind Körpergrenzen?", "Grenzen, die zeigen, was jemand möchte und was nicht", ["Landesgrenzen", "Grundstücksgrenzen", "Spielfeldgrenzen"], "Körper", "Jeder Mensch hat Körpergrenzen."],
      ["Darfst du Nein sagen, wenn dir eine Berührung unangenehm ist?", "Ja", ["Nein", "Nur manchmal", "Nur zu Hause"], "Körper", "Du darfst Nein sagen."],
      ["Was machst du, wenn jemand deine Grenzen nicht achtet?", "Nein sagen und einer Vertrauensperson erzählen", ["nichts sagen", "es geheim halten", "wegschauen"], "Körper", "Bei Grenzverletzungen holt man Hilfe."],
      ["Was ist eine Vertrauensperson?", "jemand, dem man sich anvertrauen kann", ["ein Fremder", "jemand, den man nicht kennt", "niemand"], "Körper", "Vertrauenspersonen können helfen."],
      ["Was ist die Fahrradprüfung?", "eine Prüfung, bei der Kinder sicheres Radfahren zeigen", ["eine Prüfung im Schwimmen", "eine Prüfung im Lesen", "eine Prüfung im Rechnen"], "Fahrradprüfung", "Bei der Fahrradprüfung zeigt man sicheres Radfahren."],
      ["Wo findet die praktische Fahrradprüfung oft statt?", "in der Jugendverkehrsschule oder im Verkehr", ["im Schwimmbad", "in der Turnhalle", "im Klassenzimmer"], "Fahrradprüfung", "Die praktische Prüfung findet oft in der Jugendverkehrsschule statt."],
      ["Was muss an einem verkehrssicheren Fahrrad funktionieren?", "Bremsen, Licht und Klingel", ["nur die Farbe", "nur der Sattel", "nur der Korb"], "Fahrradprüfung", "Bremsen, Licht und Klingel müssen funktionieren."],
      ["Was trägst du beim Radfahren zum Schutz?", "einen Helm", ["eine Mütze aus Papier", "nichts", "einen Schal"], "Fahrradprüfung", "Der Helm schützt den Kopf."],
      ["Was bedeutet ein Stoppschild?", "anhalten", ["weiterfahren", "schneller fahren", "abbiegen ohne zu schauen"], "Fahrradprüfung", "Am Stoppschild hält man an."],
      ["Was bedeutet „Vorfahrt gewähren“?", "anderen die Vorfahrt lassen", ["selbst zuerst fahren", "schneller fahren", "nicht schauen"], "Fahrradprüfung", "Man lässt anderen die Vorfahrt."],
      ["Wie zeigst du an, dass du abbiegen willst?", "mit dem Arm", ["mit der Klingel", "mit dem Licht", "mit der Bremse"], "Fahrradprüfung", "Man zeigt mit dem Arm die Richtung an."],
      ["Was ist eine Klingel am Fahrrad?", "ein Teil, mit dem man sich bemerkbar macht", ["eine Bremse", "ein Licht", "ein Rückstrahler"], "Fahrradprüfung", "Mit der Klingel macht man sich bemerkbar."],
      ["Was ist ein Rückstrahler?", "ein Teil, der Licht zurückwirft und sichtbar macht", ["eine Lampe", "eine Klingel", "eine Bremse"], "Fahrradprüfung", "Rückstrahler machen sichtbar."],
      ["Was ist ein Dynamo?", "ein Teil, das Strom für das Licht erzeugt", ["eine Bremse", "eine Klingel", "ein Rückstrahler"], "Fahrradprüfung", "Der Dynamo erzeugt Strom für das Licht."],
      ["Was ist ein Radweg?", "ein Weg für Fahrräder", ["ein Weg für Autos", "ein Gehweg", "eine Schiene"], "Fahrradprüfung", "Auf dem Radweg fahren Fahrräder."],
      ["Was bedeutet „rechts vor links“?", "wer von rechts kommt, hat Vorfahrt", ["wer von links kommt, hat Vorfahrt", "wer schneller ist, hat Vorfahrt", "wer größer ist, hat Vorfahrt"], "Fahrradprüfung", "Von rechts kommende haben Vorfahrt."],
      ["Welche Form hat ein Stoppschild?", "Achteck", ["Dreieck", "Kreis", "Quadrat"], "Fahrradprüfung", "Stoppschilder sind achteckig."],
      ["Welche Form hat das Schild „Vorfahrt gewähren“?", "Dreieck mit der Spitze nach unten", ["Kreis", "Quadrat", "Achteck"], "Fahrradprüfung", "Vorfahrt gewähren ist ein Dreieck mit der Spitze nach unten."],
      ["Welche Form haben Warnschilder oft?", "Dreieck mit der Spitze nach oben", ["Kreis", "Achteck", "Quadrat"], "Fahrradprüfung", "Warnschilder sind oft dreieckig."],
      ["Was ist ein Gebotsschild?", "ein Schild, das etwas vorschreibt", ["ein Schild, das etwas verbietet", "ein Schild, das hinweist", "ein Schild, das warnt"], "Fahrradprüfung", "Gebotsschilder schreiben etwas vor."],
      ["Was ist Medienbildung?", "lernen, Medien sinnvoll und sicher zu nutzen", ["nur fernsehen", "nur spielen", "Medien verbieten"], "Medien", "Medienbildung hilft, Medien sicher zu nutzen."],
      ["Was ist ein Medium?", "ein Mittel zur Information oder Unterhaltung, zum Beispiel Zeitung, Radio oder Internet", ["ein Spielzeug", "ein Möbelstück", "ein Lebensmittel"], "Medien", "Medien vermitteln Informationen."],
      ["Darfst du im Internet Fremden deine Adresse geben?", "Nein", ["Ja", "Ja, wenn sie nett sind", "Ja, wenn sie fragen"], "Medien", "Persönliche Daten gibt man nicht an Fremde."],
      ["Was ist ein Passwort?", "ein geheimes Wort zum Schutz eines Zugangs", ["ein öffentliches Wort", "ein Name", "eine Adresse"], "Medien", "Passwörter bleiben geheim."],
      ["Was ist Werbung?", "etwas, das zum Kaufen anregen soll", ["eine Nachricht", "eine Geschichte", "ein Lied"], "Medien", "Werbung will etwas verkaufen."],
      ["Was ist das Internet?", "ein weltweites Netz von Computern", ["ein Fernseher", "ein Radio", "ein Telefon"], "Medien", "Das Internet verbindet Computer."],
      ["Was ist eine Suchmaschine?", "ein Dienst, mit dem man im Internet sucht", ["ein Spiel", "ein Film", "ein Lied"], "Medien", "Suchmaschinen helfen beim Suchen."],
      ["Warum sollte man Quellen im Internet prüfen?", "weil nicht alles im Internet wahr ist", ["weil alles wahr ist", "weil Quellen unwichtig sind", "ohne Grund"], "Medien", "Nicht alles im Internet ist wahr."],
      ["Was ist eine Falschmeldung?", "eine Information, die nicht stimmt", ["eine wahre Nachricht", "eine Quelle", "ein Bericht"], "Medien", "Falschmeldungen stimmen nicht."],
      ["Was ist Datenschutz?", "der Schutz persönlicher Daten", ["das Veröffentlichen von Daten", "das Weitergeben von Daten", "das Sammeln von Daten"], "Medien", "Datenschutz schützt persönliche Daten."],
      ["Was sind persönliche Daten?", "zum Beispiel Name, Adresse und Telefonnummer", ["das Wetter", "eine Nachricht", "ein Film"], "Medien", "Persönliche Daten gehören einer Person."],
      ["Was ist Cybermobbing?", "Beleidigen oder Ausgrenzen über digitale Medien", ["freundliches Schreiben", "gemeinsames Spielen", "helfen"], "Medien", "Cybermobbing ist Mobbing über digitale Medien."],
      ["Was machst du bei Cybermobbing?", "einer Vertrauensperson erzählen", ["mitmachen", "nichts sagen", "weitermachen"], "Medien", "Bei Cybermobbing holt man Hilfe."],
      ["Was ist besser als zu viel Bildschirmzeit?", "Bewegung, Lesen und Zeit mit anderen", ["noch mehr Bildschirm", "die ganze Nacht spielen", "nichts"], "Medien", "Bewegung und gemeinsame Zeit sind wichtig."],
      ["Was ist Demokratie?", "eine Staatsform, in der das Volk mitbestimmt", ["eine Staatsform, in der einer allein bestimmt", "eine Staatsform ohne Wahlen", "eine Staatsform ohne Regeln"], "Demokratie", "In der Demokratie bestimmt das Volk mit."],
      ["Was ist eine Wahl?", "wenn Menschen abstimmen, wer sie vertreten soll", ["ein Spiel", "eine Prüfung", "ein Fest"], "Demokratie", "Bei Wahlen stimmt man ab."],
      ["Was ist ein Parlament?", "eine gewählte Versammlung, die Gesetze beschließt", ["ein Gericht", "eine Schule", "ein Museum"], "Demokratie", "Im Parlament werden Gesetze beschlossen."],
      ["Wie heißt das Parlament von Deutschland?", "Bundestag", ["Landtag", "Gemeinderat", "Bundesrat"], "Demokratie", "Der Bundestag ist das Parlament Deutschlands."],
      ["Wie heißt das Parlament von Bayern?", "Landtag", ["Bundestag", "Gemeinderat", "Bundesrat"], "Demokratie", "Der Bayerische Landtag ist das Parlament von Bayern."],
      ["Was ist das Grundgesetz?", "die Verfassung Deutschlands", ["ein Schulbuch", "ein Gesetzbuch für den Sport", "ein Märchenbuch"], "Demokratie", "Das Grundgesetz ist die Verfassung."],
      ["Wann trat das Grundgesetz in Kraft?", "1949", ["1918", "1933", "1990"], "Demokratie", "Das Grundgesetz trat 1949 in Kraft."],
      ["Was ist ein Grundrecht?", "ein wichtiges Recht, das im Grundgesetz steht", ["eine Pflicht", "eine Regel im Spiel", "eine Hausaufgabe"], "Demokratie", "Grundrechte schützen Menschen."],
      ["Was ist Meinungsfreiheit?", "das Recht, seine Meinung zu sagen", ["das Recht, andere zu beleidigen", "die Pflicht zu schweigen", "ein Verbot"], "Demokratie", "Meinungsfreiheit ist ein Grundrecht."],
      ["Was ist Pressefreiheit?", "das Recht, frei zu berichten", ["das Verbot zu berichten", "die Zensur", "eine Pflicht"], "Demokratie", "Pressefreiheit ist ein Grundrecht."],
      ["Was ist Religionsfreiheit?", "das Recht, seine Religion frei auszuüben", ["ein Verbot", "eine Pflicht", "eine Strafe"], "Demokratie", "Religionsfreiheit ist ein Grundrecht."],
      ["Was ist ein Gemeinderat?", "die gewählte Vertretung einer Gemeinde", ["der Bundestag", "der Landtag", "die Schule"], "Demokratie", "Der Gemeinderat vertritt die Gemeinde."],
      ["Wer leitet eine Gemeinde?", "die Bürgermeisterin oder der Bürgermeister", ["der Bundeskanzler", "der Ministerpräsident", "der Bundespräsident"], "Demokratie", "Der Bürgermeister leitet die Gemeinde."],
      ["Wer steht an der Spitze der Bundesregierung?", "die Bundeskanzlerin oder der Bundeskanzler", ["der Bundespräsident", "der Ministerpräsident", "der Bürgermeister"], "Demokratie", "Der Bundeskanzler oder die Bundeskanzlerin führt die Bundesregierung."],
      ["Wer ist das Staatsoberhaupt Deutschlands?", "die Bundespräsidentin oder der Bundespräsident", ["der Bundeskanzler", "der Ministerpräsident", "der Bürgermeister"], "Demokratie", "Der Bundespräsident ist das Staatsoberhaupt."],
      ["Wer leitet die bayerische Staatsregierung?", "die Ministerpräsidentin oder der Ministerpräsident", ["der Bundeskanzler", "der Bundespräsident", "der Bürgermeister"], "Demokratie", "Der Ministerpräsident leitet die Staatsregierung."],
      ["Ab welchem Alter darf man in Deutschland den Bundestag wählen?", "18", ["16", "14", "21"], "Demokratie", "Für die Bundestagswahl muss man 18 sein."],
      ["Was ist eine geheime Wahl?", "eine Wahl, bei der niemand sieht, wen man wählt", ["eine Wahl, bei der alle zuschauen", "eine Wahl ohne Kabine", "eine Wahl mit offenem Zettel"], "Demokratie", "Geheime Wahlen schützen die Entscheidung."],
      ["Was ist Gewaltenteilung?", "die Aufteilung der Staatsgewalt", ["die Konzentration der Macht", "keine Regeln", "eine Wahl"], "Demokratie", "Gewaltenteilung teilt die Macht."],
      ["Welche drei Gewalten gibt es?", "Gesetzgebung, vollziehende Gewalt und Rechtsprechung", ["nur Regierung", "nur Polizei", "nur Schule"], "Demokratie", "Die drei Gewalten sind Gesetzgebung, vollziehende Gewalt und Rechtsprechung."],
      ["Was ist ein Gericht?", "ein Ort, an dem Recht gesprochen wird", ["ein Parlament", "eine Schule", "ein Museum"], "Demokratie", "Gerichte sprechen Recht."],
      ["Was ist ein Gesetz?", "eine verbindliche Regel des Staates", ["eine Spielregel", "ein Vorschlag", "ein Wunsch"], "Demokratie", "Gesetze sind verbindlich."],
      ["Welches Recht haben Kinder?", "das Recht auf Bildung", ["das Recht, andere zu verletzen", "das Recht, Regeln zu brechen", "kein Recht"], "Demokratie", "Kinder haben das Recht auf Bildung."],
      ["Was ist die UN-Kinderrechtskonvention?", "ein internationales Abkommen über Kinderrechte", ["ein Gesetz nur für Erwachsene", "ein Spiel", "ein Fest"], "Demokratie", "Die Kinderrechtskonvention schützt Kinder."],
      ["Wie heißt die Hauptstadt von Frankreich?", "Paris", ["London", "Rom", "Madrid"], "Europa", "Paris ist die Hauptstadt von Frankreich."],
      ["Wie heißt die Hauptstadt von Italien?", "Rom", ["Paris", "Madrid", "Wien"], "Europa", "Rom ist die Hauptstadt von Italien."],
      ["Wie heißt die Hauptstadt von Österreich?", "Wien", ["Salzburg", "Graz", "Innsbruck"], "Europa", "Wien ist die Hauptstadt von Österreich."],
      ["Wie heißt die Hauptstadt der Schweiz?", "Bern", ["Zürich", "Genf", "Basel"], "Europa", "Bern ist die Hauptstadt der Schweiz."],
      ["Wie heißt die Hauptstadt von Polen?", "Warschau", ["Krakau", "Danzig", "Posen"], "Europa", "Warschau ist die Hauptstadt von Polen."],
      ["Wie heißt die Hauptstadt von Tschechien?", "Prag", ["Brünn", "Ostrau", "Pilsen"], "Europa", "Prag ist die Hauptstadt von Tschechien."],
      ["Wie heißt die Hauptstadt von Spanien?", "Madrid", ["Barcelona", "Valencia", "Sevilla"], "Europa", "Madrid ist die Hauptstadt von Spanien."],
      ["Wie heißt die Hauptstadt des Vereinigten Königreichs?", "London", ["Paris", "Dublin", "Edinburgh"], "Europa", "London ist die Hauptstadt des Vereinigten Königreichs."],
      ["Wie heißt die Hauptstadt der Niederlande?", "Amsterdam", ["Rotterdam", "Den Haag", "Utrecht"], "Europa", "Amsterdam ist die Hauptstadt der Niederlande."],
      ["Wie heißt die Hauptstadt von Belgien?", "Brüssel", ["Antwerpen", "Gent", "Brügge"], "Europa", "Brüssel ist die Hauptstadt von Belgien."],
      ["Wie heißt die Hauptstadt von Dänemark?", "Kopenhagen", ["Aarhus", "Odense", "Aalborg"], "Europa", "Kopenhagen ist die Hauptstadt von Dänemark."],
      ["Wie heißt die Hauptstadt von Luxemburg?", "Luxemburg", ["Brüssel", "Amsterdam", "Paris"], "Europa", "Die Hauptstadt von Luxemburg heißt Luxemburg."],
      ["Welches Land ist kein Nachbarland von Deutschland?", "Italien", ["Frankreich", "Polen", "Österreich"], "Deutschland", "Italien grenzt nicht an Deutschland."],
      ["Was ist der Rhein?", "ein großer Fluss", ["ein See", "ein Berg", "eine Stadt"], "Deutschland", "Der Rhein ist ein großer Fluss."],
      ["Was ist die Elbe?", "ein großer Fluss", ["ein See", "ein Berg", "eine Stadt"], "Deutschland", "Die Elbe ist ein großer Fluss."],
      ["Was ist die Weser?", "ein Fluss", ["ein See", "ein Berg", "eine Stadt"], "Deutschland", "Die Weser ist ein Fluss."],
      ["Was ist die Oder?", "ein Fluss", ["ein See", "ein Berg", "eine Stadt"], "Deutschland", "Die Oder ist ein Fluss."],
      ["In welchen Fluss mündet der Main?", "Rhein", ["Donau", "Elbe", "Weser"], "Deutschland", "Der Main mündet in den Rhein."],
      ["In welchen Fluss mündet die Isar?", "Donau", ["Rhein", "Elbe", "Main"], "Bayern", "Die Isar mündet in die Donau."],
      ["Was ist der Bodensee?", "ein großer See", ["ein Fluss", "ein Berg", "eine Stadt"], "Deutschland", "Der Bodensee ist ein großer See."],
      ["Welches Bundesland hat die Hauptstadt Stuttgart?", "Baden-Württemberg", ["Bayern", "Hessen", "Rheinland-Pfalz"], "Deutschland", "Stuttgart ist die Hauptstadt von Baden-Württemberg."],
      ["Welches Bundesland hat die Hauptstadt Dresden?", "Sachsen", ["Bayern", "Thüringen", "Brandenburg"], "Deutschland", "Dresden ist die Hauptstadt von Sachsen."],
      ["Welches Bundesland hat die Hauptstadt Düsseldorf?", "Nordrhein-Westfalen", ["Hessen", "Niedersachsen", "Rheinland-Pfalz"], "Deutschland", "Düsseldorf ist die Hauptstadt von Nordrhein-Westfalen."],
      ["Welches Bundesland hat die Hauptstadt Hannover?", "Niedersachsen", ["Hessen", "Bremen", "Hamburg"], "Deutschland", "Hannover ist die Hauptstadt von Niedersachsen."],
      ["Welches Bundesland hat die Hauptstadt Wiesbaden?", "Hessen", ["Rheinland-Pfalz", "Saarland", "Bayern"], "Deutschland", "Wiesbaden ist die Hauptstadt von Hessen."],
      ["Welches Bundesland hat die Hauptstadt Mainz?", "Rheinland-Pfalz", ["Hessen", "Saarland", "Bayern"], "Deutschland", "Mainz ist die Hauptstadt von Rheinland-Pfalz."],
      ["Welches Bundesland hat die Hauptstadt Saarbrücken?", "Saarland", ["Rheinland-Pfalz", "Hessen", "Bayern"], "Deutschland", "Saarbrücken ist die Hauptstadt des Saarlandes."],
      ["Welches Bundesland hat die Hauptstadt Erfurt?", "Thüringen", ["Sachsen", "Sachsen-Anhalt", "Brandenburg"], "Deutschland", "Erfurt ist die Hauptstadt von Thüringen."],
      ["Welches Bundesland hat die Hauptstadt Magdeburg?", "Sachsen-Anhalt", ["Sachsen", "Thüringen", "Brandenburg"], "Deutschland", "Magdeburg ist die Hauptstadt von Sachsen-Anhalt."],
      ["Welches Bundesland hat die Hauptstadt Potsdam?", "Brandenburg", ["Berlin", "Sachsen", "Mecklenburg-Vorpommern"], "Deutschland", "Potsdam ist die Hauptstadt von Brandenburg."],
      ["Welches Bundesland hat die Hauptstadt Schwerin?", "Mecklenburg-Vorpommern", ["Brandenburg", "Schleswig-Holstein", "Hamburg"], "Deutschland", "Schwerin ist die Hauptstadt von Mecklenburg-Vorpommern."],
      ["Welches Bundesland hat die Hauptstadt Kiel?", "Schleswig-Holstein", ["Hamburg", "Bremen", "Niedersachsen"], "Deutschland", "Kiel ist die Hauptstadt von Schleswig-Holstein."],
      ["Welches Bundesland ist ein Stadtstaat?", "Berlin", ["Bayern", "Hessen", "Sachsen"], "Deutschland", "Berlin ist ein Stadtstaat."],
      ["Welches Bundesland ist ebenfalls ein Stadtstaat?", "Bremen", ["Bayern", "Hessen", "Sachsen"], "Deutschland", "Bremen ist ein Stadtstaat."],
      ["Was ist ein Stadtstaat?", "ein Bundesland, das aus einer Stadt besteht", ["ein Flächenland", "ein Dorf", "ein Landkreis"], "Deutschland", "Stadtstaaten bestehen aus einer Stadt."],
      ["Was ist der Chiemsee?", "ein See in Bayern", ["ein Fluss", "ein Berg", "eine Stadt"], "Bayern", "Der Chiemsee liegt in Bayern."],
      ["Was ist der Starnberger See?", "ein See in Bayern", ["ein Fluss", "ein Berg", "eine Stadt"], "Bayern", "Der Starnberger See liegt in Bayern."],
      ["Was ist der Königssee?", "ein See in Bayern", ["ein Fluss", "ein Berg", "eine Stadt"], "Bayern", "Der Königssee liegt in Bayern."],
      ["Was ist der Bayerische Wald?", "ein Mittelgebirge in Bayern", ["ein See", "ein Fluss", "eine Stadt"], "Bayern", "Der Bayerische Wald ist ein Mittelgebirge."],
      ["Was sind die Alpen?", "ein Hochgebirge", ["ein Mittelgebirge", "ein See", "ein Fluss"], "Bayern", "Die Alpen sind ein Hochgebirge."],
      ["Was ist ein Hochgebirge?", "ein Gebirge mit sehr hohen Bergen", ["ein Mittelgebirge", "ein Hügel", "ein Tal"], "Bayern", "Hochgebirge haben sehr hohe Berge."],
      ["Was ist ein Mittelgebirge?", "ein Gebirge mit niedrigeren Bergen als ein Hochgebirge", ["ein Hochgebirge", "ein Tal", "ein See"], "Bayern", "Mittelgebirge sind niedriger als Hochgebirge."],
      ["Was ist ein Gletscher?", "eine große Eismasse", ["ein See", "ein Fluss", "ein Berg ohne Eis"], "Bayern", "Gletscher sind Eismassen."],
      ["Was ist eine Alm?", "eine Bergweide", ["ein Tal", "ein See", "ein Wald"], "Bayern", "Almen sind Bergweiden."],
      ["Wie viele Meter sind 25 000 cm?", "250 m", ["25 m", "2 500 m", "25 000 m"], "Maßstab", "100 cm = 1 m, also 25 000 cm = 250 m."],
      ["Wie viele Meter sind 100 000 cm?", "1 000 m", ["100 m", "10 000 m", "10 m"], "Maßstab", "100 000 cm = 1 000 m = 1 km."],
      ["Wie viele Kilometer sind 1 000 m?", "1 km", ["10 km", "100 km", "0,1 km"], "Maßstab", "1 000 m = 1 km."],
      ["Was sind Höhenlinien?", "Linien, die Punkte gleicher Höhe verbinden", ["Straßen", "Flüsse", "Grenzen"], "Maßstab", "Höhenlinien zeigen Höhen."],
      ["Was ist eine Kompassrose?", "ein Zeichen, das die Himmelsrichtungen zeigt", ["eine Blume", "ein Stern", "ein Kreis ohne Bedeutung"], "Maßstab", "Die Kompassrose zeigt Himmelsrichtungen."],
      ["Was bedeutet der Maßstab 1 : 100?", "1 cm auf der Karte entspricht 100 cm in Wirklichkeit", ["1 cm entspricht 10 cm", "1 cm entspricht 1 cm", "1 cm entspricht 1 000 cm"], "Maßstab", "1 : 100 heißt 1 cm = 100 cm."],
      ["Was bedeutet der Maßstab 1 : 1 000?", "1 cm auf der Karte entspricht 1 000 cm in Wirklichkeit", ["1 cm entspricht 100 cm", "1 cm entspricht 10 cm", "1 cm entspricht 10 000 cm"], "Maßstab", "1 : 1 000 heißt 1 cm = 1 000 cm."],
      ["Wo ist Norden auf einer Karte meist?", "oben", ["unten", "links", "rechts"], "Maßstab", "Norden ist meist oben."],
      ["Was ist eine topografische Karte?", "eine Karte, die Geländeformen zeigt", ["ein Stadtplan", "eine Weltkarte", "ein Globus"], "Maßstab", "Topografische Karten zeigen das Gelände."],
      ["Was ist ein Globus?", "eine kugelförmige Darstellung der Erde", ["eine flache Karte", "ein Ball", "ein Planet"], "Europa", "Ein Globus zeigt die Erde als Kugel."],
      ["Was ist der Äquator?", "die gedachte Linie um die Mitte der Erde", ["ein Längengrad", "ein Pol", "ein Kontinent"], "Europa", "Der Äquator teilt die Erde in Nord- und Südhalbkugel."],
      ["Was ist der Nordpol?", "der nördlichste Punkt der Erde", ["der Südpol", "der Äquator", "ein Kontinent"], "Europa", "Der Nordpol liegt im Norden."],
      ["Was ist der Südpol?", "der südlichste Punkt der Erde", ["der Nordpol", "der Äquator", "ein Kontinent"], "Europa", "Der Südpol liegt im Süden."]
    ]

  };

  function hsuGrade(g) {
    (HSU[g] || []).forEach(function (f) {
      add("hsu", g, f[3], f[0], f[1], f[2], f[4]);
    });
  }

  function build() {
    mathe1(); mathe2(); mathe3(); mathe4();
    deutsch1(); deutsch2(); deutsch3(); deutsch4();
    englisch1(); englisch2(); englisch3(); englisch4();
    [1, 2, 3, 4].forEach(hsuGrade);
  }
  build();

  function normSubject(s) {
    var k = String(s || "").toLowerCase().trim();
    if (k === "math" || k === "mathematik" || k === "matematica" || k === "matematică") return "mathe";
    if (k === "german" || k === "deutsch" || k === "germana" || k === "germană") return "deutsch";
    if (k === "english" || k === "englisch" || k === "engleza" || k === "engleză") return "englisch";
    if (k.indexOf("hsu") === 0 || k.indexOf("sach") >= 0) return "hsu";
    return k;
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function getPool(subject, grade) {
    var s = normSubject(subject), g = Number(grade);
    if (!BANK[s] || !BANK[s][g]) return [];
    return clone(BANK[s][g]);
  }
  function getCounts() {
    var out = { mathe: 0, deutsch: 0, englisch: 0, hsu: 0, total: 0, byGrade: {} };
    [1, 2, 3, 4].forEach(function (g) {
      out.byGrade[g] = {};
      SUBS.forEach(function (s) {
        var n = BANK[s][g].length;
        out.byGrade[g][s] = n;
        out[s] += n;
        out.total += n;
      });
    });
    return out;
  }
  function getRandomSet(subject, grade, count, topic) {
    var pool = getPool(subject, grade);
    if (topic) pool = pool.filter(function (x) { return x.topic === topic; });
    count = count == null ? 10 : Number(count);
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    return pool.slice(0, Math.max(0, count));
  }
  function getTopics(subject, grade) {
    var seen = [], out = [];
    getPool(subject, grade).forEach(function (x) { if (seen.indexOf(x.topic) < 0) { seen.push(x.topic); out.push(x.topic); } });
    return out;
  }

  var api = { getPool: getPool, getCounts: getCounts, getRandomSet: getRandomSet, getTopics: getTopics, subjects: SUBS.slice(), grades: [1, 2, 3, 4] };
  SUBS.forEach(function (s) { api[s] = BANK[s]; });
  root.LS_EXERCISE_BANK = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
