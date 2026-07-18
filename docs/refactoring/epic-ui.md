# Epic: UI, Patterns und i18n

## Ziel

Das Sheet erhält eine homogene Oberfläche aus vorhandenen Patterns. Dieses Epic ändert keine Regeln und keine persistente Feldsemantik.

## Befund

- gemeinsame Stepper-, Dice-Button-, Editier-, Sichtbarkeits- und Notizpatterns existieren
- große statische Bereiche enthalten wiederholtes Markup
- einige sichtbare Worker-/Template-Texte sind hart codiert
- nicht jedes Select/Label nutzt i18n vollständig
- inaktive Partials können bei Ticketarbeit mit aktiver UI verwechselt werden
- Roll20 erzwingt an einigen Stellen ungewöhnliche CSS-/HTML-Lösungen; moderne Browserpatterns sind nicht automatisch kompatibel

## Scope

- Inventar vorhandener UI-Patterns mit einem kanonischen Beispiel je Control
- Duplikate nur bei konkreter Änderung auf das gemeinsame Pattern umstellen
- sichtbare Texte über semantische i18n-Keys führen
- Editier- und Normalansicht je Repeating Section vereinheitlichen
- responsive Breiten und Überlappungen in den aktiven Tabs prüfen
- inaktive Partials eindeutig dokumentieren

## Nicht enthalten

- globales Redesign
- JavaScript-DOM-Framework
- Umbenennung persistenter Felder
- Abstraktion statischer Roll20-Strukturen ohne messbaren Wartungsgewinn

## Akzeptanz

- gleiche Controls sehen tabübergreifend gleich aus
- neue sichtbare Texte besitzen i18n-Keys
- Normal-/Editieransicht bewahren Daten und Rollbuttons
- Desktop- und schmale Roll20-Ansicht überlappen nicht
- UI-Änderungen verändern keine Calculation
