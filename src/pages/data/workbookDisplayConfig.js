// Keep source values and cell addresses separate from their displayed units.
export function workbookRowLabel(label) {
  if (typeof label !== 'string') return label;
  const parts = label.split(/\s*\u00b7\s*/);
  return parts.filter((part, index) => index === 0 ||
    part.replace(/\s/g, '').toLowerCase() !== parts[index - 1].replace(/\s/g, '').toLowerCase()
  ).join(' \u00b7 ');
}

const repeatedLevel = label => /^(Level)\s*([1-5])\s*\u00b7\s*Level\s*\2$/i.exec(label || '');

export default function workbookDisplayConfig(workbook) {
  const fields = [];
  const sections = workbook.sections.map((section) => ({ ...section,
    tables: section.tables.map((table) => ({ ...table,
      ...(table.rows.some(row => repeatedLevel(row.label)) ? {
        firstColumn: 'Trajectory',
        metadataColumns: [{ key: 'description', label: 'Description' }, ...(table.metadataColumns || [])]
      } : {}),
      rows: table.rows.map((row) => ({ ...row,
        label: repeatedLevel(row.label)?.[2] || workbookRowLabel(row.label),
        ...(repeatedLevel(row.label) ? { description: `Level ${repeatedLevel(row.label)[2]}` } : {}),
        cells: row.cells.map((cell, index) => {
          if (!cell) return null;
          const raw = Number(cell.value);
          const unit = cell.unit ?? row.unit;
          const field = { key: section.id + '_' + cell.ref, sheet: section.sheet, ref: cell.ref,
            source: section.sheet + '!' + cell.ref, unit,
            label: table.title + ' · ' + workbookRowLabel(row.label) + ' · ' + table.columns[index],
            initialValue: unit === '%' ? String(Number((raw * 100).toPrecision(15))) : String(raw) };
          fields.push(field);
          return field;
        })
      }))
    }))
  }));
  return { sections, fields, values: Object.fromEntries(fields.map((field) => [field.key, field.initialValue])) };
}
