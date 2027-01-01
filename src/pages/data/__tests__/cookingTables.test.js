import { cookingPages } from '../utils/cookingTables';
import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import models from '../schemas/cookingFormulas.json';

const config = REMAINING_CONFIGS.XIII;
const { calculateTables } = cookingPages(config);
const baseline = Object.fromEntries(config.fields.map(f =>
  [f.key, models.xiiia[f.ref] * (f.unit === '%' ? 100 : 1)]));

function project(changes = {}) {
  const tables = calculateTables({ ...baseline, ...changes }, 'xiiia').xiiia;
  return Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
    row.calculations?.flatMap((cell, i) => cell ? [[row.formulaRefs[i], cell]] : []) || []
  )));
}

test('cooking projections cover fuel demand, costs, stock and emissions', () => {
  const cells = project();
  expect(Object.keys(cells)).toHaveLength(8274);
  expect(Object.values(cells).every(c => Number.isFinite(c.value) && !/NaN|undefined|Excel|workbook|Unit\./.test(c.formula))).toBe(true);
  expect(cells.H495.value).toBeCloseTo(9.14352839495, 9);
  expect(cells.H275.value).toBeCloseTo(0.0000038326, 13);
  expect(cells.AA563.formula).toContain('PNG · Fuel Switching · 2020');
  expect(cells.H801.value).toBeCloseTo(3.58165897, 7);
  expect(cells.H22.sourceLines.join(' ')).toContain('GDP');
  expect(cells.H831.value).toBe(0);
});

test('panel inputs change the selected shares, demand and replacement year', () => {
  const cells = project({ xiiia_G137: 20, xiiia_H89: 0.5, xiiia_H232: 2, xiiia_F243: 20 });
  expect(cells.G138.value).toBeCloseTo(80);
  expect(cells.H495.value).toBeCloseTo(2.01215749722, 9);
  expect(cells.AA563.value).toBeCloseTo(cells.AA562.value, 10);
  expect(cells.AA563.formula).toContain('20 years');
});

test('invalid lifetime and missing rate do not produce zero projections', () => {
  const cells = project({ xiiia_F243: 0, xiiia_G137: '' });
  expect(cells.H563.value).toBeNaN();
  expect(cells.H563.formula).toContain('positive whole number');
  expect(cells.G138.value).toBeNaN();
});
