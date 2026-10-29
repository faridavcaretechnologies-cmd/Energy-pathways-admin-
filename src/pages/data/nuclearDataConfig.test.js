import source from './nuclearWorkbookInputs.json';
import audit from './nuclearWorkbookAudit.json';
import { NUCLEAR_FIELDS, NUCLEAR_SECTIONS, INITIAL_NUCLEAR_VALUES } from './nuclearDataConfig';

test('II-ND manual cells reconcile with the workbook audit without formula results', () => {
  expect(NUCLEAR_FIELDS).toHaveLength(31);
  const refs = NUCLEAR_FIELDS.map((field) => field.source.replace('II-ND!', ''));
  expect(new Set(refs).size).toBe(refs.length);
  expect(refs.slice().sort()).toEqual(audit.manualInputCells.slice().sort());
  expect(refs.slice().sort()).toEqual(Object.keys(source.cells).sort());
  expect(audit.manualInputCells.length + audit.excludedNumericCells.length).toBe(audit.numericNonFormulaCount);
  expect(refs.some((ref) => audit.formulaCells.includes(ref))).toBe(false);
  expect(refs.some((ref) => audit.excludedNumericCells.some((cell) => cell.ref === ref))).toBe(false);
});

test('only input years are displayed, including individual LWR and FBR manual overrides', () => {
  expect(NUCLEAR_SECTIONS[0].tables.map((table) => table.columns)).toEqual([['2021','2025'],['2021'],['2050']]);
  expect(INITIAL_NUCLEAR_VALUES.ii_G19).toBe('0.273');
  expect(INITIAL_NUCLEAR_VALUES.ii_H19).toBe('0.492');
  expect(INITIAL_NUCLEAR_VALUES.ii_G28).toBe('0');
  expect(INITIAL_NUCLEAR_VALUES.ii_M40).toBe('0');
  expect(INITIAL_NUCLEAR_VALUES.ii_G81).toBe('35');
  expect(INITIAL_NUCLEAR_VALUES.ii_G86).toBe('78');
  expect(INITIAL_NUCLEAR_VALUES.ii_M86).toBe('80');
  expect(Number(INITIAL_NUCLEAR_VALUES.ii_M173)).toBeCloseTo(0.09559230769230768, 14);
  expect(INITIAL_NUCLEAR_VALUES.ii_I19).toBeUndefined();
  expect(INITIAL_NUCLEAR_VALUES.ii_G102).toBeUndefined();
  expect(INITIAL_NUCLEAR_VALUES.ii_G149).toBeUndefined();
});
