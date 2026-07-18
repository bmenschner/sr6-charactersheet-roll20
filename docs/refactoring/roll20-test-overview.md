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

## Epic 2: Core und Fertigkeiten

- [ ] Fertigkeit mit Basis `3`, Modifikator `2` würfeln: Fertigkeitsberechnung zeigt `3 + 2 = 5` genau einmal.
- [ ] Fertigkeitswurf mit Spezialisierung: Bonus `+2` wird genau einmal auf den Pool addiert.
- [ ] Fertigkeitswurf mit Expertise: Bonus `+3` wird genau einmal auf den Pool addiert.
- [ ] Sprachfertigkeit `Fortgeschritten (+2)`: Pool-Rechnung enthält den Sprachbonus `+2`.
- [ ] Sprachfertigkeit `Experte (+3)`: Pool-Rechnung enthält den Sprachbonus `+3`.
- [ ] Normale Probe bei Zustandsmodifikator `-2`: Pool wird um `2` reduziert und die Pool-Info nennt den Zustandsmodifikator.
- [ ] Körperlicher Schadenswiderstand bei Zustandsmodifikator `-2`: Pool bleibt unverändert; keine Zustandsmodifikator-Zeile.
- [ ] Astraler Schadenswiderstand bei Zustandsmodifikator `-2`: Pool bleibt unverändert.
- [ ] Matrix- und Biofeedback-Schadenswiderstand bei Zustandsmodifikator `-2`: Pools bleiben unverändert.
- [ ] Dieselben Matrix-/Biofeedback-Proben im Rigging-Tab: Pools bleiben unverändert.
- [ ] Fahrzeugprobe `Schadenswiderstand` bei Zustandsmodifikator `-2`: Pool bleibt unverändert.
- [ ] Popup-Modifikator, Edge-Poolbonus und `x2`: alle Additionen erfolgen vor dem Multiplikator.

## Epic 3: Kampf

- [ ] Primäre Fernkampfwaffe direkt und über Kampf-Kernwert bei gleicher Reichweite würfeln: Pool, Angriffswert, Schaden, Munition und Modus stimmen überein.
- [ ] Primäre Nahkampfwaffe direkt und über Kampf-Kernwert würfeln: Pool und Angriffswert stimmen überein.
- [ ] Fernkampf EM/HM/SM Eng/SM Breit/AM: Angriffswert-, Schadens- und Schussmodifikatoren entsprechen der Info-Ausgabe.
- [ ] Projektilwaffe verwendet Geschicklichkeit + Athletik und passende Spezialisierung/Expertise genau einmal.
- [ ] Nahkampf mit Geschicklichkeit und Stärke jeweils prüfen; Angriffswert folgt dem Waffentyp.
- [ ] Waffenloser Kampf: Angriffswert und Schadenstyp prüfen.
- [ ] Verteidigung Physisch: Pool = Reaktion + Intuition.
- [ ] Schadenswiderstand Physisch: Pool = Konstitution und ignoriert Verletzungsmalus.
- [ ] Zwei normale Panzerungen: nur eine als Primär wählen; nicht kumulativ addieren.
- [ ] Helm, Schild oder ausdrücklich kumulative Zusatzpanzerung: Verteidigungswert erhöht sich und Info nennt jede Quelle.
- [ ] Debug `Ja`: Kampfgruppen sind vollständig, ohne doppelte Spezialisierungs- oder Angriffswertkomponenten.

## Epic 4: Magie

