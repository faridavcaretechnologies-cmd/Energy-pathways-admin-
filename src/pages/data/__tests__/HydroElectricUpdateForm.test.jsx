import { fetchSheetInputs } from '../api/sheetInputsApi';
jest.mock('../api/sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
beforeEach(() => fetchSheetInputs.mockResolvedValue({ iii_G54: '33.08', iii_O16: '2.06' }));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import HydroElectricUpdateForm from '../pages/HydroElectricUpdateForm';
import { HYDRO_FIELDS, HYDRO_SECTIONS } from '../config/hydroElectricDataConfig';
import { hydroTables } from '../utils/hydroProjections';

test('Section III matches the shared display layout with all manual inputs and independent accordions', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<HydroElectricUpdateForm />));
    expect([...container.querySelectorAll('caption')].map((caption) => caption.textContent)).toEqual(expect.arrayContaining(HYDRO_SECTIONS.flatMap((section) => section.tables.map((table) => table.title))));
    const inputs = [...container.querySelectorAll('input[name]')];
    expect(container.querySelectorAll('[data-calculation] input:disabled')).toHaveLength(310);
    const cell = container.querySelector('[data-calculation]');
    act(() => cell.focus());
    const tip = document.querySelector('[role="tooltip"]');
    expect(tip.textContent).toContain('Data Sheet');
    expect(tip.textContent).toContain('2235 MW');
    expect(tip.querySelector('strong')).toBeNull();
    act(() => cell.blur());
    expect(inputs.map((input) => input.name).sort()).toEqual(HYDRO_FIELDS.map((field) => field.key).sort());
    expect(inputs.every((input) => input.readOnly)).toBe(true);
    expect(container.textContent).not.toContain('Notes');
    expect(container.textContent).not.toContain('Expand all');
    expect(container.textContent).not.toContain('Save');
    expect(container.textContent).toContain('Data loaded from API');
    expect(container.querySelector('input[name="iii_G54"]').value).toBe('33.08');
    const capacity = container.querySelector('#hydroElectric-heading-growth');
    act(() => capacity.click());
    expect(capacity.getAttribute('aria-expanded')).toBe('false');
    expect(container.querySelector('input[name="iii_O16"]')).toBeNull();
    expect(container.querySelector('input[name="iii_G54"]')).not.toBeNull();
    act(() => capacity.click());
    expect(container.querySelector('input[name="iii_O16"]').value).toBe('2.06');
  } finally { act(() => root.unmount()); container.remove(); }
});

const assumptions = {
  iii_G54: '33.08', iii_H54: '38.85', iii_M54: '48',
  iii_M68: '0.06255588235294118', iii_D73: '4', iii_D75: '2.5'
};

function results(overrides = {}) {
  const rows = Object.values(hydroTables({ ...assumptions, ...overrides })).flatMap(tables => tables.flatMap(t => t.rows));
  return Object.fromEntries(rows.flatMap(row => row.formulaRefs?.flatMap((ref, i) => ref ? [[ref, row.calculations[i]]] : []) || []));
}

test('all hydro outputs have explanations and use the selected trajectory, rates and cost inputs', () => {
  const cells = results();
  expect(Object.keys(cells)).toHaveLength(310);
  for (const cell of Object.values(cells)) {
    expect(Number.isFinite(cell.value)).toBe(true);
    expect(cell.formula).not.toMatch(/Excel|workbook|undefined|NaN|unavailable|\b[A-Z]\d+\b/i);
  }
  expect(cells.I100.value).toBeCloseTo(8.157235682, 8);
  expect(cells.I100.formula).toContain('2050 − 2025 = 25 years');
  expect(cells.I100.formula).toContain('8,766');
  expect(cells.I97.suffix).toBe('%');
  expect(cells.I127.value).toBe(0);
  expect(cells.I118.value).toBeCloseTo(2.315551724 * 0.78);
  expect(cells.G75.value).toBeCloseTo(0.004);
  expect(cells.M144.value).toBeCloseTo(cells.M42.value / 5 * Number(assumptions.iii_M68) / 0.001);
  const changed = results({ iii_E8: '1', iii_M54: '38.85', iii_D75: '3', iii_M68: '0.05' });
  expect(changed.I100.value).toBeCloseTo(2.19924 * 0.3885 * 8.766);
  expect(changed.M145.value).toBeCloseTo(2011.5 * 0.05 * 0.03);
  expect(Number.isNaN(results({ iii_H54: '' }).I100.value)).toBe(true);
});
