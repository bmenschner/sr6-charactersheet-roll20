const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = function runRiggingTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const sourceFiles = [
    "src/workers/core/helpers.js",
    "src/workers/domains/combat/calculation.js",
    "src/workers/domains/rigging/calculation.js",
    "src/workers/rolls/compute.js",
  ];
  const source = sourceFiles.map((file) => fs.readFileSync(path.join(rootDir, file), "utf8")).join("\n");
  const context = { console: console, Math: Math };
  vm.createContext(context);
  vm.runInContext(
    `${source}\nthis.testApi = { computeRiggingDerived, buildRiggingVehicleDataFromLookup, getRiggingVehicleProbeValue, getRiggingVehicleAttackValue, getRiggingVehicleDefenseValue, getRiggingVehicleMonitorValue, resolveMonitorPoolModifier };`,
    context
  );

  const totals = { reaktion: 4, intuition: 5, willenskraft: 3 };
  const baseValues = {
    sr6_initiative_physisch_w6: "2",
    sr6_rigging_angriff: "3",
    sr6_rigging_schleicher: "2",
    sr6_rigging_datenverarbeitung: "6",
    sr6_rigging_firewall: "4",
    sr6_rigging_initiative_modifikator: "1",
    sr6_rigging_initiative_w6_modifikator: "1",
    sr6_rigging_angriffswert_modifikator: "0",
    sr6_rigging_verteidigungswert_modifikator: "0",
  };

  const arUpdates = {};
  context.testApi.computeRiggingDerived({ ...baseValues, sr6_rigging_modus: "AR" }, totals, {}, arUpdates);
  assert.strictEqual(arUpdates.sr6_rigging_initiative, "9");
  assert.strictEqual(arUpdates.sr6_rigging_initiative_w6, "2");

  const wiredUpdates = {};
  context.testApi.computeRiggingDerived(
    { ...baseValues, sr6_rigging_modus: "VR Kalt", sr6_rigging_verbindung: "Kabel" },
    totals,
    {},
    wiredUpdates
  );
  assert.strictEqual(wiredUpdates.sr6_rigging_initiative, "11");
  assert.strictEqual(wiredUpdates.sr6_rigging_initiative_w6, "3");

  const wifiUpdates = {};
  context.testApi.computeRiggingDerived(
    { ...baseValues, sr6_rigging_modus: "VR Heiss", sr6_rigging_verbindung: "WiFi" },
    totals,
    {},
    wifiUpdates
  );
  assert.strictEqual(wifiUpdates.sr6_rigging_initiative, "12");
  assert.strictEqual(wifiUpdates.sr6_rigging_initiative_w6, "4");

  const rawVehicleValues = {
    sr6_attr_reaktion_gesamtwert: "4",
    sr6_attr_geschicklichkeit_gesamtwert: "3",
    sr6_attr_intuition_gesamtwert: "5",
    sr6_attr_logik_gesamtwert: "6",
    sr6_skill_steuern_gesamtwert: "7",
    sr6_skill_mechanik_gesamtwert: "5",
    sr6_skill_mechanik_spezialisierung: "Geschütze",
    sr6_skill_mechanik_expertise: "",
    sr6_skill_heimlichkeit_gesamtwert: "4",
    sr6_skill_wahrnehmung_gesamtwert: "3",
    sr6_rigging_fahrzeug_handling: "4",
    sr6_rigging_fahrzeug_handling_gelaende: "6",
    sr6_rigging_fahrzeug_handling_modifikator: "1",
    sr6_rigging_fahrzeug_handling_umgebung: "Gelände",
    sr6_rigging_fahrzeug_rumpf: "8",
    sr6_rigging_fahrzeug_rumpf_modifikator: "0",
    sr6_rigging_fahrzeug_panzerung: "5",
    sr6_rigging_fahrzeug_panzerung_modifikator: "1",
    sr6_rigging_fahrzeug_pilot: "4",
    sr6_rigging_fahrzeug_pilot_modifikator: "1",
    sr6_rigging_fahrzeug_sensor: "3",
    sr6_rigging_fahrzeug_sensor_modifikator: "1",
    sr6_rigging_fahrzeug_agentenstufe: "3",
    sr6_rigging_fahrzeug_riggerkontrolle: "2",
    sr6_rigging_fahrzeug_manoevrieren: "5",
    sr6_rigging_fahrzeug_zielerfassung: "6",
    sr6_rigging_fahrzeug_ausweichen: "4",
    sr6_rigging_fahrzeug_stealth: "3",
    sr6_rigging_fahrzeug_clearsight: "2",
  };
  const vehicle = context.testApi.buildRiggingVehicleDataFromLookup((key) => rawVehicleValues[key]);
  assert.strictEqual(vehicle.handlingSchwellenwert, 7);
  assert.strictEqual(vehicle.pilot, 5);
  assert.strictEqual(vehicle.sensor, 4);

  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("handling", "Remote", vehicle).value, 11);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("handling", "Eingesprungen (VR)", vehicle).value, 14);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("weapon_attack", "Eingesprungen (VR)", vehicle).value, 15);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("handling", "Autonom", vehicle).value, 10);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("weapon_attack", "Autonom", vehicle).value, 10);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("defense", "Autonom", vehicle).value, 9);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("stealth", "Autonom", vehicle).value, 8);
  assert.strictEqual(context.testApi.getRiggingVehicleProbeValue("perception", "Autonom", vehicle).value, 6);
  assert.strictEqual(context.testApi.getRiggingVehicleAttackValue("Autonom", vehicle), 9);
  assert.strictEqual(context.testApi.getRiggingVehicleDefenseValue("Autonom", vehicle), 11);
  assert.strictEqual(context.testApi.getRiggingVehicleMonitorValue(vehicle), 12);

  const lookup = (key) => key === "sr6_monitor_pool_mod" ? "-3" : "0";
  assert.strictEqual(context.testApi.resolveMonitorPoolModifier(lookup, "rigging_vehicle"), -3);
  assert.strictEqual(context.testApi.resolveMonitorPoolModifier(lookup, "vehicle_system"), 0);
};