- [ ] Normaler Zauber: Pool = Hexerei + Magie; keine Kampfzeilen im Haupttemplate.
- [ ] Entzug: Basis, Fläche Vergrößern, Hochdrehen und Modifikator werden genau einmal addiert.
- [ ] Entzugswiderstand: Pool = Willenskraft + gewähltes Traditionsattribut.
- [ ] Direkter Kampfzauber: Widerstand `Willenskraft + Intuition`; Schaden zeigt Erfolge/Nettoerfolge plus Hochdrehen.
- [ ] Indirekter Kampfzauber bei Magie `5`: Grundschaden `3` plus Erfolge/Nettoerfolge plus Hochdrehen.
- [ ] Kampfzauber-Angriffswert: Magie + Traditionsattribut + Modifikator.
- [ ] Beschwören Kraftstufe `4`: Geist würfelt `8` Würfel; Dienste entsprechen positiven Nettoerfolgen.
- [ ] Beschwörungsentzug: Erfolge des Geistes, Entzugswiderstand und verbleibender Schaden stimmen.
- [ ] Astralkampf waffenlos: Pool = Astral + Willenskraft.
- [ ] Waffenfokus: Pool = Nahkampf + Willenskraft.
- [ ] Astrale Verteidigung: Logik + Intuition; astraler Schadenswiderstand: Willenskraft ohne Verletzungsmalus.
- [ ] Zaubernotiz erscheint nur im Notiz-Infofenster.

## Epic 5: Matrix

- [ ] AR-Initiative entspricht physischer Initiative inklusive W6.
- [ ] VR Kalt/Heiß: Basis = Intuition + Datenverarbeitung; W6 = 2/3 plus VR-Bonuswürfel.
- [ ] Angriffswert = Angriff + Schleicher + Modifikator.
- [ ] Verteidigungswert = Datenverarbeitung + Firewall + Modifikator; Info zeigt beide Werte genau einmal.
- [ ] Matrix Verteidigung = Intuition + Firewall; Pool-Info enthält Attributs- und Firewallberechnung.
- [ ] Matrix Schadenswiderstand = Firewall; Biofeedback = Willenskraft; beide ignorieren Verletzungsmalus.
- [ ] Matrixhandlung `Ausstöpseln`: Probenwurf und separater Verteidigungswurf verwenden ihre jeweils angezeigte Formel.
- [ ] Verteidigung `Firewall x2`: Multiplikator und Gesamtwert erscheinen genau einmal.
- [ ] Handlung ohne Verteidigungsprobe: kein leerer Wert und kein Rollbutton.
- [ ] Zugriff Gast/User/Admin und Sichtbarkeit ändern nur die Liste, nicht gespeicherte Formeln oder Pools.
- [ ] Brillante Heuristik addiert Datenverarbeitung einmal und erscheint als Popup-Quelle.
- [ ] Je eine legale, illegale, Grundregelwerk- und Auswurfschock-Handlung fachlich gegen Regeltext prüfen.

## Epic 6: Rigging

- [ ] AR-Initiative entspricht der physischen Initiative; VR-Modifikatorfelder verändern AR nicht.
- [ ] VR Kalt/Heiß per Kabel: Basis = Intuition + Intuition; W6 = 2/3 plus W6-Modifikator.
- [ ] VR Kalt/Heiß per WiFi: Basis = Intuition + Datenverarbeitung; W6 = 2/3 plus W6-Modifikator.
- [ ] Manuell/Remote: Handling und Fahrzeug als Waffe = Steuern + Reaktion.
- [ ] Hineingesprungen: Handling/Fahrzeug als Waffe/Verteidigung = Steuern + Intuition + Riggerkontrolle.
- [ ] Hineingesprungene Fahrzeugwaffe = Mechanik + Logik + Riggerkontrolle; Geschütze-Bonus wird genau einmal verwendet.
- [ ] Autonom: Handling = Manövrieren + Pilot, Waffe = Zielerfassung + Sensor, Verteidigung = Ausweichen + Pilot, Heimlichkeit = Stealth + Pilot, Wahrnehmung = Clearsight + Sensor.
- [ ] Agent: bestehende Agentenstufe-Formeln bleiben erhalten und werden im Pool-Infofenster als eigene Quelle ausgewiesen.
- [ ] Verletzungsmalus verändert manuelle/Remote/hineingesprungene Pools, aber keine autonomen oder Agenten-Pools.
- [ ] Straßen-/Geländehandling wählt nur den passenden Basiswert; Riggerkontrolle senkt den sichtbaren effektiven Schwellenwert.
- [ ] Angriffswert, Verteidigungswert und Zustandsmonitor entsprechen Modus und Fahrzeugwerten.
- [ ] Fahrzeug-Schadenswiderstand = Rumpf und ignoriert Verletzungsmalus.
- [ ] Fahrzeugwaffe zeigt Waffe, Munition, Feuermodus, Reichweite, Angriffswert und Schaden nachvollziehbar.
- [ ] Programme, Zubehör, Agenten und Manöver speichern bestehende Daten unverändert.

