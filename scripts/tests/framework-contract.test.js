const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runFrameworkContractTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/framework/calculation.js",
    "src/workers/framework/calculation-trace.js",
    "src/workers/domains/attributes/calculation.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console, SR6_ATTRIBUTES: ["konstitution", "logik", "intuition", "willenskraft", "charisma"] };
  vm.createContext(context);
  vm.runInContext(`${source}\nthis.testApi = { calculateAttributeValue, calculateAttributePairValue, computeAttributeTotals, buildSr6CalculationTraceRows };`, context);

  const attribute = context.testApi.calculateAttributeValue("konstitution", "3", "2", "99");
  assert.strictEqual(attribute.total, 5);
  assert.deepStrictEqual(Array.from(attribute.components, (component) => component.label), ["Basis", "Modifikator"]);
  assert.deepStrictEqual(Array.from(attribute.components, (component) => component.value), [3, 2]);

  const traceRows = context.testApi.buildSr6CalculationTraceRows(attribute, { groupKey: "attribute" });
  assert.deepStrictEqual(Array.from(traceRows, (row) => row.label), ["Basis", "Modifikator", "Gesamtwert"]);
  assert.strictEqual(traceRows[0].groupKey, "attribute");
  assert.strictEqual(traceRows[0].poolComponent, true);
  assert.strictEqual(traceRows[2].poolComponent, false);

  const legacyAttribute = context.testApi.calculateAttributeValue("konstitution", "", "", "7");
  assert.strictEqual(legacyAttribute.total, 7);
  assert.strictEqual(legacyAttribute.components[0].source, "legacy-total");

  const values = {
    sr6_attr_konstitution_grundwert: "3",
    sr6_attr_konstitution_modifikator: "1",
    sr6_attr_logik_grundwert: "4",
    sr6_attr_logik_modifikator: "1",
    sr6_attr_intuition_grundwert: "2",
    sr6_attr_intuition_modifikator: "2",
    sr6_attr_willenskraft_grundwert: "3",
    sr6_attr_willenskraft_modifikator: "0",
    sr6_attr_charisma_grundwert: "2",
    sr6_attr_charisma_modifikator: "1",
  };
  const updates = {};
  const totals = {};
  context.testApi.computeAttributeTotals(values, updates, totals);
  assert.strictEqual(updates.sr6_attr_konstitution_gesamtwert, "4");
  assert.strictEqual(updates.sr6_attrprobe_erinnerungsvermoegen, "9");
  assert.strictEqual(updates.sr6_attrprobe_heben_tragen, "7");
  assert.strictEqual(updates.sr6_attrprobe_menschenkenntnis, "7");
  assert.strictEqual(updates.sr6_attrprobe_selbstbeherrschung, "6");
};
