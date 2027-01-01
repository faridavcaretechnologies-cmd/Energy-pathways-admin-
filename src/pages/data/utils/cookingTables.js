import models from '../schemas/cookingFormulas.json';
import { projectionPages } from './projectionPages';

const fuels = ['LPG','PNG','Electricity','Kerosene','Coal','Biogas','Improved biomass','Traditional biomass'];
const number = col => [...col].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
const letter = n => (n > 26 ? letter(Math.floor((n - 1) / 26)) : '') + String.fromCharCode(65 + (n - 1) % 26);
const column = ref => ref.replace(/\d+$/, '');

function layout(table, id, names, model) {
  const start = Number(table.rows[0].id);
  const refs = table.sourceRows.flatMap(r => r.formulaCells)
    .concat(table.rows.flatMap(r => r.cells.filter(Boolean).map(field => field.ref)));
  const cols = [...new Set(refs.map(column))].sort((a,b) => number(a) - number(b));
  const columns = ({
    243: ['Assumption'],
    258: ['Point cost','Low cost','Rate','Lifetime (years)','Annual high','Annual point','Annual low'],
    652: ['Period index']
  })[start] || table.columns;
  let title = ({
    521: 'Urban fuel demand in TWh',
    530: 'Rural fuel demand in TWh',
    237: 'Annual useful energy per household',
    243: 'Cookstove lifetime and efficiency',
    258: 'Connection costs per cookstove · INR billion',
    652: 'Coal projection reference'
  })[start] || table.title;
  if (start >= 168 && start <= 217) title = 'Cooking efficiency · ' + title;
  if (start >= 275 && start <= 451) {
    const group = [271,294,317,340,363,387,410,433].filter(n => n <= start).length - 1;
    title = fuels[group] + ' · ' + title;
  }
  if (start >= 561 && start < 751 && title.startsWith('Total')) {
    const group = [561,584,607,630,654,678,702,727].filter(n => n <= start).length - 1;
    title = fuels[group] + ' · ' + title;
  }
  const rows = table.rows.map(row => {
    let label = row.label.replace(/^\d+\.\d+E-\d+ · /,'').replace(/ · (?:\d+\.\d+E-\d+|Level 0)$/,'');
    let unit = row.unit;
    if (start === 243) unit = row.id === '251' ? '%' : 'Years';
    if (start === 258) {
      unit = '';
      names['D' + row.id] = label + ' · high connection cost';
    }
    if (start === 652) label = 'Reference position';
    if (start >= 168 && start <= 217) label = label.replace(/ · %$/, '');
    const formulaRefs = cols.map((c, i) => {
      const ref = c + row.id;
      names[ref] = [title, label, columns[i]].filter(Boolean).join(' · ');
      return !row.cells[i] && (model[ref] != null || model.external[ref] || model.cycles[ref] || ref === 'K652') ? ref : null;
    });
    return { ...row, label, unit, formulaRefs };
  });
  return { ...table, title, columns, rows };
}

// The replacement cohort depends on the lifetime currently supplied by the panel.
function replacement([end, start, life, base, change, history, clamp]) {
  return (read, add, names, fmt) => {
    const years = read(end) - read(start), duration = read(life);
    if (!Number.isInteger(duration) || duration <= 0) {
      add?.('A positive whole number of years is required for the cookstove lifetime.');
      return NaN;
    }
    const initial = years <= duration;
    const prior = initial ? base : letter(number(column(end)) - duration) + history;
    const amount = read(prior), switching = read(change);
    const due = initial ? amount / duration : amount;
    const total = due + switching;
    const result = clamp ? Math.max(0, total) : total;
    if (add) {
      add(names[life] + ' = ' + duration + ' years');
      add('Elapsed years = ' + read(end) + ' − ' + read(start) + ' = ' + years);
      if (initial) add('Annual replacements = starting quantity ÷ lifetime = ' + fmt(amount) + ' ÷ ' + duration);
      else if (history === 431) add('No switching volume is recorded for ' + (read(end) - duration) + '. Replacements = 0');
      else add('Replacements use ' + names[prior] + ' = ' + fmt(amount));
      add('Replacements + current fuel switching');
      if (clamp && total < 0) add('Negative totals count as zero.');
      add(fmt(due) + ' + (' + fmt(switching) + ') = ' + fmt(total) + ' million');
      if (result !== total) add('Result = ' + fmt(result) + ' million');
    }
    return result;
  };
}

function prepare(model) {
  const formulas = { ...model, K652: number('K') };
  for (const [ref, args] of Object.entries(model.cycles)) formulas[ref] = replacement(args);
  for (const [ref, f] of Object.entries(model)) {
    if (typeof f !== 'string' || !f.startsWith('IF(')) continue;
    const [a,b,c] = f.match(/[A-Z]+\d+/g);
    if (f.includes('^0.2')) {
      const [, previous, end, start] = f.match(/[A-Z]+\d+/g);
      formulas[ref] = (read, add, names, fmt) => {
        const prior = read(previous);
        if (!Number.isFinite(prior)) {
          if (add) add('The previous stock is unavailable.');
          return NaN;
        }
        if (prior <= 0) {
          if (add) add(names[previous] + ' is zero or negative. The projection stays at zero.');
          return 0;
        }
        const ratio = read(end) / read(start), factor = ratio ** 0.2;
        if (add) {
          add(names[start] + ' = ' + fmt(read(start)));
          add(names[end] + ' = ' + fmt(read(end)));
          add('End ÷ start = ' + fmt(ratio));
          add('The factor that produces this ratio over five equal steps is ' + fmt(factor) + '.');
          add(names[previous] + ' = ' + fmt(prior));
          add(fmt(prior) + ' * ' + fmt(factor) + ' ≈ ' + fmt(prior * factor) + ' million');
        }
        return prior * factor;
      };
    } else {
      const divide = f.includes('/');
      formulas[ref] = (read, add, names, fmt) => {
        const total = divide ? read(a) / read(b) + read(c) : read(a) - read(b);
        if (add) {
          for (const key of divide ? [a,b,c] : [a,b]) add(names[key] + ' = ' + fmt(read(key)));
          add(divide ? 'Previous stock ÷ lifetime + fuel switching' : 'Current stock − previous stock');
          add(fmt(read(a)) + (divide ? ' ÷ ' + fmt(read(b)) + ' + ' + fmt(read(c)) : ' − ' + fmt(read(b))) + ' ≈ ' + fmt(total));
          if (total < 0) add('Negative totals count as zero.');
        }
        return Number.isFinite(total) ? Math.max(0,total) : NaN;
      };
    }
  }
  return formulas;
}

export function cookingPages(config) {
  return projectionPages(config, models, layout, { xiiia: {
    C237: 'Urban daily energy per household', C238: 'Rural daily energy per household'
  } }, prepare);
}
