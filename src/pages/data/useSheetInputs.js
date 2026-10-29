import { useEffect, useState } from 'react';
import { fetchSheetInputs } from './sheetInputsApi';

export default function useSheetInputs(sheet, fields) {
  const [values, setValues] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    setValues(null); setError('');
    fetchSheetInputs(sheet, fields, controller.signal).then((data) => {
      if (active) setValues(data);
    }).catch(() => {
      if (active) setError(`Could not load ${sheet} data. Please try again.`);
    }).finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [sheet, fields, attempt]);
  return { values, error, retry: () => setAttempt((value) => value + 1) };
}
