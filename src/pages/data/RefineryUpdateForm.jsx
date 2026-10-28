import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrash2,
  FiSliders,
  FiActivity,
FiDollarSign,
  FiTool,
  FiDroplet,
  FiZap
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  REFINERY_YEARS,
FUEL_TYPES,
  INITIAL_REFINERY_VALUES
} from "./refineryDataConfig";

const STORAGE_KEY = "energy_pathways_refinery_data";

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

export default function RefineryUpdateForm() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_REFINERY_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XVII.a data:", e);
    }
    return { ...INITIAL_REFINERY_VALUES };
  });

  const [activeLevelTab, setActiveLevelTab] = useState("selected");

  const [collapsed, setCollapsed] = useState({
    trajectories: false,
    fuel_mix: false,
    operations: false,
    technical: false,
    economics: false
  });

  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (fieldKey, value) => {
    setFormData((prev) => ({ ...prev, [fieldKey]: value }));
  };

  const getValue = (fieldKey) => formData[fieldKey] ?? "";

  const selectedTrajectory = getValue("xviia_lever_trajectory") || "2";

  // Effective level displayed in fuel mix table
  const displayLevel = activeLevelTab === "selected" ? selectedTrajectory : activeLevelTab;

  const handleResetToExcel = () => {
    Swal.fire({
      title: "Reset to Excel Defaults?",
      text: "This will revert all modified Sheet XVII.a (Refineries) inputs back to authentic Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_REFINERY_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XVII.a defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XVII.a. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XVII.a input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XVII.a Saved", "Refinery capacity and auxiliary decarbonization parameters saved successfully!");
    } catch (e) {
      console.error(e);
      toast("error", "Save Failed", "Could not persist data to local storage.");
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Helper to compute fuel mix sum for a given year and level
  const computeFuelMixSum = (lvl, year) => {
    let sum = 0;
    const fKeys = [
      `xviia_mix_l${lvl}_fossil_${year}`,
      `xviia_mix_l${lvl}_re_${year}`,
      `xviia_mix_l${lvl}_grey_${year}`,
      `xviia_mix_l${lvl}_green_${year}`
    ];
    fKeys.forEach((k) => {
      const v = parseFloat(getValue(k));
      if (!isNaN(v)) sum += v;
    });
    return sum.toFixed(2);
  };

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XVII.a):
        </span>
        <button onClick={() => scrollTo("sec-xviia-traj")} className="text-amber-800 hover:underline font-medium">1. Trajectory Levers</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviia-mix")} className="text-amber-800 hover:underline font-medium">2. Auxiliary Fuel Mix (%)</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviia-ops")} className="text-amber-800 hover:underline font-medium">3. Refinery Operations &amp; Losses</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviia-tech")} className="text-amber-800 hover:underline font-medium">4. Technical Sizing &amp; Asset Life</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xviia-econ")} className="text-amber-800 hover:underline font-medium">5. Capital &amp; Operating Costs</button>
      </div>

      {/* SECTION 1: Trajectory Levers */}
      <div id="sec-xviia-traj" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("trajectories")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiSliders className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">1. Refinery Auxiliary Fuel Decarbonization Trajectory</h3>
              <p className="text-xs text-gray-500">Sheet XVII.a Rows 59–78 • Level choices (1 to 4)</p>
            </div>
          </div>
          {collapsed.trajectories ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.trajectories && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Refinery Auxiliary Decarbonization Lever</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Rows 59–78 (Level 1-4)</span>
                  <input
                    type="text"
                    value={getValue("xviia_lever_trajectory")}
                    onChange={(e) => handleInputChange("xviia_lever_trajectory", e.target.value)}
                    className="w-20 text-center py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:border-blue-500 font-mono text-xs font-bold"
                    placeholder="2"
                  />
                </div>
                <span className="text-[10px] text-gray-400 block">1: Frozen Baseline | 2: BAU Default | 3: Aggressive | 4: Net Zero</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: Refinery Auxiliary Fuel Mix Decarbonization (%) */}
      <div id="sec-xviia-mix" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("fuel_mix")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiZap className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">2. Refinery Auxiliary Fuel Mix Decarbonization (%)</h3>
              <p className="text-xs text-gray-500">Sheet XVII.a Rows 59–78 • Level {displayLevel} • Energy carrier shares</p>
            </div>
          </div>
          {collapsed.fuel_mix ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.fuel_mix && (
          <div className="p-4 space-y-4">
            {/* Level Selector Tabs */}
            <div className="flex items-center gap-2 border-b border-gray-200 pb-3 overflow-x-auto">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mr-1">
                Viewing Level:
              </span>
              <button
                type="button"
                onClick={() => setActiveLevelTab("selected")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeLevelTab === "selected"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Active Trajectory (Level {selectedTrajectory})
              </button>
              {["1", "2", "3", "4"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setActiveLevelTab(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    activeLevelTab === lvl
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Level {lvl}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[950px]">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 border-b border-gray-200 font-semibold">
                    <th className="py-2.5 px-3 w-56 sticky left-0 bg-gray-100 z-10 border-r border-gray-200">
                      Energy / Fuel Component
                    </th>
                    {REFINERY_YEARS.map((y) => (
                      <th key={y} className="py-2.5 px-2 text-center border-r border-gray-200 font-bold text-gray-800">
                        {y}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {FUEL_TYPES.map((fuel) => {
                    const rowKeyPrefix = fuel.id.replace("_elec", "").replace("_h2", "");
                    return (
                      <tr key={fuel.id} className="hover:bg-blue-50/20 transition-colors">
                        <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                          {fuel.label}
                        </td>
                        {REFINERY_YEARS.map((y) => {
                          const key = `xviia_mix_l${displayLevel}_${rowKeyPrefix}_${y}`;
                          return (
                            <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                              <input
                                type="number"
                                step="0.01"
                                min="0"
                                max="100"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                  {/* Total Share Row */}
                  <tr className="bg-slate-50 font-bold border-t border-gray-300 text-gray-800">
                    <td className="py-2 px-3 sticky left-0 bg-slate-50 z-10 border-r border-gray-200">
                      Total Auxiliary Fuel Mix (%)
                    </td>
                    {REFINERY_YEARS.map((y) => {
                      const totalVal = computeFuelMixSum(displayLevel, y);
                      const isNorm = Math.abs(parseFloat(totalVal) - 100) < 0.2;
                      return (
                        <td
                          key={y}
                          className={`py-1.5 px-1.5 border-r border-gray-200 text-center font-mono text-xs ${
                            isNorm ? "text-emerald-700 bg-emerald-50/40" : "text-amber-700 bg-amber-50/50"
                          }`}
                        >
                          {totalVal}%
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 3: Refinery Operations, Losses & Transport Timelines */}
      <div id="sec-xviia-ops" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("operations")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiActivity className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">3. Refinery Operations, Losses &amp; Transport Timelines</h3>
              <p className="text-xs text-gray-500">Sheet XVII.a Rows 47, 51, 83, 98, 154 • Fuel burn, losses &amp; pipeline factors</p>
            </div>
          </div>
          {collapsed.operations ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.operations && (
          <div className="p-4">
            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[950px]">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 border-b border-gray-200 font-semibold">
                    <th className="py-2.5 px-3 w-64 sticky left-0 bg-gray-100 z-10 border-r border-gray-200">
                      Operational Parameter (%)
                    </th>
                    {REFINERY_YEARS.map((y) => (
                      <th key={y} className="py-2.5 px-2 text-center border-r border-gray-200 font-bold text-gray-800">
                        {y}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {/* Fuel Consumption */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Refinery Fuel Consumption (% of Output)
                    </td>
                    {REFINERY_YEARS.map((y) => {
                      const key = `xviia_fuel_consumption_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.01"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* Refinery Losses */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Refinery Hydrocarbon Losses (%)
                    </td>
                    {REFINERY_YEARS.map((y) => {
                      const key = `xviia_refinery_losses_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.01"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* LNG Required */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      LNG Required as % of Output
                    </td>
                    {REFINERY_YEARS.map((y) => {
                      const key = `xviia_lng_required_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.01"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* Oil Pipeline Losses */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Petroleum Pipeline Losses (%)
                    </td>
                    {REFINERY_YEARS.map((y) => {
                      const key = `xviia_pipeline_losses_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.01"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* Gas Pipeline Losses */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Natural Gas Pipeline Losses (%)
                    </td>
                    {REFINERY_YEARS.map((y) => {
                      const key = `xviia_gas_pipeline_losses_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.01"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 4: Technical Sizing, Asset Life & Environmental Factors */}
      <div id="sec-xviia-tech" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("technical")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiTool className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">4. Technical Sizing, Asset Life &amp; Environmental Factors</h3>
              <p className="text-xs text-gray-500">Sheet XVII.a Rows 29, 57, 89–93, 109, 125, 179 • Unit ratings &amp; lifespans</p>
            </div>
          </div>
          {collapsed.technical ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.technical && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Unit Capacity (TWh)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 29</span>
                  <input
                    type="number"
                    step="0.01"
                    value={getValue("xviia_refinery_unit_capacity")}
                    onChange={(e) => handleInputChange("xviia_refinery_unit_capacity", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Specific Energy Cons. (Mtoe/Mtoe)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 57</span>
                  <input
                    type="number"
                    step="0.0001"
                    value={getValue("xviia_refinery_sec")}
                    onChange={(e) => handleInputChange("xviia_refinery_sec", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Avg. Haul Distance (KM)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 109</span>
                  <input
                    type="number"
                    value={getValue("xviia_transport_distance_km")}
                    onChange={(e) => handleInputChange("xviia_transport_distance_km", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Refinery Asset Life (Years)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 93</span>
                  <input
                    type="number"
                    value={getValue("xviia_refinery_asset_life")}
                    onChange={(e) => handleInputChange("xviia_refinery_asset_life", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Oil Pipeline Life (Years)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 117</span>
                  <input
                    type="number"
                    value={getValue("xviia_pipeline_asset_life")}
                    onChange={(e) => handleInputChange("xviia_pipeline_asset_life", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Gas Pipeline Life (Years)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 179</span>
                  <input
                    type="number"
                    value={getValue("xviia_gas_pipeline_asset_life")}
                    onChange={(e) => handleInputChange("xviia_gas_pipeline_asset_life", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>
            </div>

            {/* Environmental Factors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">N2O Emissions (tonnes/t)</label>
                <input
                  type="number"
                  step="0.01"
                  value={getValue("xviia_emissions_n2o")}
                  onChange={(e) => handleInputChange("xviia_emissions_n2o", e.target.value)}
                  className="w-full text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                />
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">CFC Emissions (tonnes/t)</label>
                <input
                  type="number"
                  step="0.01"
                  value={getValue("xviia_emissions_cfc")}
                  onChange={(e) => handleInputChange("xviia_emissions_cfc", e.target.value)}
                  className="w-full text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                />
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Gas Fugitive (per Mtoe)</label>
                <input
                  type="number"
                  step="0.0001"
                  value={getValue("xviia_fugitive_emissions_gas")}
                  onChange={(e) => handleInputChange("xviia_fugitive_emissions_gas", e.target.value)}
                  className="w-full text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 5: Infrastructure Capital & Operating Economics */}
      <div id="sec-xviia-econ" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("economics")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiDollarSign className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">5. Infrastructure Capital &amp; Operating Cost Benchmarks</h3>
              <p className="text-xs text-gray-500">Sheet XVII.a Rows 34, 40, 116, 122, 137, 143, 168, 174, 194, 200 • Unit Capex &amp; Opex</p>
            </div>
          </div>
          {collapsed.economics ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.economics && (
          <div className="p-4">
            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 border-b border-gray-200 font-semibold">
                    <th className="py-2.5 px-3">Infrastructure Facility</th>
                    <th className="py-2.5 px-3">Excel Rows</th>
                    <th className="py-2.5 px-3">Unit Capital Cost (INR Cr/TWh)</th>
                    <th className="py-2.5 px-3">Unit Operating Cost (INR Cr/TWh)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-gray-900">
                      Standard Petroleum Refinery (11.63 TWh)
                    </td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">Rows 34, 40</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.01"
                        value={getValue("xviia_capex_refinery")}
                        onChange={(e) => handleInputChange("xviia_capex_refinery", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.001"
                        value={getValue("xviia_opex_refinery")}
                        onChange={(e) => handleInputChange("xviia_opex_refinery", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-gray-900">
                      Petroleum Pipeline Pumping &amp; Transport
                    </td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">Rows 116, 122</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.01"
                        value={getValue("xviia_capex_oil_pipeline")}
                        onChange={(e) => handleInputChange("xviia_capex_oil_pipeline", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.001"
                        value={getValue("xviia_opex_oil_pipeline")}
                        onChange={(e) => handleInputChange("xviia_opex_oil_pipeline", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-gray-900">
                      Oil Import Docking &amp; Handling Terminal
                    </td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">Rows 137, 143</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.01"
                        value={getValue("xviia_capex_oil_docking")}
                        onChange={(e) => handleInputChange("xviia_capex_oil_docking", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.001"
                        value={getValue("xviia_opex_oil_docking")}
                        onChange={(e) => handleInputChange("xviia_opex_oil_docking", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-gray-900">
                      Natural Gas Pipeline Grid Transport
                    </td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">Rows 168, 174</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.01"
                        value={getValue("xviia_capex_gas_pipeline")}
                        onChange={(e) => handleInputChange("xviia_capex_gas_pipeline", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.001"
                        value={getValue("xviia_opex_gas_pipeline")}
                        onChange={(e) => handleInputChange("xviia_opex_gas_pipeline", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-gray-900">
                      LNG Regasification Import Terminal
                    </td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">Rows 194, 200</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.01"
                        value={getValue("xviia_capex_lng_terminal")}
                        onChange={(e) => handleInputChange("xviia_capex_lng_terminal", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.001"
                        value={getValue("xviia_opex_lng_terminal")}
                        onChange={(e) => handleInputChange("xviia_opex_lng_terminal", e.target.value)}
                        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded font-mono"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Sticky Action Bar / Controls (Exact Sheet XI Style) */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-20">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleResetToExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XVII.a Defaults</span>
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
          <span>Save Sheet XVII.a (Refineries) Data</span>
        </button>
      </div>
    </div>
  );
}
