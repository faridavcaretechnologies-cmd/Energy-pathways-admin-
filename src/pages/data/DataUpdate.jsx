import RemainingWorkbookPage from './pages/RemainingWorkbookPage';
import EmptySheetPage from './pages/EmptySheetPage';
import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiRotateCcw, FiSave } from "react-icons/fi";
import Layout from "../../components/Layout";

// Workbook pages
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

function ReadOnlyDraftControls({ sheet }) {
  return <div className="sticky bottom-3 z-20 mt-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-800">Section {sheet} inputs</p>
        <p className="mt-1 text-xs text-gray-500">Data entry is currently unavailable.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-medium text-gray-600 opacity-50 cursor-not-allowed"><FiRotateCcw aria-hidden="true" />Restore defaults</button>
        <button type="button" disabled className="rounded-lg px-3 py-2.5 text-xs font-medium text-red-600 opacity-50 cursor-not-allowed">Clear fields</button>
        <button type="button" disabled className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm opacity-50 cursor-not-allowed"><FiSave aria-hidden="true" />Save Section {sheet} draft</button>
      </div>
    </div>
  </div>;
}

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
  const sheetParam = requestedSheet.startsWith("XVII.") ? "XVII" : requestedSheet;
  const [currentSheet, setCurrentSheet] = useState(sheetParam);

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
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin/data-upload")}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition"
              title="Back to Data Upload"
            >
              <FiArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl lg:text-[28px] font-bold text-gray-900 tracking-tight">
              Update {currentSheet} Data
            </h1>
          </div>
          <p className="text-sm text-gray-500 mt-1 pl-9">
            {SHEET_DESCRIPTIONS[currentSheet] || `Update ${currentSheet} projection data`}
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
          <span className="text-gray-700 font-medium">Update {currentSheet} Data</span>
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
                aria-describedby={`topic-${sheet}`}
                onMouseEnter={event => positionTopic(event.currentTarget)}
                onFocus={event => positionTopic(event.currentTarget)}
                className={`group px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  isSelected
                    ? "bg-[#2563eb] text-white shadow-sm ring-2 ring-blue-500/20"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200/80"
                }`}
              >
                {sheet}
                <span id={`topic-${sheet}`} role="tooltip"
                  className="pointer-events-none invisible fixed z-50 w-max max-w-[calc(100vw-16px)] rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-medium text-white shadow-md group-hover:visible group-focus-visible:visible">
                  {SHEET_TOPICS[sheet]}
                  <span className="absolute -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900" style={{ left: "var(--arrow)" }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sheet Content: Dedicated form for each workbook section */}
      {currentSheet === "GDP" && <GdpUpdateForm />}
      {currentSheet === "I" && <HydrocarbonUpdateForm />}
      {currentSheet === "II" && <NuclearUpdateForm />}
      {currentSheet === "III" && <HydroElectricUpdateForm />}
      {currentSheet === "IV" && <RenewableUpdateForm />}
      {currentSheet === "V" && <BioenergyUpdateForm />}
      {currentSheet === "VI" && <WasteUpdateForm />}
      {currentSheet === "VII" && <GridStorageUpdateForm />}
      {currentSheet === "VIII" && <HydrogenUpdateForm />}
      {['XV', 'XVI'].includes(currentSheet) && <EmptySheetPage sheet={currentSheet} />}
      {['IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XVII'].includes(currentSheet) && <RemainingWorkbookPage key={currentSheet} sheet={currentSheet} />}
      {currentSheet !== "GDP" && <ReadOnlyDraftControls sheet={currentSheet} />}
    </Layout>
  );
};

export default DataUpdate;
