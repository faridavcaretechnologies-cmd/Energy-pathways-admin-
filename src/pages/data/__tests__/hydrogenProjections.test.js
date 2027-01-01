import { hydrogenTables } from '../utils/hydrogenProjections';

function project(changes = {}) {
  const tables = hydrogenTables({
    viii_I35: 8.07, viii_I36: 10, viii_I37: 80, viii_I38: 2,
    viii_I47: 60, viii_I48: 72, viii_I49: 20, viii_I50: 40,
    ...changes
  });
  return Object.fromEntries(Object.values(tables).flat().flatMap(table =>
    table.rows.flatMap(row => row.calculations?.map((cell, i) => [row.formulaRefs[i], cell]) || [])
  ));
}

test('2029 hydrogen allocation, cost and emissions agree with the reference', () => {
  const cells = project();
  expect(cells.I98.value).toBeCloseTo(0.000003964852434381184, 14);
  expect(cells.J143.value).toBe(cells.I98.value);
  expect(cells.I126.value).toBeCloseTo(0.00053489, 8);
  expect(cells.I126.value).toBe(cells.I130.value);
  expect(cells.I15.sourceLines[0]).toContain('XII.a');
  expect(cells.I84.formula).toContain('93 INR/kg');
});

test('linked demand, selected shares and efficiencies flow through to fuel and costs', () => {
  const cells = project({ viii_E7: 1, viii_I15: 2, viii_I23: 50, viii_I47: 25 });
  expect(cells.I72.value).toBe(1);
  expect(cells.I78.value).toBe(4);
  expect(cells.I84.value).toBeCloseTo(93 * 3.6 / 121);
  expect(cells.I90.value).toBeCloseTo(cells.I84.value * 0.05);
  expect(cells.I112.value).toBe(2);
  expect(cells.I126.value).toBeNaN();
  expect(project({ viii_I47: 0 }).I78.value).toBeNaN();
});
