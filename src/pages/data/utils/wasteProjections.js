import { presetInputs, manualSource } from './presetInputs';
import { globalLabel } from './sharedInputs';
import { dataSheetSource } from '../config/dataSheetConfig';
import models from '../schemas/wasteFormulas.json';
import { WASTE_CONFIG } from '../config/wasteDataConfig';
import withFormulaTables from './formulaTables';
import { calculator, fmt, panelInputLine, rangeRefs } from './powerCalculation';

const sheet = 'VI-KS';
// Preserve small energy yields and costs that would otherwise round to zero.
function displayNumber(value) {
  if (!Number.isFinite(value)) return 'unavailable';
  const digits = value && Math.abs(value) < 0.001 ? Math.min(20, 5 - Math.floor(Math.log10(Math.abs(value)))) : 6;
  return Number(value.toFixed(digits)).toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: digits });
}
const model = models[sheet];
const fields = new Map(WASTE_CONFIG.fields.map(f => [f.ref, f]));
const years = [2010, 2021, 2025, 2029, 2035, 2040, 2045, 2050];
const year = r => years['FGHIJKLM'.indexOf(r[0])];
const title = {
  34: 'Share of capacity used for waste electricity', 52: 'Waste-to-electricity capacity deployed',
  82: 'Daily urban waste per person', 107: 'Urban waste collected',
  137: 'Total segregated organic waste', 151: 'Biogas energy yield',
  174: 'Urban organic waste energy potential', 179: 'Combustible waste energy potential',
  184: 'Electricity generation potential', 189: 'Fuel availability from segregated waste',
  194: 'Energy content of fuel', 199: 'Rural organic waste energy potential',
  231: 'Cost conversion factors', 286: 'Generation shares', 289: 'Waste-to-electricity generation',
  298: 'Generation and input energy', 321: 'Biogas processing capacity',
  325: 'Biogas capital costs', 329: 'Biogas operating costs', 334: 'Total biogas costs',
  385: 'Nitrous oxide emissions'
};
const units = {
  52:'GW', 74:'people', 75:'people', 76:'people', 77:'%', 82:'kg/person/day',
  97:'tonnes/day', 107:'tonnes/day', 122:'tonnes/day', 127:'tonnes/day', 132:'tonnes/day',
  137:'tonnes/day', 155:'TWh/m³', 156:'TWh/kg', 162:'TWh/kg', 164:'TWh/GW/day',
  165:'TWh/kg', 184:'GW', 194:'TWh/day', 199:'TWh/day', 231:'',
  265:'%', 271:'%', 273:'TWh', 278:'GW', 279:'tonnes/day', 281:'%', 282:'TWh',
  286:'%', 287:'%', 289:'GW', 290:'%', 291:'TWh', 295:'%', 298:'TWh', 299:'TWh',
  322:'tonnes/day per year', 373:'thousand ha'
};
const names = {
  74:'Total population', 75:'Urban population', 76:'Rural population', 77:'Urban share',
  82:'Urban waste per person', 107:'Collected urban waste', 156:'Energy per kg of organic waste',
  164:'Daily energy equivalent of 1 GW', 194:'Fuel energy', 231:'Conversion factor',
  289:'Installed capacity', 290:'Plant load factor', 291:'Available electricity',
  322:'Annual change in processing capacity', 385:'Total nitrous oxide'
};
const labels = {}, percentages = new Set(model.percent);
const sourceUnits = {
  'Unit.MW':'MW to GW (1 ÷ 1,000)', 'Unit.kW':'kW to GW (1 ÷ 1,000,000)',
  'Unit.calorie':'TWh per calorie (4.184 joules ÷ 3,600,000,000,000,000)',
  INRCr:'INR crore to billion (1 ÷ 100)',
  'Unit.year':'365.25 days * 24 hours ÷ 1,000', 'Preferences.Unit.Power':'GW scale',
  'Preferences.Unit.Energy':'TWh scale'
};

