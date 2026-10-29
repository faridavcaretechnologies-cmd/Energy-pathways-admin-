import audit from './bioenergyWorkbookAudit.json';
import { BIOENERGY_FIELDS, BIOENERGY_SECTIONS, INITIAL_BIOENERGY_VALUES } from './bioenergyDataConfig';

test('five sheets account for all numeric cells without exposing formulas as inputs', () => {
  expect(BIOENERGY_FIELDS).toHaveLength(397);
  expect(new Set(BIOENERGY_FIELDS.map((field) => field.source)).size).toBe(397);
  expect(BIOENERGY_SECTIONS.map((section) => section.sheet)).toEqual(['V.a-KD','V.b-PB','V.c-PB','V.d-PB','V.e-PB']);
  audit.sheets.forEach((sheet) => {
    const refs = BIOENERGY_FIELDS.filter((field) => field.sheet === sheet.sheet).map((field) => field.ref);
    expect(refs.slice().sort()).toEqual(sheet.manualInputCells.slice().sort());
    expect(refs.some((ref) => sheet.formulaCells.includes(ref))).toBe(false);
    expect(refs.some((ref) => sheet.excludedNumericCells.some((cell) => cell.ref === ref))).toBe(false);
    expect(refs.length + sheet.excludedNumericCells.length).toBe(sheet.numericNonFormulaCount);
  });
  expect(BIOENERGY_SECTIONS[4].tables).toHaveLength(0);
});

test('preserves historical values, manual overrides, zeroes and negative deltas with correct scaling', () => {
  expect(INITIAL_BIOENERGY_VALUES.va_H23).toBe('20');
  expect(INITIAL_BIOENERGY_VALUES.va_E36).toBe('17.68');
  expect(INITIAL_BIOENERGY_VALUES.va_E37).toBe('20');
  expect(INITIAL_BIOENERGY_VALUES.va_H105).toBe('0.141');
  expect(INITIAL_BIOENERGY_VALUES.vb_F140).toBe('1728000');
  expect(INITIAL_BIOENERGY_VALUES.vb_G140).toBe('0');
  expect(INITIAL_BIOENERGY_VALUES.vb_G86).toBe('3881.55');
  expect(INITIAL_BIOENERGY_VALUES.vb_G134).toBe('19.5');
  expect(INITIAL_BIOENERGY_VALUES.vb_E130).toBe('0.08');
  expect(INITIAL_BIOENERGY_VALUES.vc_M27).toBe('0.75');
  expect(INITIAL_BIOENERGY_VALUES.vc_D44).toBe('35');
  expect(INITIAL_BIOENERGY_VALUES.vd_F36).toBe('7.33');
  expect(Number(INITIAL_BIOENERGY_VALUES.vd_E64)).toBeLessThan(0);
  expect(INITIAL_BIOENERGY_VALUES.vb_R476).toBeUndefined();
  expect(INITIAL_BIOENERGY_VALUES.vb_G487).toBeUndefined();
});
