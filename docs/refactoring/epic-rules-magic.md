# Epic: Rules Refactoring Magie

## Ziel

Magie-Kernwerte, Zauber, Beschwören, Astralkampf, Foki und Rituale gegen Grundregelwerk und `Arkane Kräfte` prüfen.

## Aktueller Stand

- Magie hat eine eigene Compute-Domäne und Roll-Definitionen.
- Zauber unterscheiden normale und Kampfzauber und zeigen Entzug, Widerstand, Angriffswert und Schaden als Kontext.
- Beschwören und Astralkampf besitzen eigene Ausgabeprofile.
- Berechnungskomponenten werden teilweise erst in der Roll-Pipeline ergänzt.

## Prüfungen

- Traditionsattribut und Entzugswiderstand
- Spruchzaubereipool und Entzugsmodifikatoren
- direkte und indirekte Kampfzauber, Widerstand, Angriffswert und Schaden
- Hochdrehen und Flächenanpassung
- Beschwören: Geistpool, Dienste, Entzug und Objektwiderstand
- Astralkampf: waffenlos, Waffenfokus, Verteidigung und Schadenswiderstand
- Foki, Metamagie und Rituale aus Grundregelwerk und `Arkane Kräfte`

## Architekturarbeit

- Zauberberechnung liefert Pool-, Entzugs-, Angriffs- und Schadenskomponenten getrennt
- Notizen bleiben Präsentationskontext, keine Berechnungsquelle
- gemeinsame Attribut-/Fertigkeitskomponenten aus dem Framework-Vertrag verwenden

## Akzeptanz

- normaler Zauber und beide Kampfzaubertypen sind automatisch testbar
- Entzug wird genau einmal berechnet und im passenden Infofenster erklärt
- Astral-Schadenswiderstand folgt der globalen Widerstandsregel
- Rolltemplate rekonstruiert keine Magieformel
