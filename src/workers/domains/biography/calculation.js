// BEGIN MODULE: workers/domains/biography/calculation
function calculateSinVerificationPool(rating) {
  return createSr6CalculationResult("biography.sin", [
    createSr6CalculationComponent("sin.rating", "equipment", "Stufe", rating),
  ]);
}
// END MODULE: workers/domains/biography/calculation
