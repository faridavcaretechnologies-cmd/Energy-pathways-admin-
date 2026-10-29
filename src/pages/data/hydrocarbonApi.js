import { HYDROCARBON_FIELDS } from './hydrocarbonDataConfig';
import { getToken } from '../../utils/auth';

export function parseGasResponse(payload) {
  if (typeof payload?.sheet !== 'string' || payload.sheet.replace(/\s/g, '') !== 'I.a-KS'
    || !payload.values || typeof payload.values !== 'object' || Array.isArray(payload.values)) {
    throw new Error('The server returned an invalid I.a response.');
  }
  return Object.fromEntries(HYDROCARBON_FIELDS.filter((field) => field.section === 'ia' && !field.hidden).map((field) => {
    const raw = payload.values[field.ref];
    if (raw == null || raw === '') return [field.key, ''];
    if (!['number', 'string'].includes(typeof raw) || String(raw).trim() === '' || !Number.isFinite(Number(raw))) {
      throw new Error('The server returned an invalid I.a value.');
    }
    return [field.key, field.unit === '%' ? String(Number((Number(raw) * 100).toPrecision(15))) : String(raw)];
  }));
}

export async function fetchGasInputs(signal) {
  const token = getToken();
  const response = await fetch('/api/admin/sheets/I.a-KS', {
    method: 'GET', signal, cache: 'no-store',
    headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  });
  if (!response.ok) throw new Error(`Could not load I.a data (HTTP ${response.status}).`);
  return parseGasResponse(await response.json());
}
