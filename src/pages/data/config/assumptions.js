import { createContext } from 'react';
import schema from '../schemas/assumptionsExplained.json';

export const ASSUMPTIONS = 'AssumptionsExplained';
export const ScenarioContext = createContext(null);
export const { rows, pathways } = schema;
// The commercial selectors can be zero even though INDEX needs a level from 1 to 4.
const defaultPathway = pathways.findIndex(path => path.name === 'Default');
export const commercialDefaults = Object.fromEntries(rows
  .filter(row => ['E44', 'E45'].includes(row.ref))
  .map(row => [row.ref, row.levels[defaultPathway]]));

export const scenarioFields = rows.map(({ ref, title }) => ({
  key: ref, ref, source: ASSUMPTIONS + '!' + ref, label: title
}));

const normalize = source => source.replace(/\s/g, '').toLowerCase();
const references = new Map(rows.flatMap(row => row.targets.map(t => [normalize(t), row.ref])));

export function selections(api, draft) {
  const result = {};
  for (const { ref, limit } of rows) {
    const level = Number(draft[ref] ?? api?.[ref]);
    if (level >= 1 && level <= limit) result[ref] = level;
  }
  return result;
}

// Override only selector references, never another sheet's cell with the same address.
export function applyScenarios(values, fields, choices, sheet) {
  if (!choices) return values;
  const overrides = {};
  for (const field of fields) {
    // The passenger infrastructure table selects DFC shares using the freight mode.
    const source = field.key === 'xiia_Q1423' ? 'XII.b-ND!E9' : field.source;
    const ref = source && references.get(normalize(source));
    if (ref && choices[ref]) overrides[field.key] = String(choices[ref]);
  }
  // Bioenergy also reads other tabs' scenario selectors for linked fuel flows.
  if (/^V\./.test(sheet)) {
    for (const { ref, targets } of rows) {
      if (!choices[ref]) continue;
      for (const target of targets) {
        if (target.startsWith('V.')) overrides[target.replace('!', '_')] = String(choices[ref]);
      }
    }
  }
  return Object.keys(overrides).length ? { ...values, ...overrides } : values;
}

export function hydrocarbonSources(sources, choices) {
  const result = { ...sources };
  for (const [index, sheet] of ['I.a-KS', 'I.b-KS', 'I.c-KS'].entries()) {
    for (const cell of ['E7', 'E8']) {
      const ref = references.get(normalize(sheet + '!' + cell));
      if (ref && choices?.[ref]) result[['ia','ib','ic'][index] + '_' + cell] = choices[ref];
    }
  }
  return result;
}
