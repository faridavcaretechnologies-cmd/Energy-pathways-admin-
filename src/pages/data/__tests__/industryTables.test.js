import { industryPages } from '../utils/industryTables';
import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import models from '../schemas/industryFormulas.json';

const config = REMAINING_CONFIGS.XI;
const { calculateTables } = industryPages(config);
const inputs = Object.fromEntries(config.fields.map(field =>
  [field.key, models.xi[field.ref] * (field.unit === '%' ? 100 : 1)]
));

function calculate(changes = {}) {
  const tables = calculateTables({ ...inputs, ...changes }, 'xi').xi;
  return Object.fromEntries(tables.flatMap(table => table.rows.flatMap(row =>
    row.calculations?.flatMap((cell, i) => cell ? [[row.formulaRefs[i], cell]] : []) || []
  )));
}

test('industry explains energy intensity, fuel costs and emissions', () => {
  const cells = calculate();
  expect(Object.keys(cells)).toHaveLength(3927);
  expect(Object.values(cells).every(c => Number.isFinite(c.value) && !/NaN|undefined|workbook|Excel/.test(c.formula))).toBe(true);
  expect(cells.H22.value).toBeCloseTo(0.82074297037, 10);
  expect(cells.H22.formula).toContain('2025 − 2021 = 4');
  expect(cells.H22.formula).toContain('-0.28%');
  expect(cells.H22.sourceLines.join(' ')).not.toContain('-0.28%');
  expect(cells.H405.value).toBeCloseTo(1.111326491566, 9);
  expect(cells.G437.value).toBeCloseTo(12.24883, 6);
  expect(cells.G483.value).toBeCloseTo(9.30091308334, 9);
  expect(cells.G483.sourceLines.join(' ')).toContain('Solid fuel');
  expect(cells.H706.formula).toContain('Steel fuel level = 5');
});

test('panel values override defaults and missing inputs propagate', () => {
  const cells = calculate({ xi_G22: 1, xi_E10: 1, xi_G191: 50, xi_G40: '' });
  expect(cells.H22.value).toBeCloseTo(0.9972 ** 4, 10);
  expect(cells.G382.value).toBe(50);
  expect(cells.G391.value).toBe(50);
  expect(cells.H40.value).toBeNaN();
});

test('annual rates update the matching industry level and keep percentages editable', () => {
  const cells = calculate({ xi_G22: 1, preset_xi_N22: '-2' });
  expect(cells.H22.value).toBeCloseTo(0.98 ** 4, 10);
  expect(cells.H22.supporting.map(field => field.raw)).toEqual(['-2', '-0.52', '-0.8', '-1']);
  expect(cells.H22.formula).toContain('-2%');
  expect(cells.H22.sourceLines.join(' ')).not.toContain('-2%');
});
