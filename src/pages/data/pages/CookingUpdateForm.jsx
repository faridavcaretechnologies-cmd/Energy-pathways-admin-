import { useMemo } from 'react';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { cookingPages } from '../utils/cookingTables';

export default function CookingUpdateForm({ config }) {
  const cooking = useMemo(() => cookingPages(config), [config]);
  return <WorkbookDisplayPage {...cooking} prefix="sheet-xiii" label="Section XIII" />;
}
