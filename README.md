# Rezeptkiste

Rezepte für gut verdauliches Kochen, filterbar nach Bedürfnissen: IDDSI-Konsistenz (z. B. Breikost), Kostform (z. B. Diabetes), Allergene und Nährwerte. Mehrere Filter lassen sich kombinieren, Rezepte einzeln anpassen, Nährwerte rechnen mit.

- Nur frei nutzbare Rezepte oder Eigenrezepte nach festem Schema, mit Quelle bei jedem Rezept. Die Vorschaubilder sind eigens für die Rezeptkiste erstellte Illustrationen. Alle Quellen und Regeln stehen auf der Seite im Reiter „Quellen“.
- Nährwerte: ca.-Werte nach USDA FoodData Central (gemeinfrei), gerundet.
- Einstellungen, Anpassungen, eigene Rezepte und Einkaufsliste bleiben im Browser des Geräts.
- „Mit Karten auswählen“ zeigt die aktuelle Auswahl als Kartenstapel: nach rechts wischen heißt „Mag ich“, nach links „Mag ich nicht“. Geht auch mit den großen Knöpfen oder den Pfeiltasten, auf Wunsch nur mit Bildern ohne Schrift. Die „Mag ich“-Liste bleibt ebenfalls im Browser. Über „Weiterleiten“ entsteht ein Link, der die Liste auf einem anderen Gerät öffnet; „Drucken“ gibt sie mit Bildern aus. Im Modus nur mit Bildern zeigen kleine Zeichnungen die Hauptzutaten, der Lautsprecher-Knopf liest das Gericht vor.
- In der Einkaufsliste und in der Zutatenliste jedes Rezepts zeigt der Knopf „Alternativen“ bei Zutaten wie Butter, Zucker, Eiern oder Milch, was sich stattdessen nehmen lässt, mit Richtmenge, Hinweis zu Kennzeichnung und Nährwerten und Quelle. „Nehmen“ ersetzt die Zutat: im Rezept nur dort, in der Einkaufsliste in allen Rezepten unter „Gekocht wird“. Nährwerte und Einkaufsliste rechnen mit, der Tausch bleibt beim Rezept gespeichert; „Zurück zu …“ macht den Tausch rückgängig. Die Regeln stehen in `alternativen.js`. Über das Feld darüber lassen sich eigene Einträge auf die Liste setzen.

Keine medizinische Beratung. Kostform und IDDSI-Stufe mit Logopädie bzw. Ärztin abstimmen.

## Daten

- `rezepte.json`: alle Rezepte, ein Eintrag pro Rezept mit ausgeschriebenen Feldnamen (titel, mahlzeit, zutaten, schritte, eigenschaften, enthaelt, konsistenz, quelle). Neue Rezepte und Änderungen kommen hier hinein.
- `naehrwerte.json`: Nährwert-Richtwerte der Zutaten je 100 g. Eine Zutat gehört zum ersten Eintrag, mit dessen Name ihr Name beginnt, die Reihenfolge zählt also.
- `bilder/`: Vorschaubild je Rezept, benannt nach der Rezeptkennung (800 × 550 px), in `bilder/klein/` dasselbe für die Übersicht (480 × 330 px). Das Feld `bild` im Rezept nennt die Datei. Fehlt es oder lädt die Datei nicht, zeigt die Seite eine Zeichnung aus `index.html` (PIC, sonst automatisch aus den Zutaten).
- Prüfen nach jeder Änderung: `node werkzeug/pruefen.js`

Die Seite lädt beide Dateien beim Öffnen. Lokal ansehen daher über einen kleinen Webserver, zum Beispiel `python3 -m http.server`, nicht per Doppelklick.
