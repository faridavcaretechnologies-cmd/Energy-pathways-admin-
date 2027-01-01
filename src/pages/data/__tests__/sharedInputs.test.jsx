import { act, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import SettingsPage from '../pages/SettingsPage';
import SharedSources from '../components/SharedSources';
import { SharedContext } from '../hooks/useSheetInputs';
import { draftKey, preferredValue, readDraft } from '../utils/sharedInputs';

const originalFetch = global.fetch;
let root, node;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  sessionStorage.clear();
  node = document.createElement('div');
  document.body.appendChild(node);
  root = createRoot(node);
  global.fetch = jest.fn(async url => {
    const sheet = decodeURIComponent(url.split('/').pop());
    const values = sheet === 'DATA SHEET' ? { G81: 332, E82: .0259, D6: 1500 } : {};
    return { ok: true, json: async () => ({ sheet, values }) };
  });
});
afterEach(() => {
  act(() => root.unmount());
  node.remove();
  global.fetch = originalFetch;
  sessionStorage.clear();
});
function save() {
  act(() => [...node.querySelectorAll('button')].find(b => b.textContent === 'Save draft').click());
}
function change(key, value) {
  act(() => Simulate.change(node.querySelector('[name="' + key + '"]'), { target: { value } }));
}
test('editable inputs drive population, warming and gas calculations in other tabs', async () => {
  await act(async () => root.render(<SettingsPage key="global" sheet="Global assumptions" />));
  change('E12','10000');
  change('E13','30');
  change('E14','5');
  expect(node.querySelector('[aria-label="Population and households Urban households 2021"] input').value).toBe('600');
  save();
  await act(async () => root.render(<SettingsPage key="constants" sheet="Constants" />));
  change('K9','42');
  save();
  sessionStorage.setItem(draftKey('DATA SHEET'), JSON.stringify({data_G81: '450'}));
  let linked;
  function Probe() { linked = useContext(SharedContext); return null; }
  await act(async () => root.render(<SharedSources sheet="V"><Probe /></SharedSources>));
  expect(linked.GlobalE17).toBe(600);
  expect(linked.GlobalE18).toBe(1400);
  expect(linked.EmissionCH45).toBeCloseTo(.00039878715670879677 * 2, 10);
  expect(linked.DataH81).toBeCloseTo(450 * 1.0309 ** 5, 9);
});
test('unit preferences convert equivalent values without changing model units', async () => {
  await act(async () => root.render(<SettingsPage sheet="Preferences" />));
  act(() => Simulate.change(node.querySelectorAll('select')[1], { target: {value: 'MW'} }));
  save();
  expect(preferredValue(.332, 'GW', readDraft('Preferences'))).toContain('332 MW');
});
