import { useState } from "react";
import {
  FiBarChart2,
  FiTruck,
  FiHome,
  FiLayers,
  FiRotateCcw,
  FiSave,
  FiArrowDown,
  FiChevronDown,
  FiChevronUp,
  FiSun,
  FiRadio
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  GDP_PERIODS,
  GDP_YEARS,
  TELECOM_PERIODS,
  LEVELS,
  INITIAL_GDP_VALUES,
  APPLIANCE_ITEMS,
  INDUSTRY_SECTORS,
  COOKING_FUELS,
  COOKING_TRAJECTORIES,
  COOKING_SCENARIOS
} from "./gdpDataConfig";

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

// 5 Main sections matching Excel Column B
const SECTIONS = [
  { id: "sec-gdp-macro", label: "GDP Growth Rate", icon: FiBarChart2 },
  { id: "sec-1-transport", label: "1. Transport Demand", icon: FiTruck },
  { id: "sec-2-buildings", label: "2. Buildings", icon: FiHome },
  { id: "sec-3-industry", label: "3. Industry Demand", icon: FiLayers },
  { id: "sec-4-telecom", label: "4. Telecom", icon: FiRadio },
  { id: "sec-5-cooking", label: "5. Cooking", icon: FiSun }
];

const INDUSTRY_NOTES_DEFAULT = {
  l1_fertilizer: "1.25%",
  l1_textile: "2.20%",
  l1_others: "7.70%",
  l2_fertilizer: "1.25%",
  l2_textile: "2.20%",
  l2_others: "6.65%",
  l3_fertilizer: "1.00%",
  l3_textile: "1.50%",
  l3_others: "5.70%"
};

