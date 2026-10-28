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
  FiSun,
  FiDroplet
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  AGRICULTURE_YEARS,
AGRICULTURE_CROPS,
  AGRICULTURE_TRAJECTORIES,
  PUMP_TECHNOLOGIES,
  MACHINERY_FUELS,
  INITIAL_AGRICULTURE_VALUES
} from "./agricultureDataConfig";

const STORAGE_KEY = "energy_pathways_agriculture_data";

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

export default function AgricultureUpdateForm() {
  const [selectedTraj, setSelectedTraj] = useState("all");
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_AGRICULTURE_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XIV data:", e);
    }
    return { ...INITIAL_AGRICULTURE_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    levers: false,
    crop_demand: false,
    water_prod: false,
    pump_split: false,
    pump_eff: false,
    tractor_fuel: false,
    tiller_fuel: false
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
      text: "This will revert all modified Sheet XIV (Agriculture) inputs back to the Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_AGRICULTURE_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XIV defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XIV. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XIV input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XIV Saved", "Agricultural irrigation and mechanization projection values saved successfully.");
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
      className={`${width} text-right text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 font-medium transition`}
    />
  );

  const filteredTrajs = selectedTraj === "all" 
    ? AGRICULTURE_TRAJECTORIES 
    : AGRICULTURE_TRAJECTORIES.filter(t => t.id === selectedTraj);

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XIV):
        </span>
        <button onClick={() => scrollTo("sec-agri-levers")} className="text-amber-800 hover:underline font-medium">1. Policy Levers</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-agri-demand")} className="text-amber-800 hover:underline font-medium">2. Crop Demands</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-agri-water")} className="text-amber-800 hover:underline font-medium">3. Water Productivity</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-agri-pumps")} className="text-amber-800 hover:underline font-medium">4. Irrigation Pumps</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-agri-tractors")} className="text-amber-800 hover:underline font-medium">5. Tractors &amp; Tillers</button>
      </div>

      

      {/* Control Levers Card */}
      <div id="sec_levers" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("levers")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FiSliders className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  Sheet XIV: Agriculture Policy Control Levers
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Rows 7–12
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Core modeling parameters for irrigation water productivity, pump solarization, and farm machinery electrification
              </p>
            </div>
          </div>
          {collapsed.levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.levers && (
          <div className="p-5 border-t border-gray-100 bg-white grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-xl border border-gray-200 bg-emerald-50/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Lever 1 (Row 7)</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Water Productivity</h4>
                <p className="text-xs text-gray-500 mt-0.5">Crop yield per unit water pumped</p>
              </div>
              <div className="mt-3">
                <select
                  value={getValue("xiv_lever_water_prod")}
                  onChange={(e) => handleInputChange("xiv_lever_water_prod", e.target.value)}
                  className="w-full text-xs py-1.5 px-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 font-semibold"
                >
                  <option value="1">Level 1 (0% Improvement)</option>
                  <option value="2">Level 2 (0.25%/yr Improvement - Default)</option>
                  <option value="3">Level 3 (0.50%/yr Improvement)</option>
                  <option value="4">Level 4 (0.75%/yr Improvement)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-gray-200 bg-teal-50/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-teal-800 uppercase tracking-wide">Lever 2 (Row 8)</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Pump Technology Shares</h4>
                <p className="text-xs text-gray-500 mt-0.5">Solar PV vs Grid Electric vs Diesel</p>
              </div>
              <div className="mt-3">
                <select
                  value={getValue("xiv_lever_pump_tech")}
                  onChange={(e) => handleInputChange("xiv_lever_pump_tech", e.target.value)}
                  className="w-full text-xs py-1.5 px-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-teal-500 font-semibold"
                >
                  <option value="1">Level 1 (20% Solar by 2070)</option>
                  <option value="2">Level 2 (40% Solar by 2070 - Default)</option>
                  <option value="3">Level 3 (60% Solar by 2070)</option>
                  <option value="4">Level 4 (80% Solar by 2070)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-gray-200 bg-cyan-50/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-cyan-800 uppercase tracking-wide">Lever 3 (Row 9)</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Pump Efficiency</h4>
                <p className="text-xs text-gray-500 mt-0.5">Pump mechanical/electrical rating</p>
              </div>
              <div className="mt-3">
                <select
                  value={getValue("xiv_lever_pump_eff")}
                  onChange={(e) => handleInputChange("xiv_lever_pump_eff", e.target.value)}
                  className="w-full text-xs py-1.5 px-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-500 font-semibold"
                >
                  <option value="1">Level 1 (Constant 36% Efficiency)</option>
                  <option value="2">Level 2 (Improves to 40% - Default)</option>
                  <option value="3">Level 3 (Improves to 45%)</option>
                  <option value="4">Level 4 (Improves to 50%)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-gray-200 bg-amber-50/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">Lever 4 (Row 10)</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Tractor/Tiller Fuel Split</h4>
                <p className="text-xs text-gray-500 mt-0.5">Adoption of CNG &amp; Electric Tractors</p>
              </div>
              <div className="mt-3">
                <select
                  value={getValue("xiv_lever_fuel_split")}
                  onChange={(e) => handleInputChange("xiv_lever_fuel_split", e.target.value)}
                  className="w-full text-xs py-1.5 px-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 font-semibold"
                >
                  <option value="1">Level 1 (10% EV, 20% CNG by 2070)</option>
                  <option value="2">Level 2 (20% EV, 30% CNG - Default)</option>
                  <option value="3">Level 3 (40% EV, 40% CNG)</option>
                  <option value="4">Level 4 (60% EV, 40% CNG)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-gray-200 bg-blue-50/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wide">Lever 5 (Row 11)</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Machinery Efficiency</h4>
                <p className="text-xs text-gray-500 mt-0.5">Energy reduction per operating hour</p>
              </div>
              <div className="mt-3">
                <select
                  value={getValue("xiv_lever_mach_eff")}
                  onChange={(e) => handleInputChange("xiv_lever_mach_eff", e.target.value)}
                  className="w-full text-xs py-1.5 px-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                >
                  <option value="1">Level 1 (0%/yr Improvement)</option>
                  <option value="2">Level 2 (-0.5%/yr - Default)</option>
                  <option value="3">Level 3 (-1.0%/yr)</option>
                  <option value="4">Level 4 (-1.5%/yr)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-gray-200 bg-purple-50/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-purple-800 uppercase tracking-wide">Lever 6 (Row 12)</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">GDP Growth Linkage</h4>
                <p className="text-xs text-gray-500 mt-0.5">Macroeconomic trajectory link</p>
              </div>
              <div className="mt-3">
                <select
                  value={getValue("xiv_lever_gdp")}
                  onChange={(e) => handleInputChange("xiv_lever_gdp", e.target.value)}
                  className="w-full text-xs py-1.5 px-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 font-semibold"
                >
                  <option value="1">GDP Trajectory 1 (Default)</option>
                  <option value="2">GDP Trajectory 2</option>
                  <option value="3">GDP Trajectory 3</option>
                  <option value="4">GDP Trajectory 4</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Section 1: Crop Physical Demand (MT) */}
      <div id="sec_crop_demand" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("crop_demand")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FiLayers className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  1. Agricultural Crop Physical Production Demand (Million Tonnes)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Rows 19–27
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Physical agricultural crop demand forecast in Million Tonnes (MT) across 9 primary food and commercial crops
              </p>
            </div>
          </div>
          {collapsed.crop_demand ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.crop_demand && (
          <div className="p-5 border-t border-gray-100 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                  <th className="py-2.5 px-3 w-44">Crop Name</th>
                  {AGRICULTURE_YEARS.map((yr) => (
                    <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {AGRICULTURE_CROPS.map((crop) => (
                  <tr key={crop.id} className="hover:bg-emerald-50/20 transition">
                    <td className="py-2 px-3 text-gray-800 font-semibold">{crop.label}</td>
                    {AGRICULTURE_YEARS.map((yr) => (
                      <td key={yr} className="py-2 px-1 text-right">
                        {renderInput(`xiv_crop_demand_${crop.id}_${yr}`, "0.0", "w-20")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Section 2: Water Productivity (kg/m3) */}
      <div id="sec_water_prod" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("water_prod")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <FiDroplet className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  2. Crop Water Productivity (kg / m³ or MT / BCM)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                  Rows 45–53
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Water productivity baseline efficiency (kg of crop produced per cubic meter of irrigation water applied)
              </p>
            </div>
          </div>
          {collapsed.water_prod ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.water_prod && (
          <div className="p-5 border-t border-gray-100 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                  <th className="py-2.5 px-3 w-44">Crop Name</th>
                  {AGRICULTURE_YEARS.map((yr) => (
                    <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {AGRICULTURE_CROPS.map((crop) => (
                  <tr key={crop.id} className="hover:bg-teal-50/20 transition">
                    <td className="py-2 px-3 text-gray-800 font-semibold">{crop.label}</td>
                    {AGRICULTURE_YEARS.map((yr) => (
                      <td key={yr} className="py-2 px-1 text-right">
                        {renderInput(`xiv_water_prod_${crop.id}_${yr}`, "0.0", "w-20")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Section 3: Agricultural Irrigation Pump Shares (%) */}
      <div id="sec_pump_split" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("pump_split")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FiSun className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  3. Agricultural Irrigation Pump Fuel &amp; Technology Shares (%)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Rows 99–110
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Market share of water pumped by Electric Grid pumps, Diesel pumps, and Solar PV direct pumps across 4 levels
              </p>
            </div>
          </div>
          {collapsed.pump_split ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.pump_split && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Pump Shares)</span>
                    <span className="text-xs text-gray-500 font-medium">({t.desc})</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                    Unit: %
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                        <th className="py-2.5 px-3 w-48">Pump Technology</th>
                        {AGRICULTURE_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {PUMP_TECHNOLOGIES.map((p) => (
                        <tr key={p.id} className="hover:bg-emerald-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{p.label}</td>
                          {AGRICULTURE_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiv_pump_split_${t.id}_${p.id}_${yr}`, "0.0", "w-20")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 4: Pump Efficiency (%) */}
      <div id="sec_pump_eff" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("pump_eff")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
              <FiActivity className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  4. Irrigation Pump Energy Efficiency (%)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200">
                  Rows 119–130
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Thermal &amp; electrical conversion efficiency trajectories (%) for Electric, Diesel, and Solar pumps
              </p>
            </div>
          </div>
          {collapsed.pump_eff ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.pump_eff && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Pump Efficiency)</span>
                  </div>
                  <span className="text-xs font-semibold text-cyan-700 bg-cyan-50 px-2.5 py-0.5 rounded border border-cyan-200">
                    Unit: %
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                        <th className="py-2.5 px-3 w-48">Technology</th>
                        {AGRICULTURE_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {PUMP_TECHNOLOGIES.map((p) => (
                        <tr key={p.id} className="hover:bg-cyan-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{p.label}</td>
                          {AGRICULTURE_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiv_pump_eff_${t.id}_${p.id}_${yr}`, "0.36", "w-20")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 5: Tractor Fleet Fuel Mix Trajectories (%) */}
      <div id="sec_tractor_fuel" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("tractor_fuel")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <FiTrendingUp className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  5. Tractor Fleet Fuel Mix Trajectories (%)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Rows 196–207
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Proportion of tractor operations powered by Diesel, CNG, and Battery Electric / Hybrid drives across 4 levels
              </p>
            </div>
          </div>
          {collapsed.tractor_fuel ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.tractor_fuel && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Tractor Fleet)</span>
                  </div>
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                    Unit: %
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                        <th className="py-2.5 px-3 w-48">Fuel Type</th>
                        {AGRICULTURE_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {MACHINERY_FUELS.map((f) => (
                        <tr key={f.id} className="hover:bg-amber-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{f.label}</td>
                          {AGRICULTURE_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiv_trac_fuel_${t.id}_${f.id}_${yr}`, "0.0", "w-20")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 6: Power Tiller Fleet Fuel Mix Trajectories (%) */}
      <div id="sec_tiller_fuel" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("tiller_fuel")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FiTrendingUp className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  6. Power Tiller Fleet Fuel Mix Trajectories (%)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Rows 216–227
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Proportion of power tiller machinery powered by Diesel, CNG, and Electric drives across 4 levels
              </p>
            </div>
          </div>
          {collapsed.tiller_fuel ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.tiller_fuel && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Tiller Fleet)</span>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                    Unit: %
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                        <th className="py-2.5 px-3 w-48">Fuel Type</th>
                        {AGRICULTURE_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {MACHINERY_FUELS.map((f) => (
                        <tr key={f.id} className="hover:bg-blue-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{f.label}</td>
                          {AGRICULTURE_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiv_tiller_fuel_${t.id}_${f.id}_${yr}`, "0.0", "w-20")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetToExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XIV Defaults</span>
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
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/20 active:scale-[0.99] transition"
        >
          <FiSave className="text-base" />
          <span>Save Sheet XIV (Agriculture) Data</span>
        </button>
      </div>
    </div>
  );
}
