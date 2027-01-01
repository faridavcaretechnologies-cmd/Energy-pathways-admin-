import { globalLabel } from './sharedInputs';
import { dataSheetSource } from '../config/dataSheetConfig';
import models from '../schemas/renewableFormulas.json';
import { calculator, fmt, rangeRefs, panelInputLine } from './powerCalculation';
import withFormulaTables from './formulaTables';

const scales = {
  'Unit.year': 'Annual hours in thousands',
  'Unit.acre': 'Acres to thousand hectares', 'Unit.MW': 'MW to GW',
  'Unit.GW': 'GW scale', 'Unit.W': 'Watts to GW', 'Unit.kW': 'kW to GW',
  'Unit.m2': 'Square metres to thousand hectares', 'Unit.km2': 'Square kilometres to thousand hectares',
  'Unit.kWh': 'kWh to TWh', INRCr: 'Crore to INR billion', INRLac: 'Lakh to INR billion',
  INR: 'Rupees to INR billion', 'Preferences.Unit.Power': 'GW scale', 'Preferences.Unit.Energy': 'TWh scale'
};
const year = key => [2010,2021,2025,2029,2035,2040,2045,2050]['FGHIJKLM'.indexOf(key[0])] || '';
const token = /[A-Za-z][\w.]*(?::[A-Z]+\d+)?|\d+(?:\.\d+)?%?/g;

