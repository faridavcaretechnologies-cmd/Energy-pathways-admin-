import schema from '../schemas/dataSheet.json';

export const DATA_SHEET = 'DATA SHEET';
export const dataCells = {};
const fields = [];
const locations = new Map();

// Build paths from the visible headings, including blank cells used by other sheets.
export function dataSheetSource(ref, part = 'path') {
  const location = locations.get(ref.replace(/^Data/, ''));
  if (!location) return 'Data Sheet';
  return location[part];
}

function tableConfig({ title, firstColumn, columns, rows }, section) {
  const table = ['Data Sheet', section, title].join(' → ');
  const headers = Object.values(columns);
  const metadataColumns = rows.some(row => row.description)
    ? [{ key: 'description', label: 'Description' }] : [];
  return { title, firstColumn, columns: headers, metadataColumns, rows: rows.map(row => {
    const refs = Object.keys(columns).map(c => {
      const ref = row.links?.[c] || c + row.id;
      const detail = [row.label, row.description, columns[c]].filter(Boolean).join(' · ');
      locations.set(ref, { table, detail, path: table + ' → ' + detail });
      return row.refs.includes(c) ? ref : null;
    });
    const cells = refs.map((ref, i) => {
      if (!ref) return null;
      const heading = headers[i];
      const unit = /^(CAGR|Growth |Annual growth|Thermal share)/.test(heading) ? '%'
        : heading === 'Thermal GW' ? 'GW' : row.unit;
      const label = [title, row.label, row.description, heading].filter(Boolean).join(' · ');
      const field = { ref, key: 'data_' + ref, sheet: DATA_SHEET, source: DATA_SHEET + '!' + ref, label, unit };
      dataCells[ref] = { ...field, heading, row: row.id, title, trajectory: row.label };
      if (schema.formulas[ref]) return null;
      fields.push(field);
      return field;
    });
    return { ...row, refs, cells };
  }) };
}

const sections = schema.sections.map(({ title, start }, i) => ({
  id: 'data' + i, sheet: DATA_SHEET, title,
  tables: schema.tables.slice(start, schema.sections[i + 1]?.start).map(table => tableConfig(table, title))
}));
export const dataSheetConfig = { sections, fields };