const sections = WASTE_CONFIG.sections.map(section => {
  const tables = withFormulaTables(sheet,section.tables,section.id === 'trajectory' ? [0,74] : [74,Infinity],model);
  return [section.id, tables.map(t => {
    const start = t.startRow;
    const table = { ...t, title: title[start] || t.title.replace(' ? ',' · '), columns: [...t.columns] };
    if (start === 151) table.columns = ['Urban','Rural'];
    if (start === 162) table.columns = ['Value'];
    if (start === 231) table.columns = ['Crore to billion','Per thousand'];
    if (start === 82 || start === 102) table.columns[0] = 'Annual growth';
    table.rows = t.rows.map(original => {
      const id = Number(original.id);
      const row = { ...original, label: names[id] || original.workbookDescription || original.label,
        unit: units[id] ?? original.unit };
      if (id === 189) row.formulaRefs = ['F189', ...original.formulaRefs.slice(1)];
      row.cells.forEach((field,i) => {
        const r = field?.ref || row.formulaRefs?.[i];
        if (!r) return;
        if (id === 373) percentages.delete(r);
        else if (units[id] === '%' || r === 'F102') percentages.add(r);
        labels[r] = [...new Set([table.title,row.label,table.columns[i]].filter(Boolean))].join(' · ');
      });
      return row;
    });
    return table;
  })];
});

