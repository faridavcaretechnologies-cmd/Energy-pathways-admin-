import { HYDROGEN_CONFIG } from '../config/hydrogenDataConfig';
import withFormulaTables from './formulaTables';

const years = [2021, 2025, 2029, 2035, 2040, 2045, 2050];
const technologies = ['Coal reforming', 'Gas reforming', 'Electrolysis', 'Biogas'];
const prices = [
  [118, 105, 93, 81, 68, 56, 44],
  [193, 174, 156, 137, 118, 100, 81],
  [539, 490, 441, 391, 342, 293, 243],
  [309, 309, 309, 309, 309, 309, 309]
];
// Signed transport energy flows. Section XVI contributes zero in the reference scenario.
const transport = [0, 0, -0.000047053043748919884, -0.000129009819998929,
  -0.00017360779802938614, -0.00019234367734662067, -0.00009556766018404761];
const conversion = 3.6 / 121;
const linked = ['E7', ...Array.from('GHIJKLM', c => c + '15')];
export const hydrogenConfig = {
  ...HYDROGEN_CONFIG,
  fields: HYDROGEN_CONFIG.fields.concat(linked.map(ref => ({
    sheet: 'VIII', ref, source: 'VIII!' + ref, key: 'viii_' + ref
  })))
};

const fmt = n => Number.isFinite(n) ? String(Number(n.toPrecision(9))) : 'unavailable';
const sum = list => list.reduce((a, b) => a + b, 0);
const conversionLines = [
  'Hydrogen energy = 121 MJ/kg',
  '1 kWh = 3.6 MJ. One TWh contains a billion kWh.',
  '3.6 ÷ 121 ≈ ' + fmt(conversion) + ' billion kg/TWh'
];

