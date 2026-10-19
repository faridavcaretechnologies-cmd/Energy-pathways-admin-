import { useState } from "react";
import {
  FiSun,
  FiWind,
  FiDroplet,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiZap
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  RENEWABLE_YEARS_OFFSHORE,
  TRAJECTORIES,
  INITIAL_RENEWABLE_VALUES
} from "./renewableDataConfig";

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

const RenewableUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_RENEWABLE_VALUES);

  // Card collapse state
  const [openCards, setOpenCards] = useState({
    iva: true,
    ivc1: true,
    ivc2: true,
    ivd: true,
    ive: true
  });

  const toggleCard = (cardKey) => {
    setOpenCards((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }));
  };

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_RENEWABLE_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet IV defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet IV input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving Sheet IV Renewable data:", formData);
    toast("success", "Sheet IV Saved", "Renewable power projection values saved successfully.");
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Navigation Anchor Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-3.5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-1">
          Quick Jump:
        </span>
        <button
          type="button"
          onClick={() => scrollToSection("sec-iva")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 transition"
        >
          <FiSun className="text-amber-600" />
          <span>IV.a Solar PV</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-ivc1")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200 transition"
        >
          <FiWind className="text-teal-600" />
          <span>IV.c.1 Onshore Wind</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-ivc2")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200 transition"
        >
          <FiWind className="text-sky-600" />
          <span>IV.c.2 Offshore Wind</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-ivd")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 text-cyan-800 hover:bg-cyan-100 border border-cyan-200 transition"
        >
          <FiDroplet className="text-cyan-600" />
          <span>IV.d Small Hydro</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-ive")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-50 text-orange-800 hover:bg-orange-100 border border-orange-200 transition"
        >
          <FiZap className="text-orange-600" />
          <span>IV.e Distributed Solar</span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* 1. IV.a-VM : Solar PV */}
      {/* ============================================================== */}
      <div id="sec-iva" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("iva")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSun className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition">
                  IV.a Solar PV
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Excel Sheet IV.a-VM
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200">
                  2021 &amp; 2025 Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Capacity Utilisation Factors for Solar PV (Grid Connected) across Trajectories 1 to 4
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.iva ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.iva && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    4.a.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Capacity Utilisation Factors
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 &amp; 2025 columns only
                  </span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Unit: % / Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Fuel</th>
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2021</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2025</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-amber-700 bg-amber-50/40">
                          R.01
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_a_cuf_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`iv_a_cuf_${traj.id}_2021`, e.target.value)}
                            placeholder="0.0000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-100 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_a_cuf_${traj.id}_2025`)}
                            onChange={(e) => handleInputChange(`iv_a_cuf_${traj.id}_2025`, e.target.value)}
                            placeholder="0.0000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-100 shadow-sm"
                          />
                        </td>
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
      {/* 2. IV.c.1-VM : Onshore Wind */}
      {/* ============================================================== */}
      <div id="sec-ivc1" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("ivc1")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiWind className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition">
                  IV.c.1 Onshore Wind
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                  Excel Sheet IV.c.1-VM
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200">
                  2021 &amp; 2025 Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Cumulative capacity &amp; Weighted average CUFs for Onshore wind
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.ivc1 ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.ivc1 && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Table 1: Cumulative Capacity */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    4.c.1.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Onshore Wind — Cumulative Capacity
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 &amp; 2025 columns only
                  </span>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Unit: GW
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Fuel</th>
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2021</div>
                        <span className="text-[10px] text-teal-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2025</div>
                        <span className="text-[10px] text-teal-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-teal-700 bg-teal-50/40">
                          R.02
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_c1_cum_cap_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`iv_c1_cum_cap_${traj.id}_2021`, e.target.value)}
                            placeholder="0.000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_c1_cum_cap_${traj.id}_2025`)}
                            onChange={(e) => handleInputChange(`iv_c1_cum_cap_${traj.id}_2025`, e.target.value)}
                            placeholder="0.000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100 shadow-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Weighted Average CUF */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    4.c.1.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Weighted Average of Cumulative Capacities and CUFs
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 &amp; 2025 columns only
                  </span>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Unit: % / Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Fuel</th>
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2021</div>
                        <span className="text-[10px] text-teal-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2025</div>
                        <span className="text-[10px] text-teal-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-teal-700 bg-teal-50/40">
                          R.02
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_c1_cuf_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`iv_c1_cuf_${traj.id}_2021`, e.target.value)}
                            placeholder="0.0000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_c1_cuf_${traj.id}_2025`)}
                            onChange={(e) => handleInputChange(`iv_c1_cuf_${traj.id}_2025`, e.target.value)}
                            placeholder="0.0000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100 shadow-sm"
                          />
                        </td>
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
      {/* 3. IV.c.2-VM : Offshore Wind */}
      {/* ============================================================== */}
      <div id="sec-ivc2" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("ivc2")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiWind className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-sky-600 transition">
                  IV.c.2 Offshore Wind
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                  Excel Sheet IV.c.2-VM
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Fixed Assumptions Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Fixed assumptions - Capacity factor table for Offshore wind (2021–2050)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.ivc2 ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.ivc2 && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold text-xs">
                    4.c.2.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Fixed Assumptions — Capacity Factor
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                    Unit: Ratio / %
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Fuel</th>
                      <th className="py-2.5 px-3 w-[150px]">Plant Type</th>
                      {RENEWABLE_YEARS_OFFSHORE.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          <span className="text-[10px] text-sky-600 font-semibold lowercase tracking-normal">(input)</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-sky-700 bg-sky-50/40">
                        R.02
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        Offshore wind
                      </td>
                      {RENEWABLE_YEARS_OFFSHORE.map((yr) => {
                        const key = `iv_c2_cap_factor_${yr}`;
                        return (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(key)}
                              onChange={(e) => handleInputChange(key, e.target.value)}
                              placeholder="0.00"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-100 shadow-sm"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 4. IV.d-SD : Small Hydro */}
      {/* ============================================================== */}
      <div id="sec-ivd" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("ivd")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiDroplet className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-cyan-600 transition">
                  IV.d Small Hydro
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200">
                  Excel Sheet IV.d-SD
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Fixed Assumptions (2021 &amp; 2025)
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Fixed assumptions - CUF of new capacity addition (2021 &amp; 2025 only)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.ivd ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.ivd && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-600 text-white font-bold text-xs">
                    4.d.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    CUF of New Capacity Addition
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 &amp; 2025 columns only
                  </span>
                  <span className="text-xs font-bold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                    Unit: Ratio / %
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Fuel</th>
                      <th className="py-2.5 px-3">Plant Type</th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2021</div>
                        <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[180px]">
                        <div>2025</div>
                        <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 text-center font-bold text-cyan-700 bg-cyan-50/40">
                        R.06
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        Small Hydro
                      </td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("iv_d_cuf_new_cap_2021")}
                          onChange={(e) => handleInputChange("iv_d_cuf_new_cap_2021", e.target.value)}
                          placeholder="0.0000"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 focus:ring-1 focus:ring-cyan-100 shadow-sm"
                        />
                      </td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("iv_d_cuf_new_cap_2025")}
                          onChange={(e) => handleInputChange("iv_d_cuf_new_cap_2025", e.target.value)}
                          placeholder="0.0000"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 focus:ring-1 focus:ring-cyan-100 shadow-sm"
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

      {/* ============================================================== */}
      {/* 5. IV.e-VM : Distributed Solar PV */}
      {/* ============================================================== */}
      <div id="sec-ive" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("ive")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition">
                  IV.e Distributed Solar PV
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200">
                  Excel Sheet IV.e-VM
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200">
                  2021 Only
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Weighted average of cumulative capacities and CUFs (2021 column only)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.ive ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.ive && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-orange-600 text-white font-bold text-xs">
                    4.e.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Weighted Average of Cumulative Capacities and CUFs
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 column only
                  </span>
                  <span className="text-xs font-bold text-orange-800 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                    Unit: % / Ratio
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[400px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Fuel</th>
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[200px]">
                        <div>2021</div>
                        <span className="text-[10px] text-orange-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 text-center font-bold text-orange-700 bg-orange-50/40">
                          R.01
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`iv_e_cuf_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`iv_e_cuf_${traj.id}_2021`, e.target.value)}
                            placeholder="0.0000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-100 shadow-sm"
                          />
                        </td>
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
          >
            Clear All Inputs
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-medium hidden sm:inline">
            Sheet IV &bull; Renewable Power Generation
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition active:scale-95"
          >
            <FiSave className="text-sm" />
            <span>Save Sheet IV Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RenewableUpdateForm;
