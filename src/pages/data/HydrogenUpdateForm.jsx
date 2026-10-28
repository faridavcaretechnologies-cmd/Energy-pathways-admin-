import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrendingUp,
  FiSliders,
  FiDollarSign,
FiTrash2,
  FiSun,
  FiActivity
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  HYDROGEN_YEARS,
  HYDROGEN_TRAJECTORY_YEARS,
  HYDROGEN_TRAJECTORIES,
  HYDROGEN_COST_LEVELS,
  HYDROGEN_CELL_METADATA,
  INITIAL_HYDROGEN_VALUES
} from "./hydrogenDataConfig";

const STORAGE_KEY = "energy_pathways_hydrogen_data";

export default function HydrogenUpdateForm() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_HYDROGEN_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet VIII data:", e);
    }
    return { ...INITIAL_HYDROGEN_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    viii_traj: false,
    viii_demand_smr: false,
    viii_elec_sizing: false,
    viii_cost: false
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
        const meta = HYDROGEN_CELL_METADATA[k];
        if (!meta || !meta.isFormula) {
          payload[k] = formData[k];
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      Swal.fire({
        icon: "success",
        title: "Sheet VIII Hydrogen Data Saved",
        text: `${Object.keys(payload).length} manual editable input fields saved for Green Hydrogen.`,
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
      text: "This will revert all Sheet VIII manual inputs to original MHSEC.xlsx values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, Reset All"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem(STORAGE_KEY);
        setFormData({ ...INITIAL_HYDROGEN_VALUES });
        Swal.fire({
          icon: "info",
          title: "Defaults Restored",
          text: "All Sheet VIII values reset to MHSEC.xlsx defaults.",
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
        Object.keys(INITIAL_HYDROGEN_VALUES).forEach((k) => {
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

  const renderYearGridTable = (title, unit, rowsConfig, rowPrefix, yearsList = HYDROGEN_YEARS) => {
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

  const renderFixedRowTable = (title, unit, rowsList, yearsList = HYDROGEN_YEARS) => {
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
          Quick Jump (VIII):
        </span>
        <button onClick={() => scrollTo("sec-viii-demand")} className="text-amber-800 hover:underline font-medium">1. Hydrogen Demand</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-viii-electrolyzers")} className="text-amber-800 hover:underline font-medium">2. Electrolyzers Sizing</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-viii-re")} className="text-amber-800 hover:underline font-medium">3. Dedicated RE</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-viii-cost")} className="text-amber-800 hover:underline font-medium">4. Production Costs</button>
      </div>

      <div id="sec-viii-traj" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("viii_traj")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-cyan-500/10 via-cyan-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-cyan-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiTrendingUp className="text-cyan-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              1. Trajectory assumptions (Green Hydrogen Adoption)
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 196-200 &bull; Green Hydrogen Trajectory Adoption Levels in MT H2)
            </span>
          </div>
          {collapsed.viii_traj ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.viii_traj && (
          <div className="p-4 sm:p-5 space-y-6">
            {renderYearGridTable(
              "Table 1.1: Green Hydrogen Adoption Scenarios (MT H2)",
              "MT H2",
              HYDROGEN_TRAJECTORIES,
              "viii_traj",
              HYDROGEN_TRAJECTORY_YEARS
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: DEMAND PROJECTIONS & SMR FIXED ASSUMPTIONS */}
      {/* ========================================================================= */}
      <div id="sec-viii-demand-smr" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("viii_demand_smr")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-blue-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiSliders className="text-blue-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              2. Demand Projections & SMR (Grey H2) Fixed Assumptions
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 10-21, 36-38, 222-223 &bull; Requirements, SMR Efficiencies & Footprint)
            </span>
          </div>
          {collapsed.viii_demand_smr ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.viii_demand_smr && (
          <div className="p-4 sm:p-5 space-y-6">
            {/* 2.1 Demand & Export Projections */}
            {renderFixedRowTable(
              "Table 2.1: Hydrogen Demand & Export Projections",
              "TWh & MT H2",
              [
                { key: "viii_green_h2_demand_twh", label: "Requirement of Green Hydrogen", unit: "TWh" },
                { key: "viii_green_h2_demand_mt", label: "Requirement of Green Hydrogen", unit: "MT H2" },
                { key: "viii_green_h2_export_mt", label: "Green Hydrogen Export Demand", unit: "MT H2" },
                { key: "viii_grey_h2_demand_twh", label: "Requirement of Grey Hydrogen", unit: "TWh" },
                { key: "viii_grey_h2_demand_mt", label: "Requirement of Grey Hydrogen", unit: "MT H2" }
              ]
            )}

            {/* 2.2 SMR Parameters */}
            {renderFixedRowTable(
              "Table 2.2: Grey Hydrogen Steam Methane Reforming (SMR) Parameters",
              "Efficiencies & Resource Norms",
              [
                { key: "viii_smr_efficiency", label: "SMR Efficiency", unit: "%" },
                { key: "viii_smr_share_elec", label: "Share of Input Electricity in SMR", unit: "%" },
                { key: "viii_smr_share_gas", label: "Share of Input Natural Gas in SMR", unit: "%" },
                { key: "viii_smr_land_req", label: "Land requirement for SMR", unit: "sq.m/MW" },
                { key: "viii_smr_water_req", label: "Water requirement for SMR", unit: "litres/kg H2" }
              ]
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 3: GREEN H2 ELECTROLYSIS & SIZING PARAMETERS */}
      {/* ========================================================================= */}
      <div id="sec-viii-elec-sizing" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("viii_elec_sizing")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-emerald-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiSun className="text-emerald-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              3. Green Hydrogen Electrolysis & Dedicated RE Sizing
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 58-96 &bull; Electrolyzer Utilization, Dedicated RE Shares & Capacity Factors)
            </span>
          </div>
          {collapsed.viii_elec_sizing ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.viii_elec_sizing && (
          <div className="p-4 sm:p-5 space-y-6">
            {/* 3.1 Electrolyzer Technical Metrics */}
            {renderFixedRowTable(
              "Table 3.1: Electrolyzer Technical Metrics",
              "Utilization & Compressor Energy",
              [
                { key: "viii_electrolyzer_util", label: "Electrolyzer Utilization Factor", unit: "%" },
                { key: "viii_electrolyzer_eff", label: "Electrolyzer Efficiency", unit: "%" },
                { key: "viii_compressor_energy", label: "Input Energy for Compressor", unit: "kWh/kg H2" }
              ]
            )}

            {/* 3.2 Electricity Source Shares */}
            {renderFixedRowTable(
              "Table 3.2: Dedicated Electricity Source Shares for Hydrogen",
              "%",
              [
                { key: "viii_share_pv", label: "Share of Standalone PV", unit: "%" },
                { key: "viii_share_wind", label: "Share of Standalone Wind", unit: "%" },
                { key: "viii_share_hybrid", label: "Share of Hybrid Solar-Wind", unit: "%" }
              ]
            )}

            {/* 3.3 Capacity Factors & Hybrid Sizing */}
            {renderFixedRowTable(
              "Table 3.3: Renewable Capacity Factors & Hybrid Sizing Parameters",
              "%",
              [
                { key: "viii_cf_pv", label: "Capacity Factor of Solar PV", unit: "%" },
                { key: "viii_cf_wind", label: "Capacity Factor of Standalone Wind", unit: "%" },
                { key: "viii_cf_hybrid", label: "Capacity Factor of Hybrid Solar-Wind", unit: "%" },
                { key: "viii_hybrid_solar_share", label: "Share of Solar in Hybrid", unit: "%" },
                { key: "viii_hybrid_wind_share", label: "Share of Wind in Hybrid", unit: "%" },
                { key: "viii_hybrid_storage_share", label: "Share of Storage Capacity in Hybrid", unit: "%" }
              ]
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 4: PRODUCTION & ASSET COST ASSUMPTIONS */}
      {/* ========================================================================= */}
      <div id="sec-viii-cost" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => toggleCollapse("viii_cost")}
          className="w-full px-5 py-3.5 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-b border-gray-200 flex items-center justify-between hover:bg-amber-50/50 transition"
        >
          <div className="flex items-center gap-2.5">
            <FiDollarSign className="text-amber-600 text-lg" />
            <h2 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight">
              4. Production & Asset Cost Assumptions
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              (Excel Rows 120-156 &bull; Green H2 Levelized Production Costs & Dedicated RE Capex/Opex)
            </span>
          </div>
          {collapsed.viii_cost ? <FiChevronDown className="text-gray-400 text-lg" /> : <FiChevronUp className="text-gray-400 text-lg" />}
        </button>

        {!collapsed.viii_cost && (
          <div className="p-4 sm:p-5 space-y-6">
            {/* 4.1 Production Cost Low */}
            {renderFixedRowTable(
              "Table 4.1: Levelized Green H2 Production Cost - Low Estimate",
              "INR Cr/TWh",
              [
                { key: "viii_prod_cost_low_rtc", label: "Low Estimate - Round-The-Clock (RTC) Hybrid", unit: "INR Cr/TWh" },
                { key: "viii_prod_cost_low_pv", label: "Low Estimate - Standalone Solar PV", unit: "INR Cr/TWh" },
                { key: "viii_prod_cost_low_wind", label: "Low Estimate - Standalone Wind", unit: "INR Cr/TWh" }
              ]
            )}

            {/* 4.2 Production Cost Point */}
            {renderFixedRowTable(
              "Table 4.2: Levelized Green H2 Production Cost - Point Estimate",
              "INR Cr/TWh",
              [
                { key: "viii_prod_cost_point_rtc", label: "Point Estimate - Round-The-Clock (RTC) Hybrid", unit: "INR Cr/TWh" },
                { key: "viii_prod_cost_point_pv", label: "Point Estimate - Standalone Solar PV", unit: "INR Cr/TWh" },
                { key: "viii_prod_cost_point_wind", label: "Point Estimate - Standalone Wind", unit: "INR Cr/TWh" }
              ]
            )}

            {/* 4.3 Production Cost High */}
            {renderFixedRowTable(
              "Table 4.3: Levelized Green H2 Production Cost - High Estimate",
              "INR Cr/TWh",
              [
                { key: "viii_prod_cost_high_rtc", label: "High Estimate - Round-The-Clock (RTC) Hybrid", unit: "INR Cr/TWh" },
                { key: "viii_prod_cost_high_pv", label: "High Estimate - Standalone Solar PV", unit: "INR Cr/TWh" },
                { key: "viii_prod_cost_high_wind", label: "High Estimate - Standalone Wind", unit: "INR Cr/TWh" }
              ]
            )}

            {/* 4.4 Standalone PV Capex & Opex */}
            {renderYearGridTable(
              "Table 4.4: Capital Cost of Dedicated Standalone PV",
              "INR Cr/GW",
              HYDROGEN_COST_LEVELS,
              "viii_capex_pv"
            )}
            {renderYearGridTable(
              "Table 4.5: Operating Cost of Dedicated Standalone PV",
              "INR Cr/GW",
              HYDROGEN_COST_LEVELS,
              "viii_opex_pv"
            )}

            {/* 4.6 Standalone Wind Capex & Opex */}
            {renderYearGridTable(
              "Table 4.6: Capital Cost of Dedicated Standalone Wind",
              "INR Cr/GW",
              HYDROGEN_COST_LEVELS,
              "viii_capex_wind"
            )}
            {renderYearGridTable(
              "Table 4.7: Operating Cost of Dedicated Standalone Wind",
              "INR Cr/GW",
              HYDROGEN_COST_LEVELS,
              "viii_opex_wind"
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
            <span>Reset to Excel VIII Defaults</span>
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
          <span>Save Sheet VIII Data</span>
        </button>
      </div>
    </div>
  );
}