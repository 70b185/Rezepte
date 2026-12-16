# Rezeptkiste

Eine einfache Rezeptseite für eine Wohneinrichtung für Menschen mit Behinderung: gut verdauliche, gesunde und schmackhafte Rezepte für 3 Portionen, filterbar nach Bedürfnissen. Die Seite ist österreichisch geschrieben (Erdäpfel, Paradeiser, Topfen).

**Zur Seite:** https://70b185.github.io/Rezepte/

## Was die Seite kann

- **Rezepte filtern** nach IDDSI-Konsistenz (zum Beispiel Breikost), Ernährungsweise (vegetarisch, vegan, ohne Schweinefleisch), Kostform (leicht verdaulich, ohne Zuckerzusatz, energie- und eiweißreich), Allergenen, „ohne Käse“ und Nährwerten. Mehrere Filter lassen sich kombinieren. Es gibt keine Personenprofile, gefiltert wird nach Bedürfnissen.
- **Rezepte anpassen:** Mengen ändern, Zutaten tauschen, die Nährwerte pro Portion rechnen mit. Neben den Nährwerten steht, welcher Anteil der Energie aus Eiweiß, Fett und Kohlenhydraten kommt.
- **Einkaufsliste** aus den gewählten Rezepten, nach Abteilungen im Laden sortiert, mit eigenen Einträgen.
- **Wochenplan:** Mahlzeiten für mehrere Wochen planen, mit Rezepten und Durchschnittsportionen für Brot, Obst und Getränke. Die Seite zeigt, wie die Woche im Schnitt zum gewählten Tagesbedarf passt (Energie, Eiweiß, Fett, Kohlenhydrate, zugesetzter Zucker, Getränke, Fisch, Fleisch, Hülsenfrüchte). Einzelne Tage dürfen abweichen. Eine Woche lässt sich auf die Einkaufsliste legen, drucken und als Tabelle oder Sicherung herunterladen.
- **Alternativen:** Bei Zutaten wie Butter, Zucker, Eiern, Milch oder Faschiertem zeigt ein Knopf, was sich stattdessen nehmen lässt, mit Richtmenge, Hinweis zu Kennzeichnung und Nährwerten und Quelle. „Nehmen“ ersetzt die Zutat, „Zurück zu …“ macht den Tausch rückgängig.
- **Mit Karten auswählen:** Die aktuelle Auswahl als Kartenstapel. Nach rechts wischen heißt „Mag ich“, nach links „Mag ich nicht“. Das geht auch mit großen Knöpfen oder den Pfeiltasten und auf Wunsch nur mit Bildern und Vorlesen. Die „Mag ich“-Liste lässt sich weiterleiten und drucken.
- **Neues Rezept:** eigene Rezepte nach dem Schema der Rezeptkiste anlegen.
- **Nährwerte, Inhaltsstoffe, Ernährungstipps:** Nährwerttabelle der verwendeten Lebensmittel, ein Verzeichnis der Zusatzstoffe (E-Nummern) und Nährstoffe und kurze Tipps nach den Österreichischen Ernährungsempfehlungen.
- **Helle und dunkle Ansicht.**

## Quellen und Regeln

Die ausführliche Fassung steht auf der Seite im Reiter [Quellen](https://70b185.github.io/Rezepte/#quellen). Kurz gefasst:

- **Rezepte:** Eigenrezepte der Rezeptkiste (CC0), Eigenrezepte nach einem Vorbild auf gesundheit.gv.at (vom Grundrezept und seinen Schlüsselzutaten nur inspiriert, Text und Mengen neu) und Rezepte aus freien Quellen: Hedwig Heyl, Volks-Kochbuch von 1905 (gemeinfrei), NHLBI Healthy Eating Recipes (gemeinfrei) und Wikibooks-Kochbuch (CC BY-SA 4.0). Die Quelle steht bei jedem Rezept.
- **Vorschaubilder:** Illustrationen, die eigens für die Rezeptkiste mit dem KI-Modell Nano Banana 3 von Google erstellt wurden. Keine Fotos, keine Bilder aus dem Internet.
- **Nährwerte:** ca.-Werte aus gerundeten Richtwerten nach USDA FoodData Central (gemeinfrei) und Packungsangaben.
- **Filter und Grenzwerte:** IDDSI-Rahmenwerk, Leitfaden Ernährungstherapie (LEKuP 2019), EU-Verordnungen 1169/2011 und 1924/2006, DGE-Qualitätsstandard, Qualitätsstandard des Sozialministeriums und Österreichische Ernährungsempfehlungen.
- **Genuss hat Platz:** Nichts ist verboten. Es zählt, dass das Angebot im Ganzen abwechslungsreich und ausgewogen ist.
- **Daten bleiben am Gerät:** Keine Anmeldung, keine Personen. Filter, Anpassungen, eigene Rezepte, Einkaufsliste, Wochenplan und „Mag ich“-Liste bleiben im Browser.

Keine medizinische Beratung. Kostform und IDDSI-Stufe mit Logopädie und Ärztin oder Arzt abstimmen, Konsistenz vor dem Servieren prüfen.

## Aufbau

Die Seite ist statisch, ohne Server und ohne Build-Schritt. Jeder Push auf `main` wird über GitHub Pages veröffentlicht.

- `index.html`: die Seite mit Gestaltung, Filtern und Rechenlogik.
- `rezepte.json`: alle Rezepte, ein Eintrag pro Rezept mit ausgeschriebenen Feldnamen (titel, mahlzeit, zutaten, schritte, eigenschaften, enthaelt, konsistenz, quelle, bild). Neue Rezepte und Änderungen kommen hier hinein.
- `naehrwerte.json`: Nährwert-Richtwerte der Zutaten je 100 g. Eine Zutat gehört zum ersten Eintrag, mit dessen Name ihr Name beginnt, die Reihenfolge zählt also.
- `bilder/`: Vorschaubild je Rezept, benannt nach der Rezeptkennung (800 × 550 px), in `bilder/klein/` dasselbe für die Übersicht (480 × 330 px). Das Feld `bild` im Rezept nennt die Datei. Fehlt es oder lädt die Datei nicht, zeichnet die Seite eine Skizze aus den Zutaten.
- `alternativen.js`: Regeln und Quellen für den Knopf „Alternativen“.
- `wissen.js` und `wissen-daten.js`: die Reiter „Inhaltsstoffe“ und „Ernährungstipps“.
- `werkzeug/`: `pruefen.js` prüft die Daten, `bilder.py` schneidet neue Vorschaubilder zu.

## Mitarbeiten

- Neue Rezepte folgen dem Schema im Reiter „Quellen“ und brauchen für jede Zutat einen Eintrag in `naehrwerte.json`.
- Nach jeder Änderung prüfen: `node werkzeug/pruefen.js`
- Lokal ansehen über einen kleinen Webserver, zum Beispiel `python3 -m http.server`, nicht per Doppelklick. Die Seite lädt die Daten beim Öffnen nach.
- Kommt eine neue Quelle oder Funktion dazu, den Reiter „Quellen“ gleich mit anpassen.
