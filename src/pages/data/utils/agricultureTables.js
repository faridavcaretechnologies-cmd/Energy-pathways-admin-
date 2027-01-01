import models from '../schemas/agricultureFormulas.json';
import { projectionPages } from './projectionPages';

const titles = {
  19: 'Number of tractors', 36: 'Growth in pumping demand', 73: 'Tractor usage and efficiency',
  94: 'Base tractor count', 97: 'Tractor growth', 99: 'Share of tractors in use',
  102: 'Tractor usage and fuel intensity', 110: 'Tractor diesel consumption',
  114: 'Tractor saturation and lifetime', 120: 'Base pumping demand', 133: 'Diesel density and conversion',
  147: 'Tractor capital cost per unit of energy', 154: 'Tractor operating cost share',
  172: 'Pump energy cost', 219: 'Irrigation infrastructure cost', 245: 'Tractor diesel demand', 254: 'Tractor replacements and additions',
  277: 'Tractor combustion emissions', 291: 'Diesel pump replacements and additions',
  310: 'Diesel pump combustion emissions', 325: 'Electric pump replacements and additions',
  336: 'Cumulative operating costs for electric pumps', 353: 'Solar pump replacements and additions',
  374: 'Macro irrigation area', 380: 'Annual change in macro irrigation area', 385: 'Annual macro irrigation spending',
  393: 'Micro irrigation area', 399: 'Annual change in micro irrigation area', 404: 'Annual micro irrigation spending',
  410: 'Total annual irrigation spending', 435: 'Tractor emissions', 443: 'Pumping emissions', 452: 'Total agricultural emissions'
};
const headers = {
  73: ['Hours per year', 'Fuel use (TWh/hour)', 'Saturation year'], 114: ['Value'], 125: ['Lifetime (years)'],
  129: ['Hours per year'], 133: ['Value'], 147: ['INR billion/TWh'], 154: ['Share'],
  172: ['INR billion/TWh'], 219: ['INR billion per thousand hectares'], 235: ['Rating (kW)', 'Annual use (TWh)']
};

function layout(table, id, names, model) {
  const start = Number(table.rows[0].id);
  const title = titles[start] || table.title;
  const refs = table.sourceRows.flatMap(r => r.formulaCells)
    .concat(table.rows.flatMap(r => r.cells.filter(Boolean).map(field => field.ref)));
  const cols = [...new Set(refs.map(ref => ref[0]))].sort();
  if (start === 73 && !cols.includes('D')) cols.unshift('D');
  const columns = headers[start] || table.columns.map((name,i) => {
    if (start === 230 && !i) return 'Annual change';
    if (start === 63 && !i) return 'Annual growth (29 years)';
    if (!name && cols[i] === 'F') return start >= 374 ? 'Level' : '2010';
    return name;
  });
  const rows = table.rows.map((row,i) => {
    let label = row.label.replace(/ · [\d.]+E-\d+$/, '').replace(/^\(?[iv]+\) · /, '');
    if (/^\d$/.test(label)) label = 'Level ' + label;
    if (start === 73) label = label.split(' · ')[0];
    if (start === 325 || start === 353) label = label.replace('Diesel', start === 325 ? 'Electric' : 'Solar');
    if (start >= 374 && start < 410) label = i < 4 ? 'Level ' + (i + 1) : 'Selected spending';
    if (row.id === '446') label = 'Other emissions';
    const cells = cols.map(c => {
      const field = row.cells.find(f => f?.ref === c + row.id);
      return field ? { ...field, preservePrecision: true } : null;
    });
    const formulaRefs = cols.map((c,j) => {
      const ref = c + row.id;
      names[ref] = [title,label,columns[j]].filter(Boolean).join(' · ');
      return !cells[j] && model[ref] != null ? ref : null;
    });
    return { ...row, cells, label, unit: [73,147,154,235].includes(start) ? '' : row.unit, formulaRefs };
  });
  // Keep the original column mapping for calculations, even when the only
  // reference in a historical column belongs to the hidden scenario row.
  const visible = columns.map((_,j) => j).filter(j =>
    rows.some(row => !row.chosen && (row.cells[j] || row.formulaRefs[j])));
  return {
    ...table, title, columns: visible.map(j => columns[j]),
    rows: rows.map(row => ({
      ...row,
      cells: visible.map(j => row.cells[j]),
      formulaRefs: visible.map(j => row.formulaRefs[j]),
      missingCells: visible.map(j => {
        if (row.chosen || row.cells[j] || row.formulaRefs[j]) return null;
        const label = [title, row.label, columns[j]].join(' · ');
        return {
          label, unavailableLabel: 'No data',
          formula: label + '\nNo value or calculation was supplied for this year. The series starts in 2021.'
        };
      })
    }))
  };
}

