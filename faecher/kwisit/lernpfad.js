// Lernpfad (Pilot): KWISIT in 9 Blöcken. Nur sichtbar mit Schalter ?lernpfad=1 (aus: ?lernpfad=0).
// Block 1: Leitfragen aus der geprüften Lern-Zusammenfassung (material/KWISIT/uebersichten/lernzusammenfassung/teil1_bloecke1-4.md).
// Blöcke 2–9: nur Titel, Tag, Worum und Themen (aus der KWISIT-Landkarte); themen = Modulkennungen (m in fragen.js).
const LERNPFAD = { kwisit: [
 {
  "nr": 1,
  "titel": "Ausbildung",
  "tag": "Tag 1 · 08.12.",
  "worum": "Wer bildet dich aus, was steht im Vertrag, was müssen beide Seiten tun – und wie endet die Ausbildung?",
  "zusammenhang": {
   "text": [
    "In diesem Block lernst du, wer in einer Ausbildung welche Rolle hat und welche Regeln vom ersten bis zum letzten Tag gelten.",
    "Die fünf Themen folgen dem Weg einer Ausbildung: Wer ist wer (Betrieb, Ausbilder, Azubi) → wo wird gelernt (Betrieb und Berufsschule) → der Vertrag hält alles fest → was schulden sich beide Seiten → wie beginnt (Probezeit) und endet die Ausbildung (Kündigung, Prüfung, Zeugnis).",
    "Die IHK-Abschlussprüfung fragt dieses Ausbildungsrecht im Teil WiSo ab – auch dich als Umschülerin, obwohl für deinen eigenen Umschulungsvertrag andere Regeln gelten."
   ],
   "bild": "faecher/kwisit/lernpfad/B01_ausbildung_5_stationen.svg"
  },
  "themen": [
   "T01-1",
   "T01-2",
   "T01-3",
   "T01-4",
   "T01-5"
  ],
  "leitfragen": {
   "T01-1": [
    {
     "f": "Wer sind die drei Rollen in der Ausbildung?",
     "a": "<ul><li class=\"d0\"><b>Ausbildender</b> (= meist der Betrieb): stellt dich zur Ausbildung ein. Mit ihm schließt du den Vertrag, er zahlt die Vergütung.</li><li class=\"d0\"><b>Ausbilder</b> (= die Person): wird vom Ausbildenden beauftragt und bringt dir Fertigkeiten und Kenntnisse bei. Er ist <b>nicht</b> dein Vertragspartner.</li><li class=\"d0\"><b>Auszubildender</b> (= du als Azubi): lernt nach dem BBiG einen <b>anerkannten Ausbildungsberuf</b> (bundesweit einheitliche Regeln, z. B. Fachinformatiker/-in).</li><li class=\"d0\">Sonderfall: Eine Inhaberin darf <b>beide Rollen</b> haben (einstellen und selbst ausbilden) – wenn sie zum Ausbilden geeignet ist. Sonst muss sie einen geeigneten Ausbilder beauftragen.</li><li class=\"d0\">Merkhilfe: Ausbilden-<b>der</b> = <b>der</b> Vertragspartner. Ausbild-<b>er</b> = <b>er/sie</b>, der Mensch, der anleitet.</li></ul><blockquote class=\"richtig\"><span class=\"richtig-titel\">⚖️ Nicht verwechseln</span>Aus<b>bild</b>ender (Betrieb, stellt ein) ↔ Aus<b>zu</b>bildender (Azubi, lernt) – nur das „zu“ ist anders. Und: Ausbildender (Betrieb) ↔ Ausbilder (Person).</blockquote>"
    },
    {
     "f": "Wer braucht welche Eignung?",
     "a": "<ul><li class=\"d0\"><b>Einstellen</b> (Ausbildender): <b>persönliche</b> Eignung.</li><li class=\"d0\"><b>Ausbilden</b> (Ausbilder): <b>persönliche und fachliche</b> Eignung.</li><li class=\"d0\"><b>Fachlich geeignet:</b> kann selbst, was der Beruf verlangt.</li><li class=\"d0\"><b>Persönlich nicht geeignet</b> ist vor allem, wer Kinder und Jugendliche nicht beschäftigen darf oder wiederholt oder schwer gegen das BBiG verstoßen hat.</li><li class=\"d0\">Der Betrieb muss die <b>wesentlichen Inhalte</b> des Berufs vermitteln können.</li></ul><blockquote class=\"richtig\"><span class=\"richtig-titel\">✏️ Übungsaufgabe · IHK-Stil</span>Ein Ausbilder muss laut Gesetz u. a. … → <b>über die notwendige persönliche und fachliche Eignung verfügen.</b></blockquote>"
    },
    {
     "f": "Was regelt das Berufsbildungsgesetz (BBiG)?",
     "a": "<ul><li class=\"d0\">Das BBiG ist ein Bundesgesetz. Es regelt die <b>Berufsausbildung</b>, die <b>berufliche Fortbildung</b> und die <b>berufliche Umschulung</b> (im Gesetz zusätzlich: Berufsausbildungsvorbereitung = führt an eine Ausbildung heran).</li><li class=\"d0\"><b>Fortbildung:</b> Du bleibst in deinem Beruf und hältst dein Können aktuell oder erweiterst es und steigst auf.</li><li class=\"d0\"><b>Umschulung:</b> soll dich zu einer <b>anderen</b> beruflichen Tätigkeit befähigen.</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>„Das BBiG regelt unter anderem Berufsausbildung, berufliche Fortbildung und berufliche Umschulung.“</blockquote>"
    },
    {
     "f": "Bist du als Umschülerin rechtlich Auszubildende?",
     "a": "<p>Nein. Die Umschulung ist im BBiG ein eigener Bereich für <b>Erwachsene</b>. Du hast einen <b>Umschulungsvertrag</b> mit einem <b>Umschulenden</b> (z. B. Bildungsträger) – du bist <b>Umschülerin</b>. Die BBiG-Regeln zum Ausbildungsvertrag (z. B. Probezeit, Kündigung) gelten nur für Azubis.</p><div class=\"tbl\"><table><tr><th></th><th>Ausbildung</th><th>Umschulung</th></tr><tr><td>Vertragspartner</td><td>Ausbildender (meist Betrieb)</td><td>Umschulender (z. B. Bildungsträger)</td></tr><tr><td>leitet an</td><td>Ausbilder</td><td>Dozent (Lehrkraft) – vergleichbar mit einem Ausbilder</td></tr><tr><td>Vertrag</td><td>Berufsausbildungsvertrag</td><td>Umschulungsvertrag</td></tr><tr><td>Probezeit, Kündigung</td><td>nach BBiG</td><td>nach Umschulungsvertrag</td></tr><tr><td>Dauer FISI</td><td>36 Monate</td><td>höchstens 24 Monate</td></tr><tr><td>Abschlussprüfung</td><td>IHK</td><td>IHK, gleiche Anforderungen</td></tr></table></div><ul><li class=\"d0\">Rechnung: Gefördert (Agentur für Arbeit/Jobcenter zahlt) soll die Umschulung mindestens ein Drittel kürzer sein: 36 × 2/3 = <b>24 Monate</b>.</li><li class=\"d0\">Die Prüfung ist für Azubis und Umschüler gleich – darum lernst du das Ausbildungsrecht. WiSo in Teil 2 der Abschlussprüfung: 60 Minuten, 10 % der Gesamtnote, meist Ankreuzaufgaben.</li></ul>"
    }
   ],
   "T01-2": [
    {
     "f": "Was ist das duale System – und warum ist es so erfolgreich?",
     "a": "<ul><li class=\"d0\"><b>Dual</b> = zweiseitig, zweigleisig: Du lernst an <b>zwei Lernorten</b> – im <b>Betrieb</b> (nach dem Ausbildungsplan) und in der <b>Berufsschule</b> (nach dem Rahmenlehrplan). Beide Pläne sind <b>aufeinander abgestimmt</b>.</li><li class=\"d0\">Das BBiG kennt auch Lernorte außerhalb von Betrieb und Schule (z. B. einen Bildungsträger). Für die Klausur nennst du die <b>zwei</b> Lernorte des dualen Systems.</li><li class=\"d0\">Stärken: Theorie und Praxis passen zusammen · bundesweit <b>eine</b> Ausbildungsordnung je Beruf (Abschluss überall gleich viel wert) · Lernen an echten Aufgaben.</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Lernorte und gesetzliche Vorlage – „1. Lernorte: <b>Ausbildungsbetrieb</b> und <b>Berufsschule</b>. 2. Betrieb: Vorlage sind das <b>BBiG</b> und die <b>Ausbildungsordnung</b> des Berufs (Verordnung eines Bundesministeriums, für FISI die FIAusbV). 3. Berufsschule: Vorlage sind die <b>Schulgesetze der Länder</b>; der Unterricht folgt dem <b>Rahmenlehrplan der KMK</b>.“</blockquote><blockquote class=\"richtig\"><span class=\"richtig-titel\">✏️ Übungsaufgabe · Übungsklausur</span>Lösung = die Musterantwort oben.</blockquote>"
    },
    {
     "f": "Was wollen Azubi und Betrieb gemeinsam – und wo gibt es Konflikte?",
     "a": "<ul><li class=\"d0\"><b>Gemeinsam</b> wollen Azubi und Betrieb: Prüfung bestehen (Lernpflicht ↔ Ausbildungspflicht) und <b>Übernahme</b> (Azubi will Arbeitsvertrag, Betrieb will eigene Fachkräfte wegen Fachkräftemangel).</li><li class=\"d0\"><b>Möglicher Konflikt:</b> Azubi will gute Vergütung und viel lernen – Betrieb will Kosten im Rahmen halten. Ausbildung kostet viel; der Betrieb bildet trotzdem aus (bekannte Fachkräfte, Verantwortung für die Region).</li></ul>"
    },
    {
     "f": "Was legt die Ausbildungsordnung fest?",
     "a": "<ul><li class=\"d0\">Grundlage für eine <b>geordnete und einheitliche</b> Ausbildung; <b>jeder</b> anerkannte Beruf hat seine eigene. Sie ist eine <b>Verordnung</b> (Rechtsregel eines Bundesministeriums).</li><li class=\"d0\">Für einen anerkannten Beruf <b>darf nur</b> nach der Ausbildungsordnung ausgebildet werden. Jugendliche unter 18 grundsätzlich nur in anerkannten Berufen.</li><li class=\"d0\"><b>Mindestens fünf Inhalte:</b></li><li class=\"d1 num\"><span class=\"n\">1.</span> <b>Bezeichnung</b> des Berufs</li><li class=\"d1 num\"><span class=\"n\">2.</span> <b>Ausbildungsdauer</b> – <b>soll</b> nicht mehr als 3 und nicht weniger als 2 Jahre betragen</li><li class=\"d1 num\"><span class=\"n\">3.</span> <b>Ausbildungsberufsbild</b> – Fertigkeiten und Kenntnisse</li><li class=\"d1 num\"><span class=\"n\">4.</span> <b>Ausbildungsrahmenplan</b> – sachliche und zeitliche Gliederung (was wird wann gelernt)</li><li class=\"d1 num\"><span class=\"n\">5.</span> <b>Prüfungsanforderungen</b></li><li class=\"d0\">Merkspruch: „<b>B</b>ei <b>D</b>er <b>B</b>ahn <b>R</b>ennt <b>P</b>aul“ (Beruf – Dauer – Bild – Rahmenplan – Prüfung).</li><li class=\"d0\">FISI: <b>FIAusbV</b> vom 28.02.2020 · Bezeichnung Fachinformatiker/-in, Fachrichtung Systemintegration · Dauer 3 Jahre · Berufsbild z. B. „Administrieren von IT-Systemen“ · Prüfung Teil 1 und Teil 2 (darin WiSo).</li><li class=\"d0\">Auch für die Umschulung gelten Berufsbild, Ausbildungsrahmenplan und Prüfungsanforderungen – du lernst nach der FIAusbV.</li></ul>"
    },
    {
     "f": "Welche vier Pläne gibt es – und wer macht sie?",
     "a": "<div class=\"tbl\"><table><tr><th>Plan</th><th>Wer macht ihn?</th><th>Für welchen Lernort?</th></tr><tr><td><b>Ausbildungsordnung</b></td><td>Staat, Verordnung für einen Beruf</td><td>Betrieb (und Prüfung)</td></tr><tr><td><b>Ausbildungsrahmenplan</b></td><td>Teil der Ausbildungsordnung</td><td>Betrieb</td></tr><tr><td><b>Ausbildungsplan</b></td><td>der einzelne Betrieb</td><td>nur dieser Betrieb</td></tr><tr><td><b>Rahmenlehrplan</b></td><td>KMK (Kultusministerkonferenz)</td><td>Berufsschule</td></tr></table></div><ul><li class=\"d0\"><b>Ausbildungsplan:</b> erstellt <b>jeder Betrieb eigenständig</b>; regelt, was du wann im Betrieb lernst. Der Betrieb setzt den Ausbildungsrahmenplan um; abgestimmt mit Berufsbild und Prüfungsanforderungen. Er gehört zum Ausbildungsvertrag. Zwei Betriebe dürfen also eine andere Reihenfolge haben.</li><li class=\"d0\"><b>Rahmenlehrplan:</b> Grundlage für die Berufsschule, zeitlich und inhaltlich mit dem Ausbildungsrahmenplan abgestimmt; FISI: <b>12 Lernfelder</b>. Schulen sind Ländersache – das BBiG gilt für sie nicht.</li></ul><blockquote class=\"richtig\"><span class=\"richtig-titel\">⚖️ Nicht verwechseln</span>Ausbildungs<b>rahmenplan</b> (Teil der Ausbildungsordnung, Betrieb) ↔ <b>Rahmenlehrplan</b> (KMK, Berufsschule).</blockquote><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Das Wort „Ausbildungsrahmenlehrplan“ (steht manchmal im Buch) gibt es im Gesetz nicht. Es gilt: Ausbildungsrahmenplan = Betrieb, Rahmenlehrplan = Schule.</blockquote>"
    },
    {
     "f": "Darf ein Teil der Ausbildung im Ausland stattfinden – und was ist der Europass?",
     "a": "<ul><li class=\"d0\">Ausland: erlaubt, wenn es dem Ausbildungsziel dient – im Regelfall <b>höchstens ein Viertel</b> der Ausbildungsdauer. Geld gibt das EU-Programm <b>Erasmus+</b>.</li><li class=\"d0\"><b>Europass:</b> kostenloser Service der EU, um Kenntnisse und Fähigkeiten europaweit verständlich darzustellen (Bewerbung, Lebenslauf). Er <b>beschreibt und dokumentiert</b> – er ist <b>kein Zeugnis</b>, <b>beglaubigt nichts</b>, ist <b>keine Pflicht</b>.</li><li class=\"d0\"><b>Europass Mobilität:</b> hält fest, was du im Ausland gelernt hast; ausgefüllt von der Stelle, die dich schickt (Betrieb, Berufsschule oder Kammer), mit der Gastorganisation.</li><li class=\"d0\"><b>Sprachkenntnisse:</b> nur Selbsteinschätzung, kein Zertifikat.</li></ul><blockquote class=\"richtig\"><span class=\"richtig-titel\">✏️ Übungsaufgabe · IHK-Stil</span>Richtig ist: Der Europass unterstützt Azubis, Qualifikationen, Fähigkeiten und Kompetenzen bei Bewerbungen europaweit verständlich darzustellen. (Falsch: kostenpflichtig, beglaubigt, verpflichtend, zertifiziert Sprachen.)</blockquote>"
    }
   ],
   "T01-3": [
    {
     "f": "Was ist der Berufsausbildungsvertrag – und was gilt, wenn er vom Gesetz abweicht?",
     "a": "<ul><li class=\"d0\">Schließen <b>Ausbildender und Azubi</b> <b>vor Beginn</b> der Ausbildung. Rechtsgrundlage: <b>BBiG</b>.</li><li class=\"d0\">Er ist <b>kein Arbeitsvertrag</b> (Arbeit gegen Lohn) – im Mittelpunkt steht das Lernen. Arbeitsvertragsregeln gelten nur, soweit das BBiG nichts anderes sagt und es zum Ausbildungszweck passt.</li><li class=\"d0\">Rechte und Pflichten stehen vor allem im <b>Gesetz</b>; der Vertrag hält die <b>wesentlichen Inhalte</b> fest.</li><li class=\"d0\">Eine Abrede (Absprache), die <b>zum Nachteil des Azubis</b> vom BBiG abweicht, ist <b>nichtig</b> (ungültig). Beispiel: 6 Monate Probezeit vereinbart → nichtig, erlaubt sind höchstens 4.</li></ul>"
    },
    {
     "f": "In welcher Form und bis wann muss der Vertrag festgehalten werden?",
     "a": "<ul><li class=\"d0\"><b>Wann?</b> Unverzüglich nach Vertragsschluss, <b>spätestens vor Beginn</b> der Ausbildung.</li><li class=\"d0\"><b>Wie?</b> In <b>Textform</b> – lesbar, auf Papier oder elektronisch (z. B. PDF), Aussteller genannt; <b>keine Unterschriftspflicht</b>.</li><li class=\"d0\"><b>An wen?</b> An den Azubi, bei Minderjährigen auch an den <b>gesetzlichen Vertreter</b> (meist Eltern). Der Betrieb weist den Empfang nach, der Azubi bestätigt ihn.</li><li class=\"d0\">Wer? Fast alles erledigt der <b>Ausbildende</b> (Betrieb).</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Textform (seit 01.08.2024). Das Buch schreibt noch „schriftlich, von allen unterschrieben“ – das ist veraltet.</blockquote>"
    },
    {
     "f": "Welche 12 Pflichtinhalte muss der Vertrag enthalten?",
     "a": "<div class=\"tbl\"><table><tr><th>Frage</th><th>Pflichtinhalt</th></tr><tr><td>Wer?</td><td>1 Namen und Anschriften (bei Minderjährigen auch der gesetzlichen Vertreter)</td></tr><tr><td>Was?</td><td>2 Art, sachliche und zeitliche Gliederung, Ziel (= Ausbildungsplan)</td></tr><tr><td>Wann?</td><td>3 Beginn und Dauer · 6 Dauer der Probezeit</td></tr><tr><td>Wo?</td><td>4 Ausbildungsstätte und Maßnahmen außerhalb</td></tr><tr><td>Wie lange am Tag?</td><td>5 regelmäßige tägliche Ausbildungszeit</td></tr><tr><td>Wie viel Geld?</td><td>7 Vergütung (Zahlung, Höhe, Zusammensetzung) · 8 Vergütung oder Ausgleich von Überstunden</td></tr><tr><td>Wie viel frei?</td><td>9 Dauer des Urlaubs</td></tr><tr><td>Wie raus?</td><td>10 Voraussetzungen der Kündigung</td></tr><tr><td>Welche Regeln noch?</td><td>11 Hinweis auf Tarifverträge und Betriebs- oder Dienstvereinbarungen</td></tr><tr><td>Wie dokumentiert?</td><td>12 Form des Ausbildungsnachweises (Berichtsheft)</td></tr></table></div><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Es gilt die Gesetzesliste mit <b>12 Punkten</b> (das Buch nennt nur 11). Typische Frage „Nenne drei Angaben“ → z. B. Beginn und Dauer, Probezeit, Urlaub.</blockquote>"
    },
    {
     "f": "Wie kommt der Vertrag zur IHK – und warum ist das wichtig?",
     "a": "<ul><li class=\"d0\"><b>Zuständige Stelle:</b> kaufmännische Betriebe → <b>IHK</b>, Handwerk → <b>Handwerkskammer</b>; FISI → IHK.</li><li class=\"d0\">Der <b>Ausbildende beantragt unverzüglich</b> die Eintragung ins <b>Verzeichnis der Berufsausbildungsverhältnisse</b> (schriftlich oder elektronisch) – mit Vertragskopie und <b>Empfangsnachweis</b>. Für Azubis <b>kostenlos</b>.</li><li class=\"d0\">Die IHK trägt ein, wenn: 1. der Vertrag BBiG und Ausbildungsordnung entspricht, 2. Ausbildungspersonal persönlich und fachlich geeignet und die Ausbildungsstätte geeignet ist, 3. bei unter 18-Jährigen die ärztliche <b>Erstuntersuchung</b> bescheinigt ist.</li><li class=\"d0\">Eintragung = Voraussetzung für die <b>Zulassung zur Abschlussprüfung</b> – außer der Azubi kann nichts dafür (z. B. Betrieb vergisst den Antrag → Azubi wird trotzdem zugelassen).</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span><b>Keine Genehmigung</b>, sondern <b>Eintragung auf Antrag</b> (das Buch sagt fälschlich „zur Genehmigung“). Musterfragen: Vertrag heißt Berufsausbildungsvertrag, Gesetz BBiG · Form: Textform · registriert im Verzeichnis bei der IHK.</blockquote>"
    },
    {
     "f": "Was unterscheidet Ausbildungsvertrag und Umschulungsvertrag?",
     "a": "<div class=\"tbl\"><table><tr><th></th><th>Berufsausbildungsvertrag</th><th>Umschulungsvertrag</th></tr><tr><td>Partner</td><td>Ausbildender ↔ Azubi</td><td>Umschulender ↔ Umschülerin</td></tr><tr><td>12 Pflichtinhalte</td><td>ja</td><td>gelten nicht automatisch – es zählt der Vertrag</td></tr><tr><td>Meldung an die IHK</td><td>Ausbildender beantragt Eintragung</td><td>Umschulender zeigt die Umschulung vor Beginn an (mit Vertragskopie)</td></tr></table></div><p>Für die WiSo-Prüfung lernst du die linke Spalte.</p>"
    }
   ],
   "T01-4": [
    {
     "f": "Wie hängen Rechte und Pflichten zusammen – und wo stehen sie?",
     "a": "<ul><li class=\"d0\"><b>Jede Pflicht des Azubis ist ein Recht des Betriebs – und umgekehrt.</b></li><li class=\"d0\">Sie stehen vor allem im Gesetz: Azubi-Pflichten <b>§ 13 BBiG</b>, Betriebs-Pflichten <b>§ 14 BBiG</b>; unter 18 zusätzlich das Jugendarbeitsschutzgesetz.</li><li class=\"d0\">Abmachungen, die zu deinem Nachteil vom BBiG abweichen, sind nichtig.</li><li class=\"d0\">Umschulung: Für Umschüler gelten §§ 10–26 BBiG <b>nicht</b> – es zählt der Umschulungsvertrag. In der IHK-WiSo-Prüfung wird aber das Ausbildungsrecht gefragt.</li></ul>"
    },
    {
     "f": "Welche Pflichten hast du als Azubi?",
     "a": "<div class=\"tbl\"><table><tr><th>Pflicht</th><th>Bedeutung</th></tr><tr><td><b>Befolgungspflicht</b></td><td>Weisungen im Rahmen der Ausbildung sorgfältig ausführen (auch die des Ausbilders)</td></tr><tr><td><b>Berufsschulpflicht</b></td><td>zur Berufsschule gehen</td></tr><tr><td><b>Lernpflicht</b></td><td>dich bemühen, die Prüfung zu bestehen</td></tr><tr><td><b>Schweigepflicht</b></td><td>Geschäftsdaten nicht weitergeben</td></tr><tr><td><b>Haftpflicht</b></td><td>Schaden <b>grob fahrlässig</b> oder <b>absichtlich</b> verursacht → ersetzen</td></tr><tr><td><b>Ausbildungsnachweis</b></td><td>in der Regel <b>wöchentlich</b> führen, Ausbilder zeichnet ab, bei der Prüfung vorlegen</td></tr></table></div><p>Laut Gesetz außerdem: Geräte pfleglich behandeln, Ordnung im Betrieb beachten.</p><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Haftung nach Buch – „bei grober Fahrlässigkeit oder Absicht“. (Gerichte stufen feiner ab: leichteste Unachtsamkeit keine, mittlere anteilig, grobe/Absicht in der Regel voll.)</blockquote>"
    },
    {
     "f": "Welche Pflichten hat der Betrieb?",
     "a": "<div class=\"tbl\"><table><tr><th>Pflicht</th><th>Bedeutung</th></tr><tr><td><b>Ausbildungspflicht</b></td><td>beibringen, was du für das Ziel brauchst – selbst oder durch beauftragten Ausbilder</td></tr><tr><td><b>Ausbildungsmittel</b></td><td><b>kostenlos</b> stellen (Werkzeug, Material, Fachbücher)</td></tr><tr><td><b>Fürsorgepflicht</b></td><td>vor Schäden an Körper und Charakter schützen; bei Sozial- und Unfallversicherung <b>anmelden</b></td></tr><tr><td><b>passende Aufgaben</b></td><td>nur Aufgaben, die der Ausbildung dienen; Ausbildungsnachweise durchsehen</td></tr><tr><td><b>Freistellung, Urlaub, Vergütung</b></td><td>siehe nächste Leitfragen</td></tr><tr><td><b>Zeugnis</b></td><td>am Ende ausstellen</td></tr></table></div><ul><li class=\"d0\">Beispiele: Fachbuch selbst kaufen → Verstoß des Betriebs. Privatauto des Chefs waschen → dient nicht der Ausbildung → Verstoß. Nicht zur Unfallversicherung angemeldet → Verstoß gegen die Fürsorgepflicht (versichert ist der Azubi trotzdem automatisch). Kein Fahrgeld zur Berufsschule → <b>kein</b> Verstoß.</li></ul>"
    },
    {
     "f": "Wann stellt dich der Betrieb frei – und wann kommt das Geld?",
     "a": "<ul><li class=\"d0\"><b>Berufsschule:</b> Der Betrieb muss dich anhalten (dafür sorgen, dass du hingehst) und freistellen. Mehr als <b>5 Unterrichtsstunden</b> (je mind. 45 min) → <b>einmal pro Woche</b> ganzer Tag frei, für <b>alle</b> Azubis. Unterricht vor <b>9 Uhr</b> → vorher keine Arbeit im Betrieb.</li><li class=\"d0\"><b>Prüfung:</b> Betrieb meldet dich rechtzeitig an. <b>Arbeitstag vor der schriftlichen Abschlussprüfung</b> frei.</li><li class=\"d0\"><b>Vergütung:</b> spätestens am <b>letzten Arbeitstag des Monats</b>. Gesetzliche <b>Mindestausbildungsvergütung</b>, steigt jährlich.</li><li class=\"d0\"><b>Entgeltfortzahlung:</b> an gesetzlichen <b>Feiertagen</b>; bei <b>Krankheit ohne eigene Schuld</b> bis zu <b>6 Wochen</b>.</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Vergütung spätestens am letzten <b>Arbeits</b>tag des Monats (Buch schreibt „Werktag“). Vergütung für März erst am 5. April → Verstoß.</blockquote>"
    },
    {
     "f": "Was ist der Unterschied zwischen Kalendertag, Werktag und Arbeitstag?",
     "a": "<div class=\"tbl\"><table><tr><th></th><th>Kalendertag</th><th>Werktag</th><th>Arbeitstag</th></tr><tr><td>Welche Tage?</td><td>jeder Tag, Mo–So</td><td>Mo–Sa ohne Feiertage</td><td>Tage, an denen gearbeitet wird, meist Mo–Fr</td></tr><tr><td>Wofür?</td><td>–</td><td>Urlaub (Gesetz)</td><td>Tag vor der Prüfung, Vergütung</td></tr></table></div><blockquote class=\"richtig\"><span class=\"richtig-titel\">⚖️ Nicht verwechseln</span>Werktag ↔ Arbeitstag. Das Gesetz zählt Urlaub in <b>Werktagen</b> (6 pro Woche), ein Tarifvertrag oft in <b>Arbeitstagen</b> (5 pro Woche). Umrechnen: Werktage ÷ 6 × 5 = Arbeitstage. Beispiel: 24 Werktage ÷ 6 = 4 Wochen × 5 = <b>20 Arbeitstage</b>.</blockquote>"
    },
    {
     "f": "Wie viel Urlaub gibt es – und wann?",
     "a": "<div class=\"tbl\"><table><tr><th>Alter am 1. Januar</th><th>Mindesturlaub</th></tr><tr><td>noch nicht 16</td><td>30 Werktage</td></tr><tr><td>noch nicht 17</td><td>27 Werktage</td></tr><tr><td>noch nicht 18</td><td>25 Werktage</td></tr><tr><td>schon 18</td><td>24 Werktage (= 4 Wochen)</td></tr></table></div><ul><li class=\"d0\">Wünsche des Azubis berücksichtigen; bei Berufsschülern in den <b>Berufsschulferien</b> (im Gesetz für unter 18).</li><li class=\"d0\">Grundsätzlich <b>am Stück</b>. Teilen nur aus <b>dringenden</b> betrieblichen oder persönlichen Gründen – dann ein Teil mindestens <b>12 Werktage</b> am Stück.</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Es zählt das Alter <b>am 1. Januar</b> (Beginn des Kalenderjahres), nicht „bis 16 Jahre“ wie im Buch.</blockquote>"
    }
   ],
   "T01-5": [
    {
     "f": "Was gilt in der Probezeit – und wie rechnest du ihr Ende aus?",
     "a": "<ul><li class=\"d0\">Die Ausbildung <b>beginnt mit der Probezeit</b>: mindestens <b>1</b>, höchstens <b>4 Monate</b>.</li><li class=\"d0\">In der Probezeit dürfen <b>beide Seiten jederzeit ohne Kündigungsfrist und ohne Grund</b> kündigen – aber <b>schriftlich</b>. Danach gilt <b>Kündigungsschutz</b>.</li><li class=\"d0\"><b>Ende rechnen:</b> Der erste Tag zählt mit; Ende am Tag <b>vor</b> dem gleichen Datum.</li><li class=\"d1\">Beginn 1. April + 4 Monate → 1. August → Ende <b>31. Juli</b> (ab 1. August Kündigungsschutz).</li><li class=\"d1\">Beginn 15. August + 3 Monate → 15. November → Ende <b>14. November</b>.</li><li class=\"d1\">Beginn 1. September + 4 Monate → 1. Januar → Ende <b>31. Dezember</b>.</li><li class=\"d0\">6 Monate Probezeit im Ausbildungsvertrag → <b>nicht erlaubt</b>, nichtig – auch wenn der Azubi zustimmt.</li></ul>"
    },
    {
     "f": "Wie kann nach der Probezeit gekündigt werden?",
     "a": "<div class=\"tbl\"><table><tr><th>Wer?</th><th>Wie?</th></tr><tr><td>Betrieb</td><td>nur aus <b>wichtigem Grund</b>, fristlos (z. B. Unterschlagung)</td></tr><tr><td>Azubi</td><td>aus <b>wichtigem Grund</b>, fristlos (z. B. ständiges Mobbing)</td></tr><tr><td>Azubi</td><td>mit <b>4 Wochen</b> Frist bei <b>Aufgabe</b> der Ausbildung oder <b>Berufswechsel</b></td></tr><tr><td>beide</td><td><b>Aufhebungsvertrag</b> (Einigung, keine Kündigung)</td></tr></table></div><ul><li class=\"d0\"><b>Form:</b> immer <b>schriftlich</b> (keine E-Mail, kein Messenger); nach der Probezeit <b>mit Grund</b>.</li><li class=\"d0\"><b>Wichtiger Grund:</b> Kündigung spätestens <b>2 Wochen</b> nachdem man davon erfahren hat – sonst unwirksam.</li><li class=\"d0\"><b>Unter 18:</b> Die Eltern (gesetzliche Vertreter) müssen <b>vorher zustimmen</b>, sonst unwirksam. Kündigt der Betrieb einem Minderjährigen, richtet er die Kündigung an die Eltern.</li><li class=\"d0\"><b>Frist rechnen:</b> Der <b>Zugangstag zählt nicht</b>; 4 Wochen = 28 Tage ab dem Folgetag. Beispiel Pauline (18): Zugang 1. Februar, kündigt „zum 15. Februar“, ohne Grund → zu früh (frühestens 1. März) und Grund fehlt → nicht wirksam.</li><li class=\"d0\">Wer einfach nicht mehr kommt, riskiert die fristlose Kündigung; richtig: selbst mit 4 Wochen Frist kündigen oder Aufhebungsvertrag.</li></ul><blockquote class=\"richtig\"><span class=\"richtig-titel\">⚖️ Nicht verwechseln</span>Einen <b>Vertrag</b> können Eltern <b>nachträglich</b> genehmigen – eine <b>Kündigung</b> nicht; ohne Zustimmung <b>vorher</b> bleibt sie unwirksam.</blockquote><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Kündigt ein Azubi unter 18, müssen die Eltern zustimmen.</blockquote><blockquote class=\"richtig\"><span class=\"richtig-titel\">✏️ Übungsaufgabe · IHK-Stil</span>17-Jährige kündigt am 12.03.2022 schriftlich „zum 15. April“ wegen Berufswechsel, nur sie hat unterschrieben. Form, Grund und Frist (frühestens 09.04.) stimmen, Probezeit ist vorbei – aber die Eltern haben nicht vorher zugestimmt → <b>nicht wirksam</b> (Unterschrift der gesetzlichen Vertreter fehlt).</blockquote>"
    },
    {
     "f": "Wie unterscheidet sich die Probezeit in Ausbildung und Arbeitsvertrag?",
     "a": "<div class=\"tbl\"><table><tr><th></th><th>Ausbildung</th><th>Job mit Arbeitsvertrag</th></tr><tr><td>Pflicht?</td><td>ja</td><td>nein – nur wenn vereinbart, kann ganz entfallen</td></tr><tr><td>Dauer</td><td>1 bis 4 Monate</td><td>höchstens 6 Monate</td></tr><tr><td>Frist in der Probezeit</td><td>keine</td><td>2 Wochen</td></tr><tr><td>Frist danach</td><td>Azubi: 4 Wochen, Ende an jedem Tag (nur Aufgabe/Berufswechsel), sonst wichtiger Grund</td><td>4 Wochen, Ende nur zum 15. oder Monatsende</td></tr></table></div><blockquote class=\"richtig\"><span class=\"richtig-titel\">⚖️ Nicht verwechseln</span>„mindestens 1 Monat“ gilt nur für die <b>Ausbildung</b>; „bis zu 2 Jahre Probezeit“ gibt es nirgends. Zweimal „4 Wochen“: Der Azubi rechnet einfach 28 Tage – im Job endet es erst am nächsten 15. oder Monatsletzten.</blockquote><blockquote class=\"richtig\"><span class=\"richtig-titel\">✏️ Übungsaufgabe · IHK-Stil</span>Probezeit im <b>Arbeitsvertrag</b> – richtig sind <b>„kann ggf. ganz entfallen“</b> und <b>„kann bis zu sechs Monate betragen“</b>.</blockquote>"
    },
    {
     "f": "Wie endet die Ausbildung – und was ist bei Dauer und Übernahme zu beachten?",
     "a": "<ul><li class=\"d0\">Ende <b>spätestens</b> mit Ablauf der Ausbildungszeit; <b>früher</b> bei vorher bestandener Prüfung – mit <b>Bekanntgabe des Ergebnisses</b>; außerdem durch Kündigung oder Aufhebungsvertrag.</li><li class=\"d0\">Nicht bestanden → auf Wunsch Verlängerung bis zur Wiederholungsprüfung, höchstens <b>1 Jahr</b>.</li><li class=\"d0\"><b>Regeldauer</b> steht in der Ausbildungsordnung (2–3 Jahre). <b>Kürzer:</b> Verkürzung auf <b>gemeinsamen Antrag</b> (die IHK muss kürzen, wenn das Ziel erreichbar ist) oder <b>Anrechnung</b> von Vorbildung (auch gemeinsamer Antrag). <b>Länger</b> nur ausnahmsweise auf Antrag des Azubis.</li><li class=\"d0\"><b>Übernahme:</b> vereinbaren in den <b>letzten 6 Monaten</b>; eine frühere Verpflichtung des Azubis ist nichtig.</li><li class=\"d0\"><b>Falle:</b> Nach dem Ende einfach weiterarbeiten ohne Vereinbarung → automatisch <b>unbefristetes Arbeitsverhältnis</b> (Angestellter mit Gehalt).</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Ende mit <b>Bekanntgabe des Prüfungsergebnisses</b> (nicht „mit dem Bestehen“ wie im Buch).</blockquote>"
    },
    {
     "f": "Welches Zeugnis bekommst du – und was darf drinstehen?",
     "a": "<div class=\"tbl\"><table><tr><th></th><th>einfaches Zeugnis</th><th>qualifiziertes Zeugnis</th></tr><tr><td>Inhalt</td><td>Art, Dauer, Ziel; erworbene Fertigkeiten, Kenntnisse, Fähigkeiten</td><td>zusätzlich <b>Verhalten und Leistung</b></td></tr><tr><td>Wann?</td><td>immer (Pflicht, schriftlich)</td><td>nur <b>auf Wunsch</b></td></tr></table></div><ul><li class=\"d0\"><b>Wahr</b> und im Rahmen der Wahrheit <b>wohlwollend</b>; Schwächen dürfen freundlich formuliert drinstehen.</li><li class=\"d0\"><b>Keine versteckten Codes</b> (z. B. „gesundes Selbstvertrauen“ = große Sprüche statt Fachwissen). Die übliche Notenskala ist kein verbotener Code.</li></ul><div class=\"tbl\"><table><tr><th>Formulierung („… die übertragenen Arbeiten …“)</th><th>Note laut Buch</th></tr><tr><td>stets zu unserer vollsten Zufriedenheit</td><td>1</td></tr><tr><td>zu unserer vollen Zufriedenheit</td><td>2</td></tr><tr><td>stets zu unserer Zufriedenheit</td><td>3</td></tr><tr><td>zur Zufriedenheit</td><td>4</td></tr><tr><td>im Großen und Ganzen zu unserer Zufriedenheit</td><td>5</td></tr><tr><td>hat sich bemüht</td><td>6</td></tr></table></div><ul><li class=\"d0\">Merkhilfe: Je mehr „stets“ und „voll“, desto besser.</li><li class=\"d0\">Umschulung: Zeugnis trotzdem – Anspruch aus § 630 BGB.</li></ul><blockquote><span class=\"richtig-titel\">🎯 Klausur</span>Qualifiziertes Zeugnis = <b>Verhalten und Leistung</b> (nicht „Führung, Leistung …“ wie im Buch).</blockquote><p class=\"wichtig\"><b>⚠ Noch offen:</b> Note 2/3 – Buch: „zu unserer vollen Zufriedenheit“ = 2. Bundesarbeitsgericht und übliche Skala: „<b>stets</b> zu unserer vollen Zufriedenheit“ = 2, „zu unserer vollen Zufriedenheit“ = 3. Merk dir beide Fassungen.</p><blockquote class=\"richtig\"><span class=\"richtig-titel\">✏️ Übungsaufgabe · IHK-Stil</span>Qualifiziert wird das Zeugnis durch den Satz <b>„… erledigte die ihr übertragenen Aufgaben stets zu unserer vollsten Zufriedenheit“</b> (Bewertung der Leistung).</blockquote>"
    },
    {
     "f": "Wer hilft, wenn der Betrieb sich nicht an die Regeln hält?",
     "a": "<ul><li class=\"d0\"><b>Gewerbeaufsichtsamt</b> und <b>Berufsgenossenschaft</b>: bei Gefahren für Sicherheit und Gesundheit.</li><li class=\"d0\"><b>Betriebsrat</b> und <b>JAV</b> (Jugend- und Auszubildendenvertretung): gewählte Vertretung.</li><li class=\"d0\"><b>Kammer</b> (z. B. IHK): wacht über eine ordnungsgemäße Ausbildung.</li><li class=\"d0\"><b>Gewerkschaft</b>: Zusammenschluss von Arbeitnehmern.</li><li class=\"d0\">Keine Einigung → <b>Arbeitsgericht</b>.</li></ul>"
    }
   ]
  },
  "praxis": [
   {
    "fall": "Du beginnst eine Ausbildung zur Fachinformatikerin bei einer IT-Firma. Eine Systemadministratorin der Firma bringt dir alles bei. Deine Vergütung kommt zu spät – wen sprichst du als Vertragspartner an?",
    "loesung": "<p>Die Firma ist der <b>Ausbildende</b> (= der Betrieb, der dich einstellt und mit dir den Vertrag schließt). Die Systemadministratorin ist die <b>Ausbilderin</b> (= der Mensch, den der Betrieb mit dem Anleiten beauftragt). Für Vertragsfragen wie die Vergütung ist also die Firma zuständig. Wer ausbildet, braucht <b>persönliche und fachliche Eignung</b>; wer nur einstellt, persönliche.</p>"
   },
   {
    "fall": "Du beginnst nächste Woche. Der Chef sagt: „Wir haben uns per Handschlag geeinigt, aufschreiben müssen wir nichts. Bei der IHK meldest du dich selbst, wenn du zur Prüfung willst.“",
    "loesung": "<p>Beides ist falsch. Der Betrieb muss den wesentlichen Vertragsinhalt <b>spätestens vor Beginn in Textform</b> (= lesbar, auf Papier oder elektronisch, z. B. PDF) festhalten und dir geben – mit den <b>12 Pflichtinhalten</b>, z. B. Vergütung, Urlaub, Probezeit. Die <b>Eintragung</b> ins Verzeichnis bei der IHK beantragt <b>der Betrieb</b> unverzüglich; die IHK genehmigt nicht, sie trägt ein. Ohne Eintragung gibt es in der Regel <b>keine Zulassung zur Abschlussprüfung</b>.</p><blockquote class=\"richtig\"><span class=\"richtig-titel\">Hinweis</span>Im Buch steht noch „schriftlich“ und „Genehmigung“ – für die Prüfung gilt das Gesetz (Textform, Eintragung).</blockquote>"
   },
   {
    "fall": "Du bist 19 und im 2. Ausbildungsjahr. Dein Chef sagt: „Das Fachbuch für die Ausbildung im Betrieb kaufst du dir selbst.“ Am Dienstag, deinem einzigen Berufsschultag der Woche, hast du 6 Unterrichtsstunden (je 45 Minuten); danach sollst du noch in den Betrieb.",
    "loesung": "<p>Beides verletzt die Pflichten des Betriebs. <b>Ausbildungsmittel</b> (= Werkzeug, Material, Fachbücher für die Ausbildung) muss der Betrieb <b>kostenlos</b> stellen. Bei <b>mehr als 5 Unterrichtsstunden</b> bist du einmal pro Woche für den ganzen Tag <b>freigestellt</b> (= von der Arbeit befreit) – das gilt für alle Azubis, nicht nur unter 18. Umgekehrt hast du Pflichten, z. B. <b>Schweigepflicht</b> über Kundendaten.</p>"
   },
   {
    "fall": "Du bist 17. Deine Ausbildung beginnt am 1. April, die Probezeit dauert 4 Monate. Im 2. Monat willst du per Messenger-Nachricht kündigen, allein und ohne Grund.",
    "loesung": "<p>Die <b>Probezeit</b> (= Kennenlernzeit, 1 bis 4 Monate) endet am <b>31. Juli</b> (1. August minus einen Tag). In ihr darfst du <b>ohne Frist und ohne Grund</b> kündigen – aber nur <b>schriftlich</b>; eine Nachricht per Messenger oder E-Mail reicht nicht. Weil du unter 18 bist, müssen deine Eltern (= <b>gesetzliche Vertreter</b>) <b>vorher zustimmen</b>, sonst ist die Kündigung unwirksam. Nach der Probezeit gilt <b>Kündigungsschutz</b>: Der Betrieb kann nur noch aus wichtigem Grund fristlos kündigen; du aus wichtigem Grund oder mit <b>4 Wochen</b> Frist bei Aufgabe oder Berufswechsel.</p>"
   },
   {
    "fall": "Dein Vertrag läuft bis 31. August. Das Ergebnis deiner bestandenen Abschlussprüfung wird dir am 20. Juni bekanntgegeben. Danach arbeitest du einfach weiter, ohne dass etwas vereinbart wurde. Zum Ende der Ausbildung willst du ein Zeugnis mit Bewertung.",
    "loesung": "<p>Die Ausbildung endet schon am 20. Juni, mit der <b>Bekanntgabe des Prüfungsergebnisses</b>. Arbeitest du danach ohne Vereinbarung weiter, entsteht automatisch ein <b>unbefristetes Arbeitsverhältnis</b> (= Job ohne Enddatum, mit Gehalt statt Vergütung). Ein <b>einfaches Zeugnis</b> bekommst du immer; das <b>qualifizierte Zeugnis</b> (= zusätzlich Verhalten und Leistung) nur auf deinen Wunsch – wahr und wohlwollend.</p><blockquote class=\"richtig\"><span class=\"richtig-titel\">Hinweis</span>Im Buch steht „Ende mit dem Bestehen“ und „Führung, Leistung …“ – für die Prüfung gilt das Gesetz.</blockquote>"
   }
  ]
 },
 {
  "nr": 2,
  "titel": "Arbeits-, Gesundheits-, Jugend- und Umweltschutz",
  "tag": "Tag 1 · 08.12.",
  "worum": "Wie der Betrieb dich vor Unfällen und zu langer Arbeit schützt – und wie er mit Abfall umgeht.",
  "themen": [
   "T01-6",
   "T01-7",
   "T01-8",
   "T01-9"
  ]
 },
 {
  "nr": 3,
  "titel": "Betriebsrat und Mitbestimmung",
  "tag": "Tag 1 · 08.12.",
  "worum": "Die gewählte Vertretung der Beschäftigten im Betrieb – und wobei sie mitreden darf.",
  "themen": [
   "T01-10",
   "T01-11",
   "T01-12",
   "T01-13"
  ]
 },
 {
  "nr": 4,
  "titel": "Tarifvertrag und Streik",
  "tag": "Tag 1 · 08.12.",
  "worum": "Gewerkschaft und Arbeitgeber handeln Lohn und Arbeitsbedingungen aus – notfalls mit Streik.",
  "themen": [
   "T01-14",
   "T01-15",
   "T01-16",
   "T01-17"
  ]
 },
 {
  "nr": 5,
  "titel": "Sozialversicherung",
  "tag": "Tag 2 · 09.12.",
  "worum": "Fünf Pflicht-Versicherungen helfen bei Krankheit, Pflege, Arbeitslosigkeit, Unfall und im Alter.",
  "themen": [
   "T02-1",
   "T02-2",
   "T02-3",
   "T02-4",
   "T02-5",
   "T02-6",
   "T02-7",
   "T02-9",
   "T02-8",
   "T02-10"
  ]
 },
 {
  "nr": 6,
  "titel": "Wirtschaftskreislauf, BIP, Inflation",
  "tag": "Tag 2 · 09.12.",
  "worum": "Wie Geld und Waren zwischen Haushalten, Firmen, Staat und Ausland fließen – und wie man die Wirtschaftsleistung misst.",
  "themen": [
   "T02-13",
   "T02-14",
   "T02-15",
   "T02-16",
   "T02-17",
   "T02-19",
   "T02-20"
  ]
 },
 {
  "nr": 7,
  "titel": "Unternehmen und Rechtsformen",
  "tag": "Tag 2 · 09.12.",
  "worum": "Was ein Unternehmen ist – und wer bei welcher Rechtsform mit seinem Privatvermögen haftet.",
  "themen": [
   "T02-21",
   "T02-22",
   "T02-23",
   "T02-24",
   "T02-26",
   "T02-28",
   "T02-29",
   "T02-30",
   "T02-33"
  ]
 },
 {
  "nr": 8,
  "titel": "Unternehmensziele und Wirtschaftlichkeit",
  "tag": "Tag 3 · 10.12.",
  "worum": "Was ein Unternehmen erreichen will – und woran man sieht, ob es gut wirtschaftet.",
  "themen": [
   "T03-1",
   "T03-4",
   "T03-5",
   "T03-2",
   "T03-3",
   "T03-6",
   "T03-7",
   "T03-16",
   "T03-8"
  ]
 },
 {
  "nr": 9,
  "titel": "Gründung, Umfeld und Organisation",
  "tag": "Tag 3 · 10.12.",
  "worum": "Eine Gründung planen, das Umfeld prüfen, den Aufbau der Firma im Schaubild zeigen – und die eigene Zeit planen.",
  "themen": [
   "T03-9",
   "T03-10",
   "T03-11",
   "T03-12",
   "T03-13",
   "T03-14",
   "T03-15"
  ]
 }
] };
