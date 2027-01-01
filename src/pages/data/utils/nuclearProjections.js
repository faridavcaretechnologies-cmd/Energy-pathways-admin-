import { presetInputs } from './presetInputs';
import { dataSheetSource } from '../config/dataSheetConfig';
import model from '../schemas/nuclearFormulas.json';
import { NUCLEAR_FIELDS, NUCLEAR_SECTIONS, NUCLEAR_YEARS } from '../config/nuclearDataConfig';
import { calculator, fmt, rangeRefs, panelInputLine } from './powerCalculation';
import withFormulaTables from './formulaTables';

const ranges = { capacity: [0, 75], fixed: [75, 160], cost: [160, Infinity] };
const year = ref => NUCLEAR_YEARS[ref.charCodeAt(0) - 71];
const rowNumber = ref => Number(ref.slice(1));
const reactor = ['PHWR', 'LWR', 'FBR'];
const generation = { 127: 'PHWR', 132: 'LWR', 137: 'FBR' };
const fuel = { 263: 'Natural uranium demand', 268: 'Domestic uranium use', 274: 'Imported uranium use',
  280: 'Enriched uranium use', 285: 'Plutonium use' };
const unitNames = {
  'Unit.year': 'Hours per year in thousands (8,766 ÷ 1,000)',
  'Unit.MW': 'MW to GW', 'Unit.GW': 'GW scale', 'Unit.TWh': 'TWh scale',
  'Unit.ha': 'Hectares to thousand hectares', INRCr: 'INR crore to billion',
  'Preferences.Unit.Power': 'Power scale (GW)', 'Preferences.Unit.Energy': 'Energy scale (TWh)'
};

// Keep panel row names and years available even when a source section is collapsed.
const labels = {};
const panelInputs = new Map();
const sections = NUCLEAR_SECTIONS.map(section => {
  const tables = withFormulaTables('II-ND', section.tables, ranges[section.id]).map(table => ({
    ...table, rows: table.rows.map(row => ({ ...row }))
  }));
  for (const table of tables) {
    const start = table.startRow;
    if (start === 102) table.title = 'Land requirement per GW of nuclear power';
    if (start === 253) table.title = 'Fuel use per unit of generation or capacity';
    if (fuel[start]) table.title = start === 280 ? 'Enriched uranium and plutonium use' : fuel[start];
    if (generation[start]) table.title = generation[start] + ' generation';
    for (const row of table.rows) {
      const id = Number(row.id);
      // These data rows follow a selection subtotal but are not selectors themselves.
      if ((id >= 285 && id <= 288) || start === 291) row.chosen = false;
      if (start === 280 && !row.chosen) {
        row.label = (id >= 285 ? 'Plutonium' : 'Enriched uranium') + ' · Trajectory ' + (id % 5 + 1);
      }
      if (id === 122 || id === 149) row.formulaRefs = table.columns.map((_, i) => 'GHIJKLM'[i] + id);
      if (start === 59 && !row.chosen) {
        row.label = reactor[Math.floor((id - 59) / 5)] + ' · Trajectory ' + ((id - 59) % 5 + 1);
        // PHWR is a period total. Only LWR and FBR divide by five.
        if (id <= 62) row.unit = 'GW';
      }
      if (generation[start]) row.label = 'Trajectory ' + (id - start + 1);
      if (id === 116 || id === 124) row.unit = '%';
      if (generation[start] || (start === 121 && id !== 124)) row.unit = 'TWh';
      row.cells.forEach((field, i) => {
        const ref = field?.source.split('!').pop() || row.formulaRefs?.[i];
        if (!ref) return;
        const name = row.workbookDescription || row.label || 'Selected trajectory';
        labels[ref] = [table.title, name, table.columns[i]].join(' · ');
        if (field) panelInputs.set(ref, { label: section.title + ' → ' + labels[ref], unit: field.unit });
      });
    }
  }
  return [section.id, tables];
});

