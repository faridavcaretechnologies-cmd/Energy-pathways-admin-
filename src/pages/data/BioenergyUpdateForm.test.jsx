import { fetchSheetInputs } from './sheetInputsApi';
jest.mock('./sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
beforeEach(() => fetchSheetInputs.mockImplementation(async (sheet, fields) => Object.fromEntries(fields.map(f => [f.key, f.initialValue]))));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import BioenergyUpdateForm from './BioenergyUpdateForm';
import { BIOENERGY_FIELDS, BIOENERGY_SECTIONS } from './bioenergyDataConfig';

test('V.a–V.e tabs show all manual fields read-only and explain the calculations-only sheet', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div'); document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<BioenergyUpdateForm />));
    expect([...container.querySelectorAll('[role="tab"]')].map((tab) => tab.textContent)).toEqual(['V.a','V.b','V.c','V.d','V.e']);
    expect(container.querySelector('[aria-selected="true"]').textContent).toBe('V.a');
    const seen = [];
    for (const section of BIOENERGY_SECTIONS) {
      await act(async () => container.querySelector('#bioenergy-tab-' + section.id).click());
      expect([...container.querySelectorAll('caption')].map((caption) => caption.textContent)).toEqual(expect.arrayContaining(section.tables.filter(table=>!(/\bchosen\b/i.test(table.title))).map((table) => table.title)));
      expect(fetchSheetInputs.mock.calls.at(-1)[0]).toBe(section.sheet);
      expect(container.querySelector('[role="tablist"] svg')).toBeNull();
      const inputs = [...container.querySelectorAll('input')];
      seen.push(...inputs.map((input) => input.name));
      expect(inputs.every((input) => input.readOnly)).toBe(true);
      if (inputs.length) {
        const value = inputs[0].value;
        act(() => Simulate.change(inputs[0], { target: { value: '999' } }));
        expect(inputs[0].value).toBe(value);
      }
      expect(container.textContent).not.toMatch(/Save|Restore defaults|Clear fields|Data loaded from API/);
    }
    expect(seen.sort()).toEqual(BIOENERGY_FIELDS.filter(field=>field.key !== 'vb_G134').map((field) => field.key).sort());
    expect(container.querySelectorAll('table').length).toBeGreaterThan(0);
    expect([...container.querySelectorAll('td')].every(cell => cell.textContent.trim() === '-' || !cell.textContent.trim() || cell.textContent.length < 40)).toBe(true);
    expect(container.querySelectorAll('input')).toHaveLength(0);
    await act(async () => Simulate.keyDown(container.querySelector('#bioenergy-tab-ve'), { key: 'ArrowRight' }));
    expect(container.querySelector('[aria-selected="true"]').textContent).toBe('V.a');
    expect(document.activeElement.id).toBe('bioenergy-tab-va');
  } finally { act(() => root.unmount()); container.remove(); }
});
