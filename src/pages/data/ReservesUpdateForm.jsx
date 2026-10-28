import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrash2,
  FiLayers,
  FiTrendingUp,
  FiSliders,
  FiActivity,
  FiDatabase,
  FiDroplet,
  FiBox
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  RESERVES_YEARS,
  RESERVES_SUB_SHEETS,
  RESERVES_TRAJECTORIES,
  INITIAL_RESERVES_VALUES
} from "./reservesDataConfig";

const STORAGE_KEY = "energy_pathways_reserves_data";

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

export default function ReservesUpdateForm() {
  const [activeSubSheet, setActiveSubSheet] = useState("XV.a");
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_RESERVES_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XV data:", e);
    }
    return { ...INITIAL_RESERVES_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    // XV.a
    xva_levers: false,
    xva_inplace: false,
    xva_rf: false,
    xva_ult: false,
    xva_prod: false,
    // XV.b
    xvb_levers: false,
    xvb_coal_res: false,
    xvb_lig_res: false,
    xvb_coking: false,
    xvb_noncoking: false,
    xvb_lignite: false,
    xvb_blend: false,
    // XV.c
    xvc_levers: false,
    xvc_inplace: false,
    xvc_ult: false,
    xvc_prod: false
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
      text: "This will revert all modified Sheet XV (Natural Gas, Coal/Lignite, Crude Oil) inputs back to the Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_RESERVES_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XV defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XV. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XV input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XV Saved", "Domestic energy reserves and production values saved successfully.");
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
      className={`${width} text-right text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 font-medium transition`}
    />
  );

  return (
    <div className="space-y-6">
      
          
      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XV):
        </span>
        <button onClick={() => setActiveSubSheet("XV.a")} className="text-amber-800 hover:underline font-medium">XV.a Natural Gas Reserves</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => setActiveSubSheet("XV.b")} className="text-amber-800 hover:underline font-medium">XV.b Coal &amp; Lignite</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => setActiveSubSheet("XV.c")} className="text-amber-800 hover:underline font-medium">XV.c Crude Oil</button>
      </div>

      {/* Sub-Sheet Navigation Tabs */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {RESERVES_SUB_SHEETS.map((sub) => {
            const isActive = activeSubSheet === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setActiveSubSheet(sub.id)}
                className={`p-3.5 rounded-xl border text-left transition-all duration-150 ${
                  isActive
                    ? "bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-amber-500/10 border-amber-500/40 shadow-sm ring-2 ring-amber-500/20"
                    : "bg-gray-50/70 border-gray-200/70 hover:bg-gray-100/80 text-gray-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isActive ? "text-amber-800" : "text-gray-900"}`}>
                    {sub.title}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isActive ? "bg-amber-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    {sub.badge}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1 line-clamp-1">
                  {sub.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================= TAB XV.a: NATURAL GAS ======================= */}
      {activeSubSheet === "XV.a" && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Quick Jump Pills for XV.a */}
          <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Jump to:</span>
              <button type="button" onClick={() => scrollTo("xva_levers")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Control Lever
              </button>
              <button type="button" onClick={() => scrollTo("xva_inplace")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                In-Place Reserves
              </button>
              <button type="button" onClick={() => scrollTo("xva_rf")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Recovery Factor
              </button>
              <button type="button" onClick={() => scrollTo("xva_ult")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Ultimate Reserves
              </button>
              <button type="button" onClick={() => scrollTo("xva_prod")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Annual Gas Production
              </button>
            </div>
          </div>

          {/* Lever Card */}
          <div id="xva_levers" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 lg:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <FiSliders className="text-xl" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-gray-900">XV.a Overall Natural Gas Trajectory</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      Row 8 (Col E)
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Controls gas recovery factor and annual exploitation rates</p>
                </div>
              </div>
              <div className="w-full sm:w-64">
                <select
                  value={getValue("xva_lever")}
                  onChange={(e) => handleInputChange("xva_lever", e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                >
                  <option value="1">Trajectory 1 (50% RF by 2047)</option>
                  <option value="2">Trajectory 2 (55% RF by 2047 - Default)</option>
                  <option value="3">Trajectory 3 (60% RF by 2047)</option>
                  <option value="4">Trajectory 4 (65% RF by 2047)</option>
                </select>
              </div>
            </div>
          </div>

          {/* In-Place Reserves */}
          <div id="xva_inplace" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xva_inplace")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FiDatabase className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Natural Gas In-Place Reserves (BCM / TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Baseline geological resource estimates (CAGR 2.4%)</p>
                </div>
              </div>
              {collapsed.xva_inplace ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>
            {!collapsed.xva_inplace && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Metric</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-blue-50/20 transition">
                      <td className="py-2 px-3 font-semibold text-gray-800">In-Place Reserves (BCM)</td>
                      {RESERVES_YEARS.map((yr) => (
                        <td key={yr} className="py-2 px-1 text-right">
                          {renderInput(`xva_inplace_${yr}`, "0.0", "w-20")}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Recovery Factor */}
          <div id="xva_rf" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xva_rf")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <FiActivity className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Natural Gas Recovery Factor (Ratio)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Extractable portion of in-place reserves across 4 trajectories</p>
                </div>
              </div>
              {collapsed.xva_rf ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
            </div>
            {!collapsed.xva_rf && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-amber-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label} ({t.desc})</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xva_rf_${t.id}_${yr}`, "0.5", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Annual Gas Production */}
          <div id="xva_prod" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xva_prod")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <FiTrendingUp className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Annual Domestic Natural Gas Production (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Annual gross production trajectories (Rows 58–61)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xva_prod && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-emerald-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xva_prod_${t.id}_${yr}`, "0.0", "w-20")}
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

      {/* ======================= TAB XV.b: COAL & LIGNITE ======================= */}
      {activeSubSheet === "XV.b" && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Quick Jump Pills for XV.b */}
          <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Jump to:</span>
              <button type="button" onClick={() => scrollTo("xvb_levers")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Control Lever
              </button>
              <button type="button" onClick={() => scrollTo("xvb_coal_res")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Proven Coal Reserves
              </button>
              <button type="button" onClick={() => scrollTo("xvb_coking")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Coking Coal Production
              </button>
              <button type="button" onClick={() => scrollTo("xvb_noncoking")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Non-Coking Coal Production
              </button>
              <button type="button" onClick={() => scrollTo("xvb_lignite")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Lignite Production
              </button>
              <button type="button" onClick={() => scrollTo("xvb_blend")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Coking Coal Blending
              </button>
            </div>
          </div>

          {/* Lever Card */}
          <div id="xvb_levers" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 lg:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-800 flex items-center justify-center shrink-0">
                  <FiSliders className="text-xl" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-gray-900">XV.b Overall Coal &amp; Lignite Trajectory</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      Row 8 (Col E)
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Controls coal exploration, mineability, and annual production</p>
                </div>
              </div>
              <div className="w-full sm:w-64">
                <select
                  value={getValue("xvb_lever")}
                  onChange={(e) => handleInputChange("xvb_lever", e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                >
                  <option value="1">Level 1 (0% Coking CAGR, 1% Non-coking)</option>
                  <option value="2">Level 2 (1% Coking, 2.17% Non-coking - Default)</option>
                  <option value="3">Level 3 (2% Coking, 3.35% Non-coking)</option>
                  <option value="4">Level 4 (3.5% Coking, 4% Non-coking)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Proven Coal Reserves */}
          <div id="xvb_coal_res" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvb_coal_res")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-800 flex items-center justify-center shrink-0">
                  <FiBox className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Domestic Proven Coal Reserves (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 37–40</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-2.5 py-0.5 rounded">Unit: TWh</span>
            </div>
            {!collapsed.xvb_coal_res && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-gray-50 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvb_coal_res_${t.id}_${yr}`, "0.0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Coking Coal Production */}
          <div id="xvb_coking" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvb_coking")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <FiTrendingUp className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Annual Domestic Coking Coal Production (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 61–64 (Metallurgical coking coal for steel industry)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xvb_coking && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-amber-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvb_coking_prod_${t.id}_${yr}`, "0.0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Non-Coking Coal Production */}
          <div id="xvb_noncoking" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvb_noncoking")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <FiTrendingUp className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Annual Domestic Non-Coking Coal Production (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 71–74 (Thermal coal for thermal power stations and cement)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded border border-orange-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xvb_noncoking && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-orange-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvb_noncoking_prod_${t.id}_${yr}`, "0.0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Lignite Production */}
          <div id="xvb_lignite" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvb_lignite")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
                  <FiLayers className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Annual Domestic Lignite Production (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 81–84</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-stone-700 bg-stone-100 px-2.5 py-0.5 rounded border border-stone-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xvb_lignite && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-stone-50 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvb_lig_prod_${t.id}_${yr}`, "0.0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Coking Coal Blending */}
          <div id="xvb_blend" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvb_blend")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <FiActivity className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Domestic Coking Coal Blending Share (%)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 90–93 (Blending ratio of domestic coking coal)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded border border-purple-200">
                Unit: %
              </span>
            </div>
            {!collapsed.xvb_blend && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-purple-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvb_coking_blend_${t.id}_${yr}`, "0.05", "w-20")}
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

      {/* ======================= TAB XV.c: CRUDE OIL ======================= */}
      {activeSubSheet === "XV.c" && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Quick Jump Pills for XV.c */}
          <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Jump to:</span>
              <button type="button" onClick={() => scrollTo("xvc_levers")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Control Lever
              </button>
              <button type="button" onClick={() => scrollTo("xvc_inplace")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                In-Place Reserves
              </button>
              <button type="button" onClick={() => scrollTo("xvc_ult")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Ultimate Reserves
              </button>
              <button type="button" onClick={() => scrollTo("xvc_prod")} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200">
                Annual Oil Production
              </button>
            </div>
          </div>

          {/* Lever Card */}
          <div id="xvc_levers" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 lg:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <FiDroplet className="text-xl" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-gray-900">XV.c Overall Crude Oil Trajectory</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      Row 8 (Col E)
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Controls domestic oil recovery factor (28% to 40%) and production volume</p>
                </div>
              </div>
              <div className="w-full sm:w-64">
                <select
                  value={getValue("xvc_lever")}
                  onChange={(e) => handleInputChange("xvc_lever", e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                >
                  <option value="1">Trajectory 1 (28% Recovery Factor)</option>
                  <option value="2">Trajectory 2 (30% Recovery Factor - Default)</option>
                  <option value="3">Trajectory 3 (35% Recovery Factor)</option>
                  <option value="4">Trajectory 4 (40% Recovery Factor)</option>
                </select>
              </div>
            </div>
          </div>

          {/* In-Place Oil Reserves */}
          <div id="xvc_inplace" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvc_inplace")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FiDatabase className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">In-Place Crude Oil Reserves (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Geological in-place reserves baseline (CAGR 1.63%)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xvc_inplace && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Metric</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-blue-50/20 transition">
                      <td className="py-2 px-3 font-semibold text-gray-800">In-Place Oil (TWh)</td>
                      {RESERVES_YEARS.map((yr) => (
                        <td key={yr} className="py-2 px-1 text-right">
                          {renderInput(`xvc_inplace_${yr}`, "0.0", "w-20")}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Ultimate Reserves */}
          <div id="xvc_ult" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvc_ult")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <FiActivity className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Crude Oil Ultimate Reserves (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 44–47 (In-place reserves multiplied by Recovery Factor)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded border border-rose-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xvc_ult && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-rose-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvc_ult_${t.id}_${yr}`, "0.0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Annual Domestic Crude Oil Production */}
          <div id="xvc_prod" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => toggleCollapse("xvc_prod")} className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <FiTrendingUp className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Annual Domestic Crude Oil Production (TWh)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Rows 62–65 (Annual domestic crude oil extraction volume)</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                Unit: TWh
              </span>
            </div>
            {!collapsed.xvc_prod && (
              <div className="p-5 border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {RESERVES_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RESERVES_TRAJECTORIES.map((t) => (
                      <tr key={t.id} className="hover:bg-emerald-50/20 transition">
                        <td className="py-2 px-3 font-semibold text-gray-800">{t.label}</td>
                        {RESERVES_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-1 text-right">
                            {renderInput(`xvc_prod_${t.id}_${yr}`, "0.0", "w-20")}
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
            <span>Reset to Excel XV Defaults</span>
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
          <span>Save Sheet XV (XV.a, XV.b, XV.c) Data</span>
        </button>
      </div>
    </div>
  );
}
