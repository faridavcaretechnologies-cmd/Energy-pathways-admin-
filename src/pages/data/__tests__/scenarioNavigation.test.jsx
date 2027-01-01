import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import DataUpdate from '../DataUpdate';
import { fetchSheetInputs } from '../api/sheetInputsApi';
import { selectedGrowthRow } from '../utils/gdpProjections';
import { GROWTH_ROWS } from '../config/gdpDataConfig';

jest.mock('../../../components/Layout', () => ({ children }) => children);
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
  useSearchParams: () => {
    const [query, setQuery] = require('react').useState(new URLSearchParams('sheet=AssumptionsExplained'));
    return [query, next => setQuery(new URLSearchParams(next))];
  }
}));
jest.mock('../api/sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));

test('saved temperature choice flows through the admin sheet switcher and overrides the sheet selector', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  sessionStorage.clear();
  fetchSheetInputs.mockImplementation(async (sheet, fields) => {
    if (sheet === 'AssumptionsExplained') return { E59: '3' };
    if (sheet === 'IX') return Object.fromEntries(fields.map((field, i) => [field.key, field.key === 'ix_E7' ? '3' : String(i+1)]));
    throw Error(sheet);
  });
  const container = document.createElement('div');
  const root = createRoot(container);
  try {
    await act(async () => root.render(<DataUpdate />));
    const select = container.querySelector('select[aria-label="Temperature Stress"]');
    expect(select.value).toBe('3');
    act(() => Simulate.change(select, { target: { value: '1' } }));
    act(() => [...container.querySelectorAll('button')].find(b => b.textContent === 'Save draft').click());
    await act(async () => container.querySelector('button[aria-label="IX"]').click());
    const rows = container.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(4);
    expect(rows[3].querySelector('input').value).toBe(rows[0].querySelector('input').value);
    await act(async () => container.querySelector('button[aria-label="AssumptionsExplained"]').click());
    expect(container.querySelector('select[aria-label="Temperature Stress"]').value).toBe('1');
  } finally {
    act(() => root.unmount());
    sessionStorage.clear();
  }
});

test('GDP uses the selected scenario and the current period rate', () => {
  const values = { [GROWTH_ROWS[0].cells[0].key]: '6', [GROWTH_ROWS[1].cells[0].key]: '4' };
  expect(selectedGrowthRow(1, values).calculations[0].value).toBe(6);
  expect(selectedGrowthRow(1.5, values).calculations[0].value).toBe(5);
  expect(selectedGrowthRow(2, values).calculations[0].value).toBe(4);
});
