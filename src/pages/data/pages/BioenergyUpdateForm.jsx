import useSheetInputs from '../hooks/useSheetInputs';
import SheetApiStatus from '../components/SheetApiStatus';
import { bioenergyTables, loadBioenergy } from '../utils/bioenergyProjections';
import { useMemo, useState } from 'react';
import WorkbookInputTable from '../components/WorkbookInputTable';
import { BIOENERGY_FIELDS, BIOENERGY_SECTIONS } from '../config/bioenergyDataConfig';

export default function BioenergyUpdateForm() {
  const [activeTab, setActiveTab] = useState('va');
  const section = BIOENERGY_SECTIONS.find(({ id }) => id === activeTab);
  const fields = useMemo(() => BIOENERGY_FIELDS.filter(f => f.source.split('!')[0] === section.sheet), [section.sheet]);
  const api = useSheetInputs(section.sheet, fields, loadBioenergy);
  const tables = useMemo(() => api.values ? bioenergyTables(section, api.values) : [], [section, api.values]);
  const form = { values: api.values || {}, errors: {}, readOnly: true, inputPrefix: 'bioenergy',
    inputPlaceholder: '-', emptyLabel: '-', isErrorVisible: () => false, onChange: () => {}, onBlur: () => {} };
  return <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
    <div role="tablist" aria-label="Section V sheets" className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 py-2.5">
      {BIOENERGY_SECTIONS.map((item, index) => {
        const selected = activeTab === item.id;
        return <button key={item.id} id={'bioenergy-tab-' + item.id} type="button" role="tab" title={item.title}
          aria-selected={selected} aria-controls={'bioenergy-panel-' + item.id} tabIndex={selected ? 0 : -1}
          onClick={() => setActiveTab(item.id)} onKeyDown={(event) => {
            const count = BIOENERGY_SECTIONS.length;
            const next = event.key === 'ArrowRight' ? (index + 1) % count : event.key === 'ArrowLeft' ? (index + count - 1) % count : event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : null;
            if (next !== null) { event.preventDefault(); setActiveTab(BIOENERGY_SECTIONS[next].id); document.getElementById('bioenergy-tab-' + BIOENERGY_SECTIONS[next].id)?.focus(); }
          }}
          className={'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ' + (selected ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800' : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400 hover:bg-emerald-50')}>
          <span>{item.tab}</span>
        </button>;
      })}
    </div>
    <section role="tabpanel" id={'bioenergy-panel-' + activeTab} aria-labelledby={'bioenergy-tab-' + activeTab} className="space-y-6 p-4 sm:p-6">
      <h2 className="text-base font-bold text-gray-900">{section.tab} {section.title}</h2>
      <SheetApiStatus sheet={section.sheet} {...api}>
      {tables.map((table, index) => <WorkbookInputTable key={table.title + index} {...table} form={form} />)}
      </SheetApiStatus>
    </section>
  </div>;
}
