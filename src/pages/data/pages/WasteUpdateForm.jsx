import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { WASTE_CONFIG } from '../config/wasteDataConfig';
import { wasteTables } from '../utils/wasteProjections';

const config = { ...WASTE_CONFIG, fields: [...WASTE_CONFIG.fields,
  { sheet: 'VI-KS', key: 'vi_E7', source: 'VI-KS!E7' }] };

export default function WasteUpdateForm() {
  return <WorkbookDisplayPage config={config} calculateTables={wasteTables} prefix="waste" label="Section VI" />;
}
