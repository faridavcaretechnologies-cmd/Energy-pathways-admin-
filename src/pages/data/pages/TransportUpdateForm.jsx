import { useMemo } from 'react';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { transportPages } from '../utils/transportTables';

export default function TransportUpdateForm({ config }) {
  const transport = useMemo(() => transportPages(config), [config]);
  return <WorkbookDisplayPage {...transport} prefix="sheet-xii" label="Section XII" tabs />;
}
