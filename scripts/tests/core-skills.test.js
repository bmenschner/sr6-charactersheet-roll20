const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runCoreSkillsTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/framework/calculation.js",
    "src/workers/domains/skills/calculation.js",
    "src/workers/rolls/compute.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console, SR6_SKILLS: ["elektronik"] };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { calculateSkillValue, computeSkillTotals, getLanguageLevelBonus, buildProbeComputation };`,
    context
  );

  const skill = context.testApi.calculateSkillValue("elektronik", "3", "2", "99");
  assert.strictEqual(skill.total, 5);
  assert.deepStrictEqual(Array.from(skill.components, (component) => component.value), [3, 2]);
  assert.strictEqual(skill.components[0].group, "skill");

  const legacySkill = context.testApi.calculateSkillValue("elektronik", "", "", "6");
  assert.strictEqual(legacySkill.total, 6);
  assert.strictEqual(legacySkill.components[0].source, "legacy-total");

  const updates = {};
  context.testApi.computeSkillTotals(
    {
      sr6_skill_elektronik_grundwert: "4",
      sr6_skill_elektronik_modifikator: "1",
    },
    updates,
    {}
  );
  assert.strictEqual(updates.sr6_skill_elektronik_gesamtwert, "5");
  assert.strictEqual(context.testApi.getLanguageLevelBonus("Fortgeschritten (+2)"), 2);
  assert.strictEqual(context.testApi.getLanguageLevelBonus("Experte (+3)"), 3);
  assert.strictEqual(context.testApi.getLanguageLevelBonus("Muttersprache"), 0);

  const lookupAttr = (key) => ({ pool: "6", sr6_monitor_pool_mod: "-2" })[key] || "0";
  const regularProbe = context.testApi.buildProbeComputation(lookupAttr, "pool", 0);
  assert.strictEqual(regularProbe.pool, 4);
  assert.strictEqual(regularProbe.monitorPoolMod, -2);

  const damageResistance = context.testApi.buildProbeComputation(
    lookupAttr,
    "pool",
    0,
    0,
    1,
    null,
    {},
    { rollCategory: "damage_resistance" }
  );
  assert.strictEqual(damageResistance.pool, 6);
  assert.strictEqual(damageResistance.monitorPoolMod, 0);

  const orderedModifiers = context.testApi.buildProbeComputation(
    lookupAttr,
    "pool",
    2,
    1,
    2,
    null,
    { poolBonus: 3 }
  );
  assert.strictEqual(orderedModifiers.poolPreMultiplier, 10);
  assert.strictEqual(orderedModifiers.pool, 20);
};
