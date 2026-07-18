const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runCombatTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/domains/combat/calculation.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { getCombatRangedPool, getCombatMeleePool, getCombatSpecializationBonus, getFireModeModifier, isCombatRangedWeaponDefinition, isCombatMeleeWeaponDefinition, computeCombatDerivedFromAttributes };`,
    context
  );

  const totals = { geschicklichkeit: 4, staerke: 5, reaktion: 3, intuition: 4, konstitution: 6 };
  const skillTotals = { feuerwaffen: 5, nahkampf: 4 };
  const values = {
    sr6_skill_feuerwaffen_grundwert: "5",
    sr6_skill_feuerwaffen_spezialisierung: "Schwere Pistolen",
    sr6_skill_feuerwaffen_expertise: "",
    sr6_skill_nahkampf_grundwert: "4",
    sr6_skill_nahkampf_spezialisierung: "Klingenwaffen",
    sr6_skill_nahkampf_expertise: "",
  };

  assert.strictEqual(context.testApi.getCombatRangedPool(totals, skillTotals, values, "Feuerwaffen", "Schwere Pistolen"), 11);
  values.sr6_skill_feuerwaffen_expertise = "Schwere Pistolen";
  assert.strictEqual(context.testApi.getCombatRangedPool(totals, skillTotals, values, "Feuerwaffen", "Schwere Pistolen"), 12);
  assert.strictEqual(context.testApi.getCombatMeleePool(totals, skillTotals, values, "Nahkampf", "Stärke", "Klingenwaffen"), 11);

  assert.deepStrictEqual(
    JSON.parse(JSON.stringify(context.testApi.getFireModeModifier("SM - Eng"))),
    { label: "SM - Eng", attackValueMod: -4, damageMod: 2, shots: 4, note: "" }
  );
  assert.strictEqual(context.testApi.isCombatRangedWeaponDefinition({ id: "combat_ranged_core_attack" }), true);
  assert.strictEqual(context.testApi.isCombatRangedWeaponDefinition({ id: "ranged_weapon" }), true);
  assert.strictEqual(context.testApi.isCombatMeleeWeaponDefinition({ id: "combat_melee_core_attack" }), true);
  assert.strictEqual(context.testApi.isCombatMeleeWeaponDefinition({ id: "melee_weapon" }), true);

  const updates = {};
  context.testApi.computeCombatDerivedFromAttributes(
    totals,
    {
      sr6_combat_fernkampf_fertigkeit: "Feuerwaffen",
      sr6_combat_fernkampf_waffentyp: "Schwere Pistolen",
      sr6_combat_nahkampf_fertigkeit: "Nahkampf",
      sr6_combat_nahkampf_attribut: "Stärke",
      sr6_combat_nahkampf_waffentyp: "Klingenwaffen",
    },
    updates,
    skillTotals
  );
  assert.strictEqual(updates.sr6_verteidigung_physisch_gesamtwert, "7");
  assert.strictEqual(updates.sr6_schadenswiderstand_physisch_gesamtwert, "6");
};
