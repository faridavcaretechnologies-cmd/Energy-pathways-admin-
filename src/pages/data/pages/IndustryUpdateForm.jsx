import { useMemo } from 'react';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { industryPages } from '../utils/industryTables';

export default function IndustryUpdateForm({ config }) {
  const industry = useMemo(() => industryPages(config), [config]);
  return <WorkbookDisplayPage {...industry} prefix="sheet-xi" label="Section XI" />;
}
