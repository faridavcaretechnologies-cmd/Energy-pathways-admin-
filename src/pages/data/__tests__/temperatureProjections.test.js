import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import { temperatureTables } from '../utils/temperatureProjections';

const calculate = temperatureTables(REMAINING_CONFIGS.IX.sections[0]);
const project = values => calculate(values).ix[0].rows[3].calculations;

test('the default level uses the seven high temperature inputs and flags its source', () => {
  const values = [0.001, 0.003, 0.009, 0.04, 0.138, 0.459, 1.6];
  const results = project(Object.fromEntries(values.map((v, i) => ['ix_' + 'GHIJKLM'[i] + '18', v])));
  expect(results.map(c => c.value)).toEqual(values);
  expect(results[0].sourceLines).toContain('Default scenario level = 3');
});

test('fractional levels use the two surrounding inputs for the same year', () => {
  const result = project({ ix_E7: '2.25', ix_M17: '1.3', ix_M18: '1.6' })[6];
  expect(result.value).toBeCloseTo(1.375);
  expect(result.formula).toContain('1.3 °C * 0.75 + 1.6 °C * 0.25');
  expect(result.sourceLines).toEqual([]);
});

test('zero and small values survive while missing or invalid inputs remain unavailable', () => {
  expect(project({ ix_E7: 1, ix_G16: 0 })[0].value).toBe(0);
  expect(project({ ix_E7: 1, ix_G16: 1e-7 })[0].value).toBe(1e-7);
  expect(project({ ix_E7: 2, ix_G17: '' })[0].value).toBeNaN();
  expect(project({ ix_E7: 4 })[0].value).toBeNaN();
});
