import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  FiBarChart2,
  FiUsers,
  FiTruck,
  FiTrendingUp,
  FiChevronDown,
  FiChevronUp,
  FiRotateCcw,
  FiSave,
  FiInfo,
  FiArrowLeft
} from "react-icons/fi";
import Swal from "sweetalert2";
import Layout from "../../components/Layout";
import GdpUpdateForm from "./GdpUpdateForm";
import HydrocarbonUpdateForm from "./HydrocarbonUpdateForm";
import NuclearUpdateForm from "./NuclearUpdateForm";
import HydroElectricUpdateForm from "./HydroElectricUpdateForm";
import RenewableUpdateForm from "./RenewableUpdateForm";
import BioenergyUpdateForm from "./BioenergyUpdateForm";
import TdLossesUpdateForm from "./TdLossesUpdateForm";

const YEARS = ["2021", "2025", "2030", "2035", "2040", "2045", "2050"];
const LEVELS = ["Level 1", "Level 2", "Level 3", "Level 4"];

const ALL_SHEETS = [
  "GDP", "I", "II", "III", "IV",
  "V", "VI", "VII", "VIII", "IX",
  "X", "XI", "XII", "XIII", "XIV",
  "XV", "XVI", "XVII.a", "XVII.b"
];

const toast = (icon, title, text) =>
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    text,
    showConfirmButton: false,
    timer: 2200,
    timerProgressBar: true
  });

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

  // Collapsible whole-card toggles
  const [growthCardOpen, setGrowthCardOpen] = useState(true);
  const [passengerCardOpen, setPassengerCardOpen] = useState(true);
  const [freightCardOpen, setFreightCardOpen] = useState(true);

  // Sub-accordions for Passenger & Freight
  const [passengerHighOpen, setPassengerHighOpen] = useState(true);
  const [passengerMediumOpen, setPassengerMediumOpen] = useState(true);
  const [freightHighOpen, setFreightHighOpen] = useState(true);
  const [freightMediumOpen, setFreightMediumOpen] = useState(true);

  // Form state
  const [formData, setFormData] = useState({});

  const handleInputChange = (section, scenario, levelOrYear, yearOrVal, val) => {
    const key = `${section}_${scenario}_${levelOrYear}_${yearOrVal}`;
    setFormData((prev) => ({ ...prev, [key]: val }));
  };

  const getInputValue = (section, scenario, levelOrYear, yearOrVal) => {
    const key = `${section}_${scenario}_${levelOrYear}_${yearOrVal}`;
    return formData[key] || "";
  };

  // Reset form
  const handleReset = () => {
    setFormData({});
    toast("info", "Form Reset", "All projection inputs have been cleared.");
  };

  // Save data
  const handleSaveData = () => {
    toast("success", "Data Saved", `Projections for sheet "${currentSheet}" saved successfully.`);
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
            {currentSheet === "GDP"
              ? "Update GDP growth, transport demand, buildings, industry, telecom & cooking baseline projection data"
              : currentSheet === "I"
                ? "Update Category I: Hydrocarbon Fuel Power Generation (I.a Gas, I.b Coal, I.c CCS, I.d Balancing & I.e Diesel)"
                : currentSheet === "II"
                  ? "Update Category II: Nuclear Power Generation"
                  : currentSheet === "III"
                    ? "Update Category III: Hydro Electric Power Generation"
                    : currentSheet === "IV"
                      ? "Update Category IV: Renewable Power Generation (IV.a Solar PV, IV.c.1 Onshore Wind, IV.c.2 Offshore Wind, IV.d Small Hydro, IV.e Distributed Solar PV)"
                      : currentSheet === "V"
                        ? "Update Category V: Bioenergy Power & Feedstock Generation (V.a Biomass Electricity, V.b 1st & 2nd Gen Biofuels, V.c Advanced Algae Biofuels, V.d Bio-feedstock Production)"
                        : currentSheet === "VII"
                          ? "Update Category VII: Electricity Distribution, Storage & Balancing (VII.b-KS T&D Technical & Commercial Losses)"
                          : `Update ${currentSheet} projection data`}
          </p>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-sm text-gray-400 self-start sm:self-auto">
          {/* <span
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={() => navigate("/admin/data-upload")}
          >
            Home
          </span>
          <span className="text-gray-400">&gt;</span> */}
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
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${isSelected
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

      {/* Sheet Content: If GDP, I, II, III, IV, V, or VII, render dedicated comprehensive forms */}
      {currentSheet === "GDP" ? (
        <GdpUpdateForm />
      ) : currentSheet === "I" ? (
        <HydrocarbonUpdateForm />
      ) : currentSheet === "II" ? (
        <NuclearUpdateForm />
      ) : currentSheet === "III" ? (
        <HydroElectricUpdateForm />
      ) : currentSheet === "IV" ? (
        <RenewableUpdateForm />
      ) : currentSheet === "V" ? (
        <BioenergyUpdateForm />
      ) : currentSheet === "VII" ? (
        <TdLossesUpdateForm />
      ) : (
        <>
          {/* Blue Info Alert Banner */}
          <div className="bg-[#edf5fe] border border-[#bfdbfe] rounded-xl p-3.5 mb-5 flex items-center gap-3 text-sm text-[#1e40af]">
            <FiInfo className="text-lg shrink-0 text-[#2563eb]" />
            <span>Update projection data for sheet "{currentSheet}" below and click Save.</span>
          </div>

          {/* 1. Growth Rate Projections */}
          <div className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-5 lg:p-6 mb-5 transition-all duration-200">
            <button
              type="button"
              onClick={() => setGrowthCardOpen(!growthCardOpen)}
              className="w-full flex items-center justify-between text-left cursor-pointer select-none group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                  <FiBarChart2 className="text-lg" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-gray-900 group-hover:text-[#2563eb] transition-colors">
                    1. {currentSheet} Growth Rate Projections
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Update {currentSheet} growth rate (%) for each scenario and year.
                  </p>
                </div>
              </div>
              <div className="text-gray-400 group-hover:text-gray-700 transition-colors p-1">
                {growthCardOpen ? (
                  <FiChevronUp className="text-xl" />
                ) : (
                  <FiChevronDown className="text-xl" />
                )}
              </div>
            </button>

            {/* Table content when expanded */}
            {growthCardOpen && (
              <div className="mt-4 pt-4 border-t border-gray-100 overflow-x-auto animate-in fade-in duration-150">
                <table className="w-full text-left text-sm border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase">
                      <th className="py-2.5 px-3 w-[160px]">Scenario</th>
                      {YEARS.map((year) => (
                        <th key={year} className="py-2.5 px-2 text-center font-semibold text-gray-700">
                          {year}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {/* High Growth Row */}
                    <tr>
                      <td className="py-3 px-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#ecfbf3] text-[#16a34a] border border-[#d1fae5] font-semibold text-xs">
                          <FiTrendingUp className="text-sm" />
                          <span>High Growth</span>
                        </div>
                      </td>
                      {YEARS.map((year) => (
                        <td key={year} className="py-3 px-2">
                          <input
                            type="text"
                            placeholder="e.g. 6.5"
                            value={getInputValue("growth", "high", "val", year)}
                            onChange={(e) =>
                              handleInputChange("growth", "high", "val", year, e.target.value)
                            }
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                          />
                        </td>
                      ))}
                    </tr>

                    {/* Medium Growth Row */}
                    <tr>
                      <td className="py-3 px-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#fef4ea] text-[#ea580c] border border-[#ffedd5] font-semibold text-xs">
                          <FiTrendingUp className="text-sm" />
                          <span className="text-nowrap">Medium Growth</span>
                        </div>
                      </td>
                      {YEARS.map((year) => (
                        <td key={year} className="py-3 px-2">
                          <input
                            type="text"
                            placeholder="e.g. 6.5"
                            value={getInputValue("growth", "medium", "val", year)}
                            onChange={(e) =>
                              handleInputChange("growth", "medium", "val", year, e.target.value)
                            }
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                          />
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 2. Passenger Transport Demand Projections */}
          <div className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-5 lg:p-6 mb-5 transition-all duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                onClick={() => setPassengerCardOpen(!passengerCardOpen)}
                className="flex items-center gap-3 cursor-pointer select-none group flex-1"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                  <FiUsers className="text-lg" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-gray-900 group-hover:text-[#2563eb] transition-colors">
                    2. Passenger Transport Demand Projections
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Update passenger transport demand values for each level under both scenarios.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="bg-blue-50 text-[#2563eb] border border-blue-100 text-xs px-3 py-1 rounded-full font-medium">
                  Demand in Million Passenger-km
                </span>
                <button
                  type="button"
                  onClick={() => setPassengerCardOpen(!passengerCardOpen)}
                  className="text-gray-400 hover:text-gray-700 transition-colors p-1"
                >
                  {passengerCardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
                </button>
              </div>
            </div>

            {passengerCardOpen && (
              <div className="pt-6 animate-in fade-in duration-150">
                {/* High Growth Accordion */}
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={() => setPassengerHighOpen(!passengerHighOpen)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#ecfbf3] border border-[#d1fae5] text-left transition select-none hover:bg-[#e1f8ed]"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#16a34a]">
                      <FiTruck className="text-base" />
                      <span>High Growth</span>
                    </div>
                    <div className="text-[#16a34a]">
                      {passengerHighOpen ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                  </button>

                  {passengerHighOpen && (
                    <div className="pt-3 overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse min-w-[760px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500">
                            <th className="py-2 px-3 w-[120px]">Level</th>
                            {YEARS.map((year) => (
                              <th key={year} className="py-2 px-2 text-center text-xs font-semibold text-gray-700">
                                {year}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {LEVELS.map((level) => (
                            <tr key={level}>
                              <td className="py-2.5 px-3 font-semibold text-xs text-gray-700">
                                {level}
                              </td>
                              {YEARS.map((year) => (
                                <td key={year} className="py-2.5 px-2">
                                  <input
                                    type="text"
                                    placeholder="e.g. 1250"
                                    value={getInputValue("passenger", "high", level, year)}
                                    onChange={(e) =>
                                      handleInputChange("passenger", "high", level, year, e.target.value)
                                    }
                                    className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Medium Growth Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setPassengerMediumOpen(!passengerMediumOpen)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#fef4ea] border border-[#ffedd5] text-left transition select-none hover:bg-[#fee9d6]"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#ea580c]">
                      <FiTruck className="text-base" />
                      <span>Medium Growth</span>
                    </div>
                    <div className="text-[#ea580c]">
                      {passengerMediumOpen ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                  </button>

                  {passengerMediumOpen && (
                    <div className="pt-3 overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse min-w-[760px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500">
                            <th className="py-2 px-3 w-[120px]">Level</th>
                            {YEARS.map((year) => (
                              <th key={year} className="py-2 px-2 text-center text-xs font-semibold text-gray-700">
                                {year}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {LEVELS.map((level) => (
                            <tr key={level}>
                              <td className="py-2.5 px-3 font-semibold text-xs text-gray-700">
                                {level}
                              </td>
                              {YEARS.map((year) => (
                                <td key={year} className="py-2.5 px-2">
                                  <input
                                    type="text"
                                    placeholder="e.g. 1250"
                                    value={getInputValue("passenger", "medium", level, year)}
                                    onChange={(e) =>
                                      handleInputChange("passenger", "medium", level, year, e.target.value)
                                    }
                                    className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 3. Freight Transport Demand Projections */}
          <div className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-5 lg:p-6 mb-6 transition-all duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                onClick={() => setFreightCardOpen(!freightCardOpen)}
                className="flex items-center gap-3 cursor-pointer select-none group flex-1"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                  <FiTruck className="text-lg" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-gray-900 group-hover:text-[#2563eb] transition-colors">
                    3. Freight Transport Demand Projections
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Update freight transport demand values for each level under both scenarios.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="bg-blue-50 text-[#2563eb] border border-blue-100 text-xs px-3 py-1 rounded-full font-medium">
                  Demand in Million Tonne-km
                </span>
                <button
                  type="button"
                  onClick={() => setFreightCardOpen(!freightCardOpen)}
                  className="text-gray-400 hover:text-gray-700 transition-colors p-1"
                >
                  {freightCardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
                </button>
              </div>
            </div>

            {freightCardOpen && (
              <div className="pt-6 animate-in fade-in duration-150">
                {/* High Growth Accordion */}
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={() => setFreightHighOpen(!freightHighOpen)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#ecfbf3] border border-[#d1fae5] text-left transition select-none hover:bg-[#e1f8ed]"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#16a34a]">
                      <FiTruck className="text-base" />
                      <span>High Growth</span>
                    </div>
                    <div className="text-[#16a34a]">
                      {freightHighOpen ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                  </button>

                  {freightHighOpen && (
                    <div className="pt-3 overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse min-w-[760px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500">
                            <th className="py-2 px-3 w-[120px]">Level</th>
                            {YEARS.map((year) => (
                              <th key={year} className="py-2 px-2 text-center text-xs font-semibold text-gray-700">
                                {year}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {LEVELS.map((level) => (
                            <tr key={level}>
                              <td className="py-2.5 px-3 font-semibold text-xs text-gray-700">
                                {level}
                              </td>
                              {YEARS.map((year) => (
                                <td key={year} className="py-2.5 px-2">
                                  <input
                                    type="text"
                                    placeholder="e.g. 1250"
                                    value={getInputValue("freight", "high", level, year)}
                                    onChange={(e) =>
                                      handleInputChange("freight", "high", level, year, e.target.value)
                                    }
                                    className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Medium Growth Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setFreightMediumOpen(!freightMediumOpen)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#fef4ea] border border-[#ffedd5] text-left transition select-none hover:bg-[#fee9d6]"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#ea580c]">
                      <FiTruck className="text-base" />
                      <span>Medium Growth</span>
                    </div>
                    <div className="text-[#ea580c]">
                      {freightMediumOpen ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                  </button>

                  {freightMediumOpen && (
                    <div className="pt-3 overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse min-w-[760px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500">
                            <th className="py-2 px-3 w-[120px]">Level</th>
                            {YEARS.map((year) => (
                              <th key={year} className="py-2 px-2 text-center text-xs font-semibold text-gray-700">
                                {year}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {LEVELS.map((level) => (
                            <tr key={level}>
                              <td className="py-2.5 px-3 font-semibold text-xs text-gray-700">
                                {level}
                              </td>
                              {YEARS.map((year) => (
                                <td key={year} className="py-2.5 px-2">
                                  <input
                                    type="text"
                                    placeholder="e.g. 1250"
                                    value={getInputValue("freight", "medium", level, year)}
                                    onChange={(e) =>
                                      handleInputChange("freight", "medium", level, year, e.target.value)
                                    }
                                    className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Footer Bar */}
          <div className="bg-white rounded-xl border border-gray-200/90 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-20">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition"
            >
              <FiRotateCcw className="text-sm" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={handleSaveData}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563eb] hover:bg-blue-700 active:bg-blue-800 rounded-lg transition shadow-sm hover:shadow"
              >
                <FiSave className="text-sm" />
                <span>Save Data</span>
              </button>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default DataUpdate;
