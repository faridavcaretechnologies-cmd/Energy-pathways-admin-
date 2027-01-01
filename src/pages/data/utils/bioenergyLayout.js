import withFormulaTables from '../utils/formulaTables';
import formulaLayouts from '../schemas/formulaWorkbookLayouts.json';
import orderWorkbookTables from '../utils/workbookOrder';

const YIELD_TITLE = 'Bio Energy Feedstock Cultivation Yield Scenarios';

export default function workbookTables(section) {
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
