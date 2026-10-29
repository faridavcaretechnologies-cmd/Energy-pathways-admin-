import audit from "./hydrocarbonWorkbookAudit.json";
import {
  HYDROCARBON_SECTIONS, HYDROCARBON_FIELDS, HYDROCARBON_FIELD_MAP,
  INITIAL_HYDROCARBON_VALUES, HYDROCARBON_DRAFT_KEY,
  validateHydrocarbon, pickHydrocarbonInputs, readHydrocarbonDraft
} from "./hydrocarbonDataConfig";

test("all five worksheets reconcile to the independent cell audit without duplicates or calculated results", () => {
  expect(HYDROCARBON_SECTIONS.map((section) => section.sheet)).toEqual(["I.a- KS", "I.b-KS", "I.c-KS", "I.d-KS", "I.e-KS"]);
  expect(new Set(HYDROCARBON_FIELDS.map((field) => field.key)).size).toBe(HYDROCARBON_FIELDS.length);
  expect(new Set(HYDROCARBON_FIELDS.map((field) => field.source)).size).toBe(HYDROCARBON_FIELDS.length);
  audit.sheets.forEach((sheet) => {
    const fields = HYDROCARBON_FIELDS.filter((field) => field.source.startsWith(`${sheet.sheet}!`));
    expect(sheet.manualNumericInputs.length + sheet.excludedNumericCells.length).toBe(sheet.numericNonFormulaCount);
    expect(fields.map((field) => field.ref).sort()).toEqual([
      ...sheet.manualNumericInputs, ...sheet.specialTextInputs, ...sheet.normalizedConstantInputs.map((cell) => cell.ref)
    ].sort());
    const calculated = new Set(sheet.dependentFormulaCells);
    expect(fields.some((field) => calculated.has(field.ref))).toBe(false);
  });
  expect(validateHydrocarbon(INITIAL_HYDROCARBON_VALUES)).toEqual({});
});

test("only reviewed constant formulas, including unit conversions, are normalized into inputs", () => {
  const unitHelpers = { ia: ['$O$36', 'N26'], ib: [], ic: [], id: [], ie: [] };
  HYDROCARBON_FIELDS.filter((field) => field.kind === "normalized-constant").forEach((field) => {
    let formula = field.formula;
    unitHelpers[field.section].forEach((ref) => { formula = formula.replace(ref, '1'); });
    formula = formula.replace(/Unit\.(MW|GW|ha)|INRCr|INRLac|INRm/g, '1');
    expect(formula).toMatch(/^[0-9+*/().% ^-]+$/);
  });
  expect(INITIAL_HYDROCARBON_VALUES.ia_G36).toBe("0.332");
  expect(INITIAL_HYDROCARBON_VALUES.ia_N80).toBe("41.6");
  expect(INITIAL_HYDROCARBON_VALUES.ia_H96).toBe("0.0126");
  expect(INITIAL_HYDROCARBON_VALUES.ib_G223).toBe("60");
  expect(INITIAL_HYDROCARBON_VALUES.id_E35).toBe("40");
  expect(HYDROCARBON_FIELD_MAP.ia_I70).toBeUndefined();
  expect(HYDROCARBON_FIELD_MAP.ic_F107).toBeUndefined();
});

test("future-year manual values and historical CCS assumptions retain source precision and units", () => {
  expect(INITIAL_HYDROCARBON_VALUES.ia_N60).toBe("0");
  expect(INITIAL_HYDROCARBON_VALUES.ia_I69).toBe("58.326");
  expect(INITIAL_HYDROCARBON_VALUES.ic_F67).toBe("30");
  expect(INITIAL_HYDROCARBON_VALUES.ic_G67).toBe("45");
  expect(INITIAL_HYDROCARBON_VALUES.ib_I106).toBe("-");
  expect(Number(INITIAL_HYDROCARBON_VALUES.ib_G84)).toBeCloseTo(68.95578551269991, 11);
  expect(INITIAL_HYDROCARBON_VALUES.ie_M29).toBe("29.7");
  expect(HYDROCARBON_FIELD_MAP.ic_H60.hidden).toBe(true);
  expect(HYDROCARBON_FIELD_MAP.id_E61.hidden).toBe(true);
});

test("percentage totals, numeric text, negative costs and decimal deltas are validated", () => {
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ib_F84: "99" }).ib_F84).toContain("99%");
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ic_D43: "90" }).ic_D43).toContain("90%");
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ic_G52: "10" }).ic_G52).toContain("10%");
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ie_G19: "101" }).ie_G19).toContain("100%");
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ib_M223: "-1" }).ib_M223).toContain("positive");
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ie_G19: "0x10" }).ie_G19).toContain("valid number");
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ic_E106: "-0.1" })).toEqual({});
  expect(validateHydrocarbon({ ...INITIAL_HYDROCARBON_VALUES, ic_H60: "" })).toEqual({});
});

test("drafts restore only registered inputs and preserve hidden data", () => {
  sessionStorage.setItem(HYDROCARBON_DRAFT_KEY, "invalid json");
  expect(readHydrocarbonDraft(sessionStorage)).toBeNull();
  sessionStorage.setItem(HYDROCARBON_DRAFT_KEY, JSON.stringify({version:1,values:{ie_G19:3,ic_H60:"0.9",ia_I70:"999",unknown:"no"}}));
  const values = readHydrocarbonDraft(sessionStorage);
  expect(values.ie_G19).toBe("3");
  expect(values.ic_H60).toBe("0.9");
  expect(values.ia_I70).toBeUndefined();
  expect(pickHydrocarbonInputs(values)).not.toHaveProperty("unknown");
});

test("every displayed table, row and year column has a direct manual input", () => {
  HYDROCARBON_SECTIONS.forEach((section) => section.tables.forEach((table) => {
    expect(table.rows.length).toBeGreaterThan(0);
    table.rows.forEach((row) => {
      const fields = [...row.cells, row.notes, row.delta].filter(Boolean);
      expect(fields.length).toBeGreaterThan(0);
      expect(fields.every((field) => field.kind === 'manual' && !field.hidden)).toBe(true);
    });
    table.columns.forEach((_, index) => expect(table.rows.some((row) => row.cells[index])).toBe(true));
  }));
  expect(HYDROCARBON_SECTIONS[0].tables.map((table) => table.title)).toEqual(['Conversion efficiency of combined cycle gas turbine']);
  expect(HYDROCARBON_SECTIONS[0].tables[0].columns).toEqual(['2021']);
});
