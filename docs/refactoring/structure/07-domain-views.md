# Epic 7: Domain-Views und Rolltemplate entkoppeln

Status: geplant.

## Ziel

`rolls/display.js` wird ein rein generischer Template-Slot-Writer. Alle fachlichen sichtbaren Context Rows und Info-Gruppen kommen aus Domain-Views.

## Voraussetzung

Epics 1 bis 6 sind abgeschlossen und liefern typisierte Payloads.

## Aktueller Befund

- `display.js` enthält zahlreiche deutsche Labelsets für Kampf, Magie, Matrix, Rigging und Ausrüstung.
- Domain-spezifische View-Builder wählen sichtbare Zeilen und Infofenster zentral.
- ein Label-Fallback hält historische Rows kompatibel, verdeckt aber unvollständig migrierte Payloads.

## Änderungen

- Domain-View-Vertrag festlegen: Subject, Result, Context Rows, Pool Info und Debug Groups.
- bestehende Domain-View-Builder in die jeweiligen `domains/<domain>/view.js` verschieben.
- Gruppenüberschriften über stabile Gruppen-IDs abbilden; keine Fachzuordnung anhand sichtbarer Labels.
- `display.js` auf Würfelchips, Edge, neutrale Slots, Debugslots und finales Message-Markup reduzieren.
- Label-Fallback zunächst mit Warnung erfassen, dann nach vollständiger Testmigration entfernen.
- Rolltemplate-Test für jede Domain-View ergänzen.

## Entfernbare Altbestandteile

- alle `SR6_*_LABELS`-Fachlisten aus `rolls/display.js`
- alle `buildCombat*`, `buildSpell*`, `buildSummoning*`, `buildMatrix*`, `buildRigging*`, `buildEquipment*`-Views aus `display.js`
- `getCalcDetailSourceGroupKey` und fachliche Labeltransformationen

## Akzeptanz

- `display.js` enthält keine Begriffe wie Kampf, Zauber, Matrix, Rigging, Waffe oder Ausrüstung.
- gleiche Payloads erzeugen deterministische Templatefelder.
- Debug und Infofenster verwenden dieselben typisierten Gruppen.
- Würfelchips, Edge und feste Roll20-Slotgrenzen bleiben unverändert.

## Test

- `rolltemplate.test.js` mit mindestens einem Payload pro Domain
- Roll20: vollständiger Abschnitt Epic 8 der Testübersicht

## Commit

`refactor: move presentation into domain views`
