import defaults from '../schemas/sharedDefaults.json';
import { fmt } from './powerCalculation';

export const settings = {
  'Global assumptions': defaults.global,
  Constants: { ...defaults.constants, K11: '140 to 11,700', K12: '6,500 to 9,200' },
  Preferences: defaults.preferences
};
export const columns = [...'DEFGHIJK'];
export const years = [2015, 2021, 2025, 2029, 2035, 2040, 2045, 2050];
export const populationLabels = ['Population', 'Urbanization', 'Household size', 'Urban population',
  'Rural population', 'Urban households', 'Rural households'];
export const fuels = ['Coal', 'Petroleum products', 'Natural gas'];
export const unitOptions = {
  C3: ['Energy', 'joules', { TWh: 3.6e15, GWh: 3.6e12, MWh: 3.6e9, PJ: 1e15 }],
  C5: ['Power', 'watts', { GW: 1e9, MW: 1e6, kW: 1000 }],
  C7: ['Area', 'square metres', { "'000 ha": 1e7, ha: 10000, 'km²': 1e6 }],
  C9: ['Money', 'rupees', { 'INR Billion': 1e9, 'INR crore': 1e7, 'INR million': 1e6 }]
};

export function globalLabel(ref) {
  const [, col, row] = ref.match(/^Global([A-Z])(\d+)$/);
  return 'Global assumptions → Population and households → ' + populationLabels[row - 12] + ' · ' + years[columns.indexOf(col)];
}

export function globalResults(values) {
  const output = {};
  for (const c of columns) {
    const pop = values[c + 12], share = values[c + 13], size = values[c + 14];
    const urban = pop * share;
    output[c + 15] = { value: urban, summary: ['Population = ' + fmt(pop), 'Urban share = ' + fmt(share * 100) + '%'], formula: 'Population * urban share\n' + fmt(pop) + ' * ' + fmt(share) };
    output[c + 16] = { value: pop - urban, summary: ['Population = ' + fmt(pop), 'Urban population = ' + fmt(urban)], formula: 'Population − urban population\n' + fmt(pop) + ' − ' + fmt(urban) };
    for (const n of [15, 16]) {
      const count = output[c + n].value;
      output[c + (n + 2)] = { value: count / size, summary: [populationLabels[n - 12] + ' = ' + fmt(count), 'Household size = ' + fmt(size)], formula: populationLabels[n - 12] + ' ÷ household size\n' + fmt(count) + ' ÷ ' + fmt(size) };
    }
  }
  return output;
}

// Fuel-specific carbon factors and the inventory ratios used for methane and nitrous oxide.
export function emissionResults(values) {
  return [[1.614, 4.65, 13.56, 2.77, 96935], [3.102, 11.63, 4.28, 4.19, 72193],
    [0.0021, 38 / 3600, 5.49, 0.4, 57516]].map(([carbon, energy, methane, oxide, total]) => {
    const co2 = carbon / energy;
    return [{ value: co2, summary: ['CO₂ per fuel unit = ' + carbon, 'TWh per fuel unit = ' + fmt(energy)], formula: 'CO₂ per fuel unit ÷ TWh per fuel unit\n' + carbon + ' ÷ ' + fmt(energy) },
      ...[methane, oxide].map((gas, i) => {
        const potential = values['K' + (i + 9)];
        return { value: gas / total * co2 * potential, summary: ['Gas inventory = ' + gas, 'Total inventory = ' + total, 'CO₂ factor = ' + fmt(co2), 'Warming potential = ' + potential], formula: 'Inventory ratio * CO₂ factor * warming potential\n(' +
          gas + ' ÷ ' + total + ') * ' + fmt(co2) + ' * ' + fmt(potential) };
      })];
  });
}

export function sharedValues(global, constants, data) {
  const values = {};
  if (global) {
    for (const c of columns) for (const row of [12, 13, 14]) values['Global' + c + row] = global[c + row];
    for (const [key, cell] of Object.entries(globalResults(global))) values['Global' + key] = cell.value;
  }
  if (constants) emissionResults(constants).forEach((row, i) => row.forEach((cell, j) => {
    values['Emission' + ['CO2','CH4','N2O'][j] + (3 + i)] = cell.value;
  }));
  for (const [key, value] of Object.entries(data)) values['Data' + key] = value;
  return values;
}

export function preferredValue(value, unit, preferences) {
  if (!Number.isFinite(value) || !unit) return '';
  for (const [key, [, , choices]] of Object.entries(unitOptions)) {
    const target = preferences[key];
    const source = Object.keys(choices).find(name => name.toLowerCase() === unit.toLowerCase());
    if (source && target !== source && Object.hasOwn(choices, target)) {
      const ratio = choices[source] / choices[target];
      return 'Preferences · ' + fmt(value) + ' ' + unit + ' * ' + fmt(ratio) + ' ≈ ' + fmt(value * ratio) + ' ' + target;
    }
  }
  return '';
}

export { draftKey, readDraft } from './drafts';
export function percentField(key) {
  return /^[D-K](13|26)$/.test(key) || /^[DFH](36|3[89]|[4-7]\d|8[0-3])$/.test(key);
}
export function inputFields(sheet) {
  return Object.entries(settings[sheet]).map(([key, value]) => ({
    key, source: sheet + '!' + key, inputType: typeof value === 'string' ? 'text' : 'number',
    unit: sheet === 'Global assumptions' && percentField(key) ? '%' : ''
  }));
}

export function settingsValues(sheet, api, changes) {
  return Object.fromEntries(inputFields(sheet).map(field => {
    const key = field.key;
    const original = settings[sheet][key];
    const raw = changes[key] ?? api?.[key];
    return [key, raw == null || raw === '' ? original : field.inputType === 'text' ? raw : Number(raw) / (field.unit ? 100 : 1)];
  }));
}
