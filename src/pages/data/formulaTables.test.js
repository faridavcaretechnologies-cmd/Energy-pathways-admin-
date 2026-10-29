import withFormulaTables, { formulaOnlyTables } from './formulaTables';
import layouts from './formulaWorkbookLayouts.json';
import { NUCLEAR_SECTIONS } from './nuclearDataConfig';
import { RENEWABLE_SECTIONS } from './renewableDataConfig';
import { BIOENERGY_SECTIONS } from './bioenergyDataConfig';
import { GRID_STORAGE_CONFIG } from './gridStorageDataConfig';

const inputs = tables => tables.flatMap(t => t.rows.flatMap(r => r.cells.filter(Boolean)));

test.each([
  ['II-ND', NUCLEAR_SECTIONS.flatMap(s => s.tables)],
  ...RENEWABLE_SECTIONS.map(s => [s.sheet, s.tables]),
  ...BIOENERGY_SECTIONS.map(s => [s.sheet, s.tables]),
  ...GRID_STORAGE_CONFIG.sections.map(s => [s.sheet, s.tables])
])('%s restores calculated tables without changing input objects or duplicating API fields', (sheet, tables) => {
  const restored = withFormulaTables(sheet, tables);
  expect(inputs(restored).map(f => f.key).sort()).toEqual(inputs(tables).map(f => f.key).sort());
  inputs(restored).forEach(field => expect(inputs(tables)).toContain(field));
  expect(restored.some(t => t.rows.some(r => r.cells.includes(null)))).toBe(true);
});

test('formula-only sheets have tables containing only dash placeholders', () => {
  for (const sheet of ['V.e-PB', 'VII.a-KS']) {
    const tables = withFormulaTables(sheet, []);
    expect(tables.length).toBeGreaterThan(0);
    expect(tables.every(t => t.rows.every(r => r.cells.every(c => c === null)))).toBe(true);
  }
});

test('GDP chosen scenarios are restored without copying cached results', () => {
  const tables = formulaOnlyTables('GDP', [], [23, 92]);
  expect(tables.map(t => t.startRow)).toEqual([51, 85]);
  expect(tables.every(t => t.rows.length === 4 && t.rows.every(r => r.cells.every(c => c === null)))).toBe(true);
});

test('layout snapshots contain source addresses and labels, never cached calculation values', () => {
  expect(Object.keys(layouts)).toHaveLength(24);
  Object.values(layouts).flat().forEach(table => table.rows.forEach(row => {
    expect(row).not.toHaveProperty('value');
    expect(row).not.toHaveProperty('formula');
    row.formulas.forEach(ref => expect(row.refs).toContain(ref));
  }));
});
