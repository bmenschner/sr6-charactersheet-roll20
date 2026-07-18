# Epic: Rules Refactoring Ausrüstung und Biographie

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

## Akzeptanz

- aktive UI und Pfadkarte stimmen überein
- bestehende Repeating-Daten bleiben kompatibel
- Würfe zeigen Stufe und Bezug als getrennte Komponenten
- verwaiste UI wird erst nach bestätigter Datenkompatibilität entfernt
