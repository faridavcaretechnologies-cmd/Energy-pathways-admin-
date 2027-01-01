const format = value => String(Number(value.toPrecision(10)));

export function temperatureProjection(values, rows, year, index) {
  const label = 'Projected temperature rise · ' + year;
  const useDefault = !String(values.ix_E7 ?? '').trim();
  const level = useDefault ? 3 : Number(values.ix_E7);
  const source = (useDefault ? 'Default scenario level' : 'AssumptionsExplained · Scenario level') + ' = ' + level;
  const lines = [label, source];
  const sourceLines = useDefault ? [source] : [];
  function missing(reason) {
    return { label, value: NaN, formula: [...lines, reason].join('\n'), sourceLines };
  }
  if (!(level >= 1 && level <= 3)) return missing('The scenario level must be between 1 and 3.');

  const low = Math.floor(level);
  const high = Math.ceil(level);
  const weight = level - low;
  const read = n => {
    const raw = values[rows[n - 1].cells[index].key];
    return String(raw ?? '').trim() ? Number(raw) : NaN;
  };
  const a = read(low);
  const b = read(high);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return missing('Missing ' + year + ' temperature for Level ' + (Number.isFinite(a) ? high : low) + '.');
  }
  const value = a * (1 - weight) + b * weight;
  const displayValue = format(value);
  if (low === high) {
    lines.push('Use the ' + year + ' value from ' + rows[low - 1].label + '.');
  } else {
    lines.push('Level ' + high + ' share = ' + level + ' − ' + low + ' = ' + format(weight),
      'Level ' + low + ' share = 1 − ' + format(weight) + ' = ' + format(1 - weight),
      format(a) + ' °C * ' + format(1 - weight) + ' + ' + format(b) + ' °C * ' + format(weight));
  }
  lines.push('Temperature rise = ' + displayValue + ' °C');
  return { label, value, displayValue, formula: lines.join('\n'), sourceLines };
}

export function temperatureTables(section) {
  const table = section.tables[0];
  const rows = table.rows.slice(0, 3).map(row => ({ ...row, label: row.label.replace('Tempeature', 'Temperature') }));
  return values => {
    const result = {
      label: 'Projected temperature rise', unit: 'Degree Celsius',
      cells: table.columns.map(() => null),
      calculations: table.columns.map((year, i) => temperatureProjection(values, rows, year, i))
    };
    return { [section.id]: [{ ...table, title: 'Temperature Rise', rows: [...rows, result] }] };
  };
}
