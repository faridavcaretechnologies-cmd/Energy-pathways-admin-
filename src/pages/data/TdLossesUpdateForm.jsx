import { useState } from "react";
import {
  FiZap,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiInfo
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  TD_LOSSES_YEARS,
  TD_TRAJECTORIES,
  INITIAL_TD_LOSSES_VALUES
} from "./tdLossesDataConfig";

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

const TdLossesUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_TD_LOSSES_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_TD_LOSSES_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet VII.b-KS defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet VII input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving Sheet VII T&D Losses data:", formData);
    toast("success", "Sheet VII Saved", "T&D Losses projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* ============================================================== */}
      {/* VII.b-KS : T&D Losses Card */}
      {/* ============================================================== */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div
          onClick={() => setCardOpen(!cardOpen)}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition">
                  VII.b T&amp;D Losses
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                  Excel Sheet VII.b-KS
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200">
                  2020, 2021 &amp; 2025 Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Trajectory assumptions for Technical Losses and Technical &amp; Commercial Losses
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Table 1: T&D- Technical Losses */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold text-xs">
                    7.b.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    T&amp;D- Technical Losses
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2020, 2021, 2025 columns only
                  </span>
                  <span className="text-xs font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    Unit: % / Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {TD_LOSSES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-3 text-center w-[180px]">
                          <div>{yr}</div>
                          <span className="text-[10px] text-purple-600 font-semibold lowercase tracking-normal">(input)</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TD_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        {TD_LOSSES_YEARS.map((yr) => {
                          const key = `td_tech_loss_${traj.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-3">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.2700"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-100 shadow-sm"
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

            {/* Table 2: T&D Technical and Commercial Losses */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold text-xs">
                    7.b.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    T&amp;D Technical and Commercial Losses
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2020, 2021, 2025 columns only
                  </span>
                  <span className="text-xs font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    Unit: % / Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {TD_LOSSES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-3 text-center w-[180px]">
                          <div>{yr}</div>
                          <span className="text-[10px] text-purple-600 font-semibold lowercase tracking-normal">(input)</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TD_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        {TD_LOSSES_YEARS.map((yr) => {
                          const key = `td_comm_loss_${traj.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-3">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.3000"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-100 shadow-sm"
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

            {/* Informational Note */}
            <div className="flex items-center gap-2 pt-1 text-[11px] text-gray-500">
              <FiInfo className="text-purple-600 shrink-0" />
              <span>
                Source: Excel Sheet VII.b-KS (T&amp;D Losses). 2020 baseline and 2021, 2025 projection milestones.
              </span>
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
            Sheet VII &bull; Electricity Distribution, Storage &amp; Balancing (VII.b-KS)
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 shadow-md shadow-purple-600/20 transition active:scale-95"
          >
            <FiSave className="text-sm" />
            <span>Save Sheet VII Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TdLossesUpdateForm;
