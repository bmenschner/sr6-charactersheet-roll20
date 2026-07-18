# Architektur des SR6 Roll20 Character Sheets

## Ziel und Randbedingungen

Das Projekt erzeugt ein Roll20 Character Sheet aus modularen Source-Dateien. Die Laufzeit ist durch Roll20 vorgegeben: statisches HTML/CSS, Sheet Worker ohne DOM-Zugriff und persistente Charakterwerte über Feldnamen.

Architekturentscheidungen werden deshalb in dieser Reihenfolge bewertet:

1. bestehende Charakterdaten bleiben lesbar
2. Roll20 verarbeitet HTML, CSS, Worker und Rolltemplates korrekt
3. SR6-Regeln sind an einer Stelle berechnet und im Wurf nachvollziehbar
4. Source-Code bleibt domänennah wartbar

## Verbindlicher Datenfluss

```text
UI -> Calculation -> Rolltemplate
```

Dieser Fluss ist das gemeinsame Implementierungsmodell des Projekts. Er verwendet vorhandene Module und führt keine neue Runtime oder Dependency ein.

### 1. UI

Verantwortlich für:

- persistente Eingabefelder und Repeating Sections
- Auswahl von Modi, Rollen und Optionen
- Auslösen fachlicher Aktionen über `act_*`
- kompakte Anzeige berechneter `readonly`-Werte

Nicht verantwortlich für:

- eine zweite Kopie der Regelberechnung
- das Rekonstruieren von Pools aus sichtbaren Labels
- DOM-basierte Laufzeitlogik außerhalb der Roll20-Möglichkeiten

Primäre Pfade: `src/html/`, `src/css/`, `src/i18n/`.

### 2. Calculation

Verantwortlich für:

- abgeleitete Charakter-, Kampf-, Magie-, Matrix- und Riggingwerte
- fachliche Würfelpoolformeln
- Recompute-Trigger und Defaults
- benannte Berechnungskomponenten für eine nachvollziehbare Ausgabe

Primäre Pfade:

- persistente Berechnungen: `src/workers/compute/*.js`
- Rollkontext und Definitionen: `src/workers/rolls/definitions/*.js`
- temporäre Wurfmodifikatoren und Würfelmechanik: `src/workers/rolls/context.js`, `probe.js`, `compute.js`

Eine Formel darf nicht unabhängig in HTML, Compute und Display gepflegt werden. Das zuständige Compute-/Definitionsmodul ist die fachliche Quelle.

### 3. Rolltemplate

Verantwortlich für:

- gemeinsames Layout aller Würfe
- Ergebnis, Würfeldetails, Edge und optionale Kontextzeilen
- Darstellung bereits benannter Berechnungsgruppen

Primäre Pfade:

- Datenaufbereitung: `src/workers/rolls/display.js`
- Markup: `src/html/partials/runtime/rolltemplate-sr6probe.html`
- Styling: `src/css/modules/60-rolltemplate-sr6probe.css`

Das Rolltemplate berechnet keine SR6-Regel. `display.js` soll Daten an Slots schreiben, nicht anhand übersetzter Labels fachliche Formeln erraten.

## Aktueller Rollablauf

```text
HTML act_probe
  -> rolls/popup.js liest den Button-Payload
  -> definition-resolver.js wählt eine Roll-Definition
  -> context.js lädt benötigte Attribute
  -> probe.js erzeugt Rollkontext und Berechnungsspur
  -> rolls/compute.js würfelt Pool, Edge und Schicksalswürfel
  -> display.js baut das neutrale View-Modell
  -> sheet-sr6probe rendert die Chat-Ausgabe
```

Die fachlichen Definitionen liegen in `src/workers/rolls/definitions/`. Die Registry lädt spezifische Definitionen vor den generischen Core-/Fallback-Definitionen.

## Worker-Aufbau

`src/workers/sheet_workers.js` legt die Bundle-Reihenfolge fest:

1. Core-Konstanten und Helfer
2. Roll-Definitionen und Roll-Pipeline
3. persistente Compute-Domänen
4. UI-Defaults und Monitor-Kaskade
5. Event-Registrierung

Sheet Worker greifen nicht auf den DOM zu. Sie lesen Attribute mit `getAttrs`, schreiben mit `setAttrs` und reagieren über gezielte `on(...)`-Listener.

