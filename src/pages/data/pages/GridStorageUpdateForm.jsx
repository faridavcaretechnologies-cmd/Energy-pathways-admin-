import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { GRID_STORAGE_CONFIG } from '../config/gridStorageDataConfig';
import gridStorageWorkbookTables from '../utils/gridStorageWorkbookTables';

export default function GridStorageUpdateForm() {
  return <WorkbookDisplayPage config={GRID_STORAGE_CONFIG} prefix="gridStorage" label="Section VII" tabs transformTables={gridStorageWorkbookTables} />;
}
