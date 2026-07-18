# Epic: Rolltemplate und Roll-Popup

Status: Pipeline stabilisiert; Roll20-Sandbox-Test ausstehend.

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

## Umsetzung

- Info- und Debuggruppen behalten eine stabile Gruppen-ID bis zum Templatefeld.
- Explizite Gruppen-Aliase fassen fachlich identische Gruppen zusammen; sichtbare Überschriften dienen nicht mehr als Identität.
- Komponenten-Gruppen (`component:*`) werden als gemeinsame `formula`-Gruppe ausgegeben.
- Debug- und Info-Deduplizierung sind voneinander getrennt.
- Innerhalb einer Gruppe identifiziert `componentId` eine Berechnungskomponente; ohne ID wird nur ein identischer finaler Eintrag entfernt.
- `rolls/dice.js` ist der gemeinsame Einstieg für Pool, Würfel, Edge-Auswirkungen, Schicksalswürfel und Patzer.
- Ein Node-Test prüft Gruppierung, Label-Transformation, Deduplizierung, finale Info-/Debug-Templatefelder sowie Würfelton, Schicksalswürfel, Explosionen und das 20-Würfel-Limit.

## Roll20-Slotgrenzen

- 9 sichtbare Kontextzeilen
- 2 Info-Gruppen je Kontextzeile
- 5 Gruppen im Pool-Infofenster
- 8 Debug-Gruppen; weitere Gruppen werden im achten Slot zusammengeführt
- 20 sichtbare Würfelchips; Schicksalswürfel am Ende haben Vorrang

Diese Grenzen gehören zur Roll20-kompatiblen Template-Struktur. Sie werden nur erweitert, wenn ein konkreter Wurf Daten verliert; eine dynamische Template-Engine wird nicht eingeführt.

## Akzeptanz

- gleiche Eingabedaten erzeugen deterministische Templatefelder
- keine Berechnungskomponente verschwindet durch Label-Deduplizierung
- Debug `Ja` und Info-Icons verwenden dieselbe Datenquelle
- Würfelchips, Edge und Schicksalswürfel bleiben regressionsgetestet
- keine neue Template-Engine oder Dependency
