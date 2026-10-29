import { fetchSheetInputs } from './sheetInputsApi';
jest.mock('./sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
beforeEach(() => fetchSheetInputs.mockImplementation(async (sheet, fields) => Object.fromEntries(fields.map(f => [f.key, f.initialValue]))));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import RenewableUpdateForm from './RenewableUpdateForm';
import { RENEWABLE_FIELDS, RENEWABLE_SECTIONS } from './renewableDataConfig';

test('six compact tabs display every named manual input once, read-only without save actions', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div'); document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<RenewableUpdateForm />));
    expect([...container.querySelectorAll('[role="tab"]')].map((tab) => tab.textContent)).toEqual(['IV.a','IV.c.1','IV.c.2','IV.d','IV.e','IV.f']);
    expect(container.querySelector('[aria-selected="true"]').textContent).toBe('IV.a');
    const seen = [];
    for (const section of RENEWABLE_SECTIONS) {
      await act(async () => container.querySelector('#renewable-tab-' + section.id).click());
      expect([...container.querySelectorAll('caption')].map((caption) => caption.textContent)).toEqual(expect.arrayContaining(section.tables.map((table) => table.title)));
      expect(fetchSheetInputs.mock.calls.at(-1)[0]).toBe(section.sheet);
      expect(container.querySelector('[role="tablist"] svg')).toBeNull();
      const inputs = [...container.querySelectorAll('input')];
      seen.push(...inputs.map((input) => input.name));
      expect(inputs.every((input) => input.readOnly)).toBe(true);
      const value = inputs[0].value;
      act(() => Simulate.change(inputs[0], { target: { value: '999' } }));
      expect(inputs[0].value).toBe(value);
      expect(container.textContent).not.toMatch(/Save|Restore defaults|Clear fields|Data loaded from API/);
    }
    expect(seen.sort()).toEqual(RENEWABLE_FIELDS.map((field) => field.key).sort());
    await act(async () => Simulate.keyDown(container.querySelector('#renewable-tab-ivf'), { key: 'ArrowRight' }));
    expect(container.querySelector('[aria-selected="true"]').textContent).toBe('IV.a');
    expect(document.activeElement.id).toBe('renewable-tab-iva');
  } finally { act(() => root.unmount()); container.remove(); }
});
