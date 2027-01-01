import { projectHydrocarbon } from '../utils/hydrocarbonProjections';
import { cookingRows } from '../utils/gdpProjections';

test('a reported dash in USC is skipped by the total, while an absent input stays unavailable', () => {
  const tables = [{ rows: [{ cells: [null], formulaRefs: ['I108'] }] }];
  const calculate = share => projectHydrocarbon('ib', tables, {
    ib_I104: '20', ib_I105: '30', ib_I106: share, ib_I107: '50'
  })[0].rows[0].calculations[0];
  expect(calculate('-').value).toBe(100);
  expect(calculate('-').formula).toContain('excluded from the sum');
  expect(calculate('')).toHaveProperty('value', NaN);
});

test('zero cooking shares do not invalidate the balancing fuel', () => {
  const area = { area: 'urban', rows: [
    { label: 'Coal', cells: [{ key: 'start' }, { key: 'end' }], intermediate: Array(5).fill(null) },
    { label: 'PNG', cells: [null, null], intermediate: Array(5).fill(null) }
  ] };
  const [coal, png] = cookingRows(area, { start: '0', end: '0' }, 'Scenario');
  expect(coal.calculations[1].value).toBe(0);
  expect(png.calculations[1].value).toBe(100);
  expect(cookingRows(area, { start: '', end: '0' }, 'Scenario')[0].calculations[1].value).toBeNaN();
});
