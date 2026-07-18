# Epic 2: Kampf vollständig migrieren

Status: geplant.

## Ziel

Kampfberechnung, Persistenz-Synchronisierung, Roll-Payload und Presentation Profile liegen vollständig unter `domains/combat/`.

## Aktueller Befund

- `combat/calculation.js` enthält reine Formeln und Roll20-I/O für Panzerung, Primärwaffen und Repeating-Pools.
- `probe.js` enthält Kampf-Popupkorrekturen, Spezialisierung, Ungeübtlogik, Waffenwerte und Verteidigungsdetails.
- `display.js` enthält Kampf-Labelsets und `buildCombatWeaponView`/Teile von `buildDefenseView`.
- `definitions/builders.js` enthält umfangreiche Kampf-Popupbuilder.

## Änderungen

- Roll20-I/O und Repeating-Synchronisierung nach `domains/combat/sync.js` verschieben.
- Pool-, Waffen-, Feuermodus-, Schaden-, Angriffswert- und Verteidigungs-Trace nach `domains/combat/probe.js` verschieben.
- Kampf-Popupfelder und Definition-Builder in `domains/combat/rolls.js` oder eine tatsächlich benötigte `popup.js` verschieben.
- Kampf-Kontextzeilen und Info-Gruppen in `domains/combat/view.js` erzeugen.
- Direkte Waffenwürfe und Kernwertwürfe weiterhin aus derselben Calculation speisen.
- Combat-Tests um finalen Payload und View-Gruppen erweitern.

## Entfernbare Altbestandteile

- alle `Combat*`-/Waffen-/Feuermodus-Helfer aus `rolls/probe.js`
- Kampf-Labelsets und Kampf-View-Builder aus `rolls/display.js`
- Kampf-Popupbuilder aus `rolls/definitions/builders.js`
- Sync-Funktionen aus `domains/combat/calculation.js`

## Akzeptanz

- `combat/calculation.js` ist frei von Roll20-I/O.
- Kampf-Formeln existieren nicht zusätzlich in `probe.js` oder `display.js`.
- Spezialisierung/Expertise wird genau einmal berechnet.
- Direkter und Kernwert-Waffenwurf liefern identische Basisdaten.
- Kampf-Infofenster verwenden ausschließlich typisierte Gruppen.

## Test

- bestehender `combat.test.js` plus Payload-/View-Tests
- Roll20: vollständiger Abschnitt Epic 3 der Testübersicht

## Commit

`refactor: complete combat domain migration`
