# Worker-Regeln

Gilt für `src/workers/**`.

- Keine DOM-/Browser-APIs, ES-Module oder Bundler-Annahmen in Sheet Workern.
- Include-Reihenfolge in `src/workers/sheet_workers.js` respektieren.
- Fachformeln nach `domains/<domain>/calculation.js`, Roll-Intents nach `domains/<domain>/rolls.js`.
- Calculation liefert Gesamtwert und stabile Komponenten; `probe.js`/`display.js` erfinden die Formel nicht erneut.
- Recompute-Handler gezielt und idempotent halten; `setAttrs`-Schleifen vermeiden.
- Persistente manuelle Werte und Legacy-Fallbacks respektieren.
- Popupwerte bleiben temporär und schreiben keine fachlichen Gesamtwerte zurück.
- Repeating Worker behandeln null, alte und unvollständige Rows; Row-IDs nicht hart codieren.
- Neue spezifische Roll-Definitionen vor dem Fallback registrieren.
- Bei Infofenstern Row, Gruppen-ID, Transformation, Dedupe und finales Templatefeld prüfen.

Prüfung:

```bash
npm test
npm run build
git diff --check
node --check output/sheet_workers.js
```

Betroffene Berechnung und Chat-Ausgabe zusätzlich in Roll20 prüfen.
