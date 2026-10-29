import { fetchSheetInputs } from './sheetInputsApi';
jest.mock('./sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
beforeEach(() => fetchSheetInputs.mockImplementation(async (sheet, fields) => Object.fromEntries(fields.map(f => [f.key, f.initialValue]))));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import WasteUpdateForm from './WasteUpdateForm';
import GridStorageUpdateForm from './GridStorageUpdateForm';
import HydrogenUpdateForm from './HydrogenUpdateForm';
import { WASTE_CONFIG } from './wasteDataConfig';
import { GRID_STORAGE_CONFIG } from './gridStorageDataConfig';
import { HYDROGEN_CONFIG } from './hydrogenDataConfig';
import wasteAudit from './wasteWorkbookAudit.json';
import gridAudit from './gridStorageWorkbookAudit.json';
import hydrogenAudit from './hydrogenWorkbookAudit.json';

const cases = [
  ['VI', WasteUpdateForm, WASTE_CONFIG, wasteAudit, 172, 'waste'],
  ['VII', GridStorageUpdateForm, GRID_STORAGE_CONFIG, gridAudit, 89, 'gridStorage'],
  ['VIII', HydrogenUpdateForm, HYDROGEN_CONFIG, hydrogenAudit, 140, 'hydrogen']
];

test.each(cases)('%s reconciles manual cells with formulas and numeric exclusions', (_, Form, config, audit, count) => {
  expect(config.fields).toHaveLength(count);
  expect(new Set(config.fields.map((field) => field.source)).size).toBe(count);
  audit.sheets.forEach((sheet) => {
    const refs = config.fields.filter((field) => field.sheet === sheet.sheet).map((field) => field.ref);
    expect(refs.slice().sort()).toEqual(sheet.manualInputCells.slice().sort());
    expect(refs.some((ref) => sheet.formulaCells.includes(ref))).toBe(false);
    expect(refs.some((ref) => sheet.excludedNumericCells.some((cell) => cell.ref === ref))).toBe(false);
    expect(refs.length + sheet.excludedNumericCells.length).toBe(sheet.numericNonFormulaCount);
  });
});

test.each(cases)('%s displays its manual fields read-only with working navigation', async (name, Form, config, audit, count, prefix) => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div'); document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<Form />));
    const seen = [];
    if (name === 'VII') {
      expect([...container.querySelectorAll('[role="tab"]')].map((tab) => tab.textContent)).toEqual(['VII.a','VII.b','VII.c']);
      expect(container.querySelectorAll('table').length).toBeGreaterThan(0);
      expect(container.querySelectorAll('input')).toHaveLength(0);
      for (const section of config.sections) {
        await act(async () => container.querySelector(`#${prefix}-tab-${section.id}`).click());
        seen.push(...[...container.querySelectorAll('input')].map((input) => input.name));
      }
      await act(async () => Simulate.keyDown(container.querySelector('#gridStorage-tab-viic'), { key: 'Home' }));
      expect(container.querySelector('[aria-selected="true"]').textContent).toBe('VII.a');
    } else {
      seen.push(...[...container.querySelectorAll('input')].map((input) => input.name));
      const heading = container.querySelector('button[aria-expanded]');
      act(() => heading.click());
      expect(heading.getAttribute('aria-expanded')).toBe('false');
      expect(container.querySelectorAll('input').length).toBeLessThan(count);
      act(() => heading.click());
      expect(container.querySelectorAll('input')).toHaveLength(count);
      const input = container.querySelector('input');
      const value = input.value;
      act(() => Simulate.change(input, { target: { value: '999' } }));
      expect(input.value).toBe(value);
    }
    expect(seen.sort()).toEqual(config.fields.map((field) => field.key).sort());
    expect([...container.querySelectorAll('input')].every((input) => input.readOnly)).toBe(true);
    expect(container.textContent).not.toMatch(/Save|Restore defaults|Clear fields|Data loaded from API/);
  } finally { act(() => root.unmount()); container.remove(); }
});

test('units and historical years preserve workbook values including hydrogen shares above 100%', () => {
  expect(WASTE_CONFIG.values.vi_G16).toBe('0.63');
  expect(WASTE_CONFIG.values.vi_G87).toBe('8022');
  expect(WASTE_CONFIG.values.vi_F154).toBe('0.6');
  expect(WASTE_CONFIG.values.vi_G151).toBe('15');
  expect(GRID_STORAGE_CONFIG.values.viib_F28).toBe('27.3');
  expect(GRID_STORAGE_CONFIG.sections[1].tables[0].columns).toEqual(['2020','2021','2025','2050']);
  expect(GRID_STORAGE_CONFIG.values.viib_E81).toBe('2015');
  expect(GRID_STORAGE_CONFIG.values.viib_G81).toBe('2050');
  expect(GRID_STORAGE_CONFIG.values.viic_E61).toBe('6');
  expect(GRID_STORAGE_CONFIG.values.viic_G27).toBe('0');
  expect(HYDROGEN_CONFIG.values.viii_G24).toBe('0.00001');
  expect(Number(HYDROGEN_CONFIG.values.viii_M37)).toBeCloseTo(298.207497625195, 10);
  expect(HYDROGEN_CONFIG.values.viii_G48).toBe('72');
});
