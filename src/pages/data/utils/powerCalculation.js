// Arithmetic shared by Section I and Section II. Only supported operations are evaluated.
export const units = {
  "Unit.MW": .001, "Unit.GW": 1, "Unit.ha": .001, "Unit.TWh": 1,
  "Unit.year": 8.766, "Preferences.Unit.Power": 1, "Preferences.Unit.Energy": 1,
  "Conversion.to.average.power": 1 / 8.766, INRCr: .01, INRLac: .0001, INRm: .001
};
const sum = items => items.reduce((a, b) => a + b, 0);
export const functions = {
  MIN: (...args) => Math.min(...args.flat()),
  MATCH: (value, range) => range.indexOf(value) < 0 ? NaN : range.indexOf(value) + 1,
  ABS: Math.abs,
  SUM: (...args) => sum(args.flat()),
  AVERAGE: (...args) => sum(args.flat()) / args.flat().length,
  SUMPRODUCT: (a, b) => sum(a.map((value, i) => value * b[i])),
  INDEX: (range, position) => range[position - 1],
  CHOOSE: (position, ...options) => options[position - 1],
  ROUNDDOWN: Math.trunc, ROUNDUP: Math.ceil, MAX: Math.max,
  MOD: (a, b) => a % b, IF: (test, yes, no) => test ? yes : no
};
const operators = {
  "=": [1, (a,b) => a === b],
  "<": [1, (a,b) => a < b], ">": [1, (a,b) => a > b],
  "+": [2, (a,b) => a+b], "-": [2, (a,b) => a-b],
  "*": [3, (a,b) => a*b], "/": [3, (a,b) => a/b], "^": [4, (a,b) => a ** b]
};

export function rangeRefs(token) {
  const [, col, row, lastCol, lastRow] = token.match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);
  const number = name => [...name].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
  const letter = n => (n > 26 ? letter(Math.floor((n - 1) / 26)) : '') + String.fromCharCode(65 + (n - 1) % 26);
  const refs = [];
  for (let r = +row; r <= +lastRow; r++) {
    for (let c = number(col); c <= number(lastCol); c++) refs.push(letter(c) + r);
  }
  return refs;
}

export function evaluate(expression, read) {
  const tokens = expression.match(/\d+(?:\.\d+)?|(?:(?:ib|bio[a-e])!)?[A-Za-z][\w.]*(?::[A-Z]+\d+)?|./g);
  let i = 0;
  function primary() {
    const token = tokens[i++];
    if (token === "-") return -primary();
    if (token === "+") return primary();
    if (token === "(") {
      const result = parse();
      if (tokens[i++] !== ")") return NaN;
      return result;
    }
    if (tokens[i] === "(") {
      i++;
      const args = [parse()];
      while (tokens[i] === ",") { i++; args.push(parse()); }
      if (tokens[i++] !== ")" || !functions[token]) return NaN;
      return functions[token](...args);
    }
    if (Number.isFinite(Number(token))) return Number(token);
    return token.includes(":") ? rangeRefs(token).map(read) : read(token);
  }
  function parse(min = 1) {
    let value = primary();
    while (tokens[i] === "%" || operators[tokens[i]]?.[0] >= min) {
      const op = tokens[i++];
      if (op === "%") value /= 100;
      else {
        const [priority, apply] = operators[op];
        value = apply(value, parse(priority + 1));
      }
    }
    return value;
  }
  const result = parse();
  return i === tokens.length ? result : NaN;
}

// Numbers are assumptions, strings are formulas.
// Source pairs hold defaults for external links when the API omits them.
export function calculator(model, inputs, linked = {}) {
  const cache = new Map();
  function get(sheet, ref) {
    if (ref in units) return units[ref];
    if (ref.startsWith("ib!")) return get("ib", ref.slice(3));
    if (/^bio[a-e]!/.test(ref)) return get(ref[3] === 'a' ? 'V.a-KD' : 'V.' + ref[3] + '-PB', ref.slice(5));
    const key = sheet + "_" + ref;
    if (cache.has(key)) return cache.get(key);
    cache.set(key, NaN);
    const cell = model[sheet][ref];
    const value = linked?.[ref] ?? inputs[key] ?? (Array.isArray(cell) ? cell[1]
      : typeof cell === "string" ? evaluate(cell, name => get(sheet, name))
      : cell ?? (/^[A-Z]+\d+$/.test(ref) ? 0 : NaN));
    cache.set(key, value);
    return value;
  }
  return get;
}

export const fmt = n => Number.isFinite(n) ? String(Number(n.toPrecision(10))) : "unavailable";

// Only formula constants supply a highlight list. Panel input values stay neutral.
export function panelInputLine(label, value, unit, sourceLines) {
  if (!Number.isFinite(value)) return label + " · Input unavailable";
  const percent = unit === "%";
  const number = fmt(percent ? value * 100 : value);
  const suffix = percent ? "%" : unit ? " " + unit : "";
  const line = label + " = " + number + suffix;
  sourceLines?.push(line);
  return percent ? line + "\nDecimal conversion = " + number + " ÷ 100 = " + fmt(value) : line;
}
