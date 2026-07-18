// BEGIN MODULE: workers/framework/calculation
function createSr6CalculationComponent(id, group, label, value, options = {}) {
  return {
    id: `${id || ""}`,
    group: `${group || "general"}`,
    label: `${label || ""}`,
    value: parseNumber(value),
    role: options.role || "pool",
    source: options.source || "",
  };
}

function createSr6CalculationResult(id, components, options = {}) {
  const normalizedComponents = Array.isArray(components) ? components.filter(Boolean) : [];
  const calculatedTotal = normalizedComponents
    .filter((component) => component.role === "pool")
    .reduce((sum, component) => sum + parseNumber(component.value), 0);

  return {
    id: `${id || ""}`,
    total: options.total === undefined ? calculatedTotal : parseNumber(options.total),
    components: normalizedComponents,
    context: options.context && typeof options.context === "object" ? options.context : {},
  };
}
// END MODULE: workers/framework/calculation
