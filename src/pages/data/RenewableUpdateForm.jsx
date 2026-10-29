import withFormulaTables from './formulaTables';
import { useState } from 'react';
import { FiSun, FiWind, FiDroplet } from 'react-icons/fi';
import WorkbookInputTable from './WorkbookInputTable';
import { INITIAL_RENEWABLE_VALUES, RENEWABLE_SECTIONS } from './renewableDataConfig';

const ICONS = { iva: FiSun, ivc1: FiWind, ivc2: FiWind, ivd: FiDroplet, ive: FiSun, ivf: FiSun };
export default function RenewableUpdateForm() {
  const [activeTab, setActiveTab] = useState('iva');
  const section = RENEWABLE_SECTIONS.find(({ id }) => id === activeTab);
  const form = { values: INITIAL_RENEWABLE_VALUES, errors: {}, readOnly: true, inputPrefix: 'renewable',
    inputPlaceholder: '-', emptyLabel: '-', isErrorVisible: () => false, onChange: () => {}, onBlur: () => {} };
  return <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
    <div role="tablist" aria-label="Section IV sheets" className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 py-2.5">
      {RENEWABLE_SECTIONS.map((item, index) => {
        const Icon = ICONS[item.id];
        const selected = activeTab === item.id;
        return <button key={item.id} id={'renewable-tab-' + item.id} type="button" role="tab" title={item.title}
          aria-selected={selected} aria-controls={'renewable-panel-' + item.id} tabIndex={selected ? 0 : -1}
          onClick={() => setActiveTab(item.id)} onKeyDown={(event) => {
            const count = RENEWABLE_SECTIONS.length;
            const next = event.key === 'ArrowRight' ? (index + 1) % count : event.key === 'ArrowLeft' ? (index + count - 1) % count : event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : null;
            if (next !== null) { event.preventDefault(); setActiveTab(RENEWABLE_SECTIONS[next].id); document.getElementById('renewable-tab-' + RENEWABLE_SECTIONS[next].id)?.focus(); }
          }}
          className={'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ' + (selected ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800' : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400 hover:bg-emerald-50')}>
          <Icon aria-hidden="true" className="text-sm" /><span>{item.tab}</span>
        </button>;
      })}
    </div>
    <section role="tabpanel" id={'renewable-panel-' + activeTab} aria-labelledby={'renewable-tab-' + activeTab} className="space-y-6 p-4 sm:p-6">
      <h2 className="text-base font-bold text-gray-900">{section.tab} {section.title}</h2>
      {withFormulaTables(section.sheet, section.tables).map((table, index) => <WorkbookInputTable key={table.title + index} {...table} form={form} />)}
    </section>
  </div>;
}