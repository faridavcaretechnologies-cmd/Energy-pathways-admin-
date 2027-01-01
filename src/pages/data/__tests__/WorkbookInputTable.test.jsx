import { act } from 'react';
import { createRoot } from 'react-dom/client';
import WorkbookInputTable from '../components/WorkbookInputTable';

test('hover allows moving into a scrollable explanation without pinning the value', () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const calculation = { value: 10, formula: 'Capital cost\n'.repeat(100) };
  try {
    act(() => root.render(<WorkbookInputTable title="Costs" columns={['2021']}
      rows={[{ label: 'Low', cells: [null], calculations: [calculation] }]} form={{ readOnly: true }} />));
    const cell = container.querySelector('[data-calculation]');
    cell.getBoundingClientRect = () => ({ top: 350, bottom: 390, left: 300, width: 120 });
    act(() => cell.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })));
    const tooltip = document.querySelector('[role="tooltip"]');
    const scroll = tooltip.firstElementChild;
    expect(scroll.classList.contains('overflow-y-auto')).toBe(true);
    expect(scroll.style.pointerEvents).not.toBe('none');
    expect(parseFloat(scroll.style.maxHeight)).toBeLessThan(350);
    act(() => cell.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: scroll })));
    expect(tooltip.isConnected).toBe(true);
    act(() => scroll.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body })));
    expect(tooltip.isConnected).toBe(false);
  } finally {
    act(() => root.unmount());
    container.remove();
  }
});

test('percentage suffixes stay separate from numeric values in display and edit modes', () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  const onChange = jest.fn();
  const definitions = [
    { key: 'share', unit: '%', label: 'Share' },
    { key: 'growth', unit: '%', label: 'Growth', displaySuffix: '%' },
    { key: 'zero', unit: '%', label: 'Zero' },
    { key: 'capacity', unit: 'GW', label: 'Capacity' },
    null
  ];
  const form = { values: { share: '87.213289', growth: '-0.425278', zero: '0', capacity: '5' },
    errors: {}, emptyLabel: '-', isErrorVisible: () => false, onChange, onBlur: jest.fn() };
  try {
    for (const readOnly of [true, false]) {
      act(() => root.render(<WorkbookInputTable title="Shares" columns={['Share', 'Growth', 'Zero', 'Capacity', 'Formula']}
        rows={[{ label: 'Level 1', cells: definitions }]} form={{ ...form, readOnly }} />));
      expect([...container.querySelectorAll('input')].map(input => input.value)).toEqual(['87.213289', '-0.425278', '0', '5']);
      expect([...container.querySelectorAll('span[aria-hidden="true"]')].map(span => span.textContent)).toEqual(['%', '%', '%']);
      if (readOnly) expect(container.querySelector('thead').textContent).not.toContain('Formula');
      else expect(container.querySelector('tbody td:last-child').textContent).toBe('-');
    }
    const input = container.querySelector('input');
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '25');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(onChange).toHaveBeenCalledWith('share', '25');
  } finally { act(() => root.unmount()); }
});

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

test('groups consecutive trajectories and marks unavailable totals', () => {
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
    expect(container.querySelector('tbody tr:last-child td:last-child').textContent).toBe('No data');
    expect(container.querySelector('input')).toBeNull();
  } finally { act(() => root.unmount()); }
});

test('keeps a mixed year aligned and explains the gap alongside a recorded zero', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const zero = { value: 0, label: 'Operating cost', formula: 'Operating cost = 0' };
  const rows = [
    { label: 'Capital', cells: [null, null, null], calculations: [null, null, zero] },
    { label: 'Operating', cells: [null, null, null], calculations: [zero, null, zero] }
  ];
  try {
    act(() => root.render(<WorkbookInputTable title="Costs" columns={['2010','2015','2021']}
      rows={rows} form={{ readOnly: true }} />));
    expect([...container.querySelectorAll('thead th')].slice(-2).map(th => th.textContent)).toEqual(['2010','2021']);
    expect(container.querySelector('tbody tr:last-child input').value).toBe('0');
    const gap = container.querySelector('[data-missing]');
    expect(gap.textContent).toBe('No data');
    act(() => gap.focus());
    expect(document.getElementById(gap.getAttribute('aria-describedby')).textContent).toContain('Capital - 2010');
  } finally {
    act(() => root.unmount());
    container.remove();
  }
});
