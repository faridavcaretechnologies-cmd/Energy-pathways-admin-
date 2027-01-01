import models from '../schemas/buildingFormulas.json';
import { projectionPages } from './projectionPages';

const col = r => r.replace(/\d+$/, '');
const number = c => [...c].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
const letter = n => (n > 26 ? letter(Math.floor((n - 1) / 26)) : '') + String.fromCharCode(65 + (n - 1) % 26);
const periods = ['2021','2025','2029','2035','2040','2045','2050'];

function layout(table, id, names) {
  const model = models[id];
  const start = Number(table.rows[0].id);
  const refs = table.sourceRows.flatMap(r => r.formulaCells).concat(
    table.rows.flatMap(r => r.cells.filter(Boolean).map(field => field.ref)));
  const original = [...new Set(refs.map(col))].sort((a,b) => number(a) - number(b));
  const headers = Object.fromEntries(original.map((c,i) => [c, table.columns[i]]));
  let title = table.title;
  let columns = original;
  if (id === 'xa') {
    title = ({
      20: 'Urban residential floor space by building type',
      37: 'Smart building measures in new residential buildings',
      59: 'Efficient lighting share', 217: 'Outdoor temperature before temperature rise',
      225: 'Outdoor temperature after temperature rise', 479: 'Lighting costs', 489: 'Appliance costs',
      810: 'Kerosene combustion emissions'
    })[start] || title;
    const labels = {
      287: ['High rise','Horizontal','Affordable','Semi-pucca','Pucca'],
      312: ['Horizontal','Affordable','Kaccha','Semi-pucca','Pucca'],
      322: ['Affordable','High rise','Horizontal','Kaccha','Semi-pucca','Pucca'],
      642: ['Affordable','High rise','Horizontal','Affordable','Kaccha','Semi-pucca','Pucca'],
      479: ['INR billion','GW','Hours','TWh','INR billion/TWh','INR billion/TWh'],
      489: ['INR billion','GW','Hours','Years','TWh','INR billion/TWh']
    }[start];
    if (labels) original.forEach((c,i) => { headers[c] = labels[i]; });
  }
  if (id === 'xb') {
    const extend = (from, count, header) => {
      const added = Array.from({length: count}, (_,i) => letter(from + i));
      added.forEach((c,i) => { headers[c] = header(i); });
      columns = [...new Set([...original, ...added])].sort((a,b) => number(a) - number(b));
    };
    // Commercial intensity blocks use three bands per end use, not calendar years.
    if ([46,63,80,97].includes(start)) {
      title = ['Establishment','Establishment with building code','Own account','Base case'][[46,63,80,97].indexOf(start)] + ' · Energy intensity';
      extend(4, start === 97 ? 27 : 36, i => {
        const group = Math.floor(i / 9);
        const level = start === 97 ? ['Establishment','Own account','With code'][group] : 'Level ' + (group + 1);
        return level + ' · ' + ['HVAC','Lighting','Other'][Math.floor(i / 3) % 3] + ' · ' + ['Low','Medium','High'][i % 3];
      });
    }
    const annual = start === 150 || start === 165 ? 19 : start === 307 ? 11 :
      start >= 350 && start <= 415 ? 13 :
      (start >= 181 && start <= 211) || (start >= 428 && start <= 551) || (start >= 571 && start <= 607) ? 12 : 0;
    if (annual) {
      original.filter(c => number(c) < annual).forEach((c,i) => { headers[c] = start <= 165 ? 'Share' : 'Reference ' + (i + 1); });
      extend(annual, 30, i => String(2021 + i));
    }
    if ([291,627,641,644].includes(start)) extend(9, 7, i => periods[i]);
    if (start === 284) extend(6, 9, i => ['Wattage','Hours','Improvement'][i % 3] + ' · ' + (1 + Math.floor(i / 3)));
    if (start === 276) Object.assign(headers, { F: 'Percentage', H: 'Base case' });
  }
  const rows = table.rows.map((row, i) => {
    let label = row.label.replace(/ · -?\d+\.\d+(?:E-?\d+)?$/i, '');
    if (id === 'xb' && start === 27) label = ['Low','Medium','High'][Math.floor(i / 5)] + ' · ' + label.split(' · ').pop();
    const cells = columns.map(c => row.cells[original.indexOf(c)] || null);
    const formulaRefs = columns.map((c,j) => {
      const r = c + row.id;
      names[r] = [title, label || 'Item ' + (i + 1), headers[c]].filter(Boolean).join(' · ');
      return !cells[j] && (model[r] != null || model.external[r]) ? r : null;
    });
    const unit = id === 'xb' && [46,63,80,97].includes(start) ? "TWh/'000 ha" : row.unit;
    return { ...row, label, unit, cells, formulaRefs };
  });
  return { ...table, title, columns: columns.map(c => headers[c]), rows };
}

export function buildingPages(config) {
  return projectionPages(config, models, layout);
}
