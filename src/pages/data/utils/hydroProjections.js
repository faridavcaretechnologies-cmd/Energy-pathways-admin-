import { dataSheetSource } from '../config/dataSheetConfig';
import model from '../schemas/hydroElectricFormulas.json';
import { HYDRO_FIELDS, HYDRO_SECTIONS } from '../config/hydroElectricDataConfig';
import { calculator, fmt, panelInputLine } from './powerCalculation';
import withFormulaTables from './formulaTables';

const years = [2021, 2025, 2029, 2035, 2040, 2045, 2050];
const ranges = { growth: [0, 45], fixed: [45, 60], cost: [60, Infinity] };
const titles = {
  16: 'Cumulative large hydro capacity', 39: 'New large hydro capacity',
  58: 'Reference plant size', 73: 'Annual operating cost per plant',
  83: 'Land required per GW', 96: 'Hydroelectricity supply', 100: 'Hydroelectricity generation'
};

function layout(section) {
  // Keep rates outside the year grid so matching row numbers don't suppress projections.
  const rates = section.tables.filter(t => t.columns.some(c => /rate/i.test(c)));
  const tables = withFormulaTables('III-ND', section.tables.filter(t => !rates.includes(t)), ranges[section.id]);
  return tables.flatMap(table => {
    const n = table.startRow;
    const columns = n === 54 ? ['Annual growth', ...years] : n === 58 ? ['Size'] : table.columns;
    const rows = table.rows.filter(r => !r.chosen).map(row => {
      const id = Number(row.id);
      const item = { ...row };
      if (n === 16 || n === 39) {
        item.label = 'Trajectory ' + (id - n + 1);
        item.unit = 'GW';
      }
      if (n === 54 || n === 58) {
        item.label = 'Large hydro';
        item.unit = n === 54 ? '%' : 'GW';
      }
      if (id === 97) item.unit = '%';
      if (n === 73) item.unit = 'INR Billion/plant';
      if (row.workbookDescription && n >= 92) item.label = row.workbookDescription;
      return item;
    });
    const grid = { ...table, title: titles[n] || table.title, rows, columns };
    return n === 16 || n === 73 ? [...rates, grid] : [grid];
  });
}

const sections = HYDRO_SECTIONS.map(s => [s.id, layout(s)]);

