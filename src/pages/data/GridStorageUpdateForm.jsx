import WorkbookDisplayPage from './WorkbookDisplayPage';
import { GRID_STORAGE_CONFIG } from './gridStorageDataConfig';
import gridStorageWorkbookTables from './gridStorageWorkbookTables';

export default function GridStorageUpdateForm() {
  return <WorkbookDisplayPage config={GRID_STORAGE_CONFIG} prefix="gridStorage" label="Section VII" tabs transformTables={gridStorageWorkbookTables} />;
}
