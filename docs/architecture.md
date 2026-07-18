# Architektur

## Laufzeitumgebung

Das Projekt erzeugt ein Roll20 Character Sheet aus statischem HTML, CSS, einer flachen deutschen Übersetzung und Sheet Workern. Roll20 stellt die Laufzeit bereit:

- Charakterwerte werden über `attr_*` gespeichert.
- Action- und Rollbuttons lösen `act_*`-/`roll_*`-Events aus.
- Repeating Sections verwenden stabile `repeating_*`-Namen.
- Sheet Worker haben keinen DOM-Zugriff und kommunizieren über Roll20-APIs wie `getAttrs`, `setAttrs`, `getSectionIDs`, `startRoll` und `finishRoll`.
- Das Rolltemplate wird im Roll20-Chat gerendert.

## Architekturfluss

```text
UI -> Calculation -> Rolltemplate
```

### UI

Quellen:

```text
src/html/
src/css/
src/i18n/
```

Die UI besitzt persistente Eingaben, berechnete Readonly-Werte, Action-Buttons und temporäre Popupfelder. Sie darf eine Regel beschreiben, aber nicht parallel zur Calculation neu berechnen.

### Calculation

Der gemeinsame Vertrag liegt in:

```text
src/workers/framework/calculation.js
src/workers/framework/calculation-trace.js
```

Ein Calculation-Ergebnis enthält:

```text
id          stabile Berechnungs-ID
total       fachlicher Gesamtwert
components  benannte Komponenten mit ID, Gruppe, Wert, Rolle und Quelle
context     optionaler fachlicher Kontext
```

Fachliche Quellen liegen vertikal nach Domäne:

```text
src/workers/domains/<domain>/calculation.js
src/workers/domains/<domain>/rolls.js
```

`calculation.js` besitzt Formeln und Komponenten. `rolls.js` beschreibt Roll-Intent, Popupoptionen und Zuordnung zum gemeinsamen Rollmodell.

Der Zustandsmonitor bleibt als domänenübergreifende Berechnung unter `src/workers/compute/header-monitor.js`.

### Rolltemplate

Gemeinsame Pipeline:

```text
HTML-Button
  -> rolls/popup.js
  -> rolls/definition-resolver.js
  -> rolls/context.js
  -> rolls/probe.js
  -> rolls/dice.js
  -> rolls/display.js
  -> sheet-sr6probe
```

- `popup.js` sammelt temporäre Wurfoptionen.
- `definition-resolver.js` wählt eine spezifische Definition vor dem Fallback.
- `context.js` lädt benötigte persistente Werte.
- `probe.js` orchestriert Domain-Ergebnis, Popupmodifikatoren und Kontextzeilen.
- `dice.js` berechnet finalen Pool, Würfel, Erfolge, Patzer, Edge-Effekte und Schicksalswürfel.
- `display.js` gruppiert typisierte Rows und schreibt Templatefelder.
- `rolltemplate-sr6probe.html` stellt nur das gelieferte View-Modell dar.

## Domain-Struktur

| Domäne | Calculation | Rolls |
| --- | --- | --- |
| Attribute | `domains/attributes/calculation.js` | `domains/attributes/rolls.js` |
| Fertigkeiten | `domains/skills/calculation.js` | `domains/skills/rolls.js` |
| Kampf | `domains/combat/calculation.js` | `domains/combat/rolls.js` |
| Magie | `domains/magic/calculation.js` | `domains/magic/rolls.js` |
| Matrix | `domains/matrix/calculation.js` | `domains/matrix/rolls.js` |
| Rigging | `domains/rigging/calculation.js` | `domains/rigging/rolls.js` |
| Ausrüstung | `domains/equipment/calculation.js` | `domains/equipment/rolls.js` |
| Biographie/SIN | `domains/biography/calculation.js` | `domains/biography/rolls.js` |

Die Pfade sind relativ zu `src/workers/`.

## Persistente Berechnung

`src/workers/core/register.js` registriert Sheet-Events. `recomputeAll` liest die benötigten Attribute, ruft Domain-Calculations in definierter Reihenfolge auf und schreibt Updates gesammelt mit `setAttrsSilent`.

Reihenfolge:

1. Attribute
2. Fertigkeiten
3. Matrix
4. Kampf
5. Zustandsmonitor/Header
6. Magie
7. Rigging

