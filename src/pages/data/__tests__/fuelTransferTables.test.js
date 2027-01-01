import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import { fuelTransferPages } from '../utils/fuelTransferTables';

const config = REMAINING_CONFIGS.XVII;
const { calculateTables } = fuelTransferPages(config);
const inputs = Object.fromEntries(config.fields.map(f => [f.key, ({
  49: 0, 50: 5, 51: 52, 52: 43, 61: 0.2, 62: 0.5, 63: 0.2, 71: 1, 82: 600, 127: 1, 181: 0.66
})[f.ref.slice(1)]]));
function project(id, overrides = {}) {
  const transfer = { ...inputs, ...overrides };
  const tables = calculateTables(id === 'xviia' ? transfer : {}, id, transfer)[id];
  return Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
    row.calculations.flatMap((cell,i) => cell ? [[row.formulaRefs[i],cell]] : []))));
}

test('transfer explains losses and distinguishes preset and panel costs', () => {
  const cells = project('xviia');
  expect(Object.keys(cells)).toHaveLength(701);
  expect(Object.values(cells).every(c => Number.isFinite(c.value) &&
    !/NaN|undefined|Intermediate value|#REF|workbook|Excel/.test(c.formula))).toBe(true);
  expect(cells.H196.value).toBeCloseTo(203.33260884557,9);
  expect(cells.H196.sourceLines.join(' ')).toContain('5.67%');
  expect(cells.H196.formula).toContain('0.9373');
  expect(cells.H105.value).toBeCloseTo(205.38647358139,9);
  expect(cells.H162.value).toBeCloseTo(49.30283284584,9);
  expect(cells.H231.value).toBeCloseTo(3.51352605156,9);
  expect(cells.H315.value).toBe(0);
  expect(cells.H218.sourceLines.join(' ')).toContain('Unit cost');
  expect(project('xviia',{ xviia_H26: 2 }).H218.value).toBeCloseTo(cells.H212.value*2,9);
});

test('partial years distinguish missing values from calculated zeros', () => {
  const tables = calculateTables(inputs, 'xviia').xviia;
  const refinery = tables.find(t => t.rows[0].id === '212');
  expect(refinery.rows[0].calculations[0].value).toBe(0);
  expect(refinery.rows[1].missingCells[0].formula).toContain('2021');
  expect(refinery.rows[2].missingCells[1].formula).toContain('2021');
  expect(tables.find(t => t.rows[0].id === '218').description).toContain('missing rate');
  const imports = calculateTables({}, 'xviib', inputs).xviib;
  const coal = imports.find(t => t.rows[0].id === '23');
  const index = coal.columns.indexOf('2015');
  expect(coal.rows[0].missingCells[index].formula).toContain('high estimate');
  expect(coal.rows[1].calculations[index].value).toBeCloseTo(0.7931530793,8);
  for (const start of [49,58,63,68,104,111,118]) {
    const table = imports.find(t => Number(t.rows[0].id) === start);
    expect(table.columns).not.toContain('2015');
    expect(table.rows[0].formulaRefs[table.columns.indexOf('2021')]).toBe('H'+start);
  }
});

test('imports use transfer balances for all available demand and cost years', () => {
  const cells = project('xviib');
  expect(Object.keys(cells)).toHaveLength(318);
  expect(Object.values(cells).every(c => Number.isFinite(c.value))).toBe(true);
  expect(cells.G9.formula).toContain('From XVII.a');
  expect(cells.H58.value).toBeCloseTo(295.5198585901,8);
  expect(cells.H63.value).toBeCloseTo(515.5719712701,8);
  expect(cells.H68.value).toBeCloseTo(85.2983146606,8);
  expect(cells.H23.sourceLines.join(' ')).toContain('US dollars per tonne');
  const changed = project('xviib', { xviia_H71: 0 });
  expect(changed.H50.value).toBeCloseTo(203.33260884557,9);
  expect(changed.H111.value).toBeCloseTo(changed.H50.value * cells.H29.value,9);
});
