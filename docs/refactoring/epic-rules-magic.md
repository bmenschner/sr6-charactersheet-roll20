# Epic: Rules Refactoring Magie

Status: umgesetzt; Roll20-Sandbox-Prüfung ausstehend.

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

## Umsetzung

- Magieberechnung und Roll-Definitionen liegen unter `src/workers/domains/magic/`.
- Zauberentzug, direkter/indirekter Kampfzauberschaden und Beschwörungsergebnis sind reine, automatisch getestete Calculation-Funktionen.
- Beschwören liefert Nettoerfolge, Dienste, Entzug, verbleibenden Entzugsschaden und Schadenstyp aus einer gemeinsamen Berechnung.
- Astralkampf-Pools und Entzugswiderstand wurden gegen die Tabellen und Abschnitte des Grundregelwerks bestätigt.
- Astraler Schadenswiderstand verwendet die globale Ausnahme vom Verletzungsmalus.

## Offene Regelgrenze

Kampfzauberschaden benötigt die Nettoerfolge nach der gegnerischen Verteidigungsprobe. Das aktuelle Roll20-Verfahren kennt beim Zauberwurf nur die eigenen Erfolge. Die Calculation-Funktion erwartet fachlich Nettoerfolge; der bestehende Chatablauf übergibt bis zu einem eigenen vergleichenden Wurfablauf weiterhin die eigenen Erfolge als vorläufigen Wert.
