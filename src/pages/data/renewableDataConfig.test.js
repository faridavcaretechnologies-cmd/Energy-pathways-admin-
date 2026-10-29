import source from './renewableWorkbookInputs.json';
import audit from './renewableWorkbookAudit.json';
import { RENEWABLE_FIELDS, RENEWABLE_SECTIONS, INITIAL_RENEWABLE_VALUES } from './renewableDataConfig';

test('all six sheets reconcile manual inputs against formulas and excluded numeric cells', () => {
  expect(RENEWABLE_FIELDS).toHaveLength(79);
  expect(new Set(RENEWABLE_FIELDS.map((field) => field.key)).size).toBe(79);
  expect(RENEWABLE_SECTIONS.map((section) => section.sheet)).toEqual(['IV.a-VM','IV.c.1-VM','IV.c.2-VM','IV.d-SD','IV.e-VM','IV.f-PB']);
  for (const sheet of audit.sheets) {
    const refs = RENEWABLE_FIELDS.filter((field) => field.sheet === sheet.sheet).map((field) => field.ref).sort();
    expect(refs).toEqual(sheet.manualInputCells.slice().sort());
    expect(refs).toEqual(Object.keys(source.sheets.find((item) => item.sheet === sheet.sheet).cells).sort());
    expect(refs.some((ref) => sheet.formulaCells.includes(ref))).toBe(false);
    expect(refs.some((ref) => sheet.excludedNumericCells.some((cell) => cell.ref === ref))).toBe(false);
    expect(refs.length + sheet.excludedNumericCells.length).toBe(sheet.numericNonFormulaCount);
  }
});

test('future targets, zero inputs, sparse trajectories and percentage units match the workbook', () => {
  expect(INITIAL_RENEWABLE_VALUES['IV.a-VM_M66']).toBe('25');
  expect(INITIAL_RENEWABLE_VALUES['IV.a-VM_G65']).toBe('18.85');
  expect(INITIAL_RENEWABLE_VALUES['IV.c.1-VM_M36']).toBe('15.4');
  expect(INITIAL_RENEWABLE_VALUES['IV.c.1-VM_M43']).toBe('28');
  expect(INITIAL_RENEWABLE_VALUES['IV.c.2-VM_I15']).toBe('0');
  expect(INITIAL_RENEWABLE_VALUES['IV.c.2-VM_M55']).toBe('38');
  expect(INITIAL_RENEWABLE_VALUES['IV.d-SD_H48']).toBe('44.49');
  expect(INITIAL_RENEWABLE_VALUES['IV.e-VM_M33']).toBe('14');
  expect(INITIAL_RENEWABLE_VALUES['IV.e-VM_M80']).toBe('20');
  expect(INITIAL_RENEWABLE_VALUES['IV.f-PB_G130']).toBe('2');
  expect(RENEWABLE_SECTIONS[4].tables[0].rows.map((row) => row.label)).toEqual(['Trajectory 1', 'Trajectory 4']);
  expect(RENEWABLE_SECTIONS[0].tables[0].columns).toEqual(['2021','2025','2050']);
  expect(RENEWABLE_SECTIONS[0].tables[0].rows[0].cells[2]).toBeNull();
});
