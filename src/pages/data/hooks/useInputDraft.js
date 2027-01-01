import { useMemo, useState } from 'react';
import { draftKey, readDraft } from '../utils/sharedInputs';

export default function useInputDraft(sheet, base, fields, validateField) {
  const [changes, setChanges] = useState(() => readDraft(sheet));
  const [message, setMessage] = useState('');
  const values = useMemo(() => ({ ...base, ...changes }), [base, changes]);
  const errors = {};
  for (const field of fields) {
    if (!(field.key in changes)) continue;
    const raw = String(values[field.key]).trim();
    if ((!raw && field.optional) || (raw === '-' && field.allowDash)) continue;
    if (validateField) {
      const error = validateField(field, raw);
      if (error) errors[field.key] = error;
      continue;
    }
    if (field.inputType === 'text') {
      if (!raw) errors[field.key] = 'Enter a value.';
    } else if (!raw || !Number.isFinite(Number(raw))) errors[field.key] = 'Enter a number.';
    else if (field.growth && +raw <= -100) errors[field.key] = 'Growth must be greater than -100%.';
    else if (field.anchor && !field.growth && field.unit === '%' && (+raw < 0 || +raw > 100)) errors[field.key] = 'Enter 0–100%.';
    else if (field.anchor && field.unit === 'MW' && +raw <= 0) errors[field.key] = 'Enter a positive capacity.';
    else if (/^[D-K]14$/.test(field.key) && +raw <= 0) errors[field.key] = 'Use a positive household size.';
    else if (/^[D-K]13$/.test(field.key) && (+raw < 0 || +raw > 100)) errors[field.key] = 'Enter 0–100%.';
    else if (['Global assumptions', 'Preferences', 'Constants'].includes(sheet) && +raw < 0 && field.unit !== '%') errors[field.key] = 'Enter a non-negative value.';
  }
  function onChange(key, value) {
    setChanges(previous => ({ ...previous, [key]: value }));
    setMessage('Unsaved changes');
  }
  function save(reset) {
    try {
      if (reset) {
        sessionStorage.removeItem(draftKey(sheet));
        setChanges({});
      } else sessionStorage.setItem(draftKey(sheet), JSON.stringify(sheet === 'Preferences' ? values : changes));
      setMessage(reset ? 'Original values restored' : 'Draft saved');
    } catch { setMessage('Browser storage is unavailable.'); }
  }
  const form = { values, errors, onChange, readOnly: false, isErrorVisible: () => true, onBlur: () => {} };
  const controls = <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white p-4 shadow-lg">
    <div className="text-xs text-slate-600"><p role="status" className="mb-1 text-sm font-semibold text-slate-900">{message || sheet}{Object.keys(errors).length > 0 && ' · Check ' + fields.find(f => errors[f.key])?.label}</p>
      Save to apply changes in this tab only. Live data stays unchanged.</div>
    <div className="flex gap-2">
      <button type="button" className="rounded-lg border px-4 py-2 text-sm" onClick={() => save(true)}>Restore defaults</button>
      <button type="button" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        disabled={!!Object.keys(errors).length} onClick={() => save(false)}>Save draft</button>
    </div>
  </div>;
  return { form, controls };
}
