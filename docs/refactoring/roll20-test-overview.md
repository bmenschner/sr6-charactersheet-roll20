# Roll20-Testübersicht

Diese Liste begleitet die Refactoring-Epics. Automatische Tests ersetzen den Roll20-Sandbox-Test nicht.

Statusmarkierungen:

- `[ ]` manuell noch zu prüfen
- `[x]` manuell in Roll20 bestätigt

## Epic 1: Framework und Attribute

- [ ] Bestehenden Charakter öffnen: Attribut-Grundwerte, Modifikatoren und Gesamtwerte bleiben erhalten.
- [ ] Konstitution mit Basis `3`, Modifikator `2` würfeln: Pool `5`; Pool-Info zeigt Basis `3`, Modifikator `2`, Gesamtwert `5`.
- [ ] Dieselbe Probe mit Popup-Modifikator und `Attribut x2` würfeln: Reihenfolge und finaler Pool bleiben wie vor dem Refactoring.
- [ ] Attributspaar Erinnerungsvermögen würfeln: Pool entspricht Logik + Intuition.
- [ ] Heben/Tragen, Menschenkenntnis und Selbstbeherrschung jeweils einmal würfeln.
- [ ] Rolltemplate-Debug `Nein`: Attributsberechnung liegt im Pool-Infofenster.
- [ ] Rolltemplate-Debug `Ja`: Attributsberechnung erscheint vollständig und ohne doppelte Gruppe.
- [ ] Initiative würfeln: weiterhin spezifische Initiative-Ausgabe, keine Änderung durch die ausgelagerten Attribut-Definitionen.

## Noch folgende Epics

Die Testfälle für Core/Fertigkeiten, Kampf, Magie, Matrix, Rigging, Ausrüstung/Biographie, Rolltemplate und UI werden mit dem jeweiligen Epic ergänzt.