function explain(ref, read, label, unit) {
  const col = ref[0], id = Number(ref.slice(1));
  const i = 'GHIJKLM'.indexOf(col), year = years[i], previous = years[i - 1];
  const at = (row, index = i) => read('GHIJKLM'[index] + row);
  const lines = [label], sourceLines = [];
  function fixed(name, amount) {
    const line = name + ' = ' + amount;
    sourceLines.push(line);
    lines.push(line);
  }
  function dataValue(name, amount) {
    lines.push(name + ' = ' + amount);
  }
  function input(name, key, units) {
    lines.push(panelInputLine(name, read(key), units));
  }
  function capacity(t, index = i) {
    const data = j => read('Data' + 'FGHIJKL'[j] + (89 + t));
    const source = dataSheetSource('F' + (89 + t), 'table') + ' → Trajectory ' + t + ' · ';
    if (index > 1 && t !== 2) {
      const base = t === 1 ? 1 : 0;
      if (t === 4) dataValue(source + '2050 target', fmt(data(6)) + ' MW');
      else {
        dataValue(dataSheetSource('L' + (90 + t)), fmt(read('DataL' + (90 + t))) + ' MW');
        fixed('Target share', '90%');
        lines.push('2050 target = ' + fmt(read('DataL' + (90 + t))) + ' * 0.9 = ' + fmt(data(6)) + ' MW');
      }
      if (index < 6) {
        const span = 2050 - years[base], step = years[index] - years[index - 1];
        const change = (data(6) - data(base)) / span;
        dataValue(source + years[base], fmt(data(base)) + ' MW');
        lines.push('Annual change = (' + fmt(data(6)) + ' − ' + fmt(data(base)) + ') ÷ (2050 − ' + years[base] + ') = ' + fmt(change) + ' MW/year');
        dataValue(source + years[index - 1], fmt(data(index - 1)) + ' MW');
        lines.push(years[index - 1] + '–' + years[index] + ' = ' + step + ' years',
          fmt(data(index - 1)) + ' + (' + fmt(change) + ' * ' + step + ') ≈ ' + fmt(data(index)) + ' MW');
      }
    }
    dataValue(source + years[index] + ' capacity', fmt(data(index)) + ' MW');
    lines.push(fmt(data(index)) + ' MW ÷ 1,000 = ' + fmt(at(15 + t, index)) + ' GW');
  }
  function addition(t) {
    if (!i) {
      lines.push('2021 is the baseline. No earlier period is available, so additions count as zero.');
      return;
    }
    const current = at(15 + t), prior = at(15 + t, i - 1);
    dataValue(dataSheetSource('FGHIJKL'[i] + (89 + t)), fmt(current * 1000) + ' MW');
    dataValue(dataSheetSource('FGHIJKL'[i - 1] + (89 + t)), fmt(prior * 1000) + ' MW');
    fixed(year + ' retired capacity', fmt(at(26 + t)) + ' GW');
    lines.push('New capacity = (current MW − previous MW) ÷ 1,000 − retired GW',
      '(' + fmt(current * 1000) + ' − ' + fmt(prior * 1000) + ') ÷ 1,000 − ' + fmt(at(26 + t)) + ' = ' + fmt(at(38 + t)) + ' GW');
  }
  function selected(newBuild = false) {
    const t = read('E8'), lower = Math.floor(t), weight = t - lower;
    lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(t));
    if (newBuild) addition(lower);
    else capacity(lower);
    if (weight) {
      const a = at((newBuild ? 38 : 15) + lower), b = at(16 + lower);
      lines.push('Blend with trajectory ' + (lower + 1) + ' cumulative capacity (' + fmt(b) + ' GW)',
        fmt(a) + ' * ' + fmt(1 - weight) + ' + ' + fmt(b) + ' * ' + fmt(weight) + ' = ' + fmt(at(newBuild ? 43 : 20)) + ' GW');
    }
  }
  function loadFactor() {
    if ([0, 1, 6].includes(i)) {
      input(year + ' load factor', col + '54', '%');
      return;
    }
    input('2025 load factor', 'H54', '%');
    input('2050 load factor', 'M54', '%');
    const factor = 1 + read('F54');
    lines.push('2050 − 2025 = 25 years',
      'Annual factor = 25th root of (' + fmt(read('M54')) + ' ÷ ' + fmt(read('H54')) + ') ≈ ' + fmt(factor),
      'Annual growth = (' + fmt(factor) + ' − 1) * 100 ≈ ' + fmt(read('F54') * 100) + '%');
    if (i > 1) lines.push(previous + '–' + year + ' · ' + (year - previous) + ' years',
      'Apply the annual factor once per year to the ' + previous + ' load factor.',
      fmt(at(54, i - 1) * 100) + '% * ' + Array(year - previous).fill(fmt(factor)).join(' * ') + ' ≈ ' + fmt(at(54) * 100) + '%');
  }
  function land() {
    fixed('Land use per MW', '0.78 ha');
    lines.push('1 GW = 1,000 MW', '0.78 * 1,000 = 780 ha = 0.78 thousand ha per GW');
  }
  function capital(row) {
    if (row !== 68 || i !== 6) {
      fixed('Reference capital cost per MW', '10 INR crore');
      lines.push('1 crore = 0.01 billion. A 1 MW plant costs 10 * 0.01 = 0.1 INR billion.');
    }
    if (row !== 66 && i > 0) {
      input('2050 low estimate', 'M68', 'INR billion');
      if (i < 6) lines.push('Spread the change evenly over 2050 − 2021 = 29 years.',
        'Low = 0.1 + (' + fmt(read('M68')) + ' − 0.1) * (' + year + ' − 2021) ÷ 29 ≈ ' + fmt(at(68)));
    }
    if (row === 67) lines.push('Point = (high + low) ÷ 2',
      '(' + fmt(at(66)) + ' + ' + fmt(at(68)) + ') ÷ 2 ≈ ' + fmt(at(67)));
  }
  function operating(row) {
    if (!i && row !== 73) lines.push('In 2021 the low estimate uses the same cost as the high estimate.');
    capital(row === 73 || !i ? 66 : 68);
    for (const n of row === 74 && i ? [73, 75] : [i ? row : 73]) {
      const name = n === 73 ? 'High' : 'Low';
      input(name + ' operating rate', 'D' + n, '%');
      lines.push(name + ' capital cost * rate = ' + fmt(at(n - 7)) + ' * ' + fmt(read('D' + n)) + ' ≈ ' + fmt(at(n)));
    }
    if (row === 74) lines.push('Point = (' + fmt(at(73)) + ' + ' + fmt(at(75)) + ') ÷ 2 ≈ ' + fmt(at(74)));
  }
  function costs(row) {
    const kind = (row - 104) % 5, base = row - kind, expense = 68 - (base - 104) / 5;
    if (kind === 2) {
      lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(read('E8')));
      fixed('Reference plant size', '0.001 GW');
      fixed('Annualisation period', '5 years');
      lines.push('Capital = new GW ÷ 5 ÷ GW per plant * capital cost per plant',
        fmt(at(43)) + ' ÷ 5 ÷ 0.001 * ' + fmt(at(expense)) + ' ≈ ' + fmt(at(base)),
        'Operating = installed GW ÷ GW per plant * annual cost per plant',
        fmt(at(20)) + ' ÷ 0.001 * ' + fmt(at(expense + 7)) + ' ≈ ' + fmt(at(base + 1)),
        'Total = annual capital cost + annual operating cost',
        fmt(at(base)) + ' + ' + fmt(at(base + 1)) + ' INR billion');
      return;
    }
    selected(kind === 0);
    fixed('Reference plant size', '1 MW');
    lines.push('1 MW ÷ 1,000 = 0.001 GW');
    if (!kind) {
      fixed('Annualisation period for every interval', '5 years');
      lines.push('New GW ÷ 5 ÷ GW per plant = plants per year',
        fmt(at(43)) + ' ÷ 5 ÷ 0.001 = ' + fmt(at(43) / 0.005));
      capital(expense);
      lines.push('Plants per year * capital cost per plant',
        fmt(at(43) / 0.005) + ' * ' + fmt(at(expense)));
    } else {
      lines.push('Installed GW ÷ GW per plant = ' + fmt(at(20)) + ' ÷ 0.001 = ' + fmt(at(20) / 0.001));
      operating(expense + 7);
      lines.push('Plants * annual operating cost per plant',
        fmt(at(20) / 0.001) + ' * ' + fmt(at(expense + 7)));
    }
  }
  const suffix = unit === '%' ? '%' : '';
  const value = read(ref) * (suffix ? 100 : 1);
  if (!Number.isFinite(value)) {
    lines.push('A required input is missing or the calculation is undefined.');
  } else {
    if (id <= 19) capacity(id - 15);
    else if (id <= 30) fixed('No retirements assumed for this trajectory and year', '0 GW');
    else if (id <= 42) addition(id - 38);
    else if (id === 54 || id === 97) loadFactor();
    else if (id === 58) {
      fixed('Reference plant size', '1 MW');
      lines.push('Convert MW to GW by dividing by 1,000.', '1 ÷ 1,000 = 0.001 GW');
    } else if (id <= 68) capital(id);
    else if (id <= 75) operating(id);
    else if (id === 83) land();
    else if ([92, 96, 136].includes(id)) selected();
    else if (id === 118 || id === 135) {
      selected();
      land();
      lines.push('Installed GW * thousand ha per GW = ' + fmt(at(96)) + ' * ' + fmt(at(83)));
    } else if (id >= 144) costs(Number(model[ref].slice(1)));
    else if (id >= 104 && id <= 116) costs(id);
    else {
      selected();
      loadFactor();
      lines.push('Available supply = installed GW * load factor',
        fmt(at(96)) + ' * ' + fmt(at(97)) + ' ≈ ' + fmt(at(98)) + ' GW');
      if (id !== 98) {
        fixed('Average days per year', '365.25');
        lines.push('365.25 * 24 = 8,766 hours. Divide GWh by 1,000 for TWh.',
          fmt(at(98)) + ' GW * 8,766 h ÷ 1,000 ≈ ' + fmt(at(100)) + ' TWh');
        if (id === 125) lines.push('Electricity supplied to the grid counts as positive generation.');
        if (id === 126) lines.push('Hydro input is recorded as negative generation = −1 * ' + fmt(at(100)));
        if (id === 127) lines.push('Grid output + hydro input = ' + fmt(at(125)) + ' + (' + fmt(at(126)) + ')');
      }
    }
    lines.push('≈ ' + Number(value.toFixed(6)) + (suffix || ' ' + unit));
  }
  return { label, value, suffix, sourceLines, formula: lines.join('\n') };
}

export function hydroTables(values) {
  const inputs = {};
  const selection = Number(values.iii_E8);
  if (selection >= 1 && selection <= 4) inputs.iii_E8 = selection;
  for (const { key, unit } of HYDRO_FIELDS) {
    const raw = values[key];
    inputs[key] = String(raw ?? '').trim() ? Number(raw) / (unit === '%' ? 100 : 1) : NaN;
  }
  const get = calculator({ iii: model }, inputs, values.linked);
  const read = ref => get('iii', ref);
  return Object.fromEntries(sections.map(([id, tables]) => [id, tables.map(table => ({
    ...table, rows: table.rows.map(row => ({
      ...row, calculations: row.formulaRefs?.map((ref, index) =>
        ref ? explain(ref, read, [table.title, row.label, table.columns[index]].join(' · '), row.unit) : null)
    }))
  }))]));
}
