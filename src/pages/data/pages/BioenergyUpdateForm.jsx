import useSheetInputs from '../hooks/useSheetInputs';
import SheetApiStatus from '../components/SheetApiStatus';
import withFormulaTables from '../utils/formulaTables';
import formulaLayouts from '../schemas/formulaWorkbookLayouts.json';
import orderWorkbookTables from '../utils/workbookOrder';
import { useMemo, useState } from 'react';
import WorkbookInputTable from '../components/WorkbookInputTable';
import { BIOENERGY_FIELDS, BIOENERGY_SECTIONS } from '../config/bioenergyDataConfig';

const YIELD_TITLE = 'Bio Energy Feedstock Cultivation Yield Scenarios';

function workbookTables(section) {
  const tables = withFormulaTables(section.sheet, section.tables);
  if (section.id === 'vd') {
    const fields = new Map(section.tables.flatMap(table => table.rows.flatMap(row => row.cells.filter(Boolean)))
      .map(field => [field.ref, field]));
    const residueTable = (title, startRow) => {
      const layout = formulaLayouts['v.d-pb'].find(table => table.title === title && table.startRow === startRow);
      return {
        title, startRow, firstColumn: 'Trajectory',
        metadataColumns: [{ key: 'comment', label: 'Comment' }, { key: 'notes', label: 'Notes' }],
        columns: layout.columns,
        rows: [0, 1, 2, 3].map(index => {
          const row = startRow + index;
          return { id: String(row), label: `Trajectory ${index + 1}`, comment: '',
            notes: fields.get(`E${row}`) || null, unit: 'MT/year',
            cells: layout.columnRefs.map(column => fields.get(`${column}${row}`) || null) };
        })
      };
    };
    const endUseTable = {
      title: 'End Usage Split for Solid Bio Energy Feedstock in 2050', startRow: 36,
      firstColumn: 'Trajectory', showUnit: false,
      columns: ['For Cooking', 'For Electricity', 'For Liquid Fuel Usage', 'Others'],
      rows: [36, 37, 38, 39].map((row, index) => ({
        id: String(row), label: `Trajectory ${index + 1}`,
        cells: ['D', 'E', 'F', 'G'].map(column => fields.get(`${column}${row}`) || null)
      }))
    };
    return orderWorkbookTables([
      ...tables.filter(table => ![
        'Total Non Fodder Agriculture Residue',
        'Total Non Fodder Agriculture Residue ? growth assumptions',
        'Total Non Fodder Forestry Arisings',
        'Total Non Fodder Forestry Arisings ? growth assumptions',
        'End Usage Split for Solid Bio Energy Feedstock in 2050',
        'For Cooking'
      ].includes(table.title)),
      residueTable('Total Non Fodder Agriculture Residue', 17),
      residueTable('Total Non Fodder Forestry Arisings', 26),
      endUseTable
    ]);
  }
  if (section.id !== 'vb') return tables;

  const layout = formulaLayouts['v.b-pb'].find(table => table.startRow === 54);
  const fields = new Map(section.tables.flatMap(table => table.rows.flatMap(row => row.cells.filter(Boolean)))
    .map(field => [field.ref, field]));
  const yieldTable = {
    title: YIELD_TITLE,
    startRow: layout.startRow,
    firstColumn: 'Trajectory',
    metadataColumns: [{ key: 'description', label: 'Description' }, { key: 'type', label: 'Type' }],
    columns: layout.columns,
    rows: layout.rows.filter(row => Number(row.id) <= 73).map(row => {
      const [, number, description] = row.label.match(/^([1-4]) · (.+)$/) || [];
      return {
        id: row.id,
        label: `Trajectory ${number}`,
        description,
        type: '',
        unit: row.unit,
        cells: layout.columnRefs.map(column => fields.get(`${column}${row.id}`) || null)
      };
    })
  };
  const yearTable = (startRow, title, unit) => {
    const source = formulaLayouts['v.b-pb'].find(table => table.startRow === startRow);
    return {
      title, startRow, firstColumn: 'Trajectory',
      metadataColumns: [{ key: 'description', label: 'Description' }, { key: 'type', label: 'Type' }],
      columns: source.columns,
      rows: source.rows.filter(row => Number(row.id) < startRow + 4).map(row => ({
        id: row.id, label: row.label, description: '', type: fields.get(`E${row.id}`) || (startRow === 130 ? '-' : ''), unit,
        cells: source.columnRefs.map(column => fields.get(`${column}${row.id}`) || null)
      }))
    };
  };
  const sugarbeetLayout = formulaLayouts['v.b-pb'].find(table => table.startRow === 176);
  const sugarbeetTable = {
    title: 'Sugarbeet Available for Bioethanol Production',
    startRow: 172,
    firstColumn: 'Trajectory',
    metadataColumns: [{ key: 'description', label: 'Description' }, { key: 'type', label: 'Type' }],
    columns: sugarbeetLayout.columns,
    rows: [172, 173, 174, 175].map((row, index) => ({
      id: String(row), label: `Trajectory ${index + 1}`, description: '', type: '', unit: '',
      cells: sugarbeetLayout.columnRefs.map(column => fields.get(`${column}${row}`) || null)
    }))
  };
  const withoutFragments = tables.filter(table =>
    !table.title.startsWith(YIELD_TITLE)
    && !table.title.startsWith('Annual Per Capita Consumption of Sugar')
    && table.title !== 'Annual Sugar Exports'
    && !(table.title === sugarbeetTable.title && table.startRow === 176));
  return orderWorkbookTables([
    ...withoutFragments,
    yieldTable,
    yearTable(130, 'Annual Per Capita Consumption of Sugar', 'KG of Sugar/Person'),
    yearTable(140, 'Annual Sugar Exports', 'Metric Tonnes/year'),
    sugarbeetTable
  ]);
}

