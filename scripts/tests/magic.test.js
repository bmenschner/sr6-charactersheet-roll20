const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runMagicTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/framework/calculation.js",
    "src/workers/domains/magic/calculation.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { calculateSpellDrain, calculateCombatSpellDamage, calculateSummoningOutcome, computeMagicDerived };`,
    context
  );

  assert.strictEqual(context.testApi.calculateSpellDrain(4, 1, 2, -1).total, 8);
  assert.strictEqual(context.testApi.calculateCombatSpellDamage("Direkt", 6, 3, 1, 0).total, 4);
  assert.strictEqual(context.testApi.calculateCombatSpellDamage("Indirekt", 5, 2, 1, 0).total, 6);

  const summoning = context.testApi.calculateSummoningOutcome(5, 3, 0, 2, 6);
  assert.strictEqual(summoning.netHits, 2);
  assert.strictEqual(summoning.services, 2);
  assert.strictEqual(summoning.drain, 3);
  assert.strictEqual(summoning.drainDamage, 1);
  assert.strictEqual(summoning.drainDamageType, "Betäubung");

  const updates = {};
  context.testApi.computeMagicDerived(
    { sr6_magic_traditionsattribut_1: "Logik" },
    { magie_resonanz: 6, logik: 5, willenskraft: 4, intuition: 3 },
    { hexerei: 5, beschwoeren: 4, astral: 3, nahkampf: 2 },
    updates
  );
  assert.strictEqual(updates.sr6_magic_spruchzauberei, "11");
  assert.strictEqual(updates.sr6_magic_beschwoeren, "10");
  assert.strictEqual(updates.sr6_magic_entzug_widerstand, "9");
  assert.strictEqual(updates.sr6_magic_waffenloser_kampf, "7");
  assert.strictEqual(updates.sr6_magic_waffenfoki, "6");
};
