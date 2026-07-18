# Refactoring 18.07.2026

Die Epics wurden in getrennten Schritten umgesetzt. Dieses Verzeichnis dokumentiert Entscheidungen, Regelabgleiche und die ausstehende manuelle Roll20-Regression; die operativen Ist-Dokumente liegen eine Ebene höher.

## Ergebnis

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

## Epics

| Reihenfolge | Epic | Status |
| --- | --- | --- |
| 1 | [Framework-Vertrag](epic-framework.md) | umgesetzt |
| 2 | [Core, Attribute und Fertigkeiten](epic-rules-core-skills.md) | umgesetzt |
| 3 | [Kampf](epic-rules-combat.md) | umgesetzt |
| 4 | [Magie](epic-rules-magic.md) | umgesetzt |
| 5 | [Matrix](epic-rules-matrix.md) | umgesetzt |
| 6 | [Rigging](epic-rules-rigging.md) | Kerndomäne umgesetzt |
| 7 | [Ausrüstung und Biographie](epic-rules-equipment-biography.md) | aktive Pfade umgesetzt |
| 8 | [Rolltemplate und Popup](epic-rolltemplate.md) | Pipeline stabilisiert |
| 9 | [UI und i18n](epic-ui.md) | Patterns und i18n abgesichert |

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
