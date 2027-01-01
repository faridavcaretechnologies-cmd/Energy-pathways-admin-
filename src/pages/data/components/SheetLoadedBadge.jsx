import { createContext, useContext } from 'react';
import { createPortal } from 'react-dom';

// A sheet owns its loading state, while the page header owns the badge position.
export const SheetStatusSlot = createContext(undefined);

export default function SheetLoadedBadge({ partial = false }) {
  const slot = useContext(SheetStatusSlot);
  const color = partial ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-emerald-100 bg-emerald-50 text-emerald-700';
  const badge = <span role="status" className={"inline-flex rounded-full border px-3 py-1.5 text-xs font-medium " + color}>
    {partial ? 'Using reference values' : 'Data loaded from API'}
  </span>;
  if (slot === undefined) return badge;
  return slot && createPortal(badge, slot);
}
