# Epic: Framework-Vertrag und Regressionstests

Status: Referenzimplementierung abgeschlossen; weitere Domänenmigration erfolgt in den Fach-Epics.

## Ziel

Den bestehenden Ablauf `UI -> Calculation -> Rolltemplate` als wiederverwendbaren Vertrag absichern, ohne eine neue Runtime oder Dependency einzuführen.

## Befund

- Die benötigten Schichten existieren bereits, ihre Übergaben sind aber nicht formalisiert.
- Compute-Funktionen liefern überwiegend Gesamtwerte; `probe.js` rekonstruiert für die Anzeige viele Komponenten erneut.
- Roll-Definitionen werden nur strukturell und auf doppelte IDs geprüft.
- Build und Syntax sind automatisiert, Fachformeln und Rolltemplate-Spuren nicht.

## Umgesetzter Referenzschnitt

- gemeinsamer Calculation-Vertrag unter `src/workers/framework/`
- typisierte Berechnungsspur mit stabilen Gruppen- und Komponenten-IDs
- Attributberechnung und Attribut-Roll-Definition unter `src/workers/domains/attributes/`
- Attribut-Rolltemplate-Gruppierung verwendet `groupKey: attribute` statt ausschließlich sichtbarer Labels
- kleiner Node-Testlauf über `npm test`, ohne neue Dependency
- Legacy-Fallback auf gespeicherte Attributgesamtwerte bleibt für bestehende Charaktere erhalten

## Scope

- neutrales Berechnungsergebnis festlegen: Gesamtwert plus benannte Komponenten und Quellen
- Definition festlegen, welche Schicht persistente Werte schreibt und welche nur einen Wurf berechnet
- kleine Node-basierte Regressionstests mit vorhandener Toolchain
- je Roll-Definition prüfbare Erwartungen für Pool, Komponenten und View-Gruppen
- Fallback-Nutzung sichtbar machen, damit neue Buttons nicht still im Fallback landen

## Ziel-Dateistruktur

HTML und CSS sind bereits nachvollziehbar nach Tabs organisiert und bleiben an ihren heutigen Orten. Die Worker werden beim Migrieren einer Domäne als vertikale fachliche Bereiche zusammengeführt:

```text
src/
├── html/partials/tabs/
│   ├── kampf/
│   ├── magie/
│   ├── matrix/
│   └── rigging/
├── css/modules/tabs/
│   ├── kampf/
│   ├── magie/
│   ├── matrix/
│   └── rigging/
└── workers/
    ├── framework/
    │   ├── calculation.js
    │   └── calculation-trace.js
    ├── domains/
    │   ├── attributes/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   ├── skills/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   ├── combat/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   ├── magic/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   ├── matrix/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   ├── rigging/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   ├── equipment/
    │   │   ├── calculation.js
    │   │   └── rolls.js
    │   └── biography/
    │       ├── calculation.js
    │       └── rolls.js
    └── rolls/
        ├── popup.js
        ├── dice.js
        ├── display.js
        └── registry.js
```

Die Ordnernamen unter `workers/domains/` folgen der bestehenden englischen Worker-Konvention. Ihre Zuordnung zu den deutschen Tabs wird in `docs/path-map.md` dokumentiert.

### Verantwortlichkeiten

- `domains/<domain>/calculation.js`: einzige Quelle der fachlichen Formeln und ihrer benannten Komponenten
- `domains/<domain>/rolls.js`: Roll-Intents und Zuordnung fachlicher Ergebnisse zum neutralen Rollmodell
- `framework/calculation.js`: kleiner gemeinsamer Ergebnisvertrag und Validierung
- `framework/calculation-trace.js`: Helper für menschenlesbare, typisierte Berechnungskomponenten
- `rolls/dice.js`: gemeinsame Würfel-, Edge- und Schicksalswürfellogik
- `rolls/display.js`: Übersetzung des neutralen Modells in Templatefelder
- `rolls/popup.js`: temporäre Wurfoptionen; keine persistente Fachberechnung

Es entstehen keine allgemeinen Sammeldateien wie `utils.js` und keine leeren Abstraktionen „für später“. Framework-Dateien werden erst angelegt, wenn die erste Referenzdomäne sie tatsächlich verwendet.

## Zielstruktur der Refactoring-Doku

```text
docs/refactoring/
├── README.md
├── framework.md
├── rolltemplate.md
├── ui.md
└── rules/
    ├── core-skills.md
    ├── combat.md
    ├── magic.md
    ├── matrix.md
    ├── rigging.md
    └── equipment-biography.md
```

