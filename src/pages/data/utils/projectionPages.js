import { commercialDefaults } from '../config/assumptions';
import { supportingInputs } from './supportingInputs';
import { presetInputs } from './presetInputs';
import { evaluate, units, rangeRefs } from './powerCalculation';

const constants = {
  'Unit.tha': 1,
  'Unit.MJ': 1 / 3.6e9,
  INRb: 1, 'unit.latfe': 1.0030555555555555e-8, 'unit.lde': 9.75e-9,
  'unit.lcng': 1e-8, 'unit.scm': 9.427777777777778e-9,
  'unit.lpe': 9.208333333333333e-9, 'unit.llpg': 7.222222222222221e-9,
  INRt: 1000, USD_mn: 0.06413, 'unit.bcm': 9.4275,
  SolidCarbon: 0.3470967741935484, SolidMethane: 0.0010196448900743266, SolidNitrous: 0.0030747614380770617,
  LiquidCarbon: 0.26672398968185723, LiquidMethane: 0.00033207031419397076, LiquidNitrous: 0.004798911116005214,
  GasCarbon: 0.19894736842105262, GasMethane: 0.00039878715670879677, GasNitrous: 0.0004289149746889653,
  ...units, 'Unit.m2': 1e-7, 'Unit.W': 1e-9, 'Unit.J': 1 / 3.6e15,
  'Unit.kWh': 1e-9, 'unit.lke': 1.1041666666666667e-7 / 30, INR: 1e-9,
  Carbon: 0.26672398968185723, Methane: 0.00033207031419397076, Nitrous: 0.004798911116005214
};
const descriptions = {
  'Unit.tha': 'Area scale · thousand hectares', 'Unit.ha': 'Thousand hectares per hectare',
  'Unit.MJ': 'TWh per megajoule',
  INRb: 'Billion INR scale', 'unit.lde': 'Diesel · TWh per litre',
  'unit.latfe': 'Aviation fuel · TWh per litre', 'unit.lcng': 'CNG · TWh per litre equivalent',
  'unit.scm': 'Natural gas · TWh per standard cubic metre', 'unit.lpe': 'Petrol · TWh per litre',
  'unit.llpg': 'LPG · TWh per litre',
  INRt: 'Billion INR per trillion INR', INRCr: 'Billion INR per crore',
  USD_mn: 'Billion INR per million USD', 'unit.bcm': 'TWh per billion cubic metres',
  'Unit.m2': 'Area · thousand hectares per m²', 'Unit.W': 'Power · GW per watt',
  'Unit.kWh': 'Energy · TWh per kWh', 'Unit.J': 'Energy · TWh per joule',
  'unit.lke': 'Kerosene · TWh per litre equivalent', INR: 'Billion INR per rupee',
  'Unit.year': 'Annual hours in thousands · 365.25 * 24 ÷ 1,000',
  'Preferences.Unit.Power': 'Power scale (GW)', 'Preferences.Unit.Energy': 'Energy scale (TWh)',
  'Unit.TWh': 'TWh scale', Carbon: 'CO₂ emissions factor', Methane: 'Methane emissions factor',
  Nitrous: 'Nitrous oxide emissions factor'
};
const scenarios = {
  xiv: { E8: 'Agriculture scenario', E9: 'Pump fuel mix' },
  xiiia: { E10: 'Cooking fuel mix' },
  xiia: { Q1423: 'Freight transport mode', E8: 'Passenger demand', E9: 'Passenger mode', E10: 'Public and private transport', E11: 'Electric vehicles' },
  xiib: { E8: 'Freight demand', E9: 'Freight mode' },
  xi: { E10: 'Industry scenario', F10: 'Industry efficiency', E11: 'Cement fuel', E12: 'Steel fuel' },
  xa: { E8: 'Housing plan', E9: 'Smart share', E10: 'Efficiency', E11: 'Reliability' },
  xb: { E8: 'Efficiency', E9: 'Smart share', E10: 'Reliability' }
};
const fmt = n => Number.isFinite(n) ? String(Number(n.toPrecision(9))) : 'unavailable';

