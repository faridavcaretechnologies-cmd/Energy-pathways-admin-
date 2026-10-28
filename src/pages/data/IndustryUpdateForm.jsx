import { useState } from "react";
import {
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders,
  FiCpu,
  FiLayers,
  FiZap,
  FiActivity,
  FiTrash2,
  FiTrendingUp
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  INDUSTRY_YEARS,
  INDUSTRY_PRODUCTION_SECTORS,
  CEMENT_ROUTES,
  CEMENT_FUEL_TYPES,
  STEEL_ROUTES,
  STEEL_FUEL_TYPES,
  INITIAL_INDUSTRY_VALUES
} from "./industryDataConfig";

const STORAGE_KEY = "energy_pathways_industry_data";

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

export default function IndustryUpdateForm() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_INDUSTRY_VALUES, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to load saved Sheet XI data:", e);
    }
    return { ...INITIAL_INDUSTRY_VALUES };
  });

  const [collapsed, setCollapsed] = useState({
    levers: false,
    production: false,
    cement_split: false,
    cement_fuel: false,
    cement_sec: false,
    steel_split: false,
    steel_fuel: false,
    steel_sec: false,
    captive: false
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
      text: "This will revert all modified Sheet XI (Industry) inputs back to the Excel MHSEC_copy model values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({ ...INITIAL_INDUSTRY_VALUES });
        localStorage.removeItem(STORAGE_KEY);
        toast("info", "Reset Complete", "All values restored to Excel Sheet XI defaults.");
      }
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear all inputs?",
      text: "This will erase all input fields for Sheet XI. You can restore them anytime using 'Reset to Excel'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all"
    }).then((res) => {
      if (res.isConfirmed) {
        setFormData({});
        localStorage.removeItem(STORAGE_KEY);
        toast("warning", "Inputs Cleared", "All Sheet XI input fields have been cleared.");
      }
    });
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      toast("success", "Sheet XI Saved", "Industry projection and specific energy consumption values saved successfully.");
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
      className={`${width} text-right text-xs py-1 px-2 font-mono bg-white border border-gray-200 rounded-md hover:border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition`}
    />
  );

  return (
    <div className="space-y-6">
      
          

      {/* Quick Jump Navigation */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-xs text-amber-900 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-bold flex items-center gap-1.5 text-amber-950">
          <FiSliders className="text-amber-700" />
          Quick Jump (XI):
        </span>
        <button onClick={() => scrollTo("sec-xi-levers")} className="text-amber-800 hover:underline font-medium">1. Trajectory Levers</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xi-prod")} className="text-amber-800 hover:underline font-medium">2. Sectoral Production (MT)</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xi-cement")} className="text-amber-800 hover:underline font-medium">3. Cement Sector</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xi-steel")} className="text-amber-800 hover:underline font-medium">4. Steel Sector</button>
        <span className="text-amber-300">•</span>
        <button onClick={() => scrollTo("sec-xi-captive")} className="text-amber-800 hover:underline font-medium">5. Captive Generation</button>
      </div>

      {/* SECTION 1: TRAJECTORY LEVERS & DRIVERS */}
      <div id="sec-xi-levers" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
          onClick={() => toggleCollapse("levers")}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <FiSliders className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">1. Industry Trajectory Levers &amp; Policy Choices</h3>
              <p className="text-xs text-gray-500">Control Sheet rows 49-54 &amp; Sheet XI rows 8-14 • Level choices (1 to 4)</p>
            </div>
          </div>
          {collapsed.levers ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.levers && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Production Trajectory (based on GDP)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 8 (Level 1-4)</span>
                  {renderInput("xi_lever_production", "1", "w-20")}
                </div>
                <span className="text-[10px] text-gray-400 block">Baseline: 1 (Growth linked to economic driver)</span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Efficiency Trajectory</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 9 (Level 1-4)</span>
                  {renderInput("xi_lever_efficiency", "2", "w-20")}
                </div>
                <span className="text-[10px] text-gray-400 block">Baseline: 2 (Industrial best-available tech)</span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">2020-30 Decade Trajectory</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 10 (Level 1-4)</span>
                  {renderInput("xi_lever_decade", "2", "w-20")}
                </div>
                <span className="text-[10px] text-gray-400 block">Near-term transition pace</span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Fuel Savings: Cement Sector</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 11 (Level 1-4)</span>
                  {renderInput("xi_lever_cement_fuel", "2", "w-20")}
                </div>
                <span className="text-[10px] text-gray-400 block">Alternative fuels, biomass &amp; waste heat</span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Fuel Savings: Steel Sector</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 12 (Level 1-4)</span>
                  {renderInput("xi_lever_steel_fuel", "2", "w-20")}
                </div>
                <span className="text-[10px] text-gray-400 block">Scrap-EAF, DRI-gas &amp; Green H2 switch</span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Specific Energy Consumption (SEC)</label>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Row 14 (Level 1-4)</span>
                  {renderInput("xi_lever_sec", "2", "w-20")}
                </div>
                <span className="text-[10px] text-gray-400 block">Specific energy reduction benchmark</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: SECTORAL PRODUCTION (MT) */}
      <div id="sec-xi-prod" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
          onClick={() => toggleCollapse("production")}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <FiActivity className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">2. Sub-Sectoral Physical Production (Million Tonnes)</h3>
              <p className="text-xs text-gray-500">Excel Rows 19-63 • Output projections across Iron &amp; Steel, Aluminium, Cement, Fertilizers, Chlor-Alkali, Paper &amp; Textiles</p>
            </div>
          </div>
          {collapsed.production ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.production && (
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                  <th className="py-2.5 px-3">Industry Sub-Sector</th>
                  <th className="py-2.5 px-2 text-center">Unit</th>
                  {INDUSTRY_YEARS.map((yr) => (
                    <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {INDUSTRY_PRODUCTION_SECTORS.map((sec) => (
                  <tr key={sec.id} className="hover:bg-blue-50/20 transition">
                    <td className="py-2 px-3 text-gray-800 font-semibold">{sec.label}</td>
                    <td className="py-2 px-2 text-center text-gray-500 font-mono text-[11px]">{sec.unit}</td>
                    {INDUSTRY_YEARS.map((yr) => (
                      <td key={yr} className="py-2 px-2 text-right">
                        {renderInput(`xi_prod_${sec.id}_${yr}`, "0", "w-20")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SECTION 3: CEMENT SECTOR INTERVENTIONS */}
      <div id="sec-xi-cement" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
          onClick={() => toggleCollapse("cement_split")}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
              <FiLayers className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">3. Cement Sector: Technology Splits &amp; Fuel Mix</h3>
              <p className="text-xs text-gray-500">Excel Rows 74-142 • Clinker ratio, PPC/PSC/CC/LC3 technology routes &amp; fuel shares</p>
            </div>
          </div>
          {collapsed.cement_split ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.cement_split && (
          <div className="p-4 space-y-6">
            {/* Cement Technology Route Splits (Levels 1 to 4) */}
            <div>
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                A. Technology Mix / Product Share (Levels 1 to 4)
              </h4>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((lvl) => (
                  <div key={lvl} className="border border-gray-200 rounded-lg p-3 bg-gray-50/40 space-y-2">
                    <span className="text-xs font-bold text-gray-900">Cement Technology Split • Level {lvl}</span>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-semibold text-[10px] uppercase">
                            <th className="py-1 px-2 w-48">Product Route</th>
                            {INDUSTRY_YEARS.map((yr) => (
                              <th key={yr} className="py-1 px-1.5 text-right">{yr}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {CEMENT_ROUTES.map((route) => (
                            <tr key={route.id} className="hover:bg-blue-50/15">
                              <td className="py-1.5 px-2 font-semibold text-gray-700">{route.label}</td>
                              {INDUSTRY_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-1.5 text-right">
                                  {renderInput(`xi_cement_split_l${lvl}_${route.id}_${yr}`, "0", "w-20")}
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
            </div>

            {/* Cement Fuel Mix */}
            <div className="pt-2 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                B. Fuel Mix Proportions (Excel Rows 139-142)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2 px-3">Fuel Carrier</th>
                      {INDUSTRY_YEARS.map((yr) => (
                        <th key={yr} className="py-2 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {CEMENT_FUEL_TYPES.map((fuel) => (
                      <tr key={fuel.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{fuel.label}</td>
                        {INDUSTRY_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xi_cement_fuel_${fuel.id}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cement SEC Levels */}
            <div className="pt-2 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                C. Specific Energy Consumption - Cement SEC (GJ/t)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2 px-3 w-32">SEC Level</th>
                      {INDUSTRY_YEARS.map((yr) => (
                        <th key={yr} className="py-2 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {[1, 2, 3, 4].map((lvl) => (
                      <tr key={lvl} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">Level {lvl}</td>
                        {INDUSTRY_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xi_cement_sec_l${lvl}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 4: IRON & STEEL SECTOR INTERVENTIONS */}
      <div id="sec-xi-steel" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
          onClick={() => toggleCollapse("steel_split")}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <FiTrendingUp className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">4. Iron &amp; Steel Sector: Technology Routes &amp; Hydrogen Switch</h3>
              <p className="text-xs text-gray-500">Excel Rows 242-294 • DRI-EAF, Scrap-EAF, Green Hydrogen routes &amp; Steel SEC</p>
            </div>
          </div>
          {collapsed.steel_split ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.steel_split && (
          <div className="p-4 space-y-6">
            {/* Steel Technology Routes (Levels 1 to 4) */}
            <div>
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                A. Steel Production Route Splits (Levels 1 to 4)
              </h4>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((lvl) => (
                  <div key={lvl} className="border border-gray-200 rounded-lg p-3 bg-gray-50/40 space-y-2">
                    <span className="text-xs font-bold text-gray-900">Steel Production Routes • Level {lvl}</span>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                        <thead>
                          <tr className="border-b border-gray-200 text-gray-500 font-semibold text-[10px] uppercase">
                            <th className="py-1 px-2 w-48">Production Route</th>
                            {INDUSTRY_YEARS.map((yr) => (
                              <th key={yr} className="py-1 px-1.5 text-right">{yr}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {STEEL_ROUTES.map((route) => (
                            <tr key={route.id} className="hover:bg-blue-50/15">
                              <td className="py-1.5 px-2 font-semibold text-gray-700">{route.label}</td>
                              {INDUSTRY_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-1.5 text-right">
                                  {renderInput(`xi_steel_split_l${lvl}_${route.id}_${yr}`, "0", "w-20")}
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
            </div>

            {/* Steel Fuel Mix */}
            <div className="pt-2 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                B. Steel Fuel Mix Proportions (Excel Rows 279-284)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2 px-3">Fuel / Energy Source</th>
                      {INDUSTRY_YEARS.map((yr) => (
                        <th key={yr} className="py-2 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {STEEL_FUEL_TYPES.map((fuel) => (
                      <tr key={fuel.id} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">{fuel.label}</td>
                        {INDUSTRY_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xi_steel_fuel_${fuel.id}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Steel SEC Levels */}
            <div className="pt-2 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                C. Specific Energy Consumption - Steel SEC (GJ/t)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[850px]">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                      <th className="py-2 px-3 w-32">SEC Level</th>
                      {INDUSTRY_YEARS.map((yr) => (
                        <th key={yr} className="py-2 px-2 text-right">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {[1, 2, 3, 4].map((lvl) => (
                      <tr key={lvl} className="hover:bg-blue-50/20 transition">
                        <td className="py-2 px-3 text-gray-800 font-semibold">Level {lvl}</td>
                        {INDUSTRY_YEARS.map((yr) => (
                          <td key={yr} className="py-2 px-2 text-right">
                            {renderInput(`xi_steel_sec_l${lvl}_${yr}`, "0", "w-20")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 5: CAPTIVE POWER GENERATION */}
      <div id="sec-xi-captive" className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div
          className="flex items-center justify-between p-4 bg-gray-50/80 border-b border-gray-200 cursor-pointer select-none"
          onClick={() => toggleCollapse("captive")}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
              <FiZap className="text-base" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">5. Captive Power &amp; Self-Generated Electricity Share (%)</h3>
              <p className="text-xs text-gray-500">Excel Rows 1274-1277 • Proportion of industrial electricity demand met via on-site captive generation</p>
            </div>
          </div>
          {collapsed.captive ? <FiChevronDown className="text-gray-400" /> : <FiChevronUp className="text-gray-400" />}
        </div>

        {!collapsed.captive && (
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[850px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-gray-600 font-bold uppercase text-[11px]">
                  <th className="py-2.5 px-3 w-40">Captive Trajectory</th>
                  {INDUSTRY_YEARS.map((yr) => (
                    <th key={yr} className="py-2.5 px-2 text-right">{yr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {[1, 2, 3, 4].map((tIdx) => (
                  <tr key={tIdx} className="hover:bg-blue-50/20 transition">
                    <td className="py-2 px-3 text-gray-800 font-semibold">Trajectory {tIdx}</td>
                    {INDUSTRY_YEARS.map((yr) => (
                      <td key={yr} className="py-2 px-2 text-right">
                        {renderInput(`xi_captive_t${tIdx}_${yr}`, "0", "w-20")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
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
            <span>Reset to Excel XI Defaults</span>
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
          <span>Save Sheet XI (Industry) Data</span>
        </button>
      </div>
    </div>
  );
}
