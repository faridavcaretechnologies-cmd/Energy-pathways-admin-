import { useState } from "react";
import {
FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrendingUp,
  FiSliders,
  FiDollarSign,
  FiLayers,
  FiClock,
  FiTrash2,
  FiCpu
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  GRID_STORAGE_YEARS,
  STORAGE_PROJECTION_YEARS,
  GRID_STORAGE_TRAJECTORIES,
  GRID_STORAGE_COST_LEVELS,
  GRID_STORAGE_CELL_METADATA,
  INITIAL_GRID_STORAGE_VALUES
} from "./gridStorageDataConfig";

const STORAGE_KEY = "energy_pathways_grid_storage_data";

const SUB_SHEETS = [
  { id: "VII.a", title: "VII.a Electricity Trade", desc: "Electricity Imports & Exports Capacity (GW), PLF & Levelized Tariffs" },
  { id: "VII.b", title: "VII.b T&D Losses", desc: "Transmission & Distribution Losses %, Grid Asset Life, Capex, Opex & Smart Grid" },
  { id: "VII.c", title: "VII.c Electricity Storage", desc: "Battery Storage Capital Costs (Cr INR/MWh), Sizing Drivers & Generation Mix" }
];

export default function GridStorageUpdateForm() {
  const [activeSubSheet, setActiveSubSheet] = useState("VII.a");
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_GRID_STORAGE_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet VII data:", e);
    }
    return { ...INITIAL_GRID_STORAGE_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    // VII.a
    viia_traj: false,
    viia_fixed: false,
    viia_cost: false,
    // VII.b
    viib_traj: false,
    viib_fixed: false,
    viib_cost: false,
    viib_hist: false,
    // VII.c
    viic_cost: false,
    viic_fixed: false,
    viic_gen: false
  });

  const toggleCollapse = (sec) => {
    setCollapsed((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleInputChange = (fieldKey, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldKey]: value
    }));
  };

  const handleSave = () => {
    try {
      const payload = {};
      Object.keys(formData).forEach((k) => {
        const meta = GRID_STORAGE_CELL_METADATA[k];
        if (!meta || !meta.isFormula) {
          payload[k] = formData[k];
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      Swal.fire({
        icon: "success",
        title: "Sheet VII Data Saved",
        text: `${Object.keys(payload).length} manual editable input fields saved across VII.a, VII.b, and VII.c.`,
        timer: 2200,
        showConfirmButton: false,
        toast: true,
        position: "top-end"
      });
    } catch (e) {
      Swal.fire({
        icon: "error",
        title: "Save Failed",
        text: e.message
      });
    }
  };

  const handleReset = () => {
    Swal.fire({
      title: "Reset to Excel Defaults?",
      text: "This will revert all Sheet VII (VII.a, VII.b, VII.c) manual inputs to original MHSEC.xlsx values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, Reset All"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem(STORAGE_KEY);
        setFormData({ ...INITIAL_GRID_STORAGE_VALUES });
        Swal.fire({
          icon: "info",
          title: "Defaults Restored",
          text: "All Sheet VII values reset to MHSEC.xlsx defaults.",
          timer: 1800,
          showConfirmButton: false,
          toast: true,
          position: "top-end"
        });
      }
    });
  };

  const handleClear = () => {
    Swal.fire({
      title: "Clear All Fields?",
      text: "This will erase all values in the form. You can restore defaults at any time.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, Clear"
    }).then((result) => {
      if (result.isConfirmed) {
        const cleared = {};
        Object.keys(INITIAL_GRID_STORAGE_VALUES).forEach((k) => {
          cleared[k] = "";
        });
        setFormData(cleared);
      }
    });
  };

  const renderInput = (fieldKey, placeholder = "0", widthClass = "w-20") => {
    const value = formData[fieldKey] !== undefined ? formData[fieldKey] : "";
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => handleInputChange(fieldKey, e.target.value)}
        placeholder={placeholder}
        className={`${widthClass} text-center py-1 px-1 bg-white border border-gray-200 rounded-md focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition font-mono text-[11px]`}
      />
    );
  };

  const renderYearGridTable = (title, unit, rowsConfig, rowPrefix, yearsList = GRID_STORAGE_YEARS) => {
    return (
      <div className="mb-6 bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div className="bg-gray-50/80 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-800 text-xs tracking-wide">{title}</span>
            {unit && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-200 text-gray-700">
                {unit}
              </span>
            )}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-gray-100/70 border-b border-gray-200 text-[11px] font-semibold text-gray-600">
                <th className="py-2 px-3 sticky left-0 bg-gray-100 z-10 w-44">Trajectory / Level</th>
                {yearsList.map((yr) => (
                  <th key={yr} className="py-2 px-2 text-center font-mono">
                    {yr}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-[11px]">
              {rowsConfig.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-1.5 px-3 font-medium text-gray-800 sticky left-0 bg-white z-10 whitespace-nowrap shadow-[1px_0_0_0_#f1f5f9]">
                    <div className="flex flex-col">
                      <span>{row.name || row.label}</span>
                      {row.desc && <span className="text-[9px] text-gray-400 font-normal">{row.desc}</span>}
                    </div>
                  </td>
                  {yearsList.map((yr) => {
                    const fieldKey = `${rowPrefix}_${row.id}_${yr}`;
                    return (
                      <td key={yr} className="py-1 px-1.5 text-center">
                        {renderInput(fieldKey, "0")}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderFixedRowTable = (title, unit, rowsList, yearsList = GRID_STORAGE_YEARS) => {
    return (
      <div className="mb-6 bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div className="bg-gray-50/80 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-800 text-xs tracking-wide">{title}</span>
            {unit && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-200 text-gray-700">
                {unit}
              </span>
            )}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-gray-100/70 border-b border-gray-200 text-[11px] font-semibold text-gray-600">
                <th className="py-2 px-3 sticky left-0 bg-gray-100 z-10 w-64">Metric / Parameter</th>
                {yearsList.map((yr) => (
                  <th key={yr} className="py-2 px-2 text-center font-mono">
                    {yr}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-[11px]">
              {rowsList.map((row) => (
                <tr key={row.key} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-1.5 px-3 font-medium text-gray-800 sticky left-0 bg-white z-10 whitespace-nowrap shadow-[1px_0_0_0_#f1f5f9]">
                    <div className="flex flex-col">
                      <span>{row.label}</span>
                      {row.unit && <span className="text-[9px] text-gray-400 font-normal">Unit: {row.unit}</span>}
                    </div>
                  </td>
                  {yearsList.map((yr) => {
                    const fieldKey = `${row.key}_${yr}`;
                    return (
                      <td key={yr} className="py-1 px-1.5 text-center">
                        {renderInput(fieldKey, "0")}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const histYears = ["1990", "1992", "1997", "2002", "2007", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020"];

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (VII):
        </span>
        <button onClick={() => setActiveSubSheet("VII.a")} className="text-amber-800 hover:underline font-medium">VII.a Electricity Trade</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => setActiveSubSheet("VII.b")} className="text-amber-800 hover:underline font-medium">VII.b T&amp;D Losses</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => setActiveSubSheet("VII.c")} className="text-amber-800 hover:underline font-medium">VII.c Electricity Storage</button>
      </div>

      {/* Sub-Sheet Tabs Selector */}
      <div className="bg-white border border-gray-200 rounded-xl p-2 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SUB_SHEETS.map((sub) => {
            const isActive = activeSubSheet === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setActiveSubSheet(sub.id)}
                className={`flex flex-col text-left p-3 rounded-lg border transition-all duration-150 ${
                  isActive
                    ? "bg-blue-50/80 border-blue-500 shadow-xs ring-1 ring-blue-500/20"
                    : "bg-gray-50/60 hover:bg-gray-100/70 border-gray-200/80"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-xs font-bold ${isActive ? "text-blue-900" : "text-gray-800"}`}>
                    {sub.title}
                  </span>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                    isActive ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    {sub.id}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1 line-clamp-1">
                  {sub.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Jump Subnav */}
      <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-400 font-medium flex items-center gap-1">
            <FiLayers className="text-sm" /> Jump to:
          </span>
          {activeSubSheet === "VII.a" && (
            <>
              <button onClick={() => scrollTo("sec-viia-traj")} className="text-blue-700 hover:underline font-medium">1. Trajectory assumptions</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viia-fixed")} className="text-blue-700 hover:underline font-medium">2. Fixed assumptions (PLF)</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viia-cost")} className="text-blue-700 hover:underline font-medium">3. Cost assumptions</button>
            </>
          )}
          {activeSubSheet === "VII.b" && (
            <>
              <button onClick={() => scrollTo("sec-viib-traj")} className="text-blue-700 hover:underline font-medium">1. Trajectory assumptions (Losses)</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viib-fixed")} className="text-blue-700 hover:underline font-medium">2. Fixed assumptions (Life)</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viib-cost")} className="text-blue-700 hover:underline font-medium">3. Cost assumptions (Grid Capex/Opex)</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viib-hist")} className="text-blue-700 hover:underline font-medium">4. Historic Reference</button>
            </>
          )}
          {activeSubSheet === "VII.c" && (
            <>
              <button onClick={() => scrollTo("sec-viic-cost")} className="text-blue-700 hover:underline font-medium">1. Storage Cost Projections</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viic-fixed")} className="text-blue-700 hover:underline font-medium">2. Sizing Parameters</button>
              <span className="text-gray-300">&bull;</span>
              <button onClick={() => scrollTo("sec-viic-gen")} className="text-blue-700 hover:underline font-medium">3. Reference Generation Mix</button>
            </>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SUB-SHEET VII.a: ELECTRICITY TRADE */}
      {/* ========================================================================= */}
      {activeSubSheet === "VII.a" && (
        <div className="space-y-6">
          {/* Section 1: Trajectory assumptions */}
          <div id="sec-viia-traj" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viia_traj")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-blue-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiTrendingUp className="text-blue-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  1. Trajectory assumptions
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 11-29 &bull; Electricity Imports & Exports Capacity in GW)
                </span>
              </div>
              {collapsed.viia_traj ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viia_traj && (
              <div className="p-4 sm:p-5 space-y-6">
                {/* 1.1 Imports */}
                {renderYearGridTable(
                  "Table 1.1: Electricity Imports Capacity Deployed",
                  "GW",
                  GRID_STORAGE_TRAJECTORIES,
                  "vii_a_import"
                )}

                {/* 1.2 Exports */}
                {renderYearGridTable(
                  "Table 1.2: Electricity Exports Capacity Deployed",
                  "GW",
                  GRID_STORAGE_TRAJECTORIES,
                  "vii_a_export"
                )}
              </div>
            )}
          </div>

          {/* Section 2: Fixed Assumptions */}
          <div id="sec-viia-fixed" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viia_fixed")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-emerald-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiSliders className="text-emerald-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  2. Fixed assumptions (Plant Load Factor)
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 34-40 &bull; Import & Export PLF %)
                </span>
              </div>
              {collapsed.viia_fixed ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viia_fixed && (
              <div className="p-4 sm:p-5 space-y-6">
                {renderFixedRowTable(
                  "Table 2.1: Plant Load Factor for Trade",
                  "%",
                  [
                    { key: "vii_a_plf_import", label: "Import PLF (Plant Load Factor)", unit: "%" },
                    { key: "vii_a_plf_export", label: "Export PLF (Plant Load Factor)", unit: "%" }
                  ]
                )}
              </div>
            )}
          </div>

          {/* Section 3: Cost Assumptions */}
          <div id="sec-viia-cost" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viia_cost")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-amber-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiDollarSign className="text-amber-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  3. Cost assumptions
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 42-55 &bull; Levelized Cost of Importing & Exporting Electricity)
                </span>
              </div>
              {collapsed.viia_cost ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viia_cost && (
              <div className="p-4 sm:p-5 space-y-6">
                {/* 3.1 Importing Electricity */}
                {renderYearGridTable(
                  "Table 3.1: Levelized Cost of Importing Electricity",
                  "INR Cr/TWh",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_a_import_cost"
                )}

                {/* 3.2 Exporting Electricity */}
                {renderYearGridTable(
                  "Table 3.2: Levelized Cost of Exporting Electricity",
                  "INR Cr/TWh",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_a_export_cost"
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-SHEET VII.b: T&D LOSSES */}
      {/* ========================================================================= */}
      {activeSubSheet === "VII.b" && (
        <div className="space-y-6">
          {/* Section 1: Trajectory assumptions */}
          <div id="sec-viib-traj" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viib_traj")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-blue-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiTrendingUp className="text-blue-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  1. Trajectory assumptions (T&D Losses)
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 40-49 &bull; T&D Technical Losses % across Trajectories)
                </span>
              </div>
              {collapsed.viib_traj ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viib_traj && (
              <div className="p-4 sm:p-5 space-y-6">
                {renderYearGridTable(
                  "Table 1.1: T&D - Technical Losses (%)",
                  "%",
                  GRID_STORAGE_TRAJECTORIES,
                  "vii_b_td_losses"
                )}
              </div>
            )}
          </div>

          {/* Section 2: Fixed assumptions */}
          <div id="sec-viib-fixed" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viib_fixed")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-emerald-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiSliders className="text-emerald-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  2. Fixed assumptions (Grid Asset Life)
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 60-65 &bull; Asset Life of T&D System in Years)
                </span>
              </div>
              {collapsed.viib_fixed ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viib_fixed && (
              <div className="p-4 sm:p-5">
                <div className="bg-gray-50/80 rounded-xl border border-gray-200 p-4">
                  <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">
                    Table 2.1: Asset Life of T&D System
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Transmission System Lifespan</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_b_life_trans", "25", "w-24")}
                        <span className="text-gray-400 text-[10px]">years</span>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Distribution System Lifespan</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_b_life_dist", "25", "w-24")}
                        <span className="text-gray-400 text-[10px]">years</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Cost assumptions */}
          <div id="sec-viib-cost" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viib_cost")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-amber-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiDollarSign className="text-amber-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  3. Cost assumptions (Grid Capex, Opex & Smart Grid)
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 67-105 &bull; Transmission & Distribution Grid Costs and Smart Grid Mission)
                </span>
              </div>
              {collapsed.viib_cost ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viib_cost && (
              <div className="p-4 sm:p-5 space-y-6">
                {/* 3.1 Transmission Grid Capex */}
                {renderYearGridTable(
                  "Table 3.1: Capital Cost of Transmission Grid",
                  "INR Cr/GW/year",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_b_capex_trans"
                )}

                {/* 3.2 Transmission Grid Opex */}
                {renderYearGridTable(
                  "Table 3.2: Operating Cost of Transmission Grid",
                  "INR Cr/GW/year",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_b_opex_trans"
                )}

                {/* 3.3 Distribution Grid Capex */}
                {renderYearGridTable(
                  "Table 3.3: Capital Cost of Distribution Grid",
                  "INR Cr/GW/year",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_b_capex_dist"
                )}

                {/* 3.4 Distribution Grid Opex */}
                {renderYearGridTable(
                  "Table 3.4: Operating Cost of Distribution Grid",
                  "INR Cr/GW/year",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_b_opex_dist"
                )}

                {/* 3.5 Smart Grid Mission Parameters */}
                <div className="bg-gray-50/80 rounded-xl border border-gray-200 p-4">
                  <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">
                    Table 3.5: Smart Grid Mission Parameters
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Cost of Implementing Smart Grid Mission</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_b_smart_grid_cost", "1327100", "w-32")}
                        <span className="text-gray-400 text-[10px]">INR Cr</span>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Grid Size Considered</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_b_grid_size_considered", "1250", "w-28")}
                        <span className="text-gray-400 text-[10px]">GW</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Historic Reference */}
          <div id="sec-viib-hist" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viib_hist")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-gray-500/10 via-gray-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-gray-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiClock className="text-gray-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  4. Historic Reference (1990–2020)
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 11-27 &bull; Historic T&D Losses % & Peak Demand MW)
                </span>
              </div>
              {collapsed.viib_hist ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viib_hist && (
              <div className="p-4 sm:p-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead>
                      <tr className="bg-gray-100/70 border-b border-gray-200 text-[11px] font-semibold text-gray-600">
                        <th className="py-2 px-3 sticky left-0 bg-gray-100 z-10 w-44">Historical Year</th>
                        {histYears.map((yr) => (
                          <th key={yr} className="py-2 px-2 text-center font-mono">
                            {yr}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-[11px]">
                      <tr className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-1.5 px-3 font-medium text-gray-800 sticky left-0 bg-white z-10 whitespace-nowrap shadow-[1px_0_0_0_#f1f5f9]">
                          T&D Losses (%)
                        </td>
                        {histYears.map((yr) => (
                          <td key={yr} className="py-1 px-1.5 text-center">
                            {renderInput(`vii_b_hist_td_loss_${yr}`, "0")}
                          </td>
                        ))}
                      </tr>
                      <tr className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-1.5 px-3 font-medium text-gray-800 sticky left-0 bg-white z-10 whitespace-nowrap shadow-[1px_0_0_0_#f1f5f9]">
                          Peak Demand (MW)
                        </td>
                        {histYears.map((yr) => (
                          <td key={yr} className="py-1 px-1.5 text-center">
                            {renderInput(`vii_b_hist_peak_demand_${yr}`, "0")}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-SHEET VII.c: STORAGE */}
      {/* ========================================================================= */}
      {activeSubSheet === "VII.c" && (
        <div className="space-y-6">
          {/* Section 1: Storage Cost Projections */}
          <div id="sec-viic-cost" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viic_cost")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-blue-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiDollarSign className="text-blue-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  1. Battery Storage Capital Cost Projections
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 69-74 &bull; Cr. INR/MWh across 2021..2047)
                </span>
              </div>
              {collapsed.viic_cost ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viic_cost && (
              <div className="p-4 sm:p-5 space-y-6">
                {renderYearGridTable(
                  "Table 1.1: Battery Storage Capital Cost (Cr. INR/MWh)",
                  "Cr. INR/MWh",
                  GRID_STORAGE_COST_LEVELS,
                  "vii_c_batt_cost",
                  STORAGE_PROJECTION_YEARS
                )}
              </div>
            )}
          </div>

          {/* Section 2: Storage Sizing Parameters */}
          <div id="sec-viic-fixed" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viic_fixed")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-emerald-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiSliders className="text-emerald-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  2. Empirical Sizing Parameters
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 30-36, 65 &bull; GWh Storage per TWh Generation = 1.694*(PV Share) - 0.302)
                </span>
              </div>
              {collapsed.viic_fixed ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viic_fixed && (
              <div className="p-4 sm:p-5">
                <div className="bg-gray-50/80 rounded-xl border border-gray-200 p-4">
                  <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">
                    Table 2.1: PV Storage Empirical Relationship Drivers
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Solar PV Generation Multiplier</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_c_pv_storage_multiplier", "1.694", "w-24")}
                        <span className="text-gray-400 text-[10px]">constant</span>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Empirical Formula Offset</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_c_pv_storage_offset", "0.302", "w-24")}
                        <span className="text-gray-400 text-[10px]">constant</span>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <span className="text-gray-500 block mb-1">Battery Storage Asset Lifetime</span>
                      <div className="flex items-center gap-2">
                        {renderInput("vii_c_battery_lifetime", "10", "w-24")}
                        <span className="text-gray-400 text-[10px]">years</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Reference Generation Mix */}
          <div id="sec-viic-gen" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCollapse("viic_gen")}
              className="w-full px-5 py-3.5 bg-gradient-to-r from-purple-500/10 via-purple-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-purple-50/50 transition"
            >
              <div className="flex items-center gap-2.5">
                <FiCpu className="text-purple-600 text-lg" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
                  3. Reference Electricity Generation Mix
                </h2>
                <span className="text-xs text-gray-500 font-medium">
                  (Excel Rows 10-24 &bull; Baseline Technology Generation in TWh used for Storage Sizing)
                </span>
              </div>
              {collapsed.viic_gen ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
            </button>

            {!collapsed.viic_gen && (
              <div className="p-4 sm:p-5">
                {renderFixedRowTable(
                  "Table 3.1: Electricity Generation Mix Reference",
                  "TWh",
                  [
                    { key: "vii_c_gen_gas", label: "Gas Power Stations", unit: "TWh" },
                    { key: "vii_c_gen_coal", label: "Coal Power Stations", unit: "TWh" },
                    { key: "vii_c_gen_ccs", label: "Carbon Capture Storage (CCS)", unit: "TWh" },
                    { key: "vii_c_gen_nuclear", label: "Nuclear", unit: "TWh" },
                    { key: "vii_c_gen_hydro", label: "Hydro Power Generation", unit: "TWh" },
                    { key: "vii_c_gen_solar_pv", label: "Solar PV", unit: "TWh" },
                    { key: "vii_c_gen_onshore_wind", label: "Onshore Wind", unit: "TWh" },
                    { key: "vii_c_gen_small_hydro", label: "Small Hydro", unit: "TWh" },
                    { key: "vii_c_gen_dist_solar", label: "Distributed Solar PV", unit: "TWh" },
                    { key: "vii_c_gen_biomass", label: "Biomass Based Electricity", unit: "TWh" },
                    { key: "vii_c_gen_waste", label: "Waste to Electricity", unit: "TWh" }
                  ]
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sticky Bottom Action Bar (Matching Sheet XI) */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel VII Defaults</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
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
          <span>Save Sheet VII Data</span>
        </button>
      </div>
    </div>
  );
}
