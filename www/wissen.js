/* LernSchatz – Deutsch-Wissen (v6): Grammatik-Nachschlagewerk Klasse 1–4, kostenlos für alle.
   Inhalt auf Deutsch, angelehnt an LehrplanPLUS Grundschule Bayern (Deutsch, Lernbereich 4
   "Sprachgebrauch und Sprache untersuchen und reflektieren", 1/2 und 3/4) und die
   KMK-Bildungsstandards Primarbereich Deutsch. Eigenständig: ändert keine bestehende Logik. */
(function () {
  "use strict";

  var CSS = [
    "#p-wissen{direction:ltr;text-align:left}",
    ".wz-head{background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;border-radius:16px;padding:14px 16px;margin-bottom:12px}",
    ".wz-head h2{margin:0 0 4px;font-size:1.35rem}",
    ".wz-head p{margin:0;font-size:.92rem;opacity:.95}",
    ".wz-grades{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}",
    ".wz-grades button{flex:1 1 0;min-width:70px;min-height:48px;border:2px solid #99f6e4;border-radius:14px;background:#fff;color:#0f766e;font-weight:800;font-size:1rem;cursor:pointer}",
    ".wz-grades button.on{background:#0f766e;border-color:#0f766e;color:#fff}",
    ".wz-sum{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;margin-bottom:12px;overflow-x:auto}",
    ".wz-sum h3{margin:2px 0 8px;font-size:1.05rem;color:#0f766e}",
    ".wz-sum table{width:100%;border-collapse:collapse;font-size:.92rem}",
    ".wz-sum th,.wz-sum td{border-bottom:1px solid #e2e8f0;padding:6px 6px;text-align:left;vertical-align:top}",
    ".wz-sum th{background:#f0fdfa;color:#0f766e}",
    ".wz-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;margin-bottom:10px;overflow:hidden}",
    ".wz-card>summary{list-style:none;cursor:pointer;padding:14px;font-weight:800;font-size:1.05rem;color:#0f172a;display:flex;align-items:center;gap:10px;min-height:52px}",
    ".wz-card>summary::-webkit-details-marker{display:none}",
    ".wz-card>summary .wz-n{flex:0 0 auto;width:30px;height:30px;border-radius:50%;background:#ccfbf1;color:#0f766e;display:inline-flex;align-items:center;justify-content:center;font-size:.9rem}",
    ".wz-card>summary .wz-t{flex:1 1 auto}",
    ".wz-card>summary .wz-a{flex:0 0 auto;color:#0f766e;transition:transform .2s}",
    ".wz-card[open]>summary{background:#f0fdfa}",
    ".wz-card[open]>summary .wz-a{transform:rotate(90deg)}",
    ".wz-body{padding:4px 14px 14px;line-height:1.5;font-size:1rem}",
    ".wz-body p{margin:8px 0}",
    ".wz-tip{background:#fef3c7;border-radius:10px;padding:8px 10px;margin:8px 0}",
    ".wz-ex{margin:6px 0 0;padding-left:22px}",
    ".wz-ex li{margin:4px 0}",
    ".wz-lbl{font-weight:800;color:#0f766e}",
    "#p-wissen mark{background:#fde68a;color:#0f172a;border-radius:4px;padding:0 3px;font-weight:700}",
    ".wz-note{font-size:.8rem;color:#64748b;margin:10px 2px}",
    ".wz-pr{background:#fff;border:2px solid #99f6e4;border-radius:16px;padding:14px;margin:14px 0 8px}",
    ".wz-pr h3{margin:0 0 4px;color:#0f766e;font-size:1.15rem}",
    ".wz-pr .wz-pr-sub{margin:0 0 10px;color:#475569;font-size:.92rem}",
    ".wz-pr-top{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}",
    ".wz-pr-score{font-weight:800;color:#0f766e;background:#f0fdfa;border-radius:999px;padding:6px 10px}",
    ".wz-pr-q{font-size:1.12rem;font-weight:800;color:#0f172a;margin:8px 0 12px;line-height:1.4}",
    ".wz-pr-opts{display:grid;grid-template-columns:1fr;gap:8px}",
    ".wz-pr-opts button{min-height:48px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;color:#0f172a;font-weight:700;font-size:1rem;text-align:left;padding:10px 12px;cursor:pointer}",
    ".wz-pr-opts button.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}",
    ".wz-pr-opts button.bad{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}",
    ".wz-pr-fb{margin:10px 0 0;padding:8px 10px;border-radius:10px;font-weight:700}",
    ".wz-pr-fb.ok{background:#dcfce7;color:#14532d}",
    ".wz-pr-fb.bad{background:#fee2e2;color:#7f1d1d}",
    ".wz-pr-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}",
    ".wz-pr-actions button{min-height:48px;border:0;border-radius:14px;background:#0f766e;color:#fff;font-weight:800;font-size:1rem;padding:10px 14px;cursor:pointer}",
    ".wz-pr-actions button.sec{background:#fff;color:#0f766e;border:2px solid #0f766e}",
    ".wz-pr-miss{background:#f8fafc;border:1px dashed #94a3b8;border-radius:14px;padding:12px;margin-top:12px;color:#475569}"
  ].join("\n");

  /* Einträge: [Name, Definition, So erkennst du es, [Beispiele mit [[Hervorhebung]]]] */
  var DATA = {
    1: {
      sum: [
        ["Buchstabe / Laut", "Wie klingt es?", "M wie in <mark>M</mark>ama"],
        ["Silbe", "Wie klatsche ich das Wort?", "<mark>Ba-na-ne</mark>"],
        ["Nomen (Namenwort)", "Wer oder was?", "der <mark>Hund</mark>"],
        ["Artikel (Begleiter)", "der, die oder das?", "<mark>die</mark> Katze"],
        ["Satz", "Wo ist das Ende?", "Ich lese<mark>.</mark>"]
      ],
      items: [
        ["Buchstaben und Laute (Selbstlaute und Mitlaute)",
          "Buchstaben sind die Zeichen, mit denen wir schreiben. Wenn wir einen Buchstaben aussprechen, hören wir einen Laut. Die Selbstlaute (Vokale) kann man lange singen. Die Mitlaute (Konsonanten) spricht man zusammen mit einem Selbstlaut.",
          "Kannst du den Laut lange singen, wie aaaa? Dann ist es ein Selbstlaut. A, E, I, O, U und die Umlaute Ä, Ö, Ü sind Selbstlaute. Alle anderen Buchstaben sind Mitlaute.",
          ["<mark>A</mark>, <mark>E</mark>, <mark>I</mark>, <mark>O</mark>, <mark>U</mark> sind Selbstlaute.",
           "<mark>Ä</mark>, <mark>Ö</mark> und <mark>Ü</mark> sind auch Selbstlaute.",
           "<mark>M</mark>, <mark>B</mark>, <mark>S</mark> und <mark>T</mark> sind Mitlaute.",
           "Im Wort <mark>O</mark>m<mark>a</mark> sind O und a Selbstlaute, m ist ein Mitlaut."]],
        ["Silben",
          "Wörter bestehen aus Silben. Eine Silbe ist ein Stück vom Wort, das man zusammen ausspricht. In jeder Silbe ist ein Selbstlaut.",
          "Sprich das Wort langsam und klatsche bei jedem Stück. So viele Klatscher, so viele Silben.",
          ["<mark>O-ma</mark> hat 2 Silben.",
           "<mark>Ba-na-ne</mark> hat 3 Silben.",
           "<mark>Ball</mark> hat 1 Silbe.",
           "<mark>Schmet-ter-ling</mark> hat 3 Silben."]],
        ["Nomen (Namenwörter)",
          "Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge. Auch Gefühle wie Freude können Nomen sein. Nomen schreibt man immer groß.",
          "Kannst du der, die oder das davorsetzen? Dann ist es ein Nomen und wird großgeschrieben.",
          ["<mark>der Hund</mark>",
           "<mark>die Blume</mark>",
           "<mark>das Kind</mark>",
           "<mark>die Mama</mark>",
           "Ich habe <mark>Freude</mark>."]],
        ["Artikel (Begleiter): der, die, das",
          "Artikel sind kleine Wörter, die vor einem Nomen stehen. Man nennt sie auch Begleiter. Es gibt drei Artikel: der, die und das.",
          "Sprich das Nomen mit seinem Begleiter: der Tisch, die Lampe, das Bett. Lerne jedes Nomen zusammen mit seinem Artikel.",
          ["<mark>der</mark> Ball",
           "<mark>die</mark> Sonne",
           "<mark>das</mark> Haus",
           "<mark>der</mark> Apfel, <mark>die</mark> Birne, <mark>das</mark> Brot"]],
        ["Satz und Satzzeichen (der Punkt)",
          "Ein Satz sagt etwas und ergibt einen Sinn. Ein Satz beginnt mit einem großen Buchstaben. Am Ende eines Satzes, der etwas erzählt, steht ein Punkt.",
          "Lies den Satz laut. Klingt er fertig und erzählt er etwas? Dann gehört ein Punkt ans Ende.",
          ["<mark>I</mark>ch spiele<mark>.</mark>",
           "<mark>D</mark>er Hund bellt<mark>.</mark>",
           "<mark>W</mark>ir lesen ein Buch<mark>.</mark>",
           "<mark>D</mark>ie Sonne scheint<mark>.</mark>"]]
      ]
    },
    2: {
      sum: [
        ["Nomen (Namenwort)", "Wer oder was?", "die <mark>Katze</mark>"],
        ["Artikel (Begleiter)", "der, die, das / ein, eine?", "<mark>ein</mark> Ball"],
        ["Verb (Tunwort)", "Was tut jemand?", "Das Kind <mark>lacht</mark>."],
        ["Adjektiv (Wiewort)", "Wie ist etwas?", "Der Ball ist <mark>rund</mark>."],
        ["Satzarten", "Punkt, Frage- oder Ausrufezeichen?", "Kommst du<mark>?</mark>"]
      ],
      items: [
        ["Nomen: Einzahl und Mehrzahl",
          "Ein Nomen kann in der Einzahl stehen, wenn es um eines geht. Es kann in der Mehrzahl stehen, wenn es um mehrere geht. In der Mehrzahl verändert sich das Nomen oft.",
          "Setze ein Zahlwort davor: ein Hund – viele Hunde. In der Mehrzahl heißt der Artikel immer „die“.",
          ["der Hund – die <mark>Hunde</mark>",
           "die Blume – die <mark>Blumen</mark>",
           "das Kind – die <mark>Kinder</mark>",
           "der Baum – die <mark>Bäume</mark>",
           "das Auto – die <mark>Autos</mark>"]],
        ["Bestimmter und unbestimmter Artikel",
          "Die bestimmten Artikel sind der, die und das. Sie meinen etwas Bestimmtes. Die unbestimmten Artikel sind ein, eine und ein. Sie meinen irgendein Ding.",
          "Meinst du ein ganz bestimmtes Ding? Dann passt der, die oder das. Meinst du irgendeines? Dann passt ein oder eine.",
          ["<mark>Der</mark> Hund bellt. (ein bestimmter Hund)",
           "<mark>Ein</mark> Hund bellt. (irgendein Hund)",
           "<mark>Die</mark> Katze schläft. – <mark>Eine</mark> Katze schläft.",
           "<mark>Das</mark> Buch liegt hier. – <mark>Ein</mark> Buch liegt hier."]],
        ["Verben (Tunwörter)",
          "Verben sagen, was jemand tut oder was geschieht. Man nennt sie auch Tunwörter. Die Grundform ist die Form, die im Wörterbuch steht, zum Beispiel „spielen“.",
          "Frage: Was tut jemand? Viele Verben enden in der Grundform auf -en.",
          ["<mark>laufen</mark>",
           "<mark>lesen</mark>",
           "<mark>spielen</mark>",
           "<mark>schlafen</mark>",
           "Die Kinder <mark>lachen</mark>."]],
        ["Adjektive (Wiewörter)",
          "Adjektive beschreiben, wie jemand oder etwas ist. Man nennt sie auch Wiewörter. Mit Adjektiven kannst du genauer erzählen.",
          "Frage: Wie ist etwas? Zum Beispiel: Wie ist der Apfel? Er ist rot und süß.",
          ["Der Apfel ist <mark>rot</mark>.",
           "Die Maus ist <mark>klein</mark>.",
           "Der Elefant ist <mark>groß</mark>.",
           "Das Eis ist <mark>kalt</mark>.",
           "Das ist ein <mark>schnelles</mark> Auto."]],
        ["Satzarten: Aussagesatz, Fragesatz, Ausrufesatz",
          "Es gibt verschiedene Satzarten. Ein Aussagesatz erzählt etwas und endet mit einem Punkt. Ein Fragesatz fragt etwas und endet mit einem Fragezeichen. Ein Ausrufesatz ruft etwas aus und endet mit einem Ausrufezeichen.",
          "Hör auf deine Stimme: Geht sie am Ende nach oben, fragst du. Rufst du laut oder befiehlst du etwas, ist es ein Ausruf.",
          ["Aussagesatz: Ich gehe nach Hause<mark>.</mark>",
           "Fragesatz: Gehst du nach Hause<mark>?</mark>",
           "Fragesatz: Wie heißt du<mark>?</mark>",
           "Ausrufesatz: Pass auf<mark>!</mark>",
           "Ausrufesatz: Wie schön das ist<mark>!</mark>"]],
        ["Wortfamilien und Wortstamm",
          "Wörter, die zusammengehören und einen gemeinsamen Wortstamm haben, bilden eine Wortfamilie. Der Wortstamm ist der Teil, der in allen diesen Wörtern steckt.",
          "Suche den Teil, der in allen Wörtern gleich bleibt. Manchmal ändert sich dabei ein Buchstabe, zum Beispiel a zu ä.",
          ["fahren, <mark>Fahr</mark>rad, <mark>fahr</mark>bar, Ab<mark>fahrt</mark>",
           "spielen, <mark>Spiel</mark>, <mark>Spiel</mark>platz, ver<mark>spiel</mark>t",
           "Haus, <mark>Häus</mark>er, <mark>Haus</mark>tür",
           "lesen, <mark>Les</mark>er, vor<mark>les</mark>en"]],
        ["Alphabet und ABC-Ordnung",
          "Das Alphabet ist die feste Reihenfolge aller Buchstaben von A bis Z. Nach dem Alphabet ordnet man Wörter, zum Beispiel in einem Wörterbuch.",
          "Schau auf den ersten Buchstaben. Sind die ersten Buchstaben gleich, schaust du auf den zweiten, dann auf den dritten.",
          ["A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
           "<mark>A</mark>ffe, <mark>B</mark>all, <mark>C</mark>omputer, <mark>D</mark>rache",
           "Ba<mark>ll</mark> steht vor Ba<mark>n</mark>ane, weil l vor n kommt.",
           "<mark>H</mark>und, <mark>K</mark>atze, <mark>M</mark>aus, <mark>P</mark>ferd"]]
      ]
    },
    3: {
      sum: [
        ["Nomen (Namenwort)", "Wer oder was?", "der <mark>Hund</mark>"],
        ["Verb (Tunwort)", "Was tut jemand?", "Er <mark>läuft</mark>."],
        ["Adjektiv (Wiewort)", "Wie ist etwas?", "<mark>schnell</mark>"],
        ["Pronomen (Fürwort)", "Wer? (statt des Nomens)", "<mark>er</mark>, <mark>sie</mark>"],
        ["Subjekt", "Wer oder was tut etwas?", "<mark>Der Hund</mark> bellt."],
        ["Prädikat (Satzkern)", "Was tut das Subjekt?", "Der Hund <mark>bellt</mark>."]
      ],
      items: [
        ["Pronomen (Fürwörter)",
          "Pronomen stehen für ein Nomen. Man nennt sie auch Fürwörter. So musst du ein Nomen nicht immer wiederholen. Die Personalpronomen sind ich, du, er, sie, es, wir, ihr, sie.",
          "Ersetze das Nomen durch ein kurzes Wort wie er, sie oder es. Dieses Wort ist ein Pronomen.",
          ["Der Hund bellt. – <mark>Er</mark> bellt.",
           "Die Katze schläft. – <mark>Sie</mark> schläft.",
           "Das Kind lacht. – <mark>Es</mark> lacht.",
           "Lena und ich spielen. – <mark>Wir</mark> spielen.",
           "Tom, hast <mark>du</mark> Zeit?"]],
        ["Verben: Personalformen",
          "Ein Verb verändert sich, je nachdem, wer etwas tut. Diese Formen heißen Personalformen. Man sagt auch: Das Verb wird gebeugt.",
          "Setze ich, du, er, wir, ihr, sie vor das Verb und sprich die Form: ich spiele, du spielst, er spielt.",
          ["ich <mark>spiele</mark>",
           "du <mark>spielst</mark>",
           "er, sie, es <mark>spielt</mark>",
           "wir <mark>spielen</mark>",
           "ihr <mark>spielt</mark>, sie <mark>spielen</mark>"]],
        ["Zeitformen: Präsens und Präteritum",
          "Das Präsens ist die Gegenwart. Es sagt, was jetzt geschieht. Das Präteritum ist eine Vergangenheit. Es sagt, was früher geschah. Das Präteritum benutzt man oft beim Erzählen.",
          "Frage: Passiert es jetzt oder ist es schon vorbei? Im Präteritum steht oft ein -te am Ende, zum Beispiel „spielte“. Manche Verben ändern ihren Selbstlaut, zum Beispiel „ging“.",
          ["Präsens: Ich <mark>spiele</mark> Fußball.",
           "Präteritum: Ich <mark>spielte</mark> Fußball.",
           "Präsens: Sie <mark>geht</mark> zur Schule.",
           "Präteritum: Sie <mark>ging</mark> zur Schule.",
           "Präsens: Wir <mark>sind</mark> müde. – Präteritum: Wir <mark>waren</mark> müde."]],
        ["Adjektive steigern (Vergleichsstufen)",
          "Adjektive kann man steigern, wenn man Dinge vergleicht. Es gibt drei Stufen: die Grundstufe, die Höherstufe (Komparativ) und die Höchststufe (Superlativ).",
          "Vergleiche: schnell – schneller – am schnellsten. In der Höherstufe kommt oft -er dazu, in der Höchststufe „am“ und -sten.",
          ["<mark>schnell</mark> – <mark>schneller</mark> – <mark>am schnellsten</mark>",
           "<mark>klein</mark> – <mark>kleiner</mark> – <mark>am kleinsten</mark>",
           "<mark>groß</mark> – <mark>größer</mark> – <mark>am größten</mark>",
           "<mark>gut</mark> – <mark>besser</mark> – <mark>am besten</mark>",
           "Der Gepard ist <mark>schneller</mark> als der Hund."]],
        ["Zusammengesetzte Nomen",
          "Ein zusammengesetztes Nomen besteht aus zwei oder mehr Wörtern. Das letzte Wort bestimmt den Artikel und die Wortart. Das letzte Wort ist immer ein Nomen.",
          "Zerlege das Wort in seine Teile. Frage beim letzten Teil: der, die oder das? Dieser Artikel gilt für das ganze Wort.",
          ["der Apfel + der Baum = <mark>der Apfelbaum</mark>",
           "das Haus + die Tür = <mark>die Haustür</mark>",
           "fahren + das Rad = <mark>das Fahrrad</mark>",
           "die Schule + der Hof = <mark>der Schulhof</mark>",
           "die Hand + der Schuh = <mark>der Handschuh</mark>"]],
        ["Wortfeld",
          "Ein Wortfeld ist eine Gruppe von Wörtern, die etwas Ähnliches bedeuten. Mit Wörtern aus einem Wortfeld kannst du genauer und abwechslungsreicher schreiben.",
          "Suche Wörter, die fast dasselbe tun oder meinen. Zum Beispiel für „gehen“: laufen, rennen, schleichen.",
          ["Wortfeld <mark>gehen</mark>: laufen, rennen, schleichen, hüpfen, wandern",
           "Wortfeld <mark>sagen</mark>: rufen, flüstern, fragen, antworten",
           "Wortfeld <mark>sehen</mark>: schauen, beobachten, blicken",
           "Wortfeld <mark>lachen</mark>: kichern, grinsen, schmunzeln"]],
        ["Satzglieder: Subjekt und Prädikat",
          "Ein Satz besteht aus Satzgliedern. Das Subjekt sagt, wer oder was etwas tut. Das Prädikat sagt, was geschieht. Das Prädikat ist der Kern des Satzes und ist immer ein Verb.",
          "Frage nach dem Subjekt: Wer oder was? Frage nach dem Prädikat: Was tut das Subjekt? Wenn du ein Satzglied umstellst, wandert es immer ganz.",
          ["<mark>Der Hund</mark> <u>bellt</u>.",
           "<mark>Die Kinder</mark> <u>spielen</u> im Garten.",
           "<mark>Meine Schwester</mark> <u>liest</u> ein Buch.",
           "Im Garten <u>spielen</u> <mark>die Kinder</mark>.",
           "<mark>Es</mark> <u>regnet</u>."]],
        ["Wörtliche Rede",
          "Wenn man genau aufschreibt, was jemand sagt, ist das die wörtliche Rede. Die wörtliche Rede steht in Anführungszeichen. Der Redebegleitsatz sagt, wer spricht.",
          "Vor der wörtlichen Rede steht nach dem Redebegleitsatz ein Doppelpunkt. Steht der Redebegleitsatz danach, steht nach der wörtlichen Rede ein Komma.",
          ["Tom sagt<mark>:</mark> <mark>„</mark>Ich komme gleich.<mark>“</mark>",
           "<mark>„</mark>Ich komme gleich<mark>“</mark><mark>,</mark> sagt Tom.",
           "Mama fragt<mark>:</mark> <mark>„</mark>Hast du Hunger?<mark>“</mark>",
           "<mark>„</mark>Pass auf!<mark>“</mark><mark>,</mark> ruft der Lehrer."]]
      ]
    },
    4: {
      sum: [
        ["Nominativ (1. Fall)", "Wer oder was?", "<mark>Der Hund</mark> schläft."],
        ["Genitiv (2. Fall)", "Wessen?", "das Haus <mark>des Lehrers</mark>"],
        ["Dativ (3. Fall)", "Wem?", "Ich helfe <mark>dem Kind</mark>."],
        ["Akkusativ (4. Fall)", "Wen oder was?", "Ich sehe <mark>den Hund</mark>."],
        ["Präposition (Verhältniswort)", "Wo? Wohin? Wann?", "<mark>auf</mark> dem Tisch"],
        ["Konjunktion (Bindewort)", "Was verbindet?", "Tee <mark>oder</mark> Saft"]
      ],
      items: [
        ["Zeitformen: Perfekt und Futur",
          "Das Perfekt ist eine Vergangenheit. Man benutzt es meistens beim Sprechen. Es wird mit haben oder sein und dem Partizip gebildet. Das Futur ist die Zukunft. Es wird mit werden und der Grundform gebildet.",
          "Perfekt: Hast du etwas getan? Dann steht oft „habe“ oder „bin“ im Satz und das Verb endet auf -t oder -en. Futur: Passiert es erst später? Dann steht „werde“ im Satz.",
          ["Perfekt: Ich <mark>habe</mark> Fußball <mark>gespielt</mark>.",
           "Perfekt: Wir <mark>sind</mark> nach Hause <mark>gegangen</mark>.",
           "Perfekt: Sie <mark>hat</mark> ein Buch <mark>gelesen</mark>.",
           "Futur: Ich <mark>werde</mark> morgen <mark>schwimmen</mark>.",
           "Futur: Es <mark>wird</mark> bald <mark>regnen</mark>."]],
        ["Die vier Fälle: Nominativ, Genitiv, Dativ, Akkusativ",
          "Nomen und ihre Artikel verändern sich, je nachdem, welche Aufgabe sie im Satz haben. Diese Formen heißen Fälle. Es gibt vier Fälle: Nominativ, Genitiv, Dativ und Akkusativ.",
          "Frage nach dem Fall: Nominativ – Wer oder was? Genitiv – Wessen? Dativ – Wem? Akkusativ – Wen oder was?",
          ["Nominativ: <mark>Der Hund</mark> schläft.",
           "Genitiv: Das ist das Haus <mark>des Lehrers</mark>.",
           "Dativ: Ich helfe <mark>dem Kind</mark>.",
           "Akkusativ: Ich sehe <mark>den Hund</mark>.",
           "der Mann – des Mannes – dem Mann – den Mann"]],
        ["Präpositionen (Verhältniswörter)",
          "Präpositionen sind kleine Wörter, die ein Verhältnis zeigen, zum Beispiel einen Ort, eine Richtung oder eine Zeit. Man nennt sie auch Verhältniswörter. Nach einer Präposition steht das Nomen in einem bestimmten Fall.",
          "Präpositionen stehen meist vor einem Nomen oder Pronomen: auf dem Tisch, in der Schule, nach dem Essen.",
          ["Das Buch liegt <mark>auf</mark> dem Tisch.",
           "Wir gehen <mark>in</mark> die Schule.",
           "Die Katze sitzt <mark>unter</mark> dem Stuhl.",
           "<mark>Nach</mark> dem Essen gehen wir hinaus.",
           "Ich komme <mark>mit</mark> meinem Freund."]],
        ["Konjunktionen (Bindewörter)",
          "Konjunktionen verbinden Wörter oder Sätze miteinander. Man nennt sie auch Bindewörter. So kannst du dich genauer ausdrücken.",
          "Suche das Wort, das zwei Teile verbindet, zum Beispiel und, oder, aber, weil, denn, dass.",
          ["Ich mag Tee <mark>oder</mark> Saft.",
           "Wir spielen draußen, <mark>weil</mark> die Sonne scheint.",
           "Tom liest <mark>und</mark> Lena malt.",
           "Ich möchte kommen, <mark>aber</mark> ich habe keine Zeit.",
           "Es ist kalt, <mark>denn</mark> es schneit."]],
        ["Objekte: Akkusativobjekt und Dativobjekt",
          "Objekte sind Satzergänzungen. Sie ergänzen das Prädikat. Das Akkusativobjekt steht im Akkusativ. Das Dativobjekt steht im Dativ.",
          "Frage nach dem Akkusativobjekt: Wen oder was? Frage nach dem Dativobjekt: Wem?",
          ["Ich sehe <mark>den Hund</mark>. (Akkusativobjekt)",
           "Lena liest <mark>ein Buch</mark>. (Akkusativobjekt)",
           "Ich helfe <mark>meiner Mutter</mark>. (Dativobjekt)",
           "Der Lehrer gibt <mark>dem Kind</mark> <mark>ein Heft</mark>. (Dativobjekt und Akkusativobjekt)",
           "Wir danken <mark>der Oma</mark>. (Dativobjekt)"]],
        ["Ortsangaben und Zeitangaben",
          "Ortsangaben sagen, wo oder wohin etwas geschieht. Zeitangaben sagen, wann oder wie lange etwas geschieht. Orts- und Zeitangaben sind Satzglieder.",
          "Frage nach der Ortsangabe: Wo? Wohin? Woher? Frage nach der Zeitangabe: Wann? Wie lange?",
          ["Wir spielen <mark>im Garten</mark>. (Wo?)",
           "Ich gehe <mark>zur Schule</mark>. (Wohin?)",
           "<mark>Morgen</mark> fahren wir weg. (Wann?)",
           "Wir warten <mark>eine Stunde</mark>. (Wie lange?)",
           "<mark>Am Abend</mark> lese ich <mark>im Bett</mark>."]],
        ["Wortbausteine: Wortstamm, Vorsilbe, Nachsilbe",
          "Wörter bestehen aus Wortbausteinen: dem Wortstamm, Vorsilben und Nachsilben. Vorsilben stehen vor dem Wortstamm, Nachsilben stehen dahinter. Wortbausteine können die Bedeutung und die Wortart verändern.",
          "Zerlege das Wort: un-auf-merk-sam. Vorsilben sind zum Beispiel un-, ver-, vor-, er-. Nachsilben sind zum Beispiel -ung, -heit, -keit, -lich, -ig.",
          ["<mark>un</mark>-aufmerksam",
           "verlernen – <mark>er</mark>lernen",
           "klug – Klug<mark>heit</mark>",
           "freund<mark>lich</mark>, freud<mark>ig</mark>, die Üb<mark>ung</mark>",
           "<mark>vor</mark>lesen, <mark>ver</mark>kaufen"]],
        ["das oder dass?",
          "„Das“ mit einem s ist ein Artikel oder ein Pronomen. „Dass“ mit ss ist eine Konjunktion und verbindet Sätze.",
          "Kannst du „das“ durch „dieses“, „jenes“ oder „welches“ ersetzen? Dann schreibst du das mit einem s. Geht das nicht, schreibst du dass mit ss.",
          ["<mark>Das</mark> Buch ist spannend. (dieses Buch)",
           "<mark>Das</mark> gefällt mir. (dieses)",
           "Ich weiß, <mark>dass</mark> du kommst.",
           "Schön, <mark>dass</mark> du da bist.",
           "Ich hoffe, <mark>dass</mark> <mark>das</mark> Wetter gut wird."]]
      ]
    }
  };

  var LABELS = { de: "Wissen", en: "Knowledge", fr: "Savoir", ro: "Cunoștințe", tr: "Bilgi", pl: "Wiedza", ru: "Знания", ar: "المعرفة", it: "Sapere", es: "Saber", uk: "Знання", fa: "دانش", sr: "Znanje" };

  var grade = 1;
  try { var gv = Number(localStorage.getItem("ls_spiele_grade") || localStorage.getItem("ls_free_grade_v1")); if (gv >= 1 && gv <= 4) grade = gv; } catch (_) {}
  var SUBJ_ORDER = ["Mathe", "Deutsch", "Englisch", "HSU"];
  var subj = "Deutsch";
  /* Knowledge currently holds German grammar only; other subjects show a friendly note. */
  var EMPTY = {
    de: "Für {s} gibt es hier noch keine Wissens-Karten. Wähle Deutsch, um die Grammatik nachzuschlagen.",
    en: "There are no Knowledge cards for {s} yet. Choose German to look up grammar.",
    fr: "Pas encore de fiches Savoir pour {s}. Choisis Allemand pour consulter la grammaire.",
    ro: "Încă nu există fișe de cunoștințe pentru {s}. Alege Germana pentru a consulta gramatica.",
    tr: "{s} için henüz bilgi kartı yok. Dil bilgisini görmek için Almanca seç.",
    pl: "Nie ma jeszcze kart wiedzy dla {s}. Wybierz Niemiecki, aby sprawdzić gramatykę.",
    ru: "Для предмета «{s}» пока нет карточек знаний. Выбери Немецкий, чтобы открыть грамматику.",
    ar: "لا توجد بطاقات معرفة لمادة {s} بعد. اختر الألمانية للاطلاع على القواعد.",
    it: "Non ci sono ancora schede Sapere per {s}. Scegli Tedesco per consultare la grammatica.",
    es: "Todavía no hay tarjetas de Saber para {s}. Elige Alemán para consultar la gramática.",
    uk: "Для предмета «{s}» поки немає карток знань. Обери Німецьку, щоб переглянути граматику.",
    fa: "هنوز کارت دانشی برای {s} وجود ندارد. برای دیدن دستور زبان، آلمانی را انتخاب کن.",
    sr: "Još nema kartica znanja za {s}. Izaberi Nemački da pogledaš gramatiku."
  };
  function extObj() { try { return (window.LSExt && window.LSExt()) || {}; } catch (_) { return {}; } }
  function subjLabel(sj) { var i = SUBJ_ORDER.indexOf(sj); var e = extObj(); return (i >= 0 && e.subjects && e.subjects[i]) ? e.subjects[i] : sj; }
  function gradeLabel(g) { var e = extObj(); return e.grade ? e.grade.replace("{k}", g) : "Klasse " + g; }
  function escAttr(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function renderSelector() {
    var fs = document.getElementById("fWzSubj");
    var fg = document.getElementById("fWzGrade");
    if (fs) fs.innerHTML = SUBJ_ORDER.map(function (sj) {
      return '<button type="button" class="chip ' + (subj === sj ? "active" : "") + '" data-ws="' + sj + '" aria-pressed="' + (subj === sj) + '"><img src="img/fluffy/test-subj-' + sj.toLowerCase() + '.webp" alt=""><span class="ls-chip-lbl">' + escAttr(subjLabel(sj)) + "</span></button>";
    }).join("");
    if (fg) fg.innerHTML = [1, 2, 3, 4].map(function (g) {
      return '<button type="button" class="chip ' + (grade === g ? "active" : "") + '" data-wg="' + g + '" aria-pressed="' + (grade === g) + '"><img src="img/fluffy/test-grade-' + g + '.webp" alt=""><span class="ls-chip-lbl">' + escAttr(gradeLabel(g)) + "</span></button>";
    }).join("");
  }
  function syncGrade(g) {
    try { localStorage.setItem("ls_spiele_grade", String(g)); localStorage.setItem("ls_free_grade_v1", String(g)); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent("lernschatz:gradechange", { detail: { grade: g } })); } catch (_) {}
  }

  function lang() {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || (navigator.language || "de").slice(0, 2); } catch (_) {}
    return LABELS[l] ? l : "de";
  }
  function label() {
    var b = document.querySelector('.nav button[data-t="wissen"]');
    if (!b) return;
    var txt = LABELS[lang()];
    try { var ext = window.LSExt && window.LSExt(); if (ext && ext.navWissen) txt = ext.navWissen; } catch (_) {}
    b.textContent = "💡 " + txt;
  }
  function ex(s) { return s.replace(/\[\[/g, "<mark>").replace(/\]\]/g, "</mark>"); }


  var PR = {
    de: { title: "Üben / Practice", sub: "125+ Aufgaben · 500+ pro Fach", score: "Punkte", next: "Weiter", nextSet: "Nächste 10 Aufgaben", again: "Neue 10 Aufgaben", ok: "Richtig!", bad: "Leider falsch.", answer: "Richtige Antwort", hint: "Tipp", qof: "Aufgabe", done: "Dieser Satz ist geschafft.", loading: "Übungen werden geladen …", missing: "Die Übungen sind gerade nicht verfügbar.", start: "Üben starten" },
    en: { title: "Üben / Practice", sub: "125+ tasks · 500+ per subject", score: "Score", next: "Next", nextSet: "Next 10 tasks", again: "New 10 tasks", ok: "Correct!", bad: "Not quite.", answer: "Correct answer", hint: "Hint", qof: "Task", done: "This set is finished.", loading: "Loading exercises …", missing: "Exercises are not available right now.", start: "Start practice" },
    ro: { title: "Üben / Practice", sub: "125+ exerciții · 500+ pe materie", score: "Puncte", next: "Mai departe", nextSet: "Următoarele 10 exerciții", again: "Alte 10 exerciții", ok: "Corect!", bad: "Nu e corect.", answer: "Răspunsul corect", hint: "Indiciu", qof: "Exercițiul", done: "Setul acesta s-a terminat.", loading: "Se încarcă exercițiile …", missing: "Exercițiile nu sunt disponibile acum.", start: "Începe exersarea" },
    fr: { title: "Üben / Practice", sub: "125+ exercices · 500+ par matière", score: "Points", next: "Suivant", nextSet: "10 exercices suivants", again: "10 nouveaux exercices", ok: "Correct !", bad: "Pas tout à fait.", answer: "Bonne réponse", hint: "Indice", qof: "Exercice", done: "Cette série est terminée.", loading: "Chargement des exercices …", missing: "Les exercices ne sont pas disponibles pour le moment.", start: "Commencer" },
    tr: { title: "Üben / Practice", sub: "125+ görev · ders başına 500+", score: "Puan", next: "İleri", nextSet: "Sonraki 10 görev", again: "Yeni 10 görev", ok: "Doğru!", bad: "Yanlış.", answer: "Doğru cevap", hint: "İpucu", qof: "Görev", done: "Bu set bitti.", loading: "Alıştırmalar yükleniyor …", missing: "Alıştırmalar şu anda yok.", start: "Alıştırmaya başla" },
    pl: { title: "Üben / Practice", sub: "125+ zadań · 500+ na przedmiot", score: "Punkty", next: "Dalej", nextSet: "Następne 10 zadań", again: "Nowe 10 zadań", ok: "Dobrze!", bad: "Niestety źle.", answer: "Poprawna odpowiedź", hint: "Wskazówka", qof: "Zadanie", done: "Ten zestaw jest skończony.", loading: "Ładowanie ćwiczeń …", missing: "Ćwiczenia są teraz niedostępne.", start: "Zacznij ćwiczyć" },
    ru: { title: "Üben / Practice", sub: "125+ заданий · 500+ на предмет", score: "Очки", next: "Дальше", nextSet: "Следующие 10 заданий", again: "Новые 10 заданий", ok: "Верно!", bad: "Неверно.", answer: "Правильный ответ", hint: "Подсказка", qof: "Задание", done: "Этот набор закончен.", loading: "Задания загружаются …", missing: "Задания сейчас недоступны.", start: "Начать" },
    ar: { title: "Üben / Practice", sub: "125+ مهمة · 500+ لكل مادة", score: "النقاط", next: "التالي", nextSet: "المهام العشر التالية", again: "10 مهام جديدة", ok: "صحيح!", bad: "غير صحيح.", answer: "الإجابة الصحيحة", hint: "تلميح", qof: "مهمة", done: "انتهت هذه المجموعة.", loading: "جارٍ تحميل التمارين …", missing: "التمارين غير متاحة الآن.", start: "ابدأ التمرين" },
    it: { title: "Üben / Practice", sub: "125+ esercizi · 500+ per materia", score: "Punti", next: "Avanti", nextSet: "Prossimi 10 esercizi", again: "Nuovi 10 esercizi", ok: "Giusto!", bad: "Non è giusto.", answer: "Risposta corretta", hint: "Suggerimento", qof: "Esercizio", done: "Questa serie è finita.", loading: "Caricamento esercizi …", missing: "Gli esercizi non sono disponibili ora.", start: "Inizia" },
    es: { title: "Üben / Practice", sub: "125+ ejercicios · 500+ por materia", score: "Puntos", next: "Siguiente", nextSet: "Siguientes 10 ejercicios", again: "Nuevos 10 ejercicios", ok: "¡Correcto!", bad: "No es correcto.", answer: "Respuesta correcta", hint: "Pista", qof: "Ejercicio", done: "Esta serie ha terminado.", loading: "Cargando ejercicios …", missing: "Los ejercicios no están disponibles ahora.", start: "Empezar" },
    uk: { title: "Üben / Practice", sub: "125+ завдань · 500+ на предмет", score: "Бали", next: "Далі", nextSet: "Наступні 10 завдань", again: "Нові 10 завдань", ok: "Правильно!", bad: "Неправильно.", answer: "Правильна відповідь", hint: "Підказка", qof: "Завдання", done: "Цей набір завершено.", loading: "Завдання завантажуються …", missing: "Завдання зараз недоступні.", start: "Почати" },
    fa: { title: "Üben / Practice", sub: "۱۲۵+ تمرین · ۵۰۰+ برای هر درس", score: "امتیاز", next: "بعدی", nextSet: "۱۰ تمرین بعدی", again: "۱۰ تمرین جدید", ok: "درست!", bad: "نادرست.", answer: "پاسخ درست", hint: "راهنما", qof: "تمرین", done: "این مجموعه تمام شد.", loading: "در حال بارگذاری تمرین‌ها …", missing: "تمرین‌ها اکنون در دسترس نیستند.", start: "شروع تمرین" },
    sr: { title: "Üben / Practice", sub: "125+ zadataka · 500+ po predmetu", score: "Poeni", next: "Dalje", nextSet: "Sledećih 10 zadataka", again: "Novih 10 zadataka", ok: "Tačno!", bad: "Netačno.", answer: "Tačan odgovor", hint: "Savet", qof: "Zadatak", done: "Ovaj set je završen.", loading: "Vežbe se učitavaju …", missing: "Vežbe trenutno nisu dostupne.", start: "Počni vežbanje" }
  };
  function prText() { return PR[lang()] || PR.de; }
  function escHtml(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var practice = { key: "", set: [], index: 0, score: 0, answered: 0, picked: null, done: false };
  var bankState = "idle";
  var bankWaiters = [];

  function bankReady() {
    var b = window.LS_EXERCISE_BANK;
    return !!(b && typeof b.getRandomSet === "function");
  }
  function ensureBank(cb) {
    if (bankReady()) { cb(); return; }
    bankWaiters.push(cb);
    if (bankState === "loading" || bankState === "missing") {
      if (bankState === "missing") { var w = bankWaiters.splice(0); w.forEach(function (fn) { fn(); }); }
      return;
    }
    bankState = "loading";
    var s = document.createElement("script");
    s.src = "exercise-bank-500.js";
    s.async = true;
    s.onload = function () { bankState = bankReady() ? "ready" : "missing"; var w = bankWaiters.splice(0); w.forEach(function (fn) { fn(); }); };
    s.onerror = function () { bankState = "missing"; var w = bankWaiters.splice(0); w.forEach(function (fn) { fn(); }); };
    document.head.appendChild(s);
  }
  function practiceKey() { return subj + "|" + grade; }
  function loadSet(force) {
    var key = practiceKey();
    if (!force && practice.key === key && practice.set.length) return;
    practice.key = key;
    practice.index = 0;
    practice.score = 0;
    practice.answered = 0;
    practice.picked = null;
    practice.done = false;
    practice.set = [];
    if (!bankReady()) return;
    try { practice.set = window.LS_EXERCISE_BANK.getRandomSet(subj, grade, 10) || []; } catch (_) { practice.set = []; }
  }
  function renderPractice() {
    var box = document.getElementById("wzPractice");
    if (!box) return;
    var t = prText();
    if (!bankReady()) {
      box.innerHTML = '<div class="wz-pr-miss"><strong>' + escHtml(t.title) + "</strong><p>" + escHtml(bankState === "loading" || bankState === "idle" ? t.loading : t.missing) + "</p></div>";
      if (bankState === "idle") ensureBank(function () { renderPractice(); });
      return;
    }
    loadSet(false);
    var poolN = 0;
    try { poolN = (window.LS_EXERCISE_BANK.getPool(subj, grade) || []).length; } catch (_) {}
    var h = '<section class="wz-pr" aria-label="' + escHtml(t.title) + '">';
    h += '<div class="wz-pr-top"><div><h3>' + escHtml(t.title) + "</h3><p class=\"wz-pr-sub\">" + escHtml(subjLabel(subj)) + " · " + escHtml(gradeLabel(grade)) + " · " + escHtml(t.sub) + (poolN ? " · " + poolN : "") + "</p></div>";
    h += '<div class="wz-pr-score">' + escHtml(t.score) + ": " + practice.score + " / " + practice.answered + "</div></div>";
    if (!practice.set.length) {
      h += "<p>" + escHtml(t.missing) + "</p></section>";
      box.innerHTML = h;
      return;
    }
    if (practice.done || practice.index >= practice.set.length) {
      h += "<p class=\"wz-pr-q\">" + escHtml(t.done) + "</p>";
      h += '<div class="wz-pr-actions"><button type="button" data-wz-new="1">' + escHtml(t.nextSet) + "</button></div></section>";
      box.innerHTML = h;
      return;
    }
    var item = practice.set[practice.index];
    h += "<p>" + escHtml(t.qof) + " " + (practice.index + 1) + " / " + practice.set.length + (item.topic ? " · " + escHtml(item.topic) : "") + "</p>";
    h += '<p class="wz-pr-q">' + escHtml(item.q) + "</p>";
    h += '<div class="wz-pr-opts">';
    (item.options || []).forEach(function (opt, i) {
      var cls = "";
      if (practice.picked != null) {
        if (String(opt) === String(item.answer)) cls = " ok";
        else if (String(opt) === String(practice.picked)) cls = " bad";
      }
      h += '<button type="button" data-wz-opt="' + i + '"' + (practice.picked != null ? " disabled" : "") + ' class="' + cls.trim() + '">' + escHtml(opt) + "</button>";
    });
    h += "</div>";
    if (practice.picked != null) {
      var good = String(practice.picked) === String(item.answer);
      h += '<div class="wz-pr-fb ' + (good ? "ok" : "bad") + '">' + escHtml(good ? t.ok : t.bad);
      if (!good) h += " " + escHtml(t.answer) + ": " + escHtml(item.answer) + ".";
      if (item.hint) h += "<br>" + escHtml(t.hint) + ": " + escHtml(item.hint);
      h += "</div>";
      h += '<div class="wz-pr-actions"><button type="button" data-wz-next="1">' + escHtml(practice.index + 1 >= practice.set.length ? t.done : t.next) + '</button><button type="button" class="sec" data-wz-new="1">' + escHtml(t.nextSet) + "</button></div>";
    } else {
      h += '<div class="wz-pr-actions"><button type="button" class="sec" data-wz-new="1">' + escHtml(t.nextSet) + "</button></div>";
    }
    h += "</section>";
    box.innerHTML = h;
  }
  function attachPractice() {
    var root = document.getElementById("wzBody");
    if (!root) return;
    var box = document.getElementById("wzPractice");
    if (!box) {
      box = document.createElement("div");
      box.id = "wzPractice";
      root.appendChild(box);
    }
    renderPractice();
  }

  function render() {
    var root = document.getElementById("wzBody");
    if (!root) return;
    var d = DATA[grade];
    renderSelector();
    if (subj !== "Deutsch") {
      root.innerHTML = '<div id="wzPractice"></div>';
      attachPractice();
      return;
    }
    var h = '<div class="wz-sum"><h3>Klasse ' + grade + ' – Zusammenfassung</h3><table><thead><tr><th>Wortart / Thema</th><th>Frage</th><th>Beispiel</th></tr></thead><tbody>';
    d.sum.forEach(function (r) { h += "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + ex(r[2]) + "</td></tr>"; });
    h += "</tbody></table></div>";
    d.items.forEach(function (it, i) {
      h += '<details class="wz-card"><summary><span class="wz-n">' + (i + 1) + '</span><span class="wz-t">' + it[0] + '</span><span class="wz-a">▶</span></summary><div class="wz-body">';
      h += "<p>" + it[1] + "</p>";
      h += '<div class="wz-tip"><span class="wz-lbl">🔍 So erkennst du es:</span> ' + it[2] + "</div>";
      h += '<p class="wz-lbl" style="margin-bottom:2px">Beispiele:</p><ul class="wz-ex">' + it[3].map(function (e) { return "<li>" + ex(e) + "</li>"; }).join("") + "</ul>";
      h += "</div></details>";
    });
    h += '<p class="wz-note">Deutsch-Wissen ist für alle kostenlos. Die Themen folgen dem Lehrplan für die Grundschule (Klasse 1–4).</p>';
    root.innerHTML = h + '<div id="wzPractice"></div>';
    attachPractice();
  }

  function show(on) {
    var p = document.getElementById("p-wissen");
    if (p) p.style.display = on ? "block" : "none";
    if (on) { render(); try { window.scrollTo(0, 0); } catch (_) {} }
  }

  function init() {
    var st = document.createElement("style");
    st.id = "wzStyle";
    st.textContent = CSS;
    document.head.appendChild(st);
    render();
    label();
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-t]");
      if (b) show(b.dataset.t === "wissen");
      var opt = e.target.closest && e.target.closest("[data-wz-opt]");
      if (opt && practice.picked == null && practice.set[practice.index]) {
        var item = practice.set[practice.index];
        var chosen = (item.options || [])[Number(opt.getAttribute("data-wz-opt"))];
        practice.picked = chosen;
        practice.answered += 1;
        if (String(chosen) === String(item.answer)) practice.score += 1;
        renderPractice();
        return;
      }
      var nx = e.target.closest && e.target.closest("[data-wz-next]");
      if (nx) {
        if (practice.index + 1 >= practice.set.length) practice.done = true;
        else { practice.index += 1; practice.picked = null; }
        renderPractice();
        return;
      }
      var nw = e.target.closest && e.target.closest("[data-wz-new]");
      if (nw) { loadSet(true); renderPractice(); return; }
      var sb = e.target.closest && e.target.closest("#fWzSubj [data-ws]");
      if (sb) { subj = sb.dataset.ws; practice.key = ""; render(); return; }
      var g = e.target.closest && e.target.closest("#fWzGrade [data-wg]");
      if (g) { grade = Number(g.dataset.wg); practice.key = ""; render(); syncGrade(grade); }
    });
    window.addEventListener("lernschatz:langchange", function () { label(); render(); });
    window.addEventListener("lernschatz:gradechange", function (ev) {
      var g = Number(ev.detail && ev.detail.grade);
      if (g >= 1 && g <= 4 && g !== grade) { grade = g; render(); }
    });
    var sel = document.getElementById("lang");
    if (sel) sel.addEventListener("change", function () { setTimeout(label, 0); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
