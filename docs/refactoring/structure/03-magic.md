# Epic 3: Magie vollständig migrieren

Status: geplant.

## Ziel

Zauber, Entzug, Kampfzauberschaden, Beschwören und Astralkampf besitzen keine Sonderberechnung mehr in gemeinsamen Roll-Dateien.

## Aktueller Befund

- reine Kernformeln liegen bereits in `magic/calculation.js`.
- `probe.js` berechnet und formatiert weiterhin Zauber-Angriffswert, Entzug, Schaden und Beschwörungsergebnis.
- `display.js` enthält Zauber-/Beschwörungs-Labelsets und View-Builder.
- Magie-Popupbuilder liegen noch in `definitions/builders.js`.

## Änderungen

- alle fachlichen Zauber-/Beschwörungs-Payloads nach `domains/magic/probe.js` verschieben.
- fehlende Calculation-Komponenten für Angriffswert, Entzugswiderstand und Beschwörungswürfe ergänzen.
- Magie-Popupkonfiguration vollständig in `domains/magic/rolls.js` beziehungsweise eine begründete Domain-`popup.js` verschieben.
- `domains/magic/view.js` für Zauber-, Beschwörungs- und Astralkampfkontext anlegen.
- Notizen als neutralen Kontextwert übergeben, nicht im Display suchen.
- Magic-Tests auf Payload, Gruppen und Spezialfälle erweitern.

## Entfernbare Altbestandteile

- Spell-/Summoning-Funktionen aus `rolls/probe.js`
- Spell-/Summoning-View-Builder und Labelsets aus `rolls/display.js`
- Magie-Popupbuilder aus `rolls/definitions/builders.js`

## Akzeptanz

- normale und Kampfzauber verwenden dieselbe Domain-Pipeline.
- Entzug und Schaden werden nur in `magic/calculation.js` berechnet.
- Beschwörungsdienste und Entzug stammen aus typisierten Calculation-Komponenten.
- Astralkampf verwendet Domain-Calculations statt generischer Labelerkennung.

## Test

- bestehender `magic.test.js` plus Payload-/View-Tests
- Roll20: vollständiger Abschnitt Epic 4 der Testübersicht

## Commit

`refactor: complete magic domain migration`
