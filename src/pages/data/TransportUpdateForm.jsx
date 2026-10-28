import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiNavigation,
  FiTruck,
  FiSliders,
  FiZap,
  FiTrash2,
  FiLayers,
  FiTrendingUp,
  FiActivity
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  TRANSPORT_YEARS,
  TRANSPORT_SUB_SHEETS,
  PASSENGER_MODES,
  EV_PASSENGER_VEHICLES,
  FREIGHT_MODES,
  FREIGHT_FLEET_CATEGORIES,
  INITIAL_TRANSPORT_VALUES
} from "./transportDataConfig";

const STORAGE_KEY = "energy_pathways_transport_data";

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

export default function TransportUpdateForm() {
  const [activeSubSheet, setActiveSubSheet] = useState("XII.a");
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_TRANSPORT_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XII data:", e);
    }
    return { ...INITIAL_TRANSPORT_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    // XII.a
    xiia_levers: false,
    xiia_pkm_capita: false,
    xiia_total_demand: false,
    xiia_modal: false,
    xiia_ev: false,
    // XII.b
    xiib_levers: false,
    xiib_tkm_capita: false,
    xiib_total_freight: false,
    xiib_modal: false,
    xiib_fleet: false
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
      text: "This will revert all modified Sheet XII (Passenger & Freight Transport) inputs back to the Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_TRANSPORT_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XII defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XII. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XII input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XII Saved", "Passenger & Freight transport projection values saved successfully.");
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
      
          
      {/* Sub-Sheet Navigation Tabs */}
      <div className="bg-white border border-gray-200 rounded-xl p-2.5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {TRANSPORT_SUB_SHEETS.map((sub) => {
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
                  {sub.id === "XII.a" ? <FiNavigation className="text-sm" /> : <FiTruck className="text-sm" />}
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
            {activeSubSheet === "XII.a"
              ? "Excel Sheet 17 • Domestic Passenger Transport & EV Penetration"
              : "Excel Sheet 19 • Domestic Freight Transport & Modal Split"}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB XII.a: PASSENGER TRANSPORT */}
      {/* ========================================================================= */}
      {activeSubSheet === "XII.a" && (
        <div className="space-y-6">
          {/* Quick Jump Links */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="font-bold flex items-center gap-1.5 text-amber-950">
              <FiSliders className="text-amber-700" />
              Quick Jump (XII.a):
            </span>
            <button onClick={() => scrollTo("sec-xiia-levers")} className="text-amber-800 hover:underline font-medium">1. Trajectory Levers</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xiia-pkm")} className="text-amber-800 hover:underline font-medium">2. Demand per Capita</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xiia-demand")} className="text-amber-800 hover:underline font-medium">3. Total Passenger Demand</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xiia-modal")} className="text-amber-800 hover:underline font-medium">4. Modal Shares (Road, Rail, Air, Metro)</button>
            <span className="text-amber-300">•</span>
            <button onClick={() => scrollTo("sec-xiia-ev")} className="text-amber-800 hover:underline font-medium">5. Electric Vehicle (EV) Shares</button>
          </div>

          {/* SECTION 1: TRAJECTORY LEVERS */}
          <div id="sec-xiia-levers" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiia_levers")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <FiSliders className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">1. Passenger Transport Trajectory Levers</h3>
                  <p className="text-xs text-gray-500">Sheet XII.a rows 7-11 • Trajectory choice levers for passenger mobility</p>
                </div>
              </div>
              {collapsed.xiia_levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiia_levers && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Passenger Demand per Capita</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 8 (Level 1-4)</span>
                      {renderInput("xiia_lever_demand", "1", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Baseline: 1 (Passenger KM growth)</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Passenger Transport Mode Split</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 9 (Level 1-4)</span>
                      {renderInput("xiia_lever_mode", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Road vs Rail vs Air vs Metro</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Mass Transit Share (% of Road PKM)</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 10 (Level 1-4)</span>
                      {renderInput("xiia_lever_mass_share", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Public vs private road distance</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Share of Mass Transit in Road Transport</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 11 (Level 1-4)</span>
                      {renderInput("xiia_lever_mass_road", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Bus, Omnibus &amp; Shared Transit</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 2: PASSENGER DEMAND PER CAPITA */}
          <div id="sec-xiia-pkm" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiia_pkm_capita")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <FiActivity className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">2. Total Domestic Passenger Transport Demand / Capita (Billion PKM / Year)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 18-21 • Passenger KM travelled per capita (Levels 1 to 4 across 2021-2070)</p>
                </div>
              </div>
              {collapsed.xiia_pkm_capita ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiia_pkm_capita && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3 w-32">Demand Level</th>
                      {TRANSPORT_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {[1, 2, 3, 4].map((lvl) => (
                      <tr key={lvl} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">Level {lvl}</td>
                        {TRANSPORT_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xiia_pkm_capita_l${lvl}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 3: TOTAL PASSENGER DEMAND */}
          <div id="sec-xiia-demand" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiia_total_demand")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <FiTrendingUp className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">3. Total Domestic Passenger Transport Demand (Billion PKM)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 28-31 • Aggregate passenger mobility volume for Maharashtra</p>
                </div>
              </div>
              {collapsed.xiia_total_demand ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiia_total_demand && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3 w-32">Demand Level</th>
                      {TRANSPORT_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {[1, 2, 3, 4].map((lvl) => (
                      <tr key={lvl} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">Level {lvl}</td>
                        {TRANSPORT_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xiia_total_demand_l${lvl}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 4: MODAL SHARES */}
          <div id="sec-xiia-modal" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiia_modal")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <FiLayers className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">4. Modal Shares for Passenger Transport (Road, Rail, Air, Metro)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 39-54 • Proportion of passenger travel across transport modes (Levels 1 to 4)</p>
                </div>
              </div>
              {collapsed.xiia_modal ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiia_modal && (
              <div className="p-4 space-y-6">
                {[1, 2, 3, 4].map((lvl) => (
                  <div key={lvl} className="border border-gray-200 rounded-lg p-3 bg-gray-50/40 space-y-2">
                    <span className="text-xs font-bold text-gray-900">Passenger Modal Split • Level {lvl}</span>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-semibold text-[10px] uppercase">
                            <th className="py-1 px-2 w-48">Transport Mode</th>
                            {TRANSPORT_YEARS.map((yr) => (
                              <th key={yr} className="py-1 px-1.5 text-right">{yr}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {PASSENGER_MODES.map((mode) => (
                            <tr key={mode.id} className="hover:bg-blue-50/15">
                              <td className="py-1.5 px-2 font-semibold text-gray-700">{mode.label}</td>
                              {TRANSPORT_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-1.5 text-right">
                                  {renderInput(`xiia_modal_l${lvl}_${mode.id}_${yr}`, "0", "w-20")}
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

          {/* SECTION 5: EV PENETRATION BY VEHICLE TYPE */}
          <div id="sec-xiia-ev" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiia_ev")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <FiZap className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">5. Electric Vehicle (EV) Penetration in Passenger Road Transport</h3>
                  <p className="text-xs text-gray-500">Excel Rows 89-93 • Target adoption share across Cars, 2-Wheelers, 3-Wheelers, Taxis &amp; Buses (2047 &amp; 2070)</p>
                </div>
              </div>
              {collapsed.xiia_ev ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiia_ev && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Vehicle Type</th>
                      <th className="py-2.5 px-2 text-right">2047 L1</th>
                      <th className="py-2.5 px-2 text-right">2047 L2</th>
                      <th className="py-2.5 px-2 text-right">2047 L3</th>
                      <th className="py-2.5 px-2 text-right">2047 L4</th>
                      <th className="py-2.5 px-2 text-right">2070 L1</th>
                      <th className="py-2.5 px-2 text-right">2070 L2</th>
                      <th className="py-2.5 px-2 text-right">2070 L3</th>
                      <th className="py-2.5 px-2 text-right">2070 L4</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {EV_PASSENGER_VEHICLES.map((v) => (
                      <tr key={v.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{v.label}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l1_2047`, "0.2", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l2_2047`, "0.25", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l3_2047`, "0.55", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l4_2047`, "0.8", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l1_2070`, "0.2", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l2_2070`, "0.2", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l3_2070`, "0.55", "w-16")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiia_ev_${v.id}_l4_2070`, "0.95", "w-16")}</td>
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
      {/* TAB XII.b: FREIGHT TRANSPORT */}
      {/* ========================================================================= */}
      {activeSubSheet === "XII.b" && (
        <div className="space-y-6">
          {/* Quick Jump Links */}
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3 text-xs text-blue-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="font-bold flex items-center gap-1.5 text-blue-950">
              <FiTruck className="text-blue-700" />
              Quick Jump (XII.b):
            </span>
            <button onClick={() => scrollTo("sec-xiib-levers")} className="text-blue-800 hover:underline font-medium">1. Freight Levers</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xiib-tkm")} className="text-blue-800 hover:underline font-medium">2. Freight TKM / Capita</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xiib-demand")} className="text-blue-800 hover:underline font-medium">3. Total Freight Demand</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xiib-modal")} className="text-blue-800 hover:underline font-medium">4. Freight Modal Split</button>
            <span className="text-blue-300">•</span>
            <button onClick={() => scrollTo("sec-xiib-fleet")} className="text-blue-800 hover:underline font-medium">5. Commercial Fleet Technology</button>
          </div>

          {/* SECTION 1: FREIGHT TRAJECTORY LEVERS */}
          <div id="sec-xiib-levers" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiib_levers")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <FiSliders className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">1. Freight Transport Trajectory Levers</h3>
                  <p className="text-xs text-gray-500">Sheet XII.b rows 7-10 • Levers for freight volume and rail/road modal shift</p>
                </div>
              </div>
              {collapsed.xiib_levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiib_levers && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Freight Transport Demand</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 8 (Level 1-4)</span>
                      {renderInput("xiib_lever_demand", "1", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Baseline: 1 (Growth linked to economic driver)</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Freight Transport Mode Split</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 9 (Level 1-4)</span>
                      {renderInput("xiib_lever_mode", "2", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Road vs Rail vs Waterways vs Pipeline</span>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">GDP Growth Assumption</label>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Row 10 (Rate %)</span>
                      {renderInput("xiib_lever_gdp", "0.07", "w-20")}
                    </div>
                    <span className="text-[10px] text-gray-400 block">Baseline: 7% economic growth driver</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 2: FREIGHT TKM / CAPITA */}
          <div id="sec-xiib-tkm" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiib_tkm_capita")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <FiActivity className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">2. Tonne KM / Capita (Billion TKM)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 17-20 • Domestic freight activity per capita (Levels 1 to 4 across 2021-2070)</p>
                </div>
              </div>
              {collapsed.xiib_tkm_capita ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiib_tkm_capita && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3 w-32">Trajectory Level</th>
                      {TRANSPORT_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {[1, 2, 3, 4].map((lvl) => (
                      <tr key={lvl} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">Level {lvl}</td>
                        {TRANSPORT_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xiib_tkm_capita_l${lvl}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 3: TOTAL FREIGHT DEMAND */}
          <div id="sec-xiib-demand" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiib_total_freight")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <FiTrendingUp className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">3. Total Domestic Freight Transport Demand (Billion TKM)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 27-30 • Gross freight movement volume across Maharashtra</p>
                </div>
              </div>
              {collapsed.xiib_total_freight ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiib_total_freight && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3 w-32">Demand Level</th>
                      {TRANSPORT_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {[1, 2, 3, 4].map((lvl) => (
                      <tr key={lvl} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">Level {lvl}</td>
                        {TRANSPORT_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xiib_total_freight_l${lvl}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* SECTION 4: FREIGHT MODAL SPLIT */}
          <div id="sec-xiib-modal" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiib_modal")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <FiLayers className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">4. Modal Shares for Freight Transport (Road, Rail, Air, Water, Pipeline)</h3>
                  <p className="text-xs text-gray-500">Excel Rows 37-56 • Proportion of freight moved across road, rail, air cargo, waterways &amp; pipelines</p>
                </div>
              </div>
              {collapsed.xiib_modal ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiib_modal && (
              <div className="p-4 space-y-6">
                {[1, 2, 3, 4].map((lvl) => (
                  <div key={lvl} className="border border-gray-200 rounded-lg p-3 bg-gray-50/40 space-y-2">
                    <span className="text-xs font-bold text-gray-900">Freight Modal Split • Level {lvl}</span>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-semibold text-[10px] uppercase">
                            <th className="py-1 px-2 w-48">Freight Mode</th>
                            {TRANSPORT_YEARS.map((yr) => (
                              <th key={yr} className="py-1 px-1.5 text-right">{yr}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {FREIGHT_MODES.map((mode) => (
                            <tr key={mode.id} className="hover:bg-blue-50/15">
                              <td className="py-1.5 px-2 font-semibold text-gray-700">{mode.label}</td>
                              {TRANSPORT_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-1.5 text-right">
                                  {renderInput(`xiib_modal_l${lvl}_${mode.id}_${yr}`, "0", "w-20")}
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

          {/* SECTION 5: COMMERCIAL FLEET TECHNOLOGY */}
          <div id="sec-xiib-fleet" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <div
              className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
              onClick={() => toggleCollapse("xiib_fleet")}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                  <FiTruck className="text-base" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">5. Road Freight Fleet Technology &amp; Fuel Shares</h3>
                  <p className="text-xs text-gray-500">Heavy Commercial (HCV), Medium Commercial (MCV) &amp; Light Commercial (LCV) vehicle fuel transition</p>
                </div>
              </div>
              {collapsed.xiib_fleet ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>

            {!collapsed.xiib_fleet && (
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Vehicle Fleet Category</th>
                      <th className="py-2.5 px-2 text-right">Diesel 2021</th>
                      <th className="py-2.5 px-2 text-right">CNG 2021</th>
                      <th className="py-2.5 px-2 text-right">EV 2030</th>
                      <th className="py-2.5 px-2 text-right">EV 2050</th>
                      <th className="py-2.5 px-2 text-right">Green H2 2050</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {FREIGHT_FLEET_CATEGORIES.map((f) => (
                      <tr key={f.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{f.label}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiib_fleet_${f.id}_diesel_2021`, "0.9", "w-20")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiib_fleet_${f.id}_cng_2021`, "0.1", "w-20")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiib_fleet_${f.id}_ev_2030`, "0.1", "w-20")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiib_fleet_${f.id}_ev_2050`, "0.5", "w-20")}</td>
                        <td className="py-2 px-2 text-right">{renderInput(`xiib_fleet_${f.id}_h2_2050`, "0.1", "w-20")}</td>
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
            <span>Reset to Excel XII Defaults</span>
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
          <span>Save Sheet XII (XII.a &amp; XII.b) Data</span>
        </button>
      </div>
    </div>
  );
}
