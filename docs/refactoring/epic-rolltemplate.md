# Epic: Rolltemplate und Roll-Popup

## Ziel

`sheet-sr6probe` bleibt das einzige gemeinsame Basistemplate. Fachdomänen liefern ein neutrales View-Modell; Template und Display enthalten keine Regelberechnung.

## Befund

- das Basistemplate ist generisch, besitzt aber feste Mengen an Context-, Info- und Würfelslots
- `display.js` gruppiert Daten teilweise über Listen menschenlesbarer Labels
- Label-Transformation und Deduplizierung können korrekte Komponenten verschlucken
- `probe.js` und `display.js` enthalten viele fachliche Sonderpfade
- das Roll-Popup wiederholt Felder und Optionen in zahlreichen statischen Slots
- Inline-Stile im Rolltemplate dienen teilweise der Roll20-Chat-Kompatibilität und dürfen nicht pauschal entfernt werden

## Scope

- neutrales View-Modell für Subject, Pool, Ergebnis, Context Rows, Info Groups und Debug Groups
- typisierte Gruppen-IDs statt Gruppierung über sichtbare Labels
- vollständige Pipeline-Tests: Row-Erzeugung, Transformation, Dedupe und finales Templatefeld
- spezifische Presentation Profiles ohne fachliche Neuberechnung
- Popup-Slots nur dort vereinfachen, wo Roll20-Kompatibilität nachgewiesen bleibt

## Vorgehen

1. einen Rolltyp mit Test auf typisierte Gruppen umstellen
2. Fachdomänen nacheinander migrieren
3. alten Labelpfad nach letzter Nutzung entfernen
4. feste Slotgrenzen dokumentieren und nur bei realem Bedarf erweitern

## Akzeptanz

- gleiche Eingabedaten erzeugen deterministische Templatefelder
- keine Berechnungskomponente verschwindet durch Label-Deduplizierung
- Debug `Ja` und Info-Icons verwenden dieselbe Datenquelle
- Würfelchips, Edge und Schicksalswürfel bleiben regressionsgetestet
- keine neue Template-Engine oder Dependency
