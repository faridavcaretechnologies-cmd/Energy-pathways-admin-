import { applyScenarios } from '../config/assumptions';
import { extraInputs } from '../utils/presetInputs';
import { transportPages } from '../utils/transportTables';
import models from '../schemas/transportFormulas.json';
import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';

const config = REMAINING_CONFIGS.XII;
const { calculateTables } = transportPages(config);
function project(id, changes = {}) {
  const section = config.sections.find(s => s.id === id);
  const values = Object.fromEntries(config.fields.filter(f => f.sheet === section.sheet)
    .map(f => [f.key, models[id][f.ref] * (f.unit === '%' ? 100 : 1)]));
  const tables = calculateTables({ ...values, ...changes }, id)[id];
  return Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
    row.calculations?.flatMap((cell, i) => cell ? [[row.formulaRefs[i], cell]] : []) || []
  )));
}

test.each([['xiia', 6762], ['xiib', 1443]])('%s calculates transport results with readable explanations', (id, count) => {
  const cells = project(id);
  expect(Object.keys(cells)).toHaveLength(count);
  expect(Object.values(cells).every(c => Number.isFinite(c.value) && !/undefined|NaN|Unit\.|Excel|workbook/.test(c.formula))).toBe(true);
  if (id === 'xiia') {
    expect(cells.G1042.value).toBeCloseTo(12.55054701457, 9);
    expect(cells.G1596.value).toBeCloseTo(84.71202631757, 9);
    expect(cells.G552.formula).toContain('5%');
    expect(cells.G552.sourceLines.join(' ')).not.toContain('5%');
    expect(cells.G18.sourceLines.join(' ')).toContain('GDP');
  } else {
    expect(cells.G414.value).toBeCloseTo(29.53865841925, 9);
    expect(cells.G431.value).toBeCloseTo(-0.13820975816, 9);
  }
});

test('passenger demand and population use linked API values', () => {
  const cells = project('xiia', { xiia_G27: '200', xiia_G125: '50000000' });
  expect(cells.G18.value).toBe(4000);
  expect(cells.G18.sourceLines).toHaveLength(0);
});

test('freight efficiency uses the annual percentage and propagates missing values', () => {
  const cells = project('xiib', { xiib_F56: '-2', xiib_G56: '1', xiib_G57: '' });
  expect(cells.H56.value).toBeCloseTo(0.92);
  expect(cells.H56.formula).toContain('1 + (-0.02 * 4)');
  expect(cells.H57.value).toBeNaN();
});

test('maintenance uses the entered percentage of purchase cost', () => {
  const cells = project('xiia', { preset_xiia_O550: '10' });
  expect(cells.G552.value).toBeCloseTo(0.000248, 10);
  expect(cells.G552.formula).toContain('10%');
  expect(cells.G552.sourceLines.join(' ')).not.toContain('10%');
});

test.each([2, 3])('rail shares use the selected freight and passenger levels %i', level => {
  const freight = 1418 + level, passenger = 1424 + (5 - level);
  const choices = applyScenarios({}, transportPages(config).config.fields.filter(f => f.sheet === 'XII.a-ND,KS'),
    { E40: level, E36: 5 - level }, 'XII.a-ND,KS');
  expect(choices.xiia_Q1423).toBe(String(level));
  expect(choices.xiia_E10).toBe(String(5 - level));
  const api = extraInputs('XII.a-ND,KS', { ['R' + freight]: 0.1, ['S' + freight]: 0.2,
    ['R' + passenger]: 0.3, ['S' + passenger]: 0.4 });
  const values = { ...choices, ...api, xiia_G1243: '10', xiia_H1243: '20' };
  const base = project('xiia', values);
  expect(base.G1431.value).toBeCloseTo(1);
  // H1430 uses the 2016–17 shares (S), while H1431–33 use 2021–22 (T).
  const passengerVolume = base.H1433.value / ((5 - level) * 0.02);
  expect(base.H1430.value).toBeCloseTo(passengerVolume * (1 - 2 * 0.4) + 20 * (1 - 0.2), 9);
  expect(base.G1432.value).toBeCloseTo(3);
  const cells = project('xiia', { ...values,
    ['preset_xiia_R' + freight]: '11', ['preset_xiia_S' + freight]: '21',
    ['preset_xiia_R' + passenger]: '31', ['preset_xiia_S' + passenger]: '41' });
  expect(cells.G1431.value).toBeCloseTo(1.1);
  expect(cells.H1431.value).toBe(base.H1431.value);
  expect(cells.G1432.value).toBeCloseTo(3.1);
  expect(cells.H1432.value).toBe(base.H1432.value);
  expect(cells.H1430.value).toBeCloseTo(passengerVolume * (1 - 2 * 0.41) + 20 * (1 - 0.21), 9);
  expect(cells.G1431.formula).toContain('Dedicated freight corridor');
  expect(cells.G1432.formula).toContain('High-speed rail');
});
