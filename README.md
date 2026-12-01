# Kesselklang Festival – Website, Increment Sprint 1

Website der Stoßtruppschicht für die Sprint-Simulation „Agiles Projektmanagement“ (HdM, WiSe 26/27).
Das Festival, das Gelände und alle Acts sind frei erfunden.

**Sprint Goal 1:** Besuchende finden auch ohne Internet, was wann wo läuft und wo die nächste Toilette und das nächste Essen ist.

## Seiten

| Seite | Adresse | Inhalt |
| --- | --- | --- |
| Jetzt | `#start` | Was gerade auf jeder Bühne läuft, was danach kommt, nächste Toilette, Essen, Wasser, Erste Hilfe |
| Programm | `#programm` | 20 Acts an 2 Tagen auf 3 Bühnen, Filter nach Tag und Bühne, Ansicht als Liste oder Zeitplan |
| Geländeplan | `#plan` | Bühnen, Toiletten, Essen, Getränke, Wasser, Erste Hilfe, Filter nach Kategorie, Standort, Weg über die Gehwege |
| Infos | `#infos` | Termine, Bühnen, Hinweise, wie man die Seite offline nutzt |
| Technik-Check | `#technik` | Prüft auf dem Gerät, ob die Seite offline gespeichert ist (für den Offline-Test) |

## Sprint Backlog: was umgesetzt ist

| Nr | Aufgabe | Stand |
| --- | --- | --- |
| 3 | Beispiel-Festival festlegen | Kesselklang Festival, 9.–10. Juli 2027, 3 Bühnen, 20 Acts, Gelände mit 15 Orten |
| 4 | Website, die nach dem ersten Laden offline läuft | Service Worker in `sw.js`, Statusanzeige oben rechts |
| 5 | Programm mit Filter nach Tag und Bühne | Seite „Programm“ |
| 6 | Geländeplan mit Filter nach Kategorie | Seite „Geländeplan“ |
| 7 | Offline-Test auf 3 Handys | Vorlage in `Testprotokoll-Offline.md`, Hilfe über `#technik` |
| 8 | Prüfung gegen Acceptance Criteria und DoD | `Pruefung-AC-DoD.md` |
| 9 | Review vorbereiten | `Review-Vorbereitung.md` |

## Sprint 2: Änderungen aus der Retrospektive (Version v5)

| Nr | Punkt aus dem Sprint Backlog | Umsetzung |
| --- | --- | --- |
| 1 | Karte zeigt nur die Luftlinie | Wegenetz im Plan, Route und Entfernung folgen den Gehwegen (kürzester Weg) |
| 2 | Wenig ansprechend, keine einheitliche Designsprache | Einheitliche Karten, Buttons, Chips und Ortszeilen, gleiche Kategorienfarben überall, neuer Kopfbereich, detaillierterer Plan |
| 3a | Ortsangabe bzw. Anzahl nicht einheitlich (Jetzt/Geländeplan) | Gleiche Liste „In deiner Nähe“ auf beiden Seiten (5 Kategorien), überall 19 Orte, überall „m · Min. zu Fuß“ |
| 3b | Acts vor der Demozeit als „Vorbei“ | Gilt jetzt auch für frühere Tage, in Liste, Zeitplan und Bühnenansicht |
| 3c | Nächste Orte nach Entfernung sortieren | „In deiner Nähe“ und „Alle Orte“ sind nach Entfernung sortiert |
| 3d | Erste Hilfe 24/7, immer zur nächsten Station | 3 Stationen, alle 24/7; roter Button „Erste Hilfe“ auf jeder Seite zeigt sofort den Weg zur nächsten |
| 4 | Wechsel Programm ↔ Plan kostet Klicks | Act antippen zeigt Mini-Karte mit Weg und Entfernung direkt im Programm; Bühne im Plan zeigt ihr Tagesprogramm |

## Nutzerfeedback aus dem Review (Version v6)

| Feedback | Umsetzung |
| --- | --- |
| Facts im Kopfbereich anklicken | „2 Tage“ › Infos, „3 Bühnen“ und „20 Acts“ › Programm, „19 Orte“ › Plan |
| Kacheln „Was läuft gerade?“ anklicken | Ganze Kachel öffnet den laufenden Act mit Mini-Karte, in der Pause die Bühne im Plan |
| Kein Zurück-Button | „← Zurück“ oben auf jeder Unterseite |
| Aktueller Act im Plan zu wenig präsent | Bühnenkarte zeigt oben groß „Jetzt auf der Bühne“ und „Danach“ |
| Welches Essen an welchem Stand (+ Kosten) | Speise- und Getränkekarten mit Preisen, „ab …“-Preis in „Alle Orte“ |
| Navigationspfeil für die Blickrichtung | „Kompass an“ im Plan: Pfeil am eigenen Standort dreht sich mit dem Handy (offline, iPhone fragt nach Erlaubnis) |
| Treffpunkt mit Freunden | Treffpunkt im Plan setzen, Uhrzeit wählen, Link teilen; der Link funktioniert auch offline, wenn die Seite gespeichert ist |
| Notfall-Button | Roter Button „Notfall“: 112 anrufen, Weg zur nächsten Erste-Hilfe-Station, was man am Telefon sagt |
| Zu bunt | Einheitlich dunkle Symbole; Farbe nur für „Läuft gerade“ (gelb), Auswahl (violett) und Notfall (rot) |

Nicht umgesetzt, als Ideen fürs Product Backlog: Meshtastic (Funk ohne Handynetz), Bezahlsystem mit Guthaben, Rankinglisten und Badges, Live-Standort mit Freunden. Alle brauchen eigene Hardware, einen Server oder dauerhaft Netz.

## Dateien

| Datei | Zweck | Ins Repository? |
| --- | --- | --- |
| `index.html` | Die komplette Website inklusive Beispieldaten | ja |
| `sw.js` | Service Worker für den Offline-Betrieb | ja |
| `manifest.webmanifest` | Name und Icon für „Zum Home-Bildschirm“ | ja |
| `icon-192.png`, `icon-512.png` | Icons | ja |
| `README.md` | Diese Beschreibung | ja |
| `*.md` (Test, Prüfung, Review) | Unterlagen für den Sprint | optional |

## Aktualisieren auf GitHub Pages

1. Im Repository „Add file › Upload files“ und `index.html`, `sw.js` und `manifest.webmanifest` hochladen (vorhandene Dateien werden ersetzt), „Commit changes“.
2. Nach 1–2 Minuten ist die neue Version online.
3. Auf Handys, die die alte Version gespeichert haben, erscheint beim nächsten Öffnen mit Netz „Neue Version verfügbar“ › „Neu laden“.

Bei jeder späteren Änderung an `index.html` in `sw.js` die Zeile `const VERSION = 'v6';` hochzählen (`v7`, `v8`, …). Mit Netz lädt die Seite immer die neueste Version, die Versionsnummer sorgt dafür, dass auch der Offline-Speicher erneuert wird.

## Daten ändern

Alle Beispieldaten stehen oben im `<script>` von `index.html`:
`FEST` (Name, Ort, Termine), `STAGES` (Bühnen), `ACTS` (Programm), `POIS` (Orte im Gelände), `LANDMARKS` (Auswahl „Ich stehe bei …“).
Koordinaten im Plan sind Meter: x von 0 bis 400 (West nach Ost), y von 0 bis 560 (Nord nach Süd).
