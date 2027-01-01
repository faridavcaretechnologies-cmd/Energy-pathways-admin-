import { tooltipSources } from '../utils/tooltipSources';
import { rangeRefs } from '../utils/powerCalculation';
import buildingModels from '../schemas/buildingFormulas.json';
import transportModels from '../schemas/transportFormulas.json';
import Gdp from '../pages/GdpUpdateForm';
import Settings from '../pages/SettingsPage';
import DataSheet from '../pages/DataSheetUpdateForm';
import { fetchGdpInputs } from '../api/gdpApi';
import { GDP_API_VALUES } from '../../../testFixtures/sheetValues';
jest.mock('../api/gdpApi', () => ({ fetchGdpInputs: jest.fn() }));
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import SectionDraft from '../components/SectionDraft';
import Hydrocarbon from '../pages/HydrocarbonUpdateForm';
import Nuclear from '../pages/NuclearUpdateForm';
import Hydro from '../pages/HydroElectricUpdateForm';
import Renewable from '../pages/RenewableUpdateForm';
import Bioenergy from '../pages/BioenergyUpdateForm';
import Waste from '../pages/WasteUpdateForm';
import Grid from '../pages/GridStorageUpdateForm';
import Hydrogen from '../pages/HydrogenUpdateForm';
import Remaining from '../pages/RemainingWorkbookPage';
import { HYDROCARBON_API_VALUES } from '../../../testFixtures/sheetValues';
import { fetchHydrocarbonInputs } from '../api/hydrocarbonApi';
import { fetchSheetInputs } from '../api/sheetInputsApi';

jest.mock('../api/sheetInputsApi', () => ({ fetchSheetInputs: jest.fn() }));
jest.mock('../api/hydrocarbonApi', () => ({ fetchHydrocarbonInputs: jest.fn() }));

// Inspect every table passed to the renderer without mounting thousands of inputs.
const mockTables = new Map();
jest.mock('../components/WorkbookInputTable', () => props => {
  if (!props.headingOnly) mockTables.set(props.rows, props);
  return null;
});

const pages = { GDP: Gdp, 'Data Sheet': DataSheet, 'Global assumptions': Settings, Constants: Settings, Preferences: Settings, I: Hydrocarbon, II: Nuclear, III: Hydro, IV: Renewable,
  V: Bioenergy, VI: Waste, VII: Grid, VIII: Hydrogen,
  IX: Remaining, X: Remaining, XI: Remaining, XII: Remaining,
  XIII: Remaining, XIV: Remaining, XVII: Remaining };

test.each(Object.entries(pages))('%s checks all table inputs and result explanations', async (sheet, Page) => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  sessionStorage.clear();
  fetchGdpInputs.mockResolvedValue({ values: GDP_API_VALUES, metadata: {} });
  fetchHydrocarbonInputs.mockResolvedValue(HYDROCARBON_API_VALUES);
  fetchSheetInputs.mockImplementation(async (_, fields) => Object.fromEntries(fields.map(f => [f.key, '1'])));
  const container = document.createElement('div');
  const root = createRoot(container);
  const problems = [];
  const supporting = new Set();
  let tables = 0, inputs = 0, presets = 0, results = 0;
  function inspect() {
    expect(mockTables.size).toBeGreaterThan(0);
    for (const { title, rows, form } of mockTables.values()) {
      tables++;
      for (const row of rows) {
        if (row.chosen) continue;
        row.cells.forEach((field, index) => {
          const calculation = row.calculations?.[index];
          if (calculation) {
            for (const field of calculation.supporting || []) {
              expect(supporting.has(field.key)).toBe(false);
              supporting.add(field.key);
              expect(Number.isFinite(Number(field.raw))).toBe(true);
            }
            const sources = tooltipSources(calculation);
            if (!sources.length || sources.length > 5 || sources.some(line => !line.trim() || /[\n≈]|Decimal conversion =/.test(line))) {
              problems.push([title, row.label, index, sources]);
            }
            if (calculation.preset) presets++;
            else results++;
            if (!calculation.formula?.trim()) problems.push([title, row.label, index, 'no explanation']);
          } else if (field?.key) {
            inputs++;
            if (!(field.key in form.values)) problems.push([title, field.key, 'no input mapping']);
          }
        });
      }
    }
    mockTables.clear();
  }
  try {
    const page = Page === Gdp ? <Gdp displayOnly={false} /> : <Page sheet={sheet} />;
    await act(async () => root.render([DataSheet, Gdp, Settings].includes(Page) ? page : <SectionDraft sheet={sheet}>{page}</SectionDraft>));
    if (sheet === 'Preferences') {
      expect(container.querySelectorAll('select:not(:disabled)').length).toBeGreaterThan(0);
      return;
    }
    inspect();
    for (const tab of [...container.querySelectorAll('[role="tab"]')].slice(1)) {
      await act(async () => tab.click());
      inspect();
    }
    if (process.env.TABLE_AUDIT) console.log({ sheet, tables, inputs, presets, results });
    const expectedPresets = { I: 57, II: 35, V: 37, VI: 11, VII: 9, X: 33, XI: 1, XII: 3, XIV: 7, XVII: 6 };
    const expectedSupporting = { I: 2, V: 1, VI: 3, X: 34, XI: 34, XII: 29 };
    expect(supporting.size).toBe(expectedSupporting[sheet] || 0);
    // INDEX can select any cell in these ranges, including the two interior levels.
    const ranges = {
      X: ['xb', buildingModels.xb, ['G36', 'G41', 'H118']],
      XII: ['xiia', transportModels.xiia, ['R1423', 'S1423', 'R1429', 'S1429']]
    };
    if (ranges[sheet]) {
      const [id, model, selectors] = ranges[sheet];
      for (const selector of selectors) {
        const range = model[selector].match(/INDEX\(([A-Z]+\d+:[A-Z]+\d+)/)[1];
        for (const cell of rangeRefs(range)) {
          const inputs = typeof model[cell] === 'number' ? [cell] : model[cell].match(/[A-Z]+\d+/g);
          for (const ref of inputs) expect(supporting).toContain('preset_' + id + '_' + ref);
        }
      }
    }
    expect(presets).toBe(expectedPresets[sheet] || 0);
    expect(problems.slice(0, 8)).toEqual([]);
  } finally {
    act(() => root.unmount());
    mockTables.clear();
  }
});
