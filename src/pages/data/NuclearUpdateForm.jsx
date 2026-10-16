import { useState } from "react";
import {
  FiZap,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  NUCLEAR_YEARS,
  NUCLEAR_TRAJECTORIES,
  INITIAL_NUCLEAR_VALUES
} from "./nuclearDataConfig";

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

const NuclearUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_NUCLEAR_VALUES);

  // Card open states
  const [cardOpen, setCardOpen] = useState({
    capacity: true,
    fixed: true
  });

  const toggleCard = (key) => {
    setCardOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_NUCLEAR_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet II defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet II input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving Sheet II Nuclear data:", formData);
    toast("success", "Sheet II Saved", "Nuclear power projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* ============================================================== */}
      {/* 1. Cumulative Nuclear Capacity */}
      {/* ============================================================== */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div
          onClick={() => toggleCard("capacity")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition">
                  Cumulative Nuclear Capacity (PHWR and Boiling water reactors)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Excel Sheet II - ND
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Installed capacity by trajectory (2021 &amp; 2025 are editable inputs; 2029–2050 columns are data display)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.capacity ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.capacity && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-xs">
                    1.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Cumulative Capacity by Trajectory
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021, 2025 input &bull; 2029–2050 display
                  </span>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    Unit: GW
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[140px] text-center">Trajectory</th>
                      {NUCLEAR_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {["2021", "2025"].includes(yr) ? (
                            <span className="text-[10px] text-indigo-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {NUCLEAR_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-gray-800 bg-gray-50/60">
                          {traj.label}
                        </td>
                        {NUCLEAR_YEARS.map((yr) => {
                          const key = `ii_nuc_cap_t${traj.id}_${yr}`;
                          const isInputYear = ["2021", "2025"].includes(yr);
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              {isInputYear ? (
                                <input
                                  type="text"
                                  value={getValue(key)}
                                  onChange={(e) => handleInputChange(key, e.target.value)}
                                  placeholder="0.00"
                                  className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-100 shadow-sm"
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
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 2. Fixed Assumptions (3 Tables) */}
      {/* ============================================================== */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div
          onClick={() => toggleCard("fixed")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSliders className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition">
                  Fixed Assumptions
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Excel Sheet II - ND
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  3 Tables Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Thermal efficiency, Load factor &amp; Legacy plant capacities (added prior to 2012)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.fixed ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.fixed && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Table 1: Thermal efficiency (based on gross calorific values) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-xs">
                    2.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Thermal Efficiency (based on gross calorific values)
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Unit: Ratio
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Fuel</th>
                      <th className="py-2.5 px-3 w-[180px]">Plant Type</th>
                      {NUCLEAR_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-emerald-700 bg-emerald-50/40">
                        N.01
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        Nuclear
                      </td>
                      {NUCLEAR_YEARS.map((yr) => {
                        const key = `ii_fixed_thermal_eff_${yr}`;
                        return (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(key)}
                              onChange={(e) => handleInputChange(key, e.target.value)}
                              placeholder="0.35"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Load factor */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-xs">
                    2.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Load Factor
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Unit: Ratio
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Fuel</th>
                      <th className="py-2.5 px-3 w-[180px]">Plant Type</th>
                      {NUCLEAR_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-emerald-700 bg-emerald-50/40">
                        N.01
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        Nuclear
                      </td>
                      {NUCLEAR_YEARS.map((yr) => {
                        const key = `ii_fixed_load_factor_${yr}`;
                        return (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(key)}
                              onChange={(e) => handleInputChange(key, e.target.value)}
                              placeholder="0.80"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 3: Legacy plant capacities (added prior to 2012) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-xs">
                    2.3
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Legacy Plant Capacities (added prior to 2012)
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Unit: GW
                </span>
              </div>

              <div className="overflow-x-auto max-w-lg">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[90px] text-center">Fuel</th>
                      <th className="py-2.5 px-3">Plant Type</th>
                      <th className="py-2.5 px-3 text-center font-bold text-gray-700 w-[120px]">
                        <div>2021</div>
                        <span className="text-[10px] text-emerald-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-emerald-700 bg-emerald-50/40">
                        N.01
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        PHWR Plants, and TAPS1 and 2
                      </td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("ii_fixed_legacy_cap_2021")}
                          onChange={(e) => handleInputChange("ii_fixed_legacy_cap_2021", e.target.value)}
                          placeholder="0"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100"
                        />
                      </td>
                    </tr>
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
          >
            Clear All Inputs
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-medium hidden sm:inline">
            Sheet II &bull; Nuclear Power Generation
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 transition active:scale-95"
          >
            <FiSave className="text-sm" />
            <span>Save Sheet II Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NuclearUpdateForm;
