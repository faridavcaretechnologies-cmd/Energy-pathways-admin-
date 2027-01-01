import { fetchSheetInputs } from '../api/sheetInputsApi';
jest.mock('../api/sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
beforeEach(() => fetchSheetInputs.mockImplementation(async (sheet, fields) => Object.fromEntries(fields.map(f => [f.key, '12.5']))));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import RenewableUpdateForm from '../pages/RenewableUpdateForm';
import { RENEWABLE_FIELDS, RENEWABLE_SECTIONS } from '../config/renewableDataConfig';
import models from '../schemas/renewableFormulas.json';
import { renewableSources, renewableTables } from '../utils/renewableProjections';
import { tooltipSources } from '../utils/tooltipSources';

test.each([
  ['iva', 'I170', 13.77534603, 'H68'],
  ['ivc1', 'I106', 7.67612691, 'G45'],
  ['ivc2', 'I99', 0, 'I18'],
  ['ivd', 'I107', 0.96608725, 'H51'],
  ['ive', 'I131', 4.10497309, 'G82'],
  ['ivf', 'I131', 2.13829778, 'I130']
])('%s traces the annual output and responds to panel values', (id, ref, expected, input) => {
  const section = RENEWABLE_SECTIONS.find(s => s.id === id);
  const fields = renewableSources(section, RENEWABLE_FIELDS.filter(f => f.sheet === section.sheet));
  const values = Object.fromEntries(fields.filter(f => f.unit).map(f =>
    [f.key, models[section.sheet][f.ref] * (f.unit === '%' ? 100 : 1)]));
  function calculate() {
    const tables = renewableTables(section, fields, values);
    return Object.fromEntries(tables.flatMap(t => t.rows.flatMap(row =>
      row.calculations?.flatMap((c, i) => c ? [[row.formulaRefs[i], c]] : []) || [])));
  }
  const results = calculate();
  if (id === 'iva') {
    for (const row of [37, 38, 39, 40]) {
      const first = results['G' + row];
      expect(first.sourceLines).toEqual(['Fixed · Solar capacity = 2386.31 MW', 'Fixed · Baseline capacity to subtract = 2208.48 MW']);
      expect(tooltipSources(first)).toEqual(first.sourceLines);
      expect(tooltipSources(results['H' + row])).toEqual(['Fixed · Solar capacity = 4503.24 MW', 'Fixed · Baseline capacity to subtract = 3550.33 MW']);
      expect(first.formula).toContain('177.83 MW ÷ 1,000 = 0.17783 GW');
      expect(results['H' + row].formula).toContain('952.91 MW ÷ 1,000 = 0.95291 GW');
    }
    expect(tooltipSources(results.I37)).toHaveLength(2);
    expect(results.I37.sourceLines).toEqual([]);
    expect(results.M65.sourceLines).toEqual(['Fixed · Rate = 2%']);
    expect(tooltipSources(results.M65)).toContain('Capacity Utilisation Factors · Trajectory 2 · 2050 = 25%');
    expect(results.M168.sourceLines).toEqual([]);
    expect(tooltipSources(results.H171)).toEqual([expect.stringContaining('Section XVI'), expect.stringContaining('Section XIV')]);
    expect(results.H171.sourceLines).toEqual([]);
  }
  if (id === 'ive') {
    expect(tooltipSources(results.G105)).toContain('IV.e · Distributed solar plant size = 0.0001 GW');
    expect(results.G105.sourceLines).toEqual(['Fixed · Cost assumption = 7.5']);
    expect(results.G112.sourceLines).toEqual(['Fixed · Rate = 1.5%']);
  }
  for (const [key, c] of Object.entries(results)) {
    if (id === 'ive' && ['F149','F151'].includes(key)) {
      expect(c.formula).toContain('non-numeric');
      continue;
    }
    expect(Number.isFinite(c.value)).toBe(true);
    // Cell names, named ranges and values inherited from another formula must
    // never be presented as fixed amounts in the current cell.
    const tokens = models[section.sheet][key].match(/[A-Za-z][\w.]*|\d+(?:\.\d+)?%?/g);
    for (const line of c.sourceLines) {
      expect(line).toMatch(/^Fixed · /);
      expect(tokens).toContain(line.split(' = ')[1].split(' ')[0]);
      expect(tooltipSources(c)).toContain(line);
    }
    expect(c.formula).not.toMatch(/undefined|NaN|unavailable|Excel|workbook|\^|\b[A-Z]\d+\b/);
  }
  expect(results[ref].value).toBeCloseTo(expected, 6);
  expect(results[ref].formula).toContain('8,766');
  values[section.sheet + '_' + input] = 31;
  const updated = calculate();
  expect(updated[ref].value).not.toBe(results[ref].value);
  expect(updated[ref].formula).not.toBe(results[ref].formula);
});

test('six compact tabs display every named manual input once, read-only without save actions', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div'); document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<RenewableUpdateForm />));
    expect([...container.querySelectorAll('[role="tab"]')].map((tab) => tab.textContent)).toEqual(['IV.a','IV.c.1','IV.c.2','IV.d','IV.e','IV.f']);
    expect(container.querySelector('[aria-selected="true"]').textContent).toBe('IV.a');
    const tableByTitle = title => [...container.querySelectorAll('table')].find(table => table.querySelector('caption')?.textContent.replace(/\s+/g, ' ').trim() === title);
    const additions = tableByTitle('Domestic solar PV New capacity addition');
    const cells = additions.querySelectorAll('tbody tr:first-child [data-calculation]');
    for (const [index, red] of [[0, ['2386.31 MW', '2208.48 MW']], [1, ['4503.24 MW', '3550.33 MW']], [2, []]]) {
      act(() => Simulate.mouseEnter(cells[index]));
      const tip = document.querySelector('[role="tooltip"]');
      expect([...tip.querySelectorAll('strong.text-red-300')].map(el => el.textContent)).toEqual(red);
      act(() => Simulate.mouseLeave(cells[index]));
    }
    expect([...additions.querySelectorAll('tbody tr')].map(row => row.cells[0].textContent)).toEqual(['Trajectory 1', 'Trajectory 2', 'Trajectory 3', 'Trajectory 4']);
    const factors = tableByTitle('Capacity Utilisation Factors');
    const headers = [...factors.querySelectorAll('thead th')].map(cell => cell.textContent);
    const cagrIndex = headers.indexOf('Annual factor');
    expect(cagrIndex).toBeGreaterThan(-1);
    expect(headers.filter(label => label === 'Annual factor')).toHaveLength(1);
    expect(factors.querySelectorAll('[data-calculation] input:disabled').length).toBeGreaterThan(0);
    const seen = [];
    for (const section of RENEWABLE_SECTIONS) {
      await act(async () => container.querySelector('#renewable-tab-' + section.id).click());
      expect([...container.querySelectorAll('caption')].map((caption) => caption.textContent)).toEqual(expect.arrayContaining(section.tables.map((table) => table.title)));
      expect(fetchSheetInputs.mock.calls.at(-1)[0]).toBe(section.sheet);
      if (section.id === 'ivf') {
        const matching = [...container.querySelectorAll('table')].filter(table => table.querySelector('caption')?.textContent === 'Final Capacity Addition after after every 5 years');
        expect(matching).toHaveLength(1);
        expect([...matching[0].querySelectorAll('thead th')].map(cell => cell.textContent)).toEqual(['Trajectory', 'Units', '2010', '2021', '2025', '2029', '2035', '2040', '2045', '2050']);
        expect([...matching[0].querySelectorAll('tbody tr')].map(row => row.cells[0].textContent)).toEqual(['Trajectory 1', 'Trajectory 2', 'Trajectory 3', 'Trajectory 4']);
      }
      expect(container.querySelector('[role="tablist"] svg')).toBeNull();
      const inputs = [...container.querySelectorAll('input[name]')];
      seen.push(...inputs.map((input) => input.name));
      expect(inputs.every((input) => input.readOnly)).toBe(true);
      const value = inputs[0].value;
      act(() => Simulate.change(inputs[0], { target: { value: '999' } }));
      expect(inputs[0].value).toBe(value);
      expect(container.textContent).not.toMatch(/Save|Restore defaults|Clear fields|Expand all|Collapse all/);
      expect(container.textContent).toContain('Data loaded from API');
    }
    expect(seen.sort()).toEqual(RENEWABLE_FIELDS.map((field) => field.key).sort());
    await act(async () => Simulate.keyDown(container.querySelector('#renewable-tab-ivf'), { key: 'ArrowRight' }));
    expect(container.querySelector('[aria-selected="true"]').textContent).toBe('IV.a');
    expect(document.activeElement.id).toBe('renewable-tab-iva');
  } finally { act(() => root.unmount()); container.remove(); }
});
