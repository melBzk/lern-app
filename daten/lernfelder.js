// ============ Lernfelder der Umschulung (FISI) ============
// Quelle: KMK-Rahmenlehrplan Fachinformatiker/-in vom 13.12.2019 (zusammengefasst in material/_rahmen/FISI_IHK_Rahmen.md, Kap. 2).
// Prüfungsbezug laut FIAusbV §§ 9, 21–23 und KMK-Hinweis „LF 1–6 vor AP1“ (ebd. Kap. 1.4, 3, 4).
// Kennungen der Prüfungen: siehe daten/pruefungen.js
const LERNFELDER = [
  { nr: 1, id: "lf01", jahr: 1, stunden: 40, kurz: "Unternehmen und eigene Rolle",
    name: "Das Unternehmen und die eigene Rolle im Betrieb beschreiben",
    worum: "Wie ein Betrieb aufgebaut ist, was er will und wo du darin stehst.",
    inhalte: ["Unternehmensziele und Leitbild", "Markt, Kunden und Wertschöpfungskette", "Aufbauorganisation, Rechtsformen, Vollmachten", "Präsentieren für eine Zielgruppe"],
    pruefung: ["AP2-WISO", "AP1"] },
  { nr: 2, id: "lf02", jahr: 1, stunden: 80, kurz: "Arbeitsplatz ausstatten",
    name: "Arbeitsplätze nach Kundenwunsch ausstatten",
    worum: "Einen PC-Arbeitsplatz planen, vergleichen, kaufen, einrichten und übergeben.",
    inhalte: ["Kundenwunsch aufnehmen, Anforderungen ableiten", "Hardware nach Datenblatt vergleichen, Nutzwertanalyse", "Energieeffizienz, Ergonomie, Normen und Kennzeichen", "Angebot kalkulieren, Kaufvertrag, Beschaffung", "Einrichten, in Betrieb nehmen, Übergabeprotokoll"],
    pruefung: ["AP1"] },
  { nr: 3, id: "lf03", jahr: 1, stunden: 80, kurz: "Clients ins Netzwerk",
    name: "Clients in Netzwerke einbinden",
    worum: "Wie Netzwerke aufgebaut sind und wie ein Rechner hineinkommt.",
    inhalte: ["Netzwerk-Komponenten, Strukturen und Standards", "physische und logische Netzwerkpläne", "IP-Adressen, Clients konfigurieren", "Funktion prüfen und protokollieren"],
    pruefung: ["AP1", "AP2-NETZ"] },
  { nr: 4, id: "lf04", jahr: 1, stunden: 40, kurz: "Schutzbedarf analysieren",
    name: "Schutzbedarfsanalyse im eigenen Arbeitsbereich durchführen",
    worum: "Was schützenswert ist und wie man Gefahren für IT einschätzt.",
    inhalte: ["Schutzziele: Vertraulichkeit, Integrität, Verfügbarkeit", "Bedrohungen und Schadensszenarien einordnen", "IT-Grundschutz und Sicherheitsleitlinie", "Schutzmaßnahmen empfehlen"],
    pruefung: ["AP1", "AP2-KA", "AP2-NETZ"] },
  { nr: 5, id: "lf05", jahr: 1, stunden: 80, kurz: "Daten verwalten",
    name: "Software zur Verwaltung von Daten anpassen",
    worum: "Daten sinnvoll ablegen und ein Programm dafür anpassen und testen.",
    inhalte: ["Daten nach Art, Schutz und Speicherbedarf analysieren", "Datenformate und Speicherlösungen", "Datenbank-Grundlagen", "Testfälle entwickeln, Programm anpassen, dokumentieren"],
    pruefung: ["AP1", "AP2-KA"] },
  { nr: 6, id: "lf06", jahr: 2, stunden: 40, kurz: "Serviceanfragen",
    name: "Serviceanfragen bearbeiten",
    worum: "Kundenanfragen im Support annehmen, Fehler finden und lösen.",
    inhalte: ["Ticketsystem, Support-Level, SLA und Reaktionszeit", "systematisch fragen und Fehler eingrenzen", "Kommunikation, auch auf Englisch, Deeskalation", "Lösungen dokumentieren"],
    pruefung: ["AP1", "AP2-KA"] },
  { nr: 7, id: "lf07", jahr: 2, stunden: 80, kurz: "Cyber-physische Systeme",
    name: "Cyber-physische Systeme ergänzen",
    worum: "Wenn Sensoren und Geräte aus der echten Welt mit IT verbunden werden (z. B. IoT).",
    inhalte: ["Sensoren und Aktoren", "Datenfluss und Kommunikation im Netzwerk", "Energieversorgung und Messwerte", "Betriebs- und Datensicherheit"],
    pruefung: ["AP2-NETZ"] },
  { nr: 8, id: "lf08", jahr: 2, stunden: 80, kurz: "Daten bereitstellen",
    name: "Daten systemübergreifend bereitstellen",
    worum: "Daten aus verschiedenen Quellen zusammenführen und weitergeben.",
    inhalte: ["Datenquellen und Schnittstellen", "Datenformate, SQL, Skripte", "Bereitstellung mit Informationssicherheit", "Versionsverwaltung und Dokumentation"],
    pruefung: ["AP2-KA"] },
  { nr: 9, id: "lf09", jahr: 2, stunden: 80, kurz: "Netzwerke und Dienste",
    name: "Netzwerke und Dienste bereitstellen",
    worum: "Größere Netzwerke und ihre Dienste planen, einrichten und messen.",
    inhalte: ["Komponenten und Dienste planen und vergleichen", "Netzwerke installieren und konfigurieren", "Funktionsprüfung und Messungen", "Datensicherheit und Datenschutz beurteilen"],
    pruefung: ["AP2-NETZ"] },
  { nr: 10, id: "lf10", jahr: 3, stunden: 80, kurz: "Serverdienste und Automatisierung", lfName: "LF 10b",
    name: "Serverdienste bereitstellen und Administrationsaufgaben automatisieren",
    worum: "Server einrichten, überwachen, sichern und Routinearbeit per Skript erledigen.",
    inhalte: ["Serverdienste und Plattformen auswählen", "Datensicherung, Aktualisierung, Überwachung", "Lizenzierung", "Administration mit Skripten automatisieren"],
    pruefung: ["AP2-KA"] },
  { nr: 11, id: "lf11", jahr: 3, stunden: 80, kurz: "Betrieb und Sicherheit", lfName: "LF 11b",
    name: "Betrieb und Sicherheit vernetzter Systeme gewährleisten",
    worum: "Mit einer Risikoanalyse vernetzte Systeme schützen.",
    inhalte: ["Schutzziele mit dem Kunden ermitteln", "Risiken benennen und bewerten", "technische und organisatorische Maßnahmen", "relative Sicherheit"],
    pruefung: ["AP2-KA", "AP2-NETZ", "PROJEKT"] },
  { nr: 12, id: "lf12", jahr: 3, stunden: 120, kurz: "Kundenprojekt", lfName: "LF 12b",
    name: "Kundenspezifische Systemintegration durchführen",
    worum: "Ein ganzes Kundenprojekt planen, umsetzen, präsentieren und bewerten.",
    inhalte: ["Anforderungsanalyse", "Projekt planen und kalkulieren", "Lösungsvarianten vergleichen, Angebot", "umsetzen, präsentieren, schulen, übergeben"],
    pruefung: ["PROJEKT", "AP2-KA"] }
];
LERNFELDER.forEach(l => { l.lfName = l.lfName || "LF " + l.nr; });

// Unterrichtsbausteine der Umschulung → Lernfeld (Zuordnung nach Inhalt; bei neuem Baustein hier ergänzen)
// datum = erster Unterrichtstag. ordner = Unterordner im Rohmaterial (nur zur Orientierung, wird nicht angezeigt).
const BAUSTEINE = [
  { kuerzel: "KWISIT", name: "Wirtschafts- und Geschäftsprozesse", lf: 1, von: "2026-12-08" } // Fach-id = kuerzel klein (kwisit)
];
