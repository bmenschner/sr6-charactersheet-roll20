# Pfadkarte

Diese Karte zeigt die aktiven Einstiege. Dateien sind nur dann Teil der Oberfläche, wenn sie über die Include-Kette von `src/html/charactersheet.html` oder `src/workers/sheet_workers.js` erreichbar sind.

## Einstieg und Shell

| Bereich | Pfad |
| --- | --- |
| HTML-Entry | `src/html/charactersheet.html` |
| interne Tab-Navigation | `src/html/partials/shell/menu-tabs.html` |
| Kopfbereich | `src/html/partials/shell/kopfbereich*.html` |
| Roll-Popup | `src/html/partials/runtime/roll-popup-global.html` |
| Rolltemplate | `src/html/partials/runtime/rolltemplate-sr6probe.html` |
| Runtime-i18n | `src/html/partials/runtime/runtime-i18n.html` |

## Aktive Tabs

| Tab | Entry | Sections |
| --- | --- | --- |
| Attribute & Fertigkeiten | `src/html/partials/tabs/fertigkeiten/index.html` | `tabs/fertigkeiten/sections/00-06` |
| Kampf | `src/html/partials/tabs/kampf/index.html` | `tabs/kampf/sections/01-04` |
| Magie | `src/html/partials/tabs/magie/index.html` | `tabs/magie/sections/01-07` |
| Matrix | `src/html/partials/tabs/matrix/index.html` | `tabs/matrix/sections/01-07` |
| Rigging | `src/html/partials/tabs/rigging/index.html` | `tabs/rigging/sections/01-06` |
| Ausrüstung | `src/html/partials/tabs/ausruestung/index.html` | aktiv: `sections/01-03` |
| Biographie | `src/html/partials/tabs/biographie/index.html` | `tabs/biographie/sections/01-05` |
| Einstellungen | `src/html/partials/tabs/einstellungen/index.html` | `tabs/einstellungen/sections/01-panel.html` |

Wichtige große Bereiche:

- Attribute: `src/html/partials/tabs/fertigkeiten/sections/00-attribute.html`
- Fertigkeiten: `src/html/partials/tabs/fertigkeiten/sections/01-fertigkeiten.html`
- Kampfwaffen/Panzerung: `src/html/partials/tabs/kampf/sections/02-04`
- Zauber/Geister: `src/html/partials/tabs/magie/sections/02-zauber.html`, `07-geister.html`
- Matrix-Kernwerte/Geräte/Handlungen: `src/html/partials/tabs/matrix/sections/01-kernwerte.html`, `02-geraete.html`, `04-handlungen.html`
- Rigging-Fahrzeuge: `src/html/partials/tabs/rigging/sections/02-fahrzeuge.html`
- Ausrüstung/Cyberware/Bioware: `src/html/partials/tabs/ausruestung/sections/01-03`
- SIN/Lebensstil/Connections: `src/html/partials/tabs/biographie/sections/02-04`

SIN und Lebensstil liegen ausschließlich im Biographie-Tab. Frühere, nicht eingebundene Doppel-Partials unter Ausrüstung wurden entfernt; persistente Repeating-Namen blieben unverändert.

## CSS

| Aufgabe | Pfad |
| --- | --- |
| Bundle-Reihenfolge | `src/css/modules/manifest.json` |
| Grundlagen/Controls | `src/css/modules/00-foundation.css` |
| Repeating Sections | `src/css/modules/10-shell-repeating.css` |
| Editier-/Sichtbarkeitssteuerung | `src/css/modules/20-editable-controls.css` |
| gemeinsame Listen | `src/css/modules/30-list-overview.css`, `31-list-zauber.css`, `32-list-repeating-shared.css` |
| gemeinsames Layout | `src/css/modules/40-layout-and-tab-sections.css` |
| Tab-spezifisch | `src/css/modules/tabs/<tab>/index.css` |
| Overlays/Roll20-Tabs | `src/css/modules/50-overlays-and-roll20-tabs.css` |
| Rolltemplate | `src/css/modules/60-rolltemplate-sr6probe.css` |

Neue Styles zuerst einem vorhandenen gemeinsamen Pattern zuordnen. Tab-CSS ist für echte Tab-Sonderfälle, nicht für Kopien gemeinsamer Controls.

## Worker und Calculation

