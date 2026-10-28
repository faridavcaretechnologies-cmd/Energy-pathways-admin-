import { useState } from "react";
import {
  FiTrash2,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrendingUp,
  FiSliders,
  FiDollarSign,
FiTrash
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  WASTE_YEARS,
  WASTE_TRAJECTORIES,
  WASTE_COST_LEVELS,
  WASTE_CELL_METADATA,
  INITIAL_WASTE_VALUES
} from "./wasteDataConfig";

const STORAGE_KEY = "energy_pathways_waste_data";

export default function WasteUpdateForm() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_WASTE_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet VI data:", e);
    }
    return { ...INITIAL_WASTE_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    vi_traj: false,
    vi_fixed: false,
    vi_cost: false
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
        const meta = WASTE_CELL_METADATA[k];
        if (!meta || !meta.isFormula) {
          payload[k] = formData[k];
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      Swal.fire({
        icon: "success",
        title: "Sheet VI Waste Data Saved",
        text: `${Object.keys(payload).length} manual editable input fields saved for Waste to Energy.`,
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
      text: "This will revert all Sheet VI manual inputs to original MHSEC.xlsx values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, Reset All"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem(STORAGE_KEY);
        setFormData({ ...INITIAL_WASTE_VALUES });
        Swal.fire({
          icon: "info",
          title: "Defaults Restored",
          text: "All Sheet VI values reset to MHSEC.xlsx defaults.",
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
        Object.keys(INITIAL_WASTE_VALUES).forEach((k) => {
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
        className={`${widthClass} text-center py-1 px-1 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 font-mono text-xs`}
      />
    );
  };

  const renderYearGridTable = (title, unit, rowsConfig, rowPrefix, yearsList = WASTE_YEARS) => {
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

  const renderFixedRowTable = (title, unit, rowsList, yearsList = WASTE_YEARS) => {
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

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (VI):
        </span>
        <button onClick={() => scrollTo("sec-vi-traj")} className="text-amber-800 hover:underline font-medium">1. Trajectory Assumptions</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-vi-fixed")} className="text-amber-800 hover:underline font-medium">2. Fixed Assumptions</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-vi-cost")} className="text-amber-800 hover:underline font-medium">3. Cost Assumptions</button>
      </div>

      <div id="sec-vi-traj" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("vi_traj")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-amber-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiTrendingUp className="text-amber-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              1. Trajectory assumptions
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 11-66 &bull; Urban Conversion, Fuel Usage %, Electricity %, CHP % & Capacity Deployed)
            </span>
          </div>
          {collapsed.vi_traj ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.vi_traj && (
          <div className="p-4 sm:p-5 space-y-6">
            {/* 1.1 Conversion Factor (%)- Urban */}
            {renderYearGridTable(
              "Table 1.1: Conversion Factor (%)- Urban",
              "%",
              WASTE_TRAJECTORIES,
              "vi_conv_factor"
            )}

            {/* 1.2 Fuel Usage (%) */}
            {renderYearGridTable(
              "Table 1.2: Fuel Usage (%)",
              "%",
              WASTE_TRAJECTORIES,
              "vi_fuel_usage"
            )}

            {/* 1.3 Electricity generation (%) */}
            {renderYearGridTable(
              "Table 1.3: Electricity generation (%)",
              "%",
              WASTE_TRAJECTORIES,
              "vi_elec_gen"
            )}

            {/* 1.4 Combined Heat & Power generation (%) */}
            {renderYearGridTable(
              "Table 1.4: Combined Heat & Power generation (%)",
              "%",
              WASTE_TRAJECTORIES,
              "vi_chp_gen"
            )}

            {/* 1.5 Waste to electricity capacity deployed (GW) */}
            {renderYearGridTable(
              "Table 1.5: Waste to electricity capacity deployed",
              "GW",
              WASTE_TRAJECTORIES,
              "vi_waste_elec_cap"
            )}

            {/* 1.6 Waste to CHP capacity deployed (GW) */}
            {renderYearGridTable(
              "Table 1.6: Potential of Usage or conversion factor (%) rural",
              "%",
              WASTE_TRAJECTORIES,
              "vi_waste_chp_cap"
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: FIXED ASSUMPTIONS */}
      {/* ========================================================================= */}
      <div id="sec-vi-fixed" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("vi_fixed")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-blue-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiSliders className="text-blue-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              2. Fixed assumptions
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 137-270 &bull; MSW Generation, Collection & Segregation, Composition, PLF & Technical Factors)
            </span>
          </div>
          {collapsed.vi_fixed ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.vi_fixed && (
          <div className="p-4 sm:p-5 space-y-6">
            {/* 2.1 MSW Generation & Efficiencies */}
            {renderFixedRowTable(
              "Table 2.1: MSW Generation & Collection Parameters",
              "Per Capita & Efficiency %",
              [
                { key: "vi_msw_urban_per_capita", label: "Daily urban per capita MSW generated", unit: "kg" },
                { key: "vi_msw_rural_per_capita", label: "Daily rural per capita organic MSW generated", unit: "kg" },
                { key: "vi_msw_urban_coll_eff", label: "Urban MSW Collection efficiency", unit: "%" },
                { key: "vi_msw_rural_coll_eff", label: "Rural MSW Collection efficiency", unit: "%" },
                { key: "vi_msw_urban_seg_eff", label: "Urban MSW Segregation efficiency", unit: "%" },
                { key: "vi_msw_rural_seg_eff", label: "Rural MSW Segregation efficiency", unit: "%" }
              ]
            )}

            {/* 2.2 MSW Composition - Urban */}
            {renderFixedRowTable(
              "Table 2.2: MSW Composition (Urban)",
              "%",
              [
                { key: "vi_msw_comp_organic", label: "Organic/ compostables (food waste..)", unit: "%" },
                { key: "vi_msw_comp_combust", label: "Combustibles (paper, wood, plastics, rags, cloth, etc.)", unit: "%" },
                { key: "vi_msw_comp_recycl", label: "Recyclables/inorganic (metals, ceramics, glass..)", unit: "%" },
                { key: "vi_msw_comp_others", label: "Others (dust, ash, fines, inerts…)", unit: "%" }
              ]
            )}

            {/* 2.3 Operating Metrics & Land */}
            {renderFixedRowTable(
              "Table 2.3: Operating Metrics & Land Footprint",
              "PLF & ha/GW",
              [
                { key: "vi_waste_elec_plf", label: "Waste to electricity PLF", unit: "%" },
                { key: "vi_land_req", label: "Land required for waste to electricity generation", unit: "ha/GW" }
              ]
            )}

            {/* 2.4 Technical Conversion Factors */}
            <div className="bg-gray-50/80 rounded-xl border border-gray-200 p-4">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">
                Table 2.4: Technical Conversion Constants
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">Total Solids (TS)</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_ts", "0.15", "w-24")}
                    <span className="text-gray-400 text-[10px]">fraction</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">Total Volatile Solids (% TS)</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_tvs", "0.78", "w-24")}
                    <span className="text-gray-400 text-[10px]">fraction</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">Digestion Efficiency</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_digest_eff", "0.60", "w-24")}
                    <span className="text-gray-400 text-[10px]">fraction</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">Typical Biogas Yield</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_biogas_yield", "0.60", "w-24")}
                    <span className="text-gray-400 text-[10px]">m³/kg VS</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">NCV Segregated Combustibles</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_ncv_combust", "3600", "w-24")}
                    <span className="text-gray-400 text-[10px]">kCal/kg</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">1 GW Plant Conversion Efficiency</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_conv_eff", "0.25", "w-24")}
                    <span className="text-gray-400 text-[10px]">%</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block mb-1">NCV Non-segregated Waste</span>
                  <div className="flex items-center gap-2">
                    {renderInput("vi_tech_ncv_mixed", "2400", "w-24")}
                    <span className="text-gray-400 text-[10px]">kCal/kg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 3: COST ASSUMPTIONS */}
      {/* ========================================================================= */}
      <div id="sec-vi-cost" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("vi_cost")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-emerald-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiDollarSign className="text-emerald-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              3. Cost assumptions
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 273-316 &bull; Capital & Operating Costs for Segregated Waste, Mixed Waste & Biogas)
            </span>
          </div>
          {collapsed.vi_cost ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.vi_cost && (
          <div className="p-4 sm:p-5 space-y-6">
            {/* 3.1 Capital cost producing 1 GW electricity from segregated waste */}
            {renderYearGridTable(
              "Table 3.1: Capital cost of producing 1 GW electricity from segregated waste",
              "INR Cr/GW",
              WASTE_COST_LEVELS,
              "vi_capex_seg"
            )}

            {/* 3.2 Operating cost producing 1 GW electricity from segregated waste */}
            {renderYearGridTable(
              "Table 3.2: Operating cost of producing 1 GW electricity from segregated waste",
              "INR Cr/GW",
              WASTE_COST_LEVELS,
              "vi_opex_seg"
            )}

            {/* 3.3 Capital cost producing 1 GW electricity from mixed waste */}
            {renderYearGridTable(
              "Table 3.3: Capital cost of producing 1 GW electricity from mixed waste",
              "INR Cr/GW",
              WASTE_COST_LEVELS,
              "vi_capex_mix"
            )}

            {/* 3.4 Operating cost producing 1 GW electricity from mixed waste */}
            {renderYearGridTable(
              "Table 3.4: Operating cost of producing 1 GW electricity from mixed waste",
              "INR Cr/GW",
              WASTE_COST_LEVELS,
              "vi_opex_mix"
            )}

            {/* 3.5 Capital cost processing 1 Ton/day of Waste to Biogas */}
            {renderYearGridTable(
              "Table 3.5: Capital cost of processing 1 Ton/day of Waste to Biogas",
              "INR Cr/TPD",
              WASTE_COST_LEVELS,
              "vi_capex_biogas"
            )}

            {/* 3.6 Operating cost processing 1 Ton/day of Waste to Biogas */}
            {renderYearGridTable(
              "Table 3.6: Operating cost of processing 1 Ton/day of Waste to Biogas",
              "INR Cr/TPD",
              WASTE_COST_LEVELS,
              "vi_opex_biogas"
            )}
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar (Matching Sheet XI) */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel VI Defaults</span>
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
          <span>Save Sheet VI Data</span>
        </button>
      </div>
    </div>
  );
}