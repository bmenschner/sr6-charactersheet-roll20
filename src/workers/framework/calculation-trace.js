// BEGIN MODULE: workers/framework/calculation-trace
function buildSr6CalculationTraceRows(calculation, options = {}) {
  if (!calculation || !Array.isArray(calculation.components)) return [];

  const prefix = options.labelPrefix ? `${options.labelPrefix} ` : "";
  const totalLabel = `${prefix}${options.totalLabel || "Gesamtwert"}`;
  const rows = calculation.components.map((component) => ({
    label: `${prefix}${component.label}`,
    value: `${parseNumber(component.value)}`,
    poolComponent: component.role === "pool",
    groupKey: component.group || "general",
    componentId: component.id || "",
    source: component.source || "",
  }));

  if (!rows.some((row) => row.label === totalLabel)) {
    rows.push({
      label: totalLabel,
      value: `${parseNumber(calculation.total)}`,
      poolComponent: false,
      groupKey: options.groupKey || "general",
      componentId: `${calculation.id || "calculation"}.total`,
      source: "calculation",
    });
  }

  return rows;
}
// END MODULE: workers/framework/calculation-trace
