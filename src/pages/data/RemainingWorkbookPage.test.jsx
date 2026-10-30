import { act } from 'react';
import { createRoot } from 'react-dom/client';
import RemainingWorkbookPage, { REMAINING_CONFIGS } from './RemainingWorkbookPage';
import EmptySheetPage from './EmptySheetPage';
import audit from './remainingWorkbookAudit.json';
import { fetchSheetInputs } from './sheetInputsApi';
jest.mock('./sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));

test('remaining pages use the requested MPSEC reference sheets', () => {
  expect(Object.fromEntries(Object.entries(REMAINING_CONFIGS).map(([page,c]) => [page,c.sections.map(s=>s.sheet)]))).toEqual({
    IX:['IX'], X:['X.a-RM','X.b-RM'], XI:['XI-KS'], XII:['XII.a-ND,KS','XII.b-ND'],
    XIII:['XIII.a-PB'], XIV:['XIV-Evelin'], XVII:['XVII.a','XVII.b']
  });
  for (const config of Object.values(REMAINING_CONFIGS)) {
    expect(new Set(config.fields.map(f=>f.source)).size).toBe(config.fields.length);
    for (const section of config.sections) {
      const source = audit.sheets.find(s=>s.sheet===section.sheet);
      const fields = config.fields.filter(f=>f.sheet===section.sheet);
      expect(fields.map(f=>f.ref).sort()).toEqual(source.manualInputCells.slice().sort());
      expect(fields.some(f=>source.formulaCells.includes(f.ref))).toBe(false);
      section.tables.forEach(t=>t.rows.forEach(r=>expect(r.cells).toHaveLength(t.columns.length)));
    }
  }
});

test('workbook values preserve units and the full commercial year range', () => {
  expect(REMAINING_CONFIGS.X.values.xa_G20).toBe('34');
  expect(REMAINING_CONFIGS.IX.values.ix_M18).toBe('1.6');
  const annualTable = REMAINING_CONFIGS.X.sections[1].tables.find(t=>t.columns.includes('2022'));
  expect(annualTable.columns).toContain('2050');
  expect(REMAINING_CONFIGS.XVII.sections[1].tables.length).toBeGreaterThan(0);
  expect(REMAINING_CONFIGS.XVII.fields.filter(f=>f.sheet==='XVII.b')).toHaveLength(0);
});

test.each(['IX','X','XI','XII','XIII','XIV','XVII'])('%s renders read-only tables without action buttons or decorative icons', async sheet => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  try {
    await act(async()=>root.render(<RemainingWorkbookPage sheet={sheet} />));
    const config = REMAINING_CONFIGS[sheet];
    const tabs = [...container.querySelectorAll('[role="tab"]')];
    if (config.sections.length>1) expect(tabs.map(t=>t.textContent)).toEqual(config.sections.map(s=>s.tab));
    for (let i=0;i<config.sections.length;i++) {
      if (tabs.length) await act(async()=>tabs[i].click());
      const inputs = [...container.querySelectorAll('input')];
      const displayedFields = config.sections[i].tables.filter(t=>!(/\bchosen\b/i.test(t.title)))
        .flatMap(t=>t.rows.filter(r=>!r.chosen && !(/\bchosen\b/i.test(r.label))).flatMap(r=>r.cells.filter(Boolean)));
      expect(inputs.map(input=>input.name).sort()).toEqual(displayedFields.map(f=>f.key).sort());
      expect(inputs.every(input=>input.readOnly)).toBe(true);
      expect(container.querySelectorAll('table').length).toBeGreaterThan(0);
      expect(container.querySelector('[role="tablist"] svg')).toBeNull();
      expect([...container.querySelectorAll('button')].every(button=>button.hasAttribute('aria-expanded') || button.getAttribute('role')==='tab')).toBe(true);
    }
    expect(fetchSheetInputs).not.toHaveBeenCalled();
  } finally { act(()=>root.unmount()); }
});

test.each(['XV','XVI'])('%s has only a simple empty state', sheet => {
  const container = document.createElement('div');
  const root = createRoot(container);
  try {
    act(()=>root.render(<EmptySheetPage sheet={sheet} />));
    expect(container.textContent).toContain('No worksheet available.');
    expect(container.querySelector('button, input, svg')).toBeNull();
  } finally { act(()=>root.unmount()); }
});
