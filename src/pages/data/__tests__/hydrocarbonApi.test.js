import { parseGasResponse, fetchGasInputs, parseHydrocarbonResponse, fetchHydrocarbonInputs } from '../api/hydrocarbonApi';
import { HYDROCARBON_FIELDS } from '../config/hydrocarbonDataConfig';
import { getToken } from '../../../utils/auth';
import { projectHydrocarbon } from '../utils/hydrocarbonProjections';
import model from '../schemas/hydrocarbonFormulas.json';
jest.mock('../../../utils/auth', () => ({ getToken: jest.fn() }));
afterEach(() => jest.restoreAllMocks());

function project(sheet, formulaRefs, values) {
  const table = { rows: [{ cells: formulaRefs.map(() => null), formulaRefs }] };
  return projectHydrocarbon(sheet, [table], values)[0].rows[0].calculations;
}

test.each(['ia', 'ib', 'ic', 'id', 'ie'])('%s identifies Data Sheet values without highlighting linked MW amounts', sheet => {
  const refs = Object.keys(model[sheet]).filter(ref => /^[A-Z]+\d+$/.test(ref) && /Data[A-Z]\d+/.test(model[sheet][ref]));
  for (const cell of project(sheet, refs, {})) {
    expect(cell.formula).toContain('Data Sheet');
    expect(cell.hiddenRates.some(rate => rate.endsWith(' MW') && cell.formula.includes(rate))).toBe(false);
  }
  if (!refs.length) {
    const [balance] = project(sheet, ['G11'], {});
    expect(balance.formula).toContain('annual energy balance');
    expect(balance.formula).not.toContain('Data Sheet');
  }
});

test.each([
  ['ia', 'H87', 'Operating cost as a share of capital cost = 4%'],
  ['ib', 'G223', 'Fixed cost per MW (INR crore) = 6'],
  ['ic', 'H60', 'Fixed capacity (GW) = 0.8'],
  ['ia', 'H96', 'Land per GW (hectares) = 12.6'],
  ['id', 'G95', 'Plant lifetime in years = 40'],

])('%s highlights the fixed source separately from the result', (sheet, ref, line) => {
  const [cell] = project(sheet, [ref], {});
  expect(cell.sourceLines).toContain(line);
  expect(cell.formula).toContain(line);
  expect(cell.sourceLines).not.toContain(cell.formula.split('\n').pop());
});

test('coal retirement and CCS projections follow their original source inputs', () => {
  const [growth] = project('ib', ['I61'], {});
  expect(growth.formula).toContain('Growth factor = 1 + 0.038625713 = 1.038625713');
  expect(project('ib', ['G145'], { sources: { ib_DataG44: 400 } })[0].value).toBeCloseTo(-0.4);
  const [early, target] = project('ic', ['J20', 'M19'], { sources: { ic_DataO290: 40 } });
  expect(early.value).toBeCloseTo(40 * 0.0635 * 6 / 29);
  expect(target.value).toBeCloseTo(40 * 0.0635 * 0.5);
  expect(early.formula).toContain('2035 − 2029');
});

test.each([
  ['ia', 'I70', 'ia_H70'],
  ['ib', 'I61', 'ib_H61'],
  ['ic', 'G175', 'ic_G81'],
  ['id', 'G81', 'id_G27'],
  ['ie', 'G47', 'ie_G24']
])('%s shows the current panel input without red highlighting', (sheet, ref, key) => {
  const [cell] = project(sheet, [ref], { [key]: '73.25' });
  expect(cell.formula).toContain('73.25');
  expect(cell.sourceLines.join(' ')).not.toContain('73.25');
  expect(cell.formula).not.toMatch(/undefined|NaN|workbook|excel/i);
  if (sheet !== 'ib') expect(cell.formula).toContain('73.25 ÷ 100 = 0.7325');
});

test('the balancing load factor identifies the selected coal input', () => {
  const [cell] = project('id', ['G32'], { ib_G175: '80', sources: { ib_E8: 1 } });
  expect(cell.formula).toContain('AssumptionsExplained · Selected trajectory = 1');
  expect(cell.sourceLines.join(' ')).not.toContain('Selected trajectory');
  expect(cell.formula.split('\n').some(line => line.startsWith('Coal ·') && line.endsWith('80%'))).toBe(true);
});

test('emission factors link to Constants without fixed-value highlighting', () => {
  const [cell] = project('ie', ['G51'], {});
  expect(cell.formula).toContain('Constants → Combustion emission factors → CO2 emission factor = 0.2667239897');
  expect(cell.sourceLines.join(' ')).not.toContain('CO2 emission factor');
});

