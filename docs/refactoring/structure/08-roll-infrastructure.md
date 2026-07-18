# Epic 8: Gemeinsame Roll-Infrastruktur bereinigen

Status: geplant.

## Ziel

Nach der Domainmigration bleiben in `src/workers/rolls/` nur wirklich gemeinsame Mechanismen. Der alte zentrale Probe- und Resolverpfad wird ersetzt und gelöscht.

## Voraussetzung

Alle Domain-Probes und -Views sind aktiv und getestet.

## Änderungen

- den generischen Teil von `rolls/probe.js` als kleinen `rolls/runner.js` neu ordnen.
- Domainhandler ausschließlich über Definition/Probe-Modell dispatchen.
- `definition-resolver.js` nach `definitions/resolver.js` verschieben und auf generische Auswahl reduzieren.
- `definitions/builders.js` auf generische Builder für Value, Initiative, Defense und gemeinsame Popupfelder reduzieren.
- Domainoptionen aus `popup-options.js` entfernen; Datei löschen, falls danach kein gemeinsamer Inhalt bleibt.
- `rolls/dice.js` auf normale W6, Erfolgszählung und Patzerprüfung begrenzen.
- Schicksalswürfel einschließlich Explosionen, Annullierungen und Würfelspur nach `rolls/fate-dice.js` verschieben.
- Poolbasis, Zustands-/Popup-/Wertmodifikatoren, Edge-Poolbonus, Multiplikator und Würfelersatz in `rolls/pool.js` zusammenführen.
- sämtliche Edge-Ressourcen- und Boostlogik in `rolls/edge.js` bündeln; allgemeine Würfelregeln dort nicht duplizieren.
- Registry-Validierung verschärfen: spezifische Definition, eindeutige ID und bekannter Domainhandler.
- Include-Reihenfolge und Worker-README aktualisieren.

## Zu löschende Altdateien

- `src/workers/rolls/probe.js`
- `src/workers/rolls/definition-resolver.js`
- nicht mehr benötigte gemeinsame Popup-/Builderdateien
- temporäre Weiterleitungswrapper aus den Domain-Epics

## Akzeptanz

- `runner.js` enthält keine Domainformel und keine fachlichen deutschen Labels.
- `definitions/resolver.js` enthält keine Matrix-/Kampf-/Magie-/Rigging-Sonderlogik.
- `dice.js` enthält keine Schicksalswürfel-, Edge- oder Poolmodifikatorlogik.
- `fate-dice.js` enthält keine Edge-Token- oder Popupsteuerung.
- `pool.js` ist der einzige Ort, der die vollständige Poolreihenfolge orchestriert.
- `edge.js` ist der einzige Ort für Edge-Ressource und Edge-Boost-Verhalten.
- Fallback wird nur für ausdrücklich generische Würfe verwendet und erzeugt bei unbekannten spezifischen Buttons eine sichtbare Warnung im Test.
- keine Datei existiert parallel unter altem und neuem Pfad.

## Test

- Registry-/Resolvertests für jede Definition-ID
- getrennte Unit-Tests für normale Würfel, Schicksalswürfel, Poolreihenfolge und Edge-Boosts
- unbekannter Rollbutton/Fallback-Test
- kompletter `npm test`- und Buildlauf
- Roll20: je ein direkter Roll pro Domain plus Popup, Edge und Initiative

## Commit

`refactor: replace legacy roll infrastructure`
