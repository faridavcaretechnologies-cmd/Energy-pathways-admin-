import { GDP_YEARS, INDUSTRY_TABLES } from "../config/gdpDataConfig";

const textileComponents = [40616, 28257, 8039, 8139, 3497, 27577, 21486, 5788, 9505, 12008, 146892, 2597];

function numeric(value) {
  return String(value ?? "").trim() ? Number(value) : NaN;
}

export function industryProjections(scenario, values) {
  const table = INDUSTRY_TABLES[scenario.id];
  const prefix = `ind_l${scenario.number}_`;
  const rates = Object.fromEntries(table.rates.map(({ cells: [field] }) => [
    field.key.slice(prefix.length + 5), numeric(values[field.key]) / 100
  ]));
  return table.baselines.map(({ label: industry, unit, cells: [baseline] }) => {
    const id = baseline.key.slice(prefix.length, -5);
    if (id === "paper") return [];
    const heading = `Level ${scenario.number} · ${industry}`;
    const results = [];
    let base = numeric(values[baseline.key]);
    if (id === "textile") {
      const tonnes = textileComponents.reduce((sum, value) => sum + value, 0);
      base = tonnes / 1000000;
      results[0] = { value: base, summary: ['2021 textile production · 12 inputs = ' + tonnes + ' tonnes'], formula: [
        `${heading} · 2021`,
        "Add the 12 production figures in tonnes, then convert to million tonnes.",
        `${textileComponents.join(" + ")} = ${tonnes} tonnes`,
        `${tonnes} ÷ 1,000,000 = ${base} MT`
      ].join("\n") };
    }
    GDP_YEARS.forEach((label, index) => {
      if (!index) return;
      const year = Number(label);
      const previous = id === "aluminium" ? index - 1 : 0;
      let value = previous ? results[previous].value : base;
      const startYear = GDP_YEARS[previous];
      const start = Number(value.toFixed(6));
      const steps = [`${heading} · ${year}`, `Start with ${start} ${unit} in ${startYear}.`];
      steps.push("GDP → Industry → Annual growth assumptions → Level " + scenario.number + " · " + industry);
      const summary = [heading + ' · ' + startYear + ' = ' + start + ' ' + unit];
      let substitution = String(start);
      let from = Number(startYear);
      if (id === "cement" && year === 2029) {
        steps.push("Both 2025 and 2029 use the same four years of growth.");
      }
      function compound(rate, years, halve = false) {
        const growth = halve ? rate / 2 : rate;
        const percent = Number((growth * 100).toPrecision(12));
        const multiplier = (1 + growth) ** years;
        summary.push('Annual growth assumptions · ' + from + '–' + (from + years) + ' = ' + percent + '%');
        value *= multiplier;
        if (halve) steps.push(`After 2030, halve the annual rate to ${percent}%.`);
        const annual = Number((1 + growth).toFixed(9));
        const period = Number(multiplier.toFixed(9));
        const product = years <= 5
          ? Array(years).fill(annual).join(" * ")
          : `${annual} * … * ${annual} (${years} factors)`;
        steps.push(`${from}–${from + years} · ${years} years`,
          `Annual growth of ${percent}% as a decimal = ${percent} ÷ 100 = ${Number(growth.toFixed(9))}.`,
          `1 represents 100% of the previous year's value.`,
          `Annual factor = 1 ${growth < 0 ? "−" : "+"} ${Math.abs(Number(growth.toFixed(9)))} = ${annual}`,
          `${product} ≈ ${period}`);
        substitution += ` * ${period}`;
        from += years;
      }
      if (id === "cement") {
        // Excel fixes the pre-2030 exponent to the 2025 minus 2021 interval.
        compound(rates.cement, year < 2030 ? 4 : 9);
        if (year >= 2030) compound(rates.cement, year - 2030, true);
      } else if (id === "steel") {
        compound(rates.steel_early, Math.min(year, 2031) - 2021);
        if (year > 2031) compound(rates.steel_middle, Math.min(year, 2040) - 2031);
        if (year > 2040) compound(rates.steel_late, year - 2040);
      } else {
        compound(rates[id], year - Number(GDP_YEARS[previous]));
      }
      steps.push(`${substitution} ≈ ${Number(value.toFixed(6))} ${unit}`);
      results[index] = {
        value, summary,
        formula: Number.isFinite(value) ? steps.join("\n")
          : `${heading} · ${year}\nCheck the ${startYear} value and annual growth rates for this level.`
      };
    });
    return results;
  });
}
