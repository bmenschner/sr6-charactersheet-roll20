# CSS-Regeln

Gilt für `src/css/**`.

- Bestehendes Modul und die Reihenfolge aus `src/css/modules/manifest.json` verwenden.
- Gemeinsame Controls in Shared-Modulen pflegen; Tab-CSS nur für echte Tab-Sonderfälle.
- Selektoren auf `.charsheet`/`.sheet-rolltemplate-sr6probe` und den betroffenen Bereich begrenzen.
- Roll20-eigene Klassen wie `.repcontrol` nur gezielt überschreiben.
- Keine globale Neugestaltung, neue CSS-Datei oder Inline-Regel ohne konkreten Bedarf.
- Feste Control-Dimensionen und responsive Constraints verwenden, damit Inhalte nicht überlappen.
- Rolltemplate-CSS gemeinsam mit Markup und finalen Templatefeldern prüfen.
- `output/charactersheet.css` nie manuell editieren.

Prüfung:

```bash
npm run lint:css-modules
npm run build
```

Sichtbare Änderungen in breiter und schmaler Roll20-Ansicht prüfen.
