# Refactoring-Epics

Stand: 18.07.2026

Dieses Verzeichnis ist der operative Refactoring-Backlog. Es gibt bewusst keine zentrale Riesendatei mit allen Feldern, Formeln und historischen Änderungen. Jedes Epic hat einen begrenzten fachlichen Scope und wird separat umgesetzt, getestet und abgeschlossen.

Die fortlaufenden manuellen Sandbox-Prüfungen stehen in der [Roll20-Testübersicht](roll20-test-overview.md).

## Zielbild

```text
UI -> Calculation -> Rolltemplate
```

- UI beschreibt Eingabe und Aktion.
- Calculation besitzt Formel und benannte Komponenten.
- Rolltemplate stellt die gelieferten Daten dar.
- Kein Schritt rekonstruiert die Verantwortung des vorherigen Schritts.

## Befund des Projektaudits

Das Projekt besitzt bereits gute Bausteine: modulare HTML-Includes, CSS-Manifest, Compute-Dateien je Domäne, fachliche Roll-Definitionen und ein gemeinsames Rolltemplate. Die Struktur wird aber nicht überall einheitlich genutzt.

Wesentliche Abweichungen:

- Roll-Ausgabedetails werden teilweise in `probe.js` erneut aus Attributen rekonstruiert.
- `display.js` leitet fachliche Gruppen teilweise aus menschenlesbaren Labels ab.
- große statische Dateien erschweren Änderungen am Popup, an Matrixhandlungen und Fertigkeiten.
- generische Fallback-Rolls können fehlende spezifische Definitionen verdecken.
- sichtbare Texte sind nicht durchgehend über i18n geführt.
- es gibt keine automatischen Regressionstests für SR6-Formeln oder die vollständige Rolltemplate-Pipeline.

## Bestätigter Regelfehler

| Domäne | Befund | Regelquelle | Epic |
| --- | --- | --- | --- |
| globale Wurfmodifikatoren | Der Zustandsmonitor-Malus wird aktuell zentral auf jeden Pool addiert. Schadenswiderstandsproben sind laut Grundregelwerk ausdrücklich ausgenommen. | `Shadowrun 6D - Grundregelwerk 2024`, Zustandsmonitore | [Core/Fertigkeiten](epic-rules-core-skills.md) |
| Kampf/Panzerung | Eine frei wählbare sekundäre Panzerung wird vollständig zur primären Panzerung addiert. Normale Panzerung ist laut Grundregelwerk grundsätzlich nicht kumulativ; nur ausdrücklich kumulative Zusatzpanzerung darf addiert werden. | `Shadowrun 6D - Grundregelwerk 2024`, Kleidung und Panzerung | [Kampf](epic-rules-combat.md) |

## Bestätigte Regel-Lücke

| Domäne | Befund | Regelquelle | Epic |
| --- | --- | --- | --- |
| Rigging-Initiative | Die UI unterscheidet nur AR, kalte VR und heiße VR. Der VR-Basiswert ist immer `Intuition + Datenverarbeitung`. Das Grundregelwerk unterscheidet kabelgebundenes Hineinspringen mit `Intuition + Intuition` von WiFi-VR mit `Datenverarbeitung + Intuition`. | `Shadowrun 6D - Grundregelwerk 2024`, Würfelpools und Werte für Rigger | [Rigging](epic-rules-rigging.md) |

Weitere verdächtige oder editionsabhängige Punkte werden als **Prüfpunkt** geführt, bis Regeltext und vollständiger Laufzeitpfad verglichen wurden.

## Offener Repository-Punkt

`docs/Shadowrun 6D - Grundregelwerk 2024.txt` ist trotz aktuellem `.gitignore`-Eintrag noch getrackt. Soll auch dieses Werk ausschließlich lokal bleiben, muss es in einem separaten Git-Schritt aus dem Index entfernt werden; die Datei selbst darf dabei lokal nicht gelöscht werden.

## Empfohlene Reihenfolge

1. [Framework-Vertrag und Regressionstests](epic-framework.md)
2. [Core, Attribute und Fertigkeiten](epic-rules-core-skills.md)
3. [Kampf](epic-rules-combat.md)
4. [Magie](epic-rules-magic.md)
5. [Matrix](epic-rules-matrix.md)
6. [Rigging](epic-rules-rigging.md)
7. [Ausrüstung und Biographie](epic-rules-equipment-biography.md)
8. [Rolltemplate und Popup](epic-rolltemplate.md)
9. [UI und i18n](epic-ui.md)
10. Finale Neuerstellung und Gegenprüfung der operativen Projektdokumentation gemäß [Framework-Epic](epic-framework.md#finale-dokumentationsphase)

Die Reihenfolge ist risikobasiert: zuerst wird der Vertrag testbar gemacht, danach werden Regeln domänenweise korrigiert. Rolltemplate und UI werden anschließend auf den dann stabilen Berechnungsspuren vereinheitlicht. Kleine akute Bugs dürfen weiterhin im passenden Epic vorgezogen werden.

Die geplante menschenlesbare Worker- und Dokumentationsstruktur sowie die schrittweise Migration sind im [Framework-Epic](epic-framework.md) festgelegt.

## Arbeitsregel pro Epic

1. Regelquelle und betroffene persistente Felder erfassen.
2. aktuellen Ablauf UI -> Calculation -> Rolltemplate dokumentieren.
3. bestätigte Fehler von offenen Prüfungen trennen.
4. kleinstmöglichen gemeinsamen Fix umsetzen.
5. automatischen Test für die Formel oder Berechnungsspur ergänzen.
6. Roll20-Testmatrix ausführen.
7. Epic aktualisieren oder schließen.

## Nicht-Ziele

- kein Framework-Wechsel
- keine TypeScript-Migration
- keine Umbenennung bestehender Roll20-Felder ohne Migrationsplan
- kein Big-Bang-Refactor von `probe.js` oder `display.js`
- keine Veröffentlichung der lokalen Regelvolltexte
