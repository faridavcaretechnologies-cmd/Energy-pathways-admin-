import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { parseSheetInputs } from '../api/sheetInputsApi';
import DataSheetUpdateForm from '../pages/DataSheetUpdateForm';
import { dataSheetConfig, DATA_SHEET } from '../config/dataSheetConfig';
import { dataSheetTables, WIND } from '../utils/dataSheetProjections';
import { formulas } from '../schemas/dataSheet.json';

const source = { F81: 332, G81: 332, E82: 0.0259, G270: 123.71, L271: 820.44, J261: 999 };
const inputs = values => parseSheetInputs({ sheet: DATA_SHEET, values }, DATA_SHEET, dataSheetConfig.fields);
function results(values, wind) {
  const tables = Object.values(dataSheetTables(inputs(values), wind)).flat();
  return Object.fromEntries(tables.flatMap(table => table.rows.flatMap(row =>
    row.refs.flatMap((ref, i) => row.calculations[i] ? [[ref, row.calculations[i]]] : []))));
}

test('every data formula has a distinct output, separate from API inputs', () => {
  const fields = dataSheetConfig.fields.map(f => f.ref);
  expect(new Set(fields).size).toBe(fields.length);
  expect(fields.some(ref => ref in formulas)).toBe(false);
  const cells = results(source);
  expect(Object.keys(cells)).toHaveLength(313);
  expect(Object.keys(cells).sort()).toEqual(Object.keys(formulas).sort());
  expect(cells.H81.value).toBeCloseTo(386.563444, 5);
  expect(cells.H81.formula).toContain('1.0309');
  expect(results({ ...source, E82: 0 }).H81.value).toBeCloseTo(332 * 1.005 ** 5);
  expect(results({ ...source, E82: null }).H81.value).toBeNaN();
});

test('small hydro uses current minus previous capacity minus reported retirements', () => {
  const base = results(source);
  expect(base.J261.value).toBeCloseTo(98.324, 6);
  expect(base.J261.formula).toContain('2035 cumulative capacity');
  expect(base.J261.sourceLines.join(' ')).toContain('0 MW');
  expect(results({ ...source, J278: 4 }).J261.value).toBeCloseTo(94.324, 6);
  expect(results({ ...source, L271: undefined }).J261.value).toBeNaN();
});

test('the Data Sheet loads both sources and displays the projected cells with tooltips', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const original = global.fetch;
  global.fetch = jest.fn(async url => {
    const sheet = decodeURIComponent(url.split('/').pop());
    return { ok: true, json: async () => ({ sheet, values: sheet === WIND ? { J34: 8, K34: 12 } : source }) };
  });
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<DataSheetUpdateForm />));
    expect(global.fetch.mock.calls.map(([url]) => url)).toContain('/api/admin/sheets/DATA%20SHEET');
    expect(container.querySelectorAll('table')).toHaveLength(46);
    expect(container.querySelectorAll('[data-calculation] input:disabled')).toHaveLength(313);
    expect(container.querySelector('[name="data_E82"]').value).toBe('2.59');
    expect(container.querySelector('[name="data_E82"]').readOnly).toBe(false);
    expect(container.querySelector('input[aria-label="New onshore wind capacity · Trajectory 2 · 2040"]').value).toBe('4');
    const cell = container.querySelector('[data-calculation][aria-label="New small hydro capacity · Trajectory 3 · 2040"]');
    act(() => cell.focus());
    const tip = document.querySelector('[role=tooltip]').textContent;
    expect(tip).toContain('Cumulative small hydro capacity');
    expect(tip).toContain('2035');
    expect(tip).not.toMatch(/[÷≈]/);
  } finally {
    act(() => root.unmount());
    container.remove();
    global.fetch = original;
  }
}, 20000);