const labels = {
  E46: '2010 diesel share', E47: '2010 electricity share', E48: '2010 solar share',
  F291: 'Previous diesel pumps', F325: 'Previous electric pumps', F353: 'Previous solar pumps',
  F286: '2010 diesel demand', F320: '2010 electricity demand', F348: '2010 solar demand',
  F287: '2010 liquid fuels', F321: '2010 delivered electricity', F349: '2010 off-grid generation',
  G410: '2021 irrigation spending',
  D142: 'Tractor price in INR billion' };
for (let i = 0; i < 5; i++) {
  const level = i === 4 ? 'Selected' : 'Level ' + (i+1);
  labels['N' + (374+i)] = level + ' macro irrigation reference area';
  labels['D' + (73+i)] = level + ' annual tractor hours';
  labels['D' + (147+i)] = level + ' fuel use in TWh per hour';
}

for (const c of 'GHIJKLM') labels[c+'313'] = 'Other pumping emissions';

function explain(key, f, refs, read, add, fmt, math) {
  const row = Number(key.slice(1));
  if (/\*\(1\+[A-Z]\d+\)\^\d+$/.test(f)) {
    const factor = 1 + read(refs[1]), steps = Number(f.split('^')[1]);
    add('Growth factor = 1 + (' + fmt(read(refs[1])*100) + ' ÷ 100) ≈ ' + fmt(factor));
    add('The model applies this factor ' + steps + ' times for this period.');
    return fmt(read(refs[0])) + ' * ' + Array(steps).fill(fmt(factor)).join(' * ');
  }
  if (f.includes('^(1/(')) {
    const years = read(refs[3]) - read(refs[4]);
    const ratio = read(refs[1]) / read(refs[2]);
    add('Growth steps = ' + read(refs[3]) + ' − ' + read(refs[4]) + ' = ' + years);
    add('Cost ratio = ' + fmt(read(refs[1])) + ' ÷ ' + fmt(read(refs[2])) + ' ≈ ' + fmt(ratio));
    add('Annual factor gives this ratio after ' + years + ' steps.');
    return fmt(read(refs[0])) + ' * ' + fmt(ratio ** (1/years));
  }
  if (f.includes('^(1/29)')) add('Find the annual factor from 2021 to 2050 (29 years), then subtract 1 for the rate.');
  if (f.endsWith('^1/20')) {
    add('Divide the relative change in pump rating by 20 model years.');
    return math.replace(' raised to 1 ', ' ');
  }
  if (f.endsWith('^(5/35)')) add('Growth period for irrigation area = 5 of 35 model years', true);
  if (f.endsWith('/29')) add('Annual share change = (2050 share − 2021 share) ÷ 29 years.');
  if (row >= 230 && row <= 232 && f.includes('*')) add('Previous share + years in this period * annual change.');
  if (f.startsWith('MAX(')) add('New units = replacements + change in units ÷ 5 model years, with a minimum of zero.');
  if (f.endsWith('/5') && row >= 380) add('Spread the change in irrigated area over five model years.');
  if (f.includes('unit.lde')) add('Diesel use per hour = ' + parseFloat(f) + ' litres', true);
  if (f.endsWith('*580')) add('Annual operating hours per active tractor = 580', true);
  if (f.endsWith('*0.746')) add('Pump rating = ' + parseFloat(f) + ' horsepower at 0.746 kW per horsepower', true);
  if (f.endsWith('*0.05')) add('Operating share = 5 ÷ 100 = 0.05', true);
  if (row === 147 && key === 'E147') add('Tractor price ÷ lifetime energy use (years * fuel per hour * annual hours).');
  if (row >= 148 && row <= 150) add('Increase the previous cost by half the relative fuel saving.');
  if (row === 173 || row === 174) add('Preset cost, life, hours and power = ' + f.split('*')[0].split('/').join(', '), true);
  if (row >= 235 && row <= 237 && f.includes('Unit.kWh')) add('Power * annual hours gives kWh. Divide by one billion for TWh.');
  if (row === 249 || (row >= 28 && row <= 31)) add('Tractors * share in use * TWh per hour * annual hours.');
  if (row === 286 || row === 320) add('Pumping demand * fuel share * relative energy use.');
  if (row === 291 || row === 325 || row === 353) add('Energy demand for this fuel ÷ annual energy per pump.');
  if (f.includes('Liquid')) add('Fuel consumption in TWh * emissions factor for this gas.');
  if (f.startsWith('1-')) add('The remaining share is 100% minus the other two shares.');
  return math;
}