test('gas capacity uses linked assumptions', () => {
  const forecast = project('ia', ['I36'], {})[0];
  expect(forecast.value).toBeCloseTo(0.386563444, 9);
  expect(forecast.formula).toContain('2.59% + 0.50% = 3.09%');
  expect(forecast.formula).toContain('3.09 ÷ 100 = 0.0309');
  expect(forecast.formula).toContain('Existing capacity = 100% = 1');
  expect(forecast.formula).toContain('Growth factor = 1 + 0.0309 = 1.0309');
  expect(project('ia', ['I38'], {})[0].formula).toContain('2.59% − 0.50% = 2.09%');
  expect(forecast.formula).toContain('386.563444 MW');
  expect(project('ia', ['I36'], { sources: { ia_DataG81: 400 } })[0].value).toBeCloseTo(0.4 * 1.0309 ** 5);
  const [initial, linked] = project('ia', ['G16', 'H18'], { sources: { ia_DataG83: 400 } });
  expect(initial.formula).toContain('Cumulative gas capacity → Trajectory 1 · 2021');
  expect(linked.formula).toContain('Cumulative gas capacity → Trajectory 3 · 2025 · Capacity supplied by the API');
  expect(linked.formula).toContain('400 MW ÷ 1,000 = 0.4 GW');
  expect(project('ia', ['H38'], {})[0].formula).toContain('Cumulative gas capacity → Trajectory 3 · 2025 · Starting capacity');
});

test('gas inputs use separate Data Sheet years and the editable rate', async () => {
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ sheet: 'I.a-KS', values: {} }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ sheet: 'DATA SHEET', values: { F81: 300, G81: 400, E82: 0.03 } }) });
  const values = await fetchHydrocarbonInputs('ia', undefined, true);
  const [base, start, next] = project('ia', ['G36', 'H36', 'I36'], values);
  expect(base.value).toBeCloseTo(0.3);
  expect(start.value).toBeCloseTo(0.4);
  expect(next.value).toBeCloseTo(0.4 * 1.035 ** 5, 9);
});

test('diesel uses API demand and losses and ignores cached outputs', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({
    sheet: 'I.e-KS', values: { G11: -10, G19: 0.1, G44: 999 }
  }) });
  const values = await fetchHydrocarbonInputs('ie', undefined, true);
  expect(project('ie', ['G44', 'G45', 'G46'], values).map(item => item.value)).toEqual([10, 1, 11]);
});

test('balancing follows the selected coal trajectory and CCS uses its own selection', () => {
  const values = { sources: { ib_E8: 1.5, ib_G175: 0.4, ib_G176: 0.6, ic_E7: 1, ic_DataF287: 12 } };
  const coal = project('ib', ['G179'], values)[0];
  expect(coal.formula).toContain('0.4 * 0.5 + 0.6 * 0.5');
  const balancing = project('id', ['G32'], values)[0];
  expect(balancing).toMatchObject({ value: 50, suffix: '%' });
  expect(project('ic', ['G21'], values)[0].value).toBe(12);
});

test.each(['ib', 'ic', 'id', 'ie'])('%s requests its own API and maps only its visible inputs', async (section) => {
  const sheet = `I.${section.slice(1)}-KS`;
  const fields = HYDROCARBON_FIELDS.filter((field) => field.section === section && !field.hidden);
  const values = Object.fromEntries(fields.map((field) => [field.ref, field.inputType === 'text' ? 'Example' : 0.25]));
  values[fields[0].ref] = 0;
  delete values[fields[1].ref];
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ sheet, values }) });
  const parsed = await fetchHydrocarbonInputs(section);
  expect(fetch.mock.calls[0][0]).toBe(`/api/admin/sheets/${sheet}`);
  expect(Object.keys(parsed).sort()).toEqual(fields.map((field) => field.key).sort());
  expect(parsed[fields[0].key]).toBe('0');
  expect(parsed[fields[1].key]).toBe('');
  fields.slice(2).forEach((field) => expect(parsed[field.key]).toBe(field.inputType === 'text' ? 'Example' : field.unit === '%' ? '25' : '0.25'));
  expect(() => parseHydrocarbonResponse({ sheet: 'I.a-KS', values }, section)).toThrow();
});

test('maps only the visible manual I.a cells and converts raw percentage fractions once', () => {
  expect(parseGasResponse({ sheet: 'I.a- KS', values: { H69: 0.58326, H70: 0, H71: null, G16: 99 } })).toEqual({
    ia_H69: '58.326', ia_H70: '0', ia_H71: '', ia_H72: ''
  });
  expect(() => parseGasResponse({ sheet: 'GDP', values: {} })).toThrow();
  expect(() => parseGasResponse({ sheet: 'I.a-KS', values: { H69: {} } })).toThrow();
});

test('uses same-origin GET with auth and cancellation and rejects HTTP errors', async () => {
  getToken.mockReturnValue('test-token');
  const signal = new AbortController().signal;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ sheet: 'I.a-KS', values: { H69: 0.5 } }) });
  expect((await fetchGasInputs(signal)).ia_H69).toBe('50');
  expect(fetch).toHaveBeenCalledWith('/api/admin/sheets/I.a-KS', expect.objectContaining({ method: 'GET', signal,
    headers: { Accept: 'application/json', Authorization: 'Bearer test-token' } }));
  fetch.mockResolvedValue({ ok: false, status: 503 });
  await expect(fetchGasInputs()).rejects.toThrow('HTTP 503');
});
