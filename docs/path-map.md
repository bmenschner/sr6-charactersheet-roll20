# Pfadkarte

Alle Pfade sind relativ zum Repository. Aktive HTML- und Worker-Dateien sind über `src/html/charactersheet.html` beziehungsweise `src/workers/sheet_workers.js` erreichbar.

## Einstiegspunkte

| Aufgabe | Pfad |
| --- | --- |
| HTML-Entry | `src/html/charactersheet.html` |
| Worker-Bundle-Entry | `src/workers/sheet_workers.js` |
| Worker im HTML | `src/html/partials/workers/sheet-worker.html` |
| CSS-Reihenfolge | `src/css/modules/manifest.json` |
| Übersetzungsquelle | `src/i18n/translation.json` |
| Build | `scripts/build.js` |
| Tests | `scripts/test.js`, `scripts/tests/*.test.js` |

## Shell und Runtime

| Bereich | Pfad |
| --- | --- |
| interne Tabnavigation | `src/html/partials/shell/menu-tabs.html` |
| Roll20-Top-Tab-Toggle | `src/html/partials/shell/tabs-toggle.html` |
| Kopfbereich | `src/html/partials/shell/kopfbereich.html` |
| Initiative | `src/html/partials/shell/kopfbereich-bild.html` |
| Zustandsmonitor | `src/html/partials/shell/kopfbereich-zustandsmonitor.html` und Monitor-Partials |
| Edge-Token | `src/html/partials/shell/kopfbereich-edge-token.html` |
| globales Roll-Popup | `src/html/partials/runtime/roll-popup-global.html` |
| gemeinsames Rolltemplate | `src/html/partials/runtime/rolltemplate-sr6probe.html` |

## Tabs

| Tab | Entry | Sections |
| --- | --- | --- |
| Attribute & Fertigkeiten | `src/html/partials/tabs/fertigkeiten/index.html` | `00-attribute`, `01-fertigkeiten`, `02-zusatzboxen-layout`, `03-wissensfertigkeiten`, `04-sprachfertigkeiten`, `05-talentsofts`, `06-wissens-sprachsofts` |
| Kampf | `src/html/partials/tabs/kampf/index.html` | `01-kernwerte`, `02-fernkampf`, `03-nahkampf`, `04-panzerung` |
| Magie | `src/html/partials/tabs/magie/index.html` | `01-kernwerte`, `02-zauber`, `03-adeptenkraefte`, `04-foki`, `05-metamagie`, `06-rituale`, `07-geister` |
| Matrix | `src/html/partials/tabs/matrix/index.html` | `01-kernwerte`, `02-geraete`, `03-programme`, `04-handlungen`, `05-zubehoer`, `06-komplexe-strukturen`, `07-sprites` |
| Rigging | `src/html/partials/tabs/rigging/index.html` | `01-kernwerte`, `02-fahrzeuge`, `03-programme`, `04-zubehoer`, `05-agenten`, `06-manoever` |
| Ausrüstung | `src/html/partials/tabs/ausruestung/index.html` | `01-ausruestung`, `02-cyberware`, `03-bioware` |
| Biographie | `src/html/partials/tabs/biographie/index.html` | `01-personendaten`, `02-sin`, `03-lebensstil`, `04-connections`, `05-charakterbeschreibung` |
| Einstellungen | `src/html/partials/tabs/einstellungen/index.html` | `01-panel` |

Jeder Tab besitzt zusätzlich `kernwerte.html` als Include-Schnittstelle. SIN und Lebensstil liegen ausschließlich im Biographie-Tab.

## CSS

| Aufgabe | Pfad |
| --- | --- |
| Tokens, Inputs, Info-/Notizgrundlagen | `src/css/modules/00-foundation.css` |
| Shell und Repeating Controls | `10-shell-repeating.css` |
| Editier- und Sichtbarkeitsmodi | `20-editable-controls.css` |
| Listen | `30-list-overview.css`, `31-list-zauber.css`, `32-list-repeating-shared.css` |
| gemeinsames Tab-/Gridlayout | `40-layout-and-tab-sections.css` |
| Kopfbereich | `shell/kopfbereich-layout.css`, `kopfbereich-monitor.css`, `kopfbereich-edge.css` |
| Tab-Sonderfälle | `tabs/<tab>/index.css` |
| Popup und Roll20-Tabs | `50-overlays-and-roll20-tabs.css` |
| Rolltemplate | `60-rolltemplate-sr6probe.css` |
| Pattern-Inventar | `docs/ui-patterns.md` |

Pfade unter `src/css/modules/` sind im Manifest eingetragen oder werden nicht gebaut.

## Worker-Framework

