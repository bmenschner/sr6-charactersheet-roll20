// BEGIN MODULE: workers/domains/equipment/calculation
function calculateEquipmentProbe(sourceValue, rating, ratingMultiplier) {
  const normalizedMultiplier = Math.max(1, parseNumber(ratingMultiplier) || 1);
  const source = parseNumber(sourceValue);
  const effectiveRating = parseNumber(rating) * normalizedMultiplier;

  return createSr6CalculationResult("equipment.probe", [
    createSr6CalculationComponent("equipment.source", "equipment", "Bezugswert", source),
    createSr6CalculationComponent(
      "equipment.rating",
      "equipment",
      normalizedMultiplier === 2 ? "Stufe x2" : "Stufe",
      effectiveRating
    ),
  ], {
    context: { ratingMultiplier: normalizedMultiplier },
  });
}
// END MODULE: workers/domains/equipment/calculation
