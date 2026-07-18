# Epic 1: Core, Attribute, Fertigkeiten, Initiative und Zustand

Status: geplant.

## Ziel

Die Referenzdomänen werden vollständig auf die Zielstruktur migriert. Gleichzeitig entsteht der tatsächlich verwendete generische Runner-Vertrag; keine abstrakte Vorabstruktur.

## Aktueller Befund

- Attribut- und Fertigkeits-Calculations existieren bereits.
- `probe.js` rekonstruiert Attribut-, Fertigkeits-, Formel- und Ungeübt-Details zentral.
- `skills/calculation.js` enthält zusätzlich Roll20-I/O für Repeating-Synchronisierung.
- Initiative läuft als Sonderhandler in `probe.js`.
- Zustandsmonitor liegt noch im alten Verzeichnis `workers/compute/`.

## Änderungen

- `domains/skills/sync.js` für `syncRepeatingSkillTotals` und zugehörige Roll20-I/O anlegen.
- `skills/calculation.js` auf reine Werte, Sprachbonus und Talentsoft-Helfer begrenzen.
- Attribut-/Fertigkeits-Trace und Ungeübtlogik aus `rolls/probe.js` in Domain-`probe.js` verschieben.
- Initiative als eigene Domäne `domains/initiative/` mit Calculation, Roll-Definition und Probe/View behandeln.
- Zustandsmonitor nach `domains/health/` verschieben; Calculation und Persistenz-Orchestrierung trennen.
- Den generischen Runner nur um die Schnittstelle ergänzen, die diese echten Domain-Handler benötigen.
- Core-/Skill-Tests auf Domain-Handler und finalen Roll-Payload erweitern.

## Entfernbare Altbestandteile

- Attribut-/Skill-Konstanten und Detail-Builder aus `rolls/probe.js`
- Ungeübt-Skilltabellen aus `rolls/probe.js`
- Initiative-Sonderhandler aus `rolls/probe.js`
- `src/workers/compute/header-monitor.js`
- anschließend leeres `src/workers/compute/`

## Akzeptanz

- Attribut-, Skill-, Sprach-, Wissens-, Soft-, Initiative- und Monitorformeln liegen in ihren Domains.
- `calculation.js` enthält kein `getAttrs`, `setAttrs` oder `getSectionIDs`.
- Attribut/Fertigkeit erzeugen typisierte Komponenten ohne zentrale Labelrekonstruktion.
- Verletzungsmalus und Schadenswiderstands-Ausnahmen bleiben unverändert.
- Alte Charakterwerte und Repeating-Sektionen bleiben kompatibel.

## Test

- bestehende Tests aus `framework-contract.test.js` und `core-skills.test.js`
- neue Payload-/Trace-Tests für Attribut, Fertigkeit, Sprache und Initiative
- Roll20: alle Fälle aus Epic 1 und 2 der Testübersicht sowie beide Zustandsmonitore

## Commit

`refactor: complete core and skills domain migration`
