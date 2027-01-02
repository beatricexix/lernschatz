/* LernSchatz – Erklärung für Eltern (DE / RO / EN / TR), standalone module (MON-24)
 * Only for parents. The child's content (exercises, tests, games) stays 100% German.
 * Exposes window.LSParentExplain = { open, buttonHtml, getEntry, LANGS }.
 * To add a language later (e.g. pl, uk): push it to LANGS, add LANG_NAMES + UI strings,
 * and add that key to each entry in DATA (missing translations fall back to DE).
 */
(function () {
  "use strict";
  if (window.LSParentExplain) return;

  var LANGS = ["de", "ro", "en", "tr"];
  var LANG_NAMES = { de: "Deutsch", ro: "Română", en: "English", tr: "Türkçe" };
  var LANG_KEY = "ls_parent_explain_lang";
  var UI = {
    de: { title: "Erklärung für Eltern", why: "Warum macht die Schule in Bayern das so?", tip: "So hilfst du in 1 Minute zu Hause", note: "Die Übungen für dein Kind bleiben auf Deutsch (LehrplanPLUS Bayern).", btn: "Erklärung für Eltern", close: "Schließen" },
    ro: { title: "Explicație pentru părinți", why: "De ce face școala din Bavaria așa?", tip: "Cum ajuți acasă în 1 minut", note: "Exercițiile copilului rămân în limba germană (programa LehrplanPLUS Bavaria).", btn: "Explicație pentru părinți", close: "Închide" },
    en: { title: "Explanation for parents", why: "Why does the school in Bavaria do it this way?", tip: "How to help at home in 1 minute", note: "Your child's exercises stay in German (Bavarian curriculum LehrplanPLUS).", btn: "Explanation for parents", close: "Close" },
    tr: { title: "Veliler için açıklama", why: "Bavyera'daki okul bunu neden böyle yapıyor?", tip: "Evde 1 dakikada nasıl yardım edersiniz", note: "Çocuğunuzun alıştırmaları Almanca kalır (Bavyera LehrplanPLUS müfredatı).", btn: "Veliler için açıklama", close: "Kapat" }
  };

  // Each entry: subject, keywords (lowercase, matched against topic text), and {why, tip} per language.
  function E(subject, keywords, de, ro, en, tr) {
    return { subject: subject, keywords: keywords, de: { why: de[0], tip: de[1] }, ro: { why: ro[0], tip: ro[1] }, en: { why: en[0], tip: en[1] }, tr: { why: tr[0], tip: tr[1] } };
  }

  var DATA = {
    abziehverfahren: E("Mathe", ["abziehverfahren", "entbündeln", "entbuendeln", "schriftlich minus", "schriftliche subtraktion", "subtraktion"],
      ["In Bayern wird schriftlich mit dem Abziehverfahren gerechnet: Man zieht die untere Zahl von der oberen ab. Wenn es oben nicht reicht, wird ein Zehner (bzw. Hunderter) entbündelt und oben dazugelegt. Das Ergänzungsverfahren (Auffüllen) wird in Bayern nicht verwendet.",
       "Rechnet eine Aufgabe gemeinsam untereinander und sprecht laut: „3 minus 7 geht nicht – ich entbündele einen Zehner.“ Achtet darauf, dass der entbündelte Zehner klein über der nächsten Stelle steht."],
      ["În Bavaria scăderea scrisă se face prin metoda scăderii directe (Abziehverfahren): se scade cifra de jos din cea de sus. Dacă sus nu ajunge, se desface o zece (sau o sută) și se adaugă sus. Metoda completării (Ergänzungsverfahren), folosită în alte țări, nu se folosește în Bavaria.",
       "Faceți împreună un exercițiu și spuneți cu voce tare: „3 minus 7 nu se poate – desfac o zece.” Verificați ca zecea desfăcută să fie notată mic deasupra coloanei următoare."],
      ["In Bavaria, written subtraction uses the take-away method (Abziehverfahren): the lower digit is subtracted from the upper one. If the upper digit is too small, one ten (or hundred) is unbundled and added on top. The adding-up method (Ergänzungsverfahren) is not used in Bavaria.",
       "Do one exercise together and say aloud: “3 minus 7 doesn't work – I unbundle one ten.” Check that the unbundled ten is written small above the next column."],
      ["Bavyera'da yazılı çıkarma, çıkarma yöntemiyle (Abziehverfahren) yapılır: alttaki rakam üstteki rakamdan çıkarılır. Üstteki rakam yetmezse bir onluk (veya yüzlük) çözülür ve üste eklenir. Tamamlama yöntemi (Ergänzungsverfahren) Bavyera'da kullanılmaz.",
       "Birlikte bir işlem yapın ve sesli söyleyin: „3 eksi 7 olmaz – bir onluk çözüyorum.“ Çözülen onluğun bir sonraki basamağın üstüne küçük yazıldığını kontrol edin."]),

    schriftlich_malnehmen: E("Mathe", ["malnehmen", "multiplikation", "schriftlich mal", "faktor"],
      ["Beim schriftlichen Malnehmen wird zuerst mit den Einern, dann mit den Zehnern des zweiten Faktors multipliziert. Die zweite Zeile rückt eine Stelle nach links, am Ende werden beide Zeilen addiert. In Klasse 3 ist der zweite Faktor einstellig, in Klasse 4 auch zweistellig.",
       "Lasst das Kind das kleine Einmaleins sicher aufsagen – das ist die Grundlage. Übt dann eine Aufgabe und prüft die Stellenwerte: Steht die Zehner-Zeile wirklich eine Stelle weiter links?"],
      ["La înmulțirea scrisă se înmulțește mai întâi cu unitățile, apoi cu zecile celui de-al doilea factor. Al doilea rând se mută cu o poziție spre stânga, iar la final cele două rânduri se adună. În clasa a 3-a al doilea factor are o cifră, în clasa a 4-a poate avea și două.",
       "Asigurați-vă că micuțul știe bine tabla înmulțirii – aceasta este baza. Apoi faceți un exercițiu și verificați: rândul zecilor este mutat cu o poziție spre stânga?"],
      ["In written multiplication, you first multiply by the ones, then by the tens of the second factor. The second row shifts one place to the left, and at the end both rows are added. In grade 3 the second factor has one digit; in grade 4 it can have two.",
       "Make sure your child knows the times tables well – that is the foundation. Then do one exercise and check: is the tens row really shifted one place to the left?"],
      ["Yazılı çarpmada önce ikinci çarpanın birler basamağıyla, sonra onlar basamağıyla çarpılır. İkinci satır bir basamak sola kayar ve sonunda iki satır toplanır. 3. sınıfta ikinci çarpan tek basamaklıdır, 4. sınıfta iki basamaklı da olabilir.",
       "Çocuğunuzun çarpım tablosunu iyi bildiğinden emin olun – temel budur. Sonra bir işlem yapın ve kontrol edin: onlar satırı gerçekten bir basamak sola kaymış mı?"]),

    schriftlich_teilen: E("Mathe", ["teilen", "division", "divid", "rest"],
      ["Beim schriftlichen Teilen wird von links nach rechts Stelle für Stelle geteilt. In der Grundschule ist der Teiler höchstens 10. Bleibt etwas übrig, schreibt man den Rest dazu, zum Beispiel 47 : 5 = 9 Rest 2.",
       "Übt mit dem Einmaleins rückwärts: „Wie oft passt die 5 in die 47?“ Lasst das Kind am Ende mit einer Probe prüfen: 9 · 5 + 2 = 47."],
      ["La împărțirea scrisă se împarte de la stânga la dreapta, cifră cu cifră. În școala primară împărțitorul este cel mult 10. Dacă rămâne ceva, se scrie restul, de exemplu 47 : 5 = 9 rest 2.",
       "Exersați tabla înmulțirii invers: „De câte ori încape 5 în 47?” La final, copilul poate verifica prin probă: 9 · 5 + 2 = 47."],
      ["In written division, you divide from left to right, digit by digit. In primary school the divisor is at most 10. If something is left over, the remainder is written down, for example 47 ÷ 5 = 9 remainder 2.",
       "Practise the times tables backwards: “How many times does 5 fit into 47?” At the end, your child can check with a test: 9 × 5 + 2 = 47."],
      ["Yazılı bölmede soldan sağa, basamak basamak bölünür. İlkokulda bölen en fazla 10'dur. Artan olursa kalan yazılır, örneğin 47 : 5 = 9 kalan 2.",
       "Çarpım tablosunu tersten çalışın: „47'nin içinde kaç tane 5 var?“ Sonunda çocuk sağlama yapabilir: 9 · 5 + 2 = 47."]),

    verliebte_zahlen: E("Mathe", ["verliebte", "zahlenfreund", "zehnerfreund", "partnerzahl"],
      ["„Verliebte Zahlen“ sind Zahlenpaare, die zusammen 10 ergeben: 1 und 9, 2 und 8, 3 und 7, 4 und 6, 5 und 5. Wer sie sicher kennt, kann später leichter über den Zehner rechnen.",
       "Spielt kurz „Ich sage eine Zahl, du sagst die verliebte Zahl“ – zum Beispiel beim Anziehen oder im Auto. Ziel ist 10."],
      ["„Numerele îndrăgostite“ sunt perechi de numere care împreună fac 10: 1 și 9, 2 și 8, 3 și 7, 4 și 6, 5 și 5. Cine le știe bine poate calcula mai ușor trecerea peste zece.",
       "Jucați-vă puțin „Eu spun un număr, tu spui numărul îndrăgostit“ – de exemplu la îmbrăcat sau în mașină. Ținta este 10."],
      ["“Number pairs in love” (Verliebte Zahlen) are pairs that add up to 10: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5. Children who know them well find crossing the ten easier later.",
       "Play a short “I say a number, you say its partner” game – for example while getting dressed or in the car. The target is 10."],
      ["„Aşık sayılar“ (Verliebte Zahlen), toplamı 10 olan sayı çiftleridir: 1 ve 9, 2 ve 8, 3 ve 7, 4 ve 6, 5 ve 5. Bunları iyi bilen çocuklar daha sonra onluğu geçmeyi daha kolay öğrenir.",
       "Kısaca „Ben bir sayı söylüyorum, sen aşık sayıyı söyle“ oyunu oynayın – örneğin giyinirken veya arabada. Hedef 10'dur."]),

    zehneruebergang: E("Mathe", ["zehnerübergang", "zehneruebergang", "zehnerübergänge", "bis 20", "bis 100"],
      ["Beim Zehnerübergang wird zuerst bis zum nächsten Zehner gerechnet und dann der Rest dazugezählt. Beispiel 8 + 5: 8 + 2 = 10, 10 + 3 = 13. So bleibt die Rechnung übersichtlich.",
       "Fragt: „Wie viel fehlt bis zur 10?“ und lasst das Kind die Aufgabe in zwei Schritten lösen. Die verliebten Zahlen helfen dabei."],
      ["La trecerea peste zece se calculează mai întâi până la următoarea zece, apoi se adaugă restul. Exemplu 8 + 5: 8 + 2 = 10, 10 + 3 = 13. Așa calculul rămâne clar.",
       "Întrebați: „Cât lipsește până la 10?” și lăsați copilul să rezolve în doi pași. Numerele îndrăgostite ajută mult."],
      ["When crossing the ten, children first calculate up to the next ten and then add the rest. Example 8 + 5: 8 + 2 = 10, 10 + 3 = 13. This keeps the calculation clear.",
       "Ask: “How much is missing to reach 10?” and let your child solve it in two steps. The number pairs that make 10 help here."],
      ["Onluğu geçerken önce bir sonraki onluğa kadar hesaplanır, sonra kalan eklenir. Örnek 8 + 5: 8 + 2 = 10, 10 + 3 = 13. Böylece işlem anlaşılır kalır.",
       "„10'a ulaşmak için kaç eksik?“ diye sorun ve çocuğunuzun iki adımda çözmesine izin verin. Aşık sayılar burada yardımcı olur."]),

    einmaleins: E("Mathe", ["einmaleins", "1x1", "malreihe", "kernaufgaben"],
      ["Das Einmaleins wird in Bayern über Kernaufgaben und Nachbaraufgaben aufgebaut, zum Beispiel 5 · 6, 10 · 6 und die Verdopplungen. Es ist die Grundlage für das schriftliche Malnehmen und Teilen.",
       "Fragt jeden Tag 3–5 Aufgaben aus einer Malreihe ab. Wenn eine Aufgabe schwer ist, sucht gemeinsam die passende Kernaufgabe."],
      ["Tabla înmulțirii se construiește în Bavaria pornind de la exerciții de bază și exerciții vecine, de exemplu 5 · 6, 10 · 6 și dublările. Este baza pentru înmulțirea și împărțirea scrisă.",
       "Întrebați zilnic 3–5 exerciții dintr-o tablă. Dacă un exercițiu e greu, căutați împreună exercițiul de bază potrivit."],
      ["In Bavaria the times tables are built from core facts and neighbouring facts, for example 5 × 6, 10 × 6 and doubles. They are the basis for written multiplication and division.",
       "Ask 3–5 facts from one times table every day. If one is hard, find the matching core fact together."],
      ["Bavyera'da çarpım tablosu temel işlemler ve komşu işlemler üzerinden kurulur, örneğin 5 · 6, 10 · 6 ve iki katları. Yazılı çarpma ve bölmenin temelidir.",
       "Her gün bir çarpım tablosundan 3–5 soru sorun. Bir soru zorsa, birlikte uygun temel işlemi bulun."]),

    groessen: E("Mathe", ["größen", "groessen", "geld", "längen", "laengen", "uhrzeit", "zeit", "gewicht"],
      ["Bei Größen lernen die Kinder Einheiten wie Euro und Cent, Meter und Zentimeter, Kilogramm und Gramm sowie Stunden und Minuten und rechnen damit im Alltag.",
       "Lasst das Kind im Alltag messen, wiegen oder mit Geld bezahlen und die Einheit immer dazusagen."],
      ["La mărimi, copiii învață unități precum euro și cenți, metri și centimetri, kilograme și grame, ore și minute și le folosesc în viața de zi cu zi.",
       "Lăsați copilul să măsoare, să cântărească sau să plătească în viața de zi cu zi și să spună mereu unitatea de măsură."],
      ["With measurements, children learn units such as euros and cents, metres and centimetres, kilograms and grams, hours and minutes, and use them in everyday life.",
       "Let your child measure, weigh or pay with money in everyday life, and always say the unit."],
      ["Ölçüler konusunda çocuklar euro ve sent, metre ve santimetre, kilogram ve gram, saat ve dakika gibi birimleri öğrenir ve günlük hayatta kullanır.",
       "Çocuğunuzun günlük hayatta ölçmesine, tartmasına veya parayla ödeme yapmasına izin verin ve birimi her zaman söyletin."]),

    brueche_groessen: E("Mathe", ["bruch", "brüche", "brueche", "halb", "viertel", "anteil"],
      ["In Klasse 4 lernen die Kinder einfache Brüche wie 1/2, 1/4 oder 3/4 als Teile eines Ganzen und verbinden sie mit Größen, zum Beispiel eine halbe Stunde oder ein Viertel Liter.",
       "Teilt zu Hause etwas gerecht: eine Pizza, einen Apfel oder eine Tafel Schokolade, und benennt die Teile: „Das ist ein Viertel.“"],
      ["În clasa a 4-a copiii învață fracții simple precum 1/2, 1/4 sau 3/4 ca părți dintr-un întreg și le leagă de mărimi, de exemplu o jumătate de oră sau un sfert de litru.",
       "Împărțiți acasă ceva în mod egal: o pizza, un măr sau o ciocolată și numiți părțile: „Aceasta este un sfert.“"],
      ["In grade 4 children learn simple fractions such as 1/2, 1/4 or 3/4 as parts of a whole and connect them with measurements, for example half an hour or a quarter of a litre.",
       "Share something fairly at home: a pizza, an apple or a chocolate bar, and name the parts: “This is a quarter.”"],
      ["4. sınıfta çocuklar 1/2, 1/4 veya 3/4 gibi basit kesirleri bir bütünün parçaları olarak öğrenir ve bunları ölçülerle ilişkilendirir, örneğin yarım saat veya çeyrek litre.",
       "Evde bir şeyi eşit paylaştırın: bir pizza, bir elma veya bir çikolata ve parçaları adlandırın: „Bu bir çeyrek.“"]),

    va_sas: E("Deutsch", ["va", "sas", "vereinfachte ausgangsschrift", "schulausgangsschrift", "druckschrift", "schreibschrift", "verbunden"],
      ["In Bayern lernen die Kinder zuerst die Druckschrift. Danach folgt die verbundene Schrift: die Vereinfachte Ausgangsschrift (VA) oder die Schulausgangsschrift (SAS). Die Schule entscheidet, welche der beiden. Die Grundschrift oder die LA wird in Bayern nicht als verbindliche Schreibschrift verwendet.",
       "Schaut im Heft nach, welche Schrift die Klasse lernt (VA oder SAS), und lasst das Kind genau diese Buchstabenformen üben. Kurze tägliche Schreibübungen helfen mehr als lange."],
      ["În Bavaria copiii învață mai întâi literele de tipar. Apoi urmează scrierea legată: Vereinfachte Ausgangsschrift (VA) sau Schulausgangsschrift (SAS). Școala decide care dintre ele. Grundschrift sau LA nu se folosesc în Bavaria ca scriere obligatorie.",
       "Uitați-vă în caiet ce scriere învață clasa (VA sau SAS) și lăsați copilul să exerseze exact acele forme de litere. Exercițiile scurte zilnice ajută mai mult decât cele lungi."],
      ["In Bavaria children first learn print letters. Then comes joined-up handwriting: the Vereinfachte Ausgangsschrift (VA) or the Schulausgangsschrift (SAS). The school decides which one. Grundschrift or LA are not used as the required handwriting style in Bavaria.",
       "Check in the exercise book which style the class learns (VA or SAS) and let your child practise exactly those letter shapes. Short daily writing practice helps more than long sessions."],
      ["Bavyera'da çocuklar önce matbaa harflerini öğrenir. Ardından bitişik yazı gelir: Vereinfachte Ausgangsschrift (VA) veya Schulausgangsschrift (SAS). Hangisi olacağına okul karar verir. Grundschrift veya LA, Bavyera'da zorunlu yazı olarak kullanılmaz.",
       "Deftere bakıp sınıfın hangi yazıyı öğrendiğini (VA veya SAS) kontrol edin ve çocuğunuzun tam olarak o harf biçimlerini çalışmasını sağlayın. Kısa günlük yazma alıştırmaları uzun olanlardan daha faydalıdır."]),

    ortografie_strategien: E("Deutsch", ["mitsprech", "nachdenk", "merkwort", "rechtschreib", "strategie", "ableiten", "verlängern", "verlaengern", "diktat"],
      ["In Bayern arbeiten die Kinder mit drei Wortarten: Mitsprechwörter schreibt man so, wie man sie spricht. Nachdenkwörter löst man durch Nachdenken, zum Beispiel durch Verlängern (Hund → Hunde) oder Ableiten (Bäume → Baum). Merkwörter muss man sich merken.",
       "Fragt bei einem schwierigen Wort: „Kannst du es verlängern oder zu einem verwandten Wort ableiten?“ So findet das Kind die richtige Schreibweise selbst."],
      ["În Bavaria copiii lucrează cu trei tipuri de cuvinte: Mitsprechwörter se scriu așa cum se pronunță. Nachdenkwörter se rezolvă prin gândire, de exemplu prin prelungire (Hund → Hunde) sau derivare (Bäume → Baum). Merkwörter trebuie memorate.",
       "La un cuvânt dificil întrebați: „Poți să-l prelungești sau să găsești un cuvânt înrudit?” Astfel copilul găsește singur scrierea corectă."],
      ["In Bavaria children work with three kinds of words: Mitsprechwörter are written as they sound. Nachdenkwörter are solved by thinking, for example by extending the word (Hund → Hunde) or finding a related word (Bäume → Baum). Merkwörter have to be memorised.",
       "For a tricky word, ask: “Can you extend it or find a related word?” This way your child finds the correct spelling on their own."],
      ["Bavyera'da çocuklar üç kelime türüyle çalışır: Mitsprechwörter söylendiği gibi yazılır. Nachdenkwörter düşünerek çözülür, örneğin kelimeyi uzatarak (Hund → Hunde) veya akraba bir kelime bularak (Bäume → Baum). Merkwörter ezberlenmelidir.",
       "Zor bir kelimede sorun: „Kelimeyi uzatabilir misin veya akraba bir kelime bulabilir misin?“ Böylece çocuk doğru yazılışı kendisi bulur."]),

    artikel_plural: E("Deutsch", ["artikel", "der die das", "der/die/das", "plural", "mehrzahl", "grundwortschatz", "nomen mit"],
      ["Jedes Nomen hat einen Artikel: der, die oder das. In der Schule und in LernSchatz helfen Farben: der = blau, die = rot, das = grün. Zum Grundwortschatz gehört auch der Plural, denn er lässt sich oft nicht aus dem Artikel ableiten.",
       "Lernt Nomen immer mit Artikel und Plural, zum Beispiel „das Kind – die Kinder“. Kleine Karteikarten in den drei Farben helfen besonders Kindern, die Deutsch als Zweitsprache lernen."],
      ["Fiecare substantiv are un articol: der, die sau das. La școală și în LernSchatz ajută culorile: der = albastru, die = roșu, das = verde. Din vocabularul de bază face parte și pluralul, pentru că de multe ori nu poate fi dedus din articol.",
       "Învățați substantivele mereu cu articol și plural, de exemplu „das Kind – die Kinder“. Cartonașele mici în cele trei culori ajută mai ales copiii care învață germana ca limbă străină."],
      ["Every noun has an article: der, die or das. At school and in LernSchatz colours help: der = blue, die = red, das = green. The basic vocabulary also includes the plural, because it often cannot be guessed from the article.",
       "Always learn nouns with their article and plural, for example “das Kind – die Kinder”. Small flashcards in the three colours help especially children learning German as a second language."],
      ["Her ismin bir artikeli vardır: der, die veya das. Okulda ve LernSchatz'ta renkler yardımcı olur: der = mavi, die = kırmızı, das = yeşil. Temel kelime hazinesine çoğul da dahildir, çünkü çoğul çoğu zaman artikelden tahmin edilemez.",
       "İsimleri her zaman artikeli ve çoğuluyla öğrenin, örneğin „das Kind – die Kinder“. Üç renkteki küçük kartlar özellikle Almancayı ikinci dil olarak öğrenen çocuklara yardımcı olur."]),

    grammatik_faelle: E("Deutsch", ["fälle", "faelle", "fall", "kasus", "satzglied", "satzglieder", "umstellprobe", "nominativ", "akkusativ", "dativ", "genitiv"],
      ["Die Kinder lernen die vier Fälle (Nominativ, Genitiv, Dativ, Akkusativ) und erkennen Satzglieder. Mit der Umstellprobe findet man Satzglieder: Was zusammen verschoben werden kann, gehört zusammen, zum Beispiel „Am Montag | spielt | das Kind | im Garten“.",
       "Bildet einen Satz und lasst das Kind die Teile umstellen, ohne dass der Satz falsch wird. Fragt dann: „Wer oder was …?“ für den Nominativ und „Wen oder was …?“ für den Akkusativ."],
      ["Copiii învață cele patru cazuri (nominativ, genitiv, dativ, acuzativ) și recunosc părțile de propoziție. Cu proba mutării (Umstellprobe) se găsesc părțile de propoziție: ce poate fi mutat împreună formează o parte, de exemplu „Am Montag | spielt | das Kind | im Garten“.",
       "Formați o propoziție și lăsați copilul să mute părțile fără ca propoziția să devină greșită. Apoi întrebați: „Wer oder was …?“ pentru nominativ și „Wen oder was …?“ pentru acuzativ."],
      ["Children learn the four cases (nominative, genitive, dative, accusative) and recognise parts of a sentence. The moving test (Umstellprobe) helps find them: whatever can be moved together belongs together, for example “Am Montag | spielt | das Kind | im Garten”.",
       "Make a sentence and let your child move the parts around without making the sentence wrong. Then ask “Wer oder was …?” for the nominative and “Wen oder was …?” for the accusative."],
      ["Çocuklar dört hâli (Nominativ, Genitiv, Dativ, Akkusativ) öğrenir ve cümle ögelerini tanır. Yer değiştirme denemesiyle (Umstellprobe) cümle ögeleri bulunur: birlikte taşınabilen şeyler birbirine aittir, örneğin „Am Montag | spielt | das Kind | im Garten“.",
       "Bir cümle kurun ve çocuğunuzun cümleyi bozmadan ögelerin yerini değiştirmesine izin verin. Sonra Nominativ için „Wer oder was …?“, Akkusativ için „Wen oder was …?“ diye sorun."]),

    deutsch_wortarten: E("Deutsch", ["wortart", "nomen", "verb", "verben", "adjektiv", "tunwort", "wiewort", "namenwort"],
      ["Die Kinder unterscheiden Nomen (Namenwörter), Verben (Tuwörter) und Adjektive (Wiewörter). Nomen schreibt man groß. Diese Wortarten sind die Grundlage für Rechtschreibung und Grammatik.",
       "Sammelt zu Hause Wörter und sortiert sie: „Was kann man tun? Was kann man sehen? Wie ist etwas?“ Nomen bekommen immer ihren Artikel."],
      ["Copiii deosebesc substantivele (Nomen), verbele (Verben) și adjectivele (Adjektive). Substantivele se scriu cu literă mare. Aceste părți de vorbire sunt baza pentru ortografie și gramatică.",
       "Adunați acasă cuvinte și sortați-le: „Ce se poate face? Ce se poate vedea? Cum este ceva?” Substantivele primesc mereu articolul lor."],
      ["Children distinguish nouns (Nomen), verbs (Verben) and adjectives (Adjektive). Nouns are capitalised. These word types are the basis for spelling and grammar.",
       "Collect words at home and sort them: “What can you do? What can you see? What is something like?” Nouns always get their article."],
      ["Çocuklar isimleri (Nomen), fiilleri (Verben) ve sıfatları (Adjektive) ayırt eder. İsimler büyük harfle yazılır. Bu kelime türleri yazım ve dil bilgisinin temelidir.",
       "Evde kelimeler toplayın ve ayırın: „Ne yapılabilir? Ne görülebilir? Bir şey nasıl?“ İsimlere her zaman artikeli ekleyin."]),

    deutsch_allgemein: E("Deutsch", [],
      ["Im Deutschunterricht der Grundschule lernen die Kinder Schritt für Schritt Lesen, Schreiben, Rechtschreiben und Sprechen. Jede Methode baut auf der vorherigen auf.",
       "Lest jeden Tag ein paar Minuten gemeinsam und lasst das Kind erzählen, was es gelesen hat."],
      ["La ora de germană din școala primară copiii învață pas cu pas să citească, să scrie, ortografia și să vorbească. Fiecare metodă se bazează pe cea anterioară.",
       "Citiți împreună câteva minute în fiecare zi și lăsați copilul să povestească ce a citit."],
      ["In primary school German lessons, children learn step by step to read, write, spell and speak. Each method builds on the previous one.",
       "Read together for a few minutes every day and let your child tell you what they read."],
      ["İlkokul Almanca dersinde çocuklar adım adım okumayı, yazmayı, yazım kurallarını ve konuşmayı öğrenir. Her yöntem bir öncekinin üzerine kurulur.",
       "Her gün birkaç dakika birlikte okuyun ve çocuğunuzun okuduklarını anlatmasına izin verin."]),

    englisch_12: E("Englisch", ["entdecken", "optional", "spielend"],
      ["Englisch in Klasse 1 und 2 ist in Bayern optional und spielerisch: Lieder, Reime, Spiele und erste Wörter. Es gibt keine Noten und in der Regel noch kein Schreiben.",
       "Singt englische Kinderlieder oder zählt gemeinsam auf Englisch. Wichtig ist die Freude an der Sprache, nicht die Rechtschreibung."],
      ["Engleza în clasele 1 și 2 este opțională în Bavaria și se face prin joc: cântece, rime, jocuri și primele cuvinte. Nu există note și, de regulă, încă nu se scrie.",
       "Cântați cântece pentru copii în engleză sau numărați împreună în engleză. Importantă este bucuria pentru limbă, nu ortografia."],
      ["English in grades 1 and 2 is optional in Bavaria and playful: songs, rhymes, games and first words. There are no grades and usually no writing yet.",
       "Sing English children's songs or count together in English. What matters is enjoying the language, not spelling."],
      ["1. ve 2. sınıfta İngilizce Bavyera'da isteğe bağlıdır ve oyunla öğrenilir: şarkılar, tekerlemeler, oyunlar ve ilk kelimeler. Not verilmez ve genellikle henüz yazı yazılmaz.",
       "İngilizce çocuk şarkıları söyleyin veya birlikte İngilizce sayın. Önemli olan dili sevmek, yazım kuralları değil."]),

    englisch_34: E("Englisch", ["basis", "extra", "wortschatz", "vocabulary"],
      ["In Klasse 3 und 4 gibt es Englisch etwa 1–2 Stunden pro Woche. Der Basis-Wortschatz ist für alle Kinder wichtig. Extra-Wörter sind zusätzlicher Wortschatz für Kinder, die schon mehr können.",
       "Übt zuerst den Basis-Wortschatz mit Bildern oder Karteikarten. Wenn das gut klappt, könnt ihr die Extra-Wörter dazunehmen."],
      ["În clasele 3 și 4 engleza se face aproximativ 1–2 ore pe săptămână. Vocabularul de bază (Basis-Wortschatz) este important pentru toți copiii. Extra-Wörter sunt cuvinte suplimentare pentru copiii care știu deja mai mult.",
       "Exersați mai întâi vocabularul de bază cu imagini sau cartonașe. Dacă merge bine, puteți adăuga cuvintele Extra."],
      ["In grades 3 and 4 there is about 1–2 hours of English per week. The basic vocabulary (Basis-Wortschatz) matters for all children. Extra-Wörter are additional words for children who already know more.",
       "Practise the basic vocabulary first with pictures or flashcards. If that goes well, you can add the Extra words."],
      ["3. ve 4. sınıfta haftada yaklaşık 1–2 saat İngilizce vardır. Temel kelime hazinesi (Basis-Wortschatz) tüm çocuklar için önemlidir. Extra-Wörter, daha fazlasını bilen çocuklar için ek kelimelerdir.",
       "Önce temel kelime hazinesini resimlerle veya kartlarla çalışın. İyi giderse Extra kelimeleri ekleyebilirsiniz."]),

    hsu_stoffe: E("HSU", ["stoffe", "eigenschaft", "löslich", "loeslich", "schwimm", "sink", "magnet"],
      ["Im Lernbereich „Stoffe und ihre Eigenschaften“ untersuchen die Kinder, wie Stoffe sich verhalten: ob sie sich in Wasser lösen, ob sie schwimmen oder sinken und ob sie magnetisch sind. Wichtig ist das genaue Beobachten und Beschreiben.",
       "Macht zu Hause kleine Versuche: Was löst sich in Wasser (Salz, Zucker, Sand)? Was schwimmt? Welche Dinge zieht ein Magnet an? Lasst das Kind vorher raten."],
      ["În domeniul „Stoffe und ihre Eigenschaften“ copiii cercetează cum se comportă materialele: dacă se dizolvă în apă, dacă plutesc sau se scufundă și dacă sunt magnetice. Important este să observe și să descrie exact.",
       "Faceți acasă mici experimente: ce se dizolvă în apă (sare, zahăr, nisip)? Ce plutește? Ce obiecte atrage un magnet? Lăsați copilul să ghicească înainte."],
      ["In the topic “Stoffe und ihre Eigenschaften” (materials and their properties), children explore how materials behave: whether they dissolve in water, float or sink, and whether they are magnetic. Careful observation and description matter.",
       "Do small experiments at home: what dissolves in water (salt, sugar, sand)? What floats? Which things does a magnet attract? Let your child guess first."],
      ["„Stoffe und ihre Eigenschaften“ (maddeler ve özellikleri) konusunda çocuklar maddelerin nasıl davrandığını inceler: suda çözünüp çözünmediği, yüzüp batmadığı ve mıknatıslı olup olmadığı. Dikkatli gözlem ve anlatım önemlidir.",
       "Evde küçük deneyler yapın: suda ne çözünür (tuz, şeker, kum)? Ne yüzer? Mıknatıs hangi eşyaları çeker? Önce çocuğunuzun tahmin etmesine izin verin."]),

    hsu_natur: E("HSU", ["natur", "jahreszeit", "jahreszeiten", "tiere", "pflanzen", "wetter"],
      ["Die Kinder beobachten die Natur im Jahreslauf: Jahreszeiten, Wetter, Tiere und Pflanzen. Sie lernen, Veränderungen zu erkennen und zu beschreiben.",
       "Geht gemeinsam spazieren und fragt: „Was hat sich seit dem letzten Mal verändert?“ Ein kleines Naturtagebuch macht viel Freude."],
      ["Copiii observă natura de-a lungul anului: anotimpuri, vreme, animale și plante. Învață să recunoască și să descrie schimbările.",
       "Plimbați-vă împreună și întrebați: „Ce s-a schimbat de data trecută?” Un mic jurnal al naturii aduce multă bucurie."],
      ["Children observe nature through the year: seasons, weather, animals and plants. They learn to notice and describe changes.",
       "Go for a walk together and ask: “What has changed since last time?” A small nature diary is great fun."],
      ["Çocuklar yıl boyunca doğayı gözlemler: mevsimler, hava, hayvanlar ve bitkiler. Değişiklikleri fark etmeyi ve anlatmayı öğrenirler.",
       "Birlikte yürüyüşe çıkın ve sorun: „Geçen seferden beri ne değişti?“ Küçük bir doğa günlüğü çok keyif verir."]),

    hsu_auge: E("HSU", ["auge", "augen", "sehen", "sinn"],
      ["Beim Thema „Das Auge“ lernen die Kinder, wie wir sehen: Licht fällt ins Auge, und das Gehirn macht daraus ein Bild. Sie lernen die Teile des Auges und wie man die Augen schützt.",
       "Schaut gemeinsam ein Bild vom Auge an und lasst das Kind die Teile benennen. Sprecht darüber, warum Pausen bei Bildschirmen gut für die Augen sind."],
      ["La tema „Das Auge“ (ochiul) copiii învață cum vedem: lumina intră în ochi, iar creierul formează din ea o imagine. Învață părțile ochiului și cum să-și protejeze ochii.",
       "Priviți împreună o imagine a ochiului și lăsați copilul să numească părțile. Discutați de ce pauzele de la ecrane sunt bune pentru ochi."],
      ["In the topic “Das Auge” (the eye), children learn how we see: light enters the eye and the brain turns it into an image. They learn the parts of the eye and how to protect their eyes.",
       "Look at a picture of the eye together and let your child name the parts. Talk about why breaks from screens are good for the eyes."],
      ["„Das Auge“ (göz) konusunda çocuklar nasıl gördüğümüzü öğrenir: ışık göze girer ve beyin bundan bir görüntü oluşturur. Gözün bölümlerini ve gözleri nasıl koruyacaklarını öğrenirler.",
       "Birlikte göz resmine bakın ve çocuğunuzun bölümleri adlandırmasına izin verin. Ekran molalarının gözler için neden iyi olduğunu konuşun."]),

    hsu_notruf: E("HSU", ["notruf", "112", "erste hilfe", "notfall", "unfall"],
      ["Bei „Erste Hilfe & Notruf 112“ lernen die Kinder, im Notfall richtig zu helfen und die 112 anzurufen. Wichtig sind die 5 W-Fragen: Wo ist es passiert? Was ist passiert? Wie viele Verletzte? Welche Verletzungen? Warten auf Rückfragen!",
       "Übt die 5 W-Fragen als kleines Rollenspiel. Erklärt, dass die 112 nur im echten Notfall angerufen wird und dass man am Ende auf Rückfragen wartet."],
      ["La „Erste Hilfe & Notruf 112“ (primul ajutor și numărul de urgență 112) copiii învață să ajute corect în caz de urgență și să sune la 112. Importante sunt cele 5 întrebări W: Wo? (unde s-a întâmplat) Was? (ce s-a întâmplat) Wie viele? (câți răniți) Welche? (ce răni) Warten! (aștepți întrebările)",
       "Exersați cele 5 întrebări W într-un mic joc de rol. Explicați că 112 se sună doar într-o urgență reală și că la final se așteaptă întrebările operatorului."],
      ["In “Erste Hilfe & Notruf 112” (first aid and the emergency number 112), children learn to help correctly in an emergency and to call 112. The 5 W questions matter: Wo? (where) Was? (what happened) Wie viele? (how many injured) Welche? (what injuries) Warten! (wait for questions)",
       "Practise the 5 W questions as a small role play. Explain that 112 is only called in a real emergency and that you wait for questions at the end."],
      ["„Erste Hilfe & Notruf 112“ (ilk yardım ve acil numara 112) konusunda çocuklar acil durumda doğru yardım etmeyi ve 112'yi aramayı öğrenir. 5 W sorusu önemlidir: Wo? (nerede) Was? (ne oldu) Wie viele? (kaç yaralı) Welche? (hangi yaralanmalar) Warten! (soruları bekle)",
       "5 W sorusunu küçük bir rol oyunuyla çalışın. 112'nin yalnızca gerçek acil durumda arandığını ve sonunda soruların beklendiğini açıklayın."]),

    hsu_schutz: E("HSU", ["missbrauch", "schutz vor", "grenz", "nein sagen", "vertrauen"],
      ["Beim Thema „Schutz vor Missbrauch“ lernen die Kinder ruhig und altersgerecht, dass ihr Körper ihnen gehört, dass sie Nein sagen dürfen und dass es gute und schlechte Geheimnisse gibt. Sie überlegen, welche Erwachsenen sie um Hilfe bitten können.",
       "Sprecht ruhig darüber: „Dein Körper gehört dir. Du darfst Nein sagen.“ Überlegt gemeinsam, welche Vertrauenspersonen das Kind ansprechen kann, wenn es sich unwohl fühlt."],
      ["La tema „Schutz vor Missbrauch“ (protecția împotriva abuzului) copiii învață calm și potrivit vârstei că trupul lor le aparține, că au voie să spună Nu și că există secrete bune și secrete rele. Se gândesc la ce adulți pot cere ajutor.",
       "Discutați calm: „Corpul tău îți aparține. Ai voie să spui Nu.” Gândiți-vă împreună la persoanele de încredere cărora copilul li se poate adresa dacă se simte rău."],
      ["In the topic “Schutz vor Missbrauch” (protection from abuse), children learn calmly and age-appropriately that their body belongs to them, that they may say No, and that there are good and bad secrets. They think about which adults they can ask for help.",
       "Talk calmly: “Your body belongs to you. You may say No.” Think together about trusted people your child can turn to if they feel uncomfortable."],
      ["„Schutz vor Missbrauch“ (istismardan korunma) konusunda çocuklar sakin ve yaşlarına uygun şekilde bedenlerinin kendilerine ait olduğunu, Hayır diyebileceklerini ve iyi ile kötü sırlar olduğunu öğrenir. Hangi yetişkinlerden yardım isteyebileceklerini düşünürler.",
       "Sakince konuşun: „Bedenin sana ait. Hayır diyebilirsin.“ Çocuğunuz kendini kötü hissettiğinde başvurabileceği güvenilir kişileri birlikte düşünün."]),

    hsu_werbung: E("HSU", ["werbung", "medien", "werbe", "konsum"],
      ["Beim Thema „Werbung & Medien“ lernen die Kinder, wie Werbung wirkt und welche Tricks sie benutzt. Sie lernen, Wünsche und Bedürfnisse zu unterscheiden und Medien bewusst zu nutzen.",
       "Schaut gemeinsam eine Werbung an und fragt: „Was will die Werbung erreichen? Brauchen wir das wirklich?“"],
      ["La tema „Werbung & Medien“ (publicitate și media) copiii învață cum funcționează reclamele și ce trucuri folosesc. Învață să deosebească dorințele de nevoi și să folosească media în mod conștient.",
       "Uitați-vă împreună la o reclamă și întrebați: „Ce vrea să obțină reclama? Chiar avem nevoie de asta?”"],
      ["In the topic “Werbung & Medien” (advertising and media), children learn how advertising works and which tricks it uses. They learn to tell wishes from needs and to use media thoughtfully.",
       "Look at an advert together and ask: “What does the advert want to achieve? Do we really need this?”"],
      ["„Werbung & Medien“ (reklam ve medya) konusunda çocuklar reklamların nasıl etki ettiğini ve hangi yöntemleri kullandığını öğrenir. İstekler ile ihtiyaçları ayırt etmeyi ve medyayı bilinçli kullanmayı öğrenirler.",
       "Birlikte bir reklama bakın ve sorun: „Reklam neyi amaçlıyor? Buna gerçekten ihtiyacımız var mı?“"]),

    hsu_bundeslaender: E("HSU", ["bundesland", "bundesländer", "bundeslaender", "deutschland", "europa", "hauptstadt", "bayern"],
      ["In Klasse 4 lernen die Kinder Deutschland und alle 16 Bundesländer mit ihren Landeshauptstädten kennen, außerdem Bayern genauer und einen ersten Blick auf Europa.",
       "Sucht gemeinsam auf einer Deutschlandkarte die Bundesländer und ihre Hauptstädte. Ein Puzzle oder ein kleines Quiz macht das Üben leichter."],
      ["În clasa a 4-a copiii învață Germania și toate cele 16 landuri cu capitalele lor, apoi Bavaria mai detaliat și o primă privire asupra Europei.",
       "Căutați împreună pe o hartă a Germaniei landurile și capitalele lor. Un puzzle sau un mic concurs face exersarea mai ușoară."],
      ["In grade 4 children learn about Germany and all 16 federal states with their capitals, look at Bavaria in more detail, and get a first view of Europe.",
       "Find the federal states and their capitals together on a map of Germany. A puzzle or a small quiz makes practice easier."],
      ["4. sınıfta çocuklar Almanya'yı ve başkentleriyle birlikte 16 eyaletin tümünü öğrenir, Bavyera'yı daha ayrıntılı tanır ve Avrupa'ya ilk bakışı atar.",
       "Bir Almanya haritasında eyaletleri ve başkentlerini birlikte bulun. Bir yapboz veya küçük bir bilgi yarışması çalışmayı kolaylaştırır."]),

    hsu_allgemein: E("HSU", [],
      ["Im Heimat- und Sachunterricht (HSU) entdecken die Kinder ihre Umwelt: Familie, Natur, Technik, Gesundheit und Zusammenleben. Sie lernen, zu beobachten, zu fragen und zu beschreiben.",
       "Sprecht im Alltag über das, was das Kind sieht und erlebt, und lasst es eigene Fragen stellen."],
      ["La Heimat- und Sachunterricht (HSU) copiii își descoperă lumea: familia, natura, tehnica, sănătatea și viața împreună. Învață să observe, să întrebe și să descrie.",
       "Vorbiți în viața de zi cu zi despre ce vede și trăiește copilul și lăsați-l să pună propriile întrebări."],
      ["In Heimat- und Sachunterricht (HSU, local and general studies), children explore their world: family, nature, technology, health and living together. They learn to observe, ask and describe.",
       "Talk in everyday life about what your child sees and experiences, and let them ask their own questions."],
      ["Heimat- und Sachunterricht (HSU, hayat bilgisi) dersinde çocuklar çevrelerini keşfeder: aile, doğa, teknik, sağlık ve birlikte yaşam. Gözlemlemeyi, soru sormayı ve anlatmayı öğrenirler.",
       "Günlük hayatta çocuğunuzun gördükleri ve yaşadıkları hakkında konuşun ve kendi sorularını sormasına izin verin."]),

    mathe_allgemein: E("Mathe", [],
      ["Im Mathematikunterricht in Bayern lernen die Kinder Rechenwege, die sie verstehen und erklären können. Wichtig ist nicht nur das Ergebnis, sondern auch der Weg dorthin.",
       "Fragt: „Wie hast du das gerechnet?“ und lasst das Kind seinen Rechenweg erklären."],
      ["La matematică în Bavaria copiii învață metode de calcul pe care le pot înțelege și explica. Important nu este doar rezultatul, ci și drumul până la el.",
       "Întrebați: „Cum ai calculat?” și lăsați copilul să-și explice metoda."],
      ["In maths lessons in Bavaria, children learn calculation methods they can understand and explain. Not only the result matters, but also the way to get there.",
       "Ask: “How did you work that out?” and let your child explain their method."],
      ["Bavyera'da matematik dersinde çocuklar anlayıp açıklayabilecekleri hesaplama yollarını öğrenir. Sadece sonuç değil, sonuca giden yol da önemlidir.",
       "„Bunu nasıl hesapladın?“ diye sorun ve çocuğunuzun çözüm yolunu açıklamasına izin verin."])
  };

  var SUBJECT_FALLBACK = { Mathe: "mathe_allgemein", Deutsch: "deutsch_allgemein", HSU: "hsu_allgemein", Englisch: "englisch_34" };

  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  }

  function resolveKey(topicKey, subject, grade) {
    var raw = String(topicKey == null ? "" : topicKey);
    if (DATA[raw]) return raw;
    var t = norm(raw);
    var subj = SUBJECTS_OK(subject) ? subject : null;
    var best = null, bestLen = 0;
    Object.keys(DATA).forEach(function (k) {
      var e = DATA[k];
      if (subj && e.subject !== subj) return;
      e.keywords.forEach(function (kw) {
        var n = norm(kw);
        if (n && t.indexOf(n) >= 0 && n.length > bestLen) { best = k; bestLen = n.length; }
      });
    });
    if (best) return best;
    if (!subj) {
      // no subject given: try all subjects
      Object.keys(DATA).forEach(function (k) {
        DATA[k].keywords.forEach(function (kw) {
          var n = norm(kw);
          if (n && t.indexOf(n) >= 0 && n.length > bestLen) { best = k; bestLen = n.length; }
        });
      });
      if (best) return best;
    }
    if (subj === "Englisch") return Number(grade) <= 2 ? "englisch_12" : "englisch_34";
    return SUBJECT_FALLBACK[subj] || "mathe_allgemein";
  }
  function SUBJECTS_OK(s) { return s === "Mathe" || s === "Deutsch" || s === "HSU" || s === "Englisch"; }

  function getEntry(topicKey, subject, grade) {
    var key = resolveKey(topicKey, subject, grade);
    var e = DATA[key];
    var out = { key: key, subject: e.subject };
    LANGS.forEach(function (l) { out[l] = e[l] || e.de; });
    return out;
  }

  function getLang() {
    try { var l = localStorage.getItem(LANG_KEY); if (LANGS.indexOf(l) >= 0) return l; } catch (_) {}
    return "de";
  }
  function setLang(l) { try { localStorage.setItem(LANG_KEY, l); } catch (_) {} }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function track(lang, subject, grade) {
    try {
      if (window.LernSchatzAnalytics && typeof window.LernSchatzAnalytics.track === "function") {
        window.LernSchatzAnalytics.track("parent_explanation_opened", { lang: lang, subject: subject, grade: Number(grade) || null });
      }
    } catch (_) {}
  }

  var CSS = ".lspe-btn{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 12px;border-radius:999px;border:1.5px solid #d9c4ea;background:#f7f1fc;color:#5b3a9a;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer}" +
    ".lspe-overlay{position:fixed;inset:0;z-index:9600;display:flex;align-items:flex-end;justify-content:center;background:rgba(50,35,70,.45)}" +
    "@media (min-width:640px){.lspe-overlay{align-items:center;padding:24px}}" +
    ".lspe-box{width:100%;max-width:520px;max-height:90vh;max-height:90dvh;box-sizing:border-box;display:flex;flex-direction:column;background:#fff;border-radius:24px 24px 0 0;color:#2f2540;box-shadow:0 -8px 30px rgba(0,0,0,.2)}" +
    "@media (min-width:640px){.lspe-box{border-radius:24px}}" +
    ".lspe-head{display:flex;align-items:center;gap:10px;padding:16px 18px 8px}.lspe-head h2{flex:1;margin:0;font-size:1.15rem;line-height:1.25}" +
    ".lspe-x{width:40px;height:40px;border-radius:50%;border:none;background:#efe7f7;color:#4a3570;font-size:20px;cursor:pointer}" +
    ".lspe-langs{display:flex;flex-wrap:wrap;gap:6px;padding:4px 18px 8px}" +
    ".lspe-lang{min-height:38px;padding:6px 12px;border-radius:999px;border:2px solid #e4d8f0;background:#fff;color:#4a3570;font:inherit;font-weight:700;cursor:pointer}" +
    ".lspe-lang.on{border-color:#8b63c9;background:#efe6fb}" +
    ".lspe-body{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px 18px calc(20px + env(safe-area-inset-bottom));line-height:1.5}" +
    ".lspe-body h3{margin:12px 0 4px;font-size:1rem;color:#5b3a9a}.lspe-body p{margin:0 0 6px}" +
    ".lspe-note{margin-top:14px;font-size:.82rem;color:#6d6280}";

  function ensureCss() {
    if (document.getElementById("lspeCss")) return;
    var s = document.createElement("style");
    s.id = "lspeCss";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var current = null;

  function renderModal() {
    var o = document.getElementById("lspeOverlay");
    if (!o || !current) return;
    var lang = current.lang;
    var ui = UI[lang] || UI.de;
    var entry = current.entry;
    var txt = entry[lang] || entry.de;
    o.querySelector(".lspe-head h2").textContent = ui.title;
    o.querySelector(".lspe-x").setAttribute("aria-label", ui.close);
    o.querySelector(".lspe-langs").innerHTML = LANGS.map(function (l) {
      return '<button type="button" class="lspe-lang' + (l === lang ? " on" : "") + '" data-lang="' + l + '" lang="' + l + '">' + esc(LANG_NAMES[l]) + "</button>";
    }).join("");
    o.querySelector(".lspe-body").innerHTML = '<div lang="' + lang + '"><h3>' + esc(ui.why) + "</h3><p>" + esc(txt.why) + "</p>" +
      "<h3>" + esc(ui.tip) + "</h3><p>" + esc(txt.tip) + "</p>" +
      '<p class="lspe-note">' + esc(ui.note) + "</p></div>";
  }

  function close() {
    var o = document.getElementById("lspeOverlay");
    if (o) o.remove();
    current = null;
  }

  function open(topicKey, subject, grade) {
    ensureCss();
    close();
    var entry = getEntry(topicKey, subject, grade);
    var subj = SUBJECTS_OK(subject) ? subject : entry.subject;
    current = { entry: entry, lang: getLang(), subject: subj, grade: grade };
    var o = document.createElement("div");
    o.id = "lspeOverlay";
    o.className = "lspe-overlay";
    o.innerHTML = '<div class="lspe-box" role="dialog" aria-modal="true"><div class="lspe-head"><h2></h2><button type="button" class="lspe-x">✕</button></div>' +
      '<div class="lspe-langs" role="group"></div><div class="lspe-body"></div></div>';
    document.body.appendChild(o);
    o.addEventListener("click", function (e) {
      if (e.target === o || (e.target.closest && e.target.closest(".lspe-x"))) { close(); return; }
      var b = e.target.closest && e.target.closest("[data-lang]");
      if (b && current) {
        current.lang = b.getAttribute("data-lang");
        setLang(current.lang);
        renderModal();
        track(current.lang, current.subject, current.grade);
      }
    });
    renderModal();
    track(current.lang, subj, grade);
  }

  function buttonHtml(topicKey, subject, grade) {
    var ui = UI[getLang()] || UI.de;
    return '<button type="button" class="lspe-btn" data-lspe-topic="' + esc(topicKey) + '" data-lspe-subject="' + esc(subject) + '" data-lspe-grade="' + esc(grade) + '" onclick="window.LSParentExplain&&window.LSParentExplain.open(this.getAttribute(\'data-lspe-topic\'),this.getAttribute(\'data-lspe-subject\'),this.getAttribute(\'data-lspe-grade\'))">👪 ' + esc(ui.btn) + "</button>";
  }

  window.LSParentExplain = {
    open: open,
    close: close,
    buttonHtml: buttonHtml,
    getEntry: getEntry,
    LANGS: LANGS.slice(),
    DATA: DATA
  };
})();
