const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runEquipmentBiographyTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/framework/calculation.js",
    "src/workers/domains/equipment/calculation.js",
    "src/workers/domains/biography/calculation.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { calculateEquipmentProbe, calculateSinVerificationPool };`,
    context
  );

  const equipment = context.testApi.calculateEquipmentProbe(5, 3, 1);
  assert.strictEqual(equipment.total, 8);
  assert.strictEqual(equipment.components[0].label, "Bezugswert");
  assert.strictEqual(equipment.components[1].label, "Stufe");

  const doubledEquipment = context.testApi.calculateEquipmentProbe(5, 3, 2);
  assert.strictEqual(doubledEquipment.total, 11);
  assert.strictEqual(doubledEquipment.components[1].label, "Stufe x2");
  assert.strictEqual(doubledEquipment.components[1].value, 6);

  const sin = context.testApi.calculateSinVerificationPool(4);
  assert.strictEqual(sin.total, 4);
  assert.strictEqual(sin.components[0].label, "Stufe");
};
