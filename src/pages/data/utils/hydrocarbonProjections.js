import { presetInputs, manualSource } from './presetInputs';
import { dataSheetSource } from '../config/dataSheetConfig';
import model from '../schemas/hydrocarbonFormulas.json';
import layouts from '../schemas/formulaWorkbookLayouts.json';
import { HYDROCARBON_FIELDS, HYDROCARBON_SECTIONS } from '../config/hydrocarbonDataConfig';
import { units, calculator, evaluate, functions, rangeRefs, fmt, panelInputLine } from './powerCalculation';

// Workbook references are internal. Show the corresponding panel row and year instead.
const labels = {};
const panelInputs = new Map(HYDROCARBON_FIELDS.filter(field => !field.hidden)
  .map(field => [field.section + "_" + field.ref, field]));
for (const section of HYDROCARBON_SECTIONS) {
  const sheet = section.sheet.replace(/\s/g, "").toLowerCase();
  labels[section.id] = {};
  for (const table of section.tables) {
    for (const row of table.rows) {
      row.cells.forEach((field, i) => {
        if (field) labels[section.id][field.ref] = [table.title, row.label, table.columns[i]].filter(Boolean).join(" · ");
      });
    }
  }
  for (const table of layouts[sheet]) {
    for (const row of table.rows) {
      table.columnRefs.forEach((col, i) => {
        labels[section.id][col + row.id] = [table.title, row.label, table.columns[i]].filter(Boolean).join(" · ");
      });
    }
  }
}

// The coal consumption panel uses four metrics (D–G), not the year layout.
// Column H repeats G in workbook units and has no separate panel column.
const coalMetrics = HYDROCARBON_SECTIONS.find(s => s.id === "ib").tables.find(t => t.id === "ib-12");
for (const row of coalMetrics.rows) {
  const number = row.cells[0].ref.slice(1);
  coalMetrics.columns.forEach((metric, i) => {
    labels.ib["DEFG"[i] + number] = row.label + " · " + metric;
  });
}

const sourceNames = {
  ia: { N26: "MW to GW", O36: "MW to GW" },
  ib: { N42: "Retirement deduction · MW to GW", N145: "Retirement deduction · MW to GW",
    N61: "Annual growth", N62: "Annual growth", O64: "Utility annual growth", O65: "Captive annual growth",
    O67: "Annual growth", O68: "Annual growth" },
  ic: { N14: "MW to GW", D47: "Selected coal share", E47: "Selected gas share" },
  id: { E35: "Plant lifetime in years", E61: "Land per GW (152 hectares * 0.001)" },
  ie: {}
};

function describe(sheet, name) {
  if (name.startsWith("ib!")) return "Coal · " + describe("ib", name.slice(3));
  if (sourceNames[sheet][name]) return sourceNames[sheet][name];
  if (labels[sheet][name]) return labels[sheet][name];
  if (name.startsWith("Data")) return dataSheetSource(name);
  if (name.startsWith("Emission")) return "Constants → Combustion emission factors → " + name.slice(8,-1) + " emission factor";
  if (name.startsWith("Grid")) return "VII.a · Grid import cost";
  if (name in units) return ({
    "Unit.MW": "MW to GW", "Unit.ha": "Hectares to thousand hectares",
    "Unit.year": "Hours per year in thousands (8,766 / 1,000)",
    "Conversion.to.average.power": "TWh to average GW (1 / 8.766)",
    INRCr: "INR crore to billion", INRLac: "INR lakh to billion", INRm: "INR million to billion"
  })[name] || name.replaceAll(".", " ") + " conversion";
  if (name === "E7" || name === "E8") return "Selected trajectory";
  if (model[sheet][name] == null) return "No input provided, so the calculation uses zero";
  return "Projection year";
}

