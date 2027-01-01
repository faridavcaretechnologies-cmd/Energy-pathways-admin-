import { presetInputs, manualSource } from './presetInputs';
import { globalLabel } from './sharedInputs';
import { dataSheetSource } from '../config/dataSheetConfig';
import models from '../schemas/bioenergyFormulas.json';
import layouts from '../schemas/formulaWorkbookLayouts.json';
import { BIOENERGY_FIELDS, BIOENERGY_SECTIONS } from '../config/bioenergyDataConfig';
import { fetchSheetInputs } from '../api/sheetInputsApi';
import workbookTables from './bioenergyLayout';
import { calculator, evaluate, fmt, rangeRefs, panelInputLine } from './powerCalculation';

const sheets = Object.fromEntries(BIOENERGY_SECTIONS.map(s => [s.id[1], s.sheet]));
const yearColumns = 'FGHIJKLM';
const fields = new Map(BIOENERGY_FIELDS.map(f => [f.sheet + '_' + f.ref, f]));
const labels = new Map();
const scales = {
  'Unit.MW': 'MW to GW', 'Unit.year': '365.25 days * 24 hours ÷ 1,000',
  'Unit.ha': 'Hectares to thousand hectares', 'Unit.m2': 'Square metres to thousand hectares',
  'Unit.toe': 'Tonnes of oil equivalent to TWh', 'unit.kgb': 'Kilograms of biomass to TWh',
  'unit.lpe': 'Litres of petrol equivalent to TWh', 'unit.lde': 'Litres of diesel equivalent to TWh',
  'unit.mtde': 'Million tonnes of diesel equivalent to TWh', INR: 'Rupees to INR billion',
  INRCr: 'Crore to INR billion', 'Preferences.Unit.Power': 'GW scale', 'Preferences.Unit.Energy': 'TWh scale'
};

// Only request the input sheets used by the active page, including indirect dependencies.
const dependencies = { a: 'd', b: 'dc', c: '', d: 'abc', e: 'd' };
export async function loadBioenergy(sheet, current, signal) {
  const requests = [...dependencies[sheet[2]]].map(letter => sheets[letter]).concat(sheet);
  const data = await Promise.all(requests.map(source => {
    const inputs = source === sheet ? current : BIOENERGY_FIELDS.filter(f => f.sheet === source);
    const selectors = ['E7','E8','G7'].filter(ref => Array.isArray(models[source][ref]) || models[source][ref] === 'Split')
      .map(ref => ({ key: source + '_' + ref, source: source + '!' + ref }));
    return fetchSheetInputs(source, [...inputs, ...selectors], signal);
  }));
  return Object.assign({}, ...data);
}

