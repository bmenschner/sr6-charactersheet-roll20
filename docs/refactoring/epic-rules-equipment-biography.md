# Epic: Rules Refactoring Ausrüstung und Biographie

Status: Aktive Pfade und einfache Stufenwürfe umgesetzt; optionale Erweiterungsregeln bleiben fachliche Folgearbeit.

## Ziel

Ausrüstung, Cyberware, Bioware, SINs, Lebensstile und Connections fachlich prüfen und aktive UI von ungenutzten Alt-Partials trennen.

## Aktueller Stand

- Ausrüstung, Cyberware und Bioware sind im Ausrüstung-Tab aktiv.
- SIN und Lebensstil sind im Biographie-Tab aktiv.
- gleichnamige Partials unter Ausrüstung existieren, sind aber nicht eingebunden.
- einfache Ausrüstungs- und SIN-Würfe verwenden das gemeinsame Rolltemplate.

## Prüfungen

- Ausrüstungswürfe mit Attributs-/Fertigkeitsbezug und Stufe
- Cyberware-/Biowarewerte, Essenz und aktive Modifikatoren
- gefälschte SIN-Stufen und Stufenwurf
- Connections: Einfluss und Loyalität
- Lebensstilwerte und aktive Datenquelle
- Notizen-Ausgabe nur für tatsächlich vorhandene Notizfelder
- relevante Erweiterungen aus `Bodyshop`, `Feuer Frei`, `Geschmeidige Geschäfte` und `Schattenkompendium`

## Architekturarbeit

- aktive und inaktive Partials eindeutig kennzeichnen oder nach Datenprüfung entfernen
- generische Ausrüstungsrolls nicht als Ersatz für fehlende Fachdefinitionen verwenden
- wiederverwendbare Notizdarstellung ohne tab-spezifische Kopien

## Umsetzung

- Ausrüstungsberechnung und Roll-Definition liegen unter `src/workers/domains/equipment/`.
- SIN-Stufenwurf und Definition liegen unter `src/workers/domains/biography/`.
- Ausrüstungswürfe berechnen den Pool aus Bezug und Stufe; `Stufe x2` verändert nur den Stufenanteil.
- SIN-Verifizierung würfelt ausschließlich die gespeicherte SIN-Stufe.
- Nicht eingebundene Doppel-Partials für SIN und Lebensstil im Ausrüstung-Tab wurden entfernt. Die aktiven Repeating-Sektionen und alle persistenten Feldnamen im Biographie-Tab bleiben unverändert.

## Offene Regelprüfung

Cyberware-, Bioware-, Lebensstil- und Connection-Einträge sind derzeit überwiegend Datenhaltung, keine automatisch berechneten Fachproben. Erweiterungsregeln aus `Bodyshop`, `Geschmeidige Geschäfte` und `Schattenkompendium` werden erst mit einer ausdrücklich modellierten UI- und Rollanforderung ergänzt.

## Akzeptanz

- aktive UI und Pfadkarte stimmen überein
- bestehende Repeating-Daten bleiben kompatibel
- Würfe zeigen Stufe und Bezug als getrennte Komponenten
- verwaiste UI wird erst nach bestätigter Datenkompatibilität entfernt
