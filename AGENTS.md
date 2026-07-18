# AGENTS.md

## Zweck

Dieses Repository enthält ein deutsches Shadowrun-6-Character-Sheet für Roll20. Es ist keine klassische Web-App: Roll20 speichert Charakterdaten über HTML-Feldnamen und führt Sheet Worker in einer eingeschränkten Laufzeit aus.

Prioritäten:

1. bestehende Charakterdaten schützen
2. Roll20-Kompatibilität erhalten
3. SR6-Regeln nachvollziehbar abbilden
4. Source-first und domänennah arbeiten
5. kleine, überprüfbare Änderungen bevorzugen

## Geltung

Diese Datei gilt repositoryweit. Bereichsregeln:

```text
src/html/AGENTS.override.md
src/css/AGENTS.override.md
src/workers/AGENTS.override.md
src/i18n/AGENTS.override.md
```

Weitere operative Dokumente:

```text
docs/architecture.md
docs/architecture-guidelines.md
docs/path-map.md
docs/agent-guidelines.md
docs/ui-patterns.md
```

Bei Widersprüchen gilt die nähere `AGENTS.override.md` vor dieser Datei. Aktive Source- und Build-Dateien sind die Wahrheit über das aktuelle Verhalten; widersprechende Doku wird im selben Änderungsschritt korrigiert. `docs/archive/**` ist nur historisch.

## Architekturvertrag

Neue und überarbeitete Funktionen folgen:

```text
UI -> Calculation -> Rolltemplate
```

- **UI** erfasst Werte und löst Aktionen aus. Sie besitzt keine zweite Kopie der Formel.
- **Calculation** ist die fachliche Quelle. Sie liefert Gesamtwert und benannte Komponenten.
- **Rolltemplate** präsentiert Ergebnis und Komponenten. Es berechnet keine Regel neu.

Domäneneinstiege liegen unter `src/workers/domains/<domain>/calculation.js` und `rolls.js`. Gemeinsame Calculation-Verträge liegen unter `src/workers/framework/`. Details stehen in `docs/architecture-guidelines.md`.

## Source und Output

Ändern:

```text
src/html/       HTML, Tabs, Inputs, Buttons, Rolltemplate
src/css/        CSS-Module
src/workers/    Calculation, Rolls, UI-Worker, Registrierung
src/i18n/       deutsche Roll20-Übersetzung
src/assets/     Assets
```

Generiert:

```text
output/charactersheet.html
output/charactersheet.css
output/sheet_workers.js
output/translation.json
```

`output/` niemals manuell bearbeiten. Änderungen dort müssen aus `npm run build` und einem passenden Source-Change stammen.

## Roll20-Persistenz

Diese Namen sind Datenschnittstellen und werden nicht ohne ausdrückliche Freigabe geändert:

```text
attr_*
act_*
roll_*
repeating_*
```

Wenn ein persistentes Feld ersetzt werden muss:

1. altes Feld weiter lesen
2. neues Feld mit defensivem Default ergänzen
3. bestehenden Charakteren einen Fallback geben
4. Migration dokumentieren und testen
5. alten Pfad erst nach ausdrücklicher Freigabe entfernen

## Regeländerungen

Lokale Volltexte liegen unter `docs/Shadowrun 6D - *.txt` und sind per `.gitignore` ausgeschlossen. Bei Regelarbeit:

1. betroffene Domäne bestimmen
2. Regel im passenden Werk prüfen
3. Werk und Abschnitt/Seitenkontext nennen
4. UI, Calculation und Rolltemplate gemeinsam verfolgen
5. bestätigten Fehler von Auslegung oder Erweiterungsregel trennen

Regeltexte nicht großflächig in Repository-Dokumente kopieren.

## Arbeitsregeln

- vorhandene Patterns und Domain-Helper wiederverwenden
- keine Frameworks, neuen Bundler oder Runtime-Dependencies ohne Freigabe
- keine DOM-APIs in Sheet Workern
- keine globale Formatierung oder unrelated Cleanup-Änderungen
- sichtbare statische UI-Texte über `src/i18n/translation.json`
- keine toten Pfade, Platzhalter-Abstraktionen oder parallelen Formeln einführen
- große Dateien nicht ohne konkreten Nutzen aufteilen
- bei Rolltemplate-Infos die ganze Pipeline prüfen: Row-Erzeugung, Gruppen-ID, Label-Transformation, Dedupe und finales Templatefeld
- Änderungen, die der User zurücksetzen lässt, nur auf den eindeutig genannten Stand zurückführen; keine benachbarten Änderungen erraten

## Prüfung

Nach Worker-/Calculation-/Rolländerungen:

```bash
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

Zusätzlich bei HTML-Includes:

```bash
npm run lint:includes
```

Zusätzlich bei CSS:

```bash
npm run lint:css-modules
```

`npm run build` führt beide Lints bereits aus. Automatische Tests ersetzen keinen Roll20-Sandbox-Test. Wenn Roll20 nicht geprüft wurde, ausdrücklich nennen.

Die vollständige manuelle Regression steht in `docs/refactoring/roll20-test-overview.md`.

## Antwortformat

Bei Codeänderungen:

```md
## Plan
- ...

## Änderungen
- ...

## Betroffene Dateien
- `path/to/file`

## Test
Ausgeführt:
- ...

Nicht ausgeführt:
- ...

## Hinweise / Risiken
- ...
```

Bei Analyse ohne Codeänderung:

```md
## Befund
...

## Risiken
...

## Empfehlung
...

Keine Dateien geändert.
```

Keine Prüfung behaupten, die nicht ausgeführt wurde.

## Definition of Done

- Scope eingehalten
- keine persistente Schnittstelle unbeabsichtigt geändert
- Formula nur in der zuständigen Calculation-Schicht
- Rolltemplate-Ausgabe aus derselben Berechnungsspur
- i18n berücksichtigt
- Tests und Build erfolgreich oder Nichtausführung begründet
- `output/` nur durch Build verändert
- Roll20-Testfälle genannt
