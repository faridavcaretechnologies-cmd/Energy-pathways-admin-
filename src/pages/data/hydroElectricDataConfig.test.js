import source from './hydroElectricWorkbookInputs.json';
import audit from './hydroElectricWorkbookAudit.json';
import { HYDRO_FIELDS, HYDRO_SECTIONS, INITIAL_HYDRO_VALUES } from './hydroElectricDataConfig';

test('III- ND accounts for every numeric manual cell and excludes formulas and headings', () => {
  const refs = HYDRO_FIELDS.map((field) => field.source.replace('III- ND!', ''));
  expect(refs).toHaveLength(14);
  expect(new Set(refs).size).toBe(14);
  expect(refs.slice().sort()).toEqual(audit.manualInputCells.slice().sort());
  expect(refs.slice().sort()).toEqual(Object.keys(source.cells).sort());
  expect(refs.some((ref) => audit.formulaCells.includes(ref))).toBe(false);
  expect(refs.some((ref) => audit.excludedNumericCells.some((cell) => cell.ref === ref))).toBe(false);
  expect(refs.length + audit.excludedNumericCells.length).toBe(audit.numericNonFormulaCount);
});

test('preserves workbook rates, zero, cost precision and only manual load-factor years', () => {
  expect(HYDRO_SECTIONS[1].tables[0].columns).toEqual(['2021','2025','2050']);
  expect(INITIAL_HYDRO_VALUES.iii_G54).toBe('33.08');
  expect(INITIAL_HYDRO_VALUES.iii_H54).toBe('38.85');
  expect(INITIAL_HYDRO_VALUES.iii_M54).toBe('48');
  expect(INITIAL_HYDRO_VALUES.iii_P16).toBe('0');
  expect(INITIAL_HYDRO_VALUES.iii_O19).toBe('5');
  expect(INITIAL_HYDRO_VALUES.iii_D73).toBe('4');
  expect(INITIAL_HYDRO_VALUES.iii_D75).toBe('2.5');
  expect(Number(INITIAL_HYDRO_VALUES.iii_M68)).toBeCloseTo(0.06255588235294118, 14);
  for (const ref of ['G16', 'I54', 'F54', 'G58', 'G83', 'G127']) {
    expect(INITIAL_HYDRO_VALUES['iii_' + ref]).toBeUndefined();
  }
});
