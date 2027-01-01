import models from '../schemas/fuelTransferFormulas.json';
import { projectionPages } from './projectionPages';

const units = {
  OilMillion: [11.63, 'TWh per million tonnes of oil equivalent'],
  Barrel: [0.0000016282, 'TWh per barrel of oil equivalent'],
  GasVolume: [0.0094275, 'TWh per million standard cubic metres'],
  GasHeat: [2.9305555555555554e-7, 'TWh per million BTU'],
  Dollar: [6.413e-8, 'INR billion per US dollar at 2015 prices'],
  CoalTonne: [0.00000465, 'TWh per tonne of coal equivalent'],
  CoalMillion: [4.65, 'TWh per million tonnes of coal equivalent']
};

const costGroups = [
  [218,26,'Refinery'], [223,32,'Refinery'], [244,88,'Oil pipeline'], [249,94,'Oil pipeline'],
  [255,110,'Oil import terminal'], [260,116,'Oil import terminal'], [267,140,'Gas pipeline'],
  [272,146,'Gas pipeline'], [283,167,'LNG import terminal'], [288,173,'LNG import terminal']
];
const titles = {
  xviia: {
    22: 'Standard refinery capacity', 36: 'Liquid hydrocarbon conversion', 49: 'Refinery fuel mix',
    71: 'Oil pipeline losses', 82: 'Petroleum transport distance', 105: 'Imported crude requirement',
    127: 'Gas pipeline losses', 132: 'Gas required before pipeline losses',
    136: 'Gas pipeline fugitive emissions factor', 162: 'Imported LNG requirement',
    181: 'LNG terminal auxiliary consumption', 201: 'Refinery fuel requirements',
    206: 'Refinery LNG requirement', 208: 'Gas demand', 212: 'Refinery capacity changes',
    231: 'Refinery combustion emissions', 237: 'Oil pipeline throughput', 276: 'Gas pipeline fugitive emissions',
    295: 'LNG terminal combustion emissions', 326: 'Oil infrastructure costs', 336: 'Gas infrastructure costs',
    353: 'Fuel infrastructure emissions', 903: 'Additional liquid fuel emissions'
  },
  xviib: {
    9: 'Hydrocarbon balances', 15: 'Nuclear energy balance', 58: 'Coal import costs',
    63: 'Oil import costs', 68: 'Gas import costs', 88: 'Import emissions',
    104: 'Coal cost summary', 111: 'Oil cost summary', 118: 'Gas cost summary', 722: 'Liquid fuel emissions'
  }
};
const labels = {
  xviia: { D66: 'Refinery lifetime in years', F11: '2010 coal balance', F12: '2010 oil balance',
    F13: '2010 gas balance', F20: '2010 refinery output' },
  xviib: { G23: '2015 high coal price', F58: '2010 high coal cost', F59: '2010 point coal cost', F60: '2010 low coal cost' }
};
for (const names of Object.values(labels)) {
  for (const [key, [, label]] of Object.entries(units)) names[key] = label;
}
const years = ['2010','2015','2021','2025','2029','2035','2040','2045','2050'];
for (const [index,c] of [...'FGHIJKLMN'].entries()) {
  const year = years[index];
  labels.xviia[c+235] = year + ' refinery emissions subtotal';
  labels.xviia[c+299] = year + ' terminal emissions subtotal';
  labels.xviia[c+863] = labels.xviib[c+682] = year + ' liquid fuel use (TWh)';
  for (const row of [76,77,78,85,86,87]) labels.xviib[c+row] = year + (row < 80 ? ' import energy flow' : ' import emissions');
}
for (const row of [63,64,65,68,69,70]) labels.xviib['F'+row] = '2010 ' + (row < 68 ? 'oil' : 'gas') + ' import cost';

