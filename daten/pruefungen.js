// ============ Prüfungen: IHK-Abschlussprüfung und Zertifikate ============
// IHK: FIAusbV §§ 9, 19–24 (2020), zusammengefasst in material/_rahmen/FISI_IHK_Rahmen.md (Kap. 1.4, 3, 4).
// Zertifikate: material/_rahmen/Zertifikate_Rahmen.md (offizielle Anbieterseiten, abgerufen 12/2026) – werden in ZERTIFIKATE ergänzt.
// lf = Lernfelder, deren Lernkarten auf diese Prüfung einzahlen.
const PRUEFUNGEN = [
  { id: "AP1", gruppe: "IHK", kurz: "AP1", name: "Abschlussprüfung Teil 1",
    titel: "Einrichten eines IT-gestützten Arbeitsplatzes",
    eckdaten: [["Form", "schriftlich, offene Aufgaben zu einer Praxissituation"], ["Dauer", "90 Minuten"], ["Gewicht", "20 % der Gesamtnote"], ["Wann", "etwa zur Hälfte der Umschulung (legt die IHK fest)"]],
    wichtig: "Teil 1 kann nicht wiederholt werden. Ein schwaches Ergebnis lässt sich nur über Teil 2 ausgleichen.",
    bereiche: [
      { name: "Kundenbedarf ermitteln", text: "Was braucht der Kunde? Zielgruppengerecht nachfragen." },
      { name: "Hard- und Software auswählen und beschaffen", text: "Datenblätter vergleichen, Nutzwertanalyse, Angebot, Kaufvertrag." },
      { name: "Arbeitsplatz einrichten und testen", text: "Konfigurieren unter Beachtung von Datenschutz, IT-Sicherheit und Qualität." },
      { name: "Kunden einweisen", text: "Übergabe und Einweisung in die Nutzung." },
      { name: "Leistung kontrollieren und protokollieren", text: "Abnahme- bzw. Übergabeprotokoll, Soll-Ist-Vergleich." }
    ],
    lf: [1, 2, 3, 4, 5, 6], quelle: "§ 9 FIAusbV · KMK: LF 1–6 vor Teil 1" },
  { id: "AP2-KA", gruppe: "IHK", kurz: "AP2 System", name: "Abschlussprüfung Teil 2",
    titel: "Konzeption und Administration von IT-Systemen",
    eckdaten: [["Form", "schriftlich, offene Aufgaben (4 Aufgaben, 100 Punkte)"], ["Dauer", "90 Minuten"], ["Gewicht", "10 % der Gesamtnote"], ["Wann", "am Ende der Umschulung"]],
    bereiche: [
      { name: "IT-Systeme planen und konfigurieren", text: "z. B. Cloud-Dienste einbinden, Lizenzen, Berechtigungen." },
      { name: "Administrieren und betreiben", text: "Patches, Monitoring, Ticketsystem, Ausfallsicherheit (USV, Redundanz)." },
      { name: "Speicherlösungen integrieren", text: "Datensicherung, RAID, NAS und SAN, Wiederherstellung." },
      { name: "Systemverwaltung automatisieren", text: "Skripte schreiben und ergänzen." }
    ],
    lf: [4, 5, 6, 8, 10, 11, 12], quelle: "§ 21 FIAusbV" },
  { id: "AP2-NETZ", gruppe: "IHK", kurz: "AP2 Netz", name: "Abschlussprüfung Teil 2",
    titel: "Analyse und Entwicklung von Netzwerken",
    eckdaten: [["Form", "schriftlich, offene Aufgaben (4 Aufgaben, 100 Punkte)"], ["Dauer", "90 Minuten"], ["Gewicht", "10 % der Gesamtnote"], ["Wann", "am Ende der Umschulung"]],
    bereiche: [
      { name: "Netzwerkprotokolle auswählen und einsetzen", text: "TCP/IP, Ports, IPv4/IPv6, Subnetting." },
      { name: "Netzwerkkomponenten auswählen und konfigurieren", text: "Switch, Router, WLAN, VLAN, VPN." },
      { name: "IT-Sicherheit im Netzwerk", text: "Firewall, Verschlüsselung, Zugriffsrechte." },
      { name: "Betrieb und Verfügbarkeit überwachen", text: "Monitoring, Redundanz, Verfügbarkeit berechnen." }
    ],
    lf: [3, 4, 7, 9, 11], quelle: "§ 22 FIAusbV" },
  { id: "AP2-WISO", gruppe: "IHK", kurz: "WiSo", name: "Abschlussprüfung Teil 2",
    titel: "Wirtschafts- und Sozialkunde",
    eckdaten: [["Form", "schriftlich, gebundene Aufgaben (vor allem Multiple Choice)"], ["Dauer", "60 Minuten"], ["Gewicht", "10 % der Gesamtnote"], ["Wann", "am Ende der Umschulung"]],
    bereiche: [
      { name: "Berufsbildung, Arbeits- und Tarifrecht", text: "Vertrag, Rechte und Pflichten, Mitbestimmung, Entgeltabrechnung." },
      { name: "Aufbau und Organisation des Betriebs", text: "Rechtsformen, Aufbauorganisation, Geschäftsprozesse, Betriebsrat." },
      { name: "Sicherheit und Gesundheitsschutz", text: "Unfallverhütung, Erste Hilfe, Brandschutz." },
      { name: "Umweltschutz", text: "Energie- und Materialeffizienz, Entsorgung." },
      { name: "Zusammenarbeit mit digitalen Medien", text: "Persönlichkeitsrechte, Kommunikation, Ethik." }
    ],
    lf: [1], vorkurs: ["wiso"], quelle: "§ 23 FIAusbV · Ausbildungsrahmenplan Abschnitt F" },
  { id: "PROJEKT", gruppe: "IHK", kurz: "Projekt", name: "Abschlussprüfung Teil 2",
    titel: "Projektarbeit mit Präsentation und Fachgespräch",
    eckdaten: [["Form", "betriebliches Projekt mit Dokumentation, dann Präsentation und Fachgespräch"], ["Dauer", "höchstens 40 Stunden Projekt; höchstens 30 Minuten Präsentation und Gespräch"], ["Gewicht", "50 % der Gesamtnote"], ["Vorher", "Projektantrag muss genehmigt werden"]],
    bereiche: [
      { name: "Anforderungen analysieren", text: "Ausgangslage und Ziele klären." },
      { name: "Lösungsalternativen vergleichen", text: "technisch, wirtschaftlich und qualitativ." },
      { name: "Umsetzen, einführen, übergeben", text: "Systemänderungen durchführen und übergeben." },
      { name: "Schwachstellen analysieren", text: "Schutzmaßnahmen vorschlagen und umsetzen." },
      { name: "Dokumentieren und präsentieren", text: "Projektbericht, Präsentation, Fachgespräch." }
    ],
    lf: [11, 12], quelle: "§ 20 FIAusbV" }
];

