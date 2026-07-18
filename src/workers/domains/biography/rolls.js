// BEGIN MODULE: workers/domains/biography/rolls
const SR6_ROLL_DEFINITIONS_BIOGRAPHY = [
  {
    id: "sin",
    probeModel: "equipment_probe",
    matchField: "SIN",
    matchPoolPrefix: "sr6_sin_",
    titleMode: "field-short",
    titleField: "SIN",
    primaryFields: ["SIN"],
    extraFields: ["Stufe"],
    popupFields: SR6_DEFAULT_POPUP_FIELDS,
    titleFallback: "SIN",
  },
];
// END MODULE: workers/domains/biography/rolls
