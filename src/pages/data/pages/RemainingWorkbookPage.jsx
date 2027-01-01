import workbook from '../schemas/remainingWorkbookSchema.json';
import workbookDisplayConfig from '../config/workbookDisplayConfig';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import { temperatureTables } from '../utils/temperatureProjections';
import { lazy, Suspense } from 'react';

export const REMAINING_CONFIGS = Object.fromEntries(Object.entries(workbook).map(([sheet, data]) => [sheet, workbookDisplayConfig(data)]));

const temperatureConfig = {
  ...REMAINING_CONFIGS.IX,
  fields: [...REMAINING_CONFIGS.IX.fields, { key: 'ix_E7', sheet: 'IX', ref: 'E7', source: 'IX!E7' }]
};
const calculateTemperature = temperatureTables(temperatureConfig.sections[0]);
const BuildingUpdateForm = lazy(() => import('./BuildingUpdateForm'));
const IndustryUpdateForm = lazy(() => import('./IndustryUpdateForm'));
const TransportUpdateForm = lazy(() => import('./TransportUpdateForm'));
const CookingUpdateForm = lazy(() => import('./CookingUpdateForm'));
const AgricultureUpdateForm = lazy(() => import('./AgricultureUpdateForm'));
const FuelTransferUpdateForm = lazy(() => import('./FuelTransferUpdateForm'));

export default function RemainingWorkbookPage({ sheet }) {
  if (sheet === 'XVII') return <Suspense fallback={<p role="status">Loading fuel transfer and imports…</p>}>
    <FuelTransferUpdateForm config={REMAINING_CONFIGS.XVII} />
  </Suspense>;
  if (sheet === 'XIV') return <Suspense fallback={<p role="status">Loading agriculture tables…</p>}>
    <AgricultureUpdateForm config={REMAINING_CONFIGS.XIV} />
  </Suspense>;
  if (sheet === 'XIII') return <Suspense fallback={<p role="status">Loading cooking tables…</p>}>
    <CookingUpdateForm config={REMAINING_CONFIGS.XIII} />
  </Suspense>;
  if (sheet === 'XII') return <Suspense fallback={<p role="status">Loading transport tables…</p>}>
    <TransportUpdateForm config={REMAINING_CONFIGS.XII} />
  </Suspense>;
  if (sheet === 'XI') return <Suspense fallback={<p role="status">Loading industry tables…</p>}>
    <IndustryUpdateForm config={REMAINING_CONFIGS.XI} />
  </Suspense>;
  if (sheet === 'X') return <Suspense fallback={<p role="status">Loading building tables…</p>}>
    <BuildingUpdateForm config={REMAINING_CONFIGS.X} />
  </Suspense>;
  const config = sheet === 'IX' ? temperatureConfig : REMAINING_CONFIGS[sheet];
  return <WorkbookDisplayPage config={config} prefix={'sheet-' + sheet.toLowerCase()} label={`Section ${sheet} sheets`}
    calculateTables={sheet === 'IX' ? calculateTemperature : undefined} tabs={config.sections.length > 1} />;
}
