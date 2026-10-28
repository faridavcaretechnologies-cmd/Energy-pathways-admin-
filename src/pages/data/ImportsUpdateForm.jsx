import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrash2,
  FiSliders,
  FiGlobe,
  FiTrendingUp,
FiActivity
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  IMPORT_YEARS,
  PRICE_SCENARIOS,
  IMPORT_FUELS,
  INITIAL_IMPORTS_VALUES
} from "./importsDataConfig";

const STORAGE_KEY = "energy_pathways_imports_data";

const toast = (icon, title, text) =>
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    text,
    showConfirmButton: false,
    timer: 2400,
    timerProgressBar: true
  });

export default function ImportsUpdateForm() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_IMPORTS_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XVII.b data:", e);
    }
    return { ...INITIAL_IMPORTS_VALUES };
  });

  const [activeScenarioTab, setActiveScenarioTab] = useState("selected");

  const [collapsed, setCollapsed] = useState({
    scenarios: false,
    prices: false,
    escalation: false,
    balances: false
  });

  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (fieldKey, value) => {
    setFormData((prev) => ({ ...prev, [fieldKey]: value }));
  };

  const getValue = (fieldKey) => formData[fieldKey] ?? "";

  const selectedScenario = getValue("xviib_scenario_lever") || "point";
  const displayScenario = activeScenarioTab === "selected" ? selectedScenario : activeScenarioTab;

  const handleResetToExcel = () => {
    Swal.fire({
      title: "Reset to Excel Defaults?",
      text: "This will revert all modified Sheet XVII.b (Energy Imports & Prices) inputs back to authentic Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_IMPORTS_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XVII.b defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XVII.b. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XVII.b input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast(
        "success",
        "Sheet XVII.b Saved",
        "International price scenarios, deltas, and fuel balances saved successfully."
      );
    } catch (e) {
      toast("error", "Save Failed", "Could not persist data to local storage.");
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderInput = (fieldKey, placeholder = "0", width = "w-24") => (
    <input
      type="text"
      value={getValue(fieldKey)}
      onChange={(e) => handleInputChange(fieldKey, e.target.value)}
      placeholder={placeholder}
      className={`${width} text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md hover:border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition`}
    />
  );

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XVII.b):
        </span>
        <button onClick={() => scrollTo("sec-xviib-scen")} className="text-amber-800 hover:underline font-medium">1. Price Scenarios</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviib-prices")} className="text-amber-800 hover:underline font-medium">2. International Prices</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviib-escalation")} className="text-amber-800 hover:underline font-medium">3. Escalation Rates</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviib-balances")} className="text-amber-800 hover:underline font-medium">4. Energy Import/Export Quantities</button>
      </div>

      {/* SECTION 1: Scenario Selector */}
      <div id="sec-xviib-scen" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("scenarios")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiSliders className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">1. International Commodity Price Scenario</h3>
              <p className="text-xs text-gray-500">Sheet XVII.b Rows 47–52 • World Bank Point, High Geopolitical, Low Abundance</p>
            </div>
          </div>
          {collapsed.scenarios ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.scenarios && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">International Price Scenario Choice</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Rows 47–52</span>
                  <select
                    value={selectedScenario}
                    onChange={(e) => handleInputChange("xviib_scenario_lever", e.target.value)}
                    className="w-44 py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:border-blue-500 font-semibold text-xs text-gray-800"
                  >
                    <option value="Point">Point Estimate (World Bank)</option>
                    <option value="High">High Estimate (Global Stress)</option>
                    <option value="Low">Low Estimate (Abundance)</option>
                  </select>
                </div>
                <span className="text-[10px] text-gray-400 block">Controls thermal coal, coking coal, crude &amp; gas prices</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: International Energy Prices Table */}
      <div id="sec-xviib-prices" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("prices")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiGlobe className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">2. International Energy Prices by Fuel (INR Cr / TWh)</h3>
              <p className="text-xs text-gray-500">Sheet XVII.b Rows 5–27 • 13 Milestone Years (2021–2070)</p>
            </div>
          </div>
          {collapsed.prices ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.prices && (
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              <span className="text-xs font-semibold text-gray-500">Filter Scenario:</span>
              <button
                type="button"
                onClick={() => setActiveScenarioTab("selected")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  activeScenarioTab === "selected"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Active Selected ({selectedScenario})
              </button>
              {PRICE_SCENARIOS.map((scen) => (
                <button
                  key={scen.id}
                  type="button"
                  onClick={() => setActiveScenarioTab(scen.id)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition ${
                    activeScenarioTab === scen.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {scen.label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-200">
                  <tr>
                    <th className="py-2.5 px-3 min-w-[200px]">Fuel &amp; Parameter</th>
                    <th className="py-2.5 px-2 min-w-[120px]">Physical Unit</th>
                    <th className="py-2.5 px-2 text-center min-w-[80px]">Excel Row</th>
                    {IMPORT_YEARS.map((yr) => (
                      <th key={yr} className="py-2.5 px-2 text-right min-w-[85px] font-mono">
                        {yr}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {IMPORT_FUELS.map((fuel) => {
                    const rowKey = `xviib_price_${fuel.id}_${displayScenario}`;
                    return (
                      <tr key={fuel.id} className="hover:bg-blue-50/40 transition">
                        <td className="py-2 px-3">
                          <span className="font-semibold text-gray-900 block">{fuel.name}</span>
                          <span className="text-[10px] text-gray-500 font-mono">INR Cr / TWh</span>
                        </td>
                        <td className="py-2 px-2 text-gray-600">{fuel.unit}</td>
                        <td className="py-2 px-2 text-center font-mono text-[11px] text-gray-400">
                          {fuel.excelRows
                            ? (displayScenario === "point"
                                ? fuel.excelRows.point
                                : displayScenario === "high"
                                ? fuel.excelRows.high
                                : fuel.excelRows.low)
                            : "Row 5-20"}
                        </td>
                        {IMPORT_YEARS.map((yr) => {
                          const fKey = `${rowKey}_${yr}`;
                          return (
                            <td key={yr} className="py-2 px-2 text-right">
                              {renderInput(fKey, "0.00", "w-20")}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 3: Annual Escalation Rates */}
      <div id="sec-xviib-escalation" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("escalation")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiTrendingUp className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">3. Annual Price Escalation Rates (% / year)</h3>
              <p className="text-xs text-gray-500">Sheet XVII.b Rows 47–52 • Baseline and Scenario Escalation Factors</p>
            </div>
          </div>
          {collapsed.escalation ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.escalation && (
          <div className="p-4">
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-200">
                  <tr>
                    <th className="py-2.5 px-3 min-w-[200px]">Fuel Commodity</th>
                    <th className="py-2.5 px-2 min-w-[140px]">Base Real Price Escalation</th>
                    <th className="py-2.5 px-2 min-w-[140px]">High Stress Scenario Delta</th>
                    <th className="py-2.5 px-2 min-w-[140px]">Low Supply Abundance Delta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {IMPORT_FUELS.map((fuel) => {
                    const baseKey = `xviib_esc_base_${fuel.id}`;
                    const highKey = `xviib_esc_high_${fuel.id}`;
                    const lowKey = `xviib_esc_low_${fuel.id}`;
                    return (
                      <tr key={fuel.id} className="hover:bg-blue-50/40 transition">
                        <td className="py-2 px-3 font-semibold text-gray-900">{fuel.name}</td>
                        <td className="py-2 px-2">
                          <div className="flex items-center gap-1.5">
                            {renderInput(baseKey, "0.00%", "w-24")}
                            <span className="text-gray-500">/ yr</span>
                          </div>
                        </td>
                        <td className="py-2 px-2">
                          <div className="flex items-center gap-1.5">
                            {renderInput(highKey, "0.00%", "w-24")}
                            <span className="text-gray-500">/ yr</span>
                          </div>
                        </td>
                        <td className="py-2 px-2">
                          <div className="flex items-center gap-1.5">
                            {renderInput(lowKey, "0.00%", "w-24")}
                            <span className="text-gray-500">/ yr</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 4: Energy Import / Export Quantities */}
      <div id="sec-xviib-balances" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("balances")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiActivity className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">4. Net Energy Import / Export Quantities (TWh)</h3>
              <p className="text-xs text-gray-500">Sheet XVII.b Rows 30–33 • Net National Fuel Inflows (+ is Import, - is Export)</p>
            </div>
          </div>
          {collapsed.balances ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.balances && (
          <div className="p-4">
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-200">
                  <tr>
                    <th className="py-2.5 px-3 min-w-[200px]">Fuel Balance Item</th>
                    <th className="py-2.5 px-2 min-w-[120px]">Physical Unit</th>
                    <th className="py-2.5 px-2 text-center min-w-[80px]">Excel Row</th>
                    {IMPORT_YEARS.map((yr) => (
                      <th key={yr} className="py-2.5 px-2 text-right min-w-[85px] font-mono">
                        {yr}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {IMPORT_FUELS.map((fuel) => {
                    const rowKey = `xviib_balance_${fuel.id}`;
                    return (
                      <tr key={fuel.id} className="hover:bg-blue-50/40 transition">
                        <td className="py-2 px-3">
                          <span className="font-semibold text-gray-900 block">{fuel.name}</span>
                          <span className="text-[10px] text-gray-500">Net National Balance (TWh)</span>
                        </td>
                        <td className="py-2 px-2 text-gray-600">{fuel.unit}</td>
                        <td className="py-2 px-2 text-center font-mono text-[11px] text-gray-400">
                          Row {fuel.excelRows?.balance || "30-33"}
                        </td>
                        {IMPORT_YEARS.map((yr) => {
                          const fKey = `${rowKey}_${yr}`;
                          return (
                            <td key={yr} className="py-2 px-2 text-right">
                              {renderInput(fKey, "0.0", "w-20")}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar (Matching Sheet XI) */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetToExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XVII.b Defaults</span>
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition"
          >
            <FiTrash2 className="text-sm" />
            <span>Clear Inputs</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition"
        >
          <FiSave className="text-base" />
          <span>Save Sheet XVII.b Data</span>
        </button>
      </div>
    </div>
  );
}