function engine(page, values, defaults) {
  const { id, fields, names, percent } = page;
  const model = page.prepare ? page.prepare(page.model, values) : page.model;
  const cache = new Map(), sources = new Map();
  for (const field of fields) {
    const r = field.ref, raw = values[field.key];
    const given = String(raw ?? '').trim() !== '';
    let value = given ? Number(raw) : NaN;
    if (field.unit === '%') value /= 100;
    const link = model.external[r];
    if (link) {
      const scenario = scenarios[id]?.[r];
      const max = id === 'xa' && r === 'E8' ? 3 : id === 'xi' && r === 'E12' ? 5 : 4;
      const discrete = id === 'xiv' || id === 'xiiia' || (id === 'xi' && ['E11', 'E12'].includes(r));
      const valid = given && (!scenario || (value >= 1 && value <= max && (!discrete || Number.isInteger(value))));
      const assumption = id === 'xb' && ({ E8: 'E45', E9: 'E44' })[r];
      const fallback = !valid && commercialDefaults[assumption];
      if (!valid) value = fallback || link[1];
      if (fallback) defaults.push(scenario + ' · Level ' + fallback);
      const source = scenario ? scenario + ' level' : link[0].replace('-RM','').replace('-PB','') + ' · ' + (names[r] || 'Linked input');
      if (fallback) sources.set(r, 'Panel · AssumptionsExplained · Default pathway · ' + source);
      else sources.set(r, (valid ? (scenario ? 'Panel · AssumptionsExplained · ' : 'Panel · ') : link[2] || 'Preset · ') + source);
      if (scenario && !value) value = NaN;
    }
    cache.set(r, value);
  }
  const presets = presetInputs(id, page.model, values, percent, page.visibleRefs);
  for (const [key, value] of Object.entries(presets.inputs)) {
    const ref = key.slice(id.length + 1);
    cache.set(ref, value);
    sources.set(ref, 'Panel · ' + names[ref]);
  }
  function read(r) {
    if (cache.has(r)) return cache.get(r);
    cache.set(r, NaN);
    const f = model[r];
    if (typeof f === 'string' && f.startsWith('SUM(IF(') &&
        f.match(/[A-Z]+\d+/g).some(k => !Number.isFinite(read(k)))) return NaN;
    const result = constants[r] ?? (typeof f === 'function' ? f(read) : typeof f === 'string' ? evaluate(f, read) : f ?? 0);
    const value = Number.isFinite(result) ? result : NaN;
    cache.set(r, value);
    return value;
  }
  function calculate(r) {
    const raw = read(r);
    const balance = (id === 'xiiia' && /^[F-N](831|841|852)$/.test(r)) || (id === 'xviia' && r.endsWith('315'));
    const value = balance && Math.abs(raw) < 1e-12 ? 0 : raw * (percent.has(r) ? 100 : 1);
    const suffix = percent.has(r) ? '%' : '';
    const label = names[r], lines = [label], sourceLines = [], seen = new Set();
    function add(line, fixed = false) {
      if (lines.includes(line)) return;
      lines.push(line);
      if (fixed) sourceLines.push(line);
    }
    const summary = [];
    function trace(key, depth = 0) {
      const v = read(key), text = fmt(key === r && balance ? value : v), f = model[key];
      if (seen.has(key)) return text;
      seen.add(key);
      const emission = key.match(/^(Solid|Liquid|Gas)(Carbon|Methane|Nitrous)$/);
      const gas = emission && ({ Carbon: 'CO₂', Methane: 'CH₄', Nitrous: 'N₂O' })[emission[2]];
      const name = sources.get(key) || descriptions[key] || names[key] ||
        (emission && emission[1] + ' fuel · ' + gas + ' factor per TWh') ||
        (Number.isInteger(v) && v >= 1990 && v <= 2050 ? 'Reference year' : 'Intermediate value');
      if (depth === 1 && name !== 'Intermediate value' && Number.isFinite(v)) {
        summary.push(name + ' = ' + (percent.has(key) ? fmt(v * 100) + '%' : text));
      }
      if (typeof f === 'function') {
        if (depth && Number.isFinite(v)) add(name + ' = ' + text);
        else f(key => {
          const amount = read(key);
          if (!depth && names[key] && Number.isFinite(amount)) {
            summary.push(names[key] + ' = ' + (percent.has(key) ? fmt(amount * 100) + '%' : fmt(amount)));
          }
          return amount;
        }, add, names, fmt);
        return text;
      }
      if (sources.has(key) || key in constants || typeof f !== 'string') {
        const fixed = !page.inputs.has(key) && !sources.get(key)?.startsWith('Panel');
        if (scenarios[id]?.[key] && !Number.isFinite(v)) {
          add(scenarios[id][key] + ' requires a level from 1 to 4. Preset level = 0', true);
        } else if (percent.has(key) && Number.isFinite(v)) {
          add(name + ' = ' + fmt(v * 100) + '%', fixed);
          add(fmt(v * 100) + ' ÷ 100 = ' + text);
        } else add(name + (f == null && !sources.has(key) && !(key in constants) ? ' · no amount recorded' : '') + ' = ' + text, fixed);
        return text;
      }
      if ((depth >= 2 || (depth && model[r]?.startsWith?.('SUM(') && model[r].split(',').length > 3)) && Number.isFinite(v) && !f.includes('INDEX(') &&
          !(id === 'xi' && (/^[A-Z]+\d+$/.test(f) || f.startsWith('CHOOSE(')))) {
        add(name + ' = ' + text);
        return text;
      }
      const next = k => trace(k, depth + 1);
      const refs = f.match(/\b[A-Z]+\d+\b/g) || [];
      if (!Number.isFinite(v)) {
        const dependencies = (f.match(/[A-Z]+\d+(?::[A-Z]+\d+)?/g) || []).flatMap(token => token.includes(':') ? rangeRefs(token) : token);
        const missing = dependencies.find(k => !Number.isFinite(read(k)));
        if (missing) next(missing);
        else add('The calculation has an invalid ratio or a zero divisor.');
        return text;
      }
      let math;
      if (id === 'xi' && f.includes('^')) {
        const [base, rate, end, start] = refs;
        const initial = next(base);
        next(rate);
        const change = read(rate) * (f.includes('(1-') ? -1 : 1);
        const factor = 1 + change, years = read(end) - read(start);
        add('Elapsed years = ' + read(end) + ' − ' + read(start) + ' = ' + years);
        add('Annual factor = 1 ' + (change < 0 ? '− ' : '+ ') + fmt(Math.abs(change)) + ' = ' + fmt(factor));
        add('Apply the annual factor ' + years + ' times · combined factor ≈ ' + fmt(factor ** years));
        math = initial + ' * ' + fmt(factor ** years);
      } else if (f.startsWith('SUM(IF(')) {
        const [a, , b] = refs;
        next(a);
        next(b);
        add('Only positive savings count. Negative savings contribute zero.');
        math = fmt(Math.max(0, read(a))) + ' + ' + fmt(Math.max(0, read(b)));
      } else if (f.startsWith('(CHOOSE(')) {
        const level = next(refs[0]);
        const selected = next(refs[Number(level)]);
        const conversion = next(f.split('*(')[1].slice(0,-1));
        add('Convert Level ' + level + ' consumption to TWh per unit of travel.');
        math = selected + ' * ' + conversion;
      } else if (f.startsWith('CHOOSE(')) {
        const level = read(refs[0]);
        next(refs[0]);
        math = 'Use Level ' + level + ' · ' + next(refs[level]);
      } else if (f.includes('INDEX(')) {
        const options = rangeRefs(refs[0] + ':' + refs[1]);
        const level = read(refs[2]);
        const position = evaluate(f.match(/ROUNDDOWN\(([^,]+)/)[1], read);
        const part = position % 1;
        next(refs[2]);
        const low = next(options[Math.floor(position) - 1]);
        math = part ? low + ' * ' + fmt(1 - part) + ' + ' + next(options[Math.ceil(position) - 1]) + ' * ' + fmt(part) :
          'Use Level ' + level + ' · ' + low;
      } else if (f.startsWith('IF((')) {
        const current = next(refs[0]), previous = next(refs[1]);
        add('Only increases count. Spread the increase over five years.');
        math = read(refs[0]) > read(refs[1]) ? '(' + current + ' − ' + previous + ') ÷ 5' : 'No increase';
      } else if (f.startsWith('IF(') && f.includes('5%')) {
        add('Annual increment in percentage points = 5', true);
        add('Cap the share at 100%.');
        math = 'Minimum of 1 and (' + next(refs[0]) + ' + 0.05)';
      } else if (f.includes('/MIN(')) {
        const list = rangeRefs(refs[1] + ':' + refs[2]);
        const lowest = list.reduce((a,b) => read(a) <= read(b) ? a : b);
        add('Divide by the smallest of the ' + list.length + ' values for this period.');
        math = next(refs[0]) + ' ÷ ' + next(lowest);
      } else if (f.startsWith('MATCH(')) {
        math = 'Position of 2 in ' + rangeRefs(refs[0] + ':' + refs[1]).map(next).join(', ');
      } else if (id === 'xi' && f.startsWith('IF(')) {
        const level = next(refs[0]);
        const extra = f.includes('+15') && level === '1';
        if (extra) add('Level 1 cement adjustment = 15', true);
        math = next(refs[1]) + (extra ? ' + 15' : ' (no adjustment)');
      } else if (f.startsWith('IF(')) {
        const level = read('E8');
        next('E8');
        math = Number.isInteger(level) ? 'Use Level ' + level + ' · ' + next(refs[level * 2 - 1]) :
          'No matching efficiency level. The selection rule returns zero';
      } else {
        math = f.replace(/SUMPRODUCT\(([A-Z]+\d+:[A-Z]+\d+),([A-Z]+\d+:[A-Z]+\d+)\)/g, (_,a,b) => {
          const left = rangeRefs(a), right = rangeRefs(b);
          if (!depth) {
            for (const list of [left, right]) {
              summary.push((names[list[0]] || 'Linked series') + ' · ' + list.length + ' values');
            }
          }
          const products = left.map((k,i) => fmt(read(k)) + ' * ' + fmt(read(right[i])));
          add('Multiply matching values from ' + (names[left[0]] || 'the first series') + ' and ' + (names[right[0]] || 'the second series') + '.');
          return '(' + products.join(' + ') + ')';
        }).replace(/\b[A-Za-z][\w.]*(?::[A-Z]+\d+)?/g, token => {
          if (token.includes(':')) {
            const list = rangeRefs(token);
            if (!depth && list.length > 4) summary.push((names[list[0]] || 'First value') + ' through ' + (names[list.at(-1)] || 'last value') + ' · ' + list.length + ' values');
            if (list.length <= 4 && depth === 0) return list.map(next).join(', ');
            add('Range · ' + (names[list[0]] || 'first value') + ' to ' + (names[list.at(-1)] || 'last value'));
            return list.map(k => fmt(read(k))).join(', ');
          }
          if (['SUM','AVERAGE','ABS','MAX'].includes(token)) return token.toLowerCase();
          return next(token);
        }).replaceAll('^',' raised to ').replaceAll('/',' ÷ ').replaceAll('*',' * ').replaceAll('+',' + ');
        if (model.explain) {
          math = model.explain(key, f, refs, read, add, fmt, math);
        } else if (id === 'xiiia') {
          if (f.includes('0.13*')) add('Fixed fuel share = 13%', true);
          if (f.includes('0.87*')) add('Fixed fuel share = 87%', true);
          if (f.startsWith('1-')) add('Remaining share = 100% minus the other share.');
          if (f.includes('*(INR)')) add('Divide rupees by one billion to get INR billion.');
          math = math.replaceAll('10 raised to 6','1,000,000');
          if (f.includes('10^6')) add('Convert millions of households or stoves to individual units.');
          if (f.endsWith('*365')) add('Annual demand uses the daily requirement for 365 days.');
          if (f.includes('Unit.MJ')) add('Daily energy in MJ ÷ 3,600,000,000 gives TWh.');
          if (f.includes('^5')) add('Apply the annual factor five times for this projection step.');
          if (f.includes('^(') && f.includes('1/40')) add('The model uses 40 annual steps from 2010 to 2050.');
          if (/\*\([A-Z]+\d+-[A-Z]+\d+\)\/\(/.test(f)) add('Add the elapsed share of the total cost change to the starting cost.');
          if (/\*\d+(\.\d+)?%$/.test(f)) add('Rate applied = ' + f.split('*').pop(), true);
        } else if (id.startsWith('xii')) {
          if (f.includes('10^9')) add('One billion = 1,000,000,000.');
          if (f.includes('O550')) add('Annual maintenance cost = purchase cost * maintenance share.');
          if (id === 'xiia' && /^([F-M])104[2-9]$/.test(key)) add('Sum demand only for vehicles using this fuel.');
          if (/^\([A-Z]+\d+\*\(1\+[A-Z]+\d+\*\d+\)\)$/.test(f)) {
            const steps = Number(f.match(/\*(\d+)\)\)$/)[1]);
            const factor = 1 + read(refs[1]) * steps;
            add('Factor over ' + steps + ' steps = 1 + (' + fmt(read(refs[1])) + ' * ' + steps + ') ≈ ' + fmt(factor));
            math = next(refs[0]) + ' * ' + fmt(factor);
          }
          math = math.replaceAll('10 raised to 9','1,000,000,000').replaceAll('10 raised to 3','1,000');
          if (f.startsWith('SUM(')) add('Add the matching contributions for this period.');
        }
        if (f.includes('USD_mn')) {
          add('Reference exchange rate in INR per USD = 64.13', true);
          add('Convert millions to billions · 64.13 ÷ 1,000 = 0.06413');
          if (/^\d/.test(f)) add('Cost in million USD per TWh = ' + parseFloat(f), true);
        }
        if (!model.explain && f.includes('^(1/')) {
          const years = f.match(/\^\(1\/(\d+)\)/)?.[1] || (read(refs[2]) - read(refs[3]));
          add('Divide the final value by the starting value. Find the factor that gives this ratio over ' + years + ' steps.');
        }
        if (/^[A-Z]+\d+\*[A-Z]+\d+\^\([A-Z]+\d+-[A-Z]+\d+\)$/.test(f)) {
          const steps = read(refs[2]) - read(refs[3]);
          add('Elapsed years = ' + next(refs[2]) + ' − ' + next(refs[3]) + ' = ' + steps);
          if (Number.isInteger(steps) && steps > 0 && steps <= 6) math = next(refs[0]) + ' * ' + Array(steps).fill(next(refs[1])).join(' * ');
        }
      }
      if (!f.includes('USD_mn') && /^\d+(\.\d+)?\*.*(Unit\.|INR)/.test(f)) add('Preset before conversion = ' + fmt(parseFloat(f)), true);
      add((depth ? name + ' · ' : '') + math + ' ≈ ' + text);
      return text;
    }
    trace(r);
    if (!Number.isFinite(value)) add('This result is unavailable until the required inputs are valid.');
    else if (suffix) add(fmt(read(r)) + ' * 100 ≈ ' + fmt(value) + '%');
    return presets.describe(r, { summary, label, value, suffix, displayValue: fmt(value), formula: lines.join('\n'), sourceLines });
  }
  return calculate;
}

