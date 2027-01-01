import models from '../schemas/gridStorageFormulas.json';
import { GRID_STORAGE_CONFIG } from '../config/gridStorageDataConfig';
import { gridTables } from '../utils/gridProjections';

const baseline = Object.fromEntries(GRID_STORAGE_CONFIG.fields.map(f =>
  [f.key, models[f.sheet][f.ref] * (f.unit === '%' ? 100 : 1)]
));

function cells(id, changes = {}) {
  const tables = gridTables({ ...baseline, ...changes }, id)[id];
  return Object.fromEntries(tables.flatMap(table =>
    table.rows?.flatMap(row => row.calculations?.flatMap((cell, i) =>
      cell ? [[row.formulaRefs[i], cell]] : []
    ) || []) || []
  ));
}

test.each([['viia', 374], ['viib', 398], ['viic', 424]])('%s explains every calculated value', (id, count) => {
  const values = Object.values(cells(id));
  expect(values).toHaveLength(count);
  for (const cell of values) {
    expect(Number.isFinite(cell.value)).toBe(true);
    expect(cell.formula).toBeTruthy();
    expect(cell.formula).not.toMatch(/NaN|undefined|Excel|workbook|Unit\.[A-Za-z]|INDEX\(|\b[A-Z]\d+\b/i);
  }
});

test('trade generation responds to load factors', () => {
  const data = cells('viia');
  expect(data.I107.value).toBeCloseTo(38.0375911254, 8);
  expect(cells('viia', { viia_I70: 0 }).I107.value).toBeLessThan(data.I107.value);
});

test('grid losses affect required supply', () => {
  expect(cells('viib').I96.value).toBeCloseTo(117.10467791, 7);
  expect(cells('viib', { viib_H31: 20 }).I96.value).toBeCloseTo(86.79798726750957 / 0.8, 7);
});

test('battery duration affects energy and generation', () => {
  const data = cells('viic');
  const shorter = cells('viic', { viic_E61: 3 });
  expect(data.I159.value).toBeCloseTo(28.41949873585, 8);
  for (const ref of ['I159', 'I151']) {
    expect(shorter[ref].value).toBeCloseTo(data[ref].value / 2, 8);
  }
  expect(shorter.I151.formula).toContain('3 hours ÷ 24');
});
