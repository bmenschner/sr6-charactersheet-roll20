const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runRolltemplateTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/rolls/display.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { buildCalcDetailGroups, appendPoolInfoGroupTemplateFields, appendDebugDetailsTemplateFields, buildDetailsDice, appendDetailsDiceTemplateFields };`,
    context
  );

  const rows = [
    { label: "Logik", value: "6", groupKey: "component:Logik", componentId: "probe_logik" },
    { label: "Intuition", value: "5", groupKey: "component:Intuition", componentId: "probe_intuition" },
    { label: "Firewall", value: "4", groupKey: "firewall", componentId: "pool_firewall" },
    { label: "Verteidigungswert Firewall", value: "4", groupKey: "combat_defense_value", componentId: "defense_firewall" },
  ];
  const groups = context.testApi.buildCalcDetailGroups(rows, "Wert", {});

  assert.deepStrictEqual(Array.from(groups.sourceGroups, (group) => group.key), [
    "formula",
    "firewall",
    "combat_defense_value",
  ]);
  assert.strictEqual(groups.sourceGroups[0].title, "Formelberechnung");
  assert.ok(groups.sourceGroups[0].details.includes("Logik: 6"));
  assert.ok(groups.sourceGroups[0].details.includes("Intuition: 5"));
  assert.ok(groups.sourceGroups[1].details.includes("Firewall: 4"));
  assert.ok(groups.sourceGroups[2].details.includes("Firewall: 4"));

  const poolParts = [];
  context.testApi.appendPoolInfoGroupTemplateFields(poolParts, groups.sourceGroups);
  assert.ok(poolParts.includes("{{pool_info_sources_title=Formelberechnung}}"));
  assert.ok(poolParts.includes("{{pool_info_sources_2_title=Firewallberechnung}}"));
  assert.ok(poolParts.includes("{{pool_info_sources_3_title=Verteidigungswertberechnung}}"));

  const debugParts = [];
  context.testApi.appendDebugDetailsTemplateFields(debugParts, groups);
  assert.ok(debugParts.includes("{{debug_details_enabled=1}}"));
  assert.ok(debugParts.includes("{{debug_details_sources_3_title=Verteidigungswertberechnung}}"));

  const dice = context.testApi.buildDetailsDice(
    [1, 2, 5, 6, 4, 6, 3],
    [6, 3],
    20,
    [
      { isFate: false },
      { isFate: false },
      { isFate: false },
      { isFate: false, isExploded: true },
      { isFate: false, isExploded: true },
      { isFate: true, isExploded: true },
      { isFate: false, isExploded: true, isFateExplosion: true },
    ]
  );
  const diceParts = [];
  context.testApi.appendDetailsDiceTemplateFields(diceParts, dice);
  assert.ok(diceParts.includes("{{d1_fail=1}}"));
  assert.ok(diceParts.includes("{{d3_success=1}}"));
  assert.ok(diceParts.some((part) => part.includes("success_exploded")));
  assert.ok(diceParts.some((part) => part.includes("fate_exploded")));
  assert.ok(context.testApi.buildDetailsDice(new Array(30).fill(4), [], 20).length === 20);
};
