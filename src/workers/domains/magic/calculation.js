// BEGIN MODULE: workers/domains/magic/calculation
function calculateSpellDrain(baseDrain, areaIncrease, overcast, drainModifier) {
  const base = parseNumber(baseDrain);
  const area = parseNumber(areaIncrease);
  const overcastDrain = parseNumber(overcast) * 2;
  const modifier = parseNumber(drainModifier);
  return createSr6CalculationResult("magic.spell-drain", [
    createSr6CalculationComponent("spell-drain.base", "magic_drain", "Basis", base),
    createSr6CalculationComponent("spell-drain.area", "magic_drain", "Fläche Vergrößern", area),
    createSr6CalculationComponent("spell-drain.overcast", "magic_drain", "Hochdrehen", overcastDrain),
    createSr6CalculationComponent("spell-drain.modifier", "magic_drain", "Modifikator", modifier),
  ], { total: Math.max(0, base + area + overcastDrain + modifier) });
}

function calculateCombatSpellDamage(spellType, magicValue, netHits, overcast, damageModifier) {
  const base = spellType === "Indirekt" ? Math.ceil(parseNumber(magicValue) / 2) : 0;
  const hits = Math.max(0, parseNumber(netHits));
  const overcastDamage = parseNumber(overcast);
  const modifier = parseNumber(damageModifier);
  return createSr6CalculationResult("magic.combat-spell-damage", [
    createSr6CalculationComponent("spell-damage.base", "magic_damage", "Basis", base),
    createSr6CalculationComponent("spell-damage.net-hits", "magic_damage", "Nettoerfolge", hits),
    createSr6CalculationComponent("spell-damage.overcast", "magic_damage", "Hochdrehen", overcastDamage),
    createSr6CalculationComponent("spell-damage.modifier", "magic_damage", "Modifikator", modifier),
  ], { total: Math.max(0, base + hits + overcastDamage + modifier) });
}

function calculateSummoningOutcome(summonerHits, spiritHits, drainModifier, drainResistanceHits, magicValue) {
  const netHits = parseNumber(summonerHits) - parseNumber(spiritHits);
  const drain = Math.max(0, parseNumber(spiritHits) + parseNumber(drainModifier));
  const drainDamage = Math.max(0, drain - parseNumber(drainResistanceHits));
  return {
    netHits: netHits,
    services: Math.max(0, netHits),
    drain: drain,
    drainDamage: drainDamage,
    drainDamageType: drainDamage <= 0
      ? ""
      : drainDamage > parseNumber(magicValue) ? "Körperlich" : "Betäubung",
  };
}

function appendMagicRequestKeys(requestKeys) {
  requestKeys.push("sr6_magic_traditionsattribut_1");
  requestKeys.push("sr6_magic_angriffswert_modifikator");
  requestKeys.push("sr6_magic_astralkampf_angriffswert_modifikator");
  requestKeys.push("sr6_magic_astralkampf_verteidigungswert_modifikator");
}

function computeMagicDerived(values, totals, skillTotals, updates) {
  updates.sr6_magic_magie = String(totals.magie_resonanz || 0);
  updates.sr6_magic_zauberpool = String(skillTotals.hexerei || 0);
  updates.sr6_magic_spruchzauberei = String(
    parseNumber(updates.sr6_magic_magie) + parseNumber(updates.sr6_magic_zauberpool)
  );
  updates.sr6_magic_beschwoeren = String(
    (skillTotals.beschwoeren || 0) + parseNumber(updates.sr6_magic_magie)
  );
  updates.sr6_magic_waffenloser_kampf = String(
    (skillTotals.astral || 0) + (totals.willenskraft || 0)
  );
  updates.sr6_magic_waffenfoki = String((skillTotals.nahkampf || 0) + (totals.willenskraft || 0));
  updates.sr6_magic_astrale_verteidigung = String(
    (totals.logik || 0) + (totals.intuition || 0)
  );
  updates.sr6_magic_astraler_schadenswiderstand = String(totals.willenskraft || 0);
  updates.sr6_magic_astrale_initiative = String(
    (totals.logik || 0) + (totals.intuition || 0)
  );

  const traditionKey1 = mapTraditionsattributToKey(values.sr6_magic_traditionsattribut_1);
  const traditionValue1 = traditionKey1 ? (totals[traditionKey1] || 0) : 0;

  updates.sr6_magic_entzug_widerstand = String(
    traditionValue1 + (totals.willenskraft || 0)
  );
  updates.sr6_magic_angriffswert = String(
    parseNumber(updates.sr6_magic_magie) + traditionValue1 + parseNumber(values.sr6_magic_angriffswert_modifikator)
  );
  updates.sr6_magic_astralkampf_angriffswert = String(
    (totals.magie_resonanz || 0) +
      traditionValue1 +
      parseNumber(values.sr6_magic_astralkampf_angriffswert_modifikator)
  );
  updates.sr6_magic_astralkampf_verteidigungswert = String(
    (totals.intuition || 0) + parseNumber(values.sr6_magic_astralkampf_verteidigungswert_modifikator)
  );
}
// END MODULE: workers/domains/magic/calculation