const GdpUpdateForm = () => {
  // Dynamic form state preloaded with Excel defaults
  const [formData, setFormData] = useState(INITIAL_GDP_VALUES);

  // Cooking Scenarios open state (all 4 scenarios open by default)
  const [cookingScenarioOpen, setCookingScenarioOpen] = useState({
    high: true,
    medium: true,
    low: true,
    chosen: true
  });

  const toggleCookingScenario = (id) => {
    setCookingScenarioOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Collapsible cards state
  const [cardOpen, setCardOpen] = useState({
    growth: true,
    transport: true,
    buildings: true,
    industry: true,
    telecom: true,
    cooking: true
  });

  const toggleCard = (key) => {
    setCardOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const getValue = (key) => formData[key] ?? "";

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleResetToExcel = () => {
    setFormData(INITIAL_GDP_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel sheet defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All projection input fields have been cleared.");
  };

  const handleSave = () => {
    console.log("Saving full GDP data:", formData);
    toast("success", "GDP Data Saved", "All GDP sheet projection values have been saved.");
  };

  // Helper for computing cooking total on the fly
  const calculateCookingTotal = (scKey, trajectory, area, year) => {
    let sum = 0;
    COOKING_FUELS.forEach((fuel) => {
      const val = parseFloat(formData[`cook_${scKey}_t${trajectory}_${area}_${fuel}_${year}`]);
      if (!isNaN(val)) sum += val;
    });
    return Math.abs(sum - 100) < 0.1 ? "100.0" : sum.toFixed(1);
  };

  return (
    <div className="space-y-6">
      {/* Sticky Jump Bar (Clean, no Expand/Collapse in header) */}
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm p-2.5 sticky top-3 z-20 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider px-2">
            <FiArrowDown className="text-sm text-blue-600" />
            <span>Jump to:</span>
          </div>
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 hover:border-blue-200 transition"
              >
                <Icon className="text-xs" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* TOP BLOCK: GDP Growth Rate & Choice of Trajectory */}
      {/* ============================================================== */}
      <div
        id="sec-gdp-macro"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("growth")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiBarChart2 className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition">
                  GDP Growth Rate at Factor cost at real price
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-100">
                  Unit: %
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Excel Rows 4-19: Choice of Trajectory and Periodic GDP growth rate projections
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.growth ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.growth && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* Choice of Trajectory (Excel Rows 4-7) */}
            <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  Choice of Trajectory:
                </span>
                <span className="text-xs text-gray-500 font-medium">Component: <strong>Scenario</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-600">Trajectory:</span>
                <input
                  type="text"
                  value={getValue("choice_scenario")}
                  onChange={(e) => handleInputChange("choice_scenario", e.target.value)}
                  placeholder="1"
                  className="w-16 text-center text-xs py-1 px-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 font-bold text-gray-900 shadow-sm"
                />
              </div>
            </div>

            {/* GDP Growth Rate Table (Excel Rows 13-19) */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600 font-semibold bg-gray-50/70">
                    <th className="py-2.5 px-3 w-[80px] text-center">Trajectory</th>
                    <th className="py-2.5 px-3 w-[200px]">Description</th>
                    {GDP_PERIODS.map((period) => (
                      <th key={period} className="py-2.5 px-2 text-center font-bold text-gray-700">
                        {period}
                      </th>
                    ))}
                    <th className="py-2.5 px-3 text-left w-[180px]">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {/* Row 16: 1 High Growth */}
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                      1
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-gray-800">
                      High Growth Scenario
                    </td>
                    {GDP_PERIODS.map((period) => {
                      const key = `growth_high_val_${period}`;
                      return (
                        <td key={period} className="py-2 px-1.5">
                          <input
                            type="text"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 font-medium text-gray-800"
                          />
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-3 text-xs text-gray-500 italic">
                      Includes GDP vision
                    </td>
                  </tr>

                  {/* Row 17: 2 Medium Growth */}
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                      2
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-gray-800">
                      Medium Growth Scenario
                    </td>
                    {GDP_PERIODS.map((period) => {
                      const key = `growth_medium_val_${period}`;
                      return (
                        <td key={period} className="py-2 px-1.5">
                          <input
                            type="text"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 font-medium text-gray-800"
                          />
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-3 text-xs text-gray-400">—</td>
                  </tr>

                  {/* Row 18: 3 Low Growth */}
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                      3
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-gray-800">
                      Low Growth Scenario
                    </td>
                    {GDP_PERIODS.map((period) => {
                      const key = `growth_low_val_${period}`;
                      return (
                        <td key={period} className="py-2 px-1.5">
                          <input
                            type="text"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 font-medium text-gray-800"
                          />
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-3 text-xs text-gray-400">—</td>
                  </tr>

                  {/* Row 19: Chosen (Active Selected Trajectory) */}
                  <tr className="bg-amber-50/30 border-t-2 border-amber-200">
                    <td className="py-2.5 px-3 text-center font-bold text-amber-900">
                      Chosen
                    </td>
                    <td className="py-2.5 px-3 font-bold text-amber-900">
                      Active Selected Trajectory
                    </td>
                    {GDP_PERIODS.map((period) => {
                      const key = `growth_chosen_val_${period}`;
                      return (
                        <td key={period} className="py-2 px-1.5">
                          <input
                            type="text"
                            value={getValue(key)}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-amber-300 rounded-md focus:outline-none focus:border-amber-500 font-bold text-amber-950"
                          />
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-3 text-xs text-amber-800 font-semibold">
                      Active Model Output
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 1. TRANSPORT DEMAND (1.1 Passenger & 1.2 Freight) */}
      {/* ============================================================== */}
      <div
        id="sec-1-transport"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("transport")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiTruck className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition">
                  1. Transport Demand (1.1 Passenger & 1.2 Freight)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-600 border border-purple-100">
                  Excel Main Section 1
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Excel Rows 23-88: 1.1 Passenger Transport Demand (BPKM) & 1.2 Freight Transport Demand (BTKM)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.transport ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.transport && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-8 animate-in fade-in duration-150">
            {/* 1.1 Passenger Transport Demand */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold text-xs">
                    1.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Passenger Transport Demand
                  </h3>
                </div>
                <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                  Units: BPKM
                </span>
              </div>

              {[
                { id: "sc1", title: "Scenario-1", cagrKey: "passenger_sc1_cagr", defaultCagr: "8.3%", isChosen: false },
                { id: "sc2", title: "Scenario-2", cagrKey: "passenger_sc2_cagr", defaultCagr: "7.7%", isChosen: false },
                { id: "sc3", title: "Scenario 3", cagrKey: "passenger_sc3_cagr", defaultCagr: "6.1%", isChosen: false },
                { id: "chosen", title: "Chosen Scenario", cagrKey: "passenger_chosen_cagr", defaultCagr: "8.3%", isChosen: true }
              ].map((sc) => (
                <div
                  key={sc.id}
                  className={`p-3.5 rounded-xl border ${
                    sc.isChosen ? "bg-amber-50/20 border-amber-200" : "bg-gray-50/40 border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-2">
                    <span
                      className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                        sc.isChosen
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-white text-gray-800 border border-gray-200"
                      }`}
                    >
                      {sc.title}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">Passenger Transport</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                      <thead>
                        <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                          <th className="py-2 px-3 w-[120px]">Level</th>
                          <th className="py-2 px-2 text-center w-[110px]">CAGR of GDP</th>
                          <th className="py-2 px-2 text-center w-[80px]">Units</th>
                          {GDP_YEARS.map((yr) => (
                            <th key={yr} className="py-2 px-2 text-center font-bold text-gray-700">
                              {yr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {LEVELS.map((lvl, idx) => {
                          const levelNum = idx + 1;
                          const key = `passenger_${sc.id}_l${levelNum}`;
                          return (
                            <tr key={lvl} className={sc.isChosen ? "hover:bg-amber-50/30" : "hover:bg-white"}>
                              <td className="py-2 px-3 font-semibold text-gray-700">
                                {lvl}
                              </td>
                              {/* CAGR column for row 1 / Level 1 */}
                              <td className="py-2 px-2 text-center">
                                {levelNum === 1 ? (
                                  <input
                                    type="text"
                                    value={getValue(sc.cagrKey) || sc.defaultCagr}
                                    onChange={(e) => handleInputChange(sc.cagrKey, e.target.value)}
                                    className="w-18 text-center text-xs py-1 px-1.5 bg-white border border-gray-300 rounded font-bold text-gray-800"
                                  />
                                ) : (
                                  <span className="text-gray-300">—</span>
                                )}
                              </td>
                              <td className="py-2 px-2 text-center font-bold text-gray-500">
                                BPKM
                              </td>
                              {GDP_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-2">
                                  <input
                                    type="text"
                                    value={getValue(`${key}_${yr}`)}
                                    onChange={(e) => handleInputChange(`${key}_${yr}`, e.target.value)}
                                    placeholder="0"
                                    className={`w-full text-center text-xs py-1.5 px-2 rounded-md border focus:outline-none ${
                                      sc.isChosen
                                        ? "bg-white border-amber-300 font-bold text-amber-950 focus:border-amber-500"
                                        : "bg-white border-gray-200 font-medium text-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                                    }`}
                                  />
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>

            {/* 1.2 Freight Transport Demand */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-xs">
                    1.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Freight Transport Demand
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Units: BTKM
                </span>
              </div>

              {[
                { id: "sc1", title: "Scenario-1", cagrKey: "freight_sc1_cagr", defaultCagr: "8.3%", isChosen: false },
                { id: "sc2", title: "Scenario-2", cagrKey: "freight_sc2_cagr", defaultCagr: "7.7%", isChosen: false },
                { id: "sc3", title: "Scenario 3", cagrKey: "freight_sc3_cagr", defaultCagr: "6.1%", isChosen: false },
                { id: "chosen", title: "Chosen Scenario", cagrKey: "freight_chosen_cagr", defaultCagr: "8.3%", isChosen: true }
              ].map((sc) => (
                <div
                  key={sc.id}
                  className={`p-3.5 rounded-xl border ${
                    sc.isChosen ? "bg-amber-50/20 border-amber-200" : "bg-gray-50/40 border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-2">
                    <span
                      className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                        sc.isChosen
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-white text-gray-800 border border-gray-200"
                      }`}
                    >
                      {sc.title}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">Freight Transport</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                      <thead>
                        <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                          <th className="py-2 px-3 w-[120px]">Level</th>
                          <th className="py-2 px-2 text-center w-[110px]">CAGR of GDP</th>
                          <th className="py-2 px-2 text-center w-[80px]">Units</th>
                          {GDP_YEARS.map((yr) => (
                            <th key={yr} className="py-2 px-2 text-center font-bold text-gray-700">
                              {yr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {LEVELS.map((lvl, idx) => {
                          const levelNum = idx + 1;
                          const key = `freight_${sc.id}_l${levelNum}`;
                          return (
                            <tr key={lvl} className={sc.isChosen ? "hover:bg-amber-50/30" : "hover:bg-white"}>
                              <td className="py-2 px-3 font-semibold text-gray-700">
                                {lvl}
                              </td>
                              {/* CAGR column for row 1 / Level 1 */}
                              <td className="py-2 px-2 text-center">
                                {levelNum === 1 ? (
                                  <input
                                    type="text"
                                    value={getValue(sc.cagrKey) || sc.defaultCagr}
                                    onChange={(e) => handleInputChange(sc.cagrKey, e.target.value)}
                                    className="w-18 text-center text-xs py-1 px-1.5 bg-white border border-gray-300 rounded font-bold text-gray-800"
                                  />
                                ) : (
                                  <span className="text-gray-300">—</span>
                                )}
                              </td>
                              <td className="py-2 px-2 text-center font-bold text-gray-500">
                                BTKM
                              </td>
                              {GDP_YEARS.map((yr) => (
                                <td key={yr} className="py-1.5 px-2">
                                  <input
                                    type="text"
                                    value={getValue(`${key}_${yr}`)}
                                    onChange={(e) => handleInputChange(`${key}_${yr}`, e.target.value)}
                                    placeholder="0"
                                    className={`w-full text-center text-xs py-1.5 px-2 rounded-md border focus:outline-none ${
                                      sc.isChosen
                                        ? "bg-white border-amber-300 font-bold text-amber-950 focus:border-amber-500"
                                        : "bg-white border-gray-200 font-medium text-gray-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-100"
                                    }`}
                                  />
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 2. BUILDINGS (2.1 Residential & 2.2 Commercial) */}
      {/* ============================================================== */}
      <div
        id="sec-2-buildings"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("buildings")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiHome className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition">
                  2. Buildings
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-600 border border-teal-100">
                  Unit: sq.m / capita
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Excel Rows 92-106: 2.1 Residential Floor space per capita & 2.2 Commercial floor space Demand/Capita
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.buildings ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.buildings && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {/* 2.1 Residential Floor space per capita */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-xs">
                    2.1
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Residential Floor space per capita
                  </h3>
                </div>
                <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                  sq.m / capita
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[720px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2 px-3 w-[80px] text-center">Trajectory</th>
                      <th className="py-2 px-3 w-[220px]">Description</th>
                      {GDP_YEARS.map((yr) => (
                        <th key={yr} className="py-2 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { num: "1", key: "high", label: "High Growth Scenario" },
                      { num: "2", key: "medium", label: "Medium Growth Scenario" },
                      { num: "3", key: "low", label: "Low Growth Scenario" }
                    ].map((row) => (
                      <tr key={row.key} className="hover:bg-white">
                        <td className="py-2 px-3 text-center font-bold text-gray-700">
                          {row.num}
                        </td>
                        <td className="py-2 px-3 font-semibold text-gray-800">
                          {row.label}
                        </td>
                        {GDP_YEARS.map((yr) => (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(`bldg_res_${row.key}_${yr}`)}
                              onChange={(e) => handleInputChange(`bldg_res_${row.key}_${yr}`, e.target.value)}
                              className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-teal-500 font-medium text-gray-800"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                    {/* Chosen */}
                    <tr className="bg-amber-50/30 border-t-2 border-amber-200">
                      <td className="py-2.5 px-3 text-center font-bold text-amber-900">
                        Chosen
                      </td>
                      <td className="py-2.5 px-3 font-bold text-amber-900">
                        Active Selected Trajectory
                      </td>
                      {GDP_YEARS.map((yr) => (
                        <td key={yr} className="py-1.5 px-2">
                          <input
                            type="text"
                            value={getValue(`bldg_res_chosen_${yr}`)}
                            onChange={(e) => handleInputChange(`bldg_res_chosen_${yr}`, e.target.value)}
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-amber-300 rounded-md font-bold text-amber-950 focus:outline-none focus:border-amber-500"
                          />
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2.2 Commercial floor space Demand/Capita */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-xs">
                    2.2
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Commercial floor space Demand/Capita
                  </h3>
                </div>
                <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  sq.m / capita
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[720px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2 px-3 w-[80px] text-center">Trajectory</th>
                      <th className="py-2 px-3 w-[220px]">Description</th>
                      {GDP_YEARS.map((yr) => (
                        <th key={yr} className="py-2 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { num: "1", key: "high", label: "High Growth Scenario" },
                      { num: "2", key: "medium", label: "Medium Growth Scenario" },
                      { num: "3", key: "low", label: "Low Growth Scenario" }
                    ].map((row) => (
                      <tr key={row.key} className="hover:bg-white">
                        <td className="py-2 px-3 text-center font-bold text-gray-700">
                          {row.num}
                        </td>
                        <td className="py-2 px-3 font-semibold text-gray-800">
                          {row.label}
                        </td>
                        {GDP_YEARS.map((yr) => (
                          <td key={yr} className="py-1.5 px-2">
                            <input
                              type="text"
                              value={getValue(`bldg_com_${row.key}_${yr}`)}
                              onChange={(e) => handleInputChange(`bldg_com_${row.key}_${yr}`, e.target.value)}
                              className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 font-medium text-gray-800"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                    {/* Chosen */}
                    <tr className="bg-amber-50/30 border-t-2 border-amber-200">
                      <td className="py-2.5 px-3 text-center font-bold text-amber-900">
                        Chosen
                      </td>
                      <td className="py-2.5 px-3 font-bold text-amber-900">
                        Active Selected Trajectory
                      </td>
                      {GDP_YEARS.map((yr) => (
                        <td key={yr} className="py-1.5 px-2">
                          <input
                            type="text"
                            value={getValue(`bldg_com_chosen_${yr}`)}
                            onChange={(e) => handleInputChange(`bldg_com_chosen_${yr}`, e.target.value)}
                            className="w-full text-center text-xs py-1.5 px-2 bg-white border border-amber-300 rounded-md font-bold text-amber-950 focus:outline-none focus:border-amber-500"
                          />
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* 2.3 Ownership of Residential Lighting and Appliances */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold text-xs">
                    2.3
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">
                    Ownership of Residential Lighting and Appliances
                  </h3>
                </div>
                <span className="text-xs font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                  Urban / Rural - Millions
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[780px]">
                  <thead>
                    <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                      <th className="py-2.5 px-3 w-[80px] text-center">Trajectory</th>
                      <th className="py-2.5 px-3 w-[200px]">Description</th>
                      <th className="py-2.5 px-3 w-[180px]">Appliance</th>
                      {GDP_YEARS.map((yr) => (
                        <th key={yr} className="py-2.5 px-2 text-center font-bold text-gray-700">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { id: "high", num: "1", label: "High Growth Scenario", isChosen: false },
                      { id: "medium", num: "2", label: "Medium Growth Scenario", isChosen: false },
                      { id: "low", num: "3", label: "Low Growth Scenario", isChosen: false },
                      { id: "chosen", num: "Chosen", label: "Active Selected Trajectory", isChosen: true }
                    ].map((sc) =>
                      APPLIANCE_ITEMS.map((app, appIdx) => {
                        const key = `app_${sc.id}_${app.key}`;
                        const isFirstInGroup = appIdx === 0;
                        return (
                          <tr
                            key={`${sc.id}_${app.key}`}
                            className={`${
                              sc.isChosen
                                ? "bg-amber-50/25 hover:bg-amber-50/40"
                                : isFirstInGroup
                                ? "border-t-2 border-gray-200 hover:bg-white"
                                : "hover:bg-white"
                            }`}
                          >
                            {isFirstInGroup && (
                              <td
                                rowSpan={APPLIANCE_ITEMS.length}
                                className={`py-3 px-3 text-center font-bold align-middle border-r border-gray-200 ${
                                  sc.isChosen ? "text-amber-900 bg-amber-50/40" : "text-gray-800 bg-gray-50/30"
                                }`}
                              >
                                {sc.num}
                              </td>
                            )}
                            {isFirstInGroup && (
                              <td
                                rowSpan={APPLIANCE_ITEMS.length}
                                className={`py-3 px-3 font-semibold align-middle border-r border-gray-200 ${
                                  sc.isChosen ? "text-amber-900 bg-amber-50/40" : "text-gray-800 bg-gray-50/30"
                                }`}
                              >
                                {sc.label}
                              </td>
                            )}
                            <td className="py-2 px-3 font-medium text-gray-700">
                              {app.label}
                            </td>
                            {GDP_YEARS.map((yr) => (
                              <td key={yr} className="py-1.5 px-2">
                                <input
                                  type="text"
                                  value={getValue(`${key}_${yr}`)}
                                  onChange={(e) => handleInputChange(`${key}_${yr}`, e.target.value)}
                                  placeholder="0"
                                  className={`w-full text-center text-xs py-1.5 px-2 rounded-md border focus:outline-none ${
                                    sc.isChosen
                                      ? "bg-white border-amber-300 font-bold text-amber-950 focus:border-amber-500"
                                      : "bg-white border-gray-200 font-medium text-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-100"
                                  }`}
                                />
                              </td>
                            ))}
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 3. INDUSTRY OUTPUT DEMAND */}
      {/* ============================================================== */}
      <div
        id="sec-3-industry"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("industry")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiLayers className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-cyan-600 transition">
                  3. Industry Demand
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-600 border border-cyan-100">
                  Units: MT / INR Billion
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Excel Rows 134-171: Production and output demand projections across 8 industrial sectors (Levels 1, 2, 3 & Chosen)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.industry ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.industry && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-6 animate-in fade-in duration-150">
            {[
              { id: "l1", title: "Level 1", isChosen: false },
              { id: "l2", title: "Level 2", isChosen: false },
              { id: "l3", title: "Level 3", isChosen: false },
              { id: "chosen", title: "Chosen", isChosen: true }
            ].map((lev) => (
              <div
                key={lev.id}
                className={`p-3.5 rounded-xl border ${
                  lev.isChosen ? "bg-amber-50/20 border-amber-200" : "bg-gray-50/40 border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                      lev.isChosen
                        ? "bg-amber-100 text-amber-900 border border-amber-300"
                        : "bg-white text-gray-800 border border-gray-200"
                    }`}
                  >
                    {lev.title}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">Industry Output Demand</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                    <thead>
                      <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                        <th className="py-2 px-3 w-[160px]">Industry</th>
                        <th className="py-2 px-2 text-center w-[90px]">Notes</th>
                        <th className="py-2 px-2 text-center w-[90px]">Unit</th>
                        {GDP_YEARS.map((yr) => (
                          <th key={yr} className="py-2 px-2 text-center font-bold text-gray-700">
                            {yr}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {INDUSTRY_SECTORS.map((sec) => {
                        const key = `ind_${lev.id}_${sec.key}`;
                        const noteVal = getValue(`${key}_note`) || INDUSTRY_NOTES_DEFAULT[`${lev.id}_${sec.key}`];
                        return (
                          <tr key={sec.key} className={lev.isChosen ? "hover:bg-amber-50/30" : "hover:bg-white"}>
                            <td className="py-2 px-3 text-xs font-semibold text-gray-800">
                              {sec.label}
                            </td>
                            <td className="py-2 px-2 text-center text-xs font-medium text-gray-600">
                              {noteVal ? (
                                <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-700 text-[11px] font-bold">
                                  {noteVal}
                                </span>
                              ) : (
                                <span className="text-gray-300">—</span>
                              )}
                            </td>
                            <td className="py-2 px-2 text-center text-xs text-gray-500 font-bold">
                              {sec.unit}
                            </td>
                            {GDP_YEARS.map((yr) => (
                              <td key={yr} className="py-1.5 px-2">
                                <input
                                  type="text"
                                  value={getValue(`${key}_${yr}`)}
                                  onChange={(e) => handleInputChange(`${key}_${yr}`, e.target.value)}
                                  className={`w-full text-center text-xs py-1.5 px-2 rounded-md border focus:outline-none ${
                                    lev.isChosen
                                      ? "bg-white border-amber-300 font-bold text-amber-950 focus:border-amber-500"
                                      : "bg-white border-gray-200 font-medium text-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                                  }`}
                                />
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 4. TELECOM */}
      {/* ============================================================== */}
      <div
        id="sec-4-telecom"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("telecom")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiRadio className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition">
                  4. Telecom
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">
                  Growth rate
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Excel Rows 174-181: Growth rate of Base Transceiver Stations (2015-2030, 2030-2040, 2040-2050)
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.telecom ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.telecom && (
          <div className="mt-4 pt-4 border-t border-gray-100 overflow-x-auto animate-in fade-in duration-150">
            <table className="w-full text-left text-xs border-collapse min-w-[680px]">
              <thead>
                <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-gray-50/70">
                  <th className="py-2.5 px-3 w-[70px] text-center">Level</th>
                  <th className="py-2.5 px-3 w-[220px]">Description</th>
                  <th className="py-2.5 px-2 text-center w-[120px]">Notes</th>
                  {TELECOM_PERIODS.map((period) => (
                    <th key={period} className="py-2.5 px-3 text-center font-bold text-gray-700">
                      {period}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { key: "high", lvl: "1", label: "High Growth Scenario" },
                  { key: "medium", lvl: "2", label: "Medium Growth Scenario" },
                  { key: "low", lvl: "3", label: "Low Growth Scenario" }
                ].map((row) => (
                  <tr key={row.key} className="hover:bg-gray-50/50">
                    <td className="py-2 px-3 text-center font-bold text-gray-700">
                      {row.lvl}
                    </td>
                    <td className="py-2 px-3 font-semibold text-gray-800">
                      {row.label}
                    </td>
                    <td className="py-1.5 px-2 text-center">
                      <input
                        type="text"
                        value={getValue(`telecom_${row.key}_note`)}
                        onChange={(e) => handleInputChange(`telecom_${row.key}_note`, e.target.value)}
                        placeholder="—"
                        className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-indigo-500 font-medium text-gray-800"
                      />
                    </td>
                    {TELECOM_PERIODS.map((period) => (
                      <td key={period} className="py-2 px-3">
                        <input
                          type="text"
                          value={getValue(`telecom_${row.key}_${period}`)}
                          onChange={(e) => handleInputChange(`telecom_${row.key}_${period}`, e.target.value)}
                          placeholder="0.0%"
                          className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-indigo-500 font-medium text-gray-800"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
                {/* Chosen */}
                <tr className="bg-amber-50/30 border-t-2 border-amber-200">
                  <td className="py-2.5 px-3 text-center font-bold text-amber-900">
                    Chosen
                  </td>
                  <td className="py-2.5 px-3 font-bold text-amber-900">
                    Active Selected Trajectory
                  </td>
                  <td className="py-1.5 px-2 text-center">
                    <input
                      type="text"
                      value={getValue(`telecom_chosen_note`)}
                      onChange={(e) => handleInputChange(`telecom_chosen_note`, e.target.value)}
                      placeholder="—"
                      className="w-full text-center text-xs py-1.5 px-2 bg-white border border-amber-300 rounded-md font-medium text-amber-950 focus:outline-none focus:border-amber-500"
                    />
                  </td>
                  {TELECOM_PERIODS.map((period) => (
                    <td key={period} className="py-2 px-3">
                      <input
                        type="text"
                        value={getValue(`telecom_chosen_${period}`)}
                        onChange={(e) => handleInputChange(`telecom_chosen_${period}`, e.target.value)}
                        placeholder="0.0%"
                        className="w-full text-center text-xs py-1.5 px-2 bg-white border border-amber-300 rounded-md font-bold text-amber-950 focus:outline-none focus:border-amber-500"
                      />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 5. COOKING */}
      {/* ============================================================== */}
      <div
        id="sec-5-cooking"
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 scroll-mt-20 transition-all duration-200"
      >
        <div
          onClick={() => toggleCard("cooking")}
          className="flex items-center justify-between cursor-pointer select-none group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSun className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition">
                  5. Cooking
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-orange-50 text-orange-600 border border-orange-100">
                  Unit: %
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Excel Rows 184-274: Penetration of Cooking Technologies (High Growth Scenario) across Trajectories 1, 2, 3, 4
              </p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.cooking ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen.cooking && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-8 animate-in fade-in duration-150">
            {COOKING_SCENARIOS.map((sc) => {
              const isOpen = cookingScenarioOpen[sc.id];
              const isChosen = sc.id === "chosen";
              return (
                <div
                  key={sc.id}
                  className={`rounded-2xl border ${
                    isChosen ? "border-amber-300 bg-amber-50/15" : "border-gray-200 bg-white"
                  } overflow-hidden shadow-xs space-y-4 p-5`}
                >
                  {/* Scenario Banner / Header */}
                  <div
                    onClick={() => toggleCookingScenario(sc.id)}
                    className="flex items-center justify-between cursor-pointer select-none pb-3 border-b border-gray-200"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                          isChosen
                            ? "bg-amber-100 text-amber-900 border border-amber-300"
                            : "bg-orange-50 text-orange-700 border border-orange-200"
                        }`}
                      >
                        {sc.label}
                      </span>
                      <h3 className="text-sm font-bold text-gray-800">
                        Penetration of Cooking Technologies ({sc.label})
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400 font-medium">4 Trajectories (Urban & Rural)</span>
                      {isOpen ? (
                        <FiChevronUp className="text-gray-400 hover:text-gray-700 text-lg" />
                      ) : (
                        <FiChevronDown className="text-gray-400 hover:text-gray-700 text-lg" />
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="space-y-6 pt-1">
                      {COOKING_TRAJECTORIES.map((tr) => (
                        <div
                          key={`${sc.id}_${tr.id}`}
                          className="rounded-xl border border-gray-200 bg-gray-50/30 overflow-hidden"
                        >
                          <div className="px-4 py-2.5 bg-gray-50/80 border-b border-gray-200 flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-800">
                              {tr.label}
                            </span>
                            <span className="text-xs text-gray-400 font-medium">Fuel Shares (%)</span>
                          </div>

                          <div className="p-3 overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                              <thead>
                                <tr className="text-gray-600 font-semibold uppercase border-b border-gray-200 bg-white">
                                  <th className="py-2 px-3 w-[80px] text-center">Type</th>
                                  <th className="py-2 px-3 w-[140px]">Description</th>
                                  <th className="py-2 px-2 text-center w-[60px]">Units</th>
                                  {!isChosen && (
                                    <th className="py-2 px-2 text-center w-[85px]">CAGR</th>
                                  )}
                                  {GDP_YEARS.map((yr) => (
                                    <th key={yr} className="py-2 px-2 text-center font-bold text-gray-700">
                                      {yr}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100">
                                {/* URBAN BLOCK */}
                                {COOKING_FUELS.map((fuel, idx) => {
                                  const isFirst = idx === 0;
                                  const cagrKey = `cook_${sc.id}_t${tr.id}_urban_${fuel}_cagr`;
                                  return (
                                    <tr key={`urban_${fuel}`} className="hover:bg-white">
                                      {isFirst && (
                                        <td
                                          rowSpan={COOKING_FUELS.length + 1}
                                          className="py-3 px-3 text-center font-bold align-middle border-r border-gray-200 bg-blue-50/40 text-blue-900"
                                        >
                                          Urban
                                        </td>
                                      )}
                                      <td className="py-1.5 px-3 font-semibold text-gray-800">
                                        {fuel}
                                      </td>
                                      {isFirst && (
                                        <td
                                          rowSpan={COOKING_FUELS.length + 1}
                                          className="py-3 px-2 text-center font-bold align-middle border-r border-gray-200 text-gray-500"
                                        >
                                          %
                                        </td>
                                      )}
                                      {!isChosen && (
                                        <td className="py-1 px-2 text-center">
                                          <input
                                            type="text"
                                            value={getValue(cagrKey)}
                                            onChange={(e) => handleInputChange(cagrKey, e.target.value)}
                                            className="w-full text-center text-xs py-1.5 px-1 bg-white border border-gray-200 rounded font-semibold text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                                          />
                                        </td>
                                      )}
                                      {GDP_YEARS.map((yr) => {
                                        const key = `cook_${sc.id}_t${tr.id}_urban_${fuel}_${yr}`;
                                        return (
                                          <td key={yr} className="py-1 px-2">
                                            <input
                                              type="text"
                                              value={getValue(key)}
                                              onChange={(e) => handleInputChange(key, e.target.value)}
                                              className="w-full text-center text-xs py-1.5 px-1 bg-white border border-gray-200 rounded-md font-medium text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                                            />
                                          </td>
                                        );
                                      })}
                                    </tr>
                                  );
                                })}

                                {/* Urban Total */}
                                <tr className="bg-gray-100/70 font-bold border-t-2 border-gray-200">
                                  <td className="py-2 px-3 font-bold text-gray-900">
                                    Total
                                  </td>
                                  {!isChosen && (
                                    <td className="py-2 px-2 text-center text-gray-400 font-bold">—</td>
                                  )}
                                  {GDP_YEARS.map((yr) => (
                                    <td key={yr} className="py-2 px-2 text-center text-xs text-gray-900 font-extrabold">
                                      {calculateCookingTotal(sc.id, tr.id, "urban", yr)}%
                                    </td>
                                  ))}
                                </tr>

                                {/* RURAL BLOCK */}
                                {COOKING_FUELS.map((fuel, idx) => {
                                  const isFirst = idx === 0;
                                  const cagrKey = `cook_${sc.id}_t${tr.id}_rural_${fuel}_cagr`;
                                  return (
                                    <tr key={`rural_${fuel}`} className={`hover:bg-white ${isFirst ? "border-t-2 border-gray-300" : ""}`}>
                                      {isFirst && (
                                        <td
                                          rowSpan={COOKING_FUELS.length + 1}
                                          className="py-3 px-3 text-center font-bold align-middle border-r border-gray-200 bg-emerald-50/40 text-emerald-900"
                                        >
                                          Rural
                                        </td>
                                      )}
                                      <td className="py-1.5 px-3 font-semibold text-gray-800">
                                        {fuel}
                                      </td>
                                      {isFirst && (
                                        <td
                                          rowSpan={COOKING_FUELS.length + 1}
                                          className="py-3 px-2 text-center font-bold align-middle border-r border-gray-200 text-gray-500"
                                        >
                                          %
                                        </td>
                                      )}
                                      {!isChosen && (
                                        <td className="py-1 px-2 text-center">
                                          <input
                                            type="text"
                                            value={getValue(cagrKey)}
                                            onChange={(e) => handleInputChange(cagrKey, e.target.value)}
                                            className="w-full text-center text-xs py-1.5 px-1 bg-white border border-gray-200 rounded font-semibold text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                                          />
                                        </td>
                                      )}
                                      {GDP_YEARS.map((yr) => {
                                        const key = `cook_${sc.id}_t${tr.id}_rural_${fuel}_${yr}`;
                                        return (
                                          <td key={yr} className="py-1 px-2">
                                            <input
                                              type="text"
                                              value={getValue(key)}
                                              onChange={(e) => handleInputChange(key, e.target.value)}
                                              className="w-full text-center text-xs py-1.5 px-1 bg-white border border-gray-200 rounded-md font-medium text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                                            />
                                          </td>
                                        );
                                      })}
                                    </tr>
                                  );
                                })}

                                {/* Rural Total */}
                                <tr className="bg-gray-100/70 font-bold border-t-2 border-gray-200">
                                  <td className="py-2 px-3 font-bold text-gray-900">
                                    Total
                                  </td>
                                  {!isChosen && (
                                    <td className="py-2 px-2 text-center text-gray-400 font-bold">—</td>
                                  )}
                                  {GDP_YEARS.map((yr) => (
                                    <td key={yr} className="py-2 px-2 text-center text-xs text-gray-900 font-extrabold">
                                      {calculateCookingTotal(sc.id, tr.id, "rural", yr)}%
                                    </td>
                                  ))}
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition shadow-sm"
          >
            <span>Clear Fields</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition shadow-md shadow-blue-500/25"
          >
            <FiSave className="text-base" />
            <span>Save All GDP Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GdpUpdateForm;
