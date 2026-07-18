const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runMatrixTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/core/constants.js",
    "src/workers/domains/matrix/calculation.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { SR6_MATRIX_ACTIONS, SR6_MATRIX_ACTION_RULES, getMatrixCoreValue, resolveMatrixInitiativeMode, resolveMatrixActionComponentTotal, computeMatrixTotals };`,
    context
  );

  context.testApi.SR6_MATRIX_ACTIONS.forEach((actionKey) => {
    assert.ok(context.testApi.SR6_MATRIX_ACTION_RULES[actionKey], `missing rule for ${actionKey}`);
  });

  const values = {
    sr6_matrix_modus: "VR Kalt",
    sr6_initiative_physisch_w6: "2",
    sr6_matrix_angriff: "4",
    sr6_matrix_angriff_modifikator: "1",
    sr6_matrix_schleicher: "3",
    sr6_matrix_schleicher_modifikator: "0",
    sr6_matrix_datenverarbeitung: "5",
    sr6_matrix_datenverarbeitung_modifikator: "1",
    sr6_matrix_firewall: "4",
    sr6_matrix_firewall_modifikator: "2",
    sr6_matrix_cyberbuchse_initiative_w6: "1",
    sr6_matrix_angriffswert_modifikator: "0",
    sr6_matrix_verteidigungswert_modifikator: "1",
    sr6_skill_elektronik_grundwert: "4",
    sr6_skill_cracken_grundwert: "3",
    sr6_matrix_handlung_ausstoepseln_verteidigung_auswahl: "Angriff + Datenverarbeitung",
  };
  const updates = {};
  context.testApi.computeMatrixTotals(
    values,
    { reaktion: 3, intuition: 4, willenskraft: 5, charisma: 2, logik: 4 },
    { elektronik: 4, cracken: 3 },
    updates
  );

  assert.strictEqual(updates.sr6_matrix_angriff_gesamtwert, "5");
  assert.strictEqual(updates.sr6_matrix_datenverarbeitung_gesamtwert, "6");
  assert.strictEqual(updates.sr6_matrix_firewall_gesamtwert, "6");
  assert.strictEqual(updates.sr6_matrix_initiative, "10");
  assert.strictEqual(updates.sr6_matrix_initiative_w6, "3");
  assert.strictEqual(updates.sr6_matrix_angriffswert, "8");
  assert.strictEqual(updates.sr6_matrix_verteidigungswert, "13");
  assert.strictEqual(updates.sr6_matrix_verteidigung, "10");
  assert.strictEqual(updates.sr6_matrix_schadenswiderstand, "6");
  assert.strictEqual(updates.sr6_matrix_biofeedback_schadenswiderstand, "5");
  assert.strictEqual(updates.sr6_matrix_handlung_ausstoepseln_probe_wert, "9");
  assert.strictEqual(updates.sr6_matrix_handlung_ausstoepseln_verteidigung_wert, "11");
};
