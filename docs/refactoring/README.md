# Refactoring 18.07.2026

Die erste Phase wurde in getrennten Schritten umgesetzt. Sie stabilisierte Regeln, Tests und Domain-Einstiege, ersetzte die alten zentralen Worker jedoch nicht vollständig. Die verbindliche zweite Phase steht unter [Strukturmigration ohne Altpfade](structure/README.md).

## Ergebnis der ersten Phase

```text
UI -> Calculation -> Rolltemplate
```

- gemeinsamer Calculation-Vertrag und typisierte Berechnungsspur
- Domain-Einstiege für Attribute, Fertigkeiten, Kampf, Magie, Matrix, Rigging, Ausrüstung und Biographie
- spezifische Domain-Roll-Definitionen vor dem Fallback
- gemeinsamer Würfelpfad in `rolls/dice.js`
- Rolltemplate-Gruppen mit stabiler ID und Pipeline-Test
- automatisierte Tests für alle migrierten Domänen und i18n-Referenzen
- dokumentierte kanonische UI-Patterns
- neu aufgebaute operative Architektur-, Pfad- und Arbeitsdokumentation

Nicht abgeschlossen:

- vollständige Auslagerung fachlicher Logik aus `rolls/probe.js` und `rolls/display.js`
- Trennung von Calculation und Roll20-Synchronisierung in allen Domains
- Entfernung der zentralen Matrix-/Popup-/Resolver-Sonderpfade
- Löschung der alten Worker-Dateien nach Migration

## Epics

| Reihenfolge | Epic | Status |
| --- | --- | --- |
| 1 | [Framework-Vertrag](epic-framework.md) | Grundlage umgesetzt, Strukturmigration offen |
| 2 | [Core, Attribute und Fertigkeiten](epic-rules-core-skills.md) | Regeln umgesetzt, Altpfade offen |
| 3 | [Kampf](epic-rules-combat.md) | Regeln umgesetzt, Altpfade offen |
| 4 | [Magie](epic-rules-magic.md) | Regeln umgesetzt, Altpfade offen |
| 5 | [Matrix](epic-rules-matrix.md) | Regeln umgesetzt, Altpfade offen |
| 6 | [Rigging](epic-rules-rigging.md) | Kerndomäne umgesetzt, Altpfade offen |
| 7 | [Ausrüstung und Biographie](epic-rules-equipment-biography.md) | aktive Pfade umgesetzt, Altpfade offen |
| 8 | [Rolltemplate und Popup](epic-rolltemplate.md) | Pipeline stabilisiert, Domain-Views offen |
| 9 | [UI und i18n](epic-ui.md) | Patterns und i18n abgesichert |

## Zweite Phase

Die neuen Epics unter `docs/refactoring/structure/` werden erneut einzeln umgesetzt und committed. Ein Epic ist erst abgeschlossen, wenn sein alter Code aus den Shared-Dateien entfernt wurde; das bloße Anlegen einer neuen Domain-Datei reicht nicht.

## Manuelle Abnahme

Die automatischen Tests sind Teil des Builds, ersetzen aber Roll20 nicht. Die vollständige Sandbox-Liste steht in [roll20-test-overview.md](roll20-test-overview.md). Nicht markierte Punkte sind nicht als manuell bestätigt anzusehen.

Besonders wichtig:

- bestehende Charaktere und Repeating-Daten
- Normal-/Editieransicht und schmale Sheetbreite
- direkte und abgeleitete Rolls je Domäne
- Popupmodifikatoren, Edge und Schicksalswürfel
- Infofenster und Debugausgabe
- Matrixhandlungen und Rigging-Fahrzeugmodi

## Bewusste Grenzen

- Erweiterte Fahrzeugregeln aus `Vollgas` bleiben fachliche Folgearbeit, wenn ein konkretes Feature sie verlangt.
- Der vollständige Matrixhandlungskatalog braucht weiterhin manuellen Regel-/Roll20-Abgleich.
- Historische Roll-Rows können den Label-Fallback in `display.js` verwenden; neue Calculation-Komponenten verwenden typisierte IDs.
- Statische Roll20-Slots bleiben erhalten, solange keine konkrete Ausgabe Daten verliert.

## Operative Dokumentation

- `readme.md`: Einstieg und Build
- `AGENTS.md`: verbindliche Regeln
- `docs/architecture.md`: aktueller Ist-Aufbau
- `docs/architecture-guidelines.md`: Integrationsregeln
- `docs/path-map.md`: aktive Pfade
- `docs/agent-guidelines.md`: Arbeitsablauf
- `docs/ui-patterns.md`: gemeinsame Controls
