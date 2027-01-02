(function () {
  "use strict";

  // LernSchatz – mandatory first-launch Terms & Conditions gate.
  // Storage: localStorage["ls_terms_accepted_v1"] = { accepted: true, version: "1.0", lang, acceptedAt }
  // Legacy key "ls_terms_consent_v1" (v7-features.js / onboarding-free.js) is kept in sync on acceptance.

  var KEY = "ls_terms_accepted_v1";
  var VERSION = "1.0";
  var LEGACY_KEY = "ls_terms_consent_v1";
  var LEGACY_VERSION = "2026-12-30";
  var PRIVACY_URL = "https://beatricexix.github.io/lernschatz/datenschutz";
  var AGB_URL = "https://beatricexix.github.io/lernschatz/agb";

  // Tell v7-features.js not to show its older consent dialog (this gate replaces it).
  window.__lsTermsGateInstalled = true;

  var UI = {
    de: {
      brandSub: "Lernen für die Grundschule",
      title: "Nutzungsbedingungen & Datenschutz",
      intro: "Bevor du LernSchatz nutzen kannst, bitten wir dich, unsere Allgemeinen Geschäfts- und Nutzungsbedingungen sowie unsere Datenschutzerklärung zu lesen und zu akzeptieren.",
      parents: "Wenn du noch nicht volljährig bist, müssen deine Eltern oder Erziehungsberechtigten die Bedingungen für dich lesen und akzeptieren.",
      readBtn: "AGB & Nutzungsbedingungen vollständig lesen",
      privacyLink: "Datenschutzerklärung online lesen",
      onlineAgb: "Online-Fassung der AGB",
      checkbox: "Ich habe die Allgemeinen Geschäfts- und Nutzungsbedingungen sowie die Datenschutzerklärung gelesen und akzeptiere sie.",
      accept: "Akzeptieren & Weiter",
      back: "← Zurück",
      close: "Schließen",
      readerTitle: "Nutzungsbedingungen",
      docTitle: "Allgemeine Geschäfts- und Nutzungsbedingungen für „LernSchatz“",
      stand: "Stand: Januar 2027 · Version 1.0",
      toc: "Inhalt",
      langNote: "Die deutsche Fassung ist maßgeblich.",
      endNote: "Anbieterin: Bea.triceXIX · E-Mail: bea.trice.elena.xix@gmail.com · Anbieterangaben: https://beatricexix.github.io/lernschatz/datenschutz",
      gradeTitle: "Welche Klasse besucht dein Kind?",
      gradeSub: "Wir zeigen dir dann passende Inhalte. Du kannst die Klasse später jederzeit ändern.",
      gradeLabel: "Klasse",
      gradeShort: "Kl.",
      gradeSwitch: "Klasse wechseln",
      gradeItem: "Klasse {n}",
      chooseLang: "Sprache wählen"
    },
    en: {
      brandSub: "Learning for primary school",
      title: "Terms & Conditions and Privacy",
      intro: "Before you can use LernSchatz, please read and accept our Terms & Conditions and our Privacy Policy.",
      parents: "If you are not yet of legal age, your parents or legal guardians must read and accept these terms on your behalf.",
      readBtn: "Read full Terms & Conditions",
      privacyLink: "Read the Privacy Policy online",
      onlineAgb: "Online version of the Terms",
      checkbox: "I have read and accept the Terms & Conditions and Privacy Policy.",
      accept: "Accept & Continue",
      back: "← Back",
      close: "Close",
      readerTitle: "Terms & Conditions",
      docTitle: "Terms & Conditions for “LernSchatz”",
      stand: "Last updated: January 2027 · Version 1.0",
      toc: "Contents",
      langNote: "The German version is the legally binding version. This English translation is provided for convenience only.",
      endNote: "Provider: Bea.triceXIX · Email: bea.trice.elena.xix@gmail.com · Provider details: https://beatricexix.github.io/lernschatz/datenschutz",
      gradeTitle: "Which grade is your child in?",
      gradeSub: "We’ll show matching content. You can change the grade anytime later.",
      gradeLabel: "Grade",
      gradeShort: "Grade",
      gradeSwitch: "Switch grade",
      gradeItem: "Grade {n}",
      chooseLang: "Choose language"
    }
  };

  // Merge translations for the other app languages (terms-gate-i18n.js)
  try {
    var EXTRA = window.LS_TERMS_I18N;
    if (EXTRA && EXTRA.ui) { for (var ek in EXTRA.ui) { if (!UI[ek]) UI[ek] = EXTRA.ui[ek]; } }
  } catch (_) {}

  // Languages supported by the app (same list/order as the Home language selector)
  var LANGS = [
    { code: "de", name: "Deutsch" }, { code: "en", name: "English" }, { code: "fr", name: "Français" },
    { code: "ro", name: "Română" }, { code: "tr", name: "Türkçe" }, { code: "pl", name: "Polski" },
    { code: "ru", name: "Русский" }, { code: "ar", name: "العربية" }, { code: "it", name: "Italiano" },
    { code: "es", name: "Español" }, { code: "uk", name: "Українська" }, { code: "fa", name: "فارسی" },
    { code: "sr", name: "Srpski" }
  ];
  var RTL = { ar: true, fa: true };
  function isSupported(c) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === c) return true; return false; }
  function langName(c) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === c) return LANGS[i].name; return c; }
  function isRtlLang(c) { return !!RTL[c]; }

  // Each section: { t: title, b: [ paragraphs | { ul: [...] } ] }
  var TERMS = {
    de: [
      { t: "§ 1 Geltungsbereich, Anbieter und Vertragsschluss", b: [
        "(1) Diese Allgemeinen Geschäfts- und Nutzungsbedingungen (nachfolgend „Nutzungsbedingungen“) gelten für die Nutzung der mobilen Anwendung „LernSchatz“ (nachfolgend „App“) sowie aller damit verbundenen Dienste, Inhalte und Funktionen, einschließlich kostenloser und kostenpflichtiger Inhalte.",
        "(2) Anbieterin der App und Vertragspartnerin der Nutzerinnen und Nutzer ist die Entwicklerin unter der Marke „Bea.triceXIX“, E-Mail: bea.trice.elena.xix@gmail.com (nachfolgend „Anbieterin“). Die vollständigen gesetzlichen Anbieterangaben sind online unter https://beatricexix.github.io/lernschatz/datenschutz abrufbar.",
        "(3) Mit dem Herunterladen, Installieren oder Nutzen der App kommt zwischen der Nutzerin bzw. dem Nutzer (nachfolgend „Nutzer“) und der Anbieterin ein Nutzungsvertrag zustande. Bei der ersten Nutzung der App wird der Nutzer aufgefordert, diese Nutzungsbedingungen und die Datenschutzerklärung zu lesen und durch aktives Setzen des entsprechenden Häkchens sowie Betätigen der Schaltfläche „Akzeptieren & Weiter“ ausdrücklich zu akzeptieren. Ohne diese Zustimmung ist eine Nutzung der App nicht möglich.",
        "(4) Abweichende, entgegenstehende oder ergänzende Bedingungen des Nutzers werden nicht Vertragsbestandteil, es sei denn, die Anbieterin stimmt ihrer Geltung ausdrücklich schriftlich zu.",
        "(5) Der Nutzer kann diese Nutzungsbedingungen jederzeit in der App einsehen. Die jeweils aktuelle Fassung ist außerdem unter " + AGB_URL + " abrufbar."
      ] },
      { t: "§ 2 Leistungsbeschreibung und kein Lernerfolgs- oder Notenversprechen", b: [
        "(1) LernSchatz ist eine ergänzende digitale Lern-App für Kinder im Grundschulalter (Klassen 1 bis 4). Sie bietet unter anderem digitale Arbeitsblätter, Übungen, Quizze, Lernspiele, Karteikarten und Wissensangebote, die das Lernen zu Hause oder in der Schule begleiten und unterstützen sollen.",
        "(2) Die App ist ein zusätzliches Übungsangebot. Sie ersetzt weder den Schulunterricht noch die individuelle Förderung durch Lehrkräfte, Eltern oder andere Betreuungspersonen und stellt keine pädagogische, psychologische oder sonstige fachliche Beratung dar.",
        "(3) Die Anbieterin schuldet keinen bestimmten Lernerfolg. Insbesondere wird keine Garantie oder Zusicherung dafür übernommen, dass sich durch die Nutzung der App Schulnoten, Testergebnisse, Prüfungsleistungen oder der Leistungsstand eines Kindes verbessern oder ein bestimmtes Lernziel erreicht wird. Lernerfolge hängen von zahlreichen Faktoren außerhalb des Einflussbereichs der Anbieterin ab, insbesondere vom Kind selbst, vom Unterricht und von der häuslichen Unterstützung.",
        "(4) Die Anbieterin ist bemüht, Inhalte fachlich richtig, aktuell und am Lehrplan orientiert zu gestalten. Eine Gewähr dafür, dass die Inhalte vollständig, fehlerfrei, mit dem jeweils gültigen Lehrplan eines bestimmten Bundeslandes identisch oder für jeden individuellen Lernstand geeignet sind, wird jedoch nicht übernommen. Hinweise auf Fehler sind jederzeit willkommen und können an die oben genannte E-Mail-Adresse gesendet werden.",
        "(5) Der konkrete Leistungsumfang ergibt sich aus der jeweils aktuellen Version der App und der Beschreibung im jeweiligen App-Store. Teile der Inhalte können kostenlos, andere nur nach Erwerb eines Abonnements oder Einzelkaufs verfügbar sein."
      ] },
      { t: "§ 3 Nutzung durch Minderjährige und Aufsichtspflicht der Eltern", b: [
        "(1) Die App richtet sich an Kinder im Grundschulalter und damit überwiegend an minderjährige Nutzer. Minderjährige dürfen die App nur nutzen, wenn ihre Eltern oder sonstigen gesetzlichen Vertreter diesen Nutzungsbedingungen zugestimmt haben.",
        "(2) Ist der Nutzer minderjährig, müssen die Eltern oder Erziehungsberechtigten diese Nutzungsbedingungen und die Datenschutzerklärung vor der ersten Nutzung für das Kind lesen und akzeptieren. Mit der Zustimmung erklären die Eltern oder Erziehungsberechtigten, dass sie hierzu berechtigt sind.",
        "(3) Eltern und Erziehungsberechtigte sind dafür verantwortlich, die Nutzung der App durch ihr Kind in angemessenem Umfang zu begleiten und zu beaufsichtigen, insbesondere die Dauer der Nutzung, die Auswahl geeigneter Inhalte sowie etwaige Käufe innerhalb der App.",
        "(4) Käufe und Abonnements innerhalb der App sollen nur durch Eltern oder Erziehungsberechtigte bzw. mit deren ausdrücklicher Zustimmung vorgenommen werden. Es wird empfohlen, die Kauf- und Jugendschutzeinstellungen des Google-Play-Kontos (z. B. Authentifizierung bei Käufen, Family Link) zu nutzen.",
        "(5) Eltern und Erziehungsberechtigte haften im Rahmen der gesetzlichen Vorschriften für Pflichtverletzungen, die auf einer Verletzung ihrer Aufsichtspflicht beruhen."
      ] },
      { t: "§ 4 Nutzungsrechte, Urheberrecht und unzulässige Nutzung", b: [
        "(1) Sämtliche Inhalte der App, insbesondere Texte, Aufgaben, Arbeitsblätter, Illustrationen, Grafiken, Figuren und Charaktere (einschließlich der Monster- und Tierfiguren), Animationen, Audioinhalte, Designs, Logos sowie der Programmcode, sind urheberrechtlich und gegebenenfalls durch weitere Schutzrechte geschützt und stehen – soweit nicht anders gekennzeichnet – der Anbieterin oder ihren Lizenzgebern zu.",
        "(2) Die Anbieterin räumt dem Nutzer ein einfaches, nicht ausschließliches, nicht übertragbares, nicht unterlizenzierbares und widerrufliches Recht ein, die App und ihre Inhalte für eigene private, nicht kommerzielle Lernzwecke zu nutzen. Für rechtmäßig erworbene kostenpflichtige Inhalte gilt dieses Nutzungsrecht für die Dauer des jeweiligen Abonnements bzw. – bei Einzelkäufen – zeitlich unbeschränkt, solange die App bestimmungsgemäß betrieben wird.",
        "(3) Ohne vorherige schriftliche Zustimmung der Anbieterin ist es insbesondere nicht gestattet,",
        { ul: [
          "Inhalte der App zu vervielfältigen, zu verbreiten, öffentlich wiederzugeben, zu veröffentlichen oder kommerziell zu verwerten, soweit dies nicht gesetzlich ausdrücklich erlaubt ist (z. B. Privatkopie im gesetzlich zulässigen Rahmen) oder eine Funktion der App dies vorsieht (z. B. Ausdrucken von Arbeitsblättern für den eigenen Lerngebrauch);",
          "Inhalte automatisiert auszulesen, zu sammeln oder zu extrahieren (z. B. durch Scraping oder Bots);",
          "die App zu bearbeiten, zu dekompilieren, zu disassemblieren oder zurückzuentwickeln (Reverse Engineering), soweit dies nicht nach §§ 69d, 69e UrhG zwingend erlaubt ist;",
          "Schutzmechanismen, technische Sperren, Zugriffsbeschränkungen oder Bezahlschranken der App zu umgehen, zu entfernen oder zu manipulieren;",
          "die App oder ihre Inhalte für rechtswidrige Zwecke zu verwenden oder die Funktionsfähigkeit der App zu beeinträchtigen."
        ] },
        "(4) Bei einem schuldhaften Verstoß gegen diesen § 4 kann die Anbieterin das Nutzungsrecht beenden und die Nutzung der App sperren (§ 10). Gesetzliche Ansprüche, insbesondere auf Unterlassung und Schadensersatz, bleiben unberührt."
      ] },
      { t: "§ 5 Verfügbarkeit, Updates und Leistungsänderungen", b: [
        "(1) Die Anbieterin ist bemüht, die App möglichst zuverlässig bereitzustellen. Eine jederzeitige, ununterbrochene und fehlerfreie Verfügbarkeit kann jedoch nicht gewährleistet werden. Die meisten Funktionen der App stehen offline zur Verfügung; einzelne Funktionen können eine Internetverbindung oder Dienste Dritter (z. B. Google Play) voraussetzen. Offline bis zu 7 Tage nutzbar; danach kurze Internetverbindung zur Abo-Bestätigung nötig.",
        "(2) Die Anbieterin kann die App und ihre Inhalte weiterentwickeln, aktualisieren und an technische, rechtliche oder inhaltliche Erfordernisse anpassen. Hierzu können Updates über den jeweiligen App-Store bereitgestellt werden, deren Installation für die weitere Nutzung erforderlich sein kann.",
        "(3) Die Anbieterin darf Funktionen oder kostenlose Inhalte ändern, erweitern, einschränken oder einstellen, sofern dies aus triftigem Grund erforderlich ist (z. B. technische Weiterentwicklung, Änderung gesetzlicher Vorgaben, Schutz vor Missbrauch) und die berechtigten Interessen der Nutzer angemessen berücksichtigt werden. Bereits erworbene kostenpflichtige Inhalte bleiben hiervon unberührt, soweit dies dem Nutzer zumutbar ist; zwingende gesetzliche Rechte der Nutzer bleiben unberührt.",
        "(4) Wartungsarbeiten, Sicherheitsupdates oder Störungen bei Drittanbietern können zu vorübergehenden Einschränkungen führen."
      ] },
      { t: "§ 6 In-App-Käufe, Abonnements, Kündigung und Widerrufsrecht", b: [
        "(1) Einzelne Inhalte der App können kostenpflichtig sein. Kostenpflichtige Abonnements und Einzelkäufe werden ausschließlich über das Abrechnungssystem von Google Play (Google Play Billing) abgewickelt. Für den Kauf gelten ergänzend die Nutzungsbedingungen von Google Play. Die Anbieterin erhält vom Nutzer keine Zahlungsdaten wie Kreditkarten- oder Bankdaten.",
        "(2) Die Inhalte sind nach Klassenstufen getrennt. Ein Abonnement für eine Klasse schaltet ausschließlich die Inhalte dieser Klasse frei. Es werden – Stand dieser Fassung – folgende monatliche Abonnements angeboten: Klasse 1: 10,00 € pro Monat; Klasse 2: 11,99 € pro Monat; Klasse 3: 13,99 € pro Monat; Klasse 4: 15,00 € pro Monat. Maßgeblich sind die im Google Play Store zum Zeitpunkt des Kaufs angezeigten Preise, die gegebenenfalls Steuern enthalten. Einzelkäufe ohne Abonnement sind – sofern angeboten – separat als Einmalzahlung über Google Play möglich.",
        "(3) Abonnements verlängern sich automatisch um den jeweils vereinbarten Zeitraum, sofern sie nicht vor Ablauf des aktuellen Abrechnungszeitraums gekündigt werden. Die Kündigung erfolgt durch den Nutzer selbst in den Einstellungen des Google-Play-Kontos unter „Zahlungen und Abos“ → „Abos“. Eine Kündigung gegenüber der Anbieterin ist ebenfalls möglich; die Anbieterin wird den Nutzer dann bei der Kündigung über Google Play unterstützen. Die Verwaltung von Abonnements und etwaige Erstattungsanfragen erfolgen über das Google-Play-Konto nach den Bedingungen von Google Play.",
        "(4) Widerrufsrecht für Verbraucher: Verbrauchern steht bei außerhalb von Geschäftsräumen geschlossenen Verträgen und Fernabsatzverträgen grundsätzlich ein gesetzliches Widerrufsrecht von 14 Tagen zu. Bei Verträgen über die Bereitstellung digitaler Inhalte, die nicht auf einem körperlichen Datenträger geliefert werden, erlischt das Widerrufsrecht, wenn die Anbieterin mit der Ausführung des Vertrags begonnen hat, nachdem der Verbraucher ausdrücklich zugestimmt hat, dass mit der Ausführung vor Ablauf der Widerrufsfrist begonnen wird, und seine Kenntnis davon bestätigt hat, dass er durch seine Zustimmung mit Beginn der Ausführung sein Widerrufsrecht verliert (§ 356 Abs. 5 BGB). Bei Dienstleistungen erlischt das Widerrufsrecht unter entsprechenden Voraussetzungen mit vollständiger Erbringung der Dienstleistung (§ 356 Abs. 4 BGB).",
        "(5) Da Käufe über Google Play abgewickelt werden, können Widerruf und Erstattung auch über die von Google Play bereitgestellten Funktionen erklärt bzw. beantragt werden. Zwingende gesetzliche Widerrufs- und Verbraucherrechte bleiben in jedem Fall unberührt."
      ] },
      { t: "§ 7 Datenschutz", b: [
        "(1) Der Schutz personenbezogener Daten ist der Anbieterin wichtig, insbesondere weil die App von Kindern genutzt wird. Informationen darüber, welche Daten bei der Nutzung der App verarbeitet werden, zu welchen Zwecken und auf welcher Rechtsgrundlage dies geschieht und welche Rechte den betroffenen Personen zustehen, enthält die Datenschutzerklärung der Anbieterin, die unter " + PRIVACY_URL + " abrufbar ist.",
        "(2) Die Verarbeitung personenbezogener Daten erfolgt im Einklang mit der Datenschutz-Grundverordnung (DSGVO) und den weiteren anwendbaren Datenschutzgesetzen.",
        "(3) Lernfortschritte, Einstellungen und Profildaten werden grundsätzlich lokal auf dem Gerät des Nutzers gespeichert, soweit die Datenschutzerklärung nichts anderes beschreibt. Beim Löschen der App oder der App-Daten können lokal gespeicherte Daten verloren gehen."
      ] },
      { t: "§ 8 Gewährleistung und Haftungsbeschränkung", b: [
        "(1) Es gelten die gesetzlichen Gewährleistungsrechte. Bei digitalen Produkten stehen Verbrauchern die besonderen Vorschriften für Verträge über digitale Produkte (§§ 327 ff. BGB) zu.",
        "(2) Die Anbieterin haftet unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, die auf einer vorsätzlichen oder fahrlässigen Pflichtverletzung der Anbieterin, ihrer gesetzlichen Vertreter oder Erfüllungsgehilfen beruhen, sowie für Schäden, die auf Vorsatz oder grober Fahrlässigkeit beruhen. Unbeschränkt haftet die Anbieterin außerdem nach dem Produkthaftungsgesetz sowie im Umfang einer von ihr ausdrücklich übernommenen Garantie.",
        "(3) Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht (Kardinalpflicht) ist die Haftung der Anbieterin der Höhe nach auf den bei Vertragsschluss vorhersehbaren, vertragstypischen Schaden begrenzt. Wesentliche Vertragspflichten sind solche Pflichten, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung der Nutzer regelmäßig vertrauen darf.",
        "(4) Im Übrigen ist die Haftung der Anbieterin für leicht fahrlässige Pflichtverletzungen ausgeschlossen. Dies gilt insbesondere für indirekte Schäden und Folgeschäden, soweit diese nicht auf der Verletzung einer Kardinalpflicht beruhen.",
        "(5) Soweit gesetzlich zulässig, haftet die Anbieterin nicht für Datenverluste, die darauf beruhen, dass der Nutzer keine eigenen Sicherungen vorgenommen hat, oder die durch Defekte, Verlust, Beschädigung oder Zurücksetzen des Endgeräts entstehen. Die Anbieterin haftet ferner nicht für Schulnoten, Prüfungsergebnisse oder sonstige schulische Leistungen.",
        "(6) Die Anbieterin haftet nicht für Ausfälle oder Störungen, die durch Plattformen, Geräte, Netzbetreiber oder sonstige Dienste Dritter verursacht werden (z. B. Google Play, Internetverbindung), sowie für Ereignisse höherer Gewalt, soweit sie diese nicht zu vertreten hat.",
        "(7) Die vorstehenden Haftungsbeschränkungen gelten auch zugunsten der gesetzlichen Vertreter und Erfüllungsgehilfen der Anbieterin. Eine Änderung der Beweislast zum Nachteil des Nutzers ist mit den vorstehenden Regelungen nicht verbunden."
      ] },
      { t: "§ 9 Freistellung", b: [
        "(1) Der Nutzer stellt die Anbieterin von Ansprüchen Dritter frei, die diese wegen einer vom Nutzer schuldhaft verursachten Verletzung dieser Nutzungsbedingungen oder wegen einer vom Nutzer schuldhaft verursachten Verletzung von Rechten Dritter (insbesondere Urheber-, Marken- oder Persönlichkeitsrechten) im Zusammenhang mit der Nutzung der App gegen die Anbieterin geltend machen.",
        "(2) Die Freistellung umfasst auch die angemessenen Kosten der Rechtsverteidigung. Die Anbieterin wird den Nutzer über geltend gemachte Ansprüche unverzüglich informieren und ihm, soweit möglich, Gelegenheit zur Stellungnahme geben.",
        "(3) Für minderjährige Nutzer gelten die gesetzlichen Vorschriften über deren Verantwortlichkeit und die Verantwortlichkeit ihrer gesetzlichen Vertreter."
      ] },
      { t: "§ 10 Sperrung und Beendigung der Nutzung", b: [
        "(1) Der Nutzer kann die Nutzung der App jederzeit beenden, indem er sie von seinem Gerät deinstalliert. Laufende Abonnements sind zusätzlich über Google Play zu kündigen.",
        "(2) Die Anbieterin kann den Zugang zu Inhalten der App sperren oder das Nutzungsverhältnis beenden, wenn der Nutzer erheblich oder wiederholt gegen diese Nutzungsbedingungen verstößt oder die App missbräuchlich verwendet, insbesondere bei rechtswidriger Nutzung, Umgehung von Bezahlschranken oder Verletzung von Schutzrechten. Dabei werden die berechtigten Interessen des Nutzers berücksichtigt. Zwingende gesetzliche Rechte, insbesondere im Hinblick auf bereits bezahlte Inhalte, bleiben unberührt.",
        "(3) Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt für beide Seiten unberührt."
      ] },
      { t: "§ 11 Änderungen dieser Nutzungsbedingungen", b: [
        "(1) Die Anbieterin kann diese Nutzungsbedingungen ändern, wenn hierfür ein triftiger Grund besteht, insbesondere aufgrund von Änderungen der Rechtslage oder der Rechtsprechung, aufgrund technischer Weiterentwicklungen oder Änderungen des Funktionsumfangs der App oder zur Schließung von Regelungslücken, und sofern die Änderung den Nutzer nicht unangemessen benachteiligt.",
        "(2) Über wesentliche Änderungen wird der Nutzer in geeigneter Weise informiert, insbesondere durch einen Hinweis in der App oder unter der oben genannten Internetadresse.",
        "(3) Wesentliche Änderungen werden erst wirksam, wenn der Nutzer ihnen zugestimmt hat. Hierzu kann die Zustimmung bei einem erneuten Start der App über einen Bestätigungsdialog eingeholt werden. Stimmt der Nutzer nicht zu, kann die App gegebenenfalls nicht weiter genutzt werden; zwingende gesetzliche Rechte des Nutzers bleiben unberührt."
      ] },
      { t: "§ 12 Streitbeilegung und Verbraucherschlichtung (§ 36 VSBG)", b: [
        "(1) Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit, die unter https://ec.europa.eu/consumers/odr erreichbar ist.",
        "(2) Die Anbieterin ist nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 Verbraucherstreitbeilegungsgesetz – VSBG).",
        "(3) Bei Fragen oder Beschwerden kann sich der Nutzer jederzeit direkt per E-Mail an bea.trice.elena.xix@gmail.com wenden. Die Anbieterin ist bemüht, Anliegen schnell und einvernehmlich zu klären."
      ] },
      { t: "§ 13 Anwendbares Recht, Gerichtsstand und salvatorische Klausel", b: [
        "(1) Für diese Nutzungsbedingungen und alle Rechtsbeziehungen zwischen dem Nutzer und der Anbieterin gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG).",
        "(2) Ist der Nutzer Verbraucher mit gewöhnlichem Aufenthalt in einem anderen Staat, bleiben die zwingenden Bestimmungen des Verbraucherschutzrechts dieses Staates unberührt, soweit sie dem Nutzer einen weitergehenden Schutz gewähren (Art. 6 Abs. 2 Rom-I-Verordnung). Gesetzliche Gerichtsstände bleiben unberührt.",
        "(3) Sollten einzelne Bestimmungen dieser Nutzungsbedingungen ganz oder teilweise unwirksam oder undurchführbar sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen davon unberührt. An die Stelle der unwirksamen oder undurchführbaren Bestimmung tritt die gesetzliche Regelung.",
        "(4) Bei Widersprüchen zwischen der deutschen Fassung dieser Nutzungsbedingungen und einer Übersetzung ist die deutsche Fassung maßgeblich."
      ] }
    ],
    en: [
      { t: "§ 1 Scope, provider and conclusion of contract", b: [
        "(1) These Terms & Conditions (hereinafter “Terms”) apply to the use of the mobile application “LernSchatz” (hereinafter “App”) and all related services, content and features, including free and paid content.",
        "(2) The provider of the App and the user’s contractual partner is the developer operating under the brand “Bea.triceXIX”, email: bea.trice.elena.xix@gmail.com (hereinafter “Provider”). The full statutory provider details are available online at https://beatricexix.github.io/lernschatz/datenschutz.",
        "(3) By downloading, installing or using the App, a user agreement is concluded between the user and the Provider. On first use, the user is asked to read these Terms and the Privacy Policy and to expressly accept them by actively ticking the relevant checkbox and tapping “Accept & Continue”. The App cannot be used without this consent.",
        "(4) Any deviating, conflicting or supplementary terms of the user do not become part of the contract unless the Provider expressly agrees to them in writing.",
        "(5) The user can view these Terms in the App at any time. The current version is also available at " + AGB_URL + "."
      ] },
      { t: "§ 2 Description of services and no promise of learning success or grades", b: [
        "(1) LernSchatz is a supplementary digital learning app for primary school children (grades 1 to 4). It offers, among other things, digital worksheets, exercises, quizzes, learning games, flashcards and knowledge content intended to accompany and support learning at home or at school.",
        "(2) The App is an additional practice tool. It replaces neither school lessons nor individual support by teachers, parents or other caregivers, and it does not constitute educational, psychological or other professional advice.",
        "(3) The Provider does not owe any particular learning outcome. In particular, no guarantee or assurance is given that using the App will improve a child’s school grades, test results, exam performance or level of achievement, or that any particular learning goal will be reached. Learning outcomes depend on many factors outside the Provider’s control, in particular the child, the lessons and support at home.",
        "(4) The Provider strives to make content accurate, up to date and aligned with the curriculum. However, no warranty is given that the content is complete, error-free, identical to the current curriculum of any particular federal state, or suitable for every individual learning level. Reports of errors are always welcome and can be sent to the email address above.",
        "(5) The specific scope of services is determined by the current version of the App and the description in the relevant app store. Some content may be free, while other content may only be available after purchasing a subscription or a one-time purchase."
      ] },
      { t: "§ 3 Use by minors and parents’ duty of supervision", b: [
        "(1) The App is aimed at primary school children and therefore mainly at minors. Minors may only use the App if their parents or other legal guardians have agreed to these Terms.",
        "(2) If the user is a minor, the parents or legal guardians must read and accept these Terms and the Privacy Policy on behalf of the child before first use. By accepting, the parents or legal guardians confirm that they are authorised to do so.",
        "(3) Parents and legal guardians are responsible for accompanying and supervising their child’s use of the App to an appropriate extent, in particular the duration of use, the choice of suitable content and any in-app purchases.",
        "(4) Purchases and subscriptions within the App should only be made by parents or legal guardians or with their express consent. It is recommended to use the purchase and parental control settings of the Google Play account (e.g. authentication for purchases, Family Link).",
        "(5) Parents and legal guardians are liable within the scope of statutory provisions for breaches of duty resulting from a breach of their duty of supervision."
      ] },
      { t: "§ 4 Rights of use, copyright and prohibited use", b: [
        "(1) All content of the App, in particular texts, exercises, worksheets, illustrations, graphics, figures and characters (including the monster and animal characters), animations, audio content, designs, logos and the program code, is protected by copyright and, where applicable, other intellectual property rights and belongs – unless otherwise indicated – to the Provider or its licensors.",
        "(2) The Provider grants the user a simple, non-exclusive, non-transferable, non-sublicensable and revocable right to use the App and its content for the user’s own private, non-commercial learning purposes. For lawfully purchased paid content, this right applies for the duration of the respective subscription or – for one-time purchases – for an unlimited period, as long as the App is operated as intended.",
        "(3) Without the Provider’s prior written consent, it is in particular not permitted to:",
        { ul: [
          "reproduce, distribute, publicly display, publish or commercially exploit content of the App, unless expressly permitted by law (e.g. private copies within the legally permitted scope) or unless a feature of the App provides for it (e.g. printing worksheets for personal learning use);",
          "read out, collect or extract content by automated means (e.g. scraping or bots);",
          "modify, decompile, disassemble or reverse engineer the App, unless mandatorily permitted under Sections 69d and 69e of the German Copyright Act (UrhG);",
          "circumvent, remove or manipulate protection mechanisms, technical locks, access restrictions or paywalls of the App;",
          "use the App or its content for unlawful purposes or impair the functioning of the App."
        ] },
        "(4) In the event of a culpable breach of this § 4, the Provider may terminate the right of use and block use of the App (§ 10). Statutory claims, in particular for injunctive relief and damages, remain unaffected."
      ] },
      { t: "§ 5 Availability, updates and changes to services", b: [
        "(1) The Provider strives to provide the App as reliably as possible. However, availability at all times, without interruption and without errors cannot be guaranteed. Most features of the App are available offline; some features may require an internet connection or third-party services (e.g. Google Play).",
        "(2) The Provider may further develop, update and adapt the App and its content to technical, legal or content-related requirements. Updates may be provided via the relevant app store, and installing them may be necessary for continued use.",
        "(3) The Provider may change, extend, restrict or discontinue features or free content where this is necessary for a valid reason (e.g. technical development, changes in legal requirements, protection against misuse) and the legitimate interests of users are duly taken into account. Paid content already purchased remains unaffected insofar as this is reasonable for the user; mandatory statutory rights of users remain unaffected.",
        "(4) Maintenance work, security updates or disruptions at third-party providers may lead to temporary restrictions."
      ] },
      { t: "§ 6 In-app purchases, subscriptions, cancellation and right of withdrawal", b: [
        "(1) Some content of the App may be subject to a fee. Paid subscriptions and one-time purchases are processed exclusively via the Google Play billing system (Google Play Billing). The Google Play Terms of Service apply in addition. The Provider does not receive payment data such as credit card or bank details from the user.",
        "(2) Content is separated by grade. A subscription for one grade unlocks only the content of that grade. As of this version, the following monthly subscriptions are offered: Grade 1: €10.00 per month; Grade 2: €11.99 per month; Grade 3: €13.99 per month; Grade 4: €15.00 per month. The prices displayed in the Google Play Store at the time of purchase, which may include taxes, are decisive. One-time purchases without a subscription are – where offered – available separately via Google Play.",
        "(3) Subscriptions renew automatically for the agreed period unless cancelled before the end of the current billing period. The user cancels in the Google Play account settings under “Payments & subscriptions” → “Subscriptions”. Cancellation towards the Provider is also possible; the Provider will then assist the user with cancellation via Google Play. Subscription management and any refund requests are handled via the Google Play account in accordance with the Google Play terms.",
        "(4) Right of withdrawal for consumers: Consumers generally have a statutory right of withdrawal of 14 days for contracts concluded outside business premises and distance contracts. For contracts for the supply of digital content not supplied on a tangible medium, the right of withdrawal expires if the Provider has begun performance of the contract after the consumer has expressly consented to performance beginning before the end of the withdrawal period and has acknowledged that, by giving consent, the consumer loses the right of withdrawal once performance begins (Section 356(5) BGB). For services, the right of withdrawal expires under corresponding conditions once the service has been fully performed (Section 356(4) BGB).",
        "(5) As purchases are processed via Google Play, withdrawal and refunds can also be declared or requested via the functions provided by Google Play. Mandatory statutory withdrawal and consumer rights remain unaffected in any case."
      ] },
      { t: "§ 7 Data protection", b: [
        "(1) Protecting personal data is important to the Provider, especially because the App is used by children. Information on which data is processed when using the App, for which purposes and on which legal basis, and which rights data subjects have, is provided in the Provider’s Privacy Policy, available at " + PRIVACY_URL + ".",
        "(2) Personal data is processed in accordance with the General Data Protection Regulation (GDPR) and other applicable data protection laws.",
        "(3) Learning progress, settings and profile data are generally stored locally on the user’s device, unless the Privacy Policy states otherwise. Uninstalling the App or deleting app data may result in the loss of locally stored data."
      ] },
      { t: "§ 8 Warranty and limitation of liability", b: [
        "(1) The statutory warranty rights apply. For digital products, consumers are entitled to the special provisions for contracts for digital products (Sections 327 et seq. BGB).",
        "(2) The Provider is liable without limitation for damages resulting from injury to life, body or health caused by an intentional or negligent breach of duty by the Provider, its legal representatives or vicarious agents, and for damages caused by intent or gross negligence. The Provider is also liable without limitation under the German Product Liability Act (Produkthaftungsgesetz) and to the extent of any guarantee expressly assumed by it.",
        "(3) In the event of a slightly negligent breach of an essential contractual obligation (cardinal obligation), the Provider’s liability is limited in amount to the foreseeable damage typical for this type of contract at the time the contract was concluded. Essential contractual obligations are obligations whose fulfilment makes the proper performance of the contract possible in the first place and on whose compliance the user may regularly rely.",
        "(4) Otherwise, the Provider’s liability for slightly negligent breaches of duty is excluded. This applies in particular to indirect and consequential damages, insofar as these are not based on the breach of a cardinal obligation.",
        "(5) To the extent permitted by law, the Provider is not liable for data loss resulting from the user not having made their own backups, or caused by defects, loss, damage or resetting of the device. Furthermore, the Provider is not liable for school grades, exam results or other academic performance.",
        "(6) The Provider is not liable for failures or disruptions caused by platforms, devices, network operators or other third-party services (e.g. Google Play, internet connection), or for events of force majeure, insofar as it is not responsible for them.",
        "(7) The above limitations of liability also apply in favour of the Provider’s legal representatives and vicarious agents. The above provisions do not shift the burden of proof to the detriment of the user."
      ] },
      { t: "§ 9 Indemnification", b: [
        "(1) The user shall indemnify the Provider against third-party claims asserted against the Provider due to a culpable breach of these Terms by the user or due to a culpable infringement of third-party rights (in particular copyrights, trademarks or personal rights) by the user in connection with the use of the App.",
        "(2) The indemnification also covers reasonable costs of legal defence. The Provider will inform the user of asserted claims without undue delay and, where possible, give the user the opportunity to comment.",
        "(3) For minor users, the statutory provisions on their responsibility and the responsibility of their legal representatives apply."
      ] },
      { t: "§ 10 Blocking and termination of use", b: [
        "(1) The user may stop using the App at any time by uninstalling it from the device. Ongoing subscriptions must additionally be cancelled via Google Play.",
        "(2) The Provider may block access to content of the App or terminate the user relationship if the user materially or repeatedly breaches these Terms or misuses the App, in particular in the case of unlawful use, circumvention of paywalls or infringement of intellectual property rights. The legitimate interests of the user will be taken into account. Mandatory statutory rights, in particular with regard to content already paid for, remain unaffected.",
        "(3) The right of either party to terminate for good cause remains unaffected."
      ] },
      { t: "§ 11 Changes to these Terms", b: [
        "(1) The Provider may amend these Terms if there is a valid reason, in particular due to changes in the law or case law, technical developments or changes to the App’s features, or to close gaps in the provisions, and provided that the change does not unreasonably disadvantage the user.",
        "(2) The user will be informed of material changes in an appropriate manner, in particular by a notice in the App or at the website address mentioned above.",
        "(3) Material changes only take effect once the user has agreed to them. For this purpose, consent may be requested via a confirmation dialog when the App is started again. If the user does not agree, continued use of the App may not be possible; mandatory statutory rights of the user remain unaffected."
      ] },
      { t: "§ 12 Dispute resolution and consumer arbitration (§ 36 VSBG)", b: [
        "(1) The European Commission provides a platform for online dispute resolution, available at https://ec.europa.eu/consumers/odr.",
        "(2) The Provider is neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board (Section 36 of the German Consumer Dispute Resolution Act – VSBG).",
        "(3) For questions or complaints, the user can contact the Provider directly at any time by email at bea.trice.elena.xix@gmail.com. The Provider strives to resolve concerns quickly and amicably."
      ] },
      { t: "§ 13 Applicable law, jurisdiction and severability", b: [
        "(1) These Terms and all legal relationships between the user and the Provider are governed by the laws of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods (CISG).",
        "(2) If the user is a consumer habitually resident in another country, the mandatory consumer protection provisions of that country remain unaffected insofar as they grant the user greater protection (Art. 6(2) Rome I Regulation). Statutory places of jurisdiction remain unaffected.",
        "(3) Should individual provisions of these Terms be or become invalid or unenforceable in whole or in part, the validity of the remaining provisions shall remain unaffected. The statutory provision shall replace the invalid or unenforceable provision.",
        "(4) In the event of discrepancies between the German version of these Terms and a translation, the German version prevails."
      ] }
    ]
  };

  try {
    var EXTRA_T = window.LS_TERMS_I18N;
    if (EXTRA_T && EXTRA_T.terms) { for (var tk in EXTRA_T.terms) { if (!TERMS[tk]) TERMS[tk] = EXTRA_T.terms[tk]; } }
  } catch (_) {}

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function linkify(s) {
    return esc(s).replace(/(https:\/\/[^\s)]+)/g, function (u) {
      var clean = u.replace(/[.,]$/, "");
      var tail = u.slice(clean.length);
      return '<a href="' + clean + '" data-ext="1" target="_blank" rel="noopener">' + clean + "</a>" + tail;
    });
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (_) {} }

  function isAccepted() {
    try {
      var raw = lsGet(KEY);
      if (!raw) return false;
      var o = JSON.parse(raw);
      return !!(o && o.accepted === true && o.version === VERSION);
    } catch (_) { return false; }
  }

  function detectLang() {
    var l = lsGet("ls_lang") || lsGet("lernschatz_lang") || "";
    if (!l) { try { l = (navigator.language || "de").slice(0, 2); } catch (_) { l = "de"; } }
    l = String(l).toLowerCase().slice(0, 2);
    return isSupported(l) && UI[l] ? l : "de";
  }

  // Keep the rest of the app in sync with the language chosen in the Terms gate.
  var syncingLang = false;
  function syncAppLanguage(code) {
    lsSet("ls_lang", code);
    syncingLang = true;
    try {
      var sel = document.getElementById("lang");
      if (sel) {
        sel.value = code;
        sel.dispatchEvent(new Event("change"));
      } else {
        window.dispatchEvent(new CustomEvent("lernschatz:langchange", { detail: code }));
      }
    } catch (_) {}
    syncingLang = false;
  }

  function openExternal(url) {
    try {
      if (window.LernSchatzBilling && typeof window.LernSchatzBilling.openExternalUrl === "function") {
        window.LernSchatzBilling.openExternalUrl(url);
        return;
      }
    } catch (_) {}
    try { window.open(url, "_blank", "noopener"); } catch (_) {}
  }

  // ---------- state ----------
  var lang = detectLang();
  var overlay = null;
  var mode = null; // "gate" | "reader" (blocking) | "standalone" (opened later via openReader)
  var checked = false;
  var prevFocus = null;
  var langMenuOpen = false;

  function t(k) { return (UI[lang] && UI[lang][k]) || UI.de[k] || k; }

  function lockScroll(on) {
    document.documentElement.classList.toggle("ls-tg-lock", !!on);
    if (document.body) document.body.classList.toggle("ls-tg-lock", !!on);
  }

  function removeOldConsent() {
    var old = document.getElementById("v7ConsentModal");
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function langToggleHtml() {
    var items = LANGS.map(function (L) {
      var active = L.code === lang;
      return '<button type="button" class="ls-tg-langopt' + (active ? " active" : "") + '" role="option" data-lang="' + L.code + '" lang="' + L.code + '" dir="' + (isRtlLang(L.code) ? "rtl" : "ltr") + '" aria-selected="' + active + '">' +
        '<span class="ls-tg-langname">' + esc(L.name) + '</span><span class="ls-tg-langcode">' + L.code.toUpperCase() + '</span>' +
        (active ? '<span class="ls-tg-langcheck" aria-hidden="true">✓</span>' : "") + "</button>";
    }).join("");
    return '<div class="ls-tg-langdd' + (langMenuOpen ? " open" : "") + '">' +
      '<button type="button" class="ls-tg-langbtn" id="lsTgLangBtn" aria-haspopup="listbox" aria-expanded="' + langMenuOpen + '" aria-label="' + esc(t("chooseLang")) + '">' +
        '<span class="ls-tg-globe" aria-hidden="true">🌐</span><span class="ls-tg-langcur">' + esc(langName(lang)) + '</span><span class="ls-tg-caret" aria-hidden="true">' + (langMenuOpen ? "\u25b4" : "\u25be") + "</span></button>" +
      (langMenuOpen ? '<div class="ls-tg-langmenu" id="lsTgLangMenu" role="listbox" aria-label="' + esc(t("chooseLang")) + '">' + items + "</div>" : "") +
      "</div>";
  }

  function headHtml() {
    return '<div class="ls-tg-head">' +
      '<div class="ls-tg-brand"><div class="ls-tg-badge" aria-hidden="true">📚</div>' +
      '<div><div class="ls-tg-brandname">LernSchatz</div><div class="ls-tg-brandsub">' + esc(t("brandSub")) + "</div></div></div>" +
      langToggleHtml() + "</div>";
  }

  function docHtml() {
    var secs = TERMS[lang] || TERMS.de;
    var html = '<div class="ls-tg-doc" lang="' + lang + '">';
    html += "<h3>" + esc(t("docTitle")) + "</h3>";
    html += '<div class="ls-tg-meta">' + esc(t("stand")) + "<br>" + esc(t("langNote")) + "</div>";
    html += '<ol class="ls-tg-toc" aria-label="' + esc(t("toc")) + '">';
    secs.forEach(function (s, i) {
      html += '<li><a href="#" data-goto="lsTgSec' + i + '">' + esc(s.t) + "</a></li>";
    });
    html += "</ol>";
    secs.forEach(function (s, i) {
      html += '<section class="ls-tg-sec" id="lsTgSec' + i + '"><h4>' + esc(s.t) + "</h4>";
      s.b.forEach(function (p) {
        if (p && p.ul) {
          html += "<ul>" + p.ul.map(function (li) { return "<li>" + linkify(li) + "</li>"; }).join("") + "</ul>";
        } else {
          html += "<p>" + linkify(p) + "</p>";
        }
      });
      html += "</section>";
    });
    html += '<p class="ls-tg-end">' + esc(t("endNote")) + '<br><a href="' + PRIVACY_URL + '" data-ext="1" target="_blank" rel="noopener">🔒 ' + esc(t("privacyLink")) + "</a> · " +
      '<a href="' + AGB_URL + '" data-ext="1" target="_blank" rel="noopener">' + esc(t("onlineAgb")) + "</a></p>";
    html += "</div>";
    return html;
  }

  function gateHtml() {
    return headHtml() +
      '<div class="ls-tg-body" id="lsTgBody">' +
        '<h2 id="lsTgTitle">' + esc(t("title")) + "</h2>" +
        "<p>" + esc(t("intro")) + "</p>" +
        '<div class="ls-tg-note"><span aria-hidden="true">👨‍👩‍👧</span><span>' + esc(t("parents")) + "</span></div>" +
        '<button type="button" class="ls-tg-read" id="lsTgRead">📄 ' + esc(t("readBtn")) + "</button>" +
        '<p class="ls-tg-links"><a href="' + PRIVACY_URL + '" data-ext="1" target="_blank" rel="noopener">🔒 ' + esc(t("privacyLink")) + "</a></p>" +
      "</div>" +
      '<div class="ls-tg-foot">' +
        '<label class="ls-tg-check' + (checked ? " ls-tg-checked" : "") + '" id="lsTgCheckLabel">' +
          '<input type="checkbox" id="lsTgCheck"' + (checked ? " checked" : "") + ">" +
          "<span>" + esc(t("checkbox")) + "</span></label>" +
        '<button type="button" class="ls-tg-btn" id="lsTgAccept"' + (checked ? "" : " disabled") + ">" + esc(t("accept")) + "</button>" +
      "</div>";
  }

  function readerHtml(standalone) {
    return headHtml() +
      '<div class="ls-tg-readerbar">' +
        '<button type="button" class="ls-tg-back" id="lsTgBack">' + esc(standalone ? t("close") : t("back")) + "</button>" +
        '<div class="ls-tg-readertitle">' + esc(t("readerTitle")) + "</div>" +
      "</div>" +
      '<div class="ls-tg-body" id="lsTgBody">' + docHtml() + "</div>" +
      (standalone ? "" :
        '<div class="ls-tg-foot"><button type="button" class="ls-tg-btn ls-tg-btn-soft" id="lsTgBackBottom">' + esc(t("back")) + "</button></div>");
  }

  function render() {
    if (!overlay) return;
    var card = overlay.querySelector(".ls-tg-card");
    card.setAttribute("lang", lang);
    card.setAttribute("dir", isRtlLang(lang) ? "rtl" : "ltr");
    if (mode === "gate") card.innerHTML = gateHtml();
    else card.innerHTML = readerHtml(mode === "standalone");
    wire(card);
  }

  function wire(card) {
    var langBtn = card.querySelector("#lsTgLangBtn");
    if (langBtn) langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      langMenuOpen = !langMenuOpen;
      render();
      if (langMenuOpen) {
        var act = overlay && overlay.querySelector(".ls-tg-langopt.active");
        if (act && act.scrollIntoView) act.scrollIntoView({ block: "nearest" });
      }
    });
    card.querySelectorAll(".ls-tg-langopt").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var code = b.getAttribute("data-lang");
        if (isSupported(code) && UI[code]) lang = code;
        langMenuOpen = false;
        var body = card.querySelector("#lsTgBody");
        var st = body ? body.scrollTop : 0;
        syncAppLanguage(lang);
        render();
        var nb = overlay && overlay.querySelector("#lsTgBody");
        if (nb) nb.scrollTop = st;
      });
    });
    card.querySelectorAll("a[data-ext]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openExternal(a.getAttribute("href"));
      });
    });
    card.querySelectorAll("a[data-goto]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var el = card.querySelector("#" + a.getAttribute("data-goto"));
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    var read = card.querySelector("#lsTgRead");
    if (read) read.addEventListener("click", function () { mode = "reader"; render(); focusFirst(); });
    var cb = card.querySelector("#lsTgCheck");
    if (cb) cb.addEventListener("change", function () {
      checked = !!cb.checked;
      var btn = card.querySelector("#lsTgAccept");
      if (btn) btn.disabled = !checked;
      var lab = card.querySelector("#lsTgCheckLabel");
      if (lab) lab.classList.toggle("ls-tg-checked", checked);
    });
    var acc = card.querySelector("#lsTgAccept");
    if (acc) acc.addEventListener("click", function () {
      if (!checked || !cb || !cb.checked) return;
      accept();
    });
    ["#lsTgBack", "#lsTgBackBottom"].forEach(function (sel) {
      var b = card.querySelector(sel);
      if (!b) return;
      b.addEventListener("click", function () {
        if (mode === "standalone") closeOverlay();
        else { mode = "gate"; render(); focusFirst(); }
      });
    });
  }

  document.addEventListener("click", function (e) {
    if (!langMenuOpen || !overlay) return;
    if (e.target && e.target.closest && e.target.closest(".ls-tg-langdd")) return;
    langMenuOpen = false;
    render();
  }, false);

  function focusFirst() {
    try {
      var el = overlay && overlay.querySelector(".ls-tg-card button:not(:disabled), .ls-tg-card input");
      if (el) el.focus({ preventScroll: true });
    } catch (_) {}
  }

  function mount(initialMode) {
    if (overlay) { mode = initialMode; render(); return; }
    prevFocus = document.activeElement;
    overlay = document.createElement("div");
    overlay.id = "lsTermsGate";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "lsTgTitle");
    overlay.innerHTML = '<div class="ls-tg-card"></div>';
    mode = initialMode;
    (document.body || document.documentElement).appendChild(overlay);
    render();
    lockScroll(true);
    removeOldConsent();
    requestAnimationFrame(function () { if (overlay) overlay.classList.add("ls-tg-in"); });
    setTimeout(function () { if (overlay) overlay.classList.add("ls-tg-in"); }, 60);
  }

  function closeOverlay() {
    if (!overlay) return;
    var ov = overlay;
    overlay = null;
    mode = null;
    ov.classList.remove("ls-tg-in");
    ov.classList.add("ls-tg-out");
    lockScroll(false);
    setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 240);
    try { if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true }); } catch (_) {}
  }

  function accept() {
    var rec = { accepted: true, version: VERSION, lang: lang, acceptedAt: new Date().toISOString() };
    lsSet(KEY, JSON.stringify(rec));
    // Keep the legacy consent flag used by onboarding-free.js and v7-features.js in sync,
    // so the nickname/avatar onboarding and reminder flow continue as before.
    lsSet(LEGACY_KEY, JSON.stringify({ accepted: true, version: LEGACY_VERSION, ts: Date.now(), via: KEY }));
    closeOverlay();
    try { window.dispatchEvent(new CustomEvent("lernschatz:termsaccepted", { detail: rec })); } catch (_) {}
    // Right after accepting: ask for the child's grade (first setup only).
    if (!gradeOnboarded()) {
      if (storedGrade()) lsSet(GRADE_DONE_KEY, "1");
      else showGradePop();
    }
    // Let v7 re-evaluate the daily reminder prompt (it waits for onboarding to finish anyway).
    setTimeout(function () {
      try { window.dispatchEvent(new CustomEvent("lernschatz:profilechange")); } catch (_) {}
    }, 300);
  }


  // ---------- first-run grade selection (after accepting the Terms) ----------
  var GRADE_DONE_KEY = "ls_grade_onboarded_v1";
  var gradePop = null;

  function storedGrade() {
    var v = Number(lsGet("ls_spiele_grade") || lsGet("ls_free_grade_v1"));
    return v >= 1 && v <= 4 ? v : 0;
  }
  function gradeOnboarded() { return lsGet(GRADE_DONE_KEY) === "1"; }

  function applyGrade(g) {
    var n = Math.max(1, Math.min(4, Number(g) || 1));
    // Use the Home screen's own grade chips so the app's real grade state, storage and UI update.
    var chip = document.querySelector('#lsHeroGrades [data-hg="' + n + '"]');
    if (chip) { try { chip.click(); } catch (_) {} }
    lsSet("ls_spiele_grade", String(n));
    lsSet("ls_free_grade_v1", String(n));
    try { window.dispatchEvent(new CustomEvent("lernschatz:gradechange", { detail: { grade: n } })); } catch (_) {}
    var fg = document.querySelector('#fGrade [data-fg="' + n + '"]');
    if (fg && !fg.classList.contains("active")) { try { fg.click(); } catch (_) {} }
    lsSet(GRADE_DONE_KEY, "1");
    try { window.dispatchEvent(new CustomEvent("lernschatz:gradeonboarded", { detail: { grade: n } })); } catch (_) {}
  }

  function gradeHtml() {
    var cur = storedGrade();
    var cards = [1, 2, 3, 4].map(function (g) {
      return '<button type="button" class="ls-gp-card ls-gp-c' + g + (cur === g ? " ls-gp-cur" : "") + '" data-grade="' + g + '" aria-label="' + esc(t("gradeLabel") + " " + g) + '">' +
        '<img src="img/fluffy/test-grade-' + g + '.webp" alt="" onerror="this.style.display=\'none\'">' +
        '<b>' + g + '</b><span>' + esc(t("gradeLabel")) + " " + g + "</span></button>";
    }).join("");
    return '<div class="ls-gp-card-wrap" lang="' + lang + '" dir="' + (isRtlLang(lang) ? "rtl" : "ltr") + '">' +
      '<div class="ls-gp-emoji" aria-hidden="true">🎒</div>' +
      '<h2 id="lsGpTitle">' + esc(t("gradeTitle")) + "</h2>" +
      '<p>' + esc(t("gradeSub")) + "</p>" +
      '<div class="ls-gp-grid">' + cards + "</div>" +
      "</div>";
  }

  function renderGrade() {
    if (!gradePop) return;
    gradePop.innerHTML = gradeHtml();
    gradePop.querySelectorAll(".ls-gp-card").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = Number(b.getAttribute("data-grade"));
        b.classList.add("ls-gp-picked");
        applyGrade(g);
        setTimeout(closeGradePop, 180);
      });
    });
  }

  function showGradePop() {
    if (gradePop || gradeOnboarded()) return;
    gradePop = document.createElement("div");
    gradePop.id = "lsGradePick";
    gradePop.setAttribute("role", "dialog");
    gradePop.setAttribute("aria-modal", "true");
    gradePop.setAttribute("aria-labelledby", "lsGpTitle");
    (document.body || document.documentElement).appendChild(gradePop);
    renderGrade();
    lockScroll(true);
    requestAnimationFrame(function () { if (gradePop) gradePop.classList.add("ls-gp-in"); });
    setTimeout(function () { if (gradePop) gradePop.classList.add("ls-gp-in"); }, 60);
  }

  function closeGradePop() {
    if (!gradePop) return;
    var gp = gradePop;
    gradePop = null;
    gp.classList.remove("ls-gp-in");
    gp.classList.add("ls-gp-out");
    if (!overlay) lockScroll(false);
    setTimeout(function () { if (gp.parentNode) gp.parentNode.removeChild(gp); }, 220);
    // Continue first-launch flow: nickname/avatar onboarding (waits for this pop-up) and reminder.
    try { window.dispatchEvent(new CustomEvent("lernschatz:profilechange")); } catch (_) {}
  }

  function maybeShowGradeOnLaunch() {
    if (!isAccepted() || gradeOnboarded()) return;
    if (storedGrade()) { lsSet(GRADE_DONE_KEY, "1"); return; } // existing user who already picked a grade
    showGradePop();
  }


  // ---------- "My Profile" header: compact Grade 1-4 selector ----------
  var profGradeOpen = false;

  function profileLang() {
    var l = detectLang();
    return UI[l] ? l : "de";
  }
  function gradeItemLabel(pl, g) {
    var tpl = (UI[pl] && UI[pl].gradeItem) || UI.de.gradeItem || "Klasse {n}";
    return tpl.replace("{n}", String(g));
  }

  function profGradeHtml() {
    var pl = profileLang();
    var cur = storedGrade() || 1;
    var short = (UI[pl] && UI[pl].gradeShort) || UI.de.gradeShort;
    var html = '<button type="button" class="ls-pg-pill" id="lsProfGradePill" aria-haspopup="listbox" aria-expanded="' + profGradeOpen + '" aria-label="' + esc(UI[pl].gradeSwitch) + '">' +
      '<span>' + esc(short) + " " + cur + '</span><span class="ls-pg-caret" aria-hidden="true">' + (profGradeOpen ? "\u25b4" : "\u25be") + "</span></button>";
    if (profGradeOpen) {
      html += '<div class="ls-pg-menu" role="listbox" aria-label="' + esc(UI[pl].gradeSwitch) + '">' + [1, 2, 3, 4].map(function (g) {
        return '<button type="button" class="ls-pg-item' + (g === cur ? " active" : "") + '" role="option" data-pg="' + g + '" aria-selected="' + (g === cur) + '">' +
          '<span class="ls-pg-num">' + g + '</span><span class="ls-pg-lbl">' + esc(gradeItemLabel(pl, g)) + '</span>' +
          '<span class="ls-pg-check" aria-hidden="true">' + (g === cur ? "\u2713" : "") + "</span></button>";
      }).join("") + "</div>";
    }
    return html;
  }

  function renderProfGrade() {
    var host = document.getElementById("lsProfGrade");
    if (!host) return;
    var pl = profileLang();
    host.setAttribute("dir", isRtlLang(pl) ? "rtl" : "ltr");
    host.innerHTML = profGradeHtml();
    var pill = host.querySelector("#lsProfGradePill");
    if (pill) pill.addEventListener("click", function (e) {
      e.stopPropagation();
      profGradeOpen = !profGradeOpen;
      renderProfGrade();
    });
    host.querySelectorAll("[data-pg]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        applyGrade(Number(b.getAttribute("data-pg")));
        profGradeOpen = false;
        renderProfGrade();
      });
    });
  }

  function ensureProfGrade() {
    var m = document.getElementById("profileModal");
    if (!m) return;
    var head = m.querySelector(".ls-sub-h");
    var tt = head && head.querySelector(".ls-sub-tt");
    if (!head || !tt) return;
    if (!document.getElementById("lsProfGrade")) {
      var host = document.createElement("div");
      host.id = "lsProfGrade";
      host.className = "ls-pg";
      tt.parentNode.insertBefore(host, tt.nextSibling);
      profGradeOpen = false;
      renderProfGrade();
    }
  }

  function initProfGrade() {
    ensureProfGrade();
    try {
      new MutationObserver(function () { ensureProfGrade(); }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
    window.addEventListener("lernschatz:gradechange", function () { renderProfGrade(); });
    window.addEventListener("lernschatz:langchange", function () { renderProfGrade(); });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("#lsHdrAvatar")) { profGradeOpen = false; setTimeout(renderProfGrade, 0); }
      if (!profGradeOpen) return;
      var host = document.getElementById("lsProfGrade");
      if (host && !host.contains(e.target)) { profGradeOpen = false; renderProfGrade(); }
    }, true);
  }

  // ---------- blocking: back button, Escape, focus ----------
  function blocking() { return !!overlay && mode !== "standalone"; }

  function handleBack() {
    if (!overlay) return false;
    if (mode === "reader") { mode = "gate"; render(); return true; }
    if (mode === "standalone") { closeOverlay(); return true; }
    return true; // gate: swallow back
  }

  function installBackHook() {
    var current = window.LernSchatzBack;
    if (current && current.__lsTermsWrapped) return;
    var wrapped = function () {
      if (overlay) return handleBack() || true;
      if (gradePop) return true; // grade pop-up: please pick a grade
      return typeof current === "function" ? current.apply(this, arguments) : false;
    };
    wrapped.__lsTermsWrapped = true;
    try {
      Object.defineProperty(window, "LernSchatzBack", {
        configurable: true,
        get: function () { return wrapped; },
        set: function (fn) { if (fn !== wrapped) current = fn; }
      });
    } catch (_) {
      window.LernSchatzBack = wrapped;
    }
  }
  installBackHook();

  document.addEventListener("backbutton", function (e) {
    if (overlay) { e.preventDefault(); e.stopPropagation(); handleBack(); }
    else if (gradePop) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  document.addEventListener("keydown", function (e) {
    if (profGradeOpen && (e.key === "Escape" || e.keyCode === 27)) { profGradeOpen = false; renderProfGrade(); }
    if (overlay && langMenuOpen && (e.key === "Escape" || e.keyCode === 27)) {
      e.preventDefault(); e.stopPropagation(); langMenuOpen = false; render(); return;
    }
    if (!overlay && gradePop) {
      if (e.key === "Escape" || e.key === "Esc" || e.keyCode === 27) { e.preventDefault(); e.stopPropagation(); }
      return;
    }
    if (!overlay) return;
    if (e.key === "Escape" || e.key === "Esc" || e.keyCode === 27) {
      e.preventDefault();
      e.stopPropagation();
      if (mode === "reader") { mode = "gate"; render(); }
      else if (mode === "standalone") closeOverlay();
      return;
    }
    if (e.key === "Tab") {
      var f = overlay.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!overlay.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  }, true);

  // Keep keyboard/game input from reaching the app behind the gate
  ["keyup", "keypress"].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (overlay && !overlay.contains(e.target)) e.stopPropagation();
    }, true);
  });

  // ---------- init ----------
  function start() {
    installBackHook();
    initProfGrade();
    window.addEventListener("lernschatz:langchange", function () {
      if (syncingLang) return;
      if (gradePop) { lang = detectLang(); renderGrade(); }
      if (overlay) { lang = detectLang(); langMenuOpen = false; render(); }
    });
    if (isAccepted()) {
      maybeShowGradeOnLaunch();
    } else {
      lang = detectLang();
      checked = false;
      mount("gate");
      // Remove the legacy v7 consent dialog if it appears later (e.g. after a language change).
      try {
        new MutationObserver(function () { if (overlay) removeOldConsent(); })
          .observe(document.body, { childList: true });
      } catch (_) {}
    }
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);

  window.LernSchatzTerms = {
    openReader: function (l) {
      if (typeof l === "string" && isSupported(l) && UI[l]) lang = l;
      else if (!overlay) lang = detectLang();
      if (overlay && mode !== "standalone") { mode = "reader"; render(); return; }
      mount(isAccepted() ? "standalone" : "reader");
    },
    isAccepted: isAccepted,
    resetForTest: function () {
      lsDel(KEY);
      lsDel(LEGACY_KEY);
      lsDel(GRADE_DONE_KEY);
      checked = false;
      lang = detectLang();
      mount("gate");
    },
    showGradePicker: showGradePop,
    isGradeOnboarded: gradeOnboarded,
    version: VERSION,
    key: KEY
  };
})();
