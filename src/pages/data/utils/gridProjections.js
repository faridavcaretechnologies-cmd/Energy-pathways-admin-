import { presetInputs, manualSource } from './presetInputs';
import { dataSheetSource } from '../config/dataSheetConfig';
import models from '../schemas/gridStorageFormulas.json';
import layouts from '../schemas/formulaWorkbookLayouts.json';
import { GRID_STORAGE_CONFIG } from '../config/gridStorageDataConfig';
import { calculator, fmt, panelInputLine, rangeRefs } from './powerCalculation';
import withFormulaTables from './formulaTables';
import gridStorageWorkbookTables from './gridStorageWorkbookTables';

const fuels = ['Coal','Gas','Hydro','Wind','Nuclear'];
const sources = ['I.b','I.a','III','IV.c.1','II'];
const selector = { viia: 'E7', viib: 'E9', viic: 'E8' };
const titles = {
  viia: { 16:'Export capacity', 26:'Imports and export generation', 106:'Electricity trade' },
  viib: { 17:'Grid demand', 21:'Required grid capacity', 28:'Technical losses',
    103:'Transmission costs · High',109:'Transmission costs · Point',115:'Transmission costs · Low',
    123:'Distribution costs · High',128:'Distribution costs · Point',134:'Distribution costs · Low',
    140:'Smart grid investment' }
};
const units = {
  viia: { 91:'INR billion/TWh',92:'INR billion/TWh',93:'INR billion/TWh' },
  viib: { 95:'%',97:'%',140:'%',141:'INR billion/year' }
};

const extra = [];
function prepare(section) {
  const { id, sheet } = section;
  const model = models[sheet], names = {}, percent = new Set(model.percent);
  const fields = GRID_STORAGE_CONFIG.fields.filter(f => f.sheet === sheet);
  const inputs = new Map(fields.map(f => [f.ref,f]));
  const source = layouts[sheet.toLowerCase()];
  const tables = gridStorageWorkbookTables(section,withFormulaTables(sheet,section.tables)).map(table => ({ ...table }));
  // Accept linked rates and annual demand from the API when supplied.
  for (const [ref,v] of Object.entries(model)) {
    if (ref === 'percent' || !Array.isArray(v)) continue;
    extra.push({ sheet, ref, key: id + '_' + ref, source: sheet + '!' + ref });
  }
  for (const t of tables) {
    if (!t.rows) continue;
    const start = t.startRow;
    const layout = source.find(x => x.startRow === start);
    t.title = titles[id]?.[start] || t.title.replace(' ? ',' · ');
    if (id === 'viib' && start === 94) t.columns = ['2015', ...t.columns.slice(1)];
    t.rows = t.rows.map(original => {
      const row = { ...original }, n = Number(row.id);
      if (id === 'viia') {
        if (n === 21 || n === 31) row.label = n === 21 ? 'Total export capacity' : 'Total imports';
        if (n >= 32 && n <= 36) row.label = fuels[n-32] + ' export generation';
      }
      if (id === 'viib' && n === 21) row.label = 'Capacity at 64% utilisation';
      if (row.workbookDescription && id !== 'viic') row.label = row.workbookDescription;
      if (units[id]?.[n]) row.unit = units[id][n];
      if (layout) {
        const cols = id === 'viic' && [18,27,38].includes(start) ? 'FGHIJKLM' : layout.columnRefs;
        row.formulaRefs = row.cells.map((field,i) => {
          const r = cols[i] + row.id;
          return !field && model[r] != null ? r : null;
        });
      }
      row.cells.forEach((field,i) => {
        const r = field?.ref || row.formulaRefs?.[i];
        if (!r) return;
        if (row.unit === '%') percent.add(r);
        else if (id === 'viib' && n === 141) percent.delete(r);
        names[r] = [t.title,row.workbookDescription || row.label,t.columns[i]].filter(Boolean).join(' · ');
      });
      return row;
    });
  }
  return { tables, model, names, inputs, percent, id, sheet };
}
const pages = Object.fromEntries(GRID_STORAGE_CONFIG.sections.map(s => [s.id,prepare(s)]));
export const gridConfig = { ...GRID_STORAGE_CONFIG, fields: [...GRID_STORAGE_CONFIG.fields,...extra] };