export default function BioenergyUpdateForm() {
  const [activeTab, setActiveTab] = useState('va');
  const section = BIOENERGY_SECTIONS.find(({ id }) => id === activeTab);
  const fields = useMemo(() => BIOENERGY_FIELDS.filter(f => f.source.split('!')[0] === section.sheet), [section.sheet]);
  const api = useSheetInputs(section.sheet, fields);
  const form = { values: api.values || {}, errors: {}, readOnly: true, inputPrefix: 'bioenergy',
    inputPlaceholder: '-', emptyLabel: '-', isErrorVisible: () => false, onChange: () => {}, onBlur: () => {} };
  return <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
    <div role="tablist" aria-label="Section V sheets" className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 py-2.5">
      {BIOENERGY_SECTIONS.map((item, index) => {
        const selected = activeTab === item.id;
        return <button key={item.id} id={'bioenergy-tab-' + item.id} type="button" role="tab" title={item.title}
          aria-selected={selected} aria-controls={'bioenergy-panel-' + item.id} tabIndex={selected ? 0 : -1}
          onClick={() => setActiveTab(item.id)} onKeyDown={(event) => {
            const count = BIOENERGY_SECTIONS.length;
            const next = event.key === 'ArrowRight' ? (index + 1) % count : event.key === 'ArrowLeft' ? (index + count - 1) % count : event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : null;
            if (next !== null) { event.preventDefault(); setActiveTab(BIOENERGY_SECTIONS[next].id); document.getElementById('bioenergy-tab-' + BIOENERGY_SECTIONS[next].id)?.focus(); }
          }}
          className={'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ' + (selected ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800' : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400 hover:bg-emerald-50')}>
          <span>{item.tab}</span>
        </button>;
      })}
    </div>
    <section role="tabpanel" id={'bioenergy-panel-' + activeTab} aria-labelledby={'bioenergy-tab-' + activeTab} className="space-y-6 p-4 sm:p-6">
      <h2 className="text-base font-bold text-gray-900">{section.tab} {section.title}</h2>
      <SheetApiStatus sheet={section.sheet} {...api}>
      {workbookTables(section).map((table, index) => <WorkbookInputTable key={table.title + index} {...table} form={form} />)}
      </SheetApiStatus>
    </section>
  </div>;
}
