# Epic 4: Matrix vollständig migrieren

Status: geplant.

## Ziel

Matrix-Kernwerte, Handlungen, Verteidigungsformeln und Presentation Profile liegen vollständig in der Matrix-Domäne und bleiben für Rigging wiederverwendbar.

## Aktueller Befund

- Matrix-Gesamtwerte liegen in `matrix/calculation.js`.
- Matrixhandlungsregeln werden teilweise in `definition-resolver.js` und `probe.js` aufgelöst.
- Matrix-Verteidigungsdetails werden zentral rekonstruiert.
- `display.js` enthält Firewall-/Matrixattribut- und Matrixhandlungs-Sonderlogik.
- Popupoptionen und Resolver kennen Matrix-spezifische Felder.

## Änderungen

- Matrixhandlungs-Komponenten, Auswahl und Verteidigungsauflösung in Domain-Calculation/Probe verschieben.
- Matrix-spezifische Resolverfunktionen aus dem gemeinsamen Resolver entfernen.
- Matrix-Popupoptionen und Brillante Heuristik in der Domain definieren.
- `domains/matrix/view.js` für Handlung, Verteidigung, ASDF und Verteidigungswert anlegen.
- eine explizite wiederverwendbare Matrix-Defense-Calculation für Matrix- und Rigging-Aufrufer anbieten.
- Matrix-Tests um jede Komponentenart, Verteidigungswurf und finale View-Gruppen erweitern.

## Entfernbare Altbestandteile

- Matrix-Konstanten/Handler aus `rolls/probe.js`
- Matrixfunktionen aus `rolls/definition-resolver.js`
- Matrixlabelsets und `buildMatrixActionView` aus `rolls/display.js`
- Matrixoptionen aus gemeinsamen Popupdateien

## Akzeptanz

- gemeinsamer Resolver enthält keine Matrixhandlungsnamen oder ASDF-Zuordnungen.
- Matrix und Rigging nutzen dieselbe Matrix-Defense-Calculation ohne Codekopie.
- Probe und Verteidigungswurf einer Handlung besitzen getrennte, korrekte Payloads.
- Pool-, Firewall- und Verteidigungswertgruppen sind vollständig typisiert.

## Test

- bestehender `matrix.test.js` plus Action-/Defense-Payloadtests
- Roll20: vollständiger Abschnitt Epic 5 der Testübersicht

## Commit

`refactor: complete matrix domain migration`
