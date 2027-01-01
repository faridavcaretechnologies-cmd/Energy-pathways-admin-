import { GDP_YEARS, GDP_PERIODS, GROWTH_ROWS } from "../config/gdpDataConfig";

function read(values, field) {
  const raw = values[field.key];
  return String(raw ?? "").trim() ? Number(raw) : NaN;
}

const percent = value => Number(value.toFixed(6)) + "%";
const sum = numbers => numbers.reduce((total, number) => total + number, 0);

function calculation(label, value, explanation, summary) {
  return { summary, label, value, suffix: "%", formula: label + "\n" + (Number.isFinite(value)
    ? explanation + " ≈ " + percent(value)
    : "A required input is missing or invalid.") };
}

export function selectedGrowthRow(level, values) {
  const low = Math.floor(level), high = Math.ceil(level), weight = level - low;
  const label = 'Selected growth';
  return { label, description: 'AssumptionsExplained · Level ' + level, unit: '%',
    cells: GDP_PERIODS.map(() => null),
    calculations: GDP_PERIODS.map((period, i) => {
      const a = read(values, GROWTH_ROWS[low - 1].cells[i]);
      const b = read(values, GROWTH_ROWS[high - 1].cells[i]);
      const source = 'AssumptionsExplained → Growth of the Economy · Level ' + level;
      const math = weight ? percent(a) + ' * ' + (1 - weight) + ' + ' + percent(b) + ' * ' + weight : 'Use the growth rate from Level ' + low;
      return calculation(label + ' · ' + period, a * (1 - weight) + b * weight, source + '\n' + math, [source, 'Level ' + low + ' = ' + percent(a), weight && 'Level ' + high + ' = ' + percent(b)]);
    }) };
}

export function transportGrowth(scenario, values) {
  const rates = GROWTH_ROWS[scenario.number - 1].cells.map(field => read(values, field));
  const total = sum(rates);
  const periods = rates.map((rate, i) => `${GDP_YEARS[i]}–${GDP_YEARS[i + 1]}   ${percent(rate)}`);
  return calculation(scenario.label + " · Average GDP growth", total / rates.length, [
    "Each period counts equally, regardless of its length.",
    ...periods,
    `Add the ${rates.length} rates and divide by ${rates.length}.`,
    `(${rates.map(percent).join(" + ")}) ÷ ${rates.length}`,
    `= ${percent(total)} ÷ ${rates.length}`
  ].join("\n"), [scenario.label + " · GDP growth", periods.slice(0,3).join(", "), periods.slice(3).join(", ")]);
}

const biomass = [68.3, 0.3, 0.4, 5.4, 0.1];
const coal = [0.6, 0.6];
const historicalParts = {
  Q194: [21.1, 0.2, 0.2, 1], R194: [13.5, 0.1, 1.1], Q195: [0.4, 0.4],
  Q203: [82.6, 1, 5, 0.3], R203: biomass, Q204: [0.2, 0.8], R204: coal
};

function fixedShare(field, label) {
  if (field.sourceKind !== "normalized-baseline") return undefined;
  const parts = historicalParts[field.source.slice(4)] ?? (field.key.includes("_Biomass_") ? biomass : coal);
  return calculation(label, sum(parts), "Add the component shares\n" + parts.map(percent).join(" + "), [label, "Component shares · " + parts.map(percent).join(", ")]);
}

export function historyRows(area) {
  return area.rows.map(row => ({ ...row, calculations: row.cells.map(field => fixedShare(field, field.label)) }));
}

export function cookingRows(area, values, context) {
  const rows = area.rows.map(row => ({
    ...row, cells: [row.cells[0], ...row.intermediate, row.cells[1]], calculations: []
  }));
  const label = (row, index) => `${context} · ${area.area} · ${row.label} · ${GDP_YEARS[index]}`;
  const share = (row, index) => row.calculations[index]?.value ?? read(values, row.cells[index]);
  for (const row of rows) {
    row.calculations = row.cells.map((field, index) => field && fixedShare(field, label(row, index)));
  }
  GDP_YEARS.forEach((year, index) => {
    // The balancing fuel must be evaluated last, after the other six shares.
    const balance = index === 0 || area.area === "urban" ? "PNG" : "Biomass";
    for (const row of rows) {
      if (row.cells[index] || row.label === balance) continue;
      const start = share(row, 0);
      const last = GDP_YEARS.length - 1;
      const target = share(row, last);
      const previous = share(row, index - 1);
      if (start === 0 && target === 0 && previous === 0) {
        row.calculations[index] = calculation(label(row, index), 0,
          "Both the 2021 and 2050 shares are zero. The share stays at zero for " + year, [row.label + " · 2021 and 2050 = 0%"]);
        continue;
      }
      const span = GDP_YEARS[last] - GDP_YEARS[0];
      const growth = (target / start) ** (1 / span) - 1;
      // Urban Biogas uses four compounding years for every interval.
      const years = area.area === "urban" && row.label === "Biogas" ? 4 : year - GDP_YEARS[index - 1];
      const from = GDP_YEARS[index - 1];
      const factor = Number((1 + growth).toFixed(9));
      const multiplier = (1 + growth) ** years;
      row.calculations[index] = calculation(label(row, index), previous * multiplier, [
        `From ${percent(start)} in ${GDP_YEARS[0]} to ${percent(target)} in ${GDP_YEARS[last]}.`,
        `${GDP_YEARS[last]} − ${GDP_YEARS[0]} = ${span} years.`,
        `Total factor = ${percent(target)} ÷ ${percent(start)} ≈ ${Number((target / start).toFixed(9))}.`,
        `Find the factor that gives this change when multiplied together ${span} times (the ${span}th root).`,
        `Annual growth ≈ (${factor} − 1) × 100 = ${percent(growth * 100)}.`,
        year - from === years ? `${year} − ${from} = ${years} years.`
          : `Urban Biogas uses a fixed ${years} years for ${from}–${year}.`,
        `Multiply the ${from} share by ${factor} once per year for ${years} years.`,
        `${percent(previous)} × ${Number(multiplier.toFixed(9))}`
      ].join("\n"), [row.label + " · 2021 = " + percent(start), row.label + " · 2050 = " + percent(target), index > 1 && row.label + " · " + from + " = " + percent(previous)]);
    }
    const remainder = rows.find(row => row.label === balance);
    if (remainder.cells[index]) return;
    const others = rows.filter(row => row !== remainder);
    const total = sum(others.map(row => share(row, index)));
    remainder.calculations[index] = calculation(label(remainder, index), 100 - total,
      `${balance} fills the remaining share in ${year}.\n` +
      others.map(row => row.label + " " + percent(share(row, index))).join(" + ") +
      `\n100% − ${percent(total)}`, [year + " · Other fuel shares", ...[0, 3].map(i => others.slice(i, i+3).map(row => row.label + " " + percent(share(row, index))).join(", "))]);
  });
  return rows;
}
