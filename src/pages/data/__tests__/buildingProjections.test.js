import { extraInputs } from '../utils/presetInputs';
import { buildingPages } from '../utils/buildingProjections';
import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import models from '../schemas/buildingFormulas.json';

const config = REMAINING_CONFIGS.X;
const { calculateTables } = buildingPages(config);
function project(id, overrides = {}) {
  const inputs = Object.fromEntries(config.fields.filter(f => f.sheet === (id === 'xa' ? 'X.a-RM' : 'X.b-RM'))
    .map(f => [f.key, models[id][f.ref] * (f.unit === '%' ? 100 : 1)]));
  const tables = calculateTables({ ...inputs, ...overrides }, id)[id];
  const cells = Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
    row.calculations?.flatMap((cell, i) => cell ? [[row.formulaRefs[i], cell]] : []) || [])));
  expect(Object.values(cells).filter(c => /\bNaN\b|undefined|Excel|workbook|Unit\.[a-z]/i.test(c.formula))).toHaveLength(0);
  return cells;
}

test('residential floor space uses the annual factor and elapsed years', () => {
  const cells = project('xa');
  expect(cells.H20.value).toBeCloseTo(31.6004202963, 8);
  expect(cells.H20.formula).toContain('2025 − 2021 = 4');
  expect(cells.G810.value).toBeCloseTo(0.30396641749, 8);
  expect(cells.J214.sourceLines.join(' ')).toContain('IX');
  expect(project('xa', { xa_M20: 34 }).H20.value).toBeCloseTo(34);
});

test('commercial results use the Default pathway only for missing or invalid levels', () => {
  const missing = project('xb');
  const defaults = project('xb', { xb_E8: 2, xb_E9: 2 });
  expect(Object.values(missing).every(c => Number.isFinite(c.value))).toBe(true);
  expect(missing.M396.value).toBe(defaults.M396.value);
  expect(missing.M396.value).toBeCloseTo(0.7990194278393394, 10);
  expect(missing.M428.value).toBeCloseTo(0.16869300339942553, 10);
  const explicit = project('xb', { xb_E8: 1, xb_E9: 4 });
  expect(explicit.M396.formula).not.toContain('Default pathway');
  expect(explicit.M396.value).not.toBe(missing.M396.value);
  expect(missing.M396.formula).toContain('Default pathway');
  const partial = project('xb', { xb_E8: 0, xb_E9: 3 });
  const cells = project('xb', { xb_E8: 2, xb_E9: 3 });
  expect(Object.values(cells).every(c => Number.isFinite(c.value))).toBe(true);
  expect(partial.M428.value).toBe(cells.M428.value);
  expect(cells.M396.value).toBeCloseTo(0.79901942784, 8);
  expect(cells.M428.value).toBeCloseTo(0.1686930034, 8);
  expect(cells.AO428.label).toContain('2050');
  expect(cells.AP350.label).toContain('2050');
});

test('temperature and water use come from editable building inputs', () => {
  const cells = project('xa', { preset_xa_B362: '50' });
  expect(cells.H518.formula).toContain('50');
  expect(cells.H518.sourceLines.join(' ')).not.toContain('Hot water temperature');
  const commercial = project('xb', { preset_xb_N291: '7' });
  expect(commercial.N291.value).toBe(7);
  expect(commercial.O291.value).toBe(4);
});

test.each([2, 3])('commercial level %i reads every penetration input and recalculates edits', level => {
  const medium = 'G' + (31 + level), high = 'G' + (36 + level);
  const start = 'G' + (113 + level), end = 'AJ' + (113 + level);
  const api = extraInputs('X.b-RM', { [medium]: 0.41, [high]: 0.23, [start]: 0.1, [end]: 0.39 });
  const values = { ...api, xb_E8: level, xb_E9: level };
  const base = project('xb', values);
  expect(base.G340.value).toBeCloseTo(41);
  expect(base.G341.value).toBeCloseTo(23);
  const cells = project('xb', { ...values,
    ['preset_xb_' + medium]: '42', ['preset_xb_' + high]: '24',
    ['preset_xb_' + start]: '20', ['preset_xb_' + end]: '78' });
  expect(cells.G340.value).toBeCloseTo(42);
  expect(cells.G341.value).toBeCloseTo(24);
  // First annual step of the 29-year interpolation rises from 11% to 22%.
  expect(base.M181.value).toBeGreaterThan(0);
  expect(cells.M181.value).toBeCloseTo(2 * base.M181.value, 10);
  expect(cells.G340.sourceLines.join(' ')).not.toContain('42%');
});
