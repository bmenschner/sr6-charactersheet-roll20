# Epic 6: Ausrüstung und Biographie vollständig migrieren

Status: geplant.

## Ziel

Einfache Stufenwürfe, Bezugswürfe, SIN und Notizkontext verlassen den zentralen Probe-/Displaypfad und verwenden dieselbe kleine Domain-Schnittstelle.

## Aktueller Befund

- Ausrüstungs- und SIN-Calculations sind klein und bereits getrennt.
- Ausrüstungsquellen und Roll-Definitionen liegen in der Domain.
- `probe.js` baut weiterhin Ausrüstungspool und Bezugsdetails.
- `display.js` besitzt `buildEquipmentView` und sucht Notizen automatisch in Rows.

## Änderungen

- `domains/equipment/probe.js` für Bezug, Stufe und Multiplikator anlegen.
- `domains/biography/probe.js` für SIN-Stufenwurf anlegen.
- notwendige `view.js` nur anlegen, wenn Context Rows über das Default-View hinausgehen.
- Notiz als neutrales optionales Feld im Domain-Payload definieren; keine nachträgliche Labelsuche.
- Tests auf finalen Payload und Notizkontext erweitern.

## Entfernbare Altbestandteile

- Equipment-Runner und Source-Detailbuilder aus `rolls/probe.js`
- `buildEquipmentView` und Equipment-Labelset aus `rolls/display.js`
- automatische Notiz-Row-Suche aus `rolls/display.js`, sobald alle Notiz-Rolls migriert sind

## Akzeptanz

- Stufe x2 verdoppelt weiterhin nur die Stufe.
- SIN verwendet ausschließlich die SIN-Stufe.
- Notizinhalt wird explizit vom Domain-Payload geliefert.
- Ausrüstung und Biographie benötigen keine fachliche Fallunterscheidung im gemeinsamen Runner/Display.

## Test

- bestehender `equipment-biography.test.js` plus Payload-/Viewtests
- Roll20: vollständiger Abschnitt Epic 7 der Testübersicht

## Commit

`refactor: complete equipment and biography migration`
