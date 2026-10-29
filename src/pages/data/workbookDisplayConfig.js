// Keep source values and cell addresses separate from their displayed units.
export default function workbookDisplayConfig(workbook) {
  const fields = [];
  const sections = workbook.sections.map((section) => ({ ...section,
    tables: section.tables.map((table) => ({ ...table,
      rows: table.rows.map((row) => ({ ...row,
        cells: row.cells.map((cell, index) => {
          if (!cell) return null;
          const raw = Number(cell.value);
          const unit = cell.unit ?? row.unit;
          const field = { key: section.id + '_' + cell.ref, sheet: section.sheet, ref: cell.ref,
            source: section.sheet + '!' + cell.ref, unit,
            label: table.title + ' · ' + row.label + ' · ' + table.columns[index],
            initialValue: unit === '%' ? String(Number((raw * 100).toPrecision(15))) : String(raw) };
          fields.push(field);
          return field;
        })
      }))
    }))
  }));
  return { sections, fields, values: Object.fromEntries(fields.map((field) => [field.key, field.initialValue])) };
}