function prepare(model) {
  const result = { ...model, explain };
  for (const [ref, f] of Object.entries(model)) {
    if (typeof f === 'string' && /^\d+%?$/.test(f)) result[ref] = parseFloat(f) / (f.endsWith('%') ? 100 : 1);
  }
  for (const c of 'HIJKLM') {
    const prev = String.fromCharCode(c.charCodeAt(0)-1);
    result[c+'247'] = (read, add, names, fmt) => {
      const year = read(c+'243'), target = read('F77'), previous = read(prev+'243');
      const end = read('E77'), start = read('E73');
      if (add) {
        add('Level 1 diesel use = ' + fmt(start/read('unit.lde')) + ' litres/hour', true);
        add('Selected diesel use = ' + fmt(end/read('unit.lde')) + ' litres/hour', true);
        add('Diesel conversion = ' + fmt(read('unit.lde')) + ' TWh per litre', true);
        add('Selected saturation year = ' + target + ', target = ' + fmt(end) + ' TWh/hour');
        if (year >= target) add('The target year has been reached. Use the target fuel rate.');
        else {
          add('Share of the remaining period = (' + year + ' − ' + previous + ') ÷ (' + target + ' − ' + previous + ')');
          add('Level 1 fuel rate − reduction * period share');
          add(fmt(start) + ' − (' + fmt(start) + ' − ' + fmt(end) + ') * ' + fmt((year-previous)/(target-previous)));
        }
      }
      return year >= target ? end : start - (start-end)/(target-previous)*(year-previous);
    };
    result[c+'248'] = (read, add, names, fmt) => {
      const count = read(c+'245'), limit = read('E114'), end = read('D77'), start = read('D73');
      const base = read('G243');
      const fraction = (read(c+'243')-base)/(read('F77')-base);
      if (add) {
        add('Tractors = ' + fmt(count) + ', saturation count = ' + fmt(limit));
        add('Tractor usage and efficiency · Selected annual hours = ' + fmt(end));
        if (count === limit) add('At saturation use the selected hours.');
        else {
          add('Period share = (' + read(c+'243') + ' − ' + base + ') ÷ (' + read('F77') + ' − ' + base + ') ≈ ' + fmt(fraction));
          add('Level 1 hours * (selected hours ÷ Level 1 hours) raised to the period share');
          add(fmt(start) + ' * (' + fmt(end) + ' ÷ ' + fmt(start) + ') raised to ' + fmt(fraction));
        }
      }
      return count === limit ? end : start * (end/start) ** fraction;
    };
  }
  return result;
}

export function agriculturePages(config) {
  return projectionPages(config, models, layout, { xiv: labels }, prepare);
}
