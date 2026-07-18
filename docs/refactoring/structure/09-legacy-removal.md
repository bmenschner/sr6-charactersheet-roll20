# Epic 9: Altpfade löschen und Migration abschließen

Status: geplant.

## Ziel

Die neue Struktur ist die einzige aktive Implementierung. Dokumentation und Tests beschreiben ausschließlich diesen Stand.

## Prüfung vor Löschung

- alle Domain-Epics committed
- vollständiger automatischer Testlauf grün
- Roll20-Testübersicht je betroffenem Epic ausgeführt
- bestehender Charakter und neue Charakteranlage geprüft
- keine offenen Wrapper-/Fallbackwarnungen

## Cleanup

- verwaiste Worker-, HTML-, CSS- und i18n-Dateien über Include-/Referenzgraph finden und entfernen.
- alte Funktionsnamen und Pfade repositoryweit suchen.
- doppelte Formeln per Funktions-/Komponentenaudit entfernen.
- abgeschlossene Übergangs-Fallbacks löschen; Persistenz-Fallbacks nur mit freigegebener Datenmigration entfernen.
- leere Platzhalterdateien und ungenutzte Manifest-/Include-Einträge entfernen.
- Refactoring-Epics auf tatsächlich geprüft/umgesetzt setzen.
- README, Architektur, Guidelines und Pfadkarte erneut aus dem finalen Dateibaum erzeugen.

## Verbindliche Negativprüfungen

Diese Pfade dürfen danach nicht existieren:

```text
src/workers/rolls/probe.js
src/workers/rolls/definition-resolver.js
src/workers/compute/
```

Shared-Dateien dürfen keine Domain-Begriffe oder fachlichen Formeln enthalten. Domain-`calculation.js` darf keine Roll20-I/O-Aufrufe enthalten.

Die gemeinsame Würfelarchitektur muss auch intern getrennt sein:

- `dice.js` enthält keine `rollFateDice`- oder Edge-Funktionen.
- `fate-dice.js` enthält ausschließlich Schicksalswürfelregeln.
- `pool.js` enthält die einzige vollständige Pool-Orchestrierung.
- `edge.js` enthält die einzige Edge-Ressourcen- und Boostlogik.

## Abschlussprüfung

```bash
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

Zusätzlich:

- Include-Graph ohne verwaiste Dateien
- CSS-Manifest ohne leere/ungenutzte Module
- i18n ohne fehlende Referenzen
- Markdown-Links ohne veraltete Pfade
- vollständige Roll20-Testübersicht

## Akzeptanz

- Zielstruktur aus `structure/README.md` entspricht dem Dateibaum.
- keine parallelen alten/neuen Implementierungen.
- kein dokumentierter „Übergangspfad“ ohne konkreten Migrationszweck.
- persistente Roll20-Daten bleiben kompatibel.
- alle operativen Dokumente beschreiben den finalen Ist-Stand.

## Commit

`refactor: remove legacy worker architecture`
