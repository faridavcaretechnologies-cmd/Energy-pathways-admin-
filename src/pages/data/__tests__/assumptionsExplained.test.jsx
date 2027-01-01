import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import AssumptionsExplained from '../pages/AssumptionsExplained';
import { ASSUMPTIONS, rows, selections, applyScenarios, hydrocarbonSources, pathways } from '../config/assumptions';
import { readDraft } from '../utils/drafts';
import { projectHydrocarbon } from '../utils/hydrocarbonProjections';
import { temperatureProjection } from '../utils/temperatureProjections';

test('choices save independently, pathway loads all levels and restore clears the draft', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  sessionStorage.clear();
  const container = document.createElement('div');
  const root = createRoot(container);
  const api = { values: { E5: '4', E44: '0' }, retry: jest.fn() };
  const click = text => act(() => [...container.querySelectorAll('button')].find(b => b.textContent.includes(text)).click());
  const change = (el, value) => act(() => Simulate.change(el, { target: { value } }));
  try {
    await act(async () => root.render(<AssumptionsExplained api={api} />));
    expect(container.querySelectorAll('select[aria-label]')).toHaveLength(50);
    const gas = container.querySelector('[aria-label="Gas Power Stations"]');
    expect(gas.value).toBe('4');
    change(gas, '1');
    expect(gas.value).toBe('1');
    expect(readDraft(ASSUMPTIONS)).toEqual({});
    click('Save draft');
    expect(readDraft(ASSUMPTIONS)).toEqual({ E5: 1 });
    change(container.querySelector('select'), '0');
    click('Apply to all');
    click('Save draft');
    expect(Object.keys(readDraft(ASSUMPTIONS))).toHaveLength(50);
    click('Restore defaults');
    expect(gas.value).toBe('4');
    expect(readDraft(ASSUMPTIONS)).toEqual({});
  } finally { act(() => root.unmount()); }
});

test('every pathway respects each choice limit and mappings stay sheet-specific', () => {
  for (const row of rows) {
    expect(row.levels).toHaveLength(pathways.length);
    expect(row.levels.every(level => level >= 1 && level <= row.limit)).toBe(true);
  }
  const choices = selections({ E59: '3', E44: '0' }, { E59: 1, E57: 2, E48: 5, E46: 3, E23: 2 });
  expect(choices.E44).toBeUndefined();
  const fields = ['X.a-RM!E11', 'X.b-RM!E10', 'XI-KS!E12', 'XI-KS!F10', 'XI-KS!E10', 'IX!E7', 'II-ND!E7']
    .map(source => ({ key: source, source }));
  expect(applyScenarios({}, fields, choices)).toEqual({
    'X.a-RM!E11': '2', 'X.b-RM!E10': '2', 'XI-KS!E12': '5', 'XI-KS!F10': '3', 'XI-KS!E10': '3', 'IX!E7': '1'
  });
  expect(applyScenarios({}, [], choices, 'V.a-KD')['V.d-PB_E8']).toBe('2');
  const data = applyScenarios({ a: 1, b: 2, c: 3 }, [{ source: 'IX!E7', key: 'ix_E7' }], choices);
  expect(temperatureProjection(data, ['a','b','c'].map(key => ({ cells: [{ key }] })), 2021, 0).value).toBe(1);
});

test('gas choice switches 2029 cumulative capacity without editing trajectories', () => {
  function gas(level) {
    const sources = hydrocarbonSources({ ia_E8: 4 }, { E5: level });
    const table = { rows: [{ cells: [null], formulaRefs: ['I40'] }] };
    return projectHydrocarbon('ia', [table], { sources })[0].rows[0].calculations[0];
  }
  expect(gas(1).value).toBeCloseTo(0.386563444, 8);
  expect(gas(4).value).toBeCloseTo(0.359246781, 8);
  expect(gas(1).formula).toContain('AssumptionsExplained');
});
