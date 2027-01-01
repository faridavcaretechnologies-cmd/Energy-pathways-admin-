import SheetLoadedBadge from '../components/SheetLoadedBadge';
import { useMemo } from 'react';
import Table from '../components/WorkbookInputTable';
import useSheetInputs from '../hooks/useSheetInputs';
import useInputDraft from '../hooks/useInputDraft';
import SheetLoadingCard from '../components/SheetLoadingCard';
import { DATA_SHEET, dataSheetConfig } from '../config/dataSheetConfig';
import defaults from '../schemas/sharedDefaults.json';
import { columns, years, populationLabels, globalResults, fuels, emissionResults, unitOptions,
  inputFields, readDraft, settingsValues } from '../utils/sharedInputs';
import { fmt } from '../utils/powerCalculation';

const gdpFields = dataSheetConfig.fields.filter(f => /^[D-K]6$/.test(f.ref));
const schedules = [2012, 2017, 2022, 2027, 2032, 2037, 2042, 2047];
function result(value, formula, suffix = '', summary) {
  return { value, summary, formula: formula + '\n≈ ' + fmt(value) + suffix, suffix };
}

function GlobalTables({ table, values }) {
  const api = useSheetInputs(DATA_SHEET, gdpFields);
  const data = { ...api.values, ...readDraft(DATA_SHEET) };
  const derived = globalResults(values);
  const rows = populationLabels.map((label, i) => ({
    label, refs: columns.map(c => c + (12 + i)), unit: ['People', '%', 'People per household', 'People', 'People', 'Households', 'Households'][i],
    calculations: i < 3 ? [] : columns.map((c, index) => {
      const cell = derived[c + (12 + i)];
      return result(cell.value, label + ' · ' + years[index] + '\n' + cell.formula, '', cell.summary);
    })
  }));
  rows.push({ label: 'Population growth', unit: '%', refs: [], calculations: columns.map((c, i) => {
    if (!i) return null;
    const a = values[columns[i - 1] + 12], b = values[c + 12];
    return result(((b / a) ** (1 / 5) - 1) * 100, years[i-1] + '–' + years[i] +
      ' · The model uses five growth steps.\n(5th root of (' + b + ' ÷ ' + a + ') − 1) * 100', '%',
      [years[i-1] + ' population = ' + a, years[i] + ' population = ' + b]);
  }) });
  rows.unshift({ label: 'GDP', unit: 'INR billion', refs: [], calculations: columns.map((c,i) => {
    const amount = data['data_' + c + 6];
    return result(amount ? Number(amount) / 100 : NaN, 'Data Sheet → Gross domestic product · ' + years[i] +
      '\nConvert crore to billions\n' + (amount || 'Missing input') + ' ÷ 100', '',
      ['Data Sheet → Gross domestic product · ' + years[i] + ' = ' + amount + ' crore']);
  }) });
  return <>
    {api.error && <p role="alert">GDP values are unavailable. <button onClick={api.retry}>Retry</button></p>}
    {table('Population and households', years, rows)}
    {table('Discounting', schedules, [26,28].map(n => ({ label: n === 26 ? 'Discount rate' : 'Discount factor',
      unit: n === 26 ? '%' : '', refs: columns.map(c => c + n) })))}
    {table('Financing costs by sector', ['Low (%)','Low (years)','Point (%)','Point (years)','High (%)','High (years)'],
      Object.entries(defaults.sectors).map(([row,label]) => ({ label, refs: [...'DEFGHI'].map(c => c + row) })))}
  </>;
}

