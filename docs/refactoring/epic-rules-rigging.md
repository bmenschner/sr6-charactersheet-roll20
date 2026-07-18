# Epic: Rules Refactoring Rigging

## Ziel

Das Rigging-Konzept vor weiteren Einzelfixes vollständig gegen Grundregelwerk und `Vollgas` abgleichen. Fahrzeuge, Drohnen, Modi, Autosofts, Riggerkontrolle und Schwellenwerte werden als zusammenhängende Domäne behandelt.

## Aktueller Stand

- Fahrzeug-/Drohnenwerte liegen in Repeating Sections.
- Manuell/AR, hineingesprungen/VR, autonom und Agent besitzen unterschiedliche Poolquellen.
- Straße/Gelände-Handling, Fahrzeugzustand, Waffenwerte und Riggerkontrolle sind modelliert.
- frühere Einzelreparaturen haben gezeigt, dass Agentenstufe, Autosofts und Modus nicht ohne Gesamtmodell geändert werden sollten.

## Bestätigte Regel-Lücke

Die Rigging-Kernwerte berechnen VR-Initiative immer als `Intuition + Datenverarbeitung + 2W6/3W6`. Das entspricht der WiFi-Variante. Das Grundregelwerk nennt für kabelgebundenes Hineinspringen dagegen `Intuition + Intuition + 2W6/3W6`. Die UI besitzt aktuell keine Verbindungsart und kann beide Fälle daher nicht korrekt unterscheiden.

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

## Akzeptanz

- jede Probe ist für jeden unterstützten Modus testbar
- Änderung einer Quelle verändert nur die vorgesehenen Proben
- Rolltemplate zeigt die tatsächlich verwendete Autosoft-/Attributquelle
- bestehende Fahrzeugdaten bleiben erhalten