// Bestehensregeln (FIAusbV § 24 Abs. 2) – für die Prüfungsseite
const BESTEHEN = [
  "Gesamtergebnis aus Teil 1 und Teil 2 mindestens „ausreichend“ (50 Punkte)",
  "Teil 2 allein mindestens „ausreichend“",
  "mindestens 3 der 4 Bereiche von Teil 2 mindestens „ausreichend“",
  "kein Bereich von Teil 2 „ungenügend“"
];

// Zertifikate aus dem Umschulungsvertrag – Quelle: material/_rahmen/Zertifikate_Rahmen.md
// (offizielle Anbieterseiten, abgerufen 08.12.2026). Reihenfolge = empfohlene Lern-Reihenfolge (eigene Einschätzung).
// gewicht = Anzeige, g = Zahl für den Balken (bei Spannen die Mitte).
const ZERTIFIKATE = [
  { id: "AWS-CP", gruppe: "Zertifikat", kurz: "AWS", code: "CLF-C02 · Einstieg",
    titel: "AWS Certified Cloud Practitioner",
    status: "Die Prüfung auf Deutsch gibt es nur noch bis 31.12.2026. Danach u. a. auf Englisch.",
    eckdaten: [["Prüfung", "CLF-C02"], ["Fragen", "65 (davon 50 gewertet), Einfach- und Mehrfachauswahl"], ["Dauer", "90 Minuten"], ["Bestehen", "700 von 1000 Punkten"], ["Sprache", "Deutsch nur bis 31.12.2026"], ["Gültig", "3 Jahre"]],
    bereiche: [
      { name: "Cloud-Konzepte", gewicht: "24", g: 24, text: "Vorteile der Cloud, Well-Architected Framework, Migration, Cloud-Wirtschaftlichkeit" },
      { name: "Sicherheit und Compliance", gewicht: "30", g: 30, text: "geteilte Verantwortung, IAM und MFA, Verschlüsselung, Protokollierung" },
      { name: "Cloud-Technik und -Dienste", gewicht: "34", g: 34, text: "Regionen und Verfügbarkeitszonen, EC2, S3, VPC, Datenbanken" },
      { name: "Abrechnung, Preise und Support", gewicht: "12", g: 12, text: "Preismodelle, Kostenwerkzeuge, Support-Pläne" }
    ],
    lf: [1, 2, 4, 8, 9, 12], quelle: "aws.amazon.com · Prüfungsleitfaden CLF-C02 (abgerufen 08.12.2026)" },
  { id: "LPIC1", gruppe: "Zertifikat", kurz: "LPIC-1", code: "101-500 + 102-500",
    titel: "LPIC-1 Linux Administrator",
    eckdaten: [["Prüfungen", "101-500 und 102-500 (beide nötig)"], ["Fragen", "je 60, Multiple Choice und Lückentext"], ["Dauer", "je 90 Minuten"], ["Bestehen", "500 von 800 Punkten"], ["Sprache", "auch Deutsch"], ["Gültig", "5 Jahre"]],
    bereiche: [
      { name: "101 · Systemarchitektur", gewicht: "13", g: 13, text: "Hardware-Einstellungen, Systemstart, Boot-Ziele" },
      { name: "101 · Installation und Paketverwaltung", gewicht: "20", g: 20, text: "Partitionen, Bootmanager, Debian- und RPM-Pakete" },
      { name: "101 · GNU- und Unix-Befehle", gewicht: "43", g: 43, text: "Kommandozeile, Dateien, Pipes und Umleitungen, Prozesse" },
      { name: "101 · Geräte und Dateisysteme", gewicht: "23", g: 23, text: "Dateisysteme anlegen und einhängen, Rechte, Links" },
      { name: "102 · Shells und Skripte", gewicht: "13", g: 13, text: "Shell-Umgebung, einfache Skripte" },
      { name: "102 · Oberflächen und Desktops", gewicht: "7", g: 7, text: "X11, Desktops, Barrierefreiheit" },
      { name: "102 · Verwaltungsaufgaben", gewicht: "20", g: 20, text: "Benutzer und Gruppen, cron, Sprache und Region" },
      { name: "102 · Systemdienste", gewicht: "20", g: 20, text: "Systemzeit, Protokollierung, E-Mail, Drucken" },
      { name: "102 · Netzwerk-Grundlagen", gewicht: "23", g: 23, text: "IP-Grundlagen, Netzwerkkonfiguration, DNS, Fehlersuche" },
      { name: "102 · Sicherheit", gewicht: "17", g: 17, text: "Rechner absichern, Daten verschlüsseln" }
    ],
    hinweisBereiche: "LPI gibt Gewichte statt Prozent an; die Prozent sind daraus umgerechnet (je Prüfung 100 %).",
    lf: [2, 3, 5, 10, 11], quelle: "lpi.org · Lernziele 101/102 Version 5.0 (abgerufen 08.12.2026)" },
  { id: "CCNA", gruppe: "Zertifikat", kurz: "CCNA", code: "200-301 · ab 03.02.2027 Version 2.0",
    titel: "Cisco CCNA",
    status: "Am 03.02.2027 wechselt die Prüfung auf Version 2.0 (neue Gliederung, KI-Themen). Hier steht schon die neue Version 2.0.",
    eckdaten: [["Prüfung", "200-301 (bis 02.02.2027 v1.1, ab 03.02.2027 v2.0)"], ["Dauer", "120 Minuten"], ["Fragen, Bestehen", "nennt Cisco nicht offiziell"], ["Sprache", "nur Englisch (v2.0 auch Japanisch)"], ["Gültig", "3 Jahre"]],
    bereiche: [
      { name: "Netzwerk-Infrastruktur und Verbindungen", gewicht: "25", g: 25, text: "Kabel, Virtualisierung, IPv4/IPv6 und Subnetze, WLAN, DHCP" },
      { name: "Switching und Netzwerkzugang", gewicht: "25", g: 25, text: "VLAN, Trunk, EtherChannel, Spanning Tree, Fehlersuche" },
      { name: "IP-Routing", gewicht: "20", g: 20, text: "Routingtabelle, statische Routen, OSPF, Gateway-Redundanz" },
      { name: "Netzwerkdienste und Sicherheit", gewicht: "20", g: 20, text: "AAA, NAT, DNS, VPN, Zugriffslisten (ACL)" },
      { name: "KI, Netzbetrieb und -verwaltung", gewicht: "10", g: 10, text: "KI im Netzbetrieb, Infrastruktur als Code, SNMP, Syslog" }
    ],
    lf: [3, 4, 9, 10, 11], quelle: "cisco.com · Exam Topics 200-301 v2.0 (abgerufen 08.12.2026)" },
  { id: "SECPLUS", gruppe: "Zertifikat", kurz: "Security+", code: "SY0-801 · im Vertrag: SY0-601",
    titel: "CompTIA Security+",
    status: "Im Vertrag steht SY0-601 – diese Version ist seit 31.07.2024 ausgelaufen. Aktuell ist SY0-801 (seit 17.11.2026); SY0-701 geht noch bis 11.06.2027. Beim Bildungsträger klären, welche Version gilt.",
    eckdaten: [["Prüfung", "SY0-801 (Version 8)"], ["Fragen", "höchstens 90, Multiple Choice und Praxis-Simulationen"], ["Dauer", "90 Minuten"], ["Bestehen", "750 Punkte (Skala 100–900)"], ["Sprache", "nur Englisch"], ["Gültig", "3 Jahre"]],
    bereiche: [
      { name: "Allgemeine Sicherheitskonzepte", gewicht: "16", g: 16, text: "Sicherheitsmaßnahmen, Änderungsmanagement, Verschlüsselung und Zertifikate" },
      { name: "Bedrohungen, Schwachstellen, Angriffe", gewicht: "24", g: 24, text: "Angreifer, Angriffswege, Schadsoftware, Social Engineering, KI-Risiken" },
      { name: "Sicherheitsarchitektur", gewicht: "19", g: 19, text: "Cloud und Rechenzentrum, Segmentierung, Datenschutz, Backups" },
      { name: "Sicherheitsbetrieb", gewicht: "27", g: 27, text: "Härten, Überwachung, Identitäten und Zugriffe, Vorfallbehandlung" },
      { name: "Sicherheitsprogramm steuern", gewicht: "14", g: 14, text: "Richtlinien, Risikomanagement, Compliance, Audits, Schulung" }
    ],
    lf: [4, 9, 10, 11, 12], quelle: "comptia.org · Security+ V8 (abgerufen 08.12.2026)" },
  { id: "MD102", gruppe: "Zertifikat", kurz: "MD-102", code: "MD-102 · Microsoft 365 Endpoint",
    titel: "Microsoft 365 Certified: Endpoint Administrator Associate",
    eckdaten: [["Prüfung", "MD-102: Endpunkte mit Intune verwalten und schützen"], ["Fragen", "meist 40–60 (keine feste Zahl)"], ["Dauer", "100 Minuten"], ["Bestehen", "700 von 1000 Punkten"], ["Sprache", "auch Deutsch"], ["Gültig", "12 Monate, kostenlos online verlängern"]],
    bereiche: [
      { name: "Infrastruktur für Geräte vorbereiten", gewicht: "20–25", g: 22.5, text: "Entra ID, Intune-Anmeldung, Konformität, Windows Hello, LAPS" },
      { name: "Geräte verwalten und warten", gewicht: "25–30", g: 27.5, text: "Autopilot, Konfigurationsprofile, Fernaktionen, BitLocker" },
      { name: "Geräte schützen", gewicht: "15–20", g: 17.5, text: "Virenschutz, Firewall, Verschlüsselung, Updates" },
      { name: "Anwendungen verwalten", gewicht: "15–20", g: 17.5, text: "Apps verteilen, App-Schutz auch für private Geräte" },
      { name: "Automatisieren, überwachen, berichten", gewicht: "10–15", g: 12.5, text: "PowerShell und Graph, Berichte, Behebungsskripte" }
    ],
    lf: [2, 3, 4, 6, 10, 11], quelle: "learn.microsoft.com · Lernhilfe MD-102, Stand 27.10.2026" },
  { id: "AZ104", gruppe: "Zertifikat", kurz: "AZ-104", code: "AZ-104 · Einstieg optional AZ-900",
    titel: "Microsoft Certified: Azure Administrator Associate",
    eckdaten: [["Prüfung", "AZ-104: Microsoft Azure Administrator"], ["Fragen", "meist 40–60 (keine feste Zahl)"], ["Dauer", "100 Minuten"], ["Bestehen", "700 von 1000 Punkten"], ["Sprache", "auch Deutsch"], ["Gültig", "12 Monate, kostenlos online verlängern"], ["Einstieg", "AZ-900 Azure Fundamentals (45 Min.) – freiwillig"]],
    bereiche: [
      { name: "Identitäten und Governance", gewicht: "20–25", g: 22.5, text: "Entra ID, Rollen (RBAC), Azure Policy, Kosten" },
      { name: "Speicher", gewicht: "15–20", g: 17.5, text: "Speicherkonten, Zugriffsschutz, Redundanz, Azure Files, Blob" },
      { name: "Rechenressourcen", gewicht: "20–25", g: 22.5, text: "virtuelle Maschinen, Vorlagen, Container, Web-Apps" },
      { name: "Virtuelle Netzwerke", gewicht: "15–20", g: 17.5, text: "Subnetze, Peering, Routen, Sicherheitsgruppen, DNS" },
      { name: "Überwachen und warten", gewicht: "10–15", g: 12.5, text: "Azure Monitor, Alarme, Backup, Wiederherstellung" }
    ],
    lf: [2, 3, 5, 8, 9, 10, 11, 12], quelle: "learn.microsoft.com · Lernhilfe AZ-104, Stand 17.04.2026" },
  { id: "M365EXP", gruppe: "Zertifikat", kurz: "M365 Expert", code: "im Vertrag: „Certified Administrator Expert“",
    titel: "Microsoft 365 Administrator Expert (eingestellt)",
    status: "Gemeint ist sehr wahrscheinlich „Microsoft 365 Certified: Administrator Expert“ (Prüfung MS-102). Microsoft hat es am 30.11.2026 eingestellt. Empfohlener Nachfolger: AB-650 (Associate-Stufe, nur Englisch). Beim Bildungsträger klären, was jetzt gilt.",
    eckdaten: [["Bisher", "MS-102 + ein Associate-Zertifikat (z. B. MD-102)"], ["Status", "seit 30.11.2026 nicht mehr erwerbbar"], ["Nachfolger", "AB-650: Administering Microsoft 365 and AI Services"], ["Dauer AB-650", "100 Minuten, 700 von 1000 Punkten"], ["Sprache AB-650", "nur Englisch"], ["Gültig", "12 Monate"]],
    bereicheTitel: "Prüfungsbereiche Nachfolger AB-650",
    bereiche: [
      { name: "Mandanten und Dienste einrichten", gewicht: "20–25", g: 22.5, text: "Domains, Lizenzen, Backup, Postfächer, Teams, SharePoint" },
      { name: "Mandanten steuern und absichern", gewicht: "40–45", g: 42.5, text: "Benutzer und Rollen in Entra, MFA, Conditional Access, Defender, Purview" },
      { name: "KI-Dienste verwalten und absichern", gewicht: "35–40", g: 37.5, text: "Copilot einführen, Datenfreigaben prüfen, KI-Agenten absichern" }
    ],
    lf: [4, 6, 10, 11, 12], quelle: "learn.microsoft.com · Administrator Expert, Lernhilfe AB-650; Microsoft-Blog Credentials roundup (abgerufen 08.12.2026)" }
];