Repeating-Domänen besitzen zusätzliche gezielte Synchronisierungen für Fertigkeiten, Panzerung, Primärwaffen und Fahrzeuge. Listener müssen idempotent bleiben und dürfen keine Chat-Rolls auslösen.

## Roll-Definitionen

Die Registry in `src/workers/rolls/definitions/registry.js` setzt die Definitionen zusammen. Die Reihenfolge ist Teil des Verhaltens: spezifische Domain-Definitionen stehen vor `fallback.js`.

Die Laufzeitvalidierung prüft Struktur und doppelte IDs. Automatische Domain-Tests sichern die wichtigsten Formeln und spezifischen Rollpfade.

## Rolltemplate-View-Modell

Das Basistemplate kennt neutrale Felder:

- Header und Subject
- Pool und Ergebnis
- Würfelchips
- Edge-Aktion
- Kontextzeilen
- Info-Gruppen
- Debug-Gruppen

Stabile `groupKey`- und `componentId`-Werte identifizieren Berechnungsgruppen. Sichtbare Überschriften sind Darstellung, nicht Identität. Explizite Aliase führen fachlich gleiche Gruppen zusammen.

Roll20-bedingte feste Grenzen:

- 9 Kontextzeilen
- 2 Info-Gruppen je Kontextzeile
- 5 Pool-Info-Gruppen
- 8 Debug-Gruppen
- 20 sichtbare Würfelchips

Diese Grenzen werden nur bei einem konkreten Datenverlust erweitert.

## HTML und CSS

`src/html/charactersheet.html` ist der HTML-Entry. Alle 111 aktuell gebauten HTML-/Worker-Includes sind von dort erreichbar; es gibt keine inaktiven HTML-Source-Partials.

Tabs liegen unter `src/html/partials/tabs/<tab>/`. Runtime-Markup enthält nur Roll-Popup und Rolltemplate.

CSS wird gemäß `src/css/modules/manifest.json` gebündelt. Gemeinsame Controls bleiben in Shared-Modulen; echte Tab-Sonderfälle liegen unter `src/css/modules/tabs/<tab>/index.css`. Kanonische Controls stehen in `docs/ui-patterns.md`.

## i18n

`src/i18n/translation.json` ist die flache deutsche Roll20-Übersetzungsquelle. HTML referenziert Keys über `data-i18n` und `data-i18n-title`. Ein Node-Test stellt sicher, dass alle statischen Referenzen existieren.

Es gibt keinen eigenen Browser-Sprachumschalter. Weitere Sprachen erfordern eigene vollständige Roll20-Übersetzungsdateien; sie werden nicht durch unvollständige Runtime-Dictionaries simuliert.

## Build

`npm run build`:

1. prüft HTML-/Worker-Includes
2. prüft CSS-Manifest und Moduldateien
3. löst HTML-Includes auf
4. bündelt CSS in Manifest-Reihenfolge
5. bündelt Sheet Worker
6. schreibt die flache Roll20-Übersetzung
7. kopiert Bildassets

Build-Output unter `output/` ist abgeleitet und wird nie manuell geändert.

## Tests

`npm test` führt kleine Node-Tests ohne zusätzliche Testdependency aus. Abgedeckt sind:

- Calculation-Vertrag und Trace
- Attribute/Fertigkeiten
- Kampf
- Magie
- Matrix
- Rigging
- Ausrüstung/Biographie
- i18n-Referenzen
- Rolltemplate-Gruppierung und Würfeldarstellung

Die Roll20-Sandbox bleibt für Layout, Persistenz, Repeating Sections, Popup, Chat-Rendering und Plattformverhalten erforderlich.

## Bewusste Kompatibilitätsgrenzen

- `probe.js` bleibt die zentrale Orchestrierung für fachliche Sonderergebnisse; Formeln sollen dort nur konsumiert, nicht parallel erfunden werden.
- `display.js` besitzt einen Label-Fallback für historische Rows. Neue und migrierte Berechnungskomponenten verwenden typisierte IDs.
- Popup und Rolltemplate verwenden feste statische Slots, weil Roll20 keine beliebige dynamische Template-Engine bereitstellt.
- Persistente Altattribute werden nicht allein wegen fehlender aktueller UI gelöscht.