function ConstantsTables({ table, values }) {
  const factors = emissionResults(values);
  const metrics = ['CO₂', 'CH₄', 'N₂O'];
  const emissions = i => factors[i].map((cell, j) => result(cell.value, fuels[i] + ' · ' + metrics[j] + '\n' + cell.formula, '', cell.summary));
  return <>
    {table('Global warming potentials', ['Potential'], ['Carbon dioxide','Methane','Nitrous oxide','HFCs','PFCs','SF₆']
      .map((label,i) => ({ label, refs: ['K' + (8+i)] })))}
    {table('Combustion emission factors', metrics, fuels.map((label,i) => ({
      label, unit: 'Mt CO₂e/TWh', refs: [], calculations: emissions(i)
    })))}
    {table('Emissions by energy vector', [...metrics, 'Total'], Object.entries(defaults.vectors).map(([row, code]) => {
      const fuel = [53,54,55,61,62,63].indexOf(+row) % 3;
      const refs = [...'DEF'].map(c => c + row);
      const cells = fuel >= 0 ? emissions(fuel) : [];
      const parts = refs.map((ref,i) => cells[i]?.value ?? values[ref]).filter(n => n != null);
      cells[3] = result(parts.reduce((a,b) => a+b,0), 'Add the available emission factors\n' + (parts.map(fmt).join(' + ') || 'No factors supplied'), '',
        parts.length ? refs.map((ref,i) => {
          const amount = cells[i]?.value ?? values[ref];
          return amount != null && metrics[i] + ' = ' + fmt(amount);
        }) : ['No emission factors supplied']);
      return { label: fuel >= 0 ? code + ' · ' + fuels[fuel] : code, unit: 'Mt CO₂e/TWh', refs, calculations: cells };
    }))}
  </>;
}

function Preferences({ form }) {
  return <section className="space-y-4 rounded-2xl border bg-white p-5">
    <h2 className="font-semibold">Unit preferences</h2>
    <p className="text-sm text-slate-600">Saved units appear as equivalents in calculation tooltips. Tables retain their original units.</p>
    {Object.entries(unitOptions).map(([key,[name,base,choices]]) => {
      const unit = form.values[key];
      return <label key={key} className="grid items-center gap-3 border-t py-3 text-sm sm:grid-cols-3">
        {name}<select className="rounded-lg border bg-white p-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100" value={unit} onChange={e => form.onChange(key,e.target.value)}>
          {Object.keys(choices).map(option => <option key={option}>{option}</option>)}
        </select>
        <span>1 {unit} = {choices[unit]?.toLocaleString('en-US')} {base}</span>
      </label>;
    })}
  </section>;
}

export default function SettingsPage({ sheet }) {
  const fields = useMemo(() => inputFields(sheet), [sheet]);
  const api = useSheetInputs(sheet, fields);
  const original = settingsValues(sheet, api.values, {});
  const base = Object.fromEntries(fields.map(({key, unit}) => [key, unit ? String(+(original[key] * 100).toPrecision(15)) : String(original[key])]));
  const { form, controls } = useInputDraft(sheet, base, fields);
  if (!api.values && !api.error) return <SheetLoadingCard sheet={sheet} />;
  const values = settingsValues(sheet, api.values, form.values);
  const byKey = Object.fromEntries(fields.map(f => [f.key, f]));
  function table(title, headers, rows) {
    return <Table title={title} columns={headers} firstColumn="Description" form={{ ...form, inputPrefix: 'settings' }}
      showUnit={rows.some(r => r.unit)} rows={rows.map(row => ({ ...row, cells: headers.map((col, i) => {
        const field = byKey[row.refs[i]];
        return field && { ...field, label: row.label + ' · ' + col };
      }) }))} />;
  }
  const incomplete = !!api.error || fields.some(f => !api.values?.[f.key]);
  return <div className="space-y-5">
    <SheetLoadedBadge partial={incomplete} />
    {incomplete && <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm">
      Using model defaults for inputs unavailable from the API. <button type="button" className="underline" onClick={api.retry}>Retry</button>
    </div>}
    {sheet === 'Global assumptions' && <GlobalTables table={table} values={values} />}
    {sheet === 'Constants' && <ConstantsTables table={table} values={values} />}
    {sheet === 'Preferences' && <Preferences form={form} />}
    {controls}
  </div>;
}
