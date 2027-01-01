import { fetchSheetInputs } from '../api/sheetInputsApi';
jest.mock('../api/sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
beforeEach(() => fetchSheetInputs.mockResolvedValue({ ii_G81: '35', ii_G19: '0.273', ii_J86: '80' }));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import NuclearUpdateForm from '../pages/NuclearUpdateForm';
import { NUCLEAR_FIELDS, NUCLEAR_SECTIONS } from '../config/nuclearDataConfig';
import { nuclearTables } from '../utils/nuclearProjections';

test('generation uses the selected capacity and current percentages, preserving missing inputs', () => {
  const tables = nuclearTables({ ii_E7: '1', ii_G19: '2', ii_G28: '0', ii_G86: '50', ii_G81: '25' });
  const results = Object.fromEntries(Object.values(tables).flat().flatMap(table =>
    table.rows.flatMap(row => row.calculations.flatMap((cell, i) => cell ? [[row.formulaRefs[i], cell]] : []))));
  expect(results.G118.value).toBeCloseTo(8.766);
  expect(results.G117.sourceLines).not.toContain('Fixed assumptions → Load factor · Nuclear · 2021 = 50%');
  expect(results.G125.formula.split('\n').some(line => line.includes('Thermal efficiency') && line.endsWith('25%'))).toBe(true);
  expect(results.G46.formula.split('\n').some(line => line.includes('Trajectory 1 · 2021 = 2 GW'))).toBe(true);
  expect(results.G125.value).toBeCloseTo(35.064);
  expect(results.G268.value).toBeCloseTo(8.766 * 19.98);
  expect(results.G274.value).toBe(0);
  expect(results.H118.value).toBeNaN();
  expect(results.G205.formula).toContain('No LWR capital cost supplied');
  for (const cell of Object.values(results)) {
    expect(cell.formula).not.toMatch(/excel|workbook|worksheet|\b[A-Z]\d{2,3}\b/);
  }
});

test('own-use inputs update total generation from the current API value or draft', () => {
  function project(changes) {
    const tables = nuclearTables({ ii_E7: '1', ii_G19: '2', ii_G28: '0', ii_G86: '50', source_ii_G122: 2, ...changes });
    const rows = Object.values(tables).flat().flatMap(t => t.rows);
    return rows.find(row => row.id === '123').calculations[0];
  }
  expect(project({}).value).toBeCloseTo(10.766);
  expect(project({ preset_ii_G122: '3' }).value).toBeCloseTo(11.766);
});

test('2029 nuclear generation explains capacity, load and annual energy conversion', () => {
  const tables = nuclearTables({ ii_E7: '4', ii_I86: '80' });
  const row = Object.values(tables).flat().flatMap(table => table.rows).find(item => item.id === '118');
  const generation = row.calculations[2];
  expect(generation.value).toBeCloseTo(4.769026, 6);
  expect(generation.sourceLines).not.toContain('Fixed assumptions → Load factor · Nuclear · 2029 = 80%');
  expect(generation.formula).toContain('0.6800458816 GW * 0.8 ≈ 0.5440367053 GW');
  expect(generation.formula).toContain('365.25 days * 24 hours = 8,766 hours');
  expect(generation.formula).toContain('4769.025759 ÷ 1,000');
});

test('Section II matches the shared display layout with all manual inputs and independent accordions', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<NuclearUpdateForm />));
    expect([...container.querySelectorAll('caption')].map((caption) => caption.textContent)).toEqual(expect.arrayContaining(NUCLEAR_SECTIONS.flatMap((section) => section.tables.map((table) => table.title))));
    const inputs = [...container.querySelectorAll('input')];
    expect(inputs.filter(input => input.name).map(input => input.name).sort()).toEqual(NUCLEAR_FIELDS.map((field) => field.key).sort());
    expect(container.querySelectorAll('[data-calculation] input:disabled')).toHaveLength(911);
    const forecast = container.querySelector('[data-calculation][aria-label$="Trajectory 1 · 2029"]');
    expect(forecast.querySelector('input').value).toBe('0.671467');
    act(() => forecast.focus());
    const tip = document.querySelector('[role="tooltip"]');
    expect(tip.textContent).toContain('Data Sheet → Nuclear power plants → Cumulative Nuclear Capacity (PHWR');
    expect(tip.textContent).toContain('Trajectory 1 · 2029 = 671.4667751 MW');
  expect(tip.querySelector('strong')).toBeNull();
    expect(tip.textContent).not.toMatch(/excel|workbook|\b[A-Z]\d{2,3}\b/i);
    act(() => forecast.blur());
    const total = container.querySelector('[data-calculation][aria-label="Cumulative Nuclear Capacity (PHWR+FBR+LWR) · Trajectory 1 · 2029"]');
    act(() => total.focus());
    const totalTip = document.querySelector('[role="tooltip"]');
    expect(totalTip.textContent).toContain('PHWR and boiling water reactors · 2029 = 0.6714667751 GW');
  expect(totalTip.textContent.split('\n')).toHaveLength(3);
    act(() => total.blur());
    const addition = container.querySelector('[data-calculation][aria-label="New Capacity Addition · PHWR · Trajectory 1 · 2035"]');
    act(() => addition.focus());
    const breakdown = document.querySelector('[role="tooltip"]');
    expect(breakdown.textContent).toContain('2035 = 1.070566542 GW');
  expect(breakdown.textContent).toContain('2029 = 0.6714667751 GW');
  expect(breakdown.textContent).toContain('Retirements');
  expect(breakdown.textContent).not.toMatch(/[÷≈]/);
    act(() => addition.blur());
    const factor = container.querySelector('[data-calculation][aria-label$="Capacity factor · 2035"]');
    act(() => factor.focus());
    const factorTip = document.querySelector('[role="tooltip"]');
    expect(factorTip.textContent).toContain('Fixed assumptions → Load factor · Nuclear · 2035');
    expect(factorTip.textContent).toContain('80%');
    expect([...factorTip.querySelectorAll('strong.text-red-300')].map(el => el.textContent)).toEqual([]);
    act(() => factor.blur());
    expect(inputs.every((input) => input.readOnly)).toBe(true);
    expect(container.textContent).not.toContain('Notes');
    expect(container.textContent).not.toContain('Expand all');
    expect(container.textContent).not.toContain('Save');
    expect(container.textContent).toContain('Data loaded from API');
    expect(container.querySelector('input[name="ii_G81"]').value).toBe('35');
    const capacity = container.querySelector('#nuclear-heading-capacity');
    act(() => capacity.click());
    expect(capacity.getAttribute('aria-expanded')).toBe('false');
    expect(container.querySelector('input[name="ii_G19"]')).toBeNull();
    expect(container.querySelector('input[name="ii_G81"]')).not.toBeNull();
    act(() => capacity.click());
    expect(container.querySelector('input[name="ii_G19"]').value).toBe('0.273');
  } finally { act(() => root.unmount()); container.remove(); }
});
