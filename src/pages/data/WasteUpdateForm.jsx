import WorkbookDisplayPage from './WorkbookDisplayPage';
import { WASTE_CONFIG } from './wasteDataConfig';

export default function WasteUpdateForm() {
  return <WorkbookDisplayPage config={WASTE_CONFIG} prefix="waste" label="Section VI" />;
}
