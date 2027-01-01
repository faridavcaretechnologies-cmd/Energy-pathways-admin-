import models from '../schemas/industryFormulas.json';
import { projectionPages } from './projectionPages';

function layout(table, id, names, model) {
  const refs = table.sourceRows.flatMap(r => r.formulaCells)
    .concat(table.rows.flatMap(row => row.cells.filter(Boolean).map(field => field.ref)));
  const columns = [...new Set(refs.map(ref => ref.replace(/\d+$/, '')))].sort();
  const title = table.title.replace(/Large Ind SEC\s+in the/i, 'Specific energy consumption in the')
    .replace(/^Production Levels of Industry.*/, 'Industrial production')
    .replace(/^Base Level Demand Level of Industry/, 'Base industry demand');
  const rows = table.rows.map(row => {
    const label = /^\d$/.test(row.label) ? 'Level ' + row.label : row.label;
    const topic = [title, label !== title && label].filter(Boolean).join(' · ');
    const formulaRefs = columns.map((column, i) => {
      const ref = column + row.id;
      names[ref] = [topic, table.columns[i]].filter(Boolean).join(' · ');
      return !row.cells[i] && (model[ref] != null || model.external[ref]) ? ref : null;
    });
    if (model['N' + row.id] != null) names['N' + row.id] = topic + ' · annual rate';
    if (!names['F' + row.id]) names['F' + row.id] = topic + ' · prior period';
    return { ...row, label, formulaRefs };
  });
  return { ...table, title, rows };
}

export function industryPages(config) {
  return projectionPages(config, models, layout);
}
