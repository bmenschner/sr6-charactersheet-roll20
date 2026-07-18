# Strukturmigration ohne Altpfade

Status: geplant.

Die erste Refactoring-Phase hat Domain-Calculations, Tests und das gemeinsame Rolltemplate stabilisiert. Sie hat die alten zentralen Worker jedoch nicht vollständig ersetzt. Diese zweite Phase beendet die Migration und entfernt danach die Altpfade.

## Zielstruktur

```text
src/workers/
├── core/
│   ├── constants.js
│   ├── guards.js
│   ├── helpers.js
│   └── register.js
├── framework/
│   ├── calculation.js
│   └── calculation-trace.js
├── domains/
│   └── <domain>/
│       ├── calculation.js   reine fachliche Formeln
│       ├── sync.js          optional: Roll20-Persistenz/Recompute
│       ├── rolls.js         Roll-Definitionen und Popupkonfiguration
│       ├── probe.js         optional: fachlicher Roll-Payload
│       └── view.js          optional: fachliche Präsentation
└── rolls/
    ├── definitions/
    │   ├── builders.js      nur generische Builder
    │   ├── fallback.js
    │   ├── registry.js
    │   ├── resolver.js      nur generische Auflösung
    │   ├── shared.js
    │   └── validation.js
    ├── context.js
    ├── runner.js            generische Ausführung/Dispatch
    ├── popup.js
    ├── dice.js              normale W6, Erfolge und Patzer
    ├── fate-dice.js         Schicksalswürfel und ihre Sonderregeln
    ├── pool.js              Poolreihenfolge und finaler Wurf
    ├── display.js           generischer Template-Slot-Writer
    ├── edge.js              Edge-Ressource und Edge-Boosts
    ├── number-stepper.js
    └── index.js
```

Optionale Dateien werden nur angelegt, wenn die Domäne tatsächlich diese Verantwortung besitzt. Keine leeren Platzhalter.

## Verantwortlichkeiten

| Datei | Darf | Darf nicht |
| --- | --- | --- |
| `calculation.js` | reine Formel und Komponenten | `getAttrs`, `setAttrs`, Rolltemplate, Popup |
| `sync.js` | Roll20-Werte lesen/schreiben und Rows synchronisieren | Regel parallel neu definieren |
| `rolls.js` | spezifische Definitionen und Popupfelder | Calculation duplizieren |
| `probe.js` | Domain-Ergebnis in neutralen Roll-Payload überführen | Chat-Markup schreiben |
| `view.js` | Context Rows und Info-Gruppen wählen | Pool oder Schaden neu berechnen |
| `rolls/runner.js` | Definition auflösen, Domain-Payload anfordern und den gemeinsamen Ablauf dispatchen | Modifikatoren, Würfelregeln, Domänennamen oder Fachformeln besitzen |
| `rolls/dice.js` | normale W6 würfeln, Erfolge und Patzer auswerten | Schicksalswürfel, Edge oder Poolmodifikatoren behandeln |
| `rolls/fate-dice.js` | Schicksalswürfel, Explosionen, 1er-Annullierung und ihre Würfelspur auswerten | Edge-Token oder allgemeinen Pool berechnen |
| `rolls/pool.js` | Poolbasis, Modifikatoren, Multiplikator und Würfelarten in der festen Reihenfolge zusammenführen | UI, Chat-Markup oder Domainformeln enthalten |
| `rolls/edge.js` | Edge-Token, Edge-Boost-Auswahl und Edge nach dem Wurf behandeln | allgemeine W6- oder Schicksalswürfelregeln duplizieren |
| `rolls/display.js` | neutrale Slots schreiben | Kampf-/Magie-/Matrix-Labeltabellen besitzen |

## Aktuelle Altpfade

| Altpfad | Ziel |
| --- | --- |
| `src/workers/rolls/probe.js` | Domain-`probe.js` plus generischer `runner.js`; danach löschen |
| domänenspezifische View-Builder in `rolls/display.js` | Domain-`view.js` |
| Label-Klassifikatoren in `rolls/display.js` | typisierte Gruppen aus Domain-Payloads; danach entfernen |
| `rolls/definition-resolver.js` | generischer `definitions/resolver.js`; Matrix-/Domainlogik auslagern |
| fachliche Builder in `definitions/builders.js` | passende Domain-`rolls.js` |
| fachliche Optionen in `definitions/popup-options.js` | passende Domain-`rolls.js` oder `probe.js` |
| `compute/header-monitor.js` | `domains/health/calculation.js`/`sync.js`; `compute/` löschen |
| Sync-I/O in Domain-`calculation.js` | Domain-`sync.js` |

## Reihenfolge

1. [Core, Attribute, Fertigkeiten, Initiative und Zustand](01-core-skills-health.md)
2. [Kampf](02-combat.md)
3. [Magie](03-magic.md)
4. [Matrix](04-matrix.md)
5. [Rigging](05-rigging.md)
6. [Ausrüstung und Biographie](06-equipment-biography.md)
7. [Domain-Views und Rolltemplate](07-domain-views.md)
8. [Gemeinsame Roll-Infrastruktur](08-roll-infrastructure.md)
9. [Altpfade löschen und Abschluss](09-legacy-removal.md)

Jedes Epic endet mit einem eigenen Commit. Eine Datei wird erst gelöscht, wenn ihre Aufrufer migriert und der neue Pfad automatisch sowie in Roll20 geprüft ist.

## Globale Akzeptanz

- Jede fachliche Formel existiert genau einmal in einer Domain-Calculation.
- Domain-Calculations enthalten keine Roll20-I/O-APIs.
- Shared-Roll-Dateien enthalten keine domänenspezifischen Formeln, Labeltabellen oder Popupoptionen.
- Normale Würfel, Schicksalswürfel, Poolzusammenführung und Edge besitzen getrennte, eindeutig benannte Module.
- Neue Rolls verwenden spezifische Definitionen; Fallback ist nur für bewusst generische Würfe.
- `src/workers/rolls/probe.js`, `src/workers/rolls/definition-resolver.js` und `src/workers/compute/` sind am Ende entfernt.
- `display.js` schreibt nur das neutrale View-Modell in Template-Slots.
- Keine Weiterleitungswrapper oder dauerhaft parallelen Implementierungen bleiben zurück.
- Bestehende `attr_*`, `act_*`, `roll_*` und `repeating_*` bleiben kompatibel.
- `npm test`, Build und vollständige Roll20-Testübersicht sind grün.
