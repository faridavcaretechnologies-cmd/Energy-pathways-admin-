// Read-only workbook audit exports. Never copy cached formula values into the UI.
const fs = require('fs');
const path = require('path');
const os = require('os');
const col = ref => ref.replace(/\d+$/, '');
const number = ref => col(ref).split('').reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
const clean = value => String(value ?? '').replace(/System.Xml.XmlElement/g, '').trim();
const result = {};
for (const name of ['gdp','i','ii','iii','iv','v','vi-viii']) {
  const parsed = JSON.parse(fs.readFileSync(path.join(os.tmpdir(), `energy-section-${name}-audit.json`), 'utf8').replace(/^\uFEFF/, ''));
  for (const sheet of [].concat(parsed)) {
    if (sheet.sheet === 'IV.b') continue;
    const byRow = new Map();
    for (const c of sheet.cells) { if (!byRow.has(c.row)) byRow.set(c.row, []); byRow.get(c.row).push(c); }
    let headings = {}, title = '', unit = '', pending = null;
    const tables = [];
    const finish = () => { if (pending?.rows.some(r => r.formulas.length)) tables.push(pending); pending = null; };
    for (let r = 1; r <= Math.max(...byRow.keys()); r++) {
      const cells = byRow.get(r) || [];
      const years = cells.filter(c => number(c.ref) >= 6 && number(c.ref) <= (sheet.sheet === 'GDP' ? 14 : 13) && /^(19|20)\d{2}(?:\s*[-–]\s*\d{2,4})?$/.test(clean(c.value)));
      if (years.length >= 3) { finish(); headings = Object.fromEntries(years.map(c => [col(c.ref), clean(c.value)])); continue; }
      const data = cells.filter(c => number(c.ref) >= 6 && number(c.ref) <= (sheet.sheet === 'GDP' ? 14 : 13) && c.type !== 's' && c.type !== 'str' && (c.hasFormula || (clean(c.value) !== '' && Number.isFinite(Number(c.value)))));
      if (!data.length) {
        finish();
        const label = cells.find(c => number(c.ref) <= 4 && /[a-z]/i.test(clean(c.value)) && clean(c.value).length >= 3 && !/^Notes$|^Description$|^Trajectory$|^Fuel$/.test(clean(c.value)));
        if (label) { title = clean(label.value); unit = ''; }
        const u = cells.find(c => number(c.ref) >= 6 && (c.type === 'str' || c.type === 's') && clean(c.value).length < 40);
        if (u) unit = clean(u.value);
        continue;
      }
      if (!pending) pending = { title: title || sheet.sheet, startRow: r, columns: [], columnRefs: [], rows: [] };
      for (const c of data) if (!pending.columnRefs.includes(col(c.ref))) pending.columnRefs.push(col(c.ref));
      const labels = cells.filter(c => number(c.ref) >= 3 && number(c.ref) <= 4).map(c => clean(c.value)).filter(Boolean);
      const label = labels.filter(v => v.length < 100).join(' · ') || `Row ${r}`;
      const rowUnit = cells.find(c => ['E', 'F'].includes(col(c.ref)) && (c.type === 's' || c.type === 'str') && clean(c.value).length < 35);
      pending.rows.push({ id: String(r), label: /^\d$/.test(label) ? `Trajectory ${label}` : label, unit: rowUnit ? clean(rowUnit.value) : unit,
        refs: data.map(c => c.ref), formulas: data.filter(c => c.hasFormula).map(c => c.ref) });
      pending.headings = { ...headings };
    }
    finish();
    result[sheet.sheet.replace(/\s/g, '').toLowerCase()] = tables.map(t => {
      t.columnRefs.sort((a,b) => number(a)-number(b));
      t.columns = t.columnRefs.map(c => t.headings[c] || c);
      delete t.headings;
      return t;
    });
  }
}
fs.writeFileSync('src/pages/data/formulaWorkbookLayouts.json', JSON.stringify(result, null, 2) + '\n');
console.log(Object.entries(result).map(([s,t]) => `${s}: ${t.length} tables`).join('\n'));
