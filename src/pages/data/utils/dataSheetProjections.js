import { dataSheetConfig, dataCells, dataSheetSource } from '../config/dataSheetConfig';
import { RENEWABLE_FIELDS } from '../config/renewableDataConfig';
import windModel from '../schemas/renewableFormulas.json';
import schema from '../schemas/dataSheet.json';
import { evaluate, calculator, fmt } from './powerCalculation';

const { dates, formulas } = schema;
export const WIND = 'IV.c.1-VM';
export const windFields = RENEWABLE_FIELDS.filter(f => f.sheet === WIND && /^[G-M]3[3-6]$/.test(f.ref));
const isRetirement = ref => /^[G-L]27[6-9]$/.test(ref);
const blank = value => !String(value ?? '').trim();
const percent = n => fmt(n * 100) + '%';
const refsOf = expression => [...new Set(expression.match(/(?:Wind)?[A-Z]\d+/g) || [])];

function linearChange(expression, read) {
  const [prev,end,start,last,first,current,prior] = expression.match(/[A-Z]\d+/g);
  const annual = (read(end) - read(start)) / (read(last) - read(first));
  return [
    'Annual change = (' + fmt(read(end)) + ' − ' + fmt(read(start)) + ') ÷ (' + read(last) + ' − ' + read(first) + ') ≈ ' + fmt(annual),
    'Previous capacity + annual change * elapsed years',
    fmt(read(prev)) + ' + ' + fmt(annual) + ' * (' + read(current) + ' − ' + read(prior) + ')'
  ];
}

export function reader(values, windValues) {
  const wind = calculator(windModel, Object.fromEntries(windFields.map(f =>
    [f.key, blank(windValues?.[f.key]) ? NaN : Number(windValues[f.key])])));
  const cache = new Map();
  function read(ref) {
    if (ref.startsWith('Wind')) return wind(WIND, ref.slice(4));
    if (ref in dates) return dates[ref];
    if (cache.has(ref)) return cache.get(ref);
    cache.set(ref, NaN);
    const field = dataCells[ref];
    const raw = values[field?.key];
    let n;
    if (formulas[ref]) n = evaluate(formulas[ref], read);
    else if (blank(raw)) n = isRetirement(ref) ? 0 : NaN;
    else n = Number(raw) / (field?.unit === '%' ? 100 : 1);
    cache.set(ref, n);
    return n;
  }
  return read;
}

