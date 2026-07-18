# Agent Guidelines

`AGENTS.md` ist der verbindliche Kurzvertrag. Dieses Dokument beschreibt den praktischen Ablauf für Änderungen.

## 1. Orientierung

Vor jeder Änderung:

1. `git status --short` prüfen; fremde Änderungen nicht zurücksetzen.
2. nächstgelegene `AGENTS.override.md` lesen.
3. aktiven Pfad über `docs/path-map.md` bestimmen.
4. bestehendes Pattern und alle Aufrufer der betroffenen Funktion suchen.
5. Aufgabe als UI, Datenmodell, Calculation, Roll, i18n oder Build einordnen.

Bei Spielregeln zusätzlich das passende lokale Werk unter `docs/Shadowrun 6D - *.txt` prüfen.

## 2. Ablauf verfolgen

Für fachliche Änderungen immer vollständig verfolgen:

```text
HTML-Feld/Button
-> persistentes attr_* oder temporärer Popupwert
-> Domain-Calculation
-> Recompute/Definition/Probe
-> Calculation-Komponenten
-> display.js
-> sheet-sr6probe
```

Nicht an der ersten plausiblen Stelle patchen. Ein falsches Infofenster kann korrekte Source-Daten besitzen und erst bei Label-Transformation oder Dedupe verlieren.

## 3. Regelbefund formulieren

Trennen:

- **bestätigter Fehler:** Regeltext und Implementierung widersprechen sich eindeutig
- **Auslegungsfrage:** mehrere Lesarten sind möglich
- **Erweiterungsregel:** Regel stammt nicht aus dem Grundregelwerk
- **Architekturfehler:** Ergebnis kann stimmen, wird aber in der falschen Schicht rekonstruiert
- **Darstellungsfehler:** Berechnung stimmt, finale UI-/Templateausgabe nicht

Werk und Abschnitt/Seitenkontext nennen, keine langen Regelzitate übernehmen.

## 4. Kleinsten gemeinsamen Fix wählen

Bevorzugte Reihenfolge:

1. bestehendes Domain-/UI-Pattern wiederverwenden
2. Ursache im gemeinsamen Pfad korrigieren
3. kleinen Regressionstest ergänzen
4. nur notwendige Dateien ändern
5. generierten Output per Build aktualisieren

Nicht für einen einzelnen Tab kopieren, wenn Matrix und Rigging oder direkte und Kernwertwürfe denselben Mechanismus teilen.

## 5. UI-Änderungen

- kanonisches Control aus `docs/ui-patterns.md` verwenden
- keine persistente Feldsemantik beim Layoutumbau ändern
- neue Texte in `src/i18n/translation.json`
- leere und lange Werte prüfen
- Normal-/Editieransicht und schmale Breite prüfen
- `output/` nicht direkt editieren

## 6. Datenmodell

Vor einem neuen persistenten Feld festhalten:

```text
Default:
Leser:
Schreiber:
Trigger:
Fallback für bestehende Charaktere:
Repeating Section:
```

Vorhandene `attr_*`-/`repeating_*`-Namen nicht umbenennen. Ein aus der UI entferntes Feld nicht automatisch aus gespeicherten Daten löschen.

## 7. Calculation

- Formel in `src/workers/domains/<domain>/calculation.js`
- Gesamtwert plus echte benannte Komponenten liefern
- stabile `id`, `group` und `source` verwenden
- Gesamtwert nicht zusätzlich als Poolkomponente markieren
- Zustandsmodifikator und Schadenswiderstands-Ausnahmen prüfen
- manuelle Modifikatoren und Legacy-Fallbacks respektieren

Tests sollen konkrete Zahlen verwenden und sowohl Gesamtwert als auch relevante Komponenten prüfen.

## 8. Rolls und Popup

Prüffragen:

- wird eine spezifische Definition vor dem Fallback gefunden?
- welche persistenten Attribute werden geladen?
- welche Popupwerte wirken nur temporär?
- welche Werte sind Poolkomponenten, Kontext oder Ergebnis?
- gilt der Zustandsmodifikator?
- greifen Edge, Multiplikator und Schicksalswürfel in richtiger Reihenfolge?
- schreibt der Rollpfad versehentlich persistente Fachwerte?

Popupoptionen gehören in Definitionen/Popup-State, nicht in Domain-Recompute.

## 9. Rolltemplate-Infofenster

Bei fehlenden oder doppelten Details prüfen:

1. Row wurde erzeugt.
2. Row besitzt richtigen `groupKey`.
3. Row besitzt stabile `componentId`, wenn sie aus einer Calculation stammt.
4. Label-Transformation erhält die Bedeutung.
5. Dedupe entfernt nur dieselbe Komponente innerhalb derselben Gruppe.
6. Gruppe wird dem richtigen Pool-/Kontext-/Debugslot zugeordnet.
7. finales `output/charactersheet.html` enthält das Feld.

Debug und Infofenster sollen dieselbe Source-Gruppe konsumieren.

## 10. Repeating Sections

- null, eine und viele Rows unterstützen
- Row-ID nicht hart codieren
- Row-Präfix aus Event-/Rollkontext verwenden
- teilweise gefüllte alte Rows defensiv behandeln
- gezielt synchronisieren und keine unnötige globale Kaskade auslösen
- Add/Modify/Remove in Roll20 testen

## 11. Rücksetzen und Git

- niemals fremde Worktree-Änderungen verwerfen
- destructive Git-Kommandos nur nach eindeutiger Nutzeranweisung
- bei „zurück zu HEAD“ zuerst Scope und Status prüfen
- Commits fachlich klein halten
- generierten Output zusammen mit seinem Source-Change committen
- nicht behaupten, gepusht oder gemerged zu haben, wenn nur lokal committed wurde

## 12. Abschlussprüfung

Standard:

```bash
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

Danach Diff prüfen:

- nur angeforderter Scope
- keine unbeabsichtigten Feldnamenänderungen
- keine manuelle Output-Abweichung
- keine verwaisten Includes/Styles/Keys
- Doku nennt tatsächliche Pfade und Verhalten

Roll20 manuell anhand `docs/refactoring/roll20-test-overview.md` prüfen. Nicht ausgeführte Sandbox-Tests ausdrücklich nennen.