Die aktuellen `epic-*.md`-Dateien können beim ersten inhaltlichen Epic mechanisch in diese Zielstruktur verschoben werden. Ein separater Vorab-Commit nur zum Umbenennen liefert keinen fachlichen Nutzen.

## Migrationsregel

Eine Domäne wird vollständig und einzeln migriert:

1. aktuellen UI-, Compute- und Rollpfad mit einem Regressionstest sichern
2. Calculation und Berechnungsspur in `workers/domains/<domain>/` zusammenführen
3. Roll-Definition auf das neutrale Ergebnis umstellen
4. Rolltemplate-Ausgabe und Roll20 manuell vergleichen
5. erst danach ersetzte Pfade aus `compute/`, `definitions/`, `probe.js` oder `display.js` entfernen

Während einer Migration darf es keinen dauerhaft parallelen alten und neuen Berechnungspfad geben. Bestehende `attr_*`, `act_*`, `roll_*` und `repeating_*` Namen bleiben unverändert.

## Finale Dokumentationsphase

Die aktuell überarbeiteten Projektdokumente beschreiben den Ausgangsstand und das Zielbild. Sie sind keine vorweggenommene Beschreibung einer noch nicht implementierten Architektur.

Nach Abschluss aller Fach-Epics werden die operativen Dokumente anhand der dann tatsächlich vorhandenen Include-, Datei- und Datenflüsse vollständig neu aufgebaut:

| Dokument | Endgültiger Zweck |
| --- | --- |
| `readme.md` | menschenlesbarer Projektüberblick, Einstieg, Entwicklung und Roll20-Upload |
| `AGENTS.md` | kurze verbindliche Repository-Regeln und Schutz der Roll20-Persistenz |
| `docs/architecture.md` | tatsächliche Architektur, Schichtverträge und Laufzeitfluss |
| `docs/path-map.md` | vollständige aktive Pfadkarte ohne verwaiste oder historische Einstiege |
| `docs/agent-guidelines.md` | konkrete Arbeits- und Prüfabläufe für UI, Calculation, Rolls und Migrationen |

Eine zusätzliche `architecture-guidelines.md` wird nur angelegt, wenn sie einen klar anderen Zweck als `architecture.md` und `agent-guidelines.md` erhält. Andernfalls würden drei überlappende Dokumente erneut auseinanderlaufen. Falls dieser Dateiname verbindlich gewünscht ist, ersetzt er eine der beiden bestehenden Dateien statt deren Inhalt zu duplizieren.

### Abschlussprüfung der Dokumentation

1. Include-Graph und aktive Tabs gegen `path-map.md` prüfen.
2. Worker- und Rollfluss gegen `architecture.md` prüfen.
3. alle Beispiele und Kommandos aus `readme.md` ausführen.
4. `AGENTS.md` und alle `AGENTS.override.md` auf Widersprüche prüfen.
5. Links auf entfernte Dateien und historische Architektur suchen.
6. abgeschlossene Refactoring-Epics archivieren oder auf ihren finalen Status setzen.

## Umsetzung in kleinen Schritten

1. Eine repräsentative einfache Probe als Referenzvertrag testen.
2. Nur die dafür benötigten `framework/`-Dateien anlegen.
3. Test-Helfer für reine Berechnungsfunktionen und Roll-View-Modelle ergänzen.
4. Pro Fach-Epic nur eine Domäne auf den Vertrag und die Zielstruktur umstellen.
5. Alte Rekonstruktion erst entfernen, wenn der jeweilige Pfad getestet ersetzt ist.
6. Nach der letzten Domäne die operative Dokumentation vollständig aus dem finalen Codebestand neu erzeugen.

## Akzeptanz

- mindestens ein automatischer Test deckt jede migrierte Domäne ab
- Calculation liefert Komponenten; Display erfindet keine Formelkomponenten
- spezifische Rollbuttons verwenden eine spezifische Definition
- jede migrierte Domäne besitzt einen klar auffindbaren `calculation.js`- und `rolls.js`-Einstieg
- README, Architektur, Pfadkarte und Agentenregeln beschreiben nach Abschluss ausschließlich den finalen Ist-Stand
- keine neuen Roll20-Feldnamen und keine neue Dependency

## Nicht enthalten

- vollständige Aufteilung großer Dateien
- kosmetischer UI-Umbau
- gleichzeitige Migration aller Rolls
