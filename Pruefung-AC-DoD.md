# Prüfung des Increments gegen Acceptance Criteria und Definition of Done (Sprint Backlog Nr. 8)

Stand: 11.12.2026 · Version v8 · Website: https://mckonnen.github.io/Sto-trupp-Schicht/

„Erfüllt“ bedeutet: beim Bauen im Browser geprüft (Desktop 1280 px, Handy 375 px, Neuladen ohne Netz).
Punkte, die nur das Team selbst prüfen kann, sind als „offen (Team)“ markiert.

## PBI 1: Programm nach Tag und Bühne, auch ohne Internet

| Acceptance Criterion | Stand | Nachweis |
| --- | --- | --- |
| Programm eines Beispiel-Festivals mit 2 Tagen, 3 Bühnen und etwa 20 Acts | erfüllt | Seite „Programm“: 20 Acts, Freitag 9, Samstag 11 |
| Filter nach Tag und nach Bühne | erfüllt | Tag-Umschalter und Bühnen-Filter, als Liste und als Zeitplan |
| Funktioniert im Flugmodus, nachdem die App einmal geladen wurde | erfüllt im Test, offen (Team) auf echten Handys | Neuladen ohne Netz funktioniert, Technik-Check zeigt 5 von 5 Dateien |

## PBI 2: Geländeplan mit Toiletten, Essen, Getränken und Wasser

| Acceptance Criterion | Stand | Nachweis |
| --- | --- | --- |
| Der Plan zeigt Bühnen, Toiletten, Essen, Getränke, Wasser und Erste Hilfe | erfüllt | 3 Bühnen, 4 Toiletten, 3 Essen, 3 Getränke, 3 Wasser, 3 Erste Hilfe (19 Orte) |
| Filter nach Kategorie, z. B. nur Toiletten | erfüllt | Filter „Toiletten“ zeigt nur die 4 WCs |
| Funktioniert im Flugmodus | erfüllt im Test, offen (Team) auf echten Handys | wie oben |

## Definition of Done

| Kriterium | Stand | Hinweis |
| --- | --- | --- |
| Funktioniert wirklich: echte Daten und Eingaben, nichts nur angedeutet | erfüllt | Filter, Standort, Entfernungen und Demozeit rechnen wirklich |
| Läuft auf dem Smartphone auch im Flugmodus (nach einmaligem Laden) | offen (Team) | Offline-Test auf 3 Handys, siehe Testprotokoll |
| Die Acceptance Criteria des PBIs sind erfüllt | erfüllt | siehe Tabellen oben |
| Mit realistischen Beispieldaten befüllt, keine Platzhaltertexte | erfüllt | Acts, Zeiten, Orte und Beschreibungen ausgearbeitet |
| Von einem Teammitglied getestet, das nicht daran gebaut hat | offen (Team) | Person eintragen: ________ |
| Keine bekannten Fehler, die den Ablauf blockieren | erfüllt | keine bekannten Fehler |
| Jede Person im Team kann erklären, wie es funktioniert und warum wir es so gebaut haben | offen (Team) | Kurzerklärung siehe unten |
| Sprint Backlog im Notizbuch ist aktualisiert | offen (Team) | Status der Aufgaben 3–9 nachtragen |

## Kurzerklärung für alle im Team

- **Warum Website statt App?** Keine Installation, ein Link oder QR-Code reicht, läuft auf Android und iPhone gleich.
- **Wie geht offline?** Beim ersten Öffnen speichert ein Service Worker (`sw.js`) alle Dateien im Browser. Danach lädt die Seite aus diesem Speicher, auch ohne Netz.
- **Wie wird der Weg berechnet?** Im Plan ist ein Wegenetz hinterlegt. Standort und Ziel werden auf den nächsten Gehweg gesetzt, dann sucht die Seite den kürzesten Weg (Dijkstra-Algorithmus). Entfernung und Gehzeit (ca. 60 m pro Minute) beziehen sich auf diesen Weg, nicht auf die Luftlinie.
- **Warum kein GPS?** Das Gelände ist erfunden, echte Koordinaten passen nicht. Der Standort wird im Plan gesetzt, Entfernungen werden aus dem Plan berechnet. Das funktioniert auch ohne Netz und ohne Ortungsdienste.
- **Warum Demozeit?** Das Festival findet nicht wirklich statt. Mit der Demozeit zeigen wir, was zu einem bestimmten Zeitpunkt läuft.
- **Was kommt in Sprint 2?** Laut Product Backlog Wartezeiten (PBI 3) und Programmänderungen (PBI 4). Beides braucht Live-Daten und damit Netz, deshalb zuerst die Offline-Grundlage.

## Sprint Goal 2: Wartezeiten und Programmänderungen

| Teil | Stand | Nachweis |
| --- | --- | --- |
| Programmänderungen kommen an, sobald das Handy Netz hat | erfüllt | `aenderungen.json`; Laden beim Öffnen, bei Netz-Rückkehr und alle 2 Minuten |
| Änderungen bleiben ohne Netz sichtbar | erfüllt | letzter Stand gespeichert, mit Uhrzeit |
| Besuchende sehen, wo die Schlange kurz ist | erfüllt mit Einschränkung | `wartezeiten.json`, gemeldet vom Personal, keine automatische Messung; Meldungen älter als 30 Min. werden ausgeblendet |
| Fehlerhafte Datei legt die Website nicht lahm | erfüllt | letzter guter Stand bleibt, Technik-Check zeigt den Fehler |

## Sicherheit (Top-Problem Nr. 2: Gedränge und Sicherheit)

| Teil | Stand | Nachweis |
| --- | --- | --- |
| Notausgänge im Geländeplan | erfüllt | 6 Notausgänge mit Wegen, eigener Filter |
| Sammelpunkte im Geländeplan | erfüllt | 3 Sammelpunkte A, B, C, eigener Filter |
| Notfall-Fenster zeigt nächsten Notausgang und Sammelpunkt | erfüllt | mit Entfernung, Gehzeit und Weg im Plan |
| Funktioniert ohne Netz | erfüllt | Teil von index.html, keine Live-Daten nötig |
