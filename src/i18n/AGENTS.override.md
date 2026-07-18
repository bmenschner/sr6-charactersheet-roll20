# i18n-Regeln

Gilt für `src/i18n/**`.

- `src/i18n/translation.json` ist die flache deutsche Roll20-Übersetzungsquelle.
- Neue sichtbare statische Texte erhalten semantische Keys; vorhandene passende Keys wiederverwenden.
- Keys nicht nach Position, Farbe oder Slot benennen.
- Keys nicht löschen/umbenennen, bevor alle Referenzen unter `src/html/**` geprüft sind.
- Optionswerte und persistente Feldwerte nicht mit dem sichtbaren Übersetzungstext verwechseln.
- Keine unvollständige Sprache im UI anbieten.
- `output/translation.json` nur per Build aktualisieren.

Prüfung:

```bash
npm test
npm run build
```

Der i18n-Test prüft statische HTML-Referenzen; sichtbare Ausgabe zusätzlich in Roll20 kontrollieren.
