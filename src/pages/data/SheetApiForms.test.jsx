import { act } from 'react';
import { createRoot } from 'react-dom/client';
import NuclearUpdateForm from './NuclearUpdateForm';
import HydroElectricUpdateForm from './HydroElectricUpdateForm';
import { fetchSheetInputs } from './sheetInputsApi';
jest.mock('./sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));

test.each([
  ['II-ND', NuclearUpdateForm, 'ii_G19', 'ii_H19'],
  ['III-ND', HydroElectricUpdateForm, 'iii_O16', 'iii_P16']
])('%s loads API data with retry and no workbook fallback', async (sheet, Form, key, missing) => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  fetchSheetInputs.mockReset();
  let reject;
  fetchSheetInputs.mockImplementationOnce(() => new Promise((_, rejectRequest) => { reject = rejectRequest; }));
  try {
    act(() => root.render(<Form />));
    expect(container.querySelector('[role="status"]').textContent).toContain(sheet);
    expect(container.querySelector('input')).toBeNull();
    await act(async () => reject(new Error('offline')));
    expect(container.querySelector('[role="alert"]').textContent).toContain('Could not load');
    expect(container.querySelector('input')).toBeNull();
    fetchSheetInputs.mockResolvedValueOnce({ [key]: '12.345', [missing]: '' });
    await act(async () => container.querySelector('button').click());
    const input = container.querySelector(`input[name="${key}"]`);
    expect(input.value).toBe('12.345');
    expect(input.readOnly).toBe(true);
    expect(container.querySelector(`input[name="${missing}"]`).placeholder).toBe('-');
    expect(fetchSheetInputs.mock.calls[1][0]).toBe(sheet);
    const signal = fetchSheetInputs.mock.calls[1][2];
    act(() => root.unmount());
    expect(signal.aborted).toBe(true);
  } finally { act(() => root.unmount()); }
});
