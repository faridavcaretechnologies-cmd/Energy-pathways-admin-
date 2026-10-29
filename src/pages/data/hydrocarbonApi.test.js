import { parseGasResponse, fetchGasInputs } from './hydrocarbonApi';
import { getToken } from '../../utils/auth';
jest.mock('../../utils/auth', () => ({ getToken: jest.fn() }));
afterEach(() => jest.restoreAllMocks());

test('maps only the visible manual I.a cells and converts raw percentage fractions once', () => {
  expect(parseGasResponse({ sheet: 'I.a- KS', values: { H69: 0.58326, H70: 0, H71: null, G16: 99 } })).toEqual({
    ia_H69: '58.326', ia_H70: '0', ia_H71: '', ia_H72: ''
  });
  expect(() => parseGasResponse({ sheet: 'GDP', values: {} })).toThrow();
  expect(() => parseGasResponse({ sheet: 'I.a-KS', values: { H69: {} } })).toThrow();
});

test('uses same-origin GET with auth and cancellation and rejects HTTP errors', async () => {
  getToken.mockReturnValue('test-token');
  const signal = new AbortController().signal;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ sheet: 'I.a-KS', values: { H69: 0.5 } }) });
  expect((await fetchGasInputs(signal)).ia_H69).toBe('50');
  expect(fetch).toHaveBeenCalledWith('/api/admin/sheets/I.a-KS', expect.objectContaining({ method: 'GET', signal,
    headers: { Accept: 'application/json', Authorization: 'Bearer test-token' } }));
  fetch.mockResolvedValue({ ok: false, status: 503 });
  await expect(fetchGasInputs()).rejects.toThrow('HTTP 503');
});
