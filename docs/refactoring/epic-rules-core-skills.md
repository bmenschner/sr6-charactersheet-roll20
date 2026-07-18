# Epic: Regeln für Core, Attribute und Fertigkeiten

Status: umgesetzt; Roll20-Sandbox-Prüfung ausstehend.

## Ziel

Attribute, Fertigkeiten, Zustandsmodifikatoren und allgemeine Poolregeln vollständig gegen das Grundregelwerk prüfen und als Referenz für weitere Domänen stabilisieren.

## Bestätigter Fehler

Der globale `sr6_monitor_pool_mod` wird in `src/workers/rolls/compute.js` aktuell jedem Pool zugeschlagen. Laut `Shadowrun 6D - Grundregelwerk 2024`, Abschnitt Zustandsmonitore, gilt der Verletzungsmalus für alle Proben **außer Schadenswiderstandsproben**.

Betroffen sind voraussichtlich körperliche, astrale, Matrix-, Biofeedback- und Fahrzeug-Schadenswiderstandswürfe. Die Ausnahme gehört in die gemeinsame Rollberechnung anhand einer fachlichen Roll-Klassifikation, nicht als Einzelpatch in jedem Tab.

## Prüfungen

- alle Attributspaar-Proben gegen das Grundregelwerk
- untrainierte Fertigkeiten und Nicht-erlernbar-Ausnahmen
- Spezialisierung `+2` und Expertise `+3` ohne Doppelzählung
- Sprachstufen und Wissens-/Sprachsofts
- Multiplikator, Popup-Modifikatoren, Edge und Schicksalswürfel in definierter Reihenfolge
- Initiative als eigenes Ergebnisprofil

## Architekturarbeit

- Attribut- und Fertigkeitskomponenten direkt aus einer gemeinsamen Berechnungsquelle liefern
- keine Rekonstruktion `Basis + Modifikator = Gesamt` in mehreren Rollpfaden
- Schadenswiderstand als explizite Roll-Kategorie verfügbar machen

## Akzeptanz

- alle Basisproben haben reproduzierbare Formeln und Tests
- Schadenswiderstand ignoriert den allgemeinen Verletzungsmalus
- Rolltemplate zeigt exakt die tatsächlich verwendeten Komponenten
- bestehende `attr_*`-Felder bleiben kompatibel

## Umsetzung

- Fertigkeitsberechnung und Roll-Definitionen liegen unter `src/workers/domains/skills/`.
- Basis, Modifikator und Legacy-Gesamtwert verwenden denselben Calculation-Vertrag wie Attribute.
- Schadenswiderstand ist als `damage_resistance` klassifiziert und ignoriert den globalen Zustandsmodifikator.
- Körperliche, astrale, Matrix-, Biofeedback- und Rigging-Matrix-Schadenswiderstände verwenden dieselbe Kategorie.
- Die dynamische Fahrzeugprobe behandelt die Auswahl `damage_resistance` ebenfalls als Schadenswiderstand.
- Automatische Regressionstests decken Skill-Summen, Legacy-Fallback, Sprachbonus, Modifikatorreihenfolge und die Zustandsmodifikator-Ausnahme ab.
