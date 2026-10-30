import { act } from 'react';
import { createRoot } from 'react-dom/client';
import WorkbookInputTable from './WorkbookInputTable';

test('hides chosen rows and complete chosen tables while keeping scenario rows', () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  const form = { values: {}, errors: {}, emptyLabel: '-', readOnly: true };
  const row = label => ({ label, unit: '%', cells: [null] });
  try {
    act(() => root.render(<WorkbookInputTable title="Demand" columns={['2021']} rows={[
      row('Level 1'), row('Chosen'), row('Chosen PLF'), row('Level 2'), row('Efficiency: Chosen')
    ]} form={form} />));
    expect([...container.querySelectorAll('tbody th')].map(cell => cell.textContent)).toEqual(['Level 1', 'Level 2']);
    act(() => root.render(<WorkbookInputTable title="Chosen Scenario" columns={['2021']} rows={[row('Level 1')]} form={form} />));
    expect(container.innerHTML).toBe('');
    act(() => root.render(<WorkbookInputTable title="Demand" columns={['2021']} rows={[row('Chosen')]} form={form} />));
    expect(container.innerHTML).toBe('');
  } finally { act(() => root.unmount()); }
});

test('groups consecutive trajectories and displays totals as formula dashes', () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  const rows = ['Utility', 'Captive', 'Total'].map((description,index) => ({
    id: String(index), label: 'Trajectory 1', description, unit: 'GW',
    cells: description === 'Total' ? [{ key: 'total' }] : [null]
  }));
  try {
    act(() => root.render(<WorkbookInputTable title="Capacity" columns={['2021']} rows={rows}
      metadataColumns={[{ key: 'description', label: 'Description' }]}
      form={{ values: { total: '999' }, errors: {}, emptyLabel: '-', readOnly: true }} />));
    expect(container.querySelectorAll('tbody th')).toHaveLength(1);
    expect(container.querySelector('tbody th').rowSpan).toBe(3);
    expect(container.querySelector('tbody tr:last-child td:last-child').textContent).toBe('-');
    expect(container.querySelector('input')).toBeNull();
  } finally { act(() => root.unmount()); }
});