function ccsSteps(name, read) {
  const match = /^Data([I-L])(28[89]|290)$/.exec(name);
  if (!match || typeof model.ic[name] !== "string") return [];
  const [, col, row] = match;
  const target = read("DataL" + row);
  const steps = [dataSheetSource("DataL290") + " target",
    fmt(read("DataN290") * 100) + "% * " + fmt(read("DataO290")) + " GW * 1,000 = " + fmt(read("DataL290")) + " MW"];
  if (row !== "290") steps.push("2050 share · " + fmt(read("DataL290")) + " MW * " +
    (row === "289" ? "50%" : "25%") + " = " + fmt(target) + " MW");
  if (col !== "L") {
    const previous = read("Data" + String.fromCharCode(col.charCodeAt(0) - 1) + row);
    const period = { I: "2035 − 2029", J: "2040 − 2035", K: "2045 − 2040" }[col];
    steps.push("Previous capacity + annual increase * years",
      fmt(previous) + " + (" + fmt(target) + " − " + fmt(read("DataF" + row)) + ") / (2050 − 2021) * (" + period + ")");
  }
  return steps;
}

// Label fixed inputs separately from arithmetic constants and calculated results.
function fixedInputs(expression) {
  const entries = [];
  const literal = expression.match(/^(\d+(?:\.\d+)?)\*\(*(INRCr|Unit\.ha|Unit\.GW)/);
  if (literal) {
    const label = { INRCr: "Fixed cost per MW (INR crore)", "Unit.ha": "Land per GW (hectares)", "Unit.GW": "Fixed capacity (GW)" };
    entries.push(label[literal[2]] + " = " + fmt(+literal[1]));
  }
  const efficiency = expression.match(/(\d+(?:\.\d+)?)%$/);
  const deduction = expression.match(/^-(0\.\d+)\*/);
  if (deduction) entries.push("Captive consumption deduction = " + fmt(+deduction[1] * 100) + "%");
  if (efficiency) entries.push((expression.includes("+") ? "Efficiency increase" : "Starting efficiency") + " = " + efficiency[1] + "%");
  const fraction = expression.match(/\*(0\.0[34]|0\.93)$/);
  if (fraction) entries.push((fraction[1] === "0.93" ? "Fixed share" : "Operating cost as a share of capital cost") +
    " = " + fmt(+fraction[1] * 100) + "%");
  return entries;
}

function explain(sheet, ref, get, values) {
  const expression = model[sheet][ref];
  const value = get(sheet, ref);
  const percent = model[sheet].percent.includes(ref);
  const suffix = percent ? "%" : "";
  const display = percent ? value * 100 : value;
  const label = labels[sheet][ref];
  const lines = [label];
  const hiddenRates = [];
  const sourceLines = [];
  const summary = [];
  const conversions = new Set();
  function showCapacitySource(key) {
    if (sheet !== "ia") return;
    const formula = model.ia[key];
    const linked = /^(?:O36\*)?(Data[F-L]8[1-4])(?:\*O36)?$/.exec(formula);
    if (!linked) return;
    summary.push(dataSheetSource(linked[1]) + ' = ' + fmt(get(sheet, linked[1])) + ' MW');
    if (linked[1][4] > "G") {
      const dataRef = linked[1];
      const row = dataRef.slice(5);
      const base = fmt(get(sheet, "DataG" + row)) + " MW";
      const rate = get(sheet, "DataE" + row);
      const standard = fmt(get(sheet, "DataE82") * 100) + "%";
      const difference = rate - get(sheet, "DataE82");
      const adjustment = (Math.abs(difference) * 100).toFixed(2) + "%";
      const total = fmt(rate * 100) + "%";
      const steps = dataRef.charCodeAt(4) - 71;
      const year = [2025, 2029, 2035, 2040, 2045, 2050][steps];
      const factor = fmt(1 + rate);
      const mw = fmt(get(sheet, dataRef));
      if (difference !== 0) hiddenRates.push(adjustment);
      if (key !== ref) {
        conversions.add(dataSheetSource(dataRef) + " capacity at " + total + " growth\n" +
          base + " * " + factor + " raised to the power " + (steps * 5) + " ≈ " + mw + " MW\n" +
          mw + " MW ÷ 1,000 ≈ " + fmt(get(sheet, key)) + " GW");
        return;
      }
      conversions.add([
        dataSheetSource(dataRef),
        "2025 starting capacity " + base,
        "Trajectory 2 · CAGR = " + standard,
        difference === 0 ? "No adjustment · Total growth = " + total
          : (difference > 0 ? "Additional growth" : "Growth reduction") + " = " + adjustment +
            "\nTotal growth = " + standard + (difference > 0 ? " + " : " − ") + adjustment + " = " + total,
        "Growth as a decimal = " + fmt(rate * 100) + " ÷ 100 = " + fmt(rate),
        "Existing capacity = 100% = 1",
        "Growth factor = 1 + " + fmt(rate) + " = " + factor,
        steps === 1 ? "For 2025–2029, the model applies the growth factor 5 times."
          : `From 2025 to ${year}, the model applies growth ${steps} * 5 = ${steps * 5} times.`,
        (steps === 1 ? base + " * " + Array(5).fill(factor).join(" * ")
          : base + " * " + factor + " raised to the power " + (steps * 5)) + " ≈ " + mw + " MW",
        mw + " MW ÷ 1,000 ≈ " + fmt(get(sheet, key)) + " GW"
      ].join("\n"));
      return;
    }
    const capacity = fmt(get(sheet, linked[1])) + " MW";
    const source = values.sources?.[sheet + "_" + linked[1]] != null
        ? dataSheetSource(linked[1]) + " · Capacity supplied by the API"
        : dataSheetSource(linked[1]) + " · Starting capacity";
    conversions.add(source + "\n" + capacity + " ÷ 1,000 = " + fmt(get(sheet, key)) + " GW");
  }
  if (typeof expression === "number") {
    const line = "Fixed assumption = " + fmt(display) + suffix;
    lines.push(line);
    sourceLines.push(line);
  } else if (Array.isArray(expression)) {
    const supplied = values.sources?.[sheet + "_" + ref] != null;
    const line = (supplied ? "API" : "Default assumption") + " · Electricity demand from the annual energy balance = " + fmt(value);
    lines.push(line);
    if (!supplied) sourceLines.push(line);
  } else if (typeof expression === "string" && expression.includes("INDEX(")) {
    const [, range, selector] = expression.match(/INDEX\(([^,]+),ROUNDDOWN\(([^,]+)/);
    const position = evaluate(selector, name => get(sheet, name));
    const refs = rangeRefs(range);
    const lower = refs[Math.floor(position) - 1];
    const upper = refs[Math.ceil(position) - 1];
    const choice = "AssumptionsExplained · Selected trajectory = " + fmt(get(sheet, selector.includes("E7") ? "E7" : "E8"));
    lines.push(choice);
    if (lower && upper) {
      const a = fmt(get(sheet, lower));
      lines.push(describe(sheet, lower) + " = " + a);
      if (lower !== upper) {
        const b = fmt(get(sheet, upper));
        lines.push(describe(sheet, upper) + " = " + b);
        lines.push(a + " * " + fmt(1 - position % 1) + " + " + b + " * " + fmt(position % 1));
      }
    }
  } else if (typeof expression === "string") {
    showCapacitySource(ref);
    const directConversion = conversions.size > 0;
    const inputs = new Map();
    const panelRefs = new Set();
    const details = [];
    const fixed = fixedInputs(expression);
    details.push(...fixed);
    sourceLines.push(...fixed);
    if (expression.includes("3600")) details.push("Energy conversion · 1 kWh = 3,600 kJ");
    if (expression.endsWith("/5") || expression.endsWith("/5)")) details.push("Divide by 5 for the annual average.");
    const substitute = name => {
      showCapacitySource(name);
      const n = get(sheet, name);
      const [sourceSheet, key] = name.startsWith("ib!") ? ["ib", name.slice(3)] : [sheet, name];
      const direct = sourceSheet + "_" + key;
      const alias = model[sourceSheet][key];
      let field = panelInputs.get(direct) || panelInputs.get(sourceSheet + "_" + alias);
      const selection = typeof alias === "string" && alias.match(/INDEX\(([^,]+),ROUNDDOWN\(([^,]+)/);
      if (selection) {
        const [, range, selector] = selection;
        const position = evaluate(selector, input => get(sourceSheet, input));
        const choice = "AssumptionsExplained · Selected trajectory = " + fmt(get(sourceSheet, selector.includes("E7") ? "E7" : "E8"));
        if (!details.includes(choice)) {
          details.push(choice);
        }
        const refs = rangeRefs(range);
        if (Number.isInteger(position)) {
          field = panelInputs.get(sourceSheet + "_" + refs[position - 1]);
        } else if (position >= 1 && position <= refs.length) {
          const lower = get(sourceSheet, refs[Math.floor(position) - 1]);
          const upper = get(sourceSheet, refs[Math.ceil(position) - 1]);
          details.push("Weighted value = " + fmt(lower) + " * " + fmt(1 - position % 1) +
            " + " + fmt(upper) + " * " + fmt(position % 1) + " ≈ " + fmt(n));
        }
      }
      if (field) {
        const origin = (sheet === sourceSheet ? "" : "Coal · ") + describe(sourceSheet, field.ref);
        const unit = field.unit === "Workbook factor" ? "" : field.unit;
        panelRefs.add(name);
        inputs.set(name, field.allowDash && values[field.key] === "-" && expression.startsWith("SUM(")
          ? origin + " has no reported share and is excluded from the sum."
          : panelInputLine(origin, n, unit));
        return n < 0 ? "(" + fmt(n) + ")" : fmt(n);
      }
      let amount = fmt(n);
      if (model[sheet].percent.includes(name) && Number.isFinite(n)) {
        const rate = fmt(n * 100) + "%";
        amount = rate + " = " + amount;
        if (!manualSource(sourceSheet, key) && !labels[sheet][name] && typeof model[sheet][name] === "number") hiddenRates.push(rate);
      }
      if (name.startsWith("Data")) {
        if (sheet === "ic") {
          const steps = ccsSteps(name, key => get(sheet, key));
          details.push(...steps);
          if (steps.length && /28[89]$/.test(name)) hiddenRates.push(name.endsWith("289") ? "50%" : "25%");
        }
        amount += " MW";
      }
      if (sheet === "ib" && /^(N6[12]|O6[78])$/.test(name)) {
        const base = fmt(get(sheet, /[17]$/.test(name) ? "O64" : "O65") * 100) + "%";
        hiddenRates.push("1%");
        amount = base + (name.startsWith("N") ? " + 1% = " : " − 1% = ") + amount;
      }
      const line = describe(sheet, name) + " = " + amount;
      const fixedNumber = !manualSource(sourceSheet, key) && typeof alias === "number" && labels[sourceSheet][key] && !model[sourceSheet].percent.includes(key);
      if (fixedNumber || (Array.isArray(alias) && values.sources?.[direct] == null) || /^Grid/.test(name) || (sheet === "id" && name === "E35")) sourceLines.push(line);
      if (sheet === "id" && name === "E61") {
        const land = "Land per GW (hectares) = 152";
        details.push(land);
        sourceLines.push(land);
      }
      inputs.set(name, line);
      return n < 0 ? "(" + fmt(n) + ")" : fmt(n);
    };
    const expanded = expression.replace(/SUMPRODUCT\(([^,]+),([^)]+)\)/g, (_, left, right) => {
      const other = rangeRefs(right);
      return "(" + rangeRefs(left).map((name, i) => name + "*" + other[i]).join("+") + ")";
    });
    const math = expanded.replace(/(?:ib!)?[A-Za-z][\w.]*(?::[A-Z]+\d+)?/g, token => {
      if (functions[token]) return token.toLowerCase();
      if (!token.includes(":")) return substitute(token);
      return rangeRefs(token).map(substitute).join(", ");
    }).replaceAll("^", " raised to the power ");
    lines.push(...conversions, ...details);
    if (!summary.length && inputs.size > 5) summary.push(...inputs.values());
    if (!directConversion) {
      for (const [name, line] of inputs) {
        if (inputs.size <= 5 || panelRefs.has(name) || name.startsWith("Data") || sourceLines.includes(line.split("\n")[0])) lines.push(line);
      }
    }
    if (expression.startsWith("SUM(")) lines.push("Add the component values.");
    if (expression.startsWith("AVERAGE(")) lines.push("Sum the values and divide by their count.");
    if (expression.includes("SUMPRODUCT")) lines.push("Multiply each pair, then add the products.");
    if (expression.startsWith("MAX(")) lines.push("Use zero if the change is negative.");
    if (expression.startsWith("IF(")) lines.push("Use the size of the shortfall, or zero if supply covers demand.");
    if (expression.includes("^(1/")) lines.push("Growth exponent = (1 / years between projections) − 1.");
    const growth = expression.match(/^([A-Z]\d+)\*\(1\+([A-Z]\d+)\)\^(\d+)$/);
    if (growth) {
      const rate = get(sheet, growth[2]);
      const factor = fmt(1 + rate);
      lines.push("Growth as a decimal = " + fmt(rate * 100) + " ÷ 100 = " + fmt(rate),
        "Existing capacity = 100% = 1",
        "Growth factor = 1 + " + fmt(rate) + " = " + factor,
        "Apply the factor for " + growth[3] + " years.",
        fmt(get(sheet, growth[1])) + " * " + Array(+growth[3]).fill(factor).join(" * "));
    }
    if (expression.includes(")/(") && expression.includes(")*(") && !expression.includes("SUMPRODUCT")) {
      lines.push("Apply the annual change over the elapsed years.");
    }
    if (!directConversion && !growth && !inputs.has(expression)) lines.push(math);
  }
  lines.push(Number.isFinite(display) ? (percent ? fmt(value) + " * 100 ≈ " : "≈ ") + Number(display.toFixed(6)) + suffix
    : "A required input is missing or the calculation is undefined.");
  if (summary.length) summary.push(...lines.filter(line => line.includes('Retired Capacity') && line.includes(' = ')));
  return { summary, label, value: display, suffix, hiddenRates, sourceLines, formula: lines.join("\n") };
}

export function projectHydrocarbon(sheet, tables, values) {
  const inputs = { ...values.sources };
  for (const field of HYDROCARBON_FIELDS) {
    if (field.hidden || field.inputType === "text" || !(field.key in values)) continue;
    const raw = values[field.key];
    inputs[field.section + "_" + field.ref] = String(raw ?? "").trim()
      ? Number(raw) / (field.unit === "%" ? 100 : 1) : NaN;
  }
  const presets = presetInputs(sheet, model[sheet], values);
  if (sheet === "id") Object.assign(inputs, presetInputs("ib", model.ib, values).inputs);
  Object.assign(inputs, presets.inputs);
  const get = calculator(model, inputs, values.linked);
  // Only the technology total skips an explicit text dash. Direct links still require a number.
  if (sheet === "ib") {
    for (const field of HYDROCARBON_FIELDS) {
      if (!field.allowDash || values[field.key] !== "-") continue;
      const column = field.ref.replace(/\d+$/, '');
      const total = column + "108";
      const expression = model.ib[total];
      if (expression === "SUM(" + column + "104:" + column + "107)") {
        inputs["ib_" + total] = evaluate(expression, ref => ref === field.ref ? 0 : get("ib", ref));
      }
    }
  }
  return tables.map(table => ({ ...table, rows: table.rows.map(row => {
    const refs = table.id === coalMetrics.id
      ? [..."DEFG"].map(col => col + row.cells[0].ref.slice(1))
      : row.formulaRefs;
    return { ...row, calculations: refs?.map((ref, index) =>
      ref && !row.cells[index] ? presets.describe(ref, explain(sheet, ref, get, values)) : null) };
  }) }));
}
