# Architektur-Guidelines

Dieses Dokument beschreibt, wie neue Funktionen in die bestehende Architektur integriert werden. Den aktuellen Ist-Aufbau beschreibt `docs/architecture.md`.

## Grundsatz

```text
UI -> Calculation -> Rolltemplate
```

Jede Regel besitzt genau eine fachliche Quelle. Anzeige- und Rollpfade konsumieren deren Ergebnis.

## 1. Domäne und Änderungstyp bestimmen

Vor dem Editieren festhalten:

- Domäne: Attribute, Fertigkeiten, Kampf, Magie, Matrix, Rigging, Ausrüstung oder Biographie
- Typ: UI, Datenmodell, Calculation, Roll-Logik, i18n oder Build
- persistente Eingaben und Ausgaben
- betroffene Repeating Section
- Regelquelle
- Auswirkungen auf andere Domänen

Geteilte Werte wie Attribute, Fertigkeiten, Zustand oder Matrix-ASDF nicht in einer konsumierenden Domäne neu berechnen.

## 2. UI

- Vorhandenes Pattern aus `docs/ui-patterns.md` verwenden.
- Persistente Inputs verwenden stabile `attr_*`-Namen.
- Berechnete Werte sind `readonly` und werden vom Worker geschrieben.
- Action-Buttons transportieren Identität und Kontext, nicht eine zweite vollständige Fachformel.
- Neue statische Texte erhalten semantische i18n-Keys.
- Normal- und Editieransicht verwenden dieselben Datenfelder.

Bei einem neuen Feld dokumentieren:

```text
Name:
Persistent/berechnet/temporär:
Default:
Leser:
Schreiber:
Trigger:
Fallback:
```

## 3. Calculation

Fachformeln gehören nach:

```text
src/workers/domains/<domain>/calculation.js
```

Eine Calculation liefert möglichst `createSr6CalculationResult(...)` mit stabilen Komponenten:

```js
createSr6CalculationComponent(
  "stable.component.id",
  "group_key",
  "Sichtbares Label",
  value,
  { role: "pool", source: "attr_name" }
)
```

Regeln:

- Komponenten sind die tatsächlichen Summanden, keine rekonstruierten Gesamtwerte.
- Gesamtwerte dürfen als Kontext erscheinen, aber nicht nochmals als Poolkomponente.
- Nullwerte nur ausgeben, wenn sie mechanisch oder diagnostisch relevant sind.
- Fallbacks für alte Gesamtwertfelder explizit kennzeichnen.
- Funktionen bleiben rein, soweit Roll20-I/O nicht erforderlich ist.
- Persistente Recompute-Logik schreibt nur eigene abgeleitete Ziele.

## 4. Roll-Definition

Fachliche Roll-Definitionen gehören nach:

```text
src/workers/domains/<domain>/rolls.js
```

Eine spezifische Definition enthält mindestens eine stabile ID, Titel/Subject-Zuordnung, benötigte Attribute und Popupfelder. Sie wird vor dem generischen Fallback registriert.

Popupfelder sind temporäre Wurfoptionen. Sie dürfen keine fachliche Persistenz ersetzen und keine Domain-Gesamtwerte zurückschreiben.

## 5. Rollausführung

`rolls/probe.js` orchestriert:

1. Domain-Wert/Calculation lesen
2. situative Popup-, Zustand- und Edge-Modifikatoren anwenden
3. typisierte Trace-Rows ergänzen
4. `rolls/dice.js` ausführen
5. neutralen Payload an `display.js` geben

Keine Formel anhand sichtbarer deutscher Labels rekonstruieren, wenn die Domain eine Calculation liefern kann.

## 6. Rolltemplate

`display.js` darf:

- Subject und sichtbare Kontextzeilen wählen
- typisierte Gruppen in Slots schreiben
- Labels für die Anzeige kürzen
- identische Komponenten anhand stabiler IDs deduplizieren

`display.js` darf nicht:

- einen Pool fachlich korrigieren
- Attribute/Fertigkeiten nochmals addieren
- Regelentscheidungen aus übersetzten Überschriften ableiten

Bei Infofenstern immer die gesamte Pipeline testen:

```text
Calculation-Komponente
-> Trace-Row
-> groupKey/componentId
-> Label-Transformation
-> Dedupe
-> Pool-/Kontext-/Debug-Slot
-> sichtbares Roll20-Infofenster
```

## 7. Persistenzmigration

Bestehende Felder nie direkt umbenennen. Sicherer Übergang:

1. neues Feld ergänzen
2. neues Feld bevorzugt lesen
3. altes Feld als Fallback lesen
4. neuen Wert defensiv initialisieren
5. beide Pfade testen
6. Entfernung separat freigeben

Das Entfernen eines UI-Felds löscht gespeicherte Charakterdaten nicht. Ein nicht mehr sichtbares Altattribut bleibt bestehen, bis eine bewusste Migration erfolgt.

## 8. Repeating Sections

- keine feste Row-Anzahl
- Row-Präfix aus Roll20-Kontext verwenden
- leere und teilweise befüllte Rows unterstützen
- nur betroffene Rows synchronisieren, wenn praktikabel
- keine Row-ID hart codieren
- bestehende `repeating_*`-Namen unverändert lassen

## 9. Prüfung

Mindestens ein kleiner automatischer Test soll bei nicht trivialer Calculation-/Rolländerung den Fehlerfall abdecken.

```bash
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

Manuell in Roll20:

- bestehender und neuer Charakter
- Werte speichern und neu laden
- Normal-/Editieransicht
- Repeating-Zeile hinzufügen/ändern/löschen
- Roll ohne und mit Popupmodifikatoren
- Infofenster und Debugausgabe
- Edge, Schicksalswürfel und Sonderfall der Domäne

## 10. Nicht einführen

- Frontend-Framework oder Web Components
- neue Runtime-Dependency ohne nachgewiesenen Bedarf
- allgemeine `utils.js`-Sammeldatei
- parallelen Legacy-/Neupfad ohne Migrationsende
- leere Abstraktion für hypothetische spätere Funktionen
- manuelle Änderungen in `output/`
