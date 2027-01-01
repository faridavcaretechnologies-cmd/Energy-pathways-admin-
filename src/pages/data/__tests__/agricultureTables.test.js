import { agriculturePages } from '../utils/agricultureTables';
import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import models from '../schemas/agricultureFormulas.json';

const config = REMAINING_CONFIGS.XIV;
const { calculateTables } = agriculturePages(config);
const baseline = Object.fromEntries(config.fields.map(f =>
  [f.key, models.xiv[f.ref] * (f.unit === '%' ? 100 : 1)]));

function project(changes = {}) {
  const tables = calculateTables({ ...baseline, ...changes }, 'xiv').xiv;
  expect(tables).toHaveLength(64);
  return Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
    row.calculations?.flatMap((cell, i) => cell ? [[row.formulaRefs[i], cell]] : []) || []
  )));
}

test('empty historical columns are hidden and partial years distinguish missing data from zero', () => {
  const tables = calculateTables(baseline, 'xiv').xiv;
  const table = id => tables.find(t => t.rows[0].id === id);
  for (const id of ['19','28','63']) {
    expect(table(id).columns).not.toContain('2010');
    expect(table(id).columns).toContain('2021');
  }
  const tractors = table('19');
  expect(tractors.rows[0].cells[tractors.columns.indexOf('2021')].ref).toBe('G19');
  expect(tractors.rows[0].formulaRefs[tractors.columns.indexOf('2025')]).toBe('H19');
  const gaps = tables.flatMap(t => t.rows.flatMap(r => r.missingCells.filter(Boolean)));
  expect(gaps).toHaveLength(5);
  expect(gaps.every(g => g.unavailableLabel === 'No data' && g.label.endsWith('2010'))).toBe(true);
  for (const id of ['245','254']) {
    expect(table(id).columns[0]).toBe('2010');
    expect(table(id).rows[0].calculations[0].value).toBe(0);
  }
});

test('agriculture projections explain growth, tractor fuel, pump demand, irrigation, emissions and costs', () => {
  const cells = project();
  expect(Object.keys(cells)).toHaveLength(1165);
  expect(cells.D73.preset.raw).toBe('500');
  expect(project({ preset_xiv_D73: '640', xiv_E8: 1 }).H248.value).toBe(640);
  expect(Object.values(cells).every(c => Number.isFinite(c.value) &&
    !/NaN|undefined|Excel|workbook|Unit\.|Intermediate value|unavailable/.test(c.formula))).toBe(true);
  expect(cells.H19.value).toBeCloseTo(1617528.86465625, 6);
  expect(cells.H19.formula).toContain('5 ÷ 100');
  expect(cells.H160.formula).toContain('2040 − 2021 = 19');
  expect(cells.H247.sourceLines.join(' ')).toContain('3.5 litres/hour');
  expect(cells.H249.value).toBeCloseTo(22.7153662342, 8);
  expect(cells.H286.value).toBeCloseTo(12.4944282455, 8);
  expect(cells.H410.value).toBeCloseTo(-28.4988515303, 8);
  expect(cells.H455.value).toBeCloseTo(11.9139865334, 8);
  expect(cells.H482.value).toBeCloseTo(83.3712034166, 8);
});

test('scenario and input changes propagate and missing values remain unavailable', () => {
  const cells = project({ xiv_E8: 1, xiv_E9: 1, xiv_E19: 0 });
  expect(cells.H19.value).toBe(1330745);
  expect(cells.H249.value).toBeCloseTo(17.5159310625, 8);
  expect(cells.K46.value).toBe(40);
  expect(cells.K46.formula).toContain('Panel');
  expect(project({ xiv_G19: '' }).H19.value).toBeNaN();
});