function explanation(ref, read, displayUnit) {
  const label = labels[ref], lines = [label], seen = new Set(), sourceLines = [];
  const suffix = percentages.has(ref) ? '%' : '';
  const value = read(ref) * (suffix ? 100 : 1);
  function fixed(name, amount) {
    const line = name + ' = ' + amount;
    if (!sourceLines.includes(line)) {
      sourceLines.push(line);
      lines.push(line);
    }
  }
  const summary = [];
  let hasLinkedResult = false;
  function step(r, depth = 0, context = label) {
    const amount = read(r), n = Math.abs(amount) < 0.000001 ? displayNumber(amount) : fmt(amount);
    const f = model[r], id = Number(r.slice(1));
    if (seen.has(r)) return n;
    seen.add(r);
    const firstLine = lines.length;
    if (depth === 1 && labels[r] && typeof f === "string") {
      hasLinkedResult = true;
      summary.push(labels[r] + " = " + (percentages.has(r) ? fmt(amount * 100) + "%" : fmt(amount)));
    }
    const name = labels[r] || context;
    const next = x => step(x, depth + 1, name);
    if (fields.has(r)) {
      const unit = fields.get(r).unit.replace('m?','m³');
      lines.push(panelInputLine(name,amount,unit === 'Decimal' ? '' : unit));
      if (r === 'F82') lines.push('Annual increase = ' + n + ' * 100 = ' + fmt(amount*100) + '%');
    } else if (sourceUnits[r]) {
      lines.push(sourceUnits[r] + ' = ' + n);
    } else if (r.startsWith('Global')) {
      lines.push(globalLabel(r) + ' = ' + n);
    } else if (r.startsWith('Data')) {
      lines.push(dataSheetSource(r) + ' = ' + n + ' MW');
    } else if (r === 'P67' || r === 'F102') {
      const capacity = r === 'P67';
      const first = capacity ? 2016 : 2021, last = capacity ? 2025 : 2050, count = last-first;
      const a = next(capacity ? 'P63' : 'G102'), b = next(capacity ? 'T63' : 'M102');
      lines.push(last + ' − ' + first + ' = ' + count + ' years',
        'Annual factor = ' + count + 'th root of (' + b + ' ÷ ' + a + ') ≈ ' + fmt(1+amount),
        'Annual growth = ' + fmt(1+amount) + ' − 1 = ' + n + ' (' + fmt(amount*100) + '%)');
    } else if (id === 63 && r[0] >= 'P') {
      const target = read(r[0]+'62');
      if (typeof f === 'number') lines.push(target + ' reference capacity = ' + n + ' MW');
      else {
        const base = next('T63');
        next('P67');
        const count = target - 2025, factor = 1 + read('P67');
        lines.push('2025–' + target + ' · apply ' + fmt(factor) + ' once per year for ' + count + ' years',
          'Compounded factor over ' + count + ' years ≈ ' + fmt(factor ** count),
          'Reference capacity = ' + base + ' * ' + fmt(factor ** count) + ' ≈ ' + n + ' MW');
      }
    } else if (f == null) {
      lines.push('No starting amount is recorded. The calculation uses zero.');
    } else if (manualSource(sheet, r)) {
      lines.push(name + ' = ' + n);
    } else if (typeof f === 'number') {
      fixed(name,n);
    } else if (f.startsWith('(INDEX')) {
      const selection = read('E7'), low = Math.floor(selection), part = selection-low;
      const refs = rangeRefs(f.match(/INDEX\(([^,]+)/)[1]);
      lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(selection));
      if (id === 65) {
        lines.push(year(refs[0]) ? 'The ' + year(r) + ' rural calculation uses the next period’s share (' + year(refs[0]) + ').'
          : 'No rural share follows 2050. The model uses zero for this step.');
      }
      const a = step(refs[low-1],depth,name);
      if (part) {
        const b = step(refs[low],depth,name);
        lines.push('Weighted share = ' + a + ' * ' + fmt(1-part) + ' + ' + b + ' * ' + fmt(part) + ' ≈ ' + n);
      }
    } else if (/^[A-Z]\d+$/.test(f)) {
      step(f,depth,name);
    } else if (depth >= 2 && labels[r] && !f.includes('Data')) {
      lines.push(name + ' = ' + (percentages.has(r) ? fmt(amount*100) + '% = ' : '') + n);
    } else if (id >= 34 && id <= 37) {
      const [capacity,base] = f.split('*1000/');
      const gw = next(capacity), mw = next(base);
      lines.push('Deployed capacity = ' + gw + ' GW * 1,000 = ' + fmt(read(capacity)*1000) + ' MW',
        'Electricity share = deployed MW ÷ reference MW',
        fmt(read(capacity)*1000) + ' ÷ ' + mw + ' ≈ ' + n);
    } else if (f.includes('^')) {
      const [,prev,rate,steps] = f.match(/^(\w+)\*\(1\+(\w+)\)\^(\d+)$/);
      const base = next(prev), decimal = next(rate), factor = 1 + read(rate);
      lines.push(year(prev) + '–' + year(r) + ' · ' + steps + ' years',
        'Annual factor = 1 + ' + decimal + ' = ' + fmt(factor),
        Array(+steps).fill(fmt(factor)).join(' * ') + ' ≈ ' + fmt(factor ** steps),
        base + ' * ' + fmt(factor ** steps) + ' ≈ ' + n);
    } else if ([306,307,311,312,316,317].includes(id)) {
      const col = r[0], refs = [...f.matchAll(/[A-Z]\d+/g)].map(x=>x[0]);
      const total = [122,127,132].reduce((sum,row)=>sum+read(col+row),0);
      const rates = [...new Set(refs.filter(x => Number(x.slice(1)) < 243 && Number(x.slice(1)) >= 206))];
      const capacity = refs[refs.length-1];
      const [a,b,c] = [122,127,132].map(row => next(col+row));
      lines.push('Total waste = ' + a + ' + ' + b + ' + ' + c + ' = ' + fmt(total) + ' tonnes/day');
      const [seg,mixed] = rates.map(next);
      const cost = (read(rates[0])*(read(col+122) + read(col+132))+read(rates[1])*read(col+127))/total;
      lines.push('Weight each cost by its share of waste.',
        '(' + seg + ' * (' + a + ' + ' + c + ') + ' + mixed + ' * ' + b + ') ÷ ' + fmt(total) + ' ≈ ' + fmt(cost));
      const gw = next(capacity);
      lines.push('Weighted unit cost * capacity = ' + fmt(cost) + ' * ' + gw + ' ≈ ' + n);
    } else {
      const expression = f.replace(/SUM\(([^)]+)\)/g,(_,range) => '(' + rangeRefs(range).join('+') + ')');
      const math = expression.replace(/[A-Za-z][\w.]*|\d+(?:\.\d+)?%?/g, x => {
        if (/^[A-Za-z]/.test(x)) return next(x);
        if (x.endsWith('%')) {
          lines.push(panelInputLine('Annual operating rate',parseFloat(x)/100,'%',sourceLines));
          return fmt(parseFloat(x)/100);
        }
        if (f.includes('INRCr') && !['1','1000'].includes(x)) fixed('Base capital cost in INR crore',x);
        if (x === '0.8') fixed('Usable energy share (80 ÷ 100)','0.8');
        if (x === '365') fixed('Days per year',x);
        if (x === '5') fixed('Annualisation period','5 years');
        if (['3600','5000','2400','860'].includes(x)) fixed(id === 164 ? 'Kilocalories per kWh' : 'Calorific value',x + (id === 155 ? ' kcal/m³' : id === 164 ? '' : ' kcal/kg'));
        return x;
      }).replaceAll('*',' * ').replaceAll('/',' ÷ ').replaceAll('+',' + ').replace(/(?<!e)-/g,' − ');
      if (id === 82) lines.push('Tonnes per day ÷ urban population * 1,000 kg per tonne.');
      if (id === 87 || id === 97) lines.push('Population * kg per person per day ÷ 1,000 kg per tonne.');
      if (id === 156) lines.push('Solids share * volatile share * digestion efficiency * gas yield * energy per m³.');
      if (f.includes('Unit.calorie')) lines.push('1 kilocalorie = 1,000 calories.');
      if (id === 164) lines.push('24 hours of continuous output represents one day.');
      if (id === 291) lines.push('Capacity * load factor * 8,766 hours ÷ 1,000 gives annual TWh.');
      if (id === 303 || id === 322) lines.push('Annual addition = (current capacity − previous capacity) ÷ 5.');
      if (id === 385) lines.push('Sum the reported nitrous oxide emissions.');
      if (id === 364) lines.push('Add the outputs and losses, then subtract the waste input.');
      if (math !== n) lines.push((depth ? name + ' · ' : '') + math + ' ≈ ' + n);
    }
    if (depth === 1 && typeof f !== "string" && lines[firstLine]?.includes(" = ")) {
      summary.push(lines[firstLine]);
    }
    return n;
  }
  if (Number.isFinite(value)) {
    const unit = suffix || (displayUnit && displayUnit !== '%' ? ' ' + displayUnit : '');
    if (typeof model[ref] === 'number') {
      fixed('Recorded value', displayNumber(value) + unit);
    } else {
      step(ref);
      lines.push((suffix ? fmt(read(ref)) + ' * 100 ' : '') + '≈ ' + displayNumber(value) + unit);
    }
  } else lines.push('A required input is missing or the calculation is undefined.');
  return { summary: hasLinkedResult ? summary : undefined, label, value, displayValue: displayNumber(value), suffix, sourceLines, formula: lines.join('\n') };
}

export function wasteTables(values) {
  const inputs = {};
  for (const field of fields.values()) {
    const raw = values[field.key];
    inputs[sheet + '_' + field.ref] = String(raw ?? '').trim() ? Number(raw)/(field.unit === '%' ? 100 : 1) : NaN;
  }
  const t = Number(values.vi_E7);
  if (t >= 1 && t <= 4) inputs[sheet + '_E7'] = t;
  const presets = presetInputs(sheet, models[sheet], values, percentages);
  Object.assign(inputs, presets.inputs);
  const get = calculator(models,inputs, values.linked);
  const read = r => get(sheet,r);
  return Object.fromEntries(sections.map(([id,tables]) => [id,tables.map(table => ({
    ...table, rows: table.rows.map(row => ({
      ...row, calculations: row.chosen ? undefined : row.formulaRefs?.map(r => r ? presets.describe(r, explanation(r,read,row.unit)) : null)
    }))
  }))]));
}
