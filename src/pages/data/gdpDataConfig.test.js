import source from "./gdpWorkbookInputs.json";
import audit from "./gdpWorkbookAudit.json";
import {
  GDP_FIELDS, GDP_FIELD_MAP, INITIAL_GDP_VALUES, GROWTH_ROWS, COOKING_TABLES,
  INDUSTRY_TABLES, DRAFT_STORAGE_KEY, validateGdp, cookingShareCheck,
  pickGdpInputs, readGdpDraft
} from "./gdpDataConfig";

test("every audited input has exactly one form field and source mapping", () => {
  expect(new Set(GDP_FIELDS.map((item) => item.key)).size).toBe(GDP_FIELDS.length);
  expect(new Set(GDP_FIELDS.map((item) => item.source)).size).toBe(GDP_FIELDS.length);
  const mapped = new Set(GDP_FIELDS.map((item) => item.source.replace("GDP!", "")));
  expect(Object.keys(source.cells).filter((ref) => !mapped.has(ref))).toEqual([]);
  expect(GDP_FIELDS.filter((item) => item.optional).map((item) => item.source.replace("GDP!", "")).sort()).toEqual([...audit.optionalBlankCells].sort());
  expect(validateGdp(INITIAL_GDP_VALUES)).toEqual({});
});

test("the full worksheet audit accounts for all data inputs and every excluded numeric cell", () => {
  expect(audit.manualInputCells.length + audit.excludedNumericCells.length).toBe(audit.numericNonFormulaCellCount);
  expect(audit.numericNonFormulaCellCount).toBe(947);
  const expected = [...audit.manualInputCells, ...audit.normalizedConstantInputs.map((item) => item.ref), ...audit.optionalBlankCells];
  expect(GDP_FIELDS.map((item) => item.source.replace("GDP!", "")).sort()).toEqual(expected.sort());
  const mapped = new Set(GDP_FIELDS.map((item) => item.source.replace("GDP!", "")));
  expect(audit.excludedNumericCells.filter((item) => mapped.has(item.ref))).toEqual([]);
  expect(audit.excludedNumericCells.every((item) => ["year heading", "section number", "trajectory label", "total placeholder"].includes(item.reason))).toBe(true);
  expect(source.normalizedConstantCells.slice().sort()).toEqual(audit.normalizedConstantInputs.map((item) => item.ref).sort());
});

test("unlabelled references retain Excel units and blank notes remain editable", () => {
  expect(GDP_FIELDS.filter((item) => item.referenceOnly)).toHaveLength(26);
  expect(INITIAL_GDP_VALUES.reference_A144).toBe("1000");
  expect(INITIAL_GDP_VALUES.reference_O182).toBe("70");
  expect(INITIAL_GDP_VALUES.reference_P182).toBe("65");
  expect(INITIAL_GDP_VALUES.reference_V200).toBe("0.2");
  expect(INITIAL_GDP_VALUES.reference_V206).toBe("82.8");
  expect(GDP_FIELD_MAP.ind_l2_reference_aluminium.source).toBe("GDP!E152");
  expect(INITIAL_GDP_VALUES.ind_l2_reference_aluminium).toBe("");
  const withNotes = { ...INITIAL_GDP_VALUES, telecom_high_note: "Client assumption for tower expansion" };
  expect(validateGdp(withNotes)).toEqual({});
  expect(pickGdpInputs(withNotes).telecom_high_note).toBe(withNotes.telecom_high_note);
});

test("growth covers all three trajectories and six periods without chosen results", () => {
  expect(GROWTH_ROWS).toHaveLength(3);
  expect(GROWTH_ROWS.every((row) => row.cells.length === 6)).toBe(true);
  expect(Number(INITIAL_GDP_VALUES['growth_high_val_2021-25'])).toBeCloseTo(6.9739471508518225, 12);
  expect(GDP_FIELDS.some((item) => /chosen|cagr|choice_scenario/.test(item.key))).toBe(false);
});