function sourceLabel(ref, read) {
  if (unitNames[ref]) return unitNames[ref];
  const id = rowNumber(ref);
  if (id >= 181 && id <= 183) return 'No LWR capital cost supplied · default';
  if (['G63', 'G68', 'G73'].includes(ref)) return 'No 2021 additions · default';
  if (typeof model[ref] === 'string' && model[ref].startsWith('(INDEX(')) {
    const selected = read('E7');
    const range = model[ref].match(/INDEX\(([^,]+)/)[1];
    return labels[rangeRefs(range)[selected - 1]] || 'Selected trajectory ' + fmt(selected);
  }
  return labels[ref] || 'Projection year';
}

function capacityLines(ref, read, hiddenRates, previous, compact = false) {
  const source = model[ref].match(/Data[A-Z]\d+/)[0];
  const mw = fmt(read(source)) + ' MW';
  const row = Number(source.slice(5));
  const lines = [dataSheetSource(source, 'table')];
  if (row >= 240 && row <= 243) lines.push('No LWR capacity supplied for this period. The model uses zero.');
  if (row >= 232 && row <= 235) {
    const base = row <= 233 ? 'DataH' + row : 'DataG' + row;
    const initial = fmt(read(base)) + ' MW';
    const target = fmt(read('DataJ233')) + ' MW';
    const startYear = row <= 233 ? 2025 : 2021;

    if (source === 'DataI233') {
      lines.push('Average the 2025 and 2035 capacities for Trajectory 2.',
        '(' + initial + ' + ' + target + ') ÷ 2 = ' + mw);
    } else if (typeof model[source] === 'string') {
      const standard = fmt(read('DataO233') * 100) + '%';
      const rate = read('DataO' + row);
      const offset = rate - read('DataO233');
      const adjustment = row === 233 ? '' : (offset < 0 ? ' − ' : ' + ') + fmt(Math.abs(offset) * 100) + '%';
      const from = previous ? Number(year(previous)) : row === 233 ? 2035 : startYear;
      const factor = fmt(rate + 1);
      const anchor = previous ? fmt(read(previous) * 1000) + ' MW' : row === 233 ? target : initial;
      const duration = Number(year(ref)) - from;
      if (adjustment) hiddenRates.push(adjustment.slice(3));
      const baseMW = fmt(read('DataH233')) + ' MW';
      const product = !compact && duration <= 6 ? Array(duration).fill(factor).join(' * ')
        : factor + ' raised to the power ' + duration;
      if (!previous) {
        lines.push('Trajectory 2 grows from ' + baseMW + ' in 2025 to ' + target + ' in 2035.',
          '10th root of (' + target + ' ÷ ' + baseMW + ') − 1 ≈ ' + standard);
        if (adjustment) lines.push('Trajectory ' + (row - 231) + ' rate = ' + standard + adjustment + ' ≈ ' + fmt(rate * 100) + '%');
        lines.push('Annual growth = ' + fmt(rate * 100) + ' ÷ 100 ≈ ' + fmt(rate),
          'Growth factor = 1 + ' + fmt(rate) + ' ≈ ' + factor);
      }
      lines.push(from + '–' + year(ref) + ' · Apply growth ' + duration + ' times',
        anchor + ' * ' + product + ' ≈ ' + mw);
    }
  }

  lines.push(dataSheetSource(source, 'detail') + ' · ' + mw + ' ÷ 1,000 ≈ ' + fmt(read(ref)) + ' GW');
  return lines;
}

function explain(ref, read) {
  const expression = model[ref];
  const id = rowNumber(ref);
  const label = labels[ref];
  const suffix = model.percent.includes(ref) ? '%' : '';
  const value = read(ref) * (suffix ? 100 : 1);
  const summary = [];
  const lines = [label], hiddenRates = [], sourceLines = [];
  function fixed(name, amount) {
    const line = name + ' = ' + amount;
    sourceLines.push(line);
    lines.push(line);
  }
  if (typeof expression === 'number' || expression === '0') {
    fixed('Fixed assumption', fmt(value) + suffix);
  } else if (expression.includes('Data')) {
    const source = expression.match(/Data[A-Z]\d+/)[0];
    summary.push(dataSheetSource(source) + ' = ' + fmt(read(source)) + ' MW');
    lines.push(...capacityLines(ref, read, hiddenRates));
  } else if ([117, 118, 121].includes(id)) {
    const col = ref[0];
    const selected = read('E7');
    const capacity = read(col + '115');
    const load = read(col + '86');
    const supply = read(col + '117');
    if (id === 117) summary.push('Capacity = ' + fmt(capacity) + ' GW', 'Load factor = ' + fmt(load * 100) + '%');
    else summary.push('Available supply = ' + fmt(supply) + ' GW', 'Hours per year = 8,766');
    lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(selected));
    lines.push('Cumulative nuclear capacity · ' + year(ref));
    if (Number.isInteger(selected)) {
      const parts = [18, 27, 36].map(start => fmt(read(col + (start + selected))));
      lines.push('PHWR group + LWR + FBR = ' + parts.join(' + ') + ' GW');
    } else {
      const fraction = selected % 1;
      const lower = 45 + Math.floor(selected);
      lines.push('Weighted capacity = ' + fmt(read(col + lower)) + ' * ' + fmt(1 - fraction) +
        ' + ' + fmt(read(col + (lower + 1))) + ' * ' + fmt(fraction) + ' GW');
    }
    lines.push(panelInputLine(panelInputs.get(col + '86').label, load, '%'),
      'Available supply = capacity * load factor',
      fmt(capacity) + ' GW * ' + fmt(load) + ' ≈ ' + fmt(supply) + ' GW');
    if (id !== 117) {
      fixed('Average days per year used by the model', '365.25');
      lines.push('365.25 days * 24 hours = 8,766 hours',
        'Annual generation = available supply * hours',
        fmt(supply) + ' GW * 8,766 h ≈ ' + fmt(supply * 8766) + ' GWh',
        'Convert GWh to TWh by dividing by 1,000.',
        fmt(supply * 8766) + ' ÷ 1,000 ≈ ' + fmt(value) + ' TWh');
    }
  } else if (id >= 59 && id <= 72) {
    const [current, prior, retired] = expression.match(/[A-Z]\d+/g);
    for (const key of [current, prior, retired]) summary.push(labels[key] + ' = ' + fmt(read(key)) + ' GW');
    const annual = expression.startsWith('MAX');
    const projected = key => {
      const source = String(model[key]).match(/Data[A-Z]\d+/)?.[0];
      return source && typeof model[source] === 'string' && model[source].includes('^');
    };
    for (const key of [prior, current]) {
      const input = panelInputs.get(key);
      if (input) {
        lines.push(panelInputLine(input.label, read(key), input.unit));
      } else {
        // Reuse the prior projection only when both years use the same growth rule.
        const chain = key === current && projected(prior) && projected(current);
        lines.push(year(key) + ' capacity', ...capacityLines(key, read, hiddenRates, chain ? prior : null, true));
      }
    }
    lines.push(year(current) + ' retirements (GW) = ' + fmt(read(retired)));
    const difference = [current, prior, retired].map(key => fmt(read(key))).join(' − ');
    lines.push('New capacity = current capacity − prior capacity − retirements');
    if (annual) {
      lines.push('Divide by 5 for the annual amount. Negative additions count as zero.',
        '(' + difference + ') ÷ 5');
    } else {
      lines.push(difference + ' GW');
    }
  } else if (id >= 46 && id <= 49) {
    const components = expression.split('+');
    components.forEach((key, index) => {
      const type = ['PHWR and boiling water reactors', 'LWR', 'FBR'][index];
      summary.push(type + ' · ' + year(key) + ' = ' + fmt(read(key)) + ' GW');
      const input = panelInputs.get(key);
      if (input) {
        lines.push(panelInputLine(input.label, read(key), input.unit));
      } else if (index === 0) {
        lines.push(type, ...capacityLines(key, read, hiddenRates));
      } else {
        const mw = fmt(read(key) * 1000) + ' MW';

        const source = String(model[key]).match(/Data[A-Z]\d+/)?.[0];
        if (source) lines.push(dataSheetSource(source));
        lines.push(type + (type === 'LWR' ? ' · No capacity supplied, using ' : ' · ') +
          mw + ' ÷ 1,000 = ' + fmt(read(key)) + ' GW');
      }
    });
    lines.push('Total capacity (GW) = PHWR group + LWR + FBR',
      components.map(key => fmt(read(key))).join(' + '));
  } else {
    if (id >= 268 && id <= 271) lines.push('No domestic supply limit is set. Domestic use equals demand.');
    if (expression.startsWith('MAX(')) lines.push('Use zero if the difference is negative.');
    if (expression.includes('/5,')) lines.push('Divide the net addition by the fixed 5-year period.');
    if (expression.includes('/6+')) lines.push('Add one sixth of the 2021–2050 cost change to the previous cost.');
    if (expression.includes(')*(') && expression.includes(')/(')) lines.push('Spread the cost change over 2050 − 2021 = 29 years.');
    if (expression.startsWith('2.5%')) fixed('Annual operating share of capital cost', '2.5%');
    if (id === 102) fixed('Land per MW (hectares)', '2.6');
    if (id === 255) fixed('Fuel for 500 MW (tonnes)', '4');
    if (id >= 127 && id <= 140) lines.push('Generation = capacity * load factor * annual hours ÷ 1,000.');
    if (id >= 304 && id <= 306) fixed('Imported uranium cost multiplier for enrichment', '10');
    const literal = expression.match(/^(\d+(?:\.\d+)?)\*\(/);
    if (literal) fixed(id >= 253 ? 'Fuel per TWh (tonnes)' : id >= 221 ? 'Fixed fuel cost per tonne' : 'Fixed capital cost (INR crore per GW)', literal[1]);

    const inputs = new Map();
    function substitute(name) {
      const raw = read(name);
      const number = fmt(raw);
      const origin = sourceLabel(name, read);
      const field = panelInputs.get(name) || panelInputs.get(model[name]);
      if (typeof model[name] === 'string' && model[name].includes('Data')) {
        inputs.set(name, [origin, ...capacityLines(name, read, hiddenRates)].join('\n'));
      } else if (field) {
        inputs.set(name, panelInputLine(field.label, raw, field.unit));
      } else {
        const amount = model.percent.includes(name) ? fmt(raw * 100) + '% = ' + number : number;
        inputs.set(name, origin + ' = ' + amount);
      }
      return raw < 0 ? '(' + number + ')' : number;
    }
    const math = expression.replace(/[A-Za-z][\w.]*(?::[A-Z]+\d+)?/g, token => {
      if (token === 'MAX') return 'max';
      if (token === 'SUM') return 'sum';
      if (token.includes(':')) return rangeRefs(token).map(substitute).join(', ');
      return substitute(token);
    });
    if (expression.startsWith('SUM(')) lines.push('Add the signed energy flows.');
    if ([...inputs.keys()].some(key => String(model[key]).startsWith('(INDEX('))) {
      const selected = read('E7');
      lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(selected));
      if (!Number.isInteger(selected)) lines.push('Interpolate between the two adjacent trajectories.');
    }
    if (id >= 304 && id <= 306) lines.push('Add the costs of domestic uranium, imported uranium, enrichment and plutonium.');
    for (const line of inputs.values()) lines.push(line);
    if (!panelInputs.has(expression)) lines.push(math);
  }
  lines.push(Number.isFinite(value) ? '≈ ' + Number(value.toFixed(6)) + suffix : 'A required input is missing or the calculation is undefined.');
  return { summary, label, value, suffix, formula: lines.join('\n'), hiddenRates, sourceLines };
}

export function nuclearTables(values) {
  const inputs = {};
  const selected = Number(values.ii_E7);
  if (selected >= 1 && selected <= 4) inputs.ii_E7 = selected;
  for (const field of NUCLEAR_FIELDS) {
    const raw = values[field.key];
    inputs[field.key] = String(raw ?? '').trim() ? Number(raw) / (field.unit === '%' ? 100 : 1) : NaN;
  }
  const presets = presetInputs('ii', model, values);
  Object.assign(inputs, presets.inputs);
  const get = calculator({ ii: model }, inputs, values.linked);
  const read = ref => get('ii', ref);
  return Object.fromEntries(sections.map(([id, tables]) => [id, tables.map(table => ({
    ...table, rows: table.rows.map(row => ({
      ...row, calculations: row.cells.map((field, index) => {
        if (field || row.chosen) return null;
        const ref = row.formulaRefs?.[index];
        return ref ? presets.describe(ref, explain(ref, read)) : null;
      })
    }))
  }))]));
}
