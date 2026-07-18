// BEGIN MODULE: workers/domains/attributes/calculation
function calculateAttributeValue(attributeName, baseValue, modifierValue, storedTotal) {
  const hasExplicitComponents =
    `${baseValue === undefined || baseValue === null ? "" : baseValue}`.trim() !== "" ||
    `${modifierValue === undefined || modifierValue === null ? "" : modifierValue}`.trim() !== "";
  const base = parseNumber(baseValue);
  const modifier = parseNumber(modifierValue);
  const components = hasExplicitComponents
    ? [
        createSr6CalculationComponent(`${attributeName}.base`, "attribute", "Basis", base),
        createSr6CalculationComponent(`${attributeName}.modifier`, "attribute", "Modifikator", modifier),
      ]
    : [
        createSr6CalculationComponent(
          `${attributeName}.stored-total`,
          "attribute",
          "Gesamtwert",
          storedTotal,
          { source: "legacy-total" }
        ),
      ];

  return createSr6CalculationResult(`attribute.${attributeName}`, components, {
    total: hasExplicitComponents ? base + modifier : parseNumber(storedTotal),
    context: { attribute: attributeName, hasExplicitComponents: hasExplicitComponents },
  });
}

function calculateAttributePairValue(id, firstLabel, firstValue, secondLabel, secondValue) {
  return createSr6CalculationResult(`attribute-pair.${id}`, [
    createSr6CalculationComponent(`${id}.first`, "attribute", firstLabel, firstValue),
    createSr6CalculationComponent(`${id}.second`, "attribute", secondLabel, secondValue),
  ]);
}

function appendAttributeRequestKeys(requestKeys) {
  SR6_ATTRIBUTES.forEach((attributeName) => {
    requestKeys.push(`sr6_attr_${attributeName}_grundwert`);
    requestKeys.push(`sr6_attr_${attributeName}_modifikator`);
  });
}

function computeAttributeTotals(values, updates, totals) {
  SR6_ATTRIBUTES.forEach((attributeName) => {
    const baseKey = `sr6_attr_${attributeName}_grundwert`;
    const modifierKey = `sr6_attr_${attributeName}_modifikator`;
    const totalKey = `sr6_attr_${attributeName}_gesamtwert`;
    const calculation = calculateAttributeValue(
      attributeName,
      values[baseKey],
      values[modifierKey],
      values[totalKey]
    );

    totals[attributeName] = calculation.total;
    updates[totalKey] = String(calculation.total);
  });

  updates.sr6_attrprobe_erinnerungsvermoegen = String(
    calculateAttributePairValue("erinnerungsvermoegen", "Logik", totals.logik, "Intuition", totals.intuition).total
  );
  updates.sr6_attrprobe_heben_tragen = String(
    calculateAttributePairValue("heben_tragen", "Konstitution", totals.konstitution, "Willenskraft", totals.willenskraft).total
  );
  updates.sr6_attrprobe_menschenkenntnis = String(
    calculateAttributePairValue("menschenkenntnis", "Willenskraft", totals.willenskraft, "Intuition", totals.intuition).total
  );
  updates.sr6_attrprobe_selbstbeherrschung = String(
    calculateAttributePairValue("selbstbeherrschung", "Willenskraft", totals.willenskraft, "Charisma", totals.charisma).total
  );
}
// END MODULE: workers/domains/attributes/calculation