function literalLabel(formula, literal) {
  if (formula.includes('INR')) return 'Cost assumption';
  if (formula.includes('Unit.acre')) return 'Acres per MW';
  if (literal === '5' && /\/\(?5/.test(formula)) return 'Annualisation period in years';
  if (formula.includes('Unit.MW')) return literal === '0' ? 'Retired capacity in MW' : 'Plant size in MW';
  if (formula.endsWith('/1000')) return 'Capacity in MW';
  if (formula.includes('Unit.kW/Unit.m2')) return 'Power per area in kW/m²';
  if (formula.includes('Unit.W/Unit.m2')) return 'Power per area in W/m²';
  if (formula.includes('10^6*Unit.m2')) return 'Retired area in million m²';
  if (/^\w+-\d+$/.test(formula)) return 'Off-grid deduction in TWh';
  if (formula.includes('*8760')) {
    if (literal === '8760') return 'Hours per year';
    return formula.startsWith(literal) ? 'Generation' : 'Capacity';
  }
  if (/^\w+\/[\d.]+$/.test(formula)) return 'Divisor';
  if (/^\(\w+\*[\d.]+\)\/[\d.]+$/.test(formula)) return formula.endsWith('/' + literal) ? 'Residential share' : 'Non-residential share';
  if (/^[\d.]+\*[\d.]+\+[\d.]+\*[\d.]+$/.test(formula)) {
    const index = formula.split(/[+*]/).indexOf(literal);
    return ['First weight', 'First capacity', 'Second weight', 'Second capacity'][index];
  }
  return 'Input';
}

export function renewableSources(section, fields) {
  const ref = section.id.startsWith('ivc') ? 'E7' : 'E8';
  return [...fields, { key: section.sheet + '_' + ref, source: section.sheet + '!' + ref, ref }];
}

export function renewableTables(section, fields, values) {
  const key = section.sheet, model = models[key], inputs = {}, labels = {}, manual = {};
  for (const field of fields) {
    const raw = values?.[field.key];
    if (!field.unit) {
      if (+raw >= 1 && +raw <= 4) inputs[field.key] = +raw;
      continue;
    }
    manual[field.ref] = field;
    inputs[field.key] = String(raw ?? '').trim() ? Number(raw) / (field.unit === '%' ? 100 : 1) : NaN;
  }
  const get = calculator(models, inputs, values.linked);
  const read = ref => get(key, ref);
  const percent = new Set(model.percent);
  const tables = withFormulaTables(key, section.tables).map(table => {
    const n = table.startRow;
    const grid = { ...table, columns: [...table.columns], rows: table.rows.map(r => ({ ...r })) };
    if (section.id === 'iva' && n === 65) grid.columns[0] = 'Annual factor';
    if (section.id === 'iva' && n === 161) {
      grid.columns[0] = 'Annual factor';
      percent.delete('F161');
    }
    if (section.id === 'ivc2' && n === 96) grid.title = 'Offshore wind';
    if ((n === 174 && section.id === 'iva') || (n === 135 && section.id === 'ive')) grid.title = 'Land area required';
    for (const row of grid.rows) {
      if (section.id === 'iva' && row.id === '39') row.label = 'Trajectory 3';
      if (row.unit?.startsWith('GW per')) row.unit = 'GW';
      if ((n === 91 && section.id === 'iva') || (n === 65 && section.id === 'ivd')) row.unit = 'Thousand ha/GW';
      if (/^Costs of this physical/.test(grid.title)) row.unit = 'INR billion';
      if (row.label === 'Capacity factor') row.unit = '%';
      if (/^Generation$/.test(row.label)) row.unit = 'TWh';
      if (row.unit === 'Unit') row.unit = 'GW';
      row.cells.forEach((field, i) => {
        const ref = field?.ref || row.formulaRefs?.[i];
        if (!ref) return;
        const name = row.workbookDescription || row.label;
        labels[ref] = [grid.title, name, grid.columns[i]].filter(Boolean).join(' · ');
      });
    }
    return grid;
  });

  function explain(ref) {
    const label = labels[ref], suffix = percent.has(ref) ? '%' : '';
    const value = read(ref) * (suffix ? 100 : 1);
    const lines = [label], sourceLines = [], seen = new Set();
    const summary = [], conversions = [];
    const resultLine = r => labels[r] + ' = ' + (percent.has(r) ? fmt(read(r) * 100) + '%' : fmt(read(r)));
    function step(r, depth) {
      const v = read(r), f = model[r], num = fmt(v);
      // Only literals written into this formula are fixed. Never inherit red
      // from a referenced calculation, even when it has the same value.
      function fixed(name, amount) {
        const line = 'Fixed · ' + name + ' = ' + amount;
        lines.push(line);
        if (r === ref) sourceLines.push(line);
      }
      if (depth > 1 && seen.has(r)) return num;
      seen.add(r);
      const name = labels[r] || (/[NO]/.test(r[0]) && String(f).includes('^') ? 'Annual growth' : 'Supporting value ' + year(r));
      const direct = line => {
        lines.push(line);
        if (depth === 1) summary.push(line);
      };
      if (manual[r]) {
        direct(panelInputLine(name, v, manual[r].unit));
      } else if (scales[r]) {
        lines.push(scales[r] + ' = ' + num);
        if (depth === 1) conversions.push(lines.at(-1));
      } else if (r === 'plantsize.iv.a') {
        // The named size refers to IV.e-VM!E97 (100 kW converted to GW).
        direct('IV.e · Distributed solar plant size = ' + num + ' GW');
      } else if (/^plantsize\./i.test(r)) {
        direct('Reference plant size = ' + num + ' GW');
      } else if (/^(Data|Global|Transport|Buildings)/.test(r)) {
        if (r.startsWith('Data')) direct(dataSheetSource(r) + ' = ' + num);
        else if (r.startsWith('Global')) direct(globalLabel(r) + ' = ' + num);
        else {
          const source = r.startsWith('Transport') ? 'Section XVI' : 'Section XIV';
          direct(source + ' · Off-grid renewables · ' + year(r.replace(/^(Transport|Buildings)/, '')) + ' = ' + num + ' TWh');
        }
      } else if (Array.isArray(f)) {
        direct('AssumptionsExplained · Selected trajectory = ' + num);
      } else if (typeof f !== 'string') {
        if (f == null) direct('No source amount recorded · 0');
        else if (v < 1900 || v > 2100) direct(name + ' = ' + num);
      } else if (section.id === 'iva' && /^\(([\d.]+)-([\d.]+)\)\/1000$/.test(f)) {
        const [total, baseline] = f.slice(1, f.indexOf(')')).split('-');
        const added = fmt(Number(total) - Number(baseline));
        lines.push(year(r) + ' solar addition uses two preset capacities.');
        fixed('Solar capacity', total + ' MW');
        fixed('Baseline capacity to subtract', baseline + ' MW');
        lines.push('New capacity = ' + total + ' − ' + baseline + ' = ' + added + ' MW',
          'Convert to GW · ' + added + ' MW ÷ 1,000 = ' + num + ' GW');
      } else if (f.includes('INDEX(')) {
        const selector = f.match(/ROUNDDOWN\((\w+)/)[1], t = read(selector);
        const ranges = [...f.matchAll(/INDEX\(([A-Z]\d+:[A-Z]\d+)/g)];
        const lo = Math.floor(t), w = t - lo;
        lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(t));
        const selected = rangeRefs(ranges[0][1])[lo - 1];
        if (depth <= 1) {
          summary.push(lines.at(-1));
          const choices = w ? [selected, rangeRefs(ranges[1][1])[lo]] : [selected];
          for (const choice of choices) {
            if (labels[choice]) summary.push(resultLine(choice));
          }
        }
        const a = step(selected, depth + 1);
        if (w) {
          const b = step(rangeRefs(ranges[1][1])[lo], depth + 1);
          lines.push('Blend trajectories ' + lo + ' and ' + (lo + 1) + ' · ' + a + ' * ' + fmt(1-w) + ' + ' + b + ' * ' + fmt(w) + ' = ' + num);
        }
      } else if (/^[A-Z]\d+$/.test(f)) {
        step(f, depth + 1);
        if (labels[r] && depth) lines.push(name + ' = ' + num);
      } else if (depth > 2 && labels[r] && !/^Data/.test(f)) {
        lines.push(name + ' = ' + (percent.has(r) ? fmt(v * 100) + '% = ' : '') + num);
      } else {
        const next = x => step(x, depth + 1);
        const root = f.match(/\(([A-Z]\d+)\/([A-Z]\d+)\)\^\(1\/(.+?)\)+(-1)?$/);
        const growth = f.match(/^(\w+)\*\(1\+(\w+)\)\^\((\w+)-(\w+)\)$/);
        const power = f.match(/^(\w+)\*(\w+)\^(\d+)$/);
        const total = f.match(/^(SUM|AVERAGE)\((.+)\)$/);
        let math;
        if (root) {
          const [,end,start] = root;
          const span = root[3].startsWith('(') ? year(end) - year(start) : Number(root[3]);
          const factor = (read(end) / read(start)) ** (1 / span);
          const a = next(start), b = next(end);
          lines.push(year(start) + '–' + year(end) + ' · ' + span + ' growth steps',
            'Annual factor = ' + span + 'th root of (' + b + ' ÷ ' + a + ') ≈ ' + fmt(factor));
          if (f.endsWith('-1')) lines.push('Growth rate = ' + fmt(factor) + ' − 1 = ' + num);
        } else if (growth || power) {
          const [,start,rate] = growth || power;
          const count = growth ? read(growth[3]) - read(growth[4]) : +power[3];
          const base = next(start), multiplier = +next(rate) + (growth ? 1 : 0);
          if (!depth && !labels[rate]) summary.push('Annual growth = ' + fmt(read(rate) * 100) + '%');
          if (growth) lines.push('Annual factor = 1 + ' + fmt(read(rate)) + ' = ' + fmt(multiplier));
          lines.push(year(start) + '–' + year(r) + ' · apply the factor ' + count + ' times');
          if (count > 1) lines.push('Period factor = ' + fmt(multiplier) + ' multiplied by itself over ' + count + ' steps ≈ ' + fmt(multiplier ** count));
          math = base + ' * ' + fmt(multiplier ** count);
        } else if (total) {
          const refs = total[2].includes(':') ? rangeRefs(total[2]) : total[2].split(',');
          math = '(' + refs.map(next).join(' + ') + ')' + (total[1] === 'AVERAGE' ? ' ÷ ' + refs.length : '');
        } else {
          const expression = f.replaceAll('10^6','1000000').replace(/-SUM\(([^)]+)\)/, (_, terms) => '-(' + terms.split(',').join('+') + ')');
          const constants = new Set();
          math = expression.replace(token, x => {
            if (!/^\d/.test(x)) return next(x);
            if (!['1000','1000000'].includes(x) && (x !== '2' || !expression.endsWith('/2'))) constants.add(x);
            return x.endsWith('%') ? fmt(parseFloat(x) / 100) : x;
          }).replaceAll('*',' * ').replaceAll('/',' ÷ ').replaceAll('+',' + ').replaceAll('-',' − ');
          for (const c of constants) {
            if (c.endsWith('%')) fixed('Rate', c);
            else fixed(literalLabel(f, c), c);
          }
          if (f.includes('Unit.year')) lines.push('Generation = average GW * 8,766 hours ÷ 1,000');
          if (f.includes('/1000')) lines.push('Convert MW to GW by dividing by 1,000.');
          if (f.includes('Unit.acre')) lines.push('Land per GW = acres per MW * 1,000 * thousand hectares per acre.');
          if (f.includes('Unit.MW') && f.includes('INRCr')) lines.push('Convert crore per MW to INR billion per GW before applying any plant size.');
        }
        if (math && math !== num) lines.push((depth ? name + ' · ' : '') + math + ' ≈ ' + num);
      }
      if (depth === 1 && labels[r] && !manual[r] && typeof f === 'string' && !f.includes('INDEX(')) summary.push(resultLine(r));
      return num;
    }
    if (Number.isFinite(value)) {
      step(ref, 0);
      summary.unshift(...sourceLines);
      summary.push(...conversions);
      if (suffix) lines.push(fmt(read(ref)) + ' * 100 ≈ ' + Number(value.toFixed(6)) + '%');
      else lines.push('≈ ' + Number(value.toFixed(6)));
    } else lines.push('A required input is missing or the calculation is undefined.');
    return { summary, label, value, suffix, formula: lines.join('\n'), sourceLines };
  }
  for (const table of tables) for (const row of table.rows) {
    if (!row.chosen) row.calculations = row.formulaRefs?.map(r => {
      if (!r) return null;
      if (model[r] != null) return explain(r);
      return { label: labels[r], value: NaN, formula: labels[r] + '\nThe 2010 high capital cost has a non-numeric source. Both capital cost and total cost are unavailable.' };
    });
  }
  return tables;
}
