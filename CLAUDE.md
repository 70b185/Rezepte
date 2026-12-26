# Rezeptkiste

Statische Rezeptseite auf österreichischem Deutsch: gut verdauliche, gesunde Rezepte für 3 Portionen, filterbar nach Bedürfnissen (IDDSI-Konsistenz, Kostform, Allergene, Nährwerte), mit Einkaufsliste und Wochenplan. Live: https://70b185.github.io/Rezepte/. Funktionen und Quellen stehen ausführlich in `README.md`.

**Dieses Repo ist öffentlich.** Keine Angaben zu Personen oder Einrichtungen, keine Zugangsdaten, auch nicht in Commits und Pull Requests.

## Wichtige Dateien

- `index.html`: Seite, CSS (Variablen in `:root`) und fast die ganze Logik in einem Skriptblock.
- `rezepte.json`: alle Rezepte, einzige Quelle dafür. Format beim Ändern beibehalten (Zutaten einzeilig), damit Diffs klein bleiben.
- `naehrwerte.json`: Richtwerte je 100 g. Zuordnung über den Wortanfang des Zutatennamens, der erste Treffer gilt. Speziellere Namen gehören also weiter nach vorne (`kürbiskernöl` vor `kürbis`).
- `alternativen.js`: Regeln und Quellen für den Knopf „Alternativen“.
- `wissen.js`, `wissen-daten.js`: Reiter „Inhaltsstoffe“ und „Ernährungstipps“.
- `bilder/<id>.jpg` (800 × 550) und `bilder/klein/<id>.jpg` (480 × 330): Vorschaubilder, im Rezept im Feld `bild` genannt.
- `werkzeug/`: `pruefen.js` (Datenprüfung), `bilder.py` (Bilder zuschneiden, braucht Pillow und die nummerierten Vorlagen, die nicht im Repo liegen), `bilder-nummern.json` (Nummer zu Rezeptkennung).

## Bauen und Testen

Kein Build-Schritt, keine Abhängigkeiten. Beide Befehle liefen am 26.12.2026:

- `node werkzeug/pruefen.js` muss mit „Alles in Ordnung.“ enden. Die 6 Hinweise zu nie erreichten Nährwerten sind bekannt und kein Fehler.
- `python3 -m http.server` und dann http://localhost:8000/ öffnen. Per `file://` geht es nicht, weil die Daten per `fetch` geladen werden.

Es gibt keine automatischen Oberflächentests. Nach Änderungen an der Seite bei 390, 800 und 1280 px Breite, hell und dunkel, alle Reiter ansehen; nichts darf breiter als das Fenster sein.

Jeder Push auf `main` geht über `.github/workflows/pages.yml` sofort live.

## Feste Regeln

- Änderungen über Branch und Pull Request. Nach `main` nur nach ausdrücklichem Okay. Kleine Schritte, Rückmeldung abwarten.
- Keine Personenprofile: gefiltert wird nach Bedürfnissen. Filter sind kombinierbar.
- Alles bleibt im Browser (`localStorage`, Schlüssel `rk-…`): kein Server, keine Anmeldung.
- Nichts verbieten: Genussgerichte bleiben. Es zählt das ausgewogene Angebot im Ganzen.
- Österreichische Begriffe (Erdäpfel, Paradeiser, Topfen, Faschiertes). Bundesdeutsche Wörter nur als Suchsynonyme (`SYN` in `index.html`).
- Rezepte nur aus freien Quellen oder selbst geschrieben, Quelle immer nennen. Geschützte Vorlagen nur als Inspiration: Text und Mengen neu, typische Gewürze respektieren, Vorbild verlinken.
- Jede Zutat, auch jede Ersatzzutat, braucht einen Nährwert-Eintrag. Neue Rezepte brauchen ein Bild in beiden Ordnern, sonst erscheint eine gezeichnete Skizze.
- „Ohne Käse“: Schafkäse und Weichkäse zählen als Käse; Sauerrahm, Topfen, Frischkäse und Aufstriche nicht.
- Portionsgrößen beschreiben die Bewegung, nicht die Person: Klein 0,8, Mittel 1, Groß 1,2.
- Der Wochenplan bewertet den Wochenschnitt, nicht einzelne Tage.
- Neue Quelle oder Funktion: Reiter „Quellen“ in `index.html` und `README.md` gleich mit anpassen. Dort keine Kennzahlen wie die Anzahl der Rezepte.
- Gestaltung schlicht und freundlich, sanfte Farben, aber ausreichender Kontrast bei Text.

## Am echten Gerät getestet

- 10.12.2026: Karten zum Wischen auf der Live-Seite ausprobiert (Stand `72704c7`). Gerät und Browserversion sind nicht festgehalten.
- 12.12.2026: Am Handy fiel auf, dass Enter im Feld „Was ist da?“ nichts bewirkte. Behoben in `eaf9d50`, ein Nachtest am Gerät ist nicht belegt.
- Alles andere, auch der Wochenplan (`a475df3`), ist nur mit Chromium in der Cloud geprüft. Neue Gerätetests hier mit Gerät, Version und Datum eintragen.
