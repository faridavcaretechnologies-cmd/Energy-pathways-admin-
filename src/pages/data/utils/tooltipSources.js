// Prefer direct dependencies supplied by the model. Older tables also record
// named input lines alongside the arithmetic in their calculation trace.
function namedInputs(formula) {
  const inputs = [];
  for (const line of formula.split('\n')) {
    const split = line.lastIndexOf(' = ');
    if (split < 1) continue;
    const source = line.slice(0, split);
    if (/[*÷≈=]| [−+×] |^(?:Decimal conversion|Annual factor|Growth factor|Existing capacity|Supporting value|Intermediate value)/.test(source.replace(/\([^()]*\)/g, ''))) {
      if (/^[^=]+ = -?[\d.]+% = -?[\d.]+$/.test(line)) inputs.push(source);
      continue;
    }
    if (!/^(?:[+-]?[\d.,]+(?:e[+-]?\d+)?(?:%|\s[^=≈*÷]*)?|Missing input|unavailable)$/i.test(line.slice(split + 3))) continue;
    inputs.push(line);
  }
  return inputs;
}

export function shortSource(line) {
  if (line.startsWith('Fixed assumptions = ')) return 'Fixed inputs = ' + line.match(/[\d.]+/g).join(', ');
  return line.split('\n')[0]
    .replace('Fixed adjustment = *', 'Multiplier = ')
    .replace('Fixed adjustment = /', 'Divisor = ')
    .replace(/% = -?[\d.]+$/, '%')
    .replace(/ \([^()]*÷[^()]*\)/g, '')
    .replace(' = Total × split by vector', '')
    .replace(' · = · ', ' · ')
    .replace(' · = ', ' · ');
}

export function tooltipSources(calculation) {
  const { formula, preset, summary, value } = calculation;
  if (preset) return ['Direct input · ' + (formula.match(/Current value = (.*)/)?.[1] ?? preset.raw)];
  const lines = formula.split('\n');
  if (value === undefined) return lines.slice(0, 2);
  if (!Number.isFinite(value)) {
    return [lines.find(line => /missing|invalid|unavailable|requires a level|not supplied/i.test(line))
      || lines[1] || 'Required input unavailable'];
  }
  const inputs = summary?.length ? summary : namedInputs(formula);
  const unique = [...new Set(inputs.filter(Boolean).map(shortSource))];
  if (!unique.length && lines.some(line => /uses zero|contribut.*zero/i.test(line))) return ['No source amount recorded · 0'];
  if (!unique.length) return [lines.find(line => line && line !== calculation.label && !/[*÷≈=]| \+ | − /.test(line)) || calculation.label || 'Source unavailable'];
  const short = unique.slice(0, 4);
  const extra = unique.length - short.length;
  if (extra) short.push('+' + extra + (extra === 1 ? ' more source' : ' more sources'));
  return short;
}
