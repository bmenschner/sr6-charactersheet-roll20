# UI-Patterns

Diese Patterns sind die kanonischen Bausteine des Roll20-Sheets. Neue UI verwendet vorhandenes Markup und vorhandene Klassen; Sondervarianten entstehen nur bei einer nachgewiesenen Roll20-Einschränkung.

| Zweck | Kanonisches Pattern | Referenz |
| --- | --- | --- |
| Zahlenwert ändern | `.sr6-number-stepper` mit Minus-/Plus-Action-Buttons | `src/html/partials/tabs/fertigkeiten/sections/00-attribute.html` |
| Berechneten Wert würfeln | `.sr6-charactersheet-field-input-with-dice` und `.sr6-charactersheet-field-dice-button` | `src/html/partials/tabs/matrix/sections/01-kernwerte.html` |
| Roll-Modifikator | `--roll-mod`, `.sr6-roll-mod-stepper`, Untertitel `Basis`/`Mod.` | `src/html/partials/tabs/kampf/sections/01-kernwerte.html` |
| Abschnitt editieren | `.sr6-editable-section-toggle` und `.sr6-editable-section-mode` | `src/html/partials/tabs/fertigkeiten/sections/00-attribute.html` |
| Zeile ein-/ausblenden | `.sr6-row-visibility-toggle` innerhalb einer editierbaren Section | `src/html/partials/tabs/fertigkeiten/sections/01-fertigkeiten.html` |
| Repeating-Eintrag | `.sr6-foundry-item` in bestehender `repeating_*`-Section | `src/html/partials/tabs/kampf/sections/02-fernkampf.html` |
| Notizen | `.sr6-charactersheet-mod-popup` mit `details`/`summary` | `src/html/partials/tabs/ausruestung/sections/01-ausruestung.html` |
| Binäre Auswahl | beschriftete Checkbox, keine textuelle Schaltfläche | `src/html/partials/tabs/kampf/sections/04-panzerung.html` |
| Optionsauswahl | natives `select` mit semantischen i18n-Keys | `src/html/partials/tabs/magie/sections/02-zauber.html` |

## Regeln

- Persistente Feldnamen und `repeating_*`-Namen werden beim Vereinheitlichen nicht geändert.
- Normal- und Editieransicht verwenden dieselben Inputs; CSS ändert nur Sichtbarkeit und Anordnung.
- Sichtbare statische Texte verwenden `data-i18n`; Optionswerte bleiben stabil, auch wenn ihre Anzeige übersetzt wird.
- Layoutregeln gehören in das bestehende semantisch passende CSS-Modul, nicht in `output/` und nicht ohne Roll20-Grund inline ins HTML.
- Alle HTML-Partials unter `src/html/` sind Teil des aktiven Include-Graphs. Historische Beispiele liegen ausschließlich unter `docs/archive/`.

## Pflichtprüfung

- Normalansicht und Editieransicht öffnen.
- Leere sowie vollständig befüllte Repeating-Zeilen prüfen.
- Desktopbreite und schmale Roll20-Sheetbreite prüfen.
- Stepper, Selects, Sichtbarkeit, Notiz-Popup und Rollbutton bedienen.
- Nach Neuladen kontrollieren, dass persistente Werte unverändert sind.
