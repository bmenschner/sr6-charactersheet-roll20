# SR6 Character Sheet für Roll20

Dieses Repository enthält ein deutsches Charakter-Sheet für **Shadowrun 6** in Roll20. Es ist keine klassische Web-App: Roll20 speichert Charakterdaten direkt über HTML-Feldnamen und führt Sheet Worker in einer eingeschränkten Laufzeit aus.

Darum stehen Datenstabilität, Roll20-Kompatibilität und nachvollziehbare Regelberechnungen vor modernen Frameworks oder großen Umbauten.

## Was das Sheet abdeckt

Die aktive Oberfläche besteht aus diesen Tabs:

- Attribute & Fertigkeiten
- Kampf
- Magie
- Matrix
- Rigging
- Ausrüstung
- Biographie
- Einstellungen

Alle Würfe sollen demselben Ablauf folgen:

```text
UI -> Calculation -> Rolltemplate
```

Die UI erfasst Werte und startet Aktionen. Die Calculation-Schicht berechnet abgeleitete Werte und Würfelpools. Das gemeinsame `sheet-sr6probe`-Rolltemplate zeigt Ergebnis und Berechnungsquellen an.

## Schnellstart

Voraussetzung ist eine lokale Node.js-/npm-Installation.

```bash
npm run build
```

Der Build erzeugt die Roll20-Dateien unter `output/`:

```text
output/charactersheet.html
output/charactersheet.css
output/sheet_workers.js
output/translation.json
```

Für laufende Entwicklung:

```bash
npm run dev
```

Optional startet `npm run browser` Chromium mit einem separaten lokalen Roll20-Profil. Anmeldung und Sandbox-Upload bleiben manuell.

## Projektstruktur

```text
src/html/       Sheet-Struktur, Tabs, Felder, Buttons und Rolltemplate
src/css/        CSS-Module in der Reihenfolge aus manifest.json
src/workers/    Compute-, Roll-, UI- und Registrierungslogik
src/i18n/       sichtbare Texte und Übersetzungen
src/assets/     Bildassets
scripts/        Build-, Include- und CSS-Prüfskripte
output/         generierte Roll20-Artefakte
docs/           Architektur, Pfadkarte, Regeln und Refactoring-Epics
```

Die genaue Zuordnung steht in [docs/path-map.md](docs/path-map.md). Der Datenfluss und die Modulgrenzen stehen in [docs/architecture.md](docs/architecture.md).

## Arbeitsregeln

- Änderungen erfolgen in `src/`, nie direkt in `output/`.
- Bestehende `attr_*`, `act_*`, `roll_*` und `repeating_*` Namen sind persistente Roll20-Schnittstellen.
- Sichtbare Texte werden über `src/i18n/translation.json` gepflegt.
- Formeln gehören in die zuständige Calculation-Schicht, nicht in CSS oder das Rolltemplate.
- Nach Source-Änderungen wird `npm run build` ausgeführt.
- Regeländerungen werden gegen die lokalen Regelwerke geprüft.

Die vollständigen Regeln für Mitarbeitende und Coding Agents stehen in [AGENTS.md](AGENTS.md) und [docs/agent-guidelines.md](docs/agent-guidelines.md).

## Regelwerke

Lokale Volltexte liegen unter:

```text
docs/Shadowrun 6D - *.txt
```

Sie dienen als Arbeitsgrundlage für Regelprüfungen und sollen nicht in Repository-Dokumente kopiert werden. Die zusätzlichen Volltexte sind über `.gitignore` ausgeschlossen. Das Grundregelwerk ist historisch noch getrackt; ein Ignore-Eintrag allein entfernt es nicht aus dem Git-Index. Befunde verweisen auf Werk und Abschnitt oder Seitenkontext.

## Qualitätssicherung

Verfügbare automatische Prüfungen:

```bash
npm run lint:includes
npm run lint:css-modules
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

Diese Prüfungen validieren Build und Syntax. `npm test` deckt den Framework-Vertrag sowie die migrierten Attribut- und Fertigkeitsdomänen ab; weitere Fachformeln werden mit den jeweiligen Epics ergänzt. Änderungen an UI, Compute oder Rolls brauchen zusätzlich einen manuellen Roll20-Sandbox-Test.

## Refactoring

Refactoring wird nicht in einer einzigen Sammeldatei geplant. [docs/refactoring/README.md](docs/refactoring/README.md) enthält kleine Epics für Framework-Vertrag, UI, Rolltemplate und einzelne Regeldomänen. Jedes Epic wird separat bewertet, umgesetzt und getestet.

## Roll20-Upload

Dieses Repository synchronisiert nicht direkt mit Roll20. Der übliche Ablauf ist:

1. `npm run build`
2. Dateien aus `output/` in die Roll20 Sheet Sandbox laden
3. betroffene Workflows mit bestehenden und neuen Charakteren testen

Weiterführende Roll20-Dokumentation:

- [Building Character Sheets](https://wiki.roll20.net/Building_Character_Sheets)
- [Sheet Worker Scripts](https://wiki.roll20.net/Sheet_Worker_Scripts)
- [Roll Templates](https://wiki.roll20.net/Roll_Templates)
- [Custom Sheet Sandbox](https://wiki.roll20.net/Custom_Sheet_Sandbox)
