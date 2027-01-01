import { act } from 'react';
import { createRoot } from 'react-dom/client';
import SectionDraft from '../components/SectionDraft';
import IndustryUpdateForm from '../pages/IndustryUpdateForm';
import { REMAINING_CONFIGS } from '../pages/RemainingWorkbookPage';
import { fetchSheetInputs } from '../api/sheetInputsApi';
import { extraInputs } from '../utils/presetInputs';

jest.mock('../api/sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));

test('industry loads a source rate, recalculates on edit and restores the saved draft', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  sessionStorage.clear();
  const config = REMAINING_CONFIGS.XI;
  const section = config.sections[0];
  const small = { ...config, sections: [{ ...section, tables: section.tables.slice(0, 1) }] };
  fetchSheetInputs.mockResolvedValue({ xi_G22: '1', ...extraInputs('XI-KS', { N22: -0.01 }) });
  const container = document.createElement('div');
  const root = createRoot(container);
  const render = key => act(async () => root.render(<SectionDraft sheet="XI" key={key}>
    <IndustryUpdateForm config={small} />
  </SectionDraft>));
  const rate = () => container.querySelector('[name="preset_xi_N22"]');
  const result = () => Number(container.querySelector('tbody input:disabled').value);
  try {
    await render(1);
    expect(rate().value).toBe('-1');
    expect(result()).toBeCloseTo(0.99 ** 4, 5);
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(rate(), '-2');
      rate().dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(result()).toBeCloseTo(0.98 ** 4, 5);
    act(() => Array.from(container.querySelectorAll('button')).find(b => b.textContent.includes('Save')).click());
    await render(2);
    expect(rate().value).toBe('-2');
    expect(result()).toBeCloseTo(0.98 ** 4, 5);
  } finally {
    act(() => root.unmount());
    sessionStorage.clear();
  }
});