function layout(table, id, names) {
  const start = Number(table.rows[0].id), transfer = id === 'xviia';
  const group = transfer && costGroups.find(g => g[0] === start);
  const title = group ? group[2] + ' · ' + table.title : titles[id][start] || table.title;
  const columns = table.columns.map((col,i) => start === 903 ? years[i] : col);
  // The import series has no 2015 balance. Map the original references before
  // dropping that year so prices and costs stay aligned with their headers.
  const skip2015 = !transfer && [49,58,63,68,104,111,118].includes(start);
  const visible = columns.map((_,i) => i).filter(i => !skip2015 || columns[i] !== '2015');
  const first = Math.min(...table.sourceRows.flatMap(r => r.formulaCells.map(k => k.charCodeAt(0))),
    ...table.rows.flatMap(r => r.cells.filter(Boolean).map(f => f.ref.charCodeAt(0))));
  const rows = table.rows.map((row,index) => {
    const num = Number(row.id);
    let label = row.label, unit = row.unit;
    if (transfer) {
      label = ({ 36: 'Energy equivalent', 62: 'N₂O', 208: 'Gas required', 214: 'New capacity',
        238: 'Pipeline losses', 353: 'Reported total' })[num] || label;
      if ([71,127,181,195].includes(num)) unit = '%';
      if (num === 136) unit = 'Mt CO₂e/TWh';
      if (num === 36) unit = 'TWh';
      if (start === 326) unit = 'INR billion';
      if (num === 353) unit = 'Mt CO₂e';
    } else {
      if ([9,15,79].includes(start)) unit = 'TWh';
      if (start === 88) unit = 'Mt CO₂e';
      if (start >= 104 && start <= 118) unit = 'INR billion';
    }
    if ([722,903].includes(start)) {
      label = ['CO₂','CH₄','N₂O'][index];
      unit = 'Mt CO₂e';
    }
    const formulaRefs = columns.map(() => null);
    const source = table.sourceRows[index];
    const refs = [...source.formulaCells, ...row.cells.filter(Boolean).map(f => f.ref)];
    for (const ref of refs) {
      const j = ref.charCodeAt(0) - first;
      names[ref] = [title,label,columns[j]].join(' · ');
      if (group) names[ref[0]+(group[1]+index)] = names[ref] + ' · INR billion per TWh';
      if (!row.cells[j]) formulaRefs[j] = ref;
    }
    const missingCells = visible.map(j => {
      if (row.cells[j] || formulaRefs[j]) return null;
      const heading = [title,label,columns[j]].join(' · ');
      const reason = start === 212
        ? 'Annual retirements and new capacity are first calculated in 2021.'
        : start === 308
          ? 'This balance has no recorded value for 2010. The series starts in 2015.'
          : 'The 2015 coal price has point and low estimates only. No high estimate was supplied.';
      return { label: heading, unavailableLabel: 'No data', formula: heading + '\n' + reason };
    });
    return { ...row, label, unit, missingCells, cells: visible.map(j => row.cells[j]),
      formulaRefs: visible.map(j => formulaRefs[j]) };
  });
  return { ...table, title, columns: visible.map(j => columns[j]), rows,
    description: skip2015 ? 'The 2015 fuel balance is unavailable, so import demand and costs cannot be calculated for that year.' : table.description };
}