function explain(ref, read, values) {
  const { label, unit, row, heading } = dataCells[ref];
  const expression = formulas[ref];
  const refs = refsOf(expression);
  const inputs = refs.filter(r => !(r in dates));
  const [a,b,c] = inputs;
  const n = read(ref);
  const suffix = unit === '%' ? '%' : '';
  const value = suffix ? n * 100 : n;
  const lines = [dataSheetSource(ref)], sourceLines = [];
  const fixed = (name, amount) => {
    const line = name + ' = ' + amount;
    lines.push(line);
    sourceLines.push(line);
  };
  const show = key => dataCells[key]?.unit === '%' ? percent(read(key)) : fmt(read(key));
  const result = () => {
    const summary = inputs.filter(key => dataCells[key] && !(isRetirement(key) && blank(values[dataCells[key].key]))).map(key => {
      const cell = dataCells[key];
      const units = cell.unit && cell.unit !== '%' ? ' ' + cell.unit : '';
      return cell.label + ' = ' + show(key) + units;
    });
    return { label, value, suffix, sourceLines,
      summary: [...summary, ...sourceLines], formula: lines.join('\n') };
  };
  if (!Number.isFinite(value)) {
    const missing = inputs.filter(r => !Number.isFinite(read(r)));
    if (missing.some(r => r.startsWith('Wind'))) lines.push('Onshore wind capacity is unavailable. Check IV.c.1 for this trajectory.');
    else if (missing.length) missing.forEach(r => lines.push('Missing or invalid input · ' + dataCells[r].label));
    else lines.push('The starting value or time period does not allow a growth rate to be calculated.');
    return result();
  }
  const math = expression.replace(/(?:Wind)?[A-Z]\d+/g, key => fmt(read(key)))
    .replaceAll('/', ' ÷ ').replaceAll('*', ' * ').replaceAll('-', ' − ').replaceAll('+', ' + ');
  if (expression.startsWith('Wind')) {
    const year = key => windModel[WIND][key[4] + '32'];
    lines.push('IV.c.1 → Onshore Wind → Onshore wind, cumulative capacity → Trajectory ' + (Number(a.slice(5)) - 32),
      'New build = current capacity − previous capacity',
      year(a) + ' capacity = ' + show(a) + ' GW', year(b) + ' capacity = ' + show(b) + ' GW', math);
  } else if (row >= 259 && row <= 262) {
    if (formulas[a]?.includes(')/(')) {
      lines.push(...linearChange(formulas[a], read));
    }
    lines.push(dataSheetSource(a, 'table'), 'New capacity = current capacity − previous capacity − retirements',
      dataCells[a].heading + ' cumulative capacity = ' + show(a) + ' MW',
      dataCells[b].heading + ' cumulative capacity = ' + show(b) + ' MW');
    lines.push(dataSheetSource(c));
    if (blank(values[dataCells[c].key])) fixed('No retirement reported for ' + heading + '. Assumed retirements', '0 MW');
    else lines.push(heading + ' retired capacity = ' + show(c) + ' MW');
    lines.push(math);
  } else if (expression.includes('^(1/')) {
    const start = ref === 'E269' ? 86.16 : read(b);
    const years = evaluate(expression.match(/\^\(1\/(\([^)]+\)|\d+)\)/)[1], read);
    const from = ref === 'E269' ? 2015 : dataCells[b].heading;
    if (ref === 'E269') fixed('2015 starting capacity', '86.16 MW');
    const to = ref === 'Q120' ? '2050 full potential' : dataCells[a].heading;
    if (ref === 'N428') fixed('Fixed growth periods including both endpoints', years);
    lines.push(from + ' to ' + to + ' · ' + years + ' growth periods',
      'Final ÷ starting value = ' + show(a) + ' ÷ ' + fmt(start) + ' ≈ ' + fmt(read(a)/start),
      'Find the equal factor for each period, then subtract 1.',
      fmt(1+n) + ' − 1 = ' + fmt(n) + ' ≈ ' + percent(n));
  } else if (expression.includes('^')) {
    const years = evaluate(expression.split('^')[1], read);
    const rate = read(b), factor = 1 + rate;
    const from = dataCells[a].heading;
    lines.push(from + ' starting value = ' + show(a));
    const adjustment = formulas[b]?.match(/^([A-Z]\d+)([+-])(\d+(?:\.\d+)?%)$/);
    if (adjustment) {
      const [,base,op,amount] = adjustment;
      lines.push(dataCells[base].trajectory + ' base growth = ' + show(base));
      fixed('Growth adjustment', op + amount);
      lines.push(show(base) + ' ' + op + ' ' + amount + ' = ' + percent(rate));
    }
    lines.push('Annual growth · ' + dataCells[b].trajectory + ' · ' + dataCells[b].heading + ' = ' + percent(rate),
      'Growth factor = 1 + (' + fmt(rate*100) + ' ÷ 100) = ' + fmt(factor));
    if (+heading - +from !== years) fixed(from + '–' + heading + ' · Fixed growth steps', years);
    else lines.push(heading + ' − ' + from + ' = ' + years + ' years');
    lines.push('Apply the factor ' + years + ' times ≈ ' + fmt(factor ** years), show(a) + ' * ' + fmt(factor ** years));
  } else if (expression.includes(')/(') && expression.includes(')*(')) {
    lines.push(...linearChange(expression, read));
  } else if (expression.startsWith('AVERAGE')) {
    lines.push('Average of ' + dataCells[a].heading + ' and ' + dataCells[b].heading + ' capacity',
      '(' + show(a) + ' + ' + show(b) + ') ÷ 2');
  } else if (ref === 'L290') {
    lines.push('Thermal share = ' + show(a) + ' = ' + fmt(read(a)), 'Thermal capacity = ' + show(b) + ' GW',
      'Convert GW to MW using 1,000 MW per GW.', math);
  } else if (!inputs.length) {
    if (expression.includes('0.75*')) lines.push('Weighted baseline using 75% of the first estimate and 25% of the second.');
    else if (ref === 'I118') lines.push('Subtract the excluded capacity and divide by 1,000.');
    else if (ref === 'L120') lines.push('Use 70% of the assumed full potential.');
    else lines.push('New wind capacity = ending capacity − starting capacity.');
    fixed('Fixed assumptions', math);
  } else {
    inputs.forEach(key => lines.push(dataCells[key].label + ' = ' + show(key)));
    const operation = expression.slice(a.length);
    if (operation && !b) {
      fixed('Fixed adjustment', operation);
      lines.push(show(a) + ' ' + operation);
    } else if (b) lines.push(math);
    else lines.push('Use the same value for this projection.');
  }
  lines.push('≈ ' + Number(value.toFixed(6)) + (suffix || (unit ? ' ' + unit : '')));
  return result();
}

export function dataSheetTables(values, windValues) {
  const read = reader(values, windValues);
  return Object.fromEntries(dataSheetConfig.sections.map(section => [section.id, section.tables.map(table => ({
    ...table, rows: table.rows.map(row => ({
      ...row, calculations: row.refs.map(ref => formulas[ref] ? explain(ref, read, values) : null)
    }))
  }))]));
}
