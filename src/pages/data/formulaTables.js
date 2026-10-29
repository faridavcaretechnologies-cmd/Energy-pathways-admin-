import layouts from './formulaWorkbookLayouts.json';

const normalize = sheet => sheet.replace(/\s/g, '').toLowerCase();
const refOf = field => field?.source?.split('!').pop();

// Presentation only: retain the existing field objects and their API mappings.
// No cached workbook result, formula, or new editable field is introduced.
export default function withFormulaTables(sheet, tables, range = [0, Infinity]) {
  const source = (layouts[normalize(sheet)] || []).filter(t => t.startRow >= range[0] && t.startRow < range[1]);
  const fields = new Map(tables.flatMap(t => t.rows.flatMap(r => r.cells.filter(Boolean))).map(f => [refOf(f), f]));
  const consumed = new Set();
  const additions = source.map(layout => {
    const refs = new Set(layout.rows.flatMap(r => r.refs));
    const candidates = tables.filter(t => {
      const inputs = t.rows.flatMap(r => r.cells.filter(Boolean));
      return inputs.length && inputs.every(f => refs.has(refOf(f)));
    });
    const candidate = candidates.length === 1 ? candidates[0] : null;
    const candidateRows = new Set(candidate?.rows.flatMap(r => r.cells.filter(Boolean)).map(f => refOf(f).match(/\d+$/)[0]));
    const sharedRows = tables.some(t => t !== candidate && t.rows.some(r => r.cells.some(f => f && candidateRows.has(refOf(f).match(/\d+$/)[0]))));
    const matches = candidate && !sharedRows ? [candidate] : [];
    matches.forEach(t => consumed.add(t));
    const representedRows = new Set(tables.filter(t => !matches.includes(t)).flatMap(t => t.rows.flatMap(r => r.cells.filter(Boolean))).map(f => refOf(f)?.match(/\d+$/)?.[0]));
    const rows = layout.rows.filter(r => !representedRows.has(r.id)).map(r => {
      const original = matches.flatMap(t => t.rows).find(row => row.cells.some(f => f && r.refs.includes(refOf(f))));
      return { ...original, id: r.id, label: original?.label || r.label, unit: original?.unit || r.unit,
        cells: layout.columnRefs.map(c => fields.get(c + r.id) || null) };
    });
    return { title: matches.length === 1 ? matches[0].title : layout.title, columns: layout.columns,
      firstColumn: 'Description', rows, startRow: layout.startRow };
  }).filter(t => t.rows.length);
  return [...tables.filter(t => !consumed.has(t)), ...additions];
}

export function formulaOnlyTables(sheet, fields, range) {
  // GDP's custom layout already renders its registered input rows.
  const placeholder = { title: '', rows: [{ cells: fields }] };
  return withFormulaTables(sheet, [placeholder], range).filter(t => t !== placeholder);
}
