// Group source cells outside the year columns with a result in their owning table.
// No anchor means the source already has its own position in the table.
export const supportingInputs = {};
function add(sheet, anchor, ref, label, unit = '%', growth = false) {
  const fields = supportingInputs[sheet] ??= {};
  fields[ref] = { anchor, label, unit, growth };
}

add('ib', 'I64', 'O64', 'Utility annual growth', '%', true);
add('ib', 'I64', 'O65', 'Captive annual growth', '%', true);
add('V.b-PB', 'G440', 'G134', '2021 sugar consumption per person', 'kg');
for (const [ref, year] of Object.entries({ P63: 2016, S63: 2021, T63: 2025 })) {
  add('VI-KS', 'G34', ref, year + ' reference capacity', 'MW');
}

['High rise', 'Horizontal development', 'Affordable housing'].forEach((type, i) => {
  add('xa', 'M522', 'M' + (29 + i), type + ' · 2050 share');
  add('xa', 'H541', 'D' + (274 + i), type + ' · floor space index', '');
});
add('xa', 'H518', 'B362', 'Hot water temperature', '°C');
add('xa', 'G735', 'B365', 'Water heater efficiency');
add('xb', 'I635', 'B302', 'Water heater efficiency');
for (const ref of ['N291', 'O291']) add('xb', null, ref, 'Commercial water use', 'litres/day/person');
for (const [start, type] of [[32, 'Medium'], [37, 'High']]) {
  for (const [i, level] of [...'ABCD'].entries()) {
    add('xb', 'E20', 'G' + (start + i), type + ' · ' + level + ' · 2021 penetration');
    add('xb', 'E20', 'AJ' + (start + i), type + ' · ' + level + ' · 2050 penetration');
  }
}
for (const [row, level] of [[114, 'Level 1'], [115, 'Level 2'], [116, 'Level 3'], [117, 'Level 4'], [118, 'Selected']]) {
  add('xb', 'M181', 'G' + row, 'Smart buildings · ' + level + ' · 2021');
  if (row !== 118) add('xb', 'M181', 'AJ' + row, 'Smart buildings · ' + level + ' · 2050');
}

for (const start of [22, 40, 58, 76, 94, 112, 130, 148]) {
  for (let i = 0; i < 4; i++) {
    add('xi', 'H' + start, 'N' + (start + i), 'Level ' + (i + 1) + ' · annual rate', '%', true);
  }
}
add('xi', 'F385', 'F220', 'Cement · specific energy consumption reduction');
add('xi', 'F706', 'F230', 'Iron and steel · specific energy consumption reduction');
add('xiia', 'G552', 'O550', 'Annual maintenance share of vehicle purchase cost');
// The scenario blocks to the right of the road table have their own row labels.
// After 2016–17, levels 2–4 are calculated from level 1.
for (const [start, mode] of [[1419, 'Dedicated freight corridor'], [1425, 'High-speed rail']]) {
  for (let level = 1; level <= 4; level++) {
    const columns = level === 1 ? 'RSTUVWXY' : 'RS';
    for (const [i, column] of [...columns].entries()) {
      const period = (2011 + i * 5) + '–' + (12 + i * 5);
      add('xiia', 'G1430', column + (start + level - 1), mode + ' · Level ' + level + ' · ' + period);
    }
  }
}
