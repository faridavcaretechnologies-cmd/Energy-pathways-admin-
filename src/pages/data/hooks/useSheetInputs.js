import { ScenarioContext, applyScenarios } from '../config/assumptions';
import { SectionDraftContext } from '../components/SectionDraft';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchSheetInputs } from '../api/sheetInputsApi';

export const SharedContext = createContext(null);
const empty = {};

export default function useSheetInputs(sheet, fields, load = fetchSheetInputs) {
  const [result, setResult] = useState({ sheet: null, values: null, error: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!sheet) return undefined;
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    setResult({ sheet, values: null, error: '' });
    load(sheet, fields, controller.signal).then((data) => {
      if (active) setResult({ sheet, values: data, error: '' });
    }).catch(() => {
      if (active) setResult({ sheet, values: null, error: `Could not load ${sheet} data. Please try again.` });
    }).finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [sheet, fields, attempt, load]);
  const choices = useContext(ScenarioContext);
  const linked = useContext(SharedContext);
  const draft = useContext(SectionDraftContext)?.values;
  const values = useMemo(() => {
    if (!result.values || !sheet || result.sheet !== sheet) return result.values;
    let merged = linked ? { ...result.values, linked } : result.values;
    for (const [key, value] of Object.entries(draft || {})) {
      if (!Object.hasOwn(merged, key) && !(key.startsWith('preset_') && sheet !== 'DATA SHEET' && sheet !== 'Global assumptions' && sheet !== 'Constants')) continue;
      if (merged === result.values) merged = { ...result.values };
      merged[key] = value;
    }
    return applyScenarios(merged, fields, choices, sheet);
  }, [linked, result.values, result.sheet, draft, sheet, fields, choices]);
  return { values: !sheet ? empty : result.sheet === sheet ? values : null,
    error: result.sheet === sheet ? result.error : '', retry: () => setAttempt((value) => value + 1) };
}
