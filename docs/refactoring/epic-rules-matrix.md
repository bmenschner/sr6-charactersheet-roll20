# Epic: Rules Refactoring Matrix

Status: Kernberechnung umgesetzt; vollständige Handlungskatalog-Prüfung in Roll20 ausstehend.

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

## Umsetzung

- Matrixberechnung und Roll-Definitionen liegen unter `src/workers/domains/matrix/`.
- ASDF-Basiswerte und Modifikatoren werden vor Initiative, Vergleichswerten und Handlungen einmal zu effektiven Werten zusammengeführt.
- Automatische Tests decken AR/VR-Quellen, Angriffswert, Verteidigungswert, Matrixverteidigung, beide Schadenswiderstände und eine Handlung mit wählbarer Verteidigung ab.
- Der Test stellt außerdem sicher, dass jeder aktive Matrixhandlungsschlüssel eine Regeldefinition besitzt.
- Matrix- und Biofeedback-Schadenswiderstand verwenden die globale Ausnahme vom Verletzungsmalus; Sichtbarkeit und Zugriff bleiben reine UI-Filter.

## Offene Regelprüfung

Der vollständige Katalog aus Grundregelwerk und `Auswurfschock` muss wegen handlungsspezifischer Sondertexte weiterhin in Roll20 zeilenweise geprüft werden. Die automatische Abdeckung bestätigt Vollständigkeit und Rechenstruktur, ersetzt aber nicht die fachliche Prüfung jedes Sonderfalls.
