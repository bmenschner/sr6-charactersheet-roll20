# Epic 5: Rigging vollständig migrieren

Status: geplant.

## Ziel

Rigging-Kernwerte, Fahrzeugdaten, Modi, Autosofts, Riggerkontrolle und Fahrzeugwürfe bilden eine eigenständige Domain ohne Sonderpfad im gemeinsamen Runner.

## Aktueller Befund

- Fahrzeugformeln und Datenerfassung liegen überwiegend in `rigging/calculation.js`.
- dieselbe Datei enthält `getSectionIDs`/`getAttrs`-Synchronisierung.
- `probe.js` enthält Fahrzeugroll, Handling-Schwellenwert, Waffen- und Riggerkontrollausgabe.
- `display.js` enthält Fahrzeug-/Waffenkontext und `buildRiggingVehicleView`.
- Rigging-Popupfelder liegen in gemeinsamen Definitionsdateien.

## Änderungen

- `syncRiggingVehicleProbes` und Roll20-I/O nach `domains/rigging/sync.js` verschieben.
- Fahrzeug-/Drohnen-Payload einschließlich Handling, Modi, Waffe und Riggerkontrolle nach `domains/rigging/probe.js` verschieben.
- Rigging-Popupfelder und Modusoptionen in der Domain pflegen.
- `domains/rigging/view.js` für Fahrzeugkontext und Waffenwerte anlegen.
- Matrix-Defense-Komponenten aus der Matrix-Domäne konsumieren.
- Rigging-Tests auf Calculation, Payload, View und Modus-Isolation erweitern.

## Entfernbare Altbestandteile

- Rigging-Funktionen aus `rolls/probe.js`
- Rigging-View und Fahrzeuglabelsets aus `rolls/display.js`
- Rigging-Popupfelder aus `definitions/popup-fields.js`/`popup-options.js`
- Sync-I/O aus `rigging/calculation.js`

## Akzeptanz

- `rigging/calculation.js` enthält keine Roll20-I/O-APIs.
- jeder Modus verwendet genau eine dokumentierte Poolquelle.
- autonome/Agenten-Werte bleiben von Charakter-Zustandsmodifikatoren getrennt.
- Riggerkontrolle, Handling und Fahrzeugwaffe erscheinen aus derselben Berechnungsspur.
- Matrixwerte werden wiederverwendet, nicht kopiert.

## Test

- bestehender `rigging.test.js` plus Payload-/Viewtests für alle Modi
- Roll20: vollständiger Abschnitt Epic 6 der Testübersicht

## Commit

`refactor: complete rigging domain migration`
