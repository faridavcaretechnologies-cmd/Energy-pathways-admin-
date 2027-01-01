import { SheetStatusSlot } from './components/SheetLoadedBadge';
import AssumptionsExplained from './pages/AssumptionsExplained';
import { ASSUMPTIONS, ScenarioContext, scenarioFields, selections } from './config/assumptions';
import { readDraft } from './utils/drafts';
import useSheetInputs from './hooks/useSheetInputs';
import RemainingWorkbookPage from './pages/RemainingWorkbookPage';
import EmptySheetPage from './pages/EmptySheetPage';
import { useState, useEffect, useRef, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import SectionDraft from "./components/SectionDraft";
import { FiArrowLeft } from "react-icons/fi";
import Layout from "../../components/Layout";

// Workbook pages
import SettingsPage from './pages/SettingsPage';
import SharedSources from './components/SharedSources';
import { settings } from './utils/sharedInputs';
import DataSheetUpdateForm from "./pages/DataSheetUpdateForm";
import GdpUpdateForm from "./pages/GdpUpdateForm";
import HydrocarbonUpdateForm from "./pages/HydrocarbonUpdateForm";
import NuclearUpdateForm from "./pages/NuclearUpdateForm";
import HydroElectricUpdateForm from "./pages/HydroElectricUpdateForm";
import RenewableUpdateForm from "./pages/RenewableUpdateForm";
import BioenergyUpdateForm from "./pages/BioenergyUpdateForm";
import WasteUpdateForm from "./pages/WasteUpdateForm";
import GridStorageUpdateForm from "./pages/GridStorageUpdateForm";
import HydrogenUpdateForm from "./pages/HydrogenUpdateForm";

import { SHEET_TOPICS } from "./config/sheetTopics";

const ALL_SHEETS = Object.keys(SHEET_TOPICS);

// Fixed positioning keeps the tooltip outside the horizontal scroll clip.
function positionTopic(button) {
  const tip = button.querySelector('[role="tooltip"]');
  const rect = button.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  const left = Math.max(8, Math.min(center - tip.offsetWidth / 2, window.innerWidth - tip.offsetWidth - 8));
  tip.style.left = left + "px";
  tip.style.bottom = window.innerHeight - rect.top + 5 + "px";
  tip.style.setProperty("--arrow", center - left + "px");
}

const SHEET_DESCRIPTIONS = {
  'Global assumptions': SHEET_TOPICS['Global assumptions'],
  Constants: SHEET_TOPICS.Constants,
  Preferences: SHEET_TOPICS.Preferences,
  "Data Sheet": "Source inputs and calculated projections for generation, fuels, storage and trade",
  GDP: "GDP growth assumptions and editable demand inputs for transport, buildings, industry, telecom and cooking",
  I: "Category I: Hydrocarbon Fuel Power Generation (Gas, Coal, CCS, Balancing & Diesel)",
  II: "Category II: Nuclear Power Generation (Capacity, Plant Load Factors & Capex/Opex)",
  III: "Category III: Hydro Electric Power Generation (Run-of-River, Storage Dam & Pumped Hydro)",
  IV: "Category IV: Renewable Power Generation (Solar PV, Wind Onshore/Offshore, Small Hydro & Distributed PV)",
  V: "Category V: Bioenergy Power & Feedstock Generation (Biomass, 1G/2G Biofuels, Algae & Feedstock)",
  VI: "Category VI: Waste-to-Energy & Residuals (Municipal Solid Waste & Industrial Waste)",
  VII: "Category VII: Electricity Grid, Transmission, Storage & Balancing (Trade, T&D Losses & Battery Storage)",
  VIII: "Category VIII: Hydrogen Economy & Clean Fuels (Electrolysers, Fuel Cells & Storage)",
  IX: "Temperature stress",
  X: "Buildings",
  XI: "Industry",
  XII: "Transport",
  XIII: "Cooking",
  XIV: "Agriculture",
  XV: "No worksheet available",
  XVI: "No worksheet available",
  XVII: "Refining and energy trade",
};

const DataUpdate = () => {
  const switcher = useRef(null);
  useEffect(() => {
    const reposition = () => switcher.current?.querySelectorAll("button:hover, button:focus-visible").forEach(positionTopic);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    return () => {
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Selected sheet from query param, default to GDP
  const requestedSheet = searchParams.get("sheet") || "GDP";
  const normalizedSheet = /^data\s*sheet$/i.test(requestedSheet) ? "Data Sheet" : requestedSheet.startsWith("XVII.") ? "XVII" : requestedSheet;
  const sheetParam = ALL_SHEETS.includes(normalizedSheet) ? normalizedSheet : "GDP";
  const [statusSlot, setStatusSlot] = useState(null);
  const [currentSheet, setCurrentSheet] = useState(sheetParam);
  const api = useSheetInputs(ASSUMPTIONS, scenarioFields);
  const choices = useMemo(() => currentSheet === ASSUMPTIONS ? null : selections(api.values, readDraft(ASSUMPTIONS)), [api.values, currentSheet]);
  const pageTitle = currentSheet === ASSUMPTIONS || currentSheet === "Data Sheet" || Object.hasOwn(settings, currentSheet) ? currentSheet : `Update ${currentSheet} Data`;

  // Sync state if URL search param changes
  useEffect(() => {
    if (sheetParam) {
      setCurrentSheet(sheetParam);
    }
  }, [sheetParam]);

  const handleSelectSheet = (sheetName) => {
    setCurrentSheet(sheetName);
    setSearchParams({ sheet: sheetName });
  };

  return (
    <Layout>
      {/* Top Header: Title, Subtitle & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate("/admin/data-upload")}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition"
              title="Back to Data Upload"
            >
              <FiArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl lg:text-[28px] font-bold text-gray-900 tracking-tight">
              {pageTitle}
            </h1>
            <div ref={setStatusSlot} className="empty:hidden" />
          </div>
          <p className="text-sm text-gray-500 mt-1 pl-9">
            {SHEET_DESCRIPTIONS[currentSheet] || SHEET_TOPICS[currentSheet] || `Update ${currentSheet} projection data`}
          </p>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-sm text-gray-400 self-start sm:self-auto">
          <span
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={() => navigate("/admin/data-upload")}
          >
            Data Upload
          </span>
          <span className="text-gray-400">&gt;</span>
          <span className="text-gray-700 font-medium">{pageTitle}</span>
        </div>
      </div>

      {/* Sheet Switcher Pills (Horizontal Scrollable) */}
      <div ref={switcher} className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-3 mb-5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2">
            Sheets:
          </span>
          {ALL_SHEETS.map((sheet) => {
            const isSelected = currentSheet === sheet;
            return (
              <button
                key={sheet}
                onClick={() => handleSelectSheet(sheet)}
                aria-label={sheet}
                aria-describedby={`topic-${sheet.replace(/ /g, '-')}`}
                onMouseEnter={event => positionTopic(event.currentTarget)}
                onFocus={event => positionTopic(event.currentTarget)}
                className={`group px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  isSelected
                    ? "bg-[#2563eb] text-white shadow-sm ring-2 ring-blue-500/20"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200/80"
                }`}
              >
                {sheet}
                <span id={`topic-${sheet.replace(/ /g, '-')}`} role="tooltip"
                  className="pointer-events-none invisible fixed z-50 w-max max-w-[calc(100vw-16px)] rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-medium text-white shadow-md group-hover:visible group-focus-visible:visible">
                  {SHEET_TOPICS[sheet]}
                  <span className="absolute -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900" style={{ left: "var(--arrow)" }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <SheetStatusSlot.Provider value={statusSlot}>
      <ScenarioContext.Provider value={choices}>
      {currentSheet === ASSUMPTIONS && <AssumptionsExplained api={api} />}
      {Object.hasOwn(settings, currentSheet) && <SettingsPage key={currentSheet} sheet={currentSheet} />}
      {currentSheet === "Data Sheet" && <DataSheetUpdateForm />}
      {currentSheet === "GDP" && <GdpUpdateForm displayOnly={false} />}
      {["XV", "XVI"].includes(currentSheet) && <EmptySheetPage sheet={currentSheet} />}
      {!Object.hasOwn(settings, currentSheet) && ![ASSUMPTIONS, "GDP", "Data Sheet", "XV", "XVI"].includes(currentSheet) && <SectionDraft key={currentSheet} sheet={currentSheet}>
      <SharedSources sheet={currentSheet}>
      {currentSheet === "I" && <HydrocarbonUpdateForm />}
      {currentSheet === "II" && <NuclearUpdateForm />}
      {currentSheet === "III" && <HydroElectricUpdateForm />}
      {currentSheet === "IV" && <RenewableUpdateForm />}
      {currentSheet === "V" && <BioenergyUpdateForm />}
      {currentSheet === "VI" && <WasteUpdateForm />}
      {currentSheet === "VII" && <GridStorageUpdateForm />}
      </SharedSources>
      {currentSheet === "VIII" && <HydrogenUpdateForm />}
      {['IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XVII'].includes(currentSheet) && <RemainingWorkbookPage key={currentSheet} sheet={currentSheet} />}
      </SectionDraft>}
      </ScenarioContext.Provider>
      </SheetStatusSlot.Provider>
    </Layout>
  );
};

export default DataUpdate;
