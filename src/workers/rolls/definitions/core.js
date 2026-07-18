// BEGIN MODULE: workers/rolls/definitions/core.js
// Basis-Definitionen fuer gemeinsame Rollmodelle ohne eigene Fachdomaene.
const SR6_ROLL_DEFINITIONS_CORE = [
{
    id: "initiative",
    ...createInitiativeProbeDefinition({
      titleFallback: "Initiative",
    }),
  },
];
// END MODULE: workers/rolls/definitions/core.js
