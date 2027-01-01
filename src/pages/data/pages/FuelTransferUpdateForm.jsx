import { useMemo } from 'react';
import useSheetInputs from '../hooks/useSheetInputs';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { fuelTransferPages } from '../utils/fuelTransferTables';

export default function FuelTransferUpdateForm({ config }) {
  const pages = useMemo(() => fuelTransferPages(config), [config]);
  // Keep the transfer balance available while the imports tab is open.
  const fields = useMemo(() => pages.config.fields.filter(f => f.sheet === 'XVII.a'), [pages]);
  const transfer = useSheetInputs('XVII.a', fields);
  return <WorkbookDisplayPage {...pages} firstSheetApi={transfer} tabs prefix="sheet-xvii" label="Section XVII" />;
}
