# Epic: Rules Refactoring Rigging

Status: Kerndomäne umgesetzt; erweiterte Fahrzeugregeln aus `Vollgas` bleiben als Folgearbeit prüfbar.

## Ziel

Das Rigging-Konzept vor weiteren Einzelfixes vollständig gegen Grundregelwerk und `Vollgas` abgleichen. Fahrzeuge, Drohnen, Modi, Autosofts, Riggerkontrolle und Schwellenwerte werden als zusammenhängende Domäne behandelt.

## Aktueller Stand

- Fahrzeug-/Drohnenwerte liegen in Repeating Sections.
- Manuell/AR, hineingesprungen/VR, autonom und Agent besitzen unterschiedliche Poolquellen.
- Straße/Gelände-Handling, Fahrzeugzustand, Waffenwerte und Riggerkontrolle sind modelliert.
- frühere Einzelreparaturen haben gezeigt, dass Agentenstufe, Autosofts und Modus nicht ohne Gesamtmodell geändert werden sollten.

## Behobene Regel-Lücke

Die Rigging-Kernwerte unterscheiden nun die Verbindung:

- Kabel: `Intuition + Intuition + 2W6/3W6`
- WiFi: `Intuition + Datenverarbeitung + 2W6/3W6`
- AR: physische Initiative

Das neue Feld `attr_sr6_rigging_verbindung` ist rein ergänzend; bestehende Rigging-Felder bleiben unverändert.

## Prüfungen

- Initiative in AR, kabelgebundener VR und WiFi-VR
- jede Fahrzeugprobe je Modus
- klare Trennung von Agentenstufe, Pilot, Sensor und Autosofts
- Handling als Schwellenwert einschließlich Straße/Gelände
- Riggerkontrolle: Poolbonus, Schwellenwertsenkung und Edge-Quelle
- Angriffswert, Verteidigungswert, Zustandsmonitor und Schadenswiderstand
- Fahrzeugwaffen, Munition, Feuermodus und Reichweiten
- Programme, Zubehör, Agenten und Manöver
- zusätzliche Regeln aus `Vollgas`

## Architekturarbeit

- eine fachliche Tabelle für Probe x Modus x Komponenten
- UI-Dropdown und Roll-Definition lesen dieselbe Tabelle
- Berechnungsspur nennt Autosoft, Attribut/Fahrzeugwert und Modus getrennt
- Fahrzeugkontext nicht als Poolbestandteil markieren

## Umsetzung

- Berechnung und Roll-Definition liegen unter `src/workers/domains/rigging/`.
- Sheet-Synchronisierung und Rollausgabe verwenden dieselbe Funktion für Fahrzeugwerte und denselben Probe-Modus-Resolver.
- Autonome und Agenten-Proben ignorieren den Verletzungsmalus des Charakters; manuelle, Remote- und hineingesprungene Proben behalten ihn.
- Der Riggerkontrolle-Bonus gilt nur hineingesprungen; Handling zeigt zusätzlich die Schwellenwertsenkung.
- Automatische Tests decken Initiative, Fahrzeugattribute, Handling, alle autonomen Standardproben, Vergleichswerte, Zustandsmonitor und Zustandsmodifikator-Grenzen ab.

## Offene Regelprüfung

Die Zusatzregeln und Manöver aus `Vollgas` werden nicht automatisch aus dem Regeltext erzeugt. Programme, Zubehör und einzelne Manöver müssen in Roll20 weiterhin fachlich gegen ihren jeweiligen Regelabschnitt geprüft werden.

## Akzeptanz

- jede Probe ist für jeden unterstützten Modus testbar
- Änderung einer Quelle verändert nur die vorgesehenen Proben
- Rolltemplate zeigt die tatsächlich verwendete Autosoft-/Attributquelle
- bestehende Fahrzeugdaten bleiben erhalten