| Domäne | Persistente Berechnung |
| --- | --- |
| Attribute | `src/workers/domains/attributes/calculation.js` |
| Fertigkeiten | `src/workers/domains/skills/calculation.js` |
| Zustandsmonitore | `src/workers/compute/header-monitor.js` |
| Kampf | `src/workers/domains/combat/calculation.js` |
| Magie | `src/workers/domains/magic/calculation.js` |
| Matrix | `src/workers/domains/matrix/calculation.js` |
| Rigging | `src/workers/domains/rigging/calculation.js` |
| Ausrüstung | `src/workers/domains/equipment/calculation.js` |
| Biographie/SIN | `src/workers/domains/biography/calculation.js` |

Zentrale Worker-Dateien:

- Include-Reihenfolge: `src/workers/sheet_workers.js`
- Konstanten/Domänenlisten: `src/workers/core/constants.js`
- Helfer/Guards: `src/workers/core/helpers.js`, `core/guards.js`
- Event-Registrierung: `src/workers/core/register.js`
- Defaults: `src/workers/ui/defaults.js`
- Monitor-Kaskade: `src/workers/ui/monitor-cascade.js`

## Roll-Pipeline

| Schritt | Pfad |
| --- | --- |
| Definitionen registrieren | `src/workers/rolls/definitions/registry.js` |
| Definition auflösen | `src/workers/rolls/definition-resolver.js` |
| Attribute laden | `src/workers/rolls/context.js` |
| Popup öffnen/verarbeiten | `src/workers/rolls/popup.js` |
| fachlichen Rollkontext bauen | `src/workers/rolls/probe.js` |
| Würfel/Edge berechnen | `src/workers/rolls/compute.js`, `edge.js` |
| View-Modell/Templatefelder | `src/workers/rolls/display.js` |
| Actions registrieren | `src/workers/rolls/index.js` |
| Number-Stepper | `src/workers/rolls/number-stepper.js` |

Fachliche Roll-Definitionen:

- Attribute: `src/workers/domains/attributes/rolls.js`
- Core/Fallback: `definitions/core.js`, `fallback.js`
- Fertigkeiten: `src/workers/domains/skills/rolls.js`
- Kampf: `src/workers/domains/combat/rolls.js`
- Magie: `src/workers/domains/magic/rolls.js`
- Matrix: `src/workers/domains/matrix/rolls.js`
- Rigging: `src/workers/domains/rigging/rolls.js`
- Ausrüstung: `src/workers/domains/equipment/rolls.js`
- Biographie/SIN: `src/workers/domains/biography/rolls.js`
- gemeinsame Builder/Popupfelder: `definitions/builders.js`, `popup-fields.js`, `popup-options.js`, `shared.js`
- Validierung: `definitions/validation.js`

## i18n und Assets

- Übersetzungsquelle: `src/i18n/translation.json`
- Bilder: `src/assets/images/`
- sichtbare HTML-Texte: `data-i18n`
- sichtbare Worker-Texte: bestehende semantische i18n-/Label-Patterns prüfen; hart codierte deutsche Texte sind Refactoring-Bestand

## Build und Output

| Aufgabe | Pfad/Kommando |
| --- | --- |
| Build | `npm run build` |
| Include-Prüfung | `scripts/lint-includes.js` |
| CSS-Prüfung | `scripts/lint-css-modules.js` |
| Builder | `scripts/build.js` |
| Watcher | `scripts/watch.js` |
| Roll20-Artefakte | `output/charactersheet.html`, `charactersheet.css`, `sheet_workers.js`, `translation.json` |

`output/` wird ausschließlich durch den Build verändert.

## Dokumentation und Regeln

- Projektüberblick: `readme.md`
- Architekturvertrag: `docs/architecture.md`
- Agentenregeln: `AGENTS.md`, `docs/agent-guidelines.md`
- Refactoring-Epics: `docs/refactoring/README.md`
- lokale Regelwerke: `docs/Shadowrun 6D - *.txt`
- historische Dokumente: `docs/archive/`

## Änderung nach Schicht

| Änderung | Zuerst prüfen | Danach prüfen |
| --- | --- | --- |
| Feld/Layout | passendes HTML-Partial | CSS, i18n, Persistenzname |
| abgeleiteter Wert | passendes `compute/*.js` | Trigger in `core/register.js`, Roll-Verbraucher |
| Würfelpool | fachliche Roll-Definition/Compute | `probe.js`, `display.js`, Rolltemplate |
| Rolltemplate-Zeile | View-Modell in `display.js` | generische Slots und CSS |
| Regelkorrektur | lokales Regelwerk | UI -> Calculation -> Rolltemplate vollständig |