function prepare(section) {
  const { id, sheet } = section;
  const model = models[sheet], source = layouts[sheet.toLowerCase()];
  const raw = workbookTables(section);
  const tables = [];
  for (const t of raw) {
    if (id === 'vd' && t.startRow === 46) continue;
    let table = { ...t, rows: t.rows.map(r => ({ ...r })) };
    if (id === 'vd' && !t.startRow && !t.title.includes('?')) {
      const start = t.title.startsWith('Trajectory') ? 46 : 64;
      const layout = source.find(x => x.startRow === start);
      const cols = layout.columnRefs.filter(c => c !== 'F' || start === 64);
      table.columns = layout.columns.slice(-cols.length);
      table.startRow = start;
      table.rows = layout.rows.filter(r => !r.chosen).map((r,i) => ({
        ...r, label: t.rows[i]?.label || 'Others', unit: start === 64 ? '%' : 'TWh',
        cells: cols.map(c => fields.get(sheet + '_' + c + r.id) || null),
        formulaRefs: cols.map(c => c + r.id)
      }));
    }
    if (table.title === 'Column1') table.title = ({181: 'Emissions summary', 190: 'Land and installed capacity'})[table.startRow] || 'Energy flows';
    if (id === 'vc' && [126,129].includes(t.startRow)) table.title = t.startRow === 126 ? 'Macroalgae fuel and new capacity' : 'Microalgae fuel and new capacity';
    if (table.title.includes(' ? ')) table.title = table.title.replace(' ? ', ' · ');
    tables.push(table);
    if (id === 'vb' && t.startRow === 54) {
      const layout = source.find(x => x.startRow === 54);
      tables.push({ title: 'Selected cultivation yields', columns: layout.columns,
        rows: layout.rows.slice(20).map(r => ({ ...r, cells: layout.columns.map(() => null),
          formulaRefs: layout.columnRefs.map(c => c + r.id) })) });
    }
    if (id === 'vb' && t.startRow === 140) tables.push({
      title: 'Bioethanol yield from sugar', columns: ['Yield'], rows: [
        { label: 'Bioethanol', unit: 'TWh', cells: [null], formulaRefs: ['F150'] }
      ]
    });
  }
  for (const table of tables) for (const row of table.rows) {
    if (id === 'va') {
      if (['104','106','128'].includes(row.id)) row.unit = '%';
      if (row.id === '127') row.unit = 'TWh';
      if (['107','108','109','129','130','131'].includes(row.id)) row.unit = 'GW';
    }
    const layout = source.find(x => x.startRow === table.startRow);
    if (layout && row.formulaRefs) {
      row.formulaRefs = row.formulaRefs.map((r,i) => {
        const candidate = layout.columnRefs[i] + row.id;
        return r || (!row.cells[i] && model[candidate] === 0 ? candidate : null);
      });
    }
    if (!row.formulaRefs && row.id) {
      const cols = table.startRow === 36 ? 'DEFG' : id === 'vd' ? 'GHIJKLMN' : yearColumns;
      row.formulaRefs = row.cells.map((_,i) => cols[i] + row.id);
    }
    row.cells.forEach((field,i) => {
      const r = field?.ref || row.formulaRefs?.[i];
      if (!r || model[r] == null) return;
      const description = row.workbookDescription;
      const name = description && !/^[A-Z]\d*\.\d+/.test(description) ? description : row.label;
      const title = [section.tab, table.title, name, row.description, table.columns[i]]
        .filter(x => typeof x === 'string' && x).join(' · ');
      labels.set(sheet + '_' + r, title);
    });
  }
  return tables;
}
const grids = Object.fromEntries(BIOENERGY_SECTIONS.map(s => [s.sheet, prepare(s)]));
const percentages = Object.fromEntries(Object.entries(models).map(([k,m]) => [k,new Set(m.percent)]));
for (const column of 'HIJKLMN') percentages[sheets.a].add(column + '106');
const tokens = /(?:bio[a-e]!)?[A-Za-z][\w.]*(?::[A-Z]+\d+)?|\d+(?:\.\d+)?%?/g;

