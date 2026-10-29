import { useState } from 'react';
import { FiZap, FiSliders, FiDollarSign, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import WorkbookInputTable from './WorkbookInputTable';
import { INITIAL_NUCLEAR_VALUES, NUCLEAR_SECTIONS } from './nuclearDataConfig';

const ICONS = { capacity: FiZap, fixed: FiSliders, cost: FiDollarSign };

export default function NuclearUpdateForm() {
  const [openSections, setOpenSections] = useState(() => Object.fromEntries(NUCLEAR_SECTIONS.map(({ id }) => [id, true])));
  const form = {
    values: INITIAL_NUCLEAR_VALUES, errors: {}, readOnly: true, inputPrefix: 'nuclear',
    inputPlaceholder: '-', emptyLabel: '-', isErrorVisible: () => false,
    onChange: () => {}, onBlur: () => {}
  };
  return <div className="space-y-5 pb-3">
    {NUCLEAR_SECTIONS.map((section) => {
      const open = openSections[section.id];
      const Icon = ICONS[section.id];
      return <section key={section.id} className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm" aria-labelledby={`nuclear-heading-${section.id}`}>
        <h2>
          <button id={`nuclear-heading-${section.id}`} type="button" aria-expanded={open} aria-controls={`nuclear-panel-${section.id}`}
            onClick={() => setOpenSections((previous) => ({ ...previous, [section.id]: !previous[section.id] }))}
            className="flex w-full items-center justify-between gap-4 p-4 text-left hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:p-5">
            <span className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon className="text-xl" /></span>
              <span><span className="block text-base font-bold text-gray-900">{section.title}</span>
                <span className="mt-1 block text-xs font-normal text-gray-500">II-ND</span></span>
            </span>
            {open ? <FiChevronUp className="text-gray-400" /> : <FiChevronDown className="text-gray-400" />}
          </button>
        </h2>
        <div id={`nuclear-panel-${section.id}`} role="region" aria-labelledby={`nuclear-heading-${section.id}`} hidden={!open}>
          {open && <div className="space-y-6 border-t border-gray-100 p-4 sm:p-6">
            {section.tables.map((table) => <WorkbookInputTable key={table.title} {...table} form={form}
              metadataColumns={table.rows.some((row) => row.description) ? [{ key: 'description', label: 'Description' }] : []} />)}
          </div>}
        </div>
      </section>;
    })}
  </div>;
}
