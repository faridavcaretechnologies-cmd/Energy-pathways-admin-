import workbook from './bioenergyWorkbookInputs.json';

export const BIOENERGY_FIELDS = [];
export const BIOENERGY_SECTIONS = workbook.sections.map((section) => ({
  ...section,
  tables: section.tables.map((table) => ({
    ...table,
    rows: table.rows.map((row) => ({
      ...row,
      cells: row.cells.map((cell, index) => {
        if (!cell) return null;
        const raw = Number(cell.value);
        const percentField = (section.id === 'vb' && /^E13[0-3]$/.test(cell.ref))
          || (section.id === 'vd' && /^E(?:1[7-9]|20|2[6-9])$/.test(cell.ref));
        const unit = percentField ? '%' : row.unit;
        const field = { key: section.id + '_' + cell.ref, source: section.sheet + '!' + cell.ref,
          sheet: section.sheet, ref: cell.ref, unit,
          ...(percentField ? { displaySuffix: '%' } : {}),
          label: table.title + ' · ' + row.label + ' · ' + table.columns[index],
          initialValue: unit === '%' ? String(Number((raw * 100).toPrecision(15))) : String(raw) };
        BIOENERGY_FIELDS.push(field);
        return field;
      })
    }))
  }))
}));
export const INITIAL_BIOENERGY_VALUES = Object.fromEntries(BIOENERGY_FIELDS.map((field) => [field.key, field.initialValue]));
