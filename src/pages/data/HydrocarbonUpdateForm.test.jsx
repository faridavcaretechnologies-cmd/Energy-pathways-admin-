import { act } from "react";
import { createRoot } from "react-dom/client";
import { Simulate } from "react-dom/test-utils";
import Swal from "sweetalert2";
import HydrocarbonUpdateForm from "./HydrocarbonUpdateForm";
import { HYDROCARBON_FIELDS, HYDROCARBON_DRAFT_KEY, INITIAL_HYDROCARBON_VALUES } from "./hydrocarbonDataConfig";
import { DRAFT_STORAGE_KEY as GDP_DRAFT_KEY } from "./gdpDataConfig";

jest.mock("sweetalert2", () => ({ fire: jest.fn() }));
let container, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  sessionStorage.clear();
  Swal.fire.mockResolvedValue({ isConfirmed: true });
  container = document.createElement("div"); document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<HydrocarbonUpdateForm displayOnly={false} />));
});
afterEach(() => { act(() => root.unmount()); container.remove(); });
const field = (key) => container.querySelector(`input[name="${key}"]`);

test('default display view hides draft actions and prevents editing', () => {
  act(() => root.unmount());
  root = createRoot(container);
  act(() => root.render(<HydrocarbonUpdateForm />));
  ['Restore defaults', 'Clear fields', 'Save Section I draft'].forEach((label) => {
    const button = [...container.querySelectorAll('button')].find((item) => item.textContent === label);
    expect(button.closest('[hidden]')).not.toBeNull();
  });
  expect([...container.querySelectorAll('input')].every((input) => input.readOnly)).toBe(true);
  const original = field('ia_H70').value;
  change('ia_H70', '999');
  expect(field('ia_H70').value).toBe(original);
  expect(sessionStorage.getItem(HYDROCARBON_DRAFT_KEY)).toBeNull();
});
function click(text) {
  const button = [...container.querySelectorAll("button")].find((button) => button.textContent === text);
  expect(button).toBeDefined(); act(() => button.click());
}
function change(key, value) { act(() => Simulate.change(field(key), { target: { value } })); }
function toggle(section) { act(() => container.querySelector(`#hydrocarbon-heading-${section}`).click()); }

test("five ordered accordions render every visible input once, with one global action bar", () => {
  expect([...container.querySelectorAll('button[aria-expanded]')].map((button) => button.id)).toEqual(['ia','ib','ic','id','ie'].map((id) => `hydrocarbon-heading-${id}`));
  const visible = HYDROCARBON_FIELDS.filter((field) => !field.hidden);
  const inputs = [...container.querySelectorAll('input')];
  expect(inputs.map((input) => input.name).sort()).toEqual(visible.map((field) => field.key).sort());
  expect(new Set(inputs.map((input) => input.id)).size).toBe(visible.length);
  expect(container.querySelector('input[type="checkbox"]')).toBeNull();
  const intro = [...container.querySelectorAll('h2')].find((heading) => heading.textContent === 'Section I assumptions & data entry');
  expect(intro.closest('[hidden]')).not.toBeNull();
  ['Restore defaults','Clear fields','Save Section I draft'].forEach((label) => {
    const buttons = [...container.querySelectorAll('button')].filter((button) => button.textContent === label);
    expect(buttons).toHaveLength(1); expect(buttons[0].closest('[role="region"]')).toBeNull();
  });
  expect(field('ia_H70')).not.toBeNull();
  expect([...container.querySelectorAll('#hydrocarbon-panel-ia caption')].map((caption) => caption.textContent)).toEqual(['Conversion efficiency of combined cycle gas turbine']);
  expect(container.querySelectorAll('#hydrocarbon-panel-ia input')).toHaveLength(4);
  expect(field('ia_N60')).toBeNull();
  expect(field('ia_G36')).toBeNull();
  expect(field('ia_M46')).toBeNull();
  visible.forEach((field) => expect(field.kind).toBe('manual'));
  expect(field('ic_F67')).not.toBeNull();
  expect(field('ia_I70')).toBeNull();
  expect(field('ic_H60')).toBeNull();
  click('Collapse all'); expect(container.querySelectorAll('input')).toHaveLength(0);
  click('Expand all'); expect(container.querySelectorAll('input')).toHaveLength(visible.length);
});

test("edits persist across accordions and remounts, with a draft separate from GDP", () => {
  sessionStorage.setItem(GDP_DRAFT_KEY, 'existing GDP draft');
  change('ia_H70','20'); change('ie_G19','3');
  toggle('ia'); toggle('ia'); expect(field('ia_H70').value).toBe('20');
  click('Save Section I draft');
  expect(sessionStorage.getItem(GDP_DRAFT_KEY)).toBe('existing GDP draft');
  const saved = JSON.parse(sessionStorage.getItem(HYDROCARBON_DRAFT_KEY)).values;
  expect(saved.ia_H70).toBe('20'); expect(saved.ie_G19).toBe('3');
  expect(Object.keys(saved)).toHaveLength(HYDROCARBON_FIELDS.length);
  act(() => root.unmount()); root = createRoot(container);
  act(() => root.render(<HydrocarbonUpdateForm displayOnly={false} />));
  expect(field('ia_H70').value).toBe('20');
});

test("invalid shares block saving and reveal the relevant collapsed accordion", () => {
  change('ic_D43','90'); toggle('ic');
  click('Save Section I draft');
  expect(sessionStorage.getItem(HYDROCARBON_DRAFT_KEY)).toBeNull();
  expect(field('ic_D43').getAttribute('aria-invalid')).toBe('true');
  expect(document.activeElement).toBe(field('ic_D43'));
  expect(container.textContent).toContain('90%');
});

test("global clear and restore include collapsed sections while retaining hidden values", async () => {
  change('ia_H70','20'); toggle('ia');
  await act(async () => { click('Clear fields'); }); toggle('ia');
  expect([...container.querySelectorAll('input')].every((input) => input.value === '')).toBe(true);
  await act(async () => { click('Restore defaults'); });
  click('Save Section I draft');
  expect(JSON.parse(sessionStorage.getItem(HYDROCARBON_DRAFT_KEY)).values).toEqual(INITIAL_HYDROCARBON_VALUES);
  Swal.fire.mockResolvedValueOnce({isConfirmed:false});
  await act(async () => { click('Clear fields'); });
  expect(field('ie_G19').value).toBe('2');
});

test("storage failure does not falsely report a saved draft", () => {
  const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('Storage unavailable'); });
  click('Save Section I draft');
  expect(container.textContent).toContain('Draft could not be saved');
  setItem.mockRestore();
});
