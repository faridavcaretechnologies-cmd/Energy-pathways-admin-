import { useState, Fragment } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiZap,
  FiTrash2,
  FiLayers,
  FiTrendingUp,
  FiSliders,
  FiHome,
  FiActivity
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  COOKING_YEARS,
  COOKING_SUB_SECTIONS,
  COOKING_FUELS,
  COOKING_TRAJECTORIES,
  INITIAL_COOKING_VALUES
} from "./cookingDataConfig";

const STORAGE_KEY = "energy_pathways_cooking_data";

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

export default function CookingUpdateForm() {
  const [selectedTraj, setSelectedTraj] = useState("all");
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_COOKING_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XIII data:", e);
    }
    return { ...INITIAL_COOKING_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    levers: false,
    urban_pen: false,
    rural_pen: false,
    chulhas: false,
    efficiency: false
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
      text: "This will revert all modified Sheet XIII (Domestic Cooking) inputs back to the Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_COOKING_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XIII defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XIII. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XIII input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XIII Saved", "Cooking technology share projection values saved successfully.");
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
      className={`${width} text-right text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-medium transition`}
    />
  );

  const filteredTrajs = selectedTraj === "all" 
    ? COOKING_TRAJECTORIES 
    : COOKING_TRAJECTORIES.filter(t => t.id === selectedTraj);

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XIII):
        </span>
        <button onClick={() => scrollTo("sec-cooking-levers")} className="text-amber-800 hover:underline font-medium">1. Policy Levers</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-cooking-urban")} className="text-amber-800 hover:underline font-medium">2. Urban Mix</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-cooking-rural")} className="text-amber-800 hover:underline font-medium">3. Rural Mix</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-cooking-chulhas")} className="text-amber-800 hover:underline font-medium">4. Improved Chulhas</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-cooking-eff")} className="text-amber-800 hover:underline font-medium">5. Thermal Efficiency</button>
      </div>

      {/* Quick Navigation Pills */}
      <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Jump to:</span>
          <button
            type="button"
            onClick={() => scrollTo("sec_levers")}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition"
          >
            Control Levers
          </button>
          {COOKING_SUB_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(`sec_${sec.id}`)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition"
            >
              {sec.title}
            </button>
          ))}
        </div>
      </div>

      {/* Control Levers Card */}
      <div id="sec_levers" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("levers")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <FiSliders className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  Sheet XIII: Cooking Policy Control Levers
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Rows 7–9
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Primary model drivers governing cooking technology trajectories and clean stove penetration
              </p>
            </div>
          </div>
          {collapsed.levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.levers && (
          <div className="p-5 border-t border-gray-100 bg-white grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-gray-200 bg-amber-50/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">Lever 1: Technology Mix</span>
                  <span className="text-[11px] font-semibold text-gray-500">Row 8 (Col E)</span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Technology Mix for Cooking (Urban &amp; Rural)</h4>
                <p className="text-xs text-gray-500 mt-0.5">Selects the overall cooking fuel and appliance trajectory</p>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <select
                  value={getValue("xiii_lever_tech")}
                  onChange={(e) => handleInputChange("xiii_lever_tech", e.target.value)}
                  className="w-full text-xs py-1.5 px-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 font-semibold"
                >
                  <option value="1">Trajectory 1 (Conservative / BAU)</option>
                  <option value="2">Trajectory 2 (Moderate Transition - Default)</option>
                  <option value="3">Trajectory 3 (Aggressive Shift)</option>
                  <option value="4">Trajectory 4 (Maximum Decarbonization)</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-gray-200 bg-orange-50/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-800 uppercase tracking-wide">Lever 2: Clean Cookstoves</span>
                  <span className="text-[11px] font-semibold text-gray-500">Row 9 (Col E)</span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mt-1">Penetration of Improved Chulhas</h4>
                <p className="text-xs text-gray-500 mt-0.5">Governs displacement of traditional biomass stoves with improved clean chulhas</p>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <select
                  value={getValue("xiii_lever_chulhas")}
                  onChange={(e) => handleInputChange("xiii_lever_chulhas", e.target.value)}
                  className="w-full text-xs py-1.5 px-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 font-semibold"
                >
                  <option value="1">Trajectory 1 (Slow Penetration)</option>
                  <option value="2">Trajectory 2 (Moderate Clean Stoves - Default)</option>
                  <option value="3">Trajectory 3 (Rapid Improved Chulha Shift)</option>
                  <option value="4">Trajectory 4 (100% Clean Stoves by 2030)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Section 1: Urban Cooking Technology Penetration */}
      <div id="sec_urban_pen" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("urban_pen")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FiHome className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  1. Urban Cooking Technology Penetration (% of Households)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Rows 21–94 (Urban)
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Proportion of urban households utilizing LPG, Induction / Electric, PNG, Biomass, Coal, Kerosene, and Biogas
              </p>
            </div>
          </div>
          {collapsed.urban_pen ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.urban_pen && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Urban)</span>
                    <span className="text-xs text-gray-500 font-medium">({t.desc})</span>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                    Unit: %
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                        <th className="py-2.5 px-3 w-48">Fuel / Technology</th>
                        {COOKING_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {COOKING_FUELS.map((fuel) => (
                        <tr key={fuel.id} className="hover:bg-blue-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{fuel.label}</td>
                          {COOKING_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiii_pen_${t.id}_urb_${fuel.id}_${yr}`, "0.0", "w-20")}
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

      {/* Section 2: Rural Cooking Technology Penetration */}
      <div id="sec_rural_pen" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("rural_pen")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FiLayers className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  2. Rural Cooking Technology Penetration (% of Households)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Rows 30–103 (Rural)
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Proportion of rural households utilizing LPG, Electric Stoves, PNG, Biomass, Coal, and Biogas
              </p>
            </div>
          </div>
          {collapsed.rural_pen ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.rural_pen && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Rural)</span>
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
                        <th className="py-2.5 px-3 w-48">Fuel / Technology</th>
                        {COOKING_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {COOKING_FUELS.map((fuel) => (
                        <tr key={fuel.id} className="hover:bg-emerald-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{fuel.label}</td>
                          {COOKING_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiii_pen_${t.id}_rur_${fuel.id}_${yr}`, "0.0", "w-20")}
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

      {/* Section 3: Penetration of Improved Chulhas */}
      <div id="sec_chulhas" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("chulhas")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
              <FiTrendingUp className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  3. Penetration of Improved vs Traditional Biomass Chulhas (%)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200">
                  Rows 154–164
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Proportion of biomass-using households equipped with high-efficiency improved cookstoves vs traditional chulhas
              </p>
            </div>
          </div>
          {collapsed.chulhas ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.chulhas && (
          <div className="p-5 border-t border-gray-100 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                  <th className="py-2.5 px-3">Trajectory</th>
                  <th className="py-2.5 px-3">Chulha Type</th>
                  {COOKING_YEARS.map((yr) => (
                    <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {COOKING_TRAJECTORIES.map((t) => (
                  <Fragment key={t.id}>
                    <tr key={`${t.id}_imp`} className="hover:bg-orange-50/20 transition">
                      <td rowSpan="2" className="py-3 px-3 align-top font-bold text-gray-900 bg-gray-50/40 border-r border-gray-200">
                        {t.label}
                      </td>
                      <td className="py-2 px-3 text-emerald-800 font-semibold">Improved Chulha (%)</td>
                      {COOKING_YEARS.map((yr) => (
                        <td key={yr} className="py-2 px-1 text-right">
                          {renderInput(`xiii_chulhas_${t.id}_improved_${yr}`, "0.15", "w-20")}
                        </td>
                      ))}
                    </tr>
                    <tr key={`${t.id}_trad`} className="hover:bg-orange-50/20 transition border-b border-gray-200">
                      <td className="py-2 px-3 text-amber-800 font-semibold">Traditional Chulha (%)</td>
                      {COOKING_YEARS.map((yr) => (
                        <td key={yr} className="py-2 px-1 text-right">
                          {renderInput(`xiii_chulhas_${t.id}_traditional_${yr}`, "0.85", "w-20")}
                        </td>
                      ))}
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Section 4: Efficiency of Cooking Technologies */}
      <div id="sec_efficiency" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200">
        <div
          onClick={() => toggleCollapse("efficiency")}
          className="p-4 lg:p-5 flex items-center justify-between cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:bg-gray-50/80 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <FiActivity className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  4. Thermal Efficiency of Cooking Technologies (%)
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                  Rows 185–227
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Thermal efficiency conversion rates (%) for cooking fuels across Trajectories 1 to 4
              </p>
            </div>
          </div>
          {collapsed.efficiency ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.efficiency && (
          <div className="p-5 border-t border-gray-100 space-y-6">
            {filteredTrajs.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                    <span className="font-bold text-sm text-gray-800">{t.label} (Efficiency)</span>
                  </div>
                  <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded border border-purple-200">
                    Unit: %
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-600 font-bold uppercase text-[11px]">
                        <th className="py-2.5 px-3 w-48">Technology</th>
                        {COOKING_YEARS.map((yr) => (
                          <th key={yr} className="py-2.5 px-1.5 text-right font-bold text-gray-700">{yr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {COOKING_FUELS.map((fuel) => (
                        <tr key={fuel.id} className="hover:bg-purple-50/20 transition">
                          <td className="py-2 px-3 text-gray-800 font-semibold">{fuel.label}</td>
                          {COOKING_YEARS.map((yr) => (
                            <td key={yr} className="py-2 px-1 text-right">
                              {renderInput(`xiii_eff_${t.id}_${fuel.id}_${yr}`, "0.0", "w-20")}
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
            <span>Reset to Excel XIII Defaults</span>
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
          <span>Save Sheet XIII (Cooking) Data</span>
        </button>
      </div>
    </div>
  );
}