test("industry preserves manual baselines, source rates and paper forecasts only", () => {
  expect(GDP_FIELD_MAP.ind_l1_cement_2025).toBeUndefined();
  expect(GDP_FIELD_MAP.ind_l1_rate_cement.source).toBe("GDP!R137");
  expect(GDP_FIELD_MAP.ind_l1_rate_fertilizer.source).toBe("GDP!E138");
  expect(GDP_FIELD_MAP.ind_l1_rate_steel_middle.source).toBe("GDP!S141");
  expect(Number(INITIAL_GDP_VALUES.ind_l1_textile_2021)).toBe(0.314401);
  expect(GDP_FIELD_MAP.ind_l1_textile_2021.sourceKind).toBe("normalized-baseline");
  expect(INDUSTRY_TABLES.high.paper[0].cells.map((item) => item.source)).toEqual(["GDP!H141", "GDP!I141", "GDP!J141", "GDP!K141", "GDP!L141", "GDP!M141"]);
});

test("cooking keeps 2050 targets and manual intermediate exceptions, not formula results", () => {
  expect(INITIAL_GDP_VALUES.cook_high_t1_urban_LPG_2050).toBe("64");
  expect(GDP_FIELD_MAP.cook_high_t1_urban_LPG_2025).toBeUndefined();
  expect(GDP_FIELD_MAP.cook_high_t1_urban_PNG_2021).toBeUndefined();
  expect(GDP_FIELD_MAP.cook_high_t1_rural_Biomass_2021.sourceKind).toBe("normalized-baseline");
  expect(INITIAL_GDP_VALUES.cook_high_t1_rural_Kerosene_2035).toBe("0.5");
  expect(INITIAL_GDP_VALUES.cook_low_t2_urban_Coal_2045).toBe("0.3");
  expect(GDP_FIELDS.filter((item) => /^cook_(high|medium|low)_t\d_.*_(2025|2029|2035|2040|2045)$/.test(item.key))).toHaveLength(50);
  [1, 2, 3].forEach((trajectory) => [2025, 2029, 2035, 2040, 2045].forEach((year) => {
    expect(INITIAL_GDP_VALUES[`cook_high_t${trajectory}_rural_Coal_${year}`]).toBe("1.2");
  }));
});

test("percent validation checks full totals, residual shares, blanks, bounds and optional zero", () => {
  const values = { ...INITIAL_GDP_VALUES, cook_high_t1_urban_LPG_2050: "65" };
  expect(cookingShareCheck(COOKING_TABLES.high[0].areas[0], values, 1).valid).toBe(false);
  expect(validateGdp(values, "cooking").cook_high_t1_urban_LPG_2050).toContain("101%");
  values.cook_high_t1_urban_LPG_2021 = "99";
  expect(cookingShareCheck(COOKING_TABLES.high[0].areas[0], values, 0).valid).toBe(false);
  values.growth_high_val_2021_25 = "unused";
  values['growth_high_val_2021-25'] = "-100";
  expect(validateGdp(values, "growth")['growth_high_val_2021-25']).toContain("greater than -100");
  values['growth_high_val_2021-25'] = "0x10";
  expect(validateGdp(values, "growth")['growth_high_val_2021-25']).toBe("Enter a valid number.");
  values.passenger_sc1_l1_2021 = "";
  expect(validateGdp(values, "transport").passenger_sc1_l1_2021).toBe("Enter a value.");
  values.telecom_high_2015 = "ignored";
  values['telecom_high_2015-2030'] = "0";
  expect(validateGdp(values, "telecom")).toEqual({});
});

test("drafts reject invalid formats and never restore calculated or unknown fields", () => {
  sessionStorage.clear();
  sessionStorage.setItem(DRAFT_STORAGE_KEY, "invalid-json");
  expect(readGdpDraft(sessionStorage)).toBeNull();
  sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({ version: 1, values: { 'growth_high_val_2021-25': "9", ind_l1_cement_2025: "999", unexpected: "secret" } }));
  const draft = readGdpDraft(sessionStorage);
  expect(draft.values['growth_high_val_2021-25']).toBe("9");
  expect(draft.values.ind_l1_cement_2025).toBeUndefined();
  expect(pickGdpInputs({ ...draft.values, unknown: "no" })).not.toHaveProperty("unknown");
  expect(Object.keys(pickGdpInputs(draft.values, "growth"))).toHaveLength(18);
});
