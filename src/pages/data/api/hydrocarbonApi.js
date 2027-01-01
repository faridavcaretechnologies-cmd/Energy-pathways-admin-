import { HYDROCARBON_FIELDS } from '../config/hydrocarbonDataConfig';
import { getToken } from '../../../utils/auth';
import model from '../schemas/hydrocarbonFormulas.json';

import { DATA_SHEET, dataSheetConfig } from '../config/dataSheetConfig';
import { fetchSheetInputs } from './sheetInputsApi';

const gasFields = dataSheetConfig.fields.filter(field => typeof model.ia['Data' + field.ref] === 'number');

const SHEETS = { ia: 'I.a-KS', ib: 'I.b-KS', ic: 'I.c-KS', id: 'I.d-KS', ie: 'I.e-KS' };

export function parseHydrocarbonResponse(payload, section) {
  if (!SHEETS[section] || typeof payload?.sheet !== 'string' || payload.sheet.replace(/\s/g, '') !== SHEETS[section]
    || !payload.values || typeof payload.values !== 'object' || Array.isArray(payload.values)) {
    throw new Error('The server returned an invalid Section I response.');
  }
  return Object.fromEntries(HYDROCARBON_FIELDS.filter((field) => field.section === section && !field.hidden).map((field) => {
    const raw = payload.values[field.ref];
    if (raw == null || raw === '') return [field.key, ''];
    if (field.inputType === 'text' && typeof raw === 'string') return [field.key, raw];
    if (field.allowDash && raw === '-') return [field.key, '-'];
    if (!['number', 'string'].includes(typeof raw) || String(raw).trim() === '' || !Number.isFinite(Number(raw))) {
      throw new Error('The server returned an invalid Section I value.');
    }
    return [field.key, field.unit === '%' ? String(Number((Number(raw) * 100).toPrecision(15))) : String(raw)];
  }));
}

export async function fetchHydrocarbonInputs(section, signal, includeSources = false, fetchGas = true) {
  if (!SHEETS[section]) throw new Error('Unknown Section I sheet.');
  const token = getToken();
  const response = await fetch(`/api/admin/sheets/${SHEETS[section]}`, {
    method: 'GET', signal, cache: 'no-store',
    headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  });
  if (!response.ok) throw new Error(`Could not load ${SHEETS[section]} data (HTTP ${response.status}).`);
  const payload = await response.json();
  const values = parseHydrocarbonResponse(payload, section);
  if (includeSources) {
    const sources = {};
    for (const [ref, raw] of Object.entries(payload.values)) {
      const cell = model[section][ref];
      if ((typeof cell === 'number' || cell?.[0] === 'source') &&
          (typeof raw === 'number' || typeof raw === 'string') && String(raw).trim() && Number.isFinite(+raw)) {
        sources[section + '_' + ref] = +raw;
      }
    }
    if (section === 'ia' && fetchGas) {
      const gas = await fetchSheetInputs(DATA_SHEET, gasFields, signal);
      for (const { ref, key, unit } of gasFields) {
        if (gas[key] !== '') sources['ia_Data' + ref] = Number(gas[key]) / (unit === '%' ? 100 : 1);
      }
    }
    values.sources = sources;
  }
  return values;
}

export const parseGasResponse = (payload) => parseHydrocarbonResponse(payload, 'ia');
export const fetchGasInputs = (signal) => fetchHydrocarbonInputs('ia', signal);
