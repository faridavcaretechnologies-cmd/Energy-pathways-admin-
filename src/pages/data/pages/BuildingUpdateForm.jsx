import { useMemo } from 'react';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { buildingPages } from '../utils/buildingProjections';

export default function BuildingUpdateForm({ config }) {
  const buildings = useMemo(() => buildingPages(config), [config]);
  return <WorkbookDisplayPage {...buildings} prefix="sheet-x" label="Section X sheets" tabs />;
}
