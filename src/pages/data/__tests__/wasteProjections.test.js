import { wasteTables } from '../utils/wasteProjections';
import { WASTE_CONFIG } from '../config/wasteDataConfig';
import models from '../schemas/wasteFormulas.json';

const baseline = Object.fromEntries(WASTE_CONFIG.fields.map(field =>
  [field.key, models[field.sheet][field.ref] * (field.unit === '%' ? 100 : 1)]));

function results(changes = {}) {
  const tables = Object.values(wasteTables({ ...baseline, ...changes })).flat();
  return Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
    row.calculations?.flatMap((c,i) => c ? [[row.formulaRefs[i],c]] : []) || [])));
}

test('VI explains every projected result and preserves small nonzero values', () => {
  const cells = results();
  expect(Object.keys(cells)).toHaveLength(770);
  expect(cells.F393).toBeUndefined();
  expect(cells.F394.value).toBe(0);
  expect(cells.F394.sourceLines).toEqual([]);
  expect(cells.F394.preset.raw).toBe('0');
  expect(results({ 'preset_VI-KS_F394': '2.5' }).F394.value).toBe(2.5);
  expect(cells.F396.value).toBe(0);
  for (const cell of Object.values(cells)) {
    expect(Number.isFinite(cell.value)).toBe(true);
    expect(cell.formula).not.toMatch(/NaN|undefined|unavailable|Excel|workbook|\^|INDEX\(/i);
    if (cell.value) expect(Number(cell.displayValue)).not.toBe(0);
  }
  expect(cells.I34.formula).toContain('2025 − 2016 = 9 years');
  expect(cells.I34.formula).toContain('Data Sheet');
  expect(cells.I34.sourceLines.join(' ')).not.toContain('Data Sheet');
  expect(cells.I87.value).toBeCloseTo(7954.10498, 5);
  expect(cells.I102.value).toBeCloseTo(92.79583566, 6);
  expect(cells.F156.displayValue).toBe('0.000000000244764');
  expect(cells.I291.value).toBeCloseTo(0.00001093809286, 12);
  expect(cells.I306.value).toBeCloseTo(0.000024642203, 11);
  expect(cells.I341.value).toBeCloseTo(2.344921622, 8);
  expect(cells.I364.value).toBeCloseTo(0.000032814279, 11);
  expect(cells.M271.formula).toContain('No rural share follows 2050');
});

test('VI recalculates dependent steps, preserves zero and leaves missing inputs unavailable', () => {
  const cells = results({ vi_E7: 1, vi_I290: 50, vi_H87: 1000, vi_F82: 0 });
  expect(cells.I286.value).toBe(cells.I34.value);
  expect(cells.I291.formula).toContain('50 ÷ 100');
  expect(cells.I82.value).toBe(cells.H82.value);
  const missing = results({ vi_G102: '' });
  expect(missing.I107.value).toBeNaN();
  expect(missing.I291.value).toBeNaN();
  expect(missing.I107.formula).toContain('missing');
});

test('editing a reference capacity recalculates the waste share', () => {
  const base = results();
  const changed = results({ 'preset_VI-KS_S63': '58952' });
  expect(changed.G34.value).toBeCloseTo(base.G34.value / 2, 10);
  expect(changed.G34.formula).toContain('58952 MW');
  expect(changed.G34.sourceLines.join(' ')).not.toContain('58952');
});