## Persistentes Datenmodell

Roll20-Feldnamen sind öffentliche Datenschnittstellen:

```text
attr_*
act_*
roll_*
repeating_*
```

Bestehende Namen und ihre Semantik werden nicht beiläufig geändert. Neue Felder brauchen Default, Trigger, Rückwärtskompatibilität und eine dokumentierte Rolle im Datenfluss.

## Build-Pipeline

`npm run build` führt aus:

1. rekursive Include-Prüfung
2. CSS-Manifest-Prüfung
3. HTML-Include-Auflösung
4. CSS-Bundle gemäß `src/css/modules/manifest.json`
5. Worker-Include-Auflösung
6. flache deutsche Roll20-Übersetzung
7. Kopieren statischer Assets

Ergebnis sind die Upload-Dateien unter `output/`. Diese Dateien werden nie manuell editiert.

## Regelquellen

Die lokalen Volltexte unter `docs/Shadowrun 6D - *.txt` sind die maßgebliche Prüfquelle. Bei Abweichungen werden drei Zustände unterschieden:

| Werk | Primärer Prüfbereich |
| --- | --- |
| `Grundregelwerk 2024` | Core, Charaktere, Fertigkeiten, Kampf, Magie, Matrix und Rigging |
| `Arkane Kräfte` | Magie, Adepten, Foki, Metamagie und Rituale |
| `Auswurfschock` | Matrix, Cyberdecks, Programme und Matrixhandlungen |
| `Bodyshop` | Cyberware, Bioware und Bodytech |
| `Feuer Frei` | Waffen, Munition und Kampfoptionen |
| `Fürchte das Dunkel` | ergänzende Bedrohungs- und Spielregeln |
| `Geschmeidige Geschäfte` | soziale Regeln, Connections und Lebensstile |
| `Schattenkompendium` | Charakteroptionen und ergänzende Regeln |
| `Vollgas` | Fahrzeuge, Drohnen, Riggerkontrolle und Autosofts |

- **Bestätigter Fehler:** Regeltext und Implementierung widersprechen sich eindeutig.
- **Prüfpunkt:** Implementierung ist verdächtig, aber Edition, Erweiterung oder Kontext sind noch nicht eindeutig.
- **Architekturabweichung:** Ergebnis kann korrekt sein, wird aber außerhalb der zuständigen Schicht rekonstruiert.

Regelbefunde werden im passenden Fach-Epic unter `docs/refactoring/` geführt.

## Bekannte Architekturabweichungen

Der gewünschte Datenfluss ist noch nicht überall einheitlich umgesetzt:

- `probe.js` und `display.js` enthalten noch domänenspezifische Rekonstruktion und Gruppierung.
- Teile der Rolltemplate-Gruppierung hängen von menschenlesbaren Labels und Deduplizierung ab.
- HTML-Rollbuttons transportieren teilweise noch fachliche Formeln im alten `template:default`-Format, obwohl die Worker-Ausgabe `sheet-sr6probe` nutzt.
- Das globale Roll-Popup und die Matrixhandlungen sind große statische Dateien mit wiederholten Slots bzw. Zeilen.
- Fallback-Roll-Definitionen können fehlende spezifische Definitionen verdecken.
- Es gibt Build-/Syntaxprüfungen, aber keine automatisierten Tests für Regelberechnungen und Rolltemplate-Spuren.
- Einige vorhandene Partials sind nicht aktiv eingebunden; Dateiexistenz allein bedeutet keine aktive UI.

Diese Punkte werden nicht in einem Gesamtumbau gelöst. Der operative Plan liegt in kleinen Epics unter `docs/refactoring/`.

## Definition für neue Funktionen

Eine neue oder überarbeitete Funktion ist architektonisch vollständig, wenn:

1. die UI nur Eingaben und Aktion beschreibt
2. genau ein Calculation-Modul die Formel besitzt
3. die Calculation benannte Komponenten und Gesamtwert liefert
4. die Roll-Definition denselben Wert verwendet
5. das Rolltemplate diese Komponenten ohne Neuberechnung darstellt
6. ein Regressionstest oder eine konkrete Roll20-Testmatrix den Ablauf absichert
