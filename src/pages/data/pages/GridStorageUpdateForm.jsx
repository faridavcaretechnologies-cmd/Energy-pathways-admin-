import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { gridConfig, gridTables } from '../utils/gridProjections';

export default function GridStorageUpdateForm() {
  return <WorkbookDisplayPage config={gridConfig} prefix="gridStorage" label="Section VII" tabs calculateTables={gridTables} />;
}
