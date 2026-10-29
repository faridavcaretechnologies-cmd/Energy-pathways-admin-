import WorkbookDisplayPage from './WorkbookDisplayPage';
import { HYDROGEN_CONFIG } from './hydrogenDataConfig';

export default function HydrogenUpdateForm() {
  return <WorkbookDisplayPage config={HYDROGEN_CONFIG} prefix="hydrogen" label="Section VIII" />;
}
