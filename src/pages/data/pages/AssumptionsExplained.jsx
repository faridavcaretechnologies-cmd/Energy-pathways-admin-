import SheetLoadedBadge from '../components/SheetLoadedBadge';
import { useState } from 'react';
import { ASSUMPTIONS, commercialDefaults, rows, pathways } from '../config/assumptions';
import { draftKey, readDraft } from '../utils/drafts';
import SheetLoadingCard from '../components/SheetLoadingCard';

const groups = [...new Set(rows.map(row => row.group))];
const targetLabel = row => row.targets.length
  ? [...new Set(row.targets.map(t => t.split('!')[0].split('-')[0]))].join(', ')
  : row.group === 'Costs' ? 'Cost reporting only' : 'Inactive section';

export default function AssumptionsExplained({ api }) {
  const [changes, setChanges] = useState(() => readDraft(ASSUMPTIONS));
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [path, setPath] = useState('');
  if (!api.values && !api.error) return <SheetLoadingCard sheet={ASSUMPTIONS} />;
  const visible = rows.filter(row => [row.title, row.group, targetLabel(row)].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  function update(next) {
    setChanges(next);
    setMessage('Unsaved changes');
  }
  function save(reset) {
    try {
      if (reset) {
        sessionStorage.removeItem(draftKey(ASSUMPTIONS));
        setChanges({});
      } else {
        sessionStorage.setItem(draftKey(ASSUMPTIONS), JSON.stringify(changes));
      }
      setMessage(reset ? 'Original choices restored' : 'Draft saved');
    } catch { setMessage('Unable to save in this browser tab.'); }
  }
  const incomplete = rows.some(row => !api.values?.[row.ref]);
  return <div className="space-y-5">
    <SheetLoadedBadge partial={incomplete || !!api.error} />
    <div className="rounded-2xl border bg-white p-5">
      <h2 className="text-base font-bold">Trajectory selection</h2>
      <p className="mt-1 text-sm text-slate-600">Choose a level for each assumption. Save the draft before opening another sheet. Each choice selects the corresponding trajectory for calculations.</p>
      {incomplete && <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900" role="status">
        Some choices are unavailable from the API. Reference levels are shown for those rows. Only choices you change override the section values.
        <button type="button" onClick={api.retry} className="ml-2 underline">Retry</button>
      </div>}
      <div className="mt-4 flex flex-wrap items-end gap-3 text-sm">
        <label className="grow font-medium">Find an assumption
          <input type="search" placeholder="Search by name or section" value={search} onChange={e => setSearch(e.target.value)}
            className="mt-1 block w-full rounded-lg border px-3 py-2 font-normal" />
        </label>
        <label className="max-w-full font-medium">Pathway
          <select className="mt-1 block w-full max-w-md rounded-lg border bg-white p-2 font-normal" value={path} onChange={e => setPath(e.target.value)}>
            <option value="">Choose a pathway</option>
            {pathways.map(({ column, name }, i) => <option key={column} value={i}>{name}</option>)}
          </select>
        </label>
        <button type="button" disabled={!path} className="rounded-lg border border-blue-600 px-3 py-2 font-medium text-blue-700 disabled:opacity-50"
          onClick={() => update(Object.fromEntries(rows.map(row => [row.ref, row.levels[path]])))}>Apply to all {rows.length} choices</button>
      </div>
    </div>
    {!visible.length && <p role="status">No matching assumptions.</p>}
    {groups.map(group => {
      const items = visible.filter(row => row.group === group);
      if (!items.length) return null;
      return <section key={group} className="overflow-hidden rounded-2xl border bg-white">
        <h2 className="p-5 font-bold">{group}</h2>
        <div className="overflow-x-auto"><table aria-label={group} className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-600"><tr>
            {['Assumption', 'Your choice', 'Limit', 'Selected level'].map(title => <th key={title} className="px-4 py-3 font-medium">{title}</th>)}
          </tr></thead>
          <tbody className="divide-y divide-slate-100">{items.map(row => {
            const { ref, title, limit, initial, options } = row;
            const current = Number(changes[ref] ?? (api.values?.[ref] || initial));
            const valid = current >= 1 && current <= limit;
            const selected = valid ? current : '';
            return <tr key={ref} className="hover:bg-slate-50">
              <th scope="row" className="w-1/4 px-4 py-3 font-medium">{title}
                <span className="mt-1 block text-xs text-slate-500">{targetLabel(row)}{changes[ref] != null ? ' · Draft' : !api.values?.[ref] ? ' · Reference' : ''}</span>
              </th>
              <td className="w-36 px-4 py-3"><select aria-label={title} value={selected}
                onChange={e => update({ ...changes, [ref]: Number(e.target.value) })}
                className="w-full rounded-lg border bg-white px-2 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                {!valid && <option value="" disabled>Unset</option>}
                {valid && !Number.isInteger(current) && <option value={current}>{current}</option>}
                {options.map((_, i) => <option key={i} value={i+1}>Level {i+1}</option>)}
              </select></td>
              <td className="w-20 px-4 py-3">{limit}</td>
              <td className="px-4 py-3 leading-5 text-slate-700">
                {!valid ? (commercialDefaults[ref]
                  ? 'X.b uses Level ' + commercialDefaults[ref] + ' from the Default pathway when no valid level is supplied. Select a level to override it.'
                  : 'No valid level selected. Choose a level to override the section default.')
                  : options[current-1] || (row.targets.length ? 'Use level ' + current + ' in ' + targetLabel(row) + '.' : 'Saved in this draft. No linked calculation is available in the admin panel.')}
                {(row.baseline || options.some(Boolean)) && <details className="mt-1 text-xs">
                  <summary className="cursor-pointer font-medium text-blue-700">Compare levels</summary>
                  {options.map((description,i) => description && <p className="mt-2" key={i}><b>Level {i+1}</b> · {description}</p>)}
                  {row.baseline && <p className="mt-2"><b>2015 baseline</b> · {row.baseline}</p>}
                </details>}
              </td>
            </tr>;
          })}</tbody>
        </table></div>
      </section>;
    })}
    <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white p-4 text-sm shadow-lg">
      <div><p role="status" className="font-semibold">{message || 'Scenario choices'}</p>
        <p className="text-xs text-slate-600">Drafts apply in this browser tab only. Live data stays unchanged.</p></div>
      <div className="flex gap-2">
        <button type="button" onClick={() => save(true)} className="rounded-lg border px-4 py-2">Restore defaults</button>
        <button type="button" onClick={() => save(false)} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">Save draft</button>
      </div>
    </div>
  </div>;
}
