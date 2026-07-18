# Epic: Rules Refactoring Matrix

## Ziel

Persona-Kernwerte, Matrixhandlungen, Verteidigung, Schaden, Geräte, Programme und Initiative gegen Grundregelwerk und `Auswurfschock` prüfen.

## Aktueller Stand

- aktive Persona-Werte und Geräte-Inventar sind getrennt modelliert
- Matrixhandlungen sind als große statische Liste mit Zugriffsstufen hinterlegt
- Proben- und Verteidigungsformeln werden aus einer zentralen Handlungsliste aufgelöst
- Matrixwerte werden in Rolltemplate-Gruppen für Attribut, Fertigkeit, Firewall und Verteidigungswert dargestellt

## Prüfungen

- Quellen und Modifikatoren für Angriff, Schleicher, Datenverarbeitung und Firewall
- AR-, kalte VR- und heiße VR-Initiative
- Angriffswert und Verteidigungswert
- Matrix Verteidigung, Matrix Schadenswiderstand und Biofeedback
- jede Matrixhandlung: Probe, Verteidigung, Zugriffsstufe und Sonderregeln
- Cyberbuchse/Kommlink, Cyberdeck, Programme und Programmslots
- Resonanz, komplexe Formen und Sprites
- Erweiterungsregeln aus `Auswurfschock`

## Architekturarbeit

- Handlungskatalog als gemeinsame Quelle für UI und Calculation statt paralleler manueller Daten
- Komponenten von Proben- und Verteidigungswert getrennt typisieren
- keine globale Deduplizierung anhand verkürzter Labels
- spezifische Definitionsabdeckung statt stiller Fallbacks

## Akzeptanz

- jede aktive Matrixhandlung hat einen geprüften Regel- und Rolltest
- Pool- und Verteidigungswert-Info zeigen alle verwendeten Komponenten genau einmal
- Handlungszugriff und Sichtbarkeit verändern keine Berechnung
- Matrix-Schadenswiderstand folgt der globalen Widerstandsregel
