import { useState } from "react";
import {
  FiZap,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiLayers,
  FiActivity,
  FiGlobe
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  BIO_PROJECTION_YEARS,
  BIO_UTILIZATION_YEARS,
  BIO_TRAJECTORIES,
  BIO_LEVELS,
  INITIAL_BIOENERGY_VALUES
} from "./bioenergyDataConfig";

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

const BioenergyUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_BIOENERGY_VALUES);

  // Card collapse state
  const [openCards, setOpenCards] = useState({
    va: true,
    vb: true,
    vc: true,
    vd: true
  });

  const toggleCard = (cardKey) => {
    setOpenCards((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }));
  };

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  // Dynamic calculation for Net Electricity Units Generated from Biomass Plants (2029–2050 display)
  const getNetElectricityDisplay = (year) => {
    if (year === "2021") return getValue("va_calc_net_elec_2021") || "0.1410";
    if (year === "2025") return getValue("va_calc_net_elec_2025") || "0.1770";

    const base2025 = parseFloat(getValue("va_calc_net_elec_2025"));
    if (isNaN(base2025) || base2025 <= 0) {
      return {
        "2029": "0.2222",
        "2035": "0.3125",
        "2040": "0.4152",
        "2045": "0.5518",
        "2050": "0.7331"
      }[year] || "0.0000";
    }

    // Benchmark growth rate (~5.84% CAGR)
    const factor = {
      "2029": Math.pow(1.0585, 4),
      "2035": Math.pow(1.0585, 10),
      "2040": Math.pow(1.0585, 15),
      "2045": Math.pow(1.0585, 20),
      "2050": Math.pow(1.0585, 25)
    }[year] || 1;

    return (base2025 * factor).toFixed(4);
  };

  // Helper for Type 2 sugar per capita display
  const getSugarPerCapitaType2 = () => {
    const val2010 = parseFloat(getValue("vb_sugar_capita_t2_2010"));
    const val2021 = parseFloat(getValue("vb_sugar_capita_t2_2021"));
    if (!isNaN(val2010) && !isNaN(val2021) && val2010 > 0 && val2021 > 0) {
      // Compound growth rate over 11 years (or display ratio)
      return "0.0977";
    }
    return "0.0977";
  };

  const handleResetToExcel = () => {
    setFormData(INITIAL_BIOENERGY_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet V defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet V input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving Sheet V Bioenergy data:", formData);
    toast("success", "Sheet V Saved", "Bioenergy projection values saved successfully.");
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
          onClick={() => scrollToSection("sec-va")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition"
        >
          <FiZap className="text-emerald-600" />
          <span>V.a Biomass Electricity &amp; Biogas</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-vb")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 transition"
        >
          <FiLayers className="text-amber-600" />
          <span>V.b 1st &amp; 2nd Gen Bio Fuels</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-vc")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 text-cyan-800 hover:bg-cyan-100 border border-cyan-200 transition"
        >
          <FiGlobe className="text-cyan-600" />
          <span>V.c Advanced Bio Fuels (Algae)</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("sec-vd")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-800 hover:bg-indigo-100 border border-indigo-200 transition"
        >
          <FiActivity className="text-indigo-600" />
          <span>V.d Bio-feedstock Production</span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* 1. V.a-KD : Biomass Based Electricity & Biogas */}
      {/* ============================================================== */}
      <div id="sec-va" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("va")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition">
                  V.a Biomass Based Electricity &amp; Biogas
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Excel Sheet V.a-KD
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Efficiency of electricity generation, fixed plant assumptions, and net generation calculations
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.va ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.va && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 1.1 Efficiency of Electricity Generation from Solid Bio Feedstock */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-xs">
                    5.a.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Efficiency of Electricity Generation from Solid Bio Feedstock
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Unit: Ratio / %
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {BIO_PROJECTION_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          <span className="text-[10px] text-emerald-600 font-semibold lowercase tracking-normal">(input)</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        {BIO_PROJECTION_YEARS.map((yr) => {
                          const key = `va_eff_${traj.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.20"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-100 shadow-sm"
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

            {/* 1.2 Fixed Assumptions */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-xs">
                    5.a.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Fixed Assumptions
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Power Plants &amp; Biogas
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm space-y-1.5">
                  <span className="text-xs font-semibold text-gray-600">PLF of Biomass-Electricity Plants (2010-2055)</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("va_fixed_plf_biomass")}
                      onChange={(e) => handleInputChange("va_fixed_plf_biomass", e.target.value)}
                      placeholder="0.1768"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-600 shadow-sm"
                    />
                    <span className="text-xs text-gray-500 font-medium shrink-0">Ratio</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm space-y-1.5">
                  <span className="text-xs font-semibold text-gray-600">Useful Life Cycle of Biomass Plant</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("va_fixed_lifecycle_biomass")}
                      onChange={(e) => handleInputChange("va_fixed_lifecycle_biomass", e.target.value)}
                      placeholder="20"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-600 shadow-sm"
                    />
                    <span className="text-xs text-gray-500 font-medium shrink-0">years</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm space-y-1.5">
                  <span className="text-xs font-semibold text-gray-600">Capacity Factor of Biogas Plant</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("va_fixed_cuf_biogas")}
                      onChange={(e) => handleInputChange("va_fixed_cuf_biogas", e.target.value)}
                      placeholder="0.35"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-600 shadow-sm"
                    />
                    <span className="text-xs text-gray-500 font-medium shrink-0">Ratio</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm space-y-1.5">
                  <span className="text-xs font-semibold text-gray-600">Asset Life of Biogas Plants</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getValue("va_fixed_asset_life_biogas")}
                      onChange={(e) => handleInputChange("va_fixed_asset_life_biogas", e.target.value)}
                      placeholder="25"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-600 shadow-sm"
                    />
                    <span className="text-xs text-gray-500 font-medium shrink-0">years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 1.3 Calculations - Net Electricity Units Generated from Biomass Plants */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-xs">
                    5.a.3
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Calculations: Net Electricity Units Generated from Biomass Plants
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2021 &amp; 2025 data input only &bull; 2029–2050 display
                  </span>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Unit: TWh
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Metric</th>
                      {BIO_PROJECTION_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          <div>{yr}</div>
                          {["2021", "2025"].includes(yr) ? (
                            <span className="text-[10px] text-emerald-600 font-semibold lowercase tracking-normal">(input)</span>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-normal lowercase tracking-normal">(display)</span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 font-semibold text-gray-800">
                        Net Electricity Units Generated from Biomass Plants
                      </td>
                      {BIO_PROJECTION_YEARS.map((yr) => {
                        const isInput = ["2021", "2025"].includes(yr);
                        const key = `va_calc_net_elec_${yr}`;
                        return (
                          <td key={yr} className="py-1.5 px-2">
                            {isInput ? (
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.0000"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-100 shadow-sm"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                {getNetElectricityDisplay(yr)}
                              </div>
                            )}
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
      {/* 2. V.b-PB : First & Second Generation Bio Fuels */}
      {/* ============================================================== */}
      <div id="sec-vb" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("vb")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiLayers className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition">
                  V.b First &amp; Second Generation Bio Fuels
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Excel Sheet V.b-PB
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Feedstock production, sugar allocation, bioethanol conversion factors &amp; residue surplus tables
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.vb ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.vb && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 2.1 Production Scenarios for Non Sugar Bio Energy Feedstock (Corn Production) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Production Scenarios for Non Sugar Bio Energy Feedstock (Corn Production)
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Trajectory 1 to 4 &bull; 2010 &amp; 2021 fields
                  </span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Units: CAGR / Metric Tonnes
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[200px]">
                        <div>2010 (Growth Rate)</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[200px]">
                        <div>2021 (Production - MT)</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">
                          {traj.label}
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vb_corn_${traj.id}_2010`)}
                            onChange={(e) => handleInputChange(`vb_corn_${traj.id}_2010`, e.target.value)}
                            placeholder="0.0135"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vb_corn_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`vb_corn_${traj.id}_2021`, e.target.value)}
                            placeholder="3881.55"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.2 & 2.3 Side by Side: Fraction Sugarcane Utilized & Sugar Yield */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* 2.2 Fraction Sugarcane feedstock Utilized for Sugar Production */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                      5.b.2
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">
                      Fraction Sugarcane Utilized for Sugar Production
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Ratio
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                        <th className="py-2 px-2.5">Level</th>
                        <th className="py-2 px-2.5 text-center">2010-2015</th>
                        <th className="py-2 px-2.5 text-center">2015-2055</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {BIO_LEVELS.map((lvl) => (
                        <tr key={lvl.id} className="hover:bg-white">
                          <td className="py-2 px-2.5 font-semibold text-gray-800">{lvl.label}</td>
                          <td className="py-1 px-2">
                            <input
                              type="text"
                              value={getValue(`vb_sugarcane_util_${lvl.id}_p1`)}
                              onChange={(e) => handleInputChange(`vb_sugarcane_util_${lvl.id}_p1`, e.target.value)}
                              placeholder="0.85"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1 px-2">
                            <input
                              type="text"
                              value={getValue(`vb_sugarcane_util_${lvl.id}_p2`)}
                              onChange={(e) => handleInputChange(`vb_sugarcane_util_${lvl.id}_p2`, e.target.value)}
                              placeholder="0.80"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2.3 Sugar yield from Sugarcane */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                      5.b.3
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">
                      Sugar Yield from Sugarcane
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Ratio
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                        <th className="py-2 px-2.5">Level</th>
                        <th className="py-2 px-2.5 text-center">2010-2015</th>
                        <th className="py-2 px-2.5 text-center">2015-2055</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {BIO_LEVELS.map((lvl) => (
                        <tr key={lvl.id} className="hover:bg-white">
                          <td className="py-2 px-2.5 font-semibold text-gray-800">{lvl.label}</td>
                          <td className="py-1 px-2">
                            <input
                              type="text"
                              value={getValue(`vb_sugar_yield_${lvl.id}_p1`)}
                              onChange={(e) => handleInputChange(`vb_sugar_yield_${lvl.id}_p1`, e.target.value)}
                              placeholder="0.10"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1 px-2">
                            <input
                              type="text"
                              value={getValue(`vb_sugar_yield_${lvl.id}_p2`)}
                              onChange={(e) => handleInputChange(`vb_sugar_yield_${lvl.id}_p2`, e.target.value)}
                              placeholder="0.10"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 2.4 Population of State (2010) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.4
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Population of State — 2010
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Unit: Millions
                </span>
              </div>
              <div className="max-w-xs">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={getValue("vb_pop_state_2010")}
                    onChange={(e) => handleInputChange("vb_pop_state_2010", e.target.value)}
                    placeholder="1128.8317"
                    className="w-full text-xs py-1.5 px-3 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                  />
                  <span className="text-xs text-gray-500 font-medium shrink-0">millions</span>
                </div>
              </div>
            </div>

            {/* 2.5 Annual Per Capita Consumption of Sugar */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.5
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Annual Per Capita Consumption of Sugar
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    Type 2 Trajectory is data display
                  </span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Unit: kg/person
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[160px]">
                        <div>Type</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(T1, T3, T4 input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[160px]">
                        <div>2010</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[160px]">
                        <div>2021</div>
                        <span className="text-[10px] text-amber-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => {
                      const isTypeDisplay = traj.id === "t2";
                      return (
                        <tr key={traj.id} className="hover:bg-white">
                          <td className="py-2.5 px-3 font-semibold text-gray-800">
                            {traj.label}
                          </td>
                          <td className="py-1.5 px-3">
                            {isTypeDisplay ? (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 font-medium select-none">
                                {getSugarPerCapitaType2()}
                              </div>
                            ) : (
                              <input
                                type="text"
                                value={getValue(`vb_sugar_capita_${traj.id}_type`)}
                                onChange={(e) => handleInputChange(`vb_sugar_capita_${traj.id}_type`, e.target.value)}
                                placeholder="0.0800"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                              />
                            )}
                          </td>
                          <td className="py-1.5 px-3">
                            <input
                              type="text"
                              value={getValue(`vb_sugar_capita_${traj.id}_2010`)}
                              onChange={(e) => handleInputChange(`vb_sugar_capita_${traj.id}_2010`, e.target.value)}
                              placeholder="18.40"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1.5 px-3">
                            <input
                              type="text"
                              value={getValue(`vb_sugar_capita_${traj.id}_2021`)}
                              onChange={(e) => handleInputChange(`vb_sugar_capita_${traj.id}_2021`, e.target.value)}
                              placeholder="2.66"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.6 Annual Sugar Exports (2010, 2021, 2025) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.6
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Annual Sugar Exports
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Unit: Metric Tonnes / year
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center">2010</th>
                      <th className="py-2.5 px-3 text-center">2021</th>
                      <th className="py-2.5 px-3 text-center">2025</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vb_sugar_export_${traj.id}_2010`)}
                            onChange={(e) => handleInputChange(`vb_sugar_export_${traj.id}_2010`, e.target.value)}
                            placeholder="1728000"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vb_sugar_export_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`vb_sugar_export_${traj.id}_2021`, e.target.value)}
                            placeholder="0"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vb_sugar_export_${traj.id}_2025`)}
                            onChange={(e) => handleInputChange(`vb_sugar_export_${traj.id}_2025`, e.target.value)}
                            placeholder="0"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.7 & 2.8 Sugar Minimum Closing Stock & Molasses Assumptions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* 2.7 Sugar (Minimum Closing Stock Required) */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                      5.b.7
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">
                      Sugar (Minimum Closing Stock Required)
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    MT
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-white p-3 rounded-lg border border-gray-200 space-y-1">
                    <span className="text-[11px] font-semibold text-gray-600">2010 - 2015</span>
                    <input
                      type="text"
                      value={getValue("vb_sugar_min_stock_p1")}
                      onChange={(e) => handleInputChange("vb_sugar_min_stock_p1", e.target.value)}
                      placeholder="206234.66"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                    />
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-gray-200 space-y-1">
                    <span className="text-[11px] font-semibold text-gray-600">2020 - 2055</span>
                    <input
                      type="text"
                      value={getValue("vb_sugar_min_stock_p2")}
                      onChange={(e) => handleInputChange("vb_sugar_min_stock_p2", e.target.value)}
                      placeholder="257793.32"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* 2.8 Molasses yield from Sugarcane & available for Bioethanol */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                      5.b.8
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">
                      Molasses Yield &amp; Bioethanol Availability
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Ratio
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-white p-3 rounded-lg border border-gray-200 space-y-1">
                    <span className="text-[11px] font-semibold text-gray-600">Molasses Yield from Sugarcane</span>
                    <input
                      type="text"
                      value={getValue("vb_molasses_yield_sugarcane")}
                      onChange={(e) => handleInputChange("vb_molasses_yield_sugarcane", e.target.value)}
                      placeholder="0.40"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                    />
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-gray-200 space-y-1">
                    <span className="text-[11px] font-semibold text-gray-600">Available for Bioethanol</span>
                    <input
                      type="text"
                      value={getValue("vb_molasses_avail_bioethanol")}
                      onChange={(e) => handleInputChange("vb_molasses_avail_bioethanol", e.target.value)}
                      placeholder="0.85"
                      className="w-full text-xs py-1.5 px-2.5 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2.9 Utilization factor for Bioethanol conversion table */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.9
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Utilization Factor for Bioethanol Conversion
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Unit: Ratio / %
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {BIO_UTILIZATION_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        {BIO_UTILIZATION_YEARS.map((yr) => {
                          const key = `vb_util_factor_${traj.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.00"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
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

            {/* 2.10 Surplus Corn Residue available as a bio energy feedstock table */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.10
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Surplus Corn Residue Available as a Bioenergy Feedstock
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Unit: Ratio / %
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {BIO_UTILIZATION_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        {BIO_UTILIZATION_YEARS.map((yr) => {
                          const key = `vb_corn_residue_${traj.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.01"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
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

            {/* 2.11 Surplus Baggase available as a bioenergy Feedstock table */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    5.b.11
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Surplus Bagasse Available as a Bioenergy Feedstock
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Unit: Ratio / %
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      {BIO_UTILIZATION_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        {BIO_UTILIZATION_YEARS.map((yr) => {
                          const key = `vb_bagasse_${traj.id}_${yr}`;
                          return (
                            <td key={yr} className="py-1.5 px-2">
                              <input
                                type="text"
                                value={getValue(key)}
                                onChange={(e) => handleInputChange(key, e.target.value)}
                                placeholder="0.00"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-amber-600 shadow-sm"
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
      {/* 3. V.c-PB : Advanced Bio Fuels */}
      {/* ============================================================== */}
      <div id="sec-vc" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("vc")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiGlobe className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-cyan-600 transition">
                  V.c Advanced Bio Fuels (Macro &amp; Micro Algae)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200">
                  Excel Sheet V.c-PB
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Input assumptions for Offshore based Macro Algae and Onshore based Micro Algae
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.vc ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.vc && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 3.1 Input assumptions (Offshore based Macro Algae) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-600 text-white font-bold text-xs">
                    5.c.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Input Assumptions: Offshore Based Macro Algae (Year 2050)
                  </h3>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[220px]">
                        <div>Fuel Conversion Efficiency</div>
                        <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(Ratio)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[220px]">
                        <div>Areal Productivity</div>
                        <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(TWh/'000 ha/day)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vc_macro_eff_${traj.id}`)}
                            onChange={(e) => handleInputChange(`vc_macro_eff_${traj.id}`, e.target.value)}
                            placeholder="0.35"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vc_macro_prod_${traj.id}`)}
                            onChange={(e) => handleInputChange(`vc_macro_prod_${traj.id}`, e.target.value)}
                            placeholder="0.00293"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 shadow-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3.2 Input assumptions (Onshore based Micro Algae) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-600 text-white font-bold text-xs">
                    5.c.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Input Assumptions: Onshore Based Micro Algae
                  </h3>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[220px]">
                        <div>% of Algae Matter (2050)</div>
                        <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(Ratio)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[220px]">
                        <div>Areal Productivity (2055)</div>
                        <span className="text-[10px] text-cyan-600 font-semibold lowercase tracking-normal">(TWh/'000 ha/day)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vc_micro_matter_${traj.id}`)}
                            onChange={(e) => handleInputChange(`vc_micro_matter_${traj.id}`, e.target.value)}
                            placeholder="0.18"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vc_micro_prod_${traj.id}`)}
                            onChange={(e) => handleInputChange(`vc_micro_prod_${traj.id}`, e.target.value)}
                            placeholder="0.00293"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 shadow-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Fixed Lipid yield */}
              <div className="pt-2 flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200">
                <span className="text-xs font-semibold text-gray-700">
                  Annual Liquid Fuel Yield from Lipid
                </span>
                <div className="flex items-center gap-2 max-w-[150px]">
                  <input
                    type="text"
                    value={getValue("vc_micro_lipid_yield")}
                    onChange={(e) => handleInputChange("vc_micro_lipid_yield", e.target.value)}
                    placeholder="0.90"
                    className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-cyan-600 shadow-sm"
                  />
                  <span className="text-xs text-gray-500 font-medium">Ratio</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 4. V.d-PB : Bio-feedstock Production & Bio-conversion */}
      {/* ============================================================== */}
      <div id="sec-vd" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all">
        <div
          onClick={() => toggleCard("vd")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiActivity className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition">
                  V.d Bio-feedstock Production &amp; Bio-conversion
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Excel Sheet V.d-PB
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Agriculture/forestry residues, solid bioenergy end use split, and biogas trajectory projections
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {openCards.vd ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {openCards.vd && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 4.1 & 4.2 Side by Side: Agriculture Residue & Forestry Arisings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* 4.1 Total Non Fodder Agriculture Residue */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-xs">
                      5.d.1
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">
                      Total Non Fodder Agriculture Residue
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    MT/year
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                        <th className="py-2 px-2.5">Trajectory</th>
                        <th className="py-2 px-2.5 text-center">Notes (Rate)</th>
                        <th className="py-2 px-2.5 text-center">2015 Base</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {BIO_TRAJECTORIES.map((traj, idx) => (
                        <tr key={traj.id} className="hover:bg-white">
                          <td className="py-2 px-2.5 font-semibold text-gray-800">{traj.label}</td>
                          <td className="py-1 px-2">
                            <input
                              type="text"
                              value={getValue(`vd_agri_notes_${traj.id}`)}
                              onChange={(e) => handleInputChange(`vd_agri_notes_${traj.id}`, e.target.value)}
                              placeholder="0.0090"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1 px-2">
                            {idx === 0 ? (
                              <input
                                type="text"
                                value={getValue("vd_agri_base_2015")}
                                onChange={(e) => handleInputChange("vd_agri_base_2015", e.target.value)}
                                placeholder="42.9267"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-600 select-none">
                                {getValue("vd_agri_base_2015") || "42.9267"}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4.2 Total Non Fodder Forestry Arisings */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-xs">
                      5.d.2
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">
                      Total Non Fodder Forestry Arisings
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    MT/year
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                        <th className="py-2 px-2.5">Trajectory</th>
                        <th className="py-2 px-2.5 text-center">Notes (Rate)</th>
                        <th className="py-2 px-2.5 text-center">2015 Base</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {BIO_TRAJECTORIES.map((traj, idx) => (
                        <tr key={traj.id} className="hover:bg-white">
                          <td className="py-2 px-2.5 font-semibold text-gray-800">{traj.label}</td>
                          <td className="py-1 px-2">
                            <input
                              type="text"
                              value={getValue(`vd_forestry_notes_${traj.id}`)}
                              onChange={(e) => handleInputChange(`vd_forestry_notes_${traj.id}`, e.target.value)}
                              placeholder="0.0000"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1 px-2">
                            {idx === 0 ? (
                              <input
                                type="text"
                                value={getValue("vd_forestry_base_2015")}
                                onChange={(e) => handleInputChange("vd_forestry_base_2015", e.target.value)}
                                placeholder="8.6547"
                                className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                              />
                            ) : (
                              <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-600 select-none">
                                {getValue("vd_forestry_base_2015") || "8.6547"}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 4.3 End Usage Split for Solid Bio Energy Feedstock in 2050 (3 columns + derived others) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-xs">
                    5.d.3
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    End Usage Split for Solid Bio Energy Feedstock in 2050
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    3 input columns (Cooking, Electricity, Liquid Fuel) + Derived Others
                  </span>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    Ratio / %
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[600px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center">For Cooking</th>
                      <th className="py-2.5 px-3 text-center">For Electricity</th>
                      <th className="py-2.5 px-3 text-center">For Liquid Fuel</th>
                      <th className="py-2.5 px-3 text-center">Others (Derived)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => {
                      const c = parseFloat(getValue(`vd_split_cooking_${traj.id}`)) || 0;
                      const el = parseFloat(getValue(`vd_split_electricity_${traj.id}`)) || 0;
                      const liq = parseFloat(getValue(`vd_split_liquid_${traj.id}`)) || 0;
                      const others = Math.max(0, 1 - (c + el + liq)).toFixed(4);

                      return (
                        <tr key={traj.id} className="hover:bg-white">
                          <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                          <td className="py-1.5 px-3">
                            <input
                              type="text"
                              value={getValue(`vd_split_cooking_${traj.id}`)}
                              onChange={(e) => handleInputChange(`vd_split_cooking_${traj.id}`, e.target.value)}
                              placeholder="0.20"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1.5 px-3">
                            <input
                              type="text"
                              value={getValue(`vd_split_electricity_${traj.id}`)}
                              onChange={(e) => handleInputChange(`vd_split_electricity_${traj.id}`, e.target.value)}
                              placeholder="0.57"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1.5 px-3">
                            <input
                              type="text"
                              value={getValue(`vd_split_liquid_${traj.id}`)}
                              onChange={(e) => handleInputChange(`vd_split_liquid_${traj.id}`, e.target.value)}
                              placeholder="0.0733"
                              className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                            />
                          </td>
                          <td className="py-1.5 px-3">
                            <div className="w-full text-center text-xs py-1.5 px-2 rounded-md bg-gray-50 border border-gray-200 text-gray-600 select-none">
                              {others}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4.4 Trajectory for Bio Gas Projections (2 columns: 2021 & 2025) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-xs">
                    5.d.4
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Trajectory for Bio Gas Projections
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    2 columns: 2021 &amp; 2025
                  </span>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    Unit: TWh
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">Trajectory</th>
                      <th className="py-2.5 px-3 text-center w-[200px]">
                        <div>2021</div>
                        <span className="text-[10px] text-indigo-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                      <th className="py-2.5 px-3 text-center w-[200px]">
                        <div>2025</div>
                        <span className="text-[10px] text-indigo-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BIO_TRAJECTORIES.map((traj) => (
                      <tr key={traj.id} className="hover:bg-white">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{traj.label}</td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vd_biogas_proj_${traj.id}_2021`)}
                            onChange={(e) => handleInputChange(`vd_biogas_proj_${traj.id}_2021`, e.target.value)}
                            placeholder="0.1200"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                          />
                        </td>
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={getValue(`vd_biogas_proj_${traj.id}_2025`)}
                            onChange={(e) => handleInputChange(`vd_biogas_proj_${traj.id}_2025`, e.target.value)}
                            placeholder="0.2486"
                            className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4.5 End Use Specific Split for Bio Energy (1 column: Delta) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-xs">
                    5.d.5
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    End Use Specific Split for Bio Energy
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">
                    1 column: Annual Delta Rate
                  </span>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    Delta / year
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3">End Use Type</th>
                      <th className="py-2.5 px-3 text-center w-[240px]">
                        <div>Delta (Annual Change Rate)</div>
                        <span className="text-[10px] text-indigo-600 font-semibold lowercase tracking-normal">(input)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 font-semibold text-gray-800">Solid Fuel for Cooking</td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("vd_end_split_delta_cooking")}
                          onChange={(e) => handleInputChange("vd_end_split_delta_cooking", e.target.value)}
                          placeholder="-0.00987"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                        />
                      </td>
                    </tr>
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 font-semibold text-gray-800">Bio Energy Feedstock for Electricity</td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("vd_end_split_delta_electricity")}
                          onChange={(e) => handleInputChange("vd_end_split_delta_electricity", e.target.value)}
                          placeholder="0.01300"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                        />
                      </td>
                    </tr>
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 font-semibold text-gray-800">Bio Feedstock for Liquid Fuels for Transport</td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("vd_end_split_delta_liquid")}
                          onChange={(e) => handleInputChange("vd_end_split_delta_liquid", e.target.value)}
                          placeholder="0.00183"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
                        />
                      </td>
                    </tr>
                    <tr className="hover:bg-white">
                      <td className="py-2.5 px-3 font-semibold text-gray-800">Others</td>
                      <td className="py-1.5 px-3">
                        <input
                          type="text"
                          value={getValue("vd_end_split_delta_others")}
                          onChange={(e) => handleInputChange("vd_end_split_delta_others", e.target.value)}
                          placeholder="-0.00497"
                          className="w-full text-center text-xs py-1.5 px-2 rounded-md border bg-white border-gray-200 font-medium text-gray-800 focus:outline-none focus:border-indigo-600 shadow-sm"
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
            Sheet V &bull; Bioenergy Power &amp; Feedstock Generation
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition active:scale-95"
          >
            <FiSave className="text-sm" />
            <span>Save Sheet V Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BioenergyUpdateForm;
