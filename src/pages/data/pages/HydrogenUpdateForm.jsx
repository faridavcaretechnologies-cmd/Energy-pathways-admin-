import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { hydrogenConfig, hydrogenTables } from '../utils/hydrogenProjections';

export default function HydrogenUpdateForm() {
  return <WorkbookDisplayPage config={hydrogenConfig} prefix="hydrogen" label="Section VIII" calculateTables={hydrogenTables} />;
}