function calculateYear(values, index) {
  const col = 'GHIJKLM'[index];
  const read = ref => String(values['viii_' + ref] ?? '').trim() ? Number(values['viii_' + ref]) : NaN;
  const selected = read('E7');
  const scenario = selected >= 1 && selected <= 4 ? selected : 4;
  const linkedDemand = read(col + 15);
  const demand = Number.isFinite(linkedDemand) ? linkedDemand : -transport[index];
  const origin = Number.isFinite(linkedDemand)
    ? ['Section VIII · linked hydrogen requirement = ' + fmt(demand) + ' TWh']
    : ['Section XII.a · transport balance = ' + fmt(transport[index]) + ' TWh',
      'Section XVI · hydrogen balance = 0 TWh',
      'Demand reverses the sign of the combined energy flows.',
      '−(' + fmt(transport[index]) + ' + 0) = ' + fmt(demand) + ' TWh'];
  const rows = {};
  function put(row, value, lines, sources = []) {
    rows[row] = { value, lines, sourceLines: sources };
  }
  put(15, demand, origin, Number.isFinite(linkedDemand) ? [] : origin.slice(0, 2));
  put(53, conversion, conversionLines, conversionLines.slice(0, 1));
  technologies.forEach((name, i) => {
    const position = 4 * scenario - 3 + i;
    const lower = Math.floor(position);
    const part = position - lower;
    const rate = read(col + (22 + lower));
    const upper = read(col + (23 + lower));
    const percent = part ? rate * (1 - part) + upper * part : rate;
    const share = percent / 100;
    const selection = 'AssumptionsExplained · Selected trajectory = ' + scenario;
    const shareLines = [selection];
    if (part) shareLines.push('Adjacent technology shares · ' + fmt(rate) + '% * ' + fmt(1 - part) +
      ' + ' + fmt(upper) + '% * ' + fmt(part) + ' = ' + fmt(percent) + '%');
    shareLines.push(name + ' share · ' + fmt(percent) + ' ÷ 100 = ' + fmt(share));
    if (percent > 100) shareLines.push('The supplied share exceeds 100%. Check the trajectory input.');
    put(39 + i, percent, shareLines, []);
    const price = prices[i][index];
    const capital = price * conversion;
    const costLines = ['Technology price = ' + price + ' INR/kg', ...conversionLines,
      price + ' * ' + fmt(conversion) + ' ≈ ' + fmt(capital) + ' INR billion/TWh'];
    const fixed = [costLines[0], conversionLines[0]];
    put(56 + i, capital, costLines, fixed);
    const operating = capital * 0.05;
    const opLines = ['Operating cost share = 5%', '5 ÷ 100 = 0.05',
      fmt(capital) + ' * 0.05 ≈ ' + fmt(operating) + ' INR billion/TWh'];
    put(63 + i, operating, [...costLines, ...opLines], [...fixed, opLines[0]]);
    const amount = demand * share;
    const allocation = [...origin, ...shareLines, 'Hydrogen requirement * technology share',
      fmt(demand) + ' * ' + fmt(share) + ' ≈ ' + fmt(amount) + ' TWh'];
    const sources = [...rows[15].sourceLines];
    put(72 + i, amount, allocation, sources);
    const efficiency = read(col + (47 + i)) / 100;
    put(78 + i, efficiency > 0 ? amount / efficiency : NaN, [...allocation,
      'Efficiency · ' + fmt(efficiency * 100) + ' ÷ 100 = ' + fmt(efficiency),
      efficiency > 0 ? 'Fuel input = ' + fmt(amount) + ' ÷ ' + fmt(efficiency) : 'A positive efficiency is required.'], sources);
    for (const [row, unitCost] of [[84, 56], [90, 63]]) {
      const unit = rows[unitCost + i];
      put(row + i, amount * unit.value, [...allocation, ...unit.lines,
        'Hydrogen in TWh * cost per TWh', fmt(amount) + ' * ' + fmt(unit.value)],
      [...sources, ...unit.sourceLines]);
    }
  });

  const coal = 0.3470967741935484, gas = 0.19894736842105262;
  const factors = ['Coal emissions factor = ' + fmt(coal) + ' Mt/TWh',
    'Gas and biogas emissions factor = ' + fmt(gas) + ' Mt/TWh'];
  const inputs = [78, 79, 81].map(n => rows[n].value);
  const emissions = inputs[0] * coal + (inputs[1] + inputs[2]) * gas;
  const emissionLines = [...factors, 'Fuel input = allocated hydrogen ÷ efficiency.',
    'Coal * coal factor + (gas + biogas) * gas factor',
    fmt(inputs[0]) + ' * ' + fmt(coal) + ' + (' + fmt(inputs[1]) + ' + ' + fmt(inputs[2]) + ') * ' + fmt(gas)];
  put(98, emissions, emissionLines, factors);
  put(107, demand, origin, rows[15].sourceLines);
  const empty = 'No source amount is recorded for this year. Its contribution is zero.';
  for (const n of [108, 109, 110, 111, 117, 118, 142]) put(n, 0, [empty]);
  put(112, demand, [...origin, 'Hydrogen plus four unreported energy flows',
    fmt(demand) + ' + 0 + 0 + 0 + 0'], rows[15].sourceLines);
  if (index === 0) put(118, conversion, ['Check this source link. It uses the cost conversion factor as power in GW.',
    ...conversionLines], conversionLines.slice(0, 1));
  for (let n = 126; n <= 131; n++) {
    const start = n % 2 ? 90 : 84;
    const costs = technologies.map((_, i) => rows[start + i].value);
    put(n, sum(costs), ['Low, point and high estimates use the same four costs.',
      'Each cost = allocated hydrogen * ' + (start === 90 ? 'operating' : 'capital') + ' cost per TWh.',
      ...technologies.map((name, i) => name + ' = ' + fmt(costs[i]) + ' INR billion'),
      costs.map(fmt).join(' + ')]);
  }
  put(140, emissions, emissionLines, factors);
  put(143, emissions, [...emissionLines, 'No methane or nitrous oxide amounts are recorded.',
    'Total = ' + fmt(emissions) + ' + 0 + 0'], factors);
  return rows;
}

export function hydrogenTables(values) {
  const results = years.map((_, i) => calculateYear(values, i));
  return Object.fromEntries(HYDROGEN_CONFIG.sections.map(section => {
    const range = section.id === 'trajectory' ? [0, 44] : [44, Infinity];
    const tables = withFormulaTables('VIII', section.tables, range);
    return [section.id, tables.map(table => {
      const title = table.title.replace(' ? ', ' · ');
      return { ...table, title, headingOnly: false, rows: table.rows.map(row => {
        if (!row.formulaRefs) return row;
        const label = row.id === '53' ? 'Hydrogen conversion' : row.label;
        const unit = row.id === '53' ? 'billion kg/TWh' : Number(row.id) >= 140 ? 'Mt CO₂e' : row.unit;
        const calculations = row.formulaRefs.map((ref, i) => {
          if (!ref) return null;
          const year = Number(table.columns[i]);
          const { value, lines, sourceLines } = results[years.indexOf(year)][row.id];
          const heading = [title, label, year].join(' · ');
          const displayValue = fmt(value);
          const result = Number.isFinite(value) ? '≈ ' + displayValue + ' ' + unit : 'A required input is missing or invalid.';
          return { label: heading, value, sourceLines, displayValue, suffix: unit === '%' ? '%' : '',
            formula: [heading, ...lines, result].join('\n') };
        });
        return { ...row, label, unit, calculations };
      }) };
    })];
  }));
}
