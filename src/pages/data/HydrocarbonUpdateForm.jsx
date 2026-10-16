import { useState } from "react";
import {
  FiZap,
  FiLayers,
  FiShield,
  FiActivity,
  FiCpu,
  FiRotateCcw,
  FiSave,
  FiArrowDown,
  FiChevronDown,
  FiChevronUp
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  HYDROCARBON_YEARS,
  COAL_YEARS,
  TRAJECTORY_LEVELS,
  TECH_TRAJECTORIES,
  COAL_TECHNOLOGIES,
  CCS_PLANT_TYPES,
  INITIAL_HYDROCARBON_VALUES
} from "./hydrocarbonDataConfig";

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

// 5 sub-sections of Sheet I
const SECTIONS = [
  { id: "sec-ia-gas", label: "I.a Gas (Fixed Assumptions)", icon: FiZap },
  { id: "sec-ib-coal", label: "I.b Coal Power Stations", icon: FiLayers },
  { id: "sec-ic-ccs", label: "I.c Carbon Capture (CCS)", icon: FiShield },
  { id: "sec-id-balancing", label: "I.d Balancing (Fixed Assumptions)", icon: FiActivity },
  { id: "sec-ie-diesel", label: "I.e Diesel (Fixed Assumptions)", icon: FiCpu }
];

const HydrocarbonUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_HYDROCARBON_VALUES);

  // Collapsible cards state
  const [cardOpen, setCardOpen] = useState({
    gas: true,
    coal: true,
    ccs: true,
    balancing: true,
    diesel: true
  });

  const toggleCard = (key) => {
    setCardOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  // PLF display calculation: Future years display constant equal to 2021
  const getPlfDisplayValue = (trajectoryId, year) => {
    if (year === "2021") {
      return getValue(`ia_gas_plf_t${trajectoryId}_2021`);
    }
    const stored = getValue(`ia_gas_plf_t${trajectoryId}_${year}`);
    if (stored !== "" && stored !== undefined) return stored;
    const baseVal = getValue(`ia_gas_plf_t${trajectoryId}_2021`);
    return baseVal !== "" ? baseVal : "0.00";
  };

  // Conversion Efficiency display calculation:
  // Trajectory 1: constant
  // Trajectory 2: 2021 + 0.5% each step
  // Trajectory 3: 2021 + 0.75% each step
  // Trajectory 4: 2021 + 1.0% each step
  const getEfficiencyDisplayValue = (trajectoryId, year) => {
    if (year === "2021") {
      return getValue(`ia_gas_eff_t${trajectoryId}_2021`);
    }
    const stored = getValue(`ia_gas_eff_t${trajectoryId}_${year}`);
    if (stored !== "" && stored !== undefined) return stored;

    const baseValStr = getValue(`ia_gas_eff_t${trajectoryId}_2021`);
    const baseVal = parseFloat(baseValStr);
    if (isNaN(baseVal)) return "0.00000";

    const stepIndex = { "2021": 0, "2025": 1, "2029": 2, "2035": 3, "2040": 4, "2045": 5, "2050": 6 }[year] ?? 0;
    let increment = 0;
    if (trajectoryId === 2) increment = 0.005;
    else if (trajectoryId === 3) increment = 0.0075;
    else if (trajectoryId === 4) increment = 0.01;

    return (baseVal + stepIndex * increment).toFixed(5);
  };

  // Helper getters for Section 2.7 Coal Consumption for Efficient Technologies
  const getSubCGcv = () => getValue("ib_coal_cons_subc_gcv") || "3541";
  const getSubCKcalKj = () => getValue("ib_coal_cons_subc_kcal_kj") || "4.186";

  const getCoalConsumptionKwh = (techId) => {
    if (techId === "subc") {
      return getValue("ib_coal_cons_subc_spec_coal_kwh") || "0.74";
    }
    const effStr = getValue(`ib_coal_cons_${techId}_gross_eff`);
    const eff = parseFloat(effStr);
    const gcv = parseFloat(getSubCGcv());
    const kcalKj = parseFloat(getSubCKcalKj());
    if (isNaN(eff) || isNaN(gcv) || isNaN(kcalKj) || eff === 0 || gcv === 0 || kcalKj === 0) {
      return getValue(`ib_coal_cons_${techId}_spec_coal_kwh`) || "0.00";
    }
    const calc = 3600 / (eff * gcv * kcalKj);
    return calc.toFixed(4);
  };

  const handlePlf2021Change = (trajectoryId, val) => {
    const updates = { [`ia_gas_plf_t${trajectoryId}_2021`]: val };
    const futureYears = ["2025", "2029", "2035", "2040", "2045", "2050"];
    futureYears.forEach((yr) => {
      updates[`ia_gas_plf_t${trajectoryId}_${yr}`] = val;
    });
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleEfficiency2021Change = (trajectoryId, val) => {
    const updates = { [`ia_gas_eff_t${trajectoryId}_2021`]: val };
    const parsed = parseFloat(val);
    if (!isNaN(parsed)) {
      let increment = 0;
      if (trajectoryId === 2) increment = 0.005;
      else if (trajectoryId === 3) increment = 0.0075;
      else if (trajectoryId === 4) increment = 0.01;

      const futureYears = ["2025", "2029", "2035", "2040", "2045", "2050"];
      futureYears.forEach((yr) => {
        const stepIndex = { "2025": 1, "2029": 2, "2035": 3, "2040": 4, "2045": 5, "2050": 6 }[yr];
        updates[`ia_gas_eff_t${trajectoryId}_${yr}`] = (parsed + stepIndex * increment).toFixed(5);
      });
    }
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleResetToExcel = () => {
    setFormData(INITIAL_HYDROCARBON_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet I defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet I input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving full Sheet I data:", formData);
    toast("success", "Sheet I Data Saved", "All Hydrocarbon Power Generation projection values saved.");
  };

  return (
    <div className="space-y-6">
      {/* Sticky Jump Bar */}
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm p-2.5 sticky top-3 z-20 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider px-2">
            <FiArrowDown className="text-sm text-blue-600" />
            <span>Jump to:</span>
          </div>
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 hover:border-blue-200 transition"
              >
                <Icon className="text-xs" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 1. I.a GAS POWER STATIONS */}
      {/* ============================================================== */}
      <div
        id="sec-ia-gas"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("gas")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition">
                  I.a Gas Power Stations
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Excel Sheet I.a-KS
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Fixed Assumptions Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Fixed Assumptions: PLF & Conversion Efficiency (2021 is editable input; 2025–2050 columns are data display)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.gas ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.gas && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Table 1: PLF (Plant Load Factor) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    1.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    PLF (Plant Load Factor)
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 input &bull; 2025–2050 display
                  </span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Unit: %
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[180px]">Description</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {yr === "2021" ? (
                            <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => (
                      <tr key={lvl.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                          {lvl.id}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {lvl.label}
                        </td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const isInputYear = yr === "2021";
                          const key = `ia_gas_plf_t${lvl.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              {isInputYear ? (
                                <input
                                  type="text"
                                  value={getValue(key)}
                                  onChange={(e) => handlePlf2021Change(lvl.id, e.target.value)}
                                  placeholder="0.00"
                                  className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-amber-300 font-bold text-gray-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200 shadow-sm"
                                />
                              ) : (
                                <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                  {getPlfDisplayValue(lvl.id, yr)}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Conversion Efficiency of Combined Cycle Gas Turbine */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    1.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Conversion Efficiency of Combined Cycle Gas Turbine
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 input &bull; 2025–2050 display
                  </span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Unit: Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[180px]">Description</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {yr === "2021" ? (
                            <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => (
                      <tr key={lvl.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                          {lvl.id}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {lvl.label}
                        </td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const isInputYear = yr === "2021";
                          const key = `ia_gas_eff_t${lvl.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              {isInputYear ? (
                                <input
                                  type="text"
                                  value={getValue(key)}
                                  onChange={(e) => handleEfficiency2021Change(lvl.id, e.target.value)}
                                  placeholder="0.00000"
                                  className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-amber-300 font-bold text-gray-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200 shadow-sm"
                                />
                              ) : (
                                <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                  {getEfficiencyDisplayValue(lvl.id, yr)}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 2. I.b COAL POWER STATIONS */}
      {/* ============================================================== */}
      <div
        id="sec-ib-coal"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("coal")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 shadow-sm">
              <FiLayers className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-slate-700 transition">
                  I.b Coal Power Stations
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                  Excel Sheet I.b-KS
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Typable Inputs Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Installed Capacity Cumulative, Technology Penetrations, Plant Load Factors, Own-use, Implications & Coal Consumption
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.coal ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.coal && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 2.1 Coal Powered Plants Installed Capacity Cumulative */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Coal Powered Plants Installed Capacity Cumulative
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2020, 2021, 2025 input &bull; 2029–2050 display &bull; Total auto-calculated
                  </span>
                  <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    Unit: GW
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[120px]">Plant Type</th>
                      {COAL_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {["2020", "2021", "2025"].includes(yr) ? (
                            <span className="text-[10px] text-slate-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => {
                      const types = [
                        { key: "utility", label: "Utility" },
                        { key: "captive", label: "Captive" },
                        { key: "total", label: "Total" }
                      ];
                      return types.map((t, tIdx) => {
                        const isFirst = tIdx === 0;
                        const isTotal = t.key === "total";
                        return (
                          <tr
                            key={`${lvl.id}_${t.key}`}
                            className={
                              isTotal
                                ? "bg-slate-50/90 font-bold"
                                : isFirst
                                ? "border-t-2 border-gray-200 hover:bg-white"
                                : "hover:bg-white"
                            }
                          >
                            {isFirst && (
                              <td
                                rowSpan={3}
                                className="py-3 px-3 text-center font-bold align-middle border-r border-gray-200 text-gray-800 bg-gray-50/50"
                              >
                                {lvl.label}
                              </td>
                            )}
                            <td className={`py-2 px-3 ${isTotal ? "font-bold text-gray-900" : "font-medium text-gray-700"}`}>
                              {t.label}
                            </td>
                            {COAL_YEARS.map((yr) => {
                              const key = `ib_coal_cum_t${lvl.id}_${t.key}_${yr}`;
                              if (isTotal) {
                                const uVal = parseFloat(getValue(`ib_coal_cum_t${lvl.id}_utility_${yr}`)) || 0;
                                const cVal = parseFloat(getValue(`ib_coal_cum_t${lvl.id}_captive_${yr}`)) || 0;
                                const totalVal = (uVal + cVal).toFixed(2);
                                return (
                                  <td key={yr} className="py-1.5 px-2">
                                    <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-slate-100/70 border border-slate-200 text-slate-900 font-bold select-none">
                                      {totalVal}
                                    </div>
                                  </td>
                                );
                              }
                              const isInputYear = ["2020", "2021", "2025"].includes(yr);
                              return (
                                <td key={yr} className="py-1.5 px-2">
                                  {isInputYear ? (
                                    <input
                                      type="text"
                                      value={getValue(key)}
                                      onChange={(e) => handleInputChange(key, e.target.value)}
                                      placeholder="0.00"
                                      className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                                    />
                                  ) : (
                                    <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                      {getValue(key)}
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      });
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.2 Technology Penetrations */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Technology Penetrations
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Chosen removed &bull; Trajectories A, B, C, D
                  </span>
                  <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    Unit: Share Ratio (Total = 1.00)
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {TECH_TRAJECTORIES.map((traj) => (
                  <div key={traj.id} className="p-3 bg-white rounded-xl border border-gray-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                        {traj.label}
                      </span>
                      <span className="text-[11px] text-gray-500 font-medium">SubC + SC + USC + IGCC</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                        <thead>
                          <tr className="text-gray-500 font-semibold border-b border-gray-100 bg-gray-50/50">
                            <th className="py-1.5 px-3 w-[220px]">Technology</th>
                            {HYDROCARBON_YEARS.map((yr) => (
                              <th key={yr} className="py-1.5 px-2 text-center font-bold text-gray-700">
                                {yr}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {COAL_TECHNOLOGIES.map((tech) => (
                            <tr key={tech.id} className="hover:bg-gray-50/40">
                              <td className="py-1.5 px-3 font-medium text-gray-700">
                                {tech.fullName}
                              </td>
                              {HYDROCARBON_YEARS.map((yr) => {
                                const key = `ib_tech_t${traj.id}_${tech.id}_${yr}`;
                                return (
                                  <td key={yr} className="py-1 px-2">
                                    <input
                                      type="text"
                                      value={getValue(key)}
                                      onChange={(e) => handleInputChange(key, e.target.value)}
                                      placeholder="0.00"
                                      className="w-full text-center text-xs py-1 px-1.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                                    />
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                          {/* Total share row */}
                          <tr className="bg-gray-50/80 font-bold border-t border-gray-200">
                            <td className="py-1.5 px-3 text-gray-900">Total Share</td>
                            {HYDROCARBON_YEARS.map((yr) => {
                              const sumVal = COAL_TECHNOLOGIES.reduce((acc, t) => {
                                const v = parseFloat(getValue(`ib_tech_t${traj.id}_${t.id}_${yr}`));
                                return acc + (isNaN(v) ? 0 : v);
                              }, 0);
                              const isPerfect = Math.abs(sumVal - 1.0) < 0.01;
                              return (
                                <td key={yr} className="py-1 px-2 text-center">
                                  <span className={`text-[11px] font-bold ${isPerfect ? "text-emerald-700" : "text-amber-700"}`}>
                                    {sumVal.toFixed(2)}
                                  </span>
                                </td>
                              );
                            })}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2.3 Average Plant Load Factor for Utility Power Plants */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.3
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Average Plant Load Factor for Utility Power Plants
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Chosen removed &bull; Trajectories 1 to 4
                  </span>
                  <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    Unit: %
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[180px]">Description</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => (
                      <tr key={lvl.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-700">{lvl.id}</td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{lvl.label}</td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const key = `ib_plf_utility_t${lvl.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.00"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.4 Average Plant Load Factor for Captive Power Plants */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.4
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Average Plant Load Factor for Captive Power Plants
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021, 2025 input &bull; 2029–2050 display
                  </span>
                  <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    Unit: %
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[180px]">Description</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {["2021", "2025"].includes(yr) ? (
                            <span className="text-[10px] text-slate-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => (
                      <tr key={lvl.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-700">{lvl.id}</td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{lvl.label}</td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const key = `ib_plf_captive_t${lvl.id}_${yr}`;
                          const isInputYear = ["2021", "2025"].includes(yr);
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              {isInputYear ? (
                                <input
                                  type="text"
                                  value={getValue(key)}
                                  onChange={(e) => handleInputChange(key, e.target.value)}
                                  placeholder="0.00"
                                  className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                                />
                              ) : (
                                <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                  {getValue(key)}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.5 Own-use requirements */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.5
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Own-use Requirements (as percentage of supplied electricity)
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  Unit: %
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Fuel</th>
                      <th className="py-2.5 px-3 w-[220px]">Plant Type</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-gray-700">V.03</td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">Coal Fired Power Stations</td>
                      {HYDROCARBON_YEARS.map((yr) => {
                        const key = `ib_own_use_${yr}`;
                        return (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(key)}
                              onChange={(e) => handleInputChange(key, e.target.value)}
                              placeholder="0.07"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.6 Implications */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.6
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Implications
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  Assumptions
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="p-3 bg-white rounded-xl border border-gray-200 space-y-1.5">
                  <span className="text-[11px] font-semibold text-gray-600 leading-tight block">
                    Assumed age of utilities coal TPPs (age &lt; 35 yrs)
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("ib_impl_assumed_age_utilities")}
                      onChange={(e) => handleInputChange("ib_impl_assumed_age_utilities", e.target.value)}
                      placeholder="40"
                      className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-bold text-gray-900 focus:outline-none focus:border-slate-600"
                    />
                    <span className="text-xs font-semibold text-gray-500 shrink-0">yrs</span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-gray-200 space-y-1.5">
                  <span className="text-[11px] font-semibold text-gray-600 leading-tight block">
                    Assumed age of captive coal TPPs (age &lt; 30 yrs)
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("ib_impl_assumed_age_captive")}
                      onChange={(e) => handleInputChange("ib_impl_assumed_age_captive", e.target.value)}
                      placeholder="30"
                      className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-bold text-gray-900 focus:outline-none focus:border-slate-600"
                    />
                    <span className="text-xs font-semibold text-gray-500 shrink-0">yrs</span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-gray-200 space-y-1.5">
                  <span className="text-[11px] font-semibold text-gray-600 leading-tight block">
                    Additional age of TPPs above assumed age
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("ib_impl_additional_age")}
                      onChange={(e) => handleInputChange("ib_impl_additional_age", e.target.value)}
                      placeholder="5"
                      className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-bold text-gray-900 focus:outline-none focus:border-slate-600"
                    />
                    <span className="text-xs font-semibold text-gray-500 shrink-0">yrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2.7 Coal consumption for efficient technologies */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-xs">
                    2.7
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Coal Consumption for Efficient Technologies
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Eff. all input &bull; GCV, kcal/KJ, Specific Coal first input rest display &bull; Specific Coal MTPA display
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[220px]">Technology</th>
                      <th className="py-2.5 px-2 text-center font-bold text-gray-700">
                        <div>Gross Thermal Eff. (%)</div>
                        <span className="text-[10px] text-slate-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-2 text-center font-bold text-gray-700">
                        <div>GCV (kcal/kg)</div>
                        <span className="text-[10px] text-slate-600 font-semibold lowercase tracking-normal">(1st input)</span>
                      </th>
                      <th className="py-2.5 px-2 text-center font-bold text-gray-700">
                        <div>kcal / KJ</div>
                        <span className="text-[10px] text-slate-600 font-semibold lowercase tracking-normal">(1st input)</span>
                      </th>
                      <th className="py-2.5 px-2 text-center font-bold text-gray-700">
                        <div>Specific Coal (kg/kWh)</div>
                        <span className="text-[10px] text-slate-600 font-semibold lowercase tracking-normal">(1st input)</span>
                      </th>
                      <th className="py-2.5 px-2 text-center font-bold text-gray-700">
                        <div>Specific Coal (MTPA/bn kWh)</div>
                        <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {COAL_TECHNOLOGIES.map((tech, idx) => {
                      const isFirstRow = idx === 0;
                      const specCoalKwh = getCoalConsumptionKwh(tech.id);
                      return (
                        <tr key={tech.id} className="hover:bg-white">
                          <td className="py-2 px-3 font-semibold text-gray-800">{tech.fullName}</td>
                          {/* Gross Thermal Eff. (%) is input for ALL rows */}
                          <td className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(`ib_coal_cons_${tech.id}_gross_eff`)}
                              onChange={(e) => handleInputChange(`ib_coal_cons_${tech.id}_gross_eff`, e.target.value)}
                              placeholder="0.00"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                            />
                          </td>
                          {/* GCV (kcal/kg): 1st input, rest display */}
                          <td className="py-1.5 px-2">
                            {isFirstRow ? (
                              <input
                                type="text"
                                value={getValue(`ib_coal_cons_${tech.id}_gcv`)}
                                onChange={(e) => handleInputChange(`ib_coal_cons_${tech.id}_gcv`, e.target.value)}
                                placeholder="3541"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                {getSubCGcv()}
                              </div>
                            )}
                          </td>
                          {/* kcal / KJ: 1st input, rest display */}
                          <td className="py-1.5 px-2">
                            {isFirstRow ? (
                              <input
                                type="text"
                                value={getValue(`ib_coal_cons_${tech.id}_kcal_kj`)}
                                onChange={(e) => handleInputChange(`ib_coal_cons_${tech.id}_kcal_kj`, e.target.value)}
                                placeholder="4.186"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                {getSubCKcalKj()}
                              </div>
                            )}
                          </td>
                          {/* Specific Coal (kg/kWh): 1st input, rest display */}
                          <td className="py-1.5 px-2">
                            {isFirstRow ? (
                              <input
                                type="text"
                                value={getValue(`ib_coal_cons_${tech.id}_spec_coal_kwh`)}
                                onChange={(e) => handleInputChange(`ib_coal_cons_${tech.id}_spec_coal_kwh`, e.target.value)}
                                placeholder="0.74"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-100"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                {specCoalKwh}
                              </div>
                            )}
                          </td>
                          {/* Specific Coal (MTPA/bn kWh): last col is data display */}
                          <td className="py-1.5 px-2">
                            <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                              {specCoalKwh}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 3. I.c CARBON CAPTURE STORAGE (CCS) */}
      {/* ============================================================== */}
      <div
        id="sec-ic-ccs"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("ccs")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiShield className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition">
                  I.c Carbon Capture Storage (CCS)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                  Excel Sheet I.c-KS
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Selected Inputs Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                New Capacity, Fuel Split, Coal Pre & Post Combustion Ratio & Fixed Assumptions
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.ccs ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.ccs && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 3.1 CCS, New Capacity */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    3.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    CCS, New Capacity
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 input &bull; 2025–2050 display
                  </span>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Unit: GW/5 year
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[180px]">Description</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {yr === "2021" ? (
                            <span className="text-[10px] text-teal-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => (
                      <tr key={lvl.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                          {lvl.id}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {lvl.label}
                        </td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const key = `ic_ccs_new_t${lvl.id}_${yr}`;
                          const isInputYear = yr === "2021";
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              {isInputYear ? (
                                <input
                                  type="text"
                                  value={getValue(key)}
                                  onChange={(e) => handleInputChange(key, e.target.value)}
                                  placeholder="0.00"
                                  className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-100"
                                />
                              ) : (
                                <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                  {getValue(key)}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3.2 Fuel Split */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    3.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Fuel Split
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Coal & Gas shares
                  </span>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Unit: Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[180px]">Description</th>
                      <th className="py-2.5 px-3 text-center font-bold text-gray-700">Coal</th>
                      <th className="py-2.5 px-3 text-center font-bold text-gray-700">Gas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORY_LEVELS.map((lvl) => (
                      <tr key={lvl.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-700">{lvl.id}</td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{lvl.label}</td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`ic_fuel_split_t${lvl.id}_coal`)}
                            onChange={(e) => handleInputChange(`ic_fuel_split_t${lvl.id}_coal`, e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-100"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`ic_fuel_split_t${lvl.id}_gas`)}
                            onChange={(e) => handleInputChange(`ic_fuel_split_t${lvl.id}_gas`, e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-100"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3.3 Coal: Pre and Post Combustion Ratio */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    3.3
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Coal: Pre and Post Combustion Ratio
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Post & Pre Combustion
                  </span>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Unit: Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[180px]">Trajectory</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { key: "post", label: "Post Combustion" },
                      { key: "pre", label: "Pre Combustion" }
                    ].map((row) => (
                      <tr key={row.key} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {row.label}
                        </td>
                        {HYDROCARBON_YEARS.map((yr) => (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(`ic_coal_ratio_${row.key}_${yr}`)}
                              onChange={(e) => handleInputChange(`ic_coal_ratio_${row.key}_${yr}`, e.target.value)}
                              placeholder="0.00"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-100"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3.4 Fixed assumptions */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    3.4
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Fixed Assumptions
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-gray-500">
                  Thermal Efficiency, Parasitic Load, PLF, Emission Reductions & Factors
                </span>
              </div>

              <div className="space-y-4">
                {[
                  { id: "thermal_eff", title: "Unabated Thermal Efficiency", unit: "Ratio" },
                  { id: "parasitic_load", title: "Parasitic Load (CCS Equipment + Base plant)", unit: "Ratio" },
                  { id: "plf", title: "Plant Load Factor (PLF)", unit: "% / Ratio" },
                  { id: "emission_red", title: "Emission Reduction Due to CCS", unit: "Ratio" },
                  { id: "emission_factor", title: "CO2 Emission Factor", unit: "Ratio" }
                ].map((sec) => (
                  <div key={sec.id} className="p-3 bg-white rounded-xl border border-gray-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">
                        {sec.title}
                      </span>
                      <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                        Unit: {sec.unit}
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                        <thead>
                          <tr className="text-gray-500 font-semibold border-b border-gray-100 bg-gray-50/50">
                            <th className="py-1.5 px-3 w-[220px]">Plant Type</th>
                            {HYDROCARBON_YEARS.map((yr) => (
                              <th key={yr} className="py-1.5 px-2 text-center font-bold text-gray-700">
                                {yr}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {CCS_PLANT_TYPES.map((plant) => (
                            <tr key={plant.id} className="hover:bg-gray-50/40">
                              <td className="py-1.5 px-3 font-medium text-gray-700">
                                {plant.label}
                              </td>
                              {HYDROCARBON_YEARS.map((yr) => {
                                const key = `ic_fixed_${sec.id}_${plant.id}_${yr}`;
                                return (
                                  <td key={yr} className="py-1 px-2">
                                    <input
                                      type="text"
                                      value={getValue(key)}
                                      onChange={(e) => handleInputChange(key, e.target.value)}
                                      placeholder="0.00"
                                      className="w-full text-center text-xs py-1 px-1.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-100"
                                    />
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 4. I.d ELECTRICITY BALANCING REQUIREMENT */}
      {/* ============================================================== */}
      <div
        id="sec-id-balancing"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("balancing")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiActivity className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition">
                  I.d Electricity Balancing Requirement
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Excel Sheet I.d-KS
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Fixed Assumptions Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Fixed Assumptions: Own-use requirements and gross thermal efficiency for Coal Fired Power Stations
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.balancing ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.balancing && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Fixed Assumptions (Coal TPP) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-xs">
                    4.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Fixed Assumptions (Coal Fired Power Stations)
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                  <span>Assumed Age of Coal SC Plants:</span>
                  <strong className="text-gray-800">{getValue("id_coal_plant_age") || "40"} years</strong>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[260px]">Parameter</th>
                      <th className="py-2.5 px-3 w-[100px] text-center">Unit</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { key: "own_use", label: "Own-use requirements", unit: "%" },
                      { key: "thermal_eff", label: "Thermal efficiency (gross calorific value)", unit: "Ratio" }
                    ].map((param) => (
                      <tr key={param.key} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {param.label}
                        </td>
                        <td className="py-2.5 px-3 text-center font-bold text-gray-500">
                          {param.unit}
                        </td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const key = `id_coal_${param.key}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.00"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 5. I.e BACK UP ELECTRICITY BY DIESEL */}
      {/* ============================================================== */}
      <div
        id="sec-ie-diesel"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("diesel")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiCpu className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-rose-600 transition">
                  I.e Back up electricity by diesel
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                  Excel Sheet I.e-KS
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                  Fixed Assumptions Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Fixed Assumptions: Own-use requirements, thermal efficiency & load factor for Local Diesel Generators
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.diesel ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.diesel && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Fixed Assumptions (Diesel Generators) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-xs">
                    5.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Fixed Assumptions (Local Diesel Generators)
                  </h3>
                </div>
                <span className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                  Fuel: V.04 Local diesel generators
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[260px]">Parameter</th>
                      <th className="py-2.5 px-3 w-[100px] text-center">Unit</th>
                      {HYDROCARBON_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { key: "own_use", label: "Own-use requirements", unit: "%" },
                      { key: "thermal_eff", label: "Thermal efficiency (gross calorific value)", unit: "Ratio" },
                      { key: "load_factor", label: "Load Factor", unit: "Ratio" }
                    ].map((param) => (
                      <tr key={param.key} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {param.label}
                        </td>
                        <td className="py-2.5 px-3 text-center font-bold text-gray-500">
                          {param.unit}
                        </td>
                        {HYDROCARBON_YEARS.map((yr) => {
                          const key = `ie_diesel_${param.key}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.00"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-100"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Actions Bar */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 shadow-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetToExcel}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 transition shadow-sm"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel Defaults</span>
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition shadow-sm"
          >
            <span>Clear Fields</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition shadow-md shadow-blue-500/25"
          >
            <FiSave className="text-base" />
            <span>Save Sheet I Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HydrocarbonUpdateForm;
