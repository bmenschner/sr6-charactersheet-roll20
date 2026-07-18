# Epic: Rules Refactoring Kampf

## Ziel

Kampf-Kernwerte, Waffenwürfe, Verteidigung, Schadenswiderstand und Panzerung domänenweit gegen Grundregelwerk und verwendete Erweiterungen prüfen.

## Aktueller Stand

- Kampf besitzt eigene Compute- und Roll-Definitionen.
- Direkte Waffenwürfe und Kernwertwürfe teilen bereits viele Werte, aber ihre Quellen müssen dauerhaft identisch bleiben.
- Angriffswert, Schadenswert, Munition und Feuermodus werden als Rolltemplate-Kontext dargestellt.
- Verteidigungswert und Schadenswiderstand sind getrennte Größen.

## Bestätigter Fehler

`compute/combat.js` addiert primäre Panzerung, frei wählbare sekundäre Panzerung, Helm und Schild. Die UI beschränkt „Sekundäre Panzerung“ nicht auf ausdrücklich kumulative Zusatzpanzerung. Das Grundregelwerk sagt dagegen, dass der Verteidigungswertbonus normaler Panzerung im Regelfall nicht kumulativ ist. Vor einem Fix müssen zulässige Zusatzkategorien definiert werden; vorhandene gespeicherte Rollen dürfen dabei nicht verloren gehen.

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
- fachliche Kampfberechnung aus `compute/combat.js` auch für die Berechnungsspur verwenden
- keine labelbasierte Rekonstruktion von Schaden und Angriffswert in `display.js`

## Akzeptanz

- gleicher Kontext erzeugt bei Kernwert- und Direktwurf denselben Pool
- Schaden und Angriffswert sind mit benannten Komponenten testbar
- Schadenswiderstand folgt der globalen Ausnahme für Verletzungsmali
- Rolltemplate enthält nur tatsächlich verwendete Waffenwerte