function explain(key, f, refs, read, add, fmt, math) {
  if (f.includes('Dollar')) {
    const conversion = f.includes('Barrel') ? 'Barrel' : f.includes('CoalTonne') ? 'CoalTonne' : 'GasHeat';
    const unit = { Barrel: 'barrel', CoalTonne: 'tonne of coal equivalent', GasHeat: 'million BTU' }[conversion];
    add('Price in US dollars per ' + unit + ' = ' + fmt(parseFloat(f)), true);
    add('Convert dollars to INR billion, then divide by the energy per ' + unit + ' to get INR billion/TWh.');
    return fmt(parseFloat(f)) + ' * ' + fmt(read('Dollar')) + ' ÷ ' + fmt(read(conversion));
  }
  if (f.startsWith('MAX((')) add('New capacity = change ÷ 5 model years + retirements, with a minimum of zero.');
  if (f.startsWith('MAX(-')) add('Only a deficit requires imports. Reverse its sign and use zero for a surplus.');
  if (f.includes('/(1-')) add('Divide demand by the fraction remaining after losses.');
  if (f.endsWith('/D66')) add('Previous gas demand ÷ refinery lifetime gives the annual retirement allowance.');
  if (f.includes('GasVolume')) add('Fugitive emissions per million standard cubic metres = 0.002 Mt CO₂e', true);
  if (f.includes('Barrel')) add('Barrels of oil equivalent = 1,569,731', true);
  if (f.includes('OilMillion')) add('Standard capacity in million tonnes of oil equivalent = 1', true);
  if (/Carbon|Methane|Nitrous/.test(f)) add('Multiply each fuel quantity in TWh by its emissions factor and add the contributions.');
  if (f.startsWith('(') && f.includes(')/(')) add('Annual price change = price difference ÷ (2035 − 2015), or 20 years.');
  if (/^-[A-Z]\d+$/.test(f)) add('Reverse the sign to express the balance in the opposite direction.');
  if (/^[G-N](5[89]|60|6[3-5]|6[89]|70)$/.test(key)) add('Import cost = demand in TWh * price in INR billion per TWh.');
  if (f.includes('/(1-')) {
    const loss = refs.slice(1).reduce((sum,k) => sum + read(k),0);
    add('Remaining fraction = 1 − ' + fmt(loss) + ' ≈ ' + fmt(1-loss));
  }
  return math.replace(/--([\d.]+(?:e[+-]?\d+)?)/g,'− (−$1)').replace(/^-(?=\d)/,'− ');
}

function prepare(model, values) {
  const result = { ...model, explain };
  for (const [key,[value]] of Object.entries(units)) result[key] = value;
  if (model === models.xviib) {
    for (let i = 0; i < 3; i++) {
      for (const [j,c] of [...'GHIJKLM'].entries()) {
        const source = values.transfer?.[years[j+2]]?.[311+i];
        result[c+(9+i)] = (_,add) => {
          if (add && source) {
            add('From XVII.a · ' + source.label);
            for (const line of source.formula.split('\n').slice(1)) add(line,source.sourceLines.includes(line));
          } else if (add) add('The XVII.a transfer balance is unavailable.');
          return source?.value ?? NaN;
        };
      }
    }
  }
  return result;
}

export function fuelTransferPages(config) {
  // These historical percentages are standalone values in the source formulas.
  const transfer = { ...models.xviia };
  for (const ref of ['F40','G40','F44','G44','F56','G56']) transfer[ref] = String(transfer[ref]);
  const pages = projectionPages(config, { ...models, xviia: transfer }, layout, labels, prepare);
  return { ...pages, calculateTables(values, active, transferValues) {
    if (active === 'xviia') {
      const result = pages.calculateTables(values, active);
      for (const table of result.xviia) {
        const group = costGroups.find(([start]) => start === Number(table.rows[0].id));
        if (!group) continue;
        const missing = table.rows.some((row,i) => row.formulaRefs.some(ref =>
          !String(values['xviia_' + ref[0] + (group[1]+i)] ?? '').trim()));
        if (missing) table.description = 'Some unit rates are missing. The calculation uses zero for each missing rate. Hover over a cost to see the rate used.';
      }
      return result;
    }
    const tables = transferValues && pages.calculateTables(transferValues, 'xviia').xviia;
    const balance = tables?.find(t => t.rows[0].id === '308');
    const transfer = balance && Object.fromEntries(balance.columns.map((year,j) =>
      [year, Object.fromEntries(balance.rows.map(row => [row.id,row.calculations[j]]))]));
    return pages.calculateTables({ ...values, transfer }, active);
  } };
}
