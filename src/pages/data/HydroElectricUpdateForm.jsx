import { useState } from "react";
import {
  FiDroplet,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiInfo
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  HYDRO_YEARS,
  INITIAL_HYDRO_VALUES
} from "./hydroElectricDataConfig";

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

const HydroElectricUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_HYDRO_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  // Dynamic calculation for display columns based on 2025 CAGR to 2050 target (0.48)
  const getLoadFactorDisplayValue = (year) => {
    if (year === "2021") {
      return getValue("iii_fixed_load_factor_2021") || "0.3308";
    }
    if (year === "2025") {
      return getValue("iii_fixed_load_factor_2025") || "0.3885";
    }
    if (year === "2050") {
      return "0.4800";
    }

    const base2025 = parseFloat(getValue("iii_fixed_load_factor_2025"));
    const target2050 = 0.48;
    if (isNaN(base2025) || base2025 <= 0) {
      return getValue(`iii_fixed_load_factor_${year}`) || "0.0000";
    }

    const cagr = Math.pow(target2050 / base2025, 1 / 25) - 1;
    const yearsFrom2025 = {
      "2029": 4,
      "2035": 10,
      "2040": 15,
      "2045": 20
    }[year] || 0;

    const val = base2025 * Math.pow(1 + cagr, yearsFrom2025);
    return val.toFixed(4);
  };

  const handleResetToExcel = () => {
    setFormData(INITIAL_HYDRO_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet III defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet III input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving Sheet III Hydro data:", formData);
    toast("success", "Sheet III Saved", "Hydro power projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* ============================================================== */}
      {/* Fixed Assumptions Card */}
      {/* ============================================================== */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div
          onClick={() => setCardOpen(!cardOpen)}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiDroplet className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-cyan-600 transition">
                  Fixed Assumptions
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200">
                  Excel Sheet III- ND
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Fixed Assumptions Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Load factor for Large Hydroelectric power generation (2021 &amp; 2025 are inputs; 2029–2050 are data display)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            {/* Table: Load Factor */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-600 text-white font-bold text-xs">
                    3.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Load Factor
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021, 2025 input &bull; 2029–2050 display
                  </span>
                  <span className="text-xs font-bold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                    Unit: Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[100px] text-center">Fuel</th>
                      <th className="py-2.5 px-3 w-[180px]">Plant Type</th>
                      {HYDRO_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {["2021", "2025"].includes(yr) ? (
                            <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-cyan-700 bg-cyan-50/40">
                        R.06
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        Large Hydro
                      </td>
                      {HYDRO_YEARS.map((yr) => {
                        const isInputYear = ["2021", "2025"].includes(yr);
                        const key = `iii_fixed_load_factor_${yr}`;
                        return (
                          <td key={yr} className="py-1.5 px-2">
                            {isInputYear ? (
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.0000"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 focus:ring-1 focus:ring-cyan-100 shadow-sm"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                {getLoadFactorDisplayValue(yr)}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Informational Note */}
              <div className="flex items-center gap-2 pt-2 text-[11px] text-gray-500">
                <FiInfo className="text-cyan-600 shrink-0" />
                <span>
                  Source: Published by Ministry of Power (MoP). Large hydro illustrative plant size: 1 GW.
                </span>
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
            Sheet III &bull; Hydro Electric Power Generation
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold text-white bg-cyan-600 hover:bg-cyan-700 shadow-md shadow-cyan-600/20 transition active:scale-95"
          >
            <FiSave className="text-sm" />
            <span>Save Sheet III Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HydroElectricUpdateForm;