| Aufgabe | Pfad |
| --- | --- |
| Calculation-Ergebnis | `src/workers/framework/calculation.js` |
| Calculation zu typisierten Rows | `src/workers/framework/calculation-trace.js` |
| Konstanten/Listen | `src/workers/core/constants.js` |
| allgemeine Helfer | `src/workers/core/helpers.js` |
| Guards | `src/workers/core/guards.js` |
| Recompute und Eventregistrierung | `src/workers/core/register.js` |
| Zustandsmonitor | `src/workers/compute/header-monitor.js` |
| Defaults | `src/workers/ui/defaults.js` |
| Monitor-UI-Kaskade | `src/workers/ui/monitor-cascade.js` |

## Fachdomänen

| Domäne | Calculation | Rolls |
| --- | --- | --- |
| Attribute | `src/workers/domains/attributes/calculation.js` | `src/workers/domains/attributes/rolls.js` |
| Fertigkeiten | `src/workers/domains/skills/calculation.js` | `src/workers/domains/skills/rolls.js` |
| Kampf | `src/workers/domains/combat/calculation.js` | `src/workers/domains/combat/rolls.js` |
| Magie | `src/workers/domains/magic/calculation.js` | `src/workers/domains/magic/rolls.js` |
| Matrix | `src/workers/domains/matrix/calculation.js` | `src/workers/domains/matrix/rolls.js` |
| Rigging | `src/workers/domains/rigging/calculation.js` | `src/workers/domains/rigging/rolls.js` |
| Ausrüstung | `src/workers/domains/equipment/calculation.js` | `src/workers/domains/equipment/rolls.js` |
| Biographie/SIN | `src/workers/domains/biography/calculation.js` | `src/workers/domains/biography/rolls.js` |

## Roll-Pipeline

| Schritt | Pfad |
| --- | --- |
| gemeinsame Definition-Builder | `src/workers/rolls/definitions/builders.js`, `shared.js` |
| Popupfelder/-optionen | `definitions/popup-fields.js`, `popup-options.js` |
| Core und Fallback | `definitions/core.js`, `fallback.js` |
| Definitionen zusammensetzen | `definitions/registry.js` |
| Definitionen validieren | `definitions/validation.js` |
| Definition auflösen | `src/workers/rolls/definition-resolver.js` |
| Attribute/Repeating-Kontext laden | `src/workers/rolls/context.js` |
| Popup bedienen | `src/workers/rolls/popup.js` |
| Probe orchestrieren | `src/workers/rolls/probe.js` |
| Pool und Würfel | `src/workers/rolls/dice.js` |
| Edge nach dem Wurf | `src/workers/rolls/edge.js` |
| View-Modell/Templatefelder | `src/workers/rolls/display.js` |
| Roll-/Stepper-Events | `src/workers/rolls/index.js`, `number-stepper.js` |

## Build und Entwicklung

| Kommando | Implementierung | Zweck |
| --- | --- | --- |
| `npm test` | `scripts/test.js` | alle `scripts/tests/*.test.js` |
| `npm run lint:includes` | `scripts/lint-includes.js` | Include-Existenz, Scope und Schleifen |
| `npm run lint:css-modules` | `scripts/lint-css-modules.js` | Manifest und CSS-Dateien |
| `npm run build` | `scripts/build.js` | vollständiger Roll20-Output |
| `npm run dev` | `scripts/watch.js` | Build plus rekursiver Source-Watcher |
| `npm run browser` | `scripts/browser.js` | separates Chromium-Profil für Roll20 |

## Output

| Artefakt | Quelle |
| --- | --- |
| `output/charactersheet.html` | HTML-Include-Graph plus eingebettete Worker |
| `output/charactersheet.css` | CSS-Manifest |
| `output/sheet_workers.js` | Worker-Include-Graph |
| `output/translation.json` | `src/i18n/translation.json` |
| `output/assets/images/*` | `src/assets/images/*` |

## Dokumentation

| Thema | Pfad |
| --- | --- |
| Projektstart | `readme.md` |
| Repository-Regeln | `AGENTS.md` und `src/*/AGENTS.override.md` |
| Ist-Architektur | `docs/architecture.md` |
| Implementierungsregeln | `docs/architecture-guidelines.md` |
| Arbeitsablauf | `docs/agent-guidelines.md` |
| UI-Patterns | `docs/ui-patterns.md` |
| Refactoring-Ergebnisse | `docs/refactoring/` |
| Roll20-Testmatrix | `docs/refactoring/roll20-test-overview.md` |
| historische Doku | `docs/archive/` |
| lokale Regelwerke | `docs/Shadowrun 6D - *.txt` |