export function projectionPages(config, models, layout, labels = {}, prepare) {
  const pages = {}, fields = [];
  for (const section of config.sections) {
    const { id, sheet } = section;
    const names = { ...labels[id] }, model = models[id], percent = new Set(model.percent);
    const tables = section.tables.map(t => layout(t, id, names, model));
    for (const [ref, info] of Object.entries(supportingInputs[id] || {})) {
      if (info.unit === '%') percent.add(ref);
      if (!names[ref]) names[ref] = info.label;
    }
    const manual = config.fields.filter(f => f.sheet === sheet);
    const linked = Object.keys(model.external).map(ref => ({
      key: id + '_' + ref, source: sheet + '!' + ref, ref, sheet
    }));
    const pageFields = [...manual, ...linked];
    fields.push(...manual, ...linked.filter(field => /^[A-Z]+\d+$/.test(field.ref)));
    const visibleRefs = new Set(tables.flatMap(t => t.rows.flatMap(row => row.chosen ? [] : row.formulaRefs)).filter(Boolean));
    pages[id] = { id, visibleRefs, model, prepare, names, percent, tables, fields: pageFields, inputs: new Set(manual.map(f => f.ref)) };
  }
  function calculateTables(values, active) {
    const defaults = [];
    const page = pages[active], calculate = engine(page, values, defaults);
    return { [active]: page.tables.map((t, index) => ({ ...t,
      description: index === 0 && defaults.length
        ? [t.description, 'Using the Default pathway for unset choices. ' + defaults.join(' and ') + '. Change these under AssumptionsExplained → Buildings and save the draft.'].filter(Boolean).join(' ')
        : t.description,
      rows: t.rows.map(row => ({
      ...row, calculations: row.chosen ? undefined : row.formulaRefs.map(r => r ? calculate(r) : null)
    })) })) };
  }
  return { config: { ...config, fields }, calculateTables };
}
