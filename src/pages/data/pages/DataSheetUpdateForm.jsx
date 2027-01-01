import { readDraft } from '../utils/drafts';
import { useCallback } from 'react';
import WorkbookDisplayPage from '../components/WorkbookDisplayPage';
import useInputDraft from '../hooks/useInputDraft';
import { DATA_SHEET, dataSheetConfig } from '../config/dataSheetConfig';
import useSheetInputs from '../hooks/useSheetInputs';
import { dataSheetTables, WIND, windFields } from '../utils/dataSheetProjections';

export default function DataSheetUpdateForm() {
  // Keep the other tables available if the linked onshore wind request fails.
  const api = useSheetInputs(DATA_SHEET, dataSheetConfig.fields);
  const { form, controls } = useInputDraft(DATA_SHEET, api.values, dataSheetConfig.fields);
  const wind = useSheetInputs(WIND, windFields);
  const calculate = useCallback(values => dataSheetTables(values, { ...wind.values, ...readDraft('IV') }), [wind.values]);
  return <>
    {wind.error && <div role="alert" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
      Onshore wind projections require IV.c.1 data.
      <button type="button" className="ml-3 underline" onClick={wind.retry}>Retry</button>
    </div>}
    <WorkbookDisplayPage config={dataSheetConfig} prefix="data-sheet" firstSheetApi={api} draft={form} calculateTables={calculate} />
    {api.values && controls}
  </>;
}
