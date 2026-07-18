# SR6 Character Sheet für Roll20

Dieses Repository baut ein deutsches Character Sheet für Shadowrun 6 in Roll20. Es enthält die Charakteroberfläche, automatische Berechnungen, Würfel-Popups und das gemeinsame `sheet-sr6probe`-Rolltemplate.

Roll20 speichert Werte direkt über HTML-Feldnamen. Deshalb sind Rückwärtskompatibilität und stabile `attr_*`-/`repeating_*`-Namen wichtiger als ein modernes Web-App-Framework.

## Funktionsbereiche

- Attribute und Fertigkeiten
- Kampf, Waffen und Panzerung
- Magie, Zauber, Astralkampf und Geister
- Matrix, Persona, Geräte und Matrixhandlungen
- Rigging, Fahrzeuge und Drohnen
- Ausrüstung, Cyberware und Bioware
- SIN, Lebensstile, Connections und Biographie
- Zustandsmonitore, Edge, Initiative und Einstellungen

Alle fachlichen Funktionen folgen demselben Ablauf:

```text
UI -> Calculation -> Rolltemplate
```

Die UI erfasst Werte. Eine Domain-Calculation besitzt die Formel und liefert benannte Komponenten. Die Roll-Pipeline würfelt diese Werte und stellt sie im gemeinsamen Template dar.

## Voraussetzungen

- Node.js mit npm
- eine Roll20 Custom Sheet Sandbox für den manuellen Test

Es sind keine Runtime-Dependencies oder Frontend-Frameworks erforderlich.

## Entwicklung

Einmal bauen:

```bash
npm run build
```

Bei Änderungen automatisch neu bauen:

```bash
npm run dev
```

Automatische Tests:

```bash
npm test
```

Ein lokales Chromium-Profil für Roll20 starten:

```bash
npm run browser
```

`npm run browser` übernimmt weder Anmeldung noch Sandbox-Upload.

## Build-Artefakte

Der Build schreibt:

```text
output/charactersheet.html
output/charactersheet.css
output/sheet_workers.js
output/translation.json
output/assets/images/*
```

Diese Dateien werden in Roll20 hochgeladen und niemals manuell editiert. Die Quellen liegen ausschließlich unter `src/`.

## Projektstruktur

```text
src/
├── html/                 Sheet, Tabs, Runtime-Popup und Rolltemplate
├── css/                  geordnete CSS-Module
├── workers/
│   ├── core/             Konstanten, Guards und Event-Registrierung
│   ├── framework/        gemeinsamer Calculation-Vertrag und Trace
│   ├── domains/          fachliche Calculation- und Roll-Einstiege
│   ├── rolls/            Popup, Würfel, Rollausführung und Darstellung
│   ├── compute/          domänenübergreifender Zustandsmonitor
│   └── ui/               Defaults und UI-Zustände
├── i18n/                 deutsche Roll20-Übersetzung
└── assets/               Bilddateien

scripts/                  Build, Watcher, Lints und Node-Tests
docs/                     Architektur, Pfadkarte, Arbeitsregeln und Tests
output/                   generierte Roll20-Dateien
```

Fachdomänen unter `src/workers/domains/` besitzen jeweils:

```text
calculation.js            Formeln und benannte Komponenten
rolls.js                  fachliche Roll-Definitionen
```

Die vollständige Pfadzuordnung steht in [docs/path-map.md](docs/path-map.md).

## Qualitätssicherung

Vollständiger lokaler Abschlusslauf:

```bash
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

`npm run build` prüft HTML-Includes und CSS-Manifest, baut alle Artefakte und kopiert Assets. `npm test` prüft Framework-Vertrag, Domain-Formeln, i18n-Referenzen und Rolltemplate-Pipeline.

Der manuelle Roll20-Test bleibt erforderlich. Die domänenweise Checkliste liegt in [docs/refactoring/roll20-test-overview.md](docs/refactoring/roll20-test-overview.md).

## Roll20-Upload

1. `npm run build` ausführen.
2. `output/charactersheet.html` als HTML laden.
3. `output/charactersheet.css` als CSS laden.
4. `output/translation.json` als Übersetzung verwenden.
5. Falls Worker getrennt benötigt werden, `output/sheet_workers.js` verwenden; im HTML-Build sind die Worker bereits eingebettet.
6. Betroffene Workflows mit bestehendem und neuem Charakter testen.

## Persistenz

Diese Namen sind gespeicherte Roll20-Schnittstellen:

```text
attr_*
act_*
roll_*
repeating_*
```

Sie werden nicht beiläufig umbenannt oder semantisch neu verwendet. Neue persistente Felder brauchen Default, Trigger und einen Fallback für bestehende Charaktere.

## Regelquellen

Lokale Regelvolltexte können unter `docs/Shadowrun 6D - *.txt` liegen. Sie sind Arbeitsmaterial, über `.gitignore` ausgeschlossen und werden nicht veröffentlicht. Regeländerungen nennen Werk und Abschnitt oder Seitenkontext, kopieren aber keine langen Passagen in die Projektdoku.

## Dokumentation

- [AGENTS.md](AGENTS.md): verbindliche Repository-Regeln
- [docs/architecture.md](docs/architecture.md): tatsächlicher Laufzeit- und Buildaufbau
- [docs/architecture-guidelines.md](docs/architecture-guidelines.md): Regeln für neue Implementierungen
- [docs/path-map.md](docs/path-map.md): aktive Pfade nach Aufgabe und Domäne
- [docs/agent-guidelines.md](docs/agent-guidelines.md): praktischer Arbeitsablauf
- [docs/ui-patterns.md](docs/ui-patterns.md): kanonische UI-Controls
- [docs/refactoring/README.md](docs/refactoring/README.md): Refactoring-Stand und zweite Strukturmigrationsphase
