import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Layout from "../../components/Layout";

// All 19 Form Components
import GdpUpdateForm from "./GdpUpdateForm";
import HydrocarbonUpdateForm from "./HydrocarbonUpdateForm";
import NuclearUpdateForm from "./NuclearUpdateForm";
import HydroElectricUpdateForm from "./HydroElectricUpdateForm";
import RenewableUpdateForm from "./RenewableUpdateForm";
import BioenergyUpdateForm from "./BioenergyUpdateForm";
import WasteUpdateForm from "./WasteUpdateForm";
import GridStorageUpdateForm from "./GridStorageUpdateForm";
import HydrogenUpdateForm from "./HydrogenUpdateForm";
import TemperatureUpdateForm from "./TemperatureUpdateForm";
import BuildingsUpdateForm from "./BuildingsUpdateForm";
import IndustryUpdateForm from "./IndustryUpdateForm";
import TransportUpdateForm from "./TransportUpdateForm";
import CookingUpdateForm from "./CookingUpdateForm";
import AgricultureUpdateForm from "./AgricultureUpdateForm";
import ReservesUpdateForm from "./ReservesUpdateForm";
import TelecomUpdateForm from "./TelecomUpdateForm";
import RefineryUpdateForm from "./RefineryUpdateForm";
import ImportsUpdateForm from "./ImportsUpdateForm";

const ALL_SHEETS = [
  "GDP", "I", "II", "III", "IV",
  "V", "VI", "VII", "VIII", "IX",
  "X", "XI", "XII", "XIII", "XIV",
  "XV", "XVI", "XVII.a", "XVII.b"
];

const SHEET_DESCRIPTIONS = {
  GDP: "Macroeconomic projections, state GDP growth rates, population baselines and sector demand drivers",
  I: "Category I: Hydrocarbon Fuel Power Generation (Gas, Coal, CCS, Balancing & Diesel)",
  II: "Category II: Nuclear Power Generation (Capacity, Plant Load Factors & Capex/Opex)",
  III: "Category III: Hydro Electric Power Generation (Run-of-River, Storage Dam & Pumped Hydro)",
  IV: "Category IV: Renewable Power Generation (Solar PV, Wind Onshore/Offshore, Small Hydro & Distributed PV)",
  V: "Category V: Bioenergy Power & Feedstock Generation (Biomass, 1G/2G Biofuels, Algae & Feedstock)",
  VI: "Category VI: Waste-to-Energy & Residuals (Municipal Solid Waste & Industrial Waste)",
  VII: "Category VII: Electricity Grid, Transmission, Storage & Balancing (Trade, T&D Losses & Battery Storage)",
  VIII: "Category VIII: Hydrogen Economy & Clean Fuels (Electrolysers, Fuel Cells & Storage)",
  IX: "Category IX: Ambient & Historical Temperature Baselines",
  X: "Category X: Residential & Commercial Buildings Energy Demand (Space Conditioning & Appliances)",
  XI: "Category XI: Industrial Sector Energy Demand & Material Production (Steel, Cement, Chemicals, etc.)",
  XII: "Category XII: Transport Sector Demand & Fleet Technologies (Passenger, Freight, Aviation & Maritime)",
  XIII: "Category XIII: Clean Cooking Energy & Fuel Transitions (LPG, PNG, Biogas & Electric Cooking)",
  XIV: "Category XIV: Agriculture & Land Use Energy Demand (Farm Equipment, Irrigation & Fertilizer)",
  XV: "Category XV: Fossil Fuel Reserves & Extraction Trajectories (Coal, Crude Oil & Natural Gas)",
  XVI: "Category XVI: Telecommunications Sector Energy & Tower Backup Power (Grid, DG & Solar-Hybrid)",
  "XVII.a": "Category XVII.a: Petroleum Refining & Petrochemicals Processing (Crude Distillation & Operations)",
  "XVII.b": "Category XVII.b: Energy Imports, Exports & International Prices (Global Fossil Fuel Prices & Fuel Balances)"
};

const DataUpdate = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Selected sheet from query param, default to GDP
  const sheetParam = searchParams.get("sheet") || "GDP";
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
      <div className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-3 mb-5 overflow-x-auto">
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
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  isSelected
                    ? "bg-[#2563eb] text-white shadow-sm ring-2 ring-blue-500/20"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200/80"
                }`}
              >
                {sheet}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sheet Content: Dedicated form for each of the 19 sheets */}
      <div className="data-update-form">
        {currentSheet === "GDP" && <GdpUpdateForm />}
        {currentSheet === "I" && <HydrocarbonUpdateForm />}
        {currentSheet === "II" && <NuclearUpdateForm />}
        {currentSheet === "III" && <HydroElectricUpdateForm />}
        {currentSheet === "IV" && <RenewableUpdateForm />}
        {currentSheet === "V" && <BioenergyUpdateForm />}
        {currentSheet === "VI" && <WasteUpdateForm />}
        {currentSheet === "VII" && <GridStorageUpdateForm />}
        {currentSheet === "VIII" && <HydrogenUpdateForm />}
        {currentSheet === "IX" && <TemperatureUpdateForm />}
        {currentSheet === "X" && <BuildingsUpdateForm />}
        {currentSheet === "XI" && <IndustryUpdateForm />}
        {currentSheet === "XII" && <TransportUpdateForm />}
        {currentSheet === "XIII" && <CookingUpdateForm />}
        {currentSheet === "XIV" && <AgricultureUpdateForm />}
        {currentSheet === "XV" && <ReservesUpdateForm />}
        {currentSheet === "XVI" && <TelecomUpdateForm />}
        {currentSheet === "XVII.a" && <RefineryUpdateForm />}
        {currentSheet === "XVII.b" && <ImportsUpdateForm />}
      </div>
    </Layout>
  );
};

export default DataUpdate;