## Epic 7: Ausrüstung und Biographie

- [ ] Ausrüstungswurf ohne Bezug: Pool entspricht der Stufe; Notiz erscheint im Notiz-Infofenster.
- [ ] Ausrüstungswurf mit Attributsbezug: Pool = Attributgesamtwert + Stufe; Attributsberechnung und Stufe erscheinen getrennt.
- [ ] Ausrüstungswurf mit Fertigkeitsbezug: Pool = Fertigkeitsgesamtwert + Stufe; Fertigkeitsberechnung und Stufe erscheinen getrennt.
- [ ] Popup `Stufe x2`: nur der Stufenanteil wird verdoppelt; Bezugswert bleibt einmal enthalten.
- [ ] SIN-Stufenwurf: Pool entspricht ausschließlich der SIN-Stufe; Name, Erfolge, Würfeldetails und Edge werden angezeigt.
- [ ] Bestehende Ausrüstung-, Cyberware-, Bioware-, SIN-, Lebensstil- und Connection-Einträge bleiben nach Öffnen/Speichern unverändert.
- [ ] SIN und Lebensstil erscheinen nur im Biographie-Tab; Repeating-Controls funktionieren dort weiterhin.
- [ ] Notiz-Info erscheint nur bei Einträgen mit dem gemeinsamen Notizfeld und zeigt dessen tatsächlichen Inhalt.

## Epic 8: Rolltemplate und Roll-Popup

- [ ] Attribut- und Fertigkeitswurf: Pool-Info und Debug zeigen dieselben Berechnungsgruppen ohne fehlende oder doppelte Komponenten.
- [ ] Matrix Verteidigung: Pool-Info zeigt Firewall; Verteidigungswert-Info zeigt Datenverarbeitung und Firewall ebenfalls vollständig.
- [ ] Zwei fachlich gleiche Formelkomponenten erscheinen unter einer gemeinsamen Überschrift `Formelberechnung`.
- [ ] Debug `Nein`: vollständige Informationen liegen in den vorgesehenen Infofenstern; kein Debugblock wird angehängt.
- [ ] Debug `Ja`: dieselben Gruppen erscheinen zusätzlich unter dem Template.
- [ ] Lange Pool- und Kontextinformationen bleiben im Roll20-Chat lesbar und werden nicht am Viewport abgeschnitten.
- [ ] Würfelanzeige: `1` rot, `5/6` grün, Schicksalswürfel am Ende blau, explodierte Würfel rot umrandet.
- [ ] Explodierter Schicksalswürfel: Ausgangswürfel und Folgewurf stehen am Ende in richtiger Reihenfolge; nur der Ausgangswürfel ist Schicksalswürfel.
- [ ] Pool über 20 Würfel: maximal 20 Chips werden dargestellt, ohne das Template-Layout zu beschädigen.
- [ ] Edge-Button öffnet weiterhin den Edge-nach-dem-Wurf-Dialog und verwendet den richtigen Charakter.

## Epic 9: UI und i18n

- [ ] Jeden Tab einmal in Normal- und Editieransicht öffnen; Umschalten verändert keine gespeicherten Werte.
- [ ] Fertigkeiten und Matrixhandlungen ausblenden, neu laden und im Editiermodus wieder einblenden.
- [ ] Je eine leere und eine vollständig befüllte Repeating-Zeile in Kampf, Magie, Matrix, Rigging, Ausrüstung und Biographie prüfen.
- [ ] Stepper, Dice-Button, Roll-Modifikator, Select, Checkbox und Notiz-Popup tabübergreifend vergleichen.
- [ ] Desktopbreite und schmale Roll20-Sheetbreite: keine überlappenden Labels, Inputs, Select-Pfeile oder Rollbuttons.
- [ ] Deutsche UI-Texte erscheinen vollständig; keine sichtbaren i18n-Keys oder leeren Labels.
- [ ] Alle Tabs, der Roll-Popup und das Rolltemplate bleiben nach dem Build bedienbar.
