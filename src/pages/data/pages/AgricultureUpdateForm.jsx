import { useMemo } from 'react';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { agriculturePages } from '../utils/agricultureTables';

export default function AgricultureUpdateForm({ config }) {
  const agriculture = useMemo(() => agriculturePages(config), [config]);
  return <WorkbookDisplayPage {...agriculture} prefix="sheet-xiv" label="Section XIV" />;
}
