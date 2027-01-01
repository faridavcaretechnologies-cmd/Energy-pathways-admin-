import models from '../schemas/transportFormulas.json';
import { projectionPages } from './projectionPages';

function layout(table, id, names, model) {
  const refs = table.sourceRows.flatMap(row => row.formulaCells)
    .concat(table.rows.flatMap(row => row.cells.filter(Boolean).map(field => field.ref)));
  const columns = [...new Set(refs.map(ref => ref.replace(/\d+$/, '')))].sort();
  let mode = '';
  const rows = table.rows.map(row => {
    if (row.label) mode = row.label;
    const fuel = /^(DIESEL|CNG|ELECTRIC|PETROL|LNG|LPG|FCV|ATF)$/i.test(row.unit) ? row.unit : '';
    const topic = [table.title, row.label || mode, fuel].filter(Boolean).join(' · ');
    const formulaRefs = columns.map((column, i) => {
      const ref = column + row.id;
      const year = table.columns[i];
      names[ref] = [topic, year].filter(Boolean).join(' · ');
      if (row.id === '1596') names[column + '53factor'] = year + ' fuel conversion factor';
      return !row.cells[i] && (model[ref] != null || model.external[ref]) ? ref : null;
    });
    if (!names['F' + row.id]) names['F' + row.id] = topic + ' · baseline';
    return { ...row, formulaRefs };
  });
  return { ...table, rows };
}

export function transportPages(config) {
  return projectionPages(config, models, layout, {
    xiia: { O550: 'Annual maintenance share of vehicle purchase cost', Q1423: 'Freight mode level' }
  });
}
