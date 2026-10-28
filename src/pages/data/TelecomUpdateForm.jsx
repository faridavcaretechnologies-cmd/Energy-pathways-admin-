import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiTrash2,
  FiRadio,
  FiSun,
  FiZap,
  FiSliders,
  FiActivity
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  TELECOM_YEARS,
  BACKUP_TECHNOLOGIES,
INITIAL_TELECOM_VALUES
} from "./telecomDataConfig";

const STORAGE_KEY = "energy_pathways_telecom_data";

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

export default function TelecomUpdateForm() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_TELECOM_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XVI data:", e);
    }
    return { ...INITIAL_TELECOM_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    lever: false,
    urban_backup: false,
    rural_backup: false,
    infra_sizing: false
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
      text: "This will revert all modified Sheet XVI (Telecom) inputs back to authentic Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_TELECOM_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XVI defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XVI. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XVI input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XVI Saved", "Telecom clean energy projection parameters saved successfully!");
    } catch (e) {
      console.error(e);
      toast("error", "Save Failed", "Could not persist data to local storage.");
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Helper to compute tech mix column sum for a given year and area
  const computeShareTotal = (area, year) => {
    let sum = 0;
    BACKUP_TECHNOLOGIES.forEach((tech) => {
      const key = `xvi_backup_${area}_${tech.id}_${year}`;
      const val = parseFloat(getValue(key));
      if (!isNaN(val)) sum += val;
    });
    return (sum * 100).toFixed(1);
  };

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XVI):
        </span>
        <button onClick={() => scrollTo("sec-xvi-levers")} className="text-amber-800 hover:underline font-medium">1. Policy Levers</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xvi-urban")} className="text-amber-800 hover:underline font-medium">2. Urban Backup Power Mix</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xvi-rural")} className="text-amber-800 hover:underline font-medium">3. Rural Backup Power Mix</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xvi-infra")} className="text-amber-800 hover:underline font-medium">4. Infrastructure &amp; Grid</button>
      </div>

      {/* SECTION 1: Policy Lever Trajectory */}
      <div id="sec-xvi-levers" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("lever")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiSliders className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">1. Telecom Clean Energy Policy Lever Trajectory</h3>
              <p className="text-xs text-gray-500">Control Sheet Row 62 • Lever choices (1 to 4)</p>
            </div>
          </div>
          {collapsed.lever ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.lever && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Telecom Clean Energy Policy Lever</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Control Row 62 (Level 1-4)</span>
                  <input
                    type="text"
                    value={getValue("xvi_lever_towers")}
                    onChange={(e) => handleInputChange("xvi_lever_towers", e.target.value)}
                    className="w-20 text-center py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:border-blue-500 font-mono text-xs font-bold"
                    placeholder="1"
                  />
                </div>
                <span className="text-[10px] text-gray-400 block">1: 10% Solarized | 2: 40% BAU | 3: Aggressive | 4: Net Zero</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: Urban Telecom Towers Backup Power Mix */}
      <div id="sec-xvi-urban" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("urban_backup")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiZap className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">2. Urban Telecom Towers Backup Power Mix (%)</h3>
              <p className="text-xs text-gray-500">User-defined drivers Rows 727–731 • Backup energy technologies</p>
            </div>
          </div>
          {collapsed.urban_backup ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.urban_backup && (
          <div className="p-4">
            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[950px]">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 border-b border-gray-200 font-semibold">
                    <th className="py-2.5 px-3 w-56 sticky left-0 bg-gray-100 z-10 border-r border-gray-200">
                      Technology Solution
                    </th>
                    {TELECOM_YEARS.map((y) => (
                      <th key={y} className="py-2.5 px-2 text-center border-r border-gray-200 font-bold text-gray-800">
                        {y}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {BACKUP_TECHNOLOGIES.map((tech) => (
                    <tr key={tech.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                        {tech.label}
                      </td>
                      {TELECOM_YEARS.map((y) => {
                        const key = `xvi_backup_urb_${tech.id}_${y}`;
                        return (
                          <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                            <input
                              type="number"
                              step="0.001"
                              min="0"
                              max="1"
                              value={getValue(key)}
                              onChange={(e) => handleInputChange(key, e.target.value)}
                              className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Share Total Row */}
                  <tr className="bg-slate-50 font-bold border-t border-gray-300 text-gray-800">
                    <td className="py-2 px-3 sticky left-0 bg-slate-50 z-10 border-r border-gray-200">
                      Total Urban Technology Share (%)
                    </td>
                    {TELECOM_YEARS.map((y) => {
                      const totalPct = computeShareTotal("urb", y);
                      const isNorm = Math.abs(parseFloat(totalPct) - 100) < 0.5;
                      return (
                        <td
                          key={y}
                          className={`py-1.5 px-1.5 border-r border-gray-200 text-center font-mono text-xs ${
                            isNorm ? "text-emerald-700 bg-emerald-50/40" : "text-amber-700 bg-amber-50/50"
                          }`}
                        >
                          {totalPct}%
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 3: Rural Telecom Towers Backup Power Mix */}
      <div id="sec-xvi-rural" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("rural_backup")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiRadio className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">3. Rural Telecom Towers Backup Power Mix (%)</h3>
              <p className="text-xs text-gray-500">User-defined drivers Rows 733–737 • Off-grid and rural backup technologies</p>
            </div>
          </div>
          {collapsed.rural_backup ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.rural_backup && (
          <div className="p-4">
            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[950px]">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 border-b border-gray-200 font-semibold">
                    <th className="py-2.5 px-3 w-56 sticky left-0 bg-gray-100 z-10 border-r border-gray-200">
                      Technology Solution
                    </th>
                    {TELECOM_YEARS.map((y) => (
                      <th key={y} className="py-2.5 px-2 text-center border-r border-gray-200 font-bold text-gray-800">
                        {y}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {BACKUP_TECHNOLOGIES.map((tech) => (
                    <tr key={tech.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                        {tech.label}
                      </td>
                      {TELECOM_YEARS.map((y) => {
                        const key = `xvi_backup_rur_${tech.id}_${y}`;
                        return (
                          <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                            <input
                              type="number"
                              step="0.001"
                              min="0"
                              max="1"
                              value={getValue(key)}
                              onChange={(e) => handleInputChange(key, e.target.value)}
                              className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Share Total Row */}
                  <tr className="bg-slate-50 font-bold border-t border-gray-300 text-gray-800">
                    <td className="py-2 px-3 sticky left-0 bg-slate-50 z-10 border-r border-gray-200">
                      Total Rural Technology Share (%)
                    </td>
                    {TELECOM_YEARS.map((y) => {
                      const totalPct = computeShareTotal("rur", y);
                      const isNorm = Math.abs(parseFloat(totalPct) - 100) < 0.5;
                      return (
                        <td
                          key={y}
                          className={`py-1.5 px-1.5 border-r border-gray-200 text-center font-mono text-xs ${
                            isNorm ? "text-emerald-700 bg-emerald-50/40" : "text-amber-700 bg-amber-50/50"
                          }`}
                        >
                          {totalPct}%
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 4: Tower Network Infrastructure & Grid Availability */}
      <div id="sec-xvi-infra" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          onClick={() => toggleCollapse("infra_sizing")}
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiActivity className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">4. Tower Network Infrastructure &amp; Grid Availability</h3>
              <p className="text-xs text-gray-500">Data Update Rows 140–151 • BTS stations, towers &amp; grid hours</p>
            </div>
          </div>
          {collapsed.infra_sizing ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.infra_sizing && (
          <div className="p-4 space-y-4">
            {/* Baseload BTS Capacity Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Urban BTS Power Capacity (kW)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 140</span>
                  <input
                    type="number"
                    step="0.1"
                    value={getValue("xvi_bts_capacity_urban")}
                    onChange={(e) => handleInputChange("xvi_bts_capacity_urban", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1">
                <label className="text-xs font-semibold text-gray-700 block">Rural BTS Power Capacity (kW)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 141</span>
                  <input
                    type="number"
                    step="0.1"
                    value={getValue("xvi_bts_capacity_rural")}
                    onChange={(e) => handleInputChange("xvi_bts_capacity_rural", e.target.value)}
                    className="w-24 text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md"
                  />
                </div>
              </div>
            </div>

            {/* Network Infrastructure Timeline Table */}
            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[950px]">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 border-b border-gray-200 font-semibold">
                    <th className="py-2.5 px-3 w-64 sticky left-0 bg-gray-100 z-10 border-r border-gray-200">
                      Infrastructure Parameter
                    </th>
                    {TELECOM_YEARS.map((y) => (
                      <th key={y} className="py-2.5 px-2 text-center border-r border-gray-200 font-bold text-gray-800">
                        {y}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {/* BTS Stations */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      BTS Stations Installed (Count)
                    </td>
                    {TELECOM_YEARS.map((y) => {
                      const key = `xvi_infra_bts_stations_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* Telecom Towers */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Telecom Towers (Count)
                    </td>
                    {TELECOM_YEARS.map((y) => {
                      const key = `xvi_infra_telecom_towers_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* Urban Grid Supply */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Urban Grid Supply (Hours/Day)
                    </td>
                    {TELECOM_YEARS.map((y) => {
                      const key = `xvi_infra_grid_urban_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            max="24"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>

                  {/* Rural Grid Supply */}
                  <tr className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-2 px-3 font-semibold text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                      Rural Grid Supply (Hours/Day)
                    </td>
                    {TELECOM_YEARS.map((y) => {
                      const key = `xvi_infra_grid_rural_${y}`;
                      return (
                        <td key={y} className="py-1 px-1.5 border-r border-gray-200 text-center">
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            max="24"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            className="w-full text-center px-1 py-1 text-xs border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 font-mono bg-white hover:border-gray-300"
                          />
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Sticky Action Bar / Controls (Exact Sheet XI Style) */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-20">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleResetToExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XVI Defaults</span>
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
          <span>Save Sheet XVI (Telecom) Data</span>
        </button>
      </div>
    </div>
  );
}
