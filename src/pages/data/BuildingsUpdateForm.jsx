import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiHome,
  FiBriefcase,
  FiSliders,
  FiDollarSign,
  FiTrash2,
  FiLayers,
  FiTrendingUp,
  FiBox
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  XA_YEARS,
  XB_YEARS,
  BUILDINGS_SUB_SHEETS,
  XA_URBAN_APPLIANCES,
  XA_RURAL_APPLIANCES,
  XA_AC_USAGE_TRAJECTORIES,
  XA_APPLIANCE_COSTS,
  XB_FLOOR_SPACE_CATEGORIES,
  XB_EPI_DATA,
  XB_TRAJECTORIES,
  XB_COLD_CHAIN,
  INITIAL_BUILDINGS_VALUES
} from "./buildingsDataConfig";

const STORAGE_KEY = "energy_pathways_buildings_data";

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

export default function BuildingsUpdateForm() {
  const [activeSubSheet, setActiveSubSheet] = useState("X.a");
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_BUILDINGS_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet X data:", e);
    }
    return { ...INITIAL_BUILDINGS_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    // X.a
    xa_levers: false,
    xa_urban: false,
    xa_rural: false,
    xa_ac: false,
    xa_costs: false,
    // X.b
    xb_levers: false,
    xb_floor: false,
    xb_epi: false,
    xb_trajs: false,
    xb_cold: false
  });

  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (fieldKey, value) => {
    setFormData((prev) => ({ ...prev, [fieldKey]: value }));
  };

  const getValue = (fieldKey) => formData[fieldKey] ?? "";

  const handleResetToExcel = () => {
    Swal.fire({
      title: "Reset to Excel Defaults?",
      text: "This will revert all modified Sheet X (Residential & Commercial) inputs back to the Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_BUILDINGS_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet X defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet X. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet X input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet X Saved", "Residential & Commercial building projection values saved successfully.");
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

  // Helper input renderer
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
      
          
      {/* Sub-Sheet Navigation Tabs */}
      <div className="bg-white border border-gray-200 rounded-xl p-2.5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {BUILDINGS_SUB_SHEETS.map((sub) => {
              const isActive = activeSubSheet === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubSheet(sub.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/20"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {sub.id === "X.a" ? <FiHome className="text-sm" /> : <FiBriefcase className="text-sm" />}
                  <span>{sub.title}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      isActive ? "bg-blue-700 text-blue-100" : "bg-gray-200/80 text-gray-600"
                    }`}
                  >
                    {sub.badge}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-gray-500 font-medium self-end sm:self-center pr-2">
            {activeSubSheet === "X.a"
              ? "Excel Sheet 42 • Residential Sector Demand & Appliances"
              : "Excel Sheet 43 • Commercial Floor Space & ECBC Standards"}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB X.a: RESIDENTIAL BUILDINGS */}
      {/* ========================================================================= */}
      {activeSubSheet === "X.a" && (
        <div className="space-y-6">
          {/* Section Quick Jump Links */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="font-bold flex items-center gap-1.5 text-amber-950">
              <FiSliders className="text-amber-700" />
              Quick Jump (X.a):
            </span>
            <button onClick={() => scrollTo("sec-xa-levers")} className="text-amber-800 hover:underline font-medium">1. Trajectory Levers</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xa-urban")} className="text-amber-800 hover:underline font-medium">2. Urban Appliances</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xa-rural")} className="text-amber-800 hover:underline font-medium">3. Rural Appliances</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xa-ac")} className="text-amber-800 hover:underline font-medium">4. AC Usage Trajectories</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xa-costs")} className="text-amber-800 hover:underline font-medium">5. Equipment Costs &amp; Life</button>
          </div>

          {/* SECTION 1: TRAJECTORY LEVERS */}
          <div id="sec-xa-levers" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xa_levers")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <FiSliders className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">1. Residential Trajectory Levers &amp; Policy Choices</h3>
                  <p className="text-xs text-gray-500">Trajectory selection rows from Control Sheet (R40-R43) &amp; Sheet X.a (R6-R12)</p>
                </div>
              </div>
              {collapsed.xa_levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xa_levers && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Number of Households (Million)</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 7 (Level 1-4)</span>
                      {renderInput("xa_lever_households", "1", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Baseline: 1 (Policy lever reference)</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Building Efficiency Improvement</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 8 (Level 1-4)</span>
                      {renderInput("xa_lever_efficiency", "1", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Moderate to aggressive code compliance</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Average Appliance Wattage</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 9 (Level 1-4)</span>
                      {renderInput("xa_lever_avg_wattage", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Trajectory based on device efficiency</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Energy Demand Methodology</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 10 (Level 1-4)</span>
                      {renderInput("xa_lever_energy_demand", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Target year trajectory lever</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Annual Usage Hours</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 11 (Level 1-4)</span>
                      {renderInput("xa_lever_annual_hours", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Standard seasonal usage patterns</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Urban Efficiency Trajectory</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 12 (Level 1-4)</span>
                      {renderInput("xa_lever_urban_eff", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Adoption of 5-star &amp; BLDC devices</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 2: URBAN APPLIANCE PENETRATION */}
          <div id="sec-xa-urban" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xa_urban")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <FiHome className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">2. Urban Appliance Penetration per Household</h3>
                  <p className="text-xs text-gray-500">Excel Rows 27-38 • Number of units per urban household across projection timeline</p>
                </div>
              </div>
              {collapsed.xa_urban ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xa_urban && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Appliance Category</th>
                      {XA_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {XA_URBAN_APPLIANCES.map((app) => (
                      <tr key={app.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{app.label}</td>
                        {XA_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xa_urban_app_${app.id}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 3: RURAL APPLIANCE PENETRATION */}
          <div id="sec-xa-rural" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xa_rural")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <FiLayers className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">3. Rural Appliance Penetration per Household</h3>
                  <p className="text-xs text-gray-500">Excel Rows 55-64 • Number of units per rural household across projection timeline</p>
                </div>
              </div>
              {collapsed.xa_rural ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xa_rural && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Appliance Category</th>
                      {XA_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {XA_RURAL_APPLIANCES.map((app) => (
                      <tr key={app.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{app.label}</td>
                        {XA_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xa_rural_app_${app.id}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 4: AC USAGE TRAJECTORIES */}
          <div id="sec-xa-ac" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xa_ac")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <FiTrendingUp className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">4. AC Annual Usage Days &amp; Hours Trajectories</h3>
                  <p className="text-xs text-gray-500">Excel Rows 841-910 • Seasonal air-conditioner usage expansion (Levels 1 to 4 across Urban &amp; Rural)</p>
                </div>
              </div>
              {collapsed.xa_ac ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xa_ac && (
              <div className="p-4 space-y-6">
                {XA_AC_USAGE_TRAJECTORIES.map((traj) => (
                  <div key={traj.id} className="border border-gray-200 rounded-lg p-3 bg-gray-50/40 space-y-2">
                    <div className="flex items-center justify-between pb-1.5 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-900">{traj.title}</span>
                      <span className="text-[11px] font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Levels 1-4</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-semibold text-[10px] uppercase">
                            <th className="py-1 px-2 w-28">Level</th>
                            {XA_YEARS.map((yr) => (
                              <th key={yr} className="py-1 px-1.5 text-right">{yr}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {[1, 2, 3, 4].map((lvl) => (
                            <tr key={lvl} className="hover:bg-blue-50/15">
                              <td className="py-1.5 px-2 font-semibold text-gray-700">Level {lvl}</td>
                              {XA_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-1.5 text-right">
                                  {renderInput(`xa_ac_traj_${traj.id}_l${lvl}_${yr}`, "0", "w-20")}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 5: APPLIANCE CAPITAL COST & LIFESPAN */}
          <div id="sec-xa-costs" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xa_costs")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <FiDollarSign className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">5. Appliance Capital Costs &amp; Lifespan</h3>
                  <p className="text-xs text-gray-500">Excel Rows 946-966 • Equipment procurement cost (INR) and asset life (Years)</p>
                </div>
              </div>
              {collapsed.xa_costs ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xa_costs && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Equipment / Appliance Description</th>
                      <th className="py-2.5 px-3">Unit</th>
                      <th className="py-2.5 px-3 text-right">Cost per Unit Appliance (INR)</th>
                      <th className="py-2.5 px-3 text-right">Equipment Life (Years)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {XA_APPLIANCE_COSTS.map((item) => (
                      <tr key={item.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{item.label}</td>
                        <td className="py-2 px-3 text-gray-500">{item.unit}</td>
                        <td className="py-2 px-3 text-right">
                          {renderInput(`xa_cost_${item.id}`, "0", "w-28")}
                        </td>
                        <td className="py-2 px-3 text-right">
                          {renderInput(`xa_life_${item.id}`, "10", "w-20")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB X.b: COMMERCIAL BUILDINGS */}
      {/* ========================================================================= */}
      {activeSubSheet === "X.b" && (
        <div className="space-y-6">
          {/* Section Quick Jump Links */}
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3 text-xs text-blue-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="font-bold flex items-center gap-1.5 text-blue-950">
              <FiBriefcase className="text-blue-700" />
              Quick Jump (X.b):
            </span>
            <button onClick={() => scrollTo("sec-xb-levers")} className="text-blue-800 hover:underline font-medium">1. Commercial Levers</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xb-floor")} className="text-blue-800 hover:underline font-medium">2. AC Floor Space Share (%)</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xb-epi")} className="text-blue-800 hover:underline font-medium">3. Non-AC EPI &amp; Additional Savings</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xb-trajs")} className="text-blue-800 hover:underline font-medium">4. Trajectories (Levels 1-4)</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xb-cold")} className="text-blue-800 hover:underline font-medium">5. Cold Chain Infrastructure</button>
          </div>

          {/* SECTION 1: COMMERCIAL TRAJECTORY LEVERS */}
          <div id="sec-xb-levers" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xb_levers")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <FiSliders className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">1. Commercial Sector Trajectory Levers</h3>
                  <p className="text-xs text-gray-500">Control Sheet rows 44-48 &amp; Sheet X.b rows 7-11</p>
                </div>
              </div>
              {collapsed.xb_levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xb_levers && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">General Input Lever</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 7 (Level 1-4)</span>
                      {renderInput("xb_lever_input", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Baseline: 2 (4 levels available)</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Share of ECBC Compliant Buildings</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 8 (Level 1-4)</span>
                      {renderInput("xb_lever_ecbc", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">ECBC code penetration lever</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Share of ECBC+ Compliant Buildings</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 9 (Level 1-4)</span>
                      {renderInput("xb_lever_ecbc_plus", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Advanced efficiency building envelope</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Share of Super-ECBC Compliant Buildings</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 10 (Level 1-4)</span>
                      {renderInput("xb_lever_super_ecbc", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Near-zero energy commercial building envelope</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Share of Diesel Based Commercial Transport</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 11 (Level 1-4)</span>
                      {renderInput("xb_lever_trains", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Electrification of commercial transit &amp; trains</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 2: AC FLOOR SPACE SHARE (%) */}
          <div id="sec-xb-floor" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xb_floor")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <FiBriefcase className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">2. Share of AC Floor Space (%) by Commercial Category</h3>
                  <p className="text-xs text-gray-500">Excel Rows 21-28 • Proportion of commercial floor area with active air conditioning</p>
                </div>
              </div>
              {collapsed.xb_floor ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xb_floor && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Commercial Category</th>
                      {XB_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {XB_FLOOR_SPACE_CATEGORIES.map((cat) => (
                      <tr key={cat.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{cat.label}</td>
                        {XB_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xb_floor_${cat.id}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 3: NON-AC EPI & ADDITIONAL SAVINGS */}
          <div id="sec-xb-epi" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xb_epi")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <FiTrendingUp className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">3. Non-AC Energy Performance Index (EPI) &amp; Additional Savings</h3>
                  <p className="text-xs text-gray-500">Excel Rows 44-51 • Energy intensity benchmark (kWh/sq.m) &amp; efficiency interventions</p>
                </div>
              </div>
              {collapsed.xb_epi ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xb_epi && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Commercial Category</th>
                      <th className="py-2.5 px-3 text-right">EPI: Non AC (kWh/sq.m)</th>
                      <th className="py-2.5 px-3 text-right">Additional Savings (kWh/sq.m)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {XB_EPI_DATA.map((cat) => (
                      <tr key={cat.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{cat.label}</td>
                        <td className="py-2 px-3 text-right">
                          {renderInput(`xb_epi_nonac_${cat.id}`, "100", "w-28")}
                        </td>
                        <td className="py-2 px-3 text-right">
                          {renderInput(`xb_epi_savings_${cat.id}`, "50", "w-28")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 4: COMMERCIAL TRAJECTORIES (LEVELS 1-4) */}
          <div id="sec-xb-trajs" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xb_trajs")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <FiLayers className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">4. Commercial Trajectory Tables (Levels 1 to 4)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 58-106 • EPI Improvement, ECBC+, Super-ECBC &amp; Train Diesel Shares</p>
                </div>
              </div>
              {collapsed.xb_trajs ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xb_trajs && (
              <div className="p-4 space-y-6">
                {XB_TRAJECTORIES.map((traj) => (
                  <div key={traj.id} className="border border-gray-200 rounded-lg p-3 bg-gray-50/40 space-y-2">
                    <div className="flex items-center justify-between pb-1.5 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-900">{traj.title}</span>
                      <span className="text-[11px] font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Levels 1-4</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-semibold text-[10px] uppercase">
                            <th className="py-1 px-2 w-28">Level</th>
                            {XB_YEARS.map((yr) => (
                              <th key={yr} className="py-1 px-1.5 text-right">{yr}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {[1, 2, 3, 4].map((lvl) => (
                            <tr key={lvl} className="hover:bg-blue-50/15">
                              <td className="py-1.5 px-2 font-semibold text-gray-700">Level {lvl}</td>
                              {XB_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-1.5 text-right">
                                  {renderInput(`xb_traj_${traj.id}_l${lvl}_${yr}`, "0", "w-20")}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 5: COLD CHAIN INFRASTRUCTURE */}
          <div id="sec-xb-cold" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xb_cold")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                  <FiBox className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">5. Cold Chain Infrastructure Projections</h3>
                  <p className="text-xs text-gray-500">Excel Rows 132-134 • Packhouses, Ripening Chambers &amp; Cold Storage Capacity</p>
                </div>
              </div>
              {collapsed.xb_cold ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xb_cold && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[950px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Infrastructure Type</th>
                      <th className="py-2.5 px-2 text-right">2017 Baseline</th>
                      {XB_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {XB_COLD_CHAIN.map((item) => (
                      <tr key={item.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{item.label}</td>
                        <td className="py-2 px-2 text-right">
                          {renderInput(`xb_cold_base_${item.id}`, "0", "w-20")}
                        </td>
                        {XB_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xb_cold_${item.id}_${yr}`, "0", "w-20")}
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

      {/* Sticky Bottom Action Bar */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetToExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel X Defaults</span>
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
          <span>Save Sheet X (X.a &amp; X.b) Data</span>
        </button>
      </div>
    </div>
  );
}
