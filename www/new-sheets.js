/* LernSchatz - new worksheets (APK-39): 80 new sheets, 5 per subject per grade.
   Appends them AFTER the existing sheets of the same subject and grade.
   Existing ids (ws-1..ws-80), saved answers (ls_solve_v7_<id>) and the free first sheet stay unchanged.
   Include with <script src="new-sheets.js"><\/script> AFTER the inline script that sets window.LS_SHEETS.
   See INTEGRATION.md (HSU needs one line changed in solveSheet so its answer keys are used). */
(function () {
  "use strict";
  var NEW_SHEETS = [
 {
  "s": "Mathe",
  "g": 1,
  "topic": "Gerade und ungerade Zahlen",
  "tasks": [
   "Ist die Zahl gerade oder ungerade? Schreibe gerade oder ungerade:\na) 3 → ___\nb) 8 → ___\nc) 11 → ___\nd) 14 → ___\ne) 6 → ___\nf) 17 → ___\ng) 20 → ___\nh) 9 → ___",
   "Welche Zahl ist die gerade Zahl? Schreibe sie auf:\na) 3 oder 6 → ___\nb) 9 oder 12 → ___\nc) 14 oder 5 → ___\nd) 7 oder 10 → ___\ne) 16 oder 11 → ___\nf) 1 oder 4 → ___\ng) 8 oder 13 → ___\nh) 15 oder 18 → ___",
   "Zähle in Zweierschritten weiter:\na) 2, 4, 6, ___, ___\nb) 1, 3, 5, ___, ___\nc) 10, 12, 14, ___, ___\nd) 7, 9, 11, ___, ___\ne) 4, 6, 8, ___, ___\nf) 11, 13, 15, ___, ___",
   "Paare bilden: Wie viele Kinder bleiben übrig, wenn sich immer 2 Kinder an die Hand nehmen?\na) 5 Kinder → ___ Kind bleibt übrig\nb) 8 Kinder → ___ Kinder bleiben übrig\nc) 9 Kinder → ___ Kind bleibt übrig\nd) 12 Kinder → ___ Kinder bleiben übrig\ne) 7 Kinder → ___ Kind bleibt übrig\nf) 15 Kinder → ___ Kind bleibt übrig",
   "Welche gerade Zahl fehlt?\na) 2, 4, ___, 8, 10\nb) 6, 8, ___, 12, 14\nc) 10, 12, ___, 16, 18\nd) 12, ___, 16, 18, 20\ne) ___, 4, 6, 8\nf) 14, 16, ___, 20",
   "Sachaufgaben:\na) Mia hat 7 Bonbons. Kann sie die Bonbons gerecht an 2 Kinder verteilen, ohne eines zu teilen? (ja/nein) → ___\nb) Ben hat 10 Murmeln. Kann er sie gerecht an 2 Kinder verteilen? (ja/nein) → ___\nc) In einer Reihe stehen 9 Stühle. Wie viele Stühle bleiben übrig, wenn man sie in Paaren zusammenstellt? → ___\nd) Lena legt 6 Socken zu Paaren. Wie viele Paare sind das? → ___\ne) Paul legt 12 Schuhe zu Paaren. Wie viele Paare sind das? → ___\nf) Emma hat 13 Sticker. Sie klebt immer 2 Sticker nebeneinander. Wie viele Sticker bleiben einzeln übrig? → ___"
  ],
  "structured": [
   {
    "title": "Ist die Zahl gerade oder ungerade? Schreibe gerade oder ungerade:",
    "items": [
     {
      "parts": [
       "3 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ungerade"
       }
      ]
     },
     {
      "parts": [
       "8 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gerade"
       }
      ]
     },
     {
      "parts": [
       "11 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ungerade"
       }
      ]
     },
     {
      "parts": [
       "14 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gerade"
       }
      ]
     },
     {
      "parts": [
       "6 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gerade"
       }
      ]
     },
     {
      "parts": [
       "17 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ungerade"
       }
      ]
     },
     {
      "parts": [
       "20 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gerade"
       }
      ]
     },
     {
      "parts": [
       "9 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ungerade"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Zahl ist die gerade Zahl? Schreibe sie auf:",
    "items": [
     {
      "parts": [
       "3 oder 6 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "9 oder 12 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "14 oder 5 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "7 oder 10 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "16 oder 11 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "16"
       }
      ]
     },
     {
      "parts": [
       "1 oder 4 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "8 oder 13 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "15 oder 18 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     }
    ]
   },
   {
    "title": "Zähle in Zweierschritten weiter:",
    "items": [
     {
      "parts": [
       "2, 4, 6, ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       },
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "1, 3, 5, ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "7"
       },
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "10, 12, 14, ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "16"
       },
       {
        "answer": "18"
       }
      ]
     },
     {
      "parts": [
       "7, 9, 11, ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "13"
       },
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "4, 6, 8, ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       },
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "11, 13, 15, ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "17"
       },
       {
        "answer": "19"
       }
      ]
     }
    ]
   },
   {
    "title": "Paare bilden: Wie viele Kinder bleiben übrig, wenn sich immer 2 Kinder an die Hand nehmen?",
    "items": [
     {
      "parts": [
       "5 Kinder → ",
       " Kind bleibt übrig"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "8 Kinder → ",
       " Kinder bleiben übrig"
      ],
      "blanks": [
       {
        "answer": "0"
       }
      ]
     },
     {
      "parts": [
       "9 Kinder → ",
       " Kind bleibt übrig"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "12 Kinder → ",
       " Kinder bleiben übrig"
      ],
      "blanks": [
       {
        "answer": "0"
       }
      ]
     },
     {
      "parts": [
       "7 Kinder → ",
       " Kind bleibt übrig"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "15 Kinder → ",
       " Kind bleibt übrig"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche gerade Zahl fehlt?",
    "items": [
     {
      "parts": [
       "2, 4, ",
       ", 8, 10"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "6, 8, ",
       ", 12, 14"
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "10, 12, ",
       ", 16, 18"
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "12, ",
       ", 16, 18, 20"
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "",
       ", 4, 6, 8"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "14, 16, ",
       ", 20"
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben:",
    "items": [
     {
      "parts": [
       "Mia hat 7 Bonbons. Kann sie die Bonbons gerecht an 2 Kinder verteilen, ohne eines zu teilen? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ben hat 10 Murmeln. Kann er sie gerecht an 2 Kinder verteilen? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "In einer Reihe stehen 9 Stühle. Wie viele Stühle bleiben übrig, wenn man sie in Paaren zusammenstellt? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "Lena legt 6 Socken zu Paaren. Wie viele Paare sind das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Paul legt 12 Schuhe zu Paaren. Wie viele Paare sind das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Emma hat 13 Sticker. Sie klebt immer 2 Sticker nebeneinander. Wie viele Sticker bleiben einzeln übrig? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-81"
 },
 {
  "s": "Mathe",
  "g": 1,
  "topic": "Zahlen ordnen: Vorgänger, Nachfolger und Zahlenstrahl",
  "tasks": [
   "Schreibe die Zahlen der Größe nach, beginne mit der kleinsten:\na) 7, 3, 5 → ___, ___, ___\nb) 12, 9, 15 → ___, ___, ___\nc) 18, 2, 11 → ___, ___, ___\nd) 6, 20, 13 → ___, ___, ___\ne) 16, 4, 10 → ___, ___, ___\nf) 19, 8, 14 → ___, ___, ___",
   "Schreibe die Zahlen der Größe nach, beginne mit der größten:\na) 4, 9, 6 → ___, ___, ___\nb) 13, 17, 11 → ___, ___, ___\nc) 5, 1, 8 → ___, ___, ___\nd) 20, 12, 16 → ___, ___, ___\ne) 7, 19, 10 → ___, ___, ___\nf) 15, 3, 18 → ___, ___, ___",
   "Welche Zahl ist die kleinste? Welche ist die größte?\na) 3, 8, 5: kleinste ___ , größte ___\nb) 14, 9, 17: kleinste ___ , größte ___\nc) 20, 6, 12: kleinste ___ , größte ___\nd) 11, 2, 7: kleinste ___ , größte ___\ne) 16, 19, 13: kleinste ___ , größte ___\nf) 4, 10, 1: kleinste ___ , größte ___",
   "Welche Zahl kommt direkt vor und direkt nach der Zahl?\na) ___ , 6 , ___\nb) ___ , 10 , ___\nc) ___ , 14 , ___\nd) ___ , 2 , ___\ne) ___ , 18 , ___\nf) ___ , 20 , ___",
   "Zahlenstrahl: Welche Zahl fehlt?\na) 5, 6, ___, 8, 9\nb) 11, 12, 13, ___, 15\nc) ___, 3, 4, 5\nd) 16, ___, 18, 19\ne) 8, 9, 10, 11, ___\nf) ___, 19, 20",
   "Ordne ein: Welche Zahl liegt zwischen den beiden Zahlen?\na) 4 und 6 → ___\nb) 9 und 11 → ___\nc) 13 und 15 → ___\nd) 1 und 3 → ___\ne) 16 und 18 → ___\nf) 18 und 20 → ___"
  ],
  "structured": [
   {
    "title": "Schreibe die Zahlen der Größe nach, beginne mit der kleinsten:",
    "items": [
     {
      "parts": [
       "7, 3, 5 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "5"
       },
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "12, 9, 15 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       },
       {
        "answer": "12"
       },
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "18, 2, 11 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       },
       {
        "answer": "11"
       },
       {
        "answer": "18"
       }
      ]
     },
     {
      "parts": [
       "6, 20, 13 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       },
       {
        "answer": "13"
       },
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "16, 4, 10 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "10"
       },
       {
        "answer": "16"
       }
      ]
     },
     {
      "parts": [
       "19, 8, 14 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       },
       {
        "answer": "14"
       },
       {
        "answer": "19"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe die Zahlen der Größe nach, beginne mit der größten:",
    "items": [
     {
      "parts": [
       "4, 9, 6 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       },
       {
        "answer": "6"
       },
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "13, 17, 11 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "17"
       },
       {
        "answer": "13"
       },
       {
        "answer": "11"
       }
      ]
     },
     {
      "parts": [
       "5, 1, 8 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       },
       {
        "answer": "5"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "20, 12, 16 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       },
       {
        "answer": "16"
       },
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "7, 19, 10 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "19"
       },
       {
        "answer": "10"
       },
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "15, 3, 18 → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "18"
       },
       {
        "answer": "15"
       },
       {
        "answer": "3"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Zahl ist die kleinste? Welche ist die größte?",
    "items": [
     {
      "parts": [
       "3, 8, 5: kleinste ",
       " , größte ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "14, 9, 17: kleinste ",
       " , größte ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       },
       {
        "answer": "17"
       }
      ]
     },
     {
      "parts": [
       "20, 6, 12: kleinste ",
       " , größte ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       },
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "11, 2, 7: kleinste ",
       " , größte ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       },
       {
        "answer": "11"
       }
      ]
     },
     {
      "parts": [
       "16, 19, 13: kleinste ",
       " , größte ",
       ""
      ],
      "blanks": [
       {
        "answer": "13"
       },
       {
        "answer": "19"
       }
      ]
     },
     {
      "parts": [
       "4, 10, 1: kleinste ",
       " , größte ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       },
       {
        "answer": "10"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Zahl kommt direkt vor und direkt nach der Zahl?",
    "items": [
     {
      "parts": [
       "",
       " , 6 , ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       },
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "",
       " , 10 , ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       },
       {
        "answer": "11"
       }
      ]
     },
     {
      "parts": [
       "",
       " , 14 , ",
       ""
      ],
      "blanks": [
       {
        "answer": "13"
       },
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "",
       " , 2 , ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       },
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "",
       " , 18 , ",
       ""
      ],
      "blanks": [
       {
        "answer": "17"
       },
       {
        "answer": "19"
       }
      ]
     },
     {
      "parts": [
       "",
       " , 20 , ",
       ""
      ],
      "blanks": [
       {
        "answer": "19"
       },
       {
        "answer": "21"
       }
      ]
     }
    ]
   },
   {
    "title": "Zahlenstrahl: Welche Zahl fehlt?",
    "items": [
     {
      "parts": [
       "5, 6, ",
       ", 8, 9"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "11, 12, 13, ",
       ", 15"
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "",
       ", 3, 4, 5"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "16, ",
       ", 18, 19"
      ],
      "blanks": [
       {
        "answer": "17"
       }
      ]
     },
     {
      "parts": [
       "8, 9, 10, 11, ",
       ""
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "",
       ", 19, 20"
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     }
    ]
   },
   {
    "title": "Ordne ein: Welche Zahl liegt zwischen den beiden Zahlen?",
    "items": [
     {
      "parts": [
       "4 und 6 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "9 und 11 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "13 und 15 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "1 und 3 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "16 und 18 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "17"
       }
      ]
     },
     {
      "parts": [
       "18 und 20 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "19"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-82"
 },
 {
  "s": "Mathe",
  "g": 1,
  "topic": "Formen erkennen: Kreis, Dreieck, Quadrat und Rechteck",
  "tasks": [
   "Wie viele Ecken hat die Form?\na) Dreieck → ___ Ecken\nb) Quadrat → ___ Ecken\nc) Rechteck → ___ Ecken\nd) Kreis → ___ Ecken\ne) Ein Viereck → ___ Ecken\nf) Ein Dreieck und ein Quadrat zusammen → ___ Ecken",
   "Wie viele Seiten hat die Form?\na) Dreieck → ___ Seiten\nb) Quadrat → ___ Seiten\nc) Rechteck → ___ Seiten\nd) Ein Viereck → ___ Seiten\ne) Zwei Dreiecke zusammen → ___ Seiten\nf) Drei Quadrate zusammen → ___ Seiten",
   "Welche Form ist gemeint? Schreibe den Namen:\na) Die Form ist rund und hat keine Ecken. → ___\nb) Die Form hat 3 Ecken und 3 Seiten. → ___\nc) Die Form hat 4 gleich lange Seiten. → ___\nd) Die Form hat 4 Ecken. Zwei Seiten sind lang, zwei Seiten sind kurz. → ___\ne) Ein Verkehrsschild mit 3 Ecken hat die Form: ___.\nf) Ein Rad hat die Form: ___.",
   "Zähle die Formen:\na) 2 Dreiecke und 3 Kreise: Wie viele Formen sind es zusammen? → ___\nb) 4 Quadrate und 1 Rechteck: Wie viele Formen sind es zusammen? → ___\nc) 3 Kreise, 3 Dreiecke und 2 Quadrate: Wie viele Formen sind es zusammen? → ___\nd) 6 Rechtecke, 2 werden weggenommen. Wie viele bleiben? → ___\ne) 5 Kreise und 5 Kreise: Wie viele Kreise sind es? → ___\nf) 7 Quadrate und 4 Dreiecke: Wie viele Formen sind es zusammen? → ___",
   "Formen aus Stäbchen legen: Wie viele Stäbchen brauchst du?\na) Für 1 Dreieck → ___ Stäbchen\nb) Für 1 Quadrat → ___ Stäbchen\nc) Für 2 Dreiecke → ___ Stäbchen\nd) Für 2 Quadrate → ___ Stäbchen\ne) Für 3 Dreiecke → ___ Stäbchen\nf) Für 1 Dreieck und 1 Quadrat → ___ Stäbchen",
   "Wahr oder falsch? Schreibe w oder f:\na) Ein Kreis hat 4 Ecken. → ___\nb) Ein Quadrat hat 4 gleich lange Seiten. → ___\nc) Ein Dreieck hat 3 Seiten. → ___\nd) Ein Rechteck hat 3 Ecken. → ___\ne) Ein Kreis ist rund. → ___\nf) Ein Dreieck hat 4 Seiten. → ___"
  ],
  "structured": [
   {
    "title": "Wie viele Ecken hat die Form?",
    "items": [
     {
      "parts": [
       "Dreieck → ",
       " Ecken"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Quadrat → ",
       " Ecken"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Rechteck → ",
       " Ecken"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Kreis → ",
       " Ecken"
      ],
      "blanks": [
       {
        "answer": "0"
       }
      ]
     },
     {
      "parts": [
       "Ein Viereck → ",
       " Ecken"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ein Dreieck und ein Quadrat zusammen → ",
       " Ecken"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Seiten hat die Form?",
    "items": [
     {
      "parts": [
       "Dreieck → ",
       " Seiten"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Quadrat → ",
       " Seiten"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Rechteck → ",
       " Seiten"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ein Viereck → ",
       " Seiten"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Zwei Dreiecke zusammen → ",
       " Seiten"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Drei Quadrate zusammen → ",
       " Seiten"
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Form ist gemeint? Schreibe den Namen:",
    "items": [
     {
      "parts": [
       "Die Form ist rund und hat keine Ecken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kreis"
       }
      ]
     },
     {
      "parts": [
       "Die Form hat 3 Ecken und 3 Seiten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dreieck"
       }
      ]
     },
     {
      "parts": [
       "Die Form hat 4 gleich lange Seiten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Quadrat"
       }
      ]
     },
     {
      "parts": [
       "Die Form hat 4 Ecken. Zwei Seiten sind lang, zwei Seiten sind kurz. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rechteck"
       }
      ]
     },
     {
      "parts": [
       "Ein Verkehrsschild mit 3 Ecken hat die Form: ",
       "."
      ],
      "blanks": [
       {
        "answer": "Dreieck"
       }
      ]
     },
     {
      "parts": [
       "Ein Rad hat die Form: ",
       "."
      ],
      "blanks": [
       {
        "answer": "Kreis"
       }
      ]
     }
    ]
   },
   {
    "title": "Zähle die Formen:",
    "items": [
     {
      "parts": [
       "2 Dreiecke und 3 Kreise: Wie viele Formen sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "4 Quadrate und 1 Rechteck: Wie viele Formen sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "3 Kreise, 3 Dreiecke und 2 Quadrate: Wie viele Formen sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "6 Rechtecke, 2 werden weggenommen. Wie viele bleiben? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "5 Kreise und 5 Kreise: Wie viele Kreise sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "7 Quadrate und 4 Dreiecke: Wie viele Formen sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "11"
       }
      ]
     }
    ]
   },
   {
    "title": "Formen aus Stäbchen legen: Wie viele Stäbchen brauchst du?",
    "items": [
     {
      "parts": [
       "Für 1 Dreieck → ",
       " Stäbchen"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Für 1 Quadrat → ",
       " Stäbchen"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Für 2 Dreiecke → ",
       " Stäbchen"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Für 2 Quadrate → ",
       " Stäbchen"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Für 3 Dreiecke → ",
       " Stäbchen"
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "Für 1 Dreieck und 1 Quadrat → ",
       " Stäbchen"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     }
    ]
   },
   {
    "title": "Wahr oder falsch? Schreibe w oder f:",
    "items": [
     {
      "parts": [
       "Ein Kreis hat 4 Ecken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     },
     {
      "parts": [
       "Ein Quadrat hat 4 gleich lange Seiten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Ein Dreieck hat 3 Seiten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Ein Rechteck hat 3 Ecken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     },
     {
      "parts": [
       "Ein Kreis ist rund. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Ein Dreieck hat 4 Seiten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-83"
 },
 {
  "s": "Mathe",
  "g": 1,
  "topic": "Längen vergleichen und mit Würfeln messen",
  "tasks": [
   "Länger oder kürzer? Schreibe länger oder kürzer:\na) Ein Bus ist ___ als ein Fahrrad.\nb) Ein Bleistift ist ___ als ein Besen.\nc) Ein Zug ist ___ als ein Auto.\nd) Ein Radiergummi ist ___ als ein Lineal.\ne) Eine Schlange ist ___ als ein Regenwurm.\nf) Ein Finger ist ___ als ein Arm.",
   "Miss mit Würfeln: Wie viele Würfel sind es?\na) Ein Stift ist 4 Würfel lang. → ___ Würfel\nb) Ein Stift ist 7 Würfel lang. → ___ Würfel\nc) Ein Stift ist 5 Würfel lang. → ___ Würfel\nd) Ein Stift ist 9 Würfel lang. → ___ Würfel\ne) Ein Stift ist 6 Würfel lang. → ___ Würfel\nf) Ein Stift ist 8 Würfel lang. → ___ Würfel",
   "Vergleiche die Längen in Würfeln. Setze <, > oder = ein:\na) 5 Würfel ___ 8 Würfel\nb) 9 Würfel ___ 6 Würfel\nc) 7 Würfel ___ 7 Würfel\nd) 3 Würfel ___ 4 Würfel\ne) 10 Würfel ___ 2 Würfel\nf) 6 Würfel ___ 6 Würfel",
   "Wie viele Würfel Unterschied?\na) Ein Heft ist 8 Würfel lang, ein Buch ist 5 Würfel lang. Unterschied: ___ Würfel\nb) Ein Heft ist 10 Würfel lang, ein Buch ist 6 Würfel lang. Unterschied: ___ Würfel\nc) Ein Heft ist 7 Würfel lang, ein Buch ist 3 Würfel lang. Unterschied: ___ Würfel\nd) Ein Heft ist 9 Würfel lang, ein Buch ist 4 Würfel lang. Unterschied: ___ Würfel\ne) Ein Heft ist 12 Würfel lang, ein Buch ist 8 Würfel lang. Unterschied: ___ Würfel\nf) Ein Heft ist 6 Würfel lang, ein Buch ist 2 Würfel lang. Unterschied: ___ Würfel",
   "Rechne mit Würfellängen:\na) Ein roter Streifen ist 4 Würfel lang, ein blauer ist 3 Würfel lang. Zusammen: ___ Würfel\nb) Ein Band ist 10 Würfel lang. 4 Würfel werden abgeschnitten. Es bleiben ___ Würfel.\nc) Zwei Stäbe sind je 5 Würfel lang. Zusammen: ___ Würfel\nd) Ein Faden ist 9 Würfel lang und wird um 2 Würfel länger. Jetzt: ___ Würfel\ne) Ein Stab ist 12 Würfel lang. Die Hälfte davon: ___ Würfel\nf) Ein Streifen ist 3 Würfel lang. Das Doppelte davon: ___ Würfel",
   "Was ist am längsten? Schreibe das Wort auf:\na) Bleistift, Lineal (30 cm), Radiergummi → ___\nb) Bus, Fahrrad, Roller → ___\nc) Finger, Arm, Hand → ___\nd) Zug, Auto, Motorrad → ___\ne) Besen, Löffel, Gabel → ___\nf) Schlange, Regenwurm, Ameise → ___"
  ],
  "structured": [
   {
    "title": "Länger oder kürzer? Schreibe länger oder kürzer:",
    "items": [
     {
      "parts": [
       "Ein Bus ist ",
       " als ein Fahrrad."
      ],
      "blanks": [
       {
        "answer": "länger"
       }
      ]
     },
     {
      "parts": [
       "Ein Bleistift ist ",
       " als ein Besen."
      ],
      "blanks": [
       {
        "answer": "kürzer"
       }
      ]
     },
     {
      "parts": [
       "Ein Zug ist ",
       " als ein Auto."
      ],
      "blanks": [
       {
        "answer": "länger"
       }
      ]
     },
     {
      "parts": [
       "Ein Radiergummi ist ",
       " als ein Lineal."
      ],
      "blanks": [
       {
        "answer": "kürzer"
       }
      ]
     },
     {
      "parts": [
       "Eine Schlange ist ",
       " als ein Regenwurm."
      ],
      "blanks": [
       {
        "answer": "länger"
       }
      ]
     },
     {
      "parts": [
       "Ein Finger ist ",
       " als ein Arm."
      ],
      "blanks": [
       {
        "answer": "kürzer"
       }
      ]
     }
    ]
   },
   {
    "title": "Miss mit Würfeln: Wie viele Würfel sind es?",
    "items": [
     {
      "parts": [
       "Ein Stift ist 4 Würfel lang. → ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ein Stift ist 7 Würfel lang. → ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "Ein Stift ist 5 Würfel lang. → ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "Ein Stift ist 9 Würfel lang. → ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "Ein Stift ist 6 Würfel lang. → ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Ein Stift ist 8 Würfel lang. → ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     }
    ]
   },
   {
    "title": "Vergleiche die Längen in Würfeln. Setze <, > oder = ein:",
    "items": [
     {
      "parts": [
       "5 Würfel ",
       " 8 Würfel"
      ],
      "blanks": [
       {
        "answer": "<"
       }
      ]
     },
     {
      "parts": [
       "9 Würfel ",
       " 6 Würfel"
      ],
      "blanks": [
       {
        "answer": ">"
       }
      ]
     },
     {
      "parts": [
       "7 Würfel ",
       " 7 Würfel"
      ],
      "blanks": [
       {
        "answer": "="
       }
      ]
     },
     {
      "parts": [
       "3 Würfel ",
       " 4 Würfel"
      ],
      "blanks": [
       {
        "answer": "<"
       }
      ]
     },
     {
      "parts": [
       "10 Würfel ",
       " 2 Würfel"
      ],
      "blanks": [
       {
        "answer": ">"
       }
      ]
     },
     {
      "parts": [
       "6 Würfel ",
       " 6 Würfel"
      ],
      "blanks": [
       {
        "answer": "="
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Würfel Unterschied?",
    "items": [
     {
      "parts": [
       "Ein Heft ist 8 Würfel lang, ein Buch ist 5 Würfel lang. Unterschied: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Ein Heft ist 10 Würfel lang, ein Buch ist 6 Würfel lang. Unterschied: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ein Heft ist 7 Würfel lang, ein Buch ist 3 Würfel lang. Unterschied: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ein Heft ist 9 Würfel lang, ein Buch ist 4 Würfel lang. Unterschied: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "Ein Heft ist 12 Würfel lang, ein Buch ist 8 Würfel lang. Unterschied: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ein Heft ist 6 Würfel lang, ein Buch ist 2 Würfel lang. Unterschied: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   },
   {
    "title": "Rechne mit Würfellängen:",
    "items": [
     {
      "parts": [
       "Ein roter Streifen ist 4 Würfel lang, ein blauer ist 3 Würfel lang. Zusammen: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "Ein Band ist 10 Würfel lang. 4 Würfel werden abgeschnitten. Es bleiben ",
       " Würfel."
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Zwei Stäbe sind je 5 Würfel lang. Zusammen: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "Ein Faden ist 9 Würfel lang und wird um 2 Würfel länger. Jetzt: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "11"
       }
      ]
     },
     {
      "parts": [
       "Ein Stab ist 12 Würfel lang. Die Hälfte davon: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Ein Streifen ist 3 Würfel lang. Das Doppelte davon: ",
       " Würfel"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     }
    ]
   },
   {
    "title": "Was ist am längsten? Schreibe das Wort auf:",
    "items": [
     {
      "parts": [
       "Bleistift, Lineal (30 cm), Radiergummi → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lineal"
       }
      ]
     },
     {
      "parts": [
       "Bus, Fahrrad, Roller → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bus"
       }
      ]
     },
     {
      "parts": [
       "Finger, Arm, Hand → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Arm"
       }
      ]
     },
     {
      "parts": [
       "Zug, Auto, Motorrad → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zug"
       }
      ]
     },
     {
      "parts": [
       "Besen, Löffel, Gabel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Besen"
       }
      ]
     },
     {
      "parts": [
       "Schlange, Regenwurm, Ameise → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schlange"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-84"
 },
 {
  "s": "Mathe",
  "g": 1,
  "topic": "Links, rechts, oben, unten: Lage im Raum",
  "tasks": [
   "Links oder rechts? Schreibe links oder rechts:\na) Die Hand, mit der die meisten Kinder schreiben, ist bei Rechtshändern die ___ Hand.\nb) Das Gegenteil von links ist ___.\nc) Das Gegenteil von rechts ist ___.\nd) Beim Schreiben von links nach ___ beginnen wir am linken Rand.\ne) Wenn du nach vorne schaust, ist dein Herz auf der ___ Seite.\nf) In Deutschland fahren Autos auf der ___ Seite der Straße.",
   "Oben oder unten? Schreibe oben oder unten:\na) Das Dach ist ___ am Haus.\nb) Der Keller ist ___ im Haus.\nc) Die Wolken sind ___ am Himmel.\nd) Die Wurzeln eines Baumes sind ___ in der Erde.\ne) Der Fußboden ist ___ im Zimmer.\nf) Die Zimmerdecke ist ___ im Zimmer.",
   "Wo liegt das Ding? Schreibe neben, zwischen, auf oder unter:\na) Der Ball liegt ___ dem Tisch, also auf dem Boden unter der Tischplatte.\nb) Die Katze sitzt ___ dem Stuhl, also oben auf der Sitzfläche.\nc) Das Kind steht ___ zwei Bäumen, links ein Baum und rechts ein Baum.\nd) Der Hund liegt ___ der Hundehütte, also direkt an ihrer Seite.\ne) Das Buch liegt ___ dem Tisch.\nf) Die Schuhe stehen ___ dem Bett.",
   "Zähle:\na) In einer Reihe stehen 5 Kinder. Vor Tim stehen 2 Kinder. Wie viele Kinder stehen hinter Tim? → ___\nb) In einer Reihe stehen 6 Kinder. Mia ist die Erste. Wie viele Kinder stehen hinter Mia? → ___\nc) In einer Reihe stehen 7 Kinder. Ben ist der Letzte. Wie viele Kinder stehen vor Ben? → ___\nd) Links von Lena sitzen 3 Kinder, rechts von ihr sitzen 2 Kinder. Wie viele Kinder sind es mit Lena? → ___\ne) Auf einem Regal liegen oben 4 Bücher und unten 5 Bücher. Wie viele Bücher sind es zusammen? → ___\nf) Im linken Karton sind 6 Bälle, im rechten sind 3 Bälle. Wie viele Bälle sind es zusammen? → ___",
   "Wege beschreiben: Wie viele Schritte?\na) 3 Schritte nach vorne und 4 Schritte nach vorne: ___ Schritte\nb) 5 Schritte nach rechts und 2 Schritte nach rechts: ___ Schritte\nc) 6 Schritte nach vorne, dann 2 Schritte zurück: ___ Schritte vom Start entfernt\nd) 2 Schritte nach links und 2 Schritte nach rechts: ___ Schritte vom Start entfernt\ne) 4 Schritte nach vorne und 4 Schritte nach vorne: ___ Schritte\nf) 8 Schritte nach vorne, dann 3 Schritte zurück: ___ Schritte vom Start entfernt",
   "Wahr oder falsch? Schreibe w oder f:\na) Der Himmel ist oben. → ___\nb) Der Keller ist oben im Haus. → ___\nc) Links ist das Gegenteil von rechts. → ___\nd) Die Wurzeln sind oben am Baum. → ___\ne) Oben ist das Gegenteil von unten. → ___\nf) Das Dach ist unten am Haus. → ___"
  ],
  "structured": [
   {
    "title": "Links oder rechts? Schreibe links oder rechts:",
    "items": [
     {
      "parts": [
       "Die Hand, mit der die meisten Kinder schreiben, ist bei Rechtshändern die ",
       " Hand."
      ],
      "blanks": [
       {
        "answer": "rechte"
       }
      ]
     },
     {
      "parts": [
       "Das Gegenteil von links ist ",
       "."
      ],
      "blanks": [
       {
        "answer": "rechts"
       }
      ]
     },
     {
      "parts": [
       "Das Gegenteil von rechts ist ",
       "."
      ],
      "blanks": [
       {
        "answer": "links"
       }
      ]
     },
     {
      "parts": [
       "Beim Schreiben von links nach ",
       " beginnen wir am linken Rand."
      ],
      "blanks": [
       {
        "answer": "rechts"
       }
      ]
     },
     {
      "parts": [
       "Wenn du nach vorne schaust, ist dein Herz auf der ",
       " Seite."
      ],
      "blanks": [
       {
        "answer": "linken"
       }
      ]
     },
     {
      "parts": [
       "In Deutschland fahren Autos auf der ",
       " Seite der Straße."
      ],
      "blanks": [
       {
        "answer": "rechten"
       }
      ]
     }
    ]
   },
   {
    "title": "Oben oder unten? Schreibe oben oder unten:",
    "items": [
     {
      "parts": [
       "Das Dach ist ",
       " am Haus."
      ],
      "blanks": [
       {
        "answer": "oben"
       }
      ]
     },
     {
      "parts": [
       "Der Keller ist ",
       " im Haus."
      ],
      "blanks": [
       {
        "answer": "unten"
       }
      ]
     },
     {
      "parts": [
       "Die Wolken sind ",
       " am Himmel."
      ],
      "blanks": [
       {
        "answer": "oben"
       }
      ]
     },
     {
      "parts": [
       "Die Wurzeln eines Baumes sind ",
       " in der Erde."
      ],
      "blanks": [
       {
        "answer": "unten"
       }
      ]
     },
     {
      "parts": [
       "Der Fußboden ist ",
       " im Zimmer."
      ],
      "blanks": [
       {
        "answer": "unten"
       }
      ]
     },
     {
      "parts": [
       "Die Zimmerdecke ist ",
       " im Zimmer."
      ],
      "blanks": [
       {
        "answer": "oben"
       }
      ]
     }
    ]
   },
   {
    "title": "Wo liegt das Ding? Schreibe neben, zwischen, auf oder unter:",
    "items": [
     {
      "parts": [
       "Der Ball liegt ",
       " dem Tisch, also auf dem Boden unter der Tischplatte."
      ],
      "blanks": [
       {
        "answer": "unter"
       }
      ]
     },
     {
      "parts": [
       "Die Katze sitzt ",
       " dem Stuhl, also oben auf der Sitzfläche."
      ],
      "blanks": [
       {
        "answer": "auf"
       }
      ]
     },
     {
      "parts": [
       "Das Kind steht ",
       " zwei Bäumen, links ein Baum und rechts ein Baum."
      ],
      "blanks": [
       {
        "answer": "zwischen"
       }
      ]
     },
     {
      "parts": [
       "Der Hund liegt ",
       " der Hundehütte, also direkt an ihrer Seite."
      ],
      "blanks": [
       {
        "answer": "neben"
       }
      ]
     },
     {
      "parts": [
       "Das Buch liegt ",
       " dem Tisch."
      ],
      "blanks": [
       {
        "answer": "auf"
       }
      ]
     },
     {
      "parts": [
       "Die Schuhe stehen ",
       " dem Bett."
      ],
      "blanks": [
       {
        "answer": "unter"
       }
      ]
     }
    ]
   },
   {
    "title": "Zähle:",
    "items": [
     {
      "parts": [
       "In einer Reihe stehen 5 Kinder. Vor Tim stehen 2 Kinder. Wie viele Kinder stehen hinter Tim? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "In einer Reihe stehen 6 Kinder. Mia ist die Erste. Wie viele Kinder stehen hinter Mia? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "In einer Reihe stehen 7 Kinder. Ben ist der Letzte. Wie viele Kinder stehen vor Ben? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Links von Lena sitzen 3 Kinder, rechts von ihr sitzen 2 Kinder. Wie viele Kinder sind es mit Lena? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Auf einem Regal liegen oben 4 Bücher und unten 5 Bücher. Wie viele Bücher sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "Im linken Karton sind 6 Bälle, im rechten sind 3 Bälle. Wie viele Bälle sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     }
    ]
   },
   {
    "title": "Wege beschreiben: Wie viele Schritte?",
    "items": [
     {
      "parts": [
       "3 Schritte nach vorne und 4 Schritte nach vorne: ",
       " Schritte"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "5 Schritte nach rechts und 2 Schritte nach rechts: ",
       " Schritte"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "6 Schritte nach vorne, dann 2 Schritte zurück: ",
       " Schritte vom Start entfernt"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "2 Schritte nach links und 2 Schritte nach rechts: ",
       " Schritte vom Start entfernt"
      ],
      "blanks": [
       {
        "answer": "0"
       }
      ]
     },
     {
      "parts": [
       "4 Schritte nach vorne und 4 Schritte nach vorne: ",
       " Schritte"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "8 Schritte nach vorne, dann 3 Schritte zurück: ",
       " Schritte vom Start entfernt"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     }
    ]
   },
   {
    "title": "Wahr oder falsch? Schreibe w oder f:",
    "items": [
     {
      "parts": [
       "Der Himmel ist oben. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Der Keller ist oben im Haus. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     },
     {
      "parts": [
       "Links ist das Gegenteil von rechts. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Die Wurzeln sind oben am Baum. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     },
     {
      "parts": [
       "Oben ist das Gegenteil von unten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Das Dach ist unten am Haus. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-85"
 },
 {
  "s": "Mathe",
  "g": 2,
  "topic": "Rechnen mit Geld: Euro und Cent, Rückgeld",
  "tasks": [
   "Wie viel Euro und Cent? Schreibe mit Komma, z. B. 1,50 €:\na) 1 € und 50 ct = ___ €\nb) 2 € und 30 ct = ___ €\nc) 3 € und 5 ct = ___ €\nd) 4 € und 75 ct = ___ €\ne) 0 € und 80 ct = ___ €\nf) 5 € und 99 ct = ___ €",
   "Wechsle um:\na) 1 € = ___ ct\nb) 2 € = ___ ct\nc) 50 ct = 0,___ €\nd) 300 ct = ___ €\ne) 1 € und 20 ct = ___ ct\nf) 5 € = ___ ct",
   "Rückgeld: Du bezahlst mit dem genannten Geld. Wie viel bekommst du zurück?\na) Preis 3 €, bezahlt mit 5 € → ___ €\nb) Preis 7 €, bezahlt mit 10 € → ___ €\nc) Preis 4 €, bezahlt mit 10 € → ___ €\nd) Preis 12 €, bezahlt mit 20 € → ___ €\ne) Preis 6 €, bezahlt mit 10 € → ___ €\nf) Preis 15 €, bezahlt mit 20 € → ___ €",
   "Rückgeld mit Cent:\na) Preis 1,50 €, bezahlt mit 2 € → ___ € (mit Komma)\nb) Preis 0,70 €, bezahlt mit 1 € → ___ € (mit Komma)\nc) Preis 2,20 €, bezahlt mit 5 € → ___ € (mit Komma)\nd) Preis 3,40 €, bezahlt mit 5 € → ___ € (mit Komma)\ne) Preis 4,10 €, bezahlt mit 10 € → ___ € (mit Komma)\nf) Preis 6,25 €, bezahlt mit 10 € → ___ € (mit Komma)",
   "Preise zusammenzählen:\na) Ein Heft kostet 2 €, ein Stift kostet 1 €. Zusammen: ___ €\nb) Ein Ball kostet 5 €, ein Seil kostet 3 €. Zusammen: ___ €\nc) Ein Buch kostet 7 €, ein Heft kostet 2 €. Zusammen: ___ €\nd) Ein Eis kostet 1,50 €, ein Saft kostet 1,00 €. Zusammen: ___ € (mit Komma)\ne) Ein Apfel kostet 0,50 €, eine Birne kostet 0,40 €. Zusammen: ___ € (mit Komma)\nf) Drei Hefte kosten je 2 €. Zusammen: ___ €",
   "Sachaufgaben mit Geld:\na) Tom hat 10 €. Er kauft ein Spiel für 6 €. Wie viel Geld hat er noch? → ___ €\nb) Lina spart jede Woche 2 €. Wie viel hat sie nach 4 Wochen? → ___ €\nc) Ein Buch kostet 9 €. Anna hat 5 €. Wie viel fehlt ihr noch? → ___ €\nd) Ben hat 20 € und kauft zwei Spiele für je 6 €. Wie viel Geld hat er noch? → ___ €\ne) Mia hat 3 Münzen zu je 2 €. Wie viel Geld hat sie? → ___ €\nf) Vier Kinder zahlen je 3 € für ein Geschenk. Wie viel Geld ist das zusammen? → ___ €"
  ],
  "structured": [
   {
    "title": "Wie viel Euro und Cent? Schreibe mit Komma, z. B. 1,50 €:",
    "items": [
     {
      "parts": [
       "1 € und 50 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "1,50"
       }
      ]
     },
     {
      "parts": [
       "2 € und 30 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "2,30"
       }
      ]
     },
     {
      "parts": [
       "3 € und 5 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "3,05"
       }
      ]
     },
     {
      "parts": [
       "4 € und 75 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4,75"
       }
      ]
     },
     {
      "parts": [
       "0 € und 80 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "0,80"
       }
      ]
     },
     {
      "parts": [
       "5 € und 99 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "5,99"
       }
      ]
     }
    ]
   },
   {
    "title": "Wechsle um:",
    "items": [
     {
      "parts": [
       "1 € = ",
       " ct"
      ],
      "blanks": [
       {
        "answer": "100"
       }
      ]
     },
     {
      "parts": [
       "2 € = ",
       " ct"
      ],
      "blanks": [
       {
        "answer": "200"
       }
      ]
     },
     {
      "parts": [
       "50 ct = 0,",
       " €"
      ],
      "blanks": [
       {
        "answer": "50"
       }
      ]
     },
     {
      "parts": [
       "300 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "1 € und 20 ct = ",
       " ct"
      ],
      "blanks": [
       {
        "answer": "120"
       }
      ]
     },
     {
      "parts": [
       "5 € = ",
       " ct"
      ],
      "blanks": [
       {
        "answer": "500"
       }
      ]
     }
    ]
   },
   {
    "title": "Rückgeld: Du bezahlst mit dem genannten Geld. Wie viel bekommst du zurück?",
    "items": [
     {
      "parts": [
       "Preis 3 €, bezahlt mit 5 € → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "Preis 7 €, bezahlt mit 10 € → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Preis 4 €, bezahlt mit 10 € → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Preis 12 €, bezahlt mit 20 € → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Preis 6 €, bezahlt mit 10 € → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Preis 15 €, bezahlt mit 20 € → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     }
    ]
   },
   {
    "title": "Rückgeld mit Cent:",
    "items": [
     {
      "parts": [
       "Preis 1,50 €, bezahlt mit 2 € → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "0,50"
       }
      ]
     },
     {
      "parts": [
       "Preis 0,70 €, bezahlt mit 1 € → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "0,30"
       }
      ]
     },
     {
      "parts": [
       "Preis 2,20 €, bezahlt mit 5 € → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "2,80"
       }
      ]
     },
     {
      "parts": [
       "Preis 3,40 €, bezahlt mit 5 € → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "1,60"
       }
      ]
     },
     {
      "parts": [
       "Preis 4,10 €, bezahlt mit 10 € → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "5,90"
       }
      ]
     },
     {
      "parts": [
       "Preis 6,25 €, bezahlt mit 10 € → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "3,75"
       }
      ]
     }
    ]
   },
   {
    "title": "Preise zusammenzählen:",
    "items": [
     {
      "parts": [
       "Ein Heft kostet 2 €, ein Stift kostet 1 €. Zusammen: ",
       " €"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Ein Ball kostet 5 €, ein Seil kostet 3 €. Zusammen: ",
       " €"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Ein Buch kostet 7 €, ein Heft kostet 2 €. Zusammen: ",
       " €"
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "Ein Eis kostet 1,50 €, ein Saft kostet 1,00 €. Zusammen: ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "2,50"
       }
      ]
     },
     {
      "parts": [
       "Ein Apfel kostet 0,50 €, eine Birne kostet 0,40 €. Zusammen: ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "0,90"
       }
      ]
     },
     {
      "parts": [
       "Drei Hefte kosten je 2 €. Zusammen: ",
       " €"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben mit Geld:",
    "items": [
     {
      "parts": [
       "Tom hat 10 €. Er kauft ein Spiel für 6 €. Wie viel Geld hat er noch? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Lina spart jede Woche 2 €. Wie viel hat sie nach 4 Wochen? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Ein Buch kostet 9 €. Anna hat 5 €. Wie viel fehlt ihr noch? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Ben hat 20 € und kauft zwei Spiele für je 6 €. Wie viel Geld hat er noch? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Mia hat 3 Münzen zu je 2 €. Wie viel Geld hat sie? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Vier Kinder zahlen je 3 € für ein Geschenk. Wie viel Geld ist das zusammen? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-86"
 },
 {
  "s": "Mathe",
  "g": 2,
  "topic": "Längen messen: Zentimeter und Meter",
  "tasks": [
   "Wandle um:\na) 1 m = ___ cm\nb) 2 m = ___ cm\nc) 3 m = ___ cm\nd) 5 m = ___ cm\ne) 400 cm = ___ m\nf) 600 cm = ___ m",
   "Wandle um: Meter und Zentimeter:\na) 1 m 20 cm = ___ cm\nb) 2 m 50 cm = ___ cm\nc) 1 m 5 cm = ___ cm\nd) 3 m 10 cm = ___ cm\ne) 150 cm = 1 m ___ cm\nf) 230 cm = 2 m ___ cm",
   "Welche Einheit passt? Schreibe cm oder m:\na) Ein Tisch ist etwa 70 ___ hoch.\nb) Ein Klassenzimmer ist etwa 8 ___ lang.\nc) Ein Bleistift ist etwa 17 ___ lang.\nd) Ein großer Baum ist etwa 12 ___ hoch.\ne) Ein Radiergummi ist etwa 4 ___ lang.\nf) Ein Schwimmbecken ist 25 ___ lang.",
   "Rechne mit Längen:\na) 35 cm + 25 cm = ___ cm\nb) 80 cm − 30 cm = ___ cm\nc) 45 cm + 15 cm = ___ cm\nd) 90 cm − 45 cm = ___ cm\ne) 3 m + 4 m = ___ m\nf) 10 m − 6 m = ___ m",
   "Vergleiche. Setze <, > oder = ein:\na) 1 m ___ 90 cm\nb) 50 cm ___ 1 m\nc) 200 cm ___ 2 m\nd) 120 cm ___ 1 m\ne) 3 m ___ 350 cm\nf) 4 m ___ 400 cm",
   "Sachaufgaben mit Längen:\na) Ein Seil ist 80 cm lang. Es werden 25 cm abgeschnitten. Wie lang ist das Seil noch? → ___ cm\nb) Ein Band ist 40 cm lang. Ein zweites Band ist 35 cm lang. Wie lang sind beide zusammen? → ___ cm\nc) Ein Brett ist 2 m lang. Davon werden 70 cm abgesägt. Wie viel bleibt übrig? → ___ cm\nd) Lena ist 120 cm groß, ihr Bruder ist 135 cm groß. Wie viel größer ist ihr Bruder? → ___ cm\ne) Ein Weg ist 100 m lang. Tim ist schon 40 m gelaufen. Wie weit muss er noch laufen? → ___ m\nf) Drei Stäbe sind je 30 cm lang. Wie lang sind sie zusammen? → ___ cm"
  ],
  "structured": [
   {
    "title": "Wandle um:",
    "items": [
     {
      "parts": [
       "1 m = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "100"
       }
      ]
     },
     {
      "parts": [
       "2 m = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "200"
       }
      ]
     },
     {
      "parts": [
       "3 m = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "300"
       }
      ]
     },
     {
      "parts": [
       "5 m = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "500"
       }
      ]
     },
     {
      "parts": [
       "400 cm = ",
       " m"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "600 cm = ",
       " m"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     }
    ]
   },
   {
    "title": "Wandle um: Meter und Zentimeter:",
    "items": [
     {
      "parts": [
       "1 m 20 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "120"
       }
      ]
     },
     {
      "parts": [
       "2 m 50 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "250"
       }
      ]
     },
     {
      "parts": [
       "1 m 5 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "105"
       }
      ]
     },
     {
      "parts": [
       "3 m 10 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "310"
       }
      ]
     },
     {
      "parts": [
       "150 cm = 1 m ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "50"
       }
      ]
     },
     {
      "parts": [
       "230 cm = 2 m ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Einheit passt? Schreibe cm oder m:",
    "items": [
     {
      "parts": [
       "Ein Tisch ist etwa 70 ",
       " hoch."
      ],
      "blanks": [
       {
        "answer": "cm"
       }
      ]
     },
     {
      "parts": [
       "Ein Klassenzimmer ist etwa 8 ",
       " lang."
      ],
      "blanks": [
       {
        "answer": "m"
       }
      ]
     },
     {
      "parts": [
       "Ein Bleistift ist etwa 17 ",
       " lang."
      ],
      "blanks": [
       {
        "answer": "cm"
       }
      ]
     },
     {
      "parts": [
       "Ein großer Baum ist etwa 12 ",
       " hoch."
      ],
      "blanks": [
       {
        "answer": "m"
       }
      ]
     },
     {
      "parts": [
       "Ein Radiergummi ist etwa 4 ",
       " lang."
      ],
      "blanks": [
       {
        "answer": "cm"
       }
      ]
     },
     {
      "parts": [
       "Ein Schwimmbecken ist 25 ",
       " lang."
      ],
      "blanks": [
       {
        "answer": "m"
       }
      ]
     }
    ]
   },
   {
    "title": "Rechne mit Längen:",
    "items": [
     {
      "parts": [
       "35 cm + 25 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     },
     {
      "parts": [
       "80 cm − 30 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "50"
       }
      ]
     },
     {
      "parts": [
       "45 cm + 15 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     },
     {
      "parts": [
       "90 cm − 45 cm = ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "45"
       }
      ]
     },
     {
      "parts": [
       "3 m + 4 m = ",
       " m"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "10 m − 6 m = ",
       " m"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   },
   {
    "title": "Vergleiche. Setze <, > oder = ein:",
    "items": [
     {
      "parts": [
       "1 m ",
       " 90 cm"
      ],
      "blanks": [
       {
        "answer": ">"
       }
      ]
     },
     {
      "parts": [
       "50 cm ",
       " 1 m"
      ],
      "blanks": [
       {
        "answer": "<"
       }
      ]
     },
     {
      "parts": [
       "200 cm ",
       " 2 m"
      ],
      "blanks": [
       {
        "answer": "="
       }
      ]
     },
     {
      "parts": [
       "120 cm ",
       " 1 m"
      ],
      "blanks": [
       {
        "answer": ">"
       }
      ]
     },
     {
      "parts": [
       "3 m ",
       " 350 cm"
      ],
      "blanks": [
       {
        "answer": "<"
       }
      ]
     },
     {
      "parts": [
       "4 m ",
       " 400 cm"
      ],
      "blanks": [
       {
        "answer": "="
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben mit Längen:",
    "items": [
     {
      "parts": [
       "Ein Seil ist 80 cm lang. Es werden 25 cm abgeschnitten. Wie lang ist das Seil noch? → ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "55"
       }
      ]
     },
     {
      "parts": [
       "Ein Band ist 40 cm lang. Ein zweites Band ist 35 cm lang. Wie lang sind beide zusammen? → ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "75"
       }
      ]
     },
     {
      "parts": [
       "Ein Brett ist 2 m lang. Davon werden 70 cm abgesägt. Wie viel bleibt übrig? → ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "130"
       }
      ]
     },
     {
      "parts": [
       "Lena ist 120 cm groß, ihr Bruder ist 135 cm groß. Wie viel größer ist ihr Bruder? → ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "Ein Weg ist 100 m lang. Tim ist schon 40 m gelaufen. Wie weit muss er noch laufen? → ",
       " m"
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     },
     {
      "parts": [
       "Drei Stäbe sind je 30 cm lang. Wie lang sind sie zusammen? → ",
       " cm"
      ],
      "blanks": [
       {
        "answer": "90"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-87"
 },
 {
  "s": "Mathe",
  "g": 2,
  "topic": "Einmaleins vertiefen: Malaufgaben und Kernaufgaben",
  "tasks": [
   "Rechne die Malaufgaben:\na) 2 · 3 = ___\nb) 5 · 4 = ___\nc) 3 · 6 = ___\nd) 4 · 7 = ___\ne) 6 · 6 = ___\nf) 7 · 8 = ___\ng) 9 · 3 = ___\nh) 8 · 4 = ___",
   "Kernaufgaben: Rechne mit der 5er-Reihe und der 10er-Reihe:\na) 5 · 6 = ___\nb) 10 · 7 = ___\nc) 5 · 9 = ___\nd) 10 · 4 = ___\ne) 5 · 3 = ___\nf) 10 · 9 = ___\ng) 5 · 8 = ___\nh) 10 · 6 = ___",
   "Tauschaufgaben: Ergänze:\na) 3 · 4 = 4 · ___ = 12\nb) 2 · 7 = 7 · ___ = 14\nc) 5 · 6 = 6 · ___ = 30\nd) 8 · 3 = 3 · ___ = 24\ne) 9 · 2 = 2 · ___ = 18\nf) 4 · 5 = 5 · ___ = 20",
   "Nachbaraufgaben: Nutze die Aufgabe davor:\na) 5 · 4 = 20, also 6 · 4 = ___\nb) 3 · 6 = 18, also 4 · 6 = ___\nc) 7 · 5 = 35, also 8 · 5 = ___\nd) 9 · 3 = 27, also 10 · 3 = ___\ne) 6 · 6 = 36, also 7 · 6 = ___\nf) 4 · 8 = 32, also 5 · 8 = ___",
   "Ergänze den fehlenden Faktor:\na) ___ · 4 = 20\nb) 3 · ___ = 21\nc) ___ · 6 = 36\nd) 7 · ___ = 56\ne) ___ · 9 = 45\nf) 8 · ___ = 64",
   "Sachaufgaben zum Einmaleins:\na) In 4 Reihen stehen je 5 Stühle. Wie viele Stühle sind es? → ___\nb) 3 Kinder haben je 6 Murmeln. Wie viele Murmeln sind es zusammen? → ___\nc) In 5 Kartons sind je 8 Eier. Wie viele Eier sind es? → ___\nd) 7 Tische haben je 4 Beine. Wie viele Beine sind es? → ___\ne) 6 Packungen haben je 10 Stifte. Wie viele Stifte sind es? → ___\nf) 9 Kinder bekommen je 3 Kekse. Wie viele Kekse werden gebraucht? → ___"
  ],
  "structured": [
   {
    "title": "Rechne die Malaufgaben:",
    "items": [
     {
      "parts": [
       "2 · 3 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "5 · 4 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "3 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     },
     {
      "parts": [
       "4 · 7 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "28"
       }
      ]
     },
     {
      "parts": [
       "6 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "36"
       }
      ]
     },
     {
      "parts": [
       "7 · 8 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "56"
       }
      ]
     },
     {
      "parts": [
       "9 · 3 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "27"
       }
      ]
     },
     {
      "parts": [
       "8 · 4 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "32"
       }
      ]
     }
    ]
   },
   {
    "title": "Kernaufgaben: Rechne mit der 5er-Reihe und der 10er-Reihe:",
    "items": [
     {
      "parts": [
       "5 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "10 · 7 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "70"
       }
      ]
     },
     {
      "parts": [
       "5 · 9 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "45"
       }
      ]
     },
     {
      "parts": [
       "10 · 4 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     },
     {
      "parts": [
       "5 · 3 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "10 · 9 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "90"
       }
      ]
     },
     {
      "parts": [
       "5 · 8 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     },
     {
      "parts": [
       "10 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     }
    ]
   },
   {
    "title": "Tauschaufgaben: Ergänze:",
    "items": [
     {
      "parts": [
       "3 · 4 = 4 · ",
       " = 12"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "2 · 7 = 7 · ",
       " = 14"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "5 · 6 = 6 · ",
       " = 30"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "8 · 3 = 3 · ",
       " = 24"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "9 · 2 = 2 · ",
       " = 18"
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "4 · 5 = 5 · ",
       " = 20"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   },
   {
    "title": "Nachbaraufgaben: Nutze die Aufgabe davor:",
    "items": [
     {
      "parts": [
       "5 · 4 = 20, also 6 · 4 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "24"
       }
      ]
     },
     {
      "parts": [
       "3 · 6 = 18, also 4 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "24"
       }
      ]
     },
     {
      "parts": [
       "7 · 5 = 35, also 8 · 5 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     },
     {
      "parts": [
       "9 · 3 = 27, also 10 · 3 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "6 · 6 = 36, also 7 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "42"
       }
      ]
     },
     {
      "parts": [
       "4 · 8 = 32, also 5 · 8 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze den fehlenden Faktor:",
    "items": [
     {
      "parts": [
       "",
       " · 4 = 20"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "3 · ",
       " = 21"
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "",
       " · 6 = 36"
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "7 · ",
       " = 56"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "",
       " · 9 = 45"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "8 · ",
       " = 64"
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben zum Einmaleins:",
    "items": [
     {
      "parts": [
       "In 4 Reihen stehen je 5 Stühle. Wie viele Stühle sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "3 Kinder haben je 6 Murmeln. Wie viele Murmeln sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     },
     {
      "parts": [
       "In 5 Kartons sind je 8 Eier. Wie viele Eier sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     },
     {
      "parts": [
       "7 Tische haben je 4 Beine. Wie viele Beine sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "28"
       }
      ]
     },
     {
      "parts": [
       "6 Packungen haben je 10 Stifte. Wie viele Stifte sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     },
     {
      "parts": [
       "9 Kinder bekommen je 3 Kekse. Wie viele Kekse werden gebraucht? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "27"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-88"
 },
 {
  "s": "Mathe",
  "g": 2,
  "topic": "Teilen mit Rest",
  "tasks": [
   "Teile mit Rest. Schreibe Ergebnis und Rest:\na) 7 : 2 = ___ Rest ___\nb) 10 : 3 = ___ Rest ___\nc) 13 : 4 = ___ Rest ___\nd) 17 : 5 = ___ Rest ___\ne) 20 : 6 = ___ Rest ___\nf) 11 : 3 = ___ Rest ___\ng) 15 : 4 = ___ Rest ___\nh) 23 : 5 = ___ Rest ___",
   "Wie heißt der Rest?\na) 9 : 2 → Rest ___\nb) 14 : 4 → Rest ___\nc) 16 : 3 → Rest ___\nd) 19 : 6 → Rest ___\ne) 22 : 4 → Rest ___\nf) 25 : 7 → Rest ___",
   "Wie viele Kinder bekommen gleich viele, und wie viele bleiben übrig?\na) 11 Bonbons an 2 Kinder: Jedes Kind bekommt ___ Bonbons, ___ bleiben übrig.\nb) 14 Bonbons an 3 Kinder: Jedes Kind bekommt ___ Bonbons, ___ bleiben übrig.\nc) 17 Bonbons an 4 Kinder: Jedes Kind bekommt ___ Bonbons, ___ bleiben übrig.\nd) 21 Bonbons an 5 Kinder: Jedes Kind bekommt ___ Bonbons, ___ bleiben übrig.\ne) 26 Bonbons an 6 Kinder: Jedes Kind bekommt ___ Bonbons, ___ bleiben übrig.\nf) 19 Bonbons an 4 Kinder: Jedes Kind bekommt ___ Bonbons, ___ bleiben übrig.",
   "Prüfe mit der Malaufgabe: Ergänze:\na) 13 : 4 = 3 Rest 1, denn 3 · 4 + ___ = 13\nb) 17 : 5 = 3 Rest 2, denn 3 · 5 + ___ = 17\nc) 20 : 6 = 3 Rest 2, denn 3 · 6 + ___ = 20\nd) 11 : 3 = 3 Rest ___, denn 3 · 3 + 2 = 11\ne) 15 : 4 = 3 Rest ___, denn 3 · 4 + 3 = 15\nf) 23 : 7 = 3 Rest ___, denn 3 · 7 + 2 = 23",
   "Geht die Aufgabe ohne Rest auf? Schreibe ja oder nein:\na) 12 : 3 → ___\nb) 13 : 3 → ___\nc) 20 : 5 → ___\nd) 21 : 4 → ___\ne) 18 : 6 → ___\nf) 25 : 4 → ___",
   "Sachaufgaben mit Rest:\na) 15 Äpfel werden in Tüten zu je 4 Äpfeln gepackt. Wie viele Tüten werden voll? ___ Tüten, ___ Äpfel bleiben übrig.\nb) 22 Kinder fahren in Autos mit je 5 Plätzen. Wie viele Autos werden voll? ___ Autos, ___ Kinder haben noch keinen Platz.\nc) 17 Eier werden in Kartons zu je 6 Eiern gelegt. Wie viele Kartons werden voll? ___ Kartons, ___ Eier bleiben übrig.\nd) 26 Blumen werden in Sträuße zu je 8 Blumen gebunden. Wie viele Sträuße werden fertig? ___ Sträuße, ___ Blumen bleiben übrig.\ne) 19 Sticker werden an 3 Kinder gleich verteilt. Jedes Kind bekommt ___ Sticker, ___ Sticker bleiben übrig.\nf) 29 Murmeln werden in Beutel zu je 7 Murmeln gepackt. Wie viele Beutel werden voll? ___ Beutel, ___ Murmeln bleiben übrig."
  ],
  "structured": [
   {
    "title": "Teile mit Rest. Schreibe Ergebnis und Rest:",
    "items": [
     {
      "parts": [
       "7 : 2 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "10 : 3 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "13 : 4 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "17 : 5 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "20 : 6 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "11 : 3 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "15 : 4 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "23 : 5 = ",
       " Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "3"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie heißt der Rest?",
    "items": [
     {
      "parts": [
       "9 : 2 → Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "14 : 4 → Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "16 : 3 → Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "19 : 6 → Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "22 : 4 → Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "25 : 7 → Rest ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Kinder bekommen gleich viele, und wie viele bleiben übrig?",
    "items": [
     {
      "parts": [
       "11 Bonbons an 2 Kinder: Jedes Kind bekommt ",
       " Bonbons, ",
       " bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "5"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "14 Bonbons an 3 Kinder: Jedes Kind bekommt ",
       " Bonbons, ",
       " bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "17 Bonbons an 4 Kinder: Jedes Kind bekommt ",
       " Bonbons, ",
       " bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "21 Bonbons an 5 Kinder: Jedes Kind bekommt ",
       " Bonbons, ",
       " bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "26 Bonbons an 6 Kinder: Jedes Kind bekommt ",
       " Bonbons, ",
       " bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "19 Bonbons an 4 Kinder: Jedes Kind bekommt ",
       " Bonbons, ",
       " bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "3"
       }
      ]
     }
    ]
   },
   {
    "title": "Prüfe mit der Malaufgabe: Ergänze:",
    "items": [
     {
      "parts": [
       "13 : 4 = 3 Rest 1, denn 3 · 4 + ",
       " = 13"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "17 : 5 = 3 Rest 2, denn 3 · 5 + ",
       " = 17"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "20 : 6 = 3 Rest 2, denn 3 · 6 + ",
       " = 20"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "11 : 3 = 3 Rest ",
       ", denn 3 · 3 + 2 = 11"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "15 : 4 = 3 Rest ",
       ", denn 3 · 4 + 3 = 15"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "23 : 7 = 3 Rest ",
       ", denn 3 · 7 + 2 = 23"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     }
    ]
   },
   {
    "title": "Geht die Aufgabe ohne Rest auf? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "12 : 3 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "13 : 3 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "20 : 5 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "21 : 4 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "18 : 6 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "25 : 4 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben mit Rest:",
    "items": [
     {
      "parts": [
       "15 Äpfel werden in Tüten zu je 4 Äpfeln gepackt. Wie viele Tüten werden voll? ",
       " Tüten, ",
       " Äpfel bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "22 Kinder fahren in Autos mit je 5 Plätzen. Wie viele Autos werden voll? ",
       " Autos, ",
       " Kinder haben noch keinen Platz."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "17 Eier werden in Kartons zu je 6 Eiern gelegt. Wie viele Kartons werden voll? ",
       " Kartons, ",
       " Eier bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "2"
       },
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "26 Blumen werden in Sträuße zu je 8 Blumen gebunden. Wie viele Sträuße werden fertig? ",
       " Sträuße, ",
       " Blumen bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "19 Sticker werden an 3 Kinder gleich verteilt. Jedes Kind bekommt ",
       " Sticker, ",
       " Sticker bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "6"
       },
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "29 Murmeln werden in Beutel zu je 7 Murmeln gepackt. Wie viele Beutel werden voll? ",
       " Beutel, ",
       " Murmeln bleiben übrig."
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "1"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-89"
 },
 {
  "s": "Mathe",
  "g": 2,
  "topic": "Kalender: Tage, Wochen und Monate",
  "tasks": [
   "Wie viele...?\na) Eine Woche hat ___ Tage.\nb) Ein Jahr hat ___ Monate.\nc) Ein Jahr hat ___ Tage (kein Schaltjahr).\nd) Zwei Wochen haben ___ Tage.\ne) Ein Tag hat ___ Stunden.\nf) Drei Wochen haben ___ Tage.",
   "Welcher Monat ist gemeint? Schreibe den Namen:\na) Der erste Monat im Jahr → ___\nb) Der letzte Monat im Jahr → ___\nc) Der Monat nach März → ___\nd) Der Monat vor August → ___\ne) Der Monat zwischen Mai und Juli → ___\nf) Der Monat nach September → ___",
   "Wie viele Tage hat der Monat?\na) Januar → ___ Tage\nb) April → ___ Tage\nc) Juni → ___ Tage\nd) September → ___ Tage\ne) November → ___ Tage\nf) Dezember → ___ Tage",
   "Welcher Wochentag ist gemeint? Schreibe den Namen:\na) Der Tag nach Montag → ___\nb) Der Tag vor Sonntag → ___\nc) Der Tag zwischen Mittwoch und Freitag → ___\nd) Der Tag nach Freitag → ___\ne) Der Tag vor Mittwoch → ___\nf) Der erste Schultag der Woche ist meistens der ___.",
   "Rechne mit dem Kalender:\na) Heute ist Montag. Welcher Tag ist in 3 Tagen? → ___\nb) Heute ist Mittwoch. Welcher Tag ist in 2 Tagen? → ___\nc) Heute ist Freitag. Welcher Tag war vor 2 Tagen? → ___\nd) Heute ist Dienstag. Welcher Tag ist in 7 Tagen? → ___\ne) Heute ist Sonntag. Welcher Tag ist in 4 Tagen? → ___\nf) Heute ist Donnerstag. Welcher Tag war gestern? → ___",
   "Wie viele Wochen und Tage?\na) 10 Tage = 1 Woche und ___ Tage\nb) 16 Tage = 2 Wochen und ___ Tage\nc) 20 Tage = ___ Wochen und ___ Tage\nd) 9 Tage = 1 Woche und ___ Tage\ne) 25 Tage = ___ Wochen und ___ Tage\nf) 30 Tage = ___ Wochen und ___ Tage"
  ],
  "structured": [
   {
    "title": "Wie viele...?",
    "items": [
     {
      "parts": [
       "Eine Woche hat ",
       " Tage."
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "Ein Jahr hat ",
       " Monate."
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "Ein Jahr hat ",
       " Tage (kein Schaltjahr)."
      ],
      "blanks": [
       {
        "answer": "365"
       }
      ]
     },
     {
      "parts": [
       "Zwei Wochen haben ",
       " Tage."
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "Ein Tag hat ",
       " Stunden."
      ],
      "blanks": [
       {
        "answer": "24"
       }
      ]
     },
     {
      "parts": [
       "Drei Wochen haben ",
       " Tage."
      ],
      "blanks": [
       {
        "answer": "21"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Monat ist gemeint? Schreibe den Namen:",
    "items": [
     {
      "parts": [
       "Der erste Monat im Jahr → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Januar"
       }
      ]
     },
     {
      "parts": [
       "Der letzte Monat im Jahr → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dezember"
       }
      ]
     },
     {
      "parts": [
       "Der Monat nach März → ",
       ""
      ],
      "blanks": [
       {
        "answer": "April"
       }
      ]
     },
     {
      "parts": [
       "Der Monat vor August → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Juli"
       }
      ]
     },
     {
      "parts": [
       "Der Monat zwischen Mai und Juli → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Juni"
       }
      ]
     },
     {
      "parts": [
       "Der Monat nach September → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Oktober"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Tage hat der Monat?",
    "items": [
     {
      "parts": [
       "Januar → ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "31"
       }
      ]
     },
     {
      "parts": [
       "April → ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "Juni → ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "September → ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "November → ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "Dezember → ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "31"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Wochentag ist gemeint? Schreibe den Namen:",
    "items": [
     {
      "parts": [
       "Der Tag nach Montag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dienstag"
       }
      ]
     },
     {
      "parts": [
       "Der Tag vor Sonntag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Samstag"
       }
      ]
     },
     {
      "parts": [
       "Der Tag zwischen Mittwoch und Freitag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Donnerstag"
       }
      ]
     },
     {
      "parts": [
       "Der Tag nach Freitag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Samstag"
       }
      ]
     },
     {
      "parts": [
       "Der Tag vor Mittwoch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dienstag"
       }
      ]
     },
     {
      "parts": [
       "Der erste Schultag der Woche ist meistens der ",
       "."
      ],
      "blanks": [
       {
        "answer": "Montag"
       }
      ]
     }
    ]
   },
   {
    "title": "Rechne mit dem Kalender:",
    "items": [
     {
      "parts": [
       "Heute ist Montag. Welcher Tag ist in 3 Tagen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Donnerstag"
       }
      ]
     },
     {
      "parts": [
       "Heute ist Mittwoch. Welcher Tag ist in 2 Tagen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freitag"
       }
      ]
     },
     {
      "parts": [
       "Heute ist Freitag. Welcher Tag war vor 2 Tagen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mittwoch"
       }
      ]
     },
     {
      "parts": [
       "Heute ist Dienstag. Welcher Tag ist in 7 Tagen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dienstag"
       }
      ]
     },
     {
      "parts": [
       "Heute ist Sonntag. Welcher Tag ist in 4 Tagen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Donnerstag"
       }
      ]
     },
     {
      "parts": [
       "Heute ist Donnerstag. Welcher Tag war gestern? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mittwoch"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Wochen und Tage?",
    "items": [
     {
      "parts": [
       "10 Tage = 1 Woche und ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "16 Tage = 2 Wochen und ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "20 Tage = ",
       " Wochen und ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "2"
       },
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "9 Tage = 1 Woche und ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "25 Tage = ",
       " Wochen und ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "3"
       },
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "30 Tage = ",
       " Wochen und ",
       " Tage"
      ],
      "blanks": [
       {
        "answer": "4"
       },
       {
        "answer": "2"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-90"
 },
 {
  "s": "Mathe",
  "g": 3,
  "topic": "Schriftlich addieren",
  "tasks": [
   "Addiere schriftlich:\na) 345 + 278 = ___\nb) 456 + 387 = ___\nc) 529 + 164 = ___\nd) 638 + 295 = ___\ne) 247 + 486 = ___\nf) 375 + 458 = ___",
   "Addiere schriftlich mit Übertrag:\na) 567 + 389 = ___\nb) 678 + 245 = ___\nc) 489 + 376 = ___\nd) 754 + 168 = ___\ne) 396 + 457 = ___\nf) 825 + 197 = ___",
   "Addiere drei Zahlen schriftlich:\na) 123 + 245 + 367 = ___\nb) 214 + 132 + 408 = ___\nc) 305 + 276 + 119 = ___\nd) 156 + 287 + 345 = ___\ne) 222 + 333 + 444 = ___\nf) 178 + 269 + 354 = ___",
   "Ergänze die fehlende Zahl:\na) 345 + ___ = 623\nb) 456 + ___ = 843\nc) 529 + ___ = 693\nd) 638 + ___ = 933\ne) 247 + ___ = 733\nf) 375 + ___ = 833",
   "Finde den Fehler: Die Aufgabe wurde falsch gerechnet. Schreibe das richtige Ergebnis:\na) 345 + 278 = 613 → richtig: ___\nb) 456 + 387 = 833 → richtig: ___\nc) 529 + 164 = 683 → richtig: ___\nd) 638 + 295 = 923 → richtig: ___\ne) 247 + 486 = 723 → richtig: ___\nf) 375 + 458 = 823 → richtig: ___",
   "Sachaufgaben:\na) In einer Schule sind 368 Kinder, in einer anderen 457 Kinder. Wie viele Kinder sind es zusammen? → ___\nb) Ein Händler verkauft am Montag 245 kg Äpfel und am Dienstag 378 kg. Wie viel kg sind es zusammen? → ___\nc) Eine Bücherei hat 486 Bücher und bekommt 257 neue. Wie viele Bücher hat sie jetzt? → ___\nd) Bei einem Fest kommen am Samstag 534 Besucher und am Sonntag 389. Wie viele Besucher sind es zusammen? → ___\ne) Ein Zug fährt 276 km und dann noch 348 km. Wie viele km fährt er insgesamt? → ___\nf) In einem Kino sitzen 195 Erwachsene und 287 Kinder. Wie viele Personen sind es zusammen? → ___"
  ],
  "structured": [
   {
    "title": "Addiere schriftlich:",
    "items": [
     {
      "parts": [
       "345 + 278 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "623"
       }
      ]
     },
     {
      "parts": [
       "456 + 387 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "843"
       }
      ]
     },
     {
      "parts": [
       "529 + 164 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "693"
       }
      ]
     },
     {
      "parts": [
       "638 + 295 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "933"
       }
      ]
     },
     {
      "parts": [
       "247 + 486 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "733"
       }
      ]
     },
     {
      "parts": [
       "375 + 458 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "833"
       }
      ]
     }
    ]
   },
   {
    "title": "Addiere schriftlich mit Übertrag:",
    "items": [
     {
      "parts": [
       "567 + 389 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "956"
       }
      ]
     },
     {
      "parts": [
       "678 + 245 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "923"
       }
      ]
     },
     {
      "parts": [
       "489 + 376 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "865"
       }
      ]
     },
     {
      "parts": [
       "754 + 168 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "922"
       }
      ]
     },
     {
      "parts": [
       "396 + 457 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "853"
       }
      ]
     },
     {
      "parts": [
       "825 + 197 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "1022"
       }
      ]
     }
    ]
   },
   {
    "title": "Addiere drei Zahlen schriftlich:",
    "items": [
     {
      "parts": [
       "123 + 245 + 367 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "735"
       }
      ]
     },
     {
      "parts": [
       "214 + 132 + 408 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "754"
       }
      ]
     },
     {
      "parts": [
       "305 + 276 + 119 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "700"
       }
      ]
     },
     {
      "parts": [
       "156 + 287 + 345 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "788"
       }
      ]
     },
     {
      "parts": [
       "222 + 333 + 444 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "999"
       }
      ]
     },
     {
      "parts": [
       "178 + 269 + 354 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "801"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze die fehlende Zahl:",
    "items": [
     {
      "parts": [
       "345 + ",
       " = 623"
      ],
      "blanks": [
       {
        "answer": "278"
       }
      ]
     },
     {
      "parts": [
       "456 + ",
       " = 843"
      ],
      "blanks": [
       {
        "answer": "387"
       }
      ]
     },
     {
      "parts": [
       "529 + ",
       " = 693"
      ],
      "blanks": [
       {
        "answer": "164"
       }
      ]
     },
     {
      "parts": [
       "638 + ",
       " = 933"
      ],
      "blanks": [
       {
        "answer": "295"
       }
      ]
     },
     {
      "parts": [
       "247 + ",
       " = 733"
      ],
      "blanks": [
       {
        "answer": "486"
       }
      ]
     },
     {
      "parts": [
       "375 + ",
       " = 833"
      ],
      "blanks": [
       {
        "answer": "458"
       }
      ]
     }
    ]
   },
   {
    "title": "Finde den Fehler: Die Aufgabe wurde falsch gerechnet. Schreibe das richtige Ergebnis:",
    "items": [
     {
      "parts": [
       "345 + 278 = 613 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "623"
       }
      ]
     },
     {
      "parts": [
       "456 + 387 = 833 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "843"
       }
      ]
     },
     {
      "parts": [
       "529 + 164 = 683 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "693"
       }
      ]
     },
     {
      "parts": [
       "638 + 295 = 923 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "933"
       }
      ]
     },
     {
      "parts": [
       "247 + 486 = 723 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "733"
       }
      ]
     },
     {
      "parts": [
       "375 + 458 = 823 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "833"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben:",
    "items": [
     {
      "parts": [
       "In einer Schule sind 368 Kinder, in einer anderen 457 Kinder. Wie viele Kinder sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "825"
       }
      ]
     },
     {
      "parts": [
       "Ein Händler verkauft am Montag 245 kg Äpfel und am Dienstag 378 kg. Wie viel kg sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "623"
       }
      ]
     },
     {
      "parts": [
       "Eine Bücherei hat 486 Bücher und bekommt 257 neue. Wie viele Bücher hat sie jetzt? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "743"
       }
      ]
     },
     {
      "parts": [
       "Bei einem Fest kommen am Samstag 534 Besucher und am Sonntag 389. Wie viele Besucher sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "923"
       }
      ]
     },
     {
      "parts": [
       "Ein Zug fährt 276 km und dann noch 348 km. Wie viele km fährt er insgesamt? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "624"
       }
      ]
     },
     {
      "parts": [
       "In einem Kino sitzen 195 Erwachsene und 287 Kinder. Wie viele Personen sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "482"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-91"
 },
 {
  "s": "Mathe",
  "g": 3,
  "topic": "Schriftlich subtrahieren",
  "tasks": [
   "Subtrahiere schriftlich:\na) 623 − 278 = ___\nb) 843 − 387 = ___\nc) 693 − 164 = ___\nd) 933 − 295 = ___\ne) 733 − 486 = ___\nf) 833 − 458 = ___",
   "Subtrahiere schriftlich mit Entbündeln:\na) 502 − 267 = ___\nb) 704 − 358 = ___\nc) 600 − 345 = ___\nd) 801 − 476 = ___\ne) 903 − 589 = ___\nf) 405 − 178 = ___",
   "Ergänze die fehlende Zahl:\na) 623 − ___ = 345\nb) 843 − ___ = 456\nc) 693 − ___ = 529\nd) 933 − ___ = 638\ne) 733 − ___ = 247\nf) 833 − ___ = 375",
   "Mache die Probe mit der Umkehraufgabe: Ergänze:\na) 623 − 278 = 345, Probe: 345 + ___ = 623\nb) 843 − 387 = 456, Probe: 456 + ___ = 843\nc) 693 − 164 = 529, Probe: 529 + ___ = 693\nd) 933 − 295 = 638, Probe: 638 + ___ = 933\ne) 733 − 486 = 247, Probe: 247 + ___ = 733\nf) 502 − 267 = 235, Probe: 235 + ___ = 502",
   "Finde den Fehler: Schreibe das richtige Ergebnis:\na) 623 − 278 = 355 → richtig: ___\nb) 502 − 267 = 245 → richtig: ___\nc) 704 − 358 = 356 → richtig: ___\nd) 600 − 345 = 265 → richtig: ___\ne) 801 − 476 = 335 → richtig: ___\nf) 405 − 178 = 237 → richtig: ___",
   "Sachaufgaben:\na) In einem Bus sind 452 Plätze, 278 sind besetzt. Wie viele Plätze sind frei? → ___\nb) Ein Buch hat 320 Seiten. Mia hat schon 145 Seiten gelesen. Wie viele Seiten muss sie noch lesen? → ___\nc) Ein Händler hat 750 kg Kartoffeln und verkauft 386 kg. Wie viel kg bleiben übrig? → ___\nd) Ein Schwimmbad hatte im Mai 604 Besucher, im Juni 189 Besucher weniger. Wie viele Besucher waren es im Juni? → ___\ne) Lena spart für ein Fahrrad, das 299 € kostet. Sie hat schon 176 €. Wie viel fehlt noch? → ___ €\nf) Ein Baum ist 512 Jahre alt, ein anderer ist 347 Jahre alt. Wie viele Jahre älter ist der erste Baum? → ___"
  ],
  "structured": [
   {
    "title": "Subtrahiere schriftlich:",
    "items": [
     {
      "parts": [
       "623 − 278 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "345"
       }
      ]
     },
     {
      "parts": [
       "843 − 387 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "456"
       }
      ]
     },
     {
      "parts": [
       "693 − 164 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "529"
       }
      ]
     },
     {
      "parts": [
       "933 − 295 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "638"
       }
      ]
     },
     {
      "parts": [
       "733 − 486 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "247"
       }
      ]
     },
     {
      "parts": [
       "833 − 458 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "375"
       }
      ]
     }
    ]
   },
   {
    "title": "Subtrahiere schriftlich mit Entbündeln:",
    "items": [
     {
      "parts": [
       "502 − 267 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "235"
       }
      ]
     },
     {
      "parts": [
       "704 − 358 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "346"
       }
      ]
     },
     {
      "parts": [
       "600 − 345 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "255"
       }
      ]
     },
     {
      "parts": [
       "801 − 476 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "325"
       }
      ]
     },
     {
      "parts": [
       "903 − 589 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "314"
       }
      ]
     },
     {
      "parts": [
       "405 − 178 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "227"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze die fehlende Zahl:",
    "items": [
     {
      "parts": [
       "623 − ",
       " = 345"
      ],
      "blanks": [
       {
        "answer": "278"
       }
      ]
     },
     {
      "parts": [
       "843 − ",
       " = 456"
      ],
      "blanks": [
       {
        "answer": "387"
       }
      ]
     },
     {
      "parts": [
       "693 − ",
       " = 529"
      ],
      "blanks": [
       {
        "answer": "164"
       }
      ]
     },
     {
      "parts": [
       "933 − ",
       " = 638"
      ],
      "blanks": [
       {
        "answer": "295"
       }
      ]
     },
     {
      "parts": [
       "733 − ",
       " = 247"
      ],
      "blanks": [
       {
        "answer": "486"
       }
      ]
     },
     {
      "parts": [
       "833 − ",
       " = 375"
      ],
      "blanks": [
       {
        "answer": "458"
       }
      ]
     }
    ]
   },
   {
    "title": "Mache die Probe mit der Umkehraufgabe: Ergänze:",
    "items": [
     {
      "parts": [
       "623 − 278 = 345, Probe: 345 + ",
       " = 623"
      ],
      "blanks": [
       {
        "answer": "278"
       }
      ]
     },
     {
      "parts": [
       "843 − 387 = 456, Probe: 456 + ",
       " = 843"
      ],
      "blanks": [
       {
        "answer": "387"
       }
      ]
     },
     {
      "parts": [
       "693 − 164 = 529, Probe: 529 + ",
       " = 693"
      ],
      "blanks": [
       {
        "answer": "164"
       }
      ]
     },
     {
      "parts": [
       "933 − 295 = 638, Probe: 638 + ",
       " = 933"
      ],
      "blanks": [
       {
        "answer": "295"
       }
      ]
     },
     {
      "parts": [
       "733 − 486 = 247, Probe: 247 + ",
       " = 733"
      ],
      "blanks": [
       {
        "answer": "486"
       }
      ]
     },
     {
      "parts": [
       "502 − 267 = 235, Probe: 235 + ",
       " = 502"
      ],
      "blanks": [
       {
        "answer": "267"
       }
      ]
     }
    ]
   },
   {
    "title": "Finde den Fehler: Schreibe das richtige Ergebnis:",
    "items": [
     {
      "parts": [
       "623 − 278 = 355 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "345"
       }
      ]
     },
     {
      "parts": [
       "502 − 267 = 245 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "235"
       }
      ]
     },
     {
      "parts": [
       "704 − 358 = 356 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "346"
       }
      ]
     },
     {
      "parts": [
       "600 − 345 = 265 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "255"
       }
      ]
     },
     {
      "parts": [
       "801 − 476 = 335 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "325"
       }
      ]
     },
     {
      "parts": [
       "405 − 178 = 237 → richtig: ",
       ""
      ],
      "blanks": [
       {
        "answer": "227"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben:",
    "items": [
     {
      "parts": [
       "In einem Bus sind 452 Plätze, 278 sind besetzt. Wie viele Plätze sind frei? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "174"
       }
      ]
     },
     {
      "parts": [
       "Ein Buch hat 320 Seiten. Mia hat schon 145 Seiten gelesen. Wie viele Seiten muss sie noch lesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "175"
       }
      ]
     },
     {
      "parts": [
       "Ein Händler hat 750 kg Kartoffeln und verkauft 386 kg. Wie viel kg bleiben übrig? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "364"
       }
      ]
     },
     {
      "parts": [
       "Ein Schwimmbad hatte im Mai 604 Besucher, im Juni 189 Besucher weniger. Wie viele Besucher waren es im Juni? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "415"
       }
      ]
     },
     {
      "parts": [
       "Lena spart für ein Fahrrad, das 299 € kostet. Sie hat schon 176 €. Wie viel fehlt noch? → ",
       " €"
      ],
      "blanks": [
       {
        "answer": "123"
       }
      ]
     },
     {
      "parts": [
       "Ein Baum ist 512 Jahre alt, ein anderer ist 347 Jahre alt. Wie viele Jahre älter ist der erste Baum? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "165"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-92"
 },
 {
  "s": "Mathe",
  "g": 3,
  "topic": "Römische Zahlen",
  "tasks": [
   "Schreibe als römische Zahl:\na) 1 → ___\nb) 5 → ___\nc) 10 → ___\nd) 50 → ___\ne) 100 → ___\nf) 4 → ___\ng) 9 → ___\nh) 6 → ___",
   "Schreibe als normale Zahl:\na) III → ___\nb) VII → ___\nc) XII → ___\nd) XV → ___\ne) XX → ___\nf) IX → ___\ng) IV → ___\nh) XI → ___",
   "Schreibe als römische Zahl:\na) 14 → ___\nb) 19 → ___\nc) 24 → ___\nd) 30 → ___\ne) 40 → ___\nf) 29 → ___",
   "Schreibe als normale Zahl:\na) XIV → ___\nb) XIX → ___\nc) XXIV → ___\nd) XXX → ___\ne) XL → ___\nf) XXIX → ___",
   "Ordne die römischen Zahlen, beginne mit der kleinsten:\na) VII, III, V → ___, ___, ___\nb) XII, IX, X → ___, ___, ___\nc) XX, XV, XVIII → ___, ___, ___\nd) IV, VI, II → ___, ___, ___\ne) XXX, XXV, XIV → ___, ___, ___\nf) XI, VIII, XIII → ___, ___, ___",
   "Römische Zahlen im Alltag:\na) Auf einer alten Uhr steht III. Welche Zahl ist das? → ___\nb) Auf einem Denkmal steht XII. Welche Zahl ist das? → ___\nc) Ein Buch hat das Kapitel IX. Welches Kapitel ist das? → ___\nd) Ein König heißt Ludwig XIV. Welche Zahl ist das? → ___\ne) Auf einem Schild steht das Jahr in römischen Zahlen: XX. Welche Zahl ist das? → ___\nf) Welche römische Zahl steht für 50? → ___"
  ],
  "structured": [
   {
    "title": "Schreibe als römische Zahl:",
    "items": [
     {
      "parts": [
       "1 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I"
       }
      ]
     },
     {
      "parts": [
       "5 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "V"
       }
      ]
     },
     {
      "parts": [
       "10 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "X"
       }
      ]
     },
     {
      "parts": [
       "50 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "L"
       }
      ]
     },
     {
      "parts": [
       "100 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "C"
       }
      ]
     },
     {
      "parts": [
       "4 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "IV"
       }
      ]
     },
     {
      "parts": [
       "9 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "IX"
       }
      ]
     },
     {
      "parts": [
       "6 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "VI"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe als normale Zahl:",
    "items": [
     {
      "parts": [
       "III → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "VII → ",
       ""
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "XII → ",
       ""
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "XV → ",
       ""
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "XX → ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "IX → ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "IV → ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "XI → ",
       ""
      ],
      "blanks": [
       {
        "answer": "11"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe als römische Zahl:",
    "items": [
     {
      "parts": [
       "14 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "XIV"
       }
      ]
     },
     {
      "parts": [
       "19 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "XIX"
       }
      ]
     },
     {
      "parts": [
       "24 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "XXIV"
       }
      ]
     },
     {
      "parts": [
       "30 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "XXX"
       }
      ]
     },
     {
      "parts": [
       "40 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "XL"
       }
      ]
     },
     {
      "parts": [
       "29 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "XXIX"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe als normale Zahl:",
    "items": [
     {
      "parts": [
       "XIV → ",
       ""
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "XIX → ",
       ""
      ],
      "blanks": [
       {
        "answer": "19"
       }
      ]
     },
     {
      "parts": [
       "XXIV → ",
       ""
      ],
      "blanks": [
       {
        "answer": "24"
       }
      ]
     },
     {
      "parts": [
       "XXX → ",
       ""
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "XL → ",
       ""
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     },
     {
      "parts": [
       "XXIX → ",
       ""
      ],
      "blanks": [
       {
        "answer": "29"
       }
      ]
     }
    ]
   },
   {
    "title": "Ordne die römischen Zahlen, beginne mit der kleinsten:",
    "items": [
     {
      "parts": [
       "VII, III, V → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "III"
       },
       {
        "answer": "V"
       },
       {
        "answer": "VII"
       }
      ]
     },
     {
      "parts": [
       "XII, IX, X → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "IX"
       },
       {
        "answer": "X"
       },
       {
        "answer": "XII"
       }
      ]
     },
     {
      "parts": [
       "XX, XV, XVIII → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "XV"
       },
       {
        "answer": "XVIII"
       },
       {
        "answer": "XX"
       }
      ]
     },
     {
      "parts": [
       "IV, VI, II → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "II"
       },
       {
        "answer": "IV"
       },
       {
        "answer": "VI"
       }
      ]
     },
     {
      "parts": [
       "XXX, XXV, XIV → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "XIV"
       },
       {
        "answer": "XXV"
       },
       {
        "answer": "XXX"
       }
      ]
     },
     {
      "parts": [
       "XI, VIII, XIII → ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "VIII"
       },
       {
        "answer": "XI"
       },
       {
        "answer": "XIII"
       }
      ]
     }
    ]
   },
   {
    "title": "Römische Zahlen im Alltag:",
    "items": [
     {
      "parts": [
       "Auf einer alten Uhr steht III. Welche Zahl ist das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Auf einem Denkmal steht XII. Welche Zahl ist das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "Ein Buch hat das Kapitel IX. Welches Kapitel ist das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "Ein König heißt Ludwig XIV. Welche Zahl ist das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     },
     {
      "parts": [
       "Auf einem Schild steht das Jahr in römischen Zahlen: XX. Welche Zahl ist das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "Welche römische Zahl steht für 50? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "L"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-93"
 },
 {
  "s": "Mathe",
  "g": 3,
  "topic": "Zeitspannen berechnen",
  "tasks": [
   "Wie viele Minuten?\na) 1 Stunde = ___ Minuten\nb) 2 Stunden = ___ Minuten\nc) Eine halbe Stunde = ___ Minuten\nd) Eine Viertelstunde = ___ Minuten\ne) Eine Dreiviertelstunde = ___ Minuten\nf) 3 Stunden = ___ Minuten",
   "Wie lange dauert es?\na) Von 8:00 Uhr bis 8:30 Uhr → ___ Minuten\nb) Von 9:15 Uhr bis 10:00 Uhr → ___ Minuten\nc) Von 10:00 Uhr bis 11:00 Uhr → ___ Minuten\nd) Von 14:30 Uhr bis 15:15 Uhr → ___ Minuten\ne) Von 7:45 Uhr bis 8:00 Uhr → ___ Minuten\nf) Von 16:00 Uhr bis 17:30 Uhr → ___ Minuten",
   "Wie spät ist es dann? Schreibe z. B. 9:30:\na) Es ist 8:00 Uhr. In 45 Minuten ist es ___ Uhr.\nb) Es ist 9:15 Uhr. In 30 Minuten ist es ___ Uhr.\nc) Es ist 10:30 Uhr. In 1 Stunde ist es ___ Uhr.\nd) Es ist 13:45 Uhr. In 15 Minuten ist es ___ Uhr.\ne) Es ist 15:20 Uhr. In 25 Minuten ist es ___ Uhr.\nf) Es ist 17:50 Uhr. In 20 Minuten ist es ___ Uhr.",
   "Wann hat es begonnen? Schreibe z. B. 9:30:\na) Ein Film endet um 16:00 Uhr und dauert 90 Minuten. Er begann um ___ Uhr.\nb) Der Unterricht endet um 12:15 Uhr und dauert 45 Minuten. Er begann um ___ Uhr.\nc) Ein Zug kommt um 10:00 Uhr an und fährt 30 Minuten. Er fuhr um ___ Uhr ab.\nd) Das Training endet um 18:30 Uhr und dauert 1 Stunde. Es begann um ___ Uhr.\ne) Die Pause endet um 10:00 Uhr und dauert 20 Minuten. Sie begann um ___ Uhr.\nf) Ein Kuchen ist um 15:45 Uhr fertig und backt 30 Minuten. Er kam um ___ Uhr in den Ofen.",
   "Wandle um:\na) 90 Minuten = ___ Stunde und ___ Minuten\nb) 75 Minuten = ___ Stunde und ___ Minuten\nc) 150 Minuten = ___ Stunden und ___ Minuten\nd) 1 Stunde 20 Minuten = ___ Minuten\ne) 2 Stunden 15 Minuten = ___ Minuten\nf) 100 Minuten = ___ Stunde und ___ Minuten",
   "Sachaufgaben zu Zeitspannen:\na) Der Unterricht beginnt um 8:00 Uhr und endet um 11:30 Uhr. Wie viele Minuten dauert er? → ___ Minuten\nb) Lena liest von 15:00 Uhr bis 15:40 Uhr. Wie viele Minuten liest sie? → ___ Minuten\nc) Ein Film beginnt um 19:30 Uhr und dauert 1 Stunde 45 Minuten. Wann endet er? → ___ Uhr\nd) Tim fährt um 7:20 Uhr los und ist nach 25 Minuten in der Schule. Wann kommt er an? → ___ Uhr\ne) Das Schwimmtraining dauert von 16:15 Uhr bis 17:30 Uhr. Wie lange dauert es? → ___ Minuten\nf) Eine Busfahrt beginnt um 9:45 Uhr und dauert 2 Stunden. Wann ist der Bus am Ziel? → ___ Uhr"
  ],
  "structured": [
   {
    "title": "Wie viele Minuten?",
    "items": [
     {
      "parts": [
       "1 Stunde = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     },
     {
      "parts": [
       "2 Stunden = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "120"
       }
      ]
     },
     {
      "parts": [
       "Eine halbe Stunde = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "Eine Viertelstunde = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "Eine Dreiviertelstunde = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "45"
       }
      ]
     },
     {
      "parts": [
       "3 Stunden = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "180"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie lange dauert es?",
    "items": [
     {
      "parts": [
       "Von 8:00 Uhr bis 8:30 Uhr → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "Von 9:15 Uhr bis 10:00 Uhr → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "45"
       }
      ]
     },
     {
      "parts": [
       "Von 10:00 Uhr bis 11:00 Uhr → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "60"
       }
      ]
     },
     {
      "parts": [
       "Von 14:30 Uhr bis 15:15 Uhr → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "45"
       }
      ]
     },
     {
      "parts": [
       "Von 7:45 Uhr bis 8:00 Uhr → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "Von 16:00 Uhr bis 17:30 Uhr → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "90"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie spät ist es dann? Schreibe z. B. 9:30:",
    "items": [
     {
      "parts": [
       "Es ist 8:00 Uhr. In 45 Minuten ist es ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "8:45"
       }
      ]
     },
     {
      "parts": [
       "Es ist 9:15 Uhr. In 30 Minuten ist es ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "9:45"
       }
      ]
     },
     {
      "parts": [
       "Es ist 10:30 Uhr. In 1 Stunde ist es ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "11:30"
       }
      ]
     },
     {
      "parts": [
       "Es ist 13:45 Uhr. In 15 Minuten ist es ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "14:00"
       }
      ]
     },
     {
      "parts": [
       "Es ist 15:20 Uhr. In 25 Minuten ist es ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "15:45"
       }
      ]
     },
     {
      "parts": [
       "Es ist 17:50 Uhr. In 20 Minuten ist es ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "18:10"
       }
      ]
     }
    ]
   },
   {
    "title": "Wann hat es begonnen? Schreibe z. B. 9:30:",
    "items": [
     {
      "parts": [
       "Ein Film endet um 16:00 Uhr und dauert 90 Minuten. Er begann um ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "14:30"
       }
      ]
     },
     {
      "parts": [
       "Der Unterricht endet um 12:15 Uhr und dauert 45 Minuten. Er begann um ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "11:30"
       }
      ]
     },
     {
      "parts": [
       "Ein Zug kommt um 10:00 Uhr an und fährt 30 Minuten. Er fuhr um ",
       " Uhr ab."
      ],
      "blanks": [
       {
        "answer": "9:30"
       }
      ]
     },
     {
      "parts": [
       "Das Training endet um 18:30 Uhr und dauert 1 Stunde. Es begann um ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "17:30"
       }
      ]
     },
     {
      "parts": [
       "Die Pause endet um 10:00 Uhr und dauert 20 Minuten. Sie begann um ",
       " Uhr."
      ],
      "blanks": [
       {
        "answer": "9:40"
       }
      ]
     },
     {
      "parts": [
       "Ein Kuchen ist um 15:45 Uhr fertig und backt 30 Minuten. Er kam um ",
       " Uhr in den Ofen."
      ],
      "blanks": [
       {
        "answer": "15:15"
       }
      ]
     }
    ]
   },
   {
    "title": "Wandle um:",
    "items": [
     {
      "parts": [
       "90 Minuten = ",
       " Stunde und ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "1"
       },
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "75 Minuten = ",
       " Stunde und ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "1"
       },
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "150 Minuten = ",
       " Stunden und ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "2"
       },
       {
        "answer": "30"
       }
      ]
     },
     {
      "parts": [
       "1 Stunde 20 Minuten = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "80"
       }
      ]
     },
     {
      "parts": [
       "2 Stunden 15 Minuten = ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "135"
       }
      ]
     },
     {
      "parts": [
       "100 Minuten = ",
       " Stunde und ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "1"
       },
       {
        "answer": "40"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben zu Zeitspannen:",
    "items": [
     {
      "parts": [
       "Der Unterricht beginnt um 8:00 Uhr und endet um 11:30 Uhr. Wie viele Minuten dauert er? → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "210"
       }
      ]
     },
     {
      "parts": [
       "Lena liest von 15:00 Uhr bis 15:40 Uhr. Wie viele Minuten liest sie? → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "40"
       }
      ]
     },
     {
      "parts": [
       "Ein Film beginnt um 19:30 Uhr und dauert 1 Stunde 45 Minuten. Wann endet er? → ",
       " Uhr"
      ],
      "blanks": [
       {
        "answer": "21:15"
       }
      ]
     },
     {
      "parts": [
       "Tim fährt um 7:20 Uhr los und ist nach 25 Minuten in der Schule. Wann kommt er an? → ",
       " Uhr"
      ],
      "blanks": [
       {
        "answer": "7:45"
       }
      ]
     },
     {
      "parts": [
       "Das Schwimmtraining dauert von 16:15 Uhr bis 17:30 Uhr. Wie lange dauert es? → ",
       " Minuten"
      ],
      "blanks": [
       {
        "answer": "75"
       }
      ]
     },
     {
      "parts": [
       "Eine Busfahrt beginnt um 9:45 Uhr und dauert 2 Stunden. Wann ist der Bus am Ziel? → ",
       " Uhr"
      ],
      "blanks": [
       {
        "answer": "11:45"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-94"
 },
 {
  "s": "Mathe",
  "g": 3,
  "topic": "Körper: Würfel, Quader, Kugel, Zylinder, Kegel und Pyramide",
  "tasks": [
   "Wie viele...?\na) Ein Würfel hat ___ Flächen.\nb) Ein Würfel hat ___ Ecken.\nc) Ein Würfel hat ___ Kanten.\nd) Ein Quader hat ___ Flächen.\ne) Ein Quader hat ___ Ecken.\nf) Ein Quader hat ___ Kanten.",
   "Welcher Körper ist gemeint? Schreibe den Namen:\na) Der Körper ist rund und kann in alle Richtungen rollen. → ___\nb) Der Körper hat 6 gleich große quadratische Flächen. → ___\nc) Der Körper hat 6 Flächen, die nicht alle gleich groß sind, z. B. eine Schuhschachtel. → ___\nd) Der Körper hat zwei kreisförmige Flächen und kann rollen, z. B. eine Getränkedose. → ___\ne) Der Körper hat eine Spitze und eine kreisförmige Grundfläche, z. B. eine Eiswaffel. → ___\nf) Der Körper hat eine quadratische Grundfläche und dreieckige Seitenflächen, die in einer Spitze zusammenlaufen. → ___",
   "Welcher Gegenstand hat diese Form? Schreibe Würfel, Quader, Kugel oder Zylinder:\na) Ein Spielwürfel → ___\nb) Ein Fußball → ___\nc) Eine Schuhschachtel → ___\nd) Eine Getränkedose → ___\ne) Eine Orange → ___\nf) Ein Buch → ___",
   "Kann der Körper rollen? Schreibe ja oder nein:\na) Kugel → ___\nb) Würfel → ___\nc) Zylinder → ___\nd) Quader → ___\ne) Kegel → ___\nf) Pyramide → ___",
   "Würfelgebäude zählen:\na) Ein Würfelgebäude besteht aus 2 Reihen mit je 3 Würfeln in einer Schicht. Wie viele Würfel sind es? → ___\nb) Ein Würfelgebäude hat 2 Schichten mit je 4 Würfeln. Wie viele Würfel sind es? → ___\nc) Ein Würfelgebäude hat 3 Schichten mit je 3 Würfeln. Wie viele Würfel sind es? → ___\nd) Ein großer Würfel besteht aus 2 · 2 · 2 kleinen Würfeln. Wie viele kleine Würfel sind es? → ___\ne) Ein großer Würfel besteht aus 3 · 3 · 3 kleinen Würfeln. Wie viele kleine Würfel sind es? → ___\nf) Ein Würfelgebäude hat 2 Reihen mit je 5 Würfeln in einer Schicht. Wie viele Würfel sind es? → ___",
   "Wahr oder falsch? Schreibe w oder f:\na) Ein Würfel hat 6 Ecken. → ___\nb) Eine Kugel hat keine Ecken. → ___\nc) Ein Quader hat 12 Kanten. → ___\nd) Ein Zylinder hat 8 Ecken. → ___\ne) Ein Würfel hat 12 Kanten. → ___\nf) Eine Pyramide hat eine Spitze. → ___"
  ],
  "structured": [
   {
    "title": "Wie viele...?",
    "items": [
     {
      "parts": [
       "Ein Würfel hat ",
       " Flächen."
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Ein Würfel hat ",
       " Ecken."
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Ein Würfel hat ",
       " Kanten."
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "Ein Quader hat ",
       " Flächen."
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Ein Quader hat ",
       " Ecken."
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Ein Quader hat ",
       " Kanten."
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Körper ist gemeint? Schreibe den Namen:",
    "items": [
     {
      "parts": [
       "Der Körper ist rund und kann in alle Richtungen rollen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kugel"
       }
      ]
     },
     {
      "parts": [
       "Der Körper hat 6 gleich große quadratische Flächen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Würfel"
       }
      ]
     },
     {
      "parts": [
       "Der Körper hat 6 Flächen, die nicht alle gleich groß sind, z. B. eine Schuhschachtel. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Quader"
       }
      ]
     },
     {
      "parts": [
       "Der Körper hat zwei kreisförmige Flächen und kann rollen, z. B. eine Getränkedose. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zylinder"
       }
      ]
     },
     {
      "parts": [
       "Der Körper hat eine Spitze und eine kreisförmige Grundfläche, z. B. eine Eiswaffel. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kegel"
       }
      ]
     },
     {
      "parts": [
       "Der Körper hat eine quadratische Grundfläche und dreieckige Seitenflächen, die in einer Spitze zusammenlaufen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pyramide"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Gegenstand hat diese Form? Schreibe Würfel, Quader, Kugel oder Zylinder:",
    "items": [
     {
      "parts": [
       "Ein Spielwürfel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Würfel"
       }
      ]
     },
     {
      "parts": [
       "Ein Fußball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kugel"
       }
      ]
     },
     {
      "parts": [
       "Eine Schuhschachtel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Quader"
       }
      ]
     },
     {
      "parts": [
       "Eine Getränkedose → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zylinder"
       }
      ]
     },
     {
      "parts": [
       "Eine Orange → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kugel"
       }
      ]
     },
     {
      "parts": [
       "Ein Buch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Quader"
       }
      ]
     }
    ]
   },
   {
    "title": "Kann der Körper rollen? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Kugel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Würfel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Zylinder → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Quader → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Kegel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Pyramide → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Würfelgebäude zählen:",
    "items": [
     {
      "parts": [
       "Ein Würfelgebäude besteht aus 2 Reihen mit je 3 Würfeln in einer Schicht. Wie viele Würfel sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Ein Würfelgebäude hat 2 Schichten mit je 4 Würfeln. Wie viele Würfel sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Ein Würfelgebäude hat 3 Schichten mit je 3 Würfeln. Wie viele Würfel sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       }
      ]
     },
     {
      "parts": [
       "Ein großer Würfel besteht aus 2 · 2 · 2 kleinen Würfeln. Wie viele kleine Würfel sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "Ein großer Würfel besteht aus 3 · 3 · 3 kleinen Würfeln. Wie viele kleine Würfel sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "27"
       }
      ]
     },
     {
      "parts": [
       "Ein Würfelgebäude hat 2 Reihen mit je 5 Würfeln in einer Schicht. Wie viele Würfel sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     }
    ]
   },
   {
    "title": "Wahr oder falsch? Schreibe w oder f:",
    "items": [
     {
      "parts": [
       "Ein Würfel hat 6 Ecken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     },
     {
      "parts": [
       "Eine Kugel hat keine Ecken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Ein Quader hat 12 Kanten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Ein Zylinder hat 8 Ecken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "f"
       }
      ]
     },
     {
      "parts": [
       "Ein Würfel hat 12 Kanten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     },
     {
      "parts": [
       "Eine Pyramide hat eine Spitze. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "w"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-95"
 },
 {
  "s": "Mathe",
  "g": 4,
  "topic": "Schriftlich addieren und subtrahieren im Millionenraum",
  "tasks": [
   "Addiere schriftlich:\na) 345.678 + 278.456 = ___\nb) 456.789 + 387.654 = ___\nc) 529.341 + 164.879 = ___\nd) 638.295 + 295.748 = ___\ne) 247.863 + 486.579 = ___\nf) 375.482 + 458.639 = ___",
   "Subtrahiere schriftlich:\na) 624.134 − 278.456 = ___\nb) 844.443 − 387.654 = ___\nc) 694.220 − 164.879 = ___\nd) 934.043 − 295.748 = ___\ne) 734.442 − 486.579 = ___\nf) 834.121 − 458.639 = ___",
   "Ergänze die fehlende Zahl:\na) 345.678 + ___ = 624.134\nb) 456.789 + ___ = 844.443\nc) 529.341 + ___ = 694.220\nd) 624.134 − ___ = 345.678\ne) 844.443 − ___ = 456.789\nf) 694.220 − ___ = 529.341",
   "Überschlage zuerst und rechne dann genau:\na) 123.456 + 234.567 ≈ ___ (auf Tausender gerundet), genau: ___\nb) 345.210 + 456.890 ≈ ___ (auf Tausender gerundet), genau: ___\nc) 512.340 + 287.650 ≈ ___ (auf Tausender gerundet), genau: ___\nd) 678.900 − 234.500 ≈ ___ (auf Tausender gerundet), genau: ___\ne) 845.670 − 123.450 ≈ ___ (auf Tausender gerundet), genau: ___\nf) 999.990 − 456.780 ≈ ___ (auf Tausender gerundet), genau: ___",
   "Mache die Probe: Ergänze:\na) 624.134 − 278.456 = 345.678, Probe: 345.678 + ___ = 624.134\nb) 844.443 − 387.654 = 456.789, Probe: 456.789 + ___ = 844.443\nc) 694.220 − 164.879 = 529.341, Probe: 529.341 + ___ = 694.220\nd) 934.043 − 295.748 = 638.295, Probe: 638.295 + ___ = 934.043\ne) 734.442 − 486.579 = 247.863, Probe: 247.863 + ___ = 734.442\nf) 834.121 − 458.639 = 375.482, Probe: 375.482 + ___ = 834.121",
   "Sachaufgaben:\na) In einer Stadt leben 245678 Menschen, in einer anderen 178945. Wie viele Menschen leben in beiden Städten zusammen? → ___\nb) Ein Stadion hat 75000 Plätze. 58642 Plätze sind besetzt. Wie viele Plätze sind frei? → ___\nc) Eine Firma verkauft im ersten Halbjahr 345678 Geräte und im zweiten Halbjahr 412345 Geräte. Wie viele Geräte sind es insgesamt? → ___\nd) Ein Land hat 1234567 Einwohner. 234567 ziehen weg. Wie viele Einwohner bleiben? → ___\ne) Ein Buchverlag druckt 456789 Bücher und verkauft 398765. Wie viele Bücher bleiben übrig? → ___\nf) Zwei Wälder haben zusammen 500000 Bäume. Ein Wald hat 234567 Bäume. Wie viele Bäume hat der andere? → ___"
  ],
  "structured": [
   {
    "title": "Addiere schriftlich:",
    "items": [
     {
      "parts": [
       "345.678 + 278.456 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "624134"
       }
      ]
     },
     {
      "parts": [
       "456.789 + 387.654 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "844443"
       }
      ]
     },
     {
      "parts": [
       "529.341 + 164.879 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "694220"
       }
      ]
     },
     {
      "parts": [
       "638.295 + 295.748 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "934043"
       }
      ]
     },
     {
      "parts": [
       "247.863 + 486.579 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "734442"
       }
      ]
     },
     {
      "parts": [
       "375.482 + 458.639 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "834121"
       }
      ]
     }
    ]
   },
   {
    "title": "Subtrahiere schriftlich:",
    "items": [
     {
      "parts": [
       "624.134 − 278.456 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "345678"
       }
      ]
     },
     {
      "parts": [
       "844.443 − 387.654 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "456789"
       }
      ]
     },
     {
      "parts": [
       "694.220 − 164.879 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "529341"
       }
      ]
     },
     {
      "parts": [
       "934.043 − 295.748 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "638295"
       }
      ]
     },
     {
      "parts": [
       "734.442 − 486.579 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "247863"
       }
      ]
     },
     {
      "parts": [
       "834.121 − 458.639 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "375482"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze die fehlende Zahl:",
    "items": [
     {
      "parts": [
       "345.678 + ",
       " = 624.134"
      ],
      "blanks": [
       {
        "answer": "278456"
       }
      ]
     },
     {
      "parts": [
       "456.789 + ",
       " = 844.443"
      ],
      "blanks": [
       {
        "answer": "387654"
       }
      ]
     },
     {
      "parts": [
       "529.341 + ",
       " = 694.220"
      ],
      "blanks": [
       {
        "answer": "164879"
       }
      ]
     },
     {
      "parts": [
       "624.134 − ",
       " = 345.678"
      ],
      "blanks": [
       {
        "answer": "278456"
       }
      ]
     },
     {
      "parts": [
       "844.443 − ",
       " = 456.789"
      ],
      "blanks": [
       {
        "answer": "387654"
       }
      ]
     },
     {
      "parts": [
       "694.220 − ",
       " = 529.341"
      ],
      "blanks": [
       {
        "answer": "164879"
       }
      ]
     }
    ]
   },
   {
    "title": "Überschlage zuerst und rechne dann genau:",
    "items": [
     {
      "parts": [
       "123.456 + 234.567 ≈ ",
       " (auf Tausender gerundet), genau: ",
       ""
      ],
      "blanks": [
       {
        "answer": "358000"
       },
       {
        "answer": "358023"
       }
      ]
     },
     {
      "parts": [
       "345.210 + 456.890 ≈ ",
       " (auf Tausender gerundet), genau: ",
       ""
      ],
      "blanks": [
       {
        "answer": "802000"
       },
       {
        "answer": "802100"
       }
      ]
     },
     {
      "parts": [
       "512.340 + 287.650 ≈ ",
       " (auf Tausender gerundet), genau: ",
       ""
      ],
      "blanks": [
       {
        "answer": "800000"
       },
       {
        "answer": "799990"
       }
      ]
     },
     {
      "parts": [
       "678.900 − 234.500 ≈ ",
       " (auf Tausender gerundet), genau: ",
       ""
      ],
      "blanks": [
       {
        "answer": "444000"
       },
       {
        "answer": "444400"
       }
      ]
     },
     {
      "parts": [
       "845.670 − 123.450 ≈ ",
       " (auf Tausender gerundet), genau: ",
       ""
      ],
      "blanks": [
       {
        "answer": "723000"
       },
       {
        "answer": "722220"
       }
      ]
     },
     {
      "parts": [
       "999.990 − 456.780 ≈ ",
       " (auf Tausender gerundet), genau: ",
       ""
      ],
      "blanks": [
       {
        "answer": "543000"
       },
       {
        "answer": "543210"
       }
      ]
     }
    ]
   },
   {
    "title": "Mache die Probe: Ergänze:",
    "items": [
     {
      "parts": [
       "624.134 − 278.456 = 345.678, Probe: 345.678 + ",
       " = 624.134"
      ],
      "blanks": [
       {
        "answer": "278456"
       }
      ]
     },
     {
      "parts": [
       "844.443 − 387.654 = 456.789, Probe: 456.789 + ",
       " = 844.443"
      ],
      "blanks": [
       {
        "answer": "387654"
       }
      ]
     },
     {
      "parts": [
       "694.220 − 164.879 = 529.341, Probe: 529.341 + ",
       " = 694.220"
      ],
      "blanks": [
       {
        "answer": "164879"
       }
      ]
     },
     {
      "parts": [
       "934.043 − 295.748 = 638.295, Probe: 638.295 + ",
       " = 934.043"
      ],
      "blanks": [
       {
        "answer": "295748"
       }
      ]
     },
     {
      "parts": [
       "734.442 − 486.579 = 247.863, Probe: 247.863 + ",
       " = 734.442"
      ],
      "blanks": [
       {
        "answer": "486579"
       }
      ]
     },
     {
      "parts": [
       "834.121 − 458.639 = 375.482, Probe: 375.482 + ",
       " = 834.121"
      ],
      "blanks": [
       {
        "answer": "458639"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben:",
    "items": [
     {
      "parts": [
       "In einer Stadt leben 245678 Menschen, in einer anderen 178945. Wie viele Menschen leben in beiden Städten zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "424623"
       }
      ]
     },
     {
      "parts": [
       "Ein Stadion hat 75000 Plätze. 58642 Plätze sind besetzt. Wie viele Plätze sind frei? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "16358"
       }
      ]
     },
     {
      "parts": [
       "Eine Firma verkauft im ersten Halbjahr 345678 Geräte und im zweiten Halbjahr 412345 Geräte. Wie viele Geräte sind es insgesamt? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "758023"
       }
      ]
     },
     {
      "parts": [
       "Ein Land hat 1234567 Einwohner. 234567 ziehen weg. Wie viele Einwohner bleiben? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1000000"
       }
      ]
     },
     {
      "parts": [
       "Ein Buchverlag druckt 456789 Bücher und verkauft 398765. Wie viele Bücher bleiben übrig? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "58024"
       }
      ]
     },
     {
      "parts": [
       "Zwei Wälder haben zusammen 500000 Bäume. Ein Wald hat 234567 Bäume. Wie viele Bäume hat der andere? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "265433"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-96"
 },
 {
  "s": "Mathe",
  "g": 4,
  "topic": "Schriftlich multiplizieren",
  "tasks": [
   "Multipliziere schriftlich mit einer einstelligen Zahl:\na) 234 · 3 = ___\nb) 456 · 4 = ___\nc) 1234 · 5 = ___\nd) 2345 · 6 = ___\ne) 3456 · 7 = ___\nf) 4567 · 8 = ___",
   "Multipliziere schriftlich mit einer zweistelligen Zahl:\na) 234 · 12 = ___\nb) 345 · 23 = ___\nc) 456 · 34 = ___\nd) 123 · 45 = ___\ne) 567 · 21 = ___\nf) 678 · 32 = ___",
   "Multipliziere mit Zehnerzahlen:\na) 234 · 10 = ___\nb) 456 · 20 = ___\nc) 123 · 30 = ___\nd) 345 · 40 = ___\ne) 567 · 50 = ___\nf) 678 · 60 = ___",
   "Ergänze den fehlenden Faktor:\na) 234 · ___ = 702\nb) 456 · ___ = 1824\nc) 1234 · ___ = 6170\nd) 234 · ___ = 2808\ne) 345 · ___ = 7935\nf) 456 · ___ = 15504",
   "Überschlage die Malaufgabe (runde auf Hunderter bzw. Zehner):\na) 312 · 4 ≈ ___ (312 ≈ 300)\nb) 489 · 3 ≈ ___ (489 ≈ 500)\nc) 705 · 6 ≈ ___ (705 ≈ 700)\nd) 212 · 19 ≈ ___ (212 ≈ 200, 19 ≈ 20)\ne) 398 · 31 ≈ ___ (398 ≈ 400, 31 ≈ 30)\nf) 97 · 52 ≈ ___ (97 ≈ 100, 52 ≈ 50)",
   "Sachaufgaben:\na) In einem Kino gibt es 24 Reihen mit je 36 Plätzen. Wie viele Plätze sind es? → ___\nb) Ein Karton enthält 48 Bücher. Wie viele Bücher sind in 25 Kartons? → ___\nc) Eine Schule bestellt 32 Klassensätze mit je 28 Heften. Wie viele Hefte sind das? → ___\nd) Ein Zug hat 12 Wagen mit je 86 Sitzplätzen. Wie viele Sitzplätze sind es? → ___\ne) Ein Bauer pflanzt 45 Reihen mit je 64 Apfelbäumen. Wie viele Bäume sind es? → ___\nf) Für ein Fest werden 15 Kisten mit je 125 Bechern geliefert. Wie viele Becher sind es? → ___"
  ],
  "structured": [
   {
    "title": "Multipliziere schriftlich mit einer einstelligen Zahl:",
    "items": [
     {
      "parts": [
       "234 · 3 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "702"
       }
      ]
     },
     {
      "parts": [
       "456 · 4 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "1824"
       }
      ]
     },
     {
      "parts": [
       "1234 · 5 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "6170"
       }
      ]
     },
     {
      "parts": [
       "2345 · 6 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "14070"
       }
      ]
     },
     {
      "parts": [
       "3456 · 7 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "24192"
       }
      ]
     },
     {
      "parts": [
       "4567 · 8 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "36536"
       }
      ]
     }
    ]
   },
   {
    "title": "Multipliziere schriftlich mit einer zweistelligen Zahl:",
    "items": [
     {
      "parts": [
       "234 · 12 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "2808"
       }
      ]
     },
     {
      "parts": [
       "345 · 23 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "7935"
       }
      ]
     },
     {
      "parts": [
       "456 · 34 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "15504"
       }
      ]
     },
     {
      "parts": [
       "123 · 45 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "5535"
       }
      ]
     },
     {
      "parts": [
       "567 · 21 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "11907"
       }
      ]
     },
     {
      "parts": [
       "678 · 32 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "21696"
       }
      ]
     }
    ]
   },
   {
    "title": "Multipliziere mit Zehnerzahlen:",
    "items": [
     {
      "parts": [
       "234 · 10 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "2340"
       }
      ]
     },
     {
      "parts": [
       "456 · 20 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "9120"
       }
      ]
     },
     {
      "parts": [
       "123 · 30 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "3690"
       }
      ]
     },
     {
      "parts": [
       "345 · 40 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "13800"
       }
      ]
     },
     {
      "parts": [
       "567 · 50 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "28350"
       }
      ]
     },
     {
      "parts": [
       "678 · 60 = ",
       ""
      ],
      "blanks": [
       {
        "answer": "40680"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze den fehlenden Faktor:",
    "items": [
     {
      "parts": [
       "234 · ",
       " = 702"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "456 · ",
       " = 1824"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "1234 · ",
       " = 6170"
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "234 · ",
       " = 2808"
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "345 · ",
       " = 7935"
      ],
      "blanks": [
       {
        "answer": "23"
       }
      ]
     },
     {
      "parts": [
       "456 · ",
       " = 15504"
      ],
      "blanks": [
       {
        "answer": "34"
       }
      ]
     }
    ]
   },
   {
    "title": "Überschlage die Malaufgabe (runde auf Hunderter bzw. Zehner):",
    "items": [
     {
      "parts": [
       "312 · 4 ≈ ",
       " (312 ≈ 300)"
      ],
      "blanks": [
       {
        "answer": "1200"
       }
      ]
     },
     {
      "parts": [
       "489 · 3 ≈ ",
       " (489 ≈ 500)"
      ],
      "blanks": [
       {
        "answer": "1500"
       }
      ]
     },
     {
      "parts": [
       "705 · 6 ≈ ",
       " (705 ≈ 700)"
      ],
      "blanks": [
       {
        "answer": "4200"
       }
      ]
     },
     {
      "parts": [
       "212 · 19 ≈ ",
       " (212 ≈ 200, 19 ≈ 20)"
      ],
      "blanks": [
       {
        "answer": "4000"
       }
      ]
     },
     {
      "parts": [
       "398 · 31 ≈ ",
       " (398 ≈ 400, 31 ≈ 30)"
      ],
      "blanks": [
       {
        "answer": "12000"
       }
      ]
     },
     {
      "parts": [
       "97 · 52 ≈ ",
       " (97 ≈ 100, 52 ≈ 50)"
      ],
      "blanks": [
       {
        "answer": "5000"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben:",
    "items": [
     {
      "parts": [
       "In einem Kino gibt es 24 Reihen mit je 36 Plätzen. Wie viele Plätze sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "864"
       }
      ]
     },
     {
      "parts": [
       "Ein Karton enthält 48 Bücher. Wie viele Bücher sind in 25 Kartons? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1200"
       }
      ]
     },
     {
      "parts": [
       "Eine Schule bestellt 32 Klassensätze mit je 28 Heften. Wie viele Hefte sind das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "896"
       }
      ]
     },
     {
      "parts": [
       "Ein Zug hat 12 Wagen mit je 86 Sitzplätzen. Wie viele Sitzplätze sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1032"
       }
      ]
     },
     {
      "parts": [
       "Ein Bauer pflanzt 45 Reihen mit je 64 Apfelbäumen. Wie viele Bäume sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2880"
       }
      ]
     },
     {
      "parts": [
       "Für ein Fest werden 15 Kisten mit je 125 Bechern geliefert. Wie viele Becher sind es? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1875"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-97"
 },
 {
  "s": "Mathe",
  "g": 4,
  "topic": "Kommazahlen: Euro und Cent rechnen",
  "tasks": [
   "Schreibe in Euro mit Komma:\na) 3 € und 50 ct = ___ €\nb) 12 € und 5 ct = ___ €\nc) 7 € und 99 ct = ___ €\nd) 0 € und 45 ct = ___ €\ne) 25 € und 10 ct = ___ €\nf) 100 € und 1 ct = ___ €",
   "Addiere die Geldbeträge (mit Komma):\na) 3,50 € + 2,75 € = ___ €\nb) 12,40 € + 5,60 € = ___ €\nc) 7,99 € + 3,01 € = ___ €\nd) 0,45 € + 0,55 € = ___ €\ne) 25,10 € + 14,90 € = ___ €\nf) 8,35 € + 6,48 € = ___ €",
   "Subtrahiere die Geldbeträge (mit Komma):\na) 10,00 € − 3,50 € = ___ €\nb) 20,00 € − 12,40 € = ___ €\nc) 15,50 € − 7,99 € = ___ €\nd) 5,00 € − 0,45 € = ___ €\ne) 50,00 € − 25,10 € = ___ €\nf) 30,00 € − 8,35 € = ___ €",
   "Multipliziere Geldbeträge (mit Komma):\na) 3 · 1,50 € = ___ €\nb) 4 · 2,25 € = ___ €\nc) 5 · 0,80 € = ___ €\nd) 6 · 3,50 € = ___ €\ne) 2 · 12,99 € = ___ €\nf) 7 · 1,20 € = ___ €",
   "Vergleiche die Geldbeträge. Setze <, > oder = ein:\na) 3,50 € ___ 3,05 €\nb) 12,40 € ___ 12,45 €\nc) 7,90 € ___ 7,9 €\nd) 0,45 € ___ 0,54 €\ne) 25,10 € ___ 25,01 €\nf) 8,30 € ___ 8,3 €",
   "Sachaufgaben mit Kommazahlen:\na) Ein Buch kostet 12,95 €. Du bezahlst mit 20 €. Wie viel bekommst du zurück? → ___ € (mit Komma)\nb) Ein Eis kostet 1,80 €. Wie viel kosten 4 Eis? → ___ € (mit Komma)\nc) Lena kauft einen Stift für 2,49 € und ein Heft für 1,75 €. Wie viel bezahlt sie? → ___ € (mit Komma)\nd) Tom hat 50 € und kauft Schuhe für 34,99 €. Wie viel Geld hat er noch? → ___ € (mit Komma)\ne) Ein Liter Milch kostet 1,19 €. Wie viel kosten 3 Liter? → ___ € (mit Komma)\nf) Mia spart 3 Wochen lang je 4,50 €. Wie viel hat sie gespart? → ___ € (mit Komma)"
  ],
  "structured": [
   {
    "title": "Schreibe in Euro mit Komma:",
    "items": [
     {
      "parts": [
       "3 € und 50 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "3,50"
       }
      ]
     },
     {
      "parts": [
       "12 € und 5 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "12,05"
       }
      ]
     },
     {
      "parts": [
       "7 € und 99 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "7,99"
       }
      ]
     },
     {
      "parts": [
       "0 € und 45 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "0,45"
       }
      ]
     },
     {
      "parts": [
       "25 € und 10 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "25,10"
       }
      ]
     },
     {
      "parts": [
       "100 € und 1 ct = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "100,01"
       }
      ]
     }
    ]
   },
   {
    "title": "Addiere die Geldbeträge (mit Komma):",
    "items": [
     {
      "parts": [
       "3,50 € + 2,75 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "6,25"
       }
      ]
     },
     {
      "parts": [
       "12,40 € + 5,60 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "18,00"
       }
      ]
     },
     {
      "parts": [
       "7,99 € + 3,01 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "11,00"
       }
      ]
     },
     {
      "parts": [
       "0,45 € + 0,55 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "1,00"
       }
      ]
     },
     {
      "parts": [
       "25,10 € + 14,90 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "40,00"
       }
      ]
     },
     {
      "parts": [
       "8,35 € + 6,48 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "14,83"
       }
      ]
     }
    ]
   },
   {
    "title": "Subtrahiere die Geldbeträge (mit Komma):",
    "items": [
     {
      "parts": [
       "10,00 € − 3,50 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "6,50"
       }
      ]
     },
     {
      "parts": [
       "20,00 € − 12,40 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "7,60"
       }
      ]
     },
     {
      "parts": [
       "15,50 € − 7,99 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "7,51"
       }
      ]
     },
     {
      "parts": [
       "5,00 € − 0,45 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4,55"
       }
      ]
     },
     {
      "parts": [
       "50,00 € − 25,10 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "24,90"
       }
      ]
     },
     {
      "parts": [
       "30,00 € − 8,35 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "21,65"
       }
      ]
     }
    ]
   },
   {
    "title": "Multipliziere Geldbeträge (mit Komma):",
    "items": [
     {
      "parts": [
       "3 · 1,50 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4,50"
       }
      ]
     },
     {
      "parts": [
       "4 · 2,25 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "9,00"
       }
      ]
     },
     {
      "parts": [
       "5 · 0,80 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "4,00"
       }
      ]
     },
     {
      "parts": [
       "6 · 3,50 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "21,00"
       }
      ]
     },
     {
      "parts": [
       "2 · 12,99 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "25,98"
       }
      ]
     },
     {
      "parts": [
       "7 · 1,20 € = ",
       " €"
      ],
      "blanks": [
       {
        "answer": "8,40"
       }
      ]
     }
    ]
   },
   {
    "title": "Vergleiche die Geldbeträge. Setze <, > oder = ein:",
    "items": [
     {
      "parts": [
       "3,50 € ",
       " 3,05 €"
      ],
      "blanks": [
       {
        "answer": ">"
       }
      ]
     },
     {
      "parts": [
       "12,40 € ",
       " 12,45 €"
      ],
      "blanks": [
       {
        "answer": "<"
       }
      ]
     },
     {
      "parts": [
       "7,90 € ",
       " 7,9 €"
      ],
      "blanks": [
       {
        "answer": "="
       }
      ]
     },
     {
      "parts": [
       "0,45 € ",
       " 0,54 €"
      ],
      "blanks": [
       {
        "answer": "<"
       }
      ]
     },
     {
      "parts": [
       "25,10 € ",
       " 25,01 €"
      ],
      "blanks": [
       {
        "answer": ">"
       }
      ]
     },
     {
      "parts": [
       "8,30 € ",
       " 8,3 €"
      ],
      "blanks": [
       {
        "answer": "="
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben mit Kommazahlen:",
    "items": [
     {
      "parts": [
       "Ein Buch kostet 12,95 €. Du bezahlst mit 20 €. Wie viel bekommst du zurück? → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "7,05"
       }
      ]
     },
     {
      "parts": [
       "Ein Eis kostet 1,80 €. Wie viel kosten 4 Eis? → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "7,20"
       }
      ]
     },
     {
      "parts": [
       "Lena kauft einen Stift für 2,49 € und ein Heft für 1,75 €. Wie viel bezahlt sie? → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "4,24"
       }
      ]
     },
     {
      "parts": [
       "Tom hat 50 € und kauft Schuhe für 34,99 €. Wie viel Geld hat er noch? → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "15,01"
       }
      ]
     },
     {
      "parts": [
       "Ein Liter Milch kostet 1,19 €. Wie viel kosten 3 Liter? → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "3,57"
       }
      ]
     },
     {
      "parts": [
       "Mia spart 3 Wochen lang je 4,50 €. Wie viel hat sie gespart? → ",
       " € (mit Komma)"
      ],
      "blanks": [
       {
        "answer": "13,50"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-98"
 },
 {
  "s": "Mathe",
  "g": 4,
  "topic": "Teilbarkeitsregeln",
  "tasks": [
   "Ist die Zahl durch 2 teilbar? Schreibe ja oder nein:\na) 34 → ___\nb) 57 → ___\nc) 128 → ___\nd) 245 → ___\ne) 360 → ___\nf) 999 → ___",
   "Ist die Zahl durch 5 teilbar? Schreibe ja oder nein:\na) 35 → ___\nb) 42 → ___\nc) 120 → ___\nd) 255 → ___\ne) 301 → ___\nf) 470 → ___",
   "Ist die Zahl durch 10 teilbar? Schreibe ja oder nein:\na) 50 → ___\nb) 75 → ___\nc) 130 → ___\nd) 205 → ___\ne) 400 → ___\nf) 990 → ___",
   "Quersumme und Teilbarkeit durch 3: Rechne die Quersumme und entscheide (ja/nein):\na) 123 → Quersumme ___, durch 3 teilbar: ___\nb) 124 → Quersumme ___, durch 3 teilbar: ___\nc) 252 → Quersumme ___, durch 3 teilbar: ___\nd) 341 → Quersumme ___, durch 3 teilbar: ___\ne) 567 → Quersumme ___, durch 3 teilbar: ___\nf) 728 → Quersumme ___, durch 3 teilbar: ___",
   "Durch welche der Zahlen 2, 5 und 10 ist die Zahl teilbar? Schreibe alle passenden Zahlen auf, getrennt mit Komma. Wenn keine passt, schreibe keine:\na) 20 → ___\nb) 35 → ___\nc) 44 → ___\nd) 60 → ___\ne) 75 → ___\nf) 81 → ___",
   "Sachaufgaben zur Teilbarkeit:\na) Können 48 Kinder in Zweiergruppen aufgeteilt werden, ohne dass ein Kind übrig bleibt? (ja/nein) → ___\nb) Können 35 Stifte gerecht an 2 Kinder verteilt werden? (ja/nein) → ___\nc) Können 125 Bonbons in Tüten zu je 5 Bonbons ohne Rest verpackt werden? (ja/nein) → ___\nd) Können 240 Eier in Kartons zu je 10 Eiern ohne Rest verpackt werden? (ja/nein) → ___\ne) Können 123 Äpfel gerecht an 3 Kinder verteilt werden? (ja/nein) → ___\nf) Können 100 Kekse gerecht an 3 Kinder verteilt werden? (ja/nein) → ___"
  ],
  "structured": [
   {
    "title": "Ist die Zahl durch 2 teilbar? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "34 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "57 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "128 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "245 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "360 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "999 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Ist die Zahl durch 5 teilbar? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "35 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "42 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "120 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "255 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "301 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "470 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     }
    ]
   },
   {
    "title": "Ist die Zahl durch 10 teilbar? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "50 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "75 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "130 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "205 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "400 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "990 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     }
    ]
   },
   {
    "title": "Quersumme und Teilbarkeit durch 3: Rechne die Quersumme und entscheide (ja/nein):",
    "items": [
     {
      "parts": [
       "123 → Quersumme ",
       ", durch 3 teilbar: ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       },
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "124 → Quersumme ",
       ", durch 3 teilbar: ",
       ""
      ],
      "blanks": [
       {
        "answer": "7"
       },
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "252 → Quersumme ",
       ", durch 3 teilbar: ",
       ""
      ],
      "blanks": [
       {
        "answer": "9"
       },
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "341 → Quersumme ",
       ", durch 3 teilbar: ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       },
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "567 → Quersumme ",
       ", durch 3 teilbar: ",
       ""
      ],
      "blanks": [
       {
        "answer": "18"
       },
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "728 → Quersumme ",
       ", durch 3 teilbar: ",
       ""
      ],
      "blanks": [
       {
        "answer": "17"
       },
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Durch welche der Zahlen 2, 5 und 10 ist die Zahl teilbar? Schreibe alle passenden Zahlen auf, getrennt mit Komma. Wenn keine passt, schreibe keine:",
    "items": [
     {
      "parts": [
       "20 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2, 5, 10"
       }
      ]
     },
     {
      "parts": [
       "35 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "44 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "60 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2, 5, 10"
       }
      ]
     },
     {
      "parts": [
       "75 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "81 → ",
       ""
      ],
      "blanks": [
       {
        "answer": "keine"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben zur Teilbarkeit:",
    "items": [
     {
      "parts": [
       "Können 48 Kinder in Zweiergruppen aufgeteilt werden, ohne dass ein Kind übrig bleibt? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Können 35 Stifte gerecht an 2 Kinder verteilt werden? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Können 125 Bonbons in Tüten zu je 5 Bonbons ohne Rest verpackt werden? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Können 240 Eier in Kartons zu je 10 Eiern ohne Rest verpackt werden? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Können 123 Äpfel gerecht an 3 Kinder verteilt werden? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Können 100 Kekse gerecht an 3 Kinder verteilt werden? (ja/nein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-99"
 },
 {
  "s": "Mathe",
  "g": 4,
  "topic": "Diagramme und Tabellen lesen, Durchschnitt",
  "tasks": [
   "Lies die Tabelle: Bücher, die eine Klasse gelesen hat: Anna 12, Ben 8, Cem 15, Dora 9, Emil 6.\na) Wie viele Bücher hat Cem gelesen? → ___\nb) Wie viele Bücher hat Emil gelesen? → ___\nc) Wer hat die meisten Bücher gelesen? → ___\nd) Wer hat die wenigsten Bücher gelesen? → ___\ne) Wie viele Bücher haben Anna und Ben zusammen gelesen? → ___\nf) Wie viele Bücher mehr hat Anna gelesen als Dora? → ___",
   "Lies das Balkendiagramm: Lieblingsobst der Klasse: Apfel 10 Stimmen, Banane 7 Stimmen, Erdbeere 12 Stimmen, Birne 5 Stimmen.\na) Wie viele Stimmen hat die Erdbeere? → ___\nb) Welches Obst hat die wenigsten Stimmen? → ___\nc) Wie viele Stimmen haben Apfel und Banane zusammen? → ___\nd) Wie viele Stimmen mehr hat die Erdbeere als die Birne? → ___\ne) Wie viele Kinder haben insgesamt abgestimmt? → ___\nf) Welches Obst hat die meisten Stimmen? → ___",
   "Berechne den Durchschnitt:\na) 4, 6, 8 → Durchschnitt ___\nb) 10, 20, 30 → Durchschnitt ___\nc) 5, 7, 9, 11 → Durchschnitt ___\nd) 12, 8, 10 → Durchschnitt ___\ne) 2, 4, 6, 8, 10 → Durchschnitt ___\nf) 15, 25 → Durchschnitt ___",
   "Berechne den Durchschnitt aus der Tabelle (Anna 12, Ben 8, Cem 15, Dora 9, Emil 6 Bücher):\na) Wie viele Bücher haben alle fünf Kinder zusammen gelesen? → ___\nb) Wie viele Bücher hat jedes Kind im Durchschnitt gelesen? → ___\nc) Wie viele Bücher haben Anna, Ben und Cem zusammen gelesen? → ___\nd) Wie viele Bücher haben Dora und Emil zusammen gelesen? → ___\ne) Wie viele Bücher mehr als der Durchschnitt hat Cem gelesen? → ___\nf) Wie viele Bücher weniger als der Durchschnitt hat Emil gelesen? → ___",
   "Strichlisten: Wie viele Striche?\na) |||| ||| → ___\nb) |||| |||| || → ___\nc) |||| |||| |||| → ___\nd) |||| | → ___\ne) |||| |||| |||| ||| → ___\nf) |||| |||| |||| |||| → ___",
   "Sachaufgaben zu Daten:\na) In drei Tagen wurden 12, 15 und 18 km gelaufen. Wie viele km sind es zusammen? → ___\nb) In drei Tagen wurden 12, 15 und 18 km gelaufen. Wie viele km sind es im Durchschnitt pro Tag? → ___\nc) Ein Kind liest in vier Wochen 3, 5, 4 und 8 Bücher. Wie viele Bücher sind es im Durchschnitt pro Woche? → ___\nd) Bei einer Umfrage stimmen 14 Kinder für Fußball und 9 für Schwimmen. Wie viele Kinder mehr stimmen für Fußball? → ___\ne) In einem Diagramm zeigt ein Balken 25 Kinder, ein anderer 17 Kinder. Wie viele Kinder sind es zusammen? → ___\nf) Die Temperaturen an drei Tagen sind 10 °C, 14 °C und 18 °C. Wie hoch ist die Durchschnittstemperatur? → ___ °C"
  ],
  "structured": [
   {
    "title": "Lies die Tabelle: Bücher, die eine Klasse gelesen hat: Anna 12, Ben 8, Cem 15, Dora 9, Emil 6.",
    "items": [
     {
      "parts": [
       "Wie viele Bücher hat Cem gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher hat Emil gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "Wer hat die meisten Bücher gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Cem"
       }
      ]
     },
     {
      "parts": [
       "Wer hat die wenigsten Bücher gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Emil"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher haben Anna und Ben zusammen gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher mehr hat Anna gelesen als Dora? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     }
    ]
   },
   {
    "title": "Lies das Balkendiagramm: Lieblingsobst der Klasse: Apfel 10 Stimmen, Banane 7 Stimmen, Erdbeere 12 Stimmen, Birne 5 Stimmen.",
    "items": [
     {
      "parts": [
       "Wie viele Stimmen hat die Erdbeere? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "Welches Obst hat die wenigsten Stimmen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Birne"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Stimmen haben Apfel und Banane zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "17"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Stimmen mehr hat die Erdbeere als die Birne? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "7"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Kinder haben insgesamt abgestimmt? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "34"
       }
      ]
     },
     {
      "parts": [
       "Welches Obst hat die meisten Stimmen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Erdbeere"
       }
      ]
     }
    ]
   },
   {
    "title": "Berechne den Durchschnitt:",
    "items": [
     {
      "parts": [
       "4, 6, 8 → Durchschnitt ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "10, 20, 30 → Durchschnitt ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     },
     {
      "parts": [
       "5, 7, 9, 11 → Durchschnitt ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "12, 8, 10 → Durchschnitt ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "2, 4, 6, 8, 10 → Durchschnitt ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "15, 25 → Durchschnitt ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     }
    ]
   },
   {
    "title": "Berechne den Durchschnitt aus der Tabelle (Anna 12, Ben 8, Cem 15, Dora 9, Emil 6 Bücher):",
    "items": [
     {
      "parts": [
       "Wie viele Bücher haben alle fünf Kinder zusammen gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "50"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher hat jedes Kind im Durchschnitt gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "10"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher haben Anna, Ben und Cem zusammen gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "35"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher haben Dora und Emil zusammen gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher mehr als der Durchschnitt hat Cem gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "Wie viele Bücher weniger als der Durchschnitt hat Emil gelesen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   },
   {
    "title": "Strichlisten: Wie viele Striche?",
    "items": [
     {
      "parts": [
       "|||| ||| → ",
       ""
      ],
      "blanks": [
       {
        "answer": "8"
       }
      ]
     },
     {
      "parts": [
       "|||| |||| || → ",
       ""
      ],
      "blanks": [
       {
        "answer": "12"
       }
      ]
     },
     {
      "parts": [
       "|||| |||| |||| → ",
       ""
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "|||| | → ",
       ""
      ],
      "blanks": [
       {
        "answer": "6"
       }
      ]
     },
     {
      "parts": [
       "|||| |||| |||| ||| → ",
       ""
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     },
     {
      "parts": [
       "|||| |||| |||| |||| → ",
       ""
      ],
      "blanks": [
       {
        "answer": "20"
       }
      ]
     }
    ]
   },
   {
    "title": "Sachaufgaben zu Daten:",
    "items": [
     {
      "parts": [
       "In drei Tagen wurden 12, 15 und 18 km gelaufen. Wie viele km sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "45"
       }
      ]
     },
     {
      "parts": [
       "In drei Tagen wurden 12, 15 und 18 km gelaufen. Wie viele km sind es im Durchschnitt pro Tag? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "15"
       }
      ]
     },
     {
      "parts": [
       "Ein Kind liest in vier Wochen 3, 5, 4 und 8 Bücher. Wie viele Bücher sind es im Durchschnitt pro Woche? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "Bei einer Umfrage stimmen 14 Kinder für Fußball und 9 für Schwimmen. Wie viele Kinder mehr stimmen für Fußball? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "5"
       }
      ]
     },
     {
      "parts": [
       "In einem Diagramm zeigt ein Balken 25 Kinder, ein anderer 17 Kinder. Wie viele Kinder sind es zusammen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "42"
       }
      ]
     },
     {
      "parts": [
       "Die Temperaturen an drei Tagen sind 10 °C, 14 °C und 18 °C. Wie hoch ist die Durchschnittstemperatur? → ",
       " °C"
      ],
      "blanks": [
       {
        "answer": "14"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-100"
 },
 {
  "s": "Deutsch",
  "g": 1,
  "topic": "Reime finden und bilden",
  "tasks": [
   "Was reimt sich? Schreibe das Reimwort auf:\na) Haus – Maus oder Baum? → ___\nb) Rose – Hose oder Rabe? → ___\nc) Fisch – Tisch oder Frosch? → ___\nd) Hand – Sand oder Hund? → ___\ne) Traum – Baum oder Turm? → ___\nf) Katze – Tatze oder Kerze? → ___\ng) Licht – Gesicht oder Loch? → ___\nh) Nase – Hase oder Nuss? → ___",
   "Reimt es sich? Schreibe ja oder nein:\na) Ball – Fall → ___\nb) Sonne – Mond → ___\nc) Buch – Tuch → ___\nd) Auto – Apfel → ___\ne) Ring – Ding → ___\nf) Blume – Biene → ___\ng) Stern – Kern → ___\nh) Wolke – Wald → ___",
   "Welches Wort passt nicht zu den Reimwörtern? Schreibe es auf:\na) Haus, Maus, Baum, Laus → ___\nb) Hand, Sand, Hund, Wand → ___\nc) Fisch, Tisch, Frosch, frisch → ___\nd) Rose, Hose, Riese, Dose → ___\ne) Licht, Gesicht, Loch, nicht → ___\nf) Ring, Ding, Rang, singen → ___",
   "Ergänze das Reimwort im Vers (wähle das Reimwort):\na) Die kleine Maus wohnt im ___. (Haus / Baum)\nb) Ich sehe einen Stern, den mag ich ___. (gern / gut)\nc) Der Hund ist bunt, er ist ganz ___. (rund / groß)\nd) Auf dem Tisch liegt ein ___. (Fisch / Brot)\ne) Mein Buch liegt im ___. (Tuch / Regal)\nf) Im Sand liegt eine ___. (Hand / Schaufel)",
   "Welches Wort reimt sich auf das erste Wort? Schreibe es auf:\na) Turm: Wurm oder Tor → ___\nb) Kamm: Lamm oder Kinn → ___\nc) Brief: tief oder Brot → ___\nd) Schnee: Klee oder Schuh → ___\ne) Nacht: Acht oder Nuss → ___\nf) Berg: Zwerg oder Birne → ___",
   "Finde das Reimpaar. Schreibe beide Wörter mit einem Komma dazwischen:\na) Sonne, Wanne, Tonne → ___, ___\nb) Kerze, Katze, Tatze → ___, ___\nc) Mond, Mund, Hund → ___, ___\nd) Bein, Baum, Stein → ___, ___\ne) Topf, Tasse, Kopf → ___, ___\nf) Wiese, Rose, Riese → ___, ___"
  ],
  "structured": [
   {
    "title": "Was reimt sich? Schreibe das Reimwort auf:",
    "items": [
     {
      "parts": [
       "Haus – Maus oder Baum? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Maus"
       }
      ]
     },
     {
      "parts": [
       "Rose – Hose oder Rabe? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hose"
       }
      ]
     },
     {
      "parts": [
       "Fisch – Tisch oder Frosch? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tisch"
       }
      ]
     },
     {
      "parts": [
       "Hand – Sand oder Hund? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sand"
       }
      ]
     },
     {
      "parts": [
       "Traum – Baum oder Turm? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum"
       }
      ]
     },
     {
      "parts": [
       "Katze – Tatze oder Kerze? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tatze"
       }
      ]
     },
     {
      "parts": [
       "Licht – Gesicht oder Loch? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Gesicht"
       }
      ]
     },
     {
      "parts": [
       "Nase – Hase oder Nuss? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hase"
       }
      ]
     }
    ]
   },
   {
    "title": "Reimt es sich? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Ball – Fall → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Sonne – Mond → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Buch – Tuch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Auto – Apfel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ring – Ding → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Blume – Biene → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Stern – Kern → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Wolke – Wald → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort passt nicht zu den Reimwörtern? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "Haus, Maus, Baum, Laus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum"
       }
      ]
     },
     {
      "parts": [
       "Hand, Sand, Hund, Wand → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Fisch, Tisch, Frosch, frisch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frosch"
       }
      ]
     },
     {
      "parts": [
       "Rose, Hose, Riese, Dose → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Riese"
       }
      ]
     },
     {
      "parts": [
       "Licht, Gesicht, Loch, nicht → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Loch"
       }
      ]
     },
     {
      "parts": [
       "Ring, Ding, Rang, singen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rang"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze das Reimwort im Vers (wähle das Reimwort):",
    "items": [
     {
      "parts": [
       "Die kleine Maus wohnt im ",
       ". (Haus / Baum)"
      ],
      "blanks": [
       {
        "answer": "Haus"
       }
      ]
     },
     {
      "parts": [
       "Ich sehe einen Stern, den mag ich ",
       ". (gern / gut)"
      ],
      "blanks": [
       {
        "answer": "gern"
       }
      ]
     },
     {
      "parts": [
       "Der Hund ist bunt, er ist ganz ",
       ". (rund / groß)"
      ],
      "blanks": [
       {
        "answer": "rund"
       }
      ]
     },
     {
      "parts": [
       "Auf dem Tisch liegt ein ",
       ". (Fisch / Brot)"
      ],
      "blanks": [
       {
        "answer": "Fisch"
       }
      ]
     },
     {
      "parts": [
       "Mein Buch liegt im ",
       ". (Tuch / Regal)"
      ],
      "blanks": [
       {
        "answer": "Tuch"
       }
      ]
     },
     {
      "parts": [
       "Im Sand liegt eine ",
       ". (Hand / Schaufel)"
      ],
      "blanks": [
       {
        "answer": "Hand"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort reimt sich auf das erste Wort? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "Turm: Wurm oder Tor → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wurm"
       }
      ]
     },
     {
      "parts": [
       "Kamm: Lamm oder Kinn → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lamm"
       }
      ]
     },
     {
      "parts": [
       "Brief: tief oder Brot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tief"
       }
      ]
     },
     {
      "parts": [
       "Schnee: Klee oder Schuh → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Klee"
       }
      ]
     },
     {
      "parts": [
       "Nacht: Acht oder Nuss → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Acht"
       }
      ]
     },
     {
      "parts": [
       "Berg: Zwerg oder Birne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zwerg"
       }
      ]
     }
    ]
   },
   {
    "title": "Finde das Reimpaar. Schreibe beide Wörter mit einem Komma dazwischen:",
    "items": [
     {
      "parts": [
       "Sonne, Wanne, Tonne → ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne"
       },
       {
        "answer": "Tonne"
       }
      ]
     },
     {
      "parts": [
       "Kerze, Katze, Tatze → ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze"
       },
       {
        "answer": "Tatze"
       }
      ]
     },
     {
      "parts": [
       "Mond, Mund, Hund → ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mund"
       },
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Bein, Baum, Stein → ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bein"
       },
       {
        "answer": "Stein"
       }
      ]
     },
     {
      "parts": [
       "Topf, Tasse, Kopf → ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Topf"
       },
       {
        "answer": "Kopf"
       }
      ]
     },
     {
      "parts": [
       "Wiese, Rose, Riese → ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wiese"
       },
       {
        "answer": "Riese"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-101"
 },
 {
  "s": "Deutsch",
  "g": 1,
  "topic": "Anlaute und Endlaute hören",
  "tasks": [
   "Mit welchem Laut beginnt das Wort? Schreibe den Buchstaben:\na) Affe → ___\nb) Igel → ___\nc) Ofen → ___\nd) Uhu → ___\ne) Elefant → ___\nf) Mond → ___\ng) Sonne → ___\nh) Lampe → ___",
   "Mit welchem Laut endet das Wort? Schreibe den Buchstaben:\na) Ball → ___\nb) Haus → ___\nc) Baum → ___\nd) Brot → ___\ne) Buch → ___\nf) Berg → ___\ng) Korb → ___\nh) Zug → ___",
   "Beginnen beide Wörter mit demselben Laut? Schreibe ja oder nein:\na) Mond – Maus → ___\nb) Sonne – Lampe → ___\nc) Ball – Baum → ___\nd) Fisch – Vogel → ___\ne) Hund – Katze → ___\nf) Rose – Regen → ___\ng) Tisch – Tasse → ___\nh) Auto – Oma → ___",
   "Welches Wort beginnt mit einem anderen Laut? Schreibe es auf:\na) Maus, Mond, Sonne, Milch → ___\nb) Ball, Buch, Baum, Fisch → ___\nc) Lampe, Licht, Rose, Laus → ___\nd) Tisch, Tasse, Topf, Hund → ___\ne) Katze, Kind, Kuh, Nase → ___\nf) Wolke, Wasser, Wind, Garten → ___",
   "Welches Wort endet mit einem anderen Laut? Schreibe es auf:\na) Ball, Fall, Stall, Haus → ___\nb) Baum, Traum, Raum, Brot → ___\nc) Hund, Mond, Kind, Ball → ___\nd) Haus, Maus, Laus, Buch → ___\ne) Berg, Zwerg, Sarg, Korb → ___\nf) Topf, Kopf, Zopf, Tisch → ___",
   "Welcher Buchstabe fehlt am Anfang? Schreibe ihn groß:\na) _aus (dort wohnen wir) → ___\nb) _onne (scheint am Himmel) → ___\nc) _all (damit spielen wir) → ___\nd) _isch (lebt im Wasser) → ___\ne) _atze (macht miau) → ___\nf) _und (macht wau) → ___"
  ],
  "structured": [
   {
    "title": "Mit welchem Laut beginnt das Wort? Schreibe den Buchstaben:",
    "items": [
     {
      "parts": [
       "Affe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "A"
       }
      ]
     },
     {
      "parts": [
       "Igel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I"
       }
      ]
     },
     {
      "parts": [
       "Ofen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "O"
       }
      ]
     },
     {
      "parts": [
       "Uhu → ",
       ""
      ],
      "blanks": [
       {
        "answer": "U"
       }
      ]
     },
     {
      "parts": [
       "Elefant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "E"
       }
      ]
     },
     {
      "parts": [
       "Mond → ",
       ""
      ],
      "blanks": [
       {
        "answer": "M"
       }
      ]
     },
     {
      "parts": [
       "Sonne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "S"
       }
      ]
     },
     {
      "parts": [
       "Lampe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "L"
       }
      ]
     }
    ]
   },
   {
    "title": "Mit welchem Laut endet das Wort? Schreibe den Buchstaben:",
    "items": [
     {
      "parts": [
       "Ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "l"
       }
      ]
     },
     {
      "parts": [
       "Haus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "s"
       }
      ]
     },
     {
      "parts": [
       "Baum → ",
       ""
      ],
      "blanks": [
       {
        "answer": "m"
       }
      ]
     },
     {
      "parts": [
       "Brot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "t"
       }
      ]
     },
     {
      "parts": [
       "Buch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "h"
       }
      ]
     },
     {
      "parts": [
       "Berg → ",
       ""
      ],
      "blanks": [
       {
        "answer": "g"
       }
      ]
     },
     {
      "parts": [
       "Korb → ",
       ""
      ],
      "blanks": [
       {
        "answer": "b"
       }
      ]
     },
     {
      "parts": [
       "Zug → ",
       ""
      ],
      "blanks": [
       {
        "answer": "g"
       }
      ]
     }
    ]
   },
   {
    "title": "Beginnen beide Wörter mit demselben Laut? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Mond – Maus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Sonne – Lampe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ball – Baum → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Fisch – Vogel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Hund – Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Rose – Regen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Tisch – Tasse → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Auto – Oma → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort beginnt mit einem anderen Laut? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "Maus, Mond, Sonne, Milch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne"
       }
      ]
     },
     {
      "parts": [
       "Ball, Buch, Baum, Fisch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fisch"
       }
      ]
     },
     {
      "parts": [
       "Lampe, Licht, Rose, Laus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rose"
       }
      ]
     },
     {
      "parts": [
       "Tisch, Tasse, Topf, Hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Katze, Kind, Kuh, Nase → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nase"
       }
      ]
     },
     {
      "parts": [
       "Wolke, Wasser, Wind, Garten → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Garten"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort endet mit einem anderen Laut? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "Ball, Fall, Stall, Haus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haus"
       }
      ]
     },
     {
      "parts": [
       "Baum, Traum, Raum, Brot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brot"
       }
      ]
     },
     {
      "parts": [
       "Hund, Mond, Kind, Ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Haus, Maus, Laus, Buch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Buch"
       }
      ]
     },
     {
      "parts": [
       "Berg, Zwerg, Sarg, Korb → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Korb"
       }
      ]
     },
     {
      "parts": [
       "Topf, Kopf, Zopf, Tisch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tisch"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Buchstabe fehlt am Anfang? Schreibe ihn groß:",
    "items": [
     {
      "parts": [
       "_aus (dort wohnen wir) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "H"
       }
      ]
     },
     {
      "parts": [
       "_onne (scheint am Himmel) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "S"
       }
      ]
     },
     {
      "parts": [
       "_all (damit spielen wir) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "B"
       }
      ]
     },
     {
      "parts": [
       "_isch (lebt im Wasser) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "F"
       }
      ]
     },
     {
      "parts": [
       "_atze (macht miau) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "K"
       }
      ]
     },
     {
      "parts": [
       "_und (macht wau) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "H"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-102"
 },
 {
  "s": "Deutsch",
  "g": 1,
  "topic": "Selbstlaute und Mitlaute unterscheiden",
  "tasks": [
   "Ist der Buchstabe ein Selbstlaut (a, e, i, o, u) oder ein Mitlaut? Schreibe Selbstlaut oder Mitlaut:\na) A → ___\nb) M → ___\nc) E → ___\nd) S → ___\ne) O → ___\nf) T → ___\ng) U → ___\nh) L → ___",
   "Wie viele Selbstlaute hat das Wort?\na) Banane → ___\nb) Tomate → ___\nc) Hund → ___\nd) Elefant → ___\ne) Auto → ___\nf) Schokolade → ___\ng) Igel → ___\nh) Blume → ___",
   "Welcher Selbstlaut fehlt? Schreibe ihn ein:\na) H _ nd (Tier) → ___\nb) B _ ll (zum Spielen) → ___\nc) S _ nne → ___\nd) F _ sch → ___\ne) B _ tt (zum Schlafen) → ___\nf) M _ nd (am Himmel) → ___\ng) H _ t (auf dem Kopf) → ___\nh) K _ nd → ___",
   "Schreibe alle Selbstlaute des Wortes heraus (mit Komma getrennt):\na) Banane → ___\nb) Tomate → ___\nc) Elefant → ___\nd) Auto → ___\ne) Igel → ___\nf) Blume → ___\ng) Sonne → ___\nh) Katze → ___",
   "Welches Wort hat nur einen Selbstlaut? Schreibe es auf:\na) Hund, Banane, Tomate → ___\nb) Elefant, Ball, Auto → ___\nc) Blume, Fisch, Katze → ___\nd) Sonne, Mond, Lampe → ___\ne) Brot, Banane, Oma → ___\nf) Lampe, Tisch, Auto → ___",
   "Schreibe den großen Buchstaben zum kleinen:\na) a → ___\nb) e → ___\nc) i → ___\nd) o → ___\ne) u → ___\nf) m → ___\ng) s → ___\nh) t → ___"
  ],
  "structured": [
   {
    "title": "Ist der Buchstabe ein Selbstlaut (a, e, i, o, u) oder ein Mitlaut? Schreibe Selbstlaut oder Mitlaut:",
    "items": [
     {
      "parts": [
       "A → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Selbstlaut"
       }
      ]
     },
     {
      "parts": [
       "M → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mitlaut"
       }
      ]
     },
     {
      "parts": [
       "E → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Selbstlaut"
       }
      ]
     },
     {
      "parts": [
       "S → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mitlaut"
       }
      ]
     },
     {
      "parts": [
       "O → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Selbstlaut"
       }
      ]
     },
     {
      "parts": [
       "T → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mitlaut"
       }
      ]
     },
     {
      "parts": [
       "U → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Selbstlaut"
       }
      ]
     },
     {
      "parts": [
       "L → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mitlaut"
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Selbstlaute hat das Wort?",
    "items": [
     {
      "parts": [
       "Banane → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Tomate → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "Elefant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Auto → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Schokolade → ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Igel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "Blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Selbstlaut fehlt? Schreibe ihn ein:",
    "items": [
     {
      "parts": [
       "H _ nd (Tier) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "u"
       }
      ]
     },
     {
      "parts": [
       "B _ ll (zum Spielen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "S _ nne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "o"
       }
      ]
     },
     {
      "parts": [
       "F _ sch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "i"
       }
      ]
     },
     {
      "parts": [
       "B _ tt (zum Schlafen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "e"
       }
      ]
     },
     {
      "parts": [
       "M _ nd (am Himmel) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "o"
       }
      ]
     },
     {
      "parts": [
       "H _ t (auf dem Kopf) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "u"
       }
      ]
     },
     {
      "parts": [
       "K _ nd → ",
       ""
      ],
      "blanks": [
       {
        "answer": "i"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe alle Selbstlaute des Wortes heraus (mit Komma getrennt):",
    "items": [
     {
      "parts": [
       "Banane → ",
       ""
      ],
      "blanks": [
       {
        "answer": "a, a, e",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Tomate → ",
       ""
      ],
      "blanks": [
       {
        "answer": "o, a, e",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Elefant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "e, e, a",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Auto → ",
       ""
      ],
      "blanks": [
       {
        "answer": "a, u, o",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Igel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "i, e",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "u, e",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Sonne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "o, e",
        "type": "vowels"
       }
      ]
     },
     {
      "parts": [
       "Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "a, e",
        "type": "vowels"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort hat nur einen Selbstlaut? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "Hund, Banane, Tomate → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Elefant, Ball, Auto → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Blume, Fisch, Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fisch"
       }
      ]
     },
     {
      "parts": [
       "Sonne, Mond, Lampe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mond"
       }
      ]
     },
     {
      "parts": [
       "Brot, Banane, Oma → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brot"
       }
      ]
     },
     {
      "parts": [
       "Lampe, Tisch, Auto → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tisch"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den großen Buchstaben zum kleinen:",
    "items": [
     {
      "parts": [
       "a → ",
       ""
      ],
      "blanks": [
       {
        "answer": "A"
       }
      ]
     },
     {
      "parts": [
       "e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "E"
       }
      ]
     },
     {
      "parts": [
       "i → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I"
       }
      ]
     },
     {
      "parts": [
       "o → ",
       ""
      ],
      "blanks": [
       {
        "answer": "O"
       }
      ]
     },
     {
      "parts": [
       "u → ",
       ""
      ],
      "blanks": [
       {
        "answer": "U"
       }
      ]
     },
     {
      "parts": [
       "m → ",
       ""
      ],
      "blanks": [
       {
        "answer": "M"
       }
      ]
     },
     {
      "parts": [
       "s → ",
       ""
      ],
      "blanks": [
       {
        "answer": "S"
       }
      ]
     },
     {
      "parts": [
       "t → ",
       ""
      ],
      "blanks": [
       {
        "answer": "T"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-103"
 },
 {
  "s": "Deutsch",
  "g": 1,
  "topic": "Silben klatschen und Wörter zusammensetzen",
  "tasks": [
   "Wie viele Silben hat das Wort? Klatsche mit:\na) Banane → ___ Silben\nb) Ball → ___ Silben\nc) Tomate → ___ Silben\nd) Schokolade → ___ Silben\ne) Elefant → ___ Silben\nf) Hund → ___ Silben\ng) Ananas → ___ Silben\nh) Katze → ___ Silben",
   "Zerlege in Silben (mit Strich, z. B. Blu-me):\na) Banane → ___\nb) Tomate → ___\nc) Elefant → ___\nd) Schokolade → ___\ne) Ananas → ___\nf) Katze → ___\ng) Blume → ___\nh) Lampe → ___",
   "Setze die Silben zu einem Wort zusammen:\na) Ba – na – ne → ___\nb) To – ma – te → ___\nc) E – le – fant → ___\nd) Scho – ko – la – de → ___\ne) A – na – nas → ___\nf) Ka – nin – chen → ___\ng) Zi – tro – ne → ___\nh) Kar – tof – fel → ___",
   "Setze zwei Wörter zu einem neuen Wort zusammen:\na) Hand + Schuh → ___\nb) Haus + Tür → ___\nc) Apfel + Baum → ___\nd) Sonnen + Blume → ___\ne) Fuß + Ball → ___\nf) Regen + Schirm → ___\ng) Zahn + Bürste → ___\nh) Schnee + Mann → ___",
   "Zerlege das zusammengesetzte Wort in zwei Wörter (mit + dazwischen):\na) Handschuh → ___ + ___\nb) Haustür → ___ + ___\nc) Apfelbaum → ___ + ___\nd) Fußball → ___ + ___\ne) Regenschirm → ___ + ___\nf) Schneemann → ___ + ___\ng) Zahnbürste → ___ + ___\nh) Schulbuch → ___ + ___",
   "Welche Silbe fehlt? Ergänze:\na) Ba – ___ – ne → Banane\nb) To – ma – ___ → Tomate\nc) ___ – le – fant → Elefant\nd) Scho – ko – ___ – de → Schokolade\ne) A – ___ – nas → Ananas\nf) Zi – ___ – ne → Zitrone\ng) Ka – ___ – chen → Kaninchen\nh) Kar – ___ – fel → Kartoffel"
  ],
  "structured": [
   {
    "title": "Wie viele Silben hat das Wort? Klatsche mit:",
    "items": [
     {
      "parts": [
       "Banane → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Ball → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "Tomate → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Schokolade → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     },
     {
      "parts": [
       "Elefant → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Hund → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "Ananas → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "Katze → ",
       " Silben"
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     }
    ]
   },
   {
    "title": "Zerlege in Silben (mit Strich, z. B. Blu-me):",
    "items": [
     {
      "parts": [
       "Banane → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ba-na-ne",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Tomate → ",
       ""
      ],
      "blanks": [
       {
        "answer": "To-ma-te",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Elefant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "E-le-fant",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Schokolade → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Scho-ko-la-de",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Ananas → ",
       ""
      ],
      "blanks": [
       {
        "answer": "A-na-nas",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kat-ze",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blu-me",
        "type": "syllables"
       }
      ]
     },
     {
      "parts": [
       "Lampe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lam-pe",
        "type": "syllables"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze die Silben zu einem Wort zusammen:",
    "items": [
     {
      "parts": [
       "Ba – na – ne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Banane"
       }
      ]
     },
     {
      "parts": [
       "To – ma – te → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tomate"
       }
      ]
     },
     {
      "parts": [
       "E – le – fant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Elefant"
       }
      ]
     },
     {
      "parts": [
       "Scho – ko – la – de → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schokolade"
       }
      ]
     },
     {
      "parts": [
       "A – na – nas → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ananas"
       }
      ]
     },
     {
      "parts": [
       "Ka – nin – chen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kaninchen"
       }
      ]
     },
     {
      "parts": [
       "Zi – tro – ne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zitrone"
       }
      ]
     },
     {
      "parts": [
       "Kar – tof – fel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kartoffel"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze zwei Wörter zu einem neuen Wort zusammen:",
    "items": [
     {
      "parts": [
       "Hand + Schuh → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Handschuh"
       }
      ]
     },
     {
      "parts": [
       "Haus + Tür → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haustür"
       }
      ]
     },
     {
      "parts": [
       "Apfel + Baum → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfelbaum"
       }
      ]
     },
     {
      "parts": [
       "Sonnen + Blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonnenblume"
       }
      ]
     },
     {
      "parts": [
       "Fuß + Ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fußball"
       }
      ]
     },
     {
      "parts": [
       "Regen + Schirm → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regenschirm"
       }
      ]
     },
     {
      "parts": [
       "Zahn + Bürste → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahnbürste"
       }
      ]
     },
     {
      "parts": [
       "Schnee + Mann → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schneemann"
       }
      ]
     }
    ]
   },
   {
    "title": "Zerlege das zusammengesetzte Wort in zwei Wörter (mit + dazwischen):",
    "items": [
     {
      "parts": [
       "Handschuh → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hand"
       },
       {
        "answer": "Schuh"
       }
      ]
     },
     {
      "parts": [
       "Haustür → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haus"
       },
       {
        "answer": "Tür"
       }
      ]
     },
     {
      "parts": [
       "Apfelbaum → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfel"
       },
       {
        "answer": "Baum"
       }
      ]
     },
     {
      "parts": [
       "Fußball → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fuß"
       },
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Regenschirm → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regen"
       },
       {
        "answer": "Schirm"
       }
      ]
     },
     {
      "parts": [
       "Schneemann → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schnee"
       },
       {
        "answer": "Mann"
       }
      ]
     },
     {
      "parts": [
       "Zahnbürste → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahn"
       },
       {
        "answer": "Bürste"
       }
      ]
     },
     {
      "parts": [
       "Schulbuch → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schul"
       },
       {
        "answer": "Buch"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Silbe fehlt? Ergänze:",
    "items": [
     {
      "parts": [
       "Ba – ",
       " – ne → Banane"
      ],
      "blanks": [
       {
        "answer": "na"
       }
      ]
     },
     {
      "parts": [
       "To – ma – ",
       " → Tomate"
      ],
      "blanks": [
       {
        "answer": "te"
       }
      ]
     },
     {
      "parts": [
       "",
       " – le – fant → Elefant"
      ],
      "blanks": [
       {
        "answer": "E"
       }
      ]
     },
     {
      "parts": [
       "Scho – ko – ",
       " – de → Schokolade"
      ],
      "blanks": [
       {
        "answer": "la"
       }
      ]
     },
     {
      "parts": [
       "A – ",
       " – nas → Ananas"
      ],
      "blanks": [
       {
        "answer": "na"
       }
      ]
     },
     {
      "parts": [
       "Zi – ",
       " – ne → Zitrone"
      ],
      "blanks": [
       {
        "answer": "tro"
       }
      ]
     },
     {
      "parts": [
       "Ka – ",
       " – chen → Kaninchen"
      ],
      "blanks": [
       {
        "answer": "nin"
       }
      ]
     },
     {
      "parts": [
       "Kar – ",
       " – fel → Kartoffel"
      ],
      "blanks": [
       {
        "answer": "tof"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-104"
 },
 {
  "s": "Deutsch",
  "g": 1,
  "topic": "Wörter und kurze Sätze lesen",
  "tasks": [
   "Welches Wort passt zum Bild? Schreibe es ab:\na) 🐶 (Hund / Katze) → ___\nb) 🐱 (Hund / Katze) → ___\nc) 🌞 (Sonne / Mond) → ___\nd) 🌙 (Sonne / Mond) → ___\ne) 🐟 (Fisch / Vogel) → ___\nf) 🐦 (Fisch / Vogel) → ___\ng) 🌳 (Baum / Blume) → ___\nh) 🌸 (Baum / Blume) → ___",
   "Lies den Satz. Stimmt er? Schreibe ja oder nein:\na) Ein Fisch kann schwimmen. → ___\nb) Ein Hund kann fliegen. → ___\nc) Die Sonne ist heiß. → ___\nd) Schnee ist warm. → ___\ne) Ein Vogel hat Flügel. → ___\nf) Ein Ball ist eckig. → ___\ng) Im Winter ist es kalt. → ___\nh) Ein Elefant ist klein. → ___",
   "Lies und ergänze das passende Wort (Ball, Buch, Bett, Brot):\na) Ich spiele mit dem ___.\nb) Ich lese ein ___.\nc) Ich schlafe im ___.\nd) Ich esse ein ___.\ne) Der ___ ist rund und springt.\nf) Im ___ stehen viele Geschichten.\ng) Am Abend gehe ich ins ___.\nh) Das ___ ist frisch vom Bäcker.",
   "Welches Wort ist richtig geschrieben? Schreibe es ab:\na) Hunt / Hund → ___\nb) Maus / Maüs → ___\nc) Sonnne / Sonne → ___\nd) Bal / Ball → ___\ne) Kaze / Katze → ___\nf) Fichs / Fisch → ___\ng) Baum / Baumm → ___\nh) Lampe / Lanpe → ___",
   "Ordne die Wörter zu einem Satz. Schreibe den ganzen Satz:\na) spielt. / Der / Hund → ___\nb) scheint. / Sonne / Die → ___\nc) Mia / liest. → ___\nd) ist / Der / rot. / Ball → ___\ne) schläft. / Die / Katze → ___\nf) fliegt. / Vogel / Der → ___",
   "Lies die Frage und antworte mit ja oder nein:\na) Hat ein Vogel zwei Flügel? → ___\nb) Ist Eis heiß? → ___\nc) Kann ein Fisch schwimmen? → ___\nd) Hat ein Hund Federn? → ___\ne) Ist die Banane gelb? → ___\nf) Lebt ein Fisch im Baum? → ___\ng) Ist Gras grün? → ___\nh) Kann eine Katze bellen? → ___"
  ],
  "structured": [
   {
    "title": "Welches Wort passt zum Bild? Schreibe es ab:",
    "items": [
     {
      "parts": [
       "🐶 (Hund / Katze) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "🐱 (Hund / Katze) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze"
       }
      ]
     },
     {
      "parts": [
       "🌞 (Sonne / Mond) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne"
       }
      ]
     },
     {
      "parts": [
       "🌙 (Sonne / Mond) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mond"
       }
      ]
     },
     {
      "parts": [
       "🐟 (Fisch / Vogel) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fisch"
       }
      ]
     },
     {
      "parts": [
       "🐦 (Fisch / Vogel) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Vogel"
       }
      ]
     },
     {
      "parts": [
       "🌳 (Baum / Blume) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum"
       }
      ]
     },
     {
      "parts": [
       "🌸 (Baum / Blume) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blume"
       }
      ]
     }
    ]
   },
   {
    "title": "Lies den Satz. Stimmt er? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Ein Fisch kann schwimmen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Ein Hund kann fliegen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Die Sonne ist heiß. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Schnee ist warm. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ein Vogel hat Flügel. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Ein Ball ist eckig. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Im Winter ist es kalt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Ein Elefant ist klein. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Lies und ergänze das passende Wort (Ball, Buch, Bett, Brot):",
    "items": [
     {
      "parts": [
       "Ich spiele mit dem ",
       "."
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Ich lese ein ",
       "."
      ],
      "blanks": [
       {
        "answer": "Buch"
       }
      ]
     },
     {
      "parts": [
       "Ich schlafe im ",
       "."
      ],
      "blanks": [
       {
        "answer": "Bett"
       }
      ]
     },
     {
      "parts": [
       "Ich esse ein ",
       "."
      ],
      "blanks": [
       {
        "answer": "Brot"
       }
      ]
     },
     {
      "parts": [
       "Der ",
       " ist rund und springt."
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Im ",
       " stehen viele Geschichten."
      ],
      "blanks": [
       {
        "answer": "Buch"
       }
      ]
     },
     {
      "parts": [
       "Am Abend gehe ich ins ",
       "."
      ],
      "blanks": [
       {
        "answer": "Bett"
       }
      ]
     },
     {
      "parts": [
       "Das ",
       " ist frisch vom Bäcker."
      ],
      "blanks": [
       {
        "answer": "Brot"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort ist richtig geschrieben? Schreibe es ab:",
    "items": [
     {
      "parts": [
       "Hunt / Hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Maus / Maüs → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Maus"
       }
      ]
     },
     {
      "parts": [
       "Sonnne / Sonne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne"
       }
      ]
     },
     {
      "parts": [
       "Bal / Ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Kaze / Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze"
       }
      ]
     },
     {
      "parts": [
       "Fichs / Fisch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fisch"
       }
      ]
     },
     {
      "parts": [
       "Baum / Baumm → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum"
       }
      ]
     },
     {
      "parts": [
       "Lampe / Lanpe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lampe"
       }
      ]
     }
    ]
   },
   {
    "title": "Ordne die Wörter zu einem Satz. Schreibe den ganzen Satz:",
    "items": [
     {
      "parts": [
       "spielt. / Der / Hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Der Hund spielt."
       }
      ]
     },
     {
      "parts": [
       "scheint. / Sonne / Die → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Die Sonne scheint."
       }
      ]
     },
     {
      "parts": [
       "Mia / liest. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mia liest."
       }
      ]
     },
     {
      "parts": [
       "ist / Der / rot. / Ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Der Ball ist rot."
       }
      ]
     },
     {
      "parts": [
       "schläft. / Die / Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Die Katze schläft."
       }
      ]
     },
     {
      "parts": [
       "fliegt. / Vogel / Der → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Der Vogel fliegt."
       }
      ]
     }
    ]
   },
   {
    "title": "Lies die Frage und antworte mit ja oder nein:",
    "items": [
     {
      "parts": [
       "Hat ein Vogel zwei Flügel? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Ist Eis heiß? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Kann ein Fisch schwimmen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Hat ein Hund Federn? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ist die Banane gelb? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Lebt ein Fisch im Baum? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ist Gras grün? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Kann eine Katze bellen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-105"
 },
 {
  "s": "Deutsch",
  "g": 2,
  "topic": "Wortfamilien und Wortstamm",
  "tasks": [
   "Schreibe den Wortstamm der Wortfamilie:\na) fahren, Fahrer, Fahrrad → ___\nb) spielen, Spieler, Spiel → ___\nc) laufen, Läufer, Lauf → ___\nd) backen, Bäcker, Gebäck → ___\ne) lesen, Leser, Lesebuch → ___\nf) malen, Maler, Gemälde → ___\ng) kaufen, Käufer, Kaufhaus → ___\nh) wohnen, Wohnung, Bewohner → ___",
   "Welches Wort gehört nicht zur Wortfamilie? Schreibe es auf:\na) fahren, Fahrer, Fahne, Fahrrad → ___\nb) spielen, Spieler, Spiegel, Spiel → ___\nc) laufen, Läufer, Laub, Lauf → ___\nd) backen, Bäcker, Bach, Gebäck → ___\ne) lesen, Leser, leise, Lesebuch → ___\nf) malen, Maler, Mehl, Gemälde → ___",
   "Bilde ein Wort aus der Wortfamilie:\na) fahr- : ein Mensch, der fährt → ___\nb) spiel- : ein Mensch, der spielt → ___\nc) back- : ein Mensch, der Brot backt → ___\nd) mal- : ein Mensch, der malt → ___\ne) kauf- : ein Mensch, der etwas kauft → ___\nf) lehr- : ein Mensch, der Kinder unterrichtet → ___\ng) lauf- : ein Mensch, der läuft → ___\nh) wohn- : die Räume, in denen man wohnt → ___",
   "Gehören die Wörter zur selben Wortfamilie? Schreibe ja oder nein:\na) Baum – Bäume → ___\nb) Haus – Hose → ___\nc) Kind – Kinder → ___\nd) Ball – bald → ___\ne) Schule – Schüler → ___\nf) Sonne – Sohn → ___\ng) Blume – blühen → ___\nh) Hand – Hund → ___",
   "Ergänze ein passendes Wort aus der Wortfamilie:\na) Ich fahre mit dem ___. (fahr-)\nb) Der ___ backt Brot. (back-)\nc) Wir ___ im Garten. (spiel-)\nd) Der ___ malt ein Bild. (mal-)\ne) Ich ___ ein Buch. (les-)\nf) Meine ___ hat drei Zimmer. (wohn-)",
   "Schreibe zu jedem Wort den Wortstamm:\na) Fahrrad → ___\nb) Spieler → ___\nc) Gebäck → ___\nd) Lesebuch → ___\ne) Gemälde → ___\nf) Kaufhaus → ___\ng) Läufer → ___\nh) Bewohner → ___"
  ],
  "structured": [
   {
    "title": "Schreibe den Wortstamm der Wortfamilie:",
    "items": [
     {
      "parts": [
       "fahren, Fahrer, Fahrrad → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fahr"
       }
      ]
     },
     {
      "parts": [
       "spielen, Spieler, Spiel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spiel"
       }
      ]
     },
     {
      "parts": [
       "laufen, Läufer, Lauf → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lauf"
       }
      ]
     },
     {
      "parts": [
       "backen, Bäcker, Gebäck → ",
       ""
      ],
      "blanks": [
       {
        "answer": "back"
       }
      ]
     },
     {
      "parts": [
       "lesen, Leser, Lesebuch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "les"
       }
      ]
     },
     {
      "parts": [
       "malen, Maler, Gemälde → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mal"
       }
      ]
     },
     {
      "parts": [
       "kaufen, Käufer, Kaufhaus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kauf"
       }
      ]
     },
     {
      "parts": [
       "wohnen, Wohnung, Bewohner → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wohn"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort gehört nicht zur Wortfamilie? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "fahren, Fahrer, Fahne, Fahrrad → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fahne"
       }
      ]
     },
     {
      "parts": [
       "spielen, Spieler, Spiegel, Spiel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Spiegel"
       }
      ]
     },
     {
      "parts": [
       "laufen, Läufer, Laub, Lauf → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Laub"
       }
      ]
     },
     {
      "parts": [
       "backen, Bäcker, Bach, Gebäck → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bach"
       }
      ]
     },
     {
      "parts": [
       "lesen, Leser, leise, Lesebuch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "leise"
       }
      ]
     },
     {
      "parts": [
       "malen, Maler, Mehl, Gemälde → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mehl"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde ein Wort aus der Wortfamilie:",
    "items": [
     {
      "parts": [
       "fahr- : ein Mensch, der fährt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fahrer"
       }
      ]
     },
     {
      "parts": [
       "spiel- : ein Mensch, der spielt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Spieler"
       }
      ]
     },
     {
      "parts": [
       "back- : ein Mensch, der Brot backt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bäcker"
       }
      ]
     },
     {
      "parts": [
       "mal- : ein Mensch, der malt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Maler"
       }
      ]
     },
     {
      "parts": [
       "kauf- : ein Mensch, der etwas kauft → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Käufer"
       }
      ]
     },
     {
      "parts": [
       "lehr- : ein Mensch, der Kinder unterrichtet → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lehrer"
       }
      ]
     },
     {
      "parts": [
       "lauf- : ein Mensch, der läuft → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Läufer"
       }
      ]
     },
     {
      "parts": [
       "wohn- : die Räume, in denen man wohnt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wohnung"
       }
      ]
     }
    ]
   },
   {
    "title": "Gehören die Wörter zur selben Wortfamilie? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Baum – Bäume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Haus – Hose → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Kind – Kinder → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Ball – bald → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Schule – Schüler → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Sonne – Sohn → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Blume – blühen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Hand – Hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze ein passendes Wort aus der Wortfamilie:",
    "items": [
     {
      "parts": [
       "Ich fahre mit dem ",
       ". (fahr-)"
      ],
      "blanks": [
       {
        "answer": "Fahrrad"
       }
      ]
     },
     {
      "parts": [
       "Der ",
       " backt Brot. (back-)"
      ],
      "blanks": [
       {
        "answer": "Bäcker"
       }
      ]
     },
     {
      "parts": [
       "Wir ",
       " im Garten. (spiel-)"
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "Der ",
       " malt ein Bild. (mal-)"
      ],
      "blanks": [
       {
        "answer": "Maler"
       }
      ]
     },
     {
      "parts": [
       "Ich ",
       " ein Buch. (les-)"
      ],
      "blanks": [
       {
        "answer": "lese"
       }
      ]
     },
     {
      "parts": [
       "Meine ",
       " hat drei Zimmer. (wohn-)"
      ],
      "blanks": [
       {
        "answer": "Wohnung"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe zu jedem Wort den Wortstamm:",
    "items": [
     {
      "parts": [
       "Fahrrad → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fahr"
       }
      ]
     },
     {
      "parts": [
       "Spieler → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spiel"
       }
      ]
     },
     {
      "parts": [
       "Gebäck → ",
       ""
      ],
      "blanks": [
       {
        "answer": "back"
       }
      ]
     },
     {
      "parts": [
       "Lesebuch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "les"
       }
      ]
     },
     {
      "parts": [
       "Gemälde → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mal"
       }
      ]
     },
     {
      "parts": [
       "Kaufhaus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kauf"
       }
      ]
     },
     {
      "parts": [
       "Läufer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lauf"
       }
      ]
     },
     {
      "parts": [
       "Bewohner → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wohn"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-106"
 },
 {
  "s": "Deutsch",
  "g": 2,
  "topic": "Zusammengesetzte Nomen",
  "tasks": [
   "Setze die Nomen zusammen:\na) Haus + Tür → die ___\nb) Hand + Schuh → der ___\nc) Apfel + Saft → der ___\nd) Schule + Hof → der ___\ne) Kinder + Garten → der ___\nf) Regen + Bogen → der ___\ng) Blume + Topf → der ___\nh) Sommer + Ferien → die ___",
   "Welcher Artikel passt? Er richtet sich nach dem letzten Wort:\na) ___ Haustür (die Tür)\nb) ___ Handschuh (der Schuh)\nc) ___ Schulbuch (das Buch)\nd) ___ Apfelsaft (der Saft)\ne) ___ Kinderzimmer (das Zimmer)\nf) ___ Blumenvase (die Vase)\ng) ___ Fußball (der Ball)\nh) ___ Vogelhaus (das Haus)",
   "Zerlege das zusammengesetzte Nomen (mit + dazwischen):\na) Haustür → ___ + ___\nb) Handschuh → ___ + ___\nc) Apfelsaft → ___ + ___\nd) Schulhof → ___ + ___\ne) Regenbogen → ___ + ___\nf) Blumentopf → ___ + ___\ng) Sommerferien → ___ + ___\nh) Zahnbürste → ___ + ___",
   "Welches Wort bestimmt den Artikel? Schreibe das letzte Wort des zusammengesetzten Nomens:\na) die Haustür → ___\nb) der Handschuh → ___\nc) das Schulbuch → ___\nd) der Apfelsaft → ___\ne) das Kinderzimmer → ___\nf) die Blumenvase → ___",
   "Ergänze das fehlende Wort zum zusammengesetzten Nomen:\na) ___ + Ball = der Fußball\nb) Schnee + ___ = der Schneemann\nc) ___ + Schirm = der Regenschirm\nd) Zahn + ___ = die Zahnbürste\ne) ___ + Baum = der Apfelbaum\nf) Sonnen + ___ = die Sonnenblume",
   "Bilde das zusammengesetzte Nomen:\na) die Tür vom Haus → die ___\nb) der Saft vom Apfel → der ___\nc) das Buch für die Schule → das ___\nd) der Topf für Blumen → der ___\ne) das Zimmer für Kinder → das ___\nf) die Ferien im Sommer → die ___"
  ],
  "structured": [
   {
    "title": "Setze die Nomen zusammen:",
    "items": [
     {
      "parts": [
       "Haus + Tür → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haustür"
       }
      ]
     },
     {
      "parts": [
       "Hand + Schuh → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Handschuh"
       }
      ]
     },
     {
      "parts": [
       "Apfel + Saft → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfelsaft"
       }
      ]
     },
     {
      "parts": [
       "Schule + Hof → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schulhof"
       }
      ]
     },
     {
      "parts": [
       "Kinder + Garten → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kindergarten"
       }
      ]
     },
     {
      "parts": [
       "Regen + Bogen → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regenbogen"
       }
      ]
     },
     {
      "parts": [
       "Blume + Topf → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blumentopf"
       }
      ]
     },
     {
      "parts": [
       "Sommer + Ferien → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sommerferien"
       }
      ]
     }
    ]
   },
   {
    "title": "Welcher Artikel passt? Er richtet sich nach dem letzten Wort:",
    "items": [
     {
      "parts": [
       "",
       " Haustür (die Tür)"
      ],
      "blanks": [
       {
        "answer": "die"
       }
      ]
     },
     {
      "parts": [
       "",
       " Handschuh (der Schuh)"
      ],
      "blanks": [
       {
        "answer": "der"
       }
      ]
     },
     {
      "parts": [
       "",
       " Schulbuch (das Buch)"
      ],
      "blanks": [
       {
        "answer": "das"
       }
      ]
     },
     {
      "parts": [
       "",
       " Apfelsaft (der Saft)"
      ],
      "blanks": [
       {
        "answer": "der"
       }
      ]
     },
     {
      "parts": [
       "",
       " Kinderzimmer (das Zimmer)"
      ],
      "blanks": [
       {
        "answer": "das"
       }
      ]
     },
     {
      "parts": [
       "",
       " Blumenvase (die Vase)"
      ],
      "blanks": [
       {
        "answer": "die"
       }
      ]
     },
     {
      "parts": [
       "",
       " Fußball (der Ball)"
      ],
      "blanks": [
       {
        "answer": "der"
       }
      ]
     },
     {
      "parts": [
       "",
       " Vogelhaus (das Haus)"
      ],
      "blanks": [
       {
        "answer": "das"
       }
      ]
     }
    ]
   },
   {
    "title": "Zerlege das zusammengesetzte Nomen (mit + dazwischen):",
    "items": [
     {
      "parts": [
       "Haustür → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haus"
       },
       {
        "answer": "Tür"
       }
      ]
     },
     {
      "parts": [
       "Handschuh → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hand"
       },
       {
        "answer": "Schuh"
       }
      ]
     },
     {
      "parts": [
       "Apfelsaft → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfel"
       },
       {
        "answer": "Saft"
       }
      ]
     },
     {
      "parts": [
       "Schulhof → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schul"
       },
       {
        "answer": "Hof"
       }
      ]
     },
     {
      "parts": [
       "Regenbogen → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regen"
       },
       {
        "answer": "Bogen"
       }
      ]
     },
     {
      "parts": [
       "Blumentopf → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blume"
       },
       {
        "answer": "Topf"
       }
      ]
     },
     {
      "parts": [
       "Sommerferien → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sommer"
       },
       {
        "answer": "Ferien"
       }
      ]
     },
     {
      "parts": [
       "Zahnbürste → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahn"
       },
       {
        "answer": "Bürste"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort bestimmt den Artikel? Schreibe das letzte Wort des zusammengesetzten Nomens:",
    "items": [
     {
      "parts": [
       "die Haustür → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tür"
       }
      ]
     },
     {
      "parts": [
       "der Handschuh → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schuh"
       }
      ]
     },
     {
      "parts": [
       "das Schulbuch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Buch"
       }
      ]
     },
     {
      "parts": [
       "der Apfelsaft → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Saft"
       }
      ]
     },
     {
      "parts": [
       "das Kinderzimmer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zimmer"
       }
      ]
     },
     {
      "parts": [
       "die Blumenvase → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Vase"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze das fehlende Wort zum zusammengesetzten Nomen:",
    "items": [
     {
      "parts": [
       "",
       " + Ball = der Fußball"
      ],
      "blanks": [
       {
        "answer": "Fuß"
       }
      ]
     },
     {
      "parts": [
       "Schnee + ",
       " = der Schneemann"
      ],
      "blanks": [
       {
        "answer": "Mann"
       }
      ]
     },
     {
      "parts": [
       "",
       " + Schirm = der Regenschirm"
      ],
      "blanks": [
       {
        "answer": "Regen"
       }
      ]
     },
     {
      "parts": [
       "Zahn + ",
       " = die Zahnbürste"
      ],
      "blanks": [
       {
        "answer": "Bürste"
       }
      ]
     },
     {
      "parts": [
       "",
       " + Baum = der Apfelbaum"
      ],
      "blanks": [
       {
        "answer": "Apfel"
       }
      ]
     },
     {
      "parts": [
       "Sonnen + ",
       " = die Sonnenblume"
      ],
      "blanks": [
       {
        "answer": "Blume"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde das zusammengesetzte Nomen:",
    "items": [
     {
      "parts": [
       "die Tür vom Haus → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haustür"
       }
      ]
     },
     {
      "parts": [
       "der Saft vom Apfel → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfelsaft"
       }
      ]
     },
     {
      "parts": [
       "das Buch für die Schule → das ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schulbuch"
       }
      ]
     },
     {
      "parts": [
       "der Topf für Blumen → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blumentopf"
       }
      ]
     },
     {
      "parts": [
       "das Zimmer für Kinder → das ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kinderzimmer"
       }
      ]
     },
     {
      "parts": [
       "die Ferien im Sommer → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sommerferien"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-107"
 },
 {
  "s": "Deutsch",
  "g": 2,
  "topic": "Verben: Grundform und Personalformen",
  "tasks": [
   "Schreibe die Grundform (Nennform) des Verbs:\na) er spielt → ___\nb) wir laufen → ___\nc) du liest → ___\nd) sie malt → ___\ne) ich gehe → ___\nf) ihr singt → ___\ng) er fährt → ___\nh) wir essen → ___",
   "Setze die richtige Form ein (Gegenwart):\na) ich (spielen) → ich ___\nb) du (spielen) → du ___\nc) er (spielen) → er ___\nd) wir (spielen) → wir ___\ne) ihr (spielen) → ihr ___\nf) sie (spielen) → sie ___\ng) du (lachen) → du ___\nh) er (lachen) → er ___",
   "Setze die richtige Form ein (lesen, fahren, laufen):\na) du (lesen) → du ___\nb) er (lesen) → er ___\nc) du (fahren) → du ___\nd) er (fahren) → er ___\ne) du (laufen) → du ___\nf) er (laufen) → er ___\ng) ich (lesen) → ich ___\nh) wir (fahren) → wir ___",
   "Welches Wort ist ein Verb? Schreibe es auf:\na) laufen, Haus, schön → ___\nb) Lampe, singen, bunt → ___\nc) schnell, lesen, Buch → ___\nd) spielen, Ball, rot → ___\ne) groß, Schule, lernen → ___\nf) malen, Bild, gelb → ___",
   "Setze das Verb in der richtigen Form ein:\na) Die Kinder ___ im Garten. (spielen)\nb) Mia ___ ein Buch. (lesen)\nc) Du ___ mit dem Bus. (fahren)\nd) Wir ___ ein Lied. (singen)\ne) Er ___ schnell. (laufen)\nf) Ich ___ ein Bild. (malen)",
   "Einzahl oder Mehrzahl? Schreibe Einzahl oder Mehrzahl:\na) er spielt → ___\nb) wir spielen → ___\nc) du liest → ___\nd) die Kinder laufen → ___\ne) ich male → ___\nf) ihr singt → ___"
  ],
  "structured": [
   {
    "title": "Schreibe die Grundform (Nennform) des Verbs:",
    "items": [
     {
      "parts": [
       "er spielt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "wir laufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "laufen"
       }
      ]
     },
     {
      "parts": [
       "du liest → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lesen"
       }
      ]
     },
     {
      "parts": [
       "sie malt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "malen"
       }
      ]
     },
     {
      "parts": [
       "ich gehe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gehen"
       }
      ]
     },
     {
      "parts": [
       "ihr singt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "singen"
       }
      ]
     },
     {
      "parts": [
       "er fährt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fahren"
       }
      ]
     },
     {
      "parts": [
       "wir essen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "essen"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze die richtige Form ein (Gegenwart):",
    "items": [
     {
      "parts": [
       "ich (spielen) → ich ",
       ""
      ],
      "blanks": [
       {
        "answer": "spiele"
       }
      ]
     },
     {
      "parts": [
       "du (spielen) → du ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielst"
       }
      ]
     },
     {
      "parts": [
       "er (spielen) → er ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielt"
       }
      ]
     },
     {
      "parts": [
       "wir (spielen) → wir ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "ihr (spielen) → ihr ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielt"
       }
      ]
     },
     {
      "parts": [
       "sie (spielen) → sie ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "du (lachen) → du ",
       ""
      ],
      "blanks": [
       {
        "answer": "lachst"
       }
      ]
     },
     {
      "parts": [
       "er (lachen) → er ",
       ""
      ],
      "blanks": [
       {
        "answer": "lacht"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze die richtige Form ein (lesen, fahren, laufen):",
    "items": [
     {
      "parts": [
       "du (lesen) → du ",
       ""
      ],
      "blanks": [
       {
        "answer": "liest"
       }
      ]
     },
     {
      "parts": [
       "er (lesen) → er ",
       ""
      ],
      "blanks": [
       {
        "answer": "liest"
       }
      ]
     },
     {
      "parts": [
       "du (fahren) → du ",
       ""
      ],
      "blanks": [
       {
        "answer": "fährst"
       }
      ]
     },
     {
      "parts": [
       "er (fahren) → er ",
       ""
      ],
      "blanks": [
       {
        "answer": "fährt"
       }
      ]
     },
     {
      "parts": [
       "du (laufen) → du ",
       ""
      ],
      "blanks": [
       {
        "answer": "läufst"
       }
      ]
     },
     {
      "parts": [
       "er (laufen) → er ",
       ""
      ],
      "blanks": [
       {
        "answer": "läuft"
       }
      ]
     },
     {
      "parts": [
       "ich (lesen) → ich ",
       ""
      ],
      "blanks": [
       {
        "answer": "lese"
       }
      ]
     },
     {
      "parts": [
       "wir (fahren) → wir ",
       ""
      ],
      "blanks": [
       {
        "answer": "fahren"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort ist ein Verb? Schreibe es auf:",
    "items": [
     {
      "parts": [
       "laufen, Haus, schön → ",
       ""
      ],
      "blanks": [
       {
        "answer": "laufen"
       }
      ]
     },
     {
      "parts": [
       "Lampe, singen, bunt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "singen"
       }
      ]
     },
     {
      "parts": [
       "schnell, lesen, Buch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lesen"
       }
      ]
     },
     {
      "parts": [
       "spielen, Ball, rot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "groß, Schule, lernen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lernen"
       }
      ]
     },
     {
      "parts": [
       "malen, Bild, gelb → ",
       ""
      ],
      "blanks": [
       {
        "answer": "malen"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze das Verb in der richtigen Form ein:",
    "items": [
     {
      "parts": [
       "Die Kinder ",
       " im Garten. (spielen)"
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "Mia ",
       " ein Buch. (lesen)"
      ],
      "blanks": [
       {
        "answer": "liest"
       }
      ]
     },
     {
      "parts": [
       "Du ",
       " mit dem Bus. (fahren)"
      ],
      "blanks": [
       {
        "answer": "fährst"
       }
      ]
     },
     {
      "parts": [
       "Wir ",
       " ein Lied. (singen)"
      ],
      "blanks": [
       {
        "answer": "singen"
       }
      ]
     },
     {
      "parts": [
       "Er ",
       " schnell. (laufen)"
      ],
      "blanks": [
       {
        "answer": "läuft"
       }
      ]
     },
     {
      "parts": [
       "Ich ",
       " ein Bild. (malen)"
      ],
      "blanks": [
       {
        "answer": "male"
       }
      ]
     }
    ]
   },
   {
    "title": "Einzahl oder Mehrzahl? Schreibe Einzahl oder Mehrzahl:",
    "items": [
     {
      "parts": [
       "er spielt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Einzahl"
       }
      ]
     },
     {
      "parts": [
       "wir spielen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mehrzahl"
       }
      ]
     },
     {
      "parts": [
       "du liest → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Einzahl"
       }
      ]
     },
     {
      "parts": [
       "die Kinder laufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mehrzahl"
       }
      ]
     },
     {
      "parts": [
       "ich male → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Einzahl"
       }
      ]
     },
     {
      "parts": [
       "ihr singt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mehrzahl"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-108"
 },
 {
  "s": "Deutsch",
  "g": 2,
  "topic": "Auslautverhärtung: Verlängern und genau hören",
  "tasks": [
   "Verlängere das Wort und schreibe die Mehrzahl:\na) Hund → die ___\nb) Berg → die ___\nc) Kind → die ___\nd) Tag → die ___\ne) Wald → die ___\nf) Korb → die ___\ng) Bild → die ___\nh) Weg → die ___",
   "d oder t am Ende? Verlängere und schreibe das Wort richtig:\na) Hun_ (die Hunde) → ___\nb) Wal_ (die Wälder) → ___\nc) Kin_ (die Kinder) → ___\nd) Bro_ (die Brote) → ___\ne) Bil_ (die Bilder) → ___\nf) Gel_ (Geldstück) → ___\ng) Wel_ (die Welten) → ___\nh) Pfer_ (die Pferde) → ___",
   "b oder p am Ende? Verlängere und schreibe das Wort richtig:\na) Kor_ (die Körbe) → ___\nb) Die_ (die Diebe) → ___\nc) lie_ (lieber) → ___\nd) gel_ (gelber) → ___\ne) Kal_ (die Kälber) → ___\nf) Sie_ (die Siebe) → ___",
   "g oder k am Ende? Verlängere und schreibe das Wort richtig:\na) Ber_ (die Berge) → ___\nb) Ta_ (die Tage) → ___\nc) We_ (die Wege) → ___\nd) Zu_ (die Züge) → ___\ne) Wer_ (die Werke) → ___\nf) star_ (stärker) → ___",
   "Schreibe die Verlängerung, die dir hilft:\na) Hund → die ___\nb) Berg → die ___\nc) Korb → die ___\nd) Wald → die ___\ne) Zug → die ___\nf) Bild → die ___\ng) Weg → die ___\nh) Kind → die ___",
   "Welches Wort ist richtig geschrieben? Schreibe es ab:\na) Hunt / Hund → ___\nb) Berk / Berg → ___\nc) Korp / Korb → ___\nd) Walt / Wald → ___\ne) Tak / Tag → ___\nf) Kint / Kind → ___\ng) Bilt / Bild → ___\nh) Zuk / Zug → ___"
  ],
  "structured": [
   {
    "title": "Verlängere das Wort und schreibe die Mehrzahl:",
    "items": [
     {
      "parts": [
       "Hund → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hunde"
       }
      ]
     },
     {
      "parts": [
       "Berg → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berge"
       }
      ]
     },
     {
      "parts": [
       "Kind → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kinder"
       }
      ]
     },
     {
      "parts": [
       "Tag → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tage"
       }
      ]
     },
     {
      "parts": [
       "Wald → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wälder"
       }
      ]
     },
     {
      "parts": [
       "Korb → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Körbe"
       }
      ]
     },
     {
      "parts": [
       "Bild → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bilder"
       }
      ]
     },
     {
      "parts": [
       "Weg → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wege"
       }
      ]
     }
    ]
   },
   {
    "title": "d oder t am Ende? Verlängere und schreibe das Wort richtig:",
    "items": [
     {
      "parts": [
       "Hun_ (die Hunde) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Wal_ (die Wälder) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wald"
       }
      ]
     },
     {
      "parts": [
       "Kin_ (die Kinder) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kind"
       }
      ]
     },
     {
      "parts": [
       "Bro_ (die Brote) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brot"
       }
      ]
     },
     {
      "parts": [
       "Bil_ (die Bilder) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bild"
       }
      ]
     },
     {
      "parts": [
       "Gel_ (Geldstück) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Geld"
       }
      ]
     },
     {
      "parts": [
       "Wel_ (die Welten) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Welt"
       }
      ]
     },
     {
      "parts": [
       "Pfer_ (die Pferde) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pferd"
       }
      ]
     }
    ]
   },
   {
    "title": "b oder p am Ende? Verlängere und schreibe das Wort richtig:",
    "items": [
     {
      "parts": [
       "Kor_ (die Körbe) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Korb"
       }
      ]
     },
     {
      "parts": [
       "Die_ (die Diebe) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dieb"
       }
      ]
     },
     {
      "parts": [
       "lie_ (lieber) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lieb"
       }
      ]
     },
     {
      "parts": [
       "gel_ (gelber) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gelb"
       }
      ]
     },
     {
      "parts": [
       "Kal_ (die Kälber) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kalb"
       }
      ]
     },
     {
      "parts": [
       "Sie_ (die Siebe) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sieb"
       }
      ]
     }
    ]
   },
   {
    "title": "g oder k am Ende? Verlängere und schreibe das Wort richtig:",
    "items": [
     {
      "parts": [
       "Ber_ (die Berge) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berg"
       }
      ]
     },
     {
      "parts": [
       "Ta_ (die Tage) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tag"
       }
      ]
     },
     {
      "parts": [
       "We_ (die Wege) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Weg"
       }
      ]
     },
     {
      "parts": [
       "Zu_ (die Züge) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zug"
       }
      ]
     },
     {
      "parts": [
       "Wer_ (die Werke) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Werk"
       }
      ]
     },
     {
      "parts": [
       "star_ (stärker) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "stark"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe die Verlängerung, die dir hilft:",
    "items": [
     {
      "parts": [
       "Hund → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hunde"
       }
      ]
     },
     {
      "parts": [
       "Berg → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berge"
       }
      ]
     },
     {
      "parts": [
       "Korb → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Körbe"
       }
      ]
     },
     {
      "parts": [
       "Wald → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wälder"
       }
      ]
     },
     {
      "parts": [
       "Zug → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Züge"
       }
      ]
     },
     {
      "parts": [
       "Bild → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bilder"
       }
      ]
     },
     {
      "parts": [
       "Weg → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wege"
       }
      ]
     },
     {
      "parts": [
       "Kind → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kinder"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort ist richtig geschrieben? Schreibe es ab:",
    "items": [
     {
      "parts": [
       "Hunt / Hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund"
       }
      ]
     },
     {
      "parts": [
       "Berk / Berg → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berg"
       }
      ]
     },
     {
      "parts": [
       "Korp / Korb → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Korb"
       }
      ]
     },
     {
      "parts": [
       "Walt / Wald → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wald"
       }
      ]
     },
     {
      "parts": [
       "Tak / Tag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tag"
       }
      ]
     },
     {
      "parts": [
       "Kint / Kind → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kind"
       }
      ]
     },
     {
      "parts": [
       "Bilt / Bild → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bild"
       }
      ]
     },
     {
      "parts": [
       "Zuk / Zug → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zug"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-109"
 },
 {
  "s": "Deutsch",
  "g": 2,
  "topic": "Merkwörter mit langem Vokal: ie, Dehnungs-h und doppelte Vokale",
  "tasks": [
   "Schreibe das Wort mit ie richtig:\na) B _ ne → ___\nb) Br _ f → ___\nc) W _ se → ___\nd) T _ r (Hund) → ___\ne) L _ d (singen) → ___\nf) Sp _ gel → ___\ng) Z _ ge → ___\nh) Fl _ ge → ___",
   "Setze das Dehnungs-h ein und schreibe das Wort:\na) Za _ n (im Mund) → ___\nb) Fa _ ne → ___\nc) U _ r → ___\nd) O _ r → ___\ne) Za _ l → ___\nf) Ka _ n (Boot) → ___\ng) So _ n (Junge) → ___\nh) Hu _ n (Tier) → ___",
   "Doppelter Vokal: Schreibe das Wort richtig:\na) H _ r (auf dem Kopf, aa) → ___\nb) S _ l (großer Raum, aa) → ___\nc) B _ t (auf dem Wasser, oo) → ___\nd) M _ s (im Wald, oo) → ___\ne) Sch _ (im Winter, ee) → ___\nf) S _ (großes Gewässer, ee) → ___\ng) Kl _ (Pflanze, ee) → ___\nh) B _ re (Frucht, ee) → ___",
   "Welches Wort ist richtig geschrieben? Schreibe es ab:\na) Biene / Bine → ___\nb) Zahn / Zan → ___\nc) Boot / Bot → ___\nd) Uhr / Ur → ___\ne) Schnee / Schne → ___\nf) Brief / Brif → ___\ng) Haar / Har → ___\nh) Ohr / Or → ___",
   "Ordne das Wort: ie, Dehnungs-h oder doppelter Vokal? Schreibe ie, h oder doppelt:\na) Wiese → ___\nb) Fahne → ___\nc) Saal → ___\nd) Tier → ___\ne) Zahl → ___\nf) Moos → ___\ng) Spiegel → ___\nh) Klee → ___",
   "Ergänze den Satz mit dem richtigen Merkwort (Biene, Zahn, Boot, Uhr, Brief):\na) Die ___ sammelt Honig.\nb) Jeder einzelne ___ muss geputzt werden.\nc) Das ___ fährt auf dem See.\nd) Die ___ zeigt die Zeit.\ne) Mit der ___ kann ich die Zeit ablesen.\nf) Ein ___ wird mit der Post geschickt."
  ],
  "structured": [
   {
    "title": "Schreibe das Wort mit ie richtig:",
    "items": [
     {
      "parts": [
       "B _ ne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Biene"
       }
      ]
     },
     {
      "parts": [
       "Br _ f → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brief"
       }
      ]
     },
     {
      "parts": [
       "W _ se → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wiese"
       }
      ]
     },
     {
      "parts": [
       "T _ r (Hund) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tier"
       }
      ]
     },
     {
      "parts": [
       "L _ d (singen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lied"
       }
      ]
     },
     {
      "parts": [
       "Sp _ gel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Spiegel"
       }
      ]
     },
     {
      "parts": [
       "Z _ ge → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ziege"
       }
      ]
     },
     {
      "parts": [
       "Fl _ ge → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fliege"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze das Dehnungs-h ein und schreibe das Wort:",
    "items": [
     {
      "parts": [
       "Za _ n (im Mund) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahn"
       }
      ]
     },
     {
      "parts": [
       "Fa _ ne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fahne"
       }
      ]
     },
     {
      "parts": [
       "U _ r → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Uhr"
       }
      ]
     },
     {
      "parts": [
       "O _ r → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ohr"
       }
      ]
     },
     {
      "parts": [
       "Za _ l → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahl"
       }
      ]
     },
     {
      "parts": [
       "Ka _ n (Boot) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kahn"
       }
      ]
     },
     {
      "parts": [
       "So _ n (Junge) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sohn"
       }
      ]
     },
     {
      "parts": [
       "Hu _ n (Tier) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Huhn"
       }
      ]
     }
    ]
   },
   {
    "title": "Doppelter Vokal: Schreibe das Wort richtig:",
    "items": [
     {
      "parts": [
       "H _ r (auf dem Kopf, aa) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haar"
       }
      ]
     },
     {
      "parts": [
       "S _ l (großer Raum, aa) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Saal"
       }
      ]
     },
     {
      "parts": [
       "B _ t (auf dem Wasser, oo) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Boot"
       }
      ]
     },
     {
      "parts": [
       "M _ s (im Wald, oo) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Moos"
       }
      ]
     },
     {
      "parts": [
       "Sch _ (im Winter, ee) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schnee"
       }
      ]
     },
     {
      "parts": [
       "S _ (großes Gewässer, ee) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "See"
       }
      ]
     },
     {
      "parts": [
       "Kl _ (Pflanze, ee) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Klee"
       }
      ]
     },
     {
      "parts": [
       "B _ re (Frucht, ee) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Beere"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort ist richtig geschrieben? Schreibe es ab:",
    "items": [
     {
      "parts": [
       "Biene / Bine → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Biene"
       }
      ]
     },
     {
      "parts": [
       "Zahn / Zan → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahn"
       }
      ]
     },
     {
      "parts": [
       "Boot / Bot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Boot"
       }
      ]
     },
     {
      "parts": [
       "Uhr / Ur → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Uhr"
       }
      ]
     },
     {
      "parts": [
       "Schnee / Schne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schnee"
       }
      ]
     },
     {
      "parts": [
       "Brief / Brif → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brief"
       }
      ]
     },
     {
      "parts": [
       "Haar / Har → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haar"
       }
      ]
     },
     {
      "parts": [
       "Ohr / Or → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ohr"
       }
      ]
     }
    ]
   },
   {
    "title": "Ordne das Wort: ie, Dehnungs-h oder doppelter Vokal? Schreibe ie, h oder doppelt:",
    "items": [
     {
      "parts": [
       "Wiese → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ie"
       }
      ]
     },
     {
      "parts": [
       "Fahne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "h"
       }
      ]
     },
     {
      "parts": [
       "Saal → ",
       ""
      ],
      "blanks": [
       {
        "answer": "doppelt"
       }
      ]
     },
     {
      "parts": [
       "Tier → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ie"
       }
      ]
     },
     {
      "parts": [
       "Zahl → ",
       ""
      ],
      "blanks": [
       {
        "answer": "h"
       }
      ]
     },
     {
      "parts": [
       "Moos → ",
       ""
      ],
      "blanks": [
       {
        "answer": "doppelt"
       }
      ]
     },
     {
      "parts": [
       "Spiegel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ie"
       }
      ]
     },
     {
      "parts": [
       "Klee → ",
       ""
      ],
      "blanks": [
       {
        "answer": "doppelt"
       }
      ]
     }
    ]
   },
   {
    "title": "Ergänze den Satz mit dem richtigen Merkwort (Biene, Zahn, Boot, Uhr, Brief):",
    "items": [
     {
      "parts": [
       "Die ",
       " sammelt Honig."
      ],
      "blanks": [
       {
        "answer": "Biene"
       }
      ]
     },
     {
      "parts": [
       "Jeder einzelne ",
       " muss geputzt werden."
      ],
      "blanks": [
       {
        "answer": "Zahn"
       }
      ]
     },
     {
      "parts": [
       "Das ",
       " fährt auf dem See."
      ],
      "blanks": [
       {
        "answer": "Boot"
       }
      ]
     },
     {
      "parts": [
       "Die ",
       " zeigt die Zeit."
      ],
      "blanks": [
       {
        "answer": "Uhr"
       }
      ]
     },
     {
      "parts": [
       "Mit der ",
       " kann ich die Zeit ablesen."
      ],
      "blanks": [
       {
        "answer": "Uhr"
       }
      ]
     },
     {
      "parts": [
       "Ein ",
       " wird mit der Post geschickt."
      ],
      "blanks": [
       {
        "answer": "Brief"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-110"
 },
 {
  "s": "Deutsch",
  "g": 3,
  "topic": "Perfekt: die Vergangenheit mit haben und sein",
  "tasks": [
   "Setze haben oder sein in der richtigen Form ein:\na) ich ___ gespielt\nb) du ___ gelaufen\nc) er ___ gegangen\nd) wir ___ gelacht\ne) ihr ___ gefahren\nf) sie (Mehrzahl) ___ gekommen\ng) ich ___ geschwommen\nh) du ___ gelesen",
   "Bilde das Partizip (Mittelwort der Vergangenheit):\na) spielen → ___\nb) lachen → ___\nc) machen → ___\nd) kaufen → ___\ne) lernen → ___\nf) sagen → ___\ng) gehen → ___\nh) sehen → ___",
   "Schreibe den Satz im Perfekt:\na) Ich spiele Fußball. → Ich ___ Fußball ___.\nb) Du lachst laut. → Du ___ laut ___.\nc) Er geht nach Hause. → Er ___ nach Hause ___.\nd) Wir lernen Deutsch. → Wir ___ Deutsch ___.\ne) Sie kommt zu spät. → Sie ___ zu spät ___.\nf) Ihr lest ein Buch. → Ihr ___ ein Buch ___.",
   "Bilde das Partizip:\na) fahren → ___\nb) laufen → ___\nc) schwimmen → ___\nd) essen → ___\ne) trinken → ___\nf) schreiben → ___\ng) finden → ___\nh) singen → ___",
   "Welche Form ist richtig? Schreibe sie ab:\na) gespielt / gespielen → ___\nb) gegangen / gegeht → ___\nc) geessen / gegessen → ___\nd) geschwimmt / geschwommen → ___\ne) geschreibt / geschrieben → ___\nf) gefahrt / gefahren → ___",
   "haben oder sein? Schreibe das Hilfsverb in der Grundform:\na) ___ gespielt\nb) ___ gelaufen\nc) ___ gegangen\nd) ___ gelesen\ne) ___ gefahren\nf) ___ gekauft"
  ],
  "structured": [
   {
    "title": "Setze haben oder sein in der richtigen Form ein:",
    "items": [
     {
      "parts": [
       "ich ",
       " gespielt"
      ],
      "blanks": [
       {
        "answer": "habe"
       }
      ]
     },
     {
      "parts": [
       "du ",
       " gelaufen"
      ],
      "blanks": [
       {
        "answer": "bist"
       }
      ]
     },
     {
      "parts": [
       "er ",
       " gegangen"
      ],
      "blanks": [
       {
        "answer": "ist"
       }
      ]
     },
     {
      "parts": [
       "wir ",
       " gelacht"
      ],
      "blanks": [
       {
        "answer": "haben"
       }
      ]
     },
     {
      "parts": [
       "ihr ",
       " gefahren"
      ],
      "blanks": [
       {
        "answer": "seid"
       }
      ]
     },
     {
      "parts": [
       "sie (Mehrzahl) ",
       " gekommen"
      ],
      "blanks": [
       {
        "answer": "sind"
       }
      ]
     },
     {
      "parts": [
       "ich ",
       " geschwommen"
      ],
      "blanks": [
       {
        "answer": "bin"
       }
      ]
     },
     {
      "parts": [
       "du ",
       " gelesen"
      ],
      "blanks": [
       {
        "answer": "hast"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde das Partizip (Mittelwort der Vergangenheit):",
    "items": [
     {
      "parts": [
       "spielen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gespielt"
       }
      ]
     },
     {
      "parts": [
       "lachen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gelacht"
       }
      ]
     },
     {
      "parts": [
       "machen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gemacht"
       }
      ]
     },
     {
      "parts": [
       "kaufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gekauft"
       }
      ]
     },
     {
      "parts": [
       "lernen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gelernt"
       }
      ]
     },
     {
      "parts": [
       "sagen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gesagt"
       }
      ]
     },
     {
      "parts": [
       "gehen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gegangen"
       }
      ]
     },
     {
      "parts": [
       "sehen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gesehen"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den Satz im Perfekt:",
    "items": [
     {
      "parts": [
       "Ich spiele Fußball. → Ich ",
       " Fußball ",
       "."
      ],
      "blanks": [
       {
        "answer": "habe"
       },
       {
        "answer": "gespielt"
       }
      ]
     },
     {
      "parts": [
       "Du lachst laut. → Du ",
       " laut ",
       "."
      ],
      "blanks": [
       {
        "answer": "hast"
       },
       {
        "answer": "gelacht"
       }
      ]
     },
     {
      "parts": [
       "Er geht nach Hause. → Er ",
       " nach Hause ",
       "."
      ],
      "blanks": [
       {
        "answer": "ist"
       },
       {
        "answer": "gegangen"
       }
      ]
     },
     {
      "parts": [
       "Wir lernen Deutsch. → Wir ",
       " Deutsch ",
       "."
      ],
      "blanks": [
       {
        "answer": "haben"
       },
       {
        "answer": "gelernt"
       }
      ]
     },
     {
      "parts": [
       "Sie kommt zu spät. → Sie ",
       " zu spät ",
       "."
      ],
      "blanks": [
       {
        "answer": "ist"
       },
       {
        "answer": "gekommen"
       }
      ]
     },
     {
      "parts": [
       "Ihr lest ein Buch. → Ihr ",
       " ein Buch ",
       "."
      ],
      "blanks": [
       {
        "answer": "habt"
       },
       {
        "answer": "gelesen"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde das Partizip:",
    "items": [
     {
      "parts": [
       "fahren → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gefahren"
       }
      ]
     },
     {
      "parts": [
       "laufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gelaufen"
       }
      ]
     },
     {
      "parts": [
       "schwimmen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "geschwommen"
       }
      ]
     },
     {
      "parts": [
       "essen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gegessen"
       }
      ]
     },
     {
      "parts": [
       "trinken → ",
       ""
      ],
      "blanks": [
       {
        "answer": "getrunken"
       }
      ]
     },
     {
      "parts": [
       "schreiben → ",
       ""
      ],
      "blanks": [
       {
        "answer": "geschrieben"
       }
      ]
     },
     {
      "parts": [
       "finden → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gefunden"
       }
      ]
     },
     {
      "parts": [
       "singen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gesungen"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Form ist richtig? Schreibe sie ab:",
    "items": [
     {
      "parts": [
       "gespielt / gespielen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gespielt"
       }
      ]
     },
     {
      "parts": [
       "gegangen / gegeht → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gegangen"
       }
      ]
     },
     {
      "parts": [
       "geessen / gegessen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gegessen"
       }
      ]
     },
     {
      "parts": [
       "geschwimmt / geschwommen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "geschwommen"
       }
      ]
     },
     {
      "parts": [
       "geschreibt / geschrieben → ",
       ""
      ],
      "blanks": [
       {
        "answer": "geschrieben"
       }
      ]
     },
     {
      "parts": [
       "gefahrt / gefahren → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gefahren"
       }
      ]
     }
    ]
   },
   {
    "title": "haben oder sein? Schreibe das Hilfsverb in der Grundform:",
    "items": [
     {
      "parts": [
       "",
       " gespielt"
      ],
      "blanks": [
       {
        "answer": "haben"
       }
      ]
     },
     {
      "parts": [
       "",
       " gelaufen"
      ],
      "blanks": [
       {
        "answer": "sein"
       }
      ]
     },
     {
      "parts": [
       "",
       " gegangen"
      ],
      "blanks": [
       {
        "answer": "sein"
       }
      ]
     },
     {
      "parts": [
       "",
       " gelesen"
      ],
      "blanks": [
       {
        "answer": "haben"
       }
      ]
     },
     {
      "parts": [
       "",
       " gefahren"
      ],
      "blanks": [
       {
        "answer": "sein"
       }
      ]
     },
     {
      "parts": [
       "",
       " gekauft"
      ],
      "blanks": [
       {
        "answer": "haben"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-111"
 },
 {
  "s": "Deutsch",
  "g": 3,
  "topic": "Wortarten: Nomen, Verben und Adjektive",
  "tasks": [
   "Nomen, Verb oder Adjektiv? Schreibe die Wortart:\na) Haus → ___\nb) laufen → ___\nc) schön → ___\nd) spielen → ___\ne) schnell → ___\nf) Blume → ___\ng) lesen → ___\nh) kalt → ___",
   "Schreibe das Nomen groß:\na) hund → ___\nb) blume → ___\nc) kind → ___\nd) baum → ___\ne) schule → ___\nf) buch → ___",
   "Finde das Adjektiv im Satz und schreibe es auf:\na) Der große Hund bellt. → ___\nb) Die rote Blume blüht. → ___\nc) Das kleine Kind lacht. → ___\nd) Der schnelle Zug fährt. → ___\ne) Die kalte Milch schmeckt gut. → ___\nf) Das bunte Bild hängt an der Wand. → ___",
   "Finde das Verb im Satz und schreibe es auf:\na) Der Hund bellt laut. → ___\nb) Die Kinder spielen im Garten. → ___\nc) Mia liest ein Buch. → ___\nd) Wir singen ein Lied. → ___\ne) Der Vogel fliegt hoch. → ___\nf) Du lachst fröhlich. → ___",
   "Bilde aus dem Nomen ein Adjektiv:\na) die Sonne → ___\nb) der Wind → ___\nc) der Regen → ___\nd) das Glück → ___\ne) der Durst → ___\nf) der Hunger → ___",
   "Bilde aus dem Adjektiv ein Nomen mit Artikel:\na) frei → die ___\nb) krank → die ___\nc) schön → die ___\nd) warm → die ___\ne) kalt → die ___\nf) groß → die ___"
  ],
  "structured": [
   {
    "title": "Nomen, Verb oder Adjektiv? Schreibe die Wortart:",
    "items": [
     {
      "parts": [
       "Haus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nomen"
       }
      ]
     },
     {
      "parts": [
       "laufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Verb"
       }
      ]
     },
     {
      "parts": [
       "schön → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Adjektiv"
       }
      ]
     },
     {
      "parts": [
       "spielen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Verb"
       }
      ]
     },
     {
      "parts": [
       "schnell → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Adjektiv"
       }
      ]
     },
     {
      "parts": [
       "Blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nomen"
       }
      ]
     },
     {
      "parts": [
       "lesen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Verb"
       }
      ]
     },
     {
      "parts": [
       "kalt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Adjektiv"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe das Nomen groß:",
    "items": [
     {
      "parts": [
       "hund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund",
        "alt": [],
        "caseSensitive": true
       }
      ]
     },
     {
      "parts": [
       "blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blume",
        "alt": [],
        "caseSensitive": true
       }
      ]
     },
     {
      "parts": [
       "kind → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kind",
        "alt": [],
        "caseSensitive": true
       }
      ]
     },
     {
      "parts": [
       "baum → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum",
        "alt": [],
        "caseSensitive": true
       }
      ]
     },
     {
      "parts": [
       "schule → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schule",
        "alt": [],
        "caseSensitive": true
       }
      ]
     },
     {
      "parts": [
       "buch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Buch",
        "alt": [],
        "caseSensitive": true
       }
      ]
     }
    ]
   },
   {
    "title": "Finde das Adjektiv im Satz und schreibe es auf:",
    "items": [
     {
      "parts": [
       "Der große Hund bellt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "große"
       }
      ]
     },
     {
      "parts": [
       "Die rote Blume blüht. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "rote"
       }
      ]
     },
     {
      "parts": [
       "Das kleine Kind lacht. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kleine"
       }
      ]
     },
     {
      "parts": [
       "Der schnelle Zug fährt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "schnelle"
       }
      ]
     },
     {
      "parts": [
       "Die kalte Milch schmeckt gut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kalte"
       }
      ]
     },
     {
      "parts": [
       "Das bunte Bild hängt an der Wand. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bunte"
       }
      ]
     }
    ]
   },
   {
    "title": "Finde das Verb im Satz und schreibe es auf:",
    "items": [
     {
      "parts": [
       "Der Hund bellt laut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bellt"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder spielen im Garten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "Mia liest ein Buch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "liest"
       }
      ]
     },
     {
      "parts": [
       "Wir singen ein Lied. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "singen"
       }
      ]
     },
     {
      "parts": [
       "Der Vogel fliegt hoch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fliegt"
       }
      ]
     },
     {
      "parts": [
       "Du lachst fröhlich. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lachst"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde aus dem Nomen ein Adjektiv:",
    "items": [
     {
      "parts": [
       "die Sonne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sonnig"
       }
      ]
     },
     {
      "parts": [
       "der Wind → ",
       ""
      ],
      "blanks": [
       {
        "answer": "windig"
       }
      ]
     },
     {
      "parts": [
       "der Regen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "regnerisch"
       }
      ]
     },
     {
      "parts": [
       "das Glück → ",
       ""
      ],
      "blanks": [
       {
        "answer": "glücklich"
       }
      ]
     },
     {
      "parts": [
       "der Durst → ",
       ""
      ],
      "blanks": [
       {
        "answer": "durstig"
       }
      ]
     },
     {
      "parts": [
       "der Hunger → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hungrig"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde aus dem Adjektiv ein Nomen mit Artikel:",
    "items": [
     {
      "parts": [
       "frei → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freiheit"
       }
      ]
     },
     {
      "parts": [
       "krank → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Krankheit"
       }
      ]
     },
     {
      "parts": [
       "schön → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schönheit"
       }
      ]
     },
     {
      "parts": [
       "warm → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wärme"
       }
      ]
     },
     {
      "parts": [
       "kalt → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kälte"
       }
      ]
     },
     {
      "parts": [
       "groß → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Größe"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-112"
 },
 {
  "s": "Deutsch",
  "g": 3,
  "topic": "Doppelte Mitlaute nach kurzem Vokal",
  "tasks": [
   "Welcher doppelte Mitlaut (oder tz) fehlt? Schreibe ihn ein:\na) Ba _ _ (zum Spielen) → ___\nb) So _ _ e (am Himmel) → ___\nc) Ka _ _ e (Tier) → ___\nd) Be _ _ (zum Schlafen) → ___\ne) Ko _ _ er (für die Reise) → ___\nf) Wa _ _ er (zum Trinken) → ___\ng) Schw _ _ en (im Wasser) → ___\nh) Mu _ _ er (Mama) → ___",
   "Schreibe das ganze Wort richtig:\na) Ba _ _ → ___\nb) So _ _ e → ___\nc) Ka _ _ e → ___\nd) Be _ _ → ___\ne) Ko _ _ er → ___\nf) Wa _ _ er → ___\ng) Schw _ _ en → ___\nh) Mu _ _ er → ___",
   "ck oder k? Schreibe das Wort richtig:\na) Ba _ en (Brot) → ___\nb) Ja _ e → ___\nc) De _ e → ___\nd) E _ e → ___\ne) Br _ e → ___\nf) Pa _ en → ___",
   "tz oder z? Schreibe das Wort richtig:\na) Ka _ e → ___\nb) M _ e → ___\nc) P _ e → ___\nd) Si _ en → ___\ne) Pla _ → ___\nf) Spi _ e → ___",
   "Welches Wort ist richtig geschrieben? Schreibe es ab:\na) Ball / Bal → ___\nb) Sonne / Sone → ___\nc) Kaze / Katze → ___\nd) Beten / Betten (schlafen) → ___\ne) Koffer / Kofer → ___\nf) Waser / Wasser → ___\ng) Mutter / Muter → ___\nh) Jacke / Jake → ___",
   "Kurzer oder langer Vokal? Schreibe kurz oder lang:\na) Ball → ___\nb) Tal → ___\nc) Sonne → ___\nd) Ofen → ___\ne) Mutter → ___\nf) Blume → ___"
  ],
  "structured": [
   {
    "title": "Welcher doppelte Mitlaut (oder tz) fehlt? Schreibe ihn ein:",
    "items": [
     {
      "parts": [
       "Ba _ _ (zum Spielen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ll"
       }
      ]
     },
     {
      "parts": [
       "So _ _ e (am Himmel) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nn"
       }
      ]
     },
     {
      "parts": [
       "Ka _ _ e (Tier) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tz"
       }
      ]
     },
     {
      "parts": [
       "Be _ _ (zum Schlafen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tt"
       }
      ]
     },
     {
      "parts": [
       "Ko _ _ er (für die Reise) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ff"
       }
      ]
     },
     {
      "parts": [
       "Wa _ _ er (zum Trinken) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ss"
       }
      ]
     },
     {
      "parts": [
       "Schw _ _ en (im Wasser) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mm"
       }
      ]
     },
     {
      "parts": [
       "Mu _ _ er (Mama) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tt"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe das ganze Wort richtig:",
    "items": [
     {
      "parts": [
       "Ba _ _ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "So _ _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne"
       }
      ]
     },
     {
      "parts": [
       "Ka _ _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze"
       }
      ]
     },
     {
      "parts": [
       "Be _ _ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bett"
       }
      ]
     },
     {
      "parts": [
       "Ko _ _ er → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Koffer"
       }
      ]
     },
     {
      "parts": [
       "Wa _ _ er → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser"
       }
      ]
     },
     {
      "parts": [
       "Schw _ _ en → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schwimmen"
       }
      ]
     },
     {
      "parts": [
       "Mu _ _ er → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mutter"
       }
      ]
     }
    ]
   },
   {
    "title": "ck oder k? Schreibe das Wort richtig:",
    "items": [
     {
      "parts": [
       "Ba _ en (Brot) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Backen"
       }
      ]
     },
     {
      "parts": [
       "Ja _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Jacke"
       }
      ]
     },
     {
      "parts": [
       "De _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Decke"
       }
      ]
     },
     {
      "parts": [
       "E _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ecke"
       }
      ]
     },
     {
      "parts": [
       "Br _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brücke"
       }
      ]
     },
     {
      "parts": [
       "Pa _ en → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Packen"
       }
      ]
     }
    ]
   },
   {
    "title": "tz oder z? Schreibe das Wort richtig:",
    "items": [
     {
      "parts": [
       "Ka _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze"
       }
      ]
     },
     {
      "parts": [
       "M _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mütze"
       }
      ]
     },
     {
      "parts": [
       "P _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pfütze"
       }
      ]
     },
     {
      "parts": [
       "Si _ en → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sitzen"
       }
      ]
     },
     {
      "parts": [
       "Pla _ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Platz"
       }
      ]
     },
     {
      "parts": [
       "Spi _ e → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Spitze"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort ist richtig geschrieben? Schreibe es ab:",
    "items": [
     {
      "parts": [
       "Ball / Bal → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Sonne / Sone → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne"
       }
      ]
     },
     {
      "parts": [
       "Kaze / Katze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze"
       }
      ]
     },
     {
      "parts": [
       "Beten / Betten (schlafen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Betten"
       }
      ]
     },
     {
      "parts": [
       "Koffer / Kofer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Koffer"
       }
      ]
     },
     {
      "parts": [
       "Waser / Wasser → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser"
       }
      ]
     },
     {
      "parts": [
       "Mutter / Muter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mutter"
       }
      ]
     },
     {
      "parts": [
       "Jacke / Jake → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Jacke"
       }
      ]
     }
    ]
   },
   {
    "title": "Kurzer oder langer Vokal? Schreibe kurz oder lang:",
    "items": [
     {
      "parts": [
       "Ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kurz"
       }
      ]
     },
     {
      "parts": [
       "Tal → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lang"
       }
      ]
     },
     {
      "parts": [
       "Sonne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kurz"
       }
      ]
     },
     {
      "parts": [
       "Ofen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lang"
       }
      ]
     },
     {
      "parts": [
       "Mutter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kurz"
       }
      ]
     },
     {
      "parts": [
       "Blume → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lang"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-113"
 },
 {
  "s": "Deutsch",
  "g": 3,
  "topic": "Wörtliche Rede: Satzzeichen richtig setzen",
  "tasks": [
   "Wo steht der Begleitsatz? Schreibe vorangestellt, nachgestellt oder eingeschoben:\na) Mia sagt: „Ich komme gleich.“ → ___\nb) „Ich komme gleich“, sagt Mia. → ___\nc) „Komm“, ruft Ben, „wir spielen!“ → ___\nd) Der Lehrer fragt: „Wer hat das Heft?“ → ___\ne) „Das ist mein Heft“, antwortet Lena. → ___\nf) „Pass auf“, warnt Tom, „das ist heiß!“ → ___",
   "Schreibe den ganzen Satz mit allen Satzzeichen richtig ab (Begleitsatz vorangestellt):\na) Mia sagt ich komme gleich → ___\nb) Ben ruft wir spielen Fußball → ___\nc) Lena fragt wo ist mein Heft → ___\nd) Tom ruft pass auf → ___\ne) Die Mutter sagt das Essen ist fertig → ___\nf) Der Lehrer fragt wer möchte vorlesen → ___",
   "Schreibe den ganzen Satz mit allen Satzzeichen richtig ab (Begleitsatz nachgestellt):\na) ich komme gleich sagt Mia → ___\nb) wir spielen Fußball ruft Ben → ___\nc) wo ist mein Heft fragt Lena → ___\nd) pass auf ruft Tom → ___\ne) das Essen ist fertig sagt die Mutter → ___\nf) wer möchte vorlesen fragt der Lehrer → ___",
   "Welches Satzzeichen steht am Ende der wörtlichen Rede? Schreibe . ? oder ! :\na) Ben ruft: „Wir spielen Fußball _“ → ___\nb) Lena fragt: „Wo ist mein Heft _“ → ___\nc) Tom ruft: „Pass auf _“ → ___\nd) Mia sagt: „Ich komme gleich _“ → ___\ne) Anna fragt: „Kommst du mit _“ → ___\nf) Paul ruft: „Hilfe _“ → ___",
   "Ist der Satz richtig gezeichnet? Schreibe ja oder nein:\na) Mia sagt: „Ich komme gleich.“ → ___\nb) Mia sagt „Ich komme gleich.“ → ___\nc) „Ich komme gleich“, sagt Mia. → ___\nd) „Ich komme gleich“ sagt Mia. → ___\ne) Lena fragt: „Wo ist mein Heft?“ → ___\nf) Lena fragt: „Wo ist mein Heft.“ → ___",
   "Schreibe den Satz so um, dass der Begleitsatz nachgestellt ist:\na) Mia sagt: „Ich komme gleich.“ → ___\nb) Ben ruft: „Wir spielen Fußball.“ → ___\nc) Lena fragt: „Wo ist mein Heft?“ → ___\nd) Tom ruft: „Pass auf!“ → ___\ne) Die Mutter sagt: „Das Essen ist fertig.“ → ___\nf) Anna fragt: „Kommst du mit?“ → ___"
  ],
  "structured": [
   {
    "title": "Wo steht der Begleitsatz? Schreibe vorangestellt, nachgestellt oder eingeschoben:",
    "items": [
     {
      "parts": [
       "Mia sagt: „Ich komme gleich.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "vorangestellt"
       }
      ]
     },
     {
      "parts": [
       "„Ich komme gleich“, sagt Mia. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nachgestellt"
       }
      ]
     },
     {
      "parts": [
       "„Komm“, ruft Ben, „wir spielen!“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "eingeschoben"
       }
      ]
     },
     {
      "parts": [
       "Der Lehrer fragt: „Wer hat das Heft?“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "vorangestellt"
       }
      ]
     },
     {
      "parts": [
       "„Das ist mein Heft“, antwortet Lena. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nachgestellt"
       }
      ]
     },
     {
      "parts": [
       "„Pass auf“, warnt Tom, „das ist heiß!“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "eingeschoben"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den ganzen Satz mit allen Satzzeichen richtig ab (Begleitsatz vorangestellt):",
    "items": [
     {
      "parts": [
       "Mia sagt ich komme gleich → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mia sagt: „Ich komme gleich.“",
        "alt": [
         "Mia sagt: \"Ich komme gleich.\"",
         "Mia sagt: “Ich komme gleich.“"
        ]
       }
      ]
     },
     {
      "parts": [
       "Ben ruft wir spielen Fußball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ben ruft: „Wir spielen Fußball.“",
        "alt": [
         "Ben ruft: \"Wir spielen Fußball.\"",
         "Ben ruft: “Wir spielen Fußball.“"
        ]
       }
      ]
     },
     {
      "parts": [
       "Lena fragt wo ist mein Heft → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lena fragt: „Wo ist mein Heft?“",
        "alt": [
         "Lena fragt: \"Wo ist mein Heft?\"",
         "Lena fragt: “Wo ist mein Heft?“"
        ]
       }
      ]
     },
     {
      "parts": [
       "Tom ruft pass auf → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tom ruft: „Pass auf!“",
        "alt": [
         "Tom ruft: \"Pass auf!\"",
         "Tom ruft: “Pass auf!“"
        ]
       }
      ]
     },
     {
      "parts": [
       "Die Mutter sagt das Essen ist fertig → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Die Mutter sagt: „Das Essen ist fertig.“",
        "alt": [
         "Die Mutter sagt: \"Das Essen ist fertig.\"",
         "Die Mutter sagt: “Das Essen ist fertig.“"
        ]
       }
      ]
     },
     {
      "parts": [
       "Der Lehrer fragt wer möchte vorlesen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Der Lehrer fragt: „Wer möchte vorlesen?“",
        "alt": [
         "Der Lehrer fragt: \"Wer möchte vorlesen?\"",
         "Der Lehrer fragt: “Wer möchte vorlesen?“"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den ganzen Satz mit allen Satzzeichen richtig ab (Begleitsatz nachgestellt):",
    "items": [
     {
      "parts": [
       "ich komme gleich sagt Mia → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Ich komme gleich“, sagt Mia.",
        "alt": [
         "\"Ich komme gleich\", sagt Mia.",
         "“Ich komme gleich“, sagt Mia."
        ]
       }
      ]
     },
     {
      "parts": [
       "wir spielen Fußball ruft Ben → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Wir spielen Fußball“, ruft Ben.",
        "alt": [
         "\"Wir spielen Fußball\", ruft Ben.",
         "“Wir spielen Fußball“, ruft Ben."
        ]
       }
      ]
     },
     {
      "parts": [
       "wo ist mein Heft fragt Lena → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Wo ist mein Heft?“, fragt Lena.",
        "alt": [
         "\"Wo ist mein Heft?\", fragt Lena.",
         "“Wo ist mein Heft?“, fragt Lena."
        ]
       }
      ]
     },
     {
      "parts": [
       "pass auf ruft Tom → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Pass auf!“, ruft Tom.",
        "alt": [
         "\"Pass auf!\", ruft Tom.",
         "“Pass auf!“, ruft Tom."
        ]
       }
      ]
     },
     {
      "parts": [
       "das Essen ist fertig sagt die Mutter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Das Essen ist fertig“, sagt die Mutter.",
        "alt": [
         "\"Das Essen ist fertig\", sagt die Mutter.",
         "“Das Essen ist fertig“, sagt die Mutter."
        ]
       }
      ]
     },
     {
      "parts": [
       "wer möchte vorlesen fragt der Lehrer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Wer möchte vorlesen?“, fragt der Lehrer.",
        "alt": [
         "\"Wer möchte vorlesen?\", fragt der Lehrer.",
         "“Wer möchte vorlesen?“, fragt der Lehrer."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Satzzeichen steht am Ende der wörtlichen Rede? Schreibe . ? oder ! :",
    "items": [
     {
      "parts": [
       "Ben ruft: „Wir spielen Fußball _“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "."
       }
      ]
     },
     {
      "parts": [
       "Lena fragt: „Wo ist mein Heft _“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "?"
       }
      ]
     },
     {
      "parts": [
       "Tom ruft: „Pass auf _“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "!"
       }
      ]
     },
     {
      "parts": [
       "Mia sagt: „Ich komme gleich _“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "."
       }
      ]
     },
     {
      "parts": [
       "Anna fragt: „Kommst du mit _“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "?"
       }
      ]
     },
     {
      "parts": [
       "Paul ruft: „Hilfe _“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "!"
       }
      ]
     }
    ]
   },
   {
    "title": "Ist der Satz richtig gezeichnet? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Mia sagt: „Ich komme gleich.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Mia sagt „Ich komme gleich.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "„Ich komme gleich“, sagt Mia. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "„Ich komme gleich“ sagt Mia. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Lena fragt: „Wo ist mein Heft?“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Lena fragt: „Wo ist mein Heft.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den Satz so um, dass der Begleitsatz nachgestellt ist:",
    "items": [
     {
      "parts": [
       "Mia sagt: „Ich komme gleich.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Ich komme gleich“, sagt Mia.",
        "alt": [
         "\"Ich komme gleich\", sagt Mia.",
         "“Ich komme gleich“, sagt Mia."
        ]
       }
      ]
     },
     {
      "parts": [
       "Ben ruft: „Wir spielen Fußball.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Wir spielen Fußball“, ruft Ben.",
        "alt": [
         "\"Wir spielen Fußball\", ruft Ben.",
         "“Wir spielen Fußball“, ruft Ben."
        ]
       }
      ]
     },
     {
      "parts": [
       "Lena fragt: „Wo ist mein Heft?“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Wo ist mein Heft?“, fragt Lena.",
        "alt": [
         "\"Wo ist mein Heft?\", fragt Lena.",
         "“Wo ist mein Heft?“, fragt Lena."
        ]
       }
      ]
     },
     {
      "parts": [
       "Tom ruft: „Pass auf!“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Pass auf!“, ruft Tom.",
        "alt": [
         "\"Pass auf!\", ruft Tom.",
         "“Pass auf!“, ruft Tom."
        ]
       }
      ]
     },
     {
      "parts": [
       "Die Mutter sagt: „Das Essen ist fertig.“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Das Essen ist fertig“, sagt die Mutter.",
        "alt": [
         "\"Das Essen ist fertig\", sagt die Mutter.",
         "“Das Essen ist fertig“, sagt die Mutter."
        ]
       }
      ]
     },
     {
      "parts": [
       "Anna fragt: „Kommst du mit?“ → ",
       ""
      ],
      "blanks": [
       {
        "answer": "„Kommst du mit?“, fragt Anna.",
        "alt": [
         "\"Kommst du mit?\", fragt Anna.",
         "“Kommst du mit?“, fragt Anna."
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-114"
 },
 {
  "s": "Deutsch",
  "g": 3,
  "topic": "Umlaute ableiten: ä oder e, äu oder eu",
  "tasks": [
   "Leite ab und schreibe das Wort mit ä:\na) Baum → die ___\nb) Hand → die ___\nc) kalt → ___\nd) warm → ___\ne) Ball → die ___\nf) Glas → die ___\ng) Nacht → die ___\nh) lang → ___",
   "ä oder e? Leite ab und schreibe das ganze Wort:\na) B _ r (die Bären) → ___\nb) K _ se (kein verwandtes Wort mit a) → ___\nc) W _ lder (der Wald) → ___\nd) M _ dchen (die Maid) → ___\ne) L _ ffel (kein verwandtes Wort mit a) → ___\nf) St _ rke (stark) → ___",
   "Leite ab und schreibe das Wort mit äu:\na) Haus → die ___\nb) Maus → die ___\nc) Baum → die ___\nd) laufen → er ___\ne) kaufen → der ___\nf) Traum → die ___",
   "äu oder eu? Schreibe das ganze Wort richtig:\na) H _ ser (das Haus) → ___\nb) Fr _ nde (neu: Freund) → ___\nc) M _ se (die Maus) → ___\nd) L _ te (Personen) → ___\ne) tr _ men (der Traum) → ___\nf) n _ n (Zahl) → ___",
   "Schreibe die Einzahl, von der das Wort abgeleitet ist:\na) Bäume → der ___\nb) Häuser → das ___\nc) Mäuse → die ___\nd) Hände → die ___\ne) Bälle → der ___\nf) Träume → der ___",
   "Welches Wort ist richtig geschrieben? Schreibe es ab:\na) Bär / Ber → ___\nb) Häuser / Heuser → ___\nc) Freunde / Fräunde → ___\nd) Mäuse / Meuse → ___\ne) Kälte / Kelte → ___\nf) Leute / Läute → ___"
  ],
  "structured": [
   {
    "title": "Leite ab und schreibe das Wort mit ä:",
    "items": [
     {
      "parts": [
       "Baum → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bäume"
       }
      ]
     },
     {
      "parts": [
       "Hand → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hände"
       }
      ]
     },
     {
      "parts": [
       "kalt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kälter"
       }
      ]
     },
     {
      "parts": [
       "warm → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wärmer"
       }
      ]
     },
     {
      "parts": [
       "Ball → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bälle"
       }
      ]
     },
     {
      "parts": [
       "Glas → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Gläser"
       }
      ]
     },
     {
      "parts": [
       "Nacht → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nächte"
       }
      ]
     },
     {
      "parts": [
       "lang → ",
       ""
      ],
      "blanks": [
       {
        "answer": "länger"
       }
      ]
     }
    ]
   },
   {
    "title": "ä oder e? Leite ab und schreibe das ganze Wort:",
    "items": [
     {
      "parts": [
       "B _ r (die Bären) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bär"
       }
      ]
     },
     {
      "parts": [
       "K _ se (kein verwandtes Wort mit a) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Käse"
       }
      ]
     },
     {
      "parts": [
       "W _ lder (der Wald) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wälder"
       }
      ]
     },
     {
      "parts": [
       "M _ dchen (die Maid) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mädchen"
       }
      ]
     },
     {
      "parts": [
       "L _ ffel (kein verwandtes Wort mit a) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Löffel"
       }
      ]
     },
     {
      "parts": [
       "St _ rke (stark) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Stärke"
       }
      ]
     }
    ]
   },
   {
    "title": "Leite ab und schreibe das Wort mit äu:",
    "items": [
     {
      "parts": [
       "Haus → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Häuser"
       }
      ]
     },
     {
      "parts": [
       "Maus → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mäuse"
       }
      ]
     },
     {
      "parts": [
       "Baum → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bäume"
       }
      ]
     },
     {
      "parts": [
       "laufen → er ",
       ""
      ],
      "blanks": [
       {
        "answer": "läuft"
       }
      ]
     },
     {
      "parts": [
       "kaufen → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Käufer"
       }
      ]
     },
     {
      "parts": [
       "Traum → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Träume"
       }
      ]
     }
    ]
   },
   {
    "title": "äu oder eu? Schreibe das ganze Wort richtig:",
    "items": [
     {
      "parts": [
       "H _ ser (das Haus) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Häuser"
       }
      ]
     },
     {
      "parts": [
       "Fr _ nde (neu: Freund) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freunde"
       }
      ]
     },
     {
      "parts": [
       "M _ se (die Maus) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mäuse"
       }
      ]
     },
     {
      "parts": [
       "L _ te (Personen) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Leute"
       }
      ]
     },
     {
      "parts": [
       "tr _ men (der Traum) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "träumen"
       }
      ]
     },
     {
      "parts": [
       "n _ n (Zahl) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "neun"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe die Einzahl, von der das Wort abgeleitet ist:",
    "items": [
     {
      "parts": [
       "Bäume → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum"
       }
      ]
     },
     {
      "parts": [
       "Häuser → das ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haus"
       }
      ]
     },
     {
      "parts": [
       "Mäuse → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Maus"
       }
      ]
     },
     {
      "parts": [
       "Hände → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hand"
       }
      ]
     },
     {
      "parts": [
       "Bälle → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball"
       }
      ]
     },
     {
      "parts": [
       "Träume → der ",
       ""
      ],
      "blanks": [
       {
        "answer": "Traum"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Wort ist richtig geschrieben? Schreibe es ab:",
    "items": [
     {
      "parts": [
       "Bär / Ber → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bär"
       }
      ]
     },
     {
      "parts": [
       "Häuser / Heuser → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Häuser"
       }
      ]
     },
     {
      "parts": [
       "Freunde / Fräunde → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freunde"
       }
      ]
     },
     {
      "parts": [
       "Mäuse / Meuse → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mäuse"
       }
      ]
     },
     {
      "parts": [
       "Kälte / Kelte → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kälte"
       }
      ]
     },
     {
      "parts": [
       "Leute / Läute → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Leute"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-115"
 },
 {
  "s": "Deutsch",
  "g": 4,
  "topic": "Futur: die Zukunft mit werden",
  "tasks": [
   "Setze werden in der richtigen Form ein:\na) ich ___ spielen\nb) du ___ spielen\nc) er ___ spielen\nd) wir ___ spielen\ne) ihr ___ spielen\nf) sie (Mehrzahl) ___ spielen\ng) du ___ lesen\nh) es ___ regnen",
   "Schreibe den Satz im Futur:\na) Ich spiele Fußball. → Ich ___ Fußball ___.\nb) Du liest ein Buch. → Du ___ ein Buch ___.\nc) Er geht nach Hause. → Er ___ nach Hause ___.\nd) Wir lernen Deutsch. → Wir ___ Deutsch ___.\ne) Ihr singt ein Lied. → Ihr ___ ein Lied ___.\nf) Sie (Mehrzahl) kommen morgen. → Sie ___ morgen ___.",
   "Welche Zeitform ist das? Schreibe Präsens, Präteritum, Perfekt oder Futur:\na) ich spiele → ___\nb) ich spielte → ___\nc) ich habe gespielt → ___\nd) ich werde spielen → ___\ne) wir werden laufen → ___\nf) wir liefen → ___\ng) du liest → ___\nh) du hast gelesen → ___",
   "Schreibe den Satz im Futur:\na) Morgen regnet es. → Morgen ___ es ___.\nb) Nächste Woche fahren wir ans Meer. → Nächste Woche ___ wir ans Meer ___.\nc) Bald bist du zehn Jahre alt. → Bald ___ du zehn Jahre alt ___.\nd) Heute Abend sehe ich einen Film. → Heute Abend ___ ich einen Film ___.\ne) Im Sommer besucht ihr Oma. → Im Sommer ___ ihr Oma ___.\nf) Später kauft er ein Fahrrad. → Später ___ er ein Fahrrad ___.",
   "Setze das Verb in der Grundform ein:\na) Ich werde morgen ___. (kommen)\nb) Du wirst ein Buch ___. (lesen)\nc) Sie wird ein Lied ___. (singen)\nd) Wir werden Fußball ___. (spielen)\ne) Ihr werdet nach Hause ___. (gehen)\nf) Sie werden bald ___. (schlafen)",
   "Welche Form von werden ist richtig? Schreibe sie ab:\na) ich werde / ich wird → ___\nb) du wirst / du werdest → ___\nc) er wird / er werde → ___\nd) wir werden / wir wird → ___\ne) ihr werdet / ihr werden → ___\nf) sie werden / sie wird (Mehrzahl) → ___"
  ],
  "structured": [
   {
    "title": "Setze werden in der richtigen Form ein:",
    "items": [
     {
      "parts": [
       "ich ",
       " spielen"
      ],
      "blanks": [
       {
        "answer": "werde"
       }
      ]
     },
     {
      "parts": [
       "du ",
       " spielen"
      ],
      "blanks": [
       {
        "answer": "wirst"
       }
      ]
     },
     {
      "parts": [
       "er ",
       " spielen"
      ],
      "blanks": [
       {
        "answer": "wird"
       }
      ]
     },
     {
      "parts": [
       "wir ",
       " spielen"
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     },
     {
      "parts": [
       "ihr ",
       " spielen"
      ],
      "blanks": [
       {
        "answer": "werdet"
       }
      ]
     },
     {
      "parts": [
       "sie (Mehrzahl) ",
       " spielen"
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     },
     {
      "parts": [
       "du ",
       " lesen"
      ],
      "blanks": [
       {
        "answer": "wirst"
       }
      ]
     },
     {
      "parts": [
       "es ",
       " regnen"
      ],
      "blanks": [
       {
        "answer": "wird"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den Satz im Futur:",
    "items": [
     {
      "parts": [
       "Ich spiele Fußball. → Ich ",
       " Fußball ",
       "."
      ],
      "blanks": [
       {
        "answer": "werde"
       },
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "Du liest ein Buch. → Du ",
       " ein Buch ",
       "."
      ],
      "blanks": [
       {
        "answer": "wirst"
       },
       {
        "answer": "lesen"
       }
      ]
     },
     {
      "parts": [
       "Er geht nach Hause. → Er ",
       " nach Hause ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "gehen"
       }
      ]
     },
     {
      "parts": [
       "Wir lernen Deutsch. → Wir ",
       " Deutsch ",
       "."
      ],
      "blanks": [
       {
        "answer": "werden"
       },
       {
        "answer": "lernen"
       }
      ]
     },
     {
      "parts": [
       "Ihr singt ein Lied. → Ihr ",
       " ein Lied ",
       "."
      ],
      "blanks": [
       {
        "answer": "werdet"
       },
       {
        "answer": "singen"
       }
      ]
     },
     {
      "parts": [
       "Sie (Mehrzahl) kommen morgen. → Sie ",
       " morgen ",
       "."
      ],
      "blanks": [
       {
        "answer": "werden"
       },
       {
        "answer": "kommen"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Zeitform ist das? Schreibe Präsens, Präteritum, Perfekt oder Futur:",
    "items": [
     {
      "parts": [
       "ich spiele → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Präsens"
       }
      ]
     },
     {
      "parts": [
       "ich spielte → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Präteritum"
       }
      ]
     },
     {
      "parts": [
       "ich habe gespielt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Perfekt"
       }
      ]
     },
     {
      "parts": [
       "ich werde spielen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Futur"
       }
      ]
     },
     {
      "parts": [
       "wir werden laufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Futur"
       }
      ]
     },
     {
      "parts": [
       "wir liefen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Präteritum"
       }
      ]
     },
     {
      "parts": [
       "du liest → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Präsens"
       }
      ]
     },
     {
      "parts": [
       "du hast gelesen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Perfekt"
       }
      ]
     }
    ]
   },
   {
    "title": "Schreibe den Satz im Futur:",
    "items": [
     {
      "parts": [
       "Morgen regnet es. → Morgen ",
       " es ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "regnen"
       }
      ]
     },
     {
      "parts": [
       "Nächste Woche fahren wir ans Meer. → Nächste Woche ",
       " wir ans Meer ",
       "."
      ],
      "blanks": [
       {
        "answer": "werden"
       },
       {
        "answer": "fahren"
       }
      ]
     },
     {
      "parts": [
       "Bald bist du zehn Jahre alt. → Bald ",
       " du zehn Jahre alt ",
       "."
      ],
      "blanks": [
       {
        "answer": "wirst"
       },
       {
        "answer": "sein"
       }
      ]
     },
     {
      "parts": [
       "Heute Abend sehe ich einen Film. → Heute Abend ",
       " ich einen Film ",
       "."
      ],
      "blanks": [
       {
        "answer": "werde"
       },
       {
        "answer": "sehen"
       }
      ]
     },
     {
      "parts": [
       "Im Sommer besucht ihr Oma. → Im Sommer ",
       " ihr Oma ",
       "."
      ],
      "blanks": [
       {
        "answer": "werdet"
       },
       {
        "answer": "besuchen"
       }
      ]
     },
     {
      "parts": [
       "Später kauft er ein Fahrrad. → Später ",
       " er ein Fahrrad ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "kaufen"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze das Verb in der Grundform ein:",
    "items": [
     {
      "parts": [
       "Ich werde morgen ",
       ". (kommen)"
      ],
      "blanks": [
       {
        "answer": "kommen"
       }
      ]
     },
     {
      "parts": [
       "Du wirst ein Buch ",
       ". (lesen)"
      ],
      "blanks": [
       {
        "answer": "lesen"
       }
      ]
     },
     {
      "parts": [
       "Sie wird ein Lied ",
       ". (singen)"
      ],
      "blanks": [
       {
        "answer": "singen"
       }
      ]
     },
     {
      "parts": [
       "Wir werden Fußball ",
       ". (spielen)"
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "Ihr werdet nach Hause ",
       ". (gehen)"
      ],
      "blanks": [
       {
        "answer": "gehen"
       }
      ]
     },
     {
      "parts": [
       "Sie werden bald ",
       ". (schlafen)"
      ],
      "blanks": [
       {
        "answer": "schlafen"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Form von werden ist richtig? Schreibe sie ab:",
    "items": [
     {
      "parts": [
       "ich werde / ich wird → ",
       ""
      ],
      "blanks": [
       {
        "answer": "werde"
       }
      ]
     },
     {
      "parts": [
       "du wirst / du werdest → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wirst"
       }
      ]
     },
     {
      "parts": [
       "er wird / er werde → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wird"
       }
      ]
     },
     {
      "parts": [
       "wir werden / wir wird → ",
       ""
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     },
     {
      "parts": [
       "ihr werdet / ihr werden → ",
       ""
      ],
      "blanks": [
       {
        "answer": "werdet"
       }
      ]
     },
     {
      "parts": [
       "sie werden / sie wird (Mehrzahl) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-116"
 },
 {
  "s": "Deutsch",
  "g": 4,
  "topic": "Satzglieder bestimmen: Subjekt, Prädikat und Ergänzungen",
  "tasks": [
   "Frage nach dem Subjekt (Wer oder was?) und schreibe es auf:\na) Der Hund bellt laut. → ___\nb) Die Kinder spielen im Garten. → ___\nc) Mia liest ein Buch. → ___\nd) Der schnelle Zug fährt ab. → ___\ne) Am Abend scheint der Mond. → ___\nf) Wir singen ein Lied. → ___",
   "Frage nach dem Prädikat (Was tut ...?) und schreibe es auf:\na) Der Hund bellt laut. → ___\nb) Die Kinder spielen im Garten. → ___\nc) Mia liest ein Buch. → ___\nd) Der schnelle Zug fährt ab. → ___\ne) Am Abend scheint der Mond. → ___\nf) Wir singen ein Lied. → ___",
   "Frage nach der Akkusativergänzung (Wen oder was?) und schreibe sie auf:\na) Mia liest ein Buch. → ___\nb) Wir singen ein Lied. → ___\nc) Der Hund frisst einen Knochen. → ___\nd) Ben kauft einen Ball. → ___\ne) Lena malt ein Bild. → ___\nf) Ich sehe den Mond. → ___",
   "Frage nach der Dativergänzung (Wem?) und schreibe sie auf:\na) Ich helfe meiner Mutter. → ___\nb) Ben gibt dem Hund einen Knochen. → ___\nc) Lena schenkt ihrer Freundin ein Buch. → ___\nd) Wir danken dem Lehrer. → ___\ne) Das Buch gehört meinem Bruder. → ___\nf) Mia antwortet der Lehrerin. → ___",
   "Frage nach der adverbialen Bestimmung des Ortes (Wo?) und schreibe sie auf:\na) Die Kinder spielen im Garten. → ___\nb) Der Hund schläft unter dem Tisch. → ___\nc) Mia liest in ihrem Zimmer. → ___\nd) Wir treffen uns auf dem Schulhof. → ___\ne) Der Vogel sitzt auf dem Baum. → ___\nf) Ben wartet vor der Schule. → ___",
   "Welches Satzglied ist unterstrichen? Schreibe Subjekt, Prädikat, Akkusativergänzung, Dativergänzung oder Ortsangabe:\na) „Der Hund“ bellt laut. → ___\nb) Der Hund „bellt“ laut. → ___\nc) Mia liest „ein Buch“. → ___\nd) Ich helfe „meiner Mutter“. → ___\ne) Die Kinder spielen „im Garten“. → ___\nf) „Wir“ singen ein Lied. → ___"
  ],
  "structured": [
   {
    "title": "Frage nach dem Subjekt (Wer oder was?) und schreibe es auf:",
    "items": [
     {
      "parts": [
       "Der Hund bellt laut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Der Hund"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder spielen im Garten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Die Kinder"
       }
      ]
     },
     {
      "parts": [
       "Mia liest ein Buch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mia"
       }
      ]
     },
     {
      "parts": [
       "Der schnelle Zug fährt ab. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Der schnelle Zug"
       }
      ]
     },
     {
      "parts": [
       "Am Abend scheint der Mond. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "der Mond"
       }
      ]
     },
     {
      "parts": [
       "Wir singen ein Lied. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wir"
       }
      ]
     }
    ]
   },
   {
    "title": "Frage nach dem Prädikat (Was tut ...?) und schreibe es auf:",
    "items": [
     {
      "parts": [
       "Der Hund bellt laut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bellt"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder spielen im Garten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spielen"
       }
      ]
     },
     {
      "parts": [
       "Mia liest ein Buch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "liest"
       }
      ]
     },
     {
      "parts": [
       "Der schnelle Zug fährt ab. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fährt ab"
       }
      ]
     },
     {
      "parts": [
       "Am Abend scheint der Mond. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "scheint"
       }
      ]
     },
     {
      "parts": [
       "Wir singen ein Lied. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "singen"
       }
      ]
     }
    ]
   },
   {
    "title": "Frage nach der Akkusativergänzung (Wen oder was?) und schreibe sie auf:",
    "items": [
     {
      "parts": [
       "Mia liest ein Buch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ein Buch"
       }
      ]
     },
     {
      "parts": [
       "Wir singen ein Lied. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ein Lied"
       }
      ]
     },
     {
      "parts": [
       "Der Hund frisst einen Knochen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "einen Knochen"
       }
      ]
     },
     {
      "parts": [
       "Ben kauft einen Ball. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "einen Ball"
       }
      ]
     },
     {
      "parts": [
       "Lena malt ein Bild. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ein Bild"
       }
      ]
     },
     {
      "parts": [
       "Ich sehe den Mond. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "den Mond"
       }
      ]
     }
    ]
   },
   {
    "title": "Frage nach der Dativergänzung (Wem?) und schreibe sie auf:",
    "items": [
     {
      "parts": [
       "Ich helfe meiner Mutter. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "meiner Mutter"
       }
      ]
     },
     {
      "parts": [
       "Ben gibt dem Hund einen Knochen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dem Hund"
       }
      ]
     },
     {
      "parts": [
       "Lena schenkt ihrer Freundin ein Buch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ihrer Freundin"
       }
      ]
     },
     {
      "parts": [
       "Wir danken dem Lehrer. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dem Lehrer"
       }
      ]
     },
     {
      "parts": [
       "Das Buch gehört meinem Bruder. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "meinem Bruder"
       }
      ]
     },
     {
      "parts": [
       "Mia antwortet der Lehrerin. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "der Lehrerin"
       }
      ]
     }
    ]
   },
   {
    "title": "Frage nach der adverbialen Bestimmung des Ortes (Wo?) und schreibe sie auf:",
    "items": [
     {
      "parts": [
       "Die Kinder spielen im Garten. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "im Garten"
       }
      ]
     },
     {
      "parts": [
       "Der Hund schläft unter dem Tisch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "unter dem Tisch"
       }
      ]
     },
     {
      "parts": [
       "Mia liest in ihrem Zimmer. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "in ihrem Zimmer"
       }
      ]
     },
     {
      "parts": [
       "Wir treffen uns auf dem Schulhof. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "auf dem Schulhof"
       }
      ]
     },
     {
      "parts": [
       "Der Vogel sitzt auf dem Baum. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "auf dem Baum"
       }
      ]
     },
     {
      "parts": [
       "Ben wartet vor der Schule. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "vor der Schule"
       }
      ]
     }
    ]
   },
   {
    "title": "Welches Satzglied ist unterstrichen? Schreibe Subjekt, Prädikat, Akkusativergänzung, Dativergänzung oder Ortsangabe:",
    "items": [
     {
      "parts": [
       "„Der Hund“ bellt laut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Subjekt"
       }
      ]
     },
     {
      "parts": [
       "Der Hund „bellt“ laut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Prädikat"
       }
      ]
     },
     {
      "parts": [
       "Mia liest „ein Buch“. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Akkusativergänzung"
       }
      ]
     },
     {
      "parts": [
       "Ich helfe „meiner Mutter“. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Dativergänzung"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder spielen „im Garten“. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ortsangabe"
       }
      ]
     },
     {
      "parts": [
       "„Wir“ singen ein Lied. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Subjekt"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-117"
 },
 {
  "s": "Deutsch",
  "g": 4,
  "topic": "Aktiv und Passiv unterscheiden",
  "tasks": [
   "Aktiv oder Passiv? Schreibe Aktiv oder Passiv:\na) Der Hund frisst den Knochen. → ___\nb) Der Knochen wird gefressen. → ___\nc) Mia liest ein Buch. → ___\nd) Das Buch wird gelesen. → ___\ne) Das Haus wird gebaut. → ___\nf) Die Arbeiter bauen das Haus. → ___\ng) Der Kuchen wird gebacken. → ___\nh) Die Bäckerin backt den Kuchen. → ___",
   "Setze den Satz ins Passiv (Präsens):\na) Der Hund frisst den Knochen. → Der Knochen ___ vom Hund ___.\nb) Mia liest ein Buch. → Das Buch ___ von Mia ___.\nc) Die Arbeiter bauen das Haus. → Das Haus ___ von den Arbeitern ___.\nd) Die Bäckerin backt den Kuchen. → Der Kuchen ___ von der Bäckerin ___.\ne) Ben malt ein Bild. → Das Bild ___ von Ben ___.\nf) Der Lehrer lobt die Kinder. → Die Kinder ___ vom Lehrer ___.",
   "Setze den Satz ins Aktiv:\na) Der Knochen wird vom Hund gefressen. → Der Hund ___ den Knochen.\nb) Das Buch wird von Mia gelesen. → Mia ___ das Buch.\nc) Das Haus wird von den Arbeitern gebaut. → Die Arbeiter ___ das Haus.\nd) Der Kuchen wird von der Bäckerin gebacken. → Die Bäckerin ___ den Kuchen.\ne) Das Bild wird von Ben gemalt. → Ben ___ das Bild.\nf) Die Kinder werden vom Lehrer gelobt. → Der Lehrer ___ die Kinder.",
   "Setze die richtige Form von werden ein (Passiv):\na) Das Haus ___ gebaut.\nb) Die Kinder ___ gelobt.\nc) Der Kuchen ___ gebacken.\nd) Die Bücher ___ gelesen.\ne) Das Lied ___ gesungen.\nf) Die Fenster ___ geputzt.",
   "Bilde das Partizip für das Passiv:\na) bauen → ___\nb) lesen → ___\nc) backen → ___\nd) malen → ___\ne) loben → ___\nf) singen → ___\ng) fressen → ___\nh) putzen → ___",
   "Wer handelt im Passivsatz? Schreibe die Person oder das Tier auf:\na) Der Knochen wird vom Hund gefressen. → ___\nb) Das Buch wird von Mia gelesen. → ___\nc) Das Haus wird von den Arbeitern gebaut. → ___\nd) Der Kuchen wird von der Bäckerin gebacken. → ___\ne) Das Bild wird von Ben gemalt. → ___\nf) Die Kinder werden vom Lehrer gelobt. → ___"
  ],
  "structured": [
   {
    "title": "Aktiv oder Passiv? Schreibe Aktiv oder Passiv:",
    "items": [
     {
      "parts": [
       "Der Hund frisst den Knochen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Aktiv"
       }
      ]
     },
     {
      "parts": [
       "Der Knochen wird gefressen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Passiv"
       }
      ]
     },
     {
      "parts": [
       "Mia liest ein Buch. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Aktiv"
       }
      ]
     },
     {
      "parts": [
       "Das Buch wird gelesen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Passiv"
       }
      ]
     },
     {
      "parts": [
       "Das Haus wird gebaut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Passiv"
       }
      ]
     },
     {
      "parts": [
       "Die Arbeiter bauen das Haus. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Aktiv"
       }
      ]
     },
     {
      "parts": [
       "Der Kuchen wird gebacken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Passiv"
       }
      ]
     },
     {
      "parts": [
       "Die Bäckerin backt den Kuchen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Aktiv"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze den Satz ins Passiv (Präsens):",
    "items": [
     {
      "parts": [
       "Der Hund frisst den Knochen. → Der Knochen ",
       " vom Hund ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "gefressen"
       }
      ]
     },
     {
      "parts": [
       "Mia liest ein Buch. → Das Buch ",
       " von Mia ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "gelesen"
       }
      ]
     },
     {
      "parts": [
       "Die Arbeiter bauen das Haus. → Das Haus ",
       " von den Arbeitern ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "gebaut"
       }
      ]
     },
     {
      "parts": [
       "Die Bäckerin backt den Kuchen. → Der Kuchen ",
       " von der Bäckerin ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "gebacken"
       }
      ]
     },
     {
      "parts": [
       "Ben malt ein Bild. → Das Bild ",
       " von Ben ",
       "."
      ],
      "blanks": [
       {
        "answer": "wird"
       },
       {
        "answer": "gemalt"
       }
      ]
     },
     {
      "parts": [
       "Der Lehrer lobt die Kinder. → Die Kinder ",
       " vom Lehrer ",
       "."
      ],
      "blanks": [
       {
        "answer": "werden"
       },
       {
        "answer": "gelobt"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze den Satz ins Aktiv:",
    "items": [
     {
      "parts": [
       "Der Knochen wird vom Hund gefressen. → Der Hund ",
       " den Knochen."
      ],
      "blanks": [
       {
        "answer": "frisst"
       }
      ]
     },
     {
      "parts": [
       "Das Buch wird von Mia gelesen. → Mia ",
       " das Buch."
      ],
      "blanks": [
       {
        "answer": "liest"
       }
      ]
     },
     {
      "parts": [
       "Das Haus wird von den Arbeitern gebaut. → Die Arbeiter ",
       " das Haus."
      ],
      "blanks": [
       {
        "answer": "bauen"
       }
      ]
     },
     {
      "parts": [
       "Der Kuchen wird von der Bäckerin gebacken. → Die Bäckerin ",
       " den Kuchen."
      ],
      "blanks": [
       {
        "answer": "backt"
       }
      ]
     },
     {
      "parts": [
       "Das Bild wird von Ben gemalt. → Ben ",
       " das Bild."
      ],
      "blanks": [
       {
        "answer": "malt"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder werden vom Lehrer gelobt. → Der Lehrer ",
       " die Kinder."
      ],
      "blanks": [
       {
        "answer": "lobt"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze die richtige Form von werden ein (Passiv):",
    "items": [
     {
      "parts": [
       "Das Haus ",
       " gebaut."
      ],
      "blanks": [
       {
        "answer": "wird"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder ",
       " gelobt."
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     },
     {
      "parts": [
       "Der Kuchen ",
       " gebacken."
      ],
      "blanks": [
       {
        "answer": "wird"
       }
      ]
     },
     {
      "parts": [
       "Die Bücher ",
       " gelesen."
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     },
     {
      "parts": [
       "Das Lied ",
       " gesungen."
      ],
      "blanks": [
       {
        "answer": "wird"
       }
      ]
     },
     {
      "parts": [
       "Die Fenster ",
       " geputzt."
      ],
      "blanks": [
       {
        "answer": "werden"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde das Partizip für das Passiv:",
    "items": [
     {
      "parts": [
       "bauen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gebaut"
       }
      ]
     },
     {
      "parts": [
       "lesen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gelesen"
       }
      ]
     },
     {
      "parts": [
       "backen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gebacken"
       }
      ]
     },
     {
      "parts": [
       "malen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gemalt"
       }
      ]
     },
     {
      "parts": [
       "loben → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gelobt"
       }
      ]
     },
     {
      "parts": [
       "singen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gesungen"
       }
      ]
     },
     {
      "parts": [
       "fressen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gefressen"
       }
      ]
     },
     {
      "parts": [
       "putzen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "geputzt"
       }
      ]
     }
    ]
   },
   {
    "title": "Wer handelt im Passivsatz? Schreibe die Person oder das Tier auf:",
    "items": [
     {
      "parts": [
       "Der Knochen wird vom Hund gefressen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "der Hund",
        "alt": [
         "Hund"
        ]
       }
      ]
     },
     {
      "parts": [
       "Das Buch wird von Mia gelesen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mia"
       }
      ]
     },
     {
      "parts": [
       "Das Haus wird von den Arbeitern gebaut. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "die Arbeiter",
        "alt": [
         "Arbeiter"
        ]
       }
      ]
     },
     {
      "parts": [
       "Der Kuchen wird von der Bäckerin gebacken. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "die Bäckerin",
        "alt": [
         "Bäckerin"
        ]
       }
      ]
     },
     {
      "parts": [
       "Das Bild wird von Ben gemalt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ben"
       }
      ]
     },
     {
      "parts": [
       "Die Kinder werden vom Lehrer gelobt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "der Lehrer",
        "alt": [
         "Lehrer"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-118"
 },
 {
  "s": "Deutsch",
  "g": 4,
  "topic": "Kommasetzung bei Aufzählungen und Satzreihen",
  "tasks": [
   "Setze die fehlenden Kommas und schreibe den ganzen Satz ab:\na) Ich kaufe Äpfel Birnen und Bananen. → ___\nb) Wir spielen Fußball Tennis und Handball. → ___\nc) Im Zoo sehen wir Löwen Elefanten und Affen. → ___\nd) Mia packt Hefte Bücher und Stifte ein. → ___\ne) Auf dem Tisch liegen Messer Gabeln und Löffel. → ___\nf) Ben mag Rot Blau und Grün. → ___",
   "Wie viele Kommas fehlen? Schreibe die Anzahl:\na) Ich kaufe Äpfel Birnen und Bananen. → ___\nb) Wir spielen Fußball Tennis Handball und Volleyball. → ___\nc) Mia liest und Ben malt. → ___\nd) Im Zoo sehen wir Löwen Elefanten Affen und Giraffen. → ___\ne) Lena singt und tanzt. → ___\nf) Ich mag Hunde Katzen und Pferde. → ___",
   "Braucht der Satz ein Komma? Schreibe ja oder nein:\na) Ich gehe nach Hause und mache Hausaufgaben. → ___\nb) Ich gehe nach Hause, aber ich bin müde. → ___\nc) Mia liest ein Buch und Ben malt. → ___\nd) Wir spielen Fußball oder Handball. → ___\ne) Lena möchte kommen, aber sie ist krank. → ___\nf) Tom kauft Äpfel und Birnen. → ___",
   "Setze das Komma vor aber, denn oder sondern und schreibe den Satz ab:\na) Ich möchte spielen aber ich muss lernen. → ___\nb) Wir bleiben zu Hause denn es regnet. → ___\nc) Das ist kein Hund sondern eine Katze. → ___\nd) Ben ist müde aber er geht trotzdem raus. → ___\ne) Lena freut sich denn sie hat Geburtstag. → ___\nf) Ich trinke keinen Saft sondern Wasser. → ___",
   "Setze das Komma vor dem Nebensatz und schreibe den Satz ab:\na) Ich weiß dass du kommst. → ___\nb) Wenn es regnet bleiben wir drinnen. → ___\nc) Mia sagt dass sie Hunger hat. → ___\nd) Weil die Sonne scheint gehen wir schwimmen. → ___\ne) Ich hoffe dass du bald kommst. → ___\nf) Als wir ankamen war es schon dunkel. → ___",
   "Ist das Komma richtig gesetzt? Schreibe ja oder nein:\na) Ich weiß, dass du kommst. → ___\nb) Ich weiß dass, du kommst. → ___\nc) Ich kaufe Äpfel, Birnen und Bananen. → ___\nd) Wenn es regnet, bleiben wir drinnen. → ___\ne) Wenn, es regnet bleiben wir drinnen. → ___\nf) Wir bleiben zu Hause, denn es regnet. → ___"
  ],
  "structured": [
   {
    "title": "Setze die fehlenden Kommas und schreibe den ganzen Satz ab:",
    "items": [
     {
      "parts": [
       "Ich kaufe Äpfel Birnen und Bananen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich kaufe Äpfel, Birnen und Bananen."
       }
      ]
     },
     {
      "parts": [
       "Wir spielen Fußball Tennis und Handball. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wir spielen Fußball, Tennis und Handball."
       }
      ]
     },
     {
      "parts": [
       "Im Zoo sehen wir Löwen Elefanten und Affen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Im Zoo sehen wir Löwen, Elefanten und Affen."
       }
      ]
     },
     {
      "parts": [
       "Mia packt Hefte Bücher und Stifte ein. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mia packt Hefte, Bücher und Stifte ein."
       }
      ]
     },
     {
      "parts": [
       "Auf dem Tisch liegen Messer Gabeln und Löffel. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Auf dem Tisch liegen Messer, Gabeln und Löffel."
       }
      ]
     },
     {
      "parts": [
       "Ben mag Rot Blau und Grün. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ben mag Rot, Blau und Grün."
       }
      ]
     }
    ]
   },
   {
    "title": "Wie viele Kommas fehlen? Schreibe die Anzahl:",
    "items": [
     {
      "parts": [
       "Ich kaufe Äpfel Birnen und Bananen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "Wir spielen Fußball Tennis Handball und Volleyball. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "Mia liest und Ben malt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "Im Zoo sehen wir Löwen Elefanten Affen und Giraffen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "Lena singt und tanzt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "0"
       }
      ]
     },
     {
      "parts": [
       "Ich mag Hunde Katzen und Pferde. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     }
    ]
   },
   {
    "title": "Braucht der Satz ein Komma? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Ich gehe nach Hause und mache Hausaufgaben. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ich gehe nach Hause, aber ich bin müde. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Mia liest ein Buch und Ben malt. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Wir spielen Fußball oder Handball. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Lena möchte kommen, aber sie ist krank. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Tom kauft Äpfel und Birnen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Setze das Komma vor aber, denn oder sondern und schreibe den Satz ab:",
    "items": [
     {
      "parts": [
       "Ich möchte spielen aber ich muss lernen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich möchte spielen, aber ich muss lernen."
       }
      ]
     },
     {
      "parts": [
       "Wir bleiben zu Hause denn es regnet. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wir bleiben zu Hause, denn es regnet."
       }
      ]
     },
     {
      "parts": [
       "Das ist kein Hund sondern eine Katze. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Das ist kein Hund, sondern eine Katze."
       }
      ]
     },
     {
      "parts": [
       "Ben ist müde aber er geht trotzdem raus. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ben ist müde, aber er geht trotzdem raus."
       }
      ]
     },
     {
      "parts": [
       "Lena freut sich denn sie hat Geburtstag. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lena freut sich, denn sie hat Geburtstag."
       }
      ]
     },
     {
      "parts": [
       "Ich trinke keinen Saft sondern Wasser. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich trinke keinen Saft, sondern Wasser."
       }
      ]
     }
    ]
   },
   {
    "title": "Setze das Komma vor dem Nebensatz und schreibe den Satz ab:",
    "items": [
     {
      "parts": [
       "Ich weiß dass du kommst. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich weiß, dass du kommst."
       }
      ]
     },
     {
      "parts": [
       "Wenn es regnet bleiben wir drinnen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wenn es regnet, bleiben wir drinnen."
       }
      ]
     },
     {
      "parts": [
       "Mia sagt dass sie Hunger hat. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mia sagt, dass sie Hunger hat."
       }
      ]
     },
     {
      "parts": [
       "Weil die Sonne scheint gehen wir schwimmen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Weil die Sonne scheint, gehen wir schwimmen."
       }
      ]
     },
     {
      "parts": [
       "Ich hoffe dass du bald kommst. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich hoffe, dass du bald kommst."
       }
      ]
     },
     {
      "parts": [
       "Als wir ankamen war es schon dunkel. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Als wir ankamen, war es schon dunkel."
       }
      ]
     }
    ]
   },
   {
    "title": "Ist das Komma richtig gesetzt? Schreibe ja oder nein:",
    "items": [
     {
      "parts": [
       "Ich weiß, dass du kommst. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Ich weiß dass, du kommst. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Ich kaufe Äpfel, Birnen und Bananen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Wenn es regnet, bleiben wir drinnen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     },
     {
      "parts": [
       "Wenn, es regnet bleiben wir drinnen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     },
     {
      "parts": [
       "Wir bleiben zu Hause, denn es regnet. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-119"
 },
 {
  "s": "Deutsch",
  "g": 4,
  "topic": "Vorsilben und Nachsilben: Wörter bilden",
  "tasks": [
   "Bilde ein Verb mit der Vorsilbe:\na) ver + kaufen → ___\nb) be + suchen → ___\nc) ent + decken → ___\nd) zer + reißen → ___\ne) er + zählen → ___\nf) ge + hören → ___\ng) miss + trauen → ___\nh) ab + fahren → ___",
   "Welche Vorsilbe hat das Verb? Schreibe sie auf:\na) verkaufen → ___\nb) besuchen → ___\nc) entdecken → ___\nd) zerreißen → ___\ne) erzählen → ___\nf) gehören → ___",
   "Bilde ein Nomen mit der Nachsilbe -heit, -keit, -ung oder -schaft:\na) frei → die ___\nb) möglich → die ___\nc) üben → die ___\nd) Freund → die ___\ne) krank → die ___\nf) einsam → die ___\ng) wohnen → die ___\nh) Land → die ___",
   "Bilde ein Adjektiv mit der Nachsilbe -lich, -ig oder -isch:\na) Freund → ___\nb) Sonne → ___\nc) Kind → ___\nd) Wind → ___\ne) Spanien → ___\nf) Glück → ___",
   "Bilde das Gegenteil mit der Vorsilbe un-:\na) glücklich → ___\nb) freundlich → ___\nc) möglich → ___\nd) gesund → ___\ne) ruhig → ___\nf) ordentlich → ___",
   "Zerlege das Wort in Vorsilbe, Wortstamm und Nachsilbe (mit + dazwischen):\na) Freundschaft → ___ + ___\nb) verkaufen → ___ + ___\nc) Wohnung → ___ + ___\nd) besuchen → ___ + ___\ne) Freiheit → ___ + ___\nf) sonnig → ___ + ___"
  ],
  "structured": [
   {
    "title": "Bilde ein Verb mit der Vorsilbe:",
    "items": [
     {
      "parts": [
       "ver + kaufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "verkaufen"
       }
      ]
     },
     {
      "parts": [
       "be + suchen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "besuchen"
       }
      ]
     },
     {
      "parts": [
       "ent + decken → ",
       ""
      ],
      "blanks": [
       {
        "answer": "entdecken"
       }
      ]
     },
     {
      "parts": [
       "zer + reißen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "zerreißen"
       }
      ]
     },
     {
      "parts": [
       "er + zählen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "erzählen"
       }
      ]
     },
     {
      "parts": [
       "ge + hören → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gehören"
       }
      ]
     },
     {
      "parts": [
       "miss + trauen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "misstrauen"
       }
      ]
     },
     {
      "parts": [
       "ab + fahren → ",
       ""
      ],
      "blanks": [
       {
        "answer": "abfahren"
       }
      ]
     }
    ]
   },
   {
    "title": "Welche Vorsilbe hat das Verb? Schreibe sie auf:",
    "items": [
     {
      "parts": [
       "verkaufen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ver"
       }
      ]
     },
     {
      "parts": [
       "besuchen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "be"
       }
      ]
     },
     {
      "parts": [
       "entdecken → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ent"
       }
      ]
     },
     {
      "parts": [
       "zerreißen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "zer"
       }
      ]
     },
     {
      "parts": [
       "erzählen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "er"
       }
      ]
     },
     {
      "parts": [
       "gehören → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ge"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde ein Nomen mit der Nachsilbe -heit, -keit, -ung oder -schaft:",
    "items": [
     {
      "parts": [
       "frei → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freiheit"
       }
      ]
     },
     {
      "parts": [
       "möglich → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Möglichkeit"
       }
      ]
     },
     {
      "parts": [
       "üben → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Übung"
       }
      ]
     },
     {
      "parts": [
       "Freund → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freundschaft"
       }
      ]
     },
     {
      "parts": [
       "krank → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Krankheit"
       }
      ]
     },
     {
      "parts": [
       "einsam → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Einsamkeit"
       }
      ]
     },
     {
      "parts": [
       "wohnen → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wohnung"
       }
      ]
     },
     {
      "parts": [
       "Land → die ",
       ""
      ],
      "blanks": [
       {
        "answer": "Landschaft"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde ein Adjektiv mit der Nachsilbe -lich, -ig oder -isch:",
    "items": [
     {
      "parts": [
       "Freund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "freundlich"
       }
      ]
     },
     {
      "parts": [
       "Sonne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sonnig"
       }
      ]
     },
     {
      "parts": [
       "Kind → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kindlich"
       }
      ]
     },
     {
      "parts": [
       "Wind → ",
       ""
      ],
      "blanks": [
       {
        "answer": "windig"
       }
      ]
     },
     {
      "parts": [
       "Spanien → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spanisch"
       }
      ]
     },
     {
      "parts": [
       "Glück → ",
       ""
      ],
      "blanks": [
       {
        "answer": "glücklich"
       }
      ]
     }
    ]
   },
   {
    "title": "Bilde das Gegenteil mit der Vorsilbe un-:",
    "items": [
     {
      "parts": [
       "glücklich → ",
       ""
      ],
      "blanks": [
       {
        "answer": "unglücklich"
       }
      ]
     },
     {
      "parts": [
       "freundlich → ",
       ""
      ],
      "blanks": [
       {
        "answer": "unfreundlich"
       }
      ]
     },
     {
      "parts": [
       "möglich → ",
       ""
      ],
      "blanks": [
       {
        "answer": "unmöglich"
       }
      ]
     },
     {
      "parts": [
       "gesund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ungesund"
       }
      ]
     },
     {
      "parts": [
       "ruhig → ",
       ""
      ],
      "blanks": [
       {
        "answer": "unruhig"
       }
      ]
     },
     {
      "parts": [
       "ordentlich → ",
       ""
      ],
      "blanks": [
       {
        "answer": "unordentlich"
       }
      ]
     }
    ]
   },
   {
    "title": "Zerlege das Wort in Vorsilbe, Wortstamm und Nachsilbe (mit + dazwischen):",
    "items": [
     {
      "parts": [
       "Freundschaft → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freund"
       },
       {
        "answer": "schaft"
       }
      ]
     },
     {
      "parts": [
       "verkaufen → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "ver"
       },
       {
        "answer": "kaufen"
       }
      ]
     },
     {
      "parts": [
       "Wohnung → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wohn"
       },
       {
        "answer": "ung"
       }
      ]
     },
     {
      "parts": [
       "besuchen → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "be"
       },
       {
        "answer": "suchen"
       }
      ]
     },
     {
      "parts": [
       "Freiheit → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frei"
       },
       {
        "answer": "heit"
       }
      ]
     },
     {
      "parts": [
       "sonnig → ",
       " + ",
       ""
      ],
      "blanks": [
       {
        "answer": "sonn"
       },
       {
        "answer": "ig"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-120"
 },
 {
  "s": "Englisch",
  "g": 1,
  "topic": "My Body",
  "tasks": [
   "Translate into German:\na) head → ___\nb) hand → ___\nc) foot → ___\nd) eye → ___\ne) ear → ___\nf) nose → ___\ng) mouth → ___\nh) arm → ___",
   "Translate into English:\na) Bein → ___\nb) Haar → ___\nc) Zahn → ___\nd) Finger → ___\ne) Gesicht → ___\nf) Knie → ___\ng) Schulter → ___\nh) Bauch → ___",
   "Which body part? Write the English word:\na) You see with your ... → ___\nb) You hear with your ... → ___\nc) You smell with your ... → ___\nd) You eat with your ... → ___\ne) You walk with your ... → ___\nf) You clap with your ... → ___",
   "One or many? Write the plural:\na) one foot, two ___\nb) one tooth, two ___\nc) one hand, two ___\nd) one eye, two ___\ne) one ear, two ___\nf) one arm, two ___",
   "Finish the song. Write the missing word:\na) Head, shoulders, knees and ___\nb) Head, shoulders, ___ and toes\nc) Head, ___, knees and toes\nd) ___, shoulders, knees and toes",
   "True or false? Write yes or no:\na) A dog has four legs. → ___\nb) A fish has arms. → ___\nc) You have two eyes. → ___\nd) You hear with your nose. → ___\ne) You have ten fingers. → ___\nf) You walk with your hands. → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "head → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kopf",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "hand → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hand",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "foot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fuß",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "eye → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Auge",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "ear → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ohr",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "nose → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nase",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "mouth → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mund",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "arm → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Arm",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Bein → ",
       ""
      ],
      "blanks": [
       {
        "answer": "leg",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Haar → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hair",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Zahn → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tooth",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Finger → ",
       ""
      ],
      "blanks": [
       {
        "answer": "finger",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Gesicht → ",
       ""
      ],
      "blanks": [
       {
        "answer": "face",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Knie → ",
       ""
      ],
      "blanks": [
       {
        "answer": "knee",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schulter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "shoulder",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Bauch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tummy",
        "alt": [
         "stomach",
         "belly"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Which body part? Write the English word:",
    "items": [
     {
      "parts": [
       "You see with your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "eyes"
       }
      ]
     },
     {
      "parts": [
       "You hear with your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ears"
       }
      ]
     },
     {
      "parts": [
       "You smell with your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nose"
       }
      ]
     },
     {
      "parts": [
       "You eat with your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mouth"
       }
      ]
     },
     {
      "parts": [
       "You walk with your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "feet",
        "alt": [
         "legs"
        ]
       }
      ]
     },
     {
      "parts": [
       "You clap with your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hands"
       }
      ]
     }
    ]
   },
   {
    "title": "One or many? Write the plural:",
    "items": [
     {
      "parts": [
       "one foot, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "feet"
       }
      ]
     },
     {
      "parts": [
       "one tooth, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "teeth"
       }
      ]
     },
     {
      "parts": [
       "one hand, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "hands"
       }
      ]
     },
     {
      "parts": [
       "one eye, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "eyes"
       }
      ]
     },
     {
      "parts": [
       "one ear, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "ears"
       }
      ]
     },
     {
      "parts": [
       "one arm, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "arms"
       }
      ]
     }
    ]
   },
   {
    "title": "Finish the song. Write the missing word:",
    "items": [
     {
      "parts": [
       "Head, shoulders, knees and ",
       ""
      ],
      "blanks": [
       {
        "answer": "toes"
       }
      ]
     },
     {
      "parts": [
       "Head, shoulders, ",
       " and toes"
      ],
      "blanks": [
       {
        "answer": "knees"
       }
      ]
     },
     {
      "parts": [
       "Head, ",
       ", knees and toes"
      ],
      "blanks": [
       {
        "answer": "shoulders"
       }
      ]
     },
     {
      "parts": [
       "",
       ", shoulders, knees and toes"
      ],
      "blanks": [
       {
        "answer": "Head"
       }
      ]
     }
    ]
   },
   {
    "title": "True or false? Write yes or no:",
    "items": [
     {
      "parts": [
       "A dog has four legs. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "A fish has arms. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     },
     {
      "parts": [
       "You have two eyes. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "You hear with your nose. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     },
     {
      "parts": [
       "You have ten fingers. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "You walk with your hands. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-121"
 },
 {
  "s": "Englisch",
  "g": 1,
  "topic": "My Family",
  "tasks": [
   "Translate into German:\na) mother → ___\nb) father → ___\nc) sister → ___\nd) brother → ___\ne) grandma → ___\nf) grandpa → ___\ng) baby → ___\nh) family → ___",
   "Translate into English:\na) Mama → ___\nb) Papa → ___\nc) Tante → ___\nd) Onkel → ___\ne) Eltern → ___\nf) Cousin (Junge) → ___\ng) Tochter → ___\nh) Sohn → ___",
   "Who is it? Write the English word:\na) Your mother's mother is your ... → ___\nb) Your father's father is your ... → ___\nc) Your mother's sister is your ... → ___\nd) Your father's brother is your ... → ___\ne) A girl with the same parents is your ... → ___\nf) A boy with the same parents is your ... → ___",
   "Fill in: my, your or his:\na) I have a sister. ___ sister is six.\nb) You have a dog. ___ dog is small.\nc) Tom has a brother. ___ brother is tall.\nd) I love ___ family.\ne) Is this ___ book, Anna? (Anna = you)\nf) Ben has a cat. ___ cat is black.",
   "Answer the question with a short answer from the text: My name is Lily. I am seven. I have one brother and one sister.\na) What is the girl's name? → ___\nb) How old is Lily? → ___\nc) How many brothers has Lily? → ___\nd) How many sisters has Lily? → ___",
   "Put the words in order. Write the sentence:\na) is / This / my / mother → ___\nb) a / I / have / brother → ___\nc) my / is / This / family → ___\nd) sister / My / is / five → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "mother → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mutter",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "father → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Vater",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sister → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schwester",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "brother → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bruder",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "grandma → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Oma",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "grandpa → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Opa",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "baby → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baby",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "family → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Familie",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Mama → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mum",
        "alt": [
         "mom",
         "mummy",
         "mommy"
        ]
       }
      ]
     },
     {
      "parts": [
       "Papa → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dad",
        "alt": [
         "daddy"
        ]
       }
      ]
     },
     {
      "parts": [
       "Tante → ",
       ""
      ],
      "blanks": [
       {
        "answer": "aunt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Onkel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "uncle",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Eltern → ",
       ""
      ],
      "blanks": [
       {
        "answer": "parents",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Cousin (Junge) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cousin",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Tochter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "daughter",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Sohn → ",
       ""
      ],
      "blanks": [
       {
        "answer": "son",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Who is it? Write the English word:",
    "items": [
     {
      "parts": [
       "Your mother's mother is your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "grandma",
        "alt": [
         "grandmother"
        ]
       }
      ]
     },
     {
      "parts": [
       "Your father's father is your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "grandpa",
        "alt": [
         "grandfather"
        ]
       }
      ]
     },
     {
      "parts": [
       "Your mother's sister is your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "aunt"
       }
      ]
     },
     {
      "parts": [
       "Your father's brother is your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "uncle"
       }
      ]
     },
     {
      "parts": [
       "A girl with the same parents is your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sister"
       }
      ]
     },
     {
      "parts": [
       "A boy with the same parents is your ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "brother"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: my, your or his:",
    "items": [
     {
      "parts": [
       "I have a sister. ",
       " sister is six."
      ],
      "blanks": [
       {
        "answer": "My"
       }
      ]
     },
     {
      "parts": [
       "You have a dog. ",
       " dog is small."
      ],
      "blanks": [
       {
        "answer": "Your"
       }
      ]
     },
     {
      "parts": [
       "Tom has a brother. ",
       " brother is tall."
      ],
      "blanks": [
       {
        "answer": "His"
       }
      ]
     },
     {
      "parts": [
       "I love ",
       " family."
      ],
      "blanks": [
       {
        "answer": "my"
       }
      ]
     },
     {
      "parts": [
       "Is this ",
       " book, Anna? (Anna = you)"
      ],
      "blanks": [
       {
        "answer": "your"
       }
      ]
     },
     {
      "parts": [
       "Ben has a cat. ",
       " cat is black."
      ],
      "blanks": [
       {
        "answer": "his"
       }
      ]
     }
    ]
   },
   {
    "title": "Answer the question with a short answer from the text: My name is Lily. I am seven. I have one brother and one sister.",
    "items": [
     {
      "parts": [
       "What is the girl's name? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lily"
       }
      ]
     },
     {
      "parts": [
       "How old is Lily? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "seven",
        "alt": [
         "7"
        ]
       }
      ]
     },
     {
      "parts": [
       "How many brothers has Lily? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "one",
        "alt": [
         "1"
        ]
       }
      ]
     },
     {
      "parts": [
       "How many sisters has Lily? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "one",
        "alt": [
         "1"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Put the words in order. Write the sentence:",
    "items": [
     {
      "parts": [
       "is / This / my / mother → ",
       ""
      ],
      "blanks": [
       {
        "answer": "This is my mother."
       }
      ]
     },
     {
      "parts": [
       "a / I / have / brother → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I have a brother."
       }
      ]
     },
     {
      "parts": [
       "my / is / This / family → ",
       ""
      ],
      "blanks": [
       {
        "answer": "This is my family."
       }
      ]
     },
     {
      "parts": [
       "sister / My / is / five → ",
       ""
      ],
      "blanks": [
       {
        "answer": "My sister is five."
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-122"
 },
 {
  "s": "Englisch",
  "g": 1,
  "topic": "Farm Animals and Pets",
  "tasks": [
   "Translate into German:\na) dog → ___\nb) cat → ___\nc) cow → ___\nd) pig → ___\ne) horse → ___\nf) sheep → ___\ng) hen → ___\nh) duck → ___",
   "Translate into English:\na) Ziege → ___\nb) Kaninchen → ___\nc) Maus → ___\nd) Vogel → ___\ne) Hahn → ___\nf) Esel → ___\ng) Hamster → ___\nh) Bauernhof → ___",
   "Which animal says ...? Write the English animal:\na) woof woof → ___\nb) meow → ___\nc) moo → ___\nd) oink oink → ___\ne) quack quack → ___\nf) neigh → ___",
   "One or many? Write the plural:\na) one dog, two ___\nb) one cat, three ___\nc) one mouse, two ___\nd) one sheep, four ___\ne) one cow, two ___\nf) one horse, five ___",
   "Where does it live? Write farm or home:\na) cow → ___\nb) hamster → ___\nc) pig → ___\nd) goldfish → ___\ne) hen → ___\nf) sheep → ___",
   "Fill in the missing letter:\na) d _ g (Hund) → ___\nb) c _ t (Katze) → ___\nc) p _ g (Schwein) → ___\nd) c _ w (Kuh) → ___\ne) h _ n (Henne) → ___\nf) d _ ck (Ente) → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "dog → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cat → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Katze",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cow → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kuh",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "pig → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schwein",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "horse → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pferd",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sheep → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schaf",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "hen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Henne",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "duck → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ente",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Ziege → ",
       ""
      ],
      "blanks": [
       {
        "answer": "goat",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kaninchen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "rabbit",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Maus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mouse",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Vogel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bird",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Hahn → ",
       ""
      ],
      "blanks": [
       {
        "answer": "rooster",
        "alt": [
         "cock"
        ]
       }
      ]
     },
     {
      "parts": [
       "Esel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "donkey",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Hamster → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hamster",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Bauernhof → ",
       ""
      ],
      "blanks": [
       {
        "answer": "farm",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Which animal says ...? Write the English animal:",
    "items": [
     {
      "parts": [
       "woof woof → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dog"
       }
      ]
     },
     {
      "parts": [
       "meow → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cat"
       }
      ]
     },
     {
      "parts": [
       "moo → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cow"
       }
      ]
     },
     {
      "parts": [
       "oink oink → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pig"
       }
      ]
     },
     {
      "parts": [
       "quack quack → ",
       ""
      ],
      "blanks": [
       {
        "answer": "duck"
       }
      ]
     },
     {
      "parts": [
       "neigh → ",
       ""
      ],
      "blanks": [
       {
        "answer": "horse"
       }
      ]
     }
    ]
   },
   {
    "title": "One or many? Write the plural:",
    "items": [
     {
      "parts": [
       "one dog, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "dogs"
       }
      ]
     },
     {
      "parts": [
       "one cat, three ",
       ""
      ],
      "blanks": [
       {
        "answer": "cats"
       }
      ]
     },
     {
      "parts": [
       "one mouse, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "mice"
       }
      ]
     },
     {
      "parts": [
       "one sheep, four ",
       ""
      ],
      "blanks": [
       {
        "answer": "sheep"
       }
      ]
     },
     {
      "parts": [
       "one cow, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "cows"
       }
      ]
     },
     {
      "parts": [
       "one horse, five ",
       ""
      ],
      "blanks": [
       {
        "answer": "horses"
       }
      ]
     }
    ]
   },
   {
    "title": "Where does it live? Write farm or home:",
    "items": [
     {
      "parts": [
       "cow → ",
       ""
      ],
      "blanks": [
       {
        "answer": "farm"
       }
      ]
     },
     {
      "parts": [
       "hamster → ",
       ""
      ],
      "blanks": [
       {
        "answer": "home"
       }
      ]
     },
     {
      "parts": [
       "pig → ",
       ""
      ],
      "blanks": [
       {
        "answer": "farm"
       }
      ]
     },
     {
      "parts": [
       "goldfish → ",
       ""
      ],
      "blanks": [
       {
        "answer": "home"
       }
      ]
     },
     {
      "parts": [
       "hen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "farm"
       }
      ]
     },
     {
      "parts": [
       "sheep → ",
       ""
      ],
      "blanks": [
       {
        "answer": "farm"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in the missing letter:",
    "items": [
     {
      "parts": [
       "d _ g (Hund) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "o"
       }
      ]
     },
     {
      "parts": [
       "c _ t (Katze) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "p _ g (Schwein) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "i"
       }
      ]
     },
     {
      "parts": [
       "c _ w (Kuh) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "o"
       }
      ]
     },
     {
      "parts": [
       "h _ n (Henne) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "e"
       }
      ]
     },
     {
      "parts": [
       "d _ ck (Ente) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "u"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-123"
 },
 {
  "s": "Englisch",
  "g": 1,
  "topic": "Food and Drinks",
  "tasks": [
   "Translate into German:\na) apple → ___\nb) banana → ___\nc) bread → ___\nd) milk → ___\ne) water → ___\nf) cheese → ___\ng) egg → ___\nh) cake → ___",
   "Translate into English:\na) Eis → ___\nb) Saft → ___\nc) Tee → ___\nd) Butter → ___\ne) Suppe → ___\nf) Reis → ___\ng) Kartoffel → ___\nh) Tomate → ___",
   "Food or drink? Write food or drink:\na) apple → ___\nb) milk → ___\nc) bread → ___\nd) water → ___\ne) juice → ___\nf) cheese → ___",
   "I like / I don't like. Answer with yes or no: Tom likes apples. He doesn't like tomatoes.\na) Does Tom like apples? → ___\nb) Does Tom like tomatoes? → ___\nc) Does Tom like bananas? Tom likes bananas too. → ___",
   "Fill in a or an:\na) ___ apple\nb) ___ banana\nc) ___ egg\nd) ___ cake\ne) ___ orange\nf) ___ tomato",
   "Put the letters in order:\na) e l p p a → ___ (Apfel)\nb) k l i m → ___ (Milch)\nc) d a e r b → ___ (Brot)\nd) e k a c → ___ (Kuchen)\ne) g g e → ___ (Ei)\nf) c e i j u → ___ (Saft)"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "apple → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfel",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "banana → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Banane",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bread → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brot",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "milk → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Milch",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "water → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cheese → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Käse",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "egg → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ei",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cake → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kuchen",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Eis → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ice cream",
        "alt": [
         "ice-cream"
        ]
       }
      ]
     },
     {
      "parts": [
       "Saft → ",
       ""
      ],
      "blanks": [
       {
        "answer": "juice",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Tee → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tea",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Butter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "butter",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Suppe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "soup",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Reis → ",
       ""
      ],
      "blanks": [
       {
        "answer": "rice",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kartoffel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "potato",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Tomate → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tomato",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Food or drink? Write food or drink:",
    "items": [
     {
      "parts": [
       "apple → ",
       ""
      ],
      "blanks": [
       {
        "answer": "food"
       }
      ]
     },
     {
      "parts": [
       "milk → ",
       ""
      ],
      "blanks": [
       {
        "answer": "drink"
       }
      ]
     },
     {
      "parts": [
       "bread → ",
       ""
      ],
      "blanks": [
       {
        "answer": "food"
       }
      ]
     },
     {
      "parts": [
       "water → ",
       ""
      ],
      "blanks": [
       {
        "answer": "drink"
       }
      ]
     },
     {
      "parts": [
       "juice → ",
       ""
      ],
      "blanks": [
       {
        "answer": "drink"
       }
      ]
     },
     {
      "parts": [
       "cheese → ",
       ""
      ],
      "blanks": [
       {
        "answer": "food"
       }
      ]
     }
    ]
   },
   {
    "title": "I like / I don't like. Answer with yes or no: Tom likes apples. He doesn't like tomatoes.",
    "items": [
     {
      "parts": [
       "Does Tom like apples? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "Does Tom like tomatoes? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     },
     {
      "parts": [
       "Does Tom like bananas? Tom likes bananas too. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in a or an:",
    "items": [
     {
      "parts": [
       "",
       " apple"
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "",
       " banana"
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "",
       " egg"
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "",
       " cake"
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "",
       " orange"
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "",
       " tomato"
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     }
    ]
   },
   {
    "title": "Put the letters in order:",
    "items": [
     {
      "parts": [
       "e l p p a → ",
       " (Apfel)"
      ],
      "blanks": [
       {
        "answer": "apple"
       }
      ]
     },
     {
      "parts": [
       "k l i m → ",
       " (Milch)"
      ],
      "blanks": [
       {
        "answer": "milk"
       }
      ]
     },
     {
      "parts": [
       "d a e r b → ",
       " (Brot)"
      ],
      "blanks": [
       {
        "answer": "bread"
       }
      ]
     },
     {
      "parts": [
       "e k a c → ",
       " (Kuchen)"
      ],
      "blanks": [
       {
        "answer": "cake"
       }
      ]
     },
     {
      "parts": [
       "g g e → ",
       " (Ei)"
      ],
      "blanks": [
       {
        "answer": "egg"
       }
      ]
     },
     {
      "parts": [
       "c e i j u → ",
       " (Saft)"
      ],
      "blanks": [
       {
        "answer": "juice"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-124"
 },
 {
  "s": "Englisch",
  "g": 1,
  "topic": "Toys and Playing",
  "tasks": [
   "Translate into German:\na) ball → ___\nb) doll → ___\nc) teddy → ___\nd) kite → ___\ne) bike → ___\nf) puzzle → ___\ng) car → ___\nh) train → ___",
   "Translate into English:\na) Spielzeug → ___\nb) Spiel → ___\nc) Roboter → ___\nd) Boot → ___\ne) Ballon → ___\nf) Bausteine → ___\ng) Drachen → ___\nh) Puppe → ___",
   "What can you do with it? Write the English toy:\na) You can fly it in the wind. → ___\nb) You can ride it. It has two wheels. → ___\nc) You can throw and catch it. → ___\nd) You can put the pieces together. → ___\ne) It is a soft bear. → ___\nf) It is a toy girl. → ___",
   "Fill in: big or small:\na) An elephant is ___.\nb) A mouse is ___.\nc) A bus is ___.\nd) An ant is ___.",
   "Count the toys. Write the number as a word:\na) ⚽⚽⚽ → ___ balls\nb) 🧸🧸 → ___ teddies\nc) 🪁 → ___ kite\nd) 🚗🚗🚗🚗 → ___ cars\ne) 🎈🎈🎈🎈🎈 → ___ balloons\nf) 🚂🚂🚂🚂🚂🚂 → ___ trains",
   "Put the words in order. Write the sentence:\na) a / I / have / ball → ___\nb) my / is / This / teddy → ___\nc) like / I / my / bike → ___\nd) is / The / kite / red → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ball",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "doll → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Puppe",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "teddy → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Teddy",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "kite → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Drachen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bike → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fahrrad",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "puzzle → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Puzzle",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "car → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Auto",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "train → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zug",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Spielzeug → ",
       ""
      ],
      "blanks": [
       {
        "answer": "toy",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Spiel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "game",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Roboter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "robot",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Boot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "boat",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Ballon → ",
       ""
      ],
      "blanks": [
       {
        "answer": "balloon",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Bausteine → ",
       ""
      ],
      "blanks": [
       {
        "answer": "blocks",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Drachen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kite",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Puppe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "doll",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "What can you do with it? Write the English toy:",
    "items": [
     {
      "parts": [
       "You can fly it in the wind. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kite"
       }
      ]
     },
     {
      "parts": [
       "You can ride it. It has two wheels. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bike"
       }
      ]
     },
     {
      "parts": [
       "You can throw and catch it. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ball"
       }
      ]
     },
     {
      "parts": [
       "You can put the pieces together. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "puzzle"
       }
      ]
     },
     {
      "parts": [
       "It is a soft bear. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "teddy"
       }
      ]
     },
     {
      "parts": [
       "It is a toy girl. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "doll"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: big or small:",
    "items": [
     {
      "parts": [
       "An elephant is ",
       "."
      ],
      "blanks": [
       {
        "answer": "big"
       }
      ]
     },
     {
      "parts": [
       "A mouse is ",
       "."
      ],
      "blanks": [
       {
        "answer": "small"
       }
      ]
     },
     {
      "parts": [
       "A bus is ",
       "."
      ],
      "blanks": [
       {
        "answer": "big"
       }
      ]
     },
     {
      "parts": [
       "An ant is ",
       "."
      ],
      "blanks": [
       {
        "answer": "small"
       }
      ]
     }
    ]
   },
   {
    "title": "Count the toys. Write the number as a word:",
    "items": [
     {
      "parts": [
       "⚽⚽⚽ → ",
       " balls"
      ],
      "blanks": [
       {
        "answer": "three"
       }
      ]
     },
     {
      "parts": [
       "🧸🧸 → ",
       " teddies"
      ],
      "blanks": [
       {
        "answer": "two"
       }
      ]
     },
     {
      "parts": [
       "🪁 → ",
       " kite"
      ],
      "blanks": [
       {
        "answer": "one"
       }
      ]
     },
     {
      "parts": [
       "🚗🚗🚗🚗 → ",
       " cars"
      ],
      "blanks": [
       {
        "answer": "four"
       }
      ]
     },
     {
      "parts": [
       "🎈🎈🎈🎈🎈 → ",
       " balloons"
      ],
      "blanks": [
       {
        "answer": "five"
       }
      ]
     },
     {
      "parts": [
       "🚂🚂🚂🚂🚂🚂 → ",
       " trains"
      ],
      "blanks": [
       {
        "answer": "six"
       }
      ]
     }
    ]
   },
   {
    "title": "Put the words in order. Write the sentence:",
    "items": [
     {
      "parts": [
       "a / I / have / ball → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I have a ball."
       }
      ]
     },
     {
      "parts": [
       "my / is / This / teddy → ",
       ""
      ],
      "blanks": [
       {
        "answer": "This is my teddy."
       }
      ]
     },
     {
      "parts": [
       "like / I / my / bike → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I like my bike."
       }
      ]
     },
     {
      "parts": [
       "is / The / kite / red → ",
       ""
      ],
      "blanks": [
       {
        "answer": "The kite is red."
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-125"
 },
 {
  "s": "Englisch",
  "g": 2,
  "topic": "My Body and Clothes",
  "tasks": [
   "Translate into German:\na) shirt → ___\nb) trousers → ___\nc) dress → ___\nd) shoes → ___\ne) hat → ___\nf) jacket → ___\ng) socks → ___\nh) skirt → ___",
   "Translate into English:\na) Pullover → ___\nb) Mantel → ___\nc) Schal → ___\nd) Handschuhe → ___\ne) Stiefel → ___\nf) Mütze → ___\ng) T-Shirt → ___\nh) Gürtel → ___",
   "What do you wear on ...? Write the English word:\na) on your head → ___\nb) on your feet → ___\nc) on your hands in winter → ___\nd) around your neck in winter → ___",
   "One or many? Write the plural:\na) one shoe, two ___\nb) one sock, two ___\nc) one dress, two ___\nd) one shirt, three ___\ne) one hat, two ___\nf) one jacket, two ___",
   "Fill in the colour:\na) The sky is ___.\nb) Grass is ___.\nc) A banana is ___.\nd) Snow is ___.\ne) A tomato is ___.\nf) An orange is ___.",
   "Read and answer: Lily wears a red dress and blue shoes. Tom wears a green shirt and black trousers.\na) What colour is Lily's dress? → ___\nb) What colour are Lily's shoes? → ___\nc) What colour is Tom's shirt? → ___\nd) What colour are Tom's trousers? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "shirt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hemd",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "trousers → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hose",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "dress → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kleid",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "shoes → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schuhe",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "hat → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hut",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "jacket → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Jacke",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "socks → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Socken",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "skirt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rock",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Pullover → ",
       ""
      ],
      "blanks": [
       {
        "answer": "jumper",
        "alt": [
         "sweater",
         "pullover"
        ]
       }
      ]
     },
     {
      "parts": [
       "Mantel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "coat",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schal → ",
       ""
      ],
      "blanks": [
       {
        "answer": "scarf",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Handschuhe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gloves",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Stiefel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "boots",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Mütze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cap",
        "alt": [
         "hat"
        ]
       }
      ]
     },
     {
      "parts": [
       "T-Shirt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "T-shirt",
        "alt": [
         "t-shirt"
        ]
       }
      ]
     },
     {
      "parts": [
       "Gürtel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "belt",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "What do you wear on ...? Write the English word:",
    "items": [
     {
      "parts": [
       "on your head → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hat",
        "alt": [
         "cap"
        ]
       }
      ]
     },
     {
      "parts": [
       "on your feet → ",
       ""
      ],
      "blanks": [
       {
        "answer": "shoes",
        "alt": [
         "socks",
         "boots"
        ]
       }
      ]
     },
     {
      "parts": [
       "on your hands in winter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "gloves"
       }
      ]
     },
     {
      "parts": [
       "around your neck in winter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "scarf"
       }
      ]
     }
    ]
   },
   {
    "title": "One or many? Write the plural:",
    "items": [
     {
      "parts": [
       "one shoe, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "shoes"
       }
      ]
     },
     {
      "parts": [
       "one sock, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "socks"
       }
      ]
     },
     {
      "parts": [
       "one dress, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "dresses"
       }
      ]
     },
     {
      "parts": [
       "one shirt, three ",
       ""
      ],
      "blanks": [
       {
        "answer": "shirts"
       }
      ]
     },
     {
      "parts": [
       "one hat, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "hats"
       }
      ]
     },
     {
      "parts": [
       "one jacket, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "jackets"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in the colour:",
    "items": [
     {
      "parts": [
       "The sky is ",
       "."
      ],
      "blanks": [
       {
        "answer": "blue"
       }
      ]
     },
     {
      "parts": [
       "Grass is ",
       "."
      ],
      "blanks": [
       {
        "answer": "green"
       }
      ]
     },
     {
      "parts": [
       "A banana is ",
       "."
      ],
      "blanks": [
       {
        "answer": "yellow"
       }
      ]
     },
     {
      "parts": [
       "Snow is ",
       "."
      ],
      "blanks": [
       {
        "answer": "white"
       }
      ]
     },
     {
      "parts": [
       "A tomato is ",
       "."
      ],
      "blanks": [
       {
        "answer": "red"
       }
      ]
     },
     {
      "parts": [
       "An orange is ",
       "."
      ],
      "blanks": [
       {
        "answer": "orange"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: Lily wears a red dress and blue shoes. Tom wears a green shirt and black trousers.",
    "items": [
     {
      "parts": [
       "What colour is Lily's dress? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "red"
       }
      ]
     },
     {
      "parts": [
       "What colour are Lily's shoes? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "blue"
       }
      ]
     },
     {
      "parts": [
       "What colour is Tom's shirt? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "green"
       }
      ]
     },
     {
      "parts": [
       "What colour are Tom's trousers? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "black"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-126"
 },
 {
  "s": "Englisch",
  "g": 2,
  "topic": "Pets and Wild Animals",
  "tasks": [
   "Translate into German:\na) lion → ___\nb) tiger → ___\nc) elephant → ___\nd) monkey → ___\ne) snake → ___\nf) bear → ___\ng) giraffe → ___\nh) zebra → ___",
   "Translate into English:\na) Pinguin → ___\nb) Delfin → ___\nc) Wal → ___\nd) Hai → ___\ne) Krokodil → ___\nf) Papagei → ___\ng) Frosch → ___\nh) Schildkröte → ___",
   "Wild animal or pet? Write wild or pet:\na) lion → ___\nb) hamster → ___\nc) tiger → ___\nd) cat → ___\ne) elephant → ___\nf) dog → ___",
   "Where does it live? Write water, jungle or ice:\na) fish → ___\nb) monkey → ___\nc) penguin → ___\nd) dolphin → ___\ne) tiger → ___\nf) polar bear → ___",
   "Which animal is it? Write the English word:\na) It is very tall and has a long neck. → ___\nb) It is black and white and looks like a horse. → ___\nc) It is the biggest animal on land and has a trunk. → ___\nd) It has no legs and it can be dangerous. → ___\ne) It likes bananas and climbs trees. → ___\nf) It is big, has black and white fur and lives in China. → ___",
   "One or many? Write the plural:\na) one lion, two ___\nb) one monkey, three ___\nc) one fish, two ___\nd) one mouse, two ___\ne) one snake, four ___\nf) one bear, two ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "lion → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Löwe",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "tiger → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tiger",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "elephant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Elefant",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "monkey → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Affe",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "snake → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schlange",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bear → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bär",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "giraffe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Giraffe",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "zebra → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zebra",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Pinguin → ",
       ""
      ],
      "blanks": [
       {
        "answer": "penguin",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Delfin → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dolphin",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Wal → ",
       ""
      ],
      "blanks": [
       {
        "answer": "whale",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Hai → ",
       ""
      ],
      "blanks": [
       {
        "answer": "shark",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Krokodil → ",
       ""
      ],
      "blanks": [
       {
        "answer": "crocodile",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Papagei → ",
       ""
      ],
      "blanks": [
       {
        "answer": "parrot",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Frosch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "frog",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schildkröte → ",
       ""
      ],
      "blanks": [
       {
        "answer": "turtle",
        "alt": [
         "tortoise"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Wild animal or pet? Write wild or pet:",
    "items": [
     {
      "parts": [
       "lion → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wild"
       }
      ]
     },
     {
      "parts": [
       "hamster → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pet"
       }
      ]
     },
     {
      "parts": [
       "tiger → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wild"
       }
      ]
     },
     {
      "parts": [
       "cat → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pet"
       }
      ]
     },
     {
      "parts": [
       "elephant → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wild"
       }
      ]
     },
     {
      "parts": [
       "dog → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pet"
       }
      ]
     }
    ]
   },
   {
    "title": "Where does it live? Write water, jungle or ice:",
    "items": [
     {
      "parts": [
       "fish → ",
       ""
      ],
      "blanks": [
       {
        "answer": "water"
       }
      ]
     },
     {
      "parts": [
       "monkey → ",
       ""
      ],
      "blanks": [
       {
        "answer": "jungle"
       }
      ]
     },
     {
      "parts": [
       "penguin → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ice"
       }
      ]
     },
     {
      "parts": [
       "dolphin → ",
       ""
      ],
      "blanks": [
       {
        "answer": "water"
       }
      ]
     },
     {
      "parts": [
       "tiger → ",
       ""
      ],
      "blanks": [
       {
        "answer": "jungle"
       }
      ]
     },
     {
      "parts": [
       "polar bear → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ice"
       }
      ]
     }
    ]
   },
   {
    "title": "Which animal is it? Write the English word:",
    "items": [
     {
      "parts": [
       "It is very tall and has a long neck. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "giraffe"
       }
      ]
     },
     {
      "parts": [
       "It is black and white and looks like a horse. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "zebra"
       }
      ]
     },
     {
      "parts": [
       "It is the biggest animal on land and has a trunk. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "elephant"
       }
      ]
     },
     {
      "parts": [
       "It has no legs and it can be dangerous. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "snake"
       }
      ]
     },
     {
      "parts": [
       "It likes bananas and climbs trees. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "monkey"
       }
      ]
     },
     {
      "parts": [
       "It is big, has black and white fur and lives in China. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "panda"
       }
      ]
     }
    ]
   },
   {
    "title": "One or many? Write the plural:",
    "items": [
     {
      "parts": [
       "one lion, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "lions"
       }
      ]
     },
     {
      "parts": [
       "one monkey, three ",
       ""
      ],
      "blanks": [
       {
        "answer": "monkeys"
       }
      ]
     },
     {
      "parts": [
       "one fish, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "fish"
       }
      ]
     },
     {
      "parts": [
       "one mouse, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "mice"
       }
      ]
     },
     {
      "parts": [
       "one snake, four ",
       ""
      ],
      "blanks": [
       {
        "answer": "snakes"
       }
      ]
     },
     {
      "parts": [
       "one bear, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "bears"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-127"
 },
 {
  "s": "Englisch",
  "g": 2,
  "topic": "My Home and Rooms",
  "tasks": [
   "Translate into German:\na) house → ___\nb) kitchen → ___\nc) bathroom → ___\nd) bedroom → ___\ne) living room → ___\nf) garden → ___\ng) door → ___\nh) window → ___",
   "Translate into English:\na) Tisch → ___\nb) Stuhl → ___\nc) Bett → ___\nd) Sofa → ___\ne) Lampe → ___\nf) Schrank → ___\ng) Treppe → ___\nh) Dach → ___",
   "Which room? Write the English room:\na) You cook here. → ___\nb) You sleep here. → ___\nc) You have a shower here. → ___\nd) You watch TV here with your family. → ___",
   "Where is the cat? Write in, on or under:\na) The cat is ___ the box. (inside)\nb) The cat is ___ the table. (on top)\nc) The cat is ___ the bed. (below)\nd) The ball is ___ the chair. (on top)\ne) The dog is ___ the garden. (inside the garden)\nf) The shoes are ___ the bed. (below)",
   "Fill in there is or there are:\na) ___ a bed in my bedroom.\nb) ___ two chairs in the kitchen.\nc) ___ a sofa in the living room.\nd) ___ three windows in my room.",
   "Read and answer: This is my house. There are five rooms. My bedroom is small. There is a bed, a desk and a lamp. The garden is big.\na) How many rooms are there? → ___\nb) Is the bedroom big or small? → ___\nc) Is the garden big or small? → ___\nd) Name one thing in the bedroom. → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "house → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Haus",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "kitchen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Küche",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bathroom → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Badezimmer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bedroom → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schlafzimmer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "living room → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wohnzimmer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "garden → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Garten",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "door → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tür",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "window → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fenster",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Tisch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "table",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Stuhl → ",
       ""
      ],
      "blanks": [
       {
        "answer": "chair",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Bett → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bed",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Sofa → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sofa",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Lampe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lamp",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schrank → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cupboard",
        "alt": [
         "wardrobe"
        ]
       }
      ]
     },
     {
      "parts": [
       "Treppe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "stairs",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Dach → ",
       ""
      ],
      "blanks": [
       {
        "answer": "roof",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Which room? Write the English room:",
    "items": [
     {
      "parts": [
       "You cook here. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kitchen"
       }
      ]
     },
     {
      "parts": [
       "You sleep here. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bedroom"
       }
      ]
     },
     {
      "parts": [
       "You have a shower here. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bathroom"
       }
      ]
     },
     {
      "parts": [
       "You watch TV here with your family. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "living room"
       }
      ]
     }
    ]
   },
   {
    "title": "Where is the cat? Write in, on or under:",
    "items": [
     {
      "parts": [
       "The cat is ",
       " the box. (inside)"
      ],
      "blanks": [
       {
        "answer": "in"
       }
      ]
     },
     {
      "parts": [
       "The cat is ",
       " the table. (on top)"
      ],
      "blanks": [
       {
        "answer": "on"
       }
      ]
     },
     {
      "parts": [
       "The cat is ",
       " the bed. (below)"
      ],
      "blanks": [
       {
        "answer": "under"
       }
      ]
     },
     {
      "parts": [
       "The ball is ",
       " the chair. (on top)"
      ],
      "blanks": [
       {
        "answer": "on"
       }
      ]
     },
     {
      "parts": [
       "The dog is ",
       " the garden. (inside the garden)"
      ],
      "blanks": [
       {
        "answer": "in"
       }
      ]
     },
     {
      "parts": [
       "The shoes are ",
       " the bed. (below)"
      ],
      "blanks": [
       {
        "answer": "under"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in there is or there are:",
    "items": [
     {
      "parts": [
       "",
       " a bed in my bedroom."
      ],
      "blanks": [
       {
        "answer": "There is"
       }
      ]
     },
     {
      "parts": [
       "",
       " two chairs in the kitchen."
      ],
      "blanks": [
       {
        "answer": "There are"
       }
      ]
     },
     {
      "parts": [
       "",
       " a sofa in the living room."
      ],
      "blanks": [
       {
        "answer": "There is"
       }
      ]
     },
     {
      "parts": [
       "",
       " three windows in my room."
      ],
      "blanks": [
       {
        "answer": "There are"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: This is my house. There are five rooms. My bedroom is small. There is a bed, a desk and a lamp. The garden is big.",
    "items": [
     {
      "parts": [
       "How many rooms are there? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "five",
        "alt": [
         "5"
        ]
       }
      ]
     },
     {
      "parts": [
       "Is the bedroom big or small? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "small"
       }
      ]
     },
     {
      "parts": [
       "Is the garden big or small? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "big"
       }
      ]
     },
     {
      "parts": [
       "Name one thing in the bedroom. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bed",
        "alt": [
         "desk",
         "lamp",
         "a bed",
         "a desk",
         "a lamp"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-128"
 },
 {
  "s": "Englisch",
  "g": 2,
  "topic": "Feelings and How I Am",
  "tasks": [
   "Translate into German:\na) happy → ___\nb) sad → ___\nc) angry → ___\nd) tired → ___\ne) hungry → ___\nf) thirsty → ___\ng) scared → ___\nh) sick → ___",
   "Translate into English:\na) aufgeregt → ___\nb) gelangweilt → ___\nc) überrascht → ___\nd) stolz → ___\ne) nervös → ___\nf) kalt (mir ist kalt) → ___\ng) heiß (mir ist heiß) → ___\nh) froh → ___",
   "How do you feel? Write the English word:\na) You smile and laugh. You are ... → ___\nb) You cry. You are ... → ___\nc) You want to sleep. You are ... → ___\nd) You want to eat. You are ... → ___\ne) You want to drink. You are ... → ___\nf) Someone takes your toy. You are ... → ___",
   "Fill in am, is or are:\na) I ___ happy.\nb) She ___ sad.\nc) They ___ tired.\nd) He ___ hungry.\ne) We ___ excited.\nf) You ___ angry.",
   "Opposites. Write the opposite:\na) happy ↔ ___\nb) hot ↔ ___\nc) big ↔ ___\nd) good ↔ ___\ne) old ↔ ___\nf) fast ↔ ___",
   "Answer with Yes, I am. or No, I'm not. You are happy today.\na) Are you happy? → ___\nb) Are you sad? → ___\nc) Are you tired? You are not tired. → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "happy → ",
       ""
      ],
      "blanks": [
       {
        "answer": "glücklich",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sad → ",
       ""
      ],
      "blanks": [
       {
        "answer": "traurig",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "angry → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wütend",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "tired → ",
       ""
      ],
      "blanks": [
       {
        "answer": "müde",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "hungry → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hungrig",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "thirsty → ",
       ""
      ],
      "blanks": [
       {
        "answer": "durstig",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "scared → ",
       ""
      ],
      "blanks": [
       {
        "answer": "verängstigt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sick → ",
       ""
      ],
      "blanks": [
       {
        "answer": "krank",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "aufgeregt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "excited",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "gelangweilt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bored",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "überrascht → ",
       ""
      ],
      "blanks": [
       {
        "answer": "surprised",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "stolz → ",
       ""
      ],
      "blanks": [
       {
        "answer": "proud",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "nervös → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nervous",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "kalt (mir ist kalt) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cold",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "heiß (mir ist heiß) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hot",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "froh → ",
       ""
      ],
      "blanks": [
       {
        "answer": "glad",
        "alt": [
         "happy"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "How do you feel? Write the English word:",
    "items": [
     {
      "parts": [
       "You smile and laugh. You are ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "happy"
       }
      ]
     },
     {
      "parts": [
       "You cry. You are ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sad"
       }
      ]
     },
     {
      "parts": [
       "You want to sleep. You are ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "tired"
       }
      ]
     },
     {
      "parts": [
       "You want to eat. You are ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hungry"
       }
      ]
     },
     {
      "parts": [
       "You want to drink. You are ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "thirsty"
       }
      ]
     },
     {
      "parts": [
       "Someone takes your toy. You are ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "angry"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in am, is or are:",
    "items": [
     {
      "parts": [
       "I ",
       " happy."
      ],
      "blanks": [
       {
        "answer": "am"
       }
      ]
     },
     {
      "parts": [
       "She ",
       " sad."
      ],
      "blanks": [
       {
        "answer": "is"
       }
      ]
     },
     {
      "parts": [
       "They ",
       " tired."
      ],
      "blanks": [
       {
        "answer": "are"
       }
      ]
     },
     {
      "parts": [
       "He ",
       " hungry."
      ],
      "blanks": [
       {
        "answer": "is"
       }
      ]
     },
     {
      "parts": [
       "We ",
       " excited."
      ],
      "blanks": [
       {
        "answer": "are"
       }
      ]
     },
     {
      "parts": [
       "You ",
       " angry."
      ],
      "blanks": [
       {
        "answer": "are"
       }
      ]
     }
    ]
   },
   {
    "title": "Opposites. Write the opposite:",
    "items": [
     {
      "parts": [
       "happy ↔ ",
       ""
      ],
      "blanks": [
       {
        "answer": "sad"
       }
      ]
     },
     {
      "parts": [
       "hot ↔ ",
       ""
      ],
      "blanks": [
       {
        "answer": "cold"
       }
      ]
     },
     {
      "parts": [
       "big ↔ ",
       ""
      ],
      "blanks": [
       {
        "answer": "small"
       }
      ]
     },
     {
      "parts": [
       "good ↔ ",
       ""
      ],
      "blanks": [
       {
        "answer": "bad"
       }
      ]
     },
     {
      "parts": [
       "old ↔ ",
       ""
      ],
      "blanks": [
       {
        "answer": "young",
        "alt": [
         "new"
        ]
       }
      ]
     },
     {
      "parts": [
       "fast ↔ ",
       ""
      ],
      "blanks": [
       {
        "answer": "slow"
       }
      ]
     }
    ]
   },
   {
    "title": "Answer with Yes, I am. or No, I'm not. You are happy today.",
    "items": [
     {
      "parts": [
       "Are you happy? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Yes, I am."
       }
      ]
     },
     {
      "parts": [
       "Are you sad? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "No, I'm not."
       }
      ]
     },
     {
      "parts": [
       "Are you tired? You are not tired. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "No, I'm not."
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-129"
 },
 {
  "s": "Englisch",
  "g": 2,
  "topic": "At School: Subjects and the Classroom",
  "tasks": [
   "Translate into German:\na) school → ___\nb) teacher → ___\nc) classroom → ___\nd) pencil → ___\ne) book → ___\nf) bag → ___\ng) ruler → ___\nh) rubber → ___",
   "Translate into English:\na) Mathe → ___\nb) Englisch → ___\nc) Sport → ___\nd) Kunst → ___\ne) Musik → ___\nf) Deutsch → ___\ng) Sachunterricht → ___\nh) Pause → ___",
   "Classroom language. Translate into German:\na) Sit down. → ___\nb) Stand up. → ___\nc) Listen. → ___\nd) Open your book. → ___\ne) Be quiet. → ___\nf) Look. → ___",
   "Which subject? Write the English word:\na) You count and calculate. → ___\nb) You draw and paint. → ___\nc) You sing and play instruments. → ___\nd) You run, jump and play games. → ___\ne) You learn English. → ___\nf) You learn about animals and plants. → ___",
   "Fill in: a or an:\na) ___ pencil\nb) ___ apple\nc) ___ eraser\nd) ___ book\ne) ___ umbrella\nf) ___ ruler",
   "Put the words in order. Write the sentence:\na) school / I / like → ___\nb) is / My / teacher / nice → ___\nc) have / I / a / pencil → ___\nd) favourite / My / subject / is / art → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "school → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schule",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "teacher → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lehrer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "classroom → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Klassenzimmer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "pencil → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bleistift",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "book → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Buch",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tasche",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "ruler → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lineal",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "rubber → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Radiergummi",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Mathe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "maths",
        "alt": [
         "math"
        ]
       }
      ]
     },
     {
      "parts": [
       "Englisch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "English",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Sport → ",
       ""
      ],
      "blanks": [
       {
        "answer": "PE",
        "alt": [
         "sport"
        ]
       }
      ]
     },
     {
      "parts": [
       "Kunst → ",
       ""
      ],
      "blanks": [
       {
        "answer": "art",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Musik → ",
       ""
      ],
      "blanks": [
       {
        "answer": "music",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Deutsch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "German",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Sachunterricht → ",
       ""
      ],
      "blanks": [
       {
        "answer": "science",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Pause → ",
       ""
      ],
      "blanks": [
       {
        "answer": "break",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Classroom language. Translate into German:",
    "items": [
     {
      "parts": [
       "Sit down. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Setz dich.",
        "alt": [
         "Setzt euch.",
         "Setz dich",
         "Setzt euch",
         "Hinsetzen"
        ]
       }
      ]
     },
     {
      "parts": [
       "Stand up. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Steh auf.",
        "alt": [
         "Steht auf.",
         "Steh auf",
         "Steht auf",
         "Aufstehen"
        ]
       }
      ]
     },
     {
      "parts": [
       "Listen. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hör zu.",
        "alt": [
         "Hört zu.",
         "Hör zu",
         "Hört zu",
         "Zuhören"
        ]
       }
      ]
     },
     {
      "parts": [
       "Open your book. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Öffne dein Buch.",
        "alt": [
         "Öffnet eure Bücher.",
         "Schlag dein Buch auf.",
         "Öffne dein Buch",
         "Mach dein Buch auf."
        ]
       }
      ]
     },
     {
      "parts": [
       "Be quiet. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sei leise.",
        "alt": [
         "Seid leise.",
         "Sei leise",
         "Seid leise"
        ]
       }
      ]
     },
     {
      "parts": [
       "Look. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schau.",
        "alt": [
         "Schaut.",
         "Sieh her.",
         "Schau",
         "Schaut",
         "Guck."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Which subject? Write the English word:",
    "items": [
     {
      "parts": [
       "You count and calculate. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "maths",
        "alt": [
         "math"
        ]
       }
      ]
     },
     {
      "parts": [
       "You draw and paint. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "art"
       }
      ]
     },
     {
      "parts": [
       "You sing and play instruments. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "music"
       }
      ]
     },
     {
      "parts": [
       "You run, jump and play games. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "PE",
        "alt": [
         "sport"
        ]
       }
      ]
     },
     {
      "parts": [
       "You learn English. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "English"
       }
      ]
     },
     {
      "parts": [
       "You learn about animals and plants. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "science"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: a or an:",
    "items": [
     {
      "parts": [
       "",
       " pencil"
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "",
       " apple"
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "",
       " eraser"
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "",
       " book"
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "",
       " umbrella"
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "",
       " ruler"
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     }
    ]
   },
   {
    "title": "Put the words in order. Write the sentence:",
    "items": [
     {
      "parts": [
       "school / I / like → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I like school."
       }
      ]
     },
     {
      "parts": [
       "is / My / teacher / nice → ",
       ""
      ],
      "blanks": [
       {
        "answer": "My teacher is nice."
       }
      ]
     },
     {
      "parts": [
       "have / I / a / pencil → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I have a pencil."
       }
      ]
     },
     {
      "parts": [
       "favourite / My / subject / is / art → ",
       ""
      ],
      "blanks": [
       {
        "answer": "My favourite subject is art."
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-130"
 },
 {
  "s": "Englisch",
  "g": 3,
  "topic": "Food, Drinks and Meals",
  "tasks": [
   "Translate into German:\na) breakfast → ___\nb) lunch → ___\nc) dinner → ___\nd) sandwich → ___\ne) chicken → ___\nf) vegetables → ___\ng) fruit → ___\nh) sugar → ___",
   "Translate into English:\na) Nudeln → ___\nb) Wurst → ___\nc) Salat → ___\nd) Honig → ___\ne) Marmelade → ___\nf) Müsli → ___\ng) Keks → ___\nh) Schokolade → ___",
   "Which meal? Write breakfast, lunch or dinner:\na) the meal in the morning → ___\nb) the meal at midday → ___\nc) the meal in the evening → ___",
   "Healthy or not healthy? Write healthy or not healthy:\na) apple → ___\nb) sweets → ___\nc) carrots → ___\nd) cola → ___\ne) salad → ___\nf) cake every day → ___",
   "Fill in some or a:\na) I eat ___ bread.\nb) I eat ___ apple.\nc) I drink ___ milk.\nd) I have ___ banana.\ne) I eat ___ rice.\nf) I have ___ egg.",
   "Read and answer: For breakfast Lily has cereal with milk and an apple. At lunch she eats a sandwich. For dinner she has soup and bread.\na) What does Lily drink for breakfast? → ___\nb) What fruit does Lily eat for breakfast? → ___\nc) What does Lily eat at lunch? → ___\nd) What does Lily eat for dinner? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "breakfast → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frühstück",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "lunch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mittagessen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "dinner → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Abendessen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sandwich → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sandwich",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "chicken → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hähnchen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "vegetables → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Gemüse",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "fruit → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Obst",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sugar → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zucker",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Nudeln → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pasta",
        "alt": [
         "noodles"
        ]
       }
      ]
     },
     {
      "parts": [
       "Wurst → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sausage",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Salat → ",
       ""
      ],
      "blanks": [
       {
        "answer": "salad",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Honig → ",
       ""
      ],
      "blanks": [
       {
        "answer": "honey",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Marmelade → ",
       ""
      ],
      "blanks": [
       {
        "answer": "jam",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Müsli → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cereal",
        "alt": [
         "muesli"
        ]
       }
      ]
     },
     {
      "parts": [
       "Keks → ",
       ""
      ],
      "blanks": [
       {
        "answer": "biscuit",
        "alt": [
         "cookie"
        ]
       }
      ]
     },
     {
      "parts": [
       "Schokolade → ",
       ""
      ],
      "blanks": [
       {
        "answer": "chocolate",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Which meal? Write breakfast, lunch or dinner:",
    "items": [
     {
      "parts": [
       "the meal in the morning → ",
       ""
      ],
      "blanks": [
       {
        "answer": "breakfast"
       }
      ]
     },
     {
      "parts": [
       "the meal at midday → ",
       ""
      ],
      "blanks": [
       {
        "answer": "lunch"
       }
      ]
     },
     {
      "parts": [
       "the meal in the evening → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dinner"
       }
      ]
     }
    ]
   },
   {
    "title": "Healthy or not healthy? Write healthy or not healthy:",
    "items": [
     {
      "parts": [
       "apple → ",
       ""
      ],
      "blanks": [
       {
        "answer": "healthy"
       }
      ]
     },
     {
      "parts": [
       "sweets → ",
       ""
      ],
      "blanks": [
       {
        "answer": "not healthy"
       }
      ]
     },
     {
      "parts": [
       "carrots → ",
       ""
      ],
      "blanks": [
       {
        "answer": "healthy"
       }
      ]
     },
     {
      "parts": [
       "cola → ",
       ""
      ],
      "blanks": [
       {
        "answer": "not healthy"
       }
      ]
     },
     {
      "parts": [
       "salad → ",
       ""
      ],
      "blanks": [
       {
        "answer": "healthy"
       }
      ]
     },
     {
      "parts": [
       "cake every day → ",
       ""
      ],
      "blanks": [
       {
        "answer": "not healthy"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in some or a:",
    "items": [
     {
      "parts": [
       "I eat ",
       " bread."
      ],
      "blanks": [
       {
        "answer": "some"
       }
      ]
     },
     {
      "parts": [
       "I eat ",
       " apple."
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "I drink ",
       " milk."
      ],
      "blanks": [
       {
        "answer": "some"
       }
      ]
     },
     {
      "parts": [
       "I have ",
       " banana."
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "I eat ",
       " rice."
      ],
      "blanks": [
       {
        "answer": "some"
       }
      ]
     },
     {
      "parts": [
       "I have ",
       " egg."
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: For breakfast Lily has cereal with milk and an apple. At lunch she eats a sandwich. For dinner she has soup and bread.",
    "items": [
     {
      "parts": [
       "What does Lily drink for breakfast? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "milk"
       }
      ]
     },
     {
      "parts": [
       "What fruit does Lily eat for breakfast? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "apple",
        "alt": [
         "an apple"
        ]
       }
      ]
     },
     {
      "parts": [
       "What does Lily eat at lunch? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sandwich",
        "alt": [
         "a sandwich"
        ]
       }
      ]
     },
     {
      "parts": [
       "What does Lily eat for dinner? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "soup and bread"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-131"
 },
 {
  "s": "Englisch",
  "g": 3,
  "topic": "Clothes and Shopping",
  "tasks": [
   "Translate into German:\na) shop → ___\nb) money → ___\nc) price → ___\nd) cheap → ___\ne) expensive → ___\nf) buy → ___\ng) sell → ___\nh) customer → ___",
   "Translate into English:\na) Größe → ___\nb) Kasse → ___\nc) Tüte → ___\nd) bezahlen → ___\ne) kosten → ___\nf) anprobieren → ___\ng) Quittung → ___\nh) Einkaufswagen → ___",
   "Shopping phrases. Translate into English:\na) Wie viel kostet das? → ___\nb) Hier, bitte. → ___\nc) Danke schön. → ___\nd) Kann ich helfen? → ___",
   "Fill in the correct form: this / these:\na) ___ shirt (one shirt here)\nb) ___ shoes (two shoes here)\nc) ___ dress (one dress here)\nd) ___ socks (two socks here)",
   "How much is it? Write the answer as a number with the pound sign, e.g. £5:\na) A shirt costs £6 and a hat costs £3. Together: ___\nb) A jacket costs £20. You pay £25. Change: ___\nc) Two books cost £4 each. Together: ___\nd) A ball costs £7 and a kite costs £5. Together: ___",
   "Read and answer: Anna goes to a clothes shop. She buys a blue jacket for £15 and a red scarf for £5. She pays with £20.\na) What colour is the jacket? → ___\nb) How much is the scarf? → ___\nc) How much does Anna pay for both? → ___\nd) How much change does she get? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "shop → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Laden",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "money → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Geld",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "price → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Preis",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cheap → ",
       ""
      ],
      "blanks": [
       {
        "answer": "billig",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "expensive → ",
       ""
      ],
      "blanks": [
       {
        "answer": "teuer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "buy → ",
       ""
      ],
      "blanks": [
       {
        "answer": "kaufen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sell → ",
       ""
      ],
      "blanks": [
       {
        "answer": "verkaufen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "customer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kunde",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Größe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "size",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kasse → ",
       ""
      ],
      "blanks": [
       {
        "answer": "till",
        "alt": [
         "checkout"
        ]
       }
      ]
     },
     {
      "parts": [
       "Tüte → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bag",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bezahlen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pay",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "kosten → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cost",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "anprobieren → ",
       ""
      ],
      "blanks": [
       {
        "answer": "try on",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Quittung → ",
       ""
      ],
      "blanks": [
       {
        "answer": "receipt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Einkaufswagen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "trolley",
        "alt": [
         "shopping cart",
         "cart"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Shopping phrases. Translate into English:",
    "items": [
     {
      "parts": [
       "Wie viel kostet das? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "How much is it?",
        "alt": [
         "How much does it cost?"
        ]
       }
      ]
     },
     {
      "parts": [
       "Hier, bitte. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Here you are.",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Danke schön. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Thank you.",
        "alt": [
         "Thanks."
        ]
       }
      ]
     },
     {
      "parts": [
       "Kann ich helfen? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Can I help you?",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in the correct form: this / these:",
    "items": [
     {
      "parts": [
       "",
       " shirt (one shirt here)"
      ],
      "blanks": [
       {
        "answer": "this"
       }
      ]
     },
     {
      "parts": [
       "",
       " shoes (two shoes here)"
      ],
      "blanks": [
       {
        "answer": "these"
       }
      ]
     },
     {
      "parts": [
       "",
       " dress (one dress here)"
      ],
      "blanks": [
       {
        "answer": "this"
       }
      ]
     },
     {
      "parts": [
       "",
       " socks (two socks here)"
      ],
      "blanks": [
       {
        "answer": "these"
       }
      ]
     }
    ]
   },
   {
    "title": "How much is it? Write the answer as a number with the pound sign, e.g. £5:",
    "items": [
     {
      "parts": [
       "A shirt costs £6 and a hat costs £3. Together: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£9"
       }
      ]
     },
     {
      "parts": [
       "A jacket costs £20. You pay £25. Change: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£5"
       }
      ]
     },
     {
      "parts": [
       "Two books cost £4 each. Together: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£8"
       }
      ]
     },
     {
      "parts": [
       "A ball costs £7 and a kite costs £5. Together: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£12"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: Anna goes to a clothes shop. She buys a blue jacket for £15 and a red scarf for £5. She pays with £20.",
    "items": [
     {
      "parts": [
       "What colour is the jacket? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "blue"
       }
      ]
     },
     {
      "parts": [
       "How much is the scarf? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "£5"
       }
      ]
     },
     {
      "parts": [
       "How much does Anna pay for both? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "£20"
       }
      ]
     },
     {
      "parts": [
       "How much change does she get? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "£0"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-132"
 },
 {
  "s": "Englisch",
  "g": 3,
  "topic": "My Body and Feeling Ill",
  "tasks": [
   "Translate into German:\na) headache → ___\nb) toothache → ___\nc) stomach ache → ___\nd) cold (Erkältung) → ___\ne) cough → ___\nf) doctor → ___\ng) medicine → ___\nh) hurt → ___",
   "Translate into English:\na) Fieber → ___\nb) Pflaster → ___\nc) krank → ___\nd) gesund → ___\ne) Krankenhaus → ___\nf) ausruhen → ___\ng) Zahnarzt → ___\nh) Schmerz → ___",
   "What's the matter? Write the English word:\na) Your head hurts. You have a ... → ___\nb) Your tooth hurts. You have a ... → ___\nc) Your stomach hurts. You have a ... → ___\nd) You are hot and ill. You have a ... → ___",
   "Fill in: have or has:\na) I ___ a headache.\nb) She ___ a toothache.\nc) We ___ a cold.\nd) He ___ a stomach ache.\ne) They ___ a cough.\nf) Tom ___ a fever.",
   "Good advice. Write yes or no:\na) Drink water when you are ill. → ___\nb) Eat lots of sweets when you have toothache. → ___\nc) Rest when you are ill. → ___\nd) Go to school with a high fever. → ___",
   "Put the words in order. Write the sentence:\na) a / I / headache / have → ___\nb) is / She / ill → ___\nc) the / to / Go / doctor → ___\nd) better / I / feel → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "headache → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kopfschmerzen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "toothache → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zahnschmerzen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "stomach ache → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bauchschmerzen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cold (Erkältung) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Erkältung",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cough → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Husten",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "doctor → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Arzt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "medicine → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Medizin",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "hurt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wehtun",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Fieber → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fever",
        "alt": [
         "temperature"
        ]
       }
      ]
     },
     {
      "parts": [
       "Pflaster → ",
       ""
      ],
      "blanks": [
       {
        "answer": "plaster",
        "alt": [
         "band-aid"
        ]
       }
      ]
     },
     {
      "parts": [
       "krank → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ill",
        "alt": [
         "sick"
        ]
       }
      ]
     },
     {
      "parts": [
       "gesund → ",
       ""
      ],
      "blanks": [
       {
        "answer": "healthy",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Krankenhaus → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hospital",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "ausruhen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "rest",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Zahnarzt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dentist",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schmerz → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pain",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "What's the matter? Write the English word:",
    "items": [
     {
      "parts": [
       "Your head hurts. You have a ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "headache"
       }
      ]
     },
     {
      "parts": [
       "Your tooth hurts. You have a ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "toothache"
       }
      ]
     },
     {
      "parts": [
       "Your stomach hurts. You have a ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "stomach ache",
        "alt": [
         "stomachache"
        ]
       }
      ]
     },
     {
      "parts": [
       "You are hot and ill. You have a ... → ",
       ""
      ],
      "blanks": [
       {
        "answer": "fever",
        "alt": [
         "temperature"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: have or has:",
    "items": [
     {
      "parts": [
       "I ",
       " a headache."
      ],
      "blanks": [
       {
        "answer": "have"
       }
      ]
     },
     {
      "parts": [
       "She ",
       " a toothache."
      ],
      "blanks": [
       {
        "answer": "has"
       }
      ]
     },
     {
      "parts": [
       "We ",
       " a cold."
      ],
      "blanks": [
       {
        "answer": "have"
       }
      ]
     },
     {
      "parts": [
       "He ",
       " a stomach ache."
      ],
      "blanks": [
       {
        "answer": "has"
       }
      ]
     },
     {
      "parts": [
       "They ",
       " a cough."
      ],
      "blanks": [
       {
        "answer": "have"
       }
      ]
     },
     {
      "parts": [
       "Tom ",
       " a fever."
      ],
      "blanks": [
       {
        "answer": "has"
       }
      ]
     }
    ]
   },
   {
    "title": "Good advice. Write yes or no:",
    "items": [
     {
      "parts": [
       "Drink water when you are ill. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "Eat lots of sweets when you have toothache. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     },
     {
      "parts": [
       "Rest when you are ill. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "Go to school with a high fever. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     }
    ]
   },
   {
    "title": "Put the words in order. Write the sentence:",
    "items": [
     {
      "parts": [
       "a / I / headache / have → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I have a headache."
       }
      ]
     },
     {
      "parts": [
       "is / She / ill → ",
       ""
      ],
      "blanks": [
       {
        "answer": "She is ill."
       }
      ]
     },
     {
      "parts": [
       "the / to / Go / doctor → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Go to the doctor."
       }
      ]
     },
     {
      "parts": [
       "better / I / feel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I feel better."
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-133"
 },
 {
  "s": "Englisch",
  "g": 3,
  "topic": "My House and Furniture",
  "tasks": [
   "Translate into German:\na) fridge → ___\nb) cooker → ___\nc) shelf → ___\nd) mirror → ___\ne) carpet → ___\nf) curtain → ___\ng) wardrobe → ___\nh) desk → ___",
   "Translate into English:\na) Badewanne → ___\nb) Dusche → ___\nc) Waschbecken → ___\nd) Toilette → ___\ne) Kissen → ___\nf) Decke (zum Zudecken) → ___\ng) Schlüssel → ___\nh) Wand → ___",
   "Where is it? Write in, on, under, next to or behind:\na) The cat is ___ the box. (inside)\nb) The book is ___ the table. (on top)\nc) The dog is ___ the bed. (below)\nd) The lamp is ___ the bed. (at the side)\ne) The ball is ___ the door. (the door is in front of it)",
   "There is or there are? Fill in:\na) ___ a fridge in the kitchen.\nb) ___ two beds in the bedroom.\nc) ___ a mirror in the bathroom.\nd) ___ three shelves in my room.",
   "One or many? Write the plural:\na) one shelf, two ___\nb) one box, two ___\nc) one key, three ___\nd) one mirror, two ___\ne) one carpet, two ___\nf) one curtain, four ___",
   "Read and answer: Ben's room is upstairs. There is a bed next to the window and a desk next to the door. His books are on the shelf. His shoes are under the bed.\na) Where is Ben's room? → ___\nb) What is next to the window? → ___\nc) Where are his books? → ___\nd) Where are his shoes? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "fridge → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kühlschrank",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cooker → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Herd",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "shelf → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regal",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "mirror → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Spiegel",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "carpet → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Teppich",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "curtain → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Vorhang",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "wardrobe → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kleiderschrank",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "desk → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schreibtisch",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Badewanne → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bath",
        "alt": [
         "bathtub"
        ]
       }
      ]
     },
     {
      "parts": [
       "Dusche → ",
       ""
      ],
      "blanks": [
       {
        "answer": "shower",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Waschbecken → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sink",
        "alt": [
         "washbasin"
        ]
       }
      ]
     },
     {
      "parts": [
       "Toilette → ",
       ""
      ],
      "blanks": [
       {
        "answer": "toilet",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kissen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pillow",
        "alt": [
         "cushion"
        ]
       }
      ]
     },
     {
      "parts": [
       "Decke (zum Zudecken) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "blanket",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schlüssel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "key",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Wand → ",
       ""
      ],
      "blanks": [
       {
        "answer": "wall",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Where is it? Write in, on, under, next to or behind:",
    "items": [
     {
      "parts": [
       "The cat is ",
       " the box. (inside)"
      ],
      "blanks": [
       {
        "answer": "in"
       }
      ]
     },
     {
      "parts": [
       "The book is ",
       " the table. (on top)"
      ],
      "blanks": [
       {
        "answer": "on"
       }
      ]
     },
     {
      "parts": [
       "The dog is ",
       " the bed. (below)"
      ],
      "blanks": [
       {
        "answer": "under"
       }
      ]
     },
     {
      "parts": [
       "The lamp is ",
       " the bed. (at the side)"
      ],
      "blanks": [
       {
        "answer": "next to"
       }
      ]
     },
     {
      "parts": [
       "The ball is ",
       " the door. (the door is in front of it)"
      ],
      "blanks": [
       {
        "answer": "behind"
       }
      ]
     }
    ]
   },
   {
    "title": "There is or there are? Fill in:",
    "items": [
     {
      "parts": [
       "",
       " a fridge in the kitchen."
      ],
      "blanks": [
       {
        "answer": "There is"
       }
      ]
     },
     {
      "parts": [
       "",
       " two beds in the bedroom."
      ],
      "blanks": [
       {
        "answer": "There are"
       }
      ]
     },
     {
      "parts": [
       "",
       " a mirror in the bathroom."
      ],
      "blanks": [
       {
        "answer": "There is"
       }
      ]
     },
     {
      "parts": [
       "",
       " three shelves in my room."
      ],
      "blanks": [
       {
        "answer": "There are"
       }
      ]
     }
    ]
   },
   {
    "title": "One or many? Write the plural:",
    "items": [
     {
      "parts": [
       "one shelf, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "shelves"
       }
      ]
     },
     {
      "parts": [
       "one box, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "boxes"
       }
      ]
     },
     {
      "parts": [
       "one key, three ",
       ""
      ],
      "blanks": [
       {
        "answer": "keys"
       }
      ]
     },
     {
      "parts": [
       "one mirror, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "mirrors"
       }
      ]
     },
     {
      "parts": [
       "one carpet, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "carpets"
       }
      ]
     },
     {
      "parts": [
       "one curtain, four ",
       ""
      ],
      "blanks": [
       {
        "answer": "curtains"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: Ben's room is upstairs. There is a bed next to the window and a desk next to the door. His books are on the shelf. His shoes are under the bed.",
    "items": [
     {
      "parts": [
       "Where is Ben's room? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "upstairs"
       }
      ]
     },
     {
      "parts": [
       "What is next to the window? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bed",
        "alt": [
         "a bed",
         "the bed"
        ]
       }
      ]
     },
     {
      "parts": [
       "Where are his books? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "on the shelf",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Where are his shoes? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "under the bed",
        "alt": []
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-134"
 },
 {
  "s": "Englisch",
  "g": 3,
  "topic": "Free Time, Hobbies and the Weekend",
  "tasks": [
   "Translate into German:\na) weekend → ___\nb) hobby → ___\nc) reading → ___\nd) swimming → ___\ne) dancing → ___\nf) drawing → ___\ng) cooking → ___\nh) fishing → ___",
   "Translate into English:\na) reiten → ___\nb) Rad fahren → ___\nc) singen → ___\nd) malen → ___\ne) wandern → ___\nf) Freunde treffen → ___\ng) fernsehen → ___\nh) spielen → ___",
   "Add -ing:\na) read → ___\nb) swim → ___\nc) dance → ___\nd) run → ___\ne) play → ___\nf) sit → ___",
   "Fill in: like or likes:\na) I ___ swimming.\nb) She ___ dancing.\nc) We ___ reading.\nd) He ___ cycling.\ne) They ___ cooking.\nf) Tom ___ fishing.",
   "Make the sentence negative with don't or doesn't:\na) I like football. → I ___ like football.\nb) She likes tennis. → She ___ like tennis.\nc) We like dancing. → We ___ like dancing.\nd) He likes reading. → He ___ like reading.",
   "Read and answer: At the weekend, Mia likes riding her bike and swimming. Her brother Tom likes playing football. They don't like watching TV.\na) What does Mia like riding? → ___\nb) What does Tom like playing? → ___\nc) Do they like watching TV? → ___\nd) When do they do their hobbies? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "weekend → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wochenende",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "hobby → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hobby",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "reading → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lesen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "swimming → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schwimmen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "dancing → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tanzen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "drawing → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zeichnen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "cooking → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kochen",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "fishing → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Angeln",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "reiten → ",
       ""
      ],
      "blanks": [
       {
        "answer": "riding",
        "alt": [
         "horse riding"
        ]
       }
      ]
     },
     {
      "parts": [
       "Rad fahren → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cycling",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "singen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "singing",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "malen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "painting",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "wandern → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hiking",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Freunde treffen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "meet friends",
        "alt": [
         "meeting friends"
        ]
       }
      ]
     },
     {
      "parts": [
       "fernsehen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "watch TV",
        "alt": [
         "watching TV"
        ]
       }
      ]
     },
     {
      "parts": [
       "spielen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "playing",
        "alt": [
         "play"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Add -ing:",
    "items": [
     {
      "parts": [
       "read → ",
       ""
      ],
      "blanks": [
       {
        "answer": "reading"
       }
      ]
     },
     {
      "parts": [
       "swim → ",
       ""
      ],
      "blanks": [
       {
        "answer": "swimming"
       }
      ]
     },
     {
      "parts": [
       "dance → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dancing"
       }
      ]
     },
     {
      "parts": [
       "run → ",
       ""
      ],
      "blanks": [
       {
        "answer": "running"
       }
      ]
     },
     {
      "parts": [
       "play → ",
       ""
      ],
      "blanks": [
       {
        "answer": "playing"
       }
      ]
     },
     {
      "parts": [
       "sit → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sitting"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: like or likes:",
    "items": [
     {
      "parts": [
       "I ",
       " swimming."
      ],
      "blanks": [
       {
        "answer": "like"
       }
      ]
     },
     {
      "parts": [
       "She ",
       " dancing."
      ],
      "blanks": [
       {
        "answer": "likes"
       }
      ]
     },
     {
      "parts": [
       "We ",
       " reading."
      ],
      "blanks": [
       {
        "answer": "like"
       }
      ]
     },
     {
      "parts": [
       "He ",
       " cycling."
      ],
      "blanks": [
       {
        "answer": "likes"
       }
      ]
     },
     {
      "parts": [
       "They ",
       " cooking."
      ],
      "blanks": [
       {
        "answer": "like"
       }
      ]
     },
     {
      "parts": [
       "Tom ",
       " fishing."
      ],
      "blanks": [
       {
        "answer": "likes"
       }
      ]
     }
    ]
   },
   {
    "title": "Make the sentence negative with don't or doesn't:",
    "items": [
     {
      "parts": [
       "I like football. → I ",
       " like football."
      ],
      "blanks": [
       {
        "answer": "don't"
       }
      ]
     },
     {
      "parts": [
       "She likes tennis. → She ",
       " like tennis."
      ],
      "blanks": [
       {
        "answer": "doesn't"
       }
      ]
     },
     {
      "parts": [
       "We like dancing. → We ",
       " like dancing."
      ],
      "blanks": [
       {
        "answer": "don't"
       }
      ]
     },
     {
      "parts": [
       "He likes reading. → He ",
       " like reading."
      ],
      "blanks": [
       {
        "answer": "doesn't"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: At the weekend, Mia likes riding her bike and swimming. Her brother Tom likes playing football. They don't like watching TV.",
    "items": [
     {
      "parts": [
       "What does Mia like riding? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "her bike",
        "alt": [
         "bike",
         "a bike"
        ]
       }
      ]
     },
     {
      "parts": [
       "What does Tom like playing? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "football"
       }
      ]
     },
     {
      "parts": [
       "Do they like watching TV? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     },
     {
      "parts": [
       "When do they do their hobbies? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "at the weekend",
        "alt": [
         "the weekend",
         "weekend"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-135"
 },
 {
  "s": "Englisch",
  "g": 4,
  "topic": "Jobs and People Who Help Us",
  "tasks": [
   "Translate into German:\na) doctor → ___\nb) nurse → ___\nc) teacher → ___\nd) police officer → ___\ne) firefighter → ___\nf) farmer → ___\ng) baker → ___\nh) vet → ___",
   "Translate into English:\na) Koch → ___\nb) Busfahrer → ___\nc) Briefträger → ___\nd) Zahnarzt → ___\ne) Verkäufer → ___\nf) Pilot → ___\ng) Friseur → ___\nh) Mechaniker → ___",
   "Which job? Write the English job:\na) This person helps sick people in a hospital. → ___\nb) This person teaches children. → ___\nc) This person puts out fires. → ___\nd) This person works with animals on a farm. → ___\ne) This person bakes bread. → ___\nf) This person helps sick animals. → ___",
   "Fill in: a or an:\na) She is ___ teacher.\nb) He is ___ engineer.\nc) She is ___ artist.\nd) He is ___ pilot.\ne) She is ___ officer.\nf) He is ___ farmer.",
   "What do they do? Write the verb:\na) A baker ___ bread.\nb) A teacher ___ children.\nc) A bus driver ___ a bus.\nd) A cook ___ food.\ne) A singer ___ songs.\nf) A writer ___ books.",
   "Read and answer: My mum is a nurse. She works in a hospital. My dad is a cook. He works in a restaurant. I want to be a vet because I love animals.\na) What is the mum's job? → ___\nb) Where does the mum work? → ___\nc) Where does the dad work? → ___\nd) What does the child want to be? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "doctor → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Arzt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "nurse → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Krankenschwester",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "teacher → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lehrer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "police officer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Polizist",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "firefighter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Feuerwehrmann",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "farmer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bauer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "baker → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bäcker",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "vet → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tierarzt",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Koch → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cook",
        "alt": [
         "chef"
        ]
       }
      ]
     },
     {
      "parts": [
       "Busfahrer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "bus driver",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Briefträger → ",
       ""
      ],
      "blanks": [
       {
        "answer": "postman",
        "alt": [
         "mail carrier"
        ]
       }
      ]
     },
     {
      "parts": [
       "Zahnarzt → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dentist",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Verkäufer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "shop assistant",
        "alt": [
         "salesperson",
         "sales assistant"
        ]
       }
      ]
     },
     {
      "parts": [
       "Pilot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pilot",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Friseur → ",
       ""
      ],
      "blanks": [
       {
        "answer": "hairdresser",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Mechaniker → ",
       ""
      ],
      "blanks": [
       {
        "answer": "mechanic",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Which job? Write the English job:",
    "items": [
     {
      "parts": [
       "This person helps sick people in a hospital. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "doctor",
        "alt": [
         "nurse"
        ]
       }
      ]
     },
     {
      "parts": [
       "This person teaches children. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "teacher"
       }
      ]
     },
     {
      "parts": [
       "This person puts out fires. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "firefighter"
       }
      ]
     },
     {
      "parts": [
       "This person works with animals on a farm. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "farmer"
       }
      ]
     },
     {
      "parts": [
       "This person bakes bread. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "baker"
       }
      ]
     },
     {
      "parts": [
       "This person helps sick animals. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "vet"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: a or an:",
    "items": [
     {
      "parts": [
       "She is ",
       " teacher."
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "He is ",
       " engineer."
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "She is ",
       " artist."
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "He is ",
       " pilot."
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     },
     {
      "parts": [
       "She is ",
       " officer."
      ],
      "blanks": [
       {
        "answer": "an"
       }
      ]
     },
     {
      "parts": [
       "He is ",
       " farmer."
      ],
      "blanks": [
       {
        "answer": "a"
       }
      ]
     }
    ]
   },
   {
    "title": "What do they do? Write the verb:",
    "items": [
     {
      "parts": [
       "A baker ",
       " bread."
      ],
      "blanks": [
       {
        "answer": "bakes"
       }
      ]
     },
     {
      "parts": [
       "A teacher ",
       " children."
      ],
      "blanks": [
       {
        "answer": "teaches"
       }
      ]
     },
     {
      "parts": [
       "A bus driver ",
       " a bus."
      ],
      "blanks": [
       {
        "answer": "drives"
       }
      ]
     },
     {
      "parts": [
       "A cook ",
       " food."
      ],
      "blanks": [
       {
        "answer": "cooks"
       }
      ]
     },
     {
      "parts": [
       "A singer ",
       " songs."
      ],
      "blanks": [
       {
        "answer": "sings"
       }
      ]
     },
     {
      "parts": [
       "A writer ",
       " books."
      ],
      "blanks": [
       {
        "answer": "writes"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: My mum is a nurse. She works in a hospital. My dad is a cook. He works in a restaurant. I want to be a vet because I love animals.",
    "items": [
     {
      "parts": [
       "What is the mum's job? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nurse",
        "alt": [
         "a nurse"
        ]
       }
      ]
     },
     {
      "parts": [
       "Where does the mum work? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "in a hospital",
        "alt": [
         "hospital",
         "a hospital"
        ]
       }
      ]
     },
     {
      "parts": [
       "Where does the dad work? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "in a restaurant",
        "alt": [
         "restaurant",
         "a restaurant"
        ]
       }
      ]
     },
     {
      "parts": [
       "What does the child want to be? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "vet",
        "alt": [
         "a vet"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-136"
 },
 {
  "s": "Englisch",
  "g": 4,
  "topic": "Nature, Animals and the Seasons",
  "tasks": [
   "Translate into German:\na) forest → ___\nb) river → ___\nc) lake → ___\nd) mountain → ___\ne) flower → ___\nf) tree → ___\ng) leaf → ___\nh) grass → ___",
   "Translate into English:\na) Frühling → ___\nb) Sommer → ___\nc) Herbst → ___\nd) Winter → ___\ne) Himmel → ___\nf) Wolke → ___\ng) Regen → ___\nh) Schnee → ___",
   "Which season? Write spring, summer, autumn or winter:\na) It is cold and it snows. → ___\nb) Flowers grow and birds sing. → ___\nc) It is hot and we go swimming. → ___\nd) Leaves fall from the trees. → ___",
   "One or many? Write the plural:\na) one leaf, two ___\nb) one tree, three ___\nc) one flower, two ___\nd) one mouse, two ___\ne) one child, two ___\nf) one wolf, two ___",
   "Comparatives. Fill in:\na) A mountain is ___ than a hill. (high)\nb) A river is ___ than a pond. (long)\nc) Summer is ___ than spring. (hot)\nd) An elephant is ___ than a mouse. (big)\ne) A turtle is ___ than a rabbit. (slow)\nf) A cheetah is ___ than a dog. (fast)",
   "Protect nature. Write yes or no:\na) Put rubbish in the bin. → ___\nb) Leave rubbish in the forest. → ___\nc) Save water. → ___\nd) Pick all the wild flowers. → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "forest → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wald",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "river → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fluss",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "lake → ",
       ""
      ],
      "blanks": [
       {
        "answer": "See",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "mountain → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berg",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "flower → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blume",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "tree → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baum",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "leaf → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blatt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "grass → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Gras",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Frühling → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spring",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Sommer → ",
       ""
      ],
      "blanks": [
       {
        "answer": "summer",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Herbst → ",
       ""
      ],
      "blanks": [
       {
        "answer": "autumn",
        "alt": [
         "fall"
        ]
       }
      ]
     },
     {
      "parts": [
       "Winter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "winter",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Himmel → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sky",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Wolke → ",
       ""
      ],
      "blanks": [
       {
        "answer": "cloud",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Regen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "rain",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Schnee → ",
       ""
      ],
      "blanks": [
       {
        "answer": "snow",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Which season? Write spring, summer, autumn or winter:",
    "items": [
     {
      "parts": [
       "It is cold and it snows. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "winter"
       }
      ]
     },
     {
      "parts": [
       "Flowers grow and birds sing. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spring"
       }
      ]
     },
     {
      "parts": [
       "It is hot and we go swimming. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "summer"
       }
      ]
     },
     {
      "parts": [
       "Leaves fall from the trees. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "autumn",
        "alt": [
         "fall"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "One or many? Write the plural:",
    "items": [
     {
      "parts": [
       "one leaf, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "leaves"
       }
      ]
     },
     {
      "parts": [
       "one tree, three ",
       ""
      ],
      "blanks": [
       {
        "answer": "trees"
       }
      ]
     },
     {
      "parts": [
       "one flower, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "flowers"
       }
      ]
     },
     {
      "parts": [
       "one mouse, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "mice"
       }
      ]
     },
     {
      "parts": [
       "one child, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "children"
       }
      ]
     },
     {
      "parts": [
       "one wolf, two ",
       ""
      ],
      "blanks": [
       {
        "answer": "wolves"
       }
      ]
     }
    ]
   },
   {
    "title": "Comparatives. Fill in:",
    "items": [
     {
      "parts": [
       "A mountain is ",
       " than a hill. (high)"
      ],
      "blanks": [
       {
        "answer": "higher"
       }
      ]
     },
     {
      "parts": [
       "A river is ",
       " than a pond. (long)"
      ],
      "blanks": [
       {
        "answer": "longer"
       }
      ]
     },
     {
      "parts": [
       "Summer is ",
       " than spring. (hot)"
      ],
      "blanks": [
       {
        "answer": "hotter"
       }
      ]
     },
     {
      "parts": [
       "An elephant is ",
       " than a mouse. (big)"
      ],
      "blanks": [
       {
        "answer": "bigger"
       }
      ]
     },
     {
      "parts": [
       "A turtle is ",
       " than a rabbit. (slow)"
      ],
      "blanks": [
       {
        "answer": "slower"
       }
      ]
     },
     {
      "parts": [
       "A cheetah is ",
       " than a dog. (fast)"
      ],
      "blanks": [
       {
        "answer": "faster"
       }
      ]
     }
    ]
   },
   {
    "title": "Protect nature. Write yes or no:",
    "items": [
     {
      "parts": [
       "Put rubbish in the bin. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "Leave rubbish in the forest. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     },
     {
      "parts": [
       "Save water. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "yes"
       }
      ]
     },
     {
      "parts": [
       "Pick all the wild flowers. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "no"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-137"
 },
 {
  "s": "Englisch",
  "g": 4,
  "topic": "Shopping, Money and Presents",
  "tasks": [
   "Translate into German:\na) present → ___\nb) birthday → ___\nc) market → ___\nd) supermarket → ___\ne) bakery → ___\nf) pound → ___\ng) change (Rückgeld) → ___\nh) wallet → ___",
   "Translate into English:\na) Geldschein → ___\nb) Münze → ___\nc) Einkaufsliste → ___\nd) Sonderangebot → ___\ne) bezahlen → ___\nf) sparen → ___\ng) ausgeben → ___\nh) Kasse → ___",
   "How much? Write the answer with £:\na) A present costs £12 and a card costs £3. Together: ___\nb) You have £20 and spend £14. Left: ___\nc) Three apples cost £1 each. Together: ___\nd) A book costs £9. You pay £10. Change: ___",
   "Fill in: much or many:\na) How ___ money do you have?\nb) How ___ apples do you buy?\nc) How ___ water do you drink?\nd) How ___ books are there?",
   "Shopping dialogue. Put the sentences in order 1–4: A: Here you are. B: How much is it? C: Can I help you? D: Yes, please. I'd like a card.\na) C → ___\nb) D → ___\nc) B → ___\nd) A → ___",
   "Read and answer: On Saturday, Lily goes to the market with her dad. She buys six eggs, a loaf of bread and some apples. She pays £5 and gets £1 change.\na) When does Lily go to the market? → ___\nb) Who does Lily go with? → ___\nc) How many eggs does she buy? → ___\nd) How much change does she get? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "present → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Geschenk",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "birthday → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Geburtstag",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "market → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Markt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "supermarket → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Supermarkt",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "bakery → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bäckerei",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "pound → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pfund",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "change (Rückgeld) → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rückgeld",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "wallet → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Geldbörse",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Geldschein → ",
       ""
      ],
      "blanks": [
       {
        "answer": "note",
        "alt": [
         "banknote",
         "bill"
        ]
       }
      ]
     },
     {
      "parts": [
       "Münze → ",
       ""
      ],
      "blanks": [
       {
        "answer": "coin",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Einkaufsliste → ",
       ""
      ],
      "blanks": [
       {
        "answer": "shopping list",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Sonderangebot → ",
       ""
      ],
      "blanks": [
       {
        "answer": "offer",
        "alt": [
         "special offer"
        ]
       }
      ]
     },
     {
      "parts": [
       "bezahlen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pay",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "sparen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "save",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "ausgeben → ",
       ""
      ],
      "blanks": [
       {
        "answer": "spend",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kasse → ",
       ""
      ],
      "blanks": [
       {
        "answer": "till",
        "alt": [
         "checkout"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "How much? Write the answer with £:",
    "items": [
     {
      "parts": [
       "A present costs £12 and a card costs £3. Together: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£15"
       }
      ]
     },
     {
      "parts": [
       "You have £20 and spend £14. Left: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£6"
       }
      ]
     },
     {
      "parts": [
       "Three apples cost £1 each. Together: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£3"
       }
      ]
     },
     {
      "parts": [
       "A book costs £9. You pay £10. Change: ",
       ""
      ],
      "blanks": [
       {
        "answer": "£1"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: much or many:",
    "items": [
     {
      "parts": [
       "How ",
       " money do you have?"
      ],
      "blanks": [
       {
        "answer": "much"
       }
      ]
     },
     {
      "parts": [
       "How ",
       " apples do you buy?"
      ],
      "blanks": [
       {
        "answer": "many"
       }
      ]
     },
     {
      "parts": [
       "How ",
       " water do you drink?"
      ],
      "blanks": [
       {
        "answer": "much"
       }
      ]
     },
     {
      "parts": [
       "How ",
       " books are there?"
      ],
      "blanks": [
       {
        "answer": "many"
       }
      ]
     }
    ]
   },
   {
    "title": "Shopping dialogue. Put the sentences in order 1–4: A: Here you are. B: How much is it? C: Can I help you? D: Yes, please. I'd like a card.",
    "items": [
     {
      "parts": [
       "C → ",
       ""
      ],
      "blanks": [
       {
        "answer": "1"
       }
      ]
     },
     {
      "parts": [
       "D → ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     },
     {
      "parts": [
       "B → ",
       ""
      ],
      "blanks": [
       {
        "answer": "3"
       }
      ]
     },
     {
      "parts": [
       "A → ",
       ""
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: On Saturday, Lily goes to the market with her dad. She buys six eggs, a loaf of bread and some apples. She pays £5 and gets £1 change.",
    "items": [
     {
      "parts": [
       "When does Lily go to the market? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "On Saturday",
        "alt": [
         "Saturday"
        ]
       }
      ]
     },
     {
      "parts": [
       "Who does Lily go with? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "her dad",
        "alt": [
         "dad",
         "with her dad"
        ]
       }
      ]
     },
     {
      "parts": [
       "How many eggs does she buy? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "six",
        "alt": [
         "6"
        ]
       }
      ]
     },
     {
      "parts": [
       "How much change does she get? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "£1"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-138"
 },
 {
  "s": "Englisch",
  "g": 4,
  "topic": "Holidays, Festivals and Celebrations",
  "tasks": [
   "Translate into German:\na) Christmas → ___\nb) Easter → ___\nc) Halloween → ___\nd) holiday → ___\ne) party → ___\nf) candle → ___\ng) firework → ___\nh) card → ___",
   "Translate into English:\na) Geschenk → ___\nb) Weihnachtsbaum → ___\nc) Osterhase → ___\nd) Osterei → ___\ne) Kürbis → ___\nf) Kostüm → ___\ng) Geburtstag → ___\nh) Neujahr → ___",
   "Which festival? Write Christmas, Easter or Halloween:\na) Children look for chocolate eggs. → ___\nb) People decorate a tree in December. → ___\nc) Children dress up as ghosts and witches. → ___\nd) People give presents on 25 December. → ___\ne) The Easter bunny brings eggs. → ___\nf) Children carve pumpkins. → ___",
   "Months. Write the month:\na) Christmas is in ___.\nb) Halloween is in ___.\nc) New Year's Day is in ___.\nd) The first month of the year is ___.",
   "Fill in: Happy or Merry:\na) ___ birthday!\nb) ___ Christmas!\nc) ___ New Year!\nd) ___ Easter!",
   "Read and answer: On Christmas Eve, Tom's family decorates the Christmas tree. They sing songs and open presents. For dinner they eat sausages and potato salad.\na) When does the family decorate the tree? → ___\nb) What do they open? → ___\nc) What do they sing? → ___\nd) What do they eat for dinner? → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "Christmas → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Weihnachten",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Easter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ostern",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Halloween → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Halloween",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "holiday → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Urlaub",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "party → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Party",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "candle → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kerze",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "firework → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Feuerwerk",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "card → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Karte",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "Geschenk → ",
       ""
      ],
      "blanks": [
       {
        "answer": "present",
        "alt": [
         "gift"
        ]
       }
      ]
     },
     {
      "parts": [
       "Weihnachtsbaum → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Christmas tree",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Osterhase → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Easter bunny",
        "alt": [
         "Easter rabbit"
        ]
       }
      ]
     },
     {
      "parts": [
       "Osterei → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Easter egg",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kürbis → ",
       ""
      ],
      "blanks": [
       {
        "answer": "pumpkin",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Kostüm → ",
       ""
      ],
      "blanks": [
       {
        "answer": "costume",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Geburtstag → ",
       ""
      ],
      "blanks": [
       {
        "answer": "birthday",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Neujahr → ",
       ""
      ],
      "blanks": [
       {
        "answer": "New Year",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Which festival? Write Christmas, Easter or Halloween:",
    "items": [
     {
      "parts": [
       "Children look for chocolate eggs. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Easter"
       }
      ]
     },
     {
      "parts": [
       "People decorate a tree in December. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Christmas"
       }
      ]
     },
     {
      "parts": [
       "Children dress up as ghosts and witches. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Halloween"
       }
      ]
     },
     {
      "parts": [
       "People give presents on 25 December. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Christmas"
       }
      ]
     },
     {
      "parts": [
       "The Easter bunny brings eggs. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Easter"
       }
      ]
     },
     {
      "parts": [
       "Children carve pumpkins. → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Halloween"
       }
      ]
     }
    ]
   },
   {
    "title": "Months. Write the month:",
    "items": [
     {
      "parts": [
       "Christmas is in ",
       "."
      ],
      "blanks": [
       {
        "answer": "December"
       }
      ]
     },
     {
      "parts": [
       "Halloween is in ",
       "."
      ],
      "blanks": [
       {
        "answer": "October"
       }
      ]
     },
     {
      "parts": [
       "New Year's Day is in ",
       "."
      ],
      "blanks": [
       {
        "answer": "January"
       }
      ]
     },
     {
      "parts": [
       "The first month of the year is ",
       "."
      ],
      "blanks": [
       {
        "answer": "January"
       }
      ]
     }
    ]
   },
   {
    "title": "Fill in: Happy or Merry:",
    "items": [
     {
      "parts": [
       "",
       " birthday!"
      ],
      "blanks": [
       {
        "answer": "Happy"
       }
      ]
     },
     {
      "parts": [
       "",
       " Christmas!"
      ],
      "blanks": [
       {
        "answer": "Merry",
        "alt": [
         "Happy"
        ]
       }
      ]
     },
     {
      "parts": [
       "",
       " New Year!"
      ],
      "blanks": [
       {
        "answer": "Happy"
       }
      ]
     },
     {
      "parts": [
       "",
       " Easter!"
      ],
      "blanks": [
       {
        "answer": "Happy"
       }
      ]
     }
    ]
   },
   {
    "title": "Read and answer: On Christmas Eve, Tom's family decorates the Christmas tree. They sing songs and open presents. For dinner they eat sausages and potato salad.",
    "items": [
     {
      "parts": [
       "When does the family decorate the tree? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "On Christmas Eve",
        "alt": [
         "Christmas Eve"
        ]
       }
      ]
     },
     {
      "parts": [
       "What do they open? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "presents"
       }
      ]
     },
     {
      "parts": [
       "What do they sing? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "songs"
       }
      ]
     },
     {
      "parts": [
       "What do they eat for dinner? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "sausages and potato salad"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-139"
 },
 {
  "s": "Englisch",
  "g": 4,
  "topic": "Reading and Writing: A Letter to a Friend",
  "tasks": [
   "Translate into German:\na) letter → ___\nb) email → ___\nc) friend → ___\nd) address → ___\ne) stamp → ___\nf) envelope → ___\ng) postcard → ___\nh) message → ___",
   "Translate into English:\na) schreiben → ___\nb) lesen → ___\nc) schicken → ___\nd) antworten → ___\ne) Frage → ___\nf) Geschichte → ___\ng) Anfang → ___\nh) Ende → ___",
   "Read the letter and answer: Dear Sam, my name is Anna. I am nine years old. I live in Berlin. I have a dog. My favourite colour is green. Best wishes, Anna\na) Who writes the letter? → ___\nb) How old is Anna? → ___\nc) Where does Anna live? → ___\nd) What pet does Anna have? → ___\ne) What is Anna's favourite colour? → ___\nf) Who is the letter for? → ___",
   "How do you start and end a letter? Write the English words:\na) Lieber Sam, → ___ Sam,\nb) Viele Grüße → ___ wishes,",
   "Past tense. Write the past form:\na) play → ___\nb) go → ___\nc) see → ___\nd) eat → ___\ne) have → ___\nf) is → ___",
   "Put the words in order. Write the sentence:\na) letter / I / a / write → ___\nb) friend / my / is / Sam → ___\nc) Berlin / in / live / I → ___\nd) soon / you / see / I → ___"
  ],
  "structured": [
   {
    "title": "Translate into German:",
    "items": [
     {
      "parts": [
       "letter → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brief",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "email → ",
       ""
      ],
      "blanks": [
       {
        "answer": "E-Mail",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "friend → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freund",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "address → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Adresse",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "stamp → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Briefmarke",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "envelope → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Umschlag",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "postcard → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Postkarte",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "message → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nachricht",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Translate into English:",
    "items": [
     {
      "parts": [
       "schreiben → ",
       ""
      ],
      "blanks": [
       {
        "answer": "write",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "lesen → ",
       ""
      ],
      "blanks": [
       {
        "answer": "read",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "schicken → ",
       ""
      ],
      "blanks": [
       {
        "answer": "send",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "antworten → ",
       ""
      ],
      "blanks": [
       {
        "answer": "answer",
        "alt": [
         "reply"
        ]
       }
      ]
     },
     {
      "parts": [
       "Frage → ",
       ""
      ],
      "blanks": [
       {
        "answer": "question",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Geschichte → ",
       ""
      ],
      "blanks": [
       {
        "answer": "story",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Anfang → ",
       ""
      ],
      "blanks": [
       {
        "answer": "beginning",
        "alt": []
       }
      ]
     },
     {
      "parts": [
       "Ende → ",
       ""
      ],
      "blanks": [
       {
        "answer": "end",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Read the letter and answer: Dear Sam, my name is Anna. I am nine years old. I live in Berlin. I have a dog. My favourite colour is green. Best wishes, Anna",
    "items": [
     {
      "parts": [
       "Who writes the letter? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Anna"
       }
      ]
     },
     {
      "parts": [
       "How old is Anna? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "nine",
        "alt": [
         "9"
        ]
       }
      ]
     },
     {
      "parts": [
       "Where does Anna live? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berlin"
       }
      ]
     },
     {
      "parts": [
       "What pet does Anna have? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "dog",
        "alt": [
         "a dog"
        ]
       }
      ]
     },
     {
      "parts": [
       "What is Anna's favourite colour? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "green"
       }
      ]
     },
     {
      "parts": [
       "Who is the letter for? → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sam"
       }
      ]
     }
    ]
   },
   {
    "title": "How do you start and end a letter? Write the English words:",
    "items": [
     {
      "parts": [
       "Lieber Sam, → ",
       " Sam,"
      ],
      "blanks": [
       {
        "answer": "Dear"
       }
      ]
     },
     {
      "parts": [
       "Viele Grüße → ",
       " wishes,"
      ],
      "blanks": [
       {
        "answer": "Best"
       }
      ]
     }
    ]
   },
   {
    "title": "Past tense. Write the past form:",
    "items": [
     {
      "parts": [
       "play → ",
       ""
      ],
      "blanks": [
       {
        "answer": "played"
       }
      ]
     },
     {
      "parts": [
       "go → ",
       ""
      ],
      "blanks": [
       {
        "answer": "went"
       }
      ]
     },
     {
      "parts": [
       "see → ",
       ""
      ],
      "blanks": [
       {
        "answer": "saw"
       }
      ]
     },
     {
      "parts": [
       "eat → ",
       ""
      ],
      "blanks": [
       {
        "answer": "ate"
       }
      ]
     },
     {
      "parts": [
       "have → ",
       ""
      ],
      "blanks": [
       {
        "answer": "had"
       }
      ]
     },
     {
      "parts": [
       "is → ",
       ""
      ],
      "blanks": [
       {
        "answer": "was"
       }
      ]
     }
    ]
   },
   {
    "title": "Put the words in order. Write the sentence:",
    "items": [
     {
      "parts": [
       "letter / I / a / write → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I write a letter."
       }
      ]
     },
     {
      "parts": [
       "friend / my / is / Sam → ",
       ""
      ],
      "blanks": [
       {
        "answer": "My friend is Sam."
       }
      ]
     },
     {
      "parts": [
       "Berlin / in / live / I → ",
       ""
      ],
      "blanks": [
       {
        "answer": "I live in Berlin."
       }
      ]
     },
     {
      "parts": [
       "soon / you / see / I → ",
       ""
      ],
      "blanks": [
       {
        "answer": "Soon I see you."
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-140"
 },
 {
  "s": "HSU",
  "g": 1,
  "topic": "Meine Familie und das Zusammenleben",
  "tasks": [
   "Wie nennt man die Eltern der Mutter oder des Vaters? Schreibe beide Wörter: ___, ___",
   "Wie heißt die Schwester der Mutter oder des Vaters? ___",
   "Wie heißt der Bruder der Mutter oder des Vaters? ___",
   "Wie nennt man die Kinder von Tante und Onkel? ___",
   "Nenne 2 Aufgaben, die Kinder zu Hause übernehmen können: ___, ___",
   "Warum sind Regeln in einer Familie wichtig? Schreibe einen Grund: ___",
   "Wie kannst du dich mit einem anderen Kind wieder vertragen, wenn ihr Streit hattet? Schreibe einen Satz: ___",
   "Wer gehört zu einer Familie? Nenne 3 Familienmitglieder: ___, ___, ___",
   "Was feiert eine Familie oft gemeinsam? Nenne 2 Feste: ___, ___",
   "Wie heißt ein Kind, das keine Geschwister hat? Es ist ein ___kind.",
   "Was bedeutet Rücksicht nehmen? Schreibe eine Erklärung: ___",
   "Wie kannst du einem Familienmitglied helfen, wenn es traurig ist? Schreibe einen Satz: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wie nennt man die Eltern der Mutter oder des Vaters? Schreibe beide Wörter: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Oma"
       },
       {
        "answer": "Opa"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie heißt die Schwester der Mutter oder des Vaters? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tante"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie heißt der Bruder der Mutter oder des Vaters? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Onkel"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wie nennt man die Kinder von Tante und Onkel? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Cousine und Cousin",
        "alt": [
         "Cousin und Cousine",
         "Cousins",
         "Cousinen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Nenne 2 Aufgaben, die Kinder zu Hause übernehmen können: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "aufräumen",
        "alt": [
         "Zimmer aufräumen",
         "Tisch decken",
         "den Tisch decken",
         "Müll rausbringen",
         "Blumen gießen",
         "Spülmaschine ausräumen",
         "helfen"
        ]
       },
       {
        "answer": "aufräumen",
        "alt": [
         "Zimmer aufräumen",
         "Tisch decken",
         "den Tisch decken",
         "Müll rausbringen",
         "Blumen gießen",
         "Spülmaschine ausräumen",
         "helfen",
         "einkaufen",
         "Bett machen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Warum sind Regeln in einer Familie wichtig? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "damit alle gut zusammenleben",
        "alt": [
         "damit es keinen Streit gibt",
         "für ein gutes Zusammenleben",
         "damit alle gerecht behandelt werden",
         "damit niemand zu kurz kommt",
         "damit Ordnung herrscht",
         "damit sich alle wohlfühlen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Wie kannst du dich mit einem anderen Kind wieder vertragen, wenn ihr Streit hattet? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich entschuldige mich.",
        "alt": [
         "Wir reden miteinander.",
         "Ich sage Entschuldigung.",
         "Wir sprechen darüber.",
         "Ich sage: Es tut mir leid.",
         "Entschuldigung sagen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wer gehört zu einer Familie? Nenne 3 Familienmitglieder: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Mutter",
        "alt": [
         "Mama",
         "Vater",
         "Papa",
         "Schwester",
         "Bruder",
         "Oma",
         "Opa",
         "Eltern",
         "Kind",
         "Kinder",
         "Geschwister"
        ]
       },
       {
        "answer": "Mutter",
        "alt": [
         "Mama",
         "Vater",
         "Papa",
         "Schwester",
         "Bruder",
         "Oma",
         "Opa",
         "Eltern",
         "Kind",
         "Kinder",
         "Geschwister"
        ]
       },
       {
        "answer": "Mutter",
        "alt": [
         "Mama",
         "Vater",
         "Papa",
         "Schwester",
         "Bruder",
         "Oma",
         "Opa",
         "Eltern",
         "Kind",
         "Kinder",
         "Geschwister"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Was feiert eine Familie oft gemeinsam? Nenne 2 Feste: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Geburtstag",
        "alt": [
         "Weihnachten",
         "Ostern",
         "Hochzeit",
         "Namenstag",
         "Taufe"
        ]
       },
       {
        "answer": "Geburtstag",
        "alt": [
         "Weihnachten",
         "Ostern",
         "Hochzeit",
         "Namenstag",
         "Taufe"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wie heißt ein Kind, das keine Geschwister hat? Es ist ein ",
       "kind."
      ],
      "blanks": [
       {
        "answer": "Einzel"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Was bedeutet Rücksicht nehmen? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "auf andere achten",
        "alt": [
         "an andere denken",
         "auf die Gefühle anderer achten",
         "andere nicht stören",
         "auf andere Rücksicht nehmen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie kannst du einem Familienmitglied helfen, wenn es traurig ist? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich tröste es.",
        "alt": [
         "Ich umarme es.",
         "Ich frage, was los ist.",
         "Ich höre zu.",
         "trösten"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-141"
 },
 {
  "s": "HSU",
  "g": 1,
  "topic": "Gefühle erkennen und darüber sprechen",
  "tasks": [
   "Wie fühlst du dich, wenn du ein Geschenk bekommst? Schreibe ein Gefühl: ___",
   "Wie fühlst du dich, wenn dir jemand etwas wegnimmt? Schreibe ein Gefühl: ___",
   "Wie fühlst du dich, wenn du allein im Dunkeln bist und Angst hast? Schreibe ein Gefühl: ___",
   "Wie fühlst du dich nach einem langen Tag, wenn du schlafen möchtest? Schreibe ein Gefühl: ___",
   "Woran erkennst du, dass jemand traurig ist? Schreibe ein Zeichen auf: ___",
   "Woran erkennst du, dass jemand fröhlich ist? Schreibe ein Zeichen auf: ___",
   "Was ist das Gegenteil von fröhlich? ___",
   "Was ist das Gegenteil von mutig? ___",
   "Wie kannst du jemanden trösten? Schreibe einen Satz: ___",
   "Warum ist es gut, über Gefühle zu sprechen? Schreibe einen Grund: ___",
   "Nenne 3 verschiedene Gefühle: ___, ___, ___",
   "Wie fühlst du dich, wenn du etwas geschafft hast, das schwer war? Schreibe ein Gefühl: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wie fühlst du dich, wenn du ein Geschenk bekommst? Schreibe ein Gefühl: ",
       ""
      ],
      "blanks": [
       {
        "answer": "glücklich",
        "alt": [
         "froh",
         "fröhlich",
         "freudig",
         "Freude"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie fühlst du dich, wenn dir jemand etwas wegnimmt? Schreibe ein Gefühl: ",
       ""
      ],
      "blanks": [
       {
        "answer": "wütend",
        "alt": [
         "traurig",
         "ärgerlich",
         "sauer",
         "böse"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie fühlst du dich, wenn du allein im Dunkeln bist und Angst hast? Schreibe ein Gefühl: ",
       ""
      ],
      "blanks": [
       {
        "answer": "ängstlich",
        "alt": [
         "verängstigt",
         "Angst"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wie fühlst du dich nach einem langen Tag, wenn du schlafen möchtest? Schreibe ein Gefühl: ",
       ""
      ],
      "blanks": [
       {
        "answer": "müde",
        "alt": [
         "erschöpft"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Woran erkennst du, dass jemand traurig ist? Schreibe ein Zeichen auf: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weinen",
        "alt": [
         "er weint",
         "sie weint",
         "Tränen",
         "trauriges Gesicht",
         "er weint.",
         "Weinen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Woran erkennst du, dass jemand fröhlich ist? Schreibe ein Zeichen auf: ",
       ""
      ],
      "blanks": [
       {
        "answer": "lachen",
        "alt": [
         "lächeln",
         "er lacht",
         "sie lacht",
         "er lächelt",
         "Lachen",
         "Lächeln"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was ist das Gegenteil von fröhlich? ",
       ""
      ],
      "blanks": [
       {
        "answer": "traurig"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Was ist das Gegenteil von mutig? ",
       ""
      ],
      "blanks": [
       {
        "answer": "ängstlich",
        "alt": [
         "feige"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie kannst du jemanden trösten? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich umarme ihn.",
        "alt": [
         "Ich frage, was passiert ist.",
         "Ich höre zu.",
         "Ich tröste ihn.",
         "Ich sage etwas Nettes."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Warum ist es gut, über Gefühle zu sprechen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "damit andere mich verstehen",
        "alt": [
         "damit es mir besser geht",
         "weil andere dann helfen können",
         "damit man sich besser fühlt",
         "damit andere wissen, wie es mir geht"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Nenne 3 verschiedene Gefühle: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Freude",
        "alt": [
         "Angst",
         "Wut",
         "Trauer",
         "glücklich",
         "traurig",
         "wütend",
         "fröhlich",
         "ängstlich",
         "froh",
         "überrascht",
         "Ekel"
        ]
       },
       {
        "answer": "Freude",
        "alt": [
         "Angst",
         "Wut",
         "Trauer",
         "glücklich",
         "traurig",
         "wütend",
         "fröhlich",
         "ängstlich",
         "froh",
         "überrascht",
         "Ekel"
        ]
       },
       {
        "answer": "Freude",
        "alt": [
         "Angst",
         "Wut",
         "Trauer",
         "glücklich",
         "traurig",
         "wütend",
         "fröhlich",
         "ängstlich",
         "froh",
         "überrascht",
         "Ekel"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie fühlst du dich, wenn du etwas geschafft hast, das schwer war? Schreibe ein Gefühl: ",
       ""
      ],
      "blanks": [
       {
        "answer": "stolz",
        "alt": [
         "glücklich",
         "froh",
         "Freude"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-142"
 },
 {
  "s": "HSU",
  "g": 1,
  "topic": "Pflanzen: Vom Samen zur Pflanze",
  "tasks": [
   "Was braucht ein Samen, damit er keimen kann? Nenne 2 Dinge: ___, ___",
   "Wie heißt der Teil der Pflanze, der in der Erde ist und Wasser aufnimmt? ___",
   "Wie heißt der grüne Teil der Pflanze, der am Stängel wächst? ___",
   "Aus welchem Teil der Pflanze entstehen später Früchte? ___",
   "Was entsteht aus der Blüte, wenn sie bestäubt wurde? ___",
   "Welche Farbe haben die meisten Blätter? ___",
   "Was passiert mit einer Pflanze, die lange kein Wasser bekommt? Schreibe einen Satz: ___",
   "Welche Teile hat eine Pflanze? Nenne 3: ___, ___, ___",
   "In welcher Jahreszeit beginnen viele Pflanzen zu wachsen und zu blühen? ___",
   "Was fällt im Herbst von vielen Bäumen? ___",
   "Nenne 2 Pflanzen, die wir essen können: ___, ___",
   "Womit ist ein Samen oft von außen geschützt? ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Was braucht ein Samen, damit er keimen kann? Nenne 2 Dinge: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser",
        "alt": [
         "Licht",
         "Wärme",
         "Erde",
         "Luft",
         "Sonne"
        ]
       },
       {
        "answer": "Wasser",
        "alt": [
         "Licht",
         "Wärme",
         "Erde",
         "Luft",
         "Sonne"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie heißt der Teil der Pflanze, der in der Erde ist und Wasser aufnimmt? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wurzel",
        "alt": [
         "die Wurzel",
         "Wurzeln"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie heißt der grüne Teil der Pflanze, der am Stängel wächst? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blatt",
        "alt": [
         "das Blatt",
         "Blätter"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Aus welchem Teil der Pflanze entstehen später Früchte? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blüte",
        "alt": [
         "die Blüte",
         "Blüten"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Was entsteht aus der Blüte, wenn sie bestäubt wurde? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frucht",
        "alt": [
         "eine Frucht",
         "die Frucht",
         "Früchte"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Welche Farbe haben die meisten Blätter? ",
       ""
      ],
      "blanks": [
       {
        "answer": "grün"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was passiert mit einer Pflanze, die lange kein Wasser bekommt? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sie verwelkt.",
        "alt": [
         "Sie vertrocknet.",
         "Sie stirbt.",
         "Sie lässt die Blätter hängen.",
         "Sie geht ein."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Welche Teile hat eine Pflanze? Nenne 3: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wurzel",
        "alt": [
         "Stängel",
         "Blatt",
         "Blätter",
         "Blüte",
         "Stiel"
        ]
       },
       {
        "answer": "Wurzel",
        "alt": [
         "Stängel",
         "Blatt",
         "Blätter",
         "Blüte",
         "Stiel"
        ]
       },
       {
        "answer": "Wurzel",
        "alt": [
         "Stängel",
         "Blatt",
         "Blätter",
         "Blüte",
         "Stiel"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "In welcher Jahreszeit beginnen viele Pflanzen zu wachsen und zu blühen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frühling",
        "alt": [
         "im Frühling"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Was fällt im Herbst von vielen Bäumen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Blätter",
        "alt": [
         "die Blätter",
         "Laub"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Nenne 2 Pflanzen, die wir essen können: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfel",
        "alt": [
         "Karotte",
         "Möhre",
         "Tomate",
         "Kartoffel",
         "Salat",
         "Gurke",
         "Birne",
         "Erdbeere",
         "Kohlrabi",
         "Radieschen"
        ]
       },
       {
        "answer": "Apfel",
        "alt": [
         "Karotte",
         "Möhre",
         "Tomate",
         "Kartoffel",
         "Salat",
         "Gurke",
         "Birne",
         "Erdbeere",
         "Kohlrabi",
         "Radieschen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Womit ist ein Samen oft von außen geschützt? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Samenschale",
        "alt": [
         "Schale",
         "die Samenschale",
         "eine Schale"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-143"
 },
 {
  "s": "HSU",
  "g": 1,
  "topic": "Feuer und Brandschutz",
  "tasks": [
   "Welche Notrufnummer rufst du bei einem Brand? ___",
   "Nenne 2 Dinge, die brennen können: ___, ___",
   "Was braucht Feuer zum Brennen außer Brennstoff? Nenne 2 Dinge: ___, ___",
   "Wer löscht Brände und hilft bei Unfällen? ___",
   "Was machst du, wenn es in der Schule brennt und der Feueralarm ertönt? Schreibe einen Satz: ___",
   "Warum darfst du nicht mit Streichhölzern oder Feuerzeugen spielen? Schreibe einen Grund: ___",
   "Womit kann man ein kleines Feuer löschen? Nenne 1 Möglichkeit: ___",
   "Wie verhältst du dich, wenn deine Kleidung Feuer fängt? Schreibe: Hinlegen und ___",
   "Was ist gefährlich an Rauch? Schreibe einen Grund: ___",
   "Darfst du bei einem Brand den Aufzug benutzen? (ja/nein) ___",
   "Welche Farbe haben Feuerwehrautos in Deutschland meistens? ___",
   "Was solltest du tun, bevor du einen Raum bei Rauch verlässt? Schreibe: Tür ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Welche Notrufnummer rufst du bei einem Brand? ",
       ""
      ],
      "blanks": [
       {
        "answer": "112"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Nenne 2 Dinge, die brennen können: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Holz",
        "alt": [
         "Papier",
         "Kerze",
         "Stroh",
         "Benzin",
         "Kohle",
         "Stoff",
         "Vorhang"
        ]
       },
       {
        "answer": "Holz",
        "alt": [
         "Papier",
         "Kerze",
         "Stroh",
         "Benzin",
         "Kohle",
         "Stoff",
         "Vorhang"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Was braucht Feuer zum Brennen außer Brennstoff? Nenne 2 Dinge: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sauerstoff",
        "alt": [
         "Luft",
         "Wärme",
         "Hitze"
        ]
       },
       {
        "answer": "Sauerstoff",
        "alt": [
         "Luft",
         "Wärme",
         "Hitze"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wer löscht Brände und hilft bei Unfällen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Feuerwehr",
        "alt": [
         "die Feuerwehr"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Was machst du, wenn es in der Schule brennt und der Feueralarm ertönt? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich gehe ruhig nach draußen.",
        "alt": [
         "Ich verlasse das Gebäude.",
         "Ich folge der Lehrerin nach draußen.",
         "Ich gehe zum Sammelplatz.",
         "Wir gehen nach draußen."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Warum darfst du nicht mit Streichhölzern oder Feuerzeugen spielen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil ein Brand entstehen kann",
        "alt": [
         "weil es gefährlich ist",
         "weil man sich verbrennen kann",
         "weil es brennen kann",
         "Brandgefahr"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Womit kann man ein kleines Feuer löschen? Nenne 1 Möglichkeit: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser",
        "alt": [
         "Sand",
         "Feuerlöscher",
         "Löschdecke",
         "Decke"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wie verhältst du dich, wenn deine Kleidung Feuer fängt? Schreibe: Hinlegen und ",
       ""
      ],
      "blanks": [
       {
        "answer": "rollen",
        "alt": [
         "wälzen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Was ist gefährlich an Rauch? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "man kann ersticken",
        "alt": [
         "Rauch ist giftig",
         "man kann nicht mehr atmen",
         "er ist giftig",
         "man bekommt keine Luft"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Darfst du bei einem Brand den Aufzug benutzen? (ja/nein) ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Welche Farbe haben Feuerwehrautos in Deutschland meistens? ",
       ""
      ],
      "blanks": [
       {
        "answer": "rot"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Was solltest du tun, bevor du einen Raum bei Rauch verlässt? Schreibe: Tür ",
       ""
      ],
      "blanks": [
       {
        "answer": "schließen",
        "alt": [
         "zumachen"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-144"
 },
 {
  "s": "HSU",
  "g": 1,
  "topic": "Gesunde Ernährung und Frühstück",
  "tasks": [
   "Nenne 2 gesunde Lebensmittel für das Frühstück: ___, ___",
   "Was solltest du morgens trinken? Nenne 1 gesundes Getränk: ___",
   "Warum ist Frühstück wichtig? Schreibe einen Grund: ___",
   "Welches Lebensmittel ist ungesund, wenn man sehr viel davon isst? Schreibe eins auf: ___",
   "Wie viele Mahlzeiten isst man oft am Tag? Nenne die drei Hauptmahlzeiten: ___, ___, ___",
   "Nenne eine Lebensmittelgruppe, von der man viel essen soll: ___",
   "Was gehört zum Obst? Nenne 2 Beispiele: ___, ___",
   "Was gehört zum Gemüse? Nenne 2 Beispiele: ___, ___",
   "Warum sollte man Obst und Gemüse vor dem Essen waschen? Schreibe einen Grund: ___",
   "Wie oft am Tag sollte man sich die Zähne putzen? ___",
   "Was passiert mit den Zähnen, wenn man sehr viele Süßigkeiten isst? Schreibe einen Satz: ___",
   "Nenne 2 Lebensmittel, die aus Milch gemacht werden: ___, ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Nenne 2 gesunde Lebensmittel für das Frühstück: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Vollkornbrot",
        "alt": [
         "Obst",
         "Apfel",
         "Banane",
         "Milch",
         "Joghurt",
         "Müsli",
         "Käse",
         "Gemüse",
         "Haferflocken",
         "Birne"
        ]
       },
       {
        "answer": "Vollkornbrot",
        "alt": [
         "Obst",
         "Apfel",
         "Banane",
         "Milch",
         "Joghurt",
         "Müsli",
         "Käse",
         "Gemüse",
         "Haferflocken",
         "Birne"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Was solltest du morgens trinken? Nenne 1 gesundes Getränk: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser",
        "alt": [
         "Milch",
         "Tee",
         "ungesüßter Tee"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Warum ist Frühstück wichtig? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "damit ich Energie habe",
        "alt": [
         "weil es Kraft gibt",
         "damit ich mich konzentrieren kann",
         "für Energie",
         "weil der Körper Energie braucht"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Welches Lebensmittel ist ungesund, wenn man sehr viel davon isst? Schreibe eins auf: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Süßigkeiten",
        "alt": [
         "Schokolade",
         "Chips",
         "Bonbons",
         "Gummibärchen",
         "Zucker"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Wie viele Mahlzeiten isst man oft am Tag? Nenne die drei Hauptmahlzeiten: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frühstück",
        "alt": []
       },
       {
        "answer": "Mittagessen",
        "alt": []
       },
       {
        "answer": "Abendessen",
        "alt": [
         "Abendbrot"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Nenne eine Lebensmittelgruppe, von der man viel essen soll: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Obst",
        "alt": [
         "Gemüse",
         "Getreide",
         "Brot"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was gehört zum Obst? Nenne 2 Beispiele: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Apfel",
        "alt": [
         "Birne",
         "Banane",
         "Erdbeere",
         "Kirsche",
         "Orange",
         "Pflaume",
         "Traube",
         "Trauben"
        ]
       },
       {
        "answer": "Apfel",
        "alt": [
         "Birne",
         "Banane",
         "Erdbeere",
         "Kirsche",
         "Orange",
         "Pflaume",
         "Traube",
         "Trauben"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Was gehört zum Gemüse? Nenne 2 Beispiele: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Karotte",
        "alt": [
         "Möhre",
         "Tomate",
         "Gurke",
         "Paprika",
         "Salat",
         "Kohlrabi",
         "Brokkoli",
         "Erbse",
         "Erbsen"
        ]
       },
       {
        "answer": "Karotte",
        "alt": [
         "Möhre",
         "Tomate",
         "Gurke",
         "Paprika",
         "Salat",
         "Kohlrabi",
         "Brokkoli",
         "Erbse",
         "Erbsen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Warum sollte man Obst und Gemüse vor dem Essen waschen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil Schmutz daran sein kann",
        "alt": [
         "wegen Bakterien",
         "damit es sauber ist",
         "weil Keime daran sein können",
         "wegen Schmutz"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wie oft am Tag sollte man sich die Zähne putzen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "zweimal",
        "alt": [
         "2",
         "2-mal",
         "zwei Mal",
         "morgens und abends"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Was passiert mit den Zähnen, wenn man sehr viele Süßigkeiten isst? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sie werden schlecht.",
        "alt": [
         "Sie bekommen Karies.",
         "Es entstehen Löcher.",
         "Sie werden kaputt."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Nenne 2 Lebensmittel, die aus Milch gemacht werden: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Käse",
        "alt": [
         "Joghurt",
         "Butter",
         "Quark",
         "Sahne"
        ]
       },
       {
        "answer": "Käse",
        "alt": [
         "Joghurt",
         "Butter",
         "Quark",
         "Sahne"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-145"
 },
 {
  "s": "HSU",
  "g": 2,
  "topic": "Berufe kennenlernen",
  "tasks": [
   "Wer unterrichtet Kinder in der Schule? ___",
   "Wer hilft kranken Menschen im Krankenhaus? Nenne 2 Berufe: ___, ___",
   "Wer backt Brot und Brötchen? ___",
   "Wer löscht Brände? ___",
   "Wer behandelt kranke Tiere? ___",
   "Wer baut Häuser? Nenne 1 Beruf: ___",
   "Wer verkauft Waren im Geschäft? ___",
   "Wer fährt einen Bus? ___",
   "Wer bringt Briefe und Pakete? ___",
   "Wer schneidet Haare? ___",
   "Wer arbeitet auf dem Bauernhof mit Tieren und Feldern? ___",
   "Welchen Beruf möchtest du später haben und warum? Schreibe einen Satz: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wer unterrichtet Kinder in der Schule? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lehrer",
        "alt": [
         "Lehrerin",
         "der Lehrer",
         "die Lehrerin",
         "Lehrkraft"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wer hilft kranken Menschen im Krankenhaus? Nenne 2 Berufe: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Arzt",
        "alt": [
         "Ärztin",
         "Krankenschwester",
         "Pfleger",
         "Krankenpfleger",
         "Doktor"
        ]
       },
       {
        "answer": "Arzt",
        "alt": [
         "Ärztin",
         "Krankenschwester",
         "Pfleger",
         "Krankenpfleger",
         "Doktor"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wer backt Brot und Brötchen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bäcker",
        "alt": [
         "Bäckerin",
         "der Bäcker",
         "die Bäckerin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wer löscht Brände? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Feuerwehrmann",
        "alt": [
         "Feuerwehrfrau",
         "Feuerwehrleute",
         "die Feuerwehr"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Wer behandelt kranke Tiere? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tierarzt",
        "alt": [
         "Tierärztin",
         "der Tierarzt",
         "die Tierärztin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wer baut Häuser? Nenne 1 Beruf: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Maurer",
        "alt": [
         "Bauarbeiter",
         "Bauarbeiterin",
         "Zimmerer",
         "Architekt"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Wer verkauft Waren im Geschäft? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Verkäufer",
        "alt": [
         "Verkäuferin",
         "der Verkäufer",
         "die Verkäuferin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wer fährt einen Bus? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Busfahrer",
        "alt": [
         "Busfahrerin",
         "der Busfahrer",
         "die Busfahrerin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wer bringt Briefe und Pakete? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Briefträger",
        "alt": [
         "Briefträgerin",
         "Postbote",
         "Postbotin",
         "Paketzusteller",
         "Zusteller"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wer schneidet Haare? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Friseur",
        "alt": [
         "Friseurin",
         "Frisör",
         "der Friseur",
         "die Friseurin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Wer arbeitet auf dem Bauernhof mit Tieren und Feldern? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bauer",
        "alt": [
         "Bäuerin",
         "Landwirt",
         "Landwirtin",
         "der Bauer",
         "die Bäuerin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Welchen Beruf möchtest du später haben und warum? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich möchte Lehrer werden.",
        "alt": [
         "Ich möchte Ärztin werden.",
         "Ich möchte Tierarzt werden.",
         "Ich möchte Polizist werden."
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-146"
 },
 {
  "s": "HSU",
  "g": 2,
  "topic": "Haustiere und ihre Bedürfnisse",
  "tasks": [
   "Nenne 3 Tiere, die als Haustiere gehalten werden: ___, ___, ___",
   "Was braucht ein Haustier? Nenne 3 Dinge: ___, ___, ___",
   "Wie oft sollte ein Hund am Tag Gassi gehen? Schreibe eine sinnvolle Antwort: ___",
   "Was frisst ein Kaninchen gern? Nenne 1 Futter: ___",
   "Warum darf man einen Hund nicht im heißen Auto lassen? Schreibe einen Grund: ___",
   "Wie nennt man einen jungen Hund? ___",
   "Wie nennt man eine junge Katze? ___",
   "Welches Haustier lebt im Wasser? ___",
   "Warum muss man sich vor der Anschaffung eines Haustieres gut überlegen, ob man es versorgen kann? Schreibe einen Grund: ___",
   "Was macht eine Katze, wenn sie sich wohlfühlt? Schreibe ein Zeichen: ___",
   "Welches Haustier kann bellen? ___",
   "Wer behandelt kranke Haustiere? ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Nenne 3 Tiere, die als Haustiere gehalten werden: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund",
        "alt": [
         "Katze",
         "Hamster",
         "Kaninchen",
         "Meerschweinchen",
         "Vogel",
         "Wellensittich",
         "Fisch",
         "Goldfisch"
        ]
       },
       {
        "answer": "Hund",
        "alt": [
         "Katze",
         "Hamster",
         "Kaninchen",
         "Meerschweinchen",
         "Vogel",
         "Wellensittich",
         "Fisch",
         "Goldfisch"
        ]
       },
       {
        "answer": "Hund",
        "alt": [
         "Katze",
         "Hamster",
         "Kaninchen",
         "Meerschweinchen",
         "Vogel",
         "Wellensittich",
         "Fisch",
         "Goldfisch"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Was braucht ein Haustier? Nenne 3 Dinge: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Futter",
        "alt": [
         "Wasser",
         "Pflege",
         "Zuwendung",
         "Bewegung",
         "Auslauf",
         "Schlafplatz",
         "Käfig",
         "Liebe",
         "ein Zuhause"
        ]
       },
       {
        "answer": "Futter",
        "alt": [
         "Wasser",
         "Pflege",
         "Zuwendung",
         "Bewegung",
         "Auslauf",
         "Schlafplatz",
         "Käfig",
         "Liebe",
         "ein Zuhause"
        ]
       },
       {
        "answer": "Futter",
        "alt": [
         "Wasser",
         "Pflege",
         "Zuwendung",
         "Bewegung",
         "Auslauf",
         "Schlafplatz",
         "Käfig",
         "Liebe",
         "ein Zuhause"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie oft sollte ein Hund am Tag Gassi gehen? Schreibe eine sinnvolle Antwort: ",
       ""
      ],
      "blanks": [
       {
        "answer": "mehrmals",
        "alt": [
         "dreimal",
         "zweimal",
         "3",
         "mehrmals täglich",
         "drei Mal"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Was frisst ein Kaninchen gern? Nenne 1 Futter: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Heu",
        "alt": [
         "Karotten",
         "Möhren",
         "Gras",
         "Gemüse",
         "Löwenzahn"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Warum darf man einen Hund nicht im heißen Auto lassen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil es zu heiß wird",
        "alt": [
         "weil er ersticken kann",
         "weil er sterben kann",
         "weil es gefährlich ist",
         "weil er überhitzt"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wie nennt man einen jungen Hund? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Welpe",
        "alt": [
         "ein Welpe",
         "Welpen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Wie nennt man eine junge Katze? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kätzchen",
        "alt": [
         "Katzenbaby",
         "ein Kätzchen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Welches Haustier lebt im Wasser? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fisch",
        "alt": [
         "Goldfisch",
         "der Fisch"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Warum muss man sich vor der Anschaffung eines Haustieres gut überlegen, ob man es versorgen kann? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil es viel Pflege braucht",
        "alt": [
         "weil es Verantwortung ist",
         "weil es lange lebt",
         "weil es Zeit kostet",
         "weil es Futter braucht"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Was macht eine Katze, wenn sie sich wohlfühlt? Schreibe ein Zeichen: ",
       ""
      ],
      "blanks": [
       {
        "answer": "schnurren",
        "alt": [
         "sie schnurrt",
         "Schnurren"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Welches Haustier kann bellen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hund",
        "alt": [
         "der Hund"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wer behandelt kranke Haustiere? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tierarzt",
        "alt": [
         "Tierärztin",
         "der Tierarzt",
         "die Tierärztin"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-147"
 },
 {
  "s": "HSU",
  "g": 2,
  "topic": "Feuer, Wärme und Sicherheit",
  "tasks": [
   "Welche Notrufnummer hat die Feuerwehr? ___",
   "Nenne 3 Wärmequellen: ___, ___, ___",
   "Was passiert mit Wasser, wenn man es stark erhitzt? Schreibe einen Satz: ___",
   "Bei wie viel Grad Celsius kocht Wasser? ___ °C",
   "Bei wie viel Grad Celsius gefriert Wasser? ___ °C",
   "Warum sollte man eine brennende Kerze nie unbeaufsichtigt lassen? Schreibe einen Grund: ___",
   "Womit kann man ein Feuer löschen? Nenne 2 Möglichkeiten: ___, ___",
   "Was braucht Feuer zum Brennen? Nenne 3 Dinge: ___, ___, ___",
   "Wie nennt man einen Versuch, bei dem man prüft, ob ein Stoff brennt? Ein ___versuch.",
   "Welcher Stoff brennt gut: Holz oder Stein? ___",
   "Was zeigt ein Rauchmelder an? Schreibe einen Satz: ___",
   "Wie verhältst du dich bei Feueralarm in der Schule? Schreibe einen Satz: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Welche Notrufnummer hat die Feuerwehr? ",
       ""
      ],
      "blanks": [
       {
        "answer": "112"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Nenne 3 Wärmequellen: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne",
        "alt": [
         "Heizung",
         "Feuer",
         "Ofen",
         "Herd",
         "Kerze",
         "Lagerfeuer"
        ]
       },
       {
        "answer": "Sonne",
        "alt": [
         "Heizung",
         "Feuer",
         "Ofen",
         "Herd",
         "Kerze",
         "Lagerfeuer"
        ]
       },
       {
        "answer": "Sonne",
        "alt": [
         "Heizung",
         "Feuer",
         "Ofen",
         "Herd",
         "Kerze",
         "Lagerfeuer"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Was passiert mit Wasser, wenn man es stark erhitzt? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Es kocht.",
        "alt": [
         "Es verdampft.",
         "Es wird zu Wasserdampf.",
         "Es siedet."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Bei wie viel Grad Celsius kocht Wasser? ",
       " °C"
      ],
      "blanks": [
       {
        "answer": "100"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Bei wie viel Grad Celsius gefriert Wasser? ",
       " °C"
      ],
      "blanks": [
       {
        "answer": "0"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Warum sollte man eine brennende Kerze nie unbeaufsichtigt lassen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil ein Brand entstehen kann",
        "alt": [
         "weil es brennen kann",
         "Brandgefahr",
         "weil es gefährlich ist"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Womit kann man ein Feuer löschen? Nenne 2 Möglichkeiten: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasser",
        "alt": [
         "Sand",
         "Feuerlöscher",
         "Löschdecke"
        ]
       },
       {
        "answer": "Wasser",
        "alt": [
         "Sand",
         "Feuerlöscher",
         "Löschdecke"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Was braucht Feuer zum Brennen? Nenne 3 Dinge: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brennstoff",
        "alt": [
         "Sauerstoff",
         "Wärme",
         "Luft",
         "Hitze"
        ]
       },
       {
        "answer": "Brennstoff",
        "alt": [
         "Sauerstoff",
         "Wärme",
         "Luft",
         "Hitze"
        ]
       },
       {
        "answer": "Brennstoff",
        "alt": [
         "Sauerstoff",
         "Wärme",
         "Luft",
         "Hitze"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie nennt man einen Versuch, bei dem man prüft, ob ein Stoff brennt? Ein ",
       "versuch."
      ],
      "blanks": [
       {
        "answer": "Brenn",
        "alt": [
         "brenn"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Welcher Stoff brennt gut: Holz oder Stein? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Holz"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Was zeigt ein Rauchmelder an? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Er warnt bei Rauch.",
        "alt": [
         "Er piept bei Rauch.",
         "Er meldet Rauch.",
         "Rauch"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie verhältst du dich bei Feueralarm in der Schule? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich gehe ruhig nach draußen.",
        "alt": [
         "Ich verlasse das Gebäude.",
         "Ich gehe zum Sammelplatz.",
         "Wir gehen nach draußen."
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-148"
 },
 {
  "s": "HSU",
  "g": 2,
  "topic": "Der Wasserkreislauf",
  "tasks": [
   "Wie nennt man den Weg des Wassers zwischen Erde und Himmel? ___",
   "Was passiert mit Wasser, wenn die Sonne es erwärmt? Es ___",
   "Was entsteht, wenn Wasserdampf in der Höhe abkühlt? ___",
   "Was fällt aus den Wolken, wenn es regnet? ___",
   "Was fällt im Winter aus den Wolken? ___",
   "Wohin fließt Regenwasser, das auf den Boden fällt? Nenne 1 Ziel: ___",
   "In welchem Zustand ist Wasserdampf? fest, flüssig oder gasförmig? ___",
   "In welchem Zustand ist Eis? fest, flüssig oder gasförmig? ___",
   "Woher kommt das Wasser in den Wolken? Schreibe einen Satz: ___",
   "Was treibt den Wasserkreislauf an? ___",
   "Nenne 2 Gewässer, aus denen Wasser verdunsten kann: ___, ___",
   "Warum ist der Wasserkreislauf wichtig für Pflanzen? Schreibe einen Grund: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wie nennt man den Weg des Wassers zwischen Erde und Himmel? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wasserkreislauf"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Was passiert mit Wasser, wenn die Sonne es erwärmt? Es ",
       ""
      ],
      "blanks": [
       {
        "answer": "verdunstet",
        "alt": [
         "verdampft"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Was entsteht, wenn Wasserdampf in der Höhe abkühlt? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wolken",
        "alt": [
         "eine Wolke"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Was fällt aus den Wolken, wenn es regnet? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regen",
        "alt": [
         "Regentropfen",
         "Wasser"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Was fällt im Winter aus den Wolken? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schnee",
        "alt": [
         "Schneeflocken"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wohin fließt Regenwasser, das auf den Boden fällt? Nenne 1 Ziel: ",
       ""
      ],
      "blanks": [
       {
        "answer": "ins Grundwasser",
        "alt": [
         "in Bäche",
         "in Flüsse",
         "in den Boden",
         "ins Meer",
         "in Seen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "In welchem Zustand ist Wasserdampf? fest, flüssig oder gasförmig? ",
       ""
      ],
      "blanks": [
       {
        "answer": "gasförmig"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "In welchem Zustand ist Eis? fest, flüssig oder gasförmig? ",
       ""
      ],
      "blanks": [
       {
        "answer": "fest"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Woher kommt das Wasser in den Wolken? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "vom verdunsteten Wasser",
        "alt": [
         "aus verdunstetem Wasser",
         "von Meeren und Seen",
         "es verdunstet aus Gewässern"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Was treibt den Wasserkreislauf an? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne",
        "alt": [
         "die Sonne",
         "Sonnenwärme"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Nenne 2 Gewässer, aus denen Wasser verdunsten kann: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Meer",
        "alt": [
         "See",
         "Fluss",
         "Teich",
         "Bach",
         "Ozean"
        ]
       },
       {
        "answer": "Meer",
        "alt": [
         "See",
         "Fluss",
         "Teich",
         "Bach",
         "Ozean"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Warum ist der Wasserkreislauf wichtig für Pflanzen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil sie Wasser brauchen",
        "alt": [
         "weil es regnet",
         "weil sie sonst vertrocknen",
         "damit sie wachsen können"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-149"
 },
 {
  "s": "HSU",
  "g": 2,
  "topic": "Müll trennen und Umwelt schützen",
  "tasks": [
   "In welche Tonne gehört eine Bananenschale? ___",
   "In welche Tonne gehört eine Zeitung? ___",
   "Wohin gehören leere Glasflaschen? ___",
   "In welche Tonne gehört eine Plastikverpackung mit dem Grünen Punkt? ___",
   "Welche Farbe hat die Biotonne meistens? ___",
   "Warum sollten wir Müll trennen? Schreibe einen Grund: ___",
   "Was bedeutet recyceln? Schreibe eine Erklärung: ___",
   "Nenne 2 Dinge, die man wiederverwenden kann: ___, ___",
   "Wie kannst du Müll vermeiden? Schreibe einen Tipp: ___",
   "Wohin gehört Sondermüll wie Batterien? ___",
   "Warum ist Müll im Wald schädlich? Schreibe einen Grund: ___",
   "Wie lange braucht eine Plastikflasche ungefähr, bis sie zerfällt? sehr kurz oder sehr lange? ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "In welche Tonne gehört eine Bananenschale? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Biotonne",
        "alt": [
         "Biomüll",
         "die Biotonne"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "In welche Tonne gehört eine Zeitung? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Papiertonne",
        "alt": [
         "Altpapier",
         "die Papiertonne",
         "Papiermüll"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wohin gehören leere Glasflaschen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Glascontainer",
        "alt": [
         "Altglas",
         "Altglascontainer",
         "Glas"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "In welche Tonne gehört eine Plastikverpackung mit dem Grünen Punkt? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Gelbe Tonne",
        "alt": [
         "Gelber Sack",
         "gelbe Tonne",
         "gelber Sack"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Welche Farbe hat die Biotonne meistens? ",
       ""
      ],
      "blanks": [
       {
        "answer": "braun",
        "alt": [
         "grün",
         "grau"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Warum sollten wir Müll trennen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "damit er recycelt werden kann",
        "alt": [
         "damit Rohstoffe wiederverwendet werden",
         "weil Recycling möglich wird",
         "für die Umwelt",
         "damit weniger Müll entsteht"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was bedeutet recyceln? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "wiederverwerten",
        "alt": [
         "wieder verwenden",
         "aus alten Sachen neue machen",
         "Wiederverwertung"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Nenne 2 Dinge, die man wiederverwenden kann: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Glasflaschen",
        "alt": [
         "Papier",
         "Kleidung",
         "Dosen",
         "Plastikflaschen",
         "Kartons"
        ]
       },
       {
        "answer": "Glasflaschen",
        "alt": [
         "Papier",
         "Kleidung",
         "Dosen",
         "Plastikflaschen",
         "Kartons"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie kannst du Müll vermeiden? Schreibe einen Tipp: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Brotdose benutzen",
        "alt": [
         "Stoffbeutel verwenden",
         "weniger Verpackung kaufen",
         "Mehrwegflaschen benutzen",
         "keine Plastiktüten nehmen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wohin gehört Sondermüll wie Batterien? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sammelstelle",
        "alt": [
         "Wertstoffhof",
         "Recyclinghof",
         "Schadstoffmobil",
         "Geschäft"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Warum ist Müll im Wald schädlich? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil Tiere ihn fressen können",
        "alt": [
         "weil er die Natur verschmutzt",
         "weil er lange liegen bleibt",
         "weil Tiere sich verletzen können"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie lange braucht eine Plastikflasche ungefähr, bis sie zerfällt? sehr kurz oder sehr lange? ",
       ""
      ],
      "blanks": [
       {
        "answer": "sehr lange",
        "alt": [
         "lange"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-150"
 },
 {
  "s": "HSU",
  "g": 3,
  "topic": "Der Wald als Lebensraum",
  "tasks": [
   "Nenne 3 Bäume, die im Wald wachsen: ___, ___, ___",
   "Wie nennt man Bäume, die im Winter ihre Nadeln behalten? ___bäume",
   "Wie nennt man Bäume, die im Herbst ihre Blätter verlieren? ___bäume",
   "Nenne 3 Tiere, die im Wald leben: ___, ___, ___",
   "Welcher Vogel klopft mit dem Schnabel an Bäume? ___",
   "Welches Tier sammelt im Herbst Nüsse für den Winter? ___",
   "Was produzieren Bäume, das wir zum Atmen brauchen? ___",
   "Wie nennt man die übereinanderliegenden Bereiche im Wald, z. B. Baumschicht und Krautschicht? ___",
   "Welche Schicht im Wald ist ganz oben? ___",
   "Warum ist der Wald wichtig für das Klima? Schreibe einen Grund: ___",
   "Wie verhältst du dich im Wald richtig? Nenne 1 Regel: ___",
   "Was frisst ein Reh? ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Nenne 3 Bäume, die im Wald wachsen: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Buche",
        "alt": [
         "Eiche",
         "Fichte",
         "Tanne",
         "Kiefer",
         "Birke",
         "Ahorn",
         "Lärche"
        ]
       },
       {
        "answer": "Buche",
        "alt": [
         "Eiche",
         "Fichte",
         "Tanne",
         "Kiefer",
         "Birke",
         "Ahorn",
         "Lärche"
        ]
       },
       {
        "answer": "Buche",
        "alt": [
         "Eiche",
         "Fichte",
         "Tanne",
         "Kiefer",
         "Birke",
         "Ahorn",
         "Lärche"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie nennt man Bäume, die im Winter ihre Nadeln behalten? ",
       "bäume"
      ],
      "blanks": [
       {
        "answer": "Nadel",
        "alt": [
         "nadel"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie nennt man Bäume, die im Herbst ihre Blätter verlieren? ",
       "bäume"
      ],
      "blanks": [
       {
        "answer": "Laub",
        "alt": [
         "laub"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Nenne 3 Tiere, die im Wald leben: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Reh",
        "alt": [
         "Fuchs",
         "Wildschwein",
         "Eichhörnchen",
         "Hirsch",
         "Dachs",
         "Specht",
         "Eule",
         "Hase",
         "Igel"
        ]
       },
       {
        "answer": "Reh",
        "alt": [
         "Fuchs",
         "Wildschwein",
         "Eichhörnchen",
         "Hirsch",
         "Dachs",
         "Specht",
         "Eule",
         "Hase",
         "Igel"
        ]
       },
       {
        "answer": "Reh",
        "alt": [
         "Fuchs",
         "Wildschwein",
         "Eichhörnchen",
         "Hirsch",
         "Dachs",
         "Specht",
         "Eule",
         "Hase",
         "Igel"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Welcher Vogel klopft mit dem Schnabel an Bäume? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Specht",
        "alt": [
         "der Specht"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Welches Tier sammelt im Herbst Nüsse für den Winter? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Eichhörnchen",
        "alt": [
         "das Eichhörnchen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was produzieren Bäume, das wir zum Atmen brauchen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sauerstoff",
        "alt": [
         "Luft"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wie nennt man die übereinanderliegenden Bereiche im Wald, z. B. Baumschicht und Krautschicht? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Stockwerke",
        "alt": [
         "Schichten",
         "Etagen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Welche Schicht im Wald ist ganz oben? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baumschicht",
        "alt": [
         "die Baumschicht",
         "Kronenschicht"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Warum ist der Wald wichtig für das Klima? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil Bäume Sauerstoff produzieren",
        "alt": [
         "weil Bäume Kohlendioxid aufnehmen",
         "weil er die Luft reinigt",
         "weil er CO2 speichert"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Wie verhältst du dich im Wald richtig? Nenne 1 Regel: ",
       ""
      ],
      "blanks": [
       {
        "answer": "keinen Müll liegen lassen",
        "alt": [
         "leise sein",
         "auf den Wegen bleiben",
         "keine Pflanzen abreißen",
         "Tiere nicht stören"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Was frisst ein Reh? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pflanzen",
        "alt": [
         "Gras",
         "Blätter",
         "Kräuter"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-151"
 },
 {
  "s": "HSU",
  "g": 3,
  "topic": "Strom und einfache Stromkreise",
  "tasks": [
   "Was braucht ein einfacher Stromkreis? Nenne 3 Teile: ___, ___, ___",
   "Was liefert die Energie im Stromkreis? ___",
   "Wann leuchtet das Lämpchen? Wenn der Stromkreis ___ ist.",
   "Was passiert, wenn der Stromkreis unterbrochen ist? Schreibe einen Satz: ___",
   "Womit kann man den Stromkreis öffnen und schließen? ___",
   "Welcher Stoff leitet Strom gut: Metall oder Plastik? ___",
   "Wie nennt man Stoffe, die Strom nicht leiten? ___",
   "Warum darf man keine Gegenstände in die Steckdose stecken? Schreibe einen Grund: ___",
   "Wie viele Pole hat eine Batterie? ___",
   "Wie heißen die beiden Pole einer Batterie? ___ und ___",
   "Nenne 2 Geräte, die mit Strom funktionieren: ___, ___",
   "Was spart Strom? Schreibe einen Tipp: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Was braucht ein einfacher Stromkreis? Nenne 3 Teile: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Batterie",
        "alt": [
         "Kabel",
         "Lämpchen",
         "Lampe",
         "Schalter",
         "Stromquelle"
        ]
       },
       {
        "answer": "Batterie",
        "alt": [
         "Kabel",
         "Lämpchen",
         "Lampe",
         "Schalter",
         "Stromquelle"
        ]
       },
       {
        "answer": "Batterie",
        "alt": [
         "Kabel",
         "Lämpchen",
         "Lampe",
         "Schalter",
         "Stromquelle"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Was liefert die Energie im Stromkreis? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Batterie",
        "alt": [
         "die Batterie",
         "Stromquelle"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wann leuchtet das Lämpchen? Wenn der Stromkreis ",
       " ist."
      ],
      "blanks": [
       {
        "answer": "geschlossen"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Was passiert, wenn der Stromkreis unterbrochen ist? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Das Lämpchen leuchtet nicht.",
        "alt": [
         "Es leuchtet nicht.",
         "Der Strom fließt nicht."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Womit kann man den Stromkreis öffnen und schließen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Schalter",
        "alt": [
         "mit einem Schalter",
         "der Schalter"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Welcher Stoff leitet Strom gut: Metall oder Plastik? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Metall"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Wie nennt man Stoffe, die Strom nicht leiten? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Isolatoren",
        "alt": [
         "Nichtleiter",
         "Isolator"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Warum darf man keine Gegenstände in die Steckdose stecken? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil man einen Stromschlag bekommen kann",
        "alt": [
         "weil es lebensgefährlich ist",
         "weil Strom gefährlich ist",
         "Stromschlag"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie viele Pole hat eine Batterie? ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wie heißen die beiden Pole einer Batterie? ",
       " und ",
       ""
      ],
      "blanks": [
       {
        "answer": "Pluspol",
        "alt": [
         "Plus",
         "plus"
        ]
       },
       {
        "answer": "Minuspol",
        "alt": [
         "Minus",
         "minus"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Nenne 2 Geräte, die mit Strom funktionieren: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Lampe",
        "alt": [
         "Fernseher",
         "Kühlschrank",
         "Computer",
         "Staubsauger",
         "Waschmaschine",
         "Radio"
        ]
       },
       {
        "answer": "Lampe",
        "alt": [
         "Fernseher",
         "Kühlschrank",
         "Computer",
         "Staubsauger",
         "Waschmaschine",
         "Radio"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Was spart Strom? Schreibe einen Tipp: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Licht ausschalten",
        "alt": [
         "Geräte ausschalten",
         "Energiesparlampen benutzen",
         "Stand-by vermeiden"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-152"
 },
 {
  "s": "HSU",
  "g": 3,
  "topic": "Magnetismus: Magnete und ihre Wirkung",
  "tasks": [
   "Welche Stoffe zieht ein Magnet an? ___",
   "Wie viele Pole hat ein Magnet? ___",
   "Wie heißen die beiden Pole eines Magneten? ___ und ___",
   "Was passiert, wenn sich zwei gleiche Pole gegenüberstehen? Sie ___ sich ab.",
   "Was passiert, wenn sich Nordpol und Südpol gegenüberstehen? Sie ___ sich an.",
   "Wirkt ein Magnet auch durch Papier hindurch? (ja/nein) ___",
   "Nenne 2 Gegenstände, die ein Magnet anzieht: ___, ___",
   "Nenne 2 Gegenstände, die ein Magnet nicht anzieht: ___, ___",
   "Welches Gerät nutzt Magnetismus, um die Richtung zu zeigen? ___",
   "Wohin zeigt die Kompassnadel? ___",
   "Wo ist die Anziehungskraft eines Magneten am stärksten? ___",
   "Kann man einen Magneten durch Zerbrechen in einen einzelnen Pol teilen? (ja/nein) ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Welche Stoffe zieht ein Magnet an? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Eisen",
        "alt": [
         "Metalle aus Eisen",
         "eisenhaltige Metalle",
         "Stahl"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie viele Pole hat ein Magnet? ",
       ""
      ],
      "blanks": [
       {
        "answer": "2"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie heißen die beiden Pole eines Magneten? ",
       " und ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nordpol",
        "alt": [
         "Nord"
        ]
       },
       {
        "answer": "Südpol",
        "alt": [
         "Süd"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Was passiert, wenn sich zwei gleiche Pole gegenüberstehen? Sie ",
       " sich ab."
      ],
      "blanks": [
       {
        "answer": "stoßen",
        "alt": [
         "stoßen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Was passiert, wenn sich Nordpol und Südpol gegenüberstehen? Sie ",
       " sich an."
      ],
      "blanks": [
       {
        "answer": "ziehen"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wirkt ein Magnet auch durch Papier hindurch? (ja/nein) ",
       ""
      ],
      "blanks": [
       {
        "answer": "ja"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Nenne 2 Gegenstände, die ein Magnet anzieht: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nagel",
        "alt": [
         "Büroklammer",
         "Schraube",
         "Nadel",
         "Stecknadel",
         "Eisennagel"
        ]
       },
       {
        "answer": "Nagel",
        "alt": [
         "Büroklammer",
         "Schraube",
         "Nadel",
         "Stecknadel",
         "Eisennagel"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Nenne 2 Gegenstände, die ein Magnet nicht anzieht: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Holz",
        "alt": [
         "Papier",
         "Glas",
         "Plastik",
         "Gummi",
         "Radiergummi"
        ]
       },
       {
        "answer": "Holz",
        "alt": [
         "Papier",
         "Glas",
         "Plastik",
         "Gummi",
         "Radiergummi"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Welches Gerät nutzt Magnetismus, um die Richtung zu zeigen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kompass",
        "alt": [
         "der Kompass"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wohin zeigt die Kompassnadel? ",
       ""
      ],
      "blanks": [
       {
        "answer": "nach Norden",
        "alt": [
         "Norden",
         "zum Nordpol"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Wo ist die Anziehungskraft eines Magneten am stärksten? ",
       ""
      ],
      "blanks": [
       {
        "answer": "an den Polen",
        "alt": [
         "an den Enden",
         "Pole"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Kann man einen Magneten durch Zerbrechen in einen einzelnen Pol teilen? (ja/nein) ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-153"
 },
 {
  "s": "HSU",
  "g": 3,
  "topic": "Orientierung: Himmelsrichtungen und Kompass",
  "tasks": [
   "Wie heißen die vier Haupthimmelsrichtungen? ___, ___, ___, ___",
   "Wo geht die Sonne auf? ___",
   "Wo geht die Sonne unter? ___",
   "Wo steht die Sonne mittags? ___",
   "Welches Gerät zeigt die Himmelsrichtungen an? ___",
   "Welche Himmelsrichtung liegt gegenüber von Norden? ___",
   "Welche Himmelsrichtung liegt gegenüber von Osten? ___",
   "Wie heißt die Himmelsrichtung zwischen Norden und Osten? ___",
   "Wie heißt die Himmelsrichtung zwischen Süden und Westen? ___",
   "Wenn du nach Norden schaust, welche Richtung ist rechts von dir? ___",
   "Wenn du nach Norden schaust, welche Richtung ist links von dir? ___",
   "Woran kann man sich ohne Kompass orientieren? Nenne 1 Möglichkeit: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wie heißen die vier Haupthimmelsrichtungen? ",
       ", ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Norden",
        "alt": [
         "Nord"
        ]
       },
       {
        "answer": "Osten",
        "alt": [
         "Ost"
        ]
       },
       {
        "answer": "Süden",
        "alt": [
         "Süd"
        ]
       },
       {
        "answer": "Westen",
        "alt": [
         "West"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wo geht die Sonne auf? ",
       ""
      ],
      "blanks": [
       {
        "answer": "im Osten",
        "alt": [
         "Osten",
         "Ost"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wo geht die Sonne unter? ",
       ""
      ],
      "blanks": [
       {
        "answer": "im Westen",
        "alt": [
         "Westen",
         "West"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wo steht die Sonne mittags? ",
       ""
      ],
      "blanks": [
       {
        "answer": "im Süden",
        "alt": [
         "Süden",
         "Süd"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Welches Gerät zeigt die Himmelsrichtungen an? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kompass",
        "alt": [
         "der Kompass"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Welche Himmelsrichtung liegt gegenüber von Norden? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Süden",
        "alt": [
         "Süd"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Welche Himmelsrichtung liegt gegenüber von Osten? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Westen",
        "alt": [
         "West"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wie heißt die Himmelsrichtung zwischen Norden und Osten? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nordosten",
        "alt": [
         "Nordost"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie heißt die Himmelsrichtung zwischen Süden und Westen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Südwesten",
        "alt": [
         "Südwest"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Wenn du nach Norden schaust, welche Richtung ist rechts von dir? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Osten",
        "alt": [
         "Ost"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Wenn du nach Norden schaust, welche Richtung ist links von dir? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Westen",
        "alt": [
         "West"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Woran kann man sich ohne Kompass orientieren? Nenne 1 Möglichkeit: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonnenstand",
        "alt": [
         "Moos an Bäumen",
         "Sonne",
         "Sterne",
         "Polarstern"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-154"
 },
 {
  "s": "HSU",
  "g": 3,
  "topic": "Medien im Alltag: Fernsehen, Internet und Handy",
  "tasks": [
   "Nenne 3 Medien, die du kennst: ___, ___, ___",
   "Welches Medium bringt Nachrichten auf Papier? ___",
   "Welches Medium kann man hören, aber nicht sehen? ___",
   "Warum sollte man nicht zu lange am Handy oder Tablet spielen? Schreibe einen Grund: ___",
   "Welche Daten sollte man im Internet nicht einfach weitergeben? Nenne 2: ___, ___",
   "Was machst du, wenn dich im Internet etwas erschreckt oder verunsichert? Schreibe einen Satz: ___",
   "Was bedeutet Werbung? Schreibe eine Erklärung: ___",
   "Nenne 2 Vorteile von Medien: ___, ___",
   "Wie kann man Medien sinnvoll nutzen? Schreibe einen Tipp: ___",
   "Welches Medium verbindet Computer weltweit miteinander? ___",
   "Darf man fremde Fotos einfach im Internet veröffentlichen? (ja/nein) ___",
   "Wen kannst du fragen, wenn du bei Medien unsicher bist? Nenne 1 Person: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Nenne 3 Medien, die du kennst: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Fernsehen",
        "alt": [
         "Radio",
         "Zeitung",
         "Internet",
         "Buch",
         "Handy",
         "Computer",
         "Zeitschrift",
         "Tablet"
        ]
       },
       {
        "answer": "Fernsehen",
        "alt": [
         "Radio",
         "Zeitung",
         "Internet",
         "Buch",
         "Handy",
         "Computer",
         "Zeitschrift",
         "Tablet"
        ]
       },
       {
        "answer": "Fernsehen",
        "alt": [
         "Radio",
         "Zeitung",
         "Internet",
         "Buch",
         "Handy",
         "Computer",
         "Zeitschrift",
         "Tablet"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Welches Medium bringt Nachrichten auf Papier? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zeitung",
        "alt": [
         "die Zeitung"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Welches Medium kann man hören, aber nicht sehen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Radio",
        "alt": [
         "das Radio"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Warum sollte man nicht zu lange am Handy oder Tablet spielen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil es ungesund ist",
        "alt": [
         "weil die Augen müde werden",
         "weil man sich weniger bewegt",
         "weil es süchtig machen kann",
         "weil man Kopfschmerzen bekommen kann"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Welche Daten sollte man im Internet nicht einfach weitergeben? Nenne 2: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Adresse",
        "alt": [
         "Name",
         "Telefonnummer",
         "Passwort",
         "Wohnort",
         "Fotos"
        ]
       },
       {
        "answer": "Adresse",
        "alt": [
         "Name",
         "Telefonnummer",
         "Passwort",
         "Wohnort",
         "Fotos"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Was machst du, wenn dich im Internet etwas erschreckt oder verunsichert? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ich sage es meinen Eltern.",
        "alt": [
         "Ich spreche mit einem Erwachsenen.",
         "Ich erzähle es meinen Eltern."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was bedeutet Werbung? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sie will etwas verkaufen.",
        "alt": [
         "Sie macht auf Produkte aufmerksam.",
         "Sie soll zum Kaufen anregen."
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Nenne 2 Vorteile von Medien: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Informationen",
        "alt": [
         "lernen",
         "Unterhaltung",
         "Kontakt mit Freunden",
         "Wissen",
         "Nachrichten"
        ]
       },
       {
        "answer": "Informationen",
        "alt": [
         "lernen",
         "Unterhaltung",
         "Kontakt mit Freunden",
         "Wissen",
         "Nachrichten"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie kann man Medien sinnvoll nutzen? Schreibe einen Tipp: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Zeit begrenzen",
        "alt": [
         "nicht zu lange nutzen",
         "mit Eltern absprechen",
         "Pausen machen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Welches Medium verbindet Computer weltweit miteinander? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Internet",
        "alt": [
         "das Internet"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Darf man fremde Fotos einfach im Internet veröffentlichen? (ja/nein) ",
       ""
      ],
      "blanks": [
       {
        "answer": "nein"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wen kannst du fragen, wenn du bei Medien unsicher bist? Nenne 1 Person: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Eltern",
        "alt": [
         "Lehrer",
         "Lehrerin",
         "Erwachsene",
         "Mama",
         "Papa"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-155"
 },
 {
  "s": "HSU",
  "g": 4,
  "topic": "Deutschland und seine Bundesländer",
  "tasks": [
   "Wie heißt die Hauptstadt von Deutschland? ___",
   "Wie viele Bundesländer hat Deutschland? ___",
   "Wie heißt das größte Bundesland Deutschlands? ___",
   "Wie heißt das Bundesland, dessen Hauptstadt München ist? ___",
   "Wie heißt das Bundesland, dessen Hauptstadt Stuttgart ist? ___",
   "Wie heißt das Bundesland, dessen Hauptstadt Düsseldorf ist? ___",
   "Wie heißt das Bundesland, dessen Hauptstadt Dresden ist? ___",
   "Wie heißt das Bundesland, dessen Hauptstadt Hannover ist? ___",
   "Nenne 3 Bundesländer: ___, ___, ___",
   "Welche drei Bundesländer sind Stadtstaaten? ___, ___, ___",
   "Wie heißt der längste Fluss Deutschlands? ___",
   "Wie heißen die Farben der deutschen Flagge von oben nach unten? ___, ___, ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wie heißt die Hauptstadt von Deutschland? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berlin"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie viele Bundesländer hat Deutschland? ",
       ""
      ],
      "blanks": [
       {
        "answer": "16",
        "alt": [
         "sechzehn"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie heißt das größte Bundesland Deutschlands? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bayern"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wie heißt das Bundesland, dessen Hauptstadt München ist? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bayern"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Wie heißt das Bundesland, dessen Hauptstadt Stuttgart ist? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Baden-Württemberg",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wie heißt das Bundesland, dessen Hauptstadt Düsseldorf ist? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nordrhein-Westfalen",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Wie heißt das Bundesland, dessen Hauptstadt Dresden ist? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sachsen"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wie heißt das Bundesland, dessen Hauptstadt Hannover ist? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Niedersachsen"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Nenne 3 Bundesländer: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bayern",
        "alt": [
         "Berlin",
         "Hamburg",
         "Bremen",
         "Hessen",
         "Sachsen",
         "Thüringen",
         "Brandenburg",
         "Niedersachsen",
         "Saarland",
         "Schleswig-Holstein",
         "Mecklenburg-Vorpommern",
         "Sachsen-Anhalt",
         "Rheinland-Pfalz",
         "Nordrhein-Westfalen",
         "Baden-Württemberg"
        ]
       },
       {
        "answer": "Bayern",
        "alt": [
         "Berlin",
         "Hamburg",
         "Bremen",
         "Hessen",
         "Sachsen",
         "Thüringen",
         "Brandenburg",
         "Niedersachsen",
         "Saarland",
         "Schleswig-Holstein",
         "Mecklenburg-Vorpommern",
         "Sachsen-Anhalt",
         "Rheinland-Pfalz",
         "Nordrhein-Westfalen",
         "Baden-Württemberg"
        ]
       },
       {
        "answer": "Bayern",
        "alt": [
         "Berlin",
         "Hamburg",
         "Bremen",
         "Hessen",
         "Sachsen",
         "Thüringen",
         "Brandenburg",
         "Niedersachsen",
         "Saarland",
         "Schleswig-Holstein",
         "Mecklenburg-Vorpommern",
         "Sachsen-Anhalt",
         "Rheinland-Pfalz",
         "Nordrhein-Westfalen",
         "Baden-Württemberg"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Welche drei Bundesländer sind Stadtstaaten? ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Berlin",
        "alt": []
       },
       {
        "answer": "Hamburg",
        "alt": []
       },
       {
        "answer": "Bremen",
        "alt": []
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Wie heißt der längste Fluss Deutschlands? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rhein",
        "alt": [
         "der Rhein"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie heißen die Farben der deutschen Flagge von oben nach unten? ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "schwarz"
       },
       {
        "answer": "rot"
       },
       {
        "answer": "gold"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-156"
 },
 {
  "s": "HSU",
  "g": 4,
  "topic": "Europa und die Europäische Union",
  "tasks": [
   "Auf welchem Kontinent liegt Deutschland? ___",
   "Wie heißt der Zusammenschluss vieler europäischer Länder? ___ ___",
   "Wie heißt die gemeinsame Währung vieler EU-Länder? ___",
   "Nenne 3 Nachbarländer von Deutschland: ___, ___, ___",
   "Wie heißt die Hauptstadt von Frankreich? ___",
   "Wie heißt die Hauptstadt von Österreich? ___",
   "Wie heißt die Hauptstadt von Polen? ___",
   "Wie heißt die Hauptstadt von Italien? ___",
   "Welches Meer liegt nördlich von Deutschland? ___",
   "Welches Meer liegt im Nordosten von Deutschland? ___",
   "Welches Gebirge liegt im Süden Europas und trennt Italien vom Rest Europas? ___",
   "Warum ist die EU für Reisen wichtig? Schreibe einen Grund: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Auf welchem Kontinent liegt Deutschland? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Europa"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wie heißt der Zusammenschluss vieler europäischer Länder? ",
       " ",
       ""
      ],
      "blanks": [
       {
        "answer": "Europäische"
       },
       {
        "answer": "Union"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie heißt die gemeinsame Währung vieler EU-Länder? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Euro"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Nenne 3 Nachbarländer von Deutschland: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Frankreich",
        "alt": [
         "Polen",
         "Österreich",
         "Schweiz",
         "Niederlande",
         "Belgien",
         "Luxemburg",
         "Dänemark",
         "Tschechien"
        ]
       },
       {
        "answer": "Frankreich",
        "alt": [
         "Polen",
         "Österreich",
         "Schweiz",
         "Niederlande",
         "Belgien",
         "Luxemburg",
         "Dänemark",
         "Tschechien"
        ]
       },
       {
        "answer": "Frankreich",
        "alt": [
         "Polen",
         "Österreich",
         "Schweiz",
         "Niederlande",
         "Belgien",
         "Luxemburg",
         "Dänemark",
         "Tschechien"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Wie heißt die Hauptstadt von Frankreich? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Paris"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wie heißt die Hauptstadt von Österreich? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wien"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Wie heißt die Hauptstadt von Polen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Warschau"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Wie heißt die Hauptstadt von Italien? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Rom"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Welches Meer liegt nördlich von Deutschland? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Nordsee",
        "alt": [
         "die Nordsee"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Welches Meer liegt im Nordosten von Deutschland? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Ostsee",
        "alt": [
         "die Ostsee"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Welches Gebirge liegt im Süden Europas und trennt Italien vom Rest Europas? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Alpen"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Warum ist die EU für Reisen wichtig? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil man ohne Grenzkontrollen reisen kann",
        "alt": [
         "weil man mit dem Euro bezahlen kann",
         "weil man leichter reisen kann",
         "wegen offener Grenzen"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-157"
 },
 {
  "s": "HSU",
  "g": 4,
  "topic": "Demokratie, Wahlen und Kinderrechte",
  "tasks": [
   "Wie nennt man eine Staatsform, in der das Volk seine Vertreter wählt? ___",
   "Wer darf in Deutschland bei Bundestagswahlen wählen? Menschen ab ___ Jahren.",
   "Wie heißt das Parlament in Deutschland? ___",
   "Wie heißt das Parlament in Bayern? ___",
   "Wer leitet eine Gemeinde oder Stadt? ___",
   "Nenne 2 Kinderrechte: ___, ___",
   "Welche Organisation der Vereinten Nationen setzt sich für Kinder ein? ___",
   "Was bedeutet Mitbestimmung in der Klasse? Schreibe eine Erklärung: ___",
   "Wie heißt die gewählte Vertretung der Schülerinnen und Schüler in der Klasse? ___",
   "Warum sind Regeln für das Zusammenleben wichtig? Schreibe einen Grund: ___",
   "Was bedeutet Mehrheit bei einer Abstimmung? Schreibe eine Erklärung: ___",
   "Wie oft wird der Bundestag in Deutschland normalerweise gewählt? alle ___ Jahre"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Wie nennt man eine Staatsform, in der das Volk seine Vertreter wählt? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Demokratie"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Wer darf in Deutschland bei Bundestagswahlen wählen? Menschen ab ",
       " Jahren."
      ],
      "blanks": [
       {
        "answer": "18"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Wie heißt das Parlament in Deutschland? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bundestag"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Wie heißt das Parlament in Bayern? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Landtag"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Wer leitet eine Gemeinde oder Stadt? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Bürgermeister",
        "alt": [
         "Bürgermeisterin",
         "der Bürgermeister",
         "die Bürgermeisterin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Nenne 2 Kinderrechte: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Recht auf Bildung",
        "alt": [
         "Recht auf Schutz",
         "Recht auf Spiel",
         "Recht auf Gesundheit",
         "Recht auf Meinungsfreiheit",
         "Recht auf einen Namen",
         "Recht auf Nahrung"
        ]
       },
       {
        "answer": "Recht auf Bildung",
        "alt": [
         "Recht auf Schutz",
         "Recht auf Spiel",
         "Recht auf Gesundheit",
         "Recht auf Meinungsfreiheit",
         "Recht auf einen Namen",
         "Recht auf Nahrung"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Welche Organisation der Vereinten Nationen setzt sich für Kinder ein? ",
       ""
      ],
      "blanks": [
       {
        "answer": "UNICEF"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Was bedeutet Mitbestimmung in der Klasse? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "dass alle mitreden dürfen",
        "alt": [
         "dass Kinder mitentscheiden",
         "dass die Klasse gemeinsam entscheidet",
         "mitentscheiden"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie heißt die gewählte Vertretung der Schülerinnen und Schüler in der Klasse? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Klassensprecher",
        "alt": [
         "Klassensprecherin",
         "der Klassensprecher",
         "die Klassensprecherin"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Warum sind Regeln für das Zusammenleben wichtig? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "damit alle fair behandelt werden",
        "alt": [
         "damit es gerecht zugeht",
         "damit alle gut zusammenleben",
         "für ein friedliches Zusammenleben"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Was bedeutet Mehrheit bei einer Abstimmung? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "mehr als die Hälfte",
        "alt": [
         "die meisten Stimmen",
         "mehr als die Hälfte der Stimmen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie oft wird der Bundestag in Deutschland normalerweise gewählt? alle ",
       " Jahre"
      ],
      "blanks": [
       {
        "answer": "4"
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-158"
 },
 {
  "s": "HSU",
  "g": 4,
  "topic": "Wetter, Klima und Jahreszeiten",
  "tasks": [
   "Mit welchem Gerät misst man die Temperatur? ___",
   "Mit welchem Gerät misst man die Niederschlagsmenge? ___",
   "Mit welchem Gerät misst man die Windgeschwindigkeit? ___",
   "In welcher Einheit misst man die Temperatur? ___",
   "Was ist der Unterschied zwischen Wetter und Klima? Schreibe einen Satz: ___",
   "Welche Jahreszeit ist in Deutschland die wärmste? ___",
   "Welche Jahreszeit ist in Deutschland die kälteste? ___",
   "Nenne 3 Wettererscheinungen: ___, ___, ___",
   "Wie nennt man gefrorene Regentropfen, die als Eiskörner fallen? ___",
   "Was entsteht bei einem Gewitter am Himmel? Blitz und ___",
   "Warum verändert sich das Klima auf der Erde? Nenne 1 Ursache: ___",
   "Wie kann man das Klima schützen? Schreibe einen Tipp: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Mit welchem Gerät misst man die Temperatur? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Thermometer",
        "alt": [
         "das Thermometer"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Mit welchem Gerät misst man die Niederschlagsmenge? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regenmesser",
        "alt": [
         "Niederschlagsmesser",
         "der Regenmesser"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Mit welchem Gerät misst man die Windgeschwindigkeit? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Windmesser",
        "alt": [
         "Anemometer",
         "der Windmesser"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "In welcher Einheit misst man die Temperatur? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Grad Celsius",
        "alt": [
         "°C",
         "Celsius"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Was ist der Unterschied zwischen Wetter und Klima? Schreibe einen Satz: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Wetter ist kurzfristig, Klima ist langfristig",
        "alt": [
         "Klima ist das durchschnittliche Wetter über lange Zeit",
         "Wetter ändert sich täglich, Klima über viele Jahre"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Welche Jahreszeit ist in Deutschland die wärmste? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sommer"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Welche Jahreszeit ist in Deutschland die kälteste? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Winter"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Nenne 3 Wettererscheinungen: ",
       ", ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Regen",
        "alt": [
         "Schnee",
         "Wind",
         "Gewitter",
         "Nebel",
         "Hagel",
         "Sonne",
         "Wolken"
        ]
       },
       {
        "answer": "Regen",
        "alt": [
         "Schnee",
         "Wind",
         "Gewitter",
         "Nebel",
         "Hagel",
         "Sonne",
         "Wolken"
        ]
       },
       {
        "answer": "Regen",
        "alt": [
         "Schnee",
         "Wind",
         "Gewitter",
         "Nebel",
         "Hagel",
         "Sonne",
         "Wolken"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Wie nennt man gefrorene Regentropfen, die als Eiskörner fallen? ",
       ""
      ],
      "blanks": [
       {
        "answer": "Hagel"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Was entsteht bei einem Gewitter am Himmel? Blitz und ",
       ""
      ],
      "blanks": [
       {
        "answer": "Donner"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Warum verändert sich das Klima auf der Erde? Nenne 1 Ursache: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Treibhausgase",
        "alt": [
         "CO2",
         "Kohlendioxid",
         "Abgase",
         "Verbrennung von Kohle und Öl"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Wie kann man das Klima schützen? Schreibe einen Tipp: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Energie sparen",
        "alt": [
         "Fahrrad fahren",
         "weniger Auto fahren",
         "Strom sparen",
         "öffentliche Verkehrsmittel nutzen"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-159"
 },
 {
  "s": "HSU",
  "g": 4,
  "topic": "Nachhaltigkeit und Umweltschutz",
  "tasks": [
   "Was bedeutet Nachhaltigkeit? Schreibe eine Erklärung: ___",
   "Nenne 2 erneuerbare Energiequellen: ___, ___",
   "Nenne 2 nicht erneuerbare Energiequellen: ___, ___",
   "Warum sind erneuerbare Energien besser für das Klima? Schreibe einen Grund: ___",
   "Wie kann man zu Hause Energie sparen? Schreibe einen Tipp: ___",
   "Wie kann man Wasser sparen? Schreibe einen Tipp: ___",
   "Was bedeutet Artenschutz? Schreibe eine Erklärung: ___",
   "Nenne 2 Tiere, die unter Schutz stehen oder bedroht sind: ___, ___",
   "Warum ist Plastikmüll im Meer gefährlich? Schreibe einen Grund: ___",
   "Was kann man tun, statt mit dem Auto zur Schule zu fahren? Nenne 1 Möglichkeit: ___",
   "Wie nennt man Produkte, die aus der Region kommen und kurze Transportwege haben? ___ Produkte",
   "Warum sollte man Lebensmittel nicht wegwerfen? Schreibe einen Grund: ___"
  ],
  "structured": [
   {
    "title": "Aufgabe 1",
    "items": [
     {
      "parts": [
       "Was bedeutet Nachhaltigkeit? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "so leben, dass auch spätere Generationen gut leben können",
        "alt": [
         "Ressourcen schonen",
         "die Umwelt für die Zukunft bewahren",
         "nicht mehr verbrauchen als nachwächst"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 2",
    "items": [
     {
      "parts": [
       "Nenne 2 erneuerbare Energiequellen: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Sonne",
        "alt": [
         "Sonnenenergie",
         "Wind",
         "Windenergie",
         "Wasser",
         "Wasserkraft",
         "Biomasse"
        ]
       },
       {
        "answer": "Sonne",
        "alt": [
         "Sonnenenergie",
         "Wind",
         "Windenergie",
         "Wasser",
         "Wasserkraft",
         "Biomasse"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 3",
    "items": [
     {
      "parts": [
       "Nenne 2 nicht erneuerbare Energiequellen: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Kohle",
        "alt": [
         "Erdöl",
         "Erdgas",
         "Öl",
         "Gas"
        ]
       },
       {
        "answer": "Kohle",
        "alt": [
         "Erdöl",
         "Erdgas",
         "Öl",
         "Gas"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 4",
    "items": [
     {
      "parts": [
       "Warum sind erneuerbare Energien besser für das Klima? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil sie kein CO2 freisetzen",
        "alt": [
         "weil sie nicht aufgebraucht werden",
         "weil sie umweltfreundlicher sind",
         "weil sie weniger Abgase verursachen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 5",
    "items": [
     {
      "parts": [
       "Wie kann man zu Hause Energie sparen? Schreibe einen Tipp: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Licht ausschalten",
        "alt": [
         "Heizung herunterdrehen",
         "Geräte ausschalten",
         "Stoßlüften",
         "Stand-by vermeiden"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 6",
    "items": [
     {
      "parts": [
       "Wie kann man Wasser sparen? Schreibe einen Tipp: ",
       ""
      ],
      "blanks": [
       {
        "answer": "duschen statt baden",
        "alt": [
         "Hahn zudrehen",
         "Wasserhahn beim Zähneputzen zudrehen",
         "Regenwasser nutzen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 7",
    "items": [
     {
      "parts": [
       "Was bedeutet Artenschutz? Schreibe eine Erklärung: ",
       ""
      ],
      "blanks": [
       {
        "answer": "Tiere und Pflanzen schützen",
        "alt": [
         "bedrohte Arten schützen",
         "Schutz von Tieren und Pflanzen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 8",
    "items": [
     {
      "parts": [
       "Nenne 2 Tiere, die unter Schutz stehen oder bedroht sind: ",
       ", ",
       ""
      ],
      "blanks": [
       {
        "answer": "Luchs",
        "alt": [
         "Wolf",
         "Fischotter",
         "Biber",
         "Feldhamster",
         "Eisbär",
         "Panda",
         "Tiger"
        ]
       },
       {
        "answer": "Luchs",
        "alt": [
         "Wolf",
         "Fischotter",
         "Biber",
         "Feldhamster",
         "Eisbär",
         "Panda",
         "Tiger"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 9",
    "items": [
     {
      "parts": [
       "Warum ist Plastikmüll im Meer gefährlich? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil Tiere ihn fressen",
        "alt": [
         "weil Tiere sich darin verfangen",
         "weil er das Meer verschmutzt",
         "weil er lange bleibt"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 10",
    "items": [
     {
      "parts": [
       "Was kann man tun, statt mit dem Auto zur Schule zu fahren? Nenne 1 Möglichkeit: ",
       ""
      ],
      "blanks": [
       {
        "answer": "zu Fuß gehen",
        "alt": [
         "Fahrrad fahren",
         "Bus fahren",
         "mit dem Rad fahren",
         "laufen"
        ]
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 11",
    "items": [
     {
      "parts": [
       "Wie nennt man Produkte, die aus der Region kommen und kurze Transportwege haben? ",
       " Produkte"
      ],
      "blanks": [
       {
        "answer": "regionale"
       }
      ]
     }
    ]
   },
   {
    "title": "Aufgabe 12",
    "items": [
     {
      "parts": [
       "Warum sollte man Lebensmittel nicht wegwerfen? Schreibe einen Grund: ",
       ""
      ],
      "blanks": [
       {
        "answer": "weil dafür Ressourcen verbraucht wurden",
        "alt": [
         "weil es Verschwendung ist",
         "weil die Herstellung Energie braucht",
         "weil andere Menschen hungern"
        ]
       }
      ]
     }
    ]
   }
  ],
  "id": "ws-160"
 }
];
  function add() {
    var arr = window.LS_SHEETS;
    if (!arr || !arr.push) return false;
    if (arr.__lsNewSheetsAdded) return true;
    var have = {};
    arr.forEach(function (w) { have[w.id] = true; });
    NEW_SHEETS.forEach(function (src) {
      if (have[src.id]) return;
      var w = JSON.parse(JSON.stringify(src));
      var last = -1;
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].s === w.s && Number(arr[i].g) === Number(w.g)) last = i;
      }
      if (last < 0) arr.push(w); else arr.splice(last + 1, 0, w);
    });
    try { Object.defineProperty(arr, "__lsNewSheetsAdded", { value: true }); } catch (_) { arr.__lsNewSheetsAdded = true; }
    if (typeof window.LS_RENDER_SHEETS === "function") { try { window.LS_RENDER_SHEETS(); } catch (_) {} }
    return true;
  }
  if (!add()) {
    var n = 0;
    var t = setInterval(function () { if (add() || ++n > 100) clearInterval(t); }, 50);
  }
  window.LS_NEW_SHEETS = NEW_SHEETS;
})();