function explain(page, ref, read, values, unit) {
  const { id, model, names, inputs, percent } = page;
  const label = names[ref], lines = [label], sourceLines = [], seen = new Set();
  const suffix = percent.has(ref) ? '%' : '';
  const value = read(ref) * (suffix ? 100 : 1);
  function fixed(name, number) {
    const line = name + ' = ' + number;
    if (sourceLines.includes(line)) return;
    sourceLines.push(line);
    lines.push(line);
  }
  function rate(name,v,highlight = true) {
    lines.push(panelInputLine(name,v,'%',highlight ? sourceLines : undefined));
  }
  const summary = [];
  let hasLinkedResult = false;
  function trace(r, depth = 0) {
    const v = read(r), num = fmt(v), f = model[r], col = r[0], n = Number(r.slice(1));
    if (seen.has(r)) return num;
    seen.add(r);
    const firstLine = lines.length;
    if (depth === 1 && names[r] && typeof f === "string") {
      hasLinkedResult = true;
      summary.push(names[r] + " = " + (percent.has(r) ? fmt(v * 100) + "%" : fmt(v)));
    }
    const title = names[r] || label;
    const next = x => trace(x,depth+1);
    const at = row => next(col + row);
    const result = equation => lines.push((depth && names[r] ? title + ' · ' : '') + equation + ' ≈ ' + num);
    if (manualSource(page.sheet, r)) {
      lines.push(title + ' = ' + num);
    } else if (inputs.has(r)) {
      lines.push(panelInputLine(title,v,inputs.get(r).unit));
    } else if (Array.isArray(f)) {
      const linked = String(values[id+'_'+r] ?? '').trim() ? 'API' : 'Preset';
      if (id === 'viia') {
        const i = n >= 79 ? n-79 : n-70;
        rate(linked + ' · ' + sources[i] + ' · ' + fuels[i] + ' load factor · ' + title,v,linked === 'Preset');
      } else {
        const origin = linked + ' · annual grid energy balance · ' + title;
        if (linked === 'Preset') fixed(origin,num + ' TWh');
        else lines.push(origin + ' = ' + num + ' TWh');
      }
    } else if (f == null) {
      const hydroCost = id === 'viic' && [69,75,81,89,95,101].includes(n);
      lines.push('No ' + (hydroCost ? 'pumped hydro cost' : 'source amount') + ' is recorded for this term. It contributes zero.');
    } else if (typeof f === 'number') {
      fixed(title,num);
    } else if (f === '0*(Unit.GW)') {
      fixed('Baseline imports','0 TWh');
    } else if (f.includes('INDEX(')) {
      const t = read(selector[id]), low = Math.floor(t), w = t-low;
      const refs = rangeRefs(f.match(/INDEX\(([^,]+)/)[1]);
      lines.push('AssumptionsExplained · Selected trajectory = ' + fmt(t));
      const a = trace(refs[low-1],depth);
      if (w) result(a + ' * ' + fmt(1-w) + ' + ' + trace(refs[low],depth) + ' * ' + fmt(w));
    } else if (/^[A-Z]\d+$/.test(f)) {
      if (id === 'viic' && n === 204 && f.endsWith('190')) lines.push('The high operating summary uses the low operating total in this model.');
      trace(f,depth);
      if (names[f]) lines.push(names[f] + ' = ' + num);
    } else if (f.includes('Data')) {
      const sourceRef = f.match(/Data[A-Z]+\d+/)[0];
      const source = read(sourceRef);
      const energy = f.includes('N16');
      lines.push(dataSheetSource(sourceRef) + ' = ' + fmt(source) + (energy ? ' GWh' : ' MW'));
      result(fmt(source) + (energy ? ' GWh ÷ 1,000 (GWh per TWh)' : ' MW ÷ 1,000 (MW per GW)'));
    } else if (depth >= 3 && names[r]) {
      lines.push(title + ' = ' + (percent.has(r) ? fmt(v*100) + '% = ' : '') + num);
    } else if (f.startsWith('SUM(')) {
      const terms = rangeRefs(f.slice(4,-1));
      lines.push('Add the signed amounts for ' + title + '.');
      result(terms.map(next).join(' + '));
    } else if (f.startsWith('AVERAGE')) {
      const [a,b] = f.slice(8,-1).split(',').map(next);
      result('Mean of high and low estimates = (' + a + ' + ' + b + ') ÷ 2');
    } else if (id === 'viia' && (n === 107 || n === 106 || (n >= 32 && n <= 36))) {
      const all = n === 107 || n === 106;
      const terms = [];
      for (const i of all ? [0,1,2,3,4] : [n-32]) {
        const capacity = at((n === 107 && col === 'F' ? 26 : 16)+i), share = at(70+i);
        lines.push(fuels[i] + ' · ' + capacity + ' GW * ' + share + ' ≈ ' + fmt(capacity*share) + ' GW');
        terms.push(fmt(capacity*share));
      }
      lines.push('365.25 days * 24 = 8,766 hours. Divide GWh by 1,000 to get TWh.');
      result('(' + terms.join(' + ') + ') * 8,766 ÷ 1,000');
    } else if (id === 'viia' && f.includes('Unit.kWh')) {
      fixed('Electricity price',parseFloat(f) + ' INR/kWh');
      lines.push('1 TWh = 1 billion kWh, so the same price applies in INR billion/TWh.');
    } else if (id === 'viib' && n === 21) {
      const energy = at(96);
      rate('Assumed grid utilisation',0.64);
      lines.push('Average GW = annual TWh * 1,000 ÷ 8,766 hours.');
      result(energy + ' * 1,000 ÷ 8,766 ÷ 0.64');
    } else if (id === 'viib' && [28,29,30,31,37,38,39,40,57,64].includes(n) && f.includes(')/(')) {
      const [base,end] = n<42 ? ['H','M'] : ['G','N'];
      const a = next(base+n), b = next(end+n);
      const header = n <= 31 ? 27 : n <= 40 ? 36 : n === 57 ? 54 : 61;
      const start = read(base+header), last = read(end+header), target = read(col+header);
      if (last === 0) lines.push('The end year and end cost are blank. Both count as zero in this calculation.');
      lines.push('Spread the change evenly between the two endpoints.');
      result(a + ' + (' + target + ' − ' + start + ') * (' + b + ' − ' + a + ') ÷ (' + last + ' − ' + start + ')');
    } else if (id === 'viib' && f.includes('274657')) {
      const fraction = parseFloat(f);
      fixed('Monthly transmission charge','274657 INR/MW');
      rate('Share allocated to ' + (fraction > .5 ? 'capital' : 'operations'),fraction);
      lines.push('12 months per year, 1,000 MW per GW and 1 billion INR per INR billion.');
      result(fmt(fraction) + ' * 274657 * 12 * 1,000 ÷ 1,000,000,000');
    } else if (id === 'viib' && f.includes('899')) {
      fixed('Distribution investment per GW','899 INR crore');
      const life = next('D48');
      result('Annual cost in INR billion/GW = 899 ÷ 100 ÷ ' + life);
    } else if (id === 'viib' && r === 'E86') {
      fixed('Smart grid investment', '13271 INR billion');
      fixed('Reference grid capacity', '148 GW');
      const start = next('E81'), end = next('G81'), a = next('G32'), b = next('M32');
      lines.push('Cost per GW per year per unit of loss reduction');
      result('13271 ÷ (148 * (' + end + ' − ' + start + ') * (' + a + ' − ' + b + '))');
    } else if (id === 'viic' && f.includes('USD2015_')) {
      const energy = f.includes('kWh'), price = parseFloat(f);
      fixed('Equipment price',fmt(price) + (energy ? ' USD/kWh' : ' USD/kW'));
      fixed('2015 exchange rate','64.13 INR/USD');
      lines.push(energy ? '1 TWh = 1 billion kWh. The result is INR billion/TWh.' : '1 GW = 1 million kW. Divide by 1,000 to express cost in INR billion/GW.');
      result(fmt(price) + ' * 64.13' + (energy ? '' : ' ÷ 1,000'));
    } else if (id === 'viic' && f.includes('Unit.year')) {
      const capacity = at(n-8), efficiency = next('E'+(n-93));
      lines.push('365.25 days * 24 = 8,766 hours. Convert GWh to TWh by dividing by 1,000.');
      const duration = n === 151 ? next('E61') : null;
      if (n === 151) lines.push('Battery use per day = ' + duration + ' hours ÷ 24 hours.');
      result(capacity + ' GW * ' + efficiency + ' * 8,766 ÷ 1,000' + (n === 151 ? ' * (' + duration + ' ÷ 24)' : ''));
    } else if (id === 'viic' && f.includes('Unit.hour')) {
      const [price,capacity] = f.match(/[A-Z]\d+/g).slice(0,2).map(next);
      const hours = next('E61');
      lines.push('Battery energy in TWh = capacity in GW * hours ÷ 1,000.');
      result(price + ' * (' + capacity + ' * ' + hours + ' ÷ 1,000)');
    } else {
      const math = f.replace(/[A-Z]\d+|\d+(?:\.\d+)?%/g,x => {
        if (!x.endsWith('%')) return next(x);
        const share = parseFloat(x)/100;
        rate('Operating cost as a share of capital cost',share);
        return fmt(share);
      }).replaceAll('*',' * ').replaceAll('/',' ÷ ').replaceAll('+',' + ').replace(/(?<!e)-/g,' − ');
      if (id === 'viib') {
        const note = {94:'Reverse the sign of demand to show electricity delivered.',95:'Delivered share = 100% minus technical losses.',
          96:'Required supply = delivered electricity ÷ delivered share.',98:'Lost electricity = required supply * loss rate.',
          140:'Loss reduction = 2020 rate minus the selected year’s rate.',141:'Loss reduction * capacity * smart grid cost per unit.'};
        if (note[n]) lines.push(note[n]);
      }
      if (id === 'viic' && n >= 38 && n <= 41) lines.push('Power applications = total storage − energy applications.');
      if (id === 'viic' && n === 128) {
        fixed('Annualisation period','5 years');
        lines.push('Annual addition = (current capacity − previous capacity) ÷ 5.');
      }
      result(math);
    }
    if (depth === 1 && typeof f !== "string" && lines[firstLine]?.includes(" = ")) {
      summary.push(lines[firstLine]);
    }
    return num;
  }
  if (Number.isFinite(value)) {
    trace(ref);
    lines.push((suffix ? fmt(read(ref)) + ' * 100 ' : '') + '≈ ' + Number(value.toFixed(6)) + (suffix || (unit ? ' ' + unit : '')));
  } else lines.push('A required input is missing or the calculation is undefined.');
  return { summary: hasLinkedResult ? summary : undefined, label, value, suffix, formula:lines.join('\n'), sourceLines };
}

export function gridTables(values, active) {
  const page = pages[active], inputs = {};
  const { sheet, tables } = page;
  for (const field of gridConfig.fields) {
    if (field.sheet !== sheet) continue;
    const raw = values[field.key], key = sheet + '_' + field.ref;
    if (page.inputs.has(field.ref)) {
      inputs[key] = String(raw ?? '').trim() ? Number(raw)/(field.unit === '%' ? 100 : 1) : NaN;
    } else if (String(raw ?? '').trim() && (field.ref !== selector[active] || (+raw >= 1 && +raw <= 4))) {
      inputs[key] = Number(raw);
    }
  }
  const presets = presetInputs(sheet, page.model, values, page.percent);
  Object.assign(inputs, presets.inputs);
  const get = calculator(models,inputs, values.linked), read = r => get(sheet,r);
  return { [active]: tables.map(t => !t.rows ? t : ({ ...t, rows:t.rows.map(row => ({
    ...row, calculations: row.chosen ? undefined : row.formulaRefs?.map(r => r ? presets.describe(r, explain(page,r,read,values,row.unit)) : null)
  })) })) };
}
