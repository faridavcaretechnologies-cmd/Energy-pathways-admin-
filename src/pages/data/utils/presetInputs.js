import { supportingInputs } from './supportingInputs';

// Numeric source cells that were previously rendered by the formula layouts.
// Restrict edits to audited rows, excluding conversion constants and totals.
const manual = {
  ia: /^(?:M4[6-9]|[H-N]6[0-3])$/,
  ib: /^(?:G(?:63|66|69|72)|I137)$/,
  ic: /^G3[4-7]$/,
  id: /^(?:[G-M]77|M16[2-4])$/,
  ii: /^[G-M](?:122|149)$/,
  'V.b-PB': /^(?:F(?:447|489|497)|[G-M](?:487|495))$/,
  'V.c-PB': /^(?:[F-H](?:99|109)|[FG](?:101|102|110|111|112))$/,
  'VI-KS': /^F(?:189|394|396)$/,
  'VII.b-KS': /^[F-N]164$/
};
export const manualSource = (sheet, ref) => manual[sheet]?.test(ref) || !!supportingInputs[sheet]?.[ref];

// Preserve source precision until the display percentage is applied.
export function extraInputs(sheet, cells) {
  const id = ({ 'II-ND': 'ii', 'X.a-RM': 'xa', 'X.b-RM': 'xb', 'XI-KS': 'xi', 'XII.a-ND,KS': 'xiia' })[sheet] || sheet;
  const inputs = {};
  if (manual[id] || supportingInputs[id]) for (const [ref, value] of Object.entries(cells)) {
    if (manualSource(id, ref) && String(value ?? '').trim() && Number.isFinite(Number(value))) {
      inputs['source_' + id + '_' + ref] = Number(value);
    }
  }
  return inputs;
}

// A standalone number (e.g. =58.326%) has no dependencies. Never turn
// a coefficient inside a calculation, a reference, or a year header into an input.
export function presetInputs(sheet, model, values, percentages = new Set(model.percent), refs = Object.keys(model)) {
  const inputs = {};
  const definitions = new Map();
  const supporting = supportingInputs[sheet] || {};
  const groups = new Map();
  for (const ref of new Set([...refs, ...Object.keys(supporting)])) {
    const info = supporting[ref];
    const expression = model[ref];
    const manualCell = typeof expression === 'number' && manualSource(sheet, ref);
    if (!manualCell && (!/^[A-Z]+\d+$/.test(ref) || typeof expression !== 'string' ||
        !/^[+-]?\d+(?:\.\d+)?%?$/.test(expression))) continue;
    const source = sheet + '_' + ref;
    const initial = manualCell ? values.sources?.[source] ?? values['source_' + source] ?? expression
      : parseFloat(expression) / (expression.endsWith('%') ? 100 : 1);
    const key = 'preset_' + sheet + '_' + ref;
    const percent = info ? info.unit === '%' : percentages.has(ref);
    const scale = percent ? 100 : 1;
    const raw = values[key] ?? String(Number((initial * scale).toPrecision(15)));
    const value = values[key] == null ? initial : String(raw).trim() ? Number(raw) / scale : NaN;
    inputs[sheet + '_' + ref] = value;
    const field = { key, ref, raw, unit: percent ? '%' : '', ...info };
    if (info?.anchor) {
      if (!groups.has(info.anchor)) groups.set(info.anchor, []);
      groups.get(info.anchor).push(field);
    } else definitions.set(ref, field);
  }
  function describe(ref, result) {
    if (groups.has(ref) && result) result = { ...result, supporting: groups.get(ref) };
    const field = definitions.get(ref);
    if (!field || !result) return result;
    const label = result.label || 'Independent input';
    const line = 'Direct input. Changing another year does not update this value.';
    const amount = field.raw + (field.unit === '%' ? '%' : ' ' + field.unit);
    const conversion = field.unit === '%' && Number.isFinite(inputs[sheet + '_' + ref])
      ? '\n' + field.raw + ' ÷ 100 = ' + Number(inputs[sheet + '_' + ref].toPrecision(12)) : '';
    return { ...result, preset: { ...field, label }, sourceLines: [], hiddenRates: [],
      formula: [label, line, 'Current value = ' + amount + conversion].join('\n') };
  }
  return { inputs, describe };
}
