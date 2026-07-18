# Epic: Rules Refactoring Kampf

Status: umgesetzt; Roll20-Sandbox-Prüfung ausstehend.

## Ziel

Kampf-Kernwerte, Waffenwürfe, Verteidigung, Schadenswiderstand und Panzerung domänenweit gegen Grundregelwerk und verwendete Erweiterungen prüfen.

## Aktueller Stand

- Kampf besitzt eigene Compute- und Roll-Definitionen.
- Direkte Waffenwürfe und Kernwertwürfe teilen bereits viele Werte, aber ihre Quellen müssen dauerhaft identisch bleiben.
- Angriffswert, Schadenswert, Munition und Feuermodus werden als Rolltemplate-Kontext dargestellt.
- Verteidigungswert und Schadenswiderstand sind getrennte Größen.

## Behobener Fehler

Die frühere UI bezeichnete eine vollständig addierte Panzerungsrolle nur als „Sekundäre Panzerung“. Sie wird jetzt ausdrücklich als kumulative Zusatzpanzerung bezeichnet. Normale Panzerung gehört weiterhin ausschließlich in den Primär-Slot; Helm und Schild besitzen eigene kumulative Rollen. Die persistenten Feldnamen und bestehende Auswahlen bleiben erhalten.

## Prüfungen

- Fernkampf- und Nahkampfpool inklusive Attribut, Fertigkeit, Spezialisierung/Expertise
- Projektilwaffen über den gemeinsamen Fernkampfangriff
- Feuermodi: Schusszahl, Angriffswert- und Schadensmodifikatoren
- Munitionseffekte und Schadenstyp
- physische Verteidigung und Schadenswiderstand
- Panzerungsrollen Primär/Sekundär/Helm/Schild und regelkonforme Stapelung
- Angriffswert- und Verteidigungswertvergleich für Edge

## Architekturarbeit

- ausgewählte Waffe als eindeutige Quelle für Kernwert- und Direktwurf
- fachliche Kampfberechnung aus `domains/combat/calculation.js` auch für die Berechnungsspur verwenden
- keine labelbasierte Rekonstruktion von Schaden und Angriffswert in `display.js`

## Akzeptanz

- gleicher Kontext erzeugt bei Kernwert- und Direktwurf denselben Pool
- Schaden und Angriffswert sind mit benannten Komponenten testbar
- Schadenswiderstand folgt der globalen Ausnahme für Verletzungsmali
- Rolltemplate enthält nur tatsächlich verwendete Waffenwerte

## Umsetzung

- Kampfberechnung und Roll-Definitionen liegen unter `src/workers/domains/combat/`.
- Kernwert- und Direktwurf verwenden dieselbe Erkennung für Fernkampf-Feuermodi und Nahkampf-Angriffswerte.
- Feuermodi EM, HM, SM Eng, SM Breit und AM sind als reine, getestete Calculation-Regel verfügbar.
- Der persistente Sekundär-Slot bleibt kompatibel, wird aber als `Zusatzpanzerung (kumulativ)` ausgewiesen. Dadurch ist klar, dass normale Panzerung nicht gestapelt werden darf.
- Schadenswiderstand verwendet die in Epic 2 eingeführte Ausnahme vom Verletzungsmalus.

## Offene Regelgrenze

Der endgültige Waffenschaden benötigt Nettoerfolge aus Angriffs- und Verteidigungsprobe. Das Sheet zeigt derzeit weiterhin den bestehenden vorläufigen Wert aus eigenen Erfolgen, weil beide Würfe in getrennten Roll20-Chataktionen stattfinden. Eine regelkonforme Zusammenführung benötigt einen eigenen Ablauf und wird nicht still in diesem Struktur-Epic umgedeutet.