function explain(sheet, ref, get) {
  const label = labels.get(sheet + '_' + ref);
  const suffix = percentages[sheet].has(ref) ? '%' : '';
  const value = get(sheet, ref) * (suffix ? 100 : 1);
  const lines = [label], sourceLines = [], seen = new Set();
  function fixed(name, amount) {
    const line = name + ' = ' + amount;
    if (sourceLines.includes(line)) return;
    lines.push(line);
    sourceLines.push(line);
  }
  const summary = [];
  let hasLinkedResult = false;
  function trace(s, r, depth, context) {
    if (r.startsWith('bio')) return trace(sheets[r[3]], r.slice(5), depth, context);
    const k = s + '_' + r, v = get(s,r), n = fmt(v);
    if (seen.has(k)) return n;
    seen.add(k);
    const read = x => get(s,x);
    const f = models[s][r], field = fields.get(k);
    const firstLine = lines.length;
    if (depth === 1 && labels.get(k) && typeof f === "string") {
      hasLinkedResult = true;
      summary.push(labels.get(k) + " = " + (percentages[s].has(r) ? fmt(v * 100) + "%" : fmt(v)));
    }
    const title = s === sheets.b && r === 'G134' ? '2021 sugar consumption per person (kg)' : labels.get(k) || field?.label || context;
    const next = x => trace(s,x,depth + 1,title);
    if (field) {
      const unit = field.unit === 'As entered' ? '' : field.unit;
      lines.push(panelInputLine(title,v,unit));
      if (unit === 'Decimal' || unit === 'Decimal/year') {
        lines.push('Annual rate = ' + n + ' * 100 = ' + fmt(v * 100) + '%');
      }
    } else if (scales[r]) fixed(scales[r],n);
    else if (r.startsWith('Emission')) {
      const fuel = { EmissionCO23: 'Solid fuel', EmissionCO24: 'Liquid fuel', EmissionCO25: 'Gas' };
      lines.push('Constants → Combustion emission factors → ' + fuel[r] + ' CO₂ factor in Mt per TWh = ' + n);
    }
    else if (r.startsWith('Data')) lines.push(dataSheetSource(r) + ' = ' + n);
    else if (r.startsWith('Global')) lines.push(globalLabel(r) + ' = ' + n);
    else if (Array.isArray(f)) lines.push('AssumptionsExplained · ' + (r === 'Split' ? 'Fuel split trajectory' : 'Scenario') + ' = ' + n);
    else if (f == null) lines.push('The model treats a blank starting quantity as zero.');
    else if (manualSource(s, r)) lines.push(title + ' = ' + n);
    else if (typeof f === 'number') {
      if (f < 1900 || f > 2100 || labels.has(k)) {
        if (percentages[s].has(r)) lines.push(panelInputLine(title,v,'%',sourceLines));
        else fixed(title,n);
      }
    } else if (f.includes('INDEX(')) {
      const position = f.match(/ROUNDDOWN\((.*?),/)[1];
      const t = read(position.match(/[A-Z]\d+/)[0]);
      const refs = rangeRefs(f.match(/INDEX\(([^,]+)/)[1]);
      const index = evaluate(position,read)-1;
      lines.push('AssumptionsExplained · ' + s.slice(0,3) + ' selected trajectory = ' + fmt(t));
      const lower = Math.floor(index), weight = t-Math.floor(t);
      if (refs[lower]) trace(s,refs[lower],depth,title);
      if (weight && refs[lower+1]) {
        next(refs[lower+1]);
        lines.push('Weighted blend = ' + fmt(read(refs[lower])) + ' * ' + fmt(1-weight) + ' + ' + fmt(read(refs[lower+1])) + ' * ' + fmt(weight) + ' ≈ ' + n);
      }
    } else if (/^(?:bio[a-e]!)?[A-Z]\d+$/.test(f)) {
      trace(s,f,depth,title);
      if (depth && labels.has(k)) lines.push(title + ' = ' + n);
    } else if ((depth >= 2 && labels.has(k) && !f.includes('Data')) || depth > 5) {
      lines.push(title + ' = ' + (percentages[s].has(r) ? fmt(v*100) + '% = ' : '') + n);
    } else {
      const growth = f.match(/^(\w+)\*\(1\+(\w+)\)\^(\d+)$/);
      const root = f.match(/^\((\w+)\/([\w.]+)\)\^\(1\/(\d+)\)-1$/);
      const limit = f.match(/^MAX\((.*),0\)$/);
      const condition = f.match(/^IF\((\w+)>(\w+),0,(.*)\)$/);
      if (growth) {
        const [,base,rate,steps] = growth;
        const original = next(base), decimal = next(rate), factor = 1 + read(rate);
        lines.push('Annual factor = 1 + ' + decimal + ' = ' + fmt(factor),
          'Apply the factor ' + steps + ' times · ' + Array(+steps).fill(fmt(factor)).join(' * ') + ' ≈ ' + fmt(factor ** steps),
          original + ' * ' + fmt(factor ** steps) + ' ≈ ' + n);
      } else if (root) {
        const [,end,start,years] = root;
        const base = isNaN(Number(start)) ? next(start) : start;
        if (base === start) fixed('Starting amount',base);
        const final = next(end);
        lines.push('Over ' + years + ' years the total ratio is ' + final + ' ÷ ' + base + ' ≈ ' + fmt(read(end)/Number(base)),
          'Annual rate = ' + years + 'th root of that ratio − 1 ≈ ' + n);
      } else {
        let expression = limit?.[1] || condition?.[3] || f;
        expression = expression.replace(/SUM\(([^()]+)\)/g,(_,args) => '(' + (args.includes(':') ? rangeRefs(args) : args.split(',')).join('+') + ')');
        const math = expression.replace(tokens, x => {
          if (/^[A-Za-z]/.test(x)) return next(x);
          if (x.endsWith('%')) {
            lines.push(panelInputLine('Assumed share',parseFloat(x)/100,'%',sourceLines));
            return fmt(parseFloat(x)/100);
          }
          if (x === '1000000000') lines.push('One million tonnes = 1,000,000,000 kg.');
          else if (x === '1000000') lines.push(s === sheets.b && r.slice(1) === '108'
            ? 'Convert million tonnes to tonnes by multiplying by 1,000,000.'
            : 'One million = 1,000,000 units.');
          else if (!['0','1','2'].includes(x)) fixed(x === '5' && f.includes('/5') ? 'Annualisation period in years' : x === '330' ? 'Operating days per year' : f.includes('INR') ? 'Base cost' : 'Assumption for ' + title,x);
          return x;
        }).replaceAll('*',' * ').replaceAll('/',' ÷ ').replaceAll('+',' + ').replace(/(?<![eE])-/g,' − ');
        if (limit || condition) lines.push('Use zero if the difference is negative.');
        if (f.includes('Unit.year')) lines.push('Capacity in GW = annual TWh ÷ (load factor * 8.766).');
        if (/^1-SUM/.test(f)) lines.push('Remaining share = 100% minus the allocated shares.');
        if (f.startsWith('-')) lines.push('Record this flow with the opposite sign.');
        lines.push((depth && labels.has(k) ? title + ' · ' : '') + math + (limit || condition ? ' → ' : ' ≈ ') + n);
      }
    }
    if (depth === 1 && typeof f !== "string" && lines[firstLine]?.includes(" = ")) {
      summary.push(lines[firstLine]);
    }
    return n;
  }
  if (Number.isFinite(value)) {
    trace(sheet,ref,0,label);
    lines.push((suffix ? fmt(get(sheet,ref)) + ' * 100 ' : '') + '≈ ' + Number(value.toFixed(6)) + suffix);
  } else lines.push('A required input is missing or the calculation is undefined.');
  return { summary: hasLinkedResult ? summary : undefined, label, value, suffix, formula: lines.join('\n'), sourceLines };
}

export function bioenergyTables(section, values) {
  const inputs = {};
  for (const [key,field] of fields) {
    const raw = values[field.key];
    inputs[key] = String(raw ?? '').trim() ? Number(raw) / (field.unit === '%' ? 100 : 1) : NaN;
  }
  for (const source of Object.keys(models)) for (const ref of ['E7','E8','G7']) {
    const key = source + '_' + ref;
    const target = models[source][ref] === 'Split' ? 'Split' : ref;
    if (Array.isArray(models[source][target]) && +values[key] >= 1 && +values[key] <= 4) inputs[source + '_' + target] = +values[key];
  }
  const presets = {};
  for (const name of [sheets.b, sheets.c]) {
    presets[name] = presetInputs(name, models[name], values, percentages[name]);
    Object.assign(inputs, presets[name].inputs);
  }
  const get = calculator(models,inputs, values.linked);
  const s = section.sheet;
  return grids[s].map(table => ({ ...table, rows: table.rows.map(row => ({
    ...row, calculations: row.chosen ? undefined : row.formulaRefs?.map((r,i) => {
      if (!r || row.cells[i]) return null;
      if (models[s][r] != null) {
        const result = explain(s,r,get);
        return presets[s]?.describe(r, result) ?? result;
      }
      if (s === sheets.d && /^G(82|8[789]|10[4-9]|110)$/.test(r)) {
        return { label: row.label + ' · 2015', value: NaN,
          formula: '2015 · ' + row.label + '\nThe 2015 biogas or fuel flow input is unavailable. This result cannot be calculated.' };
      }
      return null;
    })
  })) }));
}
