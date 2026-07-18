# HTML-Regeln

Gilt für `src/html/**`.

- Roll20-kompatibles statisches HTML und bestehende Include-Struktur verwenden.
- Bestehende `attr_*`, `act_*`, `roll_*` und `repeating_*`-Namen nicht ohne freigegebenen Migrationsplan ändern.
- Neue Inputs als persistent, berechnet oder temporär einordnen; Defaults und Worker-Leser/-Schreiber prüfen.
- Repeating Sections unterstützen leere, teilweise gefüllte und beliebig viele Rows.
- Bestehende Controls aus `docs/ui-patterns.md` wiederverwenden.
- Neue sichtbare statische Texte über `src/i18n/translation.json` referenzieren.
- Rollbuttons müssen einen registrierten spezifischen Rollpfad besitzen; Buttonpayload ist nicht die einzige Formelquelle.
- Das Rolltemplate bleibt generisch und berechnet keine SR6-Regel.
- Inline-Styles nur beibehalten/ergänzen, wenn Roll20-Chat-Kompatibilität sie nachweislich verlangt.

Prüfung:

```bash
npm run lint:includes
npm test
npm run build
```

Danach Tabs, Persistenz, Repeating Controls, Buttons, Popup und Chat-Ausgabe in Roll20 prüfen.
